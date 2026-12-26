-- 용병 길드 RPG · 지하 도박장 세븐포커 (사람끼리 2~4인, 도박장 코인을 칩으로 걸기)
-- 003(닉네임) 다음 아무 때나 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요.
-- 새 테이블(poker_*)과 pk_* 함수만 만들어요. 기존 테이블·함수·세이브 데이터는 바꾸거나 지우지 않아요.
--
-- 규칙 (한국식 세븐포커)
--   · 참가비(앤티) = 방 단위(100/500/1000). 처음 3장(모두 비공개) → 그중 1장을 골라 공개
--   · 4번째 카드(공개) 뒤부터 베팅. 5·6번째 공개, 7번째 비공개. 베팅은 4구·5구·6구·7구 네 번.
--   · 매 베팅마다 공개 카드 족보가 가장 높은 사람(보스)부터 시계 방향.
--   · 체크(아무도 안 걸었을 때) · 삥(=참가비만큼) · 콜 · 따당(앞 베팅의 2배) · 하프(콜 + 판돈의 1/2) · 풀(콜 + 판돈) · 올인 · 다이.
--     레이즈 횟수 제한 없음, 칩이 모자라면 가진 만큼 올인. 올인이 있으면 사이드 팟으로 나눔.
--   · 족보: 로티플 > 백스티플 > 스티플 > 포카드 > 풀하우스 > 플러시 > 마운틴 > 백스트레이트 > 스트레이트 > 트리플 > 투페어 > 원페어 > 탑.
--     같은 족보·같은 숫자면 가장 높은 카드의 무늬(♠ > ◆ > ♥ > ♣)로 가려서 무승부 없음.
--   · 차례마다 20초(처음 공개 카드 고르기 15초). 시간이 지나면 체크할 수 있으면 체크, 아니면 다이. 연속 3번 시간 초과면 자리에서 일어남.
--
-- 서버가 하는 일 (부정 방지)
--   · 내가 누구인지는 로그인 세션(auth.uid())으로만 정해요. 카드는 서버가 섞고 나누며, 남은 카드·남의 비공개 카드는 절대 내려주지 않아요.
--   · 칩은 서버 지갑(poker_wallet)에만 있어요. 판 진행·정산·칩 이동은 모두 이 함수들 안에서만 일어나요.
--   · 코인 → 칩 넣기는 세이브의 코인을 서버가 확인할 수 없어서 하루 한도(pk_dep_cap)를 둬요. 기록은 poker_bank 에 남아요.
--   · 시간 초과 처리는 같은 방 사람이 상태를 물을 때(pk_state) 서버가 해요(따로 예약 작업 없음).

do $$ begin
  if not exists(select 1 from information_schema.columns where table_schema='public' and table_name='profiles' and column_name='nickname_set') then
    raise exception '003_nickname.sql 을 먼저 실행해 주세요';
  end if;
end $$;

-- 1) 테이블 ------------------------------------------------------------------------
create table if not exists public.poker_wallet (
  user_id uuid primary key references auth.users(id) on delete cascade,
  chips bigint not null default 0 check (chips >= 0),
  updated_at timestamptz not null default now()
);
create table if not exists public.poker_bank (           -- 넣기·빼기 기록
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('dep','wd')),
  amount bigint not null check (amount > 0),
  day date not null default ((now() at time zone 'Asia/Seoul')::date),
  created_at timestamptz not null default now()
);
create index if not exists poker_bank_u_idx on public.poker_bank (user_id, day);

