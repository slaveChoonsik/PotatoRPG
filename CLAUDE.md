# 춘식RPG (용병 길드 RPG) — 작업 메모

새 대화에서 이어 작업할 때 이 파일부터 읽는다. 답변은 한국어로.

## 파일 구조
- `src/index.html` — **개발 원본** (게임 전체가 들어 있는 단일 HTML). 수정은 항상 여기에.
- `index.html` — 본서버(라이브). "배포해"라고 할 때만 `src/index.html`을 복사해서 갱신.
- `test/index.html` — 테스트서버. 직접 수정하지 말고 `tools/mktest.py`로 생성.
- `assets/` — 그림·소리. 새 에셋은 여기에 넣고 참조 주소의 `?v=` 번호를 올려 캐시를 깬다.
- `config.js`, `auth.js`, `cloud.js`, `supabase/` — 로그인·클라우드 저장. **건드리지 말 것** (아래 보안 규칙).
- 테스트서버: https://slavechoonsik.github.io/PotatoRPG/test/
- 본서버: https://slavechoonsik.github.io/PotatoRPG/

## 작업 순서
1. `src/index.html` 수정
2. `python3 tools/mktest.py src/index.html` → `test/index.html` 생성
3. 커밋 + 푸시 (메시지는 `[테스트] ...`로 시작). 커밋에는 `test/index.html`, `src/index.html`, 바뀐 에셋만.
4. 사용자가 **"배포해"** 라고 할 때만: `cp src/index.html index.html` 후 커밋·푸시.

로컬 확인: 저장소 루트에서 `python3 -m http.server 8765` → Playwright로 `http://localhost:8765/test/` 열기.
테스트 페이지에서 게임 내부 함수는 `__ev('코드')`로 실행할 수 있다 (예: `__ev("openParty2()")`).

## 사용자 작업 규칙
- 테스트서버 먼저. 본서버 반영은 "배포해" 할 때만.
- 그림은 사용자가 ChatGPT로 만들어 보내고, 넣는 작업은 Claude가 한다.
- **누끼를 깔끔하게**: 흰 부분, 옆 그림 조각, 잘린 가장자리가 남으면 안 된다 (여러 번 지적됨).
- UI가 잘리거나 겹치거나 가운데가 안 맞으면 안 된다. 원래 있던 글자는 함부로 지우지 않는다.
- 기존 게임이 정상 작동하는 것이 최우선. 기존 시스템을 마음대로 교체하지 않는다.
- 보고할 때 확인한 것과 확인 못 한 것을 구분해서 말한다. 스크린샷은 화면 관련 작업일 때만.

## 보안 규칙 (사용자 지시, 반드시 지킬 것)
- 비밀번호를 데이터베이스에 직접 저장하지 않는다.
- 클라이언트가 보낸 사용자 ID를 무조건 신뢰하지 않는다.
- Supabase Service Role Key, Google Client Secret을 프론트엔드나 공개 저장소에 절대 넣지 않는다. API 키는 환경변수/GitHub Secrets로만.
- 사용자가 Supabase 키를 직접 주기 전에 키를 지어내거나 연결됐다고 가정하지 않는다.
- 백업은 비공개 저장소에만. DB 비밀번호·연결 문자열은 GitHub Secrets에서만 가져온다.
- 같은 이메일이라는 이유로 Google 계정과 기존 계정을 자동 병합하지 않는다.
- 기존 계정·저장 데이터를 삭제하거나 초기화하지 않는다. 기존 로그인·저장·DB 코드는 임의로 바꾸지 않는다.

## 게임 코드 요령 (`src/index.html`)
- 컷신: `cutStart/cutEnd/cutAct/cutWalk/cutFace/cutGo/cutCG/cutFade`, 대사 `epSay(ME(..),DY(..),IN(..),DO(..),SRK(..))`, 워치 대사 `epW`.
- 서브퀘: `sqRun`, `sqSet`, `sqDone`, `sqItemAcq`, `sqFree()`(메인 진행 중엔 서브퀘 차단) / `sqFreeB()`(기본 조건, 메인 에피소드 진행 확인용).
- 이미지 기반 UI: `uiOv(id,img,W,H)` + `PX(x,y,w,h,W,H)`로 이미지 좌표에 버튼 배치.
- 도야를 만나는 장면은 길드마스터실 카펫 위치 `dyMeet()` (= ghq3 .5, .46)에서 시작.
- 펫 고유 버프 `PETB`, 요리 버프 `S.buff`(가방→소비에서 먹기), 보상창 `clearRw`.
- 동료 전투 AI `aAI`, 위험칸 회피 `teleDodge`/`safeStep`, 후퇴 `D.retreat`.

## 남은 할 일
- 4번: 첫 맵 리마스터 — 어느 맵을 어떤 그림으로 바꿀지 사용자 결정 필요
- 7번: 레벨 디자인(밸런스)
- 18번: 디저트 카페 던전 (3층 + 보스층, 일부 막힌 길)
- 3번 후속: 요리 사용법을 알려주는 서브퀘
- 궁극기 아이콘 없는 용병 9명(allr, teddy, pack, crus, sprout, moon, crim, labd, aqua) — 사용자 그림 대기, 지금은 얼굴로 대체
- 도야 걷기 시트 고해상도 버전 — 사용자 그림 대기 (지금 120px라 확대 시 흐림)
- 원장 시트의 남은 공격 동작·이펙트로 보스 패턴 확장 여부 — 사용자 답변 대기
- **후반부 던전 설계(확정, 아직 구현 X)**: 뒷라인을 노리는 몹 3종(암살자형·원거리 저격형·돌진형) + 탱커 도발·수호·가로막기 + 어그로 수치(힐러는 힐할수록 위협도 상승)
- 사용자 쪽 대기: SQL 003 적용, Google OAuth 설정, 비공개 백업 저장소, Supabase 실서버 테스트, SMTP, 청류 창기사 확인
