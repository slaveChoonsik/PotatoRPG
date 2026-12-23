-- 용병 길드 RPG · 우편함 「모두에게 보내기」 추가 (2026-12-23 사용자 요청)
-- 008·009·010·011 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요.
-- 기존 우편·받은 기록·데이터는 지우거나 바꾸지 않아요. 바뀌는 것:
--   · mails 표에 to_all(전체 우편 표시) 칸 추가, 전체 우편은 받는 사람(to_id) 없이 저장
--   · get_mail / claim_mail / mail_sent 새 판, mail_send_all 새로 추가
--
-- 전체 우편 규칙
--   · 보내기는 mail_admins 에 있는 계정만(mail_send 와 같음). 내가 누구인지는 로그인 세션(auth.uid())으로만 정해요.
--   · 한 통만 저장하고, 받을 수 있는 사람은 「우편을 보낸 시점에 이미 있던 계정」 전부예요.
--     (보상만 받으려고 새 계정을 만들어도 이미 보낸 전체 우편은 안 보여요)
--   · 받기는 한 사람이 한 번만(mail_claims 의 (mail_id, user_id) 기본 키). 서버가 받은 기록을 먼저 남기고 아이템을 돌려줘요.
--   · 아이템 검사는 1명에게 보내기와 똑같이 mail_line_ok() 를 써요(용병 줄 포함).
--   · 회수(mail_delete)하면 아직 안 받은 사람은 더 이상 못 받아요. 이미 받은 아이템은 그대로예요.
--
-- ⚠ 나중에 008_mail.sql 을 다시 실행하면 그 판의 get_mail·claim_mail·mail_sent 로 돌아가 전체 우편이 안 보여요. 그럴 땐 이어서 012 도 다시 실행.
-- 실행 뒤 확인:  select column_name from information_schema.columns where table_name = 'mails' and column_name = 'to_all';  -- 한 줄 나오면 성공

do $$ begin
  if to_regclass('public.mails') is null then raise exception '008_mail.sql 을 먼저 실행해 주세요'; end if;
  if to_regprocedure('public.mail_line_ok(jsonb)') is null then raise exception '009_mail_merc.sql 을 먼저 실행해 주세요'; end if;
end $$;

-- 1) 표: 전체 우편 칸 ------------------------------------------------------------------
alter table public.mails add column if not exists to_all boolean not null default false;
alter table public.mails alter column to_id drop not null;
do $$ begin
  if not exists(select 1 from pg_constraint where conname = 'mails_target_chk' and conrelid = 'public.mails'::regclass) then
    -- 1명 우편은 받는 사람이 꼭 있고, 전체 우편은 받는 사람이 없어요
    alter table public.mails add constraint mails_target_chk check ((to_all and to_id is null) or (not to_all and to_id is not null));
  end if;
end $$;
create index if not exists mails_all_idx on public.mails (created_at desc) where to_all;

-- 2) 내부용: 이 우편을 이 사람이 받을 수 있나 --------------------------------------------
create or replace function public.mail_for(m public.mails, p uuid) returns boolean language sql stable security definer set search_path = public as $$
  -- 전체 우편은 to_id 가 비어 있어 비교 결과가 NULL 이 될 수 있어요: coalesce 로 늘 참/거짓만 돌려줘요(NULL 이면 받기 검사를 통과해 버림)
  select coalesce(p is not null and not m.deleted and (
    coalesce(m.to_id = p, false)
    or (m.to_all and exists(select 1 from auth.users u where u.id = p and u.created_at <= m.created_at))
  ), false) $$;
revoke all on function public.mail_for(public.mails, uuid) from public, anon, authenticated;

-- 3) 유저용 (새 판) ----------------------------------------------------------------------
create or replace function public.get_mail() returns json language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'login required'; end if;
  return coalesce((
    select json_agg(x order by x.created_at desc) from (
      select m.id, m.title, m.body, m.items, m.created_at, m.expires_at, m.to_all,
             c.claimed_at
        from public.mails m
        left join public.mail_claims c on c.mail_id = m.id and c.user_id = me
       where public.mail_for(m, me)
         and (c.claimed_at is not null or m.expires_at > now())
       order by m.created_at desc limit 50) x), '[]'::json);