create table if not exists public.poker_rooms (
  id bigserial primary key,
  stake int not null check (stake in (100,500,1000)),
  hand_id bigint,
  next_start timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.poker_seats (
  room_id bigint not null references public.poker_rooms(id) on delete cascade,
  seat smallint not null check (seat between 0 and 3),
  user_id uuid not null unique references auth.users(id) on delete cascade,   -- 한 사람은 한 자리만
  stack bigint not null check (stack >= 0),
  tmo smallint not null default 0,                    -- 연속 시간 초과
  last_seen timestamptz not null default now(),
  primary key (room_id, seat)
);
create table if not exists public.poker_hands (
  id bigserial primary key,
  room_id bigint not null references public.poker_rooms(id) on delete cascade,
  deck int[] not null,                                -- 남은 카드 (절대 내려주지 않음)
  phase text not null,                                -- pick / b4 / b5 / b6 / b7 / done
  cur_bet bigint not null default 0,                  -- 이번 라운드 가장 큰 베팅
  last_raise bigint not null default 0,               -- 마지막 베팅·레이즈 크기(따당 기준)
  turn smallint,
  deadline timestamptz,
  result jsonb,
  started_at timestamptz not null default now()
);
create table if not exists public.poker_hand_players (
  hand_id bigint not null references public.poker_hands(id) on delete cascade,
  seat smallint not null,
  user_id uuid not null,
  cards int[] not null default '{}',
  opened boolean[] not null default '{}',
  picked boolean not null default false,
  folded boolean not null default false,
  allin boolean not null default false,
  acted boolean not null default false,
  bet_round bigint not null default 0,
  bet_total bigint not null default 0,
  primary key (hand_id, seat)
);
create table if not exists public.poker_log (
  id bigserial primary key,
  room_id bigint not null references public.poker_rooms(id) on delete cascade,
  hand_id bigint,
  msg jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists poker_log_room_idx on public.poker_log (room_id, id desc);

-- 직접 읽기/쓰기 금지: 아래 함수로만
do $$ declare t text; begin
  foreach t in array array['poker_wallet','poker_bank','poker_rooms','poker_seats','poker_hands','poker_hand_players','poker_log'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- 2) 내부용 ------------------------------------------------------------------------
create or replace function public.pk_dep_cap() returns bigint language sql immutable as $$ select 200000::bigint $$;  -- 하루 넣기 한도(코인)
create or replace function public.pk_turn_sec() returns int language sql immutable as $$ select 20 $$;
create or replace function public.pk_pick_sec() returns int language sql immutable as $$ select 15 $$;

create or replace function public.pk_nick(p uuid) returns text language sql stable security definer set search_path = public as $$
  select coalesce((select case when nickname_set then nickname else '모험가 #' || coalesce(right(player_code,4),'????') end from public.profiles where id = p), '모험가') $$;

-- 5~7장 중 가장 좋은 5장 점수 (카드: 0~51, 숫자 = c%13 (0=2 … 12=A), 무늬 = c/13 (0♣ 1♥ 2◆ 3♠))
-- 점수 = 족보 × 32^6 + 비교 숫자 5개(숫자×2, 백스트레이트 꼭대기 23) + 가장 높은 카드 무늬
create or replace function public.pk_score5(c int[]) returns bigint language plpgsql immutable as $$
declare r int[]; s int[]; cnt int[] := array_fill(0, array[13]); hs int[] := array_fill(-1, array[13]);
  fl boolean; st int := -1; cat int; tb int[] := '{}'; grp int[] := '{}'; i int; k int; suit int; v bigint;
begin
  for i in 1..5 loop r[i] := c[i] % 13; s[i] := c[i] / 13; cnt[r[i]+1] := cnt[r[i]+1] + 1; hs[r[i]+1] := greatest(hs[r[i]+1], s[i]); end loop;
  fl := s[1]=s[2] and s[2]=s[3] and s[3]=s[4] and s[4]=s[5];
  if (select count(*) from unnest(cnt) x where x = 1) = 5 then
    if (select max(x) from unnest(r) x) - (select min(x) from unnest(r) x) = 4 then st := (select max(x) from unnest(r) x) * 2;
    elsif cnt[13]=1 and cnt[1]=1 and cnt[2]=1 and cnt[3]=1 and cnt[4]=1 then st := 23; end if;   -- A2345 = 백스트레이트(마운틴 다음)
  end if;
  -- 숫자 묶음: 개수 많은 순 → 숫자 높은 순
  for k in reverse 4..1 loop for i in reverse 13..1 loop if cnt[i] = k then grp := grp || (i-1); end if; end loop; end loop;
  if st >= 0 and fl then cat := case when st = 24 then 9 else 8 end; tb := array[st,0,0,0,0];
  elsif cnt[grp[1]+1] = 4 then cat := 7;
  elsif cnt[grp[1]+1] = 3 and cnt[grp[2]+1] = 2 then cat := 6;
  elsif fl then cat := 5;
  elsif st >= 0 then cat := 4; tb := array[st,0,0,0,0];
  elsif cnt[grp[1]+1] = 3 then cat := 3;
  elsif cnt[grp[1]+1] = 2 and cnt[grp[2]+1] = 2 then cat := 2;
  elsif cnt[grp[1]+1] = 2 then cat := 1;
  else cat := 0; end if;
  if array_length(tb,1) is null then tb := '{}'; foreach i in array grp loop tb := tb || (i*2); end loop; while array_length(tb,1) < 5 loop tb := tb || 0; end loop; end if;
  suit := case when st = 23 then hs[13] else hs[grp[1]+1] end;
  v := cat;
  for i in 1..5 loop v := v * 32 + tb[i]; end loop;
  return v * 4 + suit;
end $$;

-- 7장(또는 5~6장) 최고 점수
create or replace function public.pk_best(c int[]) returns bigint language plpgsql immutable as $$
declare n int := coalesce(array_length(c,1),0); a int; b int; d int; e int; f int; best bigint := -1; v bigint;
begin
  if n < 5 then return public.pk_partial(c); end if;
  for a in 1..n-4 loop for b in a+1..n-3 loop for d in b+1..n-2 loop for e in d+1..n-1 loop for f in e+1..n loop
    v := public.pk_score5(array[c[a],c[b],c[d],c[e],c[f]]); if v > best then best := v; end if;
  end loop; end loop; end loop; end loop; end loop;
  return best;
end $$;

-- 공개 카드 1~4장의 족보 점수(보스 정하기): 원페어·투페어·트리플·포카드만 봄
create or replace function public.pk_partial(c int[]) returns bigint language plpgsql immutable as $$
declare cnt int[] := array_fill(0, array[13]); hs int[] := array_fill(-1, array[13]); grp int[] := '{}'; i int; k int; cat int := 0; v bigint; x int;
begin
  if coalesce(array_length(c,1),0) = 0 then return -1; end if;
  foreach x in array c loop cnt[x%13+1] := cnt[x%13+1] + 1; hs[x%13+1] := greatest(hs[x%13+1], x/13); end loop;
  for k in reverse 4..1 loop for i in reverse 13..1 loop if cnt[i] = k then grp := grp || (i-1); end if; end loop; end loop;
  if cnt[grp[1]+1] = 4 then cat := 7; elsif cnt[grp[1]+1] = 3 then cat := 3;
  elsif cnt[grp[1]+1] = 2 and array_length(grp,1) > 1 and cnt[grp[2]+1] = 2 then cat := 2;
  elsif cnt[grp[1]+1] = 2 then cat := 1; end if;
  v := cat;
  for i in 1..5 loop v := v * 32 + coalesce(grp[i]*2, 0); end loop;
  return v * 4 + hs[grp[1]+1];
end $$;

create or replace function public.pk_hand_name(v bigint) returns text language sql immutable as $$
  select case (v / 4 / 33554432)::int    -- 32^5
    when 9 then '로열 스트레이트 플러시'
    when 8 then case when (v/4/1048576)%32 = 23 then '백 스트레이트 플러시' else '스트레이트 플러시' end
    when 7 then '포카드' when 6 then '풀하우스' when 5 then '플러시'
    when 4 then case (v/4/1048576)%32 when 24 then '마운틴' when 23 then '백 스트레이트' else '스트레이트' end
    when 3 then '트리플' when 2 then '투페어' when 1 then '원페어' else '탑' end $$;

create or replace function public.pk_log(p_room bigint, p_hand bigint, p_msg jsonb) returns void language sql security definer set search_path = public as $$
  insert into public.poker_log(room_id, hand_id, msg) values (p_room, p_hand, p_msg);
  delete from public.poker_log where room_id = p_room and id < (select min(id) from (select id from public.poker_log where room_id = p_room order by id desc limit 60) q) $$;

-- 판에 남아 행동할 수 있는 사람(다이·올인 아님)
create or replace function public.pk_can_act(p_hand bigint) returns int language sql stable security definer set search_path = public as $$
  select count(*)::int from public.poker_hand_players where hand_id = p_hand and not folded and not allin $$;
create or replace function public.pk_alive(p_hand bigint) returns int language sql stable security definer set search_path = public as $$
  select count(*)::int from public.poker_hand_players where hand_id = p_hand and not folded $$;

-- seat 다음(시계 방향) 행동할 사람
create or replace function public.pk_next_seat(p_hand bigint, p_from int) returns int language plpgsql stable security definer set search_path = public as $$
declare i int; s int;
begin
  for i in 1..4 loop s := (p_from + i) % 4;
    if exists(select 1 from public.poker_hand_players where hand_id = p_hand and seat = s and not folded and not allin) then return s; end if;
  end loop; return null;
end $$;

-- 보스(공개 카드 족보가 가장 높은 사람) 자리
create or replace function public.pk_boss(p_hand bigint) returns int language plpgsql stable security definer set search_path = public as $$
declare r record; best bigint := -2; bs int; oc int[]; v bigint; i int;
begin
  for r in select * from public.poker_hand_players where hand_id = p_hand and not folded and not allin order by seat loop
    oc := '{}'; for i in 1..coalesce(array_length(r.cards,1),0) loop if r.opened[i] then oc := oc || r.cards[i]; end if; end loop;
    v := public.pk_partial(oc); if v > best then best := v; bs := r.seat; end if;
  end loop; return bs;
end $$;

-- 카드 한 장씩 나눠 주기 (살아 있는 사람 전부)
create or replace function public.pk_deal(p_hand bigint, p_open boolean) returns void language plpgsql security definer set search_path = public as $$
declare h record; r record; c int;
begin
  select * into h from public.poker_hands where id = p_hand for update;
  for r in select * from public.poker_hand_players where hand_id = p_hand and not folded order by seat loop
    c := h.deck[1]; h.deck := h.deck[2:];
    update public.poker_hand_players set cards = cards || c, opened = opened || p_open where hand_id = p_hand and seat = r.seat;
  end loop;
  update public.poker_hands set deck = h.deck where id = p_hand;
end $$;

-- 새 베팅 라운드 시작 (공개 카드 한 장 나눈 뒤)
create or replace function public.pk_round(p_hand bigint, p_phase text) returns void language plpgsql security definer set search_path = public as $$
declare b int; rid bigint;
begin
  update public.poker_hand_players set bet_round = 0, acted = false where hand_id = p_hand;
  b := public.pk_boss(p_hand);
  update public.poker_hands set phase = p_phase, cur_bet = 0, last_raise = 0, turn = b,
    deadline = now() + make_interval(secs => public.pk_turn_sec()) where id = p_hand returning room_id into rid;
  perform public.pk_log(rid, p_hand, jsonb_build_object('t','round','phase',p_phase,'boss',b));
  if public.pk_can_act(p_hand) <= 1 then perform public.pk_advance(p_hand); end if;   -- 행동할 사람이 1명 이하면 바로 다음 카드
end $$;

-- 라운드 끝 → 다음 카드 또는 쇼다운
create or replace function public.pk_advance(p_hand bigint) returns void language plpgsql security definer set search_path = public as $$
declare h record; nphase text;
begin
  select * into h from public.poker_hands where id = p_hand for update;
  if h.phase = 'done' then return; end if;
  if public.pk_alive(p_hand) <= 1 then perform public.pk_finish(p_hand); return; end if;
  -- 남은 사람이 모두 올인(또는 1명만 행동 가능하고 그 사람이 콜 맞춤)이면 끝까지 카드를 다 나누고 쇼다운
  nphase := case h.phase when 'pick' then 'b4' when 'b4' then 'b5' when 'b5' then 'b6' when 'b6' then 'b7' else 'show' end;
  if nphase = 'show' then perform public.pk_finish(p_hand); return; end if;
  perform public.pk_deal(p_hand, nphase <> 'b7');
  if public.pk_can_act(p_hand) <= 1 then
    update public.poker_hands set phase = nphase where id = p_hand;
    perform public.pk_advance(p_hand); return;
  end if;
  perform public.pk_round(p_hand, nphase);
end $$;

-- 쇼다운·정산 (사이드 팟)
create or replace function public.pk_finish(p_hand bigint) returns void language plpgsql security definer set search_path = public as $$
declare h record; r record; lv bigint; prev bigint := 0; pot bigint; win record; res jsonb := '[]'::jsonb; pots jsonb := '[]'::jsonb;
  alive int; show boolean; wins jsonb := '{}'::jsonb; sc jsonb := '{}'::jsonb; amt bigint;
begin
  select * into h from public.poker_hands where id = p_hand for update;
  if h.phase = 'done' then return; end if;
  alive := public.pk_alive(p_hand); show := alive > 1;
  for r in select * from public.poker_hand_players where hand_id = p_hand and not folded loop
    sc := sc || jsonb_build_object(r.seat::text, public.pk_best(r.cards));
  end loop;
  -- 낸 금액 단계별로 팟을 나눔
  for lv in select distinct bet_total from public.poker_hand_players where hand_id = p_hand and bet_total > 0 order by bet_total loop
    select coalesce(sum(least(bet_total, lv) - least(bet_total, prev)),0) into pot from public.poker_hand_players where hand_id = p_hand;
    if pot > 0 then
      select p.seat, p.user_id into win from public.poker_hand_players p
        where p.hand_id = p_hand and not p.folded and p.bet_total >= lv
        order by (sc->>p.seat::text)::bigint desc limit 1;
      if win.seat is null then   -- 이 단계까지 낸 사람이 모두 다이 → 살아 있는 사람 중 최고에게
        select p.seat, p.user_id into win from public.poker_hand_players p where p.hand_id = p_hand and not p.folded order by (sc->>p.seat::text)::bigint desc limit 1;
      end if;
      wins := wins || jsonb_build_object(win.seat::text, coalesce((wins->>win.seat::text)::bigint,0) + pot);
      if jsonb_array_length(pots) > 0 and (pots->-1->>'seat')::int = win.seat then   -- 같은 사람이 가져가는 팟은 하나로
        pots := jsonb_set(pots, array[(jsonb_array_length(pots)-1)::text,'amt'], to_jsonb((pots->-1->>'amt')::bigint + pot));
      else pots := pots || jsonb_build_array(jsonb_build_object('amt',pot,'seat',win.seat)); end if;
    end if;
    prev := lv;
  end loop;
  for r in select * from jsonb_each_text(wins) loop
    amt := r.value::bigint;
    update public.poker_seats set stack = stack + amt where room_id = h.room_id and seat = r.key::int
      and user_id = (select user_id from public.poker_hand_players where hand_id = p_hand and seat = r.key::int);
    if not found then   -- 이긴 사람이 이미 자리를 떠났으면 지갑으로
      update public.poker_wallet set chips = chips + amt, updated_at = now() where user_id = (select user_id from public.poker_hand_players where hand_id = p_hand and seat = r.key::int);
    end if;
  end loop;
  for r in select * from public.poker_hand_players where hand_id = p_hand order by seat loop
    res := res || jsonb_build_array(jsonb_build_object('seat',r.seat,'nick',public.pk_nick(r.user_id),'folded',r.folded,
      'cards', case when show and not r.folded then to_jsonb(r.cards) else null end,
      'hand', case when show and not r.folded then public.pk_hand_name((sc->>r.seat::text)::bigint) else null end,
      'won', coalesce((wins->>r.seat::text)::bigint,0), 'bet', r.bet_total));
  end loop;
  update public.poker_hands set phase = 'done', turn = null, deadline = null,
    result = jsonb_build_object('show',show,'players',res,'pots',pots) where id = p_hand;
  update public.poker_rooms set next_start = now() + interval '7 seconds' where id = h.room_id;
  perform public.pk_log(h.room_id, p_hand, jsonb_build_object('t','end','pots',pots));
end $$;

-- 칩 내기 (가진 것보다 많으면 올인)
create or replace function public.pk_pay(p_hand bigint, p_seat int, p_amt bigint) returns bigint language plpgsql security definer set search_path = public as $$
declare rid bigint; st bigint; pay bigint;
begin
  select room_id into rid from public.poker_hands where id = p_hand;
  select stack into st from public.poker_seats where room_id = rid and seat = p_seat for update;
  pay := least(greatest(p_amt,0), coalesce(st,0));
  update public.poker_seats set stack = stack - pay where room_id = rid and seat = p_seat;
  update public.poker_hand_players set bet_round = bet_round + pay, bet_total = bet_total + pay,
    allin = (coalesce(st,0) - pay) = 0 where hand_id = p_hand and seat = p_seat;
  return pay;
end $$;

-- 한 사람의 행동 처리 (시간 초과 포함). p_auto=true 면 시간 초과
create or replace function public.pk_do(p_hand bigint, p_seat int, p_act text, p_auto boolean) returns json language plpgsql security definer set search_path = public as $$
declare h record; me record; potv bigint; callv bigint; target bigint; raise boolean := false; nx int; rid bigint; act text := p_act; paid bigint;
begin
  select * into h from public.poker_hands where id = p_hand for update;
  rid := h.room_id;
  if h.phase not in ('b4','b5','b6','b7') or h.turn is distinct from p_seat then return json_build_object('ok',false,'err','차례가 아니에요'); end if;
  select * into me from public.poker_hand_players where hand_id = p_hand and seat = p_seat;
  select coalesce(sum(bet_total),0) into potv from public.poker_hand_players where hand_id = p_hand;
  callv := greatest(h.cur_bet - me.bet_round, 0);
  if act = 'check' and callv > 0 then act := case when p_auto then 'die' else null end; end if;
  if act is null then return json_build_object('ok',false,'err','체크할 수 없어요'); end if;
  if act = 'bbing' and h.cur_bet > 0 then return json_build_object('ok',false,'err','이미 베팅이 있어요'); end if;
  if act = 'ddadang' and h.cur_bet = 0 then return json_build_object('ok',false,'err','따당은 앞 베팅이 있을 때만'); end if;
  case act
    when 'die' then update public.poker_hand_players set folded = true, acted = true where hand_id = p_hand and seat = p_seat;
    when 'check' then update public.poker_hand_players set acted = true where hand_id = p_hand and seat = p_seat;
    when 'call' then perform public.pk_pay(p_hand, p_seat, callv);
    when 'allin' then target := me.bet_round + (select stack from public.poker_seats where room_id = rid and seat = p_seat);
         perform public.pk_pay(p_hand, p_seat, target - me.bet_round); raise := target > h.cur_bet;
    else
      target := case act
        when 'bbing'   then (select stake from public.poker_rooms where id = rid)
        when 'ddadang' then h.cur_bet * 2
        when 'half'    then h.cur_bet + (potv + callv) / 2
        when 'full'    then h.cur_bet + (potv + callv)
        else null end;
      if target is null then return json_build_object('ok',false,'err','모르는 행동'); end if;
      target := greatest(target, h.cur_bet + (select stake from public.poker_rooms where id = rid));   -- 최소 레이즈 = 참가비
      paid := public.pk_pay(p_hand, p_seat, target - me.bet_round);
      raise := me.bet_round + paid > h.cur_bet;
  end case;
  update public.poker_hand_players set acted = true where hand_id = p_hand and seat = p_seat;
  if raise then
    select bet_round into target from public.poker_hand_players where hand_id = p_hand and seat = p_seat;
    update public.poker_hands set last_raise = target - cur_bet, cur_bet = target where id = p_hand;
    update public.poker_hand_players set acted = false where hand_id = p_hand and seat <> p_seat and not folded and not allin;
  end if;
  update public.poker_seats set tmo = case when p_auto then tmo + 1 else 0 end where room_id = rid and seat = p_seat;
  perform public.pk_log(rid, p_hand, jsonb_build_object('t','act','seat',p_seat,'act',act,'auto',p_auto,
    'bet',(select bet_round from public.poker_hand_players where hand_id = p_hand and seat = p_seat)));
  -- 다음 차례
  select * into h from public.poker_hands where id = p_hand;
  if public.pk_alive(p_hand) <= 1 then perform public.pk_finish(p_hand); return json_build_object('ok',true); end if;
  if not exists(select 1 from public.poker_hand_players where hand_id = p_hand and not folded and not allin
                and (not acted or bet_round < h.cur_bet)) then
    perform public.pk_advance(p_hand); return json_build_object('ok',true);
  end if;
  nx := public.pk_next_seat(p_hand, p_seat);
  update public.poker_hands set turn = nx, deadline = now() + make_interval(secs => public.pk_turn_sec()) where id = p_hand;
  return json_build_object('ok',true);
end $$;

-- 공개할 카드 고르기 끝 → 4번째 카드
create or replace function public.pk_pick_done(p_hand bigint) returns void language plpgsql security definer set search_path = public as $$
begin
  update public.poker_hand_players set opened = array[false,false,true], picked = true,
    cards = array[cards[1],cards[2],cards[3]] where hand_id = p_hand and not picked;   -- 안 고른 사람은 세 번째 카드 공개
  perform public.pk_advance(p_hand);
end $$;

-- 새 판 시작
create or replace function public.pk_start_hand(p_room bigint) returns void language plpgsql security definer set search_path = public as $$
declare rm record; dk int[]; hid bigint; r record; n int; c1 int; c2 int; c3 int;
begin
  select * into rm from public.poker_rooms where id = p_room for update;
  if rm.hand_id is not null and exists(select 1 from public.poker_hands where id = rm.hand_id and phase <> 'done') then return; end if;
  if rm.next_start is not null and rm.next_start > now() then return; end if;
  -- 칩이 참가비보다 적은 사람은 자리에서 일어남(지갑으로)
  for r in select * from public.poker_seats where room_id = p_room and stack < rm.stake loop
    update public.poker_wallet set chips = chips + r.stack, updated_at = now() where user_id = r.user_id;
    delete from public.poker_seats where room_id = p_room and seat = r.seat;
    perform public.pk_log(p_room, null, jsonb_build_object('t','leave','nick',public.pk_nick(r.user_id),'why','chips'));
  end loop;
  select count(*) into n from public.poker_seats where room_id = p_room;
  if n < 2 then update public.poker_rooms set hand_id = null, next_start = null where id = p_room; return; end if;
  select array_agg(x order by random()) into dk from generate_series(0,51) x;
  insert into public.poker_hands(room_id, deck, phase, deadline) values (p_room, dk, 'pick', now() + make_interval(secs => public.pk_pick_sec())) returning id into hid;
  for r in select * from public.poker_seats where room_id = p_room order by seat loop
    insert into public.poker_hand_players(hand_id, seat, user_id) values (hid, r.seat, r.user_id);
    perform public.pk_pay(hid, r.seat, rm.stake);
  end loop;
  update public.poker_hand_players set bet_round = 0, allin = false where hand_id = hid;   -- 참가비는 라운드 베팅으로 안 셈
  update public.poker_hand_players p set allin = (s.stack = 0) from public.poker_seats s where p.hand_id = hid and s.room_id = p_room and s.seat = p.seat;
  for r in select * from public.poker_hand_players where hand_id = hid order by seat loop
    select h2.deck[1], h2.deck[2], h2.deck[3] into c1, c2, c3 from public.poker_hands h2 where h2.id = hid;
    update public.poker_hands h2 set deck = h2.deck[4:] where h2.id = hid;
    update public.poker_hand_players set cards = array[c1,c2,c3], opened = array[false,false,false] where hand_id = hid and seat = r.seat;
  end loop;
  update public.poker_rooms set hand_id = hid, next_start = null where id = p_room;
  perform public.pk_log(p_room, hid, jsonb_build_object('t','start','n',n,'ante',rm.stake));
end $$;

-- 시간 초과·다음 판 시작 처리 (상태를 물을 때마다)
create or replace function public.pk_tick(p_room bigint) returns void language plpgsql security definer set search_path = public as $$
declare rm record; h record; r record;
begin
  select * into rm from public.poker_rooms where id = p_room for update;
  if not found then return; end if;
  select * into h from public.poker_hands where id = rm.hand_id;   -- 없으면 모든 칸이 null
  if h.id is not null and h.phase = 'pick' and h.deadline < now() then perform public.pk_pick_done(h.id);
  elsif h.id is not null and h.phase in ('b4','b5','b6','b7') and h.deadline < now() then perform public.pk_do(h.id, h.turn, 'check', true);
  end if;
  select * into h from public.poker_hands where id = rm.hand_id;
  if h.id is null or h.phase = 'done' then
    for r in select * from public.poker_seats where room_id = p_room and (tmo >= 3 or last_seen < now() - interval '90 seconds') loop
      update public.poker_wallet set chips = chips + r.stack, updated_at = now() where user_id = r.user_id;
      delete from public.poker_seats where room_id = p_room and seat = r.seat;
      perform public.pk_log(p_room, null, jsonb_build_object('t','leave','nick',public.pk_nick(r.user_id),'why','idle'));
    end loop;
    if not exists(select 1 from public.poker_seats where room_id = p_room) then delete from public.poker_rooms where id = p_room; return; end if;
    if rm.next_start is null or rm.next_start <= now() then perform public.pk_start_hand(p_room); end if;
  end if;
end $$;

-- 3) 클라이언트가 부르는 함수 -----------------------------------------------------------
create or replace function public.pk_wallet() returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); c bigint; d bigint;
begin
  if uid is null then return json_build_object('ok',false,'err','로그인이 필요해요'); end if;
  select chips into c from public.poker_wallet where user_id = uid;
  select coalesce(sum(amount),0) into d from public.poker_bank where user_id = uid and kind = 'dep' and day = (now() at time zone 'Asia/Seoul')::date;
  return json_build_object('ok',true,'chips',coalesce(c,0),'dep_today',d,'dep_cap',public.pk_dep_cap(),
    'room',(select room_id from public.poker_seats where user_id = uid));
