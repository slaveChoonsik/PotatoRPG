/* ===================== 여우 신사 9층 「여우신」 리마스터 (2026-12-31 사용자 설계안 「백색 구미호 여우신」·이펙트 9장) =====================
   17e 의 BPAT.kboss(꼬리 자르기·도리이·유혹·그림자)를 덮어씀. 설계안의 초 단위 시간은 턴으로 옮김. 전부 끊기 불가(피하는 패턴), 외형은 바뀌지 않음.
   1막 신수의 경고(100~70%)   : 여우불 → 발톱 → 봉인부
   2막 황금 신륜의 개방(~35%) : 구미의 울음 → 여우불 → 천륜의 심판 → 발톱 → 봉인부
   3막 천호의 마지막 신탁     : 천년의 환영 → 여우불 → 봉인부 → 천륜의 심판 → 천호강림(→ 3턴 탈진). 천호강림은 3막 첫 바퀴 확정, 그 뒤 두 바퀴에 한 번.
   막이 바뀌는 건 하던 기술이 끝난 다음(진행 중 기술은 끊지 않음).
   ① 신령의 여우불: 1턴 모음(꼬리 끝 여우불 6개) → 두 개씩 세 번(0.3초 간격) 리더가 있던 쪽으로. 방향은 모을 때 정해짐 → 옆으로 비키면 됨.
   ② 신수의 발톱: 3칸 안에 동료가 있을 때만. 1턴 앞발에 빛 → 앞 부채꼴 3칸 베기 → 1턴 빈틈(받는 피해 ×1.3).
   ③ 신령의 봉인부: 리더·동료 자리(서로 3칸 넘게 떨어진 곳) 3곳에 부적 → 2턴 뒤 3×3 봉인 폭발.
   ④ 구미의 울음: 2턴 울부짖음 → 안쪽 고리(1.5~3.5칸) → 다음 턴 바깥 고리(3.5~5.5칸). 고리마다 끊긴 틈(80°)이 있고 둘째 틈은 조금 돌아감.
   ⑤ 천륜의 심판: 2턴 신륜 → 여섯 방향 황금 광선 → 30° 돌아간 둘째 광선 1턴 예고 → 발사.
   ⑥ 천년의 환영: 본체가 흐려지고 리더 둘레 세 곳에 반투명 환영 → 2턴 동안 눈이 차례로 빛남 → 리더가 있던 자리로 한 줄씩 0.5초 간격 돌진 → 다음 차례에 진짜가 발톱.
   ⑦ 천호강림(실시간): 5초 동안 하늘에서 빛이 내려오고 기둥이 쏟아짐 → 맵 전체 폭발, 투기장 가운데 금빛 원(3×3)만 안전 → 3턴 탈진(그로기, 받는 피해 ×1.5).
   수치·대사는 Claude 제안·임시. 그림 assets/boss/kb_fx01~09.webp (tools/kboss/fx.py), 본체 28zx-kboss.js. */
const KBF={1:8,2:4,3:8,4:4,5:6,6:6,7:4,8:6,9:6};
const KBM={fire:.8,claw:2,seal:1.4,howl:1.3,judge:1.5,illu:1.2,pillar:1.4,burst:2.6};
const KBORD={1:['fire','claw','seal'],2:['howl','fire','judge','claw','seal'],3:['illu','fire','seal','judge','descend']};
const KBCD={1:3,2:2,3:2},KBNM={1:'신수의 경고',2:'황금 신륜의 개방',3:'천호의 마지막 신탁'};
const kbIm=i=>{const im=GIMG('assets/boss/kb_fx0'+i+'.webp?v=1');return im.complete&&im.naturalWidth?im:null};
const kbAl=()=>onMap('a').filter(a=>a.hp>0);
const kbLead=()=>D.chief&&D.chief.on&&D.chief.hp>0?D.chief:D.lead;
const kbAct=(u,L,dt=120)=>{u.kbA={at:performance.now(),L,dt}};
const kbFx=f=>{(D.kbfx=D.kbfx||[]).push(f)};
/* 그림 한 칸 그리기: ay = 칸 안에서 (cx,cy)에 오는 높이 비율(바닥 그림은 원판 가운데) */
function kbS(x,i,fr,cx,cy,w,o={}){const im=kbIm(i);if(!im)return false;const fw=im.width/KBF[i],fh=im.height,h=w*fh/fw;x.save();if(o.a!=null)x.globalAlpha*=Math.max(0,Math.min(1,o.a));if(o.add)x.globalCompositeOperation='lighter';
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.translate(cx,cy);if(o.r)x.rotate(o.r);x.scale(o.sx||1,o.sy||1);x.drawImage(im,Math.max(0,Math.min(KBF[i]-1,fr|0))*fw,0,fw,fh,-w/2,-h*(o.ay==null?.5:o.ay),w,h);x.restore();return true}
function kbSeen(u,k,hint,line,f){D.kbSeen=D.kbSeen||{};if(D.kbSeen[k])return;D.kbSeen[k]=1;if(line)kbSay(u,line,f);if(hint)setTimeout(()=>{if(D)bHint('💡 '+hint)},line?1300:150)}
/* 대사 얼굴: 0 차분 · 1 윙크 · 2 화남 · 3 지침 */
function kbSay(u,t,f=0,ms=250){const o=BFACE.kboss;BFACE.kboss='assets/fox/kboss_f'+f+'.png?v=1';bSay(u,t,ms);setTimeout(()=>{BFACE.kboss=o},ms+80)}
function kbRay(cx,cy,a,r0,len){const t=[],S=new Set;for(let s=r0;s<=r0+len;s+=.45){const X=Math.round(cx+Math.cos(a)*s),Y=Math.round(cy+Math.sin(a)*s);if(!dWalk(X,Y))break;const k=X+','+Y;if(!S.has(k)){S.add(k);t.push([X,Y])}}return t}
const kbUniq=t=>{const S=new Set,o=[];for(const c of t){const k=c+'';if(!S.has(k)){S.add(k);o.push(c)}}return o};
const kbSq=(X,Y,r=1)=>{const t=[];for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)if(dWalk(X+i,Y+j))t.push([X+i,Y+j]);return t};

