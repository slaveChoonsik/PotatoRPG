/* ===================== 연세탈모의원 「원장」 패턴 다시 짜기 (2026-12-25 사용자) =====================
   사용자: "연출이 싸 보이고 밋밋함" → 피하기 중심으로, 2막 「수술실 소등」은 뺌.
   - 전부 끊을 수 없는 예고(stop:'no'). 바닥 예고를 보고 비켜 서는 패턴만 씀. 동료 AI는 예고 칸을 알아서 피함(inTele 이 D.warn.t 를 봄).
   - 2026-12-25 사용자 「우리는 저렇게 못 피함」 → 표적·시간을 넉넉하게: 1막 침은 발밑 1칸, 2막 침은 십자 5칸·3턴, 스캔·회전 레이저 둘째 단계도 2턴, 패턴 간격 4턴/3턴, 피해 조금 낮춤.
   - 1막(원장, 3턴마다): 모발 이식 침 → 레이저 제모 → 두피 스캔 순서로 돌아감.
       · 모발 이식 침: 파티원마다 발밑에 십자 표적, 2턴 뒤 그 자리에 침이 꽂힘 (흩어져서 피하기)
       · 레이저 제모: 파티원 한 명을 지나는 가로·세로 줄, 2턴 뒤 레이저
       · 두피 스캔: 원장 둘레 바둑판 한쪽 색 → 터진 뒤 곧바로 나머지 색 1턴 (칸을 옮겨 디디기)
   - 2막(가발 탈락, 2턴마다): 회전 레이저(원장에서 + 모양 → 이어서 × 모양) · 레이저 두 줄 · 넓은 두피 스캔 · 3×3 이식 침. 졸개는 5턴마다(살아 있는 졸개 2마리까지).
   - 링거대·모발 이식 끊기·반사광·소등은 안 씀(17c BPAT.hboss 를 이 파일이 덮어씀). 그림은 전부 캔버스(clDraw/clFxDraw). */
{
const CLC={needle:'255,92,160',laser:'255,58,96',scan:'80,225,255',spin:'255,86,210'};
const clAl=()=>onMap('a').filter(a=>a.hp>0);
const clUniq=t=>{const s=new Set,o=[];for(const c of t){const k=c[0]+','+c[1];if(!s.has(k)&&dWalk(c[0],c[1])){s.add(k);o.push(c)}}return o};
function clFx(o){(D.clfx=D.clfx||[]).push(Object.assign({at:performance.now()},o))}
function clHit(u,t,m,nm){const L=bHitList(u,t);if(L.length)withB(u,9,0,2,()=>{log(`${u.name}: ${nm}!`);for(const a of L)hit(u,a,m)});else dlog(`${nm}을(를) 피했어요!`,'ok');return L.length}
function clFirst(u,k,line,hint){D.clSeen=D.clSeen||{};if(D.clSeen[k])return;D.clSeen[k]=1;if(hint)setTimeout(()=>{if(D)bHint('💡 '+hint)},line?1400:200);if(line)bSay(u,line,250)}
/* 가로·세로 한 줄(원장 가운데에서 R칸 안) → 칸 목록과 그리기용 끝점 */
function clRow(u,y,R){const [cx]=bCen(u),t=[];for(let x=Math.max(0,Math.floor(cx-R));x<=Math.min(D.W-1,Math.ceil(cx+R));x++)if(dWalk(x,y))t.push([x,y]);return t.length?{t,s:[t[0][0],y,t[t.length-1][0],y]}:null}
function clCol(u,x,R){const [,cy]=bCen(u),t=[];for(let y=Math.max(0,Math.floor(cy-R));y<=Math.min(D.H-1,Math.ceil(cy+R));y++)if(dWalk(x,y))t.push([x,y]);return t.length?{t,s:[x,t[0][1],x,t[t.length-1][1]]}:null}
/* 원장 몸에서 뻗는 빛줄기(크기 B면 B줄 굵기) — dirs: [[dx,dy],…] */
function clRays(u,dirs,n){const B=u.big||1,t=[],segs=[];for(const [dx,dy] of dirs){const starts=[];
  if(dx&&dy){starts.push([dx>0?u.x+B-1:u.x,dy>0?u.y+B-1:u.y])}else if(dx){for(let i=0;i<B;i++)starts.push([dx>0?u.x+B-1:u.x,u.y+i])}else{for(let i=0;i<B;i++)starts.push([u.x+i,dy>0?u.y+B-1:u.y])}
  for(const [sx,sy] of starts){let X=sx,Y=sy,last=null;for(let i=0;i<n;i++){X+=dx;Y+=dy;if(X<0||Y<0||X>=D.W||Y>=D.H)break;if(dWalk(X,Y)){t.push([X,Y]);last=[X,Y]}}if(last)segs.push([sx+dx*.5,sy+dy*.5,last[0],last[1]])}}
 return{t:clUniq(t),segs}}
const CLPAT={
 needle(u,act){const A=clAl();if(!A.length)return false;const marks=A.map(a=>[a.x,a.y]),t=[];
  for(const [x,y] of marks){if(act>=2){for(const [i,j] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])t.push([x+i,y+j])}else t.push([x,y])}
  clFirst(u,'needle','모발 이식 들어감. 가만히 있으셈.','발밑의 분홍 표적 칸에 2턴 뒤 침이 꽂혀요 · 한 칸만 비켜 서면 돼요');
  dlog(`${u.name}이(가) 이식 침을 겨눠요! ${act>=2?3:2}턴 뒤 분홍 표적 자리에 꽂혀요 · 끊을 수 없어요`,'red');
  return bWarn(u,{k:'cl_needle',cl:'needle',nm:'모발 이식 침',stop:'no',cd:act>=2?3:2,t:clUniq(t),marks,res(u,W){clHit(u,W.t,.8,'모발 이식 침');clFx({k:'needle',marks:W.marks,big:act>=2});SFX.play('boom');D.shake={at:performance.now(),amp:4}}})},
 laser(u,act){const A=clAl().filter(a=>cheb(a,u)<=9);if(!A.length)return false;const R=9,picks=[...A].sort(()=>Math.random()-.5).slice(0,act>=2?2:1);let t=[],segs=[],aims=[];
  for(const a of picks){for(const L of [clRow(u,a.y,R),clCol(u,a.x,R)])if(L){t=t.concat(L.t);segs.push(L.s)}aims.push([a.x,a.y])}if(!t.length)return false;
  clFirst(u,'laser','털 한 올도 남기지 않음. 레이저 제모 들어감.','붉은 줄 위에 서 있으면 2턴 뒤 레이저에 맞아요 · 줄에서 벗어나세요');
  dlog(`${u.name}이(가) 레이저를 조준해요! 2턴 뒤 붉은 ${segs.length}줄에 레이저 · 끊을 수 없어요`,'red');
  return bWarn(u,{k:'cl_laser',cl:'laser',nm:'레이저 제모',stop:'no',cd:2,t:clUniq(t),segs,aims,res(u,W){clHit(u,W.t,.9,'레이저 제모');clFx({k:'laser',segs:W.segs,u:u.id});SFX.play('boom');D.shake={at:performance.now(),amp:5}}})},
 scan(u,act){const [cx,cy]=bCen(u),B=u.big||1,h=(B-1)/2,R=act>=2?5:4,p=Math.random()<.5?0:1,C=[[],[]];
  for(let x=Math.floor(cx-R-h);x<=Math.ceil(cx+R+h);x++)for(let y=Math.floor(cy-R-h);y<=Math.ceil(cy+R+h);y++){const d=Math.max(Math.abs(x-cx),Math.abs(y-cy))-h;if(d<.5||d>R+.01||!dWalk(x,y))continue;C[(x+y)&1].push([x,y])}
  if(!C[0].length||!C[1].length)return false;
  clFirst(u,'scan','두피 상태 스캔해 드림. 움직이면 다시 찍음.','파란 바둑판이 터진 뒤 바로 나머지 칸이 터져요 · 한 번 터진 칸으로 옮겨 디디세요');
  dlog(`${u.name}이(가) 두피 스캔을 시작해요! 파란 칸이 2턴 뒤 → 이어서 나머지 칸이 2턴 뒤 · 끊을 수 없어요`,'red');
  const two=(u,W)=>{clHit(u,W.t,.7,'두피 스캔');clFx({k:'scan',t:W.t});SFX.play('boom');D.shake={at:performance.now(),amp:3};
   if(!W.second&&u.hp>0&&u.on){bWarn(u,{k:'cl_scan',cl:'scan',nm:'두피 스캔 2',stop:'no',cd:2,t:C[1-p],second:1,res:two});dlog('스캔이 반대 칸으로 옮겨 가요! 2턴 뒤 터져요 · 방금 터진 칸으로 옮기세요','red')}};
  return bWarn(u,{k:'cl_scan',cl:'scan',nm:'두피 스캔',stop:'no',cd:2,t:C[p],res:two})},
 spin(u,act){const P=clRays(u,[[1,0],[-1,0],[0,1],[0,-1]],9);if(!P.t.length)return false;
  clFirst(u,'spin','가발 날아간 김에 풀코스로 해 드림.','원장 몸에서 + 모양 빛줄기 → 바로 × 모양이 이어져요 · 대각선과 줄 사이 칸으로 피하세요');
  dlog(`${u.name}의 머리가 빛나요! 3턴 뒤 + 모양 레이저 → 이어서 2턴 뒤 × 모양 · 끊을 수 없어요`,'red');
  const two=(u,W)=>{clHit(u,W.t,1,'회전 레이저');clFx({k:'laser',segs:W.segs,u:u.id,from:1});SFX.play('boom');D.shake={at:performance.now(),amp:6};
   if(!W.second&&u.hp>0&&u.on){const Q=clRays(u,[[1,1],[-1,1],[1,-1],[-1,-1]],8);if(Q.t.length){bWarn(u,{k:'cl_spin',cl:'spin',nm:'회전 레이저 2',stop:'no',cd:2,t:Q.t,segs:Q.segs,second:1,res:two});dlog('빛줄기가 돌아가요! 2턴 뒤 × 모양 · 원장과 같은 줄로 들어오면 안전','red')}}};
  return bWarn(u,{k:'cl_spin',cl:'spin',nm:'회전 레이저',stop:'no',cd:3,t:P.t,segs:P.segs,res:two})}};
