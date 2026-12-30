/* ===================== SUB QUEST #58 「대머리의 팬클럽」 (2026-12-31 사용자 기획서) =====================
   개방: 광진마트 누적 클리어 3회(S.martClear). 시작: 다른 장면이 없는 날 모험가 길드 1층에 선 대머리(공용 16명 중 무작위, sqSpot act b58) 말 걸기.
   선택: ① 팬이 되어준다 = 300골드 / ② 거절한다 = 보상 없음 → 공통 결말, 대머리는 길드 문으로 나감. 팬클럽 시스템은 없음.
   S.sq.SQ_058 = {st AVAILABLE→STARTED→PICKED→COMPLETED, pick, gold}. 고른 뒤 끊기면 결말부터. 대사는 기획서 원문 그대로. */
const sq58=()=>sqQ('SQ_058'),SQ58T='대머리의 팬클럽',SQ58G=300;SQIDS.push('SQ_058');
const B58=t=>PCF(pcPick(sq58()),t);
const SQ58C=sqSpot({id:'SQ_058',act:'b58',sheet:Q=>'pc'+pcPick(Q),pan:'ghq1',pos:()=>cutSnap(T2P.ghq1,.64,.70),nm:'대머리',
 open:()=>(S.martClear|0)>=3,talk:()=>sq58a(),fix:Q=>{if(Q.st==='STARTED'){Q.st='AVAILABLE';save()}},
 resume:(Q,pan)=>Q.pick&&!Q.done&&pan==='ghq1'?(async()=>{await imgReady(EPA['pc'+pcPick(Q)].im,3000);spotCut(SQ58C);await spotGo(SQ58C);await sq58r(Q)}):null});
async function sq58a(){const Q=sq58();spotCut(SQ58C);T2.goal=null;await imgReady(EPA['pc'+pcPick(Q)].im,3000);Q.st='STARTED';save();await spotGo(SQ58C);sqBgm('ep0silly');
 await epSay(B58('님 혹시 제 팬이심?'));
 await sqCard('SUB QUEST #58',SQ58T,'서브퀘스트 발생!');
 await epSay(ME('누구신데요?'),B58('아직 유명해지기 전이라 모르시는듯.'),B58('미래의 슈퍼스타임.'),ME('무슨 재능이 있으신데요?'));
 await epSay(NAR('대머리는 자신만만한 표정으로 정수리를 번쩍인다.'));headGlow('b58','burst');try{SFX.play('buff')}catch(e){}await wait(600);
 await epSay(B58('어떰?'));headGlow('b58','fade');
 await epSay(ME('다른 대머리들도 하던데요.'),B58('아.'));await epSay(NAR('잠시 침묵이 흐른다.'));
 await epSay(B58('그럼 님이 제 첫번째 팬 해주셈.'),ME('팬이 되면 뭐가 좋은데요?'),B58('제 친필사인 받을수있음.'),ME('괜찮아요.'),B58('300골드 드림.'),ME('…….'));
 const v=await sqAsk2('어떻게 할까?',['팬이 되어준다.','거절한다.']);
 Q.pick=v===1?1:2;Q.st='PICKED';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_058&&sv.sq.SQ_058.pick);await sq58r(Q)}
async function sq58r(Q){try{headGlow('b58','off')}catch(e){}
 try{if(Q.pick===1){
   if(!Q.gold){await epSay(B58('와 드디어 팬 1명 생김!!!!'),B58('님 탈덕하면 안됨.'));await epSay(NAR('대머리는 주인공에게 300골드를 지급한다.'));
    goldPay(SQ58G);Q.gold=SQ58G;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_058&&sv.sq.SQ_058.gold);await sqPop(SQ58G+'G 획득!','팬 가입 사례금','#ffd84a')}}
  else await epSay(B58('하.. 팬도 돈으로 못사는 세상임.'),B58('아직 데뷔할때가 아닌듯.'));
  await epSay(B58('나중에 유명해지면 아는척하지마셈.'));
  await epSay(NAR('대머리는 자신감 넘치는 표정으로 길드를 떠난다.'));await spotExit('b58',.1)}
 catch(e){console.error('sq58',e)}
 await spotEnd(SQ58C,'58',SQ58T,Q.pick===1?`<span>획득 보상</span><p>💰 ${SQ58G.toLocaleString()} 골드</p>`:'<span>결과</span><p>보상 없음</p>',Q.pick===1?'팬클럽 회원 번호 1번.':'데뷔는 아직이다.')}
QLOG.push({id:'SQ_058',no:'58',t:SQ58T,ic:'assets/npc/pc/f1.png?v=1',im:'assets/npc/pc/f15.png?v=1',fit:1,d:'모험가 길드 1층에서 미래의 슈퍼스타라는 대머리가 첫 번째 팬이 되어 달라며 300골드를 내밀었다.',r:()=>{const Q=sqQ('SQ_058');return[Q&&Q.done?(Q.pick===1?'300 골드':'보상 없음'):'선택에 따라 300 골드']}});
Object.assign(QLH,{SQ_058:[[],'광진마트를 여러 번 다녀온 뒤 모험가 길드 1층에 들러 보세요']});
SQTEST[58]=()=>{S.martClear=Math.max(3,S.martClear|0);save();toast('길드 1층에 팬을 찾는 대머리가 있어요')};
