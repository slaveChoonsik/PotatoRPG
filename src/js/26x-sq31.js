/* ===================== SUB QUEST #31 「펫의 파업」 (마을광장) =====================
   - 펫별 던전 동행 완주 횟수 S.petClr[펫키]: 던전에 들어갈 때의 동행 펫(S.petOn)과 완주 합계 dunClears()를 기억했다가,
     마을로 돌아왔을 때 완주 합계가 늘었으면 그 펫에 +1. 중도 귀환·패배는 완주 합계가 안 늘어서 세지 않는다. 같은 던전 반복도 인정.
     ※ 예전에는 펫별 기록 자체가 없어서 이 기능을 넣은 뒤의 완주부터 센다.
   - 개방: 어떤 펫이든 10회. 그 펫으로 10회째 완주하고 돌아오면 pend → 마을광장에서 다른 장면이 없을 때 자동 시작(sqFreeB·sqVil, 보상창 등 다른 귀환 이벤트가 먼저).
   - 등장하는 펫 = 10회를 채운 실제 펫(Q.pet). 펫 종류별로 멈춤 연출이 다름(엎드려 졸기 / 주저앉아 버티기 / 꼼짝 안 하기). 실제 펫 기능·파티·능력치는 안 건드림.
   - 보상 ★4 방어구(모자) 1개 — 사용자 그림(assets/sq/sq31/hat*.png), 이름은 임시 「깃털 리본 중절모」. Q.got 1회.
   - 끊기면: 보상 전 → 처음부터 / 보상 뒤 → 마무리만. */
const sq31=()=>sqQ('SQ_031'),SQ31T='펫의 파업',SQ31N=10,SQ31R='깃털 리본 중절모',S31A='assets/sq/sq31/';SQIDS.push('SQ_031');
/* ---------- 펫별 동행 완주 세기 ---------- */
let SQ31RUN=null,SQ31SCR=null;
function sq31Count(){try{if(typeof S==='undefined'||!S)return;const sc=SCREEN;if(sc===SQ31SCR)return;const prev=SQ31SCR;SQ31SCR=sc;
 if(sc==='dungeon'&&prev!=='dungeon'){SQ31RUN={pet:S.petOn||null,c0:dunClears()};return}
 if(sc==='village'&&SQ31RUN){const R=SQ31RUN;SQ31RUN=null;if(!R.pet)return;if(dunClears()>R.c0){S.petClr=S.petClr||{};const n=S.petClr[R.pet]=(S.petClr[R.pet]||0)+1;
  S.sq=S.sq||{};if(n>=SQ31N&&!S.sq.SQ_031)S.sq.SQ_031={st:'AVAILABLE',openDay:S.day,pet:R.pet,pend:1};save()}}}catch(e){console.error('sq31Count',e)}}
setInterval(sq31Count,250);

/* ---------- 배우 ---------- */
/* 펫 시트: 64px 칸 10개 (대기 4 + 오른쪽 걷기 6) */
function sq31PetA(k){EPA.pet31={im:'assets/pet/'+k+'.png?v=2',cw:64,ch:64,ref:118,foot:3,runR:1,F:{idle:[0,1,2,3],stop:[0],run:[4,5,6,7,8,9],fw:[4,5,6,7,8,9],bw:[4,5,6,7,8,9]}};return EPA.pet31}
/* 펫 종류별 멈춤 연출: 0 엎드려 졸기 · 1 주저앉아 버티기 · 2 꼼짝 안 하기 */
const SQ31LIE=['poodle','cat','graycat','gaenim','dungi','gomji','racoon','bunny','hamster'],SQ31SIT=['turtle','baldy','bani','mong','mong1','flame','snake'];
const sq31Kind=k=>SQ31LIE.includes(k)?0:SQ31SIT.includes(k)?1:2;
let SQ31ON=0;{const _p=petDraw;petDraw=function(){if(SQ31ON)return;return _p.apply(this,arguments)}}
function sq31Strike(on){const a=CUT.acts.p31;if(!a)return;const k=sq31Kind(sq31().pet);
 if(!on){a.anim='idle';a.hold=null;a.filter=null;a.hop=0;return}
 a.anim='stop';a.hold=0;
 if(k===0){a.filter='brightness(.92)';cutEmo('p31','zzz',2200)}else if(k===1){cutEmo('p31','dots',1800)}else{a.filter='grayscale(.25)';cutEmo('p31','dots',1800)}}

