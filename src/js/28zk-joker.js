/* ===================== 궁성 3층 중간 보스 「조커」 리마스터 (2026-12-30 사용자 패턴 3개·그림) =====================
   17d 의 BPAT.joker(카드 3장·셔플)를 덮어씀.
   ① 카드 뽑기 SGG.cards (실시간): 거대한 카드 4장의 앞면을 보여 주고 → 뒤집어 섞음 → 리더가 한 장을 밟으면 발동(8초, 못 고르면 조커가 고름)
      ♥ 파티 회복 20% / ♠ 여덟 방향 카드 칼날 / ♦ 폭탄 / ♣ 분신 둘 / ★ 나머지 3장 전부. 5종 중 4장 — 하트는 늘 있음(외울 보람이 있게).
   ② 가짜 안전지대 ALK 'fake' (턴): 안전한 칸에 작은 조커 문양이 깜빡이면 가짜 → 터지기 직전 손가락을 튕겨 위험·안전이 뒤바뀜(그 뒤 옮길 시간을 줌)
   ③ 마지막 장난 SGG.prank (실시간, 체력 20%에 한 번): 바닥이 빨강·검정 카드로 덮임 → 든 카드의 색이 폭발, 6번(중간에 바꿔치기 2번) → 조커 카드 과부하 → 4턴 기절
   체력 50% 에 2막(더 빨리 섞고, 뒤바뀐 뒤 옮길 턴이 2 → 1).
   - 그림: tools/joker/cut.py → assets/castle/jk.webp(405칸)·jk_clone.webp(220칸)·jk_face.webp, assets/boss/jk_{card,fx,floor,mark}.webp
   - 실시간 틀은 28z-cafegame(sggBegin/sggEnd, G.ext=1), 늦게 뜨는 피해 숫자는 sgHit, 바닥 칸은 28zi alBase */
/* 칸: 0·1 서기 2 카드 돌리기 3~8 걷기 9 카드 모으기 10·11 뿌리기 12 섞기 13 윙크 14 튕김 15 메롱 16 폭소 17~20 휘두르기 21 하트 22 스페이드 23 황금 24 금 감 25 기절 26 맞음 */
Object.assign(EN.joker,{ws:'assets/castle/jk.webp?v=1',S:405,hd:1,lf:1,wf:{d:[0,1],u:[0,1],l:[3,4,5,6,7,8]},rage:null,sty:3,full:'assets/boss/intro/joker2.webp?v=1',src:'assets/boss/intro/joker2.webp?v=1',pc:'#5a1030',pc2:'rgba(255,190,90,.3)',bc:['#ff4a5a','#ffd84a','#fff4e0','#3a2440'],pose(u,now){
 const G=D.sgg&&D.sgg.b===u?D.sgg:null;
 if(G&&G.k==='cards'){if(G.st!=='run')return 9;const e=G.t-G.pt;if(G.ph==='show')return e<160?10:11;if(G.ph==='flip')return 11;if(G.ph==='mix')return Math.floor(now/170)%2?12:11;if(G.ph==='pick')return now%2600<1700?2:1;return e<650?2:G.sel.k==='heart'?26:Math.floor(now/260)%2?15:16}
 if(G&&G.k==='prank'){if(G.st!=='run')return Math.floor(now/300)%2?16:15;if(G.ph==='gold')return 23;if(G.ph==='crack')return 24;if(G.ph==='warn')return jkShown(G)?22:21;return Math.floor(now/240)%2?16:15}
 if(u.down>0){if(!u._jd)u._jd=now;return now-u._jd<380?26:25}u._jd=0;
 const z=u.jkA;if(z){const k=Math.floor((now-z.at)/z.dt);if(k<z.L.length)return z.L[k];u.jkA=null}
 if(u.lt&&now-u.lt<480){const e=now-u.lt;return e<90?17:e<160?18:e<290?19:20}
 const W=D.warn&&D.warn.u===u.id?D.warn:null;if(W&&W.jk)return W.jk==='fake'?(W.sw?16:W.cd<=1?13:2):16;
 if(u.ax!=null&&now-(u.at||0)<360)return 3+Math.floor(now/80)%6;
 return now%1700<1000?0:1}});
Object.assign(BFACE,{joker:'assets/castle/jk_face.webp?v=1'});
{const _bs=bossScale;bossScale=function(u){const r=_bs.apply(this,arguments);return u&&u.type==='joker'?1.85:r}}
{const _m=bMid;bMid=function(b){const r=_m.apply(this,arguments);if(b&&b.type==='joker')r[1]-=48;return r}}
/* 분신 */
EN.jk_clone={...EN.slime,n:'조커 분신',hp:Math.round(EN.slime.hp*1.5),atk:Math.round(EN.slime.atk*1.2),def:Math.round(EN.slime.def*1.2),xp:EN.slime.xp,gd:[4,8],grid:null,ws:'assets/castle/jk_clone.webp?v=1',S:220,lf:1,wf:{d:[0,1],u:[0,1],l:[2,3,4,5,6,7],a:[8,9,10,11]},hurt:12,atk2:1};ENMAT.jk_clone='ess';
{const _w=walkDraw;walkDraw=function(x,u,q,vx,vy,T,now){if(u&&u.type==='jk_clone'){const cx=vx*T+16,by=vy*T+T;x.save();x.translate(cx,by);x.scale(1.8,1.8);x.translate(-cx,-by-1);x.globalAlpha*=.88;try{return _w.apply(this,arguments)}finally{x.restore()}}return _w.apply(this,arguments)}}
{const _w=bossWin;bossWin=function(u){if(u&&u.type==='joker'&&D)for(const z of D.units)if(z.jkc===u.id&&z.on){z.on=false;z.hp=0}return _w.apply(this,arguments)}}

