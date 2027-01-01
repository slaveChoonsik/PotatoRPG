/* ===================== 계정 · 로그인 (Supabase Auth) =====================
   - 게스트 없음: 이메일 인증을 마친 계정(또는 Google 계정)만 게임에 들어갈 수 있어요.
   - 같은 이메일이라도 Google 과 이메일 계정을 자동으로 합치지 않아요. 연결은 설정에서 직접 요청해야 해요.
   - 비밀번호는 Supabase Auth가 관리하고, 우리 DB에는 저장하지 않아요.
   - 세션은 supabase-js가 이 브라우저에 보관하고 자동으로 갱신해요(자동 로그인). */
(function(){
const A = window.ACCT = { sb:null, user:null, profile:null, booted:false };
const $q = s => document.querySelector(s);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SITE = () => { const q=new URLSearchParams(location.search); ['error','error_code','error_description','code','state'].forEach(k=>q.delete(k)); const s=q.toString(); return location.origin + location.pathname + (s?'?'+s:''); };
const LINKK = 'guild-rpg-linking';
const POS=(x,y,w,h)=>`left:${(x/16.72).toFixed(3)}%;top:${(y/9.41).toFixed(3)}%;width:${(w/16.72).toFixed(3)}%;height:${(h/9.41).toFixed(3)}%`;  // 로그인 그림(1672×941) 좌표 → %   // Google 연결을 누르고 떠났다가 돌아왔는지 표시

/* ---------- 오류 메시지 한국어 ---------- */
function korErr(e){
  if(!e) return '알 수 없는 오류가 났어요. 잠시 후 다시 시도해 주세요.';
  const c = e.code || e.error_code || '', m = String(e.message || e.msg || e).toLowerCase(), st = e.status;
  if(c==='invalid_credentials' || m.includes('invalid login credentials')) return '이메일 또는 비밀번호가 맞지 않아요.';
  if(c==='email_not_confirmed' || m.includes('email not confirmed')) return '이메일 인증이 아직 안 됐어요. 받은 편지함의 인증 링크를 눌러 주세요.';
  if(c==='user_already_exists' || m.includes('already registered')) return '이미 가입된 이메일이에요. 로그인하거나 비밀번호 찾기를 이용해 주세요.';
  if(c==='weak_password' || m.includes('password should')) return '비밀번호가 너무 약해요. 8자 이상, 영문과 숫자를 섞어 주세요.';
  if(c==='same_password') return '이전과 다른 비밀번호를 입력해 주세요.';
  if(c==='over_email_send_rate_limit' || c==='over_request_rate_limit' || st===429 || m.includes('rate limit')) return '요청이 너무 많아요. 잠시 후(최대 1시간) 다시 시도해 주세요.';
  if(c==='email_address_invalid' || m.includes('invalid email') || m.includes('email address') && m.includes('invalid')) return '이메일 주소 형식이 올바르지 않아요.';
  if(c==='otp_expired' || m.includes('expired')) return '링크가 만료됐어요. 다시 요청해 주세요.';
  if(c==='session_not_found' || c==='refresh_token_not_found' || m.includes('jwt')) return '로그인이 만료됐어요. 다시 로그인해 주세요.';
  if(c==='signup_disabled') return '지금은 회원가입을 받지 않고 있어요.';
  if(m.includes('failed to fetch') || m.includes('network') || m.includes('load failed')) return '서버에 연결할 수 없어요. 인터넷 연결을 확인해 주세요.';
  // ---- Google(OAuth) ----
  if(c==='access_denied' || m.includes('access_denied') || m.includes('user denied') || m.includes('cancel')) return 'Google 로그인을 취소했어요.';
  if(c==='identity_already_exists' || m.includes('identity is already linked') || m.includes('already linked')) return '이 Google 계정은 이미 다른 플레이어 계정에 연결돼 있어요.';
  if(c==='manual_linking_disabled' || m.includes('manual linking')) return '계정 연결 기능이 아직 켜져 있지 않아요. (관리자: Supabase 에서 Allow manual linking 을 켜 주세요)';
  if(c==='provider_disabled' || m.includes('provider is not enabled') || m.includes('unsupported provider')) return 'Google 로그인이 아직 준비되지 않았어요. 이메일로 로그인해 주세요.';
  if(c==='bad_oauth_state' || c==='bad_oauth_callback' || m.includes('oauth state') || m.includes('flow state')) return 'Google 로그인 확인 정보가 맞지 않아요. 처음부터 다시 시도해 주세요.';
  if(m.includes('email from external provider') || m.includes('error getting user email')) return 'Google 계정의 이메일을 가져오지 못했어요. 다른 Google 계정으로 시도해 주세요.';
  if(m.includes('exchange external code') || m.includes('server_error') || c==='unexpected_failure') return 'Google 로그인 처리 중 서버 오류가 났어요. 잠시 후 다시 시도해 주세요.';
  if(m.includes('popup') && m.includes('block')) return '팝업이 차단됐어요. 브라우저에서 팝업을 허용해 주세요.';
  if(m.includes('need_password_login')) return '계정 연결은 이메일·비밀번호로 로그인한 상태에서만 할 수 있어요.';
  if(m.includes('not_verified')) return '이메일 인증을 마친 계정만 이용할 수 있어요.';
  return '오류가 났어요: ' + (e.message || e);
}
A.korErr = korErr;

/* ---------- 화면 ---------- */
const CSS = `
#acct{position:fixed;inset:0;z-index:99990;display:flex;align-items:center;justify-content:center;background:#12081c;font-family:'GameKR','Nanum Gothic','Malgun Gothic',sans-serif;overflow:hidden}
#acct[hidden]{display:none!important}
#acct::before{content:'';position:absolute;inset:-30px;background:url(assets/ui/login_s.webp) center/cover;filter:blur(14px) brightness(.55)}
#acct .stg{position:relative;width:min(100vw,177.68vh);aspect-ratio:1672/941;background:url(assets/ui/login.webp) center/100% 100% no-repeat;container-type:inline-size;box-shadow:0 0 60px #000a}
#acct .stg>*,#acct .stg>form>*{position:absolute;box-sizing:border-box;min-height:0;min-width:0;margin:0;padding:0}
#acct .stg>form>.fi{padding:0 .6cqw}
@media (orientation:portrait){#acct .stg{width:220vw;transform:translateX(-45.3vw);flex:none}#acct .logo{left:55%;top:-30%;width:34%;height:auto}}
#acct .lt{left:53.230%;top:31.031%;width:34.091%;height:4.888%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
#acct .logo{left:1.675%;top:1.913%;width:38.278%;height:32.837%;pointer-events:none;filter:drop-shadow(0 .4cqw .8cqw #0007);animation:lgbob 3.2s ease-in-out infinite}
@keyframes lgbob{50%{transform:translateY(-.5cqw)}}
#acct .lt h1{margin:0;font-size:2.1cqw;letter-spacing:.06em;color:#6a2a86;text-shadow:0 .12cqw 0 #fff6}
#acct .lt .msg{margin:0;min-height:0;font-size:1.02cqw;line-height:1.35;color:#c0284a;font-weight:700;white-space:pre-line}
#acct .lt .msg.ok{color:#2f7a4a}
#acct .lt .msg:not(:empty)+h1{display:none}
#acct .fi{background:transparent;border:0;outline:0;color:#fff1dc;font-weight:700;font-size:1.45cqw;line-height:1;padding:0 .6cqw;font-family:inherit}
#acct .fi::placeholder{color:#d8b8dccc;font-weight:400}
#acct .fi:focus{background:#ffffff10;border-radius:1cqw;box-shadow:0 0 0 .15cqw #ffd86a88}
#acct .rem{left:53.947%;top:58.342%;width:14.653%;height:4.463%;display:flex;align-items:center;cursor:pointer;user-select:none}
#acct .rem input{position:absolute;opacity:0;pointer-events:none}
#acct .rem i{width:15.10%;height:86%;display:flex;align-items:center;justify-content:center;font:900 1.6cqw/1 Arial,sans-serif;color:#7a2a9a;font-style:normal}
#acct .rem input:not(:checked)+i{color:transparent}
#acct .rem span{position:absolute;left:22.04%;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;font-size:1.15cqw;font-weight:800;color:#fff}
#acct .lk2{left:76.435%;top:58.661%;width:9.988%;height:3.826%;border:0;background:transparent;padding:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.08cqw;line-height:1;color:#6a2a86;cursor:pointer;font-family:inherit;border-radius:2cqw}
#acct .lk2:hover,#acct .lbtn:hover{background:#ffffff26}
#acct .lbtn{left:58.911%;top:68.225%;width:22.727%;height:7.864%;border:0;background:transparent;border-radius:4cqw;color:#fff;font-weight:900;font-size:2.3cqw;line-height:1;letter-spacing:.3em;text-indent:.3em;text-shadow:0 .2cqw 0 #6a1a7a,0 0 1cqw #ff9af0aa;cursor:pointer;font-family:inherit}
#acct .lbtn:disabled,#acct .lsoc button:disabled{filter:grayscale(.6);cursor:wait}
#acct .xtra{left:54.127%;top:62.912%;width:32.297%;height:4.251%;display:flex;align-items:center;justify-content:center}
#acct .xtra .btn.sec{margin:0;width:auto;padding:.4cqw 1.4cqw;font-size:1cqw}
#acct .lsoc{left:53.828%;top:88.842%;width:32.895%;height:6.589%;display:flex;gap:2%}
#acct .lsoc button{flex:1;white-space:nowrap;border-radius:2cqw;font-weight:800;font-size:1.25cqw;line-height:1;cursor:pointer;font-family:inherit;display:flex;align-items:center;justify-content:center;gap:.6cqw;box-shadow:0 .3cqw 1cqw #0008}
#acct .lsoc .gbtn{background:#fff;color:#1f1f1f;border:.15cqw solid #dadce0}
#acct .lsoc .gbtn .g{width:1.9cqw;height:1.9cqw;border-radius:50%;background:#f1f3f4;color:#555;font:900 1.15cqw/1.9cqw Arial,sans-serif;text-align:center}
#acct .lsoc .sbtn{background:linear-gradient(180deg,#7a3aa0,#4a1a6a);color:#ffe6a0;border:.15cqw solid #e8b44c}
/* 다른 화면(회원가입·비밀번호 찾기 등): 창 안쪽을 크림색 판으로 덮고 그 위에 내용 */
#acct .pn{left:51.794%;top:28.268%;width:36.962%;height:55.260%;background:#fbd5c5;border-radius:1.6cqw;padding:1.6cqw 2.4cqw;overflow:auto;color:#4a2458;font-size:1.15cqw;scrollbar-width:thin}
#acct .pn h1{margin:0 0 .2cqw;text-align:center;font-size:1.9cqw;color:#6a2a86}
#acct .pn .sub{text-align:center;margin:0 0 .8cqw;font-size:1.15cqw;color:#6a4a78;font-weight:700}
#acct .pn label{display:block;margin:.6cqw 0 .25cqw;font-size:1.05cqw;color:#5a2a6a;font-weight:800}
#acct .pn input{width:100%;box-sizing:border-box;padding:.75cqw 1cqw;border-radius:2cqw;border:.15cqw solid #e8b44c;background:#682f6b;color:#fff1dc;font-size:1.25cqw;outline:none;font-family:inherit}
#acct .pn input:focus{box-shadow:0 0 0 .25cqw #ffd86a66}
#acct .pn .btn{display:block;width:100%;margin-top:1cqw;padding:.85cqw;border-radius:3cqw;border:.18cqw solid #e8b44c;background:linear-gradient(180deg,#e070f0,#a030c8);color:#fff;font-size:1.4cqw;font-weight:900;letter-spacing:.06em;cursor:pointer;font-family:inherit;text-shadow:0 .12cqw 0 #6a1a7a}
#acct .btn:disabled{opacity:.55;cursor:wait}
#acct .btn.sec{background:#fff4ec;color:#6a2a86;text-shadow:none;border-color:#c89ad8;font-size:1.15cqw;margin-top:.6cqw}
#acct .pn .gbtn{display:flex;align-items:center;justify-content:center;gap:.7cqw;width:100%;margin-top:.6cqw;padding:.7cqw;border-radius:3cqw;border:.15cqw solid #dadce0;background:#fff;color:#1f1f1f;font-size:1.2cqw;font-weight:800;cursor:pointer;font-family:inherit}
#acct .pn .gbtn .g{width:1.8cqw;height:1.8cqw;border-radius:50%;background:#f1f3f4;color:#555;font:900 1.1cqw/1.8cqw Arial,sans-serif}
#acct .pn .or{display:flex;align-items:center;gap:.8cqw;margin:.9cqw 0 0;font-size:1cqw;color:#9a7aa8}#acct .pn .or::before,#acct .pn .or::after{content:'';flex:1;height:.1cqw;background:#d8a8c8}
#acct .pn .links{display:flex;justify-content:space-between;gap:.8cqw;margin-top:.9cqw;font-size:1.1cqw}
#acct .pn .links a,#acct a.lk{color:#8a3aa8;font-weight:800;cursor:pointer;text-decoration:underline;text-underline-offset:.25cqw}
#acct .pn .msg{min-height:1.4cqw;margin-top:.7cqw;font-size:1.1cqw;line-height:1.5;color:#c0284a;font-weight:700;white-space:pre-line}
#acct .pn .msg.ok{color:#2f7a4a}
#acct .pn .note{margin-top:.8cqw;font-size:1.1cqw;color:#5a3a68;line-height:1.6}
#acct .pn .cmp{display:grid;grid-template-columns:1fr 1fr;gap:1cqw;margin-top:1cqw}
#acct .pn .cmp button{padding:1.1cqw .8cqw;border-radius:1.2cqw;border:.18cqw solid #c89ad8;background:#fff4ec;color:#4a2458;cursor:pointer;font-family:inherit;text-align:left;font-size:1.1cqw;line-height:1.5}
#acct .pn .cmp button b{display:block;font-size:1.35cqw;color:#8a2aa8;margin-bottom:.3cqw}
#acct .pn .cmp button:hover{border-color:#e8b44c;background:#fff}
#acct .spin{width:3.4cqw;height:3.4cqw;margin:1.4cqw auto;border-radius:50%;border:.4cqw solid #c89ad855;border-top-color:#a030c8;animation:acspin 1s linear infinite}
@keyframes acspin{to{transform:rotate(360deg)}}
`;
function ensureUI(){
  let d = $q('#acct');
  if(!d){
    const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
    d=document.createElement('div');d.id='acct';document.body.appendChild(d);
  }
  d.hidden=false;return d;
}
function view(html){ const d=ensureUI(); d.innerHTML=`<div class="stg"><img class="logo" src="assets/ui/logo.webp?v=1" alt="춘식 RPG"><div class="pn">${html}</div></div>`; const f=d.querySelector('input');if(f&&!acTouch())setTimeout(()=>f.focus(),50); return d; }
function msg(t,ok){ const m=$q('#acct .msg'); if(m){m.textContent=t||'';m.classList.toggle('ok',!!ok)} }
function busy(on){ document.querySelectorAll('#acct .btn,#acct .gbtn,#acct .sbtn').forEach(b=>b.disabled=!!on); }
A.view=view;
A.hideUI=()=>{const d=$q('#acct');if(d){d.hidden=true;d.innerHTML=''}};
A.loading=(t)=>view(`<p class="sub">${esc(t||'불러오는 중…')}</p><div class="spin"></div>`);
A.fatal=(t,retry)=>{view(`<p class="sub">${esc(t)}</p><button class="btn" id="acRetry">다시 시도</button>`);$q('#acRetry').onclick=retry||(()=>location.reload())};

const REM='guild-rpg-remember';   // 자동 로그인(체크 해제 시 이 탭을 닫으면 로그아웃)
function showLogin(note,ok){
  const d=ensureUI();
  d.innerHTML=`<div class="stg"><img class="logo" src="assets/ui/logo.webp?v=1" alt="춘식 RPG"><form id="acForm" novalidate autocomplete="on" style="display:contents">
  <div class="lt"><p class="msg"></p></div>
  <input id="acEmail" inputmode="email" autocapitalize="off" autocorrect="off" spellcheck="false" class="fi" style="${POS(1000,347,428,62)}" type="email" autocomplete="email" placeholder="이메일" aria-label="이메일" required>
  <input id="acPw" class="fi" style="${POS(1000,449,428,62)}" type="password" autocomplete="current-password" placeholder="비밀번호" aria-label="비밀번호" required>
  <label class="rem"><input type="checkbox" id="acRem"${localStorage.getItem(REM)==='0'?'':' checked'}><i>✓</i><span>자동 로그인</span></label>
  <button class="lk2" type="button" id="acToFind">비밀번호 찾기</button>
  <button class="lbtn btn" type="submit">로그인</button></form>
  <div class="xtra" id="acExtra"></div>
  <div class="lsoc"><button class="gbtn" type="button" id="acGoogle"><span class="g">G</span>Google로 계속하기</button><button class="sbtn" type="button" id="acToSignup">회원가입</button></div></div>`;
  if(window.SUPA&&SUPA.google===false){const g=$q('#acGoogle');if(g)g.remove()}
  if(!acTouch())setTimeout(()=>{const f=$q('#acEmail');if(f)f.focus()},50);
  if(note)msg(note,ok);
  const remSet=()=>{try{localStorage.setItem(REM,$q('#acRem').checked?'1':'0')}catch(e){}};
  $q('#acToSignup').onclick=showSignup; $q('#acToFind').onclick=showFind; if($q('#acGoogle'))$q('#acGoogle').onclick=()=>{remSet();google()};
  $q('#acForm').onsubmit=async e=>{e.preventDefault();const email=acMail($q('#acEmail').value),pw=$q('#acPw').value;
    if(!email||!pw)return msg('이메일과 비밀번호를 입력해 주세요.');if(!acMailOk(email))return msg('이메일 주소를 다시 확인해 주세요. (예: name@gmail.com)');
    remSet();busy(1);msg('로그인 중…',1);
    const {data,error}=await A.sb.auth.signInWithPassword({email,password:pw});busy(0);
    if(error){msg(korErr(error));if((error.code==='email_not_confirmed')||String(error.message).toLowerCase().includes('not confirmed'))resendBox(email);return}
    await afterAuth(data.session);
  };
}
/* Google 로그인: Google 화면으로 갔다가 이 페이지로 돌아와요(#access_token=…). Client Secret 은 Supabase 서버에만 있어요. */
async function google(){
  busy(1);msg('Google 로 이동 중…',1);
  try{localStorage.removeItem(LINKK)}catch(e){}
  const {error}=await A.sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:SITE(),queryParams:{prompt:'select_account'}}});
  if(error){busy(0);msg(korErr(error))}
}
function resendBox(email){
  const x=$q('#acExtra');if(!x)return;
  x.innerHTML=`<button type="button" class="btn sec" id="acResend">인증 메일 다시 보내기</button>`;
  $q('#acResend').onclick=async()=>{busy(1);const {error}=await A.sb.auth.resend({type:'signup',email,options:{emailRedirectTo:SITE()}});busy(0);
    msg(error?korErr(error):'인증 메일을 다시 보냈어요. 받은 편지함(스팸함 포함)을 확인해 주세요.',!error)};
}
function showSignup(){
  view(`<p class="sub">새 계정 만들기 · 이메일 인증 후 시작할 수 있어요</p>
  <form id="acForm" novalidate autocomplete="on">
  <label>닉네임 (2~12자)</label><input id="acNick" maxlength="12" autocomplete="nickname" required>
  <label>이메일</label><input id="acEmail" inputmode="email" autocapitalize="off" autocorrect="off" spellcheck="false" type="email" autocomplete="email" required>
  <label>비밀번호 (8자 이상, 영문+숫자)</label><input id="acPw" type="password" autocomplete="new-password" required>
  <label>비밀번호 확인</label><input id="acPw2" type="password" autocomplete="new-password" required>
  <button class="btn" type="submit">가입하기</button></form><div class="or">또는</div><button class="gbtn" type="button" id="acGoogle"><span class="g">G</span>Google로 계속하기</button>
  <div class="links"><a id="acToLogin">이미 계정이 있어요</a></div><div class="msg"></div><div id="acExtra"></div>`);
  $q('#acToLogin').onclick=()=>showLogin(); $q('#acGoogle').onclick=google;
  if(window.SUPA&&SUPA.google===false){const g=$q('#acGoogle'),o=$q('#acct .pn .or');if(g)g.remove();if(o)o.remove()}
  $q('#acForm').onsubmit=async e=>{e.preventDefault();
    const nick=$q('#acNick').value.trim(),email=acMail($q('#acEmail').value),pw=$q('#acPw').value,pw2=$q('#acPw2').value;
    if(nick.length<2)return msg('닉네임은 2자 이상으로 해 주세요.');if(!acMailOk(email))return msg('이메일 주소를 다시 확인해 주세요. (예: name@gmail.com)');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return msg('이메일 주소 형식이 올바르지 않아요.');
    if(pw.length<8||!/[A-Za-z]/.test(pw)||!/[0-9]/.test(pw))return msg('비밀번호는 8자 이상, 영문과 숫자를 섞어 주세요.');
    if(pw!==pw2)return msg('비밀번호 확인이 일치하지 않아요.');
    busy(1);msg('가입 중…',1);
    const {data,error}=await A.sb.auth.signUp({email,password:pw,options:{emailRedirectTo:SITE(),data:{nickname:nick}}});busy(0);
    if(error)return msg(korErr(error));
    if(data&&data.user&&Array.isArray(data.user.identities)&&data.user.identities.length===0)return msg('이미 가입된 이메일이에요. 로그인하거나 비밀번호 찾기를 이용해 주세요.');
    if(data&&data.session){ // 이메일 인증이 꺼져 있는 프로젝트 — 인증 전엔 못 들어가게
      if(!data.session.user.email_confirmed_at){await A.sb.auth.signOut();}
      else return afterAuth(data.session);
    }
    view(`<p class="sub">인증 메일을 보냈어요!</p>
      <p class="note"><b>${esc(email)}</b> 으로 보낸 메일의 <b>인증 링크</b>를 누르면 가입이 끝나요.<br>링크를 누르면 이 페이지가 열리면서 바로 게임이 시작돼요.<br>메일이 안 보이면 스팸함도 확인해 주세요.</p>
      <button class="btn" id="acGoLogin">로그인 화면으로</button><div class="msg"></div><div id="acExtra"></div>`);
    $q('#acGoLogin').onclick=()=>showLogin();resendBox(email);
  };
}
function showFind(){
  view(`<p class="sub">비밀번호 찾기</p>
  <form id="acForm" novalidate><label>가입한 이메일</label><input id="acEmail" inputmode="email" autocapitalize="off" autocorrect="off" spellcheck="false" type="email" autocomplete="email" required>
  <button class="btn" type="submit">재설정 메일 보내기</button></form>
  <div class="links"><a id="acToLogin">로그인으로 돌아가기</a></div><div class="msg"></div>`);
  $q('#acToLogin').onclick=()=>showLogin();
  $q('#acForm').onsubmit=async e=>{e.preventDefault();const email=acMail($q('#acEmail').value);if(!email)return;
    busy(1);const {error}=await A.sb.auth.resetPasswordForEmail(email,{redirectTo:SITE()});busy(0);
    msg(error?korErr(error):'재설정 메일을 보냈어요. 메일의 링크를 누르면 새 비밀번호를 정할 수 있어요.',!error)};
}
function showReset(){
  A.inRecovery=true;
  view(`<p class="sub">새 비밀번호 정하기</p>
  <form id="acForm" novalidate><label>새 비밀번호 (8자 이상, 영문+숫자)</label><input id="acPw" type="password" autocomplete="new-password" required>
  <label>새 비밀번호 확인</label><input id="acPw2" type="password" autocomplete="new-password" required>
  <button class="btn" type="submit">비밀번호 바꾸기</button></form><div class="msg"></div>`);
  $q('#acForm').onsubmit=async e=>{e.preventDefault();const pw=$q('#acPw').value,pw2=$q('#acPw2').value;
    if(pw.length<8||!/[A-Za-z]/.test(pw)||!/[0-9]/.test(pw))return msg('비밀번호는 8자 이상, 영문과 숫자를 섞어 주세요.');
    if(pw!==pw2)return msg('비밀번호 확인이 일치하지 않아요.');
    busy(1);const {error}=await A.sb.auth.updateUser({password:pw});busy(0);
    if(error)return msg(korErr(error));
    A.inRecovery=false;history.replaceState(null,'',SITE());
    const {data}=await A.sb.auth.getSession();
    if(data&&data.session)return afterAuth(data.session,'비밀번호를 바꿨어요.');
    showLogin('비밀번호를 바꿨어요. 새 비밀번호로 로그인해 주세요.',1);
  };
}

