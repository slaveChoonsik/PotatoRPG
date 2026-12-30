/* ===================== 서브퀘 #65 「대머리의 피서」 (2026-12-31 사용자 기획서·그림) =====================
   개방: EP.05 완료 + 겨울궁전 완주 3회(S.iceClear). 시작: 다른 장면이 없는 날 광장의 피서객 대머리(sqSpot, act pw65).
   S.sq.SQ_065 = {st AVAILABLE→TRIP→BACK→COMPLETED, s1(1층 장면) s4(4층 장면) free(구출) got(선글라스)}.
   TRIP 동안 마을에선 따라다니고(sqfOn 'pwF'), 겨울궁전에선 리더 뒤를 따라옴(dunFollow, 전투·충돌 없음). 6층(최상층) 겨울마녀를 쓰러뜨리면 얼음덩어리(dunPost)
   → 구출 → 원래 완주 처리. 광장에 돌아오면 마지막 장면(sqSpot resume). 기획서의 「7층」은 게임의 겨울궁전 최상층(6층).
   그림 tools/sqkit/cut.py: 걷기 assets/sq/sq65/w/bald.webp(240×200 18칸: 앞 대기 0~2 · 뒤 대기 3~5 · 앞 걷기 6~11 · 뒤 걷기 12~17)
   포즈 p/bald.webp(8칸: 0 신남 · 1 점프 · 2 떨기 · 3 파랗게 떨기 · 4 얼음 · 5 금 간 얼음 · 6 풀려나 떨기 · 7 선글라스 벗음) · 얼굴 p/f0~3 · 이펙트 fx/*.png */
const sq65=()=>sqQ('SQ_065'),SQ65T='대머리의 피서',S65A='assets/sq/sq65/';SQIDS.push('SQ_065');
EPA.pw65={im:S65A+'w/bald.webp?v=1',cw:240,ch:200,ref:150,foot:8,F:{idle:[0,1,2],stand:[0],front:[0],back:[3],fw:[6,7,8,9,10,11],bw:[12,13,14,15,16,17],run:[6,7,8,9,10,11],side:[6]}};WALKERS.pw65=1;
EPA.pp65={im:S65A+'p/bald.webp?v=1',cw:240,ch:200,ref:150,foot:8,F:{idle:[0],happy:[0,1],jump:[1],shiver:[2],blue:[3],ice:[4],crack:[5],freed:[6],off:[7]}};
const B65=(t,e=0)=>({n:'대머리',f:S65A+'p/f'+e+'.png?v=1',t});
const S65P=[.48,.86];
const SQ65C=sqSpot({id:'SQ_065',act:'pw65',sheet:()=>'pw65',pan:'plaza',pos:()=>cutSnap(T2P.plaza,S65P[0],S65P[1]),nm:'피서객 대머리',anim:'idle',
 open:()=>!!(S.ep5&&S.ep5.done)&&(S.iceClear|0)>=3,here:Q=>!Q.done&&Q.st==='AVAILABLE',talk:Q=>sq65a(Q),
 resume:(Q,pan)=>pan==='plaza'&&Q.st==='BACK'&&!Q.done?(()=>sq65e(Q)):null});
