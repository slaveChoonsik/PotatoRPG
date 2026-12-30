/* ===================== 서브퀘 #66 「대머리의 알리바이」 (2026-12-31 사용자 기획서·그림) =====================
   개방: EP.02 완료 + 연세탈모의원 완주 3회(S.clinClear). 시작: 길드 2층 사무실 신입사원 대머리(상주 rookN, 없으면 rk66)에게 말 걸기.
   다른 신입사원 퀘스트(#32·#39·#59·#61, EP.03)가 기다리고 있으면 그쪽이 먼저. 그날 사무실에서 다른 장면이 돌았으면 다음 날.
   S.sq.SQ_066 = {st AVAILABLE→CERT→HAVE→COMPLETED, cert(확인서 받음) gave(전달) gold}. 퀘스트 아이템 S.qitems.q66cert.
   의원 최종 보스(CERT일 때) → 발급기(dunPost) → 확인서 → 원래 완주 처리. 그림 assets/sq/sq66(kiosk0·1, cert, certp — tools/sqkit/cut.py items). */
const sq66=()=>sqQ('SQ_066'),SQ66T='대머리의 알리바이',S66A='assets/sq/sq66/',SQ66G=500;SQIDS.push('SQ_066');
QITEM.q66cert={n:'탈모 진료확인서',d:'연세탈모의원 최상층의 무인 발급기에서 뽑은 진료확인서. 진료 사유는 「마음이 아픔」. (퀘스트 아이템 · 판매·분해·교환·버리기 불가)',img:S66A+'cert.png?v=1'};
const s66Busy=()=>{try{const A=S.sq.SQ_032;if(A&&!A.done&&['AVAILABLE','STARTED','TOLD'].includes(A.st))return true;return s61RkBusy()||(typeof s61Need==='function'&&s61Need('rk'))}catch(e){return false}};
const s66Rk=()=>{if(CUT.acts.rookN)return 'rookN';if(!CUT.acts.rk66)cutAct('rk66','rookie',.30,.64,'idle',{free:1});return 'rk66'};
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq)return;S.sqBlk=S.sqBlk||{};let Q=S.sq.SQ_066;
 if(!Q){if(!(S.ep2&&S.ep2.done)||(S.clinClear|0)<3)return;Q=S.sq.SQ_066={st:'AVAILABLE',openDay:S.day};save()}
 if(Q.done||SCREEN!=='village')return;
 if(T2.pan==='ghq2'&&Q.st==='AVAILABLE'&&(CUT.on||SQ.busy)&&!SQ66.run&&S.sqBlk.SQ_066!==S.day){S.sqBlk.SQ_066=S.day;save()}
 if(CUT.on)return;
 const want=T2.pan==='ghq2'&&sqFreeB()&&!s66Busy()&&(Q.st==='HAVE'||(Q.st==='AVAILABLE'&&S.sqBlk.SQ_066!==S.day));
 if(CUT.acts.rookN&&CUT.acts.rk66&&!SQ.busy)delete CUT.acts.rk66;
 if(want){const a=CUT.acts[s66Rk()];if(a)a.mark=1}else if(CUT.acts.rk66&&!SQ.busy)delete CUT.acts.rk66}catch(e){}},700);
const SQ66={run:0};
{const _h=t2H;t2H=P=>{let L=_h(P);const a=CUT.acts.rk66;if(a&&T2.pan==='ghq2'&&P===T2P.ghq2)L=L.concat([{id:'sq66rk',n:'신입사원 대머리 · 대화',r:[a.x-.03,a.y-.09,a.x+.03,a.y],door:[a.x,a.y+.025]}]);return L}}
{const _i=t2Inner;t2Inner=o=>{const Q=S&&S.sq&&S.sq.SQ_066;if(o&&(o.id==='sqrook'||o.id==='sq66rk')&&Q&&!Q.done&&sqFree()&&!SQ.busy&&!s66Busy()){
  if(Q.st==='AVAILABLE'&&S.sqBlk.SQ_066!==S.day){sqRun(sq66a);return true}if(Q.st==='HAVE'){sqRun(sq66c);return true}if(Q.st==='CERT'){sqRun(sq66w);return true}}return _i(o)}}