/* ===== ① 신령의 여우불 ===== */
const KBO={n:9,cs:42,gap:300,off:[[-9,24],[-24,9],[-9,24]]};
function kbFire(u){const L=kbLead();if(!L)return false;const [cx,cy]=bCen(u),a0=Math.atan2(L.y-cy,L.x-cx);bFaceTo(u,L);
 const R=KBO.off.map(w=>w.map(d=>a0+d*Math.PI/180)),t=kbUniq(R.flat().flatMap(a=>kbRay(cx,cy,a,1.4,KBO.n)));
 kbSeen(u,'fire','여우불 방향은 지금 정해졌어요 · 옆으로 한두 칸 비켜 서세요','신령의 불이여, 길을 밝혀라.');
 dlog(`${u.name}의 꼬리 끝에 여우불 6개가 피어나요! 다음 턴 두 개씩 세 번 날아와요`,'red');kbAct(u,[18,19],200);
 return bWarn(u,{k:'kb_fire',kb:'fire',nm:'신령의 여우불',stop:'no',cd:1,t,R,at:performance.now(),res(u,W){const [cx,cy]=bCen(u);kbAct(u,[19,20,20,19,19,18],160);
   W.R.forEach((wv,k)=>{const W0=D;setTimeout(()=>{if(D===W0)SFX.play('fire')},k*KBO.gap);for(const a of wv)kbOrb(u,cx+Math.cos(a)*1.4,cy+Math.sin(a)*1.4,a,k*KBO.gap)});u.lastW=D.turn}})}
function kbOrb(u,x0,y0,a,dl0){const o={x0,y0,dx:Math.cos(a),dy:Math.sin(a),t:performance.now()+dl0,a};const al=kbAl();let hitA=null,k=0;
 for(;k<=KBO.n;k++){const px=x0+o.dx*k,py=y0+o.dy*k;if(k>0&&!dWalk(Math.round(px),Math.round(py)))break;hitA=al.find(z=>Math.abs(z.x-px)<.6&&Math.abs(z.y-py)<.6);if(hitA)break}
 o.end=Math.min(k,KBO.n);(D.kbo=D.kbo||[]).push(o);const dl=dl0+o.end*KBO.cs;kbFx({k:'orbx',x:x0+o.dx*o.end,y:y0+o.dy*o.end,a,at:o.t+o.end*KBO.cs,dur:360});
 if(hitA){const W=D;sgHit(u,[[hitA.x,hitA.y]],KBM.fire,'신령의 여우불',()=>dl);setTimeout(()=>{if(D===W)SFX.play('boom')},dl)}}

/* ===== ② 신수의 발톱 ===== */
function kbNear(u,r=3){return kbAl().filter(a=>cheb(a,u)<=r)}
function kbClaw(u,nm){const N=kbNear(u);if(!N.length)return false;const a=N.sort((p,q)=>cheb(p,u)-cheb(q,u))[0],fi=bFaceTo(u,a),t=bFan(u,fi,3,1);if(!t.length)return false;
 kbSeen(u,'claw','앞발이 빛나는 동안 정면에서 옆으로 비키세요 · 벤 뒤 1턴 빈틈','가까이 온 용기는 칭찬하마.');
 dlog(`${u.name}이(가) 앞발에 분홍빛을 모아요! 다음 턴 앞쪽 부채꼴을 할퀴어요`,'red');kbAct(u,[12,13],220);
 return bWarn(u,{k:'kb_claw',kb:'claw',nm:nm||'신수의 발톱',stop:'no',cd:1,t,fi,res(u,W){kbAct(u,[14,15,15,16,17],90);kbFx({k:'slash',u:u.id,fi:W.fi,at:performance.now()+70,dur:480});SFX.play('slash');{const W0=D;setTimeout(()=>{if(D===W0)SFX.play('heavy')},150)}
   sgHit(u,W.t,KBM.claw,'신수의 발톱',()=>150);if(!D)return;kbRest(u,1)}})}
function kbRest(u,n){u.kbRest=D.turn+n+1;u.lastW=D.turn+n;dpop(u.id,'빈틈!','crit');dlog(`${u.name}이(가) 자세를 가다듬어요 · ${n}턴 동안 받는 피해가 늘어요`,'gold')}

