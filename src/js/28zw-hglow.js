/* ===================== 공용 정수리 빛 (2026-12-31, 서브퀘 #72 의사맨 반짝 등) =====================
   headGlow(배우id, 'on' 계속 빛남 | 'fade' 약해지다 꺼짐 | 'burst' 다시 번쩍 → 계속 | 'off'). HGLOW[id].sz 로 크기, EPA[k].hd 로 정수리 높이(키 대비, 기본 .9).
   그림 assets/sq/hglow.webp(256칸 8개: 0~3 계속 빛 · 4~5 약한 빛 · 6~7 번쩍) — tools/sq7174/cut.py 첫 시트. 밝은 바닥에서도 보이게 바탕 빛 원 + 보통 겹치기 + lighter. */
const HGLOWI='assets/sq/hglow.webp?v=1';
/* ---------- 정수리 빛(여러 퀘스트가 같이 씀: #71 대머리 · #72 의사맨 반짝) ---------- */
const HGLOW={};   /* id → {m:'on'|'fade'|'burst', t0} */
function headGlow(id,m){if(!m||m==='off'){delete HGLOW[id];return}HGLOW[id]={m,t0:performance.now()}}
{const _d=t2Draw;t2Draw=function(){const r0=_d.apply(this,arguments);try{const ids=Object.keys(HGLOW);if(ids.length){const cv=$('#town2'),x=cv&&cv.getContext('2d'),r=t2Rect(),P=T2P[T2.pan],im=GIMG(HGLOWI);
  if(x&&r&&P&&im.complete&&im.naturalWidth){const chH=r.h*(P.cs||.07)*1.6*102/120,now=performance.now();x.save();/* 밝은 바닥에서 lighter는 빛이 묻혀서 보통 겹치기 + 아래에 은은한 lighter 한 번 */
   for(const id of ids){const a=CUT.acts[id],g=HGLOW[id];if(!a||(a.pan&&a.pan!==T2.pan)||a.alpha===0)continue;const E=EPA[a.k],hh=(g.top!=null?g.top:(E&&E.hd)||.9),cx=r.ox+a.x*r.w+(a.flip?-1:1)*chH*((E&&E.hx)||0),cy=r.oy+a.y*r.h-chH*hh,e=now-g.t0;
    let fr,al=1,sc=1;
    if(g.m==='on'){const L=[0,1,0,3],k=Math.floor(e/220)%4;fr=L[k];al=.78+.22*Math.sin(e/300)}
    else if(g.m==='fade'){const u=Math.min(1,e/2600);fr=u<.45?0:u<.75?4:5;al=1-u*u;sc=1-.25*u;if(u>=1){delete HGLOW[id];continue}}
    else{/* burst: 번쩍 → 계속 빛 */if(e<900){fr=e<300?6:e<600?7:2;sc=1.35-.1*Math.min(1,e/900)}else{const L=[0,1,0,3],k=Math.floor(e/220)%4;fr=L[k];al=.85+.15*Math.sin(e/300)}}
    const w=chH*1.45*sc*(g.sz||1),A=Math.max(0,Math.min(1,al*(a.alpha==null?1:a.alpha)));{const R=chH*.5*sc*(g.sz||1),G=x.createRadialGradient(cx,cy,0,cx,cy,R);G.addColorStop(0,'rgba(255,236,150,.85)');G.addColorStop(.45,'rgba(255,205,80,.45)');G.addColorStop(1,'rgba(255,190,60,0)');x.globalCompositeOperation='source-over';x.globalAlpha=A;x.fillStyle=G;x.beginPath();x.arc(cx,cy,R,0,7);x.fill()}x.globalAlpha=A;x.drawImage(im,fr*256,0,256,256,cx-w/2,cy-w*.6,w,w);x.globalCompositeOperation='lighter';x.globalAlpha=A*.8;x.drawImage(im,fr*256,0,256,256,cx-w/2,cy-w*.6,w,w)}
   x.restore()}}}catch(e){}return r0}}