/* ---------- 인증 이후 ---------- */
async function afterAuth(session,toastMsg){
  if(!session||!session.user)return showLogin();
  const u=session.user;
  if(!u.email_confirmed_at){await A.sb.auth.signOut();return showLogin('이메일 인증을 마친 계정만 게임에 들어갈 수 있어요. 받은 편지함의 인증 링크를 눌러 주세요.')}
  if(A.booted)return;A.booted=true;A.user=u;
  A.loading('플레이어 정보를 불러오는 중…');
  // 계정 연결 상태: 같은 이메일이라고 자동으로 붙은 Google 로그인은 여기서 막아요(판단은 서버 함수)
  let linking=null;try{linking=localStorage.getItem(LINKK);localStorage.removeItem(LINKK)}catch(e){}
  try{
    const {data,error}=await A.sb.rpc('link_status');
    if(error){if(!/link_status|PGRST202|does not exist|schema cache/i.test((error.code||'')+' '+(error.message||'')))throw error}  // 002 SQL 설치 전이면 건너뜀
    else{A.links=data;
      if(data&&data.blocked){A.booted=false;await A.sb.auth.signOut();
        return showLogin('같은 이메일로 가입된 계정이 있어요. 진행 데이터는 그대로예요.\n이메일로 로그인 → 저장·설정 → 계정 → [Google 연결]을 눌러 주세요.')}
      if(linking){const ok=(data.identities||[]).some(i=>i.provider==='google'&&i.approved);toastMsg=ok?'Google 계정을 연결했어요. 이제 Google 로도 로그인할 수 있어요.':(A.oauthErr||'Google 계정 연결이 완료되지 않았어요.')}
    }
  }catch(e){A.booted=false;return A.fatal(korErr(e),()=>afterAuth(session,toastMsg))}
  if(!linking&&A.oauthErr)toastMsg=A.oauthErr;
  try{
    const {data,error}=await A.sb.rpc('touch_login');if(error)throw error;A.profile=data;
  }catch(e){A.booted=false;return A.fatal(korErr(e)+'\n(처음 설정이라면 SQL 설치가 끝났는지 확인해 주세요)',()=>afterAuth(session))}
  try{await window.CLOUD.start(u);if(toastMsg)window.GAME.toast(toastMsg)}
  catch(e){A.booted=false;console.error(e);A.fatal(korErr(e),()=>afterAuth(session))}
}

