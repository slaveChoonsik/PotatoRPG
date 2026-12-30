/* ===================== SUB QUEST #71 「폭주하는 정수리」 (2026-12-31 사용자 기획서·정수리 빛 시트) =====================
   개방: EP.02 완료 + 마법상점 누적 방문 5회(S.rec.msN — 다른 곳에서 mshop에 들어올 때 1, 이 기능 이후부터 셈).
   시작: 다른 장면이 없는 날 마을광장, 정수리가 계속 빛나는 공용 대머리(sqSpot, act g71) 말 걸기.
   S.sq.SQ_071 = {st AVAILABLE→FOLLOW→COMPLETED, pb 대머리 번호, got 수면안대 id}. FOLLOW 동안 대머리는 임시 동행(sqfOn 'f71', 파티·펫과 무관).
   대머리와 마법상점에 들어가면 SCENE 02·03 자동(다른 마법상점 장면이 먼저). 대사는 기획서 원문 그대로, 행동 묘사는 NAR.
   빛: 공용 정수리 빛 headGlow(id,모드) — 모드 on(계속 빛남) · fade(약해지다 꺼짐) · burst(다시 번쩍) · off. 그림 assets/sq/sq71/glow.webp(256칸 8개: 0~3 계속 빛 · 4~5 약한 빛 · 6~7 번쩍),
   tools/sq7174/cut.py. 수면안대 그림 mask.png(사용자 그림은 남색 — 기획서의 연보라와 다름). 능력치는 같은 등급 투구 기본값(임시). */
const sq71=()=>sqQ('SQ_071'),SQ71T='폭주하는 정수리',S71A='assets/sq/sq71/',S71G=S71A+'glow.webp?v=1';SQIDS.push('SQ_071');
/* ---------- 마법상점 방문 횟수 ---------- */
{let pan0=null;setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.roster||typeof T2==='undefined')return;const pan=SCREEN==='village'&&!D?T2.pan:null;
 if(pan!==pan0){if(pan==='mshop'&&pan0&&pan0!=='mshop'){S.rec=S.rec||{};S.rec.msN=(S.rec.msN|0)+1;save()}pan0=pan}}catch(e){}},300)}
/* ---------- 정수리 빛(여러 퀘스트가 같이 씀: #71 대머리 · #72 의사맨 반짝) ---------- */
const HGLOW={};   /* id → {m:'on'|'fade'|'burst', t0} */
function headGlow(id,m){if(!m||m==='off'){delete HGLOW[id];return}HGLOW[id]={m,t0:performance.now()}}
{const _d=t2Draw;t2Draw=function(){const r0=_d.apply(this,arguments);try{const ids=Object.keys(HGLOW);if(ids.length){const cv=$('#town2'),x=cv&&cv.getContext('2d'),r=t2Rect(),P=T2P[T2.pan],im=GIMG(S71G);
  if(x&&r&&P&&im.complete&&im.naturalWidth){const chH=r.h*(P.cs||.07)*1.6*102/120,now=performance.now();x.save();/* 밝은 바닥에서 lighter는 빛이 묻혀서 보통 겹치기 + 아래에 은은한 lighter 한 번 */
   for(const id of ids){const a=CUT.acts[id],g=HGLOW[id];if(!a||(a.pan&&a.pan!==T2.pan)||a.alpha===0)continue;const E=EPA[a.k],hh=(g.top!=null?g.top:(E&&E.hd)||.9),cx=r.ox+a.x*r.w+(a.flip?-1:1)*chH*((E&&E.hx)||0),cy=r.oy+a.y*r.h-chH*hh,e=now-g.t0;
    let fr,al=1,sc=1;
    if(g.m==='on'){const L=[0,1,0,3],k=Math.floor(e/220)%4;fr=L[k];al=.78+.22*Math.sin(e/300)}
    else if(g.m==='fade'){const u=Math.min(1,e/2600);fr=u<.45?0:u<.75?4:5;al=1-u*u;sc=1-.25*u;if(u>=1){delete HGLOW[id];continue}}
    else{/* burst: 번쩍 → 계속 빛 */if(e<900){fr=e<300?6:e<600?7:2;sc=1.35-.1*Math.min(1,e/900)}else{const L=[0,1,0,3],k=Math.floor(e/220)%4;fr=L[k];al=.85+.15*Math.sin(e/300)}}
    const w=chH*1.45*sc*(g.sz||1),A=Math.max(0,Math.min(1,al*(a.alpha==null?1:a.alpha)));{const R=chH*.5*sc*(g.sz||1),G=x.createRadialGradient(cx,cy,0,cx,cy,R);G.addColorStop(0,'rgba(255,236,150,.85)');G.addColorStop(.45,'rgba(255,205,80,.45)');G.addColorStop(1,'rgba(255,190,60,0)');x.globalCompositeOperation='source-over';x.globalAlpha=A;x.fillStyle=G;x.beginPath();x.arc(cx,cy,R,0,7);x.fill()}x.globalAlpha=A;x.drawImage(im,fr*256,0,256,256,cx-w/2,cy-w*.6,w,w);x.globalCompositeOperation='lighter';x.globalAlpha=A*.8;x.drawImage(im,fr*256,0,256,256,cx-w/2,cy-w*.6,w,w)}
   x.restore()}}}catch(e){}return r0}}
