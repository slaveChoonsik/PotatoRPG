/* ===================== 계정 · 로그인 (Supabase Auth) =====================
   - 게스트 없음: 이메일 인증을 마친 계정만 게임에 들어갈 수 있어요.
   - 비밀번호는 Supabase Auth가 관리하고, 우리 DB에는 저장하지 않아요.
   - 세션은 supabase-js가 이 브라우저에 보관하고 자동으로 갱신해요(자동 로그인). */
(function(){
const A = window.ACCT = { sb:null, user:null, profile:null, booted:false };
const $q = s => document.querySelector(s);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SITE = () => location.origin + location.pathname + location.search;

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
  if(m.includes('not_verified')) return '이메일 인증을 마친 계정만 이용할 수 있어요.';
  return '오류가 났어요: ' + (e.message || e);
}
A.korErr = korErr;

/* ---------- 화면 ---------- */
const CSS = `
#acct{position:fixed;inset:0;z-index:99990;display:flex;align-items:center;justify-content:center;background:#0b0710 url(assets/town/plaza.jpg?v=5) center/cover;font-family:'GameKR','Nanum Gothic','Malgun Gothic',sans-serif}
#acct::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,#1a0e24cc,#07040ae8);backdrop-filter:blur(3px)}
#acct .ab{position:relative;width:min(92vw,420px);padding:26px 26px 20px;border-radius:20px;background:linear-gradient(180deg,#2e1a3e,#1c1026);border:2px solid #d8a84a;box-shadow:0 0 0 4px #12081a,0 20px 60px #000c,inset 0 1px 0 #ffffff22;color:#f4e8f8}
#acct h1{margin:0 0 4px;text-align:center;font-size:24px;letter-spacing:.06em;color:#ffe6a0;text-shadow:0 2px 0 #4a1a4a,0 0 14px #ff8ad866}
#acct .sub{text-align:center;margin:0 0 18px;font-size:13px;color:#d8c0e8}
#acct label{display:block;margin:10px 0 4px;font-size:13px;color:#e8d0f0;font-weight:700}
#acct input{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1.5px solid #6a4a80;background:#140a1c;color:#fff;font-size:15px;outline:none}
#acct input:focus{border-color:#ffd86a;box-shadow:0 0 0 3px #ffd86a33}
#acct .btn{display:block;width:100%;margin-top:16px;padding:12px;border-radius:12px;border:2px solid #ffd86a;background:linear-gradient(180deg,#b65ad8,#6a2a9a);color:#fff6e0;font-size:16px;font-weight:900;letter-spacing:.06em;cursor:pointer;font-family:inherit}
#acct .btn:disabled{opacity:.55;cursor:wait}
#acct .btn.sec{background:#2a1838;border-color:#7a5a90;font-size:14px;margin-top:10px}
#acct .links{display:flex;justify-content:space-between;gap:8px;margin-top:14px;font-size:13px}
#acct .links a,#acct a.lk{color:#ffd86a;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
#acct .msg{min-height:18px;margin-top:12px;font-size:13px;line-height:1.5;color:#ffb0c0;white-space:pre-line}
#acct .msg.ok{color:#a8f0b8}
#acct .note{margin-top:12px;font-size:12px;color:#b8a0c8;line-height:1.5}
#acct .cmp{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
#acct .cmp button{padding:12px 8px;border-radius:12px;border:2px solid #7a5a90;background:#241430;color:#fff;cursor:pointer;font-family:inherit;text-align:left;font-size:13px;line-height:1.5}
#acct .cmp button b{display:block;font-size:15px;color:#ffe6a0;margin-bottom:4px}
#acct .cmp button:hover{border-color:#ffd86a}
#acct .spin{width:34px;height:34px;margin:10px auto;border-radius:50%;border:4px solid #ffd86a44;border-top-color:#ffd86a;animation:acspin 1s linear infinite}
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
function view(html){ const d=ensureUI(); d.innerHTML=`<div class="ab"><h1>용병 길드 RPG</h1>${html}</div>`; const f=d.querySelector('input');if(f)setTimeout(()=>f.focus(),50); return d; }
function msg(t,ok){ const m=$q('#acct .msg'); if(m){m.textContent=t||'';m.classList.toggle('ok',!!ok)} }
function busy(on){ document.querySelectorAll('#acct .btn').forEach(b=>b.disabled=!!on); }
A.hideUI=()=>{const d=$q('#acct');if(d){d.hidden=true;d.innerHTML=''}};
A.loading=(t)=>view(`<p class="sub">${esc(t||'불러오는 중…')}</p><div class="spin"></div>`);
A.fatal=(t,retry)=>{view(`<p class="sub">${esc(t)}</p><button class="btn" id="acRetry">다시 시도</button>`);$q('#acRetry').onclick=retry||(()=>location.reload())};

function showLogin(note,ok){
  view(`<p class="sub">이메일 계정으로 로그인해 주세요</p>
  <form id="acForm" autocomplete="on">
  <label>이메일</label><input id="acEmail" type="email" autocomplete="email" required>
  <label>비밀번호</label><input id="acPw" type="password" autocomplete="current-password" required>
  <button class="btn" type="submit">로그인</button></form>
  <div class="links"><a id="acToSignup">회원가입</a><a id="acToFind">비밀번호 찾기</a></div>
  <div class="msg"></div><div id="acExtra"></div>`);
  if(note)msg(note,ok);
  $q('#acToSignup').onclick=showSignup; $q('#acToFind').onclick=showFind;
  $q('#acForm').onsubmit=async e=>{e.preventDefault();const email=$q('#acEmail').value.trim(),pw=$q('#acPw').value;
    if(!email||!pw)return msg('이메일과 비밀번호를 입력해 주세요.');
    busy(1);msg('로그인 중…',1);
    const {data,error}=await A.sb.auth.signInWithPassword({email,password:pw});busy(0);
    if(error){msg(korErr(error));if((error.code==='email_not_confirmed')||String(error.message).toLowerCase().includes('not confirmed'))resendBox(email);return}
    await afterAuth(data.session);
  };
}
function resendBox(email){
  const x=$q('#acExtra');if(!x)return;
  x.innerHTML=`<button class="btn sec" id="acResend">인증 메일 다시 보내기</button>`;
  $q('#acResend').onclick=async()=>{busy(1);const {error}=await A.sb.auth.resend({type:'signup',email,options:{emailRedirectTo:SITE()}});busy(0);
    msg(error?korErr(error):'인증 메일을 다시 보냈어요. 받은 편지함(스팸함 포함)을 확인해 주세요.',!error)};
}
function showSignup(){
  view(`<p class="sub">새 계정 만들기 · 이메일 인증 후 시작할 수 있어요</p>
  <form id="acForm" autocomplete="on">
  <label>닉네임 (2~12자)</label><input id="acNick" maxlength="12" autocomplete="nickname" required>
  <label>이메일</label><input id="acEmail" type="email" autocomplete="email" required>
  <label>비밀번호 (8자 이상, 영문+숫자)</label><input id="acPw" type="password" autocomplete="new-password" required>
  <label>비밀번호 확인</label><input id="acPw2" type="password" autocomplete="new-password" required>
  <button class="btn" type="submit">가입하기</button></form>
  <div class="links"><a id="acToLogin">이미 계정이 있어요</a></div><div class="msg"></div><div id="acExtra"></div>`);
  $q('#acToLogin').onclick=()=>showLogin();
  $q('#acForm').onsubmit=async e=>{e.preventDefault();
    const nick=$q('#acNick').value.trim(),email=$q('#acEmail').value.trim(),pw=$q('#acPw').value,pw2=$q('#acPw2').value;
    if(nick.length<2)return msg('닉네임은 2자 이상으로 해 주세요.');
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
  <form id="acForm"><label>가입한 이메일</label><input id="acEmail" type="email" autocomplete="email" required>
  <button class="btn" type="submit">재설정 메일 보내기</button></form>
  <div class="links"><a id="acToLogin">로그인으로 돌아가기</a></div><div class="msg"></div>`);
  $q('#acToLogin').onclick=()=>showLogin();
  $q('#acForm').onsubmit=async e=>{e.preventDefault();const email=$q('#acEmail').value.trim();if(!email)return;
    busy(1);const {error}=await A.sb.auth.resetPasswordForEmail(email,{redirectTo:SITE()});busy(0);
    msg(error?korErr(error):'재설정 메일을 보냈어요. 메일의 링크를 누르면 새 비밀번호를 정할 수 있어요.',!error)};
}
function showReset(){
  A.inRecovery=true;
  view(`<p class="sub">새 비밀번호 정하기</p>
  <form id="acForm"><label>새 비밀번호 (8자 이상, 영문+숫자)</label><input id="acPw" type="password" autocomplete="new-password" required>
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
  try{
    const {data,error}=await A.sb.rpc('touch_login');if(error)throw error;A.profile=data;
  }catch(e){A.booted=false;return A.fatal(korErr(e)+'\n(처음 설정이라면 SQL 설치가 끝났는지 확인해 주세요)',()=>afterAuth(session))}
  try{await window.CLOUD.start(u,toastMsg)}
  catch(e){A.booted=false;console.error(e);A.fatal(korErr(e),()=>afterAuth(session))}
}

A.logout=async()=>{
  try{await window.CLOUD.beforeLogout()}catch(e){if(!confirm('클라우드에 저장되지 않은 진행이 있어요. 그래도 로그아웃할까요?\n(이 기기에서 마지막 진행이 사라질 수 있어요)'))return}
  try{await A.sb.auth.signOut()}catch(e){}
  try{window.CLOUD.clearLocal()}catch(e){}
  location.replace(SITE());
};

/* ---------- 시작 ---------- */
A.boot=async()=>{
  if(A._boot)return;A._boot=1;
  // 설정(SQL·인증 옵션)이 끝나기 전엔 config.js 의 enabled:false 로 기존처럼 바로 시작해요. 주소에 ?auth=1 을 붙이면 미리 시험할 수 있어요.
  if(window.SUPA&&SUPA.enabled===false&&!/[?&]auth=1\b/.test(location.search)){window.GAME.load();window.GAME.render();return}
  if(!window.supabase||!window.SUPA||!SUPA.url||!SUPA.key){return A.fatal('서버 연결 준비에 실패했어요. 인터넷 연결을 확인한 뒤 다시 시도해 주세요.')}
  A.loading('접속 중…');
  // 메일 링크 오류(만료 등)는 주소창 #error=… 로 돌아와요
  const hp=new URLSearchParams(location.hash.slice(1)),qp=new URLSearchParams(location.search);
  const linkErr=hp.get('error_code')||hp.get('error')||qp.get('error_code');
  const isRecovery=hp.get('type')==='recovery';
  A.sb=supabase.createClient(SUPA.url,SUPA.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'implicit',storageKey:'guild-rpg-auth'}});
  A.sb.auth.onAuthStateChange((ev,session)=>{
    if(ev==='PASSWORD_RECOVERY'){showReset();return}
    if(ev==='SIGNED_OUT'&&A.booted){location.replace(SITE())}
  });
  let session=null;
  try{const {data,error}=await A.sb.auth.getSession();if(error)throw error;session=data.session}
  catch(e){return showLogin(korErr(e))}
  if(isRecovery||A.inRecovery){if(!A.inRecovery)showReset();return}
  if(location.hash.includes('access_token')||location.hash.includes('error'))history.replaceState(null,'',SITE());
  if(linkErr&&!session)return showLogin(korErr({code:hp.get('error_code')||'',message:hp.get('error_description')||linkErr}));
  if(session)return afterAuth(session);
  showLogin();
};
if(window.__gameReady)A.boot();
})();