end $$;

-- 코인 → 칩 (게임이 세이브의 코인을 먼저 뺀 뒤 부름. 실패하면 게임이 코인을 돌려줌)
create or replace function public.pk_deposit(p_amt bigint) returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); d bigint;
begin
  if uid is null then return json_build_object('ok',false,'err','로그인이 필요해요'); end if;
  if p_amt is null or p_amt <= 0 or p_amt > public.pk_dep_cap() then return json_build_object('ok',false,'err','넣을 수 없는 금액이에요'); end if;
  perform pg_advisory_xact_lock(hashtext(uid::text));
  select coalesce(sum(amount),0) into d from public.poker_bank where user_id = uid and kind = 'dep' and day = (now() at time zone 'Asia/Seoul')::date;
  if d + p_amt > public.pk_dep_cap() then return json_build_object('ok',false,'err','오늘 넣을 수 있는 한도를 넘었어요','left',public.pk_dep_cap()-d); end if;
  insert into public.poker_wallet(user_id, chips) values (uid, p_amt) on conflict (user_id) do update set chips = poker_wallet.chips + p_amt, updated_at = now();
  insert into public.poker_bank(user_id, kind, amount) values (uid, 'dep', p_amt);
  return public.pk_wallet();
end $$;

-- 칩 → 코인 (서버가 칩을 뺀 뒤에만 게임이 코인을 줌). 테이블에 앉아 있는 칩은 못 뺌
create or replace function public.pk_withdraw(p_amt bigint) returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); c bigint;
begin
  if uid is null then return json_build_object('ok',false,'err','로그인이 필요해요'); end if;
  if p_amt is null or p_amt <= 0 then return json_build_object('ok',false,'err','뺄 수 없는 금액이에요'); end if;
  select chips into c from public.poker_wallet where user_id = uid for update;
  if coalesce(c,0) < p_amt then return json_build_object('ok',false,'err','칩이 모자라요'); end if;
  update public.poker_wallet set chips = chips - p_amt, updated_at = now() where user_id = uid;
  insert into public.poker_bank(user_id, kind, amount) values (uid, 'wd', p_amt);
  return json_build_object('ok',true,'amount',p_amt,'chips',c - p_amt);
