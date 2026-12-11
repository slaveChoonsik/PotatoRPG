-- 용병 길드 RPG · Supabase 초기 설정 (Supabase 대시보드 → SQL Editor 에서 한 번 실행)
-- 여러 번 실행해도 안전하도록 작성했어요.

-- 1) 플레이어 프로필 ---------------------------------------------------------
create table if not exists public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  player_code   text unique not null,            -- 게임에 보여줄 고유 플레이어 ID (예: P7K3QX9A)
  nickname      text not null default '모험가',
  email         text,
  created_at    timestamptz not null default now(),
  last_login_at timestamptz
);

-- 2) 세이브 (사용자당 한 줄) --------------------------------------------------
create table if not exists public.saves (
  user_id      uuid primary key references auth.users(id) on delete cascade,
  data         jsonb not null,                  -- 게임 상태 S 전체
  save_ver     int  not null default 0,         -- 게임 세이브 구조 버전(SAVE_VER)
  rev          bigint not null default 1,       -- 저장할 때마다 +1 (충돌 감지용)
  gold         bigint,                          -- 확인용 요약
  guild_lv     int,
  day          int,
  roster_count int,
  flags        int not null default 0,          -- 이상 수치 감지 횟수
  device       text,
  updated_at   timestamptz not null default now()
);

-- 3) 세이브 기록 (최근 20개, 복구용) ------------------------------------------
create table if not exists public.save_history (
  id        bigserial primary key,
  user_id   uuid not null references auth.users(id) on delete cascade,
  rev       bigint not null,
  data      jsonb not null,
  gold      bigint,
  day       int,
  saved_at  timestamptz not null default now()
);
create index if not exists save_history_user_idx on public.save_history(user_id, rev desc);

-- 4) 이메일 인증 여부 확인 ------------------------------------------------------
create or replace function public.is_verified() returns boolean
language sql stable security definer set search_path = public, auth as $$
  select exists(select 1 from auth.users u where u.id = auth.uid() and u.email_confirmed_at is not null);
$$;

-- 5) RLS: 본인 + 이메일 인증된 사용자만 ----------------------------------------
alter table public.profiles     enable row level security;
alter table public.saves        enable row level security;
alter table public.save_history enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles for select to authenticated using (id = auth.uid() and public.is_verified());
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update to authenticated using (id = auth.uid() and public.is_verified()) with check (id = auth.uid());

drop policy if exists "saves_select_own" on public.saves;
create policy "saves_select_own" on public.saves for select to authenticated using (user_id = auth.uid() and public.is_verified());
-- saves / save_history 쓰기는 아래 save_game() 함수로만 (직접 insert/update/delete 정책 없음 → 차단)

drop policy if exists "history_select_own" on public.save_history;
create policy "history_select_own" on public.save_history for select to authenticated using (user_id = auth.uid() and public.is_verified());

-- 닉네임 외 프로필 칸은 클라이언트가 못 바꾸게
revoke update on public.profiles from authenticated;
grant  update (nickname) on public.profiles to authenticated;
grant  select on public.profiles, public.saves, public.save_history to authenticated;

-- 6) 가입 시 프로필 자동 생성 (고유 플레이어 ID 발급) ---------------------------
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare code text; nick text;
begin
  loop
    code := 'P' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8));
    exit when not exists(select 1 from public.profiles where player_code = code);
  end loop;
  nick := coalesce(nullif(trim(new.raw_user_meta_data->>'nickname'),''),'모험가');
  nick := left(nick, 12);
  insert into public.profiles(id, player_code, nickname, email) values (new.id, code, nick, new.email)
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- 7) 접속 기록 ------------------------------------------------------------------
create or replace function public.touch_login() returns json
language plpgsql security definer set search_path = public as $$
declare p public.profiles;
begin
  if auth.uid() is null or not public.is_verified() then raise exception 'not_verified'; end if;
  update public.profiles set last_login_at = now() where id = auth.uid() returning * into p;
  if p.id is null then  -- 트리거 이전 가입자 대비
    insert into public.profiles(id, player_code, email)
    select u.id, 'P'||upper(substr(md5(u.id::text),1,8)), u.email from auth.users u where u.id = auth.uid()
    returning * into p;
  end if;
  return json_build_object('player_code', p.player_code, 'nickname', p.nickname, 'created_at', p.created_at);
