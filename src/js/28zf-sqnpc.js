/* ===================== 서브퀘 #39·#40·#42·#43·#47 — 장소에 서 있는 대머리에게 말 걸기 (2026-12-30 사용자 기획서) =====================
   공용 장치 sqSpot(c): 개방되면 그 장소에 들어온 지 2초 동안 다른 장면이 없을 때 NPC(! 표시)가 나타나고, 말을 걸면 c.talk.
   그날 그 장소에서 다른 퀘스트 장면이 돌았으면(S.sqBlk[id]=그날) 그날은 나오지 않음 = 기획서의 「다른 이벤트가 있으면 다음 날로」.
   그림: #39 assets/sq/sq39(대머리 전신 8·얼굴 4) · #40 assets/sq/sq40 · 공용 대머리 6명 assets/npc/pb(tools/pbaldcut.py) —
   「기존 대머리」를 쓰라는 퀘스트(#42·#47)는 공용 대머리 6명 중 한 명을 무작위로 골라 저장(Q.pb, 2026-12-30 사용자 「랜덤으로 나오게」). */
/* ---------- 그림 ---------- */
EPA.b39={im:'assets/sq/sq39/bald.webp?v=1',cw:200,ch:200,ref:172,foot:6,runR:1,F:{idle:[0],stand:[0],front:[0],side:[1],back:[2],sad:[3],bend:[4],squat:[5],talk:[6],scratch:[7],run:[1],fw:[0],bw:[2]}};
EPA.b40={im:'assets/sq/sq40/bald.webp?v=1',cw:200,ch:200,ref:172,foot:6,runR:1,F:{idle:[0],stand:[0],front:[0],side:[1],back:[2],wave:[3],point:[4],spill:[5],shrug:[6],run:[7],fw:[0],bw:[2]}};
for(let k=0;k<6;k++){EPA['pb'+k]={im:'assets/npc/pb/b'+k+'.webp?v=1',cw:200,ch:200,ref:172,foot:6,runR:1,F:{idle:[0],stand:[0],front:[0],back:[1],side:[2],run:[2],fw:[0],bw:[1]}};WALKERS['pb'+k]=1}
WALKERS.b39=WALKERS.b40=1;
const B39=(t,i=0)=>({n:'대머리',f:'assets/sq/sq39/f'+i+'.png?v=1',t}),B40=(t,i=0)=>({n:'대머리',f:'assets/sq/sq40/f'+i+'.png?v=1',t});
/* 공용 대머리 얼굴: 0 기본 · 1 웃음 · 2 놀람 · 3 슬픔 · 4 화남 */
const PBF=(k,t,e=0,n='대머리')=>({n,f:'assets/npc/pb/f'+k+'_'+e+'.png?v=1',t});
const pbPick=Q=>{if(Q.pb==null){Q.pb=Math.floor(Math.random()*6);save()}return Q.pb};
SQIDS.push('SQ_039','SQ_040','SQ_042','SQ_043','SQ_047');

/* ---------- 공용 장치 ---------- */
const SQSPOT=[];
function sqSpot(c){SQSPOT.push(Object.assign({t:0,pan0:null,run:0},c));return c}
const spotQ=c=>{S.sq=S.sq||{};return S.sq[c.id]};
function spotNpc(c,Q){const p=c.pos(Q);const a=cutAct(c.act,c.sheet(Q),p[0],p[1],c.anim||'idle',{ms:700,free:1,mark:1});if(c.flip)a.flip=1;return a}
/* 장면 시작: e4Cut이 배우를 다 지우므로 그 NPC는 남겨 둠 */
function spotCut(c){const k=CUT.acts[c.act];e4Cut();if(k)CUT.acts[c.act]=k;else spotNpc(c,spotQ(c))}
/* 주인공이 NPC 옆으로 걸어가 마주 봄 */
async function spotGo(c,dx=-.07){const a=CUT.acts[c.act];if(!a)return;const P=T2P[T2.pan],q=cutSnap(P,a.x+dx,a.y+.01);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',dx<0?1:3);a.flip=dx<0?1:0;a.mark=0;await cutCam((a.x+T2.x)/2,a.y-.02,500)}
/* 걸어 나가 사라짐 */
async function spotLeave(id,dx=.22,spd=.09){const a=CUT.acts[id];if(!a)return;T2.camX=T2.camY=null;const ex=cutSnap(T2P[T2.pan],Math.max(.03,Math.min(.97,a.x+dx)),a.y);await cutWalk(id,ex[0],ex[1],{spd});for(let i=1;i<=10;i++){a.alpha=1-i/10;await wait(45)}delete CUT.acts[id]}
async function spotEnd(c,no,title,rows,quote){await cutFade(1,600);const Q=spotQ(c);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq[c.id]&&sv.sq[c.id].done);
 epClear();CUT.mfx=[];T2.camX=T2.camY=null;delete CUT.acts[c.act];sqBgm(undefined);cutEnd();try{render()}catch(e){}
 await sqDone(no,title,rows,quote);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,500)}
