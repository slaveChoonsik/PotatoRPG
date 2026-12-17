# 춘식RPG (용병 길드 RPG) — 작업 메모

새 대화에서 이어 작업할 때 이 파일부터 읽는다. 답변은 한국어로.

## 파일 구조
- `src/` — **개발 원본** (조각 파일). 수정은 항상 여기에.
  - `src/shell.html` — HTML 뼈대 (head, 작은 style/script, 화면 구조). `/*@@CSS@@*/`, `//@@JS@@` 자리에 조각이 들어간다.
  - `src/css/01-base.css`, `02-ui.css`, `03-cutscene.css` — 큰 스타일 시트 조각
  - `src/js/NN-이름.js` — 게임 스크립트 조각. 원래 하나의 `{ ... }` 블록이므로 **이어 붙여야만 동작**한다 (조각 하나만 따로 실행 불가). 파일 경계는 아무 의미 없는 단순 분할이다.
- `tools/build.py` — 조각을 이름 순서대로 이어 붙여 단일 HTML 생성 (원래 파일과 바이트 단위로 동일).
- `index.html` — 본서버(라이브). "배포해"라고 할 때만 `python3 tools/build.py index.html`로 갱신.
- `test/index.html` — 테스트서버. 직접 수정하지 말고 빌드 → `tools/mktest.py`로 생성.
- `assets/` — 그림·소리. 새 에셋은 여기에 넣고 참조 주소의 `?v=` 번호를 올려 캐시를 깬다.
- `config.js`, `auth.js`, `cloud.js`, `supabase/` — 로그인·클라우드 저장. **건드리지 말 것** (아래 보안 규칙).
- 테스트서버: https://slavechoonsik.github.io/PotatoRPG/test/
- 본서버: https://slavechoonsik.github.io/PotatoRPG/

### 조각 파일 내용 (찾을 때는 `grep -n 함수명 src/js/*.js`가 가장 빠름)
- `01-core.js` 기본 유틸·스프라이트 / `02-merc-traits.js` 용병 성격·능력치 `stats()`
- `03-village.js` 마을 5구역 / `04-indoor-mapdata.js` 실내 맵 데이터(큼, 거의 안 고침)
- `05-ui-overlay.js` 공용 UI·요리·파티 편성 / `06-reward-bag-ui.js` 보상창·의뢰판·대장간 UI·가방
- `07-smelt-town2-pet.js` 제련·마을 그리기·펫 / `08-rooms.js` 실내 방
- `09-dungeon-themes.js` 던전 테마 데이터 / `10-dungeon-floor.js` 층 생성·던전 시작
- `11-combat-core.js` 전투 기본(피해·회복·동료 AI `aAI`) / `12-boss-big.js` 대형 보스·턴·조이스틱
- `13-transcend.js` 초월·명성·저장 / `14-facilities-farm.js` 시설·자원·상점·스킬 레벨
- `15-skills-traits.js` 적 특성·범위·이펙트·보물상자 / `16-farm2.js` 농장·스킬바·BGM·걷기 모션
- `17-boss-octo.js` 문어 보스·레이드·초보 던전·궁극기 연출 / `18-fx.js`, `19-ult-fx.js` 궁극기 이펙트·몬스터 걷기
- `20-ep0.js` EP.0 / `21-shop-ep1.js` 잡화점·EP.01 / `22-subquests.js` 서브퀘 공통·#05~#07
- `23-sq02-04-ep2.js` 서브퀘 #02~#04·EP.02(연세탈모의원) / `24-ep3.js` EP.03
- `25-ep4.js` EP.04(분신 머쉬 전투·등급 상승·EP.05 조건) / `26a-sq08-sprites.js`(자동 생성, 직접 수정 X)·`26b-sq08.js` 서브퀘 #08 메타몽 마피아
- `26c-sq09.js` 서브퀘 #09 저도 강해지고싶음.(의사맨 ★4 승급)
- `26d-sq11.js` 서브퀘 #11 롤렉스차고있지만 컵라면은 먹고싶어(선택형). #10은 아직 문서를 받지 않음
- `99-end.js` 블록을 닫는 꼬리. **새 조각은 반드시 이보다 앞 번호로.**

