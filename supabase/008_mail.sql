-- 용병 길드 RPG · 우편함 (운영자가 유저에게 아이템 보내기)
-- 001~007 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요.
-- 새 테이블(mail_admins, mails, mail_claims)과 새 함수만 만들어요. 기존 테이블·함수·데이터는 바꾸거나 지우지 않아요.
--
-- 서버가 하는 일
--   · 내가 누구인지는 로그인 세션(auth.uid())으로만 정해요. 화면에서 보낸 사용자 ID는 믿지 않아요.
--   · 우편 보내기·삭제는 mail_admins 에 있는 계정만 할 수 있어요. 관리자 등록은 SQL Editor 에서만 해요(아래 맨 끝).
--   · 받는 사람은 닉네임(확정한 것)으로 찾은 한 명뿐이에요. 전체 유저에게 보내기는 없어요.
--   · 받기는 한 사람이 한 우편을 한 번만. 서버가 받은 기록을 먼저 남기고 나서 아이템 목록을 돌려줘요.
--   · 보낼 수 있는 아이템 종류와 한 번에 보낼 수 있는 최대 개수는 mail_item_ok() 에서 정해요.

do $$ begin
  if to_regclass('public.profiles') is null then raise exception '001_init.sql 을 먼저 실행해 주세요'; end if;
end $$;

-- 1) 테이블 ------------------------------------------------------------------------
create table if not exists public.mail_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.mails (
  id bigserial primary key,
  to_id uuid not null references auth.users(id) on delete cascade,   -- 받는 사람 한 명 (전체 우편 없음)
  title text not null check (char_length(title) between 1 and 40),
  body  text not null default '' check (char_length(body) <= 500),
  items jsonb not null default '[]'::jsonb,                  -- [{"k":"gold","n":1000}, ...]
  sender uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  deleted boolean not null default false
);
-- 예전 판(전체 우편 허용)을 이미 실행했어도 받는 사람이 꼭 있게 (데이터는 지우지 않음)
do $$ begin
  if not exists(select 1 from public.mails where to_id is null) then alter table public.mails alter column to_id set not null; end if;
end $$;
create index if not exists mails_to_idx on public.mails (to_id, created_at desc);

create table if not exists public.mail_claims (
  mail_id bigint not null references public.mails(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  claimed_at timestamptz not null default now(),
  primary key (mail_id, user_id)
);
create index if not exists mail_claims_user_idx on public.mail_claims (user_id);

-- 직접 읽기/쓰기 금지: 아래 함수로만
alter table public.mail_admins enable row level security;
alter table public.mails enable row level security;
alter table public.mail_claims enable row level security;
revoke all on public.mail_admins, public.mails, public.mail_claims from anon, authenticated;
revoke all on sequence public.mails_id_seq from anon, authenticated;

-- 2) 내부용 ------------------------------------------------------------------------
create or replace function public.mail_is_admin_of(p uuid) returns boolean language sql stable security definer set search_path = public as $$
  select p is not null and exists(select 1 from public.mail_admins where user_id = p) $$;
revoke all on function public.mail_is_admin_of(uuid) from public, anon, authenticated;

-- 보낼 수 있는 아이템과 한 줄 최대 개수 (게임 쪽 MAILK 와 같게 유지)
create or replace function public.mail_item_ok(k text, n int) returns boolean language sql immutable as $$
  select n >= 1 and n <= case k
    when 'gold'   then 10000000
    when 'potato' then 100000
    when 'sweet'  then 100000
    when 'ore'    then 100000
    when 'marks'  then 10000
    when 'mongs'  then 1000
    when 'wood'   then 100000
    when 'stone'  then 100000
    when 'iore'   then 100000
    when 'wheat'  then 100000
    when 'carrot' then 100000
    else 0 end $$;
revoke all on function public.mail_item_ok(text, int) from public, anon, authenticated;

-- 3) 유저용 ------------------------------------------------------------------------
-- 내 우편 목록 (받을 수 있는 것 + 최근 받은 것), 최대 50통
create or replace function public.get_mail() returns json language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'login required'; end if;
  return coalesce((
    select json_agg(x order by x.created_at desc) from (
      select m.id, m.title, m.body, m.items, m.created_at, m.expires_at,
             c.claimed_at
        from public.mails m
        left join public.mail_claims c on c.mail_id = m.id and c.user_id = me
       where not m.deleted and m.to_id = me
         and (c.claimed_at is not null or m.expires_at > now())
       order by m.created_at desc limit 50) x), '[]'::json);
end $$;
revoke all on function public.get_mail() from public, anon;
grant execute on function public.get_mail() to authenticated;