const goldPay=(n)=>{S.gold=(S.gold|0)+n;save();try{SFX.play('coin')}catch(e){}try{render()}catch(e){}};
const goldTake=(n)=>{const v=Math.max(0,Math.min(S.gold|0,n));S.gold=(S.gold|0)-v;save();try{render()}catch(e){}return v};
{const _h=t2H;t2H=P=>{let L=_h(P);for(const c of SQSPOT){const a=CUT.acts[c.act],Q=S&&S.sq&&S.sq[c.id];if(a&&P===T2P[T2.pan]&&a.pan===T2.pan&&Q&&!Q.done&&(c.here?c.here(Q):Q.st==='AVAILABLE'))L=L.concat([{id:'spot_'+c.id,n:(c.nm||'대머리')+' · 대화',r:[a.x-.035,a.y-.11,a.x+.035,a.y],door:[a.x,a.y+.03]}])}return L}}
{const _i=t2Inner;t2Inner=o=>{if(o&&typeof o.id==='string'&&o.id.startsWith('spot_')){const c=SQSPOT.find(z=>'spot_'+z.id===o.id),Q=c&&spotQ(c);if(c&&Q&&!Q.done&&sqFree()&&!SQ.busy){c.run=1;sqRun(()=>c.talk(Q));return true}}return _i(o)}}
function spotPoll(){try{if(typeof S==='undefined'||!S||!S.roster||typeof T2==='undefined')return;S.sq=S.sq||{};S.sqBlk=S.sqBlk||{};const pan=SCREEN==='village'&&!D?T2.pan:null,now=performance.now();
 for(const c of SQSPOT){if(pan!==c.pan0){c.pan0=pan;c.t=now}
  let Q=S.sq[c.id];if(!Q){if(!c.open())continue;Q=S.sq[c.id]={st:'AVAILABLE',openDay:S.day};save()}
  if(Q.done){if(CUT.acts[c.act]&&!SQ.busy&&!CUT.on&&CUT.acts[c.act].pan===pan)delete CUT.acts[c.act];continue}
  if(!SQ.busy)c.run=0;
  /* 그 장소에서 다른 장면이 돌면 그날은 미룸(시작 전만) */
  if(pan===c.pan&&(CUT.on||SQ.busy)&&!c.run&&Q.st==='AVAILABLE'&&S.sqBlk[c.id]!==S.day){S.sqBlk[c.id]=S.day;save()}
  if(c.fix&&!CUT.on&&!SQ.busy)c.fix(Q);
  if(CUT.on)continue;
  const here=c.here?c.here(Q):Q.st==='AVAILABLE',blk=Q.st==='AVAILABLE'&&S.sqBlk[c.id]===S.day;
  const show=pan===c.pan&&here&&!blk&&sqFree()&&now-c.t>2000;
  if(show&&!CUT.acts[c.act])spotNpc(c,Q);else if(!show&&CUT.acts[c.act]&&!SQ.busy&&!c.run)delete CUT.acts[c.act];
  if(c.resume&&pan&&sqFree()&&sqVil()&&!SQ.busy){const f=c.resume(Q,pan);if(f){c.run=1;sqRun(f);return}}}
 }catch(e){console.error('spotPoll',e)}}
setInterval(spotPoll,300);

/* ===================== #39 「분실물센터」 (마을광장 지하철 포탈 → 길드 2층 사무실 → 광장) =====================
   개방: EP.01 완료 + 지하철(던전) 누적 이용 3회(S.rec.sub — 던전에 새로 들어갈 때마다 1, 예전 세이브는 처음 한 번 던전 완주 합계로 채움).
   진행 S.sq.SQ_039.st: AVAILABLE → OFFICE(2층 신입사원에게) → BACK(광장 대머리에게) → COMPLETED. 심부름값 500골드 Q.gold 1회.
   대머리는 완료 전까지 광장 지하철 포탈 옆에 계속 있음(OFFICE·BACK 동안도). 신입사원은 2층 상주(rookN)가 있으면 그대로, 없으면 잠깐 세움(rk39). */
