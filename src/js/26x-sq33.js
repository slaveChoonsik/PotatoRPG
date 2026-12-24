/* ===================== SUB QUEST #33 「당근인줄알았음」 (서울 감자농장) =====================
   - 개방: 당근 누적 수확 10개(S.rec.carH). 농장 수확(frAdd 'c')·옛 수확 미니게임(fmEnd)만 센다.
     예전 세이브는 당근만 따로 센 기록이 없어서, 처음 한 번 지금 가진 당근 수(S.res.carrot)로 채운다.
   - 시작: 개방된 뒤 농장(pfarm)에 새로 들어오면 자동 시작(가진 당근이 5개 이상일 때. 모자라면 5개가 모일 때까지 기다림). 최초 1회.
     #32 완료는 조건이 아님(2026-12-24 사용자). 발동 조건·보상은 임시.
   - 대머리는 서브퀘 #29 단골 대머리 도트(EPA.b29)·얼굴(BD29)을 그대로 씀. 새 그림 없음.
   - S.sq.SQ_033 = {st, taken, gold, done}. 당근 5개는 taken 기록으로 한 번만 빼고, 500골드도 gold 기록으로 한 번만.
     도중에 꺼지면 남은 장면부터 이어서(중복 차감·중복 지급 없음). */
const sq33=()=>sqQ('SQ_033'),SQ33GOLD=500,SQ33NEED=10,SQ33GIVE=5,SQ33T='당근인줄알았음';SQIDS.push('SQ_033');
const sq33St=st=>sqSet('SQ_033',{st});
/* ---- 당근 누적 수확 세기 ---- */
function carH(){S.rec=S.rec||{};if(S.rec.carH==null)S.rec.carH=(S.res&&S.res.carrot)|0;return S.rec.carH}
{const _a=frAdd;frAdd=function(k,n){const r=_a.apply(this,arguments);try{if(k==='c'&&n>0){carH();S.rec.carH+=n}}catch(e){}return r}}
{const _e=fmEnd;fmEnd=function(){let c0=0;try{c0=(S.res&&S.res.carrot)|0}catch(e){}const r=_e.apply(this,arguments);try{const d=((S.res&&S.res.carrot)|0)-c0;if(d>0){carH();S.rec.carH+=d}}catch(e){}return r}}
const carHave=()=>(S.res&&S.res.carrot)|0;

/* 농장 아래쪽 두 밭 위 가로 길(y .58~.60)에서 장면. 주인공은 입구 길(x .40~.44)을 올라와 멈춤 */
const SQ33ME=[.43,.595],SQ33B=[.52,.585];
async function sq33Set(){e4Cut();T2.goal=null;if(T2.pan!=='pfarm')await cutGo('pfarm',SQ33ME[0],SQ33ME[1],3);await imgReady(EPA.b29.im,3000);
 T2.x=SQ33ME[0];T2.y=SQ33ME[1];cutFace('me',3);cutAct('b33','b29',SQ33B[0],SQ33B[1],'left',{free:1})}

/* ---------- SCENE 01 : 밭 앞의 대머리 ---------- */
async function sq33a(){sq33St('STARTED');e4Cut();T2.goal=null;await imgReady(EPA.b29.im,3000);
 /* 밭 앞에서 왔다 갔다 서성임 */
 cutAct('b33','b29',SQ33B[0]+.05,SQ33B[1],'right',{free:1});
 const pace=(async()=>{for(let i=0;i<2;i++){await cutWalk('b33',SQ33B[0]-.02,SQ33B[1],{spd:.08,direct:true});await cutWalk('b33',SQ33B[0]+.06,SQ33B[1],{spd:.08,direct:true})}})();
 await cutWalk('me',SQ33ME[0],SQ33ME[1],{spd:.16});cutFace('me',3);await pace;
 await cutWalk('b33',SQ33B[0],SQ33B[1],{spd:.1,direct:true});cutAnim('b33','left');cutEmo('b33','ex',1000);await wait(700);
 await epSay(BD29('당근 5개만 주실수있음?',1));await sqCard('SUB QUEST #33',SQ33T,'서브퀘스트 발생!');
 await epSay(ME('어디에 쓰시게요?'),BD29('당근 먹으면 머리카락 자란다는 소문을 들었음.',0));
 cutEmo('me','dots',1200);await epSay(ME('그건 처음 듣는데요.'));
 await sq33b()}
