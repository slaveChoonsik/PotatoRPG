-- 용병 길드 RPG · 친구 (닉네임으로 신청 · 수락 · 거절 · 삭제) + 친구의 가장 강한 용병 대여 (현실 하루 1번)
-- 001~004 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요.
-- 새 테이블(friends, friend_requests, merc_rents)과 새 함수만 만들어요. 기존 테이블·함수·데이터는 바꾸거나 지우지 않아요.
--
-- 서버가 하는 일
--   · 내가 누구인지는 로그인 세션(auth.uid())으로만 정해요. 친구는 확정한(서명한) 닉네임으로만 찾고, 나도 닉네임이 있어야 해요.
--   · 상대에게는 닉네임·플레이어 ID(수락·삭제 때 상대를 가리키는 값)·길드 레벨·전투력·대표 용병·마지막 접속(시간 단위)만 보여요. 이메일·세이브·내부 ID는 내보내지 않아요.
--   · 전투력·접속 시각은 친구이거나 나에게 신청한 사람 것만(접속 시각은 친구만) 볼 수 있어요.
--   · 거절하면 같은 사람의 신청은 7일 동안 다시 보이지 않아요. 신청한 쪽에는 거절했다고 알리지 않아요.
--   · 대여는 한국 시간 자정 기준 하루 1번(친구 전체 통틀어). 날짜는 서버 시계로만 정해요. 빌려준 사람의 용병·장비는 그대로예요.

do $$ begin
  if to_regclass('public.rankings') is null then raise exception '004_ranking.sql 을 먼저 실행해 주세요'; end if;
end $$;

-- 1) 테이블 ------------------------------------------------------------------------
create table if not exists public.friends (          -- 친구 한 쌍당 한 줄 (작은 ID가 user_a)
  user_a uuid not null references auth.users(id) on delete cascade,
  user_b uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_a, user_b), check (user_a < user_b)
);
create index if not exists friends_b_idx on public.friends (user_b);

create table if not exists public.friend_requests (
  from_id uuid not null references auth.users(id) on delete cascade,
  to_id   uuid not null references auth.users(id) on delete cascade,
  created_at  timestamptz not null default now(),
  declined_at timestamptz,                           -- 거절한 시각 (7일 동안 다시 안 보임)
  cancelled   boolean not null default false,        -- 거절된 뒤 신청한 쪽이 취소함 (거절 기록을 남기려고 줄은 지우지 않음)
  primary key (from_id, to_id), check (from_id <> to_id)
);
create index if not exists friend_requests_to_idx on public.friend_requests (to_id) where declined_at is null;

create table if not exists public.merc_rents (        -- 하루 한 줄 (사용자 + 한국 날짜)
  user_id   uuid not null references auth.users(id) on delete cascade,
  day       date not null,
  lender_id uuid references auth.users(id) on delete set null,
  merc      jsonb not null,                          -- 빌린 순간의 용병 모습 (응답이 끊겨도 같은 날 다시 받을 수 있게)
  created_at timestamptz not null default now(),
  primary key (user_id, day)
);

-- 직접 읽기/쓰기 금지: 아래 함수로만
alter table public.merc_rents enable row level security;
revoke all on public.merc_rents from anon, authenticated;
alter table public.friends enable row level security;
alter table public.friend_requests enable row level security;
revoke all on public.friends, public.friend_requests from anon, authenticated;

-- 2) 내부용 (클라이언트가 직접 부르지 못함) -------------------------------------------
create or replace function public.fr_max() returns int language sql immutable as $$ select 50 $$;          -- 친구 최대 인원

create or replace function public.fr_today() returns date language sql stable as $$ select (now() at time zone 'Asia/Seoul')::date $$;   -- 대여 날짜 기준

create or replace function public.fr_count(p uuid) returns int language sql stable security definer set search_path = public as $$
  select count(*)::int from public.friends where user_a = p or user_b = p $$;

create or replace function public.fr_is(p uuid, q uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.friends where user_a = least(p,q) and user_b = greatest(p,q)) $$;

