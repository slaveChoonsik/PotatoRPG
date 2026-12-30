/* ===================== 서브퀘 #71 「폭주하는 정수리」 (2026-12-31 사용자 기획서·그림) =====================
   개방: EP.02 완료 + 마법·잡화점 누적 방문 5회(S.rec.msN — 이 기능 이후 mshop에 들어갈 때마다 1). 시작: 다른 장면이 없는 날 광장에서
   정수리가 계속 빛나는 대머리(공용 대머리 무작위, sqSpot act bl71)에게 말 걸기. S.sq.SQ_071 = {st AVAILABLE→GO→COMPLETED, pb, got}.
   GO 동안 마을에서 따라다님(sqfOn 'bl71F', 파티·펫과 무관). 함께 마법·잡화점에 들어가면(다른 장면이 없을 때) 자동 장면. 보상 ★3 투구 〈수면안대〉.
   마법상점 주인은 방에 도트가 없어서(바탕 그림에도 없음) 대사 얼굴과 해설로만 나옴.
   그림 tools/sqkit/cut.py items: assets/sq/sq71/g0~3(계속 빛남) · d0·d1(약해짐) · d2(다시 번쩍) · d3(다시 켜짐) · mask·mask2 · sp·dot */
const sq71=()=>sqQ('SQ_071'),SQ71T='폭주하는 정수리',S71A='assets/sq/sq71/';SQIDS.push('SQ_071');
const B71=(t,e=0)=>{const Q=sq71();return PBF(Q&&Q.pb!=null?Q.pb:0,t,e)};
const S71P=[.60,.78];
/* 마법상점 방문 세기 */
let s71pan=null;setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.roster)return;const p=SCREEN==='village'&&!D?T2.pan:null;if(p!==s71pan){if(p==='mshop'){S.rec=S.rec||{};S.rec.msN=(S.rec.msN|0)+1;save()}s71pan=p}}catch(e){}},300);
/* 빛: S71L[배우 id] = {m:'on'|'fade'|'off'|'burst', at} */
const S71L={};
{const _d=t2Draw;t2Draw=function(){const r0=_d.apply(this,arguments);try{const ids=Object.keys(S71L).filter(k=>S71L[k]&&CUT.acts[k]&&CUT.acts[k].pan===T2.pan);if(ids.length){const cv=$('#town2'),x=cv&&cv.getContext('2d'),r=t2Rect(),P=T2P[T2.pan];if(x&&r){const chH=r.h*(P.cs||.07)*1.6*102/120,now=performance.now();
 for(const k of ids){const a=CUT.acts[k],L=S71L[k],e=now-(L.at||0);if(a.vis===0)continue;let n=null,al=1,sc=1;
  if(L.m==='on')n='g'+[0,1,2,1,3,1][Math.floor(now/170)%6];
  else if(L.m==='fade'){const k2=e/1800;if(k2>=1)continue;n=k2<.45?'g1':k2<.8?'d0':'d1';al=1-k2*.7}
  else if(L.m==='burst'){n=e<350?'d1':e<800?'d2':'g2';sc=e<800?1.3:1;if(e>1400){L.m='on'}}
  if(!n)continue;const im=GIMG(S71A+n+'.png?v=1');if(!im.complete||!im.naturalWidth)continue;
  const px=r.ox+a.x*r.w,py=r.oy+a.y*r.h,w=chH*1.15*sc,hy=py-chH*.97,A=al*(a.alpha!=null?a.alpha:1);x.save();x.globalAlpha=A*(L.m==='on'?.55+.15*Math.sin(now/260):.6);const G=x.createRadialGradient(px,hy,0,px,hy,chH*.42*sc);G.addColorStop(0,'rgba(255,236,150,.95)');G.addColorStop(.45,'rgba(255,205,80,.45)');G.addColorStop(1,'rgba(255,190,60,0)');x.fillStyle=G;x.fillRect(px-chH,hy-chH,chH*2,chH*2);x.globalAlpha=A;x.drawImage(im,px-w/2,hy-w*.5,w,w);x.globalCompositeOperation='lighter';x.globalAlpha=A*.6;x.drawImage(im,px-w/2,hy-w*.5,w,w);x.restore()}}}}catch(e){}return r0}}
const SQ71C=sqSpot({id:'SQ_071',act:'bl71',sheet:Q=>'pb'+pbPick(Q),pan:'plaza',pos:()=>cutSnap(T2P.plaza,S71P[0],S71P[1]),nm:'빛나는 대머리',anim:'idle',
 open:()=>!!(S.ep2&&S.ep2.done)&&((S.rec&&S.rec.msN)|0)>=5,here:Q=>!Q.done&&Q.st==='AVAILABLE',talk:Q=>sq71a(Q)});
