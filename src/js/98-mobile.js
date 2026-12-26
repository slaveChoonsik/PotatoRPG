/* ===== 모바일 가로 화면 ===== */
(function(){
 const MQ=matchMedia('(pointer:coarse)');if(!MQ.matches)return;
 const H=document.documentElement;H.classList.add('mob');
 /* 2026-12-26 돌린 틀(rotfr) 안이면: 전체 화면 요청 안 함(전체 화면이 되면 틀 돌림이 풀림), Google 로그인은 맨 바깥 창에서 열기(Google 화면은 틀 안에서 안 열림) */
 const INF=(()=>{try{return !!(window.frameElement&&window.frameElement.id==='rotfr')}catch(e){return false}})();
 if(INF){H.classList.add('inrot');const wrap=()=>{const sb=window.ACCT&&ACCT.sb;if(!sb||sb.auth.__rotw)return!!sb;const o=sb.auth.signInWithOAuth.bind(sb.auth);
   sb.auth.signInWithOAuth=async a=>{a=a||{};a.options=Object.assign({},a.options,{skipBrowserRedirect:true});const r=await o(a);if(r&&r.data&&r.data.url){try{top.location.href=r.data.url}catch(e){location.href=r.data.url}}return r};sb.auth.__rotw=1;return true};
  const iv=setInterval(()=>{if(wrap())clearInterval(iv)},300)}
 const ov=document.createElement('div');ov.id='rotov';ov.innerHTML='<div class="ph"></div><b>휴대폰을 가로로 돌려 주세요</b><small>이 게임은 가로 화면으로 즐겨요</small><button type="button" class="rotgo">화면이 안 돌아가면 눌러 주세요</button><em>게임 화면을 옆으로 눕혀서 보여 줘요</em>';document.body.appendChild(ov);
 ov.querySelector('.rotgo').onclick=()=>{try{save()}catch(e){}setTimeout(()=>location.reload(),150)};
 const standalone=()=>matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches||navigator.standalone;
 const lock=()=>{try{const o=screen.orientation;if(o&&o.lock)o.lock('landscape').catch(()=>{})}catch(e){}};
 let last=0;
 const goFull=()=>{
  if(INF)return;
  if(standalone()){lock();return}
  if(document.fullscreenElement||document.webkitFullscreenElement){lock();return}
  const now=Date.now();if(now-last<30000)return;last=now;
  const rq=H.requestFullscreen||H.webkitRequestFullscreen;if(!rq)return;
  try{const p=rq.call(H,{navigationUI:'hide'});if(p&&p.then)p.then(lock).catch(()=>{})}catch(e){}
 };
 addEventListener('pointerup',e=>{if(e.target&&e.target.closest&&e.target.closest('input,textarea,select'))return;goFull()},true);
 addEventListener('orientationchange',lock);
 ['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
 document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
 if(CSS.supports('height','100dvh')){const o=uiOv;uiOv=function(id,img,W,H2){const s=o(id,img,W,H2);if(s&&s.style.width.indexOf('100vh')>=0)s.style.width=`min(100vw,calc(100dvh*${W/H2}))`;return s}}
 const rep=[[/방향키나 화면 패드로 걷고/g,()=>document.body.classList.contains('joyv')?'조이스틱으로 걷고':'화면 패드로 걷고'],[/방향키·WASD로/g,'화면 패드로'],[/방향키로/g,'화면 패드로'],[/Z를 누르거나/g,'말 걸기 버튼을 누르거나'],[/클릭하면/g,'터치하면'],[/클릭해/g,'터치해'],[/클릭!/g,'터치!'],[/Space · Z · 터치!/g,'터치!'],[/방향키를 순서대로 눌러요!/g,'화살표를 순서대로 눌러요!']];
 const fix=el=>{if(!el||el.dataset.mobt===el.textContent)return;let t=el.textContent,n=t;rep.forEach(([a,b])=>{n=n.replace(a,typeof b==='function'?b():b)});if(n!==t)el.textContent=n;el.dataset.mobt=el.textContent};
 setInterval(()=>{document.querySelectorAll('.ghint,.fmqin>b,.mqhint').forEach(fix)},400);
 /* 2026-12-26 휴대폰: 그림 창이 화면 크기에 맞춰 줄면서 글자가 5~8px로 너무 작아짐 → 9px까지 키우되, 칸을 넘치면 넘치지 않는 크기까지만 */
 const MINF=9,SEL='[id$=ov]:not(#rotov),#modal,#battle,.dgn';let mfT=0;
 const minFont=()=>{mfT=0;document.querySelectorAll(SEL).forEach(root=>{if(root.offsetParent===null&&getComputedStyle(root).position!=='fixed')return;
  root.querySelectorAll('*').forEach(e=>{if(e.dataset.mf)return;if(!e.firstChild||![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))return;
   const fs=parseFloat(getComputedStyle(e).fontSize),r=e.getBoundingClientRect();if(r.width<4||!e.offsetWidth)return;const sc=r.width/e.offsetWidth;/* zoom·transform 배율 */if(!(fs*sc<MINF-.2))return;
   const P=e.parentElement,sw=e.scrollWidth,cw=e.clientWidth,sh=e.scrollHeight,ch=e.clientHeight,psw=P.scrollWidth,psh=P.scrollHeight,pcw=P.clientWidth,pch=P.clientHeight;e.dataset.mf=fs.toFixed(2);
   let f=MINF/sc;e.style.fontSize=f+'px';
   const bad=()=>e.scrollWidth>Math.max(sw,cw)+1||(e.scrollHeight>Math.max(sh,ch)+2&&getComputedStyle(e).overflow!=='visible')||P.scrollWidth>Math.max(psw,pcw)+1||P.scrollHeight>Math.max(psh,pch)+2;
   while(f>fs+.3&&bad()){f-=.5;e.style.fontSize=f+'px'}
   if(f<=fs+.3){e.style.fontSize='';}})})};
 const mfQ=()=>{if(!mfT)mfT=setTimeout(minFont,120)};
 new MutationObserver(mfQ).observe(document.body,{childList:true,subtree:true});
 addEventListener('resize',()=>{document.querySelectorAll('[data-mf]').forEach(e=>{e.style.fontSize='';delete e.dataset.mf});mfQ()});
})();
