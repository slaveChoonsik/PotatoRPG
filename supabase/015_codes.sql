-- 용병 길드 RPG · 코드로 아이템 받기 (2026-12-27 사용자 요청)
-- 008·009·010·011(우편함) 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요.
-- 새 테이블(gift_codes, gift_code_uses, gift_code_tries)과 새 함수만 만들어요. 기존 테이블·함수·데이터는 바꾸거나 지우지 않아요.
--
-- 규칙
--   · 모든 코드는 계정당 1번만. gift_code_uses 의 기본 키 (code_id, user_id) 가 막아요(동시에 여러 번 보내도 한 번만 통과).
--   · 내가 누구인지는 로그인 세션(auth.uid())으로만 정해요. 화면에서 보낸 사용자 ID는 받지 않아요.
--   · 코드 목록은 로그인한 유저도 읽을 수 없어요. 맞는지 틀린지는 redeem_code() 만 알려 줘요.
--   · 틀린 코드를 10분에 10번 넘게 넣으면 잠깐 막아요(아무 글자나 넣어 맞히기 방지).
--   · 코드 만들기·멈추기는 우편함 운영자(mail_admins)만. 아이템 검사는 우편과 똑같이 mail_line_ok() 를 써요.
--   · 전체 사용 횟수(선착순)와 기간은 코드마다 정할 수 있어요(비우면 제한 없음).
--   · 대소문자·띄어쓰기·하이픈(-)은 구분하지 않아요.
-- 실행 뒤 확인:  select to_regclass('public.gift_codes');  -- gift_codes 가 나오면 성공

do $$ begin
  if to_regprocedure('public.mail_is_admin_of(uuid)') is null then raise exception '008_mail.sql 을 먼저 실행해 주세요'; end if;
  if to_regprocedure('public.mail_line_ok(jsonb)') is null then raise exception '009_mail_merc.sql 을 먼저 실행해 주세요'; end if;
end $$;

-- 1) 테이블 ------------------------------------------------------------------------
create table if not exists public.gift_codes (
  id bigserial primary key,
  code text not null unique check (char_length(code) between 4 and 20),   -- 다듬은 모양(대문자, 띄어쓰기·하이픈 없음)
  title text not null check (char_length(title) between 1 and 40),
  items jsonb not null,                                                    -- [{"k":"gold","n":1000}, ...] 우편과 같은 모양
  max_uses int check (max_uses is null or max_uses between 1 and 1000000), -- 비우면 인원 제한 없음
  used int not null default 0,
  expires_at timestamptz,                                                  -- 비우면 기간 제한 없음
  stopped boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists public.gift_code_uses (
  code_id bigint not null references public.gift_codes(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  used_at timestamptz not null default now(),
  primary key (code_id, user_id)                                           -- 계정당 1번
);
create table if not exists public.gift_code_tries (
  user_id uuid not null references auth.users(id) on delete cascade,
  at timestamptz not null default now()
);
create index if not exists gift_code_tries_idx on public.gift_code_tries (user_id, at);

-- 직접 읽기/쓰기 금지: 아래 함수로만
alter table public.gift_codes enable row level security;
alter table public.gift_code_uses enable row level security;
alter table public.gift_code_tries enable row level security;
revoke all on public.gift_codes, public.gift_code_uses, public.gift_code_tries from anon, authenticated;
revoke all on sequence public.gift_codes_id_seq from anon, authenticated;

-- 2) 내부용 ------------------------------------------------------------------------
create or replace function public.gift_code_norm(p text) returns text language sql immutable as $$
  select upper(regexp_replace(normalize(coalesce(p, ''), NFC), '[\s\-]+', '', 'g')) $$;
revoke all on function public.gift_code_norm(text) from public, anon, authenticated;

-- 3) 유저용: 코드 쓰기 ----------------------------------------------------------------
create or replace function public.redeem_code(p_code text) returns json language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); c public.gift_codes; k text; got int;
begin
  if me is null then raise exception 'login required'; end if;
  -- 같은 계정의 요청은 한 줄로 세워서, 한꺼번에 많이 보내 횟수 제한을 피하지 못하게
  perform pg_advisory_xact_lock(hashtextextended('gift_code:' || me::text, 0));
  delete from public.gift_code_tries where user_id = me and at < now() - interval '10 minutes';
  if (select count(*) from public.gift_code_tries where user_id = me) >= 10 then return json_build_object('ok', false, 'err', 'slow'); end if;
  if char_length(coalesce(p_code, '')) > 60 then return json_build_object('ok', false, 'err', 'none'); end if;
  k := public.gift_code_norm(p_code);
  select * into c from public.gift_codes where code = k for update;   -- 선착순 숫자가 넘치지 않게 잠그고 셈
  if not found then
    insert into public.gift_code_tries (user_id) values (me);
    return json_build_object('ok', false, 'err', 'none');
  end if;
  if exists(select 1 from public.gift_code_uses where code_id = c.id and user_id = me) then return json_build_object('ok', false, 'err', 'used'); end if;
  if c.stopped then return json_build_object('ok', false, 'err', 'stopped'); end if;
  if c.expires_at is not null and c.expires_at <= now() then return json_build_object('ok', false, 'err', 'expired'); end if;
  if c.max_uses is not null and c.used >= c.max_uses then return json_build_object('ok', false, 'err', 'full'); end if;
  insert into public.gift_code_uses (code_id, user_id) values (c.id, me) on conflict do nothing;
  get diagnostics got = row_count;
  if got = 0 then return json_build_object('ok', false, 'err', 'used'); end if;
  update public.gift_codes set used = used + 1 where id = c.id;
  return json_build_object('ok', true, 'title', c.title, 'items', c.items);
