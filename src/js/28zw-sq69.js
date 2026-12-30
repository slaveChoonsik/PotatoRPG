/* ===================== 서브퀘 #69 「대머리가 나가신다!」 (2026-12-31 사용자 기획서) =====================
   개방: EP.03 완료 + 책속세계(동화세계) 완주 3회(S.bookClear). 시작: 다른 장면이 없는 날 광장의 의문의 대머리(공용 대머리 무작위 pbPick, sqSpot act q69)에게 말 걸기.
   S.sq.SQ_069 = {st AVAILABLE→GO→COMPLETED, pb}. GO일 때 책속세계는 파티가 정확히 3명이어야 들어감(아니면 안내만, 다른 던전은 그대로).
   들어가면 의문의 대머리가 임시 4번째로 따라오고(dunFollow, 전투·충돌 없음 · 파티 카드도 하나 덧붙임, 보유 용병·도감엔 안 들어감),
   1층에서 바로 「나감.」 → 사라짐 → 워치 → 완료. 보상 없음, 던전 완주 처리 없음(남은 3명으로 계속 탐사 가능). 새 그림 없음. */
const sq69=()=>sqQ('SQ_069'),SQ69T='대머리가 나가신다!';SQIDS.push('SQ_069');
const B69=(t,e=0)=>{const Q=sq69();return PBF(Q&&Q.pb!=null?Q.pb:0,t,e,'의문의 대머리')};
const S69P=[.36,.70];
const SQ69C=sqSpot({id:'SQ_069',act:'q69',sheet:Q=>'pb'+pbPick(Q),pan:'plaza',pos:()=>cutSnap(T2P.plaza,S69P[0],S69P[1]),nm:'의문의 대머리',anim:'idle',
 open:()=>!!(S.ep3&&S.ep3.done)&&(S.bookClear|0)>=3,here:Q=>!Q.done&&(Q.st==='AVAILABLE'||Q.st==='GO'),talk:Q=>Q.st==='GO'?sq69w(Q):sq69a(Q)});
async function sq69a(Q){pbPick(Q);spotCut(SQ69C);T2.goal=null;await spotGo(SQ69C);sqBgm('ep0silly');
 try{await epSay(B69('반갑대머리.'));await sqCard('SUB QUEST #69',SQ69T,'서브퀘스트 발생!');
  await epSay(B69('님 동화세계 같이 가주셈.'),ME('거긴 왜요?'),B69('저도 모험좀 하고싶음.'),ME('몬스터랑 싸울 수는 있어요?'),B69('당연함. 저 개강함.',1),ME('그래요?'),B69('저 끼워주면 던전 개빨리 깰수있음.',1),B69('파티에 저 끼워주셈.'),ME('알겠어요. 자리 하나 비워둘게요.'));
  await epSay(NAR('대머리는 자신만만한 표정으로 정수리를 번쩍인다.'));TGLOW.q69={w:1.1};try{SFX.play('buff')}catch(e){}
  await epSay(B69('대머리가 나가신다!!!!!',1));TGLOW.q69=0;await epSay(ME('…….'));
  Q.st='GO';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_069&&sv.sq.SQ_069.st==='GO');
  await sqCard('퀘스트 갱신','의문의 대머리를 포함한 4인 파티로 동화세계 입장하기','✔ 파티 자리 하나 비워 두기 (파티원 3명)');sqObjOf('SQ_069','파티원 3명 + 의문의 대머리로 동화세계(책속세계) 입장하기',null)}
 catch(e){console.error('sq69a',e)}finally{TGLOW.q69=0;const a=CUT.acts.q69;if(a)a.mark=0;sqBgm(undefined);T2.camX=T2.camY=null;cutEnd()}}
async function sq69w(Q){spotCut(SQ69C);await spotGo(SQ69C);try{await epSay(B69('파티에 자리 하나 비워두셈. 동화세계 고고.'))}finally{T2.camX=T2.camY=null;cutEnd()}}
/* 입장: 파티 3명 확인 → 임시 4번째 */
{const _s=startBook;startBook=function(){const Q=sq69();if(Q&&Q.st==='GO'&&!Q.done){const n=partyM().length;if(n!==3)return toast(`의문의 대머리 자리가 필요해요 · 파티를 정확히 3명으로 맞춰 주세요 (지금 ${n}명)`)}
 const d0=D,r=_s.apply(this,arguments);try{if(D&&D!==d0&&D.th==='book'&&Q&&Q.st==='GO'&&!Q.done){D.q69=1;s69Fol();setTimeout(()=>{try{hud()}catch(e){}},50)}}catch(e){console.error(e)}return r}}
