/* ===================== 슈가 실시간 패턴 2개 (2026-12-29 사용자) =====================
   「마카롱 샌드위치」 : 1페이지 체력 절반(전체 75%)에 한 번. 양쪽에서 마카롱 벽이 좁혀 오고, 위·아래 크림 울타리의 틈으로 빠져나가야 함.
   「주문하신 디저트 나왔습니다」 : 2페이지 체력 절반(전체 25%)에 한 번. 주문서 순서대로 재료 3개를 밟기(10초). 성공 = 슈가가 먹느라 3턴 무방비(그로기 u.down 재사용) / 틀리거나 시간 초과 = 광역 폭발.
   - 하는 동안 D.sgg 가 켜져 있고 턴이 멈춤(move·pAct·worldTurn 을 감쌈): 슈가는 무적이고 때리지 않음, 다른 몹은 잠깐 치워 둠(G.hid). 리더만 턴 없이 걸어 다니고 동료는 발자국을 따라옴.
   - 시간은 대사창·메뉴가 열려 있거나 화면을 떠나면 멈춤.
   - 그림: 재료 6개·접시·주문서·파르페·크림 폭발·마카롱 벽은 사용자 그림(2026-12-29, tools/cafeboss/cut.py 원본폴더 assets/boss). */
const SGOSEC=10,SGODEC=2;                                      // 주문서: 제한 시간(초)·가짜 재료 수
const SGMR=7,SGMH=3,SGMMS=700;                                 // 마카롱: 가운데에서 벽까지 칸 수·위아래 칸 수·한 칸 좁혀 오는 시간(ms)
const SGING=['berry','choco','cherry','whip','lemon','blue'],SGINGN={berry:'딸기',choco:'초콜릿',cherry:'체리',whip:'생크림',lemon:'레몬',blue:'블루베리'};
const sggParty=()=>(D.party||[]).filter(u=>u.on&&u.hp>0&&u!==D.lead);
function sggBegin(b,G,line){if(D.warn&&D.warn.u===b.id)D.warn=null;D.tq=null;const c=D.chief&&D.chief.on&&D.chief.hp>0?D.chief:onMap('a')[0];if(c){D.lead=c;syncLead(false)}for(const u of D.party||[]){u._pre=false;u._held=false}
 for(const k in HELD)delete HELD[k];D.bhint=null;D.bnote=null;b.inv=1;G.b=b;G.st='intro';G.t=0;G.trail=[];G.hid=D.units.filter(z=>z.side==='e'&&z!==b&&z.on&&z.hp>0);for(const z of G.hid)z.on=false;D.sgg=G;document.body.classList.add('sggon');SFX.play('warn');bSay(b,line,300);
 const W=D;let last=performance.now();G.iv=setInterval(()=>{const now=performance.now(),dt=Math.min(120,now-last);last=now;if(D!==W||!D.sgg||D.sgg!==G){clearInterval(G.iv);if(!D||!D.sgg)document.body.classList.remove('sggon');return}
  try{b.inv=1;if(SCREEN!=='dungeon'||D.busy||D.dlgLock||$('#dlg')||!$('#modal').hidden||document.hidden)return;
   G.t+=dt;if(G.st==='intro'){if(G.t>250){G.st='ready';G.t=0}}else if(G.st==='ready'){if(G.t>1100){G.st='run';G.t=0;SFX.play('roar')}}else if(G.st==='run')G.tick(G)}catch(e){console.error('sgg',e);sggEnd(G)}},40);return true}
function sggEnd(G){clearInterval(G.iv);document.body.classList.remove('sggon');if(!D||D.sgg!==G)return;D.sgg=null;const b=G.b;b.inv=0;b.lastW=D.turn;for(const k in HELD)delete HELD[k];
 for(const z of G.hid)if(z.hp>0){const q=freeNear(z.x,z.y,5);if(q){z.x=q[0];z.y=q[1];z.ax=null}z.on=true;if(!D.units.includes(z))D.units.push(z)}}