const CLORD={1:['needle','laser','scan'],2:['spin','laser','scan','needle']};
BPAT.hboss={cd:[4,3],
 init(u){u.marks=[];u.clI=0},
 tick(b){if(b.type==='hboss2'&&b.act!==2){b.act=2;b.lastW=D.turn;b.clI=0;for(const z of D.units)if(z.bobj===b.id)z.on=false;D.visOv=0;D.bst2={babyT:D.turn+5};
   phaseFx(b,'2막 · 풀코스 시술');dlog('2막 「풀코스 시술」 · 패턴이 더 빨라지고, 원장 몸에서 빛줄기가 뻗어요','red')}
  if(b.act===2){const s=D.bst2||(D.bst2={babyT:D.turn+5});if(D.turn>=s.babyT){s.babyT=D.turn+5;if(D.units.filter(z=>z.on&&z.hp>0&&z.type==='hbaby').length<2){const f=bSpawn('hbaby',b.x+(Math.random()<.5?-2:(b.big||1)+1),b.y+1);if(f)dlog('원장이 간호 졸개를 불렀어요','red')}}}},
 start(u){const act=u.type==='hboss2'?2:1,L=CLORD[act];for(let i=0;i<L.length;i++){const k=L[(u.clI||0)%L.length];u.clI=(u.clI||0)+1;let ok=false;try{ok=CLPAT[k](u,act)}catch(e){console.error('clinic',k,e)}if(ok)return true}return false}};
