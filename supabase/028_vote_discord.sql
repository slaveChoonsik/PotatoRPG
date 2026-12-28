-- 대머리듀스 101 · 디스코드에 실시간 1·2·3등 올리기 + 여러 표 한 번에 넣기 (2026-12-28)
-- 026 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요. 이미 들어온 표는 그대로예요.
-- 027(곽덕구 후보)도 이 파일에 들어 있어서 027 을 따로 돌리지 않아도 돼요.
--
-- 하는 일
--   · vote_cast_many: 한 사람이 고른 동료(최대 남은 표 수)를 한 번에 넣어요. 규칙은 026 과 같아요(계정당 3표, 같은 동료 중복 X).
--   · 표가 들어갈 때마다 디스코드 채널에 지금 1·2·3등을 올려요. 3표를 한 번에 넣으면 메시지는 한 번만 가요.
--   · 디스코드 주소(웹후크)는 Supabase Vault 에 'discord_vote_webhook' 이름으로 넣은 값을 읽어요. 이 파일에는 주소가 없어요.
--     Vault 에 값이 없거나 디스코드가 응답하지 않아도 투표는 그대로 돼요(메시지만 안 감).
--   · 누가 누구에게 투표했는지는 디스코드에 보내지 않아요. 순위와 표 수만 보내요.

-- 0) 서버에서 바깥 주소로 보내는 기능(pg_net) 켜기 -------------------------------------------
do $$ begin
  create extension if not exists pg_net;
exception when others then raise notice 'pg_net 을 켜지 못했어요(디스코드 알림만 안 가요): %', sqlerrm;
end $$;

-- 1) 후보 (027 과 같은 31명) ------------------------------------------------------------
create or replace function public.vote_cands() returns text[] language sql immutable as $$
  select array['pirate','chunsam','chunbae','minsik','banjjak','dancer','miko','nurse','parade','uniform','gym','angel4','rapper','hanbok','detect','dino','brief','san','fight','ballet','skate','reflect','shark','wbride','windsw','banana','ramen','icemage','cutie','pierrot','a20']
$$;

-- 2) 디스코드에 보여 줄 이름 (투표 페이지 vote/index.html 의 CANDS 와 같아야 해요) -----------------
create or replace function public.vote_names() returns jsonb language sql immutable as $$
  select jsonb_build_object(
    'cutie','김귀여움',
    'pirate','최루피',
    'chunsam','춘삼이',
    'chunbae','춘배',
    'minsik','민식이',
    'banjjak','반짝',
    'miko','임무녀',
    'dancer','부채킹',
    'nurse','나간호',
    'parade','강축제',
    'uniform','복학왕',
    'gym','정체육',
    'angel4','김천사',
    'rapper','대홍원',
    'hanbok','윤전통',
    'icemage','박영하',
    'detect','가난',
    'dino','이디노',
    'brief','제로세븐',
    'san','박산',
    'fight','전격투',
    'ballet','진발레',
    'skate','스케맨',
    'windsw','이윈드',
    'banana','권만득',
    'ramen','명라면',
    'reflect','김반사',
    'shark','임상어',
    'wbride','최신부',
    'pierrot','한건실',
    'a20','곽덕구')
$$;

-- 3) 디스코드에 지금 1·2·3등 보내기 (실패해도 투표에는 영향 없음) ---------------------------------
create or replace function public.vote_notify() returns void
language plpgsql security definer set search_path = public as $$
declare
  hook text; msg text; tot int; voters int; nm jsonb := public.vote_names();
  medals text[] := array['🥇','🥈','🥉']; r record; i int := 0;
begin
  begin
    select decrypted_secret into hook from vault.decrypted_secrets where name = 'discord_vote_webhook' limit 1;
  exception when others then hook := null;
  end;
  if hook is null or hook !~ '^https://(discord\.com|discordapp\.com|canary\.discord\.com|ptb\.discord\.com)/api/webhooks/' then return; end if;

  select count(*) into tot from public.vote_ballots where cand = any(public.vote_cands());
  select count(distinct user_id) into voters from public.vote_ballots;
  msg := format('🗳️ **대머리듀스 101 실시간 순위** (총 %s표 · %s명 참여)', tot, voters);
  for r in
    select cand, count(*)::int as n from public.vote_ballots
    where cand = any(public.vote_cands())
    group by cand
    order by count(*) desc, array_position(array['cutie','pirate','chunsam','chunbae','minsik','banjjak','miko','dancer','nurse','parade','uniform','gym','angel4','rapper','hanbok','icemage','detect','dino','brief','san','fight','ballet','skate','windsw','banana','ramen','reflect','shark','wbride','pierrot','a20'], cand)
    limit 3
  loop
    i := i + 1;
    msg := msg || E'\n' || medals[i] || ' ' || coalesce(nm->>r.cand, r.cand) || ' — ' || r.n || '표';
  end loop;
  msg := msg || E'\n투표하러 가기: https://slavechoonsik.github.io/PotatoRPG/vote/';

  begin
    perform net.http_post(
      url := hook,
      body := jsonb_build_object('username', '대머리듀스 101', 'content', msg,
                                 'allowed_mentions', jsonb_build_object('parse', jsonb_build_array())),
      headers := jsonb_build_object('Content-Type', 'application/json'));
  exception when others then null;   -- 디스코드 쪽 문제로 투표가 실패하지 않게
  end;