/* 폭발·압착 뒤: 쓰러진 용병 정리, 전멸 확인 */
function sggSettle(ms){const W=D;setTimeout(()=>{if(D!==W)return;reap();if(!D)return;if(!onMap('a').length){dSync();return wipe()}dSync();hud();draw()},ms)}
const sggBlock=(x,y)=>{const G=D.sgg;return !!(G&&G.block&&G.block(x,y))};
function sggMove(dx,dy){const G=D.sgg,L=D.lead;if(!L||D.busy||D.dlgLock||$('#dlg')||!$('#modal').hidden||pMoving())return;const f=D4.findIndex(o=>o[0]===dx&&o[1]===dy);if(f>=0)L.face=f;if(G.st!=='run')return;
 const nx=L.x+dx,ny=L.y+dy,o=occAt(nx,ny);if(!dWalk(nx,ny)||sggBlock(nx,ny)||(o&&o.side==='e')){D.bump={x:nx,y:ny,at:performance.now()};lunge(L,L.face);draw();return}
 const ox=L.x,oy=L.y;stepUnit(L,nx,ny);if(f>=0)L.face=f;syncLead(true);SFX.play('step');G.trail.unshift([ox,oy]);if(G.trail.length>12)G.trail.pop();
 /* 동료: 리더 발자국을 한 칸씩 뒤따름 */const used=new Set([nx+','+ny]),P=[];for(const [x,y] of G.trail){const k=x+','+y;if(used.has(k)||sggBlock(x,y))continue;used.add(k);P.push([x,y])}
 sggParty().forEach((u,i)=>{const p=P[i];if(p){if(u.x!==p[0]||u.y!==p[1])stepUnit(u,p[0],p[1])}else if(u.x===nx&&u.y===ny)stepUnit(u,ox,oy)});
 if(G.step)G.step(G,nx,ny);draw()}
{const _m=move;move=function(dx,dy){if(D&&D.sgg)return sggMove(dx,dy);return _m.apply(this,arguments)}}
{const _p=pAct;pAct=function(fn){if(D&&D.sgg){if(D.sgg.st==='run')dpop(D.sgg.b.id,'무적','skill');return}return _p.apply(this,arguments)}}
{const _p=pAllySkill;pAllySkill=function(){if(D&&D.sgg)return;return _p.apply(this,arguments)}}
{const _p=pSwitch;pSwitch=function(){if(D&&D.sgg)return;return _p.apply(this,arguments)}}
{const _w=worldTurn;worldTurn=function(){if(D&&D.sgg)return;return _w.apply(this,arguments)}}
/* 리더 → 목표까지 걸음 수(막힌 칸 bl 피함), 못 가면 null */
function sggDist(a,b,bl){const k=(x,y)=>x+','+y,m=new Map([[k(a[0],a[1]),0]]),q=[a];while(q.length){const [x,y]=q.shift(),d=m.get(k(x,y));if(x===b[0]&&y===b[1])return d;if(d>24)return null;for(const [i,j] of D4){const X=x+i,Y=y+j,K=k(X,Y);if(m.has(K)||!dWalk(X,Y)||bl.has(K))continue;const o=occAt(X,Y);if(o&&o.side==='e')continue;m.set(K,d+1);q.push([X,Y])}}return null}

