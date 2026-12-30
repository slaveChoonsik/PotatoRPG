/* ===================== 여우 신사 중간 보스 「홍련 여우무녀」 리마스터 (2026-12-30 사용자 패턴 4개·그림 8장) =====================
   17d 의 BPAT.fmid(홍련 부적·여우불 줄·돌진)를 덮어씀. 전부 턴제, 끊을 수 없음.
   ① 여우불 발사 (가장 자주): 지팡이 끝에 여우불을 모았다가(1턴) 리더 쪽으로 3개 — 가운데·좌우 32° — 쏘는 턴 안에 끝까지 직선으로 날아감(9칸, 2026-12-30 사용자).
      간격이 넓어 사이로 피할 수 있음. 닿은 용병만 맞고 그 여우불은 터짐.
   ② 붉은 부적 폭발: 리더와 동료 최대 2명이 서 있던 칸에 부적 3장 → 2턴 동안 깜빡 → 그 칸에 불기둥. 칸을 벗어나면 안 맞음.
   ③ 금륜 휘두르기: 몸 둘레 2칸 안에 동료가 있으면 끼어듦. 지팡이를 뒤로 당기는 동작(1턴) → 앞쪽 부채꼴 3칸. 끝나면 2턴 빈틈(받는 피해 ×1.3).
   ④ 여우불 개화 (필살기, 네 번째마다): 지팡이를 하늘로 들고 여우불 6개가 둘레에 고리를 만듦(2턴) → 바깥쪽 여섯 방향으로 한꺼번에 퍼짐(9칸, 사이 60°).
      쓴 뒤 2턴 쉼(받는 피해 ×1.3).
   ⑤ 여우 환영 (2026-12-30 사용자): 무녀 양옆에 반투명 분신 2개(체력 1, 한 대 맞으면 사라짐, 9턴 뒤 저절로 사라짐) → 셋이 같이 여우불 발사.
      분신이 살아 있는 동안은 무녀가 여우불을 쏠 때마다 분신도 같이 쏨(분신 여우불 피해 ×0.65). 예고 중에 분신을 없애면 그 분신은 못 쏨.
   ⑥ 부적 결계 (2026-12-30 사용자 그림): 무녀 둘레 반지름 FMSR(4)칸 큰 부적 원 → 2턴 뒤 원 안 전체가 터짐(원 밖으로 도망).
   수치는 Claude 제안·임시. 그림: tools/foxmid/{fx,pack}.py → assets/fox/fmid3.webp(312칸 52개)·fmid_f0~3.png, assets/boss/fm_{orb,tal,ring}.webp(256칸 8개)·fm_seal.webp(384칸 8개, tools/foxmid/seal.py)·fm_smoke.webp(256칸 4개 = 분신 사라짐, tools/foxmid/smoke.py) */
/* 칸: 0~23 예전 동작(0~2 대기·6~11 걷기) · 24~31 휘두르기 · 32~39 개화 · 40·41 맞음 42·43 쓰러짐 · 44~51 여우불 발사 */
Object.assign(EN.fmid,{ws:'assets/fox/fmid3.webp?v=1',S:312,hd:1,rf:1,wf:{d:[0,1,2,1],u:[0,1,2,1],l:[6,7,8,9,10,11],a:[44,45]},hf:[40,41],rage:null,pose(u,now){
 const z=u.fmA;if(z){const k=Math.floor((now-z.at)/z.dt);if(k<z.L.length)return z.L[k];u.fmA=null}
 if(u.fmRest>D.turn)return(u.fmRK==='bloom'?[38,39]:[30,31])[Math.floor(now/520)%2];
 const W=D.warn&&D.warn.u===u.id?D.warn:null;
 if(W&&W.fm==='shot')return 44+Math.floor(now/170)%4;
 if(W&&W.fm==='tal')return now%900<450?16:15;
 if(W&&W.fm==='swing')return Math.floor(now/260)%2?25:24;
 if(W&&W.fm==='bloom')return(W.cd<=1?[34,35]:[32,33])[Math.floor(now/220)%2];
 if(u.ax!=null&&now-(u.at||0)<360)return 6+Math.floor(now/90)%6;
 return[0,1,2,1][Math.floor(now/480)%4]}});
