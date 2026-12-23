/* ===================== SUB QUEST #27 「대머리체의 기초」(가제) — 2026-12-23 사용자 기획서 =====================
 개방: 미르스타디움 해금(mirOpen) + 메인 EP.06 클리어(S.ep6.done). 방문·클리어 여부, 의사맨 파티 편성은 상관없음.
 시작: 개방 뒤 수용소 의사맨(sqdoc)에게 말 걸기. 다른 의사맨 이야기(#02 지팡이·#25 지하철)가 남아 있으면 그쪽 먼저.
 #25 끝난 날에는 바로 이어지지 않게: #25를 마친 그날은 의사맨에게 한 번 더 말을 걸어야 시작(SQ27G.once).
 진행: SCENE 01 대머리체·인사 예절 → SCENE 02 모교 → 워치 「신규 던전 정보」 → 건대부고 해금(schoolUnlock, 이미 열려 있으면 그대로) → 완료.
 저장 S.sq.SQ_027: st 'STARTED'→'SCHOOL'→(unlock=1)→'COMPLETED'. 해금 전에 끊기면 다시 처음부터, 해금 뒤 끊기면 마지막 대사·완료만.
 강제 이동 없음. 대사는 기획서 원문 그대로. */
SQIDS.push('SQ_027');
const SQ27T='대머리체의 기초';
const sq27=()=>sqQ('SQ_027');
const SQ27G={once:0};
const sq27Open=()=>typeof mirOpen==='function'&&mirOpen()&&!!(S.ep6&&S.ep6.done);
function sq27Doc(){const d0=CUT.acts.docN||{x:.66,y:.45};const dp=cutSnap(T2P.camp,d0.x,d0.y);delete CUT.acts.docN;return cutAct('doc27','doc',dp[0],dp[1],'idle')}
async function sq27a(){S.sq=S.sq||{};const Q=S.sq.SQ_027={st:'STARTED',openDay:S.day};save();e4Cut();T2.goal=null;
 const a=sq27Doc();const q=cutSnap(T2P.camp,a.x-.07,a.y+.03);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',1);a.flip=1;await cutCam(a.x-.03,a.y-.02,600);sqBgm('ep0calm');
 /* SCENE 01 : 대머리체의 기초 */
 await epSay(M4('심심해요. 뭐 할 거 없어요?'));
 await epSay(DO('그럼 대머리체나 공부하셈.'));
 cutEmo('me','sweat',1300);await epSay(M4('…그걸 공부까지 해야 해요?'));
 await epSay(DO('당연함.'),DO('반갑대머리! 하면 반갑번쩍! 정도로 응대하는 게 매너임.'));
 await epSay(I4('나름대로 예절도 있는 모양이다.'));
 cutAnim('doc27','up',{ms:140});cutEmo('doc27','e:shine',1300);await epSay(DO('자. 반갑대머리!'));cutAnim('doc27','idle');
 await wait(300);await epSay(M4('…반갑번쩍.'));
 for(let i=0;i<2;i++){a.hop=1;await wait(260);a.hop=0;await wait(200)}cutEmo('doc27','e:heart',1300);await wait(900);
 await sqCard('SUB QUEST #27',SQ27T,'서브퀘스트 발생!');
 /* SCENE 02 : 모교 */
 Q.st='SCHOOL';save();
 await epSay(DO('가르침을 주다 보니 갑자기 모교 가고싶어짐..'));
 await epSay(M4('모교요? 어디 나오셨는데요?'));
 await epSay(DO('건대부고임.'),DO('님도 가보셈. 추억이 많은 곳임.'));
 try{SFX.play('ep0ping')}catch(e){}epWatchFx('shake');await epW('님앙! 신규 던전 정보 입수했음!');epWatchFx(null);
 {const Q2=sq27();if(!Q2.unlock){if(!(S.unlock&&S.unlock.school))schoolUnlock();Q2.unlock=1;Q2.unlockDay=S.day;Q2.st='DUNGEON_UNLOCKED'}}await sqCommit(sv=>sv.sq&&sv.sq.SQ_027&&sv.sq.SQ_027.unlock&&sv.unlock&&sv.unlock.school);
 await sqDark(.9,500);await sqItemAcq({top:'NEW DUNGEON UNLOCKED',title:'신규 던전 건대부고가 해금되었습니다!',img:'assets/school/icon.jpg?v=1',name:'건대부고',desc:'총 8층 · 지하철 → 던전 선택에서 입장',saved:1});
 await sq27b(true)}
async function sq27b(live){const Q=sq27();if(!Q)return;
 if(!live){e4Cut();const a=sq27Doc();a.flip=1;const q=cutSnap(T2P.camp,a.x-.07,a.y+.03);if(T2.pan==='camp'){T2.x=q[0];T2.y=q[1];cutFace('me',1)}}
 await epSay(I4('고등학교까지 던전인 건 이제 놀랍지도 않다.'));await wait(400);
 await cutFade(1,700);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_027&&sv.sq.SQ_027.done);
 delete CUT.acts.doc27;epClear();T2.camX=T2.camY=null;cutEnd();sqBgm(undefined);try{render()}catch(e){}
 await sqDone('27',SQ27T,'<span>획득 보상</span><p>🏫 신규 던전 건대부고</p>');toast('자동 저장 완료 ✔');await cutFade(0,600)}
/* 의사맨에게 말 걸기 (기존 의사맨 이야기가 남아 있으면 그쪽 먼저 — #25 감싼 것보다 나중에 감싸서 여기서 먼저 확인) */
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='sqdoc'&&T2.pan==='camp'&&sqFree()&&!SQ.busy&&sq27Open()&&!(S.sq&&S.sq.SQ_027)){
  const Q2=S.sq&&S.sq.SQ_002,Q25=S.sq&&S.sq.SQ_025;
  const other=(Q2&&['AVAILABLE','GIVE_WAND'].includes(Q2.st))||(Q25&&!Q25.done);
  if(!other){if(Q25&&Q25.doneDay===S.day&&!SQ27G.once){SQ27G.once=1;return _i(o)}sqRun(sq27a);return true}}
 return _i(o)}}
/* 끊겼을 때: 해금 전이면 기록 지우고 다음에 말 걸면 처음부터, 해금 뒤면 마을에서 마지막 장면·완료만 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq||SCREEN!=='village'||D)return;const Q=S.sq.SQ_027;if(!Q||Q.done)return;
 if(!Q.unlock&&!SQ.busy&&!CUT.on){delete S.sq.SQ_027;save();return}
 if(Q.unlock&&sqFreeB())sqRun(()=>sq27b(false))}catch(e){}},1500);
QLOG.push({id:'SQ_027',no:'27',t:SQ27T,ic:DOCF,im:'assets/school/icon.jpg?v=1',fit:1,d:'머쉬를 토벌하고 심심해하던 차에 의사맨에게 대머리체와 인사 예절을 배웠다. 「반갑대머리!」에는 「반갑번쩍!」으로 응대하는 게 매너라고 한다. 가르치다 보니 모교가 그리워졌다는 의사맨이 건대부고의 위치를 알려 주었다.',r:()=>['신규 던전 건대부고']});
Object.assign(QLH,{SQ_027:[['ep1'],'미르스타디움이 열리고 메인 EP.06을 마친 뒤 수용소 의사맨에게 말을 걸어 보세요']});
