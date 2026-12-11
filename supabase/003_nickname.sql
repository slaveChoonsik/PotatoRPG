-- 용병 길드 RPG · 고유 닉네임 (근로계약서 서명에서 정함 · 친구/길드 기능용)
-- 001, 002 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요. 기존 데이터는 지우지 않아요.

alter table public.profiles add column if not exists nickname_set boolean not null default false;

-- 서명으로 확정한 닉네임끼리만 중복 금지(대소문자 무시). 가입 때 임시로 적은 닉네임은 겹쳐도 됨.
create unique index if not exists profiles_nickname_unique on public.profiles (lower(nickname)) where nickname_set;

-- 클라이언트가 닉네임 칸을 직접 바꾸지 못하게(아래 함수로만)
revoke update (nickname) on public.profiles from authenticated;

create or replace function public.set_nickname(p_nick text) returns json
language plpgsql security definer set search_path = public as $$
declare v text := btrim(coalesce(p_nick,''));
begin
  if auth.uid() is null or not public.is_verified() then raise exception 'not_verified'; end if;
  if v !~ '^[가-힣A-Za-z0-9]{2,12}$' then return json_build_object('ok', false, 'reason', 'bad'); end if;
  if lower(v) in ('모험가','운영자','관리자','admin','gm','system','시스템') then return json_build_object('ok', false, 'reason', 'bad'); end if;
  if exists(select 1 from public.profiles where nickname_set and lower(nickname) = lower(v) and id <> auth.uid()) then
    return json_build_object('ok', false, 'reason', 'taken');
  end if;
  update public.profiles set nickname = v, nickname_set = true where id = auth.uid();
  return json_build_object('ok', true, 'nickname', v);
exception when unique_violation then
  return json_build_object('ok', false, 'reason', 'taken');
end $$;

revoke all on function public.set_nickname(text) from public, anon;
grant execute on function public.set_nickname(text) to authenticated;