end $$;

create or replace function public.pk_rooms() returns json language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return json_build_object('ok',false,'err','로그인이 필요해요'); end if;
  return json_build_object('ok',true,'rooms',coalesce((select json_agg(json_build_object('id',r.id,'stake',r.stake,
      'n',(select count(*) from public.poker_seats s where s.room_id = r.id),
      'playing',exists(select 1 from public.poker_hands h where h.id = r.hand_id and h.phase <> 'done'),
      'nicks',(select json_agg(public.pk_nick(s.user_id) order by s.seat) from public.poker_seats s where s.room_id = r.id)) order by r.stake, r.id)
    from public.poker_rooms r where exists(select 1 from public.poker_seats s where s.room_id = r.id)),'[]'::json));
end $$;

-- 자리에 앉기 (p_room 이 null 이면 새 방). 바이인 = 지갑에서 가져갈 칩(참가비의 20배 이상)
create or replace function public.pk_join(p_room bigint, p_stake int, p_buyin bigint) returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); rid bigint := p_room; stk int; c bigint; s int;
begin
  if uid is null then return json_build_object('ok',false,'err','로그인이 필요해요'); end if;
  if exists(select 1 from public.poker_seats where user_id = uid) then return json_build_object('ok',false,'err','이미 다른 테이블에 앉아 있어요'); end if;
  if rid is null then
    if p_stake not in (100,500,1000) then return json_build_object('ok',false,'err','참가비를 골라 주세요'); end if;
    insert into public.poker_rooms(stake) values (p_stake) returning id into rid;
  end if;
  select stake into stk from public.poker_rooms where id = rid for update;
  if stk is null then return json_build_object('ok',false,'err','없는 방이에요'); end if;
  if p_buyin is null or p_buyin < stk * 20 then return json_build_object('ok',false,'err','최소 '||(stk*20)||'칩을 가지고 앉아야 해요'); end if;
  select chips into c from public.poker_wallet where user_id = uid for update;
  if coalesce(c,0) < p_buyin then return json_build_object('ok',false,'err','칩이 모자라요'); end if;
  select min(x) into s from generate_series(0,3) x where not exists(select 1 from public.poker_seats where room_id = rid and seat = x);
  if s is null then return json_build_object('ok',false,'err','자리가 꽉 찼어요 (최대 4명)'); end if;
  update public.poker_wallet set chips = chips - p_buyin, updated_at = now() where user_id = uid;
  insert into public.poker_seats(room_id, seat, user_id, stack) values (rid, s, uid, p_buyin);
  update public.poker_rooms set next_start = coalesce(next_start, now() + interval '4 seconds') where id = rid and hand_id is null;
  perform public.pk_log(rid, null, jsonb_build_object('t','join','nick',public.pk_nick(uid),'seat',s));
  return json_build_object('ok',true,'room',rid,'seat',s);