/* ===== ③ 신령의 봉인부 ===== */
function kbSeal(u){const L=kbLead();if(!L)return false;const C=[[L.x,L.y]],far=(X,Y)=>C.every(([x,y])=>Math.max(Math.abs(x-X),Math.abs(y-Y))>=3);
 for(const a of kbAl().filter(a=>a!==L).sort(()=>Math.random()-.5)){if(C.length>=3)break;if(far(a.x,a.y))C.push([a.x,a.y])}
 for(let tr=0;tr<40&&C.length<3;tr++){const r=3+Math.random()*2,b=Math.random()*7,X=Math.round(L.x+Math.cos(b)*r),Y=Math.round(L.y+Math.sin(b)*r);if(dWalk(X,Y)&&far(X,Y))C.push([X,Y])}
 const t=kbUniq(C.flatMap(([x,y])=>kbSq(x,y)));
 kbSeen(u,'seal','부적이 꽂힌 원(3×3) 밖으로 걸어 나가면 돼요','봉인의 부적이여, 내려앉아라.');
 dlog(`${u.name}의 신륜 둘레 부적 ${C.length}장이 빛나요! 2턴 뒤 봉인 원이 터져요`,'red');kbAct(u,[18,19,19],200);SFX.play('warn');
 return bWarn(u,{k:'kb_seal',kb:'seal',nm:'신령의 봉인부',stop:'no',cd:2,t,C,at:performance.now(),res(u,W){const now=performance.now();kbAct(u,[20,19,18],160);for(const [x,y] of W.C)kbFx({k:'sealx',x,y,at:now,dur:900});
   sgHit(u,W.t,KBM.seal,'신령의 봉인부',()=>160);if(!D)return;SFX.play('boom');D.shake={at:now,amp:6};u.lastW=D.turn}})}

