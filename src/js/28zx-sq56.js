/* ===================== SUB QUEST #56 「대머리의 자존심」 (2026-12-31 사용자 기획서) =====================
   개방: 서로 다른 캐릭터 누적 15종 획득(도감 기록 dexSt().g — 같은 캐릭터 중복은 안 셈). 다른 퀘스트 완료와 무관.
   시작: 다른 장면이 없는 날 춘식이식당(rest)에 들어오면 서로 마주 보고 선 대머리 두 명(공용 대머리 16명(28zx-a-kit2) 중 서로 다른 두 명, Q.pc·Q.pc2)
   → 둘 중 아무에게나 말 걸기(sqSpot, act b56a — 둘째 b56b는 이 파일이 따로 세움). 선택지·전투·골드 변화 없음.
   S.sq.SQ_056 = {st AVAILABLE→STARTED→COMPLETED}. 중간에 끊기면 처음부터. 대사는 기획서 원문 그대로, 행동 묘사는 NAR.
   곱도리탕 그림 assets/sq/sq56/gopdori.png = 2026-12-31 사용자 그림(「저는 곱도리탕 먹겠음.」 때 머리 위 말풍선, SQ75V.pop 재사용). */
const sq56=()=>sqQ('SQ_056'),SQ56T='대머리의 자존심',S56A='assets/sq/sq56/';SQIDS.push('SQ_056');
const s56Kinds=()=>{try{return Object.keys(dexSt().g||{}).length}catch(e){return 0}};
const s56P1=Q=>pcPick(Q,'pc'),s56Pb2=Q=>pcPick(Q,'pc2',[s56P1(Q)]);
const S56P=[.42,.66],S56Q=[.54,.66];
const B561=(t,e=0)=>PCF(s56P1(sq56()),t,'대머리 1'),B562=(t,e=0)=>PCF(s56Pb2(sq56()),t,'대머리 2'),B56A=t=>({n:'대머리 전원',f:'assets/npc/pc/f'+s56P1(sq56())+'.png?v=1',t});
const SQ56C=sqSpot({id:'SQ_056',act:'b56a',sheet:Q=>'pc'+s56P1(Q),pan:'rest',pos:()=>cutSnap(T2P.rest,S56P[0],S56P[1]),nm:'대머리',anim:'idle',
 open:()=>s56Kinds()>=15,talk:()=>sq56a(),fix:Q=>{if(Q.st==='STARTED'){Q.st='AVAILABLE';save()}}});