/* ---------- SCENE 01 : 움직이지 않는 펫 ---------- */
async function sq31a(){const Q=sq31();sqSet('SQ_031',{st:'STARTED',pend:0});e4Cut();T2.goal=null;SQ31ON=1;sq31PetA(Q.pet);await imgReady(EPA.pet31.im,3000);
 const hx=T2.x,hy=T2.y,dir=hx>.5?-1:1;Q.at=[hx,hy];save();
 cutAct('p31','pet31',hx-dir*.03,hy+.004,'idle',{free:1,flip:dir<0?1:0});
 /* 평소처럼 걸어 보려 하지만… */
 cutFace('me',dir>0?3:1);await cutWalk('me',hx+dir*.035,hy,{spd:.08,direct:true});await wait(250);
 sq31Strike(1);cutFace('me',dir>0?1:3);await wait(500);cutEmo('me','e:q',1100);await wait(900);
 await sqCard('SUB QUEST #31',SQ31T,'서브퀘스트 발생!');
 await epSay(ME('왜 그래? 어디 아파?'));
 /* 꿈쩍도 안 함 */
 {const a=CUT.acts.p31,x0=a.x;await cutTween(160,e=>{a.x=x0+.003*Math.sin(e*Math.PI*2)});a.x=x0}await wait(700);
 /* 의사맨 등장 */
 sqBgm('ep0silly');const dx=hx+dir*.14;cutAct('d31','doc',dx,hy-.01,'run',{free:1,flip:dir>0?1:0});
 {const st=setInterval(()=>{try{SFX.play('step')}catch(e){}},260);await cutWalk('d31',hx+dir*.08,hy-.004,{spd:.2,direct:true});clearInterval(st)}
 cutAnim('d31','idle');cutFace('me',dir>0?3:1);
 await epSay(DO('반갑대머리!'),DO('님 펫 파업함?'));
 await epSay(ME('…펫도 파업을 해요?'));
 await epSay(DO('당연함. 열번이나 던전 끌고다녔잖음.'));
 /* 심각한 표정으로 펫을 살펴봄 */
 await cutWalk('d31',hx-dir*.03+dir*.022,hy-.004,{spd:.08,direct:true});cutAnim('d31','idle');cutEmo('d31','dots',1400);await wait(1300);
 await sq31b()}

/* ---------- SCENE 02 : 근로계약서 ---------- */
async function sq31b(){sqSet('SQ_031',{st:'CONTRACT'});
 await epSay(DO('님 근로계약서 작성함?'),ME('누구랑요?'),DO('펫이랑.'));
 sqBgm('');await wait(1400);
 await epSay(ME('…아니요?'));
 cutEmo('d31','ex',1300);try{SFX.play('event')}catch(e){}{const a=CUT.acts.d31;if(a)a.shake=1.5}await wait(500);
 await epSay(DO('대끼야아악!!!!!!!'),DO('님 악덕고용주였음????'));{const a=CUT.acts.d31;if(a)a.shake=0}
 sqBgm('ep0silly');await epSay(ME('아니, 밥도 주고 재워주고 다 하는데요?'),DO('월급은?'),ME('없는데요.'));
 /* 안쓰럽게 바라보다 쓰다듬기 */
 cutEmo('d31','e:gloom',1500);await wait(900);await epSay(DO('님앙.. 고생이 많았음..'));
 {const a=CUT.acts.d31;if(a){const y0=a.y;for(let i=0;i<3;i++){await cutTween(170,e=>{a.y=y0+.004*Math.sin(e*Math.PI)})}a.y=y0}}cutEmo('p31','e:heart',1200);await wait(700);
 await epSay(ME('그런데 의사맨은 근로계약서 작성했어요?'));
 cutEmo('d31','e:q',1100);await epSay(DO('?'));
 await epSay(ME('마스터랑요.'));
 cutEmo('d31','dots',1600);await wait(1300);
 await epSay(DO('어..'),DO('저도 안 했음..'));
 await epSay(ME('월급은 제대로 받고 있고요?'));
 cutEmo('d31','sweat',1800);await wait(1200);
 await sq31c()}

/* ---------- SCENE 03 : 노동자의 연대 ---------- */
async function sq31c(){const Q=sq31();sqSet('SQ_031',{st:'SOLIDARITY'});
 /* 펫 옆에 털썩 */
 {const a=CUT.acts.d31;if(a){const y0=a.y;cutAnim('d31','hit',{once:1});try{SFX.play('heavy')}catch(e){}await cutTween(220,e=>{a.y=y0+.01*e});a.hold=null}}
 await epSay(DO('저도 파업하겠음.'));
 await epSay(ME('그럼 마스터한테 말씀드릴게요.'));
 /* 벌떡 */
 {const a=CUT.acts.d31;if(a){const y0=a.y;cutEmo('d31','ex',1200);try{SFX.play('pop')}catch(e){}await cutTween(140,e=>{a.y=y0-.016*e});cutAnim('d31','idle');a.shake=2}}
 await epSay(DO('아님!!!!!!!!!!'),DO('노동은 아름다운 것임!!!!!!!!!!'));{const a=CUT.acts.d31;if(a)a.shake=0}
 /* 길드 쪽으로 도망치다 장신구를 떨어뜨림 */
 const d=CUT.acts.d31,gd=(typeof t3Door==='function'&&t3Door('guild'))||[.5,.3],drop=[d.x,d.y+.006];
 cutAct('h31','hat31',drop[0],drop[1],'idle',{free:1,noShadow:1});try{SFX.play('drop')}catch(e){}cutEmo('h31','e:shine',1400);
 {const st=setInterval(()=>{try{SFX.play('step')}catch(e){}},150);await cutWalk('d31',gd[0],gd[1]+.02,{spd:.34,direct:true});clearInterval(st);delete CUT.acts.d31}
 /* 펫은 언제 그랬냐는 듯 */
 sq31Strike(0);await wait(400);{const p=CUT.acts.p31;cutEmo('p31','e:heart',1200);if(p){const tx=T2.x+(p.x<T2.x?-.02:.02);await cutWalk('p31',tx,T2.y+.004,{spd:.1,direct:true});cutAnim('p31','idle')}}
 cutEmo('me','dots',1400);await epSay(IN('이 동네에서는 대체 무슨 일이 벌어지고 있는 걸까.'));
 await sq31d(drop)}