const JKC=['back','heart','spade','dia','club','star'],JKN={heart:'♥ 하트',spade:'♠ 스페이드',dia:'♦ 다이아',club:'♣ 클로버',star:'★ 조커'};
const JKT={show:2600,flip:420,pick:8000,rev:1900},JKMIX=[[5,560],[7,430]];         // 앞면 보여 주기 · 뒤집기 · 고르기 · 결과(ms) · 막별 [섞는 횟수, 한 번 시간]
const JKW=[2500,2200,2000,2900,1700,2600],JKSW=[3,5],JKSWT=1150;                   // 마지막 장난: 회차별 시간(ms) · 바꿔치기 회차 · 바꾸는 시각
const jkIm=k=>bpI('jk_'+k),jkCd=()=>CARDA.play();
const jkAct=(u,L,dt=130)=>{u.jkA={at:performance.now(),L,dt}};
const jkEase=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
/* (sx,sy)에서 걸어서 닿는, f 를 만족하는 칸 */
function jkFlood(sx,sy,f){const s=new Set([sx+','+sy]),q=[[sx,sy]],r=[[sx,sy]];while(q.length){const [x,y]=q.shift();for(const [i,j] of D4){const X=x+i,Y=y+j,k=X+','+Y;if(s.has(k)||!dWalk(X,Y)||!f(X,Y))continue;s.add(k);q.push([X,Y]);r.push([X,Y])}}return r}
const jkLead=()=>D.chief&&D.chief.on&&D.chief.hp>0?D.chief:D.lead;
/* 보스를 (tx,ty) 근처, bad 칸과 안 겹치게 */
function jkSeat(b,tx,ty,bad){let q=null;for(let X=tx-7;X<=tx+7;X++)for(let Y=ty-5;Y<=ty+4;Y++){if(!bigFree(X,Y,2,b)||bad(X,Y))continue;const s=Math.abs(X-tx)+Math.abs(Y-ty)*1.6;if(!q||s<q.s)q={X,Y,s}}return q}

/* ===== ① 카드 뽑기 ===== */
SGG.cards=function(b){const L=jkLead();if(!L)return false;const A=onMap('a').filter(a=>a.hp>0);let best=null;
 for(const [dx,up,dn] of [[3,4,2],[3,3,2],[2,4,2],[2,3,1]])for(let cx=L.x-10;cx<=L.x+10&&(!best||best.dx===dx);cx++)for(let cy=L.y-9;cy<=L.y+9;cy++){if(!dWalk(cx,cy))continue;const O=[[cx-dx-1,cy-up],[cx+dx,cy-up],[cx-dx-1,cy+dn],[cx+dx,cy+dn]];
   if(!O.every(([x,y])=>[[0,0],[1,0],[0,1],[1,1]].every(([i,j])=>dWalk(x+i,y+j))))continue;const s=Math.abs(cx-L.x)+Math.abs(cy-L.y);if(best&&best.s<=s)continue;
   if(!O.every(([x,y])=>sggDist([cx,cy],[x+(x<cx?1:0),y+(y<cy?1:0)],new Set)!=null)||sggDist([L.x,L.y],[cx,cy],new Set)==null&&(cx!==L.x||cy!==L.y))continue;best={cx,cy,O,s,dx,up}}
 if(!best)return false;const {cx,cy,O}=best,inC=(X,Y)=>O.some(([x,y])=>X+1>=x&&X<=x+1&&Y+1>=y&&Y<=y+1),st=jkSeat(b,cx-1,cy-4,(X,Y)=>inC(X,Y)||Math.max(Math.abs(X+.5-cx),Math.abs(Y+.5-cy))<2.6);if(!st)return false;
 stepUnit(b,st.X,st.Y);b.face=2;
 const bad=['spade','dia','club','star'].sort(()=>Math.random()-.5).slice(0,3),K=['heart',...bad].sort(()=>Math.random()-.5),[mn,md]=JKMIX[b.act===2?1:0];
 const G={k:'cards',ext:1,cx,cy,O,C:K.map((k,i)=>({k,s:i})),ph:'show',pt:0,mn,md,mi:0,tip:'카드를 잘 봐 두세요!',
  tick(G){const e=G.t-G.pt;
   if(G.ph==='show'&&e>=JKT.show){G.ph='flip';G.pt=G.t;jkCd()}
   else if(G.ph==='flip'&&e>=JKT.flip){G.ph='mix';G.pt=G.t;jkSwap(G)}
   else if(G.ph==='mix'&&e>=G.md){const [p,q]=G.sw,s=p.s;p.s=q.s;q.s=s;G.sw=null;G.pt=G.t;if(++G.mi>=G.mn){G.ph='pick';SFX.play('coin')}else jkSwap(G)}
   else if(G.ph==='pick'){const s=Math.ceil((JKT.pick-e)/1000);if(s<=3&&s>0&&s!==G.sec){G.sec=s;SFX.play('ui')}if(e>=JKT.pick){G.late=1;jkPick(G,pick(G.C))}}
   else if(G.ph==='rev'&&e>=JKT.rev)jkCardEnd(G)},
  step(G,x,y){if(G.ph!=='pick')return;const c=G.C.find(c=>{const [X,Y]=G.O[c.s];return x>=X&&x<=X+1&&y>=Y&&y<=Y+1});if(c)jkPick(G,c,[x,y])}};
 dlog('조커가 카드 4장을 깔아요 · 앞면을 외워 두고, 섞인 뒤에 한 장을 밟으세요 · ♥ 하트를 찾으면 파티가 회복돼요','red');
 const r=sggBegin(b,G,b.jkS?'한 판 더! 이번엔 더 잘 보라고~':'잘 봐 둬. 눈 깜빡이면… 전부 꽝이야! 히히!');b.jkS=1;
 /* 파티를 카드 한가운데로 */const P=[[0,0],[-1,0],[1,0],[0,1],[0,-1]].map(([i,j])=>[cx+i,cy+j]).filter(([x,y])=>dWalk(x,y));[D.lead,...sggParty()].forEach((u,i)=>{const p=P[i]||P[0];stepUnit(u,p[0],p[1])});syncLead(true);return r};
