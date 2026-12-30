/* ===================== SUB QUEST #59 「한밤중의 번쩍임」 (2026-12-30 사용자 기획서·밤바다 CG·빛기둥 시트·대머리 시트) =====================
   개방: EP.04 완료 + 인게임 20일 지남(S.day>20). 시작: 길드 2층 사무실 신입사원 대머리에게 말 걸기(! 표시, sqFree일 때만 — 다른 사무실 장면이 먼저).
   S.sq.SQ_059.st  AVAILABLE → GO(몽환의 바다 해금·조사) → REPORT(최상층 대화 끝 met) → COMPLETED. s1 = 1층 장면 봄, gold = 출장비 500 1회.
   몽환의 바다(28zm-sea.js) 최상층:
   - 스토리 탐사(D.sq59 = GO이고 met 전): 왕좌 계단 앞 대머리(SEANPC = [29,12], 그리드 여백 +3) 정수리에서 빛기둥(assets/sq/sq59/pillar.webp 8장) → 도착하면 장면 → 대화 끝나면 met 저장 → 완주.
   - 그 밖(재탐사, 퀘스트 없이 연 경우): NPC 없음, 최상층 도착 10초 뒤 자동 완주(D.seaT0, 이동 가능, 입장마다 한 번 — seaClear의 D.seaDone).
   대사는 기획서 원문 그대로. 그림 tools/sq59/cut.py · tools/sea/npccut.py. */
const sq59=()=>sqQ('SQ_059'),SQ59T='한밤중의 번쩍임';SQIDS.push('SQ_059');
const SQ59ARW={go:{plaza:t3Door('cave'),ghq1:[.42,.92],ghq2:[.78,.92],ghq3:[.42,.92],v3:1},office:{plaza:t3Door('guild'),ghq1:[.79,.30],ghq3:[.79,.31],ghq2:[.30,.64],v3:1}};
const sq59Story=()=>{const Q=sq59();return !!(Q&&Q.st==='GO'&&!Q.met)};
const SEANPC=[29,12],SEAQ={ws:'assets/sea/npc/walk.webp?v=1',S:120,lf:1,wf:{i:[0,0,0,0,0,0,4,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[1],a:[0]}};
/* 대머리 얼굴: 0 기본 · 1 웃음 · 2 곤란 · 3 놀람 · 4 찡그림 · 5 눈감고 웃음 */
const B59=(t,e=0)=>({n:'대머리',f:'assets/sea/npc/f'+e+'.png?v=1',t});
/* ---------- 신입사원 대머리 배우(2층 상주가 없으면 잠깐 세움) ---------- */
function sq59Rk(){if(CUT.acts.rookN)return 'rookN';if(!CUT.acts.rk59)cutAct('rk59','rookie',.30,.64,'idle',{free:1});return 'rk59'}
async function sq59Office(){e4Cut();T2.goal=null;await imgReady(EPA.rookie.im,3000);const r=sq59Rk();const a=CUT.acts[r];if(a)a.mark=0;cutFace(r,3);cutFace('me',1);return r}
/* ---------- SCENE 01 : 수상한 민원 ---------- */
async function sq59a(){const Q=sq59();Q.st='STARTED';save();try{await sq59Office();sqBgm('ep0calm');
 await epSay(SRK('님 민원 들어왔음.'));
 await sqCard('SUB QUEST #59',SQ59T,'서브퀘스트 발생!');
 await epSay(ME('무슨 민원이요?'),SRK('몽환의 바다에서 밤마다 정체불명의 빛줄기가 솟아오른다고함.'),SRK('주변 주민들이 밝아서 잠을 못자겠다고함.',3),ME('위험한 현상인가요?'),SRK('아직 모르겠음.'),SRK('직접 가서 확인좀 해주셈.',1),ME('알겠어요.'));
 seaUnlock();Object.assign(Q,{st:'GO',unl:1});save();
 await epUnlock('몽환의 바다','신규 던전 해금!','assets/sea/icon.jpg?v=1',{noFan:1});
 sqObjOf('SQ_059','몽환의 바다에서 빛줄기의 원인 조사하기',SQ59ARW.go);await sqCommit(sv=>sv.sq&&sv.sq.SQ_059&&sv.sq.SQ_059.unl)}
 finally{delete CUT.acts.rk59;epClear();sqBgm(undefined);cutEnd();try{render()}catch(e){}}}
/* ---------- SCENE 04 : 민원 해결 ---------- */
async function sq59d(){const Q=sq59();try{await sq59Office();sqBgm('ep0silly');
 if(!Q.gold){await epSay(SRK('어케됐음?'),ME('그냥 대머리가 번쩍이는 거였어요.'),SRK('아 그럼 별일 아니었음.'),ME('밤에는 안 한다고 했어요.'),SRK('오 민원 해결완료임.',1),SRK('수고하셨음. 출장비 드림.',1));
  S.gold=(S.gold||0)+500;Q.gold=1;save();try{SFX.play('coin')}catch(e){}sqPop('500G 획득!','','#ffd84a');await sqCommit(sv=>sv.sq&&sv.sq.SQ_059&&sv.sq.SQ_059.gold);await wait(1200)}
 await cutFade(1,600);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});sqObjOf('SQ_059',null,null);await sqCommit(sv=>sv.sq&&sv.sq.SQ_059&&sv.sq.SQ_059.done)}
 finally{delete CUT.acts.rk59;epClear();sqBgm(undefined);cutEnd();try{render()}catch(e){}}
 await sqDone('59',SQ59T,'<span>획득 보상</span><p>🌊 몽환의 바다 영구 해금</p><p>💰 500 골드</p>');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}