end $$;

-- 자리에서 일어나기 (판 도중이면 다이, 남은 칩은 지갑으로)
create or replace function public.pk_leave() returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); me record; h record;
begin
  if uid is null then return json_build_object('ok',false,'err','로그인이 필요해요'); end if;
  select * into me from public.poker_seats where user_id = uid;
  if not found then return public.pk_wallet(); end if;
  perform 1 from public.poker_rooms where id = me.room_id for update;
  select h2.* into h from public.poker_hands h2 join public.poker_rooms r on r.hand_id = h2.id where r.id = me.room_id and h2.phase <> 'done';
  if h.id is not null and exists(select 1 from public.poker_hand_players where hand_id = h.id and seat = me.seat and not folded) then
    if h.turn = me.seat then perform public.pk_do(h.id, me.seat, 'die', false);
    else update public.poker_hand_players set folded = true, acted = true where hand_id = h.id and seat = me.seat;
      if public.pk_alive(h.id) <= 1 then perform public.pk_finish(h.id);
      elsif h.phase = 'pick' then null;
      elsif not exists(select 1 from public.poker_hand_players p, public.poker_hands hh where hh.id = h.id and p.hand_id = h.id and not p.folded and not p.allin and (not p.acted or p.bet_round < hh.cur_bet)) then perform public.pk_advance(h.id);
      end if;
    end if;
  end if;
  select * into me from public.poker_seats where user_id = uid;   -- 판 정산으로 칩이 바뀌었을 수 있음
  insert into public.poker_wallet(user_id, chips) values (uid, me.stack) on conflict (user_id) do update set chips = poker_wallet.chips + me.stack, updated_at = now();
  delete from public.poker_seats where user_id = uid;
  perform public.pk_log(me.room_id, null, jsonb_build_object('t','leave','nick',public.pk_nick(uid),'why','self'));
  if not exists(select 1 from public.poker_seats where room_id = me.room_id) then delete from public.poker_rooms where id = me.room_id; end if;
  return public.pk_wallet();
