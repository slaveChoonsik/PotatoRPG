/* ===================== 메인 EP.09 「정상화의 축제」 (2026-12-27 사용자 기획서) =====================
   - 조건: EP.08 완료(S.ep8.done) + 완료일(S.ep8.doneDay)로부터 3게임일 + 파티장 LV.80 → 마을(수용소·광장)에서 춘식이워치 호출(SCENE 01) → 마스터실 도야
     · 미달: 3일 전 "아직 연구 중이야. 좀만 기다려." / LV 부족 "연구는 거의 끝났는데." "너도 준비 좀 더 하고 와."
   - S.ep9 = {st, d0, s3,s4,s5, tkill, dev, gave, s8,s9,s10, rkill, core, told12, told13, promo, done, doneDay, obj, arw}
     st: CALL(호출됨) · 03(건대부고 해금) · SRUN(건대부고 탐사) · DEV(마법 도구 획득) · 07(롯데월드 해금) · LRUN · CORE(매개체 획득) · 14(파워업 직전) · COMPLETE
   - 건대부고(26s-school.js) 1층 SCENE 03 · 4층 SCENE 04(cg1) · 8층 SCENE 05(국어교사) · 보스 처치 SCENE 06 → 퀘스트 아이템 〈정상화의 마법 도구〉 → 원래 완주 보상
   - 롯데월드(28m-lotte.js) 1층 SCENE 08 · 3층 SCENE 09(cg2) · 10층 SCENE 10(cg3, 로젤리아) · 처치 SCENE 11(cg4 소멸) → 〈정상화의 핵심 매개체〉 → 원래 완주 보상
   - SCENE 12~13 마스터실(cg5) → SCENE 14 파워업(cg6)·★5 승급 → SCENE 15 → 완료.
     ※ ★5 카일·리나 그림은 사용자가 나중에 보냄(2026-12-27) → EP9H5 가 참이 될 때까지 SCENE 13 뒤(st '14')에서 멈춤(도야: "아직 연구 중이야. 좀만 기다려.").
   - 그림 assets/ep9 (tools/lotte/ep9cut.py): cg1~6 · it_device · it_core · t_face(국어교사) · dy9(도야 연구복 12칸) · 마법진·책상.
   - 대사는 기획서 원문 그대로. 장면 설명은 해설 상자 NAR. 주인공 말 M4 / 속마음 I4. */
const E9='assets/ep9/',ep9=()=>S.ep9,E9LV=80;
let EP9H5=false; /* ★5 카일·리나 그림·스킬이 들어오면 true + ep9Promote 채우기 */
Object.assign(QITEM,{e9dev:{n:'정상화의 마법 도구',d:'건대부고 국어교사가 신에게 받아 학생들을 정상화하던 마법 도구. 지금도 약한 마력이 흘러나온다.',img:E9+'it_device.webp?v=1'},
 e9core:{n:'정상화의 핵심 매개체',d:'롯데월드 보스방 마법진 중심에 있던 매개체. 신이 마력을 보내고 거둬 간 길과 마력을 바꾸는 구조의 흔적이 남아 있다.',img:E9+'it_core.webp?v=1'}});
MAINEPS.push('ep9');
const TC9=(t,i=0)=>({n:'국어교사',f:E9+(i?'t_face2':'t_face')+'.png?v=1',t});
const RS9=(t,i=0)=>({n:'로젤리아',f:'assets/lotte/boss/f'+i+'.png?v=1',t});
const MUR=t=>({n:'머쉬 (회상)',f:'assets/mush/face0.png?v=10',t});
function ep9Obj(t,arw){const E=ep9();if(!E)return;E.obj=t||null;E.arw=arw||null;if(!epCur())CUT.arrow=arw||null;save();try{epHudUpd()}catch(e){}}
const ep8Day=()=>S.ep8&&S.ep8.done&&S.ep8.doneDay!=null?S.ep8.doneDay:null;
const ep9Left=()=>{const d=ep8Day();return d==null?null:Math.max(0,3-(S.day-d))};
const ep9Ready=()=>!!(S.ep8&&S.ep8.done&&!S.ep9&&ep9Left()===0&&ep5Lead()&&ep5Lead().lv>=E9LV);
function ep9Mark(){const E=ep9();return !!(E&&!E.done&&(E.st==='CALL'||E.st==='DEV'||E.st==='CORE'||E.st==='14'))}
function ep9IdleT(){const E=ep9();if(E)return E.done?'':(E.obj||'');if(!(S.ep8&&S.ep8.done))return'';const n=ep9Left();
 return n>0?`도야의 연구가 끝날 때까지 ${n}일 남음`:ep5Lead()&&ep5Lead().lv>=E9LV?'마을에 들르면 춘식이워치로 연락이 와요':`파티장 LV.${E9LV} 이상으로 키운 뒤 마을에 들르기`}
{const _i=ep6Idle;ep6Idle=function(){const r=_i.apply(this,arguments);if(!(S.ep8&&S.ep8.done))return r;const E=ep9();if(E&&E.done)return EPNEXT;return ep9IdleT()||r}}
{const _m=ep6Mark;ep6Mark=function(){return _m.apply(this,arguments)||ep9Mark()}}
/* 퀘스트 창 */
{const i=QLOG.findIndex(q=>q.id==='ep8');QLOG.splice(i<0?QLOG.length:i+1,0,{id:'ep9',no:'09',t:'정상화의 축제',ic:'assets/g/doya_face.png?v=3',im:E9+'it_core.webp?v=1',fit:1,
 d:'도야의 연구를 돕기 위해 건대부고와 롯데월드를 찾아갔다. 학생들의 능력을 똑같이 만들던 국어교사, 놀이공원 사람들을 억지로 웃게 만들던 새 신의 사도를 막고 신의 마력을 전하는 도구와 매개체를 가져왔다. 도야는 이를 분석해 신이 있는 곳의 좌표와 자신의 마력을 넘겨주는 방법을 알아냈다.',
 r:()=>['건대부고 · 롯데월드 해금','신의 영역 좌표']});
 QLH.ep9=[['ep8'],'며칠 기다리며 파티장을 LV.80까지 키운 뒤 마을에 들러 보세요']}