/* 설정 → 계정 → Google 연결 (이메일·비밀번호로 로그인한 상태에서만, 서버가 확인) */
A.linkGoogle=async()=>{
  const t=m=>window.GAME.toast(m);
  try{
    const {data,error}=await A.sb.rpc('request_link',{p_provider:'google'});if(error)throw error;
    if(data&&data.status==='approved'){await A.refreshLinks();try{window.GAME.P.record()}catch(e){}return t('Google 로그인을 이 계정에 연결했어요.')}
    try{await window.CLOUD.flush()}catch(e){}
    if(window.CLOUD.info().dirty&&!confirm('클라우드에 저장되지 않은 진행이 있어요. 그래도 Google 화면으로 이동할까요?'))return;
    try{localStorage.setItem(LINKK,'1')}catch(e){}
    const r=await A.sb.auth.linkIdentity({provider:'google',options:{redirectTo:SITE(),queryParams:{prompt:'select_account'}}});
    if(r&&r.error){try{localStorage.removeItem(LINKK)}catch(e){}throw r.error}
  }catch(e){t(korErr(e))}
};
A.refreshLinks=async()=>{try{const {data,error}=await A.sb.rpc('link_status');if(!error)A.links=data}catch(e){}return A.links};

A.logout=async()=>{
  try{await window.CLOUD.beforeLogout()}catch(e){if(!confirm('클라우드에 저장되지 않은 진행이 있어요. 그래도 로그아웃할까요?\n(이 기기에서 마지막 진행이 사라질 수 있어요)'))return}
  try{await A.sb.auth.signOut()}catch(e){}
  try{window.CLOUD.clearLocal()}catch(e){}
  location.replace(SITE());
};

