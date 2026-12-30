/* ===================== SUB QUEST #74 「대머리의 명상」 (2026-12-31 사용자 기획서·수행자 대머리 걷기/포즈 시트·명상 이펙트·염주 그림) =====================
   개방: EP.05 완료 + 여우 신사(여우신의 숲) 누적 완주 2회(S.foxClear). 시작: 다른 장면이 없는 날 마을광장 분수 근처에 가부좌 튼 수행자 대머리(sqSpot, act m74) 말 걸기.
   S.sq.SQ_074 = {st AVAILABLE→FOLLOW→COMPLETED, s2 1층 장면 · s3 5층 장면 · enl 최상층 깨달음 · got 염주 id}.
   FOLLOW: 마을에서는 임시 동행(sqfOn 'f74'), 여우 신사에 들어가면 D.sq74 — 던전에서는 그림만 리더 뒤를 따라옴(MK74, 칸·충돌·전투 없음, 파티 인원 아님).
   여우 신사는 이 게임에선 9층(기획서는 11층) → 마지막 층 여우신을 쓰러뜨린 뒤 깨달음(foxClear 감쌈 — 장면이 끝난 뒤 원래 완주 처리·보상 그대로). 서브퀘 #10 스토리 탐사(D.sq10) 판에는 끼지 않음.
   중도 귀환·전멸이면 FOLLOW 그대로(다시 들어가면 남은 장면부터). 깨달은 뒤 마을광장에 오면 SCENE 05 → ★4 장신구 〈깨달음의 염주〉(능력치는 같은 등급 목걸이 기본값 — 임시).
   그림: tools/sq7174/monk.py → assets/sq/sq74/ monk.webp(마을 260칸 26개) · mkd.webp(던전 160칸 19개) · f0~3 얼굴(눈 감음·씨익·환호·활짝) · fx.webp(256칸 8개: 오라 4·피어오르는 빛 2·후광 2) · beads 염주. */
const sq74=()=>sqQ('SQ_074'),SQ74T='대머리의 명상',S74A='assets/sq/sq74/';SQIDS.push('SQ_074');
EPA.mk74={im:S74A+'monk.webp?v=1',cw:260,ch:260,ref:230,foot:4,runR:1,F:{idle:[0],stand:[0],front:[0],back:[3],side:[25],fw:[6,7,8,9,10,11],bw:[12,13,14,15,16,17],run:[25],med:[18],pray:[19],wink:[20],smirk:[21],halo:[22],cheer:[23],give:[24]}};
WALKERS.mk74=1;
const B74=(t,e=0)=>({n:'수행자 대머리',f:S74A+'f'+e+'.png?v=1',t});
const S74P=()=>cutSnap(T2P.plaza,.405,.565);
const SQ74ARW={go:{plaza:t3Door('cave'),ghq1:[.42,.92],ghq2:[.78,.92],ghq3:[.42,.92],v3:1}};
const SQ74C=sqSpot({id:'SQ_074',act:'m74',sheet:()=>'mk74',pan:'plaza',pos:S74P,nm:'수행자 대머리',anim:'med',
 open:()=>!!(S.ep5&&S.ep5.done)&&(S.foxClear|0)>=2,here:Q=>Q.st==='AVAILABLE',talk:Q=>sq74a(Q),
 resume:(Q,pan)=>Q.enl&&!Q.done&&pan==='plaza'?(()=>sq74e(Q)):null});