/* 도야 연구복 도트(마법 장면) : 마스터실 배우 dy5를 바꿔 씀 */
EPA.dy9={im:E9+'dy9.webp?v=1',cw:300,ch:300,ref:280,foot:4,runR:0,F:{book:[0],think:[1],orb:[2,3],staff:[4],staffT:[5],staffU:[6],cast:[7,8],castB:[9,10],sigh:[11]}};
function dy9Pose(an){const a=CUT.acts.dy5;if(!a)return;if(a.k!=='dy9'){a.k='dy9';a.noShadow=1}cutAnim('dy5',an,{ms:/^(cast|castB|orb)$/.test(an)?260:420})}
const D9=(t,an)=>DY(t,{on:()=>dy9Pose(an)});
/* 그림 창 : 퀘스트 아이템 확대는 EP.08 e8Ov('img') 재사용 */

/* ---------- SCENE 01 : 연구가 끝났음 (마을 · 춘식이워치) ---------- */
async function ep9s01(){if(!S.ep9){S.ep9={st:'CALL',d0:S.day};await sqCommit(sv=>sv.ep9)}e4Cut();T2.goal=null;
 await epW('님앙!! 마스터님한테 연락왔음!!','연구 거의 끝났다고 함!!','마스터실로 오라는데?');
 await epSay(M4('드디어 끝났나 보네.'));await epW('파워업 해주는 거 아님??');await epSay(M4('그러면 좋겠다.'));await epW('님앙 빨리 가보셈!!');
 cutEnd();ep9Obj('길드 3층 마스터실에서 도야 만나기',SQARW.master);await sqCard('메인 퀘스트 EP.09','정상화의 축제','도야의 연구가 거의 끝났다고 한다. 마스터실로 가 보자.')}
/* ---------- 마스터실 : 조건 미충족 ---------- */
async function ep9Wait(){await e5Set();const n=ep9Left();
 if(n>0)await epSay(DY('아직 연구 중이야. 좀만 기다려.'));
 else await epSay(DY('연구는 거의 끝났는데.'),DY('너도 준비 좀 더 하고 와.'));
 e5End()}
/* ---------- SCENE 02 : 연구의 한계 ---------- */
async function ep9s02(){const E=ep9();await e5Set();
 if(E.st==='CALL'){sqBgm('');await cutBanner('정상화의 축제',false,'09');await wait(300);sqBgm('ep0calm');dyPose('read');await wait(800);
  await epSay(ON(NAR('도야는 중앙대학교에서 가져온 연구 자료와 세브란스병원에서 가져온 저주 연구 자료를 책상 위에 펼쳐놓고 있다.'),()=>dyPose('read')),ON(NAR('주인공이 다가오자 도야가 고개를 든다.'),()=>dyPose('readT')));
  await epSay(DP('왔어?','stand'),M4('연구 끝나셨어요?'),DP('거의.','talk'),DP('저번에 병원에서 가져온 자료 있잖아.','talk'),DP('그거랑 내 연구 자료를 비교해 봤는데.','read'),DP('신이 걸어놓은 저주를 분석하는 건 이제 어느 정도 가능해.','readT'),
   M4('그럼 저주를 풀 수도 있어요?'),DP('그건 아직.','sigh'),DP('병원에서 가져온 건 이미 걸려 있는 저주에 관한 자료거든.','talk'),DP('신이 직접 마력을 보내는 과정은 기록되어 있지 않아.','serious'),
   M4('그것도 알아야 돼요?'),DP('응.','serious'),DP('마력이 어디서 오는지 알아야 찾아갈 수 있지.','talk'));
  await epSay(ON(NAR('도야는 중앙대학교에서 회수한 연구 자료를 펼쳐 보여준다.'),()=>{dyPose('read');e8Ov('img',QITEM.dyres?QITEM.dyres.img:E9+'it_device.webp?v=1')}),
   NAR('과거 도야가 진행했던 연구에는 외부 마력의 구조를 변형하는 방법과 마력의 흐름을 역추적하는 방법이 기록되어 있다.'),NAR('그러나 신의 권능이 외부에 전달되는 실제 과정에 관한 자료는 부족한 상태이다.'));e8Ov(null);
  await epSay(DP('실제로 신한테서 마력을 받아오는 게 있으면 좋겠는데.','talk'),DP('그리고 너한테 파워업 해주는 것도 좀 더 연구해야 하고.','talk'),M4('아직 안 되는 거예요?'),
   DP('마력은 충분히 모아놨어.','smile'),DP('근데 그걸 한꺼번에 쓰면 신한테 들킬 거야.','serious'),DP('안 들키고 넘겨주는 방법을 찾고 있어.','talk'),M4('마력을 따로 모아두신 거예요?'),DP('응. 예전부터 조금씩.','smile'));
  await epSay(NAR('도야는 최근 건대부고에서 리선족에게 내려진 저주와 유사한 마력이 지속적으로 감지되고 있다는 사실을 알려준다.'),
   DP('요즘 건대부고에서 비슷한 마력이 느껴지거든.','talk'),DP('한 번 나타났다가 사라지는 게 아니라 계속 들어오고 있어.','serious'),DP('거기서 뭔가 알아낼 수 있을 것 같아.','talk'),DP('좀 다녀와.','raise'),
   M4('대학교 다녀온 지 얼마 안 됐는데 이번에는 고등학교예요?'),DP('공부 많이 하면 좋지.','smile'),M4('…….'));
  await epW('님앙!! 고등학교 입학임!!');await epSay(M4('입학 아니야.'));
  if(typeof schoolUnlock==='function')schoolUnlock();E.st='03';E.sUnlockDay=S.day;await sqCommit(sv=>sv.ep9&&sv.ep9.st==='03');
  await sqDark(.92,500);await sqItemAcq({top:'신규 지역 발견',title:'건대부고',img:'assets/school/icon.jpg?v=1',name:'“모두가 똑같아지는 학교.”',desc:'이동 수단 지하철 · 던전 규모 8층 · 이상 현상 조사',saved:1});await sqDark(0,400);
  ep9Obj('건대부고의 이상 현상 조사 및 마력의 근원 확인',EP2ARW);await sqCard('메인 퀘스트 EP.09','건대부고 조사','건대부고에서 신의 저주와 비슷한 마력이 계속 감지된다고 한다.')}
 else if(E.st==='DEV')await ep9s07();
 else if(E.st==='CORE')await ep9s12();
 else if(E.st==='14')await ep9Promote();
 sqBgm(undefined);e5End()}