async function s66Office(){e4Cut();T2.goal=null;await imgReady(EPA.rookie.im,3000);const r=s66Rk(),a=CUT.acts[r];if(a)a.mark=0;
 const q=cutSnap(T2P.ghq2,a.x+.07,a.y+.01);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace(r,3);cutFace('me',1);return r}
/* SCENE 01 */
async function sq66a(){const Q=sq66();SQ66.run=1;try{await s66Office();sqBgm('ep0silly');
  await epSay(SRK('반갑대머리.'));await sqCard('SUB QUEST #66',SQ66T,'서브퀘스트 발생!');
  await epSay(SRK('님 저 어제 결근했음.'),ME('왜요?'),SRK('일어나기싫었음.'),ME('…….'),SRK('근데 마스터님한테 병원갔다왔다고 했음.'),SRK('진료확인서 내라고함.',4),ME('그럼 어떻게 하시게요?'),SRK('님이 진료확인서좀 구해주셈.'),ME('직접 병원에 가세요.'),SRK('오늘은 출근해서 못감.'),ME('어떤 병원에 가면 되는데요?'),SRK('연세탈모의원임.'),ME('탈모 때문에 결근했다고 하셨어요?'),SRK('ㅇㅇ 마음이 아팠다고했음.'),ME('…….'),SRK('잘부탁함. 심부름값 드림.'));
  Q.st='CERT';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_066&&sv.sq.SQ_066.st==='CERT');
  await sqCard('퀘스트 갱신','연세탈모의원에서 진료확인서 획득하기','✔ 신입사원 대머리의 부탁 듣기');sqObjOf('SQ_066','연세탈모의원에서 진료확인서 획득하기',null)}
 catch(e){console.error('sq66a',e)}finally{SQ66.run=0;delete CUT.acts.rk66;sqBgm(undefined);cutEnd()}}
async function sq66w(){try{await s66Office();await epSay(SRK('연세탈모의원임. 잘부탁함.'))}finally{delete CUT.acts.rk66;cutEnd()}}
/* SCENE 02 : 의원 최상층 */
dunPost({id:'SQ_066',get:()=>clinicClear,set:f=>clinicClear=f,when:()=>{const Q=sq66();return D&&D.th==='clinic'&&Q&&Q.st==='CERT'&&!Q.cert},
 obj:{img:S66A+'kiosk0.png?v=1',w:1.25,glow:1,log:'보스방 한쪽에 진료확인서 발급기가 나타났어요…'},
 talk:async(W,o)=>{const Q=sq66();W.qpost.talked=1;try{SFX.play('click')}catch(e){}try{SFX.play('ui')}catch(e){}
  o.img=S66A+'kiosk1.png?v=1';await wait(400);try{SFX.play('open')}catch(e){}await wait(700);
  S.qitems=S.qitems||{};S.qitems.q66cert=1;Q.cert=1;Q.st='HAVE';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_066&&sv.sq.SQ_066.cert&&sv.qitems&&sv.qitems.q66cert);
  await sqItemAcq({top:'QUEST ITEM',title:'퀘스트 아이템 획득!',img:S66A+'certp.png?v=1',name:'탈모 진료확인서',desc:'신입사원 대머리에게 전달해야 하는 진료확인서.',saved:1});
  o.img=S66A+'kiosk0.png?v=1';await epSay(IN('이런 걸 받으려고 던전까지 왔네…….'));
  await sqCard('퀘스트 갱신','신입사원 대머리에게 진료확인서 전달하기','✔ 탈모 진료확인서 획득');sqObjOf('SQ_066','신입사원 대머리에게 진료확인서 전달하기',null)}});
