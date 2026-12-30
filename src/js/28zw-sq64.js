/* ===================== 서브퀘 #64 「대머리의 택배」 (2026-12-31 사용자 기획서·그림) =====================
   개방: EP.03 완료 + 디저트 가게 완주 3회(S.cafeClear). 시작: 다른 장면이 없는 날 광장의 택배 든 대머리(sqSpot, act cl64)에게 말 걸기.
   S.sq.SQ_064 = {st AVAILABLE→DELIVER→REPORT→COMPLETED, box(택배 지급), dv(전달), gold}. 퀘스트 아이템 S.qitems.q64box.
   디저트 가게 최종 보스를 쓰러뜨리면(DELIVER일 때) 보스방에 수령인 대머리(dunPost, 28zv-a-kit) → 전달 장면 → 원래 완주 처리(보상·귀환).
   말을 걸기 전에 귀환하면 퀘스트·택배는 그대로, 다음 완주 때 다시 나타남.
   그림 tools/sqkit/cut.py → assets/sq/sq64/bald.webp(240×200 11칸: 0 의뢰인 · 1~2 오른쪽 걷기 · 3~4 왼쪽 걷기 · 5 수령인 팔 벌림 · 6 상자 안음 · 7 상자 열기 · 8 거울 꺼냄 · 9 거울 보기 · 10 만족)
   f0 의뢰인 · f1 수령인 활짝 · f2 놀람 · f3 흐뭇, 상자 box0~2·mirror. 의뢰인이 상자 없이 서 있는 그림은 없어서 끝까지 상자를 든 그림. */
const sq64=()=>sqQ('SQ_064'),SQ64T='대머리의 택배',S64A='assets/sq/sq64/',SQ64G=1000;SQIDS.push('SQ_064');
EPA.cl64={im:S64A+'bald.webp?v=1',cw:240,ch:200,ref:150,foot:8,runR:1,F:{idle:[0],stand:[0],front:[0],side:[1],run:[1,2],walkL:[3,4],fw:[0],bw:[0]}};WALKERS.cl64=1;
EPA.rc64={im:S64A+'bald.webp?v=1',cw:240,ch:200,ref:150,foot:8,F:{idle:[5],hug:[6],open:[7],mir:[8],look:[9],pleased:[10]}};
const B64=(t,e=0)=>({n:'대머리',f:S64A+'f0.png?v=1',t}),R64=(t,e=1)=>({n:'수령인 대머리',f:S64A+'f'+e+'.png?v=1',t});
QITEM.q64box={n:'수상한 택배 상자',d:'광장의 대머리가 디저트 가게 최상층으로 전달해 달라고 맡긴 커다란 택배 상자. 귀한 물건이라 포장을 열심히 했다고 한다. 뜯어보면 안 된다. (퀘스트 아이템 · 판매·분해·사용·버리기 불가)',img:S64A+'box0.png?v=1'};
const S64P=[.58,.80];
const SQ64C=sqSpot({id:'SQ_064',act:'cl64',sheet:()=>'cl64',pan:'plaza',pos:()=>cutSnap(T2P.plaza,S64P[0],S64P[1]),nm:'택배 든 대머리',anim:'idle',
 open:()=>!!(S.ep3&&S.ep3.done)&&(S.cafeClear|0)>=3,here:Q=>!Q.done&&(Q.st==='AVAILABLE'||Q.st==='DELIVER'||Q.st==='REPORT'),
 talk:Q=>Q.st==='REPORT'?sq64d(Q):Q.st==='DELIVER'?sq64w(Q):sq64a(Q)});
/* SCENE 01 */
async function sq64a(Q){spotCut(SQ64C);T2.goal=null;await imgReady(EPA.cl64.im,3000);await spotGo(SQ64C);sqBgm('ep0calm');
 try{if(!Q.box){
  await epSay(B64('반갑대머리.'));await sqCard('SUB QUEST #64',SQ64T,'서브퀘스트 발생!');
  await epSay(B64('님 택배좀 대신 전달해주셈.'),ME('어디로요?'),B64('디저트 가게 최상층임.'),ME('거기 보스 몬스터 있잖아요.'),B64('ㅇㅇ 그래서 부탁하는거임.'),ME('거기에 택배 받을 사람이 있다고요?'),B64('ㅇㅇ 기다리고있을거임.'),ME('안에 뭐가 들어 있는데요?'),B64('선물임. 뜯어보면 안됨.'),ME('꽤 큰 상자인데…….'),B64('귀한 물건이라 포장 개열심히했음.'),B64('배송비도 드릴테니 잘부탁함.'));
  await epSay(NAR('대머리는 주인공에게 커다란 택배 상자를 건넨다.'));
  S.qitems=S.qitems||{};S.qitems.q64box=1;Object.assign(Q,{box:1,st:'DELIVER'});await sqCommit(sv=>sv.sq&&sv.sq.SQ_064&&sv.sq.SQ_064.box&&sv.qitems&&sv.qitems.q64box);
  await sqItemAcq({top:'QUEST ITEM',title:'퀘스트 아이템 획득!',img:S64A+'box0.png?v=1',name:'수상한 택배 상자',desc:'디저트 가게 최상층으로 전달해야 하는 커다란 택배 상자.',saved:1})}
  if(Q.st==='AVAILABLE')Q.st='DELIVER';
  await sqCard('퀘스트 갱신','디저트 가게 최상층으로 택배 배달하기','✔ 수상한 택배 상자 받기');sqObjOf('SQ_064','디저트 가게 최상층으로 택배 배달하기',null)}
 catch(e){console.error('sq64a',e)}
 finally{const a=CUT.acts.cl64;if(a){a.mark=0}sqBgm(undefined);T2.camX=T2.camY=null;cutEnd()}}