/* ---------- SCENE 02 : 당근 전달 · 먹방 ---------- */
async function sq33b(){const Q=sq33();if(Q.taken==null){sq33Take();await sqCommit(sv=>sv.sq&&sv.sq.SQ_033&&sv.sq.SQ_033.taken!=null);try{render()}catch(e){}
  await sqPop('당근을 건넸다',`당근 -${SQ33GIVE}개`,'#ff9a4a')}
 /* 그 자리에서 전부 먹어치운다 */
 sq33St('EATING');const a=CUT.acts.b33;cutAnim('b33','joy');
 for(let i=0;i<5;i++){try{SFX.play('pop')}catch(e){}if(a){const y0=a.y;await cutTween(110,e=>{a.y=y0-.008*Math.sin(e*Math.PI)})}await wait(170)}
 cutAnim('b33','left');await wait(300);
 /* 잠시 침묵 */
 cutEmo('b33','dots',1600);cutEmo('me','dots',1600);await wait(1800);
 cutAnim('b33','wave');await epSay(BD29('어떰?',4));cutAnim('b33','left');
 await epSay(ME('똑같은데요.'));
 cutAnim('b33','shock');await epSay(BD29('아.',2));cutAnim('b33','cross');await wait(500);
 await epSay(BD29('당근이 아니라 검은콩이었음.',3));
 cutEmo('me','sweat',1600);await epSay(ME('…….'));cutAnim('b33','left');
 await sq33c()}
/* 가진 당근 5개만 뺀다(밭에 심은 당근·씨앗·다른 작물은 그대로). 한 번만 */
function sq33Take(){const Q=sq33();if(!Q||Q.taken!=null)return;S.res=S.res||{};const n=Math.min(SQ33GIVE,carHave());S.res.carrot=carHave()-n;Object.assign(Q,{taken:n,st:'CARROT_GIVEN'});save()}
/* ---------- SCENE 03 : 당근값 ---------- */
async function sq33c(){const Q=sq33();if(!Q.gold){cutAnim('b33','bow');await epSay(BD29('당근값임.',0));
  sq33Pay();await sqCommit(sv=>sv.sq&&sv.sq.SQ_033&&sv.sq.SQ_033.gold);try{SFX.play('coin')}catch(e){}try{render()}catch(e){}await sqPop(`+${numF(SQ33GOLD)} G`,`당근값 ${numF(SQ33GOLD)}골드를 받았다!`,'#ffd84a')}
 sq33St('BALD_LEAVING');if(CUT.acts.b33){await cutWalk('b33',.69,.585,{spd:.16,direct:true});await cutWalk('b33',.69,.47,{spd:.16,direct:true});delete CUT.acts.b33}
 await sq33Fin()}
function sq33Pay(){const Q=sq33();if(!Q||Q.gold)return;S.gold=(S.gold|0)+SQ33GOLD;Object.assign(Q,{gold:SQ33GOLD,st:'GOLD_PAID'});save()}
async function sq33Fin(){await cutFade(1,800);const Q=sq33();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_033&&sv.sq.SQ_033.done);epClear();CUT.mfx=[];T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}
 await sqDone('33',SQ33T,`<span>획득 보상</span><p>💰 당근값 ${numF(SQ33GOLD)}골드</p><p>🥕 당근 ${numF(Q.taken||0)}개를 건넴</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ---------- 개방 · 발동 · 이어하기 ---------- */
let SQ33PAN=null,SQ33IN=0;
function sq33Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const pan=SCREEN==='village'?T2.pan:null;if(pan!==SQ33PAN){SQ33IN=pan==='pfarm'&&SQ33PAN!=='pfarm'?1:0}SQ33PAN=pan;
 S.sq=S.sq||{};let Q=S.sq.SQ_033;if(!Q){if(carH()<SQ33NEED)return;Q=S.sq.SQ_033={st:'AVAILABLE',openDay:S.day};save();SQ33IN=0}
 if(Q.st==='COMPLETED'||pan!=='pfarm'||!sqFree()||!sqVil())return;
 /* #28(감자 좀 주셈) 장면이 같은 농장에서 먼저 */
 {const q8=S.sq.SQ_028;if(q8&&q8.st!=='COMPLETED'&&(q8.st!=='AVAILABLE'||SQ28IN))return}
 if(Q.taken!=null||Q.gold)return sqRun(async()=>{await sq33Set();if(Q.gold)await sq33c();else await sq33b()});
 if(SQ33IN&&carHave()>=SQ33GIVE)return sqRun(async()=>{SQ33IN=0;await sq33a()})
 }catch(e){console.error('sq33Poll',e)}}
setInterval(sq33Poll,300);
QLOG.push({id:'SQ_033',no:'33',t:SQ33T,ic:S29A+'f0.png?v=1',im:'assets/i/carrot.png?v=1',fit:1,d:'농장 밭 앞에서 서성이던 대머리가 당근을 달라고 했다. 당근을 먹으면 머리카락이 자란다는 소문을 들었다며 그 자리에서 다 먹어치웠지만, 알고 보니 당근이 아니라 검은콩이었다. 대머리는 당근값을 주고 떠났다.',r:()=>['당근값 500 골드','당근 5개 소모']});
Object.assign(QLH,{SQ_033:[['ep1'],'농장에서 당근을 거둔 뒤 당근을 가지고 농장에 들러 보세요']});