create or replace function public.fr_nick(p uuid) returns text language sql stable security definer set search_path = public as $$
  select case when nickname_set then nickname else '모험가 #' || right(player_code,4) end from public.profiles where id = p $$;

-- 두 사람에 관한 처리를 한 번에 하나씩 (동시에 눌러도 인원 제한·중복이 어긋나지 않게)
create or replace function public.fr_lock(p uuid, q uuid) returns void language plpgsql security definer set search_path = public as $$
begin
  perform pg_advisory_xact_lock(hashtextextended('friend:'||least(p,q)::text, 0));
  perform pg_advisory_xact_lock(hashtextextended('friend:'||greatest(p,q)::text, 0));
end $$;

create or replace function public.fr_join(p uuid, q uuid) returns text language plpgsql security definer set search_path = public as $$
begin
  if public.fr_count(p) >= public.fr_max() then return 'full'; end if;
  if public.fr_count(q) >= public.fr_max() then return 'full_other'; end if;
  insert into public.friends(user_a, user_b) values (least(p,q), greatest(p,q)) on conflict do nothing;
  delete from public.friend_requests where (from_id = p and to_id = q) or (from_id = q and to_id = p);
  return null;
end $$;

-- 3) 신청: 닉네임으로만 -----------------------------------------------------------------
create or replace function public.friend_request(p_nick text) returns json
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); v text := btrim(coalesce(p_nick,'')); t uuid; r public.friend_requests; x text;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  if v = '' or length(v) > 20 then return json_build_object('ok', false, 'reason', 'notfound'); end if;
  if not coalesce((select nickname_set from public.profiles where id = uid), false) then return json_build_object('ok', false, 'reason', 'nonick'); end if;
  select id into t from public.profiles where nickname_set and lower(nickname) = lower(v);
  if t is null then return json_build_object('ok', false, 'reason', 'notfound'); end if;
  if t = uid then return json_build_object('ok', false, 'reason', 'self'); end if;
  perform public.fr_lock(uid, t);
  if public.fr_is(uid, t) then return json_build_object('ok', false, 'reason', 'already'); end if;
  -- 상대가 이미 나에게 신청해 둔 상태면 바로 친구
  if exists(select 1 from public.friend_requests where from_id = t and to_id = uid and not cancelled) then
    x := public.fr_join(uid, t);
    if x is not null then return json_build_object('ok', false, 'reason', x); end if;
    return json_build_object('ok', true, 'friend', true, 'nick', public.fr_nick(t));
  end if;
  if public.fr_count(uid) >= public.fr_max() then return json_build_object('ok', false, 'reason', 'full'); end if;
  select * into r from public.friend_requests where from_id = uid and to_id = t;
  if r.from_id is not null and not r.cancelled and (r.declined_at is null or r.declined_at > now() - interval '7 days') then
    return json_build_object('ok', false, 'reason', 'sent');
  end if;
  if (select count(*) from public.friend_requests where from_id = uid and not cancelled) >= 30 then
    return json_build_object('ok', false, 'reason', 'many'); end if;
  if (select count(*) from public.friend_requests where to_id = t and declined_at is null) >= 100 then
    return json_build_object('ok', false, 'reason', 'full_other'); end if;
  insert into public.friend_requests as f (from_id, to_id) values (uid, t)
  on conflict (from_id, to_id) do update set cancelled = false, created_at = now(),
    declined_at = case when f.declined_at > now() - interval '7 days' then f.declined_at end;
  return json_build_object('ok', true, 'friend', false, 'nick', public.fr_nick(t));
end $$;