end $$;
revoke all on function public.get_mail() from public, anon;
grant execute on function public.get_mail() to authenticated;

create or replace function public.claim_mail(p_id bigint) returns json language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); m public.mails; got int;
begin
  if me is null then raise exception 'login required'; end if;
  select * into m from public.mails where id = p_id;
  if not found or not public.mail_for(m, me) then return json_build_object('ok', false, 'err', 'none'); end if;
  if m.expires_at <= now() then return json_build_object('ok', false, 'err', 'expired'); end if;
  insert into public.mail_claims (mail_id, user_id) values (p_id, me) on conflict do nothing;
  get diagnostics got = row_count;
  if got = 0 then return json_build_object('ok', false, 'err', 'claimed'); end if;
  return json_build_object('ok', true, 'id', m.id, 'items', m.items);
end $$;
revoke all on function public.claim_mail(bigint) from public, anon;
grant execute on function public.claim_mail(bigint) to authenticated;

-- 4) 관리자용 ----------------------------------------------------------------------------
-- 모두에게 보내기: 닉네임 없이 한 통. 검사는 mail_send(009) 와 같아요.
create or replace function public.mail_send_all(p_title text, p_body text, p_items jsonb, p_days int) returns json
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); it jsonb; nid bigint; clean jsonb := '[]'::jsonb; cnt int;
begin
  if not public.mail_is_admin_of(me) then raise exception 'not admin'; end if;
  p_title := btrim(coalesce(p_title, '')); p_body := coalesce(p_body, '');
  if char_length(p_title) < 1 or char_length(p_title) > 40 then return json_build_object('ok', false, 'err', 'title'); end if;
  if char_length(p_body) > 500 then return json_build_object('ok', false, 'err', 'body'); end if;
  if p_days is null or p_days < 1 or p_days > 90 then return json_build_object('ok', false, 'err', 'days'); end if;
  if jsonb_typeof(coalesce(p_items, '[]'::jsonb)) <> 'array' or jsonb_array_length(coalesce(p_items, '[]'::jsonb)) > 8 then
    return json_build_object('ok', false, 'err', 'items'); end if;
  for it in select * from jsonb_array_elements(coalesce(p_items, '[]'::jsonb)) loop
    if not public.mail_line_ok(it) then return json_build_object('ok', false, 'err', 'item', 'k', it->>'k'); end if;
    clean := clean || case when it->>'k' = 'merc'
      then jsonb_build_array(jsonb_build_object('k', 'merc', 'u', it->>'u', 'lv', (it->>'lv')::int, 'n', 1))
      else jsonb_build_array(jsonb_build_object('k', it->>'k', 'n', (it->>'n')::int)) end;
  end loop;
  insert into public.mails (to_id, to_all, title, body, items, sender, expires_at)
    values (null, true, p_title, p_body, clean, me, now() + make_interval(days => p_days))
    returning id into nid;
  select count(*)::int into cnt from auth.users;
  return json_build_object('ok', true, 'id', nid, 'users', cnt);
end $$;
revoke all on function public.mail_send_all(text, text, jsonb, int) from public, anon;
grant execute on function public.mail_send_all(text, text, jsonb, int) to authenticated;

-- 최근 보낸 우편 30통 (새 판: 전체 우편 표시 + 받을 수 있는 사람 수)
create or replace function public.mail_sent() returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not public.mail_is_admin_of(auth.uid()) then raise exception 'not admin'; end if;
  return coalesce((select json_agg(x order by x.created_at desc) from (
    select m.id, m.title, m.items, m.created_at, m.expires_at, m.deleted, m.to_all,
           (select nickname from public.profiles where id = m.to_id) as to_nick,
           (select count(*) from public.mail_claims c where c.mail_id = m.id)::int as claims,
           case when m.to_all then (select count(*) from auth.users u where u.created_at <= m.created_at)::int else 1 end as targets
      from public.mails m order by m.created_at desc limit 30) x), '[]'::json);
end $$;
revoke all on function public.mail_sent() from public, anon;
grant execute on function public.mail_sent() to authenticated;