/* ---------- 세션 보관: 자동 로그인 켜짐 → localStorage(계속 유지), 꺼짐 → sessionStorage(탭 닫으면 끝) ---------- */
const STORE={
  getItem:k=>{try{return localStorage.getItem(k)??sessionStorage.getItem(k)}catch(e){return null}},
  setItem:(k,v)=>{try{if(localStorage.getItem(REM)==='0'){sessionStorage.setItem(k,v);localStorage.removeItem(k)}else{localStorage.setItem(k,v);sessionStorage.removeItem(k)}}catch(e){}},
  removeItem:k=>{try{localStorage.removeItem(k);sessionStorage.removeItem(k)}catch(e){}}
};
A.token=()=>{try{return JSON.parse(STORE.getItem('guild-rpg-auth')||'{}').access_token}catch(e){return null}};

/* ---------- 시작 ---------- */
A.boot=async()=>{
  if(A._boot)return;A._boot=1;
  // 설정(SQL·인증 옵션)이 끝나기 전엔 config.js 의 enabled:false 로 기존처럼 바로 시작해요. 주소에 ?auth=1 을 붙이면 미리 시험할 수 있어요.
  if(window.SUPA&&SUPA.enabled===false&&!/[?&]auth=1\b/.test(location.search)){window.GAME.load();window.GAME.render();return}
  if(!window.supabase||!window.SUPA||!SUPA.url||!SUPA.key){return A.fatal('서버 연결 준비에 실패했어요. 인터넷 연결을 확인한 뒤 다시 시도해 주세요.')}
  A.loading('접속 중…');
  // 메일 링크 오류(만료 등)는 주소창 #error=… 로 돌아와요
  const hp=new URLSearchParams(location.hash.slice(1)),qp=new URLSearchParams(location.search);
  const linkErr=hp.get('error_code')||hp.get('error')||qp.get('error_code')||qp.get('error');
  const linkErrMsg=linkErr?korErr({code:hp.get('error_code')||qp.get('error_code')||hp.get('error')||qp.get('error')||'',message:hp.get('error_description')||qp.get('error_description')||linkErr}):'';
  const isRecovery=hp.get('type')==='recovery';
  A.sb=supabase.createClient(SUPA.url,SUPA.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'implicit',storageKey:'guild-rpg-auth',storage:STORE}});
  A.sb.auth.onAuthStateChange((ev,session)=>{
    if(ev==='PASSWORD_RECOVERY'){showReset();return}
    if(ev==='SIGNED_OUT'&&A.booted){location.replace(SITE())}
  });
  let session=null;
  try{const {data,error}=await A.sb.auth.getSession();if(error)throw error;session=data.session}
  catch(e){return showLogin(korErr(e))}
  if(isRecovery||A.inRecovery){if(!A.inRecovery)showReset();return}
  if(location.hash.includes('access_token')||location.hash.includes('error')||linkErr)history.replaceState(null,'',SITE());
  if(linkErr&&!session)return showLogin(linkErrMsg);
  if(linkErr)A.oauthErr=linkErrMsg;   // 로그인 상태에서 실패(예: Google 연결 취소) → 게임 시작 후 알림
  if(session)return afterAuth(session);
  showLogin();
};
if(window.__gameReady)A.boot();
})();
/* 2027-01-01 휴대폰 로그인: 창이 뜨자마자 입력칸을 눌러 키보드가 저절로 올라오고(화면이 밀려 올라감),
   키보드를 닫아도 화면이 위로 밀린 채 남던 것 → 터치 기기에선 자동으로 입력칸을 누르지 않고, 키보드가 닫히면 제자리로. (로그인 동작 자체는 그대로) */