-- 4) 받은 신청에 답하기 ------------------------------------------------------------------
create or replace function public.friend_answer(p_code text, p_accept boolean) returns json
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); t uuid; x text;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  select id into t from public.profiles where player_code = p_code;
  if t is null or t = uid then return json_build_object('ok', false, 'reason', 'gone'); end if;
  perform public.fr_lock(uid, t);
  if not exists(select 1 from public.friend_requests where from_id = t and to_id = uid and declined_at is null) then
    return json_build_object('ok', false, 'reason', case when public.fr_is(uid,t) then 'already' else 'gone' end);
  end if;
  if p_accept is true then
    x := public.fr_join(uid, t);
    if x is not null then return json_build_object('ok', false, 'reason', x); end if;
  else
    update public.friend_requests set declined_at = now() where from_id = t and to_id = uid;
  end if;
  return json_build_object('ok', true);
end $$;

-- 5) 보낸 신청 취소 / 친구 삭제 -------------------------------------------------------------
create or replace function public.friend_cancel(p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); t uuid;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  select id into t from public.profiles where player_code = p_code;
  if t is null or t = uid then return json_build_object('ok', false, 'reason', 'gone'); end if;
  perform public.fr_lock(uid, t);
  delete from public.friend_requests where from_id = uid and to_id = t and declined_at is null;
  update public.friend_requests set cancelled = true where from_id = uid and to_id = t;
  return json_build_object('ok', true);
end $$;

create or replace function public.friend_remove(p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); t uuid;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  select id into t from public.profiles where player_code = p_code;
  if t is null or t = uid then return json_build_object('ok', false, 'reason', 'gone'); end if;
  perform public.fr_lock(uid, t);
  delete from public.friends where user_a = least(uid,t) and user_b = greatest(uid,t);
  return json_build_object('ok', true);
end $$;

-- 6) 목록 보기 ----------------------------------------------------------------------------
create or replace function public.get_friends() returns json
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); fl json; il json; ol json; me json;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  select json_build_object('code', player_code, 'nick_set', nickname_set) into me from public.profiles where id = uid;
  select coalesce(json_agg(json_build_object('code', p.player_code, 'nick', public.fr_nick(p.id), 'glv', s.guild_lv, 'power', r.power, 'top', r.top,
           'seen_h', floor(extract(epoch from now() - greatest(p.last_login_at, s.updated_at)) / 3600)::int)
           order by r.power desc nulls last, p.player_code), '[]'::json) into fl
    from (select case when user_a = uid then user_b else user_a end as id from public.friends where user_a = uid or user_b = uid) f
    join public.profiles p on p.id = f.id left join public.saves s on s.user_id = f.id
    left join public.rankings r on r.user_id = f.id and not r.hidden;
  select coalesce(json_agg(json_build_object('code', p.player_code, 'nick', public.fr_nick(p.id), 'glv', s.guild_lv, 'power', r.power, 'top', r.top) order by q.created_at desc), '[]'::json) into il
    from public.friend_requests q join public.profiles p on p.id = q.from_id left join public.saves s on s.user_id = q.from_id
    left join public.rankings r on r.user_id = q.from_id and not r.hidden
    where q.to_id = uid and q.declined_at is null;
  select coalesce(json_agg(json_build_object('code', p.player_code, 'nick', public.fr_nick(p.id)) order by q.created_at desc), '[]'::json) into ol
    from public.friend_requests q join public.profiles p on p.id = q.to_id where q.from_id = uid and not q.cancelled;
  return json_build_object('me', me, 'rent', json_build_object('used', exists(select 1 from public.merc_rents where user_id = uid and day = public.fr_today())), 'max', public.fr_max(), 'friends', fl, 'in', il, 'out', ol);
end $$;

-- 마을 버튼의 숫자 표시용 (받은 신청 수만)
create or replace function public.friend_inbox() returns int
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null or not public.is_verified() then raise exception 'not_verified'; end if;
  return (select count(*)::int from public.friend_requests where to_id = auth.uid() and declined_at is null);
end $$;

