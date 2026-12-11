-- 용병 길드 RPG · Google 로그인 / 계정 연결 (001_init.sql 다음에 SQL Editor 에서 한 번 실행)
-- 기존 테이블·데이터는 바꾸거나 지우지 않아요. 여러 번 실행해도 안전해요.
--
-- 왜 필요한가요?
--   Supabase 는 같은 이메일의 Google 로그인을 기존 이메일 계정에 "자동으로" 붙여요(끌 수 없음).
--   그래서 게임 서버 쪽에서 막아요:
--   · 이메일 계정이 먼저 있었는데 Google 신원이 '연결 요청 없이' 붙었다면,
--     Google 로 들어온 세션은 게임 데이터에 접근할 수 없어요(is_verified() = false).
--   · 이메일·비밀번호로 로그인한 상태에서 사용자가 직접 "Google 연결"을 요청하면 그때부터 허용해요.
--   사용자 ID(auth.users.id)는 그대로라서 세이브 연결은 바뀌지 않아요.

-- 1) 연결 승인 기록 (클라이언트가 직접 읽기/쓰기 불가 · 아래 함수로만) -------------
create table if not exists public.account_links (
  user_id      uuid not null references auth.users(id) on delete cascade,
  provider     text not null,
  requested_at timestamptz,          -- 사용자가 "연결"을 누른 시각
  approved_at  timestamptz,          -- 연결이 확정된 시각
  primary key (user_id, provider)
);
alter table public.account_links enable row level security;
revoke all on public.account_links from anon, authenticated;

-- 2) 지금 세션이 소셜 로그인(OAuth)으로만 들어왔는지 (JWT 의 amr 은 서버가 서명한 값) ----
create or replace function public.session_is_oauth() returns boolean
language sql stable as $$
  with m as (select a->>'method' as method from jsonb_array_elements(coalesce(auth.jwt()->'amr','[]'::jsonb)) a)
  select exists(select 1 from m where method = 'oauth')
     and not exists(select 1 from m where method in ('password','otp','recovery','magiclink','email/signup','invite','email_change'));
$$;

-- 3) 승인되지 않은 자동 병합 상태인지 ----------------------------------------------
--    조건: 소셜 로그인 세션 + 이메일 신원이 먼저 있었음 + 그 뒤에 생긴 소셜 신원이 승인 안 됨
create or replace function public.oauth_blocked() returns boolean
language sql stable security definer set search_path = public, auth as $$
  select public.session_is_oauth() and exists(
    select 1
    from auth.identities o
    join auth.identities e on e.user_id = o.user_id and e.provider = 'email' and e.created_at < o.created_at
    where o.user_id = auth.uid() and o.provider <> 'email'
      and not exists(select 1 from public.account_links l
                     where l.user_id = o.user_id and l.provider = o.provider and l.approved_at is not null));
$$;

-- 4) is_verified() 확장: 기존 조건(이메일 인증) + 승인 안 된 자동 병합 차단 --------------
--    RLS 정책과 load_game / save_game / touch_login 이 모두 이 함수를 쓰므로 서버 전체에 적용돼요.
create or replace function public.is_verified() returns boolean
language sql stable security definer set search_path = public, auth as $$
  select exists(select 1 from auth.users u where u.id = auth.uid() and u.email_confirmed_at is not null)
     and not public.oauth_blocked();
$$;

-- 5) 연결 상태 확인 (+ 방금 돌아온 연결 요청 확정) -------------------------------------
--    로그인할 때마다 먼저 부르는 함수. 연결 요청 후 15분 안에 그 뒤에 생긴 신원만 확정해요.
create or replace function public.link_status() returns json
language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := auth.uid(); r json;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  update public.account_links l set approved_at = now()
   where l.user_id = uid and l.approved_at is null
     and l.requested_at > now() - interval '15 minutes'
     and exists(select 1 from auth.identities i where i.user_id = uid and i.provider = l.provider
                and i.created_at >= l.requested_at - interval '5 seconds');
  select json_build_object(
    'blocked', public.oauth_blocked(),
    'session_oauth', public.session_is_oauth(),
    'identities', coalesce((select json_agg(json_build_object(
        'provider', i.provider,
        'email', i.identity_data->>'email',
        'approved', i.provider = 'email'
                    or not exists(select 1 from auth.identities e where e.user_id = uid and e.provider = 'email' and e.created_at < i.created_at)
                    or exists(select 1 from public.account_links l where l.user_id = uid and l.provider = i.provider and l.approved_at is not null))
        order by i.created_at) from auth.identities i where i.user_id = uid), '[]'::json)
  ) into r;
  return r;
end $$;

-- 6) 연결 요청: 이메일·비밀번호로 로그인한 상태에서만 -------------------------------------
--    이미 자동으로 붙어 있는 신원이면 바로 승인('approved'), 없으면 요청 기록 후 'redirect'
create or replace function public.request_link(p_provider text) returns json
language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := auth.uid();
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  if p_provider not in ('google') then raise exception 'bad_provider'; end if;
  if public.session_is_oauth() then raise exception 'need_password_login'; end if;
  if exists(select 1 from auth.identities i where i.user_id = uid and i.provider = p_provider) then
    insert into public.account_links(user_id, provider, requested_at, approved_at) values (uid, p_provider, now(), now())
    on conflict (user_id, provider) do update set approved_at = coalesce(public.account_links.approved_at, now());
    return json_build_object('status', 'approved');
  end if;
  insert into public.account_links(user_id, provider, requested_at) values (uid, p_provider, now())
  on conflict (user_id, provider) do update set requested_at = now(), approved_at = null;
  return json_build_object('status', 'redirect');
end $$;

-- 7) Google 로 새로 가입하면 Google 이름을 닉네임으로 (기존 트리거 함수의 닉네임 부분만 확장) --
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare code text; nick text;
begin
  loop
    code := 'P' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8));
    exit when not exists(select 1 from public.profiles where player_code = code);
  end loop;
  nick := coalesce(nullif(trim(new.raw_user_meta_data->>'nickname'),''),
                   nullif(trim(new.raw_user_meta_data->>'name'),''),
                   nullif(trim(new.raw_user_meta_data->>'full_name'),''), '모험가');
  nick := left(nick, 12);
  insert into public.profiles(id, player_code, nickname, email) values (new.id, code, nick, new.email)
  on conflict (id) do nothing;
  return new;
end $$;

-- 8) 실행 권한 -------------------------------------------------------------------
revoke all on function public.session_is_oauth(), public.oauth_blocked(), public.link_status(), public.request_link(text) from public, anon;
grant execute on function public.session_is_oauth(), public.oauth_blocked(), public.link_status(), public.request_link(text) to authenticated;
