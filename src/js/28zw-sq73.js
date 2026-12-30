/* ===================== SUB QUEST #73 「대머리의 현상수배」 (2026-12-31 사용자 기획서·수배 전단지 그림, 조건·보상은 사용자가 임의로 정함) =====================
   개방: EP.03 완료 + 서로 다른 던전 5종 이상 완주(s73Kinds = S.*Clear 가 1 이상인 던전 수). 시작: 다른 장면이 없을 때 길드 2층 신입사원 대머리(상주 rookN 또는 잠깐 세운 rk73) 말 걸기.
   S.sq.SQ_073 = {st AVAILABLE→SEARCH→OFFICE→COMPLETED, pbs 용의자 3명 번호, ask 조사한 용의자, gold}. 신입사원에게 다른 퀘스트 장면(EP.03·#32·#39·#59·#61)이 걸려 있으면 그쪽이 먼저.
   SEARCH: 마을광장에 공용 대머리 3명(s73_0~2, ! 표시) — 셋 다 말 걸면 OFFICE. 수배 전단지 = 퀘스트 아이템 S.qitems.p73(끝나면 회수). 보상 500골드 1회.
   그림: tools/sq7174/cut.py → assets/sq/sq73/poster·poster2·roll·photo. */
const sq73=()=>sqQ('SQ_073'),SQ73T='대머리의 현상수배',S73A='assets/sq/sq73/';SQIDS.push('SQ_073');
Object.assign(QITEM,{p73:{n:'현상수배 전단지',d:'신입사원 대머리가 건넨 수배 전단지. 평범하게 생긴 대머리의 얼굴이 그려져 있다. 특징: 대머리임. 정수리 빛남.',img:S73A+'poster.png?v=1'}});
const s73Kinds=()=>Object.keys(S).filter(k=>/Clear$/.test(k)&&typeof S[k]==='number'&&S[k]>0).length;
const SQ73ARW={plaza:{ghq2:[.78,.92],ghq1:[.42,.92],ghq3:[.42,.92],plaza:[.50,.76],v3:1},office:{plaza:t3Door('guild'),ghq1:[.79,.30],ghq3:[.79,.31],ghq2:[.30,.64],v3:1}};
const S73P=[[.40,.745],[.50,.80],[.60,.745]];
function sq73Rk(){if(CUT.acts.rookN)return 'rookN';if(!CUT.acts.rk73)cutAct('rk73','rookie',.30,.64,'idle',{free:1});return 'rk73'}
/* 신입사원에게 다른 장면이 먼저 걸려 있는지 */
function s73Busy(){try{if(typeof s61RkBusy==='function'&&s61RkBusy())return true;if(typeof s61Need==='function'&&s61Need('rk'))return true;const A=S.sq.SQ_032;if(A&&!A.done&&A.st&&A.st!=='AVAILABLE')return true}catch(e){}return mainOn()}
const s73Pbs=Q=>{if(!Q.pbs){const L=[0,1,2,3,4,5].sort(()=>Math.random()-.5);Q.pbs=L.slice(0,3);save()}return Q.pbs};
async function sq73Office(){e4Cut();T2.goal=null;await imgReady(EPA.rookie.im,3000);const r=sq73Rk(),a=CUT.acts[r];if(a)a.mark=0;cutFace(r,3);cutFace('me',1);return r}
/* ---------- SCENE 01 수배 전단지 ---------- */
async function sq73a(){const Q=sq73();Q.st='STARTED';save();try{await sq73Office();sqBgm('ep0silly');
  await epSay(SRK('님 현상수배 의뢰 들어왔음.'));
  await sqCard('SUB QUEST #73',SQ73T,'서브퀘스트 발생!');
  await epSay(ME('누구를 찾으면 되는데요?'));
  await epSay(NAR('신입사원 대머리는 주인공에게 수배 전단지를 건넨다.'));
  S.qitems=S.qitems||{};S.qitems.p73=1;Q.st='SEARCH';s73Pbs(Q);save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_073&&sv.sq.SQ_073.st==='SEARCH');
  await sqItemAcq({top:'QUEST ITEM',title:'퀘스트 아이템 획득!',img:S73A+'poster.png?v=1',name:'현상수배 전단지',desc:'평범하게 생긴 대머리의 얼굴이 그려져 있다.',saved:1});
  await epSay(NAR('전단지에는 평범하게 생긴 대머리의 얼굴이 그려져 있다.'));
  await epSay(ME('인상착의는요?'),SRK('대머리임.'),ME('다른 특징은요?'),SRK('정수리 빛남.'),ME('…….'),SRK('현상금 2000골드임.',1));
  await sqCard('SUB QUEST #73','퀘스트 갱신','마을광장의 대머리 조사하기');sqObjOf('SQ_073','마을광장의 대머리 조사하기: 0/3',SQ73ARW.plaza)}
 finally{delete CUT.acts.rk73;epClear();sqBgm(undefined);cutEnd();try{render()}catch(e){}}}