const SQ39T='분실물센터',SQ39G=500;
const subN=()=>{S.rec=S.rec||{};if(!S.rec.subS){S.rec.subS=1;S.rec.sub=Math.max(S.rec.sub|0,typeof dunClears==='function'?dunClears():0);save()}return S.rec.sub|0};
{let lastD=null;setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.roster)return;if(SCREEN==='dungeon'&&D&&D!==lastD&&D.floor){lastD=D;if(typeof dunKey==='function'&&!dunKey())return;subN();S.rec.sub=(S.rec.sub|0)+1;save()}}catch(e){}},500)}
const SQ39ARW={office:{plaza:t3Door('guild'),ghq1:[.91,.32],ghq3:[.91,.31],v3:1},back:{plaza:[.21,.86],v3:1}};
const SQ39C=sqSpot({id:'SQ_039',act:'b39',sheet:()=>'b39',pan:'plaza',pos:()=>cutSnap(T2P.plaza,.21,.86),anim:'squat',nm:'대머리',
 open:()=>!!(S.ep1&&S.ep1.done)&&subN()>=3,here:Q=>['AVAILABLE','OFFICE','BACK'].includes(Q.st),
 talk:Q=>Q.st==='BACK'?sq39c():Q.st==='OFFICE'?sq39w():sq39a()});
async function sq39a(){spotCut(SQ39C);T2.goal=null;await imgReady(EPA.b39.im,3000);sqSet('SQ_039',{st:'STARTED'});await spotGo(SQ39C);
 cutAnim('b39','bend');await epSay(B39('님 혹시 여기 떨어진 거 못봤음?',1));
 await sqCard('SUB QUEST #39',SQ39T,'서브퀘스트 발생!');
 cutAnim('b39','idle');await epSay(ME('뭘 잃어버리셨는데요?'),B39('머리카락임.',0));
 cutEmo('me','q',1300);await wait(600);await epSay(ME('……?'));
 cutAnim('b39','talk');await epSay(B39('분명 어릴 때는 있었음.',1),ME('언제 잃어버리셨는데요?'));
 cutAnim('b39','scratch');await epSay(B39('한 20년 된듯.',0),ME('그걸 왜 지금 찾아요?'));
 cutAnim('b39','talk');await epSay(B39('최근에 분실물도 주인한테 돌려준다는 사실을 알게됐음.',3));
 await epSay(NAR('대머리는 모험가길드에 자신의 머리카락이 분실물로 접수되어 있을지도 모른다며 확인을 부탁한다.'));
 sqSet('SQ_039',{st:'OFFICE'});sqObjOf('SQ_039','모험가길드 2층 사무실에서 분실물 확인하기',SQ39ARW.office);
 cutAnim('b39','squat');T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}}
/* 사무실에 가기 전 다시 말 걸면 짧게 */
async function sq39w(){spotCut(SQ39C);await spotGo(SQ39C);await epSay(B39('확인해주셈.',1));cutAnim('b39','squat');T2.camX=T2.camY=null;cutEnd()}
/* SCENE 02 : 길드 2층 사무실 */
function sq39Rk(){if(CUT.acts.rookN)return 'rookN';if(!CUT.acts.rk39)cutAct('rk39','rookie',.30,.64,'idle',{free:1});return 'rk39'}
async function sq39b(){e4Cut();T2.goal=null;await imgReady(EPA.rookie.im,3000);const r=sq39Rk(),a=CUT.acts[r];a.mark=0;
 const q=cutSnap(T2P.ghq2,a.x+.07,a.y+.01);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',1);cutFace(r,3);
 await epSay(ME('혹시 접수된 분실물 중에 머리카락도 있나요?'),SRK('있음.',3));
 cutEmo('me','ex',1100);await wait(500);await epSay(ME('진짜요?'),SRK('근데 제꺼임.',2));
 cutEmo('me','dots',1400);await wait(700);await epSay(ME('…….'),SRK('저도 20년째 찾고있음.',4));
 await epSay(NAR('결국 별다른 소득 없이 마을광장으로 돌아가기로 했다.'));
 sqSet('SQ_039',{st:'BACK'});sqObjOf('SQ_039','마을광장의 대머리에게 돌아가기',SQ39ARW.back);
 delete CUT.acts.rk39;T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}}
{const _h=t2H;t2H=P=>{let L=_h(P);const Q=S&&S.sq&&S.sq.SQ_039,a=CUT.acts.rk39;if(a&&Q&&Q.st==='OFFICE'&&T2.pan==='ghq2'&&P===T2P.ghq2)L=L.concat([{id:'sq39rk',n:'신입사원 대머리 · 대화',r:[a.x-.03,a.y-.09,a.x+.03,a.y],door:[a.x,a.y+.025]}]);return L}}
{const _i=t2Inner;t2Inner=o=>{const Q=S&&S.sq&&S.sq.SQ_039;if(o&&(o.id==='sqrook'||o.id==='sq39rk')&&Q&&Q.st==='OFFICE'&&sqFree()&&!SQ.busy){sqRun(sq39b);return true}return _i(o)}}
/* 2층에 들어오면 신입사원이 없을 때 세워 둠 */
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_039;if(!Q||SCREEN!=='village'||CUT.on)return;
 if(Q.st==='OFFICE'&&T2.pan==='ghq2'){if(!CUT.acts.rookN&&!CUT.acts.rk39){sq39Rk();CUT.acts.rk39.mark=1}else if(CUT.acts.rookN)CUT.acts.rookN.mark=1}
 else if(CUT.acts.rk39&&!SQ.busy)delete CUT.acts.rk39;
 if(!Q.done&&!Q.obj){if(Q.st==='OFFICE')sqObjOf('SQ_039','모험가길드 2층 사무실에서 분실물 확인하기',SQ39ARW.office);else if(Q.st==='BACK')sqObjOf('SQ_039','마을광장의 대머리에게 돌아가기',SQ39ARW.back)}}catch(e){}},700);
