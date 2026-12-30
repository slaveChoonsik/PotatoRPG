/* ===================== SUB QUEST #32 「퇴사하고싶음」 (길드 2층 사무실 → 마스터실 → 사무실) =====================
   - 개방: 인게임 30일 차(S.day>=SQ32DAY, 임시). 시작: 개방 뒤 길드 2층(ghq2)에 새로 들어오면 신입사원 대머리가 말을 검(sqFreeB).
   - 진행: S.sq.SQ_032.st  AVAILABLE → ASK(마스터실 가기) → TOLD(사무실로 돌아가기) → COMPLETED.
     마스터실(ghq3)에 새로 들어오면 도야 장면(dySet/dyEnd, #13·#14와 같은 방식), 사무실에 새로 들어오면 마무리 장면.
   - 신입사원 대머리는 2층에 이미 서 있으면(rookN) 그 배우를 쓰고, 없으면 같은 자리에 잠깐 세운 뒤(rk32) 지움.
   - 보상: 심부름값 SQ32G골드(임시 500), Q.gold로 한 번만. 새 그림 없음.
   - 끊기면: 시작 장면 → 다음 2층 방문 때 처음부터 / 마스터실 장면 → 다음 마스터실 방문 때 / 마무리 → 다음 2층 방문 때(골드는 한 번만). */
const sq32=()=>sqQ('SQ_032'),SQ32T='퇴사하고싶음',SQ32DAY=30,SQ32G=500;SQIDS.push('SQ_032');
/* 2026-12-30 QA: 사무실로 돌아가는 화살표가 1층·3층 엘리베이터만 가리켜 1층↔3층만 오가던 것 → 2층 계단(gup2·gdown2)과 2층 신입사원 자리 */
const SQ32ARW={office:{plaza:t3Door('guild'),ghq1:[.79,.30],ghq3:[.79,.31],ghq2:[.30,.64],v3:1},master:SQARW.master};
/* 신입사원 대머리 배우: 2층 상주 NPC가 있으면 그대로, 없으면 같은 자리(.30,.64)에 세움 */
function sq32Rk(){if(CUT.acts.rookN)return 'rookN';if(!CUT.acts.rk32)cutAct('rk32','rookie',.30,.64,'idle',{free:1});return 'rk32'}
async function sq32Office(){e4Cut();T2.goal=null;if(T2.pan!=='ghq2')await cutGo('ghq2',.40,.66,1);await imgReady(EPA.rookie.im,3000);
 const r=sq32Rk(),a=CUT.acts[r];/* 신입사원이 주인공 쪽으로 다가옴 */
 const tx=Math.max(.06,Math.min(.94,T2.x-.06)),ty=T2.y;await cutWalk(r,tx,ty,{spd:.12,direct:true});cutAnim(r,'idle');cutFace(r,3);cutFace('me',1);return r}
function sq32Clean(){delete CUT.acts.rk32;T2.camX=T2.camY=null}

/* ---------- SCENE 01 : 사무실 — 퇴사하고싶음 ---------- */
async function sq32a(){sqSet('SQ_032',{st:'STARTED'});const r=await sq32Office();sqBgm('ep0silly');
 cutEmo(r,'e:gloom',1600);await wait(700);
 await epSay(SRK('퇴사하고싶음.',4));
 await sqCard('SUB QUEST #32',SQ32T,'서브퀘스트 발생!');
 await epSay(ME('무슨 일인데요?'),SRK('일하기싫음.',4),ME('그럼 퇴사하세요.'));
 cutEmo(r,'dots',1200);await wait(900);await epSay(SRK('돈은 벌고싶음.',3));
 cutEmo('me','sweat',1300);await wait(800);
 /* 대신 마스터에게 퇴사 의사를 전달해 달라는 부탁 */
 await epSay(NAR('신입사원 대머리는 대신 마스터에게 퇴사 의사를 전해 달라고 부탁했다.'));
 sqSet('SQ_032',{st:'ASK'});sqObjOf('SQ_032','길드 3층 마스터실에 가서 도야에게 신입사원의 퇴사 의사 전하기',SQ32ARW.master);
 sqBgm(undefined);sq32Clean();cutEnd();try{render()}catch(e){}}