/* ===== ④ 구미의 울음 ===== */
function kbRing(u,r0,r1,g){const gw=40*Math.PI/180;return sgCells(u,(d,a)=>{if(d<r0||d>r1)return false;let df=Math.abs(((a-g)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI);return df>gw})}
function kbHowl(u){const L=kbLead();if(!L)return false;const [cx,cy]=bCen(u),g=Math.atan2(L.y-cy,L.x-cx)+(Math.random()<.5?1:-1)*(.6+Math.random()*.8),t=kbRing(u,1.5,3.5,g);if(!t.length)return false;
 kbSeen(u,'howl','고리의 끊긴 틈(분홍 칸이 없는 쪽)으로 들어가 서세요 · 둘째 고리는 틈이 조금 돌아가요','들어라, 아홉 꼬리의 울음을.');
 dlog(`${u.name}이(가) 하늘을 향해 울부짖어요! 2턴 뒤 끊긴 고리 모양 충격파가 두 번 퍼져요`,'red');SFX.play('warn');
 return bWarn(u,{k:'kb_howl',kb:'howl',nm:'구미의 울음',stop:'no',cd:2,t,g,r:[1.5,3.5],at:performance.now(),res(u,W){kbHowlGo(u,W,1)}})}
function kbHowlGo(u,W,n){const [cx,cy]=bCen(u),now=performance.now();kbAct(u,[20,20,19],180);kbFx({k:'ring',x:cx,y:cy,g:W.g,r:W.r[1],at:now,dur:700});SFX.play('roar');D.shake={at:now,amp:5};
 sgHit(u,W.t,KBM.howl,'구미의 울음',()=>200);if(!D)return;
 if(n===1){const g2=W.g+(Math.random()<.5?1:-1)*.75,t=kbRing(u,3.5,5.5,g2);if(t.length){bWarn(u,{k:'kb_howl2',kb:'howl',nm:'구미의 울음 · 둘째',stop:'no',cd:1,t,g:g2,r:[3.5,5.5],at:now,res(u,W){kbHowlGo(u,W,2)}});return}}
 u.lastW=D.turn}

/* ===== ⑤ 천륜의 심판 ===== */
function kbBeams(u,a0){const [cx,cy]=bCen(u),R=[0,1,2,3,4,5].map(i=>a0+i*Math.PI/3);return{R,t:kbUniq(R.flatMap(a=>kbRay(cx,cy,a,1.3,11)))}}
function kbJudge(u){const L=kbLead();if(!L)return false;const [cx,cy]=bCen(u),a0=Math.atan2(L.y-cy,L.x-cx)+Math.PI/6,B=kbBeams(u,a0);
 kbSeen(u,'judge','바닥의 금빛 선 위를 피해 광선 사이에 서세요 · 둘째 광선은 30° 돌아가요','천륜이 너희를 심판하리라.',2);
 dlog(`${u.name}의 황금 신륜이 커지며 회전해요! 2턴 뒤 여섯 방향으로 광선이 나가요`,'red');SFX.play('warn');
 return bWarn(u,{k:'kb_judge',kb:'judge',nm:'천륜의 심판',stop:'no',cd:2,t:B.t,R:B.R,at:performance.now(),res(u,W){kbJudgeGo(u,W,1)}})}
function kbJudgeGo(u,W,n){const now=performance.now();kbAct(u,[20,20,20,19],180);kbFx({k:'beam',u:u.id,R:W.R,at:now,dur:650});SFX.play('boom');D.shake={at:now,amp:4};
 sgHit(u,W.t,KBM.judge,'천륜의 심판',()=>120);if(!D)return;
 if(n===1){const B=kbBeams(u,W.R[0]+Math.PI/6);bWarn(u,{k:'kb_judge2',kb:'judge',nm:'천륜의 심판 · 둘째',stop:'no',cd:1,t:B.t,R:B.R,at:now,res(u,W){kbJudgeGo(u,W,2)}});return}
 u.lastW=D.turn}

/* ===== ⑥ 천년의 환영 ===== */
function kbIllu(u){const L=kbLead();if(!L)return false;const b0=Math.random()*7,G=[];
 for(let i=0;i<3;i++){let p=null;for(let tr=0;tr<12&&!p;tr++){const a=b0+i*2.094+(tr?(Math.random()-.5)*.8:0),r=4.5-tr*.15,X=Math.round(L.x+Math.cos(a)*r),Y=Math.round(L.y+Math.sin(a)*r);if(dWalk(X,Y))p=[X,Y]}if(p)G.push(p)}
 if(!G.length)return false;const tx=L.x,ty=L.y,D3=G.map(([gx,gy])=>{const a=Math.atan2(ty-gy,tx-gx);return{x:gx,y:gy,a,t:kbRay(gx,gy,a,0,Math.hypot(tx-gx,ty-gy)+3)}});
 kbSeen(u,'illu','금빛 눈이 빛나는 순서대로 환영이 지금 리더 자리로 돌진해요 · 선 밖으로 비키세요','천 년의 그림자가 너희를 쫓는다.',1);
 dlog(`${u.name}이(가) 분홍 연기 속으로 흐려지고 환영 ${G.length}개가 나타났어요! 2턴 뒤 차례로 돌진해요`,'red');SFX.play('warn');u.kbGhost=1;
 return bWarn(u,{k:'kb_illu',kb:'illu',nm:'천년의 환영',stop:'no',cd:2,t:kbUniq(D3.flatMap(g=>g.t)),G:D3,at:performance.now(),res(u,W){const now=performance.now();
   W.G.forEach((g,i)=>{kbFx({k:'dash',g,at:now+i*500,dur:300});sgHit(u,g.t,KBM.illu,'천년의 환영',()=>i*500+150);const W0=D;setTimeout(()=>{if(D===W0)SFX.play('slash')},i*500+60)});
   if(!D)return;const W0=D;setTimeout(()=>{if(D===W0){u.kbGhost=0;for(const g of W.G)kbFx({k:'puff',x:g.x+Math.cos(g.a)*(g.t.length-1),y:g.y+Math.sin(g.a)*(g.t.length-1),at:performance.now(),dur:600})}},W.G.length*500+200);
   u.kbNext='claw';u.lastW=D.turn-KBCD[3]+1}})}

/* ===== ⑦ 천호강림 (2026-12-31 사용자 「맵 전체 공격 · 가운데 안전지대 · 턴 말고 초 단위 · 위에서 떨어지는 느낌」) =====
   실시간(28z-cafegame 의 sggBegin 틀): 턴이 멈추고 리더만 걸어 다님, 동료는 발자국을 따라옴. 여우신은 무적·공격 안 함.
   KBDS 초 동안 하늘에서 거대한 빛이 내려오고 황금 기둥이 사방에 쏟아짐 → 떨어지는 순간 맵 전체 폭발, 금빛 원(안전지대, 투기장 가운데) 안만 무사.
   원 가까이(KBPULL칸)까지 온 동료는 마지막에 뛰어듦. 끝나면 3턴 탈진. */
const KBDS=5000,KBSR=1.5,KBPULL=2;
function kbSafeCells(cx,cy){const t=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(Math.hypot(i,j)<=KBSR+.01)t.push([cx+i,cy+j]);return t}
function kbSafeSpot(u){const L=kbLead();if(!L)return null;const [bx,by]=bCen(u);let sx=0,sy=0,n=0;
 for(let X=Math.floor(bx-10);X<=bx+10;X++)for(let Y=Math.floor(by-10);Y<=by+10;Y++)if(Math.hypot(X-bx,Y-by)<=10&&dWalk(X,Y)){sx+=X;sy+=Y;n++}
 const ax=n?sx/n:L.x,ay=n?sy/n:L.y;let best=null;
 for(let X=Math.floor(ax-9);X<=ax+9;X++)for(let Y=Math.floor(ay-9);Y<=ay+9;Y++){if(Math.hypot(X+.5-bx-.5,Y+.5-by-.5)<3.4)continue;if(!kbSafeCells(X,Y).every(([x,y])=>dWalk(x,y)))continue;
  const d=sggDist([L.x,L.y],[X,Y],new Set);if(d==null||d>11||d<2)continue;const sc=Math.hypot(X-ax,Y-ay)+Math.max(0,d-8)*.6;if(!best||sc<best.sc)best={X,Y,sc}}
 return best&&[best.X,best.Y]}
function kbDescend(u){const S=kbSafeSpot(u);if(!S)return false;D.kbSeen=D.kbSeen||{};D.kbSeen.desc=1;u.kbDesc=(u.kbDesc||0)+1;
 dlog(`${u.name}이(가) 아홉 꼬리를 모두 펼쳐요! 하늘에서 천호가 내려와요 · ${KBDS/1000}초 안에 가운데 금빛 원으로 들어가세요 · 그동안 여우신은 무적`,'red');
 const safe=kbSafeCells(S[0],S[1]);
 return sggBegin(u,{k:'kbdesc',ext:1,S,safe,tip:'금빛 원 안으로!',rain:0,
  tick(G){const left=KBDS-G.t,s=Math.ceil(left/1000);if(s!==G.sec&&s>0){G.sec=s;SFX.play(s<=3?'warn':'ui')}
   if(G.t-G.rain>110){G.rain=G.t;const L=D.lead;for(let k=0;k<2;k++){const X=L.x+Math.round((Math.random()-.5)*20),Y=L.y+Math.round((Math.random()-.5)*12);if(dWalk(X,Y)&&!G.safe.some(([x,y])=>x===X&&y===Y))kbFx({k:'rain',x:X,y:Y,at:performance.now(),dur:650})}}
   if(left<=0)kbDescBoom(G)}},'천호강림. 하늘의 뜻을 받아라.')}
function kbDescBoom(G){const b=G.b,S=G.safe,inS=(x,y)=>S.some(([a,c])=>a===x&&c===y);
 /* 원 가까이 온 동료는 뛰어듦 */for(const a of onMap('a')){if(inS(a.x,a.y)||a===D.lead)continue;if(Math.max(Math.abs(a.x-G.S[0]),Math.abs(a.y-G.S[1]))>KBSR+KBPULL)continue;const q=S.find(([x,y])=>!occAt(x,y));if(q){const fc=a.face;stepUnit(a,q[0],q[1]);a.face=fc}}
 const V=onMap('a').filter(a=>!inS(a.x,a.y)),[cx,cy]=bCen(b),now=performance.now();sggEnd(G);if(!D)return;
 kbFx({k:'burst',x:cx,y:cy,at:now,dur:1400,big:1});D.kbFlash=now;for(let i=0;i<16;i++){const an=i*2.39,r=2+((i*.618)%1)*8,X=Math.round(cx+Math.cos(an)*r),Y=Math.round(cy+Math.sin(an)*r*.7);if(dWalk(X,Y)&&!inS(X,Y))kbFx({k:'pillarx',x:X,y:Y,at:now+i*25,dur:900})}
 SFX.play('boom');SFX.play('boom');D.shake={at:now,amp:14};
 if(V.length){sgHit(b,V.map(a=>[a.x,a.y]),KBM.burst,'천호강림',()=>120);dlog(`${V.length}명이 천호강림에 휩쓸렸어요!`,'red')}else{dlog('모두 금빛 원 안에서 버텼어요!','ok');SFX.play('heal')}
 if(!D)return;b.down=3;b.brk=0;b.lastW=D.turn+3;dpop(b.id,'탈진!','crit');dlog(`${b.name}이(가) 힘을 다 써서 쓰러졌어요! 3턴 동안 공격 기회 · 받는 피해 ×1.5`,'gold');
 {const W0=D;setTimeout(()=>{if(D===W0)kbSay(b,'…이 정도는 인정해 주마.',3,100)},1600)}if(V.length)sggSettle(600);hud();draw()}
/* 그리기: 바닥(위험·안전지대) */
function kbDescFloor(x,T,now,G){const p=G.st==='run'?Math.min(1,G.t/KBDS):0,L=D.lead,inS=(X,Y)=>G.safe.some(([a,c])=>a===X&&c===Y);if(!G.dz||G.dzAt!==L.x+','+L.y){G.dzAt=L.x+','+L.y;G.dz=[];for(let X=L.x-16;X<=L.x+16;X++)for(let Y=L.y-10;Y<=L.y+10;Y++)if(dWalk(X,Y)&&!inS(X,Y))G.dz.push([X,Y])}
 alBase(x,T,G.dz,now,.16+.18*p,p>.6);alBase(x,T,G.safe,now,.5,false,'255,214,90');
 {const sx=(G.S[0]+.5)*T,sy=(G.S[1]+.5)*T;kbS(x,3,4,sx,sy,T*(2*KBSR+1)*1.35,{ay:.5});x.save();x.globalCompositeOperation='lighter';x.strokeStyle=`rgba(255,226,120,${.7+.3*Math.sin(now/120)})`;x.lineWidth=T*.14;x.beginPath();x.ellipse(sx,sy,T*(KBSR+.6),T*(KBSR+.6)*.62,0,0,7);x.stroke();x.restore()}alBadge(x,(G.S[0]+.5)*T,(G.S[1]+.5)*T-T*2.1,Math.max(0,Math.ceil((KBDS-(G.st==='run'?G.t:0))/1000)))}
/* 위: 하늘에서 내려오는 빛 */
function kbDescTop(x,T,now,G){const b=G.b;if(!b)return;const p=G.st==='run'?Math.min(1,G.t/KBDS):0,[cx,cy]=bCen(b),X=kbCx(cx)*T,Y0=kbCx(cy)*T,y=Y0-T*3-T*12*Math.pow(1-p,1.6),w=T*(2.2+2.8*p);
 x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y0,1,X,Y0,T*(2+6*p));g.addColorStop(0,`rgba(255,220,120,${.25+.35*p})`);g.addColorStop(1,'rgba(255,120,180,0)');x.fillStyle=g;x.beginPath();x.ellipse(X,Y0,T*(2+6*p),T*(1+3*p),0,0,7);x.fill();
 x.strokeStyle=`rgba(255,235,160,${.25+.4*p})`;x.lineWidth=T*(.3+.9*p);x.beginPath();x.moveTo(X,y);x.lineTo(X,Y0);x.stroke();x.restore();
 kbS(x,6,3+Math.floor(now/150)%2,X,y-w*.2,w*1.2,{a:.8});kbS(x,9,1,X,y,w,{a:.9})}
