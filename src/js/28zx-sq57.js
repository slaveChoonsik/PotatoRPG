/* ===================== SUB QUEST #57 「대머리의 비상금」 (2026-12-31 사용자 기획서) =====================
   개방: EP.01 클리어 + 5일 차 이상. 시작: 다른 장면이 없는 날 마을광장 벤치 근처 대머리(공용 16명 중 무작위, sqSpot act b57) 말 걸기.
   S.sq.SQ_057 = {st AVAILABLE→SEARCH→BACK→COMPLETED, seen:[벤치·분수·나무 중 조사한 곳], gold}. 조사 순서 자유·중복 집계 없음, 저장됨.
   조사 지점은 광장 지도의 벤치·분수·나무 옆(S57SP) — 다가가면 「조사」 표시, 누르거나 Z. 목표 화살표는 아직 안 본 가장 가까운 곳.
   보상 300골드(gold 1회). 선택지·전투 없음. 대사는 기획서 원문 그대로, 행동 묘사는 NAR. */
const sq57=()=>sqQ('SQ_057'),SQ57T='대머리의 비상금',SQ57G=300;SQIDS.push('SQ_057');
const S57P=[.40,.665];
const S57SP=[{k:'bench',n:'벤치',p:[.385,.66],t:'벤치 밑에는 아무것도 없다.'},{k:'fount',n:'분수',p:[.47,.575],t:'동전 몇 개가 보이긴 하지만 비상금은 아닌 것 같다.'},{k:'tree',n:'나무',p:[.625,.565],t:'따로 숨겨둔 물건은 없는 것 같다.'}];
const s57Pt=o=>cutSnap(T2P.plaza,o.p[0],o.p[1]);
const B57=t=>PCF(pcPick(sq57()),t);
const s57Arw=Q=>{const L=S57SP.filter(o=>!(Q.seen||[]).includes(o.k));if(!L.length)return{plaza:cutSnap(T2P.plaza,S57P[0],S57P[1]),v3:1};
 const me=[T2.x,T2.y],o=L.slice().sort((a,b)=>Math.hypot(a.p[0]-me[0],a.p[1]-me[1])-Math.hypot(b.p[0]-me[0],b.p[1]-me[1]))[0];return{plaza:s57Pt(o),v3:1}};
const s57Obj=Q=>Q.st==='BACK'?sqObjOf('SQ_057','대머리에게 돌아가기.',s57Arw(Q)):sqObjOf('SQ_057','대머리의 비상금 찾기. ('+(Q.seen||[]).length+'/3)',s57Arw(Q));
const SQ57C=sqSpot({id:'SQ_057',act:'b57',sheet:Q=>'pc'+pcPick(Q),pan:'plaza',pos:()=>cutSnap(T2P.plaza,S57P[0],S57P[1]),nm:'대머리',
 open:()=>!!(S.ep1&&S.ep1.done)&&(S.day|0)>=5,here:Q=>['AVAILABLE','SEARCH','BACK'].includes(Q.st),
 talk:Q=>Q.st==='AVAILABLE'?sq57a(Q):Q.st==='BACK'?sq57c(Q):sq57b(Q),fix:Q=>{if(Q.st==='STARTED'){Q.st='AVAILABLE';save()}}});
/* 조사 지점 */
{const _h=t2H;t2H=P=>{let L=_h(P);try{const Q=S&&S.sq&&S.sq.SQ_057;if(Q&&Q.st==='SEARCH'&&T2.pan==='plaza'&&P===T2P.plaza&&!CUT.on)for(const o of S57SP){if((Q.seen||[]).includes(o.k))continue;const q=s57Pt(o);L=L.concat([{id:'s57_'+o.k,n:o.n+' · 조사',r:[q[0]-.03,q[1]-.07,q[0]+.03,q[1]+.01],door:[q[0],q[1]+.01]}])}}catch(e){}return L}}
{const _i=t2Inner;t2Inner=o=>{if(o&&typeof o.id==='string'&&o.id.startsWith('s57_')){const Q=sq57(),sp=S57SP.find(z=>'s57_'+z.k===o.id);if(Q&&sp&&Q.st==='SEARCH'&&!(Q.seen||[]).includes(sp.k)&&!SQ.busy&&!CUT.on){sqRun(()=>sq57s(Q,sp));return true}}return _i(o)}}
async function sq57s(Q,sp){cutStart();try{await epSay(IN(sp.t))}finally{cutEnd()}
 Q.seen=[...new Set([...(Q.seen||[]),sp.k])];if(Q.seen.length>=3)Q.st='BACK';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_057&&(sv.sq.SQ_057.seen||[]).includes(sp.k));
 if(Q.st==='BACK')await sqCard('SUB QUEST #57','퀘스트 갱신','대머리에게 돌아가기.');s57Obj(Q)}