## 작업 순서
1. `src/` 조각 수정 (grep으로 위치 찾고 필요한 부분만 읽기)
2. `python3 tools/build.py /tmp/game.html && python3 tools/mktest.py /tmp/game.html` → `test/index.html` 생성
3. 커밋 + 푸시 (메시지는 `[테스트] ...`로 시작). 커밋에는 `src/`, `test/index.html`, 바뀐 에셋만.
4. 사용자가 **"배포해"** 라고 할 때만: `python3 tools/build.py index.html` 후 커밋·푸시.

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

## 게임 코드 요령 (`src/js/`)
- 컷신: `cutStart/cutEnd/cutAct/cutWalk/cutFace/cutGo/cutCG/cutFade`, 대사 `epSay(ME(..),DY(..),IN(..),DO(..),SRK(..))`, 워치 대사 `epW`.
- 서브퀘: `sqRun`, `sqSet`, `sqDone`, `sqItemAcq`, 진행 조건은 역할별로 나뉜다.
  - `sqFreeB()` 컷신이 안 도는지(메인 EP 진행 확인·NPC 배치용) / `mainOn()` 메인 EP 진행 중인지 / `sqFree()` 서브퀘 시작·진행용.
  - **메인 EP와 마을 NPC 배치(`sqNpcs`)에는 `sqFree()`를 쓰지 않는다.** 새 메인 에피소드는 `MAINEPS`에 추가한다.
- 이미지 기반 UI: `uiOv(id,img,W,H)` + `PX(x,y,w,h,W,H)`로 이미지 좌표에 버튼 배치.
- 도야를 만나는 장면은 길드마스터실 카펫 위치 `dyMeet()` (= ghq3 .5, .46)에서 시작.
- 펫 고유 버프 `PETB`, 요리 버프 `S.buff`(가방→소비에서 먹기), 보상창 `clearRw`.
- 길드 본부(ghq1~3) 간판 글자는 그림에 새겨져 있다. 바꿀 땐 `tools/ghqsigns.py`의 SIGNS를 고쳐 다시 새기고(원본 그림은 커밋 2cf9117의 `assets/town/ghq*.jpg`) `assets/town/` 주소의 `?v=`를 올린다. 그 위에 글자를 덧그리지 않는다.
- 던전에서 얻은 펫은 `D.runPets` → `LASTRUN.pets`로 넘어가 보상창(`clearRw`)·귀환창에 나온다.
- 동료 전투 AI `aAI`, 위험칸 회피 `teleDodge`/`safeStep`, 후퇴 `D.retreat`.

