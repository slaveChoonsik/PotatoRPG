/* ===================== SUB QUEST #75 「보험금 내놓으셈」 (2026-12-31 사용자 기획서·보험설계사/청구인 대머리 시트·서류·지퍼백·서류가방 그림) =====================
   개방: EP.02 완료 + 던전 누적 완주 15회(dunClears — 같은 던전 반복 포함, 중도 귀환·실패는 안 셈). #51 진행·선택과 무관.
   시작: 다른 장면이 없는 날 길드 2층 사무실, 서류가방 든 보험설계사 대머리(sqSpot, act ag75) 말 걸기.
   S.sq.SQ_075 = {st AVAILABLE→STARTED→COMPLETED, got 서류가방 id}. 보험 가입·납부·청구 시스템 없음, 골드·아이템 차감 없음(서류·지퍼백은 장면용 그림만).
   그림: tools/sq7174/agent.py → assets/sq/sq75/bald.webp(260칸 8개: 0 자신만만·1 서류 보여줌·2 난처·3 당황·4 가방 내밂·5 도망 / 6 청구인 지퍼백·7 청구인 쫓아감),
   f0~2 설계사 얼굴(자신만만·난처·당황) · f3 청구인 얼굴 · form 서류 · zip 지퍼백 · bag 서류가방(보상 아이콘). 걷는 칸이 따로 없어 걷기·뛰기는 5·7번 칸. */
const sq75=()=>sqQ('SQ_075'),SQ75T='보험금 내놓으셈',S75A='assets/sq/sq75/';SQIDS.push('SQ_075');
EPA.ag75={im:S75A+'bald.webp?v=1',cw:260,ch:260,ref:225,foot:4,runR:1,F:{idle:[0],stand:[0],front:[0],back:[0],side:[5],fw:[5],bw:[5],run:[5],show:[1],trouble:[2],panic:[3],give:[4]}};
EPA.cl75={im:S75A+'bald.webp?v=1',cw:260,ch:260,ref:225,foot:4,runR:1,F:{idle:[6],stand:[6],front:[6],back:[7],side:[7],fw:[7],bw:[7],run:[7],bag:[6]}};
WALKERS.ag75=WALKERS.cl75=1;
const AG75=(t,e=0)=>({n:'보험설계사 대머리',f:S75A+'f'+e+'.png?v=1',t}),CL75=t=>({n:'대머리',f:S75A+'f3.png?v=1',t});
const SQ75C=sqSpot({id:'SQ_075',act:'ag75',sheet:()=>'ag75',pan:'ghq2',pos:()=>cutSnap(T2P.ghq2,.565,.73),nm:'보험설계사 대머리',
 open:()=>!!(S.ep2&&S.ep2.done)&&dunClears()>=15,here:Q=>Q.st==='AVAILABLE',talk:Q=>sq75a(Q)});
/* 장면 동안 머리 위에 서류·지퍼백 그림 */
const SQ75V={pop:null};   /* {id, img} */
{const _d=t2Draw;t2Draw=function(){const r0=_d.apply(this,arguments);try{const F=SQ75V.pop,a=F&&CUT.acts[F.id];if(a){const cv=$('#town2'),x=cv&&cv.getContext('2d'),r=t2Rect(),P=T2P[T2.pan],im=GIMG(F.img);if(x&&r&&P&&im.complete&&im.naturalWidth){
  const chH=r.h*(P.cs||.07)*1.6*102/120,w=chH*.62,px=r.ox+a.x*r.w,py=r.oy+a.y*r.h-chH*1.25+Math.sin(performance.now()/300)*2;
  x.save();x.fillStyle='rgba(255,255,255,.85)';x.strokeStyle='#5a3a20';x.lineWidth=2;x.beginPath();x.roundRect?x.roundRect(px-w*.62,py-w*.62,w*1.24,w*1.24,8):x.rect(px-w*.62,py-w*.62,w*1.24,w*1.24);x.fill();x.stroke();x.drawImage(im,px-w/2,py-w/2,w,w);x.restore()}}}catch(e){}return r0}}