/* SCENE 01 */
async function sq65a(Q){spotCut(SQ65C);T2.goal=null;await imgReady(EPA.pw65.im,3000);await imgReady(EPA.pp65.im,3000);await spotGo(SQ65C);sqBgm('ep0silly');
 try{await epSay(B65('반갑대머리.'));await sqCard('SUB QUEST #65',SQ65T,'서브퀘스트 발생!');
  await epSay(B65('님 개더움.',1),ME('그래서요?'),B65('피서가고싶음.'),B65('겨울궁전 데려다주셈.'),ME('거긴 몬스터도 있고 위험한데요.'),B65('에어컨값보단 저렴할듯.'),ME('…….'),B65('숙박은 필요없음. 잠깐만 시원하게 있다오면됨.'),ME('그냥 시원한 곳에 가면 되잖아요.'),B65('확실하게 추운곳으로 가고싶음.'),ME('알겠어요…….'));
  const a=CUT.acts.pw65;if(a){a.k='pp65';a.anim='happy';a.ms=260;a.t0=performance.now()}await epSay(B65('피서 고고.'));
  Q.st='TRIP';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_065&&sv.sq.SQ_065.st==='TRIP');
  await sqCard('퀘스트 갱신','피서객 대머리와 함께 겨울궁전 방문하기','✔ 피서객 대머리의 부탁 듣기');sqObjOf('SQ_065','피서객 대머리와 함께 겨울궁전 방문하기',null)}
 catch(e){console.error('sq65a',e)}
 finally{const a=CUT.acts.pw65,p=a?[a.x,a.y]:null;delete CUT.acts.pw65;sqBgm(undefined);T2.camX=T2.camY=null;cutEnd();if(sq65().st==='TRIP')sqfOn([['pwF','pw65',p&&p[0],p&&p[1]]])}}
/* 마을: 따라다니기 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq)return;const Q=S.sq.SQ_065,on=Q&&Q.st==='TRIP'&&!Q.done;
 if(on&&SCREEN==='village'&&!D&&!CUT.on&&!SQ.busy&&!SQF.ids.includes('pwF'))sqfOn([['pwF','pw65']]);
 if(!on&&SQF.ids.includes('pwF')){SQF.ids=SQF.ids.filter(i=>i!=='pwF');delete CUT.acts.pwF}}catch(e){}},600);
/* 겨울궁전: 동행 (TRIP이고 아직 구출 전) */
const s65On=()=>{const Q=sq65();return Q&&Q.st==='TRIP'&&!Q.free};
{const _s=startIce;startIce=function(){const d0=D,r=_s.apply(this,arguments);try{if(D&&D!==d0&&D.th==='ice'&&s65On()){D.q65=1;s65Fol();sqObjOf('SQ_065','피서객 대머리와 함께 겨울궁전 탐사하기',null)}}catch(e){console.error(e)}return r}}
function s65Fol(){const F=dunFollow('pw65',{ms:150});if(!F)return;
 F.E=t=>(D&&D.floor>=4)||F.cold?'pp65':'pw65';
 F.an=t=>{const mv=t-(F.mv||0)<320;if((D&&D.floor>=4)||F.cold)return D&&D.floor>=5?'blue':'shiver';return F.up?(mv?'bw':'back'):(mv?'fw':'idle')};
 Object.defineProperty(F,'shake',{get:()=>!!(D&&D.floor>=4),configurable:true})}