/* ---------- 던전 : 스토리 런 ---------- */
const ep9SRun=()=>{const E=ep9();return !!(E&&!E.done&&(E.st==='03'||E.st==='SRUN')&&!E.dev)};
const ep9LRun=()=>{const E=ep9();return !!(E&&!E.done&&(E.st==='07'||E.st==='LRUN')&&!E.core)};
{const _s=startSchool;startSchool=function(){const d0=D,r=_s.apply(this,arguments);try{if(D&&D!==d0&&D.th==='school'&&ep9SRun()){D.ep9=1;const E=ep9();E.st='SRUN';ep9Obj('건대부고 최상층(8층)에서 마력의 근원 찾기',EP2ARW)}}catch(e){console.error(e)}return r}}
{const _s=startLotte;startLotte=function(){const d0=D,r=_s.apply(this,arguments);try{if(D&&D!==d0&&D.th==='lotte'&&ep9LRun()){D.ep9=1;const E=ep9();E.st='LRUN';ep9Obj('롯데월드 최상층(10층)에서 정상화 저지하기',EP2ARW)}}catch(e){console.error(e)}return r}}
const e9Lock=W=>{W.dlgLock=true},e9Free=W=>{e8Ov(null);try{cutCGHide(400)}catch(e){}if(D===W){W.dlgLock=false;try{hud()}catch(e){}}};
/* SCENE 03 : 다시 학교로 (건대부고 1층) */
async function ep9s03(W){const E=ep9();e9Lock(W);await wait(1200);
 await epW('님앙!! 건대부고는 총 8층임!!');await epSay(M4('이번에는 좀 짧네.'));await epW('20층에 적응했나 봄!!');await epSay(M4('좋은 건지 모르겠다.'));
 await epSay(NAR('학교 내부에서는 정체불명의 마력이 감지된다.'));E.s3=1;save();e9Free(W)}
/* SCENE 04 : 똑같은 학생들 (4층) */
async function ep9s04(W){const E=ep9();e9Lock(W);await wait(900);sqBgm('');
 await cutCG(E9+'cg1.webp?v=1',{ms:900});
 await epSay(NAR('교실에 있는 학생들은 모두 비슷한 능력과 성적을 가지고 있다.'),NAR('기존에 공부를 잘하던 학생의 성적은 떨어지고, 공부를 못하던 학생의 성적은 올라가고 있다.'),NAR('운동 능력과 마법 재능 역시 같은 현상이 발생하고 있다.'),
  NAR('서로 다른 학생들의 최근 성적이 모두 동일하게 기록되어 있다.'),M4('성적이 전부 똑같은데?'));
 await epW('님앙!! 전교생 공동 1등인듯함!!');await epSay(M4('그게 가능한 일이야?'));await epW('정상적인 학교는 아닌듯함!!');
 await cutCGHide(600);sqBgm(undefined);
 await epSay(NAR('학교 내부에 흐르는 마력이 학생들의 능력에 직접 영향을 주고 있는 것 같다.'));
 await epW('님앙!! 위쪽으로 갈수록 마력이 강해짐!!','마스터님이 찾던 거 저 위에 있는듯함!!');E.s4=1;save();e9Free(W)}
/* SCENE 05 : 공평한 학교 (8층) */
async function ep9s05(W){const E=ep9();e9Lock(W);await wait(1000);sqBgm('');
 await epSay(NAR('최상층에 도착하자 마력이 집중되어 있는 곳이 보인다. 그곳에 국어교사가 서 있다.'));
 await epSay(TC9('외부인은 출입하면 안 되는데.'),M4('여기 학생들한테 무슨 짓을 하고 있는 거예요?'),TC9('학생들 사이의 불균형을 없애고 있단다.'),M4('불균형이요?'),
  TC9('누군가는 공부를 잘하고, 누군가는 못하지.'),TC9('태어날 때부터 재능이 다른 학생들이 같은 기준으로 평가받는 건 불공평하잖니.'),M4('그래서 능력을 전부 똑같이 만들고 있는 거예요?'),
  TC9('그래.'),TC9('이제 누구도 다른 학생을 부러워할 필요가 없지.'),M4('그럼 열심히 공부한 학생은요?'),TC9('열심히 할 필요가 없는 세상이 더 좋은 세상이지.'),M4('학생들도 그렇게 생각해요?'),
  TC9('아직 어려서 잘 모르는 거란다.'),I4('말이 안 통하네.'),TC9('수업을 방해하면 안 되지.',1),TC9('너도 좀 배워야겠구나.',1));
 E.s5=1;save();try{sqBgm('boss');await sqPop('BOSS BATTLE','국어교사')}catch(e){}sqBgm(undefined);e9Free(W)}