-- 7) 친구의 가장 강한 용병 빌리기 (한국 시간 하루 1번) ---------------------------------------
-- 용병 능력치에 필요한 칸만 골라서 내보내요. 능력치 계산과 상한 검사는 게임이 해요.
create or replace function public.borrow_merc(p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); t uuid; d date := public.fr_today(); old public.merc_rents; sv jsonb; best jsonb; m jsonb; its jsonb; res jsonb;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  perform pg_advisory_xact_lock(hashtextextended('rent:'||uid::text, 0));
  select id into t from public.profiles where player_code = p_code;
  select * into old from public.merc_rents where user_id = uid and day = d;
  if old.user_id is not null then
    if old.lender_id = t then return json_build_object('ok', true, 'again', true, 'day', d, 'merc', old.merc); end if;
    return json_build_object('ok', false, 'reason', 'used');
  end if;
  if t is null or t = uid or not public.fr_is(uid, t) then return json_build_object('ok', false, 'reason', 'notfriend'); end if;
  select data into sv from public.saves where user_id = t;
  if sv is null or jsonb_typeof(sv->'roster') <> 'array' then return json_build_object('ok', false, 'reason', 'nomerc'); end if;
  -- 랭킹에 올라간 가장 강한 용병을 세이브에서 찾고, 기록이 없으면 레벨이 가장 높은 용병
  select r.top->0 into best from public.rankings r where r.user_id = t;
  select v into m from jsonb_array_elements(sv->'roster') v where jsonb_typeof(v) = 'object'
   order by (best is not null and (v->>'uq') is not distinct from (best->>'uq') and (v->>'base') is not distinct from (best->>'base')
             and (v->>'job') is not distinct from (best->>'job') and (v->>'gr') is not distinct from (best->>'gr')) desc,
            ((v->'lv') is not distinct from (best->'lv')) desc,
            case when jsonb_typeof(v->'lv') = 'number' then (v->>'lv')::numeric else 0 end desc,
            case when jsonb_typeof(v->'eq') = 'object' then (select count(*) from jsonb_object_keys(v->'eq')) else 0 end desc
   limit 1;
  if m is null then return json_build_object('ok', false, 'reason', 'nomerc'); end if;
  if jsonb_typeof(m->'eq') = 'object' and jsonb_typeof(sv->'items') = 'array' then
    select jsonb_agg(jsonb_build_object('id', i->'id', 'atk', i->'atk', 'def', i->'def', 'hp', i->'hp', 'spd', i->'spd', 'crit', i->'crit', 'en', i->'en', 'opt', i->'opt')) into its
      from jsonb_array_elements(sv->'items') i where i->'id' in (select value from jsonb_each(m->'eq'));
  end if;
  res := jsonb_build_object('from', public.fr_nick(t), 'name', m->'name', 'uq', m->'uq', 'base', m->'base', 'job', m->'job', 'gr', m->'gr', 'lv', m->'lv', 'tr', m->'tr',
    'ps', m->'ps', 'gt', m->'gt', 'elix', m->'elix', 'tb', m->'tb', 'ulv', m->'ulv', 'skl', m->'skl', 'items', coalesce(its, '[]'::jsonb), 'forge', sv->'forge');
  if octet_length(res::text) > 20000 then return json_build_object('ok', false, 'reason', 'nomerc'); end if;
  insert into public.merc_rents(user_id, day, lender_id, merc) values (uid, d, t, res);
  delete from public.merc_rents where user_id = uid and day < d - 30;      -- 기록은 30일만
  return json_build_object('ok', true, 'day', d, 'merc', res);
end $$;

-- 8) 실행 권한: 로그인 사용자만, 내부용은 아무도 직접 못 부름 -------------------------------------
revoke all on function public.fr_max(), public.fr_today(), public.borrow_merc(text), public.fr_count(uuid), public.fr_is(uuid,uuid), public.fr_nick(uuid), public.fr_lock(uuid,uuid), public.fr_join(uuid,uuid),
  public.friend_request(text), public.friend_answer(text,boolean), public.friend_cancel(text), public.friend_remove(text), public.get_friends(), public.friend_inbox()
  from public, anon, authenticated;
grant execute on function public.borrow_merc(text), public.friend_request(text), public.friend_answer(text,boolean), public.friend_cancel(text), public.friend_remove(text), public.get_friends(), public.friend_inbox() to authenticated;