function jkSwap(G){let p,q;do{[p,q]=[...G.C].sort(()=>Math.random()-.5)}while(G.last&&G.last===[p.k,q.k].sort().join());G.last=[p.k,q.k].sort().join();G.sw=[p,q];jkCd()}
function jkPick(G,c,at){G.sel=c;const [X,Y]=G.O[c.s];G.at=at||[X,Y];G.ph='rev';G.pt=G.t;SFX.play('coin');jkCd();D.shake={at:performance.now(),amp:3}}
function jkCardEnd(G){const b=G.b,c=G.sel,O=G.O;/* 발동하는 카드들과 그 자리 */const L=(c.k==='star'?G.C.filter(z=>z!==c):[c]).map(z=>({k:z.k,c:z===c?G.at:[O[z.s][0],O[z.s][1]]}));sggEnd(G);if(!D)return;
 if(G.late)dlog('시간이 다 돼서 조커가 대신 골랐어요','red');dlog(`${JKN[c.k]} 카드!${c.k==='star'?' 나머지 카드가 전부 발동해요':''}`,c.k==='heart'?'ok':'red');
 if(c.k==='star')bSay(b,'대박! 전부 다 발동이야~!',250);
 const rays=[],bombs=[];for(const z of L){
  if(z.k==='heart'){withB(b,99,99,2,()=>{for(const a of onMap('a'))if(a.hp>0)heal(a,a.maxhp*.2)});dlog('파티 체력이 20% 회복됐어요','ok');SFX.play('heal');if(c.k==='heart'){jkAct(b,[26,26,1,1],200);dpop(b.id,'쳇!','skill')}}
  else if(z.k==='club')jkClones(b,z.c);
  else if(z.k==='spade')rays.push(z.c);else if(z.k==='dia')bombs.push(z.c)}
 if(rays.length||bombs.length)jkBlast(b,rays,bombs);hud();draw()}
/* 칼날·폭탄 예고 */
function jkRay(c){const R=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){if(!i&&!j)continue;const t=[];for(let n=1;n<=7;n++){const X=c[0]+i*n,Y=c[1]+j*n;if(!dWalk(X,Y))break;t.push([X,Y])}if(t.length)R.push({d:[i,j],t})}return R}
function jkBlast(b,rays,bombs){const s=new Set,t=[],add=p=>{const k=p+'';if(!s.has(k)&&dWalk(...p)){s.add(k);t.push(p)}},R=rays.map(c=>({c,L:jkRay(c)}));for(const r of R){add(r.c);for(const l of r.L)l.t.forEach(add)}
 for(const c of bombs)for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(Math.hypot(i,j)<=2.4)add([c[0]+i,c[1]+j]);
 const two=R.length&&bombs.length,nm=two?'칼날과 폭탄':R.length?'카드 칼날':'다이아 폭탄';dlog(`${nm} · ${two?4:3}턴 뒤에 터져요 · 붉은 칸에서 나가세요 · 끊을 수 없어요`,'red');
 return bWarn(b,{k:'jk_blast',jk:'blast',nm,stop:'no',cd:two?4:3,t,R,bombs,res(u,W){const dl=a=>{let v=1e9;for(const r of W.R)v=Math.min(v,60+42*Math.max(Math.abs(a.x-r.c[0]),Math.abs(a.y-r.c[1])));for(const c of W.bombs)if(Math.hypot(a.x-c[0],a.y-c[1])<=2.4)v=Math.min(v,110);return v};
   jkAct(u,[15,16,16,16],200);sgHit(u,W.t,W.bombs.length?1.05:.85,W.nm,dl);if(!D)return;for(const r of W.R)sgFx({k:'jk_blade',c:r.c,L:r.L,dur:560});for(const c of W.bombs)sgFx({k:'jk_boom',c,dur:640});SFX.play('slash');sgBoom(W.bombs.length?100:60,W.bombs.length?8:4,()=>{for(const c of W.bombs)fxBurst(c[0]*32+16,c[1]*32+16,['#ff3a4a','#ffd84a','#fff4e0'],22,130,700)});u.lastW=D.turn}})}
/* 분신: 최대 둘, 10턴 뒤 사라짐 */
function jkClones(b,c){const n=2-D.units.filter(z=>z.jkc===b.id&&z.on&&z.hp>0).length;let k=0;for(let i=0;i<n;i++){const f=bSpawn('jk_clone',c[0]+(i?1:0),c[1]+i,{jkc:b.id,jkT:D.turn+10});if(!f)continue;f.hp=f.maxhp=Math.max(1,Math.round(b.maxhp*.05));sgFx({k:'jk_smoke',c:[f.x,f.y],dur:760});k++}
 if(k){SFX.play('roar');dlog(`조커의 분신 ${k}명이 나타났어요! 10턴이 지나면 사라져요`,'red')}else dlog('분신이 이미 가득해서 아무 일도 없었어요','ok')}