end $$;
revoke all on function public.redeem_code(text) from public, anon;
grant execute on function public.redeem_code(text) to authenticated;

-- 4) 운영자용 ----------------------------------------------------------------------
create or replace function public.code_create(p_code text, p_title text, p_items jsonb, p_max int, p_days int) returns json
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); k text := public.gift_code_norm(p_code); it jsonb; clean jsonb := '[]'::jsonb; nid bigint;
begin
  if not public.mail_is_admin_of(me) then raise exception 'not admin'; end if;
  p_title := btrim(coalesce(p_title, ''));
  if k !~ '^[A-Z0-9가-힣]{4,20}$' then return json_build_object('ok', false, 'err', 'code'); end if;
  if char_length(p_title) < 1 or char_length(p_title) > 40 then return json_build_object('ok', false, 'err', 'title'); end if;
  if p_max is not null and (p_max < 1 or p_max > 1000000) then return json_build_object('ok', false, 'err', 'max'); end if;
  if p_days is not null and (p_days < 1 or p_days > 365) then return json_build_object('ok', false, 'err', 'days'); end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) not between 1 and 8 then return json_build_object('ok', false, 'err', 'items'); end if;
  for it in select * from jsonb_array_elements(p_items) loop
    if not coalesce(public.mail_line_ok(it), false) then return json_build_object('ok', false, 'err', 'item', 'k', it->>'k'); end if;
    clean := clean || case when it->>'k' = 'merc'
      then jsonb_build_array(jsonb_build_object('k', 'merc', 'u', it->>'u', 'lv', (it->>'lv')::int, 'n', 1))
      else jsonb_build_array(jsonb_build_object('k', it->>'k', 'n', (it->>'n')::int)) end;
  end loop;
  insert into public.gift_codes (code, title, items, max_uses, expires_at, created_by)
    values (k, p_title, clean, p_max, case when p_days is null then null else now() + make_interval(days => p_days) end, me)
    on conflict (code) do nothing returning id into nid;
  if nid is null then return json_build_object('ok', false, 'err', 'dup'); end if;
  return json_build_object('ok', true, 'id', nid, 'code', k);
end $$;
revoke all on function public.code_create(text, text, jsonb, int, int) from public, anon;
grant execute on function public.code_create(text, text, jsonb, int, int) to authenticated;

create or replace function public.code_list() returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not public.mail_is_admin_of(auth.uid()) then raise exception 'not admin'; end if;
  return coalesce((select json_agg(x order by x.created_at desc) from (
    select id, code, title, items, max_uses, used, expires_at, stopped, created_at
      from public.gift_codes order by created_at desc limit 50) x), '[]'::json);
end $$;
revoke all on function public.code_list() from public, anon;
grant execute on function public.code_list() to authenticated;

-- 멈추기/다시 열기: 이미 받은 아이템은 그대로예요. 다시 열어도 받은 계정은 또 못 받아요.
create or replace function public.code_stop(p_id bigint, p_stop boolean) returns json language plpgsql security definer set search_path = public as $$
begin
  if not public.mail_is_admin_of(auth.uid()) then raise exception 'not admin'; end if;
  update public.gift_codes set stopped = coalesce(p_stop, true) where id = p_id;
  return json_build_object('ok', found);
end $$;
revoke all on function public.code_stop(bigint, boolean) from public, anon;
grant execute on function public.code_stop(bigint, boolean) to authenticated;
