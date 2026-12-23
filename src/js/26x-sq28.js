/* ===================== SUB QUEST #28 「감자 좀 주셈」(가제) (서울 감자농장) =====================
   - 개방: 감자 누적 수확 100개(S.rec.potH). 구매·보상·던전 드랍은 세지 않고 농장 수확만 센다.
     예전 세이브는 감자만 따로 센 기록이 없어서, 처음 한 번 전체 작물 수확 기록(S.rec.harvest)으로 채운다.
   - 시작: 개방된 뒤 농장(pfarm)에 새로 들어오면 자동 시작. 농장 안에서 100개를 넘기면 한 번 나갔다 들어와야 함. 최초 1회.
   - S.sq.SQ_028 = {st, pick, taken, gold, done}. 고를 때는 감자를 빼지 않고, 「맞음.」 뒤에 보유 감자(S.food.p)만 전부 뺀다(taken 기록 → 한 번만).
     위로금 1,000골드도 gold 기록으로 한 번만. 도중에 꺼지면 남은 장면부터 이어서(중복 차감·중복 지급 없음). */
const sq28=()=>sqQ('SQ_028'),SQ28GOLD=1000,SQ28NEED=100,SQ28T='감자 좀 주셈';SQIDS.push('SQ_028');
const sq28St=st=>sqSet('SQ_028',{st});
/* ---- 감자 누적 수확 세기 ---- */
function potH(){S.rec=S.rec||{};if(S.rec.potH==null)S.rec.potH=S.rec.harvest||0;return S.rec.potH}
{const _a=frAdd;frAdd=function(k,n){const r=_a.apply(this,arguments);try{if(k==='p'&&n>0){potH();S.rec.potH+=n}}catch(e){}return r}}
{const _e=fmEnd;fmEnd=function(){let p0=0;try{p0=S.food.p|0}catch(e){}const r=_e.apply(this,arguments);try{const d=(S.food.p|0)-p0;if(d>0){potH();S.rec.potH+=d}}catch(e){}return r}}

const SQ28ME=[.44,.74],SQ28DO=[.52,.735];
async function sq28Set(){e4Cut();T2.goal=null;if(T2.pan!=='pfarm')await cutGo('pfarm',SQ28ME[0],SQ28ME[1],3);T2.x=SQ28ME[0];T2.y=SQ28ME[1];cutFace('me',3);cutAct('do28','doc',SQ28DO[0],SQ28DO[1],'idle',{flip:1,free:1})}

/* ---------- SCENE 01 : 감자 좀 주셈 ---------- */
async function sq28a(){sq28St('STARTED');e4Cut();T2.goal=null;await cutWalk('me',SQ28ME[0],SQ28ME[1],{spd:.16});cutFace('me',3);
 sq28St('DOCTOR_RUNNING');cutAct('do28','doc',.9,.7,'run',{flip:1,free:1});cutEmo('me','ex',1100);try{SFX.play('step')}catch(e){}
 const st=setInterval(()=>{try{SFX.play('step')}catch(e){}},260);await cutWalk('do28',SQ28DO[0],SQ28DO[1],{spd:.24,direct:true});clearInterval(st);cutAnim('do28','idle',{flip:1});
 await epSay(DO('반갑대머리!!!!!!'),DO('님아 저 감자 좀 주셈.'));await sqCard('SUB QUEST #28',SQ28T,'서브퀘스트 발생!');
 await epSay(ME('몇 개 필요한데요?'));await sq28c()}