const SGG={
/* ---------- 주문하신 디저트 나왔습니다 ---------- */
order(b){const L=D.chief&&D.chief.on&&D.chief.hp>0?D.chief:D.lead;if(!L)return false;/* 슈가가 화면에 보이게 리더 옆으로 */{let q=null;for(let X=L.x-9;X<=L.x+9;X++)for(let Y=L.y-4;Y<=L.y+3;Y++){if(!bigFree(X,Y,2,b))continue;const dx=Math.abs(X+.5-L.x),dy=Math.abs(Y+.5-L.y+1);if(dx<3)continue;const d=Math.abs(dx-5.5)+dy*1.2;if(!q||d<q.d)q={X,Y,d}}if(q&&(cheb(b,L)>6||Math.abs(b.x+.5-L.x)<3||Math.abs(b.y-L.y)>3))stepUnit(b,q.X,q.Y)}
 const kinds=[...SGING].sort(()=>Math.random()-.5),seq=kinds.slice(0,3),all=kinds.slice(0,3+SGODEC),C=[];
 /* 위쪽 주문서·슈가 그림 뒤에 숨는 칸은 뺌 */for(let i=-7;i<=7;i++)for(let j=-2;j<=5;j++){const X=L.x+i,Y=L.y+j;if(Math.abs(i)+Math.abs(j)<2||!dWalk(X,Y)||occAt(X,Y)/* 2026-12-29 점검: 동료가 선 칸에도 놓지 않음 */||D.ch.some(c=>c.x===X&&c.y===Y)||(b.x-1<=X&&X<=b.x+2&&b.y-3<=Y&&Y<=b.y+2))continue;C.push([X,Y])}
 let best=null,bs=1e9;for(let n=0;n<70;n++){const P=[];for(let k=0;k<60&&P.length<all.length;k++){const c=pick(C);if(c&&!P.some(p=>Math.max(Math.abs(p[0]-c[0]),Math.abs(p[1]-c[1]))<3))P.push(c)}if(P.length<all.length)continue;
  let at=[L.x,L.y],tot=0;for(let i=0;i<3;i++){const bl=new Set(P.filter((_,j)=>j!==i&&j>=i||j>2).map(p=>p+''));const d=sggDist(at,P[i],bl);if(d==null){tot=null;break}tot+=d;at=P[i]}if(tot==null)continue;const s=Math.abs(tot-15);if(s<bs){bs=s;best=P}}
 if(!best)return false;const its=best.map((p,i)=>({x:p[0],y:p[1],k:all[i],at:performance.now()+i*110}));
 dlog('특별 주문! 주문서에 적힌 순서대로 재료를 밟으세요 · 그동안 슈가는 무적이고 공격하지 않아요','red');
 return sggBegin(b,{k:'order',seq,its,i:0,tip:'주문서 순서대로 재료를 밟으세요!',
  tick(G){const left=SGOSEC*1000-G.t,s=Math.ceil(left/1000);if(s<=3&&s!==G.sec&&s>0){G.sec=s;SFX.play('ui')}if(left<=0)sggOrderEnd(G,'time')},
  step(G,x,y){const z=G.its.find(z=>!z.got&&z.x===x&&z.y===y);if(!z)return;if(z.k!==G.seq[G.i]){z.bad=1;return sggOrderEnd(G,'wrong')}z.got=performance.now();G.i++;SFX.play('coin');fxBurst(x*32+16,y*32+10,['#ffe07a','#fff','#ff9ac0'],14,70,520);if(G.i>=3)sggOrderEnd(G,'ok')}},'특별 주문이에요! 이 순서대로 재료 좀 가져다주세요~ 늦으면 손님이 디저트♪')},
/* ---------- 마카롱 샌드위치 ---------- */
mac(b){const L=D.chief&&D.chief.on&&D.chief.hp>0?D.chief:D.lead;if(!L)return false;const home=b.sgHome||[b.x,b.y];let best=null;
 for(let cx=SGMR+1;cx<D.W-SGMR-1;cx++)for(let cy=SGMH+3;cy<D.H-SGMH-3;cy++){let ok=true;for(let i=-SGMR;i<=SGMR&&ok;i++)for(let j=-SGMH-2;j<=SGMH+2;j++)if(!dWalk(cx+i,cy+j)){ok=false;break}if(!ok)continue;const d=Math.abs(cx-L.x)+Math.abs(cy-L.y);if(!best||d<best.d)best={cx,cy,d}}
 if(!best)return false;const {cx,cy}=best;let bp=null;for(let X=1;X<D.W-2;X++)for(let Y=1;Y<D.H-2;Y++){if(!bigFree(X,Y,2,b)||(X>cx-SGMR-4&&X<cx+SGMR+3&&Y>cy-SGMH-5&&Y<cy+SGMH+4))continue;/* 2026-12-29 점검: 아래에 서면 큰 그림이 아래 틈을 가리고, 멀리 서면 화면 밖·파티 카드 밑으로 감 → 식탁 바로 옆(벽 바깥 2칸)에 */const d=Math.min(Math.hypot(X-(cx+SGMR+3),Y-(cy+1)),Math.hypot(X-(cx-SGMR-4),Y-(cy+1)))*4+Math.hypot(X-home[0],Y-home[1])*.1;if(!bp||d<bp.d)bp={X,Y,d}}
 if(!bp)return false;stepUnit(b,bp.X,bp.Y);
 const g=()=>cx-3+Math.floor(Math.random()*5),gu=g();let gd=g();if(gd===gu)gd=gu>cx-1?gu-2:gu+2;
 const G={k:'mac',cx,cy,gu,gd,p:0,tip:'위아래 틈으로 빠져나가세요!',
  block(x,y){if(Math.abs(y-cy)<=SGMH)return x<cx-SGMR+G.p||x>cx+SGMR-G.p;if(Math.abs(y-cy)===SGMH+1&&Math.abs(x-cx)<=SGMR){const q=y<cy?gu:gd;return !(x===q||x===q+1)}return false},
  tick(G){const p=Math.floor(G.t/SGMMS);if(p>G.p&&p<=SGMR){G.p=p;SFX.play('step');D.shake={at:performance.now(),amp:2};
    for(const a of onMap('a')){if(Math.abs(a.y-cy)>SGMH)continue;const lo=cx-SGMR+p,hi=cx+SGMR-p,tx=Math.max(lo,Math.min(hi,a.x));if(tx===a.x)continue;let q=null;for(const j of [0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6]){const Y=a.y+j;if(Math.abs(Y-cy)<=SGMH&&!occAt(tx,Y)){q=[tx,Y];break}}const fc=a.face;stepUnit(a,...(q||[tx,a.y]));a.face=fc;if(a===D.lead){syncLead(true);G.trail=[]}}}
   if(G.t>=(SGMR+1)*SGMMS)sggMacEnd(G)}};
 dlog('마카롱 샌드위치! 양쪽 벽이 다가와요 · 위아래 틈으로 빠져나가세요 · 그동안 슈가는 무적이고 공격하지 않아요','red');
 const r=sggBegin(b,G,'오늘의 신메뉴, 마카롱 샌드위치! 속 재료는… 손님이에요♪');
 /* 파티를 식탁 가운데로 */const S0=[[0,0],[-1,0],[1,0],[0,1]];[D.lead,...sggParty()].forEach((u,i)=>{const o=S0[i]||[0,0];stepUnit(u,cx+o[0],cy+o[1])});syncLead(true);return r}};