/* ===== ② 가짜 안전지대 ===== */
function jkFake(u){const [cx,cy]=bCen(u),bx=Math.round(cx-.5),by=Math.round(cy-.5),L=D.lead;if(!L)return false;
 const R=jkFlood(L.x,L.y,(x,y)=>Math.abs(x-cx)<=13&&Math.abs(y-cy)<=10).filter(([x,y])=>!(x>=u.x&&x<u.x+2&&y>=u.y&&y<u.y+2));if(R.length<30)return false;
 const sh=pick(['col','row','chk'].filter(k=>k!==u.jkSh));u.jkSh=sh;const B=(x,y)=>[Math.floor((x-u.x+40)/2),Math.floor((y-u.y+40)/2)],o=Math.floor(Math.random()*2),col=(x,y)=>{const [i,j]=B(x,y);return((sh==='col'?i:sh==='row'?j:i+j)+o)&1};
 const bad=R.filter(p=>col(...p)),ok=R.filter(p=>!col(...p));if(bad.length<8||ok.length<8)return false;
 /* 문양 자리: 안전한 2×2 칸마다 하나 */const M=new Map;for(const [x,y] of ok){const k=B(x,y)+'',m=M.get(k)||[0,0,0];m[0]+=x;m[1]+=y;m[2]++;M.set(k,m)}const em=[...M.values()].filter(m=>m[2]>=3).map(m=>[m[0]/m[2],m[1]/m[2]]);
 const fk=!u.jkF||Math.random()<.6;u.jkF=1;if(!D.sgSeen||!D.sgSeen.jk_fake)sgFirst(u,'jk_fake',null,'초록 칸이 안전해 보여도, 조커 문양이 깜빡이면 가짜예요 · 터지기 직전에 뒤바뀌어요');
 dlog('바닥이 빨강과 초록으로 나뉘어요! 3턴 뒤 폭발 · 안전한 칸에 조커 문양이 깜빡이는지 잘 보세요','red');
 return bWarn(u,{k:'jk_fake',jk:'fake',nm:'조커의 무대',stop:'no',cd:3,t:bad,ok,em,fk,res(u,W){if(!fk)return jkFloorBoom(u,W);
   jkAct(u,[13,14,14,15,15,16,16,16],150);SFX.play('coin');setTimeout(()=>{if(D)SFX.play('warn')},180);D.jkSn={at:performance.now()+200,t:[...W.t,...W.ok]};
   if(!u.jkL){u.jkL=1;bSay(u,'설마 그걸 진짜로 믿은 거야?',750)}else dpop(u.id,'속았지?','crit');dlog(`딱! 위험한 칸과 안전한 칸이 뒤바뀌었어요 · ${u.act===2?1:2}턴 안에 옮기세요`,'red');
   bWarn(u,{k:'jk_fake',jk:'fake',nm:'뒤바뀐 무대',sw:1,stop:'no',cd:u.act===2?1:2,t:W.ok,ok:W.t,em:[],res:jkFloorBoom})}})}
function jkFloorBoom(u,W){jkAct(u,[15,16,16,16],180);const [cx,cy]=bCen(u);sgHit(u,W.t,.9,W.nm,a=>60+22*Math.hypot(a.x-cx,a.y-cy));if(!D)return;sgFx({k:'jk_tiles',t:W.t,c:[cx,cy],dur:760});sgBoom(110,6);u.lastW=D.turn}

/* ===== ③ 조커의 마지막 장난 ===== */
SGG.prank=function(b){const L=jkLead();if(!L)return false;const RX=10,RY=7;let q=null;const base=jkFlood(L.x,L.y,(x,y)=>Math.abs(x-L.x)<=9&&Math.abs(y-L.y)<=9);
 for(const [x,y] of base){let n=0;for(let i=-6;i<=6;i++)for(let j=-5;j<=5;j++)if(dWalk(x+i,y+j))n++;let nr=true;for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])if(!dWalk(x+i,y+j))nr=false;if(!nr)continue;const s=n-(Math.abs(x-L.x)+Math.abs(y-L.y))*1.2;if(!q||s>q.s)q={x,y,s,n}}
 if(!q||q.n<60)return false;const cx=q.x,cy=q.y,R=jkFlood(cx,cy,(x,y)=>Math.abs(x-cx)<=RX&&Math.abs(y-cy)<=RY),set=new Set(R.map(String)),col=(x,y)=>(Math.floor((x-cx+31)/3)+Math.floor((y-cy+31)/3))&1;
 const st=jkSeat(b,cx-1,cy-4,(X,Y)=>Math.max(Math.abs(X+.5-cx),Math.abs(Y+.5-cy))<3.2);if(!st)return false;stepUnit(b,st.X,st.Y);b.face=2;
 const G={k:'prank',ext:1,cx,cy,R,set,col,ph:'idle',pt:0,pd:900,n:0,miss:0,at0:performance.now(),tip:'조커가 든 카드의 색이 폭발해요! 반대 색으로!',
  block:(x,y)=>!set.has(x+','+y),
  tick(G){const e=G.t-G.pt;
   if(G.ph==='idle'&&e>=G.pd){if(G.n>=JKW.length){G.ph='gold';G.pt=G.t;SFX.play('roar');dlog('조커가 황금 조커 카드를 꺼냈어요!','red');return}
     let c=Math.random()<.5?1:0;if(G.c1===G.c2&&G.c1!=null&&c===G.c1)c=1-c;/* 같은 색은 두 번까지만 */G.c2=G.c1;G.c1=c;G.c=c;G.sw=JKSW.includes(G.n);G.swd=0;G.ph='warn';G.pt=G.t;SFX.play('warn');jkCd()}
   else if(G.ph==='warn'){if(G.sw&&!G.swd&&e>=JKSWT){G.swd=1;SFX.play('coin');SFX.play('warn')}if(e>=JKW[G.n]){G.ph='boom';G.pt=G.t;SFX.play('boom');D.shake={at:performance.now(),amp:7};const l=D.lead;if(l&&col(l.x,l.y)===G.c){G.miss++;jkPrankHit(G)}else if(l)dpop(l.id,'회피!','skill')}}
   else if(G.ph==='boom'&&e>=620){G.n++;G.ph='idle';G.pt=G.t;G.pd=520}
   else if(G.ph==='gold'){if(e%300<45)D.shake={at:performance.now(),amp:2+e/600};if(e>=2300){G.ph='crack';G.pt=G.t;SFX.play('brk');D.shake={at:performance.now(),amp:6}}}
   else if(G.ph==='crack'&&e>=1500)jkPrankEnd(G)}};
 dlog('조커의 마지막 장난! 조커가 든 카드와 같은 색 바닥이 폭발해요 · 하트면 검은 바닥, 스페이드면 빨간 바닥으로 · 그동안 조커는 무적이에요','red');
 const r=sggBegin(b,G,'마지막 장난이야! 이 무대 전체가 내 카드라고!');const P=[[0,0],[-1,0],[1,0],[0,1],[0,-1]];[D.lead,...sggParty()].forEach((u,i)=>stepUnit(u,cx+P[i][0],cy+P[i][1]));syncLead(true);return r};