/* SCENE 03 */
async function sq66c(){const Q=sq66();SQ66.run=1;let r;try{r=await s66Office();sqBgm('ep0silly');
  if(!Q.gave){await epSay(ME('진료확인서 가져왔어요.'),SRK('오 감사감사.'));await epSay(NAR('주인공은 신입사원 대머리에게 진료확인서를 전달한다.'));S.qitems.q66cert=0;Q.gave=1;save();try{SFX.play('buy')}catch(e){}}
  await epSay(SRK('이제 완벽함.'));
  await epSay(NAR('그때 도야가 사무실로 들어온다.'));
  await imgReady(UNIQ.doya.ws,3000);const a=CUT.acts[r],d0=cutSnap(T2P.ghq2,.78,.90);cutAct('dy66',uqActor('doya'),d0[0],d0[1],'idle',{ms:240,free:1});
  const d1=cutSnap(T2P.ghq2,T2.x+.07,T2.y+.005);await cutWalk('dy66',d1[0],d1[1],{spd:.16});cutFace('dy66',3);cutFace('me',3);
  await epSay(DY('어제 병원 갔다며?'),SRK('ㅇㅇ 여기 진료확인서있음.'));
  await epSay(NAR('신입사원 대머리는 자신만만한 표정으로 도야에게 진료확인서를 건넨다.'),NAR('도야는 진료확인서를 확인한다.'));
  await epSay(DY('진료 날짜가 오늘인데?'),SRK('아.',3));await epSay(NAR('잠시 침묵이 흐른다.'));await wait(500);
  await epSay(SRK('내일 제출하면 되겠음.'),DY('…….'),DY('회의실로 와.'),SRK('망했음.',4));
  await epSay(NAR('도야는 회의실을 향해 이동한다.'));{const e=cutSnap(T2P.ghq2,.70,.43);const w=cutWalk('dy66',e[0],e[1],{spd:.16});await w;const b=CUT.acts.dy66;if(b){for(let i=1;i<=10;i++){b.alpha=1-i/10;await wait(40)}delete CUT.acts.dy66}}
  cutFace('me',1);await epSay(NAR('신입사원 대머리는 급하게 주인공을 바라본다.'));cutFace(r,3);
  await epSay(SRK('님 일단 심부름값 받으셈.'));
  if(!Q.gold){goldPay(SQ66G);Q.gold=SQ66G;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_066&&sv.sq.SQ_066.gold);await sqPop(SQ66G+' 골드 획득!','심부름값','#ffd84a')}
  await epSay(SRK('저 살아서 돌아오겠음.',4));
  await epSay(NAR('신입사원 대머리는 풀이 죽은 상태로 도야를 따라 회의실로 이동한다.'));
  if(r==='rk66'){const e=cutSnap(T2P.ghq2,.70,.43);await cutWalk('rk66',e[0],e[1],{spd:.1});const b=CUT.acts.rk66;if(b){for(let i=1;i<=10;i++){b.alpha=1-i/10;await wait(40)}delete CUT.acts.rk66}}
  else{const b=CUT.acts.rookN;if(b){for(let i=1;i<=10;i++){b.alpha=1-i/10;await wait(40)}b.alpha=0;setTimeout(()=>{try{if(CUT.acts.rookN)delete CUT.acts.rookN.alpha}catch(e){}},4000)}}
  await epSay(IN('그냥 출근하지…….'));
  await cutFade(1,600);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_066&&sv.sq.SQ_066.done)}
 catch(e){console.error('sq66c',e)}
 finally{SQ66.run=0;delete CUT.acts.rk66;delete CUT.acts.dy66;epClear();sqBgm(undefined);cutEnd();try{render()}catch(e){}}
 if(Q.done){await sqDone('66',SQ66T,`<span>획득 보상</span><p>💰 ${SQ66G} 골드</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}}
QLOG.push({id:'SQ_066',no:'66',t:SQ66T,ic:'assets/sq/rookie_fc.png?v=3',im:S66A+'cert.png?v=1',fit:1,d:'일어나기 싫어서 결근한 신입사원 대머리가 병원에 다녀왔다고 거짓말을 했다. 연세탈모의원에서 진료확인서를 뽑아 왔지만 진료 날짜가 오늘이라 도야에게 들켰고, 신입사원은 회의실로 불려 갔다.',r:()=>['500 골드']});
Object.assign(QLH,{SQ_066:[['ep2'],'연세탈모의원을 몇 번 완주한 뒤 길드 2층 사무실의 신입사원 대머리에게 말을 걸어 보세요']});
SQTEST[66]=()=>{S.ep2=S.ep2||{};S.ep2.done=1;S.clinClear=Math.max(3,S.clinClear|0);T2.pan='ghq2';T2.x=.5;T2.y=.8;toast('사무실의 신입사원 대머리에게 말을 걸어 보세요')};