/* 배달 중에 다시 말 걸면 */
async function sq64w(Q){spotCut(SQ64C);await spotGo(SQ64C);try{await epSay(B64('디저트 가게 최상층임. 잘부탁함.'))}finally{T2.camX=T2.camY=null;cutEnd()}}
/* SCENE 02 → 03 : 디저트 가게 최상층 */
{const _s=startCafe;startCafe=function(){const r=_s.apply(this,arguments);try{const Q=sq64();if(D&&D.cafe&&Q&&Q.st==='DELIVER'&&!Q.dv)sqObjOf('SQ_064','디저트 가게 최종 보스 처치 · 택배 배달하기',null)}catch(e){}return r}}
dunPost({id:'SQ_064',get:()=>cafeClear,set:f=>cafeClear=f,when:()=>{const Q=sq64();return D&&D.cafe&&Q&&Q.st==='DELIVER'&&!Q.dv&&S.qitems&&S.qitems.q64box},
 obj:{E:'rc64',fr:5,flip:1,log:'보스방 한쪽에 대머리 한 명이 서서 누군가를 기다리고 있어요…'},
 talk:async(W,o)=>{const Q=sq64();W.qpost.talked=1;sqObjOf('SQ_064','택배 수령인 대머리에게 택배 전달하기',null);await imgReady(S64A+'box1.png?v=1',1500);
  await epSay(ME('택배 왔습니다.'),R64('오 드디어 왔음.'),R64('개오래기다렸음.'),ME('여기서 뭐 하세요?'),R64('택배 기다리고있었음.',3),ME('아니, 왜 하필 이런 곳에서요?'),R64('여기 경치좋음.',3),ME('…….'));
  await epSay(NAR('주인공은 대머리에게 택배 상자를 전달한다.'));
  S.qitems.q64box=0;Q.dv=1;save();o.fr=6;try{SFX.play('buy')}catch(e){}await wait(700);
  await epSay(NAR('수령인 대머리는 기대에 찬 표정으로 택배 상자를 개봉한다.'));o.fr=7;await wait(900);
  await epSay(NAR('커다란 택배 상자 안에는 작은 손거울 하나만 들어 있다.'));o.fr=8;
  await epSay(R64('와 드디어 왔음!!!!!',1),ME('거울이요?'),R64('ㅇㅇ 이제 제 정수리 볼수있음!!!!!',1));
  await epSay(NAR('대머리는 손거울을 이용하여 자신의 정수리를 확인한다.'));o.fr=9;await wait(700);o.fr=10;o.glow=1;try{SFX.play('buff')}catch(e){}
  await epSay(R64('반짝.',3));o.glow=0;
  await epSay(R64('오늘 광택 개발나옴.',3),ME('이거 하나 때문에 제가 여기까지 온 거예요?'),R64('ㅇㅇ 무료배송이었음.',1),ME('…….'),R64('배송해주셔서 감사함. 별점 5개 드림.',1),ME('별점은 필요 없는데요.'),R64('그럼 4개 드림.',3),ME('…….'));
  Q.st='REPORT';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_064&&sv.sq.SQ_064.dv);
  await sqCard('퀘스트 갱신','마을광장의 의뢰인 대머리에게 배송 완료 보고하기','✔ 택배 수령인에게 택배 전달');sqObjOf('SQ_064','마을광장의 의뢰인 대머리에게 배송 완료 보고하기',null)}});
/* SCENE 04 */
async function sq64d(Q){spotCut(SQ64C);T2.goal=null;await spotGo(SQ64C);sqBgm('ep0silly');
 try{await epSay(ME('택배 전달하고 왔어요.'),B64('오 배송완료 확인했음.'),ME('다음부터는 직접 만나서 주세요.'),B64('직접 만나면 교통비 듦.'),ME('저는요?'),B64('님한테는 모험의 기회가 생겼잖음.'),ME('…….'),B64('몬스터도 잡고 운동도 하고 개이득임.'),ME('배달비나 주세요.'),B64('ㅇㅋ임. 배송비 드림.'));
  if(!Q.gold){goldPay(SQ64G);Q.gold=SQ64G;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_064&&sv.sq.SQ_064.gold);await sqPop(SQ64G.toLocaleString()+' 골드 획득!','배송비','#ffd84a')}
  await epSay(B64('다음에도 부탁드림.'),ME('다음은 없어요.'),B64('아쉽네.'));
  await spotLeave('cl64',.3,.1)}
 catch(e){console.error('sq64d',e)}
 await spotEnd(SQ64C,'64',SQ64T,`<span>획득 보상</span><p>💰 ${SQ64G.toLocaleString()} 골드</p>`)}
QLOG.push({id:'SQ_064',no:'64',t:SQ64T,ic:S64A+'f0.png?v=1',im:S64A+'box2.png?v=1',fit:1,d:'광장의 대머리가 디저트 가게 최상층으로 택배를 대신 전달해 달라고 했다. 보스를 쓰러뜨리고 전달한 커다란 상자 안에는 정수리를 볼 작은 손거울 하나만 들어 있었고, 별점은 4개를 받았다.',r:()=>['1,000 골드']});
Object.assign(QLH,{SQ_064:[['ep3'],'디저트 가게를 몇 번 완주한 뒤 광장에서 큰 상자를 든 대머리를 찾아보세요']});
SQTEST[64]=()=>{S.ep3=S.ep3||{};S.ep3.done=1;S.cafeClear=Math.max(3,S.cafeClear|0);T2.pan='camp';toast('광장에 택배 든 대머리가 있어요')};