Object.assign(BFACE,{fmid:'assets/fox/fmid_f0.png?v=1'});
{const _bs=bossScale;bossScale=function(u){const r=_bs.apply(this,arguments);return u&&u.type==='fmid'?1.83:r}}/* 312칸 안의 몸 크기가 예전 160칸과 같게 */
/* 그림이 오른쪽을 봄(bigDraw 는 오른쪽을 볼 때 뒤집으므로 반대로) */
{const _d=bigDraw;bigDraw=function(x,u){const q=u&&EN[u.type];if(!q||!q.rf)return _d.apply(this,arguments);const f=u.face;u.face=f===1?3:f===3?1:f;try{return _d.apply(this,arguments)}finally{u.face=f}}}

const FMO={n:9,cs:45},FMM={shot:.9,tal:1.2,swing:1.6,bloom:1.1,seal:1.5,clone:.65},FMREST=2,FMSR=4,FMCT=9,FMORD=['shot','tal','illu','bloom','shot','seal'];
const fmIm=k=>bpI('fm_'+k);
const fmAct=(u,L,dt=120)=>{u.fmA={at:performance.now(),L,dt}};
const fmLead=()=>D.chief&&D.chief.on&&D.chief.hp>0?D.chief:D.lead;
const fmAl=()=>onMap('a').filter(a=>a.hp>0);
function fmSeen(u,k,hint,line){D.fmSeen=D.fmSeen||{};if(D.fmSeen[k])return;D.fmSeen[k]=1;if(line)bSay(u,line,250);if(hint)setTimeout(()=>{if(D)bHint('💡 '+hint)},line?1300:150)}
/* 날아가는 여우불 */
/* 날아가는 여우불: 쏘는 순간 그 턴 안에 끝까지 날아감(2026-12-30 사용자 「한 턴 안에 모든 불 나가게」). 칸당 FMO.cs ms 로 보이고, 맞는 숫자는 불이 닿는 시각에 뜸 */
function fmOrb(u,x0,y0,a,mm=1){const o={u:u.id,x0,y0,dx:Math.cos(a),dy:Math.sin(a),k:0,t:performance.now(),m:(FMM[u.fmK]||.9)*mm};
 const al=fmAl();let hitA=null,k=0;for(;k<=FMO.n;k++){const [px,py]=fmP(o,k);if(k>0&&!dWalk(Math.round(px),Math.round(py)))break;hitA=al.find(z=>Math.abs(z.x-px)<.62&&Math.abs(z.y-py)<.62);if(hitA)break}
 o.end=Math.min(k,FMO.n);(D.fmo=D.fmo||[]).push(o);const dl=o.end*FMO.cs,[ex,ey]=fmP(o,o.end);
 (D.fmfx=D.fmfx||[]).push({k:'orb',x:ex,y:ey,at:o.t+dl,dur:hitA?420:380,r:a});
 if(hitA){const W=D;sgHit(u,[[hitA.x,hitA.y]],o.m,'여우불',()=>dl);setTimeout(()=>{if(D===W)SFX.play('boom')},dl)}}
const fmP=(o,k=o.k)=>[o.x0+o.dx*k,o.y0+o.dy*k];
const fmC=(o,k=o.k)=>{const [x,y]=fmP(o,k);return[Math.round(x),Math.round(y)]};
function fmOrbTick(){if(!D.fmo||!D.fmo.length)return;const now=performance.now();D.fmo=D.fmo.filter(o=>now<o.t+o.end*FMO.cs+60)}