BPAT.hboss2=BPAT.hboss;

/* ----- 예고 그리기 (바닥에 은은한 칸 + 패턴마다 빛 그림) ----- */
function clBase(x,T,W,rgb,now,a0){const S=new Set(W.t.map(([a,b])=>a+','+b)),pul=.5+.5*Math.sin(now/150);x.beginPath();for(const [X,Y] of W.t)x.rect(X*T,Y*T,T,T);x.fillStyle=`rgba(${rgb},${a0+.06*pul})`;x.fill();
 x.beginPath();for(const [X,Y] of W.t){const L=X*T,Tp=Y*T;if(!S.has((X-1)+','+Y)){x.moveTo(L,Tp);x.lineTo(L,Tp+T)}if(!S.has((X+1)+','+Y)){x.moveTo(L+T,Tp);x.lineTo(L+T,Tp+T)}if(!S.has(X+','+(Y-1))){x.moveTo(L,Tp);x.lineTo(L+T,Tp)}if(!S.has(X+','+(Y+1))){x.moveTo(L,Tp+T);x.lineTo(L+T,Tp+T)}}
 x.lineCap='round';x.strokeStyle=`rgba(${rgb},${.45+.3*pul})`;x.lineWidth=1.6;x.stroke()}
function clBadge(x,cx,cy,n,rgb){x.save();x.fillStyle='rgba(16,6,14,.82)';x.beginPath();x.arc(cx,cy,11,0,7);x.fill();x.strokeStyle=`rgb(${rgb})`;x.lineWidth=2;x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`900 14px ${BFONT}`;x.fillText(n,cx,cy+1);x.restore()}
function clBeam(x,T,seg,rgb,now,w,warn){const [a,b,c,d]=seg,X0=a*T+T/2,Y0=b*T+T/2,X1=c*T+T/2,Y1=d*T+T/2;x.save();x.globalCompositeOperation='lighter';x.lineCap='round';
 if(warn){const fl=.55+.45*Math.sin(now/45+a*3+b);x.strokeStyle=`rgba(${rgb},${.3*fl})`;x.lineWidth=T*.85;x.beginPath();x.moveTo(X0,Y0);x.lineTo(X1,Y1);x.stroke();
  x.strokeStyle=`rgba(255,${200+40*fl|0},230,${.75+.25*fl})`;x.lineWidth=2.4;x.setLineDash([T*.35,T*.22]);x.lineDashOffset=-now/22;x.beginPath();x.moveTo(X0,Y0);x.lineTo(X1,Y1);x.stroke();x.setLineDash([]);
  /* 끝점 불꽃 */for(const [px,py] of [[X0,Y0],[X1,Y1]]){const g=x.createRadialGradient(px,py,0,px,py,T*.45);g.addColorStop(0,`rgba(255,255,255,${.7*fl})`);g.addColorStop(.4,`rgba(${rgb},${.5*fl})`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.beginPath();x.arc(px,py,T*.45,0,7);x.fill()}}
 else{x.strokeStyle=`rgba(${rgb},${.45*w})`;x.lineWidth=T*(.4+.9*w);x.beginPath();x.moveTo(X0,Y0);x.lineTo(X1,Y1);x.stroke();x.strokeStyle=`rgba(255,240,250,${.95*w})`;x.lineWidth=T*.22*w+1;x.beginPath();x.moveTo(X0,Y0);x.lineTo(X1,Y1);x.stroke()}
 x.restore()}
function clReticle(x,cx,cy,r,rgb,now,k){x.save();x.translate(cx,cy);x.rotate(now/600);x.strokeStyle=`rgba(${rgb},.95)`;x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();x.arc(0,0,r,i*Math.PI/2+.25,i*Math.PI/2+Math.PI/2-.25);x.stroke()}
 x.rotate(-now/300);x.lineWidth=1.5;for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.beginPath();x.moveTo(r*.45,0);x.lineTo(r*.85,0);x.stroke()}x.restore();
 x.save();const rr=r*(.35+.5*k);x.strokeStyle=`rgba(255,255,255,${.5+.4*Math.sin(now/90)})`;x.lineWidth=1.5;x.beginPath();x.arc(cx,cy,rr,0,7);x.stroke();
 const g=x.createRadialGradient(cx,cy,0,cx,cy,r*.4);g.addColorStop(0,`rgba(${rgb},.55)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.beginPath();x.arc(cx,cy,r*.4,0,7);x.fill();x.restore()}
function clDraw(x,T,now,W){const rgb=CLC[W.cl]||'255,80,120';x.save();
 if(W.cl==='needle'){clBase(x,T,W,rgb,now,.16);const k=W.cd>1?1:.35;for(const [mx,my] of W.marks){const cx=mx*T+T/2,cy=my*T+T/2;
   /* 떨어질 침 그림자 */const sh=.5+.5*Math.sin(now/120);x.fillStyle=`rgba(30,0,20,${.25+.15*sh})`;x.beginPath();x.ellipse(cx,cy+T*.18,T*(.18+.14*(1-k)),T*(.08+.06*(1-k)),0,0,7);x.fill();
   clReticle(x,cx,cy,T*(W.marks&&W.t.length>W.marks.length*2?1.05:.75),rgb,now,k)}
  clBadge(x,W.marks[0][0]*T+T/2,W.marks[0][1]*T-T*.55,W.cd,rgb)}
 else if(W.cl==='laser'||W.cl==='spin'){clBase(x,T,W,rgb,now,.14);for(const s of W.segs)clBeam(x,T,s,rgb,now,1,true);
  if(W.cl==='spin'){const b=D.units.find(z=>z.id===W.u);if(b){const [vx,vy]=vpos(b),B=b.big||1,cx=(vx+B/2)*T,cy=(vy+B/2)*T-T*.4,r=T*(1.2+.25*Math.sin(now/80));x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(.35,`rgba(${rgb},.35)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.restore();clBadge(x,cx,cy-T*.9,W.cd,rgb)}}
  else{for(const [ax,ay] of (W.aims||[]))clReticle(x,ax*T+T/2,ay*T+T/2,T*.7,rgb,now,W.cd>1?1:.35);const a=(W.aims||[])[0];if(a)clBadge(x,a[0]*T+T/2,a[1]*T-T*.55,W.cd,rgb)}}
 else if(W.cl==='scan'){clBase(x,T,W,rgb,now,.2);let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;for(const [X,Y] of W.t){x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
  x.save();x.beginPath();for(const [X,Y] of W.t)x.rect(X*T+2,Y*T+2,T-4,T-4);x.clip();
  /* 칸 안 홀로그램 격자 */x.strokeStyle=`rgba(${rgb},.35)`;x.lineWidth=1;x.beginPath();for(let X=x0*T;X<=(x1+1)*T;X+=T/4){x.moveTo(X,y0*T);x.lineTo(X,(y1+1)*T)}for(let Y=y0*T;Y<=(y1+1)*T;Y+=T/4){x.moveTo(x0*T,Y);x.lineTo((x1+1)*T,Y)}x.stroke();
  /* 위아래로 훑는 스캔 줄 */const H=(y1-y0+1)*T,sy=y0*T+((now/7)%(H*2)>H?H*2-(now/7)%(H*2):(now/7)%(H*2));x.globalCompositeOperation='lighter';const g=x.createLinearGradient(0,sy-T,0,sy+T);g.addColorStop(0,`rgba(${rgb},0)`);g.addColorStop(.5,`rgba(220,255,255,.8)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(x0*T,sy-T,(x1-x0+1)*T,T*2);x.restore();
  const b=D.units.find(z=>z.id===W.u);if(b){const [vx,vy]=vpos(b),B=b.big||1;clBadge(x,(vx+B/2)*T,vy*T-T*.9,W.cd,rgb)}}
 x.restore()}
{const _w=bWarnDraw;bWarnDraw=function(x,T,now,W){if(!W||!W.cl)return _w.apply(this,arguments);try{clDraw(x,T,now,W)}catch(e){console.error(e);return _w.apply(this,arguments)}}}

/* ----- 터질 때 연출 (0.55초) ----- */
function clFxDraw(x,T,now){if(!D||!D.clfx||!D.clfx.length)return;D.clfx=D.clfx.filter(f=>now-f.at<650);for(const f of D.clfx){const e=(now-f.at)/550,w=Math.max(0,1-e);x.save();
 if(f.k==='laser'){const rgb=CLC.laser;for(const s of f.segs)clBeam(x,T,s,f.from?CLC.spin:rgb,now,w,false)}
 else if(f.k==='needle'){x.globalCompositeOperation='lighter';for(const [mx,my] of f.marks){const cx=mx*T+T/2,cy=my*T+T/2,d=Math.min(1,e*3);
   /* 위에서 꽂히는 침 */x.strokeStyle=`rgba(255,240,250,${w})`;x.lineWidth=3;x.beginPath();x.moveTo(cx,cy-T*3*(1-d)-T*.9);x.lineTo(cx,cy-T*3*(1-d));x.stroke();
   if(d>=1){const r=T*(.3+1.6*(e-.33))*(f.big?1.4:1);x.strokeStyle=`rgba(${CLC.needle},${w})`;x.lineWidth=3*w+1;x.beginPath();x.arc(cx,cy,Math.max(1,r),0,7);x.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;x.fillStyle=`rgba(255,220,240,${w})`;x.beginPath();x.arc(cx+Math.cos(a)*r*.9,cy+Math.sin(a)*r*.6,2,0,7);x.fill()}}}}
 else if(f.k==='scan'){x.globalCompositeOperation='lighter';x.fillStyle=`rgba(${CLC.scan},${.55*w})`;for(const [X,Y] of f.t)x.fillRect(X*T+1,Y*T+1,T-2,T-2);x.fillStyle=`rgba(230,255,255,${.8*w})`;for(const [X,Y] of f.t)if((X*7+Y*3)%4===0){x.beginPath();x.arc(X*T+T/2,Y*T+T/2-e*T*.6,2.2,0,7);x.fill()}}
 x.restore()}}
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{clFxDraw(x,T,now)}catch(e){}return r}}
}