end $$;

-- 공개할 카드 고르기 (0~2)
create or replace function public.pk_pick(p_idx int) returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); me record; h record; o boolean[];
begin
  if uid is null then return json_build_object('ok',false,'err','로그인이 필요해요'); end if;
  select * into me from public.poker_seats where user_id = uid;
  if not found then return json_build_object('ok',false,'err','앉아 있지 않아요'); end if;
  perform 1 from public.poker_rooms where id = me.room_id for update;
  select h2.* into h from public.poker_hands h2 join public.poker_rooms r on r.hand_id = h2.id where r.id = me.room_id;
  if h.phase is distinct from 'pick' or p_idx not between 0 and 2 then return json_build_object('ok',false,'err','지금은 고를 수 없어요'); end if;
  o := array[false,false,false]; o[p_idx+1] := true;
  -- 공개 카드는 세 번째 자리로 옮김(비공개 2장 + 공개 1장 순서)
  update public.poker_hand_players set
    cards = (select array_agg(c order by ord) from (select cards[i] c, case when i = p_idx+1 then 9 else i end ord from generate_subscripts(cards,1) i) q),
    opened = array[false,false,true], picked = true
    where hand_id = h.id and seat = me.seat and not picked and not folded;
  if not exists(select 1 from public.poker_hand_players where hand_id = h.id and not picked and not folded) then perform public.pk_pick_done(h.id); end if;
  return json_build_object('ok',true);
