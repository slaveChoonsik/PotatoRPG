/* ===================== SUB QUEST #63 「대머리 충전중」 (2026-12-30 사용자 기획서·가로등 대머리 시트·배터리/보조배터리 시트) =====================
   개방: 12일 차 이상 + 지하철 누적 이용 10회(subN() = S.rec.sub). 시작: 다른 장면이 없는 날 마을광장, 식당 앞 가로등(S63L)에 정수리를 댄 대머리(sqSpot, act lb63) 말 걸기.
   S.sq.SQ_063 = {st AVAILABLE→STARTED→COMPLETED, got 장비 id}. 대사는 기획서 원문 그대로. 선택지·전투 없음.
   연출: 머리 위 배터리(방전 bat0 → 1% bat1) · 정수리 깜빡임(glow0~2), SQ63.fx. 끝나면 지움. 보상 ★3 장신구 「휴대용 보조배터리」(능력치는 같은 등급 기본값 — 임시).
   그림: tools/sq63/cut.py (시트 속 가로등 기둥은 지우고 지도 속 진짜 가로등 옆에 세움 → 가로등 자리를 바꾸면 S63L·S63HX도 다시 맞출 것). */
const sq63=()=>sqQ('SQ_063'),SQ63T='대머리 충전중',S63A='assets/sq/sq63/';SQIDS.push('SQ_063');
EPA.lb63={im:S63A+'bald.webp?v=1',cw:240,ch:200,ref:172,foot:6,runR:1,F:{idle:[0],lean:[0],lean2:[1],spark:[0,2],back:[3],scratch:[4],pull:[5],hold:[6],stand:[6],run:[8,9,10,11],fw:[12,13,14,15],bw:[12,13,14,15]}};
WALKERS.lb63=1;
const B63=(t,e=0)=>({n:'대머리',f:S63A+'f'+e+'.png?v=1',t});
/* 식당 앞 가로등(plaza3 그림 1097,1400 = 기둥·바닥) · 대머리 서는 자리 · 정수리 자리(발에서 위·오른쪽, 화면 높이 비율) */
const S63L=[.328,.744],S63P=[.3064,.746],S63HX=.034,S63HY=.072;
const SQ63={fx:null};
const SQ63C=sqSpot({id:'SQ_063',act:'lb63',sheet:()=>'lb63',pan:'plaza',pos:()=>S63P,nm:'대머리',anim:'lean',
 open:()=>(S.day|0)>=12&&subN()>=10,here:Q=>!Q.done,talk:Q=>sq63a(Q)});
/* 정수리 깜빡임은 사람 위(t2Draw 뒤), 배터리는 머리 위 */
{const _d=t2Draw;t2Draw=function(){const r0=_d.apply(this,arguments);try{const F=SQ63.fx,a=CUT.acts.lb63;if(F&&a&&T2.pan==='plaza'){const cv=$('#town2'),x=cv&&cv.getContext('2d'),r=t2Rect();if(x&&r){
  const fx=r.ox+a.x*r.w,fy=r.oy+a.y*r.h,hx=fx+S63HX*r.h*(F.lean?1:0),hy=fy-S63HY*r.h,t=performance.now();
  if(F.glow){const k=Math.floor(t/170)%4,im=GIMG(S63A+'glow'+[0,1,2,1][k]+'.png?v=1');if(im.complete&&im.naturalWidth){const w=r.h*(k===1||k===3?.045:.032);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.55+.45*Math.abs(Math.sin(t/260));x.drawImage(im,hx-w/2,hy-w/2,w,w);x.restore()}}
  if(F.bat!=null){const im=GIMG(S63A+'bat'+F.bat+'.png?v=1');if(im.complete&&im.naturalWidth){const w=r.h*.055,by=fy-r.h*.118+Math.sin(t/300)*r.h*.003;x.save();x.globalAlpha=F.bat===0?(.6+.4*(Math.floor(t/450)%2)):1;x.drawImage(im,fx+r.h*(F.lean?.018:.004)-w/2,by-w/2,w,w);x.restore()}}}}}catch(e){}return r0}}
