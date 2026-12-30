/* ===================== 서브퀘 #68 「의사맨의 보물상자」 (2026-12-31 사용자 기획서·그림) =====================
   개방: EP.03 완료 + 의사맨을 파티에 넣고 던전 완주 누적 30회(S.rec.docRun — #45와 같은 기록, 28zg가 셈).
   시작: 다른 장면이 없는 날 수용소(camp)에 들어오면 춘식이워치로 의사맨 메시지 → 광장에 보물상자 든 의사맨(sqSpot, act dc68) → 말 걸기.
   그날 수용소에서 다른 장면이 돌았으면 다음 날. S.sq.SQ_068 = {st MEET→STARTED→COMPLETED, msg, got, gold}.
   그림 tools/sqkit/cut.py: assets/sq/sq68/bald.webp(8칸: ★3 0 상자 듦·1 내려놓기·2 열기·3 부적·골드 / ★4 4~7 같은 순서) · 얼굴 f0·f1(★3) f2·f3(★4) · charm.png */
const sq68=()=>sqQ('SQ_068'),SQ68T='의사맨의 보물상자',S68A='assets/sq/sq68/',SQ68G=1000,SQ68N=30;SQIDS.push('SQ_068');
EPA.dc68a={im:S68A+'bald.webp?v=1',cw:240,ch:200,ref:150,foot:8,F:{idle:[0],kneel:[1],open:[2],give:[3]}};
EPA.dc68b={im:S68A+'bald.webp?v=1',cw:240,ch:200,ref:150,foot:8,F:{idle:[4],kneel:[5],open:[6],give:[7]}};
const D68=(t,e=0)=>({n:'의사맨',f:S68A+'f'+((typeof docUp==='function'&&docUp()?2:0)+e)+'.png?v=1',t}),DM68=t=>({n:'의사맨 (메시지)',f:docF(),t});
const S68P=[.44,.70];
const SQ68C=sqSpot({id:'SQ_068',act:'dc68',sheet:()=>docUp()?'dc68b':'dc68a',pan:'plaza',pos:()=>cutSnap(T2P.plaza,S68P[0],S68P[1]),nm:'의사맨',anim:'idle',
 open:()=>false,here:Q=>!Q.done&&(Q.st==='MEET'||Q.st==='STARTED'),talk:Q=>sq68b(Q)});
/* 개방 · 수용소 워치 메시지 */
const s68Open=()=>!!(S.ep3&&S.ep3.done)&&((S.rec&&S.rec.docRun)|0)>=SQ68N;
let s68t=0,s68pan=null;
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq||!S.roster)return;S.sqBlk=S.sqBlk||{};const Q=S.sq.SQ_068;if(Q&&Q.done)return;
 const pan=SCREEN==='village'&&!D?T2.pan:null,now=performance.now();if(pan!==s68pan){s68pan=pan;s68t=now}
 if(Q&&Q.msg)return;if(!s68Open())return;
 if(pan==='camp'&&(CUT.on||SQ.busy)&&!SQ68.run&&S.sqBlk.SQ_068!==S.day){S.sqBlk.SQ_068=S.day;save();return}
 if(pan==='camp'&&S.sqBlk.SQ_068!==S.day&&now-s68t>2000&&sqFree()&&sqVil()&&!SQ.busy&&!CUT.on)sqRun(sq68a)}catch(e){console.error('sq68',e)}},400);
const SQ68={run:0};
async function sq68a(){SQ68.run=1;try{S.sq.SQ_068={st:'MEET',openDay:S.day};save();
  epWatchFx('shake');await epW('의사맨에게서 메시지가 도착했음.');epWatchFx(null);
  await epSay(DM68('님.'),DM68('광장으로 와보셈.'),DM68('드릴거있음.'),IN('이번에는 또 무슨 일이지…….'));
  const Q=sq68();Q.msg=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_068&&sv.sq.SQ_068.msg);
  await sqCard('SUB QUEST #68',SQ68T,'서브퀘스트 발생!');sqObjOf('SQ_068','마을광장에서 의사맨 만나기',{plaza:S68P,v3:1})}
 catch(e){console.error('sq68a',e)}finally{SQ68.run=0}}