/* 처치 → SCENE 06 → 원래 완주 보상 */
let E9SU=null,SCHCLR=null;
{const _c=schoolClear;SCHCLR=_c;schoolClear=function(u){const E=ep9();if(!(D&&D.th==='school'&&D.ep9&&E&&!E.dev))return _c(u);
 D.dlgLock=true;E9SU=u;const W=D;if(!E.tkill){E.tkill=1;sqCommit(sv=>sv.ep9&&sv.ep9.tkill)}setTimeout(()=>{if(D===W)W._e9s=1},700)}}
async function ep9s06(){const E=ep9();sqBgm('ep0calm');
 await epSay(NAR('전투에서 패배한 국어교사는 바닥에 주저앉는다.'),NAR('교사 주변에 수상한 마법 도구가 놓여 있다.'));e8Ov('img',QITEM.e9dev.img);await wait(700);
 await epW('님앙!! 저거임!!','저기서 계속 마력 나오고 있음!!');
 await epSay(M4('이건 뭐예요?'),TC9('정상화를 위한 도구란다.'),M4('신한테 받은 거예요?'),TC9('그래.'));e8Ov(null);
 await epSay(NAR('마법 도구를 회수한다.'),TC9('어차피 여기를 막아도 소용없어.'),M4('왜요?'),TC9('여기는 작은 실험에 불과하거든.'),TC9('곧 훨씬 많은 사람이 정상화될 거야.'),M4('어디서요?'),TC9('롯데월드.'),M4('……롯데월드요?'),TC9('새로운 사도님께서 준비하고 계시지.'));
 await epSay(NAR('머쉬가 사라진 뒤 신에게 새로운 사도가 생긴 것 같다.'));await epW('님앙!! 김순덕 후임 생긴듯함!!');await epSay(M4('일단 마스터님한테 가자.'));
 await epSay(NAR('마법 도구를 회수하자 학교 안에 흐르던 정상화의 마력이 점차 사라진다.'));
 S.qitems=S.qitems||{};S.qitems.e9dev=1;E.dev=1;E.devDay=S.day;E.st='DEV';await sqCommit(sv=>sv.ep9&&sv.ep9.dev&&sv.qitems&&sv.qitems.e9dev);
 await sqItemAcq({top:'QUEST ITEM',title:'퀘스트 아이템 획득',img:QITEM.e9dev.img,name:QITEM.e9dev.n,desc:QITEM.e9dev.d,saved:1});
 ep9Obj('길드마스터 도야에게 마법 도구 전달하기',SQARW.master);sqBgm(undefined)}
async function ep9SWin(W){W._e9s=0;ep9Keep(W,'teach');for(const u of W.units)if(u.side==='e')u.on=false;W.units=W.units.filter(u=>u.side==='a');W.warn=null;W.hz=[];e4Cine(1);
 for(let i=0;i<40&&$('#dlg');i++)await wait(100);await wait(600);await ep9s06();e4Cine(0);e8Ov(null);for(const s of ['#cutcap','#cutcg'])$(s)&&$(s).remove();
 if(D!==W)return;W.dlgLock=false;SCHCLR(E9SU||{})}

/* ---------- SCENE 07 : 마력의 전달 방식 (마스터실) ---------- */
async function ep9s07(){const E=ep9();sqBgm('ep0calm');dyPose('read');
 if(!E.gave){await epSay(ON(NAR('건대부고에서 확보한 마법 도구를 도야에게 전달한다.'),()=>{e8Ov('img',QITEM.e9dev.img);dyPose('offer')}));e8Ov(null);
  await epSay(DP('이걸로 학생들을 정상화하고 있었다고?','hold'),M4('네.'));
  await epSay(ON(NAR('도야는 마법 도구를 책상 위에 올려놓고 작은 마법진을 펼친다.'),()=>dy9Pose('orb')),NAR('세브란스병원에서 가져온 저주 연구 자료와 마법 도구에 남아 있는 마력을 비교한다.'));
  await epSay(D9('역시 같은 마력이네.','orb'),D9('이거 재밌다.','think'),M4('뭔데요?'),D9('신이 직접 마력을 보내고 있어.','orb'),D9('근데 마력을 받는 쪽에서는 신의 마력이 그대로 나오지 않아.','think'),
   M4('그게 무슨 말이에요?'),D9('받는 사람이나 장치에 맞게 마력이 변하는 거야.','book'),D9('그래야 다른 사람이 받아서 쓸 수 있거든.','book'),D9('머쉬도 아마 비슷한 방식으로 힘을 받았겠지.','think'));
  await epSay(ON(NAR('도야는 중앙대학교에서 가져온 자신의 과거 연구 자료를 펼쳐본다.'),()=>dy9Pose('book')),NAR('도야는 과거부터 외부 마력을 다른 구조로 변형하는 방법을 연구해 왔다.'),NAR('그러나 대량의 마력을 안정적으로 변형하고 전달하는 방법까지는 완성하지 못한 상태였다.'),
   NAR('건대부고에서 확보한 마법 도구는 신이 그 문제를 어떤 방식으로 해결했는지 보여주는 실제 사례이다.'),ON(NAR('잠시 후 도야가 만족스러운 표정을 짓는다.'),()=>dyPose('smile')));
  await epSay(DP('이거 잘하면 나도 써먹을 수 있겠는데.','smile'),M4('어디에요?'),DP('네 파워업.','talk'),M4('오.'),DP('내 마력을 네 마력에 맞게 바꿔서 전달하면 되겠어.','talk'),DP('근데 이건 규모가 너무 작아.','sigh'),DP('이 정도로는 큰 마력을 어떻게 전달하는지까지는 모르겠네.','sigh'));
  await epSay(NAR('국어교사가 말했던 롯데월드의 정상화 계획을 전한다.'),M4('그리고 새로운 사도가 롯데월드에 있대요.'),DP('벌써 새로 뽑았어?','shock'),DP('일 처리는 빠르네.','talk'));
  dyPose('serious');await wait(900);
  await epSay(DP('그럼 거기 있겠네.','serious'),M4('뭐가요?'),DP('더 큰 마력 전달 장치.','talk'),DP('사람이 그렇게 많이 모이는 곳에서 정상화를 하려면 이 정도로는 부족할 테니까.','talk'),DP('사도한테 힘을 줄 정도면 마력의 규모도 훨씬 클 거고.','serious'),
   M4('그걸 가져오면 파워업 해주실 수 있어요?'),DP('아마.','smile'),DP('신이 있는 곳도 알아낼 수 있을 것 같아.','serious'),
   NAR('마력의 전달 구조를 완전히 파악할 수 있다면 신의 마력이 흘러오는 경로도 역추적할 수 있다고 한다.'),DP('거기서 마력을 받아오는 장치를 찾아봐.','talk'),DP('가능하면 부수지 말고 가져와 줘.','raise'),M4('알겠어요.'));
  S.qitems=S.qitems||{};S.qitems.e9dev=0;E.gave=1;await sqCommit(sv=>sv.ep9&&sv.ep9.gave)}
 await epW('님앙!! 파워업 재료 구하러 가는 거임!!','롯데월드 ㄱㄱ!!');
 if(typeof lotteUnlock==='function')lotteUnlock();E.st='07';E.lUnlockDay=S.day;await sqCommit(sv=>sv.ep9&&sv.ep9.st==='07');
 await sqDark(.92,500);await sqItemAcq({top:'신규 지역 발견',title:'롯데월드',img:'assets/lotte/icon.jpg?v=1',name:'“퍼레이드 음악이 멈추지 않는 놀이공원.”',desc:'이동 수단 지하철 · 던전 규모 10층 · 정상화 저지',saved:1});await sqDark(0,400);
 ep9Obj('롯데월드의 정상화 저지 및 핵심 매개체 확보',EP2ARW);await sqCard('메인 퀘스트 EP.09','롯데월드','새로운 사도가 롯데월드에서 대규모 정상화를 준비하고 있다. 마력 전달 장치를 부수지 말고 가져오자.')}