/* 지금 들고 있는 카드의 색: 바꿔치기 회차는 처음에 반대 색을 보여 줌 (0 빨강·하트, 1 검정·스페이드) */
const jkShown=G=>G.sw&&!G.swd?1-G.c:G.c;
/* 이 장난으로는 쓰러지지 않음(체력 1은 남음) */
function jkPrankHit(G){for(const a of onMap('a')){if(a.hp<=0)continue;const v=Math.min(a.hp-1,Math.round(a.maxhp*.14));if(v>0){a.hp-=v;dpop(a.id,'-'+v,'dmg');fxBurst(a.x*32+16,a.y*32+10,['#ff3a4a','#ffd84a','#fff'],8,80,420)}}SFX.play('hurt');dlog('폭발에 휩쓸렸어요! 파티 체력이 14%씩 깎였어요','red');dSync();hud()}
function jkPrankEnd(G){const b=G.b,[cx,cy]=bCen(b);sgFx({k:'jk_floorend',R:G.R,col:G.col,cx:G.cx,cy:G.cy,dur:900});sggEnd(G);if(!D)return;b.down=4;b.brk=0;b._jd=0;D.jkcap=performance.now();sgFx({k:'jk_boom',c:[cx-.5,cy-2],w:7,dur:700});SFX.play('boom');SFX.play('lvup');D.shake={at:performance.now(),amp:13};for(let i=0;i<3;i++)fxBurst(cx*32+16,cy*32-40,['#ffd84a','#fff4c0','#ff4a5a','#b06aff'],20,150,900);
 dlog('황금 카드가 과부하로 터졌어요! 조커가 4턴 동안 기절해요 · 받는 피해 1.5배','gold');bSay(b,'으으… 장난이… 너무 심했나…',1300);sggSettle(500)}
/* 카드를 고르기 전에는 제자리(방향만 돌림) */
{const _s=sggMove;sggMove=function(dx,dy){const G=D.sgg;if(G&&G.k==='cards'&&G.st==='run'&&G.ph!=='pick'){const L=D.lead,f=D4.findIndex(o=>o[0]===dx&&o[1]===dy);if(L&&f>=0)L.face=f;return}return _s.apply(this,arguments)}}

BMUL.joker=[1.6,1.1];/* 예전 체력으로는 15턴이면 끝나 패턴을 다 못 봄 → 약 25턴 */
const JKORD=['cards','fake','fake'];
BPAT.joker={cd:[4,3],
 init(u){u.marks=[.5,.2];u.jkI=0;u.lastW=D.turn-1},
 tick(b){if(D.sgg)return;const r=b.hp/b.maxhp;for(const z of D.units)if(z.jkc===b.id&&z.on&&z.hp>0&&D.turn>=z.jkT){z.on=false;z.hp=0;sgFx({k:'jk_smoke',c:[z.x,z.y],dur:760})}
  if(b.act===1&&r<=.5){bActGo(b,2,'진짜 쇼 타임','이제부터가 진짜 쇼야! 눈 크게 뜨라고~');b.jkI=0;let k=0;for(const [i,t] of BINFO.castle.min.entries())if(bSpawn(t,b.x+(i?3:-2),b.y+1))k++;if(k)dlog(`조커가 카드 병사 ${k}명을 불러냈어요!`,'red');return}
  if(!b.jkP&&r<=.2&&!b.binv&&!(b.down>0)&&!D.busy){b.jkP=1;if(SGG.prank(b))return}},
 start(u){for(let i=0;i<JKORD.length;i++){const k=JKORD[(u.jkI||0)%JKORD.length];u.jkI=(u.jkI||0)+1;let ok=false;try{ok=k==='cards'?SGG.cards(u):jkFake(u)}catch(e){console.error('joker',k,e)}if(ok)return true}return bossStart(u,'slam')},
 info(b){const n=D.units.filter(z=>z.jkc===b.id&&z.on&&z.hp>0).length;return n?`분신 ${n}명`:''}};