/* 선택: 1·3·5개. 무엇을 골라도 결말은 같고, 고를 때는 감자를 빼지 않는다 */
function sq28Ask(){return new Promise(res=>{const d=cutOv('sq11c'),t0=performance.now();try{SFX.play('open')}catch(e){}
 d.innerHTML=`<div class="bx" role="dialog" aria-label="감자 주기"><p>의사맨에게 감자를 몇 개 줄까요?</p>${[1,3,5].map((n,i)=>`<button data-c="${n}"><b>${i+1}</b><span>감자 ${n}개 주기</span></button>`).join('')}<small style="display:block;margin-top:6px;color:#e8d6ff">보유 감자 ${numF(S.food.p|0)}개</small></div>`;
 const go=v=>{if(d._gone||performance.now()-t0<350)return;d._gone=1;removeEventListener('keydown',kd,true);try{SFX.play('event')}catch(e){}const Q=sq28();if(Q&&!Q.pick){Q.pick=+v;Q.st='CHOICE_DONE';save()}d.classList.add('out');setTimeout(()=>{d.remove();res(+v)},220)};
 const kd=e=>{if(['1','2','3'].includes(e.key))go([1,3,5][+e.key-1]);if(!['Tab','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation()}};addEventListener('keydown',kd,true);
 d.onclick=e=>{const b=e.target.closest('[data-c]');if(b)go(b.dataset.c)};if(window.SQ11AUTO)setTimeout(()=>go(3),700)})}
async function sq28c(){sq28St('CHOICE_PENDING');await sq28Ask();await sq28b()}
/* ---------- SCENE 02 : 마스터의 지시 ---------- */
async function sq28b(){const Q=sq28();if(Q.taken==null){cutEmo('do28','e:angry',1500);await epSay(DO('님아.. 너무 적음..'),ME('그럼 처음부터 몇 개 달라고 하든가요.'),DO('더 주셈.'),ME('싫어요. 저도 써야 돼요.'),DO('마스터가 가져오랬음.'));
  cutEmo('me','dots',1200);await epSay(ME('…전부요?'),DO('맞음.'));
  sq28Take();await sqCommit(sv=>sv.sq&&sv.sq.SQ_028&&sv.sq.SQ_028.taken!=null);try{render()}catch(e){}
  {const a=CUT.acts.do28;if(a){const x0=a.x;await cutTween(260,e=>{a.x=x0-.02*e});try{SFX.play('pop')}catch(e){}await cutTween(260,e=>{a.x=x0-.02+.02*e})}}
  await sqPop('감자를 전부 빼앗겼다!',Q.taken?`감자 -${numF(Q.taken)}개`:'가진 감자가 없었다…','#ff9a5a');cutEmo('me','gloom',1800);await wait(1200)}
 await sq28d()}
/* 보유 감자만 전부 차감 (밭에 심은 감자·씨앗·다른 작물·음식은 그대로). 한 번만 */
function sq28Take(){const Q=sq28();if(!Q||Q.taken!=null)return;const n=Math.max(0,S.food.p|0);S.food.p=0;Object.assign(Q,{taken:n,st:'POTATO_TAKEN'});save()}
/* ---------- SCENE 03 : 위로금 ---------- */
async function sq28d(){const Q=sq28();if(!Q.gold){cutEmo('do28','e:q',1200);await epSay(DO('님 너무 슬퍼보임..'),DO('위로금임.'));
  sq28Pay();await sqCommit(sv=>sv.sq&&sv.sq.SQ_028&&sv.sq.SQ_028.gold);try{SFX.play('coin')}catch(e){}try{render()}catch(e){}await sqPop('+1,000 G','위로금 1,000골드를 획득했다!','#ffd84a')}
 sq28St('DOCTOR_LEAVING');const a=CUT.acts.do28;if(a){cutAnim('do28','idle',{flip:0});const ex=T2P.pfarm.exit;await cutWalk('do28',ex[0],ex[1]+.04,{spd:.2,direct:true});delete CUT.acts.do28}
 cutFace('me',0);await epSay(IN('그냥 처음부터 세금이라고 하지 그랬냐….'));await sq28Fin()}
function sq28Pay(){const Q=sq28();if(!Q||Q.gold)return;S.gold=(S.gold|0)+SQ28GOLD;Object.assign(Q,{gold:SQ28GOLD,st:'CONSOLATION_PAID'});save()}
async function sq28Fin(){await cutFade(1,800);const Q=sq28();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_028&&sv.sq.SQ_028.done);epClear();CUT.mfx=[];T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}
 await sqDone('28',SQ28T,`<span>획득 보상</span><p>💰 위로금 ${numF(SQ28GOLD)}골드</p><p>🥔 감자 ${numF(Q.taken||0)}개를 빼앗김</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ---------- 개방 · 발동 · 이어하기 ---------- */
let SQ28PAN=null,SQ28IN=0;
function sq28Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const pan=SCREEN==='village'?T2.pan:null;if(pan!==SQ28PAN){SQ28IN=pan==='pfarm'&&SQ28PAN!=='pfarm'?1:0}SQ28PAN=pan;
 S.sq=S.sq||{};let Q=S.sq.SQ_028;if(!Q){if(potH()<SQ28NEED)return;Q=S.sq.SQ_028={st:'AVAILABLE',openDay:S.day};save();SQ28IN=0}
 if(Q.st==='COMPLETED'||pan!=='pfarm'||!sqFree()||!sqVil())return;
 if(Q.taken!=null||Q.gold)return sqRun(async()=>{await sq28Set();await sq28d()});
 if(Q.pick)return sqRun(async()=>{await sq28Set();await sq28b()});
 if(SQ28IN)return sqRun(async()=>{if(Q.st==='CHOICE_PENDING'){await sq28Set();await sq28c()}else await sq28a()})
 }catch(e){console.error('sq28Poll',e)}}
setInterval(sq28Poll,300);
QLOG.push({id:'SQ_028',no:'28',t:SQ28T,ic:'assets/u/doctor_face.png?v=1',im:'assets/i/potato.png?v=1',fit:1,d:'농장에 들어서자 의사맨이 허겁지겁 달려와 감자를 달라고 했다. 몇 개를 주겠다고 해도 너무 적다더니, 마스터의 지시라며 가진 감자를 전부 가져갔다. 대신 위로금이라며 골드를 건네고 떠났다.',r:()=>['위로금 1,000 골드']});
Object.assign(QLH,{SQ_028:[['ep1'],'농장에서 감자를 많이 거둔 뒤 농장에 들러 보세요']});
