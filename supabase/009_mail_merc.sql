-- 용병 길드 RPG · 우편함에 용병(영웅) 보내기 추가
-- 008_mail.sql 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요.
-- mail_send 함수만 새 판으로 바꿔요. 테이블·데이터·다른 함수는 그대로예요.
--
-- 용병 한 줄은 {"k":"merc","u":"영웅 키","lv":레벨,"n":1}
--   · 영웅 키는 영문 소문자·숫자·_ 1~24자 모양만 서버가 확인하고, 실제로 있는 영웅인지는 게임이 확인해요(모르는 키는 받아도 지급 안 함).
--   · 레벨은 1~40(게임 MAX_LV), 개수는 늘 1(한 줄에 한 명, 한 우편에 최대 8줄).

do $$ begin
  if to_regclass('public.mails') is null then raise exception '008_mail.sql 을 먼저 실행해 주세요'; end if;
end $$;

create or replace function public.mail_line_ok(it jsonb) returns boolean language plpgsql immutable as $$
begin
  if jsonb_typeof(it) <> 'object' or jsonb_typeof(it->'k') <> 'string' or jsonb_typeof(it->'n') <> 'number' then return false; end if;
  if (it->>'n')::numeric <> floor((it->>'n')::numeric) or (it->>'n')::numeric > 2000000000 then return false; end if;
  if it->>'k' = 'merc' then
    if (it->>'n')::int <> 1 then return false; end if;
    if jsonb_typeof(it->'u') <> 'string' or (it->>'u') !~ '^[a-z0-9_]{1,24}$' then return false; end if;
    if jsonb_typeof(it->'lv') <> 'number' or (it->>'lv')::numeric <> floor((it->>'lv')::numeric) then return false; end if;
    return (it->>'lv')::int between 1 and 40;
  end if;
  return public.mail_item_ok(it->>'k', (it->>'n')::int);
end $$;
revoke all on function public.mail_line_ok(jsonb) from public, anon, authenticated;

create or replace function public.mail_send(p_nick text, p_title text, p_body text, p_items jsonb, p_days int) returns json
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); tgt uuid; it jsonb; nid bigint; clean jsonb := '[]'::jsonb;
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
  if coalesce(btrim(p_nick), '') = '' then return json_build_object('ok', false, 'err', 'nick'); end if;
  select id into tgt from public.profiles where nickname_set and lower(nickname) = lower(btrim(p_nick));
  if tgt is null then return json_build_object('ok', false, 'err', 'nick'); end if;
  insert into public.mails (to_id, title, body, items, sender, expires_at)
    values (tgt, p_title, p_body, clean, me, now() + make_interval(days => p_days))
    returning id into nid;
  return json_build_object('ok', true, 'id', nid);
end $$;
revoke all on function public.mail_send(text, text, text, jsonb, int) from public, anon;
grant execute on function public.mail_send(text, text, text, jsonb, int) to authenticated;