/* ===================== 그리기 ===================== */
function jkSpr(x,k,w0,h0,fr,cx,cy,w,o={}){const im=jkIm(k);if(!im)return;const h=w*h0/w0*(o.sy==null?1:o.sy);x.save();if(o.a!=null)x.globalAlpha*=Math.max(0,Math.min(1,o.a));x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.translate(cx,cy);if(o.r)x.rotate(o.r);if(o.sx!=null)x.scale(o.sx,1);x.drawImage(im,fr*w0,0,w0,h0,-w/2,-h/2,w,h);x.restore()}
/* 거대 카드 한 장: f 1 앞면 ~ 0 뒷면(가운데로 접히며 뒤집힘) */
function jkCard(x,T,k,cx,cy,f,o={}){const s=o.s||1,w=T*2.15*s,l=o.lift||0,sx=Math.max(.04,Math.abs(2*f-1));x.save();x.globalAlpha*=(o.a==null?1:o.a)*.35;x.fillStyle='#0a0408';x.beginPath();x.ellipse(cx,cy+T*.12,w*.5*sx*(1+l*.1),T*1.15*s,0,0,7);x.fill();x.restore();
 if(o.glow){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(cx,cy,T*.3,cx,cy,T*2.2);g.addColorStop(0,`rgba(${o.glow},.75)`);g.addColorStop(1,`rgba(${o.glow},0)`);x.fillStyle=g;x.beginPath();x.arc(cx,cy,T*2.2,0,7);x.fill();x.restore()}
 jkSpr(x,'card',240,340,f>=.5?JKC.indexOf(k):0,cx,cy-l*T,w,{sy:.86,sx,a:o.a,r:o.r})}
function jkPos(G,c){const [X,Y]=G.O[c.s],A=[X+1,Y+1];if(!G.sw||!G.sw.includes(c))return[...A,0];const o=G.sw[0]===c?G.sw[1]:G.sw[0],[P,Q]=G.O[o.s],t=jkEase((G.t-G.pt)/G.md),B=[P+1,Q+1],dx=B[0]-A[0],dy=B[1]-A[1],n=Math.hypot(dx,dy)||1,h=Math.sin(Math.PI*t)*1.35;return[A[0]+dx*t-dy/n*h,A[1]+dy*t+dx/n*h*.8,Math.sin(Math.PI*t)*(G.sw[0]===c?.5:.15)]}
function jkFloorDraw(x,T,now){const G=D.sgg;
 if(G&&G.k==='cards'){const run=G.st==='run',e=run?G.t-G.pt:0,L=G.C.map(c=>[c,jkPos(G,c)]).sort((a,b)=>a[1][2]-b[1][2]||a[1][1]-b[1][1]);for(const [c,[px,py,l]] of L){const i=G.C.indexOf(c);let f=1,o={lift:l};
   if(!run){const k=G.st==='ready'?jkEase((G.t-i*140)/420):0;if(k<=0)continue;o.a=k;o.lift=(1-k)*4;o.r=(1-k)*(i%2?1.2:-1.2)}
   else if(G.ph==='flip')f=1-jkEase((e-i*30)/(JKT.flip-90));else if(G.ph==='mix'||G.ph==='pick')f=0;
   else if(G.ph==='rev'){const me=c===G.sel;f=jkEase((e-(me?80:850))/320);if(me){o.glow=c.k==='heart'?'255,120,140':c.k==='star'?'255,215,90':'190,90,255';o.s=1+.1*Math.sin(Math.min(1,e/500)*Math.PI)}else if(G.sel.k!=='star')o.a=e>1250?Math.max(.25,1-(e-1250)/400):1}
   if(G.ph==='pick'&&run){const on=D.lead&&Math.abs(D.lead.x+.5-px)<2.2&&Math.abs(D.lead.y+.5-py)<2.2;o.lift=.06+.05*Math.sin(now/260+i);if(on)o.glow='255,225,120'}
   jkCard(x,T,c.k,px*T,py*T,f,o)}}
 if(G&&G.k==='prank')jkBoard(x,T,now,G.R,G.col,G.cx,G.cy,G);
 for(const f of D.sgfx||[]){const t=now-f.at,e=t/f.dur;if(e<0||e>=1)continue;
  if(f.k==='jk_floorend'){x.save();x.globalAlpha=1-e;jkBoard(x,T,now,f.R,f.col,f.cx,f.cy,{ph:'end'});x.restore()}
  else if(f.k==='jk_tiles'){x.save();x.globalCompositeOperation='lighter';for(const [X,Y] of f.t){const d=t-60-22*Math.hypot(X-f.c[0],Y-f.c[1]);if(d<0||d>460)continue;const a=1-d/460;x.fillStyle=`rgba(255,70,80,${.75*a})`;x.fillRect(X*T+1,Y*T+1,T-2,T-2);const h=T*1.5*Math.sin(Math.min(1,d/300)*Math.PI);x.fillStyle=`rgba(255,220,130,${.8*a})`;x.beginPath();x.moveTo(X*T+T*.2,Y*T+T*.85);x.lineTo(X*T+T*.5,Y*T+T*.85-h);x.lineTo(X*T+T*.8,Y*T+T*.85);x.fill()}x.restore()}}
 const q=D.jkSn;if(q){const e=(now-q.at)/420;if(e>=1)D.jkSn=null;else if(e>0){x.save();x.globalCompositeOperation='lighter';x.fillStyle=`rgba(255,240,200,${.6*(1-e)})`;for(const [X,Y] of q.t)x.fillRect(X*T,Y*T,T,T);x.restore()}}}