/* 개방 · 사무실 신입사원 ! 표시 · 목표 다시 띄우기 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq)return;let Q=S.sq.SQ_059;
 if(!Q){if(!(S.ep4&&S.ep4.done)||(S.day|0)<=20)return;Q=S.sq.SQ_059={st:'AVAILABLE',openDay:S.day};save()}
 if(Q.done||SCREEN!=='village'||CUT.on)return;
 const want=(Q.st==='AVAILABLE'||Q.st==='STARTED'||Q.st==='REPORT')&&T2.pan==='ghq2'&&sqFreeB();
 if(want){if(!CUT.acts.rookN&&!CUT.acts.rk59)sq59Rk();const a=CUT.acts.rookN||CUT.acts.rk59;if(a)a.mark=1}else if(CUT.acts.rk59&&!SQ.busy)delete CUT.acts.rk59;
 if(!Q.obj){if(Q.st==='GO')sqObjOf('SQ_059',Q.met?'신입사원 대머리에게 조사 결과 보고하기':'몽환의 바다 최상층에 도달하기',Q.met?SQ59ARW.office:SQ59ARW.go);else if(Q.st==='REPORT')sqObjOf('SQ_059','신입사원 대머리에게 조사 결과 보고하기',SQ59ARW.office)}}catch(e){}},700);
{const _h=t2H;t2H=P=>{let L=_h(P);const Q=S&&S.sq&&S.sq.SQ_059,a=CUT.acts.rk59;if(a&&Q&&!Q.done&&T2.pan==='ghq2'&&P===T2P.ghq2)L=L.concat([{id:'sq59rk',n:'신입사원 대머리 · 대화',r:[a.x-.03,a.y-.09,a.x+.03,a.y],door:[a.x,a.y+.025]}]);return L}}
{const _i=t2Inner;t2Inner=o=>{const Q=S&&S.sq&&S.sq.SQ_059;if(o&&(o.id==='sqrook'||o.id==='sq59rk')&&Q&&!Q.done&&sqFree()&&!SQ.busy){
  if(Q.st==='AVAILABLE'||Q.st==='STARTED'){sqRun(sq59a);return true}if(Q.st==='REPORT'){sqRun(sq59d);return true}}return _i(o)}}
/* ---------- 몽환의 바다: 스토리 탐사 표시 ---------- */
{const _s=startSea;startSea=function(){const r=_s.apply(this,arguments);try{if(D&&D.th==='sea'&&sq59Story()){D.sq59=1;sqObjOf('SQ_059','몽환의 바다 최상층에 도달하기',null)}}catch(e){}return r}}
/* 최상층 칸: 스토리 탐사면 대머리 자리를 못 지나감 */
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{if(D&&D.th==='sea'&&D.floor===10){if(D.sq59&&D.g&&D.g[SEANPC[1]])D.g[SEANPC[1]][SEANPC[0]]=4;D.seaT0=0}}catch(e){console.error(e)}return r}}
/* 그리기: 대머리 + 정수리 빛기둥 (D.p59 = {t0 솟은 시각, off 거둔 시각}) */
{const _w=bossWorld;bossWorld=function(x,T){const r=_w.apply(this,arguments);try{if(D&&D.th==='sea'&&D.floor===10&&D.sq59&&!D.b59gone){const now=performance.now(),L=D.lead;
  const f=D.b59f!=null?D.b59f:L?(L.y<SEANPC[1]-1?0:Math.abs(L.x-SEANPC[0])>Math.abs(L.y-SEANPC[1])?(L.x<SEANPC[0]?3:1):2):2;
  walkDraw(x,{id:'b59',face:f,side:'a'},SEAQ,SEANPC[0],SEANPC[1],T,now);
  const P=D.p59,im=GIMG('assets/sq/sq59/pillar.webp?v=1');if(P&&im.complete&&im.naturalWidth){let fr,a=1;const e=now-P.t0;
   if(P.off){const k=(now-P.off)/700;if(k>=1){D.p59=null;return r}fr=6+Math.min(1,Math.floor(k*2));a=1-k*.6}else fr=e<1100?Math.min(5,Math.floor(e/1100*6)):3+Math.floor(e/140)%3;
   const h=T*8.5,w=h*240/440,cx=SEANPC[0]*T+16,base=SEANPC[1]*T+T-40;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=a;x.drawImage(im,fr*240,0,240,440,cx-w/2,base-h,w,h);x.restore()}}}catch(e){}return r}}