function s69Fol(){const Q=sq69(),k='pb'+(Q.pb||0),F=dunFollow(k,{ms:200});if(!F)return;F.an=t=>t-(F.mv||0)<320?'side':F.up?'back':'idle'}
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{if(D&&D.q69&&!D.q69gone){const c=$('#hud .u2.pcards'),Q=sq69();if(c&&!c.querySelector('.q69card')){const f='assets/npc/pb/f'+(Q.pb||0)+'_1.png?v=1';
  c.insertAdjacentHTML('beforeend',`<div class="pcard u2fr q69card"><div class="pf" style="background-image:url('${f}');background-size:cover"></div><div class="pr"><div class="pn">의문의 대머리<small>Lv.???</small></div>${u2bar(1,1,'','??? / ???')}${u2bar(0,100,'ult','궁극기 0%')}</div></div>`)}}}catch(e){}return r}}
setInterval(()=>{try{if(typeof S==='undefined'||!S||SCREEN!=='dungeon'||!D||!D.q69||D.q69gone||D.th!=='book')return;if(SQ.busy||CUT.on||D.busy||modalOpen()||!D.lead)return;const Q=sq69();if(!Q||Q.st!=='GO')return;if(D.floor!==1)return;
 if(!D.q69t){D.q69t=performance.now();return}if(performance.now()-D.q69t>900)sqRun(()=>sq69b(D))}catch(e){}},300);
async function sq69b(W){const Q=sq69();W.dlgLock=true;const t0=EP0.dlgTop;EP0.dlgTop=1;try{const F=W.qf;if(F){F.flip=W.lead&&W.lead.x<F.o.x?1:0}
  await epSay(NAR('의문의 대머리는 주인공을 바라본다.'),B69('나감.'));
  if(F){for(let i=1;i<=10;i++){F.a=1-i/10;await wait(40)}const i=W.ch.indexOf(F.o);if(i>=0)W.ch.splice(i,1);W.qf=null}
  W.q69gone=1;try{hud()}catch(e){}try{SFX.play('close')}catch(e){}
  await epSay(ME('……?'));await epSay(NAR('잠시 침묵이 흐른다.'));await wait(700);
  await epSay(ME('아니, 들어오자마자?'));epWatchFx('shake');await epW('대머리가 파티에서 탈퇴했음.');epWatchFx(null);
  await epSay(ME('이러려고 나가신다고 한 거야?'));await epSay(NAR('주인공은 대머리가 사라진 자리를 바라본다.'),IN('같이 가자고 한 건 저쪽 아니었나…….'));
  Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_069&&sv.sq.SQ_069.done);
  await sqDone('69',SQ69T,'<span>획득 보상</span><p>없음 (대머리가 나가셨다)</p>');toast('자동 저장 완료 ✔')}
 catch(e){console.error('sq69b',e)}finally{EP0.dlgTop=t0;if(D===W)W.dlgLock=false;try{epHudUpd()}catch(e){}}}
QLOG.push({id:'SQ_069',no:'69',t:SQ69T,ic:'assets/npc/pb/f0_1.png?v=1',im:'assets/npc/pb/f0_1.png?v=1',fit:1,d:'자기가 개강하다며 동화세계에 같이 가자던 의문의 대머리. 파티 자리를 하나 비워 두고 함께 들어갔더니 1층에 도착하자마자 「나감.」 한마디를 남기고 파티에서 탈퇴했다.',r:()=>['없음']});
Object.assign(QLH,{SQ_069:[['ep3'],'책속세계를 몇 번 완주한 뒤 광장에서 모험하고 싶어 하는 대머리를 찾아보세요']});
SQTEST[69]=()=>{S.ep3=S.ep3||{};S.ep3.done=1;S.bookClear=Math.max(3,S.bookClear|0);T2.pan='camp';toast('광장에 의문의 대머리가 있어요')};
