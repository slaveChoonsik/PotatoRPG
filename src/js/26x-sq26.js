/* ===================== SUB QUEST #26 「리본의 비밀」(가제) — 2026-12-23 사용자 기획서 =====================
 개방·시작: 안내 데스크 대머리(26w-desk.js)와 첫 대화 → 자동 시작. 날짜·메인 EP·다른 서브퀘 조건 없음, 1회만.
 SCENE 01 데스크 인사 → 02 실랑이(점점 격해짐) → 너임마번쩍(#07 연출: sqFlash·sqBig·흔들림 + 정수리 빛) → 기절·암전
 → 03 수용소 침대 기상(하루 경과: endDay 그대로 호출 = 농작물·세금 일정·훈련 등 기존 처리) → 완료 UI. 보상 없음·벌칙 없음.
 저장 S.sq.SQ_026: st 'STARTED'→'ARGUE'→'FLASH'→('DAY_PASSED', day1=1)→'COMPLETED'.
 끊기면: 하루가 넘어가기 전이면 처음부터 다시(데스크에 말 걸면), 넘어간 뒤면 마을에서 침대 기상 장면부터 이어서(날짜는 다시 안 넘김).
 대사는 기획서 원문 그대로(맞춤법·띄어쓰기·문장부호 수정 금지). */
SQIDS.push('SQ_026');
const SQ26T='리본의 비밀';
const sq26=()=>sqQ('SQ_026');
const DSK26=(t,i=0)=>DK(t,i);
function sq26Anchor(){const a=cutAct('desk26','desk',DESKP.x,DESKP.y-.035,'stand',{free:1});a.alpha=0;return a}   // 말풍선·감정 표시 자리(안내원은 26w 가 데스크 뒤에 따로 그림)
function sq26Pose(f,ms=1e9){DESKS.pose={f,t:performance.now()+ms}}
async function sq26a(){S.sq=S.sq||{};const Q=S.sq.SQ_026={st:'STARTED',openDay:S.day};save();
 e4Cut();T2.goal=null;await imgReady(DESKA,3000);sq26Anchor();DESKS.fx={};sqBgm('ep0calm');
 /* SCENE 01 : 안내데스크 */
 const front=cutSnap(T2P.ghq1,DESKP.x+.01,.335);await cutWalk('me',front[0],front[1],{spd:.22});cutFace('me',0);await cutCam(DESKP.x,.27,700);
 sq26Pose(23,1600);cutEmo('desk26','e:shine',1200);await epSay(DSK26('반갑대머리! 무엇을 도와드림?',1));
 sq26Pose(0);await cutCam(DESKP.x,.2,700);await wait(400);cutEmo('me','q',1200);await wait(500);
 await epSay(I4('이 자식 리본 어떻게 고정했지…?'));
 await sqCard('SUB QUEST #26',SQ26T,'서브퀘스트 발생!');
 /* SCENE 02 : 리본의 비밀 — 점점 격해짐 */
 Q.st='ARGUE';save();await cutCam(DESKP.x,.25,500);await wait(700);cutEmo('desk26','ex',1000);await wait(600);
 await epSay(DSK26('님 지금 제 리본 어떻게 고정한걸까 생각했죠.',0));
 cutEmo('me','sweat',1300);await epSay(ME('아닌데요.'));
 sq26Pose(24);await epSay(DSK26('맞잖음.',0));
 await epSay(ME('아니라니까요.'));
 sq26Pose(0);DESKS.fx={red:.15};await epSay(DSK26('아 님아. 다 티남.',3));
 cutShake(220);await epSay(ME('아니, 생각 좀 할 수도 있잖아요!'));
 sq26Pose(24);DESKS.fx={red:.35,sh:.4};cutShake(320);try{SFX.play('shout')}catch(e){}cutEmo('desk26','e:angry',1600);
 await epSay(DSK26('거보셈!!!!!!!!!!',2));
 /* 부들부들 */
 sqBgm('');sq26Pose(26);try{SFX.play('heavy')}catch(e){}
 for(let i=1;i<=10;i++){DESKS.fx={red:.35+i*.065,sh:.4+i*.16};if(i%3===1)cutShake(200);await wait(150)}
 cutEmo('desk26','e:angry',2000);await wait(700);
 /* 너임마번쩍 */
 Q.st='FLASH';save();await cutCam(DESKP.x,.2,600);
 for(let i=1;i<=8;i++){DESKS.fx={red:1,sh:2,glow:i*.18};await wait(90)}
 cutShake(1100);try{SFX.play('roar')}catch(e){}DESKS.fx={red:1,sh:2.4,glow:2.2};sqFlash(380,'#fff6c8');
 await sqBig('너임마번쩍!!!!!!!!!!');await epSay(DSK26('너임마번쩍!!!!!!!!!!',2));
 /* 화면 전체가 하얗게 → 주인공 쓰러짐 → 암전 */
 const wh=cutOv('sq26white');wh.style.cssText='position:fixed;inset:0;z-index:9150;pointer-events:none;background:#fff;opacity:0;transition:opacity 420ms';void wh.offsetWidth;wh.style.opacity=1;
 try{SFX.play('buff')}catch(e){}await wait(1300);
 DESKS.fx={glow:.6};sq26Pose(0);cutEmo('me','e:burst',1200);wh.style.transition='opacity 700ms';wh.style.opacity=.55;await wait(500);
 try{SFX.play('hit')}catch(e){}cutShake(380);await wait(250);try{SFX.play('drop')}catch(e){}
 await cutFade(1,900);wh.remove();DESKS.fx={};
 await sq26c(true)}