/* ---------- SCENE 02 : 몽환의 바다 1층 ---------- */
async function sq59b(W){const Q=sq59();W.dlgLock=true;try{await cutCG('assets/sq/sq59/cg.webp?v=1',{ms:800});
 await epSay(NAR('주변에는 신비로운 푸른빛과 몽환적인 풍경이 펼쳐져 있다.'),NAR('저 멀리 거대한 황금빛 빛줄기가 하늘을 향해 솟아오른다.'),ME('저게 민원의 원인인가…….'));
 await cutCGHide(600);Q.s1=1;save()}finally{W.dlgLock=false}}
/* ---------- SCENE 03 : 빛줄기의 정체 ---------- */
async function sq59c(W){const Q=sq59();W.dlgLock=true;W.s59c=1;const L=W.lead;
 /* 카메라가 대머리를 비추도록 파티를 대머리 앞(아래 3칸)으로 */
 try{if(L){const P=[[SEANPC[0],SEANPC[1]+3],[SEANPC[0],SEANPC[1]+4],[SEANPC[0]-1,SEANPC[1]+3]].find(([x,y])=>W.g[y]&&W.g[y][x]===0&&!W.units.some(u=>u!==L&&u.x===x&&u.y===y));if(P){L.x=P[0];L.y=P[1];try{syncLead(false)}catch(e){}}L.face=0;try{render()}catch(e){}}
  W.b59f=2;if(!W.p59)W.p59={t0:performance.now()};await wait(900);
  await epSay(NAR('일반적인 던전과 달리 보스 몬스터는 등장하지 않는다.'),NAR('대신 바다를 바라보고 있는 대머리 한 명이 서 있다.'),NAR('대머리의 정수리에서 거대한 황금빛 빛줄기가 하늘을 향해 솟아오른다.'));
  try{SFX.play('holy')}catch(e){}await epSay(B59('번쩍!!!!!!!!',5),ME('설마 이거였어?'));
  await epSay(NAR('대머리는 주인공을 발견하고 정수리의 빛을 거둔다.'));if(W.p59)W.p59.off=performance.now();if(L)W.b59f=null;await wait(800);
  await epSay(B59('반갑대머리.',1),ME('혹시 밤마다 여기서 번쩍이세요?'),B59('ㅇㅇ 취미임.'),ME('주변 사람들이 잠을 못 잔다고 민원이 들어왔어요.'),ME('한밤중에는 번쩍이지 말아 주세요.'),B59('ㅇㅋ임.',1));
  await epSay(NAR('잠시 침묵이 흐른다.'));await wait(600);
  await epSay(ME('……그게 끝이에요?'),B59('그럼 낮에 번쩍이겠음.',5),ME('감사합니다…….'),B59('좋은하루되셈.',1));
  await epSay(NAR('주인공은 예상보다 너무 쉽게 문제가 해결된 것에 허탈함을 느낀다.'),IN('이걸 확인하러 여기까지 올라온 건가…….'));
  Object.assign(Q,{met:1,st:'REPORT',obj:null,arw:null});save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_059&&sv.sq.SQ_059.met)}
 finally{if(D===W){W.dlgLock=false;seaClear()}}}
/* 감시: 1층 장면 · 최상층 장면 · 재탐사 10초 자동 완주 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||SCREEN!=='dungeon'||!D||D.th!=='sea'||D.seaDone)return;if(SQ.busy||CUT.on||D.busy||D.tq||D.dlgLock||modalOpen()||!D.lead)return;const Q=sq59();
 if(D.sq59&&Q&&!Q.met){if(D.floor===1&&!Q.s1)return sqRun(()=>sq59b(D));
  if(D.floor===10&&!D.s59c){if(!D.p59)D.p59={t0:performance.now()};if(!D.a59){D.a59=performance.now();return}if(performance.now()-D.a59>1200)sqRun(()=>sq59c(D))}return}
 if(D.floor===10){if(!D.seaT0){D.seaT0=performance.now();return}if(performance.now()-D.seaT0>=10000)seaClear()}}catch(e){console.error('sq59Poll',e)}},300);
QLOG.push({id:'SQ_059',no:'59',t:SQ59T,ic:'assets/sea/npc/f1.png?v=1',im:'assets/sea/npc/full.png?v=1',fit:1,d:'몽환의 바다에서 밤마다 거대한 빛줄기가 솟아올라 주민들이 잠을 못 잔다는 민원이 들어왔다. 최상층에서 만난 빛줄기의 정체는 한밤중에 정수리를 번쩍이는 것이 취미인 대머리였고, 부탁하자 흔쾌히 낮에 번쩍이겠다고 했다.',r:()=>['몽환의 바다 해금','500 골드']});
Object.assign(QLH,{SQ_059:[['ep4'],'20일이 지난 뒤 길드 2층 사무실의 신입사원 대머리에게 말을 걸어 보세요']});
