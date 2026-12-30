/* ===================== SUB QUEST #61 「배달의번쩍」 (2026-12-30 사용자 기획서·배달원 대머리 시트) =====================
   개방: 요리실 음식 완성 누적 15회(S.rec.cookN — #42가 ckTick을 감싸 셈). 시작: 다른 장면이 없는 날 춘식이식당(rest)의 배달원 대머리(sqSpot, act dl61) 말 걸기.
   S.sq.SQ_061 = {st: AVAILABLE→STARTED→DELIVER→COMPLETED, give 음식 지급, dv:{rk,ms,dy} 배달 완료, gold}. 배달 음식 = 퀘스트 아이템 S.qitems.d61k/d61s/d61t(가방 퀘스트 탭, 팔기·먹기 불가).
   배달: 신입사원 대머리(길드 2층, rookN 또는 잠깐 세운 rk61) 돈까스 · 마법상점 주인(mclerk) 감자스프 · 도야(마스터실 gmaster) 곱도리탕, 순서 자유.
   그 NPC에게 다른 퀘스트 장면이 걸려 있으면(EP.03 신입사원 대화·#39·#59·#38·메인 EP 진행) 그쪽이 먼저. 대사는 기획서 원문 그대로.
   그림: tools/sq61/cut.py(배달원 도트·얼굴) · tools/sq61/food.py(음식 3종 — 임시, 사용자 그림이 오면 교체). */
const sq61=()=>sqQ('SQ_061'),SQ61T='배달의번쩍',S61A='assets/sq/sq61/';SQIDS.push('SQ_061');
EPA.dl61={im:S61A+'bald.webp?v=1',cw:240,ch:200,ref:172,foot:6,runR:1,F:{idle:[0],stand:[0],side:[1],back:[2],wave:[4],bag:[5],give:[6],tired:[7],run:[8,9,10,11],fw:[12,13,14,15],bw:[16,17,18,19]}};
WALKERS.dl61=1;
const B61=(t,e=0)=>({n:'배달원 대머리',f:S61A+'f'+e+'.png?v=1',t});
Object.assign(QITEM,{d61k:{n:'포장된 돈까스',d:'배달용 용기에 포장된 돈까스. 모험가길드 2층 신입사원 대머리의 주문.',img:S61A+'katsu.png?v=1'},
 d61s:{n:'포장된 감자스프',d:'뚜껑 있는 용기에 포장된 감자스프. 마법상점 주인의 주문.',img:S61A+'soup.png?v=1'},
 d61t:{n:'포장된 곱도리탕',d:'배달용 용기에 포장된 곱도리탕. 길드마스터 도야의 주문.',img:S61A+'stew.png?v=1'}});
const S61D={rk:['d61k','신입사원 대머리에게 돈까스 배달'],ms:['d61s','마법상점 주인에게 감자스프 배달'],dy:['d61t','도야에게 곱도리탕 배달']};
const s61dv=Q=>{Q.dv=Q.dv||{};return Q.dv},s61All=Q=>['rk','ms','dy'].every(k=>s61dv(Q)[k]);
const S61ARW={rk:{plaza:t3Door('guild'),ghq1:[.79,.30],ghq3:[.79,.31],ghq2:[.30,.64],v3:1},ms:{plaza:t3Door('alchemy'),mshop:[.5,.47],v3:1},dy:SQARW.master,back:{plaza:t3Door('kitchen'),rest:[.40,.62],v3:1}};
function s61Obj(Q){if(s61All(Q))return sqObjOf('SQ_061','춘식이식당의 배달원 대머리에게 돌아가기',S61ARW.back);
 const dv=s61dv(Q),nx=['rk','ms','dy'].find(k=>!dv[k]);sqObjOf('SQ_061',['rk','ms','dy'].map(k=>S61D[k][1]+': '+(dv[k]?1:0)+'/1').join('\n'),S61ARW[nx])}
const SQ61C=sqSpot({id:'SQ_061',act:'dl61',sheet:()=>'dl61',pan:'rest',pos:()=>cutSnap(T2P.rest,.40,.62),nm:'배달원 대머리',
 open:()=>(S.rec&&S.rec.cookN|0)>=15,here:Q=>!Q.done,talk:Q=>Q.st==='DELIVER'?(s61All(Q)?sq61c(Q):sq61w(Q)):sq61a(Q)});