/* ---------- 마을 명상 오라(바닥) — SQ74V.fx={k:'aura'|'halo', t0, id} ---------- */
const SQ74V={fx:null};
function s74Fx(x,fr,cx,cy,w,a){const im=GIMG(S74A+'fx.webp?v=1');if(!im.complete||!im.naturalWidth||a<=0)return;x.save();x.globalAlpha=Math.min(1,a);x.drawImage(im,fr*256,0,256,256,cx-w/2,cy-w/2,w,w);x.globalCompositeOperation='lighter';x.globalAlpha=Math.min(1,a)*.6;x.drawImage(im,fr*256,0,256,256,cx-w/2,cy-w/2,w,w);x.restore()}
{const _d=t2Draw;t2Draw=function(){const r0=_d.apply(this,arguments);try{const F=SQ74V.fx,a=F&&CUT.acts[F.id];if(a){const cv=$('#town2'),x=cv&&cv.getContext('2d'),r=t2Rect(),P=T2P[T2.pan];if(x&&r&&P){
  const chH=r.h*(P.cs||.07)*1.6*102/120,px=r.ox+a.x*r.w,py=r.oy+a.y*r.h,e=performance.now()-F.t0;
  s74Fx(x,[0,1,2,1][Math.floor(e/260)%4],px,py-chH*.42,chH*1.5,Math.min(1,e/600));
  s74Fx(x,4+Math.floor(e/400)%2,px,py-chH*1.25,chH*.9,Math.min(1,e/900)*.9);
  if(F.k==='halo')s74Fx(x,6+Math.floor(e/300)%2,px,py-chH*.62,chH*1.15,Math.min(1,e/500))}}}catch(e){}return r0}}
/* ---------- SCENE 01 깨달음을 얻고 싶음 ---------- */
async function sq74a(Q){spotCut(SQ74C);T2.goal=null;await imgReady(EPA.mk74.im,3000);for(const i of [0,1,2,3])await imgReady(S74A+'f'+i+'.png?v=1',1500);await spotGo(SQ74C);sqBgm('ep0calm');
 const a=CUT.acts.m74;a.anim='med';
 try{await epSay(B74('쉿.',0),ME('뭐 하세요?'),B74('명상중임.',0));
  await sqCard('SUB QUEST #74',SQ74T,'서브퀘스트 발생!');
  await epSay(B74('수련을 통해 모든 욕심을 버리고싶음.',0),ME('좋은 생각이네요.'));
  a.anim='wink';await epSay(B74('근데 여기 개시끄러움.',1),B74('여우신의 숲에 데려다주셈.',1),ME('거기도 몬스터 때문에 시끄러울 텐데요.'),B74('님이 다 잡아주시면 됨.',1),ME('직접 잡으시는 건요?'));
  a.anim='med';await epSay(B74('저는 평화를 추구하는 대머리임.',0),ME('…….'));
  a.anim='cheer';await epSay(B74('수행 고고.',2));
  const px=a.x,py=a.y;delete CUT.acts.m74;Q.st='FOLLOW';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_074&&sv.sq.SQ_074.st==='FOLLOW');
  sqfOn([['f74','mk74',px,py]]);
  await sqCard('SUB QUEST #74','퀘스트 갱신','대머리와 함께 여우신의 숲 방문하기');sqObjOf('SQ_074','대머리와 함께 여우신의 숲 방문하기',SQ74ARW.go)}
 catch(e){console.error('sq74',e)}
 finally{epClear();sqBgm(undefined);T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}}}
