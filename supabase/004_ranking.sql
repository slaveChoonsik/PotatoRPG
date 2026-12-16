-- 용병 길드 RPG · 전투력 랭킹 (가장 강한 용병 4명의 합)
-- 001, 002, 003 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요.
-- 새 테이블(rankings)과 새 함수만 만들어요. 기존 테이블·함수·데이터는 바꾸거나 지우지 않아요.
--
-- 서버가 하는 일
--   · 누구의 기록인지는 로그인 세션(auth.uid())으로만 정해요. 클라이언트가 보낸 사용자 ID는 받지 않아요.
--   · 클라이언트는 "용병 번호 + 전투력"만 보내요. 그 용병이 서버 세이브에 정말 있는지 확인하고,
--     직업·등급·레벨은 서버 세이브에서 읽어요. 합계도 서버가 계산해요.
--   · 다른 사람에게는 순위·닉네임·길드 레벨·전투력·대표 용병 4명만 보여요. 이메일·세이브·사용자 ID는 내보내지 않아요.
--   ⚠ 세이브 자체가 플레이어 기기에서 만들어지므로 조작을 완전히 막지는 못해요(상한·급상승 기록으로 거르는 정도).

do $$ begin
  if not exists(select 1 from information_schema.columns where table_schema='public' and table_name='profiles' and column_name='nickname_set') then
    raise exception '003_nickname.sql 을 먼저 실행해 주세요';
  end if;
end $$;

-- 1) 랭킹 (사용자당 한 줄) -------------------------------------------------------
create table if not exists public.rankings (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  power      int   not null,                       -- 가장 강한 용병 4명의 전투력 합
  top        jsonb not null default '[]'::jsonb,   -- 그 4명 [{p,uq,base,job,gr,lv}]
  guild_lv   int,
  flags      int   not null default 0,             -- 급상승 감지 횟수 (운영자 확인용)
  hidden     boolean not null default false,       -- true 로 바꾸면 랭킹에서 빠져요 (운영자가 대시보드에서)
  reached_at timestamptz not null default now(),   -- 지금 전투력이 된 시각 (동점이면 먼저 도달한 쪽이 위)
  updated_at timestamptz not null default now()
);
create index if not exists rankings_order_idx on public.rankings (power desc, reached_at, user_id) where not hidden;

-- 직접 읽기/쓰기 금지: 아래 함수로만
alter table public.rankings enable row level security;
revoke all on public.rankings from anon, authenticated;

-- 2) 용병 한 명의 전투력 상한. 게임에서 가능한 최고치(만렙·5초월·전설 +5 장비 기준 약 12,400)에 여유를 둔 값.
--    만렙이나 장비 한계를 올리면 이 숫자도 올려 주세요.
create or replace function public.rank_merc_cap() returns int language sql immutable as $$ select 20000 $$;

-- 3) 내 전투력 올리기 --------------------------------------------------------------
-- p_top: [{"id":용병번호,"p":전투력}, ...] 1~4명
create or replace function public.submit_power(p_top jsonb) returns json
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); sv jsonb; glv int; cur public.rankings; e jsonb; m jsonb;
        total int := 0; pw numeric; ids text[] := '{}'; res jsonb := '[]'::jsonb; f int := 0;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  if p_top is null or jsonb_typeof(p_top) <> 'array' or jsonb_array_length(p_top) not between 1 and 4 then
    return json_build_object('ok', false, 'reason', 'bad');
  end if;
  select data, guild_lv into sv, glv from public.saves where user_id = uid;
  if sv is null then return json_build_object('ok', false, 'reason', 'save_first'); end if;

  for e in select value from jsonb_array_elements(p_top) loop
    if jsonb_typeof(e) <> 'object' or jsonb_typeof(e->'id') is distinct from 'number' or jsonb_typeof(e->'p') is distinct from 'number'
       or (e->>'id') = any(ids) then
      return json_build_object('ok', false, 'reason', 'bad');
    end if;
    pw := round((e->>'p')::numeric);
    if pw < 1 or pw > public.rank_merc_cap() then return json_build_object('ok', false, 'reason', 'range'); end if;
    select value into m from jsonb_array_elements(sv->'roster') where value->'id' = e->'id' limit 1;
    if not found then return json_build_object('ok', false, 'reason', 'save_first'); end if;
    ids := ids || (e->>'id');
    total := total + pw::int;
    res := res || jsonb_build_array(jsonb_build_object('p', pw::int,
      'uq', left(m->>'uq',20), 'base', left(m->>'base',20), 'job', left(m->>'job',20), 'gr', left(m->>'gr',2),
      'lv', case when jsonb_typeof(m->'lv') = 'number' then least(greatest((m->>'lv')::numeric,1),999)::int end));
  end loop;
  select coalesce(jsonb_agg(value order by (value->>'p')::int desc), '[]'::jsonb) into res from jsonb_array_elements(res);

  select * into cur from public.rankings where user_id = uid for update;
  -- 급상승 감지(거부하지 않고 기록만): 10분 안에 2배 넘게 + 3,000 이상 상승
  if cur.user_id is not null and cur.updated_at > now() - interval '10 minutes'
     and total > cur.power * 2 and total - cur.power >= 3000 then f := 1; end if;

  insert into public.rankings as r (user_id, power, top, guild_lv) values (uid, total, res, glv)
  on conflict (user_id) do update set power = excluded.power, top = excluded.top, guild_lv = excluded.guild_lv,
    flags = r.flags + f, updated_at = now(),
    reached_at = case when r.power = excluded.power then r.reached_at else now() end;
  return json_build_object('ok', true, 'power', total);
end $$;

-- 4) 랭킹 보기 ---------------------------------------------------------------------
-- 닉네임을 확정(근로계약서 서명)하지 않은 계정은 '모험가 #뒤4자리'로 보여요 (가입 때 적은 이름·구글 이름은 내보내지 않아요).
create or replace function public.get_ranking(p_limit int default 100) returns json
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); n int := least(greatest(coalesce(p_limit,100),1),100); me public.rankings; nset boolean; rows json; cnt bigint; myrank bigint;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  select count(*) into cnt from public.rankings where not hidden;
  select coalesce(json_agg(json_build_object('rank', q.rk, 'nick', q.nick, 'power', q.power, 'top', q.top, 'glv', q.guild_lv, 'me', q.user_id = uid) order by q.rk), '[]'::json)
    into rows from (
      select t.*, case when p.nickname_set then p.nickname else '모험가 #' || coalesce(right(p.player_code,4),'????') end as nick
      from (select r.user_id, r.power, r.top, r.guild_lv, row_number() over (order by r.power desc, r.reached_at, r.user_id) as rk
            from public.rankings r where not r.hidden order by r.power desc, r.reached_at, r.user_id limit n) t
      left join public.profiles p on p.id = t.user_id) q;
  select * into me from public.rankings where user_id = uid;
  if me.user_id is not null and not me.hidden then
    select count(*) + 1 into myrank from public.rankings r
     where not r.hidden and (r.power > me.power or (r.power = me.power and (r.reached_at, r.user_id) < (me.reached_at, me.user_id)));
  end if;
  select p.nickname_set into nset from public.profiles p where p.id = uid;
  return json_build_object('total', cnt, 'list', rows, 'rank', myrank, 'power', me.power, 'nick_set', coalesce(nset, false));
end $$;

-- 5) 실행 권한: 로그인 사용자만 -------------------------------------------------------
revoke all on function public.rank_merc_cap(), public.submit_power(jsonb), public.get_ranking(int) from public, anon, authenticated;
grant execute on function public.submit_power(jsonb), public.get_ranking(int) to authenticated;