/* ---------- SCENE 01 : 배달의번쩍 ---------- */
async function sq61a(Q){Q.st='STARTED';save();spotCut(SQ61C);T2.goal=null;await imgReady(EPA.dl61.im,3000);await spotGo(SQ61C);sqBgm('ep0calm');
 try{cutAnim('dl61','wave');await epSay(B61('반갑대머리.',1));cutAnim('dl61','idle');
  await sqCard('SUB QUEST #61',SQ61T,'서브퀘스트 발생!');
  await epSay(B61('님 배달좀 대신 해주셈.'),ME('왜요?'),B61('가는길에 다른 배달원 만나면 배달비 나눠야될거같음.',3),ME('그런 규칙이 있어요?'),B61('없음. 그냥 기분이 그럼.'),ME('…….'),B61('배달 세군데만 갔다오시면 됨.'),B61('배달비도 드림.',1),ME('어디로 가면 되는데요?'));
  cutAnim('dl61','bag');await epSay(NAR('배달원 대머리는 주인공에게 주문받은 음식 세 개를 건넨다.'));
  if(!Q.give){S.qitems=S.qitems||{};S.qitems.d61k=1;S.qitems.d61s=1;S.qitems.d61t=1;Q.give=1;Q.st='DELIVER';s61dv(Q);save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_061&&sv.sq.SQ_061.give)}
  cutAnim('dl61','idle');
  await sqItemAcq({top:'QUEST ITEM',title:'퀘스트 전용 배달 음식 3종 획득!',img:S61A+'set.png?v=1',name:'포장된 돈까스 · 감자스프 · 곱도리탕',desc:'모험가길드 2층 신입사원 대머리, 마법상점 주인, 마스터실 도야에게 하나씩 배달하자.',saved:1});
  s61Obj(Q)}
 finally{epClear();sqBgm(undefined);T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}}}
async function sq61w(Q){spotCut(SQ61C);await spotGo(SQ61C);try{await epSay(B61('배달 아직임? 빨리 갔다오셈.'))}finally{epClear();T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}}}
/* ---------- 배달 완료 처리(아이템 1개 소모 · 중복 없음) ---------- */
async function s61Done(k){const Q=sq61();if(!Q||s61dv(Q)[k])return;s61dv(Q)[k]=1;if(S.qitems)delete S.qitems[S61D[k][0]];save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_061&&sv.sq.SQ_061.dv&&sv.sq.SQ_061.dv[k]);
 Q.obj=null;sqPop(QITEM[S61D[k][0]].n+' 배달 완료!',['rk','ms','dy'].filter(x=>Q.dv[x]).length+' / 3','#ffd84a');try{SFX.play('coin')}catch(e){}await wait(900);
 if(s61All(Q))await sqCard('SUB QUEST #61','퀘스트 갱신','춘식이식당의 배달원 대머리에게 돌아가기');s61Obj(Q)}
/* SCENE 02-A 늦어진 배달 */
function sq61Rk(){if(CUT.acts.rookN)return 'rookN';if(!CUT.acts.rk61)cutAct('rk61','rookie',.30,.64,'idle',{free:1});return 'rk61'}
async function sq61rk(){e4Cut();T2.goal=null;await imgReady(EPA.rookie.im,3000);const r=sq61Rk(),a=CUT.acts[r];if(a)a.mark=0;cutFace(r,3);cutFace('me',1);
 try{await epSay(ME('주문하신 돈까스 배달 왔어요.'),SRK('오 드디어 왔음.'),SRK('주문한지 4시간됨.',3),ME('……저는 방금 받았는데요.'),SRK('배달의번쩍인데 왜이렇게 느림?'),ME('저 배달원 아니에요.'),SRK('아 ㅇㅋ임. 감사감사.',1));
  await s61Done('rk')}finally{delete CUT.acts.rk61;epClear();cutEnd();try{render()}catch(e){}}}
/* SCENE 02-B 마법상점의 주문 */
async function sq61ms(){e4Cut();T2.goal=null;
 try{await epSay(ME('주문하신 감자스프요.'),E3MS('오늘은 배달원이 바뀌었네?'),ME('잠깐 부탁받아서요.'),E3MS('별일을 다 하는구나.'),E3MS('아무튼 고마워. 잘 먹을게.'));
  await s61Done('ms')}finally{epClear();cutEnd();try{render()}catch(e){}}}
/* SCENE 02-C 마스터의 점심 */
async function sq61dy(){try{await dySet('dy61');
  await epSay(ME('주문하신 곱도리탕이요.'),DY('어? 네가 왜 이걸 가져와?'),ME('배달 부탁받았어요.'),DY('너 이제 배달 일도 해?'),ME('어쩌다 보니 그렇게 됐어요.'),DY('길드에서 주는 보수가 부족한 건 아니지?'),ME('그런 건 아니에요.'),DY('그래. 아무튼 고마워.'));
  await s61Done('dy')}finally{dyEnd()}}
