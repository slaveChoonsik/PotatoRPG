# Google 로그인 설정 (직접 해 주셔야 하는 작업)

Client Secret 은 **Supabase 대시보드에만** 넣어요. 게임 코드·GitHub 에는 절대 넣지 않아요.

## 1. Google Cloud 에서 OAuth 클라이언트 만들기
1. https://console.cloud.google.com/ → 위쪽 프로젝트 선택 → **새 프로젝트** (이름 예: PotatoRPG)
2. 왼쪽 메뉴 **API 및 서비스 → OAuth 동의 화면** (또는 Google Auth Platform → 브랜딩)
   - 앱 이름: 용병 길드 RPG / 사용자 지원 이메일: 본인 이메일
   - 대상(User type): **외부(External)**
   - 개발자 연락처: 본인 이메일 → 저장
   - **데이터 액세스(범위)**: `.../auth/userinfo.email`, `.../auth/userinfo.profile`, `openid` 만 (기본값)
   - **대상 → 게시 상태**: 테스트 중이면 "테스트 사용자"에 등록된 계정만 로그인돼요. 모두 쓰게 하려면 **앱 게시(프로덕션)** 로 바꿔요.
3. **API 및 서비스 → 사용자 인증 정보 → 사용자 인증 정보 만들기 → OAuth 클라이언트 ID**
   - 애플리케이션 유형: **웹 애플리케이션**
   - 승인된 JavaScript 원본: `https://slavechoonsik.github.io`
   - 승인된 리디렉션 URI: `https://wbwyzklrsukibhnwsxky.supabase.co/auth/v1/callback`
   - 만들기 → **클라이언트 ID** 와 **클라이언트 보안 비밀(Client Secret)** 이 나와요

## 2. Supabase 에 연결
Authentication → **Sign In / Providers → Google**
- Enable Sign in with Google: 켜기
- Client ID: 위의 클라이언트 ID
- Client Secret: 위의 클라이언트 보안 비밀
- Save

## 3. 이미 해 둔 설정 확인
- Authentication → URL Configuration → Redirect URLs 에 `https://slavechoonsik.github.io/PotatoRPG/**`
- Authentication → Sign In / Providers → **Allow manual linking** 켜짐
- SQL Editor 에서 `supabase/002_google.sql` 실행 완료

## 동작 방식
| 상황 | 결과 |
|---|---|
| 처음 보는 이메일의 Google 로그인 | 새 계정 · 새 게임 (닉네임은 Google 이름) |
| 이미 이메일로 가입된 주소의 Google 로그인 | Supabase 가 자동으로 같은 사용자에 붙이지만, 게임 서버가 **막아요**. "이메일로 로그인 후 설정에서 Google 연결" 안내 |
| 이메일로 로그인 → 저장·설정 → 계정 → **Google 연결** | 그 Google 계정이 연결돼요. 이후 Google 로도 같은 세이브로 로그인 |
| Google 화면에서 취소 / 오류 | 로그인 화면에 한국어 안내 |

- 연결 여부 판단은 서버(SQL 함수 `is_verified`, `link_status`, `request_link`)에서 하고, 클라이언트가 보낸 값은 믿지 않아요.
- 사용자 ID 와 세이브(`saves.user_id`)의 연결은 바뀌지 않아요.
