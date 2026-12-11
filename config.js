/* Supabase 연결 설정 (공개해도 되는 값만 넣어요)
   - url: Project URL
   - key: Publishable(anon) key — RLS로 보호되므로 공개 전제의 키예요
   ⚠ service_role / secret key, DB 비밀번호는 절대 여기에 넣지 마세요. */
window.SUPA = {
  enabled: false,
  google: false,    // Google 공급자 설정(docs/GOOGLE_SETUP.md)이 끝나면 true — 그 전엔 Google 버튼을 숨겨요   // Supabase 설정(SQL 실행·이메일 인증·URL)이 끝나면 true 로 바꿔요. 그 전엔 ?auth=1 로만 로그인 화면이 떠요

  url: 'https://wbwyzklrsukibhnwsxky.supabase.co',
  key: 'sb_publishable_muIblveA_LL8BxnJXEIfVA_TGbQcAPb'
};