/* 카드 바닥: 3×3 칸이 타일 한 장 */
function jkBoard(x,T,now,R,col,cx,cy,G){const im=jkIm('floor');if(!im)return;x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';const ph=G.ph,e=G.t-G.pt,open=G.at0?Math.min(1,(now-G.at0)/900):1,sh=ph==='warn'?jkShown(G):-1,k=ph==='warn'?e/JKW[G.n]:0;
 x.beginPath();for(const [X,Y] of R)x.rect(X*T-.3,Y*T-.3,T+.6,T+.6);x.clip();const S=new Map;for(const [X,Y] of R){const i=Math.floor((X-cx+31)/3),j=Math.floor((Y-cy+31)/3);S.set(i+','+j,[i,j])}
 for(const [i,j] of S.values()){const X=i*3-31+cx,Y=j*3-31+cy;if(open<1&&Math.hypot(X+1-cx,Y+1-cy)>open*14)continue;const c=(i+j)&1,hot=ph==='gold'||ph==='crack'||c===sh,brk=ph==='boom'&&c===G.c||ph==='end',box=()=>x.fillRect(X*T,Y*T,T*3,T*3);x.drawImage(im,(brk?4+c:hot?2+c:c)*240,0,240,240,X*T,Y*T,T*3,T*3);
  if(ph==='boom'&&c===G.c){const a=1-Math.min(1,e/420);if(a>0){x.fillStyle=`rgba(255,${c?150:200},${c?255:120},${.85*a})`;box()}}
  else if(hot){const p=ph==='warn'?.12+.42*k:.2+.25*Math.min(1,e/2000);x.fillStyle=`rgba(${c?'190,70,255':'255,60,40'},${p*(.65+.35*Math.sin(now/(k>.7||ph!=='warn'?55:130)))})`;box()}
  else if(ph==='warn'){x.fillStyle=`rgba(140,255,170,${.14+.07*Math.sin(now/150)})`;box()}}
 x.restore()}