/* ===== ① 여우불 발사 ===== */
function fmClones(u){return D.units.filter(z=>z.fmcl===u.id&&z.on&&z.hp>0)}
function fmShot(u,nm){const L=fmLead();if(!L)return false;const [cx,cy]=bCen(u),a0=Math.atan2(L.y-cy,L.x-cx),R=[-32,0,32].map(d=>a0+d*Math.PI/180);bFaceTo(u,L);
 const C=fmClones(u).map(c=>{const b=Math.atan2(L.y-c.y,L.x-c.x);return{id:c.id,x:c.x,y:c.y,R:[-32,0,32].map(d=>b+d*Math.PI/180)}});
 fmSeen(u,'shot','모으는 동안 보라 점선 밖으로 · 불 사이로 비켜 서세요','타올라라, 홍련의 여우불!');
 dlog(C.length?`${u.name}와(과) 분신 ${C.length}개가 함께 여우불을 모아요! 다음 턴 여우불 ${3+3*C.length}개가 날아와요 · 분신을 먼저 없애면 그 분신은 못 쏴요`:`${u.name}이(가) 지팡이 끝에 여우불을 모아요! 다음 턴 여우불 3개가 날아와요`,'red');
 return bWarn(u,{k:'fm_shot',fm:'shot',nm:nm||'여우불 발사',stop:'no',cd:1,t:[],R,C,res(u,W){const [cx,cy]=bCen(u);fmAct(u,[48,49,49,50,50,51],110);SFX.play('fire');for(const a of W.R)fmOrb(u,cx+Math.cos(a)*1.3,cy+Math.sin(a)*1.3,a);
   for(const c of W.C||[]){const z=D.units.find(q=>q.id===c.id&&q.on&&q.hp>0);if(!z)continue;z.fmShotAt=performance.now();for(const a of c.R)fmOrb(u,z.x+Math.cos(a)*.8,z.y+Math.sin(a)*.8,a,FMM.clone)}u.lastW=D.turn}})}
/* ===== ⑤ 여우 환영 ===== */
EN.fm_clone={...EN.slime,n:'여우무녀 환영',hp:1,atk:0,def:0,xp:0,gd:[0,0],grid:null};ENMAT.fm_clone='ess';
function fmIllu(u){const L=fmLead();if(!L)return false;const [cx,cy]=bCen(u),a=Math.atan2(L.y-cy,L.x-cx),px=-Math.sin(a),py=Math.cos(a);let n=fmClones(u).length;
 for(const s of [1,-1]){if(n>=2)break;const f=bSpawn('fm_clone',Math.round(cx+px*s*3.2),Math.round(cy+py*s*3.2),{fmcl:u.id,fmT:D.turn+FMCT,bobj:u.id,still:1});if(!f)continue;f.hp=f.maxhp=1;f.name='여우무녀 환영';f.fmBorn=performance.now();(D.fmfx=D.fmfx||[]).push({k:'orb',x:f.x,y:f.y,at:performance.now(),dur:420,r:0});n++}
 if(!n)return false;SFX.play('warn');fmAct(u,[5,16,16,16],140);
 fmSeen(u,'illu','반투명한 쪽은 분신 · 한 대 맞으면 사라져요 · 분신이 있는 동안은 여우불을 같이 쏴요','후후… 어느 쪽이 진짜일까?');
 return fmShot(u,'여우 환영')}