/* ---------- SCENE 02 용의자들 ---------- */
const S73L=[['저 아님. 오늘 처음 대머리됐음.',2],['저 알리바이있음. 어제 하루종일 잤음.',0],['저 잘못한거 개많은데 뭘로 수배됐음?',1]];
async function sq73s(i){const Q=sq73();if(!Q||Q.st!=='SEARCH')return;const k=s73Pbs(Q)[i],id='s73_'+i;e4Cut();T2.goal=null;
 for(let j=0;j<3;j++)if(!CUT.acts['s73_'+j])sq73Npc(j);const a=CUT.acts[id];a.mark=0;
 const q=cutSnap(T2P.plaza,a.x-.06,a.y+.01);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',1);a.flip=1;
 try{Q.ask=Q.ask||[];const nth=Q.ask.length;
  await epSay(PBF(k,S73L[nth][0],S73L[nth][1],['첫 번째 대머리','두 번째 대머리','세 번째 대머리'][nth]));
  if(!Q.ask.includes(i))Q.ask.push(i);save();
  if(Q.ask.length>=3){await epSay(NAR('세 명 모두 수배 전단지 속 인물과 구분하기 어려울 정도로 비슷하게 생겼다.'),NAR('결국 주인공은 사무실로 돌아간다.'));
   Q.st='OFFICE';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_073&&sv.sq.SQ_073.st==='OFFICE');
   await sqCard('SUB QUEST #73','퀘스트 갱신','신입사원 대머리에게 돌아가기');sqObjOf('SQ_073','신입사원 대머리에게 돌아가기',SQ73ARW.office)}
  else sqObjOf('SQ_073','마을광장의 대머리 조사하기: '+Q.ask.length+'/3',SQ73ARW.plaza)}
 finally{epClear();cutEnd();try{render()}catch(e){}}}
function sq73Npc(j){const Q=sq73(),k=s73Pbs(Q)[j],p=cutSnap(T2P.plaza,...S73P[j]);const a=cutAct('s73_'+j,'pb'+k,p[0],p[1],'idle',{free:1,ms:700});a.mark=(Q.ask||[]).includes(j)?0:1;return a}
/* ---------- SCENE 03 범인의 정체 ---------- */
async function sq73c(){const Q=sq73();try{await sq73Office();sqBgm('ep0silly');
  if(!Q.gold){await epSay(ME('다 똑같이 생겨서 모르겠어요.'),SRK('아.',3));
   await epSay(NAR('신입사원 대머리가 수배 전단지를 다시 확인한다.'));
   await epSay(SRK('이거 제 증명사진임.'),ME('네?'),SRK('파일 잘못첨부했음.',3),ME('그럼 수배 대상은 누구예요?'),SRK('그건 저도 모름.'),ME('…….'),SRK('죄송죄송. 출장비 드림.',1));
   if(S.qitems)delete S.qitems.p73;goldPay(500);Q.gold=500;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_073&&sv.sq.SQ_073.gold);await sqPop('500G 획득!','','#ffd84a');await wait(900)}
  await epSay(SRK('수배 취소하겠음.'));
  await cutFade(1,600);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});sqObjOf('SQ_073',null,null);await sqCommit(sv=>sv.sq&&sv.sq.SQ_073&&sv.sq.SQ_073.done)}
 finally{delete CUT.acts.rk73;epClear();sqBgm(undefined);cutEnd();try{render()}catch(e){}}
 await sqDone('73',SQ73T,'<span>획득 보상</span><p>💰 500 골드</p>');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}