/* 화면 글자 */
function kbDescHud(x,cv,G){const now=performance.now(),W=cv.width,H=cv.height,s=Math.min(W,H)/720;x.save();x.setTransform(1,0,0,1,0,0);x.textAlign='center';x.textBaseline='middle';
 const txt=(t,X,Y,px,c)=>{x.font=`900 ${Math.round(px)}px ${BFONT}`;x.lineJoin='round';x.lineWidth=px*.28;x.strokeStyle='#4a0c28';x.strokeText(t,X,Y);x.fillStyle=c;x.fillText(t,X,Y)};
 const p=G.st==='run'?G.t/KBDS:0;x.fillStyle=`rgba(255,200,90,${.06+.14*p})`;x.fillRect(0,0,W,H);
 if(G.st!=='intro'){txt(G.tip,W/2,H*.2,28*s*(1+.04*Math.sin(now/90)),'#fff2a8');if(G.st==='run'){const left=Math.max(0,(KBDS-G.t)/1000),hot=left<=2;txt(left.toFixed(1),W/2,H*.29,(hot?58:46)*s*(hot?1+.1*Math.sin(now/60):1),hot?'#ff6a7a':'#ffffff')}}
 x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
{const _s=bossScreen;bossScreen=function(x,cv){_s.apply(this,arguments);if(!D)return;try{const G=D.sgg;if(G&&G.k==='kbdesc')kbDescHud(x,cv,G);if(D.kbFlash){const e=(performance.now()-D.kbFlash)/700;if(e>=1)D.kbFlash=0;else{x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle=`rgba(255,250,235,${.85*(1-e)})`;x.fillRect(0,0,cv.width,cv.height);x.restore()}}}catch(e){console.error(e)}}}

/* ===== 막·순서 ===== */
function kbActChk(u){if(D.warn&&D.warn.u===u.id)return;const r=u.hp/u.maxhp,n=r<=.35?3:r<=.7?2:1;if(n<=(u.act||1))return;u.act=n;u.kbI=0;u.kbCyc=0;
 D.kbPh={n,at:performance.now()};dlog(`${n}막 「${KBNM[n]}」`,'gold');
 if(n===2)kbSay(u,'황금 신륜이여, 열려라.',0,200);else kbSay(u,'이것이 천호의 마지막 신탁이다.',2,200)}
function kbGo(u,k){try{return k==='fire'?kbFire(u):k==='claw'?kbClaw(u):k==='seal'?kbSeal(u):k==='howl'?kbHowl(u):k==='judge'?kbJudge(u):k==='illu'?kbIllu(u):k==='descend'?kbDescend(u):false}catch(e){console.error('kboss',k,e);if(D&&D.warn&&D.warn.u===u.id)D.warn=null;return false}}
BPAT.kboss={cd:[3,2,2],cdf:u=>KBCD[u.act||1],
 init(u){u.marks=[.7,.35];u.kbI=0;u.kbCyc=0;u.lastW=D.turn-1;D.kbo=[];D.kbfx=[];D.lb=D.lb||{};setTimeout(()=>{if(D)kbSay(u,'천 년을 지켜 온 신사다. 함부로 발을 들이지 마라.',0,100)},2600)},
 tick(b){kbActChk(b);if(D.kbo&&D.kbo.length){const now=performance.now();D.kbo=D.kbo.filter(o=>now<o.t+o.end*KBO.cs+80)}},
 start(u){if(u.kbRest>D.turn)return false;kbActChk(u);
  if(u.kbNext){const k=u.kbNext;u.kbNext=null;if(kbClaw(u,'환영 · 진짜의 발톱'))return true}
  const L=KBORD[u.act||1];for(let i=0;i<L.length;i++){const k=L[(u.kbI||0)%L.length];u.kbI=(u.kbI||0)+1;if((u.kbI-1)%L.length===L.length-1)u.kbCyc=(u.kbCyc||0)+1;
   if(k==='descend'&&u.kbDesc&&!(u.kbCyc%2))continue;if(kbGo(u,k))return true}
  return false},
 info(b){return b.down>0?'탈진! 받는 피해 ×1.5':''}};
/* 빈틈 동안 쉼 · 피해 ×1.3 · 환영 중 본체는 반투명 */
{const _t=bossTurn;bossTurn=function(u){if(u&&u.type==='kboss'&&D&&u.kbRest>D.turn&&!(D.warn&&D.warn.u===u.id)&&!(u.down>0)){dpop(u.id,'후…','skill');return true}return _t.apply(this,arguments)}}
{const _d=bossDmg;bossDmg=function(u,t,v,cr){v=_d.apply(this,arguments);if(t&&t.type==='kboss'&&D&&t.kbRest>D.turn&&v>0)v*=1.3;return v}}
{const _w=bossWin;bossWin=function(u){if(u&&u.type==='kboss'&&D){D.kbo=[];D.kbfx=[]}return _w.apply(this,arguments)}}
{const _bd=bigDraw;bigDraw=function(x,u,T,now){if(!u||u.type!=='kboss'||!u.kbGhost)return _bd.apply(this,arguments);x.save();x.globalAlpha=.28+.06*Math.sin(now/160);try{return _bd.apply(this,arguments)}finally{x.restore()}}}
/* 예고 중 동작 */
{const P0=EN.kboss.pose;EN.kboss.pose=function(u,now){const z=u.kbA;if(z){const k=Math.floor((now-z.at)/z.dt);if(k<z.L.length)return z.L[k];u.kbA=null}
 if(D&&D.sgg&&D.sgg.k==='kbdesc'&&D.sgg.b===u)return 18+Math.min(2,Math.floor((D.sgg.t||0)/400))%3;
 if(u.down>0)return 22+Math.floor(now/400)%2;if(u.kbRest>D.turn)return now%1000<500?17:0;
 const W=D&&D.warn&&D.warn.u===u.id?D.warn:null;if(W&&W.kb){if(W.kb==='claw')return 12+Math.floor(now/260)%2;if(W.kb==='fire')return 18+Math.floor(now/240)%2;return 18+Math.min(2,Math.floor((now-(W.at||now))/300))}
 return P0.call(this,u,now)}}

/* ===================== 그리기 ===================== */
const kbCx=c=>(c+.5);
/* 바닥(유닛 아래): 위험 칸 · 봉인 원 · 기둥 원 · 고리 · 광선 길 · 돌진 길 */
function kbFloor(x,T,now){if(D.sgg&&D.sgg.k==='kbdesc')kbDescFloor(x,T,now,D.sgg);const W=D.warn;if(W&&W.kb){const b=D.units.find(z=>z.id===W.u),urg=W.cd<=1;
  if(W.kb==='seal'){alBase(x,T,W.t,now,.22,urg);const e=now-W.at;for(const [X,Y] of W.C){const fr=W.cd>=2?(e<500?4:5):6+Math.floor(now/160)%2;kbS(x,3,fr,(X+.5)*T,(Y+.5)*T,T*3.4,{ay:.5})}}
  else if(W.kb==='pillar'){alBase(x,T,W.t,now,.24,true);for(const [X,Y] of W.C)kbS(x,8,0,(X+.5)*T,(Y+.5)*T,T*3.2,{ay:.74,a:.75+.25*Math.sin(now/90)})}
  else if(W.kb==='burst'||W.kb==='howl'||W.kb==='claw'){alBase(x,T,W.t,now,W.kb==='burst'?.3:.24,urg)}
  else if(W.kb==='judge'||W.kb==='fire'||W.kb==='illu'){alBase(x,T,W.t,now,.14,urg,W.kb==='judge'?'255,200,60':'255,60,150');
   if(b&&W.R&&W.kb!=='illu'){const [cx,cy]=bCen(b),ox=kbCx(cx)*T,oy=kbCx(cy)*T;x.save();x.setLineDash([T*.32,T*.2]);x.lineDashOffset=-now/40;x.lineWidth=T*.18;x.lineCap='round';
    for(const a of (W.kb==='fire'?W.R.flat():W.R)){const r0=1.3,r1=W.kb==='fire'?KBO.n+1.4:12,g=x.createLinearGradient(ox,oy,ox+Math.cos(a)*T*r1,oy+Math.sin(a)*T*r1);const c=W.kb==='judge'?'255,214,90':'220,120,255';g.addColorStop(0,`rgba(${c},.9)`);g.addColorStop(1,`rgba(${c},0)`);x.strokeStyle=g;x.beginPath();x.moveTo(ox+Math.cos(a)*T*r0,oy+Math.sin(a)*T*r0);x.lineTo(ox+Math.cos(a)*T*r1,oy+Math.sin(a)*T*r1);x.stroke()}x.restore()}}
  if(W.kb==='howl'&&b){const [cx,cy]=bCen(b),R=W.r[1];x.save();x.translate(kbCx(cx)*T,kbCx(cy)*T);x.rotate(W.g);const im=kbIm(5);if(im){const fw=im.width/6,fh=im.height,w=2*R*T*1.25;kbS(x,5,3,0,0,w,{sy:fw/fh*.92,a:.35+.25*Math.sin(now/(urg?80:180))})}x.restore()}}
 /* 바닥에 남는 터짐 */
 for(const f of D.kbfx||[]){const e=(now-f.at)/f.dur;if(e<0||e>=1)continue;
  if(f.k==='ring'){x.save();x.translate(kbCx(f.x)*T,kbCx(f.y)*T);x.rotate(f.g);const im=kbIm(5);if(im){const fw=im.width/6,fh=im.height,w=2*f.r*T*1.25*(.55+.5*e);kbS(x,5,2+Math.floor(e*4),0,0,w,{sy:fw/fh*.92})}x.restore()}}}
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{if(D&&D.units&&D.units.some(u=>u.type==='kboss'))kbFloor(x,T,now)}catch(e){console.error(e)}return r}}
{const _w=bWarnDraw;bWarnDraw=function(x,T,now,W){if(!W||!W.kb)return _w.apply(this,arguments)}}
/* 위(유닛 위): 날아가는 여우불 · 신륜 · 광선 · 환영 · 기둥 · 폭발 · 예고 숫자 */
function kbTop(x,T,now){const W=D.warn,b=D.units.find(z=>z.type==='kboss'&&z.on&&z.hp>0);if(D.sgg&&D.sgg.k==='kbdesc')kbDescTop(x,T,now,D.sgg);
 if(W&&W.kb&&b){const [cx,cy]=bCen(b),X=kbCx(cx)*T,Y=kbCx(cy)*T,e=now-(W.at||now);
  if(W.kb==='fire'){for(let i=0;i<6;i++){const a=Math.PI*(.15+i*.14)+(b.face===1?Math.PI:0)*0,ox=X+(b.face===1?-1:1)*T*(.9+.35*Math.sin(i*1.7))*1.2,oy=Y-T*(1.2+i*.18)+Math.sin(now/200+i)*3;kbS(x,1,Math.min(3,Math.floor(e/160)),ox,oy,T*1.1)}}
  if(W.kb==='seal'){for(const [sx,sy] of W.C){const fr=Math.min(3,Math.floor(e/170));kbS(x,3,fr,(sx+.5)*T,(sy+.5)*T,T*2.4,{ay:.75})}}
  if(W.kb==='judge'||W.kb==='rite'){const s=W.kb==='rite'?1.5:1,fr=W.cd>=2?Math.min(2,Math.floor(e/350)):3;kbS(x,6,fr,X,Y-T*2.6*s,T*3.4*s,{a:.95})}
  if(W.kb==='illu'){W.G.forEach((g,i)=>{const lit=e>i*450+200;kbGhostDraw(x,T,b,g.x,g.y,g.a,now,lit?1:0);alBadge(x,(g.x+.5)*T,(g.y+.5)*T-T*2.3,i+1)})}
  alBadge(x,X,Y+T*1.7,W.cd);
  if(W.kb==='rite'||W.kb==='burst'){x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=.12+.08*Math.sin(now/170);x.fillStyle='#ffcf5a';x.fillRect(0,0,x.canvas.width,x.canvas.height);x.restore()}}
 for(const o of D.kbo||[]){const k=(now-o.t)/KBO.cs;if(k<0||k>o.end)continue;const px=o.x0+o.dx*k,py=o.y0+o.dy*k;kbS(x,1,4+Math.floor(now/110)%2,kbCx(px)*T,kbCx(py)*T,T*2,{r:o.a-Math.PI})}
 D.kbfx=(D.kbfx||[]).filter(f=>now-f.at<f.dur);for(const f of D.kbfx){const t=now-f.at,e=t/f.dur;if(t<0)continue;
  if(f.k==='orbx')kbS(x,1,6+Math.min(1,Math.floor(e*2)),kbCx(f.x)*T,kbCx(f.y)*T,T*2,{r:f.a-Math.PI,a:1-e*.3});
  else if(f.k==='slash'){const u=D.units.find(z=>z.id===f.u);if(!u)continue;const [cx,cy]=bCen(u),[dx,dy]=D4[f.fi];const r=f.fi===1?0:f.fi===3?0:f.fi===0?Math.PI/2:-Math.PI/2;kbS(x,2,Math.min(3,Math.floor(e*4)),kbCx(cx+dx*2.2)*T,kbCx(cy+dy*2.2)*T,T*4.2,{r,sx:f.fi===1||f.fi===0?-1:1})}
  else if(f.k==='sealx')kbS(x,4,Math.min(3,Math.floor(e*4)),(f.x+.5)*T,(f.y+.5)*T,T*3.6,{ay:.72});
  else if(f.k==='rain')kbS(x,8,e<.45?1:e<.7?2:3,(f.x+.5)*T,(f.y+.5)*T,T*2.2,{ay:.74,a:e>.8?(1-e)*5:1});
  else if(f.k==='pillarx')kbS(x,8,1+Math.min(4,Math.floor(e*5)),(f.x+.5)*T,(f.y+.5)*T,T*3.2,{ay:.74});
  else if(f.k==='burst')kbS(x,9,f.big?2+Math.min(3,Math.floor(e*4)):Math.min(5,Math.floor(e*6)),kbCx(f.x)*T,kbCx(f.y)*T,T*(f.big?18:10.5),{a:e>.8?(1-e)*5:1});
  else if(f.k==='beam'){const u=D.units.find(z=>z.id===f.u);if(!u)continue;const [cx,cy]=bCen(u),X=kbCx(cx)*T,Y=kbCx(cy)*T,fr=Math.min(3,Math.floor(e*4));kbS(x,6,e<.5?3:4,X,Y-T*2.6,T*3.6);
   for(const a of f.R){const im=kbIm(7);if(!im)continue;const fw=im.width/4,fh=im.height,seg=T*2.4;x.save();x.translate(X,Y);x.rotate(a);for(let s=0;s<5;s++){x.drawImage(im,fr*fw,0,fw,fh,T*1.2+s*seg,-seg*fh/fw/2,seg+1,seg*fh/fw)}x.restore()}}
  else if(f.k==='dash'){const g=f.g,len=g.t.length-1,k=Math.min(1,e*1.2),px=g.x+Math.cos(g.a)*len*k,py=g.y+Math.sin(g.a)*len*k;kbGhostDraw(x,T,b,px,py,g.a,now,1,1)}
  else if(f.k==='puff')kbS(x,1,6+Math.min(1,Math.floor(e*2)),(f.x+.5)*T,(f.y+.5)*T,T*2.4,{a:1-e});}
 if(b&&b.kbRest>D.turn){const [vx,vy]=vpos(b);bPill(x,(vx+1)*T,(vy+2)*T+T*.42,'빈틈! 피해 ×1.3','rgba(200,60,90,.95)','#fff');x.textAlign='start';x.textBaseline='alphabetic'}
 if(D.kbPh&&now-D.kbPh.at<2200){const e=(now-D.kbPh.at)/2200;x.save();x.setTransform(1,0,0,1,0,0);const cw=x.canvas.width,ch=x.canvas.height,a=e<.15?e/.15:e>.8?(1-e)/.2:1;
  x.globalAlpha=a*.55;x.fillStyle='#1a0820';x.fillRect(0,ch*.36,cw,ch*.2);x.globalAlpha=a;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffe28a';x.font=`bold ${Math.round(ch*.05)}px ${BFONT}`;x.fillText(`${D.kbPh.n}막 · ${KBNM[D.kbPh.n]}`,cw/2,ch*.46);x.restore()}}
/* 환영: 본체 도트를 반투명 연보라로 */
function kbGhostDraw(x,T,b,gx,gy,a,now,lit,run){const q=EN.kboss,im=GIMG(q.ws);if(!im.complete||!im.naturalWidth)return;const S=q.S,w=T*2.7*bossScale(b||{type:'kboss'}),fr=run?6+Math.floor(now/70)%6:Math.floor(now/200)%6;
 x.save();x.globalAlpha*=run?.7:.6+.08*Math.sin(now/150);x.translate((gx+.5)*T,(gy+1)*T);if(Math.cos(a)>0)x.scale(-1,1);x.filter='hue-rotate(25deg) saturate(.7) brightness(1.15)';x.imageSmoothingEnabled=true;x.drawImage(im,fr*S,0,S,S,-w/2,-w+4,w,w);x.restore();
 if(lit){const ex=(gx+.5)*T+(Math.cos(a)>0?1:-1)*w*.2,ey=(gy+1)*T-w*.62;x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(ex,ey,1,ex,ey,T*.6);g.addColorStop(0,'rgba(255,230,120,1)');g.addColorStop(1,'rgba(255,200,60,0)');x.fillStyle=g;x.beginPath();x.arc(ex,ey,T*.6,0,7);x.fill();x.restore()}}
{const _b=bossWorld;bossWorld=function(x,T){_b.apply(this,arguments);if(!D||!D.units||!D.units.some(u=>u.type==='kboss'))return;try{kbTop(x,T,performance.now())}catch(e){console.error(e)}}}
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{if(D){D.kbo=[];D.kbfx=[];if(D.units.some(u=>u.type==='kboss'))for(let i=1;i<=9;i++)kbIm(i)}}catch(e){}return r}}