/* SCENE 03 : 주인을 찾습니다 */
async function sq39c(){const Q=spotQ(SQ39C);spotCut(SQ39C);T2.goal=null;await imgReady(EPA.b39.im,3000);await spotGo(SQ39C);cutAnim('b39','idle');
 if(!Q.gold){await epSay(ME('머리카락은 못 찾았어요.'),B39('그럼 분실 신고라도 해주셈.',1),ME('특징이 어떻게 되는데요?'));
  cutAnim('b39','talk');await epSay(B39('검은색임. 개많았음.',3),ME('사진은요?'));
  cutAnim('b39','idle');await epSay(B39('없음.',0),ME('그럼 찾기 어려울 것 같은데요.'));
  cutAnim('b39','sad');cutEmo('b39','sigh',1400);await epSay(B39('하.. 누가 주워서 쓰고있나.',2));
  cutEmo('me','dots',1400);await wait(600);await epSay(ME('…….'));
  await epSay(NAR('대머리는 심부름값으로 500골드를 건넸다.'));
  goldPay(SQ39G);Q.gold=SQ39G;Q.st='PAID';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_039&&sv.sq.SQ_039.gold);
  await sqPop(`+${numF(SQ39G)} G`,`심부름값 ${numF(SQ39G)}골드를 받았다!`,'#ffd84a')}
 await spotLeave('b39',-.2,.08);sqObjOf('SQ_039',null,null);
 await spotEnd(SQ39C,'39',SQ39T,`<span>획득 보상</span><p>💰 ${numF(SQ39G)}골드</p>`,'잃어버린 머리카락은, 아직 아무도 돌려받지 못했다.')}
/* 골드를 받은 뒤 끊기면 광장에서 마무리부터 */
SQ39C.resume=(Q,pan)=>Q.st==='PAID'&&!Q.done&&pan==='plaza'?(async()=>{await imgReady(EPA.b39.im,3000);if(!CUT.acts.b39)spotNpc(SQ39C,Q);await sq39c()}):null;
SQ39C.here=Q=>['AVAILABLE','OFFICE','BACK','PAID'].includes(Q.st);
SQ39C.fix=Q=>{if(Q.st==='STARTED'){Q.st='AVAILABLE';save()}};
QLOG.push({id:'SQ_039',no:'39',t:SQ39T,ic:'assets/sq/sq39/f0.png?v=1',im:'assets/sq/sq39/f1.png?v=1',fit:1,d:'지하철 포탈 근처에서 바닥을 살피던 대머리가 20년 전에 잃어버린 머리카락을 찾고 있었다. 길드 2층 사무실에 분실물로 접수된 머리카락이 있었지만 신입사원 대머리 본인 것이었다. 사진도 없어서 찾기는 어려웠고, 대머리는 심부름값만 건넸다.',r:()=>[numF(SQ39G)+' 골드']});
Object.assign(QLH,{SQ_039:[['ep1'],'지하철을 몇 번 이용한 뒤 마을광장 지하철 입구 근처를 살펴보세요']});

/* ===================== #40 「좋은 소식과 나쁜 소식」 (마을광장 일반창고 앞) =====================
   개방: 일반창고에 장비가 새로 들어간 횟수(S.rec.sto) 5회 — 장비는 얻는 순간 창고(S.items)에 보관되므로 새 장비 번호가 생길 때마다 1.
   이 기능 이전에 들어온 장비는 세지 않음(처음 볼 때의 가장 큰 번호를 기준으로 삼음). 보상·골드 변화 없음. 선택은 대사 순서만 바꿈. */
const SQ40T='좋은 소식과 나쁜 소식';
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.items)return;S.rec=S.rec||{};const mx=S.items.reduce((m,x)=>Math.max(m,x.id|0),0);
 if(S.rec.stoMax==null){S.rec.stoMax=mx;save();return}const n=S.items.filter(x=>(x.id|0)>S.rec.stoMax).length;if(n){S.rec.sto=(S.rec.sto|0)+n;S.rec.stoMax=mx;save()}else if(mx<S.rec.stoMax)S.rec.stoMax=mx}catch(e){}},1000);
