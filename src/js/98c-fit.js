/* ===== 2027-01-01 창 글자 넘침 자동 맞춤 (PC·휴대폰 공통) =====
   창(그림 창·모달·대화창·던전 화면) 안 글자가 자기 칸(단추·테두리·배경이 있는 칸, 잘리는 칸)을 넘치거나
   …로 잘리면, 칸 안에 들어올 때까지 글자 크기를 줄임. 줄여도 안 되면 줄바꿈까지 허용. */
(function(){
 const ROOT='.uiov,#modal,#dlg,.dgn,#battle,#s10ov,#sumov,#acq,#acq5,#cutban,#cutqst,#sqcard,#sqdone,#petacq,#wmenu,.tutor,#heropick,#trui,#rkov,#pkov,#cutsys,.hudv';
 const SKIP='script,style,canvas,option,svg,.dmg,.fxn,.flt,.pop,.cbtx,[data-nofit],#dlg .dn';/* 대화창 이름은 자체 맞춤(가로 줄임)이 있어 건드리면 오히려 넘침 */
 const gcs=e=>getComputedStyle(e);
 const vis=e=>{for(let x=e;x&&x!==document.body;x=x.parentElement){const c=gcs(x);if(c.display==='none'||c.visibility==='hidden')return false}return true};
 const framed=(x,c)=>x.tagName==='BUTTON'||c.position==='absolute'||c.position==='fixed'||c.backgroundImage!=='none'||!/rgba\(0, 0, 0, 0\)|transparent/.test(c.backgroundColor)||parseFloat(c.borderTopWidth)>0;
 const hid=a=>a==='hidden'||a==='clip';
 const txtRect=e=>{const rg=document.createRange();rg.selectNodeContents(e);const rs=[...rg.getClientRects()].filter(r=>r.width>.5&&r.height>.5);if(!rs.length)return null;
  return{l:Math.min(...rs.map(r=>r.left)),t:Math.min(...rs.map(r=>r.top)),r:Math.max(...rs.map(r=>r.right)),b:Math.max(...rs.map(r=>r.bottom))}};
 /* 글자가 들어가야 할 칸: 위로 올라가며 처음 만나는 '잘리는 칸' 또는 '테두리·배경이 있는 칸'. 스크롤 칸이면 가로만 봄 */
 const boxOf=(e,root)=>{for(let x=e;x&&x!==root.parentElement;x=x.parentElement){const c=gcs(x);
   if(/auto|scroll/.test(c.overflowY)&&x!==e)return{x,b:x.getBoundingClientRect(),scroll:1};
   if(hid(c.overflowX)||hid(c.overflowY))return{x,b:x.getBoundingClientRect(),clip:1};
   if(framed(x,c)&&c.display!=='inline'&&x!==root)return{x,b:x.getBoundingClientRect()};
   if(x===root)return null}return null};
 const over=(U,B,tol,scroll)=>U.l<B.left-tol||U.r>B.right+tol||(!scroll&&(U.t<B.top-tol||U.b>B.bottom+tol));
 const bad=(e,root)=>{const c=gcs(e);if(c.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+1)return true;const U=txtRect(e);if(!U)return false;const bx=boxOf(e,root);if(!bx)return false;
  const B=bx.b;if(B.width<4||B.height<4)return false;
  return over(U,B,1.5,bx.scroll)};
 let t=0,busy=0,tries=0;
 const run=()=>{t=0;
  try{if(tries<20&&document.getAnimations().some(a=>a.playState==='running'&&a.effect&&a.effect.target&&a.effect.target.matches&&a.effect.target.matches('.awst,.uist,.uiov,.csst,.uiov *,#modal *,.modal'))){tries++;t=setTimeout(run,120);return}}catch(e){}tries=0;
  busy=1;try{
   const roots=[...document.querySelectorAll(ROOT)].filter(r=>!r.closest('[hidden]')&&vis(r));
   for(const root of roots){
    const L=[...root.querySelectorAll('*')].filter(e=>!e.closest(SKIP)&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()));
    for(const e of L){if(!e.isConnected)continue;const k=e.textContent+'|'+e.style.fontSize+'|'+e.offsetWidth+'x'+e.offsetHeight;if(e.__fitk===k)continue;if(!vis(e))continue;/* 글자·크기·칸이 그대로면 다시 안 잼 */e.__fitk=k;if(!bad(e,root))continue;
     const f0=parseFloat(e.dataset.fit0||gcs(e).fontSize);if(!f0)continue;e.dataset.fit0=f0;e.dataset.mf=e.dataset.mf||f0;e.dataset.mfs=1;
     const ow=e.offsetWidth,sc=ow?e.getBoundingClientRect().width/ow:1,floor=Math.max(f0*.5,4.6/(sc||1));let f=parseFloat(gcs(e).fontSize),n=0;
     /* 1) 75%까지 줄여 보고 2) 그래도 넘치면 줄바꿈 허용 3) 그다음 절반까지 더 줄임 */
     const shrink=lim=>{while(n++<60&&f>lim&&bad(e,root)){f=Math.max(lim,f-Math.max(.25,f*.05));e.style.setProperty('font-size',f.toFixed(2)+'px','important');e.style.setProperty('letter-spacing','-.02em')}};
     shrink(Math.max(f0*.75,floor));
     if(bad(e,root)&&gcs(e).whiteSpace!=='normal'){e.style.setProperty('white-space','normal','important');e.style.setProperty('word-break','keep-all');e.style.setProperty('overflow-wrap','break-word');e.style.setProperty('line-height','1.1')}
     shrink(floor);
     e.classList.add('fitd')}}
  }catch(err){}busy=0};
 /* 시계·힌트가 0.4초마다 글자를 바꿔서 '조용해지면 실행'으로는 영영 안 돌았음 → 바뀐 뒤 0.26초 안에 꼭 한 번 실행 */
 const q=()=>{if(busy||t)return;t=setTimeout(run,260)};
 new MutationObserver(q).observe(document.body,{childList:true,subtree:true,characterData:true});
 addEventListener('resize',()=>{document.querySelectorAll('*').forEach(e=>{if(e.__fitk!==undefined)e.__fitk=undefined});document.querySelectorAll('.fitd').forEach(e=>{e.style.removeProperty('font-size');e.style.removeProperty('white-space');e.classList.remove('fitd');delete e.dataset.fit0});q()});
 window.__fit=run;
})();