/* 둘째 대머리: 첫째가 서 있는 동안 마주 보게 세움 */
function s56Pair(){const a=CUT.acts.b56a,Q=sq56();if(!a||!Q||Q.done){if(CUT.acts.b56b&&!CUT.on)delete CUT.acts.b56b;return null}
 a.flip=0;if(!CUT.acts.b56b){const p=cutSnap(T2P.rest,S56Q[0],S56Q[1]);const b=cutAct('b56b','pc'+s56Pb2(Q),p[0],p[1],'idle',{ms:700,free:1});b.flip=1}return CUT.acts.b56b}
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq||SQ56R)return;s56Pair()}catch(e){}},300);
let SQ56R=0;
{const _h=t2H;t2H=P=>{let L=_h(P);try{const b=CUT.acts.b56b,Q=S&&S.sq&&S.sq.SQ_056;if(b&&CUT.acts.b56a&&Q&&!Q.done&&Q.st==='AVAILABLE'&&P===T2P[T2.pan]&&T2.pan==='rest')L=L.concat([{id:'spot_SQ_056',n:'대머리 · 대화',r:[b.x-.035,b.y-.11,b.x+.035,b.y],door:[b.x,b.y+.03]}])}catch(e){}return L}}
async function sq56a(){const Q=sq56();SQ56R=1;try{spotCut(SQ56C);T2.goal=null;
 await imgReady(EPA['pc'+s56P1(Q)].im,3000);await imgReady(EPA['pc'+s56Pb2(Q)].im,3000);await imgReady(S56A+'gopdori.png?v=1',2000);
 const A=CUT.acts.b56a;let B=CUT.acts.b56b;if(!B){const p=cutSnap(T2P.rest,S56Q[0],S56Q[1]);B=cutAct('b56b','pc'+s56Pb2(Q),p[0],p[1],'idle',{ms:700,free:1})}
 A.mark=0;A.anim='idle';A.flip=0;B.anim='idle';B.flip=1;Q.st='STARTED';save();
 /* 주인공은 두 사람 사이 아래쪽에 섬 */
 const mx=(A.x+B.x)/2,q=cutSnap(T2P.rest,mx,A.y+.1);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',0);await cutCam(mx,A.y-.02,500);sqBgm('ep0silly');
 /* SCENE 01 자존심 대결 */
 await epSay(B561('님 먼저 인사하셈.'),B562('님이 먼저 하셈.'));
 await sqCard('SUB QUEST #56',SQ56T,'서브퀘스트 발생!');
 await epSay(B561('제가 먼저 인사하면 지는거임.'),B562('저도임.'),ME('두 분 뭐 하세요?'),B561('얘가 인사를 안함.',4),B562('님도 안했잖음.',4),ME('지금 얼마나 이러고 있는 거예요?'),B561('3시간 됐음.'),B562('화장실 개마려운데 절대 먼저 안감.',3),ME('그냥 동시에 인사하면 되잖아요.'));
 cutEmo('b56a','e:ex');cutEmo('b56b','e:ex');await wait(700);
 await epSay(B561('오.',2),B562('님 천재임?',2));
 await epSay(NAR('두 대머리는 서로를 바라본다.'),B561('하나 둘 셋 하면 하는거임.'),B562('ㅇㅋ임.'),B561('하나.'),B562('둘.'));
 headGlow('b56a','burst');headGlow('b56b','burst');try{SFX.play('buff')}catch(e){}cutShake&&cutShake(5,350);
 await epSay(B56A('셋. 반갑대머리!!!!!!!!'));
 await epSay(NAR('두 대머리의 정수리가 동시에 황금빛으로 반짝인다.'));headGlow('b56a','fade');headGlow('b56b','fade');
 await epSay(B561('드디어 해결됐음.',1),B562('개감동임.',1),ME('…….'));
 /* SCENE 02 감사의 식사 */
 await epSay(NAR('두 대머리가 주인공에게 다가온다.'));
 {const p1=cutSnap(T2P.rest,T2.x-.06,T2.y-.05),p2=cutSnap(T2P.rest,T2.x+.06,T2.y-.05);await Promise.all([cutWalk('b56a',p1[0],p1[1],{spd:.12}),cutWalk('b56b',p2[0],p2[1],{spd:.12})]);
  A.anim='idle';B.anim='idle';cutFace('me',2)}
 await epSay(B561('님 덕분에 해결됐음.',1),B562('감사의 의미로 밥 사드림.',1),ME('감사합니다.'),B561('먹고싶은거 아무거나 고르셈.'));
 SQ75V.pop={id:'b56b',img:S56A+'gopdori.png?v=1'};await epSay(B562('저는 곱도리탕 먹겠음.',1));SQ75V.pop=null;
 await epSay(B561('저는 돈까스 먹겠음.',1),ME('두 분이 사주시는 거죠?'),B561('님이 계산하시면 됨.'),ME('네?'),B562('저희랑 같이 밥먹을 기회를 드리는거임.'),ME('그게 무슨 밥을 사주는 거예요?'),B561('마음만은 저희가 사는거임.'),ME('안 먹을게요.'),B562('ㄲㅂ.',3));
 /* SCENE 03 끝나지 않는 자존심 */
 await epSay(B561('그럼 이제 나가실?'),B562('ㅇㅇ 님 먼저 나가셈.'),B561('님이 먼저 나가셈.'),B562('제가 먼저 나가면 지는거임.'),B561('저도임.'),ME('설마 또 그러는 거예요?'),B561('자존심 문제임.',4),B562('양보할 수 없음.',4),ME('이번에도 동시에 나가면 되잖아요.'));
 await epSay(NAR('두 대머리는 식당 출입구를 바라본다.'));A.anim='back';B.anim='back';await wait(500);
 await epSay(B561('문이 좁아서 동시에 못나감.'),B562('아 망했음.',3));
 await epSay(NAR('두 대머리는 다시 서로를 바라보며 대치하기 시작한다.'));A.anim='idle';A.flip=0;B.anim='idle';B.flip=1;
 await epSay(IN('그냥 두고 가자.'));
 await epSay(NAR('주인공은 두 대머리를 뒤로한 채 조용히 식당 밖으로 나간다.'));
 {const e=T2P.rest.exit||[.5,.93],q2=cutSnap(T2P.rest,e[0],Math.min(e[1],.95));T2.camX=T2.camY=null;await cutWalk('me',q2[0],q2[1],{spd:.2})}
 await cutFade(1,500);delete CUT.acts.b56b;delete CUT.acts.b56a;sqBgm(undefined);
 {const d=t3Door('kitchen');await cutGo('plaza',d[0],Math.min(.95,d[1]+.03),0)}
 await cutFade(0,400)}
 catch(e){console.error('sq56',e)}
 finally{SQ75V.pop=null;try{headGlow('b56a','off');headGlow('b56b','off')}catch(e){}}
 try{await spotEnd(SQ56C,'56',SQ56T,'<span>보상</span><p>골드·아이템 없음</p>','문은 좁았고, 자존심은 넓었다.')}finally{SQ56R=0;delete CUT.acts.b56b}}
QLOG.push({id:'SQ_056',no:'56',t:SQ56T,ic:'assets/npc/pc/f4.png?v=1',im:'assets/npc/pc/f1.png?v=1',fit:1,d:'춘식이식당에서 서로 먼저 인사하기 싫어 3시간째 마주 보고 있던 대머리 두 명. 동시에 인사하자고 했더니 화해했지만, 밥을 사겠다면서 계산은 주인공에게 시켰다. 나갈 때도 서로 먼저 안 나가겠다며 다시 대치했다.',r:()=>['보상 없음']});
Object.assign(QLH,{SQ_056:[[],'여러 동료를 모은 뒤 춘식이식당에 들러 보세요']});
SQTEST[56]=()=>{const d=dexSt();const ks=Object.keys(UNIQ).filter(k=>!d.g[k]);for(const k of ks){if(Object.keys(d.g).length>=15)break;d.g[k]=S.day|0}save();toast('춘식이식당에 가면 마주 보고 선 대머리 둘이 있어요')};
