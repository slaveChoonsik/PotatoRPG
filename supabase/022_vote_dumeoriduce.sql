-- 대머리듀스 101 · 오픈 전 ★4 동료 인기 투표 (vote/ 페이지)
-- 001 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요(이미 들어온 표는 지우지 않아요).
-- 새 테이블(vote_ballots, vote_meta)과 새 함수(vote_*)만 만들어요. 기존 테이블·함수·데이터는 바꾸거나 지우지 않아요.
--
-- 서버가 하는 일
--   · 투표는 게임과 같은 계정으로만 해요. 내가 누구인지는 로그인 세션(auth.uid())으로만 정하고, 이메일 인증을 마친 계정만 투표할 수 있어요.
--   · 한 계정 = 한 표. 표는 계정 ID를 기본 키로 저장해서 두 번째 표는 서버가 받지 않아요(바꾸기·취소도 없음).
--   · 결과(후보별 표 수)는 로그인 없이도 누구나 볼 수 있어요. 누가 누구에게 투표했는지는 아무에게도 내보내지 않아요.
--   · 투표 마감: 아래 맨 끝의 update 줄을 실행하면 마감돼요(결과는 계속 보임).

-- 1) 테이블 ------------------------------------------------------------------------
create table if not exists public.vote_ballots (
  user_id    uuid primary key references auth.users(id) on delete cascade,   -- 한 계정 한 줄 = 한 표
  cand       text not null,                                                  -- 후보 키 (게임 UNIQ 키, 예: 'pirate')
  created_at timestamptz not null default now()
);
create index if not exists vote_ballots_cand_idx on public.vote_ballots (cand);

create table if not exists public.vote_meta (       -- 설정 한 줄
  id     int primary key default 1 check (id = 1),
  closed boolean not null default false
);
insert into public.vote_meta(id) values (1) on conflict do nothing;

-- 직접 읽기/쓰기 금지: 아래 함수로만
alter table public.vote_ballots enable row level security;
alter table public.vote_meta    enable row level security;
revoke all on public.vote_ballots, public.vote_meta from anon, authenticated;

-- 2) 후보 (게임의 기본 ★4 = UNIQ gr:'E' 28명. 페이지 vote/index.html 의 CANDS 와 같아야 해요) ----
create or replace function public.vote_cands() returns text[] language sql immutable as $$
  select array['pirate','chunsam','chunbae','minsik','banjjak','dancer','miko','nurse','parade','uniform',
               'gym','angel4','rapper','hanbok','detect','dino','brief','san','fight','ballet',
               'skate','reflect','shark','wbride','windsw','banana','ramen','icemage']
$$;

-- 3) 투표하기 ------------------------------------------------------------------------
--   돌려주는 값: 'ok' 투표 완료 / 'already' 이미 투표함 / 'closed' 마감 / 'bad' 없는 후보
create or replace function public.vote_cast(p_cand text) returns text
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); n int;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  if (select closed from public.vote_meta where id = 1) then return 'closed'; end if;
  if p_cand is null or not (p_cand = any(public.vote_cands())) then return 'bad'; end if;
  insert into public.vote_ballots(user_id, cand) values (uid, p_cand) on conflict (user_id) do nothing;
  get diagnostics n = row_count;
  return case when n = 1 then 'ok' else 'already' end;
end $$;

-- 4) 내 투표 (안 했으면 null) ----------------------------------------------------------
create or replace function public.vote_mine() returns text
language sql stable security definer set search_path = public as $$
  select cand from public.vote_ballots where user_id = auth.uid()
$$;

-- 5) 결과 (후보별 표 수 + 마감 여부, 누구나) --------------------------------------------
create or replace function public.vote_results() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'closed', coalesce((select closed from public.vote_meta where id = 1), false),
    'total',  (select count(*) from public.vote_ballots),
    'counts', coalesce((select jsonb_object_agg(cand, n) from (
                 select cand, count(*)::int as n from public.vote_ballots
                 where cand = any(public.vote_cands()) group by cand) t), '{}'::jsonb))
$$;

-- 6) 권한 -----------------------------------------------------------------------------
revoke all on function public.vote_cands(), public.vote_cast(text), public.vote_mine(), public.vote_results() from public;
grant execute on function public.vote_cast(text), public.vote_mine() to authenticated;
grant execute on function public.vote_results() to anon, authenticated;
grant execute on function public.vote_cands() to anon, authenticated;

-- 확인 (실행 결과에 {"closed": false, "total": 0, ...} 처럼 나오면 정상)
select public.vote_results();

-- 투표 마감할 때만 아래 줄 앞의 -- 를 지우고 그 줄만 실행:
-- update public.vote_meta set closed = true where id = 1;
-- 다시 열 때:
-- update public.vote_meta set closed = false where id = 1;