/* SCENE 03 : 다음 날 아침 (끊겼다가 이어할 때는 live=false) */
async function sq26c(live){const Q=sq26();if(!Q)return;
 if(!live){e4Cut();const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1}
 /* 하루 경과 — 한 번만. 표시를 먼저 남기고 endDay(안에서 저장)를 불러 중복 경과를 막음 */
 if(!Q.day1){Q.day1=1;Q.st='DAY_PASSED';Q.from=S.day;try{endDay()}catch(e){console.error(e)}Q.to=S.day;await sqCommit(sv=>sv.sq&&sv.sq.SQ_026&&sv.sq.SQ_026.day1)}
 DESKS.pose=null;DESKS.fx={};delete CUT.acts.desk26;
 await cutGo('camp',.745,.775,2);sqBgm('ep0calm');
 const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1;await wait(300);
 await cutCG('assets/ep0/cg_morning.jpg?v=1',{ms:1600,cls:'dawn'});d.style.opacity=0;await wait(600);
 await cutCGHide(500);cutEmo('me','e:zzz',1200);await wait(900);
 /* 춘식이워치 확인: 날짜가 하루 지나 있음 */
 /* 2026-12-24 사용자: 날짜 바뀐 걸 글자만이 아니라 띠 그림 + 춘식이워치 그림으로 */const cap=cutOv('cutcap','wday');cap.innerHTML=`<i class="gr">춘식이워치</i><img class="gc" src="assets/ep0/watch_face.png" alt=""><b>${Q.from||S.day-1}일차 <em>▶</em> ${Q.to||S.day}일차</b><small>어느새 하루가 지나 있다</small>`;for(let i=0;i<3;i++){try{SFX.play('ep0tick')}catch(e){}await wait(600)}
 cutEmo('me','ex',1100);await wait(700);cap.remove();
 await epSay(I4('리본 생각 한 번 했다고 하루가 날아갔다.'),I4('대체 이 동네는 왜 안내데스크에 치마 입은 대머리가 서 있는 걸까.'),I4('심지어 존나 세다.'));
 cutEmo('me','sweat',1400);await wait(900);
 await cutFade(1,700);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_026&&sv.sq.SQ_026.done);
 epClear();T2.camX=T2.camY=null;cutEnd();sqBgm(undefined);try{render()}catch(e){}
 await sqDone('26',SQ26T,'<span>보상</span><p>없음</p>');toast('자동 저장 완료 ✔');await cutFade(0,600)}
/* 시작: 안내 데스크에 처음 말 걸 때 (26w 의 데스크 대화보다 먼저) */
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='grecep'&&deskOn()&&!(S.sq&&S.sq.SQ_026&&S.sq.SQ_026.done)&&sqFreeB()){sqRun(sq26a);return true}return _i(o)}}
/* 끊겼을 때: 하루 전이면 다시 처음부터(데스크에서), 하루 넘어간 뒤면 마을에서 기상 장면부터 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq||SCREEN!=='village'||D)return;const Q=S.sq.SQ_026;if(!Q||Q.done)return;
 if(!Q.day1&&Q.st!=='AVAILABLE'&&!SQ.busy&&!CUT.on){delete S.sq.SQ_026;save();return}
 if(Q.day1&&sqFreeB())sqRun(()=>sq26c(false))}catch(e){}},1500);
QLOG.push({id:'SQ_026',no:'26',t:SQ26T,ic:DESKF(0),im:DESKF(1),fit:1,d:'길드 안내데스크의 분홍 리본 대머리를 보고 리본을 어떻게 고정했는지 잠깐 궁금해했을 뿐인데, 들켜서 실랑이 끝에 「너임마번쩍」을 맞고 기절했다. 눈을 떠 보니 수용소 침대였고 하루가 지나 있었다.',r:()=>['없음']});
Object.assign(QLH,{SQ_026:[['ep1'],'길드 1층 안내 데스크에 말을 걸어 보세요']});
