-- 용병 길드 RPG · 우편함에 「노예소환권」 추가
-- 008·009 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요.
-- 보낼 수 있는 아이템 목록(mail_item_ok)만 새 판으로 바꿔요. 테이블·데이터·다른 함수는 그대로예요.
-- 게임 쪽 MAILK(26k-mail.js)와 같은 키·최대치로 맞출 것.

do $$ begin
  if to_regclass('public.mails') is null then raise exception '008_mail.sql 을 먼저 실행해 주세요'; end if;
end $$;

create or replace function public.mail_item_ok(k text, n int) returns boolean language sql immutable as $$
  select n >= 1 and n <= case k
    when 'gold'   then 10000000
    when 'potato' then 100000
    when 'sweet'  then 100000
    when 'ore'    then 100000
    when 'marks'  then 10000
    when 'mongs'  then 1000
    when 'ticket' then 1000
    when 'wood'   then 100000
    when 'stone'  then 100000
    when 'iore'   then 100000
    when 'wheat'  then 100000
    when 'carrot' then 100000
    else 0 end $$;
revoke all on function public.mail_item_ok(text, int) from public, anon, authenticated;