function sggOrderEnd(G,why){const b=G.b,its=G.its;sggEnd(G);if(!D)return;
 if(why==='ok'){/* 디저트를 먹으러 리더 옆으로 달려옴(먹는 모습이 화면에 보이게) */{const L=D.lead;let q=null;for(let X=L.x-7;X<=L.x+6;X++)for(let Y=L.y-3;Y<=L.y+2;Y++){if(!bigFree(X,Y,2,b))continue;const dx=Math.abs(X+.5-L.x),dy=Math.abs(Y+.5-L.y);if(dx<2)continue;const d=Math.abs(dx-3)+dy*.8+(X<L.x?0:.3);if(!q||d<q.d)q={X,Y,d}}if(q){b.face=q.X<b.x?3:1;stepUnit(b,q.X,q.Y)}}b.down=3;b.brk=0;b.sgEat=1;b.sgEatAt=performance.now()+600;D.sgcap={t:'주문하신 디저트 나왔습니다!',at:performance.now()};SFX.play('lvup');setTimeout(()=>SFX.play('eat'),700);const [cx,cy]=bCen(b);fxBurst(cx*32+16,cy*32,SGCOL,30,130,900);dlog(`주문 성공! ${b.name}가 디저트를 먹느라 3턴 동안 무방비예요 · 받는 피해 1.5배`,'gold');bSay(b,'어머, 완벽해요! 이건 제가 먼저 한 입만… 냠♪',1100);hud();draw();return}
 const [cx,cy]=bCen(b);dlog(why==='wrong'?'순서가 틀렸어요! 디저트가 폭발해요':'시간이 다 됐어요! 디저트가 폭발해요','red');b.atkAt=performance.now();b.sgMad=performance.now()+2600;
 sgHit(b,onMap('a').map(a=>[a.x,a.y]),1.35,'디저트 폭발',a=>200+30*Math.hypot(a.x-cx,a.y-cy));sgFx({k:'bigboom',c:[cx,cy],its:its.filter(z=>!z.got),dur:1500});sgBoom(200,11,()=>{for(let i=0;i<5;i++)fxBurst(cx*32+16+(Math.random()-.5)*260,cy*32+16+(Math.random()-.5)*200,SGCOL,14,120,800)});
 bSay(b,why==='wrong'?'주문이랑 다르잖아요! 전부 다시 만들 거예요!':'너무 늦었어요~ 그럼 손님을 디저트로 할게요♪',1300);sggSettle(700)}
