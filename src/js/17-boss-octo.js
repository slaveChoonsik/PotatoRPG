/* ===== 문어 2페이즈: 파도타기 (5칸 높이 · 맵 가로 전체를 쓸고 지나감) ===== */
function waveStart(u){const A=onMap('a').filter(a=>a.hp>0);const near=A.slice().sort((a,b)=>cheb(a,u)-cheb(b,u))[0]||D.lead,H=D.g.length,W=D.g[0].length;
 let y0=Math.max(0,Math.min(H-5,near.y-2));const dir=near.x>=u.x+(u.big||1)/2?1:-1;
 D.wave={u:u.id,y0,y1:y0+4,dir,x:dir>0?-2:W+1,ax:null,at:0,cd:10,hit:[]};SFX.play('warn');tut('warn');
 dlog(`${u.name}이(가) 서핑보드를 집어 들어요! 10턴 뒤 붉은 띠(5칸)를 따라 거대한 파도가 맵 끝까지 한 번에 밀려와요 — 띠 밖으로 피하세요!`,'red');
 D.busy=true;D.dlgLock=true;const W0=D;setTimeout(()=>{if(D!==W0)return;dlgShow([{n:'문어',f:'assets/mart/octo_face.png?v=2',t:'대머리 힘을 보여줌.'}]).then(()=>{if(D===W0){D.busy=false;D.dlgLock=false;hud()}})},900)}
function waveStep(u){const w=D.wave,W=D.g[0].length;
 if(w.cd>0){w.cd--;if(w.cd>0){dpop(u.id,`파도 ${w.cd}`,'crit');return}}
 if(w.ax!=null)return;
 u.surf=true;u.inv=1;dpop(u.id,'파도타기!','crit');SFX.play('roar');D.shake={at:performance.now(),amp:7};dlog(`${u.name}: 파도 타러 간다~!`,'red');
 const x0=w.x,x1=w.dir>0?W+2:-3,DUR=1700;w.ax=x0;w.x=x1;w.at=performance.now();w.dur=DUR;D.busy=true;const W0=D;
 for(const a of onMap('a'))if(a.hp>0&&a.y>=w.y0&&a.y<=w.y1){const d=Math.abs(a.x-x0)/Math.abs(x1-x0);setTimeout(()=>{if(D!==W0||a.hp<=0)return;withB(u,99,0,2,()=>{log(`${a.name}이(가) 파도에 휩쓸렸어요!`);const ex=Math.round(a.maxhp*.7);if(a.hp>ex){a.hp-=ex;dpop(a.id,'-'+ex,'crit')}else{u.inv=0;hit(u,a,99);u.inv=1}});a.st.slow=Math.max(a.st.slow||0,2);dpop(a.id,'휩쓸림!','crit');SFX.play('boom');D.shake={at:performance.now(),amp:5};draw()},d*DUR)}
 setTimeout(()=>{if(D!==W0)return;D.wave=null;u.surf=false;u.inv=0;u.lastW=D.turn;D.busy=false;dlog(`${u.name}이(가) 파도에서 내려 제자리로 돌아왔어요`,'bad');hud();draw()},DUR+300)}
function waveDraw(x,T,now){const w=D.wave;if(!w)return;const W=D.g[0].length,y0=w.y0*T,h=(w.y1-w.y0+1)*T;
 if(w.cd>0){const a=.22+.16*Math.sin(now/120);x.fillStyle=`rgba(255,40,30,${a})`;x.fillRect(0,y0,W*T,h);x.strokeStyle='rgba(255,80,60,.9)';x.lineWidth=2;x.strokeRect(1,y0+1,W*T-2,h-2);
  x.save();x.textAlign='center';x.textBaseline='middle';x.font='bold 26px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.lineWidth=5;x.strokeStyle='#000';x.fillStyle='#ffe0d0';const lx=D.lead?(D.lead.x)*T+16:W*T/2;for(const dx of [-6,6]){const X=lx+dx*T,Y=y0+h/2;x.save();x.font='900 26px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='left';const tw=x.measureText(String(w.cd)).width,L=X-(34+tw)/2;bWaveIco(x,L+13,Y,1.4);x.strokeText(w.cd,L+30,Y);x.fillText(w.cd,L+30,Y);x.restore()}x.restore();return}
 const k=w.ax==null?1:Math.min(1,(now-w.at)/(w.dur||650)),fx=((w.ax==null?w.x:w.ax+(w.x-w.ax)*k))*T+16;
 // 앞쪽 남은 위험 띠
 x.fillStyle=`rgba(255,40,30,${.12+.06*Math.sin(now/140)})`;if(w.dir>0)x.fillRect(fx,y0,W*T-fx,h);else x.fillRect(0,y0,fx,h);
 // 지나간 자리 물결
 const sm=GIMG('assets/mart/wave_sm.png?v=1'),bg=GIMG('assets/mart/wave_big.png?v=1'),sf=GIMG('assets/mart/octo_surf.png?v=1');x.save();x.imageSmoothingEnabled=true;
 if(sm.complete&&sm.naturalWidth){for(let i=1;i<7;i++){const px=fx-w.dir*i*T*1.6,fr=(Math.floor(now/110)+i)%5,s=T*1.8*(1-i*.09),al=1-i*.13;if(px<-T*2||px>W*T+T*2)continue;for(let r=0;r<2;r++){x.globalAlpha=al;x.save();x.translate(px,y0+h*(.45+r*.45));if(w.dir<0)x.scale(-1,1);x.drawImage(sm,fr*256,0,256,256,-s/2,-s,s,s);x.restore()}}}
 x.globalAlpha=1;
 if(bg.complete&&bg.naturalWidth){const bh=h*1.25,bw=bh*bg.naturalWidth/bg.naturalHeight;x.save();x.translate(fx,y0+h+T*.2);if(w.dir<0)x.scale(-1,1);x.drawImage(bg,-bw*.72,-bh,bw,bh);x.restore()}
 if(sf.complete&&sf.naturalWidth){const FW=289,FH=238,fr=5+Math.floor(now/120)%5,sw=T*3.4,sh=sw*FH/FW;x.save();x.translate(fx,y0+h*.55+Math.sin(now/180)*3);if(w.dir<0)x.scale(-1,1);x.drawImage(sf,fr*FW,0,FW,FH,-sw*.55,-sh,sw,sh);x.restore()}
 x.restore()}
function bossResolve(u){const W=D.warn;D.warn=null;let n=0;const inW=a=>W.t.some(([x,y])=>x===a.x&&y===a.y);
 if(W.k==='headbutt'){u.hbAt=performance.now();const [ex,ey]=W.dir,hitL=onMap('a').filter(a=>inW(a)&&a.hp>0);n=hitL.length;withB(u,9,0,2,()=>{log(`${u.name}: 대머리 박치기!`);for(const a of hitL){hit(u,a,1.4);if(a.hp>0){const ex=Math.round(a.maxhp*.25);a.hp=Math.max(1,a.hp-ex);dpop(a.id,'-'+ex,'crit')}}});
  setTimeout(()=>{if(!D)return;for(const a of hitL){if(a.hp<=0)continue;let x=a.x,y=a.y;for(let i=0;i<3;i++){const X=x+ex,Y=y+ey;if(!dWalk(X,Y)||occAt(X,Y))break;x=X;y=Y}const f=a.face;if(x!==a.x||y!==a.y)stepUnit(a,x,y);a.face=f;a.st.stun=Math.max(a.st.stun||0,1);dpop(a.id,'기절!','crit');if(a===D.lead)syncLead(false)}draw()},330);
  dflash(W.t,'#ff3a2a');setTimeout(()=>{SFX.play('boom');if(D)D.shake={at:performance.now(),amp:9}},330);if(!n)dlog('박치기를 피했어요!','ok');else dlog(`박치기에 맞아 ${n}명이 날아가 기절했어요!`,'red');return}
 if(W.k==='charge'){let end=null;for(const [x,y] of W.t){const o=occAt(x,y);if(o&&o.side==='e')break;if(!o)end=[x,y]}withB(u,9,0,2,()=>{log(`${u.name}: 돌진!`);for(const a of foes(u))if(inW(a)){hit(u,a,1.3);n++}});if(end)stepUnit(u,end[0],end[1]);dflash(W.t,'#ff7a3a');SFX.play('boom');D.shake={at:performance.now(),amp:6}}
 else{withB(u,9,0,2,()=>{log(`${u.name}: ${W.k==='rock'?'낙석':'대지 붕괴'}!`);for(const a of foes(u))if(inW(a)){hit(u,a,W.k==='rock'?1.2:1.35);n++}});dflash(W.t,W.k==='rock'?'#a89a8a':'#ff3a2a');SFX.play('boom');D.shake={at:performance.now(),amp:7};for(const [X,Y] of W.t.filter((_,i)=>i%2===0))fxBurst(X*32+16,Y*32+16,['#8a7a6a','#5a4a3a','#ff7a3a'],5,45,450)}
 if(!n)dlog('모두 피했어요!','ok')}
// 월드 좌표 장판 · 저주 · 방어 태세 표시
function bossWorld(x,T){if(!D)return;const now=performance.now();waveDraw(x,T,now);
 for(const z of D.hz||[]){if(!D.seen.has(z.x+','+z.y))continue;const X=z.x*T,Y=z.y*T;if(z.k==='thorn'){x.fillStyle=`rgba(60,160,60,${.28+.08*Math.sin(now/300)})`;x.fillRect(X+1,Y+1,T-2,T-2);x.strokeStyle='#2a6a2a';x.lineWidth=1.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(X+6+i*9,Y+T-6);x.lineTo(X+9+i*9,Y+10);x.lineTo(X+12+i*9,Y+T-6);x.stroke()}}
  else{x.fillStyle=`rgba(90,10,0,${.45+.1*Math.sin(now/200+z.x)})`;x.fillRect(X,Y,T,T);x.strokeStyle='#ff5a2a';x.lineWidth=1;x.beginPath();x.moveTo(X+4,Y+8);x.lineTo(X+14,Y+16);x.lineTo(X+10,Y+26);x.moveTo(X+14,Y+16);x.lineTo(X+27,Y+12);x.stroke()}}
 if(D.curse){const a=D.units.find(u=>u.id===D.curse.uid&&u.on);if(a){const [vx,vy]=vpos(a);x.strokeStyle=`rgba(176,106,255,${.5+.3*Math.sin(now/120)})`;x.lineWidth=2;x.strokeRect((a.x-1)*T+2,(a.y-1)*T+2,T*3-4,T*3-4);x.font='bold 14px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';x.fillStyle='#e0c8ff';x.strokeStyle='#000';x.lineWidth=3;bIcoNum(x,(X,Y)=>bSkull(x,X,Y,1.1),vx*T+16,vy*T-10,D.curse.t,'#e0c8ff')}}
 const b=bossNow();if(b&&b.guard>0){const [fx,fy]=D4[b.face]||[0,1],[vx,vy]=vpos(b),cx=vx*T+16+fx*18,cy=vy*T+16+fy*18;x.save();x.globalAlpha=.6+.2*Math.sin(now/150);x.strokeStyle='#9ad0ff';x.lineWidth=3;x.beginPath();x.arc(cx-fx*10,cy-fy*10,20,Math.atan2(fy,fx)-.9,Math.atan2(fy,fx)+.9);x.stroke();x.restore()}
 if(b&&b.down>0){const [vx,vy]=vpos(b);x.font='bold 12px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';for(let i=0;i<3;i++){const a=now/300+i*2.1;bStar(x,vx*T+16+Math.cos(a)*14,vy*T-8+Math.sin(a)*4,5.5,'#ffe07a')}}
 x.textAlign='start'}