/* ---------- 그림·대사 ---------- */
const B71=(t,e=0)=>{const Q=sq71();return PBF(Q&&Q.pb!=null?Q.pb:0,t,e)};
const S71P=()=>cutSnap(T2P.plaza,.445,.805);
const SQ71ARW={plaza:t3Door('alchemy'),v3:1};
const SQ71C=sqSpot({id:'SQ_071',act:'g71',sheet:Q=>'pb'+pbPick(Q),pan:'plaza',pos:S71P,nm:'빛나는 대머리',
 open:()=>!!(S.ep2&&S.ep2.done)&&(S.rec&&S.rec.msN|0)>=5,here:Q=>Q.st==='AVAILABLE',talk:Q=>sq71a(Q)});
/* 광장에 서 있는 동안도 정수리가 계속 빛남 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq)return;const Q=S.sq.SQ_071;
 if(CUT.acts.g71&&Q&&!Q.done){if(!HGLOW.g71)headGlow('g71','on')}else if(HGLOW.g71&&!CUT.acts.g71)headGlow('g71');
 if(!Q||Q.done||Q.st!=='FOLLOW'){if(HGLOW.f71&&!SQ.busy&&!CUT.on&&!CUT.acts.f71)headGlow('f71');return}
 /* 동행 복구(다시 켰을 때·던전 다녀온 뒤) */
 if(SCREEN==='village'&&!D&&!CUT.on&&!SQ.busy){if(!CUT.acts.f71||!SQF.ids.includes('f71'))sqfOn([['f71','pb'+pbPick(Q)]]);if(!HGLOW.f71)headGlow('f71','on');if(!Q.obj)sqObjOf('SQ_071','대머리와 함께 마법상점 방문하기',SQ71ARW)}
 /* 마법상점에 같이 들어오면 SCENE 02 (다른 마법상점 장면이 먼저) */
 if(SCREEN==='village'&&T2.pan==='mshop'&&!CUT.on&&!SQ.busy&&sqFreeB()&&!mainOn()&&!(typeof s61MsBusy==='function'&&s61MsBusy())&&!(S.ep3&&S.ep3.st==='12'))sqRun(sq71b)}catch(e){}},500);
