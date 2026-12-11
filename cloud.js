/* ===================== 클라우드 저장 (Supabase) =====================
   - 기존 save()/load()와 브라우저 저장(localStorage)은 그대로 쓰고, 그 위에 동기화를 얹어요.
   - 이 기기 저장 키를 계정별로 나눠요: guild-rpg-v1:<사용자ID>
   - save()가 불릴 때마다 바로 보내지 않고 모아서 보내요(마지막 변경 4초 후, 최대 20초).
   - 서버 rev(저장 번호)로 다른 기기와의 충돌을 감지해요. */
(function(){
const C = window.CLOUD = { st:'idle' };
const LEGACY='guild-rpg-v1';
let uid=null, meta={rev:0,dirty:false,at:0}, seq=0, pushing=null, deb=null, maxT=null, retryT=null, fails=0, paused=false;
const G=window.GAME;
const metaKey=()=>G.KEY+':meta';
/* 저장마다 고유 표시(_cs)를 붙여, 페이지를 닫으며 보낸 저장이 서버에 반영됐는지 다음 접속 때 알 수 있게 해요 */
const stamp=()=>{try{G.S._cs=Date.now().toString(36)+Math.random().toString(36).slice(2,6);localStorage.setItem(G.KEY,JSON.stringify(G.S))}catch(e){}};
const saveMeta=()=>{try{localStorage.setItem(metaKey(),JSON.stringify(meta))}catch(e){}};
const readJSON=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const dev=()=>{const u=navigator.userAgent;return (/(iPhone|iPad|Android)/.exec(u)||['PC'])[0]+' · '+(/(Edg|Chrome|Firefox|Safari)/.exec(u)||['web'])[0]};
const sum=s=>s?`${s.day||1}일차 · 골드 ${(s.gold||0).toLocaleString()} · 용병 ${(s.roster||[]).length}명 · 길드 Lv${(s.guild&&s.guild.lv)||1}`:'';
const when=t=>{if(!t)return'';const d=new Date(t);return`${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`};

/* ---------- 상태 표시 ---------- */
function status(st,txt){C.st=st;let el=document.getElementById('cloudst');
  if(!el){el=document.createElement('div');el.id='cloudst';document.body.appendChild(el);
    const css=document.createElement('style');css.textContent=`#cloudst{position:fixed;right:10px;top:62px;z-index:9500;padding:3px 10px;border-radius:99px;font:700 12px/1.6 'GameKR',sans-serif;color:#fff;background:#2a1838e6;border:1px solid #7a5a90;pointer-events:none;transition:opacity .4s}#cloudst.ok{opacity:0}#cloudst.saving{opacity:.9}#cloudst.err{background:#5a1a2ae6;border-color:#ff7a8a;opacity:1}body.cutmode #cloudst{opacity:0}`;document.head.appendChild(css)}
  el.className=st;el.textContent=txt||({saving:'☁ 저장 중…',ok:'☁ 저장됨',err:'⚠ 클라우드 저장 실패 · 재시도 중'}[st]||'');
  if(st==='ok'){clearTimeout(el._t);el.style.opacity='.9';el._t=setTimeout(()=>el.style.opacity='',1200)}else el.style.opacity='';
}

/* ---------- 서버 ---------- */
async function rpc(name,args){const {data,error}=await ACCT.sb.rpc(name,args||{});if(error)throw error;return data}
async function pull(){return await rpc('load_game')}
async function push(force){
  if(paused||!uid)return;
  if(pushing){C._again=true;return pushing}
  if(!meta.dirty&&!force)return;
  const my=++seq;stamp();const body=JSON.parse(JSON.stringify(G.S));
  status('saving');
  pushing=(async()=>{
    try{
      const r=await rpc('save_game',{p_data:body,p_base_rev:meta.rev||0,p_device:dev()});
      if(r&&r.ok){meta.rev=r.rev;meta.at=Date.now();if(my===seq)meta.dirty=false;saveMeta();fails=0;clearTimeout(retryT);status('ok');C.lastOk=Date.now()}
      else if(r&&r.reason==='conflict'){paused=true;status('err','⚠ 다른 기기의 저장과 충돌');conflict(r.rev)}
      else throw new Error('save_failed');
    }catch(e){fails++;status('err');console.warn('cloud save',e);clearTimeout(retryT);retryT=setTimeout(()=>push(),Math.min(60000,4000*Math.pow(2,fails-1)));throw e}
    finally{pushing=null;if(C._again){C._again=false;setTimeout(()=>push(),300)}}
  })();
  return pushing.catch(()=>{});
}
C.flush=()=>{clearTimeout(deb);clearTimeout(maxT);maxT=null;return push()};
function dirty(){if(!uid||paused)return;meta.dirty=true;seq++;saveMeta();clearTimeout(deb);deb=setTimeout(C.flush,4000);if(!maxT)maxT=setTimeout(C.flush,20000)}

/* ---------- 게임에 적용 ---------- */
function apply(data){
  localStorage.setItem(G.KEY,JSON.stringify(data));
  G.load();G.resetScreen();
  try{G.closeModal()}catch(e){}
}
function startGame(){ACCT.hideUI();G.render();status('ok','☁ 클라우드 연결됨')}

/* ---------- 선택 화면 (계정 UI 재사용) ---------- */
function choose(title,note,a,b){return new Promise(res=>{
  const d=ACCT.view(`<p class="sub">${title}</p><p class="note">${note}</p><div class="cmp"><button id="chA"><b>${a.t}</b>${a.d||''}</button><button id="chB"><b>${b.t}</b>${b.d||''}</button></div>`);
  d.querySelector('#chA').onclick=()=>res('a');d.querySelector('#chB').onclick=()=>res('b');
})}

/* ---------- 로그인 직후 ---------- */
C.start=async(user,toastMsg)=>{
  uid=user.id;G.KEY=LEGACY+':'+uid;meta=readJSON(metaKey())||{rev:0,dirty:false,at:0};
  ACCT.loading('클라우드에서 세이브를 불러오는 중…');
  let cloud=null,offline=false;
  try{cloud=await pull()}catch(e){
    const loc=readJSON(G.KEY);
    if(loc&&G.validSave(loc)){const c=await choose('서버에 연결할 수 없어요',ACCT.korErr(e)+'<br>이 기기에 저장된 진행으로 계속하고, 연결되면 자동으로 올릴까요?',{t:'이 기기 데이터로 계속',d:sum(loc)},{t:'다시 시도',d:''});
      if(c==='b')throw e;offline=true}else throw e}
  const local=readJSON(G.KEY),legacy=readJSON(LEGACY),claimed=localStorage.getItem(LEGACY+':claimed');
  if(offline){apply(local);meta.dirty=true;saveMeta();startGame();setTimeout(()=>push(),3000);return hook()}
  if(cloud&&cloud.data){
    if(local&&local._cs&&cloud.data._cs===local._cs){meta.rev=cloud.rev;meta.dirty=false;saveMeta()} // 떠나면서 보낸 저장이 이미 반영됨
    if(local&&G.validSave(local)&&meta.dirty&&meta.rev===cloud.rev){apply(local);startGame();hook();return push(true)} // 이 기기에 못 올린 진행이 있으면 이어서 올림
    if(local&&G.validSave(local)&&meta.dirty&&meta.rev!==cloud.rev){
      const c=await choose('어느 진행을 이어 할까요?','이 기기에 서버에 못 올린 진행이 있는데, 그사이 다른 기기에서도 저장했어요.<br>고르지 않은 쪽은 서버 기록(최근 20개)에 남아요.',{t:'이 기기',d:sum(local)},{t:'서버 (다른 기기)',d:sum(cloud.data)+'<br>'+when(cloud.updated_at)});
      if(c==='a'){meta.rev=cloud.rev;apply(local);startGame();hook();return push(true)}
    }
    meta={rev:cloud.rev,dirty:false,at:Date.now()};saveMeta();apply(cloud.data);startGame();if(toastMsg)G.toast(toastMsg);return hook();
  }
  // 서버에 세이브 없음
  meta={rev:0,dirty:false,at:0};
  if(local&&G.validSave(local)){apply(local);startGame();hook();return push(true)}
  if(legacy&&G.validSave(legacy)&&!claimed){ // 로그인 전 진행은 이 기기에서 처음 로그인한 한 계정만 가져갈 수 있어요
    const c=await choose('이 기기에 저장된 진행이 있어요','로그인 전에 이 브라우저에서 하던 진행을 이 계정으로 가져올 수 있어요.<br>원래 데이터는 지우지 않고 그대로 남겨 둬요.',{t:'가져오기',d:sum(legacy)},{t:'새로 시작',d:'처음부터 시작해요'});
    localStorage.setItem(LEGACY+':claimed',uid);
    if(c==='a'){apply(legacy);startGame();hook();G.toast('이 기기의 진행을 계정으로 가져왔어요');return push(true)}
  }
  G.load();startGame();hook();return push(true); // 새 게임 (load()가 새로 만들고 저장)
};

/* ---------- 충돌 ---------- */
async function conflict(srvRev){
  let cloud=null;try{cloud=await pull()}catch(e){}
  const c=await choose('다른 기기에서 저장한 진행이 있어요','같은 계정으로 다른 기기에서도 플레이해서 서버 데이터가 바뀌었어요. 어느 쪽을 쓸까요?<br>고르지 않은 쪽은 서버 기록(최근 20개)에 남아요.',{t:'이 기기 진행 유지',d:sum(G.S)},{t:'서버 진행 불러오기',d:cloud?sum(cloud.data)+'<br>'+when(cloud.updated_at):''});
  ACCT.hideUI();paused=false;
  if(c==='a'){meta.rev=cloud?cloud.rev:srvRev;meta.dirty=true;saveMeta();push(true)}
  else if(cloud){meta={rev:cloud.rev,dirty:false,at:Date.now()};saveMeta();apply(cloud.data);G.render();G.toast('서버의 진행을 불러왔어요')}
}
/* 다른 기기에서 더 최근에 저장했는지(앱으로 돌아올 때) */
async function checkRemote(){
  if(!uid||paused||meta.dirty||pushing)return;
  try{const {data,error}=await ACCT.sb.from('saves').select('rev,updated_at').eq('user_id',uid).maybeSingle();if(error||!data)return;
    if(data.rev>meta.rev){const cloud=await pull();if(!cloud)return;
      const c=await choose('다른 기기에서 더 최근에 저장했어요','서버의 최신 진행을 불러올까요?',{t:'불러오기',d:sum(cloud.data)+'<br>'+when(cloud.updated_at)},{t:'이 기기 진행 유지',d:sum(G.S)});
      ACCT.hideUI();if(c==='a'){meta={rev:cloud.rev,dirty:false,at:Date.now()};saveMeta();apply(cloud.data);G.render()}else{meta.rev=cloud.rev;meta.dirty=true;saveMeta();push(true)}}
  }catch(e){}
}

/* ---------- save() 연결 · 주기 저장 · 페이지 떠날 때 ---------- */
let hooked=false;
function hook(){if(hooked)return;hooked=true;
  // 저장 · 설정 창에 계정 정보
  try{const P=G.P,ACT=G.ACT;const _rec=P.record;P.record=function(){_rec.apply(this,arguments);const m=document.querySelector('#modal .modal');if(!m||m.querySelector('.acbox'))return;const pf=ACCT.profile||{},i=C.info();
    const box=document.createElement('div');box.className='mc acbox';box.innerHTML=`<b>계정</b><small>${ACCT.user?ACCT.user.email:''} · 닉네임 ${pf.nickname||''} · 플레이어 ID ${pf.player_code||''}</small><small>로그인 방식: ${C.provTxt()}</small><small>클라우드 저장: ${i.dirty?'올릴 변경 있음':'최신'}${i.at?' · 마지막 저장 '+when(i.at):''} · 저장 번호 ${i.rev}</small><div class="row"><button data-act="acctSync">지금 클라우드에 저장</button>${C.canLinkG()?'<button data-act="acctLinkG">Google 연결</button>':''}<button data-act="acctLogout">로그아웃</button></div>`;
    const h=m.querySelector('.mhead');h?h.after(box):m.prepend(box)};
  ACT.acctSync=()=>{meta.dirty=true;C.flush().then(()=>{G.toast(meta.dirty?'클라우드 저장에 실패했어요. 잠시 후 다시 시도해요':'클라우드에 저장했어요');P.record()})};
  ACT.acctLogout=()=>ACCT.logout();
  ACT.acctLinkG=()=>ACCT.linkGoogle()}catch(e){console.warn(e)}
  G.hookSave(dirty);
  setInterval(()=>{if(meta.dirty)push()},60000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){if(meta.dirty)C.flush()}else checkRemote()});
  addEventListener('pagehide',()=>{if(!meta.dirty||!uid)return;try{
    stamp();const tok=ACCT.token(),body=JSON.stringify({p_data:G.S,p_base_rev:meta.rev||0,p_device:dev()});
    if(tok&&body.length<60000)fetch(SUPA.url+'/rest/v1/rpc/save_game',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:SUPA.key,Authorization:'Bearer '+tok},body})}catch(e){}});
}
C.beforeLogout=async()=>{if(meta.dirty){await C.flush();if(meta.dirty)throw new Error('unsaved')}};
C.clearLocal=()=>{if(!uid)return;for(const k of [G.KEY,G.KEY+'_bak',metaKey()])localStorage.removeItem(k)};
/* 연결된 로그인 방식 (서버 link_status 결과) */
C.provTxt=()=>{const L=ACCT.links;if(!L||!L.identities)return '이메일';const nm={email:'이메일',google:'Google'};
  return L.identities.map(x=>(nm[x.provider]||x.provider)+(x.provider!=='email'&&x.email&&ACCT.user&&x.email!==ACCT.user.email?' ('+x.email+')':'')+(x.approved?'':' · 승인 필요')).join(' · ')};
C.canLinkG=()=>{const L=ACCT.links;return !!(window.SUPA&&SUPA.google!==false&&L&&!L.session_oauth&&(L.identities||[]).some(x=>x.provider==='email')&&!(L.identities||[]).some(x=>x.provider==='google'&&x.approved))};
C.info=()=>({rev:meta.rev,dirty:meta.dirty,at:meta.at,st:C.st,lastOk:C.lastOk});
})();