async function sq75a(Q){spotCut(SQ75C);T2.goal=null;for(const f of ['bald.webp','f0.png','f1.png','f2.png','f3.png','form.png','zip.png','bag.png'])await imgReady(S75A+f+'?v=1',2000);
 Q.st='STARTED';save();await spotGo(SQ75C);sqBgm('ep0silly');const a=CUT.acts.ag75;
 try{/* SCENE 01 탈모보험 */
  if(!Q.got){
  await epSay(AG75('님 보험 가입하실?',0));
  await sqCard('SUB QUEST #75',SQ75T,'서브퀘스트 발생!');
  await epSay(ME('무슨 보험인데요?'),AG75('탈모보험임.',0),AG75('머리카락 잃으면 보상해드림.',0));
  a.anim='show';SQ75V.pop={id:'ag75',img:S75A+'form.png?v=1'};
  await epSay(NAR('보험설계사 대머리는 주인공에게 탈모보험 가입 서류를 보여준다.'));
  await epSay(ME('여기 사람들 대부분 대머리잖아요.'),AG75('그래서 고객이 개많음.',0),ME('그럼 보험금 지급도 많이 하시겠네요?'));
  SQ75V.pop=null;a.anim='idle';await epSay(AG75('가입 전에 발생한 탈모는 보상안됨.',0),ME('…….'));
  /* SCENE 02 보험금 청구 */
  await epSay(NAR('보험설계사 대머리와 주인공이 대화하던 중 또 다른 대머리가 사무실로 들어온다.'));
  {const P=T2P.ghq2,e=P.exit||[.5,.95],s=cutSnap(P,e[0],Math.min(e[1],.93)),t=cutSnap(P,a.x+.07,a.y+.01);cutAct('cl75','cl75',s[0],s[1],'run',{free:1});T2.camX=T2.camY=null;await cutWalk('cl75',t[0],t[1],{spd:.16});const c=CUT.acts.cl75;c.anim='bag';c.flip=1;a.flip=0;await cutCam((a.x+t[0])/2,a.y-.03,400)}
  const c=CUT.acts.cl75;
  await epSay(NAR('보험금 청구인 대머리는 보험설계사 대머리에게 다가간다.'));
  await epSay(CL75('님 저 보험금 받으러왔음.'),AG75('머리카락 얼마나 빠지셨음?',0),CL75('전부임.'),AG75('가입 당시에도 없으셨잖음.',1),CL75('ㄴㄴ 한가닥 있었음.'),AG75('증거있음?',1));
  await epSay(NAR('대머리는 주머니에서 작은 투명 지퍼백을 꺼낸다.'));SQ75V.pop={id:'cl75',img:S75A+'zip.png?v=1'};
  await epSay(NAR('지퍼백 안에는 검은색 머리카락 한 가닥이 들어 있다.'));
  await epSay(CL75('여기있음.'),AG75('이게 님꺼라는 증거있음?',1),CL75('제꺼임.'),AG75('입증불가임.',0),CL75('개억울함.'));
  sqBig('마지막 한가닥이었음!!!!!!!!',1000);await epSay(CL75('마지막 한가닥이었음!!!!!!!!'));
  a.anim='trouble';await epSay(AG75('안타깝지만 보상불가임.',1),CL75('그럼 보험은 왜 가입시켰음????'),AG75('혹시 모를 탈모에 대비하기 위해서임.',1),CL75('이미 탈모왔잖음!!!!!!!!'));
  SQ75V.pop=null;await epSay(NAR('두 대머리는 한동안 서로를 바라보며 실랑이를 벌인다.'),NAR('주인공은 옆에서 황당한 표정으로 두 사람을 지켜본다.'));
  /* SCENE 03 폐업 */
  a.anim='panic';await epSay(NAR('보험금 청구인과 실랑이를 벌이던 보험설계사 대머리는 갑자기 깊은 한숨을 쉰다.'));
  await epSay(AG75('하.. 보험사업 개힘듦.',2),AG75('오늘부로 폐업하겠음.',1),CL75('제 보험금은요????'),AG75('보험사가 없어졌음.',0),CL75('????'));
  a.anim='give';a.flip=1;await epSay(NAR('보험설계사 대머리는 자신이 들고 있던 서류가방을 주인공에게 건넨다.'));
  await epSay(AG75('님 이거 가지셈.',0));
  const it=sqGear('light','보험설계사의 서류가방',S75A+'bag.png?v=1',2);Q.got=it.id;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_075&&sv.sq.SQ_075.got);
  await sqItemAcq({top:'NEW EQUIPMENT',title:'3성 방어구 〈보험설계사의 서류가방〉 획득!',name:'보험설계사의 서류가방',img:S75A+'bag.png?v=1',desc:'탈모보험 사업을 그만둔 대머리가 남기고 간 서류가방. 수많은 보험 가입 서류가 들어 있지만 보험금을 지급한 기록은 찾아볼 수 없다.',eq:1,saved:1})}
  a.anim='idle';if(!CUT.acts.cl75){const t=cutSnap(T2P.ghq2,a.x+.07,a.y+.01);cutAct('cl75','cl75',t[0],t[1],'bag',{free:1});CUT.acts.cl75.flip=1}
  await epSay(ME('이걸 왜 저한테 주세요?'),AG75('다음엔 가발사업 하려고함.',0),AG75('이제 가방 필요없음.',0),AG75('여기 가발 수요 개많을듯.',0));
  await epSay(NAR('보험금 청구인 대머리는 분노한다.'));
  sqBig('제 보험금부터 주셈!!!!!!!!',1000);await epSay(CL75('제 보험금부터 주셈!!!!!!!!'));
  await epSay(AG75('수고하셈.',2));
  await epSay(NAR('보험설계사 대머리는 황급히 사무실 출입구를 향해 뛰어간다.'));
  a.anim='run';const go1=spotExit('ag75',.2);await wait(500);
  sqBig('제 보험금 내놓으셈!!!!!!!!',1000);await epSay(CL75('제 보험금 내놓으셈!!!!!!!!'));
  await epSay(NAR('보험금 청구인 대머리는 보험설계사 대머리를 뒤쫓아간다.'));
  CUT.acts.cl75&&(CUT.acts.cl75.anim='run');await Promise.all([go1,spotExit('cl75',.2)]);
  await epSay(ME('…….'))}
 catch(e){console.error('sq75',e)}
 finally{SQ75V.pop=null;delete CUT.acts.cl75}
 await spotEnd(SQ75C,'75',SQ75T,`<span>획득 보상</span><p><img src="${S75A}bag.png?v=1" alt="">3성 방어구 〈보험설계사의 서류가방〉</p>`)}
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_075;if(Q&&!Q.done&&Q.st==='STARTED'&&!Q.got&&!SQ.busy&&!CUT.on){Q.st='AVAILABLE';save()}}catch(e){}},1500);
QLOG.push({id:'SQ_075',no:'75',t:SQ75T,ic:S75A+'f0.png?v=1',im:S75A+'bag.png?v=1',fit:1,d:'길드 2층에서 탈모보험을 팔던 보험설계사 대머리는 가입 전 탈모는 보상하지 않는다고 했다. 마지막 한 가닥을 지퍼백에 담아 온 대머리와 실랑이 끝에 그는 폐업을 선언하고, 서류가방을 주인공에게 넘긴 채 도망쳤다.',r:()=>['3성 방어구 〈보험설계사의 서류가방〉']});
Object.assign(QLH,{SQ_075:[[],'던전을 여러 번 완주한 뒤 길드 2층 사무실을 살펴보세요']});