/* 분신: 9턴 뒤 사라짐 · 쓰러지면 연기 */
function fmCloneTick(){if(!D)return;const now=performance.now();D.fmCL=D.fmCL||{};
 for(const z of D.units){if(!z.fmcl)continue;if(z.on&&z.hp>0&&D.turn>=z.fmT){z.on=false;z.hp=0}if(z.on&&z.hp>0)D.fmCL[z.id]=[z.x,z.y]}
 /* 쓰러지거나(목록에서 빠져도) 사라진 분신 → 그 자리에 연기 한 번 */
 for(const id in D.fmCL){const z=D.units.find(q=>q.id==id);if(z&&z.on&&z.hp>0)continue;const [x,y]=D.fmCL[id];delete D.fmCL[id];(D.fmfx=D.fmfx||[]).push({k:'smoke',x,y,at:now,dur:1100});dlog('여우무녀 환영이 연기처럼 사라졌어요','ok')}}
{const _w=walkDraw;walkDraw=function(x,u,q,vx,vy,T,now){if(!u||u.type!=='fm_clone')return _w.apply(this,arguments);const b=D.units.find(z=>z.id===u.fmcl),im=GIMG(EN.fmid.ws);if(!im.complete||!im.naturalWidth)return true;
  const S=312,w=T*2.7*bossScale(b||u)*S/312,L=fmLead();let fr=[0,1,2,1][Math.floor(now/480)%4];const W=D.warn;if(W&&W.fm==='shot'&&W.C&&W.C.some(c=>c.id===u.id))fr=44+Math.floor(now/170)%4;if(u.fmShotAt&&now-u.fmShotAt<660)fr=[48,49,49,50,50,51][Math.floor((now-u.fmShotAt)/110)];
  const born=Math.min(1,(now-(u.fmBorn||0))/400),cx=(vx+.5)*T,by=(vy+1)*T;x.save();x.globalAlpha*=(.6+.08*Math.sin(now/180))*born;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.translate(cx,by);if(L&&L.x<u.x)x.scale(-1,1);
  x.filter='hue-rotate(-12deg) saturate(1.3)';x.drawImage(im,fr*S,0,S,S,-w/2,-w+4,w,w);x.restore();return true}}
/* ===== ⑥ 부적 결계 ===== */
function fmSealCells(cx,cy){const t=[];for(let i=-FMSR-1;i<=FMSR+1;i++)for(let j=-FMSR-1;j<=FMSR+1;j++){const X=Math.round(cx+i),Y=Math.round(cy+j);if(Math.hypot(X-cx,Y-cy)<=FMSR+.35&&dWalk(X,Y))t.push([X,Y])}return t}
function fmSeal(u){const [cx,cy]=bCen(u),t=fmSealCells(cx,cy);if(!t.length)return false;fmAct(u,[5,16,16,16],140);
 fmSeen(u,'seal',`무녀 둘레 ${FMSR}칸 부적 원 안이 통째로 터져요 · 원 밖으로 멀리 피하세요`,'봉인의 부적이여, 모두 불태워라!');
 dlog(`${u.name}이(가) 둘레에 거대한 부적 결계를 펼쳤어요! 2턴 뒤 원 안 전체가 터져요`,'red');SFX.play('warn');
 return bWarn(u,{k:'fm_seal',fm:'seal',nm:'부적 결계',stop:'no',cd:2,t,c:[cx,cy],at:performance.now(),res(u,W){const now=performance.now();fmAct(u,[16,5,5],160);(D.fmfx=D.fmfx||[]).push({k:'seal',x:W.c[0],y:W.c[1],at:now,dur:1100});
   sgHit(u,W.t,FMM.seal,'부적 결계',()=>260);if(!D)return;setTimeout(()=>{if(D){SFX.play('boom');D.shake={at:performance.now(),amp:9}}},260);u.lastW=D.turn}})}
/* ===== ② 붉은 부적 폭발 ===== */
function fmTal(u){const A=fmAl(),L=fmLead();if(!L)return false;const T=[[L.x,L.y]];for(const a of A.filter(a=>a!==L).sort(()=>Math.random()-.5)){if(T.length>=3)break;if(!T.some(([x,y])=>x===a.x&&y===a.y))T.push([a.x,a.y])}
 const N=[[1,1],[-1,-1],[1,-1],[-1,1],[2,0],[-2,0],[0,2],[0,-2]].sort(()=>Math.random()-.5);for(const [i,j] of N){if(T.length>=3)break;const X=L.x+i,Y=L.y+j;if(dWalk(X,Y)&&!T.some(([x,y])=>x===X&&y===Y))T.push([X,Y])}
 fmAct(u,[5,16,16,16],140);fmSeen(u,'tal','부적이 떨어진 칸에서 한 칸만 비켜나면 안 맞아요','이 부적… 피할 수 있을까?');
 dlog(`${u.name}이(가) 붉은 부적 ${T.length}장을 던졌어요! 2턴 뒤 부적 자리에 불기둥`,'red');
 return bWarn(u,{k:'fm_tal',fm:'tal',nm:'붉은 부적',stop:'no',cd:2,t:T,res(u,W){fmAct(u,[16,5,5],140);const now=performance.now();for(const [x,y] of W.t)(D.fmfx=D.fmfx||[]).push({k:'pillar',x,y,at:now,dur:760});
   sgHit(u,W.t,FMM.tal,'붉은 부적',()=>120);if(!D)return;SFX.play('boom');D.shake={at:now,amp:5};u.lastW=D.turn}})}