const SQ40C=sqSpot({id:'SQ_040',act:'b40',sheet:()=>'b40',pan:'plaza',pos:()=>cutSnap(T2P.plaza,.86,.53),nm:'대머리',open:()=>(S.rec&&S.rec.sto|0)>=5,talk:()=>sq40a(),
 fix:Q=>{if(Q.st==='STARTED'){Q.st='AVAILABLE';save()}}});
async function sq40a(){spotCut(SQ40C);T2.goal=null;await imgReady(EPA.b40.im,3000);sqSet('SQ_040',{st:'STARTED'});await spotGo(SQ40C);
 cutAnim('b40','wave');await epSay(B40('님. 좋은 소식과 나쁜 소식이 있음.',0));
 await sqCard('SUB QUEST #40',SQ40T,'서브퀘스트 발생!');
 cutAnim('b40','point');await epSay(B40('뭐부터 들으실?',3));
 const v=await sqAsk2('뭐부터 들을까?',['좋은 소식','나쁜 소식']);sqSet('SQ_040',{pick:v});
 if(v===1){cutAnim('b40','wave');await epSay(B40('제가 오늘 1000골드를 주웠음.',0),ME('나쁜 소식은요?'));cutAnim('b40','spill');await epSay(B40('방금 잃어버렸음.',2))}
 else{cutAnim('b40','spill');await epSay(B40('방금 1000골드를 잃어버렸음.',2),ME('좋은 소식은요?'));cutAnim('b40','shrug');await epSay(B40('그거 오늘 주운 돈이었음.',3))}
 /* SCENE 02 */
 cutEmo('me','dots',1300);await wait(500);await epSay(ME('……저랑 무슨 상관인데요?'));
 cutAnim('b40','point');await epSay(B40('그게 님한테 줄 돈이었음.',0),ME('왜요?'));
 cutAnim('b40','wave');await epSay(B40('좋은 사람인거 같아서.',0));
 await epSay(NAR('잠시 침묵이 흐른다.'));
 cutAnim('b40','shrug');await epSay(B40('근데 다시 생각해보니 안줘도 될듯.',3));
 cutEmo('me','dots',1500);await wait(600);await epSay(ME('…….'));
 cutAnim('b40','run');await spotLeave('b40',.12,.08);
 await spotEnd(SQ40C,'40',SQ40T,'<span>획득 보상</span><p>없음</p>','좋은 소식도 나쁜 소식도, 결국 아무 소식도 아니었다.')}
QLOG.push({id:'SQ_040',no:'40',t:SQ40T,ic:'assets/sq/sq40/f0.png?v=1',im:'assets/sq/sq40/f3.png?v=1',fit:1,d:'일반창고 앞에서 만난 대머리가 좋은 소식과 나쁜 소식이 있다고 했다. 오늘 1000골드를 주웠다가 방금 잃어버렸고, 그 돈은 원래 나에게 줄 돈이었다고 한다. 그리고 다시 생각해 보니 안 줘도 될 것 같다며 떠났다.',r:()=>['없음']});
Object.assign(QLH,{SQ_040:[[],'장비를 창고에 여러 번 보관한 뒤 마을광장 일반창고 앞을 지나가 보세요']});

/* ===================== #42 「제 자리인데요」 (춘식이식당) =====================
   개방: 요리실에서 음식이 완성된 횟수(S.rec.cookN, ckTick 감쌈 — 대성공 2개도 1번) 5회. 이 기능 이후 완성부터 셈.
   ① 500골드 주기(500 미만이면 못 고름) → 500 차감 / ② 다른 자리 → 감자스프 1개(요리 목록 S.cook.st.soup에 1그릇). 고른 순간 저장(Q.pick·Q.paid·Q.soup). */
const SQ42T='제 자리인데요',SQ42G=500;
{const _t=ckTick;ckTick=function(){const c=typeof S!=='undefined'&&S&&S.cook,b=c&&c.q?c.q.filter(q=>q&&Date.now()>=q.t0+q.dur).length:0;const r=_t.apply(this,arguments);if(b){S.rec=S.rec||{};S.rec.cookN=(S.rec.cookN|0)+b;save()}return r}}
const SQ42C=sqSpot({id:'SQ_042',act:'b42',sheet:Q=>'pb'+pbPick(Q),pan:'rest',pos:()=>cutSnap(T2P.rest,.62,.62),nm:'대머리',open:()=>(S.rec&&S.rec.cookN|0)>=5,talk:()=>sq42a(),
 fix:Q=>{if(Q.st==='STARTED'&&!Q.pick){Q.st='AVAILABLE';save()}},
 resume:(Q,pan)=>Q.pick&&!Q.done&&pan==='rest'?(async()=>{await imgReady(EPA['pb'+pbPick(Q)].im,3000);spotCut(SQ42C);await spotGo(SQ42C);await sq42r(Q)}):null});