/* SCENE 08 : 놀이공원 (롯데월드 1층) */
async function ep9s08(W){const E=ep9();e9Lock(W);await wait(1200);
 await epW('님앙!! 롯데월드 왔음!!','총 10층임!!');await epSay(M4('여기 놀러 온 건 아닌데.'));await epW('님앙 놀이기구 타고 가면 안 됨?');await epSay(M4('너 타봤자 손목에 붙어 있잖아.'));await epW('간접체험 가능함!!');
 await epSay(NAR('석촌호수 벚꽃길을 지나 롯데월드 안으로 향한다.'));E.s8=1;save();e9Free(W)}
/* SCENE 09 : 모두가 행복한 곳 (3층 실내 광장) */
async function ep9s09(W){const E=ep9();e9Lock(W);await wait(900);
 await cutCG(E9+'cg2.webp?v=1',{ms:900});
 await epSay(NAR('화려한 퍼레이드 음악이 흘러나오고 있다. 놀이공원 안의 사람들은 모두 웃고 있다.'),NAR('넘어진 사람도 웃고 있고, 서로 부딪힌 사람도 웃고 있다. 불편함이나 불만을 표현하는 사람이 없다.'),M4('여기 사람들 좀 이상하지 않아?'));
 await epW('다들 행복해 보임!!');await epSay(M4('아까부터 표정이 전부 똑같잖아.'));await epW('그러고 보니 좀 무서움.');await cutCGHide(600);
 await epSay(NAR('건대부고와 비슷한 마력이 느껴진다. 그러나 이번 정상화는 사람들의 능력이 아닌 감정을 건드리고 있다.'),I4('이번에는 감정을 건드리고 있는 건가.'));
 await epW('님앙!! 여기 마력 개많음!!','학교에서 감지됐던 거랑 비교도 안 됨!!');await epSay(M4('마스터님이 찾던 게 여기 있겠네.'));E.s9=1;save();e9Free(W)}
/* SCENE 10 : 축제의 인도자 (10층) */
async function ep9s10(W){const E=ep9();e9Lock(W);await wait(1000);sqBgm('');
 await cutCG(E9+'cg3.webp?v=1',{ms:900});
 await epSay(NAR('보스방은 화려한 퍼레이드 무대처럼 꾸며져 있다. 중앙의 거대한 마법진 한가운데에 신의 마력을 받는 핵심 매개체가 보인다.'));
 await epSay(RS9('어서 와!',1),RS9('너희도 축제를 즐기러 온 거야?',1),M4('혹시 신의 사도야?'),RS9('응!',2),RS9('얼마 전에 새로 임명받았어.',0),M4('김순덕 후임이구나.'),RS9('김순덕이 누구야?',7),M4('……아니야.'));
 await epSay(NAR('그녀는 신에게 받은 권능으로 놀이공원에 온 사람들을 행복하게 만들고 있다고 말한다.'),M4('여기 사람들한테 무슨 짓을 한 거야?'),RS9('슬픈 일도 없고, 화나는 일도 없고.',0),RS9('다른 사람이 부러울 일도 없게 해 줬어.',3),RS9('다들 행복해졌잖아.',2),
  M4('저 사람들이 정말 행복한지는 물어봤어?'),RS9('그럴 필요가 있어?',7),RS9('행복하게 만들어 줬는데?',4),M4('그냥 웃게 만든 거잖아.'),RS9('똑같은 거 아니야?',7),M4('아니.'));
 await epSay(NAR('그녀의 뒤에 설치된 거대한 마법진을 바라본다.'),M4('저것도 신한테 받은 거야?'),RS9('응!',1),RS9('내 힘만으로는 여기 있는 사람들을 전부 행복하게 만들 수 없으니까.',0),RS9('신께서 계속 힘을 보내주시고 있어.',5),
  NAR('저 마법진이 도야가 찾던 대규모 마력 전달 장치다.'),RS9('너도 행복하게 만들어 줄게.',3),M4('됐어.'),RS9('왜?',7),M4('필요 없으니까.'));
 await cutCGHide(600);E.s10=1;save();try{sqBgm('boss');await sqPop('BOSS BATTLE','로젤리아')}catch(e){}sqBgm(undefined);e9Free(W)}
