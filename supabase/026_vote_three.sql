-- 대머리듀스 101 · 한 계정 1표 → 3표로 바꾸기 (2026-12-28)
-- 022·025 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요.
-- 이미 들어온 표는 지우지 않아요. 1표를 넣은 사람은 2표를 더 넣을 수 있어요.
--
-- 규칙
--   · 계정 하나에 3표. 3표는 서로 다른 동료에게 한 표씩 (같은 동료에게 2표 이상은 안 돼요).
--   · 넣은 표는 바꾸거나 취소할 수 없어요. 마감되면 더 넣을 수 없어요(022 와 같음).
--   · 내가 누구인지는 로그인 세션(auth.uid())으로만 정하고, 이메일 인증한 계정만 투표할 수 있어요(022 와 같음).
--   · 후보 목록은 027 과 같은 31명이에요(이 파일을 다시 실행해도 곽덕구가 빠지지 않아요).

-- 1) 한 계정이 여러 줄을 가질 수 있게: 기본 키를 (계정, 후보) 로 -------------------------
--    기존 한 줄씩 들어온 표는 그대로 남아요. 같은 계정·같은 후보 두 줄은 키가 막아요.
do $$
begin
  if exists (
    select 1 from pg_constraint c
    where c.conrelid = 'public.vote_ballots'::regclass and c.contype = 'p'
      and array_length(c.conkey, 1) = 1
  ) then
    alter table public.vote_ballots drop constraint vote_ballots_pkey;
    alter table public.vote_ballots add constraint vote_ballots_pkey primary key (user_id, cand);
  end if;
end $$;
create index if not exists vote_ballots_user_idx on public.vote_ballots (user_id);

-- 2) 후보 (027 과 같은 31명: 곽덕구 a20 포함) ------------------------------------------------------------
create or replace function public.vote_cands() returns text[] language sql immutable as $$
  select array['pirate','chunsam','chunbae','minsik','banjjak','dancer','miko','nurse','parade','uniform',
               'gym','angel4','rapper','hanbok','detect','dino','brief','san','fight','ballet',
               'skate','reflect','shark','wbride','windsw','banana','ramen','icemage','cutie','pierrot','a20']
$$;

-- 3) 한 계정이 넣을 수 있는 표 수 --------------------------------------------------------
create or replace function public.vote_max() returns int language sql immutable as $$ select 3 $$;

-- 4) 투표하기 ------------------------------------------------------------------------
--   돌려주는 값: 'ok' 한 표 넣음 / 'dup' 이 동료에게 이미 넣음 / 'full' 3표 다 씀
--               'closed' 마감 / 'bad' 없는 후보
create or replace function public.vote_cast(p_cand text) returns text
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); n int;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  if (select closed from public.vote_meta where id = 1) then return 'closed'; end if;
  if p_cand is null or not (p_cand = any(public.vote_cands())) then return 'bad'; end if;
  -- 같은 계정이 동시에 여러 번 눌러도 3표를 넘지 않게, 계정별로 한 줄씩 차례로 처리
  perform pg_advisory_xact_lock(hashtextextended('vote_cast:' || uid::text, 0));
  if exists (select 1 from public.vote_ballots where user_id = uid and cand = p_cand) then return 'dup'; end if;
  if (select count(*) from public.vote_ballots where user_id = uid) >= public.vote_max() then return 'full'; end if;
  insert into public.vote_ballots(user_id, cand) values (uid, p_cand) on conflict do nothing;
  get diagnostics n = row_count;
  return case when n = 1 then 'ok' else 'dup' end;
end $$;

-- 5) 내 표 (넣은 순서대로 후보 키 목록, 안 했으면 빈 목록) ------------------------------------
drop function if exists public.vote_mine();
create function public.vote_mine() returns text[]
language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(cand order by created_at, cand), '{}'::text[])
  from public.vote_ballots where user_id = auth.uid()
$$;

-- 6) 결과 (후보별 표 수 + 총 표 수 + 참여 인원 + 마감 여부, 누구나) ------------------------------
create or replace function public.vote_results() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'closed', coalesce((select closed from public.vote_meta where id = 1), false),
    'max',    public.vote_max(),
    'total',  (select count(*) from public.vote_ballots where cand = any(public.vote_cands())),
    'voters', (select count(distinct user_id) from public.vote_ballots),
    'counts', coalesce((select jsonb_object_agg(cand, n) from (
                 select cand, count(*)::int as n from public.vote_ballots
                 where cand = any(public.vote_cands()) group by cand) t), '{}'::jsonb))
$$;

-- 7) 권한 -----------------------------------------------------------------------------
revoke all on function public.vote_cands(), public.vote_max(), public.vote_cast(text), public.vote_mine(), public.vote_results() from public;
grant execute on function public.vote_cast(text), public.vote_mine() to authenticated;
grant execute on function public.vote_results(), public.vote_cands(), public.vote_max() to anon, authenticated;

-- 확인 (실행 결과에 "max": 3 이 보이면 정상)
select public.vote_results();