- 무기 공격력은 `wpnAtk`/`wpnFix`가 정한다(별이 높으면 레벨과 상관없이 항상 더 셈, 무기 착용 레벨 제한 없음). 무기를 새로 만드는 코드에서 atk를 직접 쓰지 않는다.
- 용병 얼굴(`*_face.png`)은 전신 그림에서 머리 전체가 들어가게 192×192로 딴다. 금테 포함·화면 확대(scale)로 가리기 금지.
- 던전 전용 ★5(청월·블러프) 드랍은 최종 보스 1회당 0.5% 고정(`UQ5_DROP`, 사용자 지정). 다른 영웅 풀과 상관없이 따로 굴린다.
- 던전 영웅 드랍: `dropFx(x,y,등급,1)`이면 오라가 그 층 바닥에 남고, 획득 연출은 `S.acqQ`에 쌓였다가 마을에서 `acqPoll`이 보상창 뒤에 보여 준다. 던전 안에서 `showAcquire`를 바로 부르지 않는다.
- 마을 메타몽 말 걸기는 `mmTalk`, 목소리는 `MONGA.play()`(`assets/sfx/mong.mp3`).
- 위층 포탈 범위는 `PZONE`(08-rooms.js)에 층별 마법진 타원으로 적혀 있고 `onPortal(x,y)`로 판정한다. 던전 층 그림을 바꾸거나 새 던전을 만들면 여기도 추가.
- 전투력 랭킹은 `23b-ranking.js`(화면·전송) + `supabase/004_ranking.sql`(서버). 가장 강한 용병 4명의 합이고 요리·펫 버프, 피로·부상은 뺀다(`rkPow`). 만렙·장비 한계를 올리면 SQL의 `rank_merc_cap()`(용병 1명 상한 20000)도 올린다. 테스트서버는 예시 순위(`rkDemo`)만 나온다. 화면은 가로면 그림 화면 `#rkov`(`assets/ui/rank.jpg` 1672×941, `rkShow`), 세로면 기존 창(`rkFrame`). 순위 줄·메달·얼굴 액자는 `assets/ui/rank/*.webp`(`tools/rankcut.py`로 시트에서 땀).
- 친구·용병 대여는 `23c-friends.js` + `supabase/005_friends.sql`. 친구는 닉네임으로만 찾고, 대여는 한국 시간 자정 기준 하루 1번(친구 전체 통틀어)·던전 1회 동행. 빌린 용병은 `S.guest`(얼린 능력치 `gst`)이며 **`S.roster`/`S.party`에 넣지 않는다**(장비 복사·랭킹 부풀리기 방지). 던전 안의 용병인지 볼 때는 `S.roster.includes` 대신 `inRun(m)`을 쓴다. 합류 `guestJoin`, 반납 `guestLeave`(afterRun). 테스트서버는 예시 친구(`frDemo`)만 나온다.
- 친구 창 그림은 `assets/ui/friend/`(`tools/friendui.py`로 시트에서 만듦), 자리는 `05-friends.css`에 그림 픽셀 단위 `--u`로 적는다. 세로 화면(가로≤세로)은 `win_p`·`card_p`·`tab_p`를 따로 쓴다. 긴 글자는 `frFit`이 줄인다.
- SQL 003·004·005(닉네임·랭킹·친구)는 실서버에 적용 완료(2026-12-17 확인).
- 펫 추가: `assets/pet/키.png`(64px 칸 10개: 대기 4 + 오른쪽 걷기 6, 바닥 그림자 제외) + `키_ic.png`(256) → `PETS`·`PETG`·`PETB`에 등록하면 보스 드랍에 자동 포함.
- 머쉬 그림은 `tools/mushcut.py`로 시트에서 딴다(`mush.png` 50칸, `face0~3`). 전투·표정 시트의 공격·피격·이펙트는 아직 안 씀.
- EP.04 등급 상승은 용병에 `m.gup='E'`로 저장(불러올 때 `UNIQ` 등급보다 우선). 진행은 `S.ep4`. EP.05는 자리만 있음: `ep5Ready/ep5Line/ep5Start`(25-ep4.js)를 채우면 된다.
- ★4가 된 카일·리나는 전용 그림(`assets/u/kail4*`, `rina4*`)을 쓴다. 용병 그림을 그릴 때는 `UNIQ[m.uq]` 대신 `uqOf(m)`, 파일 이름은 `uqK(m)`(01-core.js). 그림은 `tools/herocut.py`로 딴다. ★4 전용 획득 그림(`assets/acq/`)은 아직 없음.
- 배포 전에는 본서버 페이지(`/`)도 로컬에서 열어 오류를 본다. 본서버는 로그인 전에 `S`가 없어서, 시작할 때 바로 `S.…`를 읽으면 테스트서버에서는 안 보이던 오류가 난다.
- 테스트서버 메뉴(`tools/mktest.py`): 도야 받기, 내 카일·리나 ★4 켜기/끄기.
- 서브퀘 #11은 전체 던전 완주 합계 `dunClears()`(`S.*Clear` 숫자 합) 5회 + 길드 건물에 새로 들어올 때 시작. 선택·골드·장비는 `sq11Pick`이 한 번에 저장. 그림은 `tools/rolexcut.py`. 핑크하이힐은 `sq11Heels`(★4 신발, 전용 능력치 미정이라 같은 등급 신발 기본값). 장비에 `pic`(그림 주소)을 넣으면 `aIcon`이 전용 아이콘을 쓴다.
- 서브퀘 #09는 `S.sq.SQ_009`(병원 완주 `n` 0~5). 완주는 `clinicClear`에서 `D.sq9`(의사맨을 데리고 입장)일 때만 센다. 승급은 `sq9Up`(`m.gup='E'`), 승급 연출은 `ep4UpFx(용병,{top,t1})`.
- 의사맨 ★4 그림은 `tools/doccut.py`(`doctor4_w.png` 42칸). 컷신 배우는 `doc4`이고, `'doc'`을 부르면 승급 뒤 자동으로 `doc4`가 된다. 대사 얼굴 `DO()`도 등급을 따라간다. ★4 스킬 강화는 설계 문서 대기(지금은 등급 능력치만 오름), 서브퀘 #08의 의사맨은 표정 도트가 없어 ★3 그대로.
- 서브퀘 #08은 3일 연속 방문 `S.mfv={d,n}`으로 시작, 장면 단계는 `SQ8STEP`. 그림은 `tools/mafiacut.py <시트 폴더>`, 펫 시트는 `tools/petcut.py`로 딴다.
- 서브퀘 #07 대머리 모임: 새 대머리 용병은 `SQ7UQ`에 이름만 추가. 걷기 시트는 `uqActor(k)`로 컷신 배우가 된다.
- 장비 보관 한도는 `storeCap()`(기본 100 + 창고 레벨당 40). 가방(`openBag`)은 쪽 넘김 대신 스크롤이고, 칸 그림이 배경에 있어 한 줄씩 멈춘다(`.bggrid` 스크롤 스냅).
- 새 몬스터는 `ENMAT` 묶음(02-merc-traits.js)에 부산물 종류(metal/hide/ess)를 적는다. 안 적으면 `enMat`이 마력 결정으로 처리한다.
- 「화면을 누르면 계속」 화면을 새로 만들면 `26d-keys.js`의 `TAPOV`에 id를 넣어 Z키로도 넘어가게 한다.
- 마을 건물에 문 말고 눌리는 자리를 더하려면 `T2P` 항목에 `alt:[[x,y],…]`.
- 퀘스트 창은 `26c-questlog.js`(춘식이워치 → 퀘스트, 예전 「지금 할 일」 자리). **새 메인·서브퀘를 만들면 `QLOG`(내용)와 `QLH`(??? 힌트, 실제 시작 조건과 같게)에 한 줄씩 추가**해야 창에 나온다. 시작 전 상태 이름을 새로 만들면 `QLPRE`에도 추가. 시작 전 퀘스트는 「???」로만 보이고 제목·내용을 노출하지 않는다.
- 마을 오른쪽 위 단추(친구·랭킹·설정)는 모두 친구 단추 틀로 통일했다. 새 단추가 필요하면 `tools/topbtn.py`의 `ICON`에 아이콘만 추가한다(틀을 새로 그리거나 다른 그림체를 섞지 않는다).

