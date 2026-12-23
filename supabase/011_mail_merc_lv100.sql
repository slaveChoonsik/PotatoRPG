-- 용병 길드 RPG · 우편함 용병 레벨 한도 40 → 100 (만렙 100에 맞춤)
-- 009_mail_merc.sql 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요.
-- mail_line_ok 함수만 새 판으로 바꿔요. 테이블·데이터·다른 함수는 그대로예요.

do $$ begin
  if to_regprocedure('public.mail_item_ok(text,integer)') is null then raise exception '008_mail.sql 을 먼저 실행해 주세요'; end if;
end $$;

create or replace function public.mail_line_ok(it jsonb) returns boolean language plpgsql immutable as $$
begin
  if jsonb_typeof(it) <> 'object' or jsonb_typeof(it->'k') <> 'string' or jsonb_typeof(it->'n') <> 'number' then return false; end if;
  if (it->>'n')::numeric <> floor((it->>'n')::numeric) or (it->>'n')::numeric > 2000000000 then return false; end if;
  if it->>'k' = 'merc' then
    if (it->>'n')::int <> 1 then return false; end if;
    if jsonb_typeof(it->'u') <> 'string' or (it->>'u') !~ '^[a-z0-9_]{1,24}$' then return false; end if;
    if jsonb_typeof(it->'lv') <> 'number' or (it->>'lv')::numeric <> floor((it->>'lv')::numeric) then return false; end if;
    return (it->>'lv')::numeric between 1 and 100;
  end if;
  return public.mail_item_ok(it->>'k', (it->>'n')::int);
end $$;
revoke all on function public.mail_line_ok(jsonb) from public, anon, authenticated;