end $$;

-- 4) 한 표 넣기 (026 과 같음 + 들어가면 디스코드 알림) ------------------------------------------
--   돌려주는 값: 'ok' / 'dup' 이미 넣음 / 'full' 3표 다 씀 / 'closed' 마감 / 'bad' 없는 후보
create or replace function public.vote_cast(p_cand text) returns text
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); n int;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  if (select closed from public.vote_meta where id = 1) then return 'closed'; end if;
  if p_cand is null or not (p_cand = any(public.vote_cands())) then return 'bad'; end if;
  perform pg_advisory_xact_lock(hashtextextended('vote_cast:' || uid::text, 0));
  if exists (select 1 from public.vote_ballots where user_id = uid and cand = p_cand) then return 'dup'; end if;
  if (select count(*) from public.vote_ballots where user_id = uid) >= public.vote_max() then return 'full'; end if;
  insert into public.vote_ballots(user_id, cand) values (uid, p_cand) on conflict do nothing;
  get diagnostics n = row_count;
  if n = 1 then perform public.vote_notify(); return 'ok'; end if;
  return 'dup';
end $$;

-- 5) 여러 표 한 번에 넣기 (디스코드 알림은 한 번만) ---------------------------------------------
--   돌려주는 값: {"ok":[...], "dup":[...], "bad":[...], "stop": null | "full" | "closed"}
create or replace function public.vote_cast_many(p_cands text[]) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid(); k text; n int; used int;
  ok text[] := '{}'; dup text[] := '{}'; bad text[] := '{}'; stop text := null;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  if p_cands is null or array_length(p_cands, 1) is null or array_length(p_cands, 1) > 10 then
    return jsonb_build_object('ok', '[]'::jsonb, 'dup', '[]'::jsonb, 'bad', '[]'::jsonb, 'stop', null);
  end if;
  if (select closed from public.vote_meta where id = 1) then
    return jsonb_build_object('ok', '[]'::jsonb, 'dup', '[]'::jsonb, 'bad', '[]'::jsonb, 'stop', 'closed');
  end if;
  perform pg_advisory_xact_lock(hashtextextended('vote_cast:' || uid::text, 0));
  select count(*) into used from public.vote_ballots where user_id = uid;
  foreach k in array p_cands loop
    if k is null or not (k = any(public.vote_cands())) then bad := bad || k; continue; end if;
    if k = any(ok) or exists (select 1 from public.vote_ballots where user_id = uid and cand = k) then dup := dup || k; continue; end if;
    if used >= public.vote_max() then stop := 'full'; exit; end if;
    insert into public.vote_ballots(user_id, cand) values (uid, k) on conflict do nothing;
    get diagnostics n = row_count;
    if n = 1 then ok := ok || k; used := used + 1; else dup := dup || k; end if;
  end loop;
  if array_length(ok, 1) is not null then perform public.vote_notify(); end if;
  return jsonb_build_object('ok', to_jsonb(ok), 'dup', to_jsonb(dup), 'bad', to_jsonb(bad), 'stop', stop);
end $$;

-- 6) 권한 -----------------------------------------------------------------------------
revoke all on function public.vote_names(), public.vote_notify(), public.vote_cast(text), public.vote_cast_many(text[]), public.vote_cands() from public;
revoke all on function public.vote_names(), public.vote_notify() from anon, authenticated;
grant execute on function public.vote_cast(text), public.vote_cast_many(text[]) to authenticated;
grant execute on function public.vote_cands() to anon, authenticated;

-- 확인 (31 이 나오면 정상)
select array_length(public.vote_cands(), 1) as candidates;

-- 디스코드 연결 시험(선택): 아래 줄 앞의 -- 를 지우고 그 줄만 실행하면 지금 순위가 디스코드에 한 번 올라가요.
-- select public.vote_notify();
