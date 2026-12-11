# Supabase 설정 순서 (직접 해 주셔야 하는 작업)

게임 코드에는 Project URL과 공개(Publishable) 키만 들어 있어요 (`config.js`).
Service Role / Secret Key, DB 비밀번호는 코드나 저장소에 넣지 마세요.

## 1. 데이터베이스 만들기
1. Supabase 대시보드 → **SQL Editor** → New query
2. `supabase/001_init.sql` 내용을 전부 붙여 넣고 **Run**
3. 왼쪽 **Table Editor**에 `profiles`, `saves`, `save_history` 가 생겼는지 확인
   (여러 번 실행해도 안전해요)

## 2. 이메일 인증 켜기
Authentication → **Sign In / Providers** → Email
- **Enable Email provider**: 켜기
- **Confirm email**: 켜기 (인증 안 된 계정은 로그인 불가)
- Anonymous sign-ins: 끄기 (게스트 없음)

## 3. 링크가 돌아올 주소
Authentication → **URL Configuration**
- **Site URL**: `https://slavechoonsik.github.io/PotatoRPG/`
- **Redirect URLs**에 추가: `https://slavechoonsik.github.io/PotatoRPG/`
  (인증 메일·비밀번호 재설정 메일의 링크가 이 주소로 돌아와요)

## 4. (실서비스 전 권장) 메일 발송 서버
기본 메일 서비스는 프로젝트 전체에서 **시간당 2통**만 보내요. 테스트는 가능하지만 실제 회원을 받으려면
Authentication → **Emails → SMTP Settings** 에 Resend / Brevo 같은 SMTP를 연결하고,
Authentication → **Rate Limits** 에서 시간당 발송 수를 조정하세요.

## 5. 동작 확인
1. 게임 주소에 접속 → 로그인 화면이 떠야 해요
2. 회원가입 → 받은 메일의 인증 링크 클릭 → 게임이 시작돼야 해요
3. Table Editor → `profiles` 에 플레이어 ID(P로 시작 8자리)가, `saves` 에 세이브가 생겼는지 확인

## 구조 요약
| 테이블 | 내용 |
|---|---|
| profiles | 계정 ID · 플레이어 ID · 닉네임 · 이메일 · 가입일 · 마지막 접속 |
| saves | 사용자당 한 줄: 세이브 전체(JSON) · 저장 번호(rev) · 요약(골드·길드Lv·날짜·용병 수) · 이상치 표시 |
| save_history | 이전 세이브 최근 20개 (복구용) |

- 모든 테이블 RLS: 로그인 + 이메일 인증된 본인 데이터만 읽기 가능
- 쓰기는 `save_game()` 함수로만 (rev 충돌 감지 · 크기 3MB 상한 · 기본 형식 검사 · 골드 급증 표시)