/* SCENE 02 · 03 */
async function sq68b(Q){Q.st='STARTED';save();spotCut(SQ68C);T2.goal=null;await imgReady(EPA.dc68a.im,3000);await spotGo(SQ68C);sqBgm('ep0calm');
 const A=()=>CUT.acts.dc68,pose=an=>{const a=A();if(a){a.anim=an;a.t0=performance.now()}};
 try{await epSay(D68('반갑대머리.'),ME('뭔데?'),D68('님 저랑 던전 개많이갔음.'),ME('그렇지.'),D68('저랑 던전다니면서 고생많았음.'),D68('보답하려고 준비했음.'),ME('네가 이런 것도 준비해?'),D68('저 은혜를 아는 대머리임.'));
  await epSay(NAR('의사맨은 자신이 들고 있던 보물상자를 주인공 앞에 내려놓는다.'));pose('kneel');await wait(600);
  await epSay(NAR('상자를 열자 그동안 의사맨이 모아둔 골드와 장비가 들어 있다.'));pose('open');try{SFX.play('open')}catch(e){}await wait(500);
  await epSay(ME('이거 네가 모은 거 아니야?'),D68('ㅇㅇ 님 쓰라고 모았음.'),ME('너도 필요한 거 있을 텐데.'),D68('저는 님이 좋은장비끼고 몬스터 빨리잡아주면 편함.'),ME('……역시 그런 거였어?'),D68('그리고 님 죽으면 싫음.',1));
  await epSay(NAR('잠시 침묵이 흐른다.'));await wait(600);
  await epSay(D68('같이 던전갈사람 없어짐.',1));await epSay(NAR('주인공은 의사맨을 바라본다.'));await epSay(ME('고마워.'),D68('별말씀을.',1));
  await epSay(NAR('의사맨은 보물상자 내부에서 작은 부적을 꺼낸다.'));pose('give');
  await epSay(D68('이거 행운의 부적임.'),D68('제가 가지고다니던거임.'),ME('효과는 있어?'),D68('저 아직 살아있잖음.'),ME('……그렇긴 하지.'),D68('님도 가지고다니셈.'));
  await epSay(NAR('의사맨은 행운의 부적과 골드를 주인공에게 건넨다.'));
  if(!Q.got){sqGear('light','의사맨의 행운의 부적',S68A+'charm.png?v=1',3);Q.got=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_068&&sv.sq.SQ_068.got)}
  await sqItemAcq({top:'NEW EQUIPMENT',title:'★4 방어구 획득!',img:S68A+'charm.png?v=1',name:'의사맨의 행운의 부적',desc:'의사맨이 소중하게 간직하던 행운의 부적. 실제로 행운을 가져다주는지는 알 수 없지만, 적어도 선물한 사람의 마음만큼은 진심이다.',eq:1,saved:1});
  if(!Q.gold){goldPay(SQ68G);Q.gold=SQ68G;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_068&&sv.sq.SQ_068.gold);await sqPop(SQ68G.toLocaleString()+' 골드 획득!','의사맨의 보물상자','#ffd84a')}
  pose('idle');await epSay(D68('그니까 앞으로도 죽지마셈.',1),ME('너도.'),D68('ㅇㅋ임.'));
  TGLOW.dc68={w:1};try{SFX.play('buff')}catch(e){}await epSay(D68('반짝!'));
  await epSay(NAR('의사맨의 정수리가 황금빛으로 반짝인다.'),NAR('주인공은 가볍게 웃으며 의사맨을 바라본다.'));TGLOW.dc68=0}
 catch(e){console.error('sq68b',e)}finally{TGLOW.dc68=0}
 await spotEnd(SQ68C,'68',SQ68T,`<span>획득 보상</span><p>🧿 ★4 방어구 〈의사맨의 행운의 부적〉</p><p>💰 ${SQ68G.toLocaleString()} 골드</p>`)}
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_068;if(Q&&!Q.done&&Q.st==='STARTED'&&!SQ.busy&&!CUT.on){Q.st='MEET';save()}
 if(Q&&!Q.done&&Q.msg&&!Q.obj&&SCREEN==='village'&&!CUT.on)sqObjOf('SQ_068','마을광장에서 의사맨 만나기',{plaza:S68P,v3:1})}catch(e){}},1500);
QLOG.push({id:'SQ_068',no:'68',t:SQ68T,ic:S68A+'f0.png?v=1',im:S68A+'charm.png?v=1',fit:1,d:'수없이 던전을 함께 다닌 의사맨이 춘식이워치로 광장에 오라고 불렀다. 그동안 모은 골드와 자기가 늘 가지고 다니던 행운의 부적을 건네며, 앞으로도 죽지 말라고 했다.',r:()=>['★4 방어구 〈의사맨의 행운의 부적〉','1,000 골드']});
Object.assign(QLH,{SQ_068:[['ep3'],'의사맨과 함께 던전을 아주 많이 완주한 뒤 수용소에 들러 보세요']});
SQTEST[68]=()=>{S.ep3=S.ep3||{};S.ep3.done=1;S.rec.docRun=Math.max(SQ68N,S.rec.docRun|0);T2.pan='plaza';toast('수용소에 들어가 보세요')};