// 화면 좌표: 등장 연출 · 페이즈 연출 · 보스 체력바
function bossScreen(x,cv){if(!D)return;const now=performance.now(),W=cv.width,H=cv.height,s=Math.min(W,H)/700,M0=x.getTransform();x.save();x.setTransform(1,0,0,1,0,0);
 const b=bossNow();
 if(b&&!(D.bfx&&now-D.bfx.at<2200)){let bw=Math.min(W*.6,520*s*1.4),bx=(W-bw)/2;const bh=14*s,r=b.hp/b.maxhp;let by=14*s;{/* 가운데 위 대장 카드(.dlead)가 체력바·보스 이름을 가리면 카드 바로 아래로 내림 */const el=document.querySelector('.dlead'),cr=cv.getBoundingClientRect();if(el&&cr.height){const q=el.getBoundingClientRect(),k=H/cr.height,kx=W/cr.width;let bot=q.bottom;for(const c of el.querySelectorAll('*')){const z=c.getBoundingClientRect();if(z.height&&z.bottom>bot)bot=z.bottom}if(q.height&&(q.left-cr.left)*kx<bx+bw&&(q.right-cr.left)*kx>bx)by=Math.max(by,(bot-cr.top)*k+10*s)}}
   /* 체력바가 보스(와 그 둘레 오븐·믹서 같은 자리)를 가리면 아래쪽(전투 기록 위)으로 옮김. 깜빡이지 않게 한 칸 여유 두고 돌아옴 */
   {const cr=cv.getBoundingClientRect(),k=cr.height?H/cr.height:1,[vx,vy]=vpos(b),B=b.big||1,T0=M0.transformPoint(new DOMPoint(vx*32,(vy-3)*32)).y,T1=M0.transformPoint(new DOMPoint(vx*32,(vy+B+3)*32)).y,ty=M0.d*32,b0=by-6*s,b1=by+bh+32*s,hit=m=>T1>b0-m&&T0<b1+m;
    /* 2026-12-25 사용자: 보스 체력바는 다시 늘 위쪽에 → 아래로 옮기던 것 끔 */D.bbLow=0;if(false&&hit(0))D.bbLow=1;
    if(D.bbLow&&cr.height){let top=H-(bh+60*s);for(const c of document.querySelectorAll('.dgn .dlogw,.dgn .tsum')){const z=c.getBoundingClientRect();if(z.height&&getComputedStyle(c).display!=='none')top=Math.min(top,(z.top-cr.top)*k)}by=Math.max(by,top-(bh+32*s)-10*s);/* 양옆 기술 단추·이동 패드에 닿지 않게 폭을 줄임 */let lim=bw/2;for(const c of document.querySelectorAll('.dgn .u2act button,#joy')){const z=c.getBoundingClientRect();if(!z.height||getComputedStyle(c).display==='none')continue;const zl=(z.left-cr.left)*W/cr.width,zr=(z.right-cr.left)*W/cr.width,zt=(z.top-cr.top)*k,zb=(z.bottom-cr.top)*k;if(zb<by-6*s||zt>by+bh+32*s)continue;lim=Math.min(lim,(zl+zr)/2>W/2?zl-W/2-16*s:W/2-zr-16*s)}bw=Math.max(W*.3,Math.min(bw,lim*2));bx=(W-bw)/2}}
  /* 2026-12-27 휴대폰: 체력바가 왼쪽 파티 패널·오른쪽 층 표시와 겹치지 않게 폭을 줄이고, 보스와 겹치면 반투명하게 (자리는 늘 위쪽 그대로) */
  if(document.documentElement.classList.contains('mob')){const cr=cv.getBoundingClientRect();if(cr.width&&cr.height){const kx=W/cr.width,ky=H/cr.height;let L=0,R=W;for(const c of document.querySelectorAll('.dgn .pcards,.dgn .dfl,.dgn .dmmw')){const z=c.getBoundingClientRect();if(!z.height||(z.top-cr.top)*ky>by+bh+38*s)continue;const zl=(z.left-cr.left)*kx,zr=(z.right-cr.left)*kx;if((zl+zr)/2<W/2)L=Math.max(L,zr+10*s);else R=Math.min(R,zl-10*s)}const half=Math.min(W/2-L,R-W/2);if(half>0&&bw/2>half){bw=Math.max(W*.22,half*2);bx=(W-bw)/2}
   const [vx,vy]=vpos(b),B=b.big||1,T0=M0.transformPoint(new DOMPoint(vx*32,(vy-2.5)*32)).y,T1=M0.transformPoint(new DOMPoint(vx*32,(vy+B)*32)).y;if(T1>by-6*s&&T0<by+bh+38*s)x.globalAlpha=.5}}
  /* 2026-12-29 점검: PC에서도 보스 머리가 체력바 밑에 들어가면 체력바를 반투명하게 */if(!document.documentElement.classList.contains('mob')){const [vx,vy]=vpos(b),B=b.big||1,T0=M0.transformPoint(new DOMPoint(vx*32,(vy-(B>1?3.5:1))*32)).y,T1=M0.transformPoint(new DOMPoint(vx*32,(vy+B)*32)).y;if(T1>by-6*s&&T0<by+bh+38*s)x.globalAlpha=.5}
  D.bbR=[bx-8*s,by-6*s,bw+16*s,bh+38*s,now];
  x.fillStyle='rgba(0,0,0,.65)';x.fillRect(bx-8*s,by-6*s,bw+16*s,bh+38*s);
  x.font=`bold ${Math.round(13*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.textAlign='center';x.fillStyle='#ffe0d0';x.fillText(`${b.name}${b.down?' · 그로기!':b.guard>0?' · 방어 태세':''}`,W/2,by+bh+16*s);
  x.fillStyle='#3a0a0a';x.fillRect(bx,by,bw,bh);const g=x.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,'#ff4a3a');g.addColorStop(1,'#ff9a5a');x.fillStyle=g;x.fillRect(bx,by,bw*r,bh);
  x.fillStyle='#fff';if(!b.one)for(const p of (b.marks||[.7,.35])){x.fillRect(bx+bw*p-1,by-3*s,2,bh+6*s)}
  {const ht=`${b.hp} / ${b.maxhp}${b.one?'':b.act?` · ${b.act}막`:` · ${b.phase}페이즈`}`;x.font=`bold ${Math.round(10.5*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.lineJoin='round';x.lineWidth=3*s;x.strokeStyle='#2a0806';x.strokeText(ht,W/2,by+bh*.78);x.fillStyle='#fff';x.fillText(ht,W/2,by+bh*.78)}
  const kb=b.down?1:b.brk/b.brkMax;x.fillStyle='#2a2410';x.fillRect(bx,by+bh+22*s,bw,5*s);x.fillStyle=b.down?(Math.floor(now/150)%2?'#fff':'#ffd84a'):'#e8c25a';x.fillRect(bx,by+bh+22*s,bw*kb,5*s);x.globalAlpha=1}
 if(D.bfx&&!(typeof bIntro==='function'&&bIntro(x,W,H,s,now))){/* 새 등장 화면은 28zf-bossintro.js */const e=now-D.bfx.at,u=D.units.find(z=>z.id===D.bfx.uid);if(e>2200||!u)D.bfx=null;else{const k=e<300?e/300:e>1800?(2200-e)/400:1,inf=BINFO[u.bz];
  x.globalAlpha=k*.7;x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=k;const bh=90*s,y0=H*.42;const gr=x.createLinearGradient(0,y0-bh/2,0,y0+bh/2);gr.addColorStop(0,'rgba(80,0,0,0)');gr.addColorStop(.5,'rgba(120,10,10,.9)');gr.addColorStop(1,'rgba(80,0,0,0)');x.fillStyle=gr;x.fillRect(0,y0-bh/2,W,bh);
  const sl=Math.min(1,e/400),fu=EN[u.type]&&EN[u.type].full,im=fu?GIMG(fu):enSpr(u.type).im;if(im&&im.complete&&im.naturalWidth){const sz=(fu?240:170)*s;x.imageSmoothingEnabled=!!fu;x.drawImage(im,W*.22-sz/2+(1-sl)*-200*s,y0-sz*.62,sz,sz*im.naturalHeight/im.naturalWidth)}
  x.textAlign='center';x.font=`900 ${Math.round(40*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.lineWidth=6*s;x.strokeStyle='#200';x.strokeText(u.name,W*.58+(1-sl)*200*s,y0+6*s);x.fillStyle='#fff0e0';x.fillText(u.name,W*.58+(1-sl)*200*s,y0+6*s);
  x.font=`bold ${Math.round(16*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.fillStyle=inf.c;x.fillText(`— ${(typeof BMIDT!=='undefined'&&BMIDT[u.type])||inf.t} —`,W*.58,y0+32*s);x.font=`bold ${Math.round(12*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.fillStyle='#ffb0a0';x.fillText(u.one?'':'수호자 출현',W*.58,y0-44*s)}}
 if(D.vfx){const e=now-D.vfx.at,u=D.units.find(z=>z.id===D.vfx.uid);if(e>1800||!u)D.vfx=null;else{const M0=x.getTransform();x.restore();x.save();const p=x.getTransform().transformPoint(new DOMPoint(vpos(u)[0]*32+16,vpos(u)[1]*32+20));x.setTransform(1,0,0,1,0,0);const k=e<200?e/200:e>1300?(1800-e)/500:1;x.globalAlpha=k*.45;x.fillStyle='#0a1030';x.fillRect(0,0,W,H);x.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const r=((e/700+i/3)%1)*Math.max(W,H)*.6;x.globalAlpha=k*(1-r/(Math.max(W,H)*.6));x.strokeStyle='#a8c8ff';x.lineWidth=6*s;x.beginPath();x.arc(p.x,p.y,r,0,7);x.stroke()}const dg=x.createRadialGradient(p.x,p.y,0,p.x,p.y,160*s);dg.addColorStop(0,'rgba(200,220,255,.7)');dg.addColorStop(1,'rgba(120,160,255,0)');x.globalAlpha=k;x.fillStyle=dg;x.beginPath();x.arc(p.x,p.y,160*s,0,7);x.fill();x.globalCompositeOperation='source-over';x.textAlign='center';x.font=`900 ${Math.round(34*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.lineWidth=6*s;x.strokeStyle='#0a1030';x.strokeText('불멸의 맹세',W/2,H*.16);x.fillStyle='#e8f0ff';x.fillText('불멸의 맹세',W/2,H*.16)}}
 if(D.pfx){const e=now-D.pfx.at;if(e>1500)D.pfx=null;else{const k=e<200?e/200:e>1100?(1500-e)/400:1;x.globalAlpha=k*.35;x.fillStyle='#ff2a1a';x.fillRect(0,0,W,H);x.globalAlpha=k;x.textAlign='center';x.font=`900 ${Math.round(32*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.lineWidth=6*s;x.strokeStyle='#200';x.strokeText(D.pfx.txt,W/2,H*.4);x.fillStyle='#ffe0d0';x.fillText(D.pfx.txt,W/2,H*.4)}}
 x.restore()}
// 처치 보상: 등급 · 첫 처치 칭호
/* ===== 주간 레이드: 심연의 군주 ===== */
const RAID={tries:3,limit:60,name:'심연의 군주'};
const raidWk=()=>Math.floor((S.day-1)/7);
function raidState(){const w=raidWk();if(!S.raid||S.raid.wk!==w)S.raid={wk:w,used:0,out:[],best:S.raid?S.raid.best:0,clears:S.raid?S.raid.clears:0};return S.raid}
function raidOut(m){const r=raidState();return r.out.includes(m.id)}
function raidModal(){const r=raidState(),pm=partyM(),bad=pm.filter(m=>raidOut(m)),left=RAID.tries-r.used;
 modal(`<div class="mhead"><h2>주간 레이드 · ${RAID.name}</h2><button data-act="close">닫기</button></div>
 <p>심연 가장 깊은 곳의 군주에게 4명이 도전해요. 이번 주 남은 도전 <b>${left}/${RAID.tries}</b>회 · 제한 ${RAID.limit}턴.</p>
 <div class="mc"><b>규칙</b><small>· 레이드에서 쓰러진 용병은 <b>이번 주 레이드에 다시 나갈 수 없어요</b> (영영 떠나지는 않아요)<br>· 다시 도전하려면 남은 용병으로 파티를 다시 짜야 해요</small></div>
 <div class="mc"><b>네 가지 시험</b><small>① 100~70% <b>심연 낙인</b> — 군주가 노리는 대상에게 낙인이 쌓이고 3중첩이면 크게 다쳐요. 탱커 둘이 도발로 번갈아 받으세요<br>② 70~40% <b>무적 · 수하 소환</b> — 수하를 두 번 모두 잡아야 무적이 풀려요. 광역기가 필요해요<br>③ 40~10% <b>심연 붕괴</b> — 경고 2턴 뒤 아군 전체에 큰 피해. 보호막을 미리 씌우거나 그로기로 끊으세요<br>④ 10% 이하 <b>폭주</b> — 매 턴 공격력이 올라가요. 빨리 끝내세요</small></div>
 ${bad.length?`<p style="color:#ff9a8a">이번 주 레이드에서 이미 쓰러진 용병이 파티에 있어요: ${bad.map(m=>esc(m.name)).join(', ')} · 파티를 바꿔 주세요</p>`:''}
 ${r.best?`<p class="dim">최고 기록 ${r.best}턴 · 누적 토벌 ${r.clears||0}회</p>`:''}
 <div class="row"><button class="pri" data-act="raidgo" ${left<=0||bad.length||!pm.some(m=>m.hp>0)?'disabled':''}>도전하기</button></div>`)}
function startRaid(){const r=raidState();if(r.used>=RAID.tries)return toast('이번 주 레이드 도전을 모두 썼어요');if(partyM().some(raidOut))return toast('이번 주에 쓰러진 용병이 파티에 있어요');
 if(!partyM().some(m=>m.hp>0))return toast('출전할 수 있는 용병이 없어요');if(S.phase==='evening'||S.phase==='night')return toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');
 r.used++;S.phase='afternoon';closeModal();D={floor:20,raid:true,runGold:0,runOre:0,runMark:0,runMats:{}};genFloor();SCREEN='dungeon';render();toast(`${RAID.name}의 거처에 들어섰어요`);save()}
function raidSetup(g,far){D.en=[{x:far[0],y:far[1],types:['lord'],boss:true,still:true}];D.ch=[];D.bossFloor=true}
function raidRaw(a,v,lb){if(a.st.shield&&a.st.shield.v>0){const ab=Math.min(a.st.shield.v,v);a.st.shield.v-=ab;v-=ab;if(a.st.shield.v<=0)delete a.st.shield}if(a.st.wall)v*=.6;v=Math.round(v);a.hp=Math.max(0,a.hp-v);dpop(a.id,v?'-'+v:'막힘',v?'dmg':'heal');if(a.hp<=0){a.st={};dlog(`${a.name}이(가) ${lb}에 쓰러졌어요`,'bad')}return v}
function raidTurn(u){if(u.inv){dpop(u.id,'무적','skill');return true}
 const A=onMap('a').filter(a=>a.hp>0);if(!A.length)return false;
 const t=A.find(a=>a.st.taunt&&cheb(a,u)<=8)||A.slice().sort((a,b)=>cheb(a,u)-cheb(b,u))[0];
 for(const a of A)if(a!==t&&a.brand)a.brand--;
 t.brand=(t.brand||0)+1;
 if(t.brand>=3){t.brand=0;withB(u,9,0,2,()=>{log(`${u.name}: 낙인 폭발!`)});raidRaw(t,t.maxhp*.55,'심연 낙인');SFX.play('boom');D.shake={at:performance.now(),amp:6};D.rbx={at:performance.now(),x:t.x,y:t.y};dlog(`${t.name}의 심연 낙인이 터졌어요! 다른 탱커가 도발로 받아 주면 낙인이 줄어요`,'red')}
 else{dpop(t.id,`낙인 ${t.brand}/3`,'crit');if(t.brand===2)dlog(`${t.name}의 낙인이 2중첩이에요! 다음에 또 맞으면 터져요 · 도발로 대상을 바꾸세요`,'red')}
 return false}
function raidSpawn(b,types){const n=types.length;types.forEach((t,i)=>{const an=i/n*6.283,q=freeNear(b.x+Math.round(Math.cos(an)*3),b.y+Math.round(Math.sin(an)*3),3);if(!q)return;const f=mkFoe(t,q[0],q[1],false);f.maxhp=f.hp=Math.round(f.hp*1.3);place(f,q[0],q[1]);f.aware=true;f.radd=1;D.units.push(f)})}
function raidTick(b){const r=b.hp/b.maxhp,left=RAID.limit-(D.turn-(D.bst?D.bst.t0:D.turn));D.rleft=left;
 if(left<=0&&!b.berserk){b.berserk=1;b.atk*=4;phaseFx(b,'시간 초과 · 광폭화');dlog(`${b.name}이(가) 광폭화했어요! 이제 버티기 어려워요`,'red')}
 if(b.phase===1&&r<=.7){b.phase=2;b.inv=1;b.wave=1;phaseFx(b,'2페이즈 · 무적 · 수하 소환');raidSpawn(b,['dmage','skel','skel','goblin']);dlog(`${b.name}이(가) 심연의 장막을 둘렀어요! 수하를 모두 쓰러뜨려야 무적이 풀려요`,'red')}
 if(b.phase===2&&b.inv&&!onMap('e').some(e=>e.radd&&e.hp>0)){if(b.wave===1){b.wave=2;raidSpawn(b,['dmage','dmage','skel','skel','goblin']);phaseFx(b,'수하 2차 소환');dlog('두 번째 수하 무리가 몰려와요!','red')}else{b.inv=0;b.brk=0;b.down=2;phaseFx(b,'장막 붕괴 · 그로기');dlog(`장막이 깨졌어요! ${b.name}이(가) 2턴 동안 그로기예요`,'gold')}}
 if(b.phase===2&&!b.inv&&r<=.4){b.phase=3;b.ncol=D.turn+1;phaseFx(b,'3페이즈 · 심연 붕괴')}
 if(b.phase>=3){if(!D.rcol&&D.turn>=b.ncol){D.rcol={t:2};SFX.play('warn');dlog(`심연 붕괴 준비! 2턴 뒤 아군 전체가 큰 피해를 받아요 · 보호막을 씌우거나 그로기로 끊으세요`,'red')}
  else if(D.rcol){D.rcol.t--;if(b.down>0){D.rcol=null;b.ncol=D.turn+4;dlog('그로기로 심연 붕괴를 끊었어요!','gold')}else if(D.rcol.t<=0){D.rcol=null;b.ncol=D.turn+5;D.rfl={at:performance.now()};SFX.play('boom');D.shake={at:performance.now(),amp:9};for(const a of onMap('a').filter(a=>a.hp>0))raidRaw(a,a.maxhp*.6,'심연 붕괴');dlog('심연 붕괴!','red')}}}
 if(b.phase===3&&r<=.1){b.phase=4;phaseFx(b,'4페이즈 · 폭주')}
 if(b.phase===4){b.atk=Math.round(b.atk*1.07);dpop(b.id,'폭주','crit')}}
function raidFx(x,cv){if(!D||!D.raid)return;const now=performance.now(),W=cv.width,H=cv.height,s=Math.min(W,H)/700;x.save();x.setTransform(1,0,0,1,0,0);
 if(D.rcol){const p=.5+.5*Math.sin(now/180);const g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'rgba(90,0,140,0)');g.addColorStop(1,`rgba(120,20,180,${.35+.25*p})`);x.fillStyle=g;x.fillRect(0,0,W,H);
  x.textAlign='center';x.font=`900 ${Math.round(30*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.lineWidth=6*s;x.strokeStyle='#14001e';const tx=`심연 붕괴 ${D.rcol.t}`;x.strokeText(tx,W/2,H*.24);x.fillStyle='#e8c8ff';x.fillText(tx,W/2,H*.24)}
 if(D.rfl){const e=now-D.rfl.at;if(e>700)D.rfl=null;else{x.globalAlpha=(1-e/700)*.7;x.fillStyle='#b060ff';x.fillRect(0,0,W,H)}}
 x.restore()}
function raidWorld(x,T){if(!D||!D.raid)return;const now=performance.now();x.save();x.textAlign='center';x.font='bold 13px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';
 for(const a of onMap('a'))if(a.brand>0&&a.hp>0){const [vx,vy]=vpos(a),cx=vx*T+16,cy=vy*T-8;x.fillStyle=a.brand>=2?`rgba(255,60,60,${.7+.3*Math.sin(now/90)})`:'rgba(200,120,255,.9)';x.strokeStyle='#100018';x.lineWidth=3;const tx='◆'.repeat(a.brand);x.strokeText(tx,cx,cy);x.fillText(tx,cx,cy)}
 const b=bossNow();if(b&&b.inv){const [vx,vy]=vpos(b);x.globalAlpha=.45+.15*Math.sin(now/200);x.strokeStyle='#c890ff';x.lineWidth=3;x.beginPath();x.arc(vx*T+16,vy*T+12,30,0,7);x.stroke();x.fillStyle='rgba(150,80,220,.18)';x.fill()}
 x.restore()}
function raidEnd(win,b){const r=raidState(),pm=partyM(),fallen=pm.filter(m=>m.hp<=0);for(const m of fallen)if(!r.out.includes(m.id))r.out.push(m.id);
 const lines=[];let res=D;
 if(win){const turns=D.turn-(D.bst?D.bst.t0:0);r.clears=(r.clears||0)+1;S.rc=(S.rc||0);const rk=turns<=30&&!fallen.length?'S':turns<=45&&fallen.length<=1?'A':'B',rc={S:12,A:8,B:5}[rk];S.rc+=rc;
  const first=!r.best;if(!r.best||turns<r.best)r.best=turns;lines.push(`등급 <b>${rk}</b> · ${turns}턴 · 쓰러진 용병 ${fallen.length}명`,`심연 결정 +${rc} (보유 ${S.rc})`,`골드 +${res.runGold+600}`);S.gold+=res.runGold+600;
  if(S.items.length<storeCap()){const it=rollItem(pick(RECIPE.filter(q=>!rcLock(q))),10,rk==='S'?4:3);itMinR(it,rk==='S'?4:3);S.items.push(it);lines.push(`전리품: ${it.name}`)}
  S.titles=S.titles||[];if(!S.titles.includes('심연을 넘어선 자')){S.titles.push('심연을 넘어선 자');addFame(80);lines.push('첫 토벌! 칭호 「심연을 넘어선 자」 · 명성 +80')}}
 else lines.push('군주를 쓰러뜨리지 못했어요.',`남은 도전 ${RAID.tries-r.used}회`);
 if(fallen.length)lines.push(`이번 주 레이드에 다시 못 나가요: ${fallen.map(m=>esc(m.name)).join(', ')}`);
 D=null;afterRun(win);endDay();SCREEN='village';render();save();
 modal(`<div class="mhead"><h2>${win?'레이드 토벌!':'레이드 실패'}</h2><button data-act="close">닫기</button></div><p>${lines.join('<br>')}</p>`)}

/* ===== 초보 던전: 견습 숲길 (3층, 영구 사망 없음, 약한 몬스터) ===== */
function startNovice(){if(!partyM().some(m=>m.hp>0))return toast('출전할 수 있는 용병이 없어요. 하루를 마치고 쉬면 회복돼요.');if(S.phase==='evening'||S.phase==='night')return toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');
 S.phase='afternoon';S.rec.runs++;closeModal();D={floor:1,novice:true,runGold:0,runOre:0,runMark:0,runMats:{}};genFloor();SCREEN='dungeon';render();toast('견습 숲길에 들어섰어요');setTimeout(()=>tut('gauge'),600)}
function noviceClear(u){const first=!S.novClear;S.novClear=(S.novClear||0)+1;const lines=[];
 if(first){D.runGold+=300;lines.push('첫 완주 보상: 골드 +300');S.titles=S.titles||[];if(!S.titles.includes('견습 모험가')){S.titles.push('견습 모험가');addFame(15);lines.push('칭호 「견습 모험가」 · 명성 +15')}
  S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+2;S.pots.revive=(S.pots.revive||0)+1;lines.push('회복약 2개 · 부활약 1개');
  if(S.items.length<storeCap()){const it=rollItem(pick(RECIPE.filter(r=>!rcLock(r))),2,2);itMinR(it,2);S.items.push(it);lines.push(`전리품: ${it.name}`)}}
 else{D.runGold+=60;lines.push('완주 보상: 골드 +60')}
 const W=D;setTimeout(()=>{if(D!==W)return;D.px=D.stx;D.py=D.sty;retreat();clearRw('견습 숲길 완주!',u.name+'을(를) 쓰러뜨리고 숲길을 빠져나왔어요.'+(first?' 이제 진짜 던전에 도전해 보세요!':''),lines)},1500)}

function bossWin(u){if(!D)return;if(DT()){if(D.floor<DT().F){dlog(`${u.name}을(를) 쓰러뜨렸어요! 다음 층으로 이동해요`,'gold');toast('중간 보스 격파! 잠시 후 다음 층으로 이동해요');save();const W=D,f0=D.floor;setTimeout(()=>{if(D===W&&D.floor===f0&&SCREEN==='dungeon'){try{SFX.play('portal')}catch(e){}ACT.path('normal')}},2200);return}return DT().clear(u)}if(D.mart)return martClear(u);if(D.novice)return noviceClear(u);if(D.raid){dSync();const W=D;setTimeout(()=>{if(D===W)raidEnd(true,u)},1400);return}const st=D.bst||{t0:D.turn,falls:0},turns=D.turn-st.t0,falls=st.falls,rk=turns<=18&&!falls?'S':turns<=30&&falls<=1?'A':'B',z=u.bz||BZONE(D.floor);
 const bg={S:1,A:.5,B:0}[rk],gold=Math.round((80+D.floor*25)*bg);D.runGold+=gold;const lines=[`등급 <b style="color:${rk==='S'?'#ffd84a':rk==='A'?'#9ad0ff':'#cfc6b8'}">${rk}</b> · ${turns}턴 · 쓰러진 동료 ${falls}명`];if(gold)lines.push(`등급 보너스 골드 +${gold}`);
 if(rk==='S'&&S.items.length<storeCap()){const it=rollItem(pick(RECIPE.filter(r=>!rcLock(r))),Math.min(10,matLv(D.floor)+1),2);itMinR(it,2);S.items.push(it);lines.push(`S등급 보상: ${it.name}`)}
 S.bossFirst=S.bossFirst||{};if(!S.bossFirst[D.floor]){S.bossFirst[D.floor]=1;const tt=BTITLE[z]+(z==='abyss'?` ${Math.floor(D.floor/5)-2}`:'');S.titles=S.titles||[];if(!S.titles.includes(tt))S.titles.push(tt);addFame(30);lines.push(`첫 토벌! 칭호 「${tt}」 · 명성 +30`);if(S.items.length<storeCap()){const it=rollItem(pick(RECIPE.filter(r=>!rcLock(r))),Math.min(10,matLv(D.floor)+1),3);itMinR(it,3);S.items.push(it);lines.push(`첫 토벌 전리품: ${it.name}`)}}
 D.hz=[];D.curse=null;D.warn=null;D.bst=null;
 setTimeout(()=>{if(SCREEN!=='dungeon')return;modal(`<div class="mhead"><h2>수호자 토벌!</h2></div><p>${u.name}을(를) 쓰러뜨렸어요.</p><p>${lines.join('<br>')}</p><div class="row"><button class="pri" data-act="close">계속</button></div>`)},700)}
function stIcons(x,sts,cx,ty){let ok=false;sts.slice(0,3).forEach((k,i)=>{x.imageSmoothingEnabled=true;if(icoDraw(x,'st_'+k,cx+4+i*-9,ty-3,9,9))ok=true});return ok}
const AWL={tissue:'…이제 기도는 끝났어요. 남은 건 심판뿐이에요.',mudi:'별들이 전부 내 노래를 듣고 있어! 이번엔 은하수까지 닿게 할게!',noel:'맹세는 깨지지 않아요. 제가 쓰러지지 않는 한, 아무도.'};
function awakenModal(m,j){SFX.play('lvup');setTimeout(()=>SFX.play('harp'),300);const u=(m.uq&&uqOf(m))||{};modal(`<div class="awk"><div class="awk-face"><img src="${u.face||mercSpr(m).url}" alt=""></div><div class="awk-t">✦ 각성 ✦</div><h2>${esc(m.name)} — ${JOBS[j].n}</h2><p class="awk-l">「${AWL[m.uq]||''}」</p><div class="mc">${II('sk_'+(ultOf(m)==='starharp2'?'starharp':ultOf(m).replace(/2$/,'')),'big')}<b>궁극기 진화: ${SK[ultOf(m)].n}</b><small>${SK[ultOf(m)].d}</small></div><div class="row"><button class="pri" data-act="close">좋아요</button></div></div>`)}
/* ===== 미탐색 지역: 검은 칸 대신 부드럽게 흐르는 안개 ===== */
const FOGC={forest:{b:[18,40,30],m:[62,96,74],e:[10,24,16]},cave:{b:[30,26,44],m:[66,58,92],e:[16,13,24]}};
let FOGCV=null;
function fogLayer(x,T,cx,cy,zone){if(!D)return;const C=FOGC[zone]||FOGC.cave,t=performance.now();
 const X0=Math.floor(cx)-2,Y0=Math.floor(cy)-2,w=VW+5,h=VH+5;
 if(!FOGCV||FOGCV.width!==w||FOGCV.height!==h){FOGCV=document.createElement('canvas');FOGCV.width=w;FOGCV.height=h}
 const fx=FOGCV.getContext('2d'),im=fx.createImageData(w,h),d=im.data,sn=(X,y)=>X>=0&&y>=0&&X<D.W&&y<D.H&&D.seen.has(X+','+y);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=X0+i,y=Y0+j,o=(j*w+i)*4;if(sn(X,y)){d[o+3]=0;continue}
  let near=3;for(let r=1;r<=2&&near===3;r++)for(let a=-r;a<=r&&near===3;a++)for(let b=-r;b<=r;b++)if(sn(X+a,y+b)){near=r;break}
  // 흐르는 구름 무늬 (두 겹의 물결)
  const n=.5+.25*Math.sin(X*.55+y*.21+t/2600)+.25*Math.sin(y*.62-X*.17-t/3400),k=Math.max(0,Math.min(1,n));
  const edge=near===1?.25:near===2?.12:0;
  for(let c=0;c<3;c++)d[o+c]=Math.round(C.b[c]+(C.m[c]-C.b[c])*k*.8+(C.e[c]-C.b[c])*edge*2);
  d[o+3]=Math.round(255*(near===1?.62:near===2?.88:1))}
 fx.putImageData(im,0,0);
 x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(FOGCV,X0*T,Y0*T,w*T,h*T);
 // 안개 가장자리를 떠다니는 빛 알갱이 (숲: 반딧불 / 동굴: 먼지)
 x.globalCompositeOperation='lighter';
 for(let i=0;i<14;i++){const sx=X0+((i*7.3+t/(9000+i*500))%w),sy=Y0+((i*3.7+Math.sin(t/3000+i)*1.5+w)%h),X=Math.floor(sx),y=Math.floor(sy);if(sn(X,y))continue;const a=.25+.25*Math.sin(t/400+i*2);x.globalAlpha=a;x.fillStyle=zone==='forest'?'#d8ff9a':'#b8a8ff';x.beginPath();x.arc(sx*T,sy*T,zone==='forest'?2:1.5,0,7);x.fill()}
 x.restore()}
/* ===== 신규 특별 용병 5인 궁극기 연출 v2 (컷인 + 본인 시트 그림) ===== */
const UFXI=k=>GIMG('assets/u/fx_'+k+'.png');
const UCUT=760;
setTimeout(()=>{[...['md_p0','md_p1','md_p2','md_ring','md_pillar','md_ribbon','md_wing'],...['bw0','bw1','bw2','bw3','bw4','bw5','bw6','bwr','ar0','ar1','ar2','ar3','beam','hit'].map(k=>'is_'+k),...['a1','a3','u1','u4'].map(k=>'ch_'+k),...['c1','c3','cage','cage2'].map(k=>'kk_'+k),...['s1','s2','s3','s4'].map(k=>'nk_'+k),...['t1','t3','t4'].map(k=>'tl_'+k),...['p1','p2','p3','p4'].map(k=>'br_'+k),'noel_raise','noel_sh','noel_b1','noel_b2','cutie_c','cutie_plush','gs_shot','gs_ch','gs_feather','gs_burst','cs_a1','cs_a2','cs_a3','cs_a4','cs_end','ber_f1','ber_f2','kaf_c','kaf_lily'].forEach(UFXI);GIMG('assets/fx/atk2.png?v=30');['cutie','gungsung','chunsik','ber','kafne','pirate','chunsam','chunbae','minsik','banjjak','grok','rose','polly','bitdol','doyun','yong','nerio','rina','kail','doctor','jeogyeok','angel'].forEach(n=>GIMG('assets/u/'+n+'_full.png'+(FV[n]||'')))},500);
const UFX={pompom:{n:'응원 솜 대방출',who:'cutie',ally:1,dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#ff8ac8',c2:'#fff2a8'},
 ishtar:{n:'이슈타르의 별비',who:'gungsung',dur:UCUT+2300,d0:UCUT+620,dt:90,col:'#a888ff',c2:'#e8dcff'},
 samdo:{n:'삼도천 · 그림자 나룻배',who:'chunsik',dur:UCUT+2000,d0:UCUT+330,dt:150,col:'#ff3a4a',c2:'#2a0a10'},
 hwaryeon:{n:'천화난무',who:'ber',dur:UCUT+2300,d0:UCUT+260,dt:90,col:'#ff8a30',c2:'#ffe08a'},
 broadside:{n:'검은 깃털 포격',who:'pirate',gen:1,c:[36,37,39],dur:UCUT+4400,d0:UCUT+900,dt:120,col:'#ffb040',c2:'#fff0c0'},
 holyguard:{n:'황금 십자 성검',who:'chunsam',gen:1,c:[42,41,40],dur:UCUT+1900,d0:UCUT+600,dt:40,col:'#ffe080',c2:'#fff8d8'},
 leafrain:{n:'숲바람 화살비',who:'chunbae',gen:1,c:[45,47,46],dur:UCUT+1900,d0:UCUT+500,dt:60,col:'#70f0a0',c2:'#e0ffe8'},
 whirlpool:{n:'소용돌이 물결베기',who:'minsik',gen:1,c:[48,50,49],dur:UCUT+1900,d0:UCUT+500,dt:60,col:'#80c8ff',c2:'#e0f0ff'},
 encorest:{n:'앵콜 스테이지',who:'banjjak',gen:1,ally:1,c:[55,53,52],dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#c890ff',c2:'#f4e8ff'},
 lotusfan:{n:'백화난무',who:'doyun',gen:1,c:[72,73,74],dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#d8d0ff',c2:'#ffffff'},
 tideguard:{n:'물결의 수호',who:'nerio',gen:1,ally:1,c:[80,83,81],dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#80c8ff',c2:'#e8f6ff'},
 rinacut:{n:'가르기',who:'rina',gen:1,c:[85,84,87],dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#ffd98a',c2:'#fff6d8'},
 gentleward:{n:'신사의 방호',who:'butler',gen:1,c:[116,117,118],dur:UCUT+2300,d0:UCUT+700,dt:60,col:'#ffd870',c2:'#fff4d0'},
 bearward:{n:'곰돌이 수호막',who:'bear',gen:1,c:[120,121,122],dur:UCUT+2300,d0:UCUT+700,dt:60,col:'#70e8b0',c2:'#ffe0ec'},
 allbless:{n:'만능의 축복',who:'allr',gen:1,c:[160,161,162],dur:UCUT+2300,d0:UCUT+900,dt:60,col:'#ffe070',c2:'#fff8e0'},
 teddyhug:{n:'곰돌이 수호령',who:'teddy',gen:1,c:[163,164,165],dur:UCUT+2300,d0:UCUT+700,dt:60,col:'#ffd86a',c2:'#ffe8c8'},
 supplydrop:{n:'비상 보급',who:'pack',gen:1,c:[166,167,168],dur:UCUT+2300,d0:UCUT+700,dt:60,col:'#ffd070',c2:'#fff0c8'},
 holysmash:{n:'진 · 지면 강타',who:'crus',gen:1,c:[169,170,171],dur:UCUT+2300,d0:UCUT+900,dt:50,col:'#ffb040',c2:'#fff0d0'},
 sproutward:{n:'새싹의 수호',who:'sprout',gen:1,c:[172,173,174],dur:UCUT+2300,d0:UCUT+700,dt:60,col:'#d8ff70',c2:'#f4ffd8'},
 moonstrike:{n:'천벌의 달격',who:'moon',gen:1,c:[175,176,177],dur:UCUT+2300,d0:UCUT+900,dt:50,col:'#c8a8ff',c2:'#fff4d0'},
 crimsonwave:{n:'진홍 충격파',who:'crim',gen:1,c:[178,179,180],dur:UCUT+2300,d0:UCUT+900,dt:50,col:'#ff6a6a',c2:'#ffe0c0'},labinvent:{n:'발명품 투척 · 긴급 수리',who:'labd',gen:1,c:[184,185,186],dur:UCUT+2300,d0:UCUT+900,dt:50,col:'#c890ff',c2:'#f4e8ff'},
 aquaspear:{n:'청류 성창',who:'aqua',gen:1,c:[181,182,183],dur:UCUT+2300,d0:UCUT+900,dt:50,col:'#7ac8ff',c2:'#e0f4ff'},
 specialcheer:{n:'스페셜 응원!',who:'cheer',gen:1,c:[154,155,156],dur:UCUT+2300,d0:UCUT+1500,dt:50,col:'#ffd84a',c2:'#fff6c0'},
 lazynap:{n:'낮잠 시간',who:'lazy',gen:1,c:[157,158,159],dur:UCUT+2000,d0:UCUT+1200,dt:50,col:'#c8a0ff',c2:'#f4e8ff'},
 lazywake:{n:'아… 나중에…(진심)',who:'lazy',gen:1,c:[157,158,159],dur:UCUT+2300,d0:UCUT+1500,dt:50,col:'#d8b0ff',c2:'#fff'},
 shadowfinale:{n:'섀도우 피날레',who:'agent',gen:1,c:[151,152,153],dur:UCUT+2300,d0:UCUT+1900,dt:50,col:'#d070ff',c2:'#f4e0ff'},
 rainbowcanvas:{n:'무지개 캔버스',who:'shushu',gen:1,c:[148,149,150],dur:UCUT+2600,d0:UCUT+1800,dt:60,col:'#b8a8ff',c2:'#fff0fa'},
 summerwave:{n:'썸머 웨이브',who:'beach',gen:1,c:[145,146,147],dur:UCUT+2300,d0:UCUT+3050,dt:60,col:'#70d0ff',c2:'#f0faff'},
 fandance:{n:'화풍 부채 연무',who:'dancer',gen:1,c:[139,140,141],dur:UCUT+2300,d0:UCUT+1300,dt:60,col:'#ffb0d8',c2:'#fff0f6'},
 foxwind:{n:'여우풍신의 진',who:'spear',gen:1,c:[142,143,144],dur:UCUT+2300,d0:UCUT+1500,dt:60,col:'#80f0a0',c2:'#f0fff4'},
 sakurablessing:{n:'벚꽃 신령의 가호',who:'miko',gen:1,c:[136,137,138],dur:UCUT+2300,d0:UCUT+600,dt:60,col:'#ffb0d0',c2:'#fff0f6'},
 lilyoath:{n:'백합 검의 맹세',who:'knight3',gen:1,c:[133,134,135],dur:UCUT+2300,d0:UCUT+1300,dt:60,col:'#7aa8ff',c2:'#fff4c8'},
 foxfan:{n:'청월 · 여우불 부채',who:'gumiho',gen:1,c:[128,129,130],dur:UCUT+2600,d0:UCUT+1500,dt:60,col:'#a8a0ff',c2:'#f0eaff'},
 rapidshot:{n:'연속 사격',who:'fairy',gen:1,c:[124,125,126],dur:UCUT+2300,d0:UCUT+1400,dt:60,col:'#90f060',c2:'#f0ffd0'},
 shadowmark:{n:'암살의 표식',who:'assn',gen:1,c:[112,113,114],dur:UCUT+1900,d0:UCUT+500,dt:60,col:'#b050ff',c2:'#ecd0ff'},
 heartshot:{n:'하트 에이스 저격',who:'jeogyeok',gen:1,c:[96,97,98],dur:UCUT+1900,d0:UCUT+1900,dt:60,col:'#ff4a6a',c2:'#ffd0da'},
 angelbless:{n:'천사의 축복',who:'angel',gen:1,ally:1,c:[100,101,102],dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#ffe27a',c2:'#fffbe8'},
 spadeace:{n:'스페이드 에이스',who:'bluff',gen:1,c:[108,109,110,111],dur:UCUT+2600,d0:UCUT+700,dt:70,col:'#a898ff',c2:'#eae6ff'},
 goldmelody:{n:'황금 선율 협주곡',who:'seokju',gen:1,c:[104,105,106],dur:UCUT+2600,d0:UCUT+700,dt:70,col:'#ffd860',c2:'#fff4c8'},
 doccure:{n:'전체 치료',who:'doctor',gen:1,ally:1,c:[92,93,94],dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#a8ff6a',c2:'#f0ffe0'},
 kailcut:{n:'참격',who:'kail',gen:1,c:[89,90,91],dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#ffd060',c2:'#fff4c0'},
 dragonfist:{n:'용의 기세',who:'yong',gen:1,c:[76,79,78],dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#ffd040',c2:'#fff4c0'},
 raindrops:{n:'빗방울 세례',who:'bitdol',gen:1,c:[71,69,70],dur:UCUT+2300,d0:UCUT+880,dt:60,col:'#80c8ff',c2:'#e0f4ff'},
 pollyheal:{n:'위로의 꽃밭',who:'polly',gen:1,ally:1,c:[66,64,67],dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#b8f070',c2:'#f0ffe0'},
 rosebloom:{n:'만개하는 장미 정원',who:'rose',gen:1,c:[61,63,60],dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#ff6a8a',c2:'#ffe0e8'},
 groundpound:{n:'바닥 내려찍기',who:'grok',gen:1,c:[56,57,58],dur:UCUT+2300,d0:UCUT+880,dt:40,col:'#ffd060',c2:'#fff4c0'},
 chainx:{n:'사슬 처형진',who:'chain',dur:UCUT+2000,d0:UCUT+1000,dt:40,col:'#7a90ff',c2:'#dce4ff'},
 icefort:{n:'빙정 요새',who:'kokyo',dur:UCUT+2400,d0:UCUT+700,dt:40,col:'#a8d8ff',c2:'#f0f8ff'},
 crystalw:{n:'수정 방벽',who:'neko',dur:UCUT+2400,d0:UCUT+700,dt:40,col:'#a8c8ff',c2:'#eef4ff'},
 yinyang:{n:'음양 부적진',who:'talis',dur:UCUT+2300,d0:UCUT+1050,dt:60,col:'#b898ff',c2:'#ffe8a8'},
 rosebarr:{n:'가시 장미 난타',who:'bride',dur:UCUT+2300,d0:UCUT+250,dt:110,col:'#7aff7a',c2:'#ffffff'},
 vow:{n:'성역의 맹세',who:'noel',nocut:1,dur:2700,d0:900,dt:40,col:'#8aa8ff',c2:'#dce6ff'},
 kafheal:{n:'새벽꽃 성역',who:'kafne',dur:UCUT+2200,d0:UCUT+620,dt:50,col:'#9ae8c8',c2:'#ffffff'}};
['song','firestorm'].forEach(k=>{const o=SK[k];if(o&&o.f&&!o.__snd){const f0=o.f;o.f=(...z)=>{if(D)try{SFX.ult(k)}catch(e){}return f0(...z)};o.__snd=1}});
function ufxStart(k,u,t,ex){if(!D)return;try{SFX.ult(k)}catch(e){}{document.body.classList.add('ufxon');clearTimeout(window.__ufxT);const F_=UFX[k];window.__ufxT=setTimeout(()=>{const B=document.body.classList;B.remove('ufxon');B.add('ufxback');clearTimeout(window.__ufxB);window.__ufxB=setTimeout(()=>B.remove('ufxback'),700)},(F_?F_.dur:3000)-150)}let rs=7;const rnd=()=>(rs=(rs*9301+49297)%233280)/233280;
 D.ufx={k,at:performance.now(),uid:u.id,ux:u.x,uy:u.y,tx:t?t.x:u.x,ty:t?t.y:u.y,n:0,rnd,allies:onMap('a').filter(a=>a.hp>0&&cheb(a,u)<=6).map(a=>[a.x,a.y]),
  P:Array.from({length:60},()=>({a:rnd(),b:rnd(),c:rnd(),d:rnd()}))};if(ex)Object.assign(D.ufx,ex);if((D._cutAt&&performance.now()-D._cutAt<400)||document.body.classList.contains('c5on'))D.ufx.cont=1;document.body.classList.add('ulting')}
function uImg(x,k,cx,by,w,a,o={}){const im=o.full?GIMG('assets/u/'+k+'_full.png'+(FV[k]||'')):UFXI(k);if(!im.complete||!im.naturalWidth||a<=0)return;const h=w*im.naturalHeight/im.naturalWidth;x.save();x.globalAlpha=Math.max(0,Math.min(1,a));x.imageSmoothingEnabled=true;if(o.add)x.globalCompositeOperation='lighter';x.translate(cx,by-h*(o.ay??1)+h*(o.ay??1));if(o.rot)x.rotate(o.rot);if(o.flip)x.scale(-1,1);x.drawImage(im,-w/2,-h*(o.ay??1),w,h);x.restore()}
function uPose(x,k,cx,by,frac,a,o={}){const im=UFXI(k);if(!im.complete||!im.naturalWidth)return;const h=31/frac,w=h*im.naturalWidth/im.naturalHeight;uImg(x,k,cx,by,w,a,o)}
const uEase=t=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3);
function uShake(a){if(D)D.shake={at:performance.now(),amp:a}}
function glow(x,cx,cy,r,col,a){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,col.replace('A',(.9*a).toFixed(3)));g.addColorStop(1,col.replace('A','0'));x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.restore()}
function ufxCut(x,W,H,F,e,uid){if(e>UCUT)return;const s=Math.min(W,H)/700,inn=uEase(e/220),out=e>UCUT-200?uEase((e-(UCUT-200))/200):0,cy=H*.56,bh=H*.30;
 x.save();x.globalAlpha=1-out;
 // 대각선 띠
 const off=(1-inn)*W*1.2-out*W*1.2;x.translate(off,0);
 const gr=x.createLinearGradient(0,cy-bh/2,0,cy+bh/2);gr.addColorStop(0,F.col+'00');gr.addColorStop(.18,F.col+'cc');gr.addColorStop(.5,'#0c0814ee');gr.addColorStop(.82,F.col+'cc');gr.addColorStop(1,F.col+'00');
 x.fillStyle=gr;x.beginPath();x.moveTo(-W*.2,cy-bh/2+H*.06);x.lineTo(W*1.2,cy-bh/2-H*.06);x.lineTo(W*1.2,cy+bh/2-H*.06);x.lineTo(-W*.2,cy+bh/2+H*.06);x.fill();
 // 속도선
 x.strokeStyle='#ffffff';for(let i=0;i<22;i++){const yy=cy-bh*.45+((i*37)%100)/100*bh*.9,len=W*(.08+((i*13)%7)/30),xx=W-((e*1.8*(1+(i%5)/4)+i*173)%(W*1.4));x.globalAlpha=(1-out)*.35;x.lineWidth=(1+(i%3))*s;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+len,yy-len*.08);x.stroke()}
 x.restore();
 // 큰 일러스트(획득 이미지)에서 상반신을 떼어 띠 안에 표시
 const big=null; // 투명 배경 큰 일러스트(_full.png) 사용
 if(big&&big.complete&&big.naturalWidth){const IW=big.naturalWidth,IH=big.naturalHeight,sx=IW*.04,sy=IH*.12,sw=IW*.58,sh=IH*.52,bw=W*.62,bx=W*.38+(1-inn)*W*.6-out*W*.15+e*.015*s,top=cy-bh/2-H*.10,bot=cy+bh/2+H*.10,dh=bot-top,dw=dh*sw/sh;
  x.save();x.globalAlpha=1-out;x.beginPath();x.moveTo(bx,top+H*.035);x.lineTo(W*1.3,top-H*.02);x.lineTo(W*1.3,bot-H*.02);x.lineTo(bx-W*.06,bot+H*.035);x.closePath();x.clip();
  x.imageSmoothingEnabled=true;const ix=bx-W*.06+(bw+W*.06-dw)/2;x.drawImage(big,sx,sy,sw,sh,ix,top-H*.02,dw,dh+H*.06);
  const fg=x.createLinearGradient(bx-W*.06,0,bx+W*.12,0);fg.addColorStop(0,F.col+'ff');fg.addColorStop(1,F.col+'00');x.fillStyle=fg;x.globalAlpha=(1-out)*.55;x.fillRect(bx-W*.08,top-H*.05,W*.22,dh+H*.12);x.restore();
  x.save();x.globalAlpha=1-out;x.strokeStyle=F.col;x.lineWidth=4*s;x.beginPath();x.moveTo(bx,top+H*.035);x.lineTo(bx-W*.06,bot+H*.035);x.stroke();x.strokeStyle='#fff';x.lineWidth=1.5*s;x.stroke();x.restore()}
 else{const cu=D&&D.units.find(z=>z.id===(uid||(D.ufx&&D.ufx.uid))),wk=cu&&cu.m&&cu.m.uq===F.who?uqK(cu.m):F.who,im=GIMG('assets/u/'+wk+'_full.png'+(FV[wk]||''));if(im.complete&&im.naturalWidth){const h=H*.86,w=h*im.naturalWidth/im.naturalHeight,px=W*.68+(1-inn)*W*.5-out*W*.15+e*.02*s,py=wk===F.who?cy+bh/2+H*.05-h:H*.02;
  x.save();x.globalAlpha=(1-out)*.5;x.filter='brightness(0) blur(2px)';x.drawImage(im,px-w/2+10*s,py+8*s,w,h);x.restore();
  x.save();x.globalAlpha=1-out;x.imageSmoothingEnabled=true;x.drawImage(im,px-w/2,py,w,h);x.restore()}}
 // 이름
 x.save();x.globalAlpha=(1-out)*uEase((e-120)/200);x.textAlign='left';const tx=W*.08+(1-uEase((e-100)/260))*-W*.2;
 x.font=`900 ${Math.round(46*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.lineWidth=8*s;x.strokeStyle='#0a0610';x.strokeText(F.n,tx,cy+12*s);const tg=x.createLinearGradient(0,cy-30*s,0,cy+14*s);tg.addColorStop(0,'#ffffff');tg.addColorStop(1,F.col);x.fillStyle=tg;x.fillText(F.n,tx,cy+12*s);
 const u=D&&D.units.find(z=>z.id===(uid||(D.ufx&&D.ufx.uid)));x.font=`700 ${Math.round(18*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.lineWidth=4*s;const nm=u?u.name+(UNIQ[u.m&&u.m.uq]?'  ·  '+UNIQ[u.m.uq].title:''):'';x.strokeText(nm,tx+4*s,cy-36*s);x.fillStyle=F.c2==='#2a0a10'?'#ffc8cc':F.c2;x.fillText(nm,tx+4*s,cy-36*s);x.restore()}
function vowDraw(x,g,t,fade,T,ux,uy){const P=g.P,R=T*4.1*uEase(t/500);
 // 성역 바닥 진
 x.save();x.translate(ux,uy-4);x.scale(1,.5);x.globalCompositeOperation='lighter';x.globalAlpha=fade*.85;
 const gr=x.createRadialGradient(0,0,0,0,0,R);gr.addColorStop(0,'rgba(120,160,255,.35)');gr.addColorStop(.85,'rgba(90,130,255,.12)');gr.addColorStop(1,'rgba(255,220,140,.45)');x.fillStyle=gr;x.beginPath();x.arc(0,0,R,0,7);x.fill();
 x.strokeStyle='#ffe2a0';x.lineWidth=3;x.beginPath();x.arc(0,0,R,0,7);x.stroke();x.strokeStyle='#a8c4ff';x.lineWidth=2;x.beginPath();x.arc(0,0,R*.86,0,7);x.stroke();x.beginPath();x.arc(0,0,R*.42,0,7);x.stroke();
 x.save();x.rotate(t/1600);for(let i=0;i<24;i++){x.rotate(6.283/24);x.fillStyle=i%3?'#a8c4ff':'#ffe2a0';x.fillRect(R*.88,-2,R*.08,4)}x.restore();
 x.save();x.rotate(-t/2200);x.strokeStyle='#ffe2a0';x.lineWidth=2;for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.beginPath();x.moveTo(R*.42,0);x.lineTo(R*.86,0);x.stroke();x.beginPath();x.moveTo(R*.62,-R*.08);x.lineTo(R*.62,R*.08);x.stroke()}x.restore();
 x.restore();
 // 가장자리 빛기둥
 for(let i=0;i<8;i++){const st=250+i*70,p=(t-st)/900;if(p<0||p>1)continue;const an=i/8*6.283+.2,px=ux+Math.cos(an)*R,py=uy-4+Math.sin(an)*R*.5,h=T*3.2*uEase(p*3);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*(1-p);const lg=x.createLinearGradient(0,py-h,0,py);lg.addColorStop(0,'rgba(180,210,255,0)');lg.addColorStop(1,'rgba(220,235,255,.95)');x.fillStyle=lg;x.fillRect(px-T*.18,py-h,T*.36,h);x.restore()}
 // 도발 사슬
 (g.foes||[]).forEach(([fx,fy],i)=>{const st=550+i*60,p=(t-st)/350;if(p<0)return;const ex=fx*T+16,ey=fy*T+14,sx=ux,sy=uy-T*.7,q=Math.min(1,p),hx=sx+(ex-sx)*q,hy=sy+(ey-sy)*q,a=fade*(t>2000?Math.max(0,1-(t-2000)/400):1);
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=a;x.lineCap='round';x.strokeStyle='#5a7aff';x.lineWidth=6;x.beginPath();x.moveTo(sx,sy);x.lineTo(hx,hy);x.stroke();x.strokeStyle='#dce8ff';x.lineWidth=2;x.setLineDash([7,6]);x.lineDashOffset=t/25;x.stroke();x.setLineDash([]);x.restore();
  if(p>=1){const z=t-st-350,b=Math.max(0,1-z/250);x.save();x.globalAlpha=a;x.textAlign='center';x.font='900 16px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.lineWidth=4;x.strokeStyle='#2a0a0a';x.strokeText('!',ex,ey-T*.65-b*8);x.fillStyle='#ff6a4a';x.fillText('!',ex,ey-T*.65-b*8);x.restore();
   if(z>250){const ic={complete:ICI.st_armBreak!=null};if(ic.complete){const s2=Math.min(1,(z-250)/200);x.save();x.globalAlpha=a;x.imageSmoothingEnabled=true;icoDraw(x,'st_armBreak',ex+T*.25,ey-T*.95,18*s2,18*s2);x.restore()}}}});
 // 아군 보호막
 g.allies.forEach(([ax,ay],i)=>{const st=850+i*60,p=(t-st)/400;if(p<=0)return;const cx=ax*T+16,cy=ay*T+12,r=T*.82*uEase(p);x.save();x.globalAlpha=fade*Math.min(1,p);
  x.beginPath();for(let k=0;k<6;k++){const an=k/6*6.283+Math.PI/6;x.lineTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r)}x.closePath();const hg=x.createRadialGradient(cx,cy,r*.2,cx,cy,r);hg.addColorStop(0,'rgba(120,160,255,.08)');hg.addColorStop(1,'rgba(150,190,255,.45)');x.fillStyle=hg;x.fill();x.strokeStyle='rgba(220,235,255,.9)';x.lineWidth=1.6;x.stroke();
  if(p<1.3){x.globalCompositeOperation='lighter';x.globalAlpha=fade*(1-p/1.3);x.lineWidth=3;x.strokeStyle='#ffe2a0';x.stroke()}x.restore()});
 // 십자 섬광
 if(t>1150&&t<1650){const z=(t-1150)/500;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*(1-z);const L=T*(2+z*3);let lg=x.createLinearGradient(ux-L,0,ux+L,0);lg.addColorStop(0,'rgba(255,240,200,0)');lg.addColorStop(.5,'rgba(255,250,230,1)');lg.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=lg;x.fillRect(ux-L,uy-T*1.15,L*2,6);lg=x.createLinearGradient(0,uy-T*1.2-L,0,uy-T*1.2+L);lg.addColorStop(0,'rgba(255,240,200,0)');lg.addColorStop(.5,'rgba(255,250,230,1)');lg.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=lg;x.fillRect(ux-3,uy-T*1.2-L,6,L*2);x.restore();if(!g.fb){g.fb=1;uShake(3)}}
 // 블화 본인 포즈
 const pose=t<480?'noel_raise':t<1500?(Math.floor(t/160)%2?'noel_b1':'noel_b2'):'noel_sh';glow(x,ux,uy-T*.9,T*2.4,'rgba(150,180,255,A)',fade*.6);uPose(x,pose,ux,uy+3,{noel_raise:.95,noel_sh:.95,noel_b1:.8,noel_b2:.75}[pose],fade)}

function chainDraw(x,g,t,fade,T,ux,uy){const P=g.P;
 glow(x,ux,uy-T*.7,T*2.6,'rgba(90,120,255,A)',fade*.5);
 // 사슬
 (g.foes||[]).forEach(([fx,fy],i)=>{const st=280+i*50,p=(t-st)/260;if(p<0)return;const ex=fx*T+16,ey=fy*T+14,sx=ux,sy=uy-T*.6,q=Math.min(1,uEase(p)),hx=sx+(ex-sx)*q,hy=sy+(ey-sy)*q,a=fade*(t>1500?Math.max(0,1-(t-1500)/300):1);if(a<=0)return;
  const L=Math.hypot(hx-sx,hy-sy),an=Math.atan2(hy-sy,hx-sx),sag=Math.sin(Math.min(1,p)*Math.PI)*T*.4*(t<900?1:0);
  x.save();x.globalAlpha=a;x.translate(sx,sy);x.rotate(an);for(let d=0;d<L;d+=7){const yy=Math.sin(d/L*Math.PI)*sag;x.strokeStyle=(d/7)%2?'#8aa0ff':'#d8e0ff';x.lineWidth=2.2;x.beginPath();x.ellipse(d,yy,4,2.2,(d/7)%2?0:Math.PI/2,0,7);x.stroke()}x.restore();
  if(p>=1){const z=t-st-260;if(z<220){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*(1-z/220);x.strokeStyle='#c8d4ff';x.lineWidth=3;x.beginPath();x.arc(ex,ey,6+z/220*18,0,7);x.stroke();x.restore()}
   if(t>1000&&t<1500){const z2=(t-1000-i*40)/380;if(z2>0&&z2<1){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*(1-z2);x.lineCap='round';const a0=P[i].a*6+.3;x.strokeStyle='#5a78ff';x.lineWidth=9*(1-z2)+2;x.beginPath();x.arc(ex,ey,T*(.7+z2*.5),a0,a0+2.4*uEase(z2*2));x.stroke();x.strokeStyle='#f0f4ff';x.lineWidth=3*(1-z2)+.5;x.stroke();x.restore()}}}});
 if(t>1000&&!g.fb){g.fb=1;uShake(4.5)}
 const pose=t<350?'ch_a3':t<950?'ch_u1':t<1600?'ch_u4':'ch_a1';uPose(x,pose,ux,uy+3,{ch_a3:.75,ch_u1:.55,ch_u4:.6,ch_a1:.8}[pose],fade,{flip:g.tx<g.ux&&pose!=='ch_u4'})}
function iceDraw(x,g,t,fade,T,ux,uy){const P=g.P,R=T*3.6*uEase(t/450);
 // 얼음 바닥 진
 x.save();x.translate(ux,uy-4);x.scale(1,.5);x.globalCompositeOperation='lighter';x.globalAlpha=fade*.8;const gr=x.createRadialGradient(0,0,0,0,0,R);gr.addColorStop(0,'rgba(170,210,255,.4)');gr.addColorStop(1,'rgba(120,170,255,.1)');x.fillStyle=gr;x.beginPath();x.arc(0,0,R,0,7);x.fill();
 x.strokeStyle='#d8ecff';x.lineWidth=2.5;x.beginPath();for(let i=0;i<=6;i++){const a=i/6*6.283+t/3000;x.lineTo(Math.cos(a)*R,Math.sin(a)*R)}x.stroke();x.lineWidth=1.5;x.beginPath();for(let i=0;i<=6;i++){const a=i/6*6.283-t/2400+.52;x.lineTo(Math.cos(a)*R*.62,Math.sin(a)*R*.62)}x.stroke();
 for(let i=0;i<6;i++){const a=i/6*6.283+t/3000;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*R,Math.sin(a)*R);x.stroke()}x.restore();
 // 얼음 결정 솟구침 (테두리)
 for(let i=0;i<12;i++){const st=200+i*35,p=(t-st)/350;if(p<0)continue;const an=i/12*6.283+P[i].a*.3,px=ux+Math.cos(an)*R*.95,py=uy-4+Math.sin(an)*R*.48,h=T*(.6+P[i].b*.7)*uEase(p),a=fade*(t>2000?Math.max(0,1-(t-2000)/400):1);
  x.save();x.globalAlpha=a*.9;x.beginPath();x.moveTo(px-T*.14,py);x.lineTo(px,py-h);x.lineTo(px+T*.14,py);x.closePath();const lg=x.createLinearGradient(px,py-h,px,py);lg.addColorStop(0,'#ffffff');lg.addColorStop(1,'rgba(120,170,255,.6)');x.fillStyle=lg;x.fill();x.strokeStyle='#e8f4ff';x.lineWidth=1;x.stroke();x.restore()}
 // 적에게 서리
 (g.foes||[]).forEach(([fx,fy],i)=>{const st=650+i*40,p=(t-st)/300;if(p<0)return;const ex=fx*T+16,ey=fy*T+16,q=Math.min(1,p),hx=ux+(ex-ux)*q,hy=uy-T*.5+(ey-(uy-T*.5))*q;
  if(p<1){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade;x.strokeStyle='#bfe0ff';x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(hx-(ex-ux)*.08,hy-(ey-uy)*.08);x.lineTo(hx,hy);x.stroke();x.restore()}
  else{const z=(t-st-300)/1100;if(z<1){x.save();x.globalAlpha=fade*Math.min(1,(1-z)*2)*.85;for(let j=0;j<5;j++){const a=j/5*6.283+P[i].b,r=T*.42;x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+Math.cos(a)*r,ey+Math.sin(a)*r*.7-T*.15);x.lineTo(ex+Math.cos(a+.35)*r*.5,ey+Math.sin(a+.35)*r*.35);x.closePath();x.fillStyle='rgba(200,230,255,.75)';x.fill();x.strokeStyle='#ffffff';x.lineWidth=1;x.stroke()}x.restore()}}});
 if(t>650&&!g.fb){g.fb=1;uShake(3)}
 // 아군 얼음 방패
 g.allies.forEach(([ax,ay],i)=>{const st=950+i*60,p=(t-st)/380;if(p<=0)return;const cx=ax*T+16,cy=ay*T+12,r=T*.8*uEase(p);x.save();x.globalAlpha=fade*Math.min(1,p);x.beginPath();for(let k=0;k<6;k++){const an=k/6*6.283;x.lineTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r)}x.closePath();const hg=x.createRadialGradient(cx,cy,r*.2,cx,cy,r);hg.addColorStop(0,'rgba(200,230,255,.1)');hg.addColorStop(1,'rgba(170,215,255,.55)');x.fillStyle=hg;x.fill();x.strokeStyle='rgba(240,250,255,.95)';x.lineWidth=1.5;x.stroke();x.restore()});
 glow(x,ux,uy-T*.8,T*2.4,'rgba(170,210,255,A)',fade*.55);
 const pose=t<500?'kk_c1':t<900?'kk_c3':(Math.floor(t/220)%2?'kk_cage':'kk_cage2');uPose(x,pose,ux,uy+3,{kk_c1:.7,kk_c3:.6,kk_cage:.55,kk_cage2:.55}[pose],fade)}