const P42=(t,e)=>PBF(pbPick(spotQ(SQ42C)),t,e);
async function sq42a(){const Q=spotQ(SQ42C);spotCut(SQ42C);T2.goal=null;await imgReady(EPA['pb'+pbPick(Q)].im,3000);sqSet('SQ_042',{st:'STARTED'});
 await epSay(NAR('빈자리에 앉으려 하자 대머리가 다급하게 다가온다.'));await spotGo(SQ42C);
 cutEmo('b42','ex',1000);await epSay(P42('님 거기 제 자리임.',2));
 await sqCard('SUB QUEST #42',SQ42T,'서브퀘스트 발생!');
 await epSay(ME('예약하셨어요?'),P42('안했음.',0),ME('그럼 왜요?'),P42('어제 거기 앉았음.',0));
 cutEmo('me','dots',1400);await wait(600);await epSay(ME('…….'),P42('양도비 500골드 주면 앉게 해드림.',1));
 const can=(S.gold|0)>=SQ42G;let v;
 for(;;){v=await sqAsk2('어떻게 할까?',[can?'500골드를 준다.':'500골드를 준다. (골드 부족)','다른 자리에 앉는다.']);if(v===1&&!can){toast('골드가 부족해요');continue}break}
 if(v===1){Q.pick=1;Q.paid=goldTake(SQ42G)}else{Q.pick=2;const ck=ckS();(ck.st.soup=S.cook.st.soup||[]).push(1);Q.soup=1}
 Q.st='PICKED';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_042&&sv.sq.SQ_042.pick);await sq42r(Q)}
async function sq42r(Q){
 if(Q.pick===1){await epSay(NAR('대머리는 골드를 받아 들고 주인공을 바라본다.'));await epSay(P42('이걸 진짜 주네.',2));await spotLeave('b42',.25,.1);cutEmo('me','dots',1400);await wait(600);await epSay(ME('…….'));
  return spotEnd(SQ42C,'42',SQ42T,`<span>결과</span><p>💸 양도비 ${numF(Q.paid||SQ42G)}골드</p><p>보상 없음</p>`,'어제 앉았던 자리는, 오늘도 그의 자리였다.')}
 await epSay(NAR('다른 빈자리로 옮기려 한다.'));cutEmo('b42','ex',900);await epSay(P42('님 거기도 제 자리였음.',2),ME('거긴 또 왜요?'),P42('그저께 거기 앉았음.',0),ME('그냥 나갈게요.'));
 cutEmo('b42','sweat',1300);await epSay(P42('아 님 장난이었음;;;;',3),P42('죄송죄송. 이거 드셈.',1));
 await sqItemAcq({top:'ITEM ACQUIRED',title:'감자스프 획득!',name:'감자스프',img:'assets/sq/sq1314/soup.png?v=1',desc:'대머리가 사과의 의미로 준 감자스프. 요리 목록에서 먹을 수 있다.',saved:1});
 await spotLeave('b42',.25,.1);
 return spotEnd(SQ42C,'42',SQ42T,'<span>획득 보상</span><p>🥣 감자스프 × 1</p>','결국 그 식당의 모든 자리는, 한 번쯤 그의 자리였다.')}
QLOG.push({id:'SQ_042',no:'42',t:SQ42T,ic:'assets/npc/pb/f0_0.png?v=1',im:'assets/npc/pb/f0_2.png?v=1',fit:1,d:'춘식이식당 빈자리에 앉으려는데 대머리가 어제 거기 앉았으니 자기 자리라며 양도비 500골드를 요구했다.',r:()=>{const Q=sqQ('SQ_042');return[Q&&Q.done?(Q.pick===1?'양도비 500골드 (보상 없음)':'감자스프 × 1'):'선택에 따라 다름']}});
Object.assign(QLH,{SQ_042:[[],'춘식이식당에서 요리를 여러 번 만든 뒤 식당에 들러 보세요']});

/* ===================== #43 「돌아온 롤렉스대머리」 (마을광장) =====================
   개방: #12 완료 + 그로부터 7일(완료일 Q12.doneDay — 없으면 처음 확인한 날을 기준으로 적어 둠 Q12.d43).
   ① 1,000골드 주기(1,000 미만이면 못 고름) → 차감 + ★4 무기 〈파란 보석 롱소드〉(사용자 그림 assets/sq/sq43/sword.png, 이름·종류 임시: 대검 w_gs)
   ② 거절 → 최대 1,000골드 강탈(가진 만큼). 고른 순간 골드·무기·선택 저장. */