async function sq63a(Q){Q.st='STARTED';save();spotCut(SQ63C);T2.goal=null;for(const f of ['bald.webp','bat0.png','bat1.png','glow0.png','glow1.png','glow2.png'])await imgReady(S63A+f+'?v=1',2000);
 const a=CUT.acts.lb63;if(a){a.mark=0;a.flip=0}const q=cutSnap(T2P.plaza,S63P[0]-.065,S63P[1]+.01);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',3);await cutCam(S63P[0]-.02,S63P[1]-.03,500);sqBgm('ep0silly');
 try{if(!Q.got){
  /* SCENE 01 충전 중입니다 */
  await epSay(NAR('대머리는 가로등에 자신의 정수리를 밀착시킨 채 미동도 하지 않고 있다.'));
  await epSay(ME('뭐 하세요?'),B63('충전중임.',2));
  await sqCard('SUB QUEST #63',SQ63T,'서브퀘스트 발생!');
  await epSay(ME('뭘 충전하는데요?'),B63('저요.',2),ME('……?'),B63('오늘 번쩍 너무 많이해서 배터리 다닳았음.'),ME('사람이 무슨 배터리가 있어요?'),B63('님 배터리없음????',1),ME('없는데요.'),B63('신기하네.',2));
  SQ63.fx={bat:0,lean:1};await wait(1300);
  SQ63.fx={bat:1,glow:1,lean:1};cutAnim('lb63','spark',{ms:340});await wait(1500);
  await epSay(B63('오.',2),B63('충전 1% 완료임.'),ME('얼마나 걸리는데요?'),B63('지금 4시간째임.',2),ME('……그냥 쉬는 게 더 빠르지 않아요?'),B63('충전방식이 다른거임.'));
  /* SCENE 02 충전 실패 */
  SQ63.fx={bat:1,lean:1};cutAnim('lb63','lean2');await epSay(NAR('잠시 침묵이 흐른다.'));await wait(600);
  cutAnim('lb63','lean');cutEmo('lb63','ex',1200);await wait(900);
  await epSay(B63('아 맞다.',1));
  SQ63.fx=null;cutAnim('lb63','back');await wait(500);
  await epSay(B63('저 무선충전 지원안함.',2),ME('…….'));cutAnim('lb63','scratch');
  await epSay(B63('4시간 날렸음.',3),ME('아까 1% 충전됐다면서요?'),B63('기분탓이었나봄.',1));
  await epSay(NAR('대머리는 자신의 주머니를 뒤적거리다가 휴대용 보조배터리를 꺼낸다.'));cutAnim('lb63','pull');
  await epSay(B63('님 이거 가지셈. 저한테 안맞음.'),ME('저한테 왜 주세요?'));cutAnim('lb63','hold');
  await epSay(B63('충전단자가 없음.',2),ME('당연하죠…….'));
  const it=sqGear('neck','휴대용 보조배터리',S63A+'powerbank.png?v=1',2);Q.got=it.id;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_063&&sv.sq.SQ_063.got);
  await sqItemAcq({top:'NEW EQUIPMENT',title:'3성 장신구 획득!',name:'휴대용 보조배터리',img:S63A+'powerbank.png?v=1',desc:'작고 귀여운 흰색·연보라색 보조배터리. 작은 충전 표시등과 짧은 케이블이 달려 있다. 대머리에게는 충전단자가 없어서 못 쓴다고 한다.',eq:1,saved:1})}
  SQ63.fx=null;cutAnim('lb63','hold');
  await epSay(B63('그냥 자고 충전하겠음.',2),B63('수고하셈.'));
  await epSay(NAR('대머리는 터벅터벅 마을광장 밖으로 걸어 나간 뒤 사라진다.'));await spotLeave('lb63',.26,.07);
  await epSay(IN('그게 그냥 자는 거잖아.'))}
 catch(e){console.error('sq63',e)}
 finally{SQ63.fx=null}
 await spotEnd(SQ63C,'63',SQ63T,`<span>획득 보상</span><p><img src="${S63A}powerbank.png?v=1" alt="">3성 장신구 〈휴대용 보조배터리〉</p>`)}
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_063;if(Q&&!Q.done&&Q.st==='STARTED'&&!Q.got&&!SQ.busy&&!CUT.on){Q.st='AVAILABLE';save()}if(!CUT.on&&SQ63.fx&&!SQ.busy)SQ63.fx=null}catch(e){}},1500);
QLOG.push({id:'SQ_063',no:'63',t:SQ63T,ic:S63A+'f0.png?v=1',im:S63A+'powerbank.png?v=1',fit:1,d:'광장 가로등에 정수리를 대고 충전 중이라던 대머리는 4시간 만에 자신이 무선충전을 지원하지 않는다는 사실을 깨달았다. 자기한테는 충전단자가 없다며 보조배터리를 주고 자러 갔다.',r:()=>['3성 장신구 〈휴대용 보조배터리〉']});
Object.assign(QLH,{SQ_063:[[],'지하철을 자주 타고 날짜가 꽤 지난 뒤 마을광장의 가로등을 살펴보세요']});