/* 화살표는 다음으로 가까운 곳으로 계속 갱신 */
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_057;if(Q&&!Q.done&&(Q.st==='SEARCH'||Q.st==='BACK')&&!CUT.on&&T2.pan==='plaza'){const a=s57Arw(Q);if(!Q.arw||Q.arw.plaza[0]!==a.plaza[0]||Q.arw.plaza[1]!==a.plaza[1])s57Obj(Q)}}catch(e){}},1000);
async function sq57a(Q){spotCut(SQ57C);T2.goal=null;await imgReady(EPA['pc'+pcPick(Q)].im,3000);Q.st='STARTED';save();
 await epSay(NAR('대머리는 주변을 두리번거리며 무언가를 찾고 있다.'));await spotGo(SQ57C);sqBgm('ep0silly');
 await epSay(B57('반갑대머리.'));
 await sqCard('SUB QUEST #57',SQ57T,'서브퀘스트 발생!');
 await epSay(B57('님 저 비상금 숨겨둔곳 까먹었음.'),ME('어디에 숨겼는데요?'),B57('그걸 까먹었음.'),ME('…….'),B57('아 맞다. 아무도 못찾게 숨겨놨었음.'),ME('본인도 못 찾네요.'),B57('보안 개철저함.'),B57('아마 이 근처 어딘가에 있을거임.'),B57('같이 찾아주셈.'));
 Q.st='SEARCH';Q.seen=Q.seen||[];save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_057&&sv.sq.SQ_057.st==='SEARCH');
 epClear();sqBgm(undefined);cutEnd();await sqCard('SUB QUEST #57','퀘스트 수락','대머리의 비상금 찾기. (0/3)');s57Obj(Q)}
async function sq57b(Q){spotCut(SQ57C);await spotGo(SQ57C);await epSay(B57('같이 찾아주셈.'));epClear();cutEnd();s57Obj(Q)}
async function sq57c(Q){spotCut(SQ57C);T2.goal=null;await imgReady(EPA['pc'+pcPick(Q)].im,3000);await spotGo(SQ57C);sqBgm('ep0silly');
 try{if(!Q.gold){
  await epSay(ME('전부 찾아봤는데 아무것도 없어요.'),B57('머임????'),B57('누가 훔쳐갔나.'),ME('얼마나 숨겨두셨는데요?'),B57('1000골드임.'));
  await epSay(NAR('대머리는 잠시 고민하다가 자신의 주머니를 뒤진다.'));
  {const a=CUT.acts.b57;if(a){for(let i=0;i<6;i++){a.x+=(i%2?.004:-.004);await wait(90)}}}
  await epSay(B57('어.'));await epSay(NAR('잠시 침묵이 흐른다.'));cutEmo('b57','e:shine');await wait(500);
  await epSay(B57('여기있었음.'),ME('…….'),B57('아 맞다. 어제 찾아서 주머니에 넣어놨었음.'),ME('그럼 처음부터 안 잃어버린 거잖아요.'),B57('아무튼 찾았으니 됐음.'),B57('님 덕분에 찾았음. 수고비 드림.'));
  goldPay(SQ57G);Q.gold=SQ57G;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_057&&sv.sq.SQ_057.gold);await sqPop(SQ57G+'G 획득!','수고비','#ffd84a')}
  await epSay(B57('다음엔 안까먹게 다른곳에 숨겨야겠음.'),ME('그냥 주머니에 넣고 다니세요.'),B57('보안상 안됨.'));
  await epSay(NAR('대머리는 비상금을 소중하게 챙긴 뒤 마을광장을 떠난다.'));await spotLeave('b57',.25,.1);
  await epSay(ME('…….'))}
 catch(e){console.error('sq57',e)}
 sqObjOf('SQ_057',null,null);
 await spotEnd(SQ57C,'57',SQ57T,`<span>획득 보상</span><p>💰 ${SQ57G.toLocaleString()} 골드</p>`,'제일 안전한 금고는, 본인 주머니였다.')}
QLOG.push({id:'SQ_057',no:'57',t:SQ57T,ic:'assets/npc/pc/f5.png?v=1',im:'assets/npc/pc/f0.png?v=1',fit:1,d:'마을광장 벤치 근처에서 비상금 숨긴 곳을 잊어버린 대머리를 도와 벤치·분수·나무를 뒤졌다. 비상금은 대머리 자신의 주머니에 있었다.',r:()=>[SQ57G+' 골드']});
Object.assign(QLH,{SQ_057:[['ep1'],'며칠 지난 뒤 마을광장 벤치 근처를 살펴보세요']});
SQTEST[57]=()=>{S.ep1=S.ep1||{};S.ep1.done=1;S.day=Math.max(5,S.day|0);save();toast('광장 벤치 근처에 비상금을 찾는 대머리가 있어요')};