/* ---------- SCENE 01 꺼지지 않는 빛 ---------- */
async function sq71a(Q){spotCut(SQ71C);T2.goal=null;await imgReady(EPA['pb'+pbPick(Q)].im,3000);await imgReady(S71G,2000);headGlow('g71','on');await spotGo(SQ71C);sqBgm('ep0silly');
 try{await epSay(B71('반갑대머리.',1),B71('님 큰일났음.',2));
  await sqCard('SUB QUEST #71',SQ71T,'서브퀘스트 발생!');
  await epSay(ME('왜요?'),B71('번쩍이 안꺼짐.',3));
  await epSay(NAR('주인공은 대머리의 정수리를 바라본다.'));HGLOW.g71.sz=1.25;
  await epSay(NAR('대머리의 정수리에서는 강한 황금빛이 계속 뿜어져 나오고 있다.'));
  await epSay(ME('어쩌다가 그렇게 됐어요?'),B71('어제 번쩍 연습하다가 이렇게됐음.'),B71('눈감아도 밝아서 잠을 못잠.',3),ME('얼마나 연습하신 거예요?'),B71('한 500번 했음.'),ME('…….'),B71('지나가는 대머리들이 자꾸 저보고 공명하자고함.',3),ME('마법상점에 가보셨어요?'),B71('같이가주셈. 앞이 잘안보임.'),ME('알겠어요.'),B71('감사감사.',1));
  /* 수락 → 임시 동행 */
  const a=CUT.acts.g71,px=a?a.x:T2.x,py=a?a.y:T2.y;delete CUT.acts.g71;headGlow('g71');Q.st='FOLLOW';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_071&&sv.sq.SQ_071.st==='FOLLOW');
  sqfOn([['f71','pb'+pbPick(Q),px,py]]);headGlow('f71','on');
  await sqCard('SUB QUEST #71','퀘스트 갱신','대머리와 함께 마법상점 방문하기');sqObjOf('SQ_071','대머리와 함께 마법상점 방문하기',SQ71ARW)}
 catch(e){console.error('sq71',e)}
 finally{epClear();sqBgm(undefined);T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}}}