/* ---------- 개방 · 표시 · 말 걸기 ---------- */
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq)return;let Q=S.sq.SQ_073;
 if(!Q){if(!(S.ep3&&S.ep3.done)||s73Kinds()<5)return;Q=S.sq.SQ_073={st:'AVAILABLE',openDay:S.day};save()}
 if(Q.done){for(let j=0;j<3;j++)if(CUT.acts['s73_'+j]&&!CUT.on&&!SQ.busy)delete CUT.acts['s73_'+j];return}
 if(SCREEN!=='village'||CUT.on)return;
 if(Q.st==='STARTED'&&!SQ.busy){Q.st='AVAILABLE';save()}
 const want=(Q.st==='AVAILABLE'||Q.st==='OFFICE')&&T2.pan==='ghq2'&&sqFreeB()&&!s73Busy();
 if(want){if(!CUT.acts.rookN&&!CUT.acts.rk73)sq73Rk();const a=CUT.acts.rookN||CUT.acts.rk73;if(a)a.mark=1}else if(CUT.acts.rk73&&!SQ.busy)delete CUT.acts.rk73;
 if(Q.st==='SEARCH'&&T2.pan==='plaza'&&!SQ.busy){for(let j=0;j<3;j++)if(!CUT.acts['s73_'+j])sq73Npc(j)}else if(!SQ.busy)for(let j=0;j<3;j++)if(CUT.acts['s73_'+j])delete CUT.acts['s73_'+j];
 if(!Q.obj){if(Q.st==='SEARCH')sqObjOf('SQ_073','마을광장의 대머리 조사하기: '+(Q.ask||[]).length+'/3',SQ73ARW.plaza);else if(Q.st==='OFFICE')sqObjOf('SQ_073','신입사원 대머리에게 돌아가기',SQ73ARW.office)}}catch(e){}},600);
{const _h=t2H;t2H=P=>{let L=_h(P);const Q=S&&S.sq&&S.sq.SQ_073;if(!Q||Q.done)return L;
  const a=CUT.acts.rk73;if(a&&T2.pan==='ghq2'&&P===T2P.ghq2)L=L.concat([{id:'sq73rk',n:'신입사원 대머리 · 대화',r:[a.x-.03,a.y-.09,a.x+.03,a.y],door:[a.x,a.y+.025]}]);
  if(Q.st==='SEARCH'&&T2.pan==='plaza'&&P===T2P.plaza)for(let j=0;j<3;j++){const b=CUT.acts['s73_'+j];if(b&&!(Q.ask||[]).includes(j))L=L.concat([{id:'sq73s'+j,n:'대머리 · 조사',r:[b.x-.035,b.y-.11,b.x+.035,b.y],door:[b.x,b.y+.03]}])}
  return L}}
{const _i=t2Inner;t2Inner=o=>{const Q=S&&S.sq&&S.sq.SQ_073;if(o&&Q&&!Q.done&&!CUT.on&&!SQ.busy){
  if((o.id==='sqrook'||o.id==='sq73rk')&&sqFree()&&!s73Busy()){if(Q.st==='AVAILABLE'||Q.st==='STARTED'){sqRun(sq73a);return true}if(Q.st==='OFFICE'){sqRun(sq73c);return true}}
  const m=typeof o.id==='string'&&o.id.match(/^sq73s(\d)$/);if(m&&Q.st==='SEARCH'&&sqFree()){sqRun(()=>sq73s(+m[1]));return true}}
 return _i(o)}}
QLOG.push({id:'SQ_073',no:'73',t:SQ73T,ic:S73A+'photo.png?v=1',im:S73A+'poster.png?v=1',fit:1,d:'신입사원 대머리에게 현상금 2,000골드짜리 수배 의뢰를 받았지만, 인상착의는 「대머리임. 정수리 빛남.」뿐이었다. 광장의 대머리 셋을 조사해도 다 똑같이 생겼고, 알고 보니 전단지 사진은 신입사원의 증명사진이었다.',r:()=>['500 골드']});
Object.assign(QLH,{SQ_073:[[],'여러 던전을 다녀온 뒤 길드 2층 신입사원 대머리에게 말을 걸어 보세요']});