/* 층 장면 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||SCREEN!=='dungeon'||!D||!D.q65||D.th!=='ice')return;if(SQ.busy||CUT.on||D.busy||D.tq||D.dlgLock||modalOpen()||!D.lead||(inCombat&&inCombat()))return;const Q=sq65();if(!Q||Q.st!=='TRIP')return;
 if(!D.qf)s65Fol();
 if(D.floor===1&&!Q.s1)return sqRun(()=>s65F1(D,Q));if(D.floor===4&&!Q.s4)return sqRun(()=>s65F4(D,Q))}catch(e){console.error('sq65',e)}},400);
async function s65F1(W,Q){W.dlgLock=true;const t0=EP0.dlgTop;EP0.dlgTop=1;const F=W.qf;try{await wait(400);
  if(F){F.E='pp65';F.an='happy';F.ms=230}
  await epSay(NAR('피서객 대머리는 차가운 공기를 느끼고 신나게 뛰어다닌다.'),B65('와 개시원함!!!!!',1),B65('여기 천국임.',1),ME('그렇게 좋아요?'),B65('정수리까지 시원함.',1),B65('여기서 살고싶음.'),ME('……금방 후회할 것 같은데.'),B65('ㄴㄴ 저 추위 개잘버팀.'),B65('더 추운곳으로 가셈.'));
  Q.s1=1;save()}finally{if(F)s65Reset(F);EP0.dlgTop=t0;if(D===W)W.dlgLock=false}}
const s65Reset=F=>{F.ms=150;F.E=t=>(D&&D.floor>=4)?'pp65':'pw65';F.an=t=>{const mv=t-(F.mv||0)<320;if(D&&D.floor>=4)return D.floor>=5?'blue':'shiver';return F.up?(mv?'bw':'back'):(mv?'fw':'idle')}};
async function s65F4(W,Q){W.dlgLock=true;const t0=EP0.dlgTop;EP0.dlgTop=1;try{await wait(400);
  await epSay(NAR('피서객 대머리는 몸을 떨기 시작한다.'),B65('님.',2),ME('왜요?'),B65('생각보다 추움.',2),ME('돌아갈까요?'),B65('교통비 아까움. 계속가셈.',2),ME('아까보다 많이 추워질 텐데요.'),B65('괜찮음. 저 추위 개잘버팀.',2));
  await epSay(NAR('대머리는 계속해서 몸을 떤다.'),ME('말하면서 떨고 계시잖아요.'),B65('진동모드임.',2),ME('…….'));
  Q.s4=1;save()}finally{EP0.dlgTop=t0;if(D===W)W.dlgLock=false}}
/* SCENE 04: 겨울마녀를 쓰러뜨린 뒤 얼음덩어리 */
dunPost({id:'SQ_065',get:()=>iceClear,set:f=>iceClear=f,when:()=>D&&D.th==='ice'&&D.q65&&s65On(),
 obj:{E:'pp65',fr:4,h:30,log:'보스방 한쪽에 거대한 얼음덩어리가 나타났어요…'},
 talk:async(W,o)=>{const Q=sq65();const P=W.qpost;
  if(!P.seen){P.seen=1;if(W.qf){const i=W.ch.indexOf(W.qf.o);if(i>=0)W.ch.splice(i,1);W.qf=null}
   await epSay(NAR('얼음덩어리 내부에는 선글라스를 착용한 피서객 대머리가 갇혀 있다.'),B65('님.',2),B65('살려주셈.',2),ME('……언제 얼었어요?'),B65('아까부터임.',2),ME('추위 잘 버틴다면서요?'),B65('예상외로 개추웠음.',2));
   sqObjOf('SQ_065','얼음덩어리에 갇힌 대머리 구출하기',null)}
  P.talked=1;o.fr=5;try{SFX.play('heavy')}catch(e){}await wait(500);
  P.fx={k:'shatter',at:performance.now()};try{SFX.play('crit')}catch(e){}o.fr=6;await wait(700);P.fx=null;
  Object.assign(Q,{free:1,st:'BACK'});save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_065&&sv.sq.SQ_065.free);
  await epSay(B65('휴.',3),ME('괜찮아요?'),B65('피서 개성공함.',2),ME('이게 성공이에요?'),B65('더위라는 감정을 잊어버렸음.',2),ME('…….'),B65('이제 집에가고싶음.',3));
  sqObjOf('SQ_065','마을로 돌아가기',null)}});
/* 얼음 깨짐 이펙트 · 떨기 표시 · 입김 (얼음덩어리 오브젝트 위) */
{const _d=chestDraw;chestDraw=function(x,c,T){const r=_d.apply(this,arguments);try{const P=D&&D.qpost;if(c.qp==='SQ_065'&&P&&P.o===c){const t=performance.now(),cx=c.x*T+T/2,by=c.y*T+T;
  if(P.fx){const k=(t-P.fx.at)/700,im=GIMG(S65A+'fx/shatter.png?v=1');if(im.complete&&k<1){const w=T*(1.4+k*1.2);x.save();x.globalAlpha=1-k;x.drawImage(im,cx-w/2,by-T*1.1-w/2,w,w);x.restore()}}
  if(c.fr===6){const im=GIMG(S65A+'fx/breath'+(Math.floor(t/500)%2)+'.png?v=1');if(im.complete){const w=T*.5;x.save();x.globalAlpha=.85;x.drawImage(im,cx+T*.22,by-T*.95,w,w);x.restore()}}}}catch(e){}return r}}