function acTouch(){try{return matchMedia('(pointer:coarse)').matches}catch(e){return false}}
(function(){const inAcct=()=>{const a=document.activeElement;return !!(a&&a.closest&&a.closest('#acct')&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))};
 const back=()=>{if(inAcct())return;const a=document.getElementById('acct');if(!a||a.hidden)return;try{window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0}catch(e){}};
 document.addEventListener('focusout',e=>{if(e.target&&e.target.closest&&e.target.closest('#acct'))setTimeout(back,120)},true);
 if(window.visualViewport){let h=visualViewport.height;visualViewport.addEventListener('resize',()=>{const n=visualViewport.height;if(n>h+80)setTimeout(back,60);h=n})}})();
/* 2027-01-01 휴대폰 로그인: 이메일을 넣어도 「이메일을 입력하라」는 브라우저 기본 검사에 막히던 것(아이폰 키보드의 전각 문자·공백·자동 대문자 등).
   브라우저 기본 검사는 끄고(novalidate), 앞뒤·중간 공백 제거 · 전각 → 반각(NFKC) · 소문자로 고친 뒤 직접 확인. (로그인·가입 동작 자체는 그대로) */
function acMail(v){let e=String(v||'');try{e=e.normalize('NFKC')}catch(_){}return e.replace(/[\s\u200b-\u200d\ufeff]/g,'').toLowerCase()}
function acMailOk(e){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)}