/* ---------- SCENE 03 : 중개수수료 ---------- */
const SQ61G=800;
async function sq61c(Q){spotCut(SQ61C);T2.goal=null;await imgReady(EPA.dl61.im,3000);await spotGo(SQ61C);sqBgm('ep0silly');
 try{if(!Q.gold){await epSay(ME('배달 다 했어요.'),B61('오 개빠름.',2),B61('님 배달에 재능있음.',1),ME('배달비는요?'),B61('총 1000골드인데 중개수수료 20% 뗌.'),ME('중개는 누가 했는데요?'),B61('저임.'),ME('…….'));
   cutAnim('dl61','give');await epSay(NAR('배달원 대머리는 배달비 1,000골드에서 중개수수료 200골드를 제외한 800골드를 주인공에게 지급한다.'));
   goldPay(SQ61G);Q.gold=SQ61G;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_061&&sv.sq.SQ_061.gold);await sqPop('800 골드 획득!','배달비 1,000G − 중개수수료 200G','#ffd84a');cutAnim('dl61','idle')}
  await epSay(B61('님 일 개잘함. 내일도 출근하셈.',1),ME('안 해요.'),B61('아쉽네. 우수배달원 될수있었는데.',3),B61('그럼 수고하셈.',1));
  await epSay(NAR('배달원 대머리는 배달 가방을 챙긴 뒤 식당 밖으로 걸어 나간다.'));await spotLeave('dl61',.3);
  await epSay(ME('…….'))}
 catch(e){console.error('sq61',e)}
 await spotEnd(SQ61C,'61',SQ61T,'<span>획득 보상</span><p>💰 800 골드</p>')}
/* ---------- 말 걸기(배달) — 다른 퀘스트 장면이 먼저 ---------- */
const s61Need=k=>{const Q=S&&S.sq&&S.sq.SQ_061;return !!(Q&&!Q.done&&Q.st==='DELIVER'&&!s61dv(Q)[k]&&S.qitems&&S.qitems[S61D[k][0]])};
function s61RkBusy(){const E=S.ep3,A=S.sq.SQ_039,B=S.sq.SQ_059;return !!((E&&E.st==='06'&&!E.rookTalk)||(A&&A.st==='OFFICE')||(B&&!B.done&&['AVAILABLE','STARTED','REPORT'].includes(B.st)))}
function s61MsBusy(){const Q=S.sq.SQ_038;return !!(typeof sq38Open==='function'&&sq38Open()&&!(Q&&Q.done)&&!mainOn())}
{const _h=t2H;t2H=P=>{let L=_h(P);const a=CUT.acts.rk61;if(a&&T2.pan==='ghq2'&&P===T2P.ghq2)L=L.concat([{id:'sq61rk',n:'신입사원 대머리 · 배달',r:[a.x-.03,a.y-.09,a.x+.03,a.y],door:[a.x,a.y+.025]}]);return L}}
{const _i=t2Inner;t2Inner=o=>{if(o&&!CUT.on&&!SQ.busy&&typeof S!=='undefined'&&S&&S.sq){
  if((o.id==='sqrook'||o.id==='sq61rk')&&s61Need('rk')&&sqFreeB()&&!s61RkBusy()){sqRun(sq61rk);return true}
  if(o.id==='mclerk'&&s61Need('ms')&&sqFreeB()&&!s61MsBusy()){sqRun(sq61ms);return true}
  if(o.id==='gmaster'&&s61Need('dy')&&sqFreeB()&&!mainOn()&&!doyaOut()){sqRun(sq61dy);return true}}
 return _i(o)}}
/* 표시: 배달원 ! (시작 전·배달 다 했을 때만) · 사무실 신입사원 · 목표 다시 띄우기 · 끊김 복구 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq)return;const Q=S.sq.SQ_061;if(!Q||Q.done||SCREEN!=='village')return;
 const a=CUT.acts.dl61;if(a&&!CUT.on)a.mark=(Q.st==='AVAILABLE'||(Q.st==='DELIVER'&&s61All(Q)))?1:0;
 if(CUT.on)return;
 if(Q.st==='STARTED'&&!Q.give&&!SQ.busy){Q.st='AVAILABLE';save()}
 if(Q.st==='STARTED'&&Q.give&&!SQ.busy){Q.st='DELIVER';save()}
 const want=s61Need('rk')&&T2.pan==='ghq2'&&sqFreeB()&&!s61RkBusy();
 if(want){if(!CUT.acts.rookN&&!CUT.acts.rk61)sq61Rk();const r=CUT.acts.rookN||CUT.acts.rk61;if(r)r.mark=1}else if(CUT.acts.rk61&&!SQ.busy)delete CUT.acts.rk61;
 if(Q.st==='DELIVER'&&!Q.obj)s61Obj(Q)}catch(e){}},700);
QLOG.push({id:'SQ_061',no:'61',t:SQ61T,ic:S61A+'f0.png?v=1',im:S61A+'set.png?v=1',fit:1,d:'춘식이식당에서 만난 배달원 대머리의 부탁으로 신입사원 대머리, 마법상점 주인, 도야에게 음식을 대신 배달했다. 배달비 1,000골드 중 200골드는 중개수수료로 떼였다.',r:()=>['800 골드']});
Object.assign(QLH,{SQ_061:[[],'요리실에서 음식을 많이 만든 뒤 춘식이식당에 가 보세요']});