/* ===== ③ 금륜 휘두르기 ===== */
function fmNear(u){return fmAl().filter(a=>cheb(a,u)<=2)}
function fmSwing(u){const N=fmNear(u);if(!N.length)return false;const a=N.sort((p,q)=>cheb(p,u)-cheb(q,u))[0],fi=bFaceTo(u,a),t=bFan(u,fi,3,1);if(!t.length)return false;
 fmSeen(u,'swing','지팡이를 뒤로 당기면 앞쪽을 크게 휘둘러요 · 옆이나 뒤로 피한 뒤, 빈틈에 때리세요','가까이 오면… 아프다?');
 dlog(`${u.name}이(가) 금륜 지팡이를 뒤로 당겨요! 다음 턴 앞쪽 부채꼴을 휘둘러요`,'red');
 return bWarn(u,{k:'fm_swing',fm:'swing',nm:'금륜 휘두르기',stop:'no',cd:1,t,fi,res(u,W){fmAct(u,[26,27,27,28,29],95);(D.fmfx=D.fmfx||[]).push({k:'arc',u:u.id,fi:W.fi,at:performance.now()+60,dur:520});SFX.play('slash');{const W0=D;setTimeout(()=>{if(D===W0)SFX.play('heavy')},140)}
   sgHit(u,W.t,FMM.swing,'금륜 휘두르기',()=>140);if(!D)return;fmRestGo(u,'swing')}})}
/* ===== ④ 여우불 개화 ===== */
function fmBloom(u){const [cx,cy]=bCen(u),a0=Math.random()*Math.PI/3,R=[0,1,2,3,4,5].map(i=>a0+i*Math.PI/3);
 fmSeen(u,'bloom','여우불 6개가 여섯 방향으로 한꺼번에 퍼져요 · 불과 불 사이 넓은 틈에 서세요 · 쓴 뒤 2턴 동안 쉬어요','피어나라, 홍련의 여우불이여!');
 dlog(`${u.name}이(가) 지팡이를 하늘로 들어요! 2턴 뒤 여우불 6개가 사방으로 퍼져요`,'red');SFX.play('warn');
 return bWarn(u,{k:'fm_bloom',fm:'bloom',nm:'여우불 개화',stop:'no',cd:2,t:[],R,res(u,W){const [cx,cy]=bCen(u);fmAct(u,[36,36,37,37],120);SFX.play('fire');SFX.play('boom');D.shake={at:performance.now(),amp:6};
   (D.fmfx=D.fmfx||[]).push({k:'ring',x:cx,y:cy,at:performance.now(),dur:420});for(const a of W.R)fmOrb(u,cx+Math.cos(a)*1.5,cy+Math.sin(a)*1.5,a);fmRestGo(u,'bloom')}})}
function fmRestGo(u,k){u.fmRest=D.turn+FMREST+1;u.fmRK=k;u.lastW=D.turn+FMREST;dpop(u.id,'빈틈!','crit');dlog(`${u.name}이(가) 숨을 골라요 · ${FMREST}턴 동안 받는 피해가 늘어요`,'gold')}
/* 쉬는 동안은 아무것도 안 함 */
{const _t=bossTurn;bossTurn=function(u){if(u&&u.type==='fmid'&&D&&u.fmRest>D.turn&&!(D.warn&&D.warn.u===u.id)){dpop(u.id,'헉… 헉…','skill');return true}return _t.apply(this,arguments)}}
{const _d=bossDmg;bossDmg=function(u,t,v,cr){v=_d.apply(this,arguments);if(t&&t.type==='fmid'&&D&&t.fmRest>D.turn&&v>0)v*=1.3;return v}}
{const _w=bossWin;bossWin=function(u){if(u&&u.type==='fmid'&&D){D.fmo=[];for(const z of D.units)if(z.fmcl===u.id){z.on=false;z.hp=0}}return _w.apply(this,arguments)}}

