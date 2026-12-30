/* ===================== SUB QUEST #62 「대머리의 광합성」 (2026-12-31 사용자 기획서·묻힌 대머리 시트·흙/물 이펙트 시트) =====================
   개방: 7일 차 이상 + 마을광장 누적 방문 15회(S.rec.plazaN — 28zg #49가 셈, 그 기능 이후부터). 시작: 다른 장면이 없는 날 광장 한쪽(S62P)에
   머리만 내놓고 묻힌 대머리(sqSpot, act bu62) 말 걸기. S.sq.SQ_062 = {st AVAILABLE→STARTED→COMPLETED, gold}. 농사 시스템과 무관, 물 주기는 자동 연출.
   대사는 기획서 원문 그대로. 보상 300골드(gold 1회). 그림: tools/sq62/cut.py → assets/sq/sq62/ (bald.webp 240×200 16칸, f0·f1, hole0~3, water0~3). */
const sq62=()=>sqQ('SQ_062'),SQ62T='대머리의 광합성',S62A='assets/sq/sq62/',SQ62G=300;SQIDS.push('SQ_062');
EPA.bu62={im:S62A+'bald.webp?v=1',cw:240,ch:200,ref:157,foot:8,runR:1,
 F:{idle:[0],bury:[0],oh:[1],hungry:[2],wet:[3],shine:[4],crawl:[5],squat:[6],stand:[7],walkL:[8],wave:[9],run:[10,11,12,13],fw:[10,11,12,13],bw:[10,11,12,13],bob:[14,15]}};
WALKERS.bu62=1;
const B62=(t,e=0)=>({n:'대머리',f:S62A+'f'+e+'.png?v=1',t});
const S62P=[.64,.655];
/* 연출: SQ62.fx = {hole:구덩이 그림 번호, water:[물 그림 번호, 시작 시각], glow:1} */
const SQ62={fx:null,hx:null,hy:null};
const SQ62C=sqSpot({id:'SQ_062',act:'bu62',sheet:()=>'bu62',pan:'plaza',pos:()=>cutSnap(T2P.plaza,S62P[0],S62P[1]),nm:'대머리',anim:'bury',
 open:()=>(S.day|0)>=7&&((S.rec&&S.rec.plazaN)|0)>=15,here:Q=>!Q.done,talk:Q=>sq62a(Q)});
/* 구덩이는 사람 밑(cutDraw 아래층), 물·반짝임은 사람 위(t2Draw 뒤) */
{const _c=cutDraw;cutDraw=function(x,r,t,layer){try{const F=SQ62.fx;if(layer!==1&&F&&F.hole!=null&&T2.pan==='plaza'&&SQ62.hx!=null){const im=GIMG(S62A+'hole'+F.hole+'.png?v=1');
 if(im.complete&&im.naturalWidth){const w=s62H()*1.0;x.drawImage(im,r.ox+SQ62.hx*r.w-w/2,r.oy+SQ62.hy*r.h-w*.86,w,w)}}}catch(e){}return _c.apply(this,arguments)}}
{const _d=t2Draw;t2Draw=function(){const r0=_d.apply(this,arguments);try{const F=SQ62.fx,a=CUT.acts.bu62;if(F&&a&&T2.pan==='plaza'&&(F.water||F.glow)){const cv=$('#town2'),x=cv&&cv.getContext('2d'),r=t2Rect();if(x&&r){
  const k=s62H()/EPA.bu62.ref,fx=r.ox+a.x*r.w,fy=r.oy+a.y*r.h,hx=fx,hy=fy-(200-8-118)*k,now=performance.now();
  if(F.water){const[n,t0]=F.water,im=GIMG(S62A+'water'+n+'.png?v=1');if(im.complete&&im.naturalWidth){const w=s62H()*(n===1?.95:.7),age=now-t0;
   x.save();x.globalAlpha=n===3?Math.max(0,1-age/1600):1;
   if(n===1)x.drawImage(im,hx-w*.62,hy-w*.92,w,w);else if(n===0)x.drawImage(im,hx-w/2,hy-w*.9+Math.min(1,age/700)*w*.15,w,w);else x.drawImage(im,hx-w/2,hy-w*.62,w,w);x.restore()}}
  if(F.glow){const g=GIMG('assets/sq/sq63/glow'+[0,1,2,1][Math.floor(now/150)%4]+'.png?v=1');if(g.complete&&g.naturalWidth){const w=s62H()*.5;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.6+.4*Math.abs(Math.sin(now/200));x.drawImage(g,hx-w/2,hy-(20*k)-w/2,w,w);x.restore()}}}}}catch(e){}return r0}}