/* ---------- 보상: 의사맨이 떨어뜨린 장신구 ---------- */
EPA.hat31={im:S31A+'hat_ic.png?v=1',cw:256,ch:256,ref:560,foot:30,F:{idle:[0]}};
async function sq31d(drop){const Q=sq31();
 if(!Q.got){if(drop){await cutWalk('me',drop[0]+.012,drop[1]+.012,{spd:.1,direct:true});await wait(250)}delete CUT.acts.h31;try{SFX.play('pop')}catch(e){}
  const it=sq31Grant();await sqCommit(sv=>sv.sq&&sv.sq.SQ_031&&sv.sq.SQ_031.got);try{render()}catch(e){}
  await acqN(4,S31A+'hat.png?v=1','★★★★ '+SQ31R+' × 1','의사맨이 도망치며 떨어뜨리고 간 모자. 방어구(모자)'+(it?itTxt(it):''))}
 await sq31Fin()}
function sq31Grant(){const Q=sq31();if(!Q||Q.got)return null;const it=sqArm('helm',SQ31R,S31A+'hat_ic.png?v=1',3);it.sq31=1;S.items.push(it);Object.assign(Q,{got:1,itemId:it.id,st:'REWARD_ACQUIRED'});save();return it}
async function sq31Fin(){await cutFade(1,800);const Q=sq31();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,pend:0});await sqCommit(sv=>sv.sq&&sv.sq.SQ_031&&sv.sq.SQ_031.done);
 for(const k of ['p31','d31','h31'])delete CUT.acts[k];SQ31ON=0;T2.pet=null;epClear();T2.camX=T2.camY=null;sqBgm(undefined);cutEnd();try{render()}catch(e){}
 await sqDone('31',SQ31T,`<span>획득 보상</span><p><img src="${S31A}hat_ic.png?v=1" alt="">★4 ${SQ31R} ×1</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ---------- 발동 ---------- */
function sq31Poll(){try{if(typeof S==='undefined'||!S||!S.sq)return;const Q=S.sq.SQ_031;if(!Q||Q.done)return;
 if(SCREEN!=='village'||T2.pan!=='plaza'||!sqFreeB()||!sqVil()||$('#dlg'))return;
 if(Q.got)return sqRun(async()=>{try{e4Cut();await sq31Fin()}finally{SQ31ON=0}});
 if(!Q.pend&&Q.st==='AVAILABLE')return;   /* 다음 귀환 때 */
 if(Q.st!=='AVAILABLE'&&!Q.pend){Q.pend=1}   /* 도중에 끊긴 판은 다음에 광장에 오면 처음부터 */
 return sqRun(async()=>{try{await sq31a()}finally{SQ31ON=0;for(const k of ['p31','d31','h31'])delete CUT.acts[k]}})
 }catch(e){console.error('sq31Poll',e)}}
setInterval(sq31Poll,400);
QLOG.push({id:'SQ_031',no:'31',t:SQ31T,ic:'assets/u/doctor_face.png?v=1',im:S31A+'hat.png?v=1',fit:1,d:'열 번이나 던전에 데리고 다닌 펫이 마을광장에서 꿈쩍도 하지 않았다. 의사맨은 펫의 파업이라며 근로계약서와 월급을 따지더니, 정작 자기도 마스터와 계약서를 쓰지 않았다는 걸 깨닫고 파업하겠다고 주저앉았다. 마스터에게 말하겠다고 하자 노동은 아름답다며 길드로 도망쳤고, 그 자리에 모자 하나가 떨어져 있었다.',r:()=>['★4 '+SQ31R]});
Object.assign(QLH,{SQ_031:[[],'같은 펫과 함께 던전을 여러 번 완주해 보세요']});