/* 예고 바닥 */
function jkWarn(x,T,now,W){const urg=W.cd<=1;if(W.jk==='fake'){x.fillStyle=`rgba(90,255,150,${.2+.05*Math.sin(now/260)})`;x.beginPath();for(const [X,Y] of W.ok)x.rect(X*T,Y*T,T,T);x.fill();alBase(x,T,W.t,now,.34,urg);
  /* 가짜 표시: 초록 칸에서 잠깐씩 떠오르는 조커 문양 */if(W.fk)W.em.forEach(([X,Y],i)=>{const p=((now+i*170)%1500)/1500,a=p<.5?Math.sin(p/.5*Math.PI):0;if(a>0)jkSpr(x,'mark',192,192,0,X*T+T/2,Y*T+T/2,T*1.6*(.9+.1*a),{a})});return}
 alBase(x,T,W.t,now,.3,urg);for(const r of W.R){const cx=r.c[0]*T+T/2,cy=r.c[1]*T+T/2;for(const l of r.L){const a=Math.atan2(l.d[1],l.d[0]),d=T*(1.05+.12*Math.sin(now/110)-(urg?.25:0));jkSpr(x,'fx',300,300,0,cx+Math.cos(a)*d,cy+Math.sin(a)*d,T*1.5,{r:a,a:.95})}}}
{const _w=bWarnDraw;bWarnDraw=function(x,T,now,W){if(!W||!W.jk)return _w.apply(this,arguments);try{jkWarn(x,T,now,W)}catch(e){console.error(e);return _w.apply(this,arguments)}}}
{const _o=dOverlay;dOverlay=function(x,T,now){try{if(D)jkFloorDraw(x,T,now)}catch(e){console.error(e)}return _o.apply(this,arguments)}}
function jkTop(x,T,now){const W=D.warn,b=D.units.find(z=>z.type==='joker'&&z.on&&z.hp>0),G=D.sgg;
 if(W&&W.jk==='blast'){for(const c of W.bombs){const cx=c[0]*T+T/2,cy=c[1]*T+T/2,u=W.cd<=1;jkSpr(x,'fx',300,300,u?2:1,cx+(u?Math.sin(now/22)*2:0),cy-T*.45,T*(2+(u?.12*Math.sin(now/60):0)));alBadge(x,cx+T*.95,cy-T*.9,W.cd)}for(const r of W.R)alBadge(x,r.c[0]*T+T/2,r.c[1]*T+T/2,W.cd)}
 if(W&&W.jk==='fake'&&b){const [vx,vy]=vpos(b);alBadge(x,(vx+1)*T,(vy+2)*T+T*.55,W.cd)}
 if(b&&G&&G.b===b){const [vx,vy]=vpos(b);x.save();bPill(x,(vx+1)*T,(vy+2)*T+T*.42,'무적','rgba(120,80,200,.95)','#fff');x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
 for(const f of D.sgfx||[]){const t=now-f.at,e=t/f.dur;if(e<0||e>=1)continue;
  if(f.k==='jk_blade'){for(const l of f.L){const d=Math.min(l.t.length+.4,(t-20)/42);if(d<0)continue;const a=Math.atan2(l.d[1],l.d[0]),en=d>=l.t.length+.4?Math.max(0,1-(t-20-42*(l.t.length+.4))/140):1;jkSpr(x,'fx',300,300,0,(f.c[0]+.5+l.d[0]*d)*T,(f.c[1]+.5+l.d[1]*d)*T,T*1.9,{r:a,a:en})}}
  else if(f.k==='jk_boom'){const k=Math.max(0,(t-70)/(f.dur-70)),w=(f.w||5.4)*T*(.45+.65*(1-(1-k)*(1-k)));if(t>70)jkSpr(x,'fx',300,300,3,(f.c[0]+.5)*T,(f.c[1]+.5)*T,w,{a:k<.55?1:1-(k-.55)/.45})}
  else if(f.k==='jk_smoke')jkSpr(x,'fx',300,300,4,(f.c[0]+.5)*T,(f.c[1]+.1)*T,T*(1.5+1.3*jkEase(e*1.6)),{a:e<.45?1:1-(e-.45)/.55,r:e*.25})}}
{const _b=bossWorld;bossWorld=function(x,T){_b.apply(this,arguments);if(!D)return;try{jkTop(x,T,performance.now())}catch(e){console.error(e)}}}
/* 화면 고정: 안내 글·남은 시간·지금 든 카드 */
function jkHud(x,cv){const G=D.sgg,cap=D.jkcap?performance.now()-D.jkcap:9e9;if(cap>2400&&(!G||G.k!=='cards'&&G.k!=='prank'||G.st==='intro'))return;const now=performance.now();/* 캔버스가 화면보다 클 때가 있어 보이는 부분에만 맞춤 */let W=cv.width,H=cv.height,VX=0,VY=0;{const r=cv.getBoundingClientRect();if(r.width&&r.height){const kx=cv.width/r.width,ky=cv.height/r.height,l=Math.max(0,r.left),t=Math.max(0,r.top),R=Math.min(innerWidth,r.right),B=Math.min(innerHeight,r.bottom);if(R-l>50&&B-t>50){VX=(l-r.left)*kx;VY=(t-r.top)*ky;W=(R-l)*kx;H=(B-t)*ky}}}const s=Math.min(W,H)/720,run=!!G&&G.st==='run',e=run?G.t-G.pt:0;x.save();x.setTransform(1,0,0,1,VX,VY);x.textAlign='center';x.textBaseline='middle';
 const txt=(t,X,Y,px,c,o='#2a0814')=>{x.font=`900 ${Math.round(px)}px ${BFONT}`;x.lineJoin='round';x.lineWidth=px*.28;x.strokeStyle=o;x.strokeText(t,X,Y);x.fillStyle=c;x.fillText(t,X,Y)},bar=(Y,k,c)=>{const w=360*s,h=15*s;x.fillStyle='#2a0814';x.fillRect(W/2-w/2-4*s,Y-4*s,w+8*s,h+8*s);x.fillStyle='rgba(255,244,224,.25)';x.fillRect(W/2-w/2,Y,w,h);x.fillStyle=c;x.fillRect(W/2-w/2,Y,w*Math.max(0,k),h)},Y0=H*.86;
 if(cap<=2400){const k=Math.min(1,cap/160);x.globalAlpha=cap>1900?(2400-cap)/500:1;txt('카드 과부하! 조커 기절',W/2,H*.62,44*s*(1.6-.6*k),'#ffe07a')}
 else if(!run)txt(G.tip,W/2,Y0,30*s*(1+.04*Math.sin(now/90)),'#fff2a8');
 else if(G.k==='cards'){
  if(G.ph==='show'||G.ph==='flip')txt('카드를 잘 봐 두세요!',W/2,Y0,36*s,'#fff2a8');else if(G.ph==='mix')txt(`섞는 중… ${G.mi+1} / ${G.mn}`,W/2,Y0,34*s,'#ffd0d8');
  else if(G.ph==='pick'){const l=(JKT.pick-e)/1000;txt('♥ 하트를 찾아 밟으세요!',W/2,Y0,36*s,'#a8ffb8');bar(Y0+30*s,l*1000/JKT.pick,l<=3?'#ff5a5a':'#ffd86a');txt(String(Math.ceil(l)),W/2+215*s,Y0+37*s,30*s,l<=3?'#ff7a6a':'#fff')}
  else if(e>420){const k=G.sel.k,z=1+.5*Math.max(0,1-(e-420)/200);txt(JKN[k]+'!',W/2,Y0,48*s*z,k==='heart'?'#ff9ab0':k==='star'?'#ffe07a':'#d8a8ff');txt({heart:'파티 체력 20% 회복',spade:'카드 칼날이 사방으로!',dia:'폭탄이 떨어져요!',club:'조커의 분신이 나타나요!',star:'나머지 카드가 전부 발동!'}[k],W/2,Y0+42*s,23*s,'#fff')}}
 else if(G.ph==='warn'){const c=jkShown(G),l=1-e/JKW[G.n],pop=G.swd?1+.35*Math.max(0,1-(e-JKSWT)/250):1;txt(c?'검은 바닥이 터져요!  빨간 바닥으로!':'빨간 바닥이 터져요!  검은 바닥으로!',W/2,Y0,34*s*pop,c?'#e0b8ff':'#ffb0a8');bar(Y0+28*s,l,c?'#b06aff':'#ff5a4a');jkSpr(x,'card',240,340,c?2:1,W/2-345*s,Y0+4*s,62*s*pop,{r:-.08});if(G.swd&&e-JKSWT<900)txt('바꿔치기!',W/2,Y0-44*s,32*s*pop,'#ffe07a')}
 else if(G.ph==='idle'&&G.n)txt(`${G.n} / ${JKW.length}`,W/2,Y0,30*s,'#fff');
 else if(G.ph==='gold')txt('전부 터뜨려 주지!',W/2,Y0,46*s*(1+.05*Math.sin(now/60)),'#ffe07a');else if(G.ph==='crack')txt('어… 어라? 카드가…?!',W/2,Y0,40*s,'#fff');
 x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
{const _s=bossScreen;bossScreen=function(x,cv){_s.apply(this,arguments);if(!D||!D.sgg&&!D.jkcap)return;try{jkHud(x,cv)}catch(e){console.error(e)}}}
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{if(D&&D.units.some(u=>u.type==='joker')){for(const k of['card','fx','floor','mark'])jkIm(k);GIMG(EN.joker.ws);GIMG(EN.jk_clone.ws)}}catch(e){}return r}}