const s62H=()=>{const r=t2Rect(),P=T2P[T2.pan]||{};return r?r.h*(P.cs||.07)*1.6*102/120:80};
async function sq62a(Q){Q.st='STARTED';save();spotCut(SQ62C);T2.goal=null;for(const f of ['bald.webp','hole0.png','water0.png','water1.png','water2.png','water3.png'])await imgReady(S62A+f+'?v=1',2000);
 const a=CUT.acts.bu62;if(a){a.mark=0;a.flip=0;SQ62.hx=a.x;SQ62.hy=a.y}
 const q=cutSnap(T2P.plaza,a.x-.07,a.y+.01);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',1);await cutCam(a.x-.03,a.y-.03,500);sqBgm('ep0silly');
 try{if(!Q.gold){
  /* SCENE 01 광합성 */
  await epSay(NAR('주인공은 마을광장 한쪽에 머리만 내놓고 땅에 묻혀 있는 대머리를 발견한다.'),ME('……?'));
  cutAnim('bu62','oh');await epSay(B62('반갑대머리.'));
  await sqCard('SUB QUEST #62',SQ62T,'서브퀘스트 발생!');cutAnim('bu62','bury');
  await epSay(ME('거기서 뭐 하세요?'),B62('광합성중임.'),ME('사람이 어떻게 광합성을 해요?'),B62('정수리로 햇빛 흡수중임.'),B62('식비 절약하려고 연구중임.'),ME('효과는 있어요?'));
  cutAnim('bu62','hungry');await epSay(B62('지금 6시간째인데 개배고픔.',1),ME('그럼 실패한 거잖아요.'));cutAnim('bu62','bury');
  await epSay(B62('아직 물을 안줘서 그런듯.'),B62('님 물좀 주셈.'));
  /* SCENE 02 대머리 재배 */
  await epSay(NAR('주인공은 대머리의 정수리 위로 물을 부어준다.'));
  SQ62.fx={water:[0,performance.now()]};await wait(600);
  SQ62.fx={water:[1,performance.now()]};try{SFX.play('heal')}catch(e){}await wait(1100);
  SQ62.fx={water:[2,performance.now()]};cutAnim('bu62','wet');await wait(500);
  SQ62.fx={water:[3,performance.now()]};await wait(700);SQ62.fx=null;
  await epSay(B62('오 시원함.',1));
  await epSay(NAR('잠시 후 대머리의 정수리가 황금빛으로 반짝인다.'));
  cutAnim('bu62','shine');SQ62.fx={glow:1};try{SFX.play('buff')}catch(e){}cutShake&&cutShake(6,400);await wait(700);
  await epSay(B62('번쩍!!!!!!!',1));SQ62.fx=null;cutAnim('bu62','wet');
  await epSay(ME('뭐가 달라졌어요?'),B62('배고프고 축축해졌음.',1),ME('…….'),B62('광합성 개구림.',1));
  await epSay(NAR('대머리는 스스로 땅에서 빠져나온다.'));
  SQ62.fx={hole:0};cutAnim('bu62','crawl');await wait(500);cutAnim('bu62','squat');await wait(500);cutAnim('bu62','stand');await wait(350);
  await epSay(B62('역시 밥먹는게 나은듯.'),B62('물값 드림.'));
  goldPay(SQ62G);Q.gold=SQ62G;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_062&&sv.sq.SQ_062.gold);await sqPop(SQ62G+' 골드 획득!','물값','#ffd84a')}
  if(!SQ62.fx||SQ62.fx.hole==null)SQ62.fx={hole:0};cutAnim('bu62','stand');
  await epSay(ME('근데 여기 땅은 누가 파놓은 거예요?'),B62('저임.'),ME('다시 메우고 가셔야죠.'));cutAnim('bu62','wave');
  await epSay(B62('아 귀찮음. 돈까스 먹으러감.',1));
  await epSay(NAR('대머리는 흙투성이인 상태로 춘식이식당을 향해 걸어간다.'));
  {const b=CUT.acts.bu62;if(b){T2.camX=T2.camY=null;const d=t3Door('kitchen'),ex=cutSnap(T2P.plaza,d[0]+.02,d[1]-.01);await cutWalk('bu62',ex[0],ex[1],{spd:.12});for(let i=1;i<=10;i++){b.alpha=1-i/10;await wait(45)}delete CUT.acts.bu62}}
  await epSay(ME('…….'))}
 catch(e){console.error('sq62',e)}
 finally{SQ62.fx=null}
 await spotEnd(SQ62C,'62',SQ62T,`<span>획득 보상</span><p>💰 ${SQ62G.toLocaleString()} 골드</p>`)}
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_062;if(Q&&!Q.done&&Q.st==='STARTED'&&!Q.gold&&!SQ.busy&&!CUT.on){Q.st='AVAILABLE';save()}if(!CUT.on&&SQ62.fx&&!SQ.busy)SQ62.fx=null}catch(e){}},1500);
QLOG.push({id:'SQ_062',no:'62',t:SQ62T,ic:S62A+'f0.png?v=1',im:S62A+'f1.png?v=1',fit:1,d:'광장 한쪽에 머리만 내놓고 묻혀 정수리로 광합성을 하던 대머리. 물을 부어 주자 번쩍였지만 배고프고 축축해졌을 뿐이었다. 구덩이는 그대로 두고 돈까스를 먹으러 갔다.',r:()=>[SQ62G.toLocaleString()+' 골드']});
Object.assign(QLH,{SQ_062:[[],'광장을 자주 오가다 보면 땅에서 이상한 것이 보일지도 몰라요']});
SQTEST[62]=()=>{S.day=Math.max(7,S.day|0);S.rec.plazaN=Math.max(15,S.rec.plazaN|0);T2.pan='camp';toast('광장에 가면 땅에 묻힌 대머리가 있어요')};
