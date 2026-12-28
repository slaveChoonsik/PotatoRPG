-- 대머리듀스 101 · 후보에 곽덕구(a20, 새 ★4 A20 대머리) 추가 (2026-12-28)
-- 025 다음에 SQL Editor 에서 한 번 실행. 후보 목록 함수(vote_cands)만 바꿔요. 이미 들어온 표·다른 함수는 그대로예요.
create or replace function public.vote_cands() returns text[] language sql immutable as $$
  select array['pirate','chunsam','chunbae','minsik','banjjak','dancer','miko','nurse','parade','uniform',
               'gym','angel4','rapper','hanbok','detect','dino','brief','san','fight','ballet',
               'skate','reflect','shark','wbride','windsw','banana','ramen','icemage','cutie','pierrot','a20']
$$;
revoke all on function public.vote_cands() from public;
grant execute on function public.vote_cands() to anon, authenticated;

-- 확인 (31 이 나오면 정상)
select array_length(public.vote_cands(), 1) as candidates;