end $$;

-- 8) 불러오기 --------------------------------------------------------------------
create or replace function public.load_game() returns json
language plpgsql stable security definer set search_path = public as $$
declare s public.saves;
begin
  if auth.uid() is null or not public.is_verified() then raise exception 'not_verified'; end if;
  select * into s from public.saves where user_id = auth.uid();
  if s.user_id is null then return null; end if;
  return json_build_object('data', s.data, 'rev', s.rev, 'save_ver', s.save_ver, 'updated_at', s.updated_at, 'device', s.device);
end $$;

-- 9) 저장 (충돌 감지 · 검증 · 기록) --------------------------------------------
-- p_base_rev: 클라이언트가 마지막으로 알고 있는 rev (처음이면 0)
-- 반환: {ok:true, rev} 또는 {ok:false, reason:'conflict', rev:서버rev}
create or replace function public.save_game(p_data jsonb, p_base_rev bigint, p_device text default null)
returns json language plpgsql security definer set search_path = public as $$
declare cur public.saves; uid uuid := auth.uid(); newrev bigint; g bigint; f int := 0;
begin
  if uid is null or not public.is_verified() then raise exception 'not_verified'; end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' then raise exception 'bad_data'; end if;
  if octet_length(p_data::text) > 3000000 then raise exception 'too_large'; end if;           -- 3MB 상한
  if jsonb_typeof(p_data->'roster') <> 'array' or jsonb_typeof(p_data->'day') <> 'number' then raise exception 'bad_save'; end if;
  g := coalesce((p_data->>'gold')::numeric, 0)::bigint;
  if g < 0 then raise exception 'bad_gold'; end if;

  select * into cur from public.saves where user_id = uid for update;
  if cur.user_id is null then
    if p_base_rev <> 0 then return json_build_object('ok', false, 'reason', 'conflict', 'rev', 0); end if;
    insert into public.saves(user_id, data, save_ver, rev, gold, guild_lv, day, roster_count, device)
    values (uid, p_data, coalesce((p_data->>'ver')::int,0), 1, g, (p_data#>>'{guild,lv}')::int, (p_data->>'day')::int,
            jsonb_array_length(p_data->'roster'), left(p_device,60));
    return json_build_object('ok', true, 'rev', 1);
  end if;

  if cur.rev <> p_base_rev then
    return json_build_object('ok', false, 'reason', 'conflict', 'rev', cur.rev);
  end if;

  -- 이상 수치 감지(거부하지 않고 기록만): 한 번에 골드 10만 이상 증가
  if g - coalesce(cur.gold,0) > 100000 then f := 1; end if;

  insert into public.save_history(user_id, rev, data, gold, day) values (uid, cur.rev, cur.data, cur.gold, cur.day);
  delete from public.save_history where user_id = uid and id not in (
    select id from public.save_history where user_id = uid order by rev desc limit 20);

  newrev := cur.rev + 1;
  update public.saves set data = p_data, save_ver = coalesce((p_data->>'ver')::int,0), rev = newrev, gold = g,
    guild_lv = (p_data#>>'{guild,lv}')::int, day = (p_data->>'day')::int, roster_count = jsonb_array_length(p_data->'roster'),
    flags = cur.flags + f, device = left(p_device,60), updated_at = now()
  where user_id = uid;
  return json_build_object('ok', true, 'rev', newrev);
end $$;

-- 10) 함수 실행 권한: 로그인 사용자만 -------------------------------------------
revoke all on function public.save_game(jsonb,bigint,text), public.load_game(), public.touch_login(), public.is_verified() from public, anon;
grant execute on function public.save_game(jsonb,bigint,text), public.load_game(), public.touch_login(), public.is_verified() to authenticated;