const SQ43T='돌아온 롤렉스대머리',SQ43G=1000,SQ43W='창공의 맹세';
const RX43=(t,i=0)=>({n:'롤렉스대머리',f:RXA+'f'+i+'.png?v=1',t});
const sq43Open=()=>{const Q=S.sq&&S.sq.SQ_012;if(!Q||!Q.done)return false;const d=Q.doneDay??Q.d43??(Q.d43=S.day,save(),S.day);return S.day>=d+7};
const SQ43C=sqSpot({id:'SQ_043',act:'rx43',sheet:()=>'rolex',pan:'plaza',pos:()=>cutSnap(T2P.plaza,.40,.72),nm:'롤렉스대머리',open:sq43Open,talk:()=>sq43a(),
 fix:Q=>{if(Q.st==='STARTED'&&!Q.pick){Q.st='AVAILABLE';save()}},
 resume:(Q,pan)=>Q.pick&&!Q.done&&pan==='plaza'?(async()=>{await imgReady(EPA.rolex.im,3000);spotCut(SQ43C);await spotGo(SQ43C);await sq43r(Q)}):null});
function sq43Wpn(){const it=mkWpn(RECIPE.find(r=>r.id==='w_gs'),4);Object.assign(it,{name:SQ43W,pic:'assets/sq/sq43/sword.png?v=1',sq43:1});S.items.push(it);return it}
async function sq43a(){const Q=spotQ(SQ43C);spotCut(SQ43C);T2.goal=null;await imgReady(EPA.rolex.im,3000);sqSet('SQ_043',{st:'STARTED'});await spotGo(SQ43C);
 cutAnim('rx43','greet');await epSay(RX43('반갑대머리.',1));
 await sqCard('SUB QUEST #43',SQ43T,'서브퀘스트 발생!');
 cutAnim('rx43','idle');await epSay(ME('이번엔 또 얼마 필요한데요?'));
 cutAnim('rx43','show');await epSay(RX43('님 저 이제 돈 많음.',2),ME('네?'),RX43('롤렉스 팔았음.',0),ME('잘됐네요.'));
 cutAnim('rx43','sigh');await epSay(RX43('근데 돈이 생기니까 롤렉스가 다시 갖고싶음.',3));
 cutEmo('me','dots',1400);await wait(600);await epSay(ME('…….'));
 cutAnim('rx43','hand');await epSay(RX43('5000골드만 주셈.',1),ME('5000골드는 너무 비싼데요.'));cutAnim('rx43','hand2');await epSay(RX43('그럼 1000골드만 주셈.',1));
 const can=(S.gold|0)>=SQ43G;let v;
 for(;;){v=await sqAsk2('어떻게 할까?',[can?'1,000골드를 준다.':'1,000골드를 준다. (골드 부족)','거절한다.']);if(v===1&&!can){toast('골드가 부족해요');continue}break}
 if(v===1){Q.pick=1;Q.paid=goldTake(SQ43G);const it=sq43Wpn();Q.wid=it.id}else{Q.pick=2;Q.taken=goldTake(SQ43G)}
 Q.st='PICKED';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_043&&sv.sq.SQ_043.pick);await sq43r(Q)}
async function sq43r(Q){
 if(Q.pick===1){cutAnim('rx43','greet');await epSay(RX43('역시 님밖에 없음.',2));cutAnim('rx43','give');await epSay(RX43('은혜는 갚는 대머리임. 이거 드셈.',1));
  if(!Q.shown){await sqItemAcq({top:'NEW EQUIPMENT',title:'★4 무기 획득!',name:SQ43W,img:'assets/sq/sq43/sword.png?v=1',desc:'롤렉스대머리가 은혜를 갚는다며 건넨 ★4 대검. 파란 보석이 박혀 있다.',eq:1,saved:1});Q.shown=1;save()}
  cutAnim('rx43','idle');await epSay(RX43('롤렉스 사러감. 수고하셈.',0));cutAnim('rx43','run');await spotLeave('rx43',.25,.1);
  return spotEnd(SQ43C,'43',SQ43T,`<span>결과</span><p>💸 ${numF(Q.paid||SQ43G)}골드</p><p>⚔️ ★4 ${SQ43W} × 1</p>`,'은혜는 갚는 대머리였다. 롤렉스는 다시 사러 갔다.')}
 await epSay(ME('안 줄 건데요.'));cutAnim('rx43','pocket');await epSay(RX43('그럼 제가 가져감.',2));
 await epSay(NAR('롤렉스대머리가 다가와 골드를 낚아챘다.'));try{SFX.play('coin')}catch(e){}
 await sqPop(`-${numF(Q.taken|0)} G`,`${numF(Q.taken|0)}골드를 빼앗겼습니다!`,'#ff5a5a');
 cutAnim('rx43','run');await spotLeave('rx43',.3,.16);
 cutEmo('me','e:angry',1300);await epSay(ME('야!!!!'));
 return spotEnd(SQ43C,'43',SQ43T,`<span>결과</span><p>💸 ${numF(Q.taken|0)}골드를 빼앗김</p><p>보상 없음</p>`,'돈이 생기니까 롤렉스가 다시 갖고 싶었다고 한다.')}