/* ---------- 던전: 리더 뒤를 따라오는 그림(칸·충돌 없음) ---------- */
const MK74Q={ws:S74A+'mkd.webp?v=1',S:160,lf:0,wf:{i:[0],d:[1,2,3,4,5,6],u:[8,9,10,11,12,13],l:[14],a:[0]}};
function mk74Tick(){const W=D,L=W&&W.lead;if(!L)return null;let M=W.mk74;const now=performance.now();
 if(!M){M=W.mk74={x:L.x,y:L.y,tr:[[L.x,L.y]],u:{id:'mk74',face:2},tx:L.x,ty:L.y}}
 const t=M.tr[M.tr.length-1];if(!t||t[0]!==L.x||t[1]!==L.y){M.tr.push([L.x,L.y]);if(M.tr.length>6)M.tr.shift()}
 if(M.hold)return M;   /* 장면 중 자리 고정 */
 const g=M.tr.length>=3?M.tr[M.tr.length-3]:M.tr[0];if(Math.hypot(g[0]-L.x,g[1]-L.y)>8){M.x=L.x;M.y=L.y;M.tr=[[L.x,L.y]]}
 if(g[0]!==M.tx||g[1]!==M.ty){const dx=g[0]-M.tx,dy=g[1]-M.ty;M.u.face=Math.abs(dx)>Math.abs(dy)?(dx<0?1:3):(dy<0?0:2);M.tx=g[0];M.ty=g[1];M.u.ax=1;M.u.at=now}
 const k=Math.min(1,(now-(M.u.at||0))/(typeof STEP==='number'?STEP:160));M.x+=(M.tx-M.x)*Math.min(1,k*.5+.15);M.y+=(M.ty-M.y)*Math.min(1,k*.5+.15);return M}
{const _w=bossWorld;bossWorld=function(x,T){const r=_w.apply(this,arguments);try{if(D&&D.sq74&&SCREEN==='dungeon'){const M=mk74Tick();if(M){const now=performance.now();
  if(M.fx){const e=now-M.fx.t0,cx=M.x*T+16,cy=M.y*T+T;const im=GIMG(S74A+'fx.webp?v=1');if(im.complete&&im.naturalWidth){const d=(fr,yy,w,a)=>{x.save();x.globalAlpha=Math.min(1,a);x.drawImage(im,fr*256,0,256,256,cx-w/2,yy-w/2,w,w);x.globalCompositeOperation='lighter';x.globalAlpha=Math.min(1,a)*.6;x.drawImage(im,fr*256,0,256,256,cx-w/2,yy-w/2,w,w);x.restore()};
    d([0,1,2,1][Math.floor(e/260)%4],cy-T*.5,T*1.9,Math.min(1,e/600));d(4+Math.floor(e/400)%2,cy-T*1.5,T*1.1,Math.min(1,e/900)*.9);if(M.fx.k==='halo')d(6+Math.floor(e/300)%2,cy-T*.75,T*1.4,Math.min(1,e/500))}}
  if(M.pose!=null){M.u.poseFr=M.pose;M.u.poseAt=now}
  walkDraw(x,M.u,MK74Q,M.x,M.y,T,now)}}}catch(e){}return r}}
{const _s=startFox;startFox=function(){const d0=D,r=_s.apply(this,arguments);try{const Q=sq74();if(D&&D!==d0&&D.th==='fox'&&Q&&!Q.done&&Q.st==='FOLLOW'&&!Q.enl&&!D.sq10){D.sq74=1;sqObjOf('SQ_074','대머리와 함께 여우신의 숲 탐사하기',null)}}catch(e){console.error(e)}return r}}
/* 장면 동안 대머리를 리더 옆 빈 칸으로 */
function mk74Near(W,dx=1){const L=W.lead,M=W.mk74||mk74Tick();if(!L||!M)return;const P=[[L.x+dx,L.y],[L.x-dx,L.y],[L.x,L.y+1],[L.x,L.y-1]].find(([x,y])=>W.g[y]&&W.g[y][x]===0&&!W.units.some(u=>u.x===x&&u.y===y))||[L.x,L.y+1];M.x=M.tx=P[0];M.y=M.ty=P[1];M.hold=1;M.u.face=P[0]>L.x?1:3}
/* ---------- SCENE 02 수행의 시작(1층) ---------- */
async function sq74b(W){const Q=sq74();W.dlgLock=true;try{await wait(500);mk74Near(W);
  await epSay(B74('오 공기 개좋음.',3),B74('벌써 욕심이 사라지는 기분임.',0),ME('여기서 명상하시면 돼요?'),B74('ㄴㄴ 더 깊은곳으로 가야됨.',1),B74('깊은곳일수록 깨달음도 깊어질듯.',0),ME('알겠어요.'));
  Q.s2=1;save()}finally{if(W.mk74)W.mk74.hold=0;if(D===W)W.dlgLock=false}}
