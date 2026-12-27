# 춘식 RPG 휴대폰 앱 (Capacitor)

앱은 게임 파일을 담지 않고, 본서버 페이지(https://slavechoonsik.github.io/PotatoRPG/)를 불러와 보여 줍니다.
그래서 본서버에 배포하면 앱도 바로 새 버전이 됩니다. (그림이 548MB라 앱 안에 넣으면 스토어 용량을 넘음)

- 앱 이름: 춘식 RPG / 앱 ID: `io.github.slavechoonsik.potatorpg` (스토어에 처음 올리기 전까지는 바꿀 수 있음, 올린 뒤에는 못 바꿈)
- 화면: 가로 고정 (안드로이드 sensorLandscape, 아이폰 가로 좌우)
- 인터넷이 없으면 `www/offline.html`(다시 연결 단추)
- 뒤로가기·소리 멈춤은 게임 쪽(98-mobile.js)에서 처리

## 만드는 법
1. Node.js 24 이상 설치 → 이 폴더에서 `npm install`
2. 설정을 바꿨으면 `npx cap sync`
   - 아이폰은 저장소를 새로 받은 뒤에도 한 번 꼭 실행 (`ios/App/CapApp-SPM/symlinks`가 이때 만들어짐. 이 바로가기를 커밋하면 GitHub Pages 배포가 실패해서 본서버·테스트서버가 갱신되지 않음)
3. 안드로이드: `npx cap open android` → Android Studio에서 실행·빌드 (Build > Generate Signed Bundle)
4. 아이폰: Mac에서 `npx cap open ios` → Xcode에서 실행 (Apple 개발자 계정 필요)

## 아직 할 일
- 앱 아이콘·시작 화면 그림 (1024×1024 아이콘 필요)
- 구글 로그인: 앱 안 화면(웹뷰)에서는 구글이 로그인을 막음 → 휴대폰 기본 브라우저로 열고 앱으로 돌아오게 바꿔야 함 (auth.js 수정 + Supabase 설정에 돌아올 주소 추가)