## 남은 할 일
- **원본부터 옆이 잘린 그림(사용자 새 그림 대기)**: 전신 — 집사대머리(방패), 블화(왼쪽 머리카락) / 몬스터 — 얼음여우(코), 얼음도깨비·눈사람(지팡이 끝), 하트·다이아·클로버 병사(오른쪽), 사냥개(꼬리), 링거대·열기구캡·드라이어·모니터·발모샴푸(연세탈모의원)
- 4번: 첫 맵 리마스터 — 어느 맵을 어떤 그림으로 바꿀지 사용자 결정 필요
- 7번: 레벨 디자인(밸런스)
- 18번: 디저트 카페 던전 (3층 + 보스층, 일부 막힌 길)
- 3번 후속: 요리 사용법을 알려주는 서브퀘
- 궁극기 아이콘 없는 용병 9명(allr, teddy, pack, crus, sprout, moon, crim, labd, aqua) — 사용자 그림 대기, 지금은 얼굴로 대체
- 도야 걷기 시트 고해상도 버전 — 사용자 그림 대기 (지금 120px라 확대 시 흐림)
- 원장 시트의 남은 공격 동작·이펙트로 보스 패턴 확장 여부 — 사용자 답변 대기
- **후반부 던전 설계(확정, 아직 구현 X)**: 뒷라인을 노리는 몹 3종(암살자형·원거리 저격형·돌진형) + 탱커 도발·수호·가로막기 + 어그로 수치(힐러는 힐할수록 위협도 상승)
- 사용자 쪽 대기: Google OAuth 설정, 비공개 백업 저장소, Supabase 실서버 테스트, SMTP, 청류 창기사 확인

## 화면 그림의 '지운 자국' 정리 (2026-12)
- 그림에서 글자·숫자를 지울 때 단색 네모로 덮거나 흐리게 뭉개지 말 것. `tools/uiclean.py` 의 `flat/rows/cp` 로 주변 바탕의 색 흐름을 이어서 다시 칠한다(항상 git `fc9860f` 원본에서 시작 → 좌표만 고쳐 재실행).
- 대비를 높여 확대해서 확인한다(그냥 보면 얼룩을 놓친다).
- 초월 화면은 바탕 그림(`assets/tr/bg.jpg`)의 테두리를 그대로 쓴다. `rowL/rowU/btn/btnoff.png` 는 잘린 조각이라 쓰지 않는다. 별·자물쇠·닫기는 `tools/trclean.py` 로 다시 땄다.
