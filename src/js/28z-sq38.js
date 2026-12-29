/* ===================== SUB QUEST #38 「뒤틀린 연심」 (마법·잡화점) — 2026-12-29 사용자 기획서 =====================
   - 개방: EP.06 완료 + 파티장 LV.50 이상 (다른 서브퀘 무관).
   - 시작: 개방 뒤 다른 이벤트가 없을 때(메인 EP 진행 중 아님·다른 장면 없음) 마법·잡화점 주인(mclerk)에게 말 걸기. 최초 1회.
   - SCENE 01 오래된 이야기 → SCENE 02 뒤틀린 공간 → 〈연모의 저택〉 해금(roseUnlock, 28z-rose.js) → 완료 카드. 보상 = 던전 영구 해금뿐.
   - 대사는 기획서 원문 그대로, 장면 설명(행동 묘사)은 해설 상자 NAR. 상점 주인 그림은 기존 얼굴(E3MS)만(방에 도트 없음).
   - 저장 S.sq.SQ_038 = {st, unl, done}. 해금 전에 끊기면 다음에 말 걸 때 처음부터, 해금 뒤 끊기면 완료 처리만. */
const sq38=()=>sqQ('SQ_038'),SQ38T='뒤틀린 연심',SQ38LV=50;SQIDS.push('SQ_038');
const sq38Open=()=>!!(S&&S.ep6&&S.ep6.done&&typeof ep5Lead==='function'&&ep5Lead()&&ep5Lead().lv>=SQ38LV);
async function sq38a(){e4Cut();T2.goal=null;sqSet('SQ_038',{st:'STARTED'});
 await epSay(E3MS('너, 사랑하는 사람을 영원히 곁에 둘 수 있다면 어떨 것 같아?'),ME('갑자기 무슨 소리예요?'),E3MS('옛날에 그런 생각을 가진 마법사가 있었거든.'));
 await sqCard('SUB QUEST #38',SQ38T,'서브퀘스트 발생!');
 await epSay(NAR('상점 주인은 오래전 자신이 알고 지냈던 마법사에 관한 이야기를 들려준다.'),
  E3MS('공간 마법에 상당한 재능을 가진 녀석이었어.'));
 /* 2026-12-30 사용자 컷신 그림: 저택 서재의 연인 — 저택 이야기 동안 보여 줌 */
 await cutCG('assets/sq/sq38/cg_lover.webp?v=1');
 await epSay(E3MS('사랑하는 사람을 위해 아름다운 정원과 저택을 만들었지. 오직 두 사람만을 위한 공간이었어.'),
  E3MS('처음에는 그저 평범하게 사랑에 빠진 사람이었어.'),
  E3MS('그런데 시간이 지날수록 자신의 연인이 떠날지도 모른다는 생각에 사로잡히기 시작했지.'),
  NAR('마법사는 연인을 외부로부터 보호한다는 명목으로 저택의 구조를 조금씩 변경하기 시작했다.'),
  NAR('창문을 없애고, 출입구를 봉인하고, 외부로 이어지는 모든 통로를 차단했다.'),
  E3MS('웃기는 일이지. 사랑하는 사람을 위해 만든 공간이 결국 그 사람의 감옥이 됐으니까.'),
  ME('그 사람은 도망치려고 하지 않았어요?'),
  E3MS('몇 번이고 시도했지.'),
  E3MS('그럴 때마다 녀석은 공간을 더욱 복잡하게 뒤틀었어. 아무리 걸어도 같은 장소로 돌아오고, 문을 열어도 출구에 도달할 수 없도록.'),
  E3MS('결국 저택은 정상적인 공간이라고 부를 수도 없는 곳이 되어 버렸어.'),
  E3MS('그리고 어느 날, 두 사람 모두 세상에서 자취를 감췄지.'));
 await cutCGHide(700);
 await epSay(
  ME('그 뒤로는 어떻게 됐는데요?'),
  E3MS('나도 몰라.'),
  NAR('잠시 침묵이 흐른다.'));
 await wait(600);
 /* SCENE 02 */
 await epSay(E3MS('다만 얼마 전부터 그 공간에서 다시 마력이 느껴지기 시작했어. 수백 년 동안 잠잠했던 곳인데 말이야.'),
  ME('아직 그 공간이 남아 있다는 거예요?'),
  E3MS('그런 모양이야.'),
  NAR('마법상점 주인은 주인공에게 해당 공간의 좌표를 알려준다.'),
  E3MS('궁금하면 가봐. 그 안에 아직 누군가 남아 있을지도 모르니까.'));
 await sq38Fin()}
async function sq38Fin(){const Q=sq38();try{cutCGHide(0)}catch(e){}
 if(!Q.unl){roseUnlock();Object.assign(Q,{unl:1,st:'UNLOCKED'});await sqCommit(sv=>sv.unlock&&sv.unlock.rose);
  await epUnlock('연모의 저택 해금!','지하철 던전 목록에서 13층 서브퀘 던전에 들어갈 수 있어요','assets/rose/icon.jpg?v=1',{noFan:1})}
 Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_038&&sv.sq.SQ_038.done);
 epClear();cutEnd();try{render()}catch(e){}
 await sqDone('38',SQ38T,'<span>획득 보상</span><p>🌹 연모의 저택 해금</p>','사랑하는 사람을 위해 만든 공간이, 그 사람의 감옥이 되었다.');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}}
/* 말 걸기: 마법·잡화점 주인 */
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='mclerk'&&!CUT.on&&!SQ.busy){
  let Q=sq38();if(!Q&&sq38Open()){Q=S.sq.SQ_038={st:'AVAILABLE',openDay:S.day};save()}
  if(Q&&!Q.done&&sqFree()&&!mainOn()){if(Q.unl){sqRun(async()=>{e4Cut();await sq38Fin()});return true}if(['AVAILABLE','STARTED'].includes(Q.st)){sqRun(sq38a);return true}}}
 return _i(o)}}
/* 개방 표시: 조건을 채우면 퀘스트 창에 나오게(말 걸기 전에도) */
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq)return;if(!S.sq.SQ_038&&sq38Open()){S.sq.SQ_038={st:'AVAILABLE',openDay:S.day};save()}
 /* 해금 전에 끊김 → 처음부터 */
 const Q=S.sq.SQ_038;if(Q&&Q.st==='STARTED'&&!Q.unl&&!CUT.on&&!SQ.busy){Q.st='AVAILABLE';save()}}catch(e){}},1000);
QLOG.push({id:'SQ_038',no:'38',t:SQ38T,ic:'assets/ui/mshop_face.png?v=1',im:'assets/rose/icon.jpg?v=1',fit:1,d:'마법상점 주인이 오래전 알고 지냈던 마법사의 이야기를 들려주었다. 연인을 위해 만든 정원과 저택은 집착 끝에 연인의 감옥이 되었고, 두 사람은 세상에서 자취를 감췄다. 수백 년 동안 잠잠하던 그 공간에서 다시 마력이 느껴진다며, 상점 주인은 좌표를 알려 주었다.',r:()=>['신규 던전 〈연모의 저택〉 영구 해금']});
Object.assign(QLH,{SQ_038:[['ep6'],'신의 사도를 쓰러뜨리고 충분히 강해지면, 마법상점 주인이 오래된 이야기를 들려줄지도 몰라요']});