QLOG.push({id:'SQ_043',no:'43',t:SQ43T,ic:RXA+'f0.png?v=1',im:'assets/sq/sq43/sword.png?v=1',fit:1,d:'롤렉스를 팔아 돈이 많아진 롤렉스대머리가, 돈이 생기니 롤렉스가 다시 갖고 싶다며 골드를 요구했다.',r:()=>{const Q=sqQ('SQ_043');return[Q&&Q.done?(Q.pick===1?'1,000골드 → ★4 '+SQ43W:'골드 강탈 (보상 없음)'):'선택에 따라 다름']}});
Object.assign(QLH,{SQ_043:[['ep1'],'〈구걸 시즌2〉를 마치고 일주일쯤 지나면 마을광장에 익숙한 얼굴이 나타날지도 몰라요']});

/* ===================== #47 「렉걸린대머리」 (편의점) =====================
   개방: 편의점에서 실제로 산 횟수(S.rec.cvsN, 05-ui 편의점 「구매」 성공 때 1) 10회. 이 기능 이후 구매부터 셈. 보상 없음.
   렉 연출: 대사 사이를 짧게 끊고 대머리를 그 자리에 멈춰 세움(배우 anim 멈춤 a.hold) — 실제 게임은 멈추지 않음. */
const SQ47T='렉걸린대머리';
const SQ47C=sqSpot({id:'SQ_047',act:'b47',sheet:Q=>'pb'+pbPick(Q),pan:'cvs',pos:()=>cutSnap(T2P.cvs,.66,.62),nm:'대머리',open:()=>(S.rec&&S.rec.cvsN|0)>=10,talk:()=>sq47a(),
 fix:Q=>{if(Q.st==='STARTED'){Q.st='AVAILABLE';save()}}});
async function sq47a(){const Q=spotQ(SQ47C),k=pbPick(Q);spotCut(SQ47C);T2.goal=null;await imgReady(EPA['pb'+k].im,3000);sqSet('SQ_047',{st:'STARTED'});await spotGo(SQ47C);
 const P47=(t,e=0)=>PBF(pbPick(spotQ(SQ47C)),t,e),a=CUT.acts.b47,lag=async ms=>{a.hold=1;await wait(ms);a.hold=0};
 await lag(500);await epSay(P47('반…  짝',0));
 await sqCard('SUB QUEST #47',SQ47T,'서브퀘스트 발생!');
 await epSay(NAR('잠시 침묵이 흐른다.'));await lag(900);
 await epSay(P47('반.. 짝?',0));await epSay(NAR('다시 짧은 침묵이 흐른다.'));await lag(700);
 await epSay(P47('반.. 반..  짝..',0));
 await epSay(NAR('대머리는 마치 렉이 걸린 것처럼 말을 반복한다.'));
 cutEmo('me','q',1500);await wait(700);await epSay(ME('렉 걸렸어요?'));
 await epSay(P47('님아 사람이 어떻게 렉이 걸림?',4),P47('인터넷좀 줄이셈.',0));
 const ex=T2P.cvs.exit;await spotLeave('b47',(ex?ex[0]:.52)-a.x,.1);
 cutEmo('me','dots',1500);await wait(600);await epSay(ME('…….'));
 await spotEnd(SQ47C,'47',SQ47T,'<span>획득 보상</span><p>없음</p>','사람은 렉이 걸리지 않는다고 한다. 아마도.')}
QLOG.push({id:'SQ_047',no:'47',t:SQ47T,ic:'assets/npc/pb/f1_0.png?v=1',im:'assets/npc/pb/f1_2.png?v=1',fit:1,d:'편의점에서 렉이 걸린 것처럼 「반… 짝」을 반복하는 대머리를 만났다. 렉 걸렸냐고 묻자 사람이 어떻게 렉이 걸리냐며 인터넷 좀 줄이라고 하고 떠났다.',r:()=>['없음']});
Object.assign(QLH,{SQ_047:[[],'편의점에서 물건을 여러 번 산 뒤 편의점에 들러 보세요']});