/* ---------- SCENE 03 버리지 못한 욕심(5층) ---------- */
async function sq74c(W){const Q=sq74();W.dlgLock=true;W.s74c=1;try{await wait(500);mk74Near(W);const M=W.mk74;
  await epSay(NAR('대머리는 주변을 둘러본 뒤 바닥에 가부좌를 틀고 앉는다.'));M.pose=15;
  await epSay(B74('여기서 잠깐 명상하겠음.',0),B74('마음이 평온해지는중임.',0));
  M.fx={k:'aura',t0:performance.now()};await epSay(NAR('잠시 동안 대머리는 눈을 감고 명상을 이어간다.'));await wait(900);
  M.fx=null;M.pose=17;await epSay(NAR('그러나 갑자기 눈을 뜨고 주변을 살핀다.'));
  await epSay(B74('님.',1),ME('왜요?'),B74('방금 몬스터가 골드 떨어뜨렸음.',1),B74('저거 주워주셈.',1),ME('욕심을 버린다면서요?'),B74('골드는 예외임.',1),ME('…….'),B74('장비도 좋은거 나오면 알려주셈.',1),ME('그것도 예외예요?'),B74('ㅇㅇ 장비는 중요함.',0),ME('대체 무슨 욕심을 버리시는 건데요?'),B74('아직 수행중이라 모름.',0));
  M.pose=null;await epSay(NAR('대머리는 자리에서 일어난다.'));
  await epSay(B74('계속 가셈.',0));
  Q.s3=1;save()}finally{if(W.mk74){W.mk74.hold=0;W.mk74.pose=null;W.mk74.fx=null}if(D===W)W.dlgLock=false}}
/* ---------- SCENE 04 해탈(최상층, 여우신 처치 뒤) ---------- */
{const _f=foxClear;foxClear=function(u){const Q=sq74(),W=D;if(!(W&&W.th==='fox'&&W.sq74&&!W.sq10&&Q&&!Q.done&&Q.st==='FOLLOW'&&!Q.enl)||SQ.busy)return _f(u);
  W.dlgLock=true;sqRun(async()=>{try{await wait(900);mk74Near(W,1);const M=W.mk74;
   await epSay(NAR('최종보스를 처치하자 대머리가 보스방 한쪽에 가부좌를 틀고 앉는다.'));M.pose=15;
   await epSay(B74('드디어 여기까지 왔음.',0),B74('마지막 수행 시작함.',0));
   await epSay(NAR('대머리는 눈을 감는다.'));M.fx={k:'aura',t0:performance.now()};await wait(800);
   await epSay(NAR('대머리의 몸 주변에 은은한 황금빛 오라가 나타난다.'),NAR('정수리에서 부드러운 빛이 피어오르기 시작한다.'));
   M.fx={k:'halo',t0:performance.now()};M.pose=16;try{SFX.play('genesis')}catch(e){}await wait(1100);
   await epSay(NAR('잠시 후 대머리가 천천히 눈을 뜬다.'));M.pose=17;
   await epSay(B74('드디어 깨달았음.',2),ME('뭘 깨달으셨어요?'),B74('욕심을 버리는것보다 욕심을 채우는게 행복함.',2),ME('…….'),B74('돈도 많고 장비도 좋고 맛있는거 먹으면 행복함.',3),ME('처음부터 알고 계셨던 거 아니에요?'),B74('직접 깨닫는게 중요함.',1));
   M.fx=null;M.pose=null;await epSay(NAR('대머리는 만족스러운 표정으로 자리에서 일어난다.'));
   await epSay(B74('수련 끝임. 집 ㄱㄱ.',3));
   Q.enl=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_074&&sv.sq.SQ_074.enl)}
  catch(e){console.error('sq74d',e)}
  finally{if(W.mk74){W.mk74.hold=0;W.mk74.pose=null;W.mk74.fx=null}if(D===W){W.dlgLock=false;_f(u)}}})}}