/* 처치 → SCENE 11 → 원래 완주 보상 */
let E9LU=null,LTCLR=null;
{const _c=lotteClear;LTCLR=_c;lotteClear=function(u){const E=ep9();if(!(D&&D.th==='lotte'&&D.ep9&&E&&!E.core))return _c(u);
 D.dlgLock=true;E9LU=u;const W=D;if(!E.rkill){E.rkill=1;sqCommit(sv=>sv.ep9&&sv.ep9.rkill)}setTimeout(()=>{if(D===W)W._e9l=1},700)}}
async function ep9s11(){const E=ep9();sqBgm('');
 await epSay(NAR('전투에서 패배한 로젤리아는 바닥에 주저앉는다. 주변의 퍼레이드 음악이 멈춘다.'),RS9('왜……',12),RS9('다들 행복해질 수 있었는데.',14));
 await cutCG(E9+'cg4.webp?v=1',{ms:1100});
 if(D&&D.e9k)D.e9k.gone=performance.now()+2500;await epSay(NAR('그녀의 몸에서 마력 입자가 빠져나가기 시작한다.'),RS9('어?',6),RS9('잠깐만.',13),RS9('왜 힘이 사라지는 거야?',13),RS9('난 시키는 대로 했는데……',14));
 await epSay(NAR('머쉬가 사라지던 때의 모습이 떠오른다.'),MUR('힘이 사라지고 있어?'),I4('김순덕 때랑 똑같아.'));
 await epSay(NAR('빠져나온 마력이 거대한 마법진으로 흘러 들어가고, 중심의 핵심 매개체가 강하게 빛난다.'),NAR('신이 사도에게 주었던 마력을 원래의 연결을 따라 거둬 가고 있다.'),NAR('마력을 모두 빼앗긴 그녀는 빛의 입자로 변해 사라진다.'));
 await cutCGHide(900);await epSay(NAR('화려했던 보스방의 조명이 하나씩 꺼진다.'));
 await epW('님앙!! 저기 마법진도 꺼지고 있음!!','빨리 가져가야 할 듯함!!');
 e8Ov('img',QITEM.e9core.img);await wait(700);await epSay(NAR('마법진이 완전히 사라지기 전에 중심의 핵심 매개체를 회수한다.'),NAR('마법진이 멈추자 롯데월드에 흐르던 정상화의 마력이 사라지기 시작한다. 사람들의 얼굴에 원래의 감정과 표정이 돌아온다.'),
  NAR('매개체에는 신이 마력을 보내고 거둬 간 길과 마력을 바꾸는 구조의 흔적이 남아 있다.'));e8Ov(null);
 S.qitems=S.qitems||{};S.qitems.e9core=1;E.core=1;E.coreDay=S.day;E.st='CORE';await sqCommit(sv=>sv.ep9&&sv.ep9.core&&sv.qitems&&sv.qitems.e9core);
 await sqItemAcq({top:'QUEST ITEM',title:'퀘스트 아이템 획득',img:QITEM.e9core.img,name:QITEM.e9core.n,desc:QITEM.e9core.d,saved:1});
 ep9Obj('길드마스터 도야에게 핵심 매개체 전달하기',SQARW.master);sqBgm(undefined)}
async function ep9LWin(W){W._e9l=0;ep9Keep(W,'ros');for(const u of W.units)if(u.side==='e')u.on=false;W.units=W.units.filter(u=>u.side==='a');W.warn=null;W.hz=[];e4Cine(1);
 for(let i=0;i<40&&$('#dlg');i++)await wait(100);await wait(600);await ep9s11();e4Cine(0);e8Ov(null);for(const s of ['#cutcap','#cutcg'])$(s)&&$(s).remove();
 if(D!==W)return;W.dlgLock=false;LTCLR(E9LU||{})}