BPAT.fmid={cd:[3],cdf:()=>3,
 init(u){u.marks=[.5];u.fmI=0;u.fmS=-9;u.lastW=D.turn-1;D.fmo=[]},
 tick(b){fmOrbTick();fmCloneTick()},
 start(u){if(u.fmRest>D.turn)return false;const n=u.fmN=(u.fmN||0)+1;
  if(n-u.fmS>=2&&fmNear(u).length){u.fmK='swing';if(fmSwing(u)){u.fmS=n;return true}}
  for(let i=0;i<FMORD.length;i++){const k=FMORD[(u.fmI||0)%FMORD.length];u.fmI=(u.fmI||0)+1;u.fmK=k;let ok=false;try{ok=k==='shot'?fmShot(u):k==='tal'?fmTal(u):k==='illu'?fmIllu(u):k==='seal'?fmSeal(u):fmBloom(u)}catch(e){console.error('fmid',k,e)}if(ok)return true}
  return false},
 /* 동료가 피하는 칸: 날아가는 여우불의 지금 칸·다음 칸 */
 danger(x,y){const W=D.warn;if(W&&(W.fm==='shot'||W.fm==='bloom')){const b=D.units.find(z=>z.id===W.u);if(b){const [cx,cy]=bCen(b);for(const a of W.R)for(let k=1;k<=3;k++)if(Math.round(cx+Math.cos(a)*(1.3+k))===x&&Math.round(cy+Math.sin(a)*(1.3+k))===y)return true}for(const c of W.C||[])for(const a of c.R)for(let k=1;k<=4;k++)if(Math.round(c.x+Math.cos(a)*(.8+k))===x&&Math.round(c.y+Math.sin(a)*(.8+k))===y)return true}return false},
 info(b){return b.fmRest>D.turn?'빈틈! 받는 피해 ×1.3':''}};