function sggMacEnd(G){const b=G.b,{cx,cy}=G;const V=onMap('a').filter(a=>Math.abs(a.y-cy)<=SGMH&&Math.abs(a.x-cx)<=SGMR);sggEnd(G);if(!D)return;sgFx({k:'macend',cx,cy,dur:1300,n:V.length});sgBoom(130,V.length?10:6,()=>{for(let j=-3;j<=3;j++)fxBurst(cx*32+16,(cy+j)*32+16,['#ff8fbc','#fff6fa','#f0385f'],7,110,650)});
 if(V.length){sgHit(b,V.map(a=>[a.x,a.y]),1.6,'마카롱 샌드위치',()=>130);dlog(`${V.length}명이 마카롱 속 재료가 됐어요!`,'red');bSay(b,'음~ 손님 맛 마카롱, 대성공♪',1200);sggSettle(500)}
 else{dlog('모두 마카롱 사이를 빠져나왔어요!','ok');SFX.play('heal');bSay(b,'에이, 속 재료가 다 도망갔잖아요…',1200)}hud();draw()}

/* 언제 나오나: 슈가 매 턴 끝(BPAT.cboss.tick) 앞에서 검사. 체력이 한 번에 많이 깎여 막 전환 선을 넘어도 마카롱을 먼저 보여 줌 */
{const _i=BPAT.cboss.init;BPAT.cboss.init=function(u){_i(u);u.marks=[.75,.5,.25];u.sgHome=[u.x,u.y]}}
{const _t=BPAT.cboss.tick;BPAT.cboss.tick=function(b){if(D.sgg)return;const r=b.hp/b.maxhp;if(b.sgEat&&!(b.down>0))b.sgEat=0;
 if(!b.binv&&!(b.down>0)&&!D.busy){if(b.act===1&&!b.sgM&&r<=.75){b.sgM=1;if(SGG.mac(b))return}if(b.act===2&&!b.sgO&&r<=.25){b.sgO=1;if(SGG.order(b))return}}
 return _t(b)}}