/* ---------- SCENE 02 : 마스터실 — 도야에게 전달 ---------- */
async function sq32b(){sqSet('SQ_032',{st:'MASTER'});try{await dySet('dy32');sqBgm('ep0calm');
 await epSay(NAR('신입사원 대머리의 퇴사 의사를 도야에게 전했다.'));
 cutEmo('dy32','dots',1200);await wait(900);
 await epSay(DY('걔 한달전에 입사했는데?'));
 cutEmo('me','dots',1500);await wait(600);await epSay(ME('…….'));
 await epSay(DY('퇴사하고 싶으면 직접 오라고 해.'));
 sqSet('SQ_032',{st:'TOLD'});sqObjOf('SQ_032','길드 2층 사무실로 돌아가 신입사원 대머리에게 도야의 말 전하기',SQ32ARW.office)}finally{dyEnd()}}

/* ---------- SCENE 03 : 사무실 — 그냥 다니겠음 ---------- */
async function sq32c(){const Q=sq32();try{const r=await sq32Office();sqBgm('ep0silly');
 if(!Q.gold){await epSay(NAR('신입사원 대머리에게 도야의 말을 그대로 전했다.'));
  cutEmo(r,'dots',1500);await wait(1200);
  await epSay(SRK('생각해보니 퇴사하기 귀찮음.',3),SRK('그냥 다니겠음.',2));
  cutEmo('me','sweat',1300);await wait(700);
  /* 심부름값 */
  if(!Q.gold){S.gold=(S.gold||0)+SQ32G;Q.gold=1;save();try{SFX.play('coin')}catch(e){}sqPop(`심부름값 ${numF(SQ32G)}골드를 받았다!`,'','#ffd84a');await sqCommit(sv=>sv.sq&&sv.sq.SQ_032&&sv.sq.SQ_032.gold);await wait(1200)}}
 await cutFade(1,700);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});sqObjOf('SQ_032',null,null);await sqCommit(sv=>sv.sq&&sv.sq.SQ_032&&sv.sq.SQ_032.done)}
 finally{sq32Clean();epClear();sqBgm(undefined);cutEnd();try{render()}catch(e){}}
 await sqDone('32',SQ32T,`<span>획득 보상</span><p>💰 ${numF(SQ32G)} 골드</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ---------- 발동 ---------- */
let SQ32PAN=null,SQ32AT=0;
function sq32Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const pan=SCREEN==='village'?T2.pan:null;
 if(pan!==SQ32PAN){SQ32AT=pan&&SQ32PAN!=null&&(pan==='ghq2'||pan==='ghq3')?performance.now():0}SQ32PAN=pan;
 S.sq=S.sq||{};let Q=S.sq.SQ_032;if(!Q){if((S.day|0)<SQ32DAY)return;Q=S.sq.SQ_032={st:'AVAILABLE',openDay:S.day};save()}
 if(Q.done||!SQ32AT||performance.now()-SQ32AT<900)return;
 if(!sqFreeB()||!sqVil())return;
 const st=Q.st;let f=null;
 if(pan==='ghq2'&&(st==='AVAILABLE'||st==='STARTED'))f=sq32a;
 else if(pan==='ghq3'&&(st==='ASK'||st==='MASTER'))f=sq32b;
 else if(pan==='ghq2'&&(st==='TOLD'||Q.gold))f=sq32c;
 SQ32AT=0;if(f)return sqRun(f)}catch(e){console.error('sq32Poll',e)}}
setInterval(sq32Poll,300);
/* 진행 중이면 목표 문구·화살표를 다시 띄움(불러오기 뒤) */
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_032;if(!Q||Q.done||Q.obj||SCREEN!=='village'||CUT.on)return;
 if(Q.st==='ASK'||Q.st==='MASTER')sqObjOf('SQ_032','길드 3층 마스터실에 가서 도야에게 신입사원의 퇴사 의사 전하기',SQ32ARW.master);
 else if(Q.st==='TOLD')sqObjOf('SQ_032','길드 2층 사무실로 돌아가 신입사원 대머리에게 도야의 말 전하기',SQ32ARW.office)}catch(e){}},1500);
QLOG.push({id:'SQ_032',no:'32',t:SQ32T,ic:'assets/sq/rookie_fc.png?v=3',im:'assets/sq/rookie_f4.png?v=3',fit:1,d:'길드 2층 신입사원 대머리가 퇴사하고 싶다며 대신 마스터에게 말해 달라고 부탁했다. 도야는 입사한 지 한 달밖에 안 됐다며 직접 오라고 했고, 그 말을 전하자 신입사원은 퇴사하기 귀찮다며 그냥 다니기로 했다.',r:()=>[numF(SQ32G)+' 골드']});
Object.assign(QLH,{SQ_032:[[],'30일 차가 지난 뒤 길드 2층 사무실에 들러 보세요']});