/* ===================== 그리기 ===================== */
function fmSpr(x,k,fr,cx,cy,w,o={}){const im=fmIm(k);if(!im)return false;const fh=im.height,fw=fh,h=w*fh/fw;x.save();if(o.a!=null)x.globalAlpha*=Math.max(0,Math.min(1,o.a));if(o.add)x.globalCompositeOperation='lighter';x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.translate(cx,cy);if(o.r)x.rotate(o.r);x.drawImage(im,fr*fw,0,fw,fh,-w/2,o.bot?-h:-h/2,w,h);x.restore();return true}
/* 예고: 날아갈 길(점선) · 부적 · 휘두를 부채꼴 */
function fmWarn(x,T,now,W){const b=D.units.find(z=>z.id===W.u);if(W.fm==='tal'){alBase(x,T,W.t,now,.3,W.cd<=1);for(const [X,Y] of W.t){const k=W.cd<=1?2+Math.floor(now/120)%2:Math.floor(now/260)%2;if(!fmSpr(x,'tal',k,X*T+T/2,Y*T+T*.6,T*2.5)){x.fillStyle='#d8243a';x.fillRect(X*T+8,Y*T+6,16,20)}alBadge(x,X*T+T*.95,Y*T+T*.05,W.cd)}return}
 if(W.fm==='seal')return;
 if(W.fm==='swing'){alBase(x,T,W.t,now,.34,true,'255,190,60');return}
}
/* 바닥: 여우불이 날아갈 길(점선) · 개화 고리(무녀 발밑) */
function fmSealDraw(x,T,cx,cy,fr,a){const w=T*(2*FMSR+1)*1.1;fmSpr(x,'seal',fr,(cx+.5)*T,(cy+.5)*T,w,{a})}
function fmFloor(x,T,now){for(const f of D.fmfx||[]){if(f.k!=='seal')continue;const e=(now-f.at)/f.dur;if(e<0||e>=1)continue;fmSealDraw(x,T,f.x,f.y,4+Math.min(3,Math.floor(e*4)),e>.75?1-(e-.75)*4:1)}
 const W=D.warn;if(W&&W.fm==='seal'){const k=now-(W.at||now);fmSealDraw(x,T,W.c[0],W.c[1],W.cd<=1?2+Math.floor(now/180)%2:(k<450?0:1),W.cd<=1?.92+.08*Math.sin(now/90):Math.min(1,.45+k/900));const b=D.units.find(z=>z.id===W.u);return}
 if(!W||(W.fm!=='shot'&&W.fm!=='bloom'))return;const b=D.units.find(z=>z.id===W.u);if(!b)return;const [cx,cy]=bCen(b),ox=(cx+.5)*T,oy=(cy+.5)*T;
 if(W.fm==='bloom'){const fy=(cy+1.35)*T,w=T*(5+.2*Math.sin(now/140));x.save();x.translate(ox,fy);x.scale(1,.62);fmSpr(x,'ring',4+Math.floor(now/200)%2,0,0,w,{a:.95,r:now/900});x.restore()}
 x.save();x.setLineDash([T*.32,T*.22]);x.lineDashOffset=-now/40;x.lineWidth=T*.2;x.lineCap='round';
 for(const a of W.R){const r0=W.fm==='bloom'?1.5:1.3,g=x.createLinearGradient(ox,oy,ox+Math.cos(a)*T*(r0+FMO.n),oy+Math.sin(a)*T*(r0+FMO.n));g.addColorStop(0,'rgba(210,120,255,.85)');g.addColorStop(1,'rgba(210,120,255,0)');x.strokeStyle=g;x.beginPath();x.moveTo(ox+Math.cos(a)*T*r0,oy+Math.sin(a)*T*r0);x.lineTo(ox+Math.cos(a)*T*(r0+FMO.n),oy+Math.sin(a)*T*(r0+FMO.n));x.stroke()}
 for(const c of W.C||[]){if(!D.units.some(z=>z.id===c.id&&z.on&&z.hp>0))continue;const px=(c.x+.5)*T,py=(c.y+.5)*T;for(const a of c.R){const g=x.createLinearGradient(px,py,px+Math.cos(a)*T*(.8+FMO.n),py+Math.sin(a)*T*(.8+FMO.n));g.addColorStop(0,'rgba(255,140,200,.7)');g.addColorStop(1,'rgba(255,140,200,0)');x.strokeStyle=g;x.beginPath();x.moveTo(px+Math.cos(a)*T*.8,py+Math.sin(a)*T*.8);x.lineTo(px+Math.cos(a)*T*(.8+FMO.n),py+Math.sin(a)*T*(.8+FMO.n));x.stroke()}}
 x.restore()}
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{if(D)fmFloor(x,T,now)}catch(e){console.error(e)}return r}}
{const _w=bWarnDraw;bWarnDraw=function(x,T,now,W){if(!W||!W.fm)return _w.apply(this,arguments);try{fmWarn(x,T,now,W)}catch(e){console.error(e);return _w.apply(this,arguments)}}}
function fmTop(x,T,now){fmCloneTick();const W=D.warn;
 /* 개화 예고: 무녀 둘레에 모이는 여우불 고리 */
 if(W&&W.fm==='bloom'){const b=D.units.find(z=>z.id===W.u);if(b){const [cx,cy]=bCen(b);alBadge(x,(cx+.5)*T,(cy+.5)*T+T*1.55,W.cd)}}
 if(W&&W.fm==='seal'){alBadge(x,(W.c[0]+.5)*T,(W.c[1]+.5)*T-T*(FMSR+.6),W.cd)}
 if(W&&W.fm==='shot'){const b=D.units.find(z=>z.id===W.u);if(b){const [cx,cy]=bCen(b);alBadge(x,(cx+.5)*T,(cy+.5)*T+T*1.55,W.cd)}}
 /* 날아가는 여우불 */
 for(const o of D.fmo||[]){const k=(now-o.t)/FMO.cs;if(k<0||k>o.end)continue;const [px,py]=fmP(o,k);const X=(px+.5)*T,Y=(py+.5)*T,r=Math.atan2(o.dy,o.dx);
  if(!fmSpr(x,'orb',Math.floor(now/110)%4,X,Y,T*1.9,{r})){const g=x.createRadialGradient(X,Y,1,X,Y,T*.6);g.addColorStop(0,'#fff');g.addColorStop(.4,'#d27aff');g.addColorStop(1,'rgba(150,60,255,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,T*.6,0,7);x.fill()}}
 /* 터짐·불기둥·궤적 */
 D.fmfx=(D.fmfx||[]).filter(f=>now-f.at<f.dur);for(const f of D.fmfx){const t=now-f.at,e=t/f.dur;if(t<0)continue;
  if(f.k==='seal')continue;
  if(f.k==='smoke'){/* 4장뿐이라 장면 사이를 섞고(앞 장 사라짐·다음 장 나타남) 크기·높이를 매끄럽게 이어 끊김 없이 보이게 */
   const W0=T*2.7*(f.bs||1.83)*1.05,q=Math.min(2.999,e*3),i0=Math.floor(q),t=q-i0,ss=t*t*(3-2*t),gw=W0*(.86+.3*Math.sqrt(e)),cx=(f.x+.5)*T,cy=(f.y+1)*T-W0*.42-T*.5*e,al=e>.82?(1-e)/.18:1,bo=Math.max(0,1-q/2)*.5;
   for(const [fr,a] of [[i0,1-ss],[i0+1,ss]]){if(a<=.01)continue;fmSpr(x,'smoke',fr,cx,cy,gw*(fr===i0?1:.97+.03*ss),{a:al*a});if(bo>0&&fr<2)fmSpr(x,'smoke',fr,cx,cy,gw,{a:al*a*bo})}continue}
  if(f.k==='orb')fmSpr(x,'orb',4+Math.min(3,Math.floor(e*4)),(f.x+.5)*T,(f.y+.5)*T,T*2,{r:f.r});
  else if(f.k==='pillar')fmSpr(x,'tal',4+Math.min(3,Math.floor(e*4)),f.x*T+T/2,f.y*T+T*.95,T*1.9,{bot:1});
  else if(f.k==='ring')fmSpr(x,'ring',6+Math.min(1,Math.floor(e*2)),(f.x+.5)*T,(f.y+.5)*T,T*(4+2.5*e),{a:1-e*.5});
  else if(f.k==='arc'){const b=D.units.find(z=>z.id===f.u);if(!b)continue;const [cx,cy]=bCen(b),[dx,dy]=D4[f.fi],r=Math.atan2(dy,dx);fmSpr(x,'ring',Math.min(3,Math.floor(e*4)),(cx+.5+dx*1.6)*T,(cy+.5+dy*1.6)*T,T*3.6,{r})}}
 /* 빈틈 */
 const b=D.units.find(z=>z.type==='fmid'&&z.on&&z.hp>0);if(b&&b.fmRest>D.turn){const [vx,vy]=vpos(b);bPill(x,(vx+1)*T,(vy+2)*T+T*.42,'빈틈! 피해 ×1.3','rgba(200,60,90,.95)','#fff');x.textAlign='start';x.textBaseline='alphabetic'}}
{const _b=bossWorld;bossWorld=function(x,T){_b.apply(this,arguments);if(!D)return;try{fmTop(x,T,performance.now())}catch(e){console.error(e)}}}
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{if(D){D.fmo=[];D.fmfx=[];if(D.units.some(u=>u.type==='fmid')){for(const k of['orb','tal','ring','seal','smoke'])fmIm(k);GIMG(EN.fmid.ws)}}}catch(e){}return r}}