/* ----- 그리기: 바닥(캐릭터 아래) ----- */
function sggPlate(x,cx,cy,w,on){const im=sgIm('plate');if(!im)return;const h=w*150/240;x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,on?240:0,0,240,150,cx-w/2,cy-h/2,w,h);x.restore()}
function sggFloor(x,T,now){const G=D.sgg;if(!G||G.ext/* 다른 보스의 실시간 패턴(28zi) */)return;x.save();
 if(G.k==='order'){for(const z of G.its){if(z.got)continue;const e=Math.min(1,Math.max(0,(now-z.at)/260));if(e<=0)continue;const cx=z.x*T+T/2,cy=z.y*T+T/2;x.fillStyle=`rgba(255,240,170,${.22+.1*Math.sin(now/220)})`;x.beginPath();x.ellipse(cx,cy+T*.2,T*.95*e,T*.55*e,0,0,7);x.fill();sggPlate(x,cx,cy+T*.2,T*1.75*e,Math.floor(now/420)%2)}}
 else{const {cx,cy,p}=G,t=[];for(let i=cx-SGMR+p;i<=cx+SGMR-p;i++)for(let j=cy-SGMH;j<=cy+SGMH;j++)t.push([i,j]);sgBase(x,T,t,'206,16,70',now,.16+.03*p,p>=5);
  /* 틈: 밝은 바닥 + 바깥쪽 화살표 */for(const [g,y,d] of [[G.gu,cy-SGMH-1,-1],[G.gd,cy+SGMH+1,1]]){x.fillStyle=`rgba(170,255,190,${.4+.2*Math.sin(now/140)})`;x.fillRect(g*T,y*T,T*2,T);x.strokeStyle='#fff';x.lineWidth=4;x.lineCap='round';x.lineJoin='round';const m=(g+1)*T,o=((now/9)%T)*d;for(const k of [0,1]){const Y=y*T+T/2+(k-.5)*T*d*.9+o*.35;x.beginPath();x.moveTo(m-11,Y-d*5);x.lineTo(m,Y+d*6);x.lineTo(m+11,Y-d*5);x.stroke()}}}
 x.restore()}