/* ---------- SCENE 02 정수리 치료 · SCENE 03 빛나는 인생 ---------- */
async function sq71b(){const Q=sq71();if(!Q||Q.done||Q.st!=='FOLLOW')return;const k=pbPick(Q);await imgReady(EPA['pb'+k].im,3000);await imgReady(S71A+'mask.png?v=1',2000);
 sqfOff();e4Cut();T2.goal=null;Q.obj=null;
 /* 카운터 앞(.5,.47)에 대머리, 그 왼쪽 뒤에 주인공 */
 const b=cutSnap(T2P.mshop,.53,.52),m=cutSnap(T2P.mshop,.44,.55);const a=cutAct('f71','pb'+k,T2.x+.03,T2.y,'idle',{free:1});headGlow('f71','on');HGLOW.f71.sz=1.25;
 cutWalk('f71',b[0],b[1],{spd:.2});if(Math.hypot((T2.x-m[0])*1.33,T2.y-m[1])>.02)await cutWalk('me',m[0],m[1],{spd:.2});await wait(400);cutFace('me',3);cutFace('f71',0);a.flip=0;sqBgm('ep0silly');
 try{if(!Q.got){
  await epSay(NAR('마법상점 주인은 밝게 빛나는 대머리를 바라본다.'));
  await epSay(E3MS('……뭘 어떻게 하면 이렇게 되는 거야?'),B71('번쩍하다가 재채기했음.'),E3MS('그걸 왜 그렇게까지 연습하는데?'),B71('더 강력한 번쩍을 하고싶었음.',1),E3MS('하여간 별 이상한 녀석들이 다 있네.'));
  await epSay(NAR('마법상점 주인은 대머리에게 가까이 다가간다.'));
  await epSay(E3MS('잠깐 가만히 있어 봐.'));
  await epSay(NAR('마법상점 주인이 대머리의 정수리 위에 손을 올리고 마법을 시전한다.'));
  /* 작은 마법진·빛 입자(#49 반짝임 그림 재사용) → 빛이 점차 약해지다 꺼짐 */
  SQ49.any=1;SQ49.ids=['f71'];try{SFX.play('genesis')}catch(e){}for(const f of [8,9,10,11]){SQ49.fx={star:[f,.9]};await wait(200)}SQ49.fx=null;SQ49.any=0;
  headGlow('f71','fade');await wait(2700);headGlow('f71');
  await epSay(B71('오.',2),B71('드디어 어두워졌음!!!!!',1),ME('다행이네요.'),E3MS('됐어. 당분간 이상한 짓 하지 마.'),B71('오 감사감사.',1));
  await epSay(NAR('잠시 후 대머리가 자신의 정수리를 만져본다.'));
  await epSay(B71('정상작동하는지 확인해보겠음.'),ME('잠깐만요.'));
  sqBig('번쩍!!!!!!!!',1100);headGlow('f71','burst');HGLOW.f71.sz=1.3;try{SFX.play('genesis')}catch(e){}
  await epSay(B71('번쩍!!!!!!!!',1));
  await epSay(NAR('대머리의 정수리에서 다시 강력한 황금빛이 뿜어져 나온다.'));
  await epSay(B71('아.',2),ME('…….'),E3MS('나가.'));
  /* SCENE 03 */
  await epSay(NAR('대머리는 다시 밝게 빛나는 자신의 정수리를 만져본다.'));
  await epSay(B71('아무래도 이렇게 살아야될듯.',3),ME('그냥 번쩍을 안 하면 되잖아요.'),B71('그건 대머리로서 있을수없는일임.',4),ME('…….'),B71('아 맞다. 님 이거 가지셈.'));
  await epSay(NAR('대머리는 주인공에게 수면안대를 건넨다.'));
  const it=sqGear('helm','수면안대',S71A+'mask.png?v=1',2);Q.got=it.id;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_071&&sv.sq.SQ_071.got);
  await sqItemAcq({top:'NEW EQUIPMENT',title:'3성 방어구 〈수면안대〉 획득!',name:'수면안대',img:S71A+'mask.png?v=1',desc:'아무리 밝은 곳에서도 편안하게 잠들 수 있도록 만들어진 수면안대. 자신의 정수리에서 발생하는 빛까지 막아주지는 못한다.',eq:1,saved:1})}
  if(!HGLOW.f71)headGlow('f71','on');
  await epSay(ME('본인이 쓰셔야 하는 거 아니에요?'),B71('써도 밝음.'),ME('…….'),B71('이제 야간 경비원으로 취직해야겠음.',1),B71('조명값 절약가능함.'),B71('아무튼 감사했음. 수고하셈.',1));
  await epSay(NAR('대머리는 정수리가 환하게 빛나는 상태로 마법상점 밖으로 걸어 나간 뒤 사라진다.'));await spotExit('f71');headGlow('f71');
  await epSay(E3MS('다음부터 저런 손님은 데려오지 마.'),ME('죄송합니다…….'))}
 catch(e){console.error('sq71b',e)}
 finally{headGlow('f71');delete CUT.acts.f71;SQ49.fx=null;SQ49.any=0}
 await spotEnd(SQ71C,'71',SQ71T,`<span>획득 보상</span><p><img src="${S71A}mask.png?v=1" alt="">3성 방어구 〈수면안대〉</p>`)}
QLOG.push({id:'SQ_071',no:'71',t:SQ71T,ic:'assets/npc/pb/f0_0.png?v=1',im:S71A+'mask.png?v=1',fit:1,d:'번쩍 연습을 500번 하다 정수리 빛이 꺼지지 않게 된 대머리를 마법상점에 데려갔다. 주인의 마법으로 빛이 꺼졌지만, 대머리는 확인한다며 바로 다시 번쩍했다. 빛나는 채로 살기로 한 대머리는 수면안대를 주고 떠났다.',r:()=>['3성 방어구 〈수면안대〉']});
Object.assign(QLH,{SQ_071:[[],'마법상점에 자주 들른 뒤 마을광장에서 정수리가 빛나는 대머리를 찾아보세요']});