end $$;

create or replace function public.pk_act(p_act text) returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); me record; h record;
begin
  if uid is null then return json_build_object('ok',false,'err','로그인이 필요해요'); end if;
  if p_act not in ('die','check','call','bbing','ddadang','half','full','allin') then return json_build_object('ok',false,'err','모르는 행동'); end if;
  select * into me from public.poker_seats where user_id = uid;
  if not found then return json_build_object('ok',false,'err','앉아 있지 않아요'); end if;
  perform 1 from public.poker_rooms where id = me.room_id for update;
  select h2.* into h from public.poker_hands h2 join public.poker_rooms r on r.hand_id = h2.id where r.id = me.room_id;
  if h.id is null then return json_build_object('ok',false,'err','진행 중인 판이 없어요'); end if;
  return public.pk_do(h.id, me.seat, p_act, false);
end $$;

-- 테이블 상태 (1초마다). 내 비공개 카드만, 남의 것은 공개 카드만. 정산 뒤엔 쇼다운 패 공개
create or replace function public.pk_state(p_room bigint) returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); rm record; h record; myseat int; potv bigint; callv bigint := 0; st bigint; mp record;
begin
  if uid is null then return json_build_object('ok',false,'err','로그인이 필요해요'); end if;
  update public.poker_seats set last_seen = now() where user_id = uid and room_id = p_room;
  perform public.pk_tick(p_room);
  select * into rm from public.poker_rooms where id = p_room;
  if not found then return json_build_object('ok',true,'gone',true,'wallet',public.pk_wallet()); end if;
  select seat, stack into myseat, st from public.poker_seats where room_id = p_room and user_id = uid;
  select * into h from public.poker_hands where id = rm.hand_id;
  if h.id is not null then
    select coalesce(sum(bet_total),0) into potv from public.poker_hand_players where hand_id = h.id;
    select * into mp from public.poker_hand_players where hand_id = h.id and seat = myseat;
    if mp.seat is not null then callv := greatest(h.cur_bet - mp.bet_round, 0); end if;
  end if;
  return json_build_object('ok',true,'room',rm.id,'stake',rm.stake,'me',myseat,'stack',st,
    'next_in', case when rm.next_start is null then null else greatest(0, extract(epoch from rm.next_start - now()))::int end,
    'seats',(select coalesce(json_agg(json_build_object('seat',s.seat,'nick',public.pk_nick(s.user_id),'stack',s.stack,'me',s.user_id = uid) order by s.seat),'[]'::json) from public.poker_seats s where s.room_id = p_room),
    'hand', case when h.id is null then null else json_build_object('id',h.id,'phase',h.phase,'pot',potv,'cur_bet',h.cur_bet,'turn',h.turn,
      'left', case when h.deadline is null then null else greatest(0, extract(epoch from h.deadline - now()))::numeric(6,1) end,
      'call',callv,'result',h.result,
      'players',(select json_agg(json_build_object('seat',p.seat,'nick',public.pk_nick(p.user_id),'folded',p.folded,'allin',p.allin,'picked',p.picked,
          'bet',p.bet_round,'total',p.bet_total,
          'cards',(select json_agg(case when p.user_id = uid or p.opened[i] then p.cards[i] else null end order by i) from generate_subscripts(p.cards,1) i),
          'open',to_jsonb(p.opened)) order by p.seat) from public.poker_hand_players p where p.hand_id = h.id)) end,
    'log',(select coalesce(json_agg(l.msg order by l.id),'[]'::json) from (select * from public.poker_log where room_id = p_room order by id desc limit 12) l));
end $$;

-- 권한: 클라이언트는 pk_wallet·pk_deposit·pk_withdraw·pk_rooms·pk_join·pk_leave·pk_pick·pk_act·pk_state 만
do $$ declare f text; begin
  for f in select p.oid::regprocedure::text from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname like 'pk\_%' loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
  end loop;
end $$;
grant execute on function public.pk_wallet() to authenticated;
grant execute on function public.pk_deposit(bigint) to authenticated;
grant execute on function public.pk_withdraw(bigint) to authenticated;
grant execute on function public.pk_rooms() to authenticated;
grant execute on function public.pk_join(bigint, int, bigint) to authenticated;
grant execute on function public.pk_leave() to authenticated;
grant execute on function public.pk_pick(int) to authenticated;
grant execute on function public.pk_act(text) to authenticated;
grant execute on function public.pk_state(bigint) to authenticated;