-- 우편 받기: 처음 받을 때만 아이템 목록을 돌려줘요
create or replace function public.claim_mail(p_id bigint) returns json language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); m public.mails; got int;
begin
  if me is null then raise exception 'login required'; end if;
  select * into m from public.mails where id = p_id and not deleted and to_id = me;
  if not found then return json_build_object('ok', false, 'err', 'none'); end if;
  if m.expires_at <= now() then return json_build_object('ok', false, 'err', 'expired'); end if;
  insert into public.mail_claims (mail_id, user_id) values (p_id, me) on conflict do nothing;
  get diagnostics got = row_count;
  if got = 0 then return json_build_object('ok', false, 'err', 'claimed'); end if;
  return json_build_object('ok', true, 'id', m.id, 'items', m.items);
end $$;
revoke all on function public.claim_mail(bigint) from public, anon;
grant execute on function public.claim_mail(bigint) to authenticated;

-- 4) 관리자용 ----------------------------------------------------------------------
create or replace function public.mail_is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select public.mail_is_admin_of(auth.uid()) $$;
revoke all on function public.mail_is_admin() from public, anon;
grant execute on function public.mail_is_admin() to authenticated;

-- 보내기: 닉네임으로 찾은 한 명에게만 (비우면 거절)
create or replace function public.mail_send(p_nick text, p_title text, p_body text, p_items jsonb, p_days int) returns json
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); tgt uuid; it jsonb; n int := 0; nid bigint;
begin
  if not public.mail_is_admin_of(me) then raise exception 'not admin'; end if;
  p_title := btrim(coalesce(p_title, '')); p_body := coalesce(p_body, '');
  if char_length(p_title) < 1 or char_length(p_title) > 40 then return json_build_object('ok', false, 'err', 'title'); end if;
  if char_length(p_body) > 500 then return json_build_object('ok', false, 'err', 'body'); end if;
  if p_days is null or p_days < 1 or p_days > 90 then return json_build_object('ok', false, 'err', 'days'); end if;
  if jsonb_typeof(coalesce(p_items, '[]'::jsonb)) <> 'array' or jsonb_array_length(coalesce(p_items, '[]'::jsonb)) > 8 then
    return json_build_object('ok', false, 'err', 'items'); end if;
  for it in select * from jsonb_array_elements(coalesce(p_items, '[]'::jsonb)) loop
    if jsonb_typeof(it->'n') <> 'number' or not public.mail_item_ok(it->>'k', (it->>'n')::int) or (it->>'n')::numeric <> floor((it->>'n')::numeric) then
      return json_build_object('ok', false, 'err', 'item', 'k', it->>'k'); end if;
    n := n + 1;
  end loop;
  if coalesce(btrim(p_nick), '') = '' then return json_build_object('ok', false, 'err', 'nick'); end if;
  select id into tgt from public.profiles where nickname_set and lower(nickname) = lower(btrim(p_nick));
  if tgt is null then return json_build_object('ok', false, 'err', 'nick'); end if;
  insert into public.mails (to_id, title, body, items, sender, expires_at)
    values (tgt, p_title, p_body,
            coalesce((select jsonb_agg(jsonb_build_object('k', e->>'k', 'n', (e->>'n')::int)) from jsonb_array_elements(coalesce(p_items, '[]'::jsonb)) e), '[]'::jsonb),
            me, now() + make_interval(days => p_days))
    returning id into nid;
  return json_build_object('ok', true, 'id', nid);
end $$;
revoke all on function public.mail_send(text, text, text, jsonb, int) from public, anon;
grant execute on function public.mail_send(text, text, text, jsonb, int) to authenticated;

-- 최근 보낸 우편 30통 (받은 사람 수 포함)
create or replace function public.mail_sent() returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not public.mail_is_admin_of(auth.uid()) then raise exception 'not admin'; end if;
  return coalesce((select json_agg(x order by x.created_at desc) from (
    select m.id, m.title, m.items, m.created_at, m.expires_at, m.deleted,
           (select nickname from public.profiles where id = m.to_id) as to_nick,
           (select count(*) from public.mail_claims c where c.mail_id = m.id)::int as claims
      from public.mails m order by m.created_at desc limit 30) x), '[]'::json);
end $$;
revoke all on function public.mail_sent() from public, anon;
grant execute on function public.mail_sent() to authenticated;

-- 회수(삭제 표시): 아직 안 받은 사람은 더 이상 못 받아요. 이미 받은 아이템은 그대로예요.
create or replace function public.mail_delete(p_id bigint) returns json language plpgsql security definer set search_path = public as $$
begin
  if not public.mail_is_admin_of(auth.uid()) then raise exception 'not admin'; end if;
  update public.mails set deleted = true where id = p_id;
  return json_build_object('ok', found);
end $$;
revoke all on function public.mail_delete(bigint) from public, anon;
grant execute on function public.mail_delete(bigint) to authenticated;

-- 5) 관리자 등록 (SQL Editor 에서 직접, 본인 이메일로 바꿔서 한 번 실행) ------------------
-- insert into public.mail_admins (user_id) select id from auth.users where email = '여기에_내_이메일' on conflict do nothing;