/* 벽 위치(칸, 소수) — 한 칸씩 쿵쿵 밀려옴 */
function sggWall(G){if(G.st!=='run'){const k=G.st==='ready'?Math.min(1,G.t/700):0;return -(1-k)*(1-k)*7}const f=(G.t-G.p*SGMMS)/200;return G.p?G.p-1+Math.min(1,f*f*(3-2*Math.min(1,f)))||G.p:0}
function sggMacDraw(x,T,cx,cy,q,a){const im=sgIm('mac');if(!im)return;const h=T*8.7,w=h*im.naturalWidth/im.naturalHeight,Y=(cy+.5)*T-h/2;x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';if(a!=null)x.globalAlpha=a;const l=(cx-SGMR+q)*T+4,r=(cx+SGMR+1-q)*T-4;x.fillStyle='rgba(60,6,30,.25)';x.fillRect(l-w*.8,Y+h-T*.5,w*.7,T*.35);x.fillRect(r+w*.1,Y+h-T*.5,w*.7,T*.35);x.drawImage(im,l-w,Y,w,h);x.save();x.translate(r+w,Y);x.scale(-1,1);x.drawImage(im,0,0,w,h);x.restore();x.restore()}
/* ----- 그리기: 캐릭터 위 ----- */
function sggTop(x,T,now){const G=D.sgg;if(G&&!G.ext){x.save();
  if(G.k==='order'){for(const [i,z] of G.its.entries()){const cx=z.x*T+T/2,cy=z.y*T+T/2;if(z.got)continue;const e=Math.min(1,Math.max(0,(now-z.at)/260));if(e<=0)continue;const on=D.lead&&D.lead.x===z.x&&D.lead.y===z.y;sgPut(x,z.k,cx,cy-T*.12-(1-e)*T*2+Math.sin(now/240+i)*2.4,T*1.12,{a:on?.5:e})}}
  else{const {cx,cy}=G,k=G.st==='run'?1:G.st==='ready'?Math.min(1,G.t/500):0;for(const [g,y] of [[G.gu,cy-SGMH-1],[G.gd,cy+SGMH+1]])for(let i=cx-SGMR;i<=cx+SGMR;i++){if(i===g||i===g+1)continue;sgPut(x,'whip',i*T+T/2,y*T+T*.95,T*1.12*Math.max(.01,k),{b:1,sy:1+.04*Math.sin(now/200+i)})}
   const q=sggWall(G),jit=G.st==='run'&&G.p>=5?Math.sin(now/22)*1.4:0;x.translate(0,jit);sggMacDraw(x,T,cx,cy,q)}
  x.restore();const b=G.b,[vx,vy]=vpos(b);x.save();bPill(x,(vx+1)*T,vy*T-T*2.75,'무적','rgba(120,80,200,.95)','#fff');x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
 /* 먹는 중: 슈가 앞에 파르페(남은 턴에 따라 줄어듦) */
 for(const b of D.units)if(b.sgEat&&b.on&&b.hp>0&&b.down>0){const im=sgIm('parfait');if(!im)continue;const [vx,vy]=vpos(b),fr=Math.max(0,Math.min(2,3-b.down)),w=T*1.25,h=w*360/220;x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.translate((vx+1)*T-T*1.75,(vy+2)*T+2);x.rotate(Math.sin(now/170)*.04);x.drawImage(im,fr*220,0,220,360,-w/2,-h,w,h);x.restore();if(Math.floor(now/500)%2){x.save();x.font=`900 15px ${BFONT}`;x.textAlign='center';x.lineWidth=4;x.strokeStyle='#5a1030';x.strokeText('냠냠',(vx+2.7)*T,vy*T-T*1.1);x.fillStyle='#ffd0e4';x.fillText('냠냠',(vx+2.7)*T,vy*T-T*1.1);x.restore();x.textAlign='start'}}
 for(const f of D.sgfx||[]){const t=now-f.at,e=t/f.dur;if(e<0||e>=1)continue;
  if(f.k==='macend'){const s=t<130?t/130:1,q=SGMR+s*.5+.02,a=e>.55?Math.max(0,1-(e-.55)/.45):1;x.save();if(t>130)x.translate(Math.sin(t/18)*4*Math.max(0,1-(t-130)/300),0);sggMacDraw(x,T,f.cx,f.cy,q,a);x.restore()}
  else if(f.k==='bigboom'){const cx=f.c[0]*T+T/2,cy=f.c[1]*T+T/2;x.save();if(t<200){const k=t/200;x.fillStyle=`rgba(255,250,252,${.9*k})`;x.beginPath();x.arc(cx,cy,T*(.6+1.4*k),0,7);x.fill()}
   else{const k=Math.min(1,(t-200)/520),R=T*13*(1-(1-k)*(1-k)),a=1-e;x.globalAlpha=a;const g=x.createRadialGradient(cx,cy,R*.2,cx,cy,Math.max(1,R));g.addColorStop(0,'rgba(255,240,248,.85)');g.addColorStop(.7,'rgba(255,130,180,.6)');g.addColorStop(1,'rgba(214,20,100,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=8*(1-k)+1;x.beginPath();x.arc(cx,cy,R*.93,0,7);x.stroke();
    x.globalAlpha=1;const im=sgIm('boom');if(im){const fr=Math.min(7,Math.floor((t-200)/((f.dur-200)/8))),w=T*17,k2=((t-200)/((f.dur-200)/8))%1;x.imageSmoothingEnabled=true;x.globalAlpha=fr===7?1-k2:1;x.drawImage(im,fr*300,0,300,300,cx-w/2,cy-w/2,w,w)}for(let i=0;i<14;i++){const an=i*2.4,d=R*(.35+.6*((i*.618)%1)),w=T*(.8+.5*((i*.37)%1));sgPut(x,['berry','whip','choco','cherry'][i%4],cx+Math.cos(an)*d,cy+Math.sin(an)*d*.85-Math.sin(k*Math.PI)*T,w,{r:an+t/200,a})}}x.restore()}}}
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{if(D)sggFloor(x,T,now)}catch(e){console.error(e)}return r}}
{const _b=bossWorld;bossWorld=function(x,T){_b.apply(this,arguments);if(!D)return;try{sggTop(x,T,performance.now())}catch(e){console.error(e)}}}

/* ----- 화면 고정: 주문서·남은 시간·안내 글 ----- */
function sggHud(x,cv){const now=performance.now(),W=cv.width,H=cv.height,s=Math.min(W,H)/720,G=D.sgg;x.save();x.setTransform(1,0,0,1,0,0);x.textAlign='center';x.textBaseline='middle';
 const txt=(t,X,Y,px,c,o)=>{x.font=`900 ${Math.round(px)}px ${BFONT}`;x.lineJoin='round';x.lineWidth=px*.28;x.strokeStyle=o||'#4a0c28';x.strokeText(t,X,Y);x.fillStyle=c;x.fillText(t,X,Y)};
 if(G&&!G.ext){const top=H*.105;let y=top;
  if(G.k==='order'){const im=sgIm('sheet'),h=H*.2,w=h*720/497,k=G.st==='intro'?Math.min(1,G.t/200):1,X=W/2-w/2,Y=H*.085-(1-k)*h*1.4,u=w/720;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';if(im)x.drawImage(im,X,Y,w,h);
   G.seq.forEach((q,i)=>{const cx=X+[154,358,561][i]*u,cy=Y+288*u,done=i<G.i,cur=i===G.i&&G.st==='run';if(cur){x.fillStyle=`rgba(255,222,120,${.35+.25*Math.sin(now/110)})`;x.beginPath();x.arc(cx,cy,84*u,0,7);x.fill();x.strokeStyle=`rgba(255,190,40,${.7+.3*Math.sin(now/110)})`;x.lineWidth=9*u;x.beginPath();x.arc(cx,cy,(91+4*Math.sin(now/110))*u,0,7);x.stroke()}
     sgPut(x,q,cx,cy,138*u*(cur?1.05+.05*Math.sin(now/110):1),{a:done?.3:1});if(done)txt('✔',cx,cy+4*u,110*u,'#7aff9a','#0c4a20')});
   const left=G.st==='run'?Math.max(0,SGOSEC-G.t/1000):SGOSEC,hot=left<=3&&G.st==='run',bx=X+130*u,bw=460*u,by=Y+404*u,bh=22*u;x.fillStyle='#8a1048';x.fillRect(bx-4*u,by-4*u,bw+8*u,bh+8*u);x.fillStyle='#ffe3ee';x.fillRect(bx,by,bw,bh);x.fillStyle=hot?(Math.floor(now/120)%2?'#ffb0b8':'#ff2a40'):'#ff6aa4';x.fillRect(bx,by,bw*left/SGOSEC,bh);
   const pop=hot?1+.35*(1-(G.t%1000)/1000):1;txt(String(Math.ceil(left)),X+w+40*s,Y+h*.56,54*s*pop,hot?'#ff5a5a':'#fff');y=Y+h+16*s}
  else y=H*.31;
  if(G.st!=='intro'){const a=G.st==='ready'?1:Math.max(0,1-(G.t-2200)/500);if(a>0){x.globalAlpha=a;txt(G.tip,W/2,y,25*s*(G.st==='ready'?1+.05*Math.sin(now/90):1),'#fff2a8');x.globalAlpha=1}}}
 const c=D.sgcap;if(c){const e=(now-c.at)/2200;if(e>=1)D.sgcap=null;else{x.globalAlpha=e>.8?(1-e)/.2:1;const k=Math.min(1,e*9),z=k<1?1.6-.6*k:1;txt(c.t,W/2,H*.2,40*s*z,'#fff2a8','#8a1048');x.globalAlpha=1}}
 x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
{const _s=bossScreen;bossScreen=function(x,cv){_s.apply(this,arguments);if(!D||(!D.sgg&&!D.sgcap))return;try{sggHud(x,cv)}catch(e){console.error(e)}}}
for(const k of [...SGING,'plate','sheet','parfait','mac','boom'])GIMG('assets/boss/sg_'+k+'.webp?v='+BPV);
/* 2026-12-29 점검: 미니게임 동안 시야(반지름 약 6칸) 밖에 선 슈가가 안 보였음 → 미니게임 동안만 시야를 넓히고 끝나면 되돌림 */
{const _b=sggBegin;sggBegin=function(b,G){if(D&&G&&!('vis0' in G)){G.vis0=D.visOv;D.visOv=Math.max(D.visOv||0,2000)}return _b.apply(this,arguments)}}
{const _e=sggEnd;sggEnd=function(G){if(D&&G&&'vis0' in G){D.visOv=G.vis0;delete G.vis0}return _e.apply(this,arguments)}}