/* SCENE 05: 광장 */
async function sq65e(Q){e4Cut();T2.goal=null;await imgReady(EPA.pp65.im,3000);const p=cutSnap(T2P.plaza,T2.x+.06,T2.y);const a=cutAct('pw65','pp65',p[0],p[1],'freed',{ms:600,free:1});a.flip=1;cutFace('me',3);await cutCam((a.x+T2.x)/2,a.y-.02,500);sqBgm('ep0calm');
 SQF.ids=SQF.ids.filter(i=>i!=='pwF');delete CUT.acts.pwF;
 try{await epSay(NAR('피서객 대머리는 여전히 추위에 몸을 떨고 있다.'),B65('님 다음엔 따뜻한곳으로 데려다주셈.',3),ME('그냥 집에 계세요.'),B65('ㅇㅋ임.',3));
  await epSay(NAR('대머리는 착용하고 있던 선글라스를 벗어 주인공에게 건넨다.'));cutAnim('pw65','off');
  await epSay(B65('이거 이제 필요없음. 가지셈.',3));
  if(!Q.got){sqGear('helm','피서객의 선글라스',S65A+'fx/glass.png?v=1',2);Q.got=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_065&&sv.sq.SQ_065.got)}
  await sqItemAcq({top:'NEW EQUIPMENT',title:'★3 방어구 획득!',img:S65A+'fx/glass.png?v=1',name:'피서객의 선글라스',desc:'동글동글한 여름 피서객의 선글라스. 겨울궁전에서는 별로 쓸모가 없었다.',eq:1,saved:1});
  await epSay(ME('선글라스는 왜 주시는 거예요?'),B65('햇빛이 이렇게 소중한건줄 몰랐음.',3),ME('…….'),B65('따뜻한 감자스프 먹으러감.',3),B65('피서 끝임. 수고하셈.'));
  cutAnim('pw65','freed');await epSay(NAR('피서객 대머리는 몸을 떨며 춘식이식당을 향해 걸어간다.'));
  {const b=CUT.acts.pw65;if(b){b.k='pw65';b.anim='run';T2.camX=T2.camY=null;const d=t3Door('kitchen'),ex=cutSnap(T2P.plaza,d[0]+.02,d[1]-.01);await cutWalk('pw65',ex[0],ex[1],{spd:.1});for(let i=1;i<=10;i++){b.alpha=1-i/10;await wait(45)}delete CUT.acts.pw65}}}
 catch(e){console.error('sq65e',e)}
 await spotEnd(SQ65C,'65',SQ65T,`<span>획득 보상</span><p>🕶️ ★3 방어구 〈피서객의 선글라스〉</p>`)}
QLOG.push({id:'SQ_065',no:'65',t:SQ65T,ic:S65A+'p/f0.png?v=1',im:S65A+'fx/glass.png?v=1',fit:1,d:'더위를 못 참은 대머리가 에어컨값 대신 겨울궁전으로 피서를 가자고 했다. 처음엔 신났지만 위층으로 갈수록 떨더니 최상층에서 얼음덩어리가 되었다. 구해 주자 피서는 대성공이라며 선글라스를 주고 감자수프를 먹으러 갔다.',r:()=>['★3 방어구 〈피서객의 선글라스〉']});
Object.assign(QLH,{SQ_065:[['ep5'],'겨울궁전을 몇 번 완주한 뒤 더위에 지친 대머리를 광장에서 찾아보세요']});
SQTEST[65]=()=>{S.ep5=S.ep5||{};S.ep5.done=1;S.iceClear=Math.max(3,S.iceClear|0);S.iceLegacy=1;T2.pan='camp';toast('광장에 피서객 대머리가 있어요')};