/* 쓰러진 보스를 장면 동안 그 자리에 남겨 그림 (국어교사 = 주저앉음, 로젤리아 = 쓰러짐) */
function ep9Keep(W,k){const b=W.units.find(u=>u.side==='e'&&EN[u.type]&&EN[u.type].boss)||W.units.find(u=>u.side==='e'&&u.big);const p=b?[b.x,b.y]:E9KP[W.th]||null;if(p)W.e9k={k,x:p[0],y:p[1],at:performance.now()}}
const E9KP={school:[24,10],lotte:[24,13]};
function ep9KDraw(x,T,now){if(!D||!D.e9k)return;const q=D.e9k,a=Math.min(1,(now-q.at)/400);
 if(q.k==='teach'){const im=GIMG(E9+'teacher.webp?v=1');if(!im.complete||!im.naturalWidth)return;const H=T*2.6;x.save();x.globalAlpha=a;x.drawImage(im,400,0,200,200,(q.x+1)*T-H/2,(q.y+1.6)*T-H,H,H);x.restore()}
 else{const im=GIMG('assets/lotte/boss/ros.webp?v=1');if(!im.complete||!im.naturalWidth)return;const fade=q.gone?Math.max(0,1-(now-q.gone)/1600):1;if(fade<=0)return;const fi=40+Math.min(3,Math.floor((now-q.at)/220));const H=T*2.7*1.75*ROSK;x.save();x.globalAlpha=a*fade;x.drawImage(im,fi*200,0,200,200,(q.x+1)*T-H/2,(q.y+1.6)*T-H*.96,H,H);x.restore()}}
{const _w=bossWorld;bossWorld=function(x,T){const r=_w.apply(this,arguments);try{ep9KDraw(x,T,performance.now())}catch(e){}return r}}
/* 마을에서 이어하기 : 처치 뒤 장면 도중에 끊겼을 때(원래 완주 보상과 같게) */
function e9Reward(key,first0,firstG,nextG,title,msg){const first=!S[key];S[key]=(S[key]||0)+1;const L=[];
 if(first){S.gold+=firstG;L.push(`첫 완주 보상: 골드 +${firstG}`);S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+5;L.push('회복약 5개');if(S.items.length<storeCap()){const it=mkWpn2();S.items.push(it);L.push(`전리품: ${it.name}`)}}
 else{S.gold+=nextG;L.push(`완주 보상: 골드 +${nextG}`)}save();cutEnd();clearRw(title,msg,L)}
async function ep9SResume(){e4Cut();await wait(300);await ep9s06();e8Ov(null);e9Reward('schoolClear',0,1600,320,'건대부고 완주!','빨간펜 선생님이 출석부를 덮자 교실 물건들이 제자리로 돌아갔어요.');await wait(300);for(let i=0;i<600&&modalOpen();i++)await wait(200)}
async function ep9LResume(){e4Cut();await wait(300);await ep9s11();e8Ov(null);e9Reward('lotteClear',0,2400,480,'롯데월드 완주!','퍼레이드 음악이 멈추고 놀이공원에 평소의 웃음소리가 돌아왔어요.');await wait(300);for(let i=0;i<600&&modalOpen();i++)await wait(200)}

/* ---------- SCENE 12 : 연구의 완성 · SCENE 13 : 비축해 온 마력 (마스터실) ---------- */
async function ep9s12(){const E=ep9();sqBgm('ep0calm');dyPose('read');
 if(!E.told12){
  await epSay(ON(NAR('롯데월드에서 확보한 핵심 매개체를 도야에게 전달한다.'),()=>{e8Ov('img',QITEM.e9core.img);dyPose('offer')}));e8Ov(null);
  await epSay(DP('오.','shock'),DP('이번 건 꽤 크네.','hold'),NAR('롯데월드에서 일어난 일과 새로운 사도가 사라진 일을 이야기한다.'),DP('이번에도 힘을 회수해 갔어?','serious'),M4('네. 김순덕 때랑 똑같았어요.'),M4('마법진 쪽으로 마력이 빠져나가더라고요.'),
   DP('그럼 연결이 양쪽으로 되어 있었나 보네.','talk'),M4('자기가 준 힘을 다시 가져갈 수도 있는 거예요?'),DP('그런 것 같아.','serious'),DP('필요 없어지면 바로 버리나 보네.','grave'),M4('자기 말대로 한 사람인데도요?'),DP('그러게.','sigh'));
  await cutCG(E9+'cg5.webp?v=1',{ms:900});
  await epSay(NAR('도야는 핵심 매개체를 책상 위에 올려놓는다. 세브란스병원의 저주 연구 자료, 중앙대학교의 과거 연구 자료, 건대부고의 정상화의 마법 도구, 롯데월드의 정상화의 핵심 매개체가 함께 놓여 있다.'),
   NAR('세브란스병원의 자료로 신의 마력이 대상에게 작용하는 방식을 확인한다.'),NAR('중앙대학교의 자료로 마력의 구조를 분석하고 변형하는 방법을 적용한다.'),NAR('건대부고의 마법 도구로 작은 규모의 마력 전달 구조를, 롯데월드의 매개체로 큰 마력을 안정적으로 바꿔 전달하는 구조를 확인한다.'),
   NAR('사도가 사라질 때 매개체에 남은 마력 회수 경로를 따라, 신이 있는 공간의 위치를 거슬러 찾는다.'),NAR('도야의 주변에 여러 개의 작은 마법진이 나타나고, 매개체에 남은 마력이 마법진을 따라 움직인다.'));
  await cutCGHide(700);dy9Pose('castB');await wait(1200);
  await epSay(ON(NAR('잠시 후 도야가 마법진을 거둔다.'),()=>dy9Pose('staff')),D9('찾았다.','staffT'),M4('신이 있는 곳이요?'),D9('응.','staff'),D9('그리고 파워업 하는 방법도.','staffT'),M4('둘 다요?'),
   D9('원리가 비슷하거든.','staff'),D9('마력이 어떻게 전달되는지 알았으니까.','staffT'),D9('어디서 오는지도 알 수 있고, 반대로 보내는 방법도 알 수 있지.','staff'),
   NAR('도야는 신이 사도에게 마력을 전하는 방식과 자신의 마력 변형 연구를 합쳐, 큰 마력을 다른 사람의 마력 구조에 맞게 바꿔 전하는 방법을 완성한다. 신의 영역 좌표는 따로 기록해 둔다.'),
   D9('이제 해줄 수 있겠네.','staffT'),M4('파워업이요?'),D9('응.','staff'));
  S.qitems=S.qitems||{};S.qitems.e9core=0;E.told12=1;E.coord=1;await sqCommit(sv=>sv.ep9&&sv.ep9.told12)}
 if(!E.told13){
  await epSay(NAR('도야는 연구 자료를 정리하고 자리에서 일어나 마스터실 가운데로 걸어간다.'),D9('신이 사도들한테 힘을 주잖아.','staff'),M4('네.'),D9('나도 비슷하게 해보려고.','staffT'),M4('저도 마스터님의 사도가 되는 거예요?'),D9('아니. 그냥 직원이지.','staffU'),M4('…….'));
  await epSay(NAR('도야는 오랜 시간 신의 감시를 피해 살아오면서 자신의 마력을 조금씩 모아 왔다. 한꺼번에 내보내면 신의 감시망에 들킬 수 있어 쓸 방법을 오랫동안 연구해 왔다.'),
   D9('예전부터 조금씩 모아둔 마력이 있어.','staff'),D9('그동안 쓸 방법이 마땅치 않았는데.','sigh'),D9('이제는 네 마력에 맞게 바꿔서 넘겨줄 수 있을 것 같아.','staffT'),M4('신한테 안 들키고요?'),
   D9('응.','staff'),D9('내 마력을 그대로 밖에 내보내는 게 아니니까.','staffT'),D9('네 마력으로 바꾼 다음에 전달하는 거야.','staff'),D9('신이 감지하더라도 내 마력이라고 알아보기는 어려울 거야.','staffT'),
   NAR('신이 사도에게 힘을 줄 때는 신과 사도 사이에 마력의 연결이 남아, 신은 언제든 그 힘을 거둬 갈 수 있다. 도야의 마법은 마력을 주인공의 마력 구조에 맞게 완전히 바꾼 뒤 넘겨주므로, 넘겨준 뒤에는 둘 사이에 아무 연결도 남지 않는다.'),
   M4('그럼 마스터님이 나중에 힘을 다시 가져갈 수도 있어요?'),D9('아니.','staff'),D9('한번 넘겨주면 네 거야.','staffT'),D9('다시 가져올 수도 없어.','staff'),M4('그렇게 많이 주셔도 괜찮아요?'),D9('쓰려고 모아둔 건데 뭐.','staffU'),
   M4('그렇게 강한 마력이 있으면 마스터님이 직접 싸우시는 게 낫지 않아요?'),D9('내가 직접 가면 신이 알아차릴 거야.','staff'),D9('길드까지 위험해질 수도 있고.','sigh'),D9('그러니까 네가 좀 다녀와.','staffT'),M4('역시 심부름이네요.'),D9('그렇지.','staffU'),D9('대신 이번에는 제대로 준비해 줄게.','staffT'));
  await epSay(ON(NAR('도야는 주인공에게 가까이 오라고 손짓한다.'),()=>dy9Pose('staffT')));
  E.told13=1;E.st='14';await sqCommit(sv=>sv.ep9&&sv.ep9.told13)}
 if(EP9H5)await ep9Promote();else ep9Obj('파워업 준비 중 · 길드마스터 도야',null)}
