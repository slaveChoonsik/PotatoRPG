/* 2026-12-31 사용자: "저격 궁극기 쓸 때 유저가 클릭하는 애한테 발사되는 효과 추가해"
   저격(하트 에이스 저격) 궁극기를 누르면 바로 쏘지 않고 조준 모드:
   - 12칸 안 적 위에 분홍 조준경(지도 캔버스에 그림, 마우스를 올리면 흰색)이 뜨고, 누른 적에게 화살이 날아감
   - 빈 곳을 누르거나 Esc → 조준 취소(게이지·턴 그대로)
   - 조준 모드에서 같은 궁극기 버튼(또는 단축키)을 한 번 더 누르면 예전처럼 자동 조준(체력 비율 낮은 적) */
(function(){
 const RNG=12;
 const cands=u=>onMap(u.side==='a'?'e':'a').filter(z=>z.hp>0&&z.on!==false&&cheb(z,u)<=RNG);
 const isJeo=u=>u&&u.skills&&u.skills[0]==='heartshot';
 function jaimOff(){if(D)D.jaim=null;document.querySelectorAll('.jaimTip').forEach(e=>e.remove());const cv=$('#map');if(cv)cv.style.cursor=''}
 // 조준경은 지도 캔버스에 직접 그림(적 그림 자리와 정확히 맞게) — draw 뒤에 덧그림
 function jaimDraw(){}
 const draw0=draw;draw=function(){draw0.apply(this,arguments);try{jaimPaint()}catch(_){}};
 function jaimPaint(){if(!D||!D.jaim||SCREEN!=='dungeon')return;const u=onMap('a').find(z=>z.id===D.jaim.uid),cv=$('#map');if(!u||!cv){jaimOff();return}
  const x=cv.getContext('2d'),T=32,sc=cv.width/(VW*32),[cx,cy]=cam(),now=performance.now(),hv=D.jaim.hv;
  x.save();x.setTransform(sc,0,0,sc,0,0);x.translate(-Math.round(cx*T*sc)/sc,-Math.round(cy*T*sc)/sc);
  // 바깥 살짝 어둡게 + 대상마다 조준경
  cands(u).forEach(z=>{const [vx,vy]=vpos(z),px=vx*T+16,py=vy*T+14,on=hv===z.id,p=.5+.5*Math.sin(now/160+z.x),r=T*(on?.62:.52)*(1+.06*p);
   x.save();x.translate(px,py);x.globalCompositeOperation='lighter';
   const gl=x.createRadialGradient(0,0,r*.2,0,0,r*1.4);gl.addColorStop(0,'rgba(255,80,140,'+(on?.35:.18)+')');gl.addColorStop(1,'rgba(255,80,140,0)');x.fillStyle=gl;x.beginPath();x.arc(0,0,r*1.4,0,7);x.fill();
   x.globalCompositeOperation='source-over';x.lineWidth=on?2.6:1.8;x.strokeStyle=on?'#ffffff':'#ff6a9a';x.shadowColor='#ff3a7a';x.shadowBlur=8;
   x.beginPath();x.arc(0,0,r,0,7);x.stroke();
   x.rotate(now/900);for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.beginPath();x.moveTo(0,-r*1.28);x.lineTo(0,-r*.62);x.stroke()}
   x.restore()});
  x.restore()}
 // 눌린 자리 → 가장 가까운 대상(그림 가운데에서 0.75칸 안)
 function jaimAt(e){const u=onMap('a').find(z=>z.id===D.jaim.uid),cv=$('#map');if(!u||!cv)return null;const r=cv.getBoundingClientRect(),[cx,cy]=cam(),s=cv.clientWidth/VW,wx=(e.clientX-r.left)/s+cx,wy=(e.clientY-r.top)/s+cy;
  let best=null,bd=.75;cands(u).forEach(z=>{const [vx,vy]=vpos(z),d=Math.hypot(wx-(vx+.5),wy-(vy+.45));if(d<bd){bd=d;best=z}});return best}
 document.addEventListener('mousemove',e=>{if(!D||!D.jaim)return;const cv=$('#map');if(!cv||e.target!==cv)return;const z=jaimAt(e);D.jaim.hv=z?z.id:null;cv.style.cursor='crosshair'},true);
 window.jaimPick=function(id){if(!D||!D.jaim)return;const uid=D.jaim.uid;jaimOff();D.jeoPick=id;try{SFX.play('click')}catch(e){}ultUse0(uid);if(D)setTimeout(()=>{if(D)D.jeoPick=null},4000)};
 const ultUse0=ultUse;
 ultUse=function(uid){if(!D||SCREEN!=='dungeon')return ultUse0(uid);const u=onMap('a').find(z=>z.id===uid);
  if(!isJeo(u)||(u.gauge||0)<100||D.busy)return ultUse0(uid);
  if(D.jaim&&D.jaim.uid===uid){jaimOff();return ultUse0(uid)}   // 한 번 더 누르면 자동 조준
  const cs=cands(u);if(!cs.length)return ultUse0(uid);           // 쏠 적이 없으면 원래 안내 그대로
  if(cs.length===1){D.jeoPick=cs[0].id;return ultUse0(uid)}      // 한 명뿐이면 바로
  jaimOff();D.jaim={uid,at:performance.now()};
  const t=document.createElement('div');t.className='jaimTip';t.textContent='🎯 쏠 적을 눌러요 · 한 번 더 누르면 자동 조준 · 빈 곳·Esc는 취소';document.body.appendChild(t);
  try{SFX.play('arrow')}catch(e){}jaimDraw()};
 ACT.ult=v=>ultUse(v);
 // 조준 대상 고르기: snipeT가 고른 적 대신 누른 적
 const snipe0=snipeT;snipeT=function(u){if(D&&D.jeoPick&&u&&u.side==='a'){const z=onMap('e').find(q=>q.id===D.jeoPick&&q.hp>0&&q.on!==false&&cheb(q,u)<=RNG);if(z)return z}return snipe0(u)};
 const hl0=heartLock;heartLock=function(u,t){if(D)D.jeoPick=null;return hl0(u,t)};
 // 지도 누름: 적 칸이면 그 적, 아니면 취소 (이동 막음)
 document.addEventListener('click',e=>{if(!D||!D.jaim)return;if(e.target.closest&&e.target.closest('[data-act="ult"]'))return;const cv=$('#map');if(!cv||e.target!==cv)return;
  e.stopPropagation();e.preventDefault();const z=jaimAt(e);if(z)jaimPick(z.id);else{jaimOff();dlog('조준을 취소했어요 (게이지·턴 그대로)','bad')}},true);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&D&&D.jaim){jaimOff();e.stopPropagation()}},true);
 const st=document.createElement('style');st.textContent=`
 .jaimTip{position:fixed;left:50%;top:12%;transform:translateX(-50%);z-index:61;padding:8px 16px;border-radius:12px;background:rgba(40,10,28,.88);border:1px solid #ff8ab4;color:#ffe6f0;font-weight:700;font-size:14px;white-space:nowrap;text-align:center;pointer-events:none}`;
 document.head.appendChild(st);
})();