/* 광장 NPC는 늘 빛남 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.sq)return;const Q=S.sq.SQ_071;S71L.bl71=CUT.acts.bl71&&Q&&!Q.done?(S71L.bl71||{m:'on'}):null;
 const on=Q&&Q.st==='GO'&&!Q.done;if(on&&SCREEN==='village'&&!D&&!CUT.on&&!SQ.busy&&!SQF.ids.includes('bl71F'))sqfOn([['bl71F','pb'+(Q.pb||0)]]);
 if(!on&&SQF.ids.includes('bl71F')){SQF.ids=SQF.ids.filter(i=>i!=='bl71F');delete CUT.acts.bl71F}
 S71L.bl71F=on&&CUT.acts.bl71F?(S71L.bl71F||{m:'on'}):null;
 /* 마법상점 장면 */
 if(on&&SCREEN==='village'&&!D&&T2.pan==='mshop'&&CUT.acts.bl71F&&CUT.acts.bl71F.vis!==0&&sqFree()&&sqVil()&&!SQ.busy&&!CUT.on)sqRun(sq71b)}catch(e){}},500);
async function sq71a(Q){pbPick(Q);spotCut(SQ71C);T2.goal=null;await spotGo(SQ71C);sqBgm('ep0silly');
 try{await epSay(B71('반갑대머리.'));await sqCard('SUB QUEST #71',SQ71T,'서브퀘스트 발생!');
  await epSay(B71('님 큰일났음.',2),ME('왜요?'),B71('번쩍이 안꺼짐.',3));
  await epSay(NAR('주인공은 대머리의 정수리를 바라본다.'),NAR('대머리의 정수리에서는 강한 황금빛이 계속 뿜어져 나오고 있다.'));
  await epSay(ME('어쩌다가 그렇게 됐어요?'),B71('어제 번쩍 연습하다가 이렇게됐음.'),B71('눈감아도 밝아서 잠을 못잠.',3),ME('얼마나 연습하신 거예요?'),B71('한 500번 했음.'),ME('…….'),B71('지나가는 대머리들이 자꾸 저보고 공명하자고함.',3),ME('마법상점에 가보셨어요?'),B71('같이가주셈. 앞이 잘안보임.'),ME('알겠어요.'),B71('감사감사.',1));
  Q.st='GO';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_071&&sv.sq.SQ_071.st==='GO');
  await sqCard('퀘스트 갱신','대머리와 함께 마법상점 방문하기','✔ 빛나는 대머리의 부탁 듣기');sqObjOf('SQ_071','대머리와 함께 마법·잡화점 방문하기',{plaza:t3Door('alchemy'),v3:1})}
 catch(e){console.error('sq71a',e)}finally{const a=CUT.acts.bl71,p=a?[a.x,a.y]:null;delete CUT.acts.bl71;S71L.bl71=null;sqBgm(undefined);T2.camX=T2.camY=null;cutEnd();if(sq71().st==='GO'){sqfOn([['bl71F','pb'+(Q.pb||0),p&&p[0],p&&p[1]]]);S71L.bl71F={m:'on'}}}}