/* ---------- SCENE 14 : 파워업 · SCENE 15 : 마지막 심부름 ----------
   ★5 카일·리나 그림·도트·스킬이 아직 없음(2026-12-27 사용자: 나중에 보냄) → 여기서 멈춤. 들어오면 EP9H5=true 로 바꾸고 이 함수를 채운다. */
async function ep9Promote(){const E=ep9();if(!EP9H5){dyPose('stand');await epSay(DY('아직 연구 중이야. 좀만 기다려.'));
  ep9Obj('파워업 준비 중 · 길드마스터 도야',null);return}
 /* (★5 승급 연출 자리) */}

/* ---------- 마스터실 도야 (25-ep4.js t2Inner → ep5Door) ---------- */
{const _d=ep5Door;ep5Door=function(){const E=S.ep9,E8=S.ep8;
 if(E&&!E.done){if(E.st==='CALL'||E.st==='DEV'||E.st==='CORE'||E.st==='14')return ep9s02;return null}
 if(E8&&E8.done&&!E){if(ep9Ready())return null;return ep9Wait}
 return _d()}}

/* ---------- 감시 ---------- */
function ep9Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;
 if(!S.ep9){if(ep9Ready()&&SCREEN==='village'&&!D&&(T2.pan==='camp'||T2.pan==='plaza')&&sqFreeB()&&sqVil()&&!SQ.busy&&!CUT.on)sqRun(ep9s01);return}
 const E=S.ep9;if(E.done)return;
 if(SCREEN==='dungeon'&&D&&D.ep9&&(D.th==='school'||D.th==='lotte')){if(SQ.busy||CUT.on)return;
  if(D.th==='school'){if(D._e9s&&!modalOpen())return sqRun(()=>ep9SWin(D))}else if(D._e9l&&!modalOpen())return sqRun(()=>ep9LWin(D));
  if(D.busy||D.tq||D.dlgLock||$('#dlg')||modalOpen()||!D.lead)return;
  if(D.th==='school'){if(D.floor===1&&!E.s3)return sqRun(()=>ep9s03(D));if(D.floor===4&&!E.s4)return sqRun(()=>ep9s04(D));if(D.floor===8&&!E.s5&&!E.tkill)return sqRun(()=>ep9s05(D))}
  else{if(D.floor===1&&!E.s8)return sqRun(()=>ep9s08(D));if(D.floor===3&&!E.s9)return sqRun(()=>ep9s09(D));if(D.floor===10&&!E.s10&&!E.rkill)return sqRun(()=>ep9s10(D))}
  return}
 const pan=SCREEN==='village'?T2.pan:null;if(!pan||!sqFreeB())return;const vil=sqVil();
 if(E.obj&&!epCur()&&!CUT.arrow&&E.arw)CUT.arrow=E.arw;
 if(E.tkill&&!E.dev&&vil)return sqRun(ep9SResume);
 if(E.rkill&&!E.core&&vil)return sqRun(ep9LResume);
 }catch(e){console.error('ep9Poll',e)}}
setInterval(ep9Poll,600);
