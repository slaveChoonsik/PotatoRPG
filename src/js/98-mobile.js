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
 /* 2026-12-27 키보드 문구가 더 남아 있던 곳: 글자 조각만 바꿈(굵은 글씨·색은 그대로) */
 try{TUT.ult[1]=TUT.ult[1].replace('(또는 숫자키 1~4)','')}catch(e){}
 const rep2=[[/지도를 누르거나 방향키로 위치를 고르세요/g,'지도를 눌러 위치를 고르세요'],[/\(또는 숫자키 1~4\)/g,''],[/방향키 누르거나 왼쪽 아래 조이스틱 밀면 됨!/g,'왼쪽 아래 조이스틱 밀면 됨!'],[/조이스틱·방향키로 걸어보기/g,'조이스틱으로 걸어보기']];
 const fixT=el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=n.nodeValue;let u=t;rep2.forEach(([a,b])=>{u=u.replace(a,b)});if(u!==t)n.nodeValue=u}};
 setInterval(()=>{document.querySelectorAll('.tutor,#bmbar small,#dlg .dt,.ep0w .ep0o,#qlov').forEach(fixT)},400);
 /* 2026-12-27 마우스를 올려야 보이던 설명(title): 길게 누르면 말풍선으로. 상태이상 아이콘처럼 따로 누르는 동작이 없는 것은 짧게 눌러도 */
 {let tm=0,tip=null,sup=0,sx=0,sy=0,ht=0;const hide=()=>{if(tip){tip.remove();tip=null}clearTimeout(ht)};
  const show=(el,x,y)=>{const t=el.getAttribute('title');if(!t)return;hide();tip=document.createElement('div');tip.id='mtip';tip.textContent=t;document.body.appendChild(tip);const r=tip.getBoundingClientRect();tip.style.left=Math.max(6,Math.min(innerWidth-r.width-6,x-r.width/2))+'px';tip.style.top=(y-r.height-22<6?y+24:y-r.height-22)+'px';sup=Date.now();ht=setTimeout(hide,2600)};
  addEventListener('pointerdown',e=>{hide();clearTimeout(tm);const el=e.target.closest&&e.target.closest('[title]');if(!el||el.closest('#testbadge'))return;sx=e.clientX;sy=e.clientY;
   if(el.matches('.dst2 i'))return show(el,sx,sy);tm=setTimeout(()=>show(el,sx,sy),480)},true);
  addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-sx,e.clientY-sy)>10)clearTimeout(tm)},true);
  addEventListener('pointerup',()=>clearTimeout(tm),true);addEventListener('pointercancel',()=>clearTimeout(tm),true);
  addEventListener('click',e=>{if(tip&&Date.now()-sup<900&&!(e.target.closest&&e.target.closest('.dst2'))){e.preventDefault();e.stopImmediatePropagation()}},true)}
 /* 2026-12-27 앱을 내리거나 화면이 꺼지면 소리 멈춤, 돌아오면 다시 */
 document.addEventListener('visibilitychange',()=>{try{if(document.hidden){window.__sfxSleep=true;const a=SFX.audio();if(a&&a.ac.state==='running')a.ac.suspend();TYPEW.stop()}else{window.__sfxSleep=false;SFX.audio()}}catch(e){}});
 /* 2026-12-27 안드로이드 뒤로가기: 열린 창·알림을 닫음. 아무것도 없으면 「한 번 더 누르면 나가요」 (바로 게임이 꺼지지 않게) */
 {let armed=false,last=0;const arm=()=>{try{history.pushState({mobBack:1},'');armed=true}catch(e){}};
  const busy=()=>document.body.classList.contains('cutmode')||!!document.querySelector('#dlg,#acq');
  const sig=()=>document.body.children.length+'|'+((document.getElementById('modal')||{}).hidden)+'|'+document.querySelectorAll('.uiov').length;
  const closeTop=()=>{const s0=sig();document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true}));if(sig()!==s0)return true;
   const ov=[...document.querySelectorAll('.uiov')].pop();if(ov){const x=ov.querySelector('.uix,.awx,.csx,.mlx,[data-act="close"],[data-al="close"],[data-ck="close"],[data-cs="close"],[data-pt="close"],[data-fg="close"]');if(x){x.click();return true}ov.remove();return true}
   const m=document.getElementById('modal');if(m&&!m.hidden){try{closeModal()}catch(e){m.hidden=true}return true}return false};
  addEventListener('popstate',()=>{armed=false;if(busy()){arm();return}if(closeTop()){arm();return}const n=Date.now();if(n-last<2200){history.back();return}last=n;try{toast('뒤로 버튼을 한 번 더 누르면 나가요')}catch(e){}arm()});
  addEventListener('pointerdown',()=>{if(!armed)arm()},{capture:true,once:true})}
})();
/* 휴대폰 대사: 키 안내 문구 바꾸기 · 화면 아무 데나 눌러 넘기기 (위 묶음과 따로: 앞에서 오류가 나도 동작) */
(function(){if(!document.documentElement.classList.contains('mob'))return;
 /* 2027-01-01 사용자 「Z. 길드게시판 이런 설명 Z 삭제해」: 대사에 섞인 키 안내도 휴대폰 말로 (대사창이 뜨기 전에 바꿔서 깜빡임 없음) */
 const rep3=[[/지도를 누르거나 방향키로 위치를 고르세요/g,'지도를 눌러 위치를 고르세요'],[/\(또는 숫자키 1~4\)/g,''],[/방향키 누르거나 왼쪽 아래 조이스틱 밀면 됨!/g,'왼쪽 아래 조이스틱 밀면 됨!'],[/조이스틱·방향키로 걸어보기/g,'조이스틱으로 걸어보기'],[/게시판 앞에 가서 Z 누르셈!/g,'게시판 앞에 가서 말 걸기 버튼 누르셈!'],[/ ?\(또는 Z\)/g,''],[/Z를 누르거나/g,'말 걸기 버튼을 누르거나'],[/Z 누르/g,'말 걸기 버튼 누르']];
 window.MOBT=t=>{if(typeof t!=='string')return t;let u=t;rep3.forEach(([a,b])=>{u=u.replace(a,b)});return u};
 /* 2027-01-01 사용자 「모바일 대사창 넘길 때 어디 클릭해도 넘어가게 해줘」: 대사창 밖 아무 데나 눌러도 다음 줄. 단추·창·선택지는 원래대로, 한 번 누름에 한 줄만 */
 document.addEventListener('click',e=>{const d=document.getElementById('dlg');if(!d||!d._nx||d._gone)return;const t=e.target;if(!t||!t.closest||t.closest('#dlg'))return;
  if(t.closest('button,a,input,select,textarea,label,[role=button],[data-act],#modal:not([hidden]),.uiov,#acq,#acq5,#cutsys,#cutntf,#cutunl,#cutqst,#petacq,#sqdone,#cutban,#cutstart,#cutmono,.tutor,.choice,#wmenu,#rotov,#heropick,#mtip,#testbadge'))return;
  e.preventDefault();e.stopPropagation();const n=Date.now();if(n-(d._tap||0)<200)return;d._tap=n;d._nx()},true);
})();
/* 2027-01-01 사용자 「잠깐 사이트 나갔다 들어오면 터치가 안 되는 오류」: 나갔다 오면 눌린 채로 남은 조이스틱·방향 입력·말풍선을 풀고, 잠깐 멈췄던 화면 입력을 처음 상태로 */
(function(){if(!document.documentElement.classList.contains('mob'))return;
 const reset=()=>{try{window.__joyReset&&__joyReset()}catch(e){}
  try{for(const o of [window.HELD,window.TKEY,window.RKEY])if(o)Object.keys(o).forEach(k=>delete o[k])}catch(e){}
  try{if(typeof HELD!=='undefined')Object.keys(HELD).forEach(k=>delete HELD[k]);if(typeof TKEY!=='undefined')Object.keys(TKEY).forEach(k=>delete TKEY[k]);if(typeof RKEY!=='undefined')Object.keys(RKEY).forEach(k=>delete RKEY[k]);if(typeof PADI!=='undefined')clearInterval(PADI)}catch(e){}
  try{const t=document.getElementById('mtip');if(t)t.remove()}catch(e){}
  try{if(typeof T2!=='undefined'){T2.mv=0}}catch(e){}
  /* 2027-01-01 사용자 「나갔다 들어오면 터치 위치가 꼬여」: 돌아오면서 화면이 주소창 높이만큼 밀려(스크롤) 보이는 곳과 눌리는 곳이 어긋남 → 맨 위로 되돌리고 크기 다시 재기 */
  const top0=()=>{try{const a=document.activeElement;if(a&&a.matches&&a.matches('input,textarea,select'))return;if(scrollX||scrollY)scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0;document.documentElement.scrollLeft=0;document.body.scrollLeft=0}catch(e){}};
  top0();try{dispatchEvent(new Event('resize'))}catch(e){}setTimeout(()=>{top0();try{dispatchEvent(new Event('resize'))}catch(e){}},350);setTimeout(top0,900);
  try{document.body.style.pointerEvents='none';void document.body.offsetWidth;requestAnimationFrame(()=>{document.body.style.pointerEvents=''})}catch(e){}};
 document.addEventListener('visibilitychange',()=>{if(document.hidden){try{window.__joyReset&&__joyReset()}catch(e){}}else reset()});
 addEventListener('pageshow',()=>reset());addEventListener('focus',reset);addEventListener('orientationchange',()=>setTimeout(reset,300));
 /* 입력칸을 쓰는 중이 아니면 화면이 밀려 있지 않게 (주소창이 나타났다 사라질 때 생기는 어긋남) */
 {let tm=0;const fixV=()=>{clearTimeout(tm);tm=setTimeout(()=>{try{const a=document.activeElement;if(a&&a.matches&&a.matches('input,textarea,select'))return;if(scrollX||scrollY||document.documentElement.scrollTop||document.body.scrollTop){scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0}}catch(e){}},120)};
  if(window.visualViewport){visualViewport.addEventListener('resize',fixV);visualViewport.addEventListener('scroll',fixV)}addEventListener('scroll',fixV,{passive:true})}addEventListener('blur',()=>{try{window.__joyReset&&__joyReset()}catch(e){}});
})();
/* 2027-01-01 사용자 「호수 있는 메인맵은 브금이 없는거야?」: 곡(광장 곡 2개)은 정해져 있는데 휴대폰에서 나갔다 오거나 첫 터치 전이면 소리 장치가 멈춘 채로 남던 것 → 화면을 만질 때마다 멈춰 있으면 다시 켬 */
(function(){if(!document.documentElement.classList.contains('mob'))return;
 const wake=()=>{try{if(window.__sfxSleep||document.hidden)return;const a=SFX.audio();if(a&&a.ac&&a.ac.state!=='running'&&a.ac.state!=='closed'){const p=a.ac.resume();if(p&&p.catch)p.catch(()=>{})}if(typeof BGM!=='undefined'&&BGM.start)BGM.start()}catch(e){}};
 ['pointerdown','touchend','keydown'].forEach(t=>document.addEventListener(t,wake,{capture:true,passive:true}));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(wake,300)});addEventListener('pageshow',()=>setTimeout(wake,300));
})();
/* 2027-01-01 휴대폰: 그림 창 글자는 창 폭(cqw)을 따라 줄어서 휴대폰에선 5~7px까지 작아짐 → 읽을 수 있는 최소 크기로 올림 */
(function(){if(!document.documentElement.classList.contains('mob'))return;
 const MIN=9,MINB=10,SEL='.awst *:not([data-mfs]),.uist *:not([data-mfs]),.uiov *:not([data-mfs])';let t=0,busy=0;
 let tries=0;
 const fix=()=>{t=0;
  /* 2027-01-01 창이 커지며 나타나는 동안(scale 애니메이션) 재면 글자가 실제보다 작게 보여 너무 크게 키웠음 → 애니메이션이 끝난 뒤에 잼 */
  try{if(tries<20&&document.getAnimations().some(a=>a.playState==='running'&&a.effect&&a.effect.target&&a.effect.target.matches&&a.effect.target.matches('.awst,.uist,.uiov,.csst,.uiov *'))){tries++;t=setTimeout(fix,120);return}}catch(e){}tries=0;
  busy=1;try{const L=[...document.querySelectorAll(SEL)],W=[];
  for(const e of L){e.dataset.mfs=1;if(e.tagName==='CANVAS'||e.tagName==='IMG'||e.tagName==='svg')continue;
   if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
   const fs=parseFloat(getComputedStyle(e).fontSize),m=e.tagName==='BUTTON'?MINB:MIN,ow=e.offsetWidth,sc=ow?e.getBoundingClientRect().width/ow:1;/* 창을 transform으로 줄인 경우(게시판 등)는 줄인 비율까지 따짐 */
   if(fs&&sc>0&&fs*sc<m-.05)W.push([e,m/sc])}
  for(const [e,m] of W){e.style.setProperty('font-size',m.toFixed(2)+'px','important');e.classList.add('mfs')}
  /* 글자를 키운 뒤 칸(가운데 맞춤)보다 길어진 글은 위쪽이 잘려 안 보임 → 위에서부터 놓고 칸 안에서 밀어서 보기 */
  for(const e of L){if(!e.isConnected||e.tagName==='BUTTON'||e.closest('button'))continue;const cs=getComputedStyle(e);if(cs.position!=='absolute'||cs.display.indexOf('flex')<0)continue;
   const rg=document.createRange();rg.selectNodeContents(e);const th=rg.getBoundingClientRect().height/(e.offsetHeight?e.getBoundingClientRect().height/e.offsetHeight:1);
   if((e.scrollHeight>e.clientHeight+2||th>e.clientHeight+1)&&e.clientHeight>40){if(cs.flexDirection.indexOf('column')===0)e.style.justifyContent='flex-start';else e.style.alignItems='flex-start';e.style.overflowY='auto';e.style.scrollbarWidth='none';e.style.overscrollBehavior='contain';e.classList.add('mfsc')}}
 }catch(e){}busy=0};
 window.__mfs=fix;
 new MutationObserver(()=>{if(!busy&&!t)t=setTimeout(()=>requestAnimationFrame(fix),60)}).observe(document.body,{childList:true,subtree:true});
})();