async function sq71b(){const Q=sq71();e4Cut();T2.goal=null;SQF.ids=SQF.ids.filter(i=>i!=='bl71F');const f=CUT.acts.bl71F;const p=cutSnap(T2P.mshop,T2.x+.07,T2.y);delete CUT.acts.bl71F;
 const b=cutAct('bl71m','pb'+(Q.pb||0),f?f.x:p[0],f?f.y:p[1],'idle',{free:1});S71L.bl71m={m:'on'};S71L.bl71F=null;
 if(Math.hypot((b.x-p[0])*1.33,b.y-p[1])>.02)await cutWalk('bl71m',p[0],p[1],{spd:.15});cutFace('bl71m',0);cutFace('me',0);sqBgm('ep0silly');
 try{await epSay(NAR('마법상점 주인은 밝게 빛나는 대머리를 바라본다.'));
  await epSay(E3MS('……뭘 어떻게 하면 이렇게 되는 거야?'),B71('번쩍하다가 재채기했음.'),E3MS('그걸 왜 그렇게까지 연습하는데?'),B71('더 강력한 번쩍을 하고싶었음.'),E3MS('하여간 별 이상한 녀석들이 다 있네.'));
  await epSay(NAR('마법상점 주인은 대머리에게 가까이 다가간다.'),E3MS('잠깐 가만히 있어 봐.'));
  await epSay(NAR('마법상점 주인이 대머리의 정수리 위에 손을 올리고 마법을 시전한다.'));
  try{SFX.play('holy')}catch(e){}try{SFX.play('heal')}catch(e){}CUT.fx=[{x:b.x,y:b.y,t0:performance.now()}];await wait(900);
  S71L.bl71m={m:'fade',at:performance.now()};await wait(1900);S71L.bl71m=null;CUT.fx=null;
  await epSay(B71('오.',2),B71('드디어 어두워졌음!!!!!',1),ME('다행이네요.'),E3MS('됐어. 당분간 이상한 짓 하지 마.'),B71('오 감사감사.',1));
  await epSay(NAR('잠시 후 대머리가 자신의 정수리를 만져본다.'));
  await epSay(B71('정상작동하는지 확인해보겠음.'),ME('잠깐만요.'));
  S71L.bl71m={m:'burst',at:performance.now()};try{SFX.play('buff')}catch(e){}cutShake&&cutShake(6,400);
  await epSay(B71('번쩍!!!!!!!!',1));
  await epSay(NAR('대머리의 정수리에서 다시 강력한 황금빛이 뿜어져 나온다.'));
  await epSay(B71('아.',2),ME('…….'),E3MS('나가.'));
  await epSay(NAR('대머리는 다시 밝게 빛나는 자신의 정수리를 만져본다.'));
  await epSay(B71('아무래도 이렇게 살아야될듯.',3),ME('그냥 번쩍을 안 하면 되잖아요.'),B71('그건 대머리로서 있을수없는일임.',4),ME('…….'),B71('아 맞다. 님 이거 가지셈.'));
  await epSay(NAR('대머리는 주인공에게 수면안대를 건넨다.'));
  if(!Q.got){sqGear('helm','수면안대',S71A+'mask.png?v=1',2);Q.got=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_071&&sv.sq.SQ_071.got)}
  await sqItemAcq({top:'NEW EQUIPMENT',title:'★3 방어구 획득!',img:S71A+'mask.png?v=1',name:'수면안대',desc:'아무리 밝은 곳에서도 편안하게 잠들 수 있도록 만들어진 수면안대. 자신의 정수리에서 발생하는 빛까지 막아주지는 못한다.',eq:1,saved:1});
  await epSay(ME('본인이 쓰셔야 하는 거 아니에요?'),B71('써도 밝음.'),ME('…….'),B71('이제 야간 경비원으로 취직해야겠음.',1),B71('조명값 절약가능함.',1),B71('아무튼 감사했음. 수고하셈.'));
  await epSay(NAR('대머리는 정수리가 환하게 빛나는 상태로 마법상점 밖으로 걸어 나간다.'));
  {const ex=cutSnap(T2P.mshop,.5,.93);await cutWalk('bl71m',ex[0],ex[1],{spd:.12});const c=CUT.acts.bl71m;if(c){for(let i=1;i<=10;i++){c.alpha=1-i/10;await wait(45)}delete CUT.acts.bl71m}S71L.bl71m=null}
  await epSay(E3MS('다음부터 저런 손님은 데려오지 마.'),ME('죄송합니다…….'));
  await cutFade(1,600);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_071&&sv.sq.SQ_071.done)}
 catch(e){console.error('sq71b',e)}
 finally{delete CUT.acts.bl71m;S71L.bl71m=null;CUT.fx=null;epClear();sqBgm(undefined);cutEnd();try{render()}catch(e){}}
 if(Q.done){await sqDone('71',SQ71T,'<span>획득 보상</span><p>😴 ★3 방어구 〈수면안대〉</p>');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}}
QLOG.push({id:'SQ_071',no:'71',t:SQ71T,ic:'assets/npc/pb/f0_2.png?v=1',im:S71A+'mask.png?v=1',fit:1,d:'번쩍을 500번 연습하다 정수리 빛이 꺼지지 않게 된 대머리를 마법상점에 데려갔다. 주인이 마법으로 빛을 꺼 줬지만 대머리는 확인한다며 바로 다시 번쩍였고, 결국 그렇게 살기로 하고 수면안대를 건넸다.',r:()=>['★3 방어구 〈수면안대〉']});
Object.assign(QLH,{SQ_071:[['ep2'],'마법·잡화점을 자주 드나들다 보면 광장에서 유난히 밝은 대머리를 만날지도 몰라요']});
SQTEST[71]=()=>{S.ep2=S.ep2||{};S.ep2.done=1;S.rec.msN=Math.max(5,S.rec.msN|0);T2.pan='camp';toast('광장에 빛나는 대머리가 있어요')};