/* 던전 감시: 1층·5층 장면 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||SCREEN!=='dungeon'||!D||!D.sq74)return;if(SQ.busy||CUT.on||D.busy||D.tq||D.dlgLock||modalOpen()||!D.lead)return;const Q=sq74();if(!Q||Q.done||Q.enl)return;
 if(typeof inCombat==='function'&&inCombat())return;
 if(D.floor===1&&!Q.s2)return sqRun(()=>sq74b(D));
 if(D.floor===5&&!Q.s3&&!D.s74c)return sqRun(()=>sq74c(D))}catch(e){}},600);
/* ---------- SCENE 05 수행의 보답(마을광장) ---------- */
async function sq74e(Q){if(Q.done)return;e4Cut();T2.goal=null;sqfOff();await imgReady(EPA.mk74.im,3000);await imgReady(S74A+'beads.png?v=1',2000);
 const p=cutSnap(T2P.plaza,T2.x+.07,T2.y+.005);cutAct('e74','mk74',p[0],p[1],'idle',{free:1});const a=CUT.acts.e74;a.flip=1;cutFace('me',3);await cutCam((p[0]+T2.x)/2,p[1]-.03,500);sqBgm('ep0calm');
 try{if(!Q.got){
  await epSay(B74('님 덕분에 개좋은 깨달음 얻었음.',3),ME('뭐…… 도움이 됐다니 다행이네요.'));
  a.anim='give';await epSay(NAR('대머리는 자신이 수행할 때 사용했던 염주를 꺼낸다.'));
  await epSay(B74('이거 가지셈.',3),ME('염주요?'),B74('저 이제 수행 안할거임.',1),B74('가지고있을 이유가 없어졌음.',1));
  await epSay(NAR('대머리는 주인공에게 염주를 건넨다.'));
  const it=sqGear('neck','깨달음의 염주',S74A+'beads.png?v=1',3);Q.got=it.id;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_074&&sv.sq.SQ_074.got);
  await sqItemAcq({top:'NEW EQUIPMENT',title:'4성 장신구 〈깨달음의 염주〉 획득!',name:'깨달음의 염주',img:S74A+'beads.png?v=1',desc:'오랜 명상을 통해 깨달음을 얻었다는 대머리의 염주. 정작 그가 얻은 깨달음은 욕심을 버릴 필요가 없다는 것이었다.',eq:1,saved:1})}
  a.anim='idle';
  await epSay(ME('이제 뭐 하실 거예요?'),B74('돈까스에 곱빼기 추가하러감.',2),ME('…….'),B74('욕심을 채우러 가겠음. 수고하셈.',3));
  await epSay(NAR('대머리는 만족스러운 표정으로 춘식이식당을 향해 걸어간 뒤 사라진다.'));
  {const d=t3Door('kitchen'),q=cutSnap(T2P.plaza,d[0],d[1]+.02);T2.camX=T2.camY=null;await cutWalk('e74',q[0],q[1],{spd:.11});for(let i=1;i<=10;i++){a.alpha=1-i/10;await wait(45)}delete CUT.acts.e74}
  await epSay(IN('수행하기 전이랑 달라진 게 없는 것 같은데…….'))}
 catch(e){console.error('sq74e',e)}
 finally{delete CUT.acts.e74}
 await spotEnd(SQ74C,'74',SQ74T,`<span>획득 보상</span><p><img src="${S74A}beads.png?v=1" alt="">4성 장신구 〈깨달음의 염주〉</p>`)}
/* 마을: 동행 복구·목표 다시 띄우기 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq)return;const Q=S.sq.SQ_074;if(!Q||Q.done||Q.st!=='FOLLOW'||Q.enl)return;
 if(SCREEN==='village'&&!D&&!CUT.on&&!SQ.busy){if(!CUT.acts.f74||!SQF.ids.includes('f74'))sqfOn([['f74','mk74']]);if(!Q.obj)sqObjOf('SQ_074','대머리와 함께 여우신의 숲 방문하기',SQ74ARW.go)}}catch(e){}},700);
QLOG.push({id:'SQ_074',no:'74',t:SQ74T,ic:S74A+'f0.png?v=1',im:S74A+'beads.png?v=1',fit:1,d:'모든 욕심을 버리고 싶다는 수행자 대머리를 여우신의 숲 최상층까지 데려갔다. 수행 도중에도 골드와 장비를 챙기던 그는, 여우신을 쓰러뜨린 뒤 욕심을 채우는 게 더 행복하다는 깨달음을 얻고 염주를 넘겨주었다.',r:()=>['4성 장신구 〈깨달음의 염주〉']});
Object.assign(QLH,{SQ_074:[[],'여우신의 숲을 여러 번 다녀온 뒤 마을광장 분수 근처를 살펴보세요']});
