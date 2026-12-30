/* ===================== 서브퀘 #70 「대머리의 유산」 (2026-12-31 사용자 기획서·그림) =====================
   개방: EP.06 완료 + 서브퀘 누적 35개 완료(sqDoneN, #50과 같은 셈). 시작: 다른 장면이 없는 날 광장의 노인 대머리(sqSpot, act ol70)에게 말 걸기.
   S.sq.SQ_070 = {st AVAILABLE→HUNT→STARTED(전달 장면)→COMPLETED, got:{a,b,c}, give:{w,a,n}}. 퀘스트 아이템 S.qitems.q70a(낡은·책속세계)·q70b(은빛·트럼프카드 성)·q70c(황금빛·겨울궁전).
   각 던전 최종 보스를 쓰러뜨리면(아직 그 상자가 없을 때) 보스방에 상자(dunPost) → 직접 열면 획득 → 원래 완주 처리. 순서 자유.
   보상 ★4 대검 〈노신사의 검〉(mkWpn w_gs ★4) · ★4 중갑 〈노신사의 은빛 흉갑〉 · ★4 목걸이 〈노신사의 자수정 목걸이〉 — 이름·능력치 임시(기본 공식).
   그림 tools/sqkit/cut.py: 걷기 assets/sq/sq70/w/bald.webp(18칸, #65와 같은 배치) · 포즈 p/bald.webp(0~3 오른쪽 달리기 · 4 손짓 · 5 상자 열기 · 6 상자 듦 · 7 번쩍 가리킴) · 얼굴 p/f0~3 · 상자 c/c0~2(닫힘)·o0~2(열림) · 장비 eq/sword·armor·neck */
const sq70=()=>sqQ('SQ_070'),SQ70T='대머리의 유산',S70A='assets/sq/sq70/';SQIDS.push('SQ_070');
EPA.ol70={im:S70A+'w/bald.webp?v=1',cw:240,ch:200,ref:150,foot:8,F:{idle:[0,1,2],stand:[0],front:[0],back:[3],fw:[6,7,8,9,10,11],bw:[12,13,14,15,16,17],run:[6,7,8,9,10,11],side:[6]}};WALKERS.ol70=1;
EPA.ol70p={im:S70A+'p/bald.webp?v=1',cw:240,ch:200,ref:150,foot:8,runR:1,F:{idle:[4],run:[0,1,2,3],side:[0],fw:[0,1,2,3],bw:[0,1,2,3],give:[4],open:[5],hold:[6],point:[7]}};WALKERS.ol70p=1;
const O70=(t,e=0)=>({n:'노인 대머리',f:S70A+'p/f'+e+'.png?v=1',t});
const S70K=[['a','q70a','낡은 보물상자','책속세계','book',()=>bookClear,f=>bookClear=f],['b','q70b','은빛 보물상자','트럼프카드 성','castle',()=>castleClear,f=>castleClear=f],['c','q70c','황금빛 보물상자','겨울궁전','ice',()=>iceClear,f=>iceClear=f]];
S70K.forEach(([k,q,n,dn],i)=>QITEM[q]={n,d:`노인 대머리가 ${dn} 최상층에 숨겨 둔 퀘스트용 보물상자. 열어 볼 수 없다. (퀘스트 아이템 · 판매·분해·교환·개봉·버리기 불가)`,img:S70A+'c/c'+i+'.png?v=1'});
const S70W='노신사의 검',S70R='노신사의 은빛 흉갑',S70N='노신사의 자수정 목걸이';
const S70P=[.38,.60];
const s70Txt=Q=>S70K.map(([k,,n])=>`${n} ${Q.got&&Q.got[k]?1:0}/1`).join(' · ');
const SQ70C=sqSpot({id:'SQ_070',act:'ol70',sheet:()=>'ol70',pan:'plaza',pos:()=>cutSnap(T2P.plaza,S70P[0],S70P[1]),nm:'노인 대머리',anim:'idle',
 open:()=>!!(S.ep6&&S.ep6.done)&&sqDoneN()>=35,here:Q=>!Q.done&&['AVAILABLE','HUNT','STARTED'].includes(Q.st),
 talk:Q=>Q.st==='AVAILABLE'?sq70a(Q):s70All(Q)?sq70c(Q):sq70w(Q)});
const s70All=Q=>S70K.every(([k])=>Q.got&&Q.got[k]);
async function sq70a(Q){spotCut(SQ70C);T2.goal=null;await imgReady(EPA.ol70.im,3000);await imgReady(EPA.ol70p.im,3000);await spotGo(SQ70C);sqBgm('ep0calm');
 try{await epSay(O70('반갑대머리.'));await sqCard('SUB QUEST #70',SQ70T,'서브퀘스트 발생!');
  await epSay(O70('님한테 제 유산 물려주고싶음.'),ME('갑자기요?'),O70('평생 모험하면서 모아둔 보물들임.',1),O70('이제는 다른사람한테 물려줄때가 된듯.'),ME('가족분들은요?'),O70('다들 현금으로 달라고함.',2),O70('장비는 필요없다고함.',2),ME('…….'),O70('님은 모험가니까 필요할거임.'),ME('어떤 장비인데요?'),O70('좋은것들임.',1),O70('근데 보물상자를 여러군데 숨겨놨음.'),ME('직접 가져와야 하나요?'),O70('ㅇㅇ 유산받으려면 그정도는 해야됨.',3));
  const a=CUT.acts.ol70;if(a){a.k='ol70p';a.anim='give';a.t0=performance.now()}
  await epSay(NAR('노인 대머리는 주인공에게 보물상자를 보관해 둔 세 곳의 위치를 알려준다.'),NAR('동화세계(책속세계) · 트럼프카드 성 · 겨울궁전 — 각 던전의 최종 보스를 쓰러뜨리면 보스방에 보물상자가 나타난다.'));
  Object.assign(Q,{st:'HUNT',got:Q.got||{}});save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_070&&sv.sq.SQ_070.st==='HUNT');
  await sqCard('퀘스트 갱신','노인 대머리의 보물상자 회수하기',s70Txt(Q));sqObjOf('SQ_070','보물상자 회수 · '+s70Txt(Q),null)}
 catch(e){console.error('sq70a',e)}finally{const a=CUT.acts.ol70;if(a){a.k='ol70';a.anim='idle';a.mark=0}sqBgm(undefined);T2.camX=T2.camY=null;cutEnd()}}
async function sq70w(Q){spotCut(SQ70C);await spotGo(SQ70C);try{await epSay(O70('유산받으려면 그정도는 해야됨.'),NAR('회수 현황 — '+s70Txt(Q)))}finally{T2.camX=T2.camY=null;cutEnd()}}
/* 던전: 보스방 보물상자 */
S70K.forEach(([k,q,n,dn,th,get,set],i)=>dunPost({id:'SQ_070'+k,get,set,when:()=>{const Q=sq70();return D&&D.th===th&&Q&&Q.st==='HUNT'&&!(Q.got&&Q.got[k])},
 obj:{img:S70A+'c/c'+i+'.png?v=1',w:1.15,glow:1,log:'보스방 한쪽에서 무언가 반짝이고 있어요…'},
 talk:async(W,o)=>{const Q=sq70();W.qpost.talked=1;o.img=S70A+'c/o'+i+'.png?v=1';try{SFX.play('open')}catch(e){}await wait(500);o.img=S70A+'c/c'+i+'.png?v=1';
  await epSay(IN('이게 말씀하신 보물상자인가 보네.'));
  S.qitems=S.qitems||{};S.qitems[q]=1;Q.got=Q.got||{};Q.got[k]=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_070&&sv.sq.SQ_070.got&&sv.sq.SQ_070.got[k]);
  W.qpost.keep=0;await sqItemAcq({top:'QUEST ITEM',title:'퀘스트 아이템 획득!',img:S70A+'c/c'+i+'.png?v=1',name:n,desc:'노인 대머리에게 전달해야 하는 보물상자.',saved:1});
  if(s70All(Q)){await sqCard('퀘스트 갱신','노인 대머리에게 보물상자 전달하기',s70Txt(Q));sqObjOf('SQ_070','마을광장의 노인 대머리에게 보물상자 전달하기',null)}
  else{try{sqPop(n+' 회수!',s70Txt(Q),'#ffd84a')}catch(e){}sqObjOf('SQ_070','보물상자 회수 · '+s70Txt(Q),null)}}}));
/* 광장: 바닥에 놓은 상자 3개 (S70G = [[x,y,열림]…]) */
let S70G=null;
{const _c=cutDraw;cutDraw=function(x,r,t,layer){try{if(layer!==1&&S70G&&T2.pan==='plaza'){const P=T2P.plaza,ch=r.h*(P.cs||.07)*1.6*102/120;for(const [gx,gy,op,i] of S70G){const im=GIMG(S70A+'c/'+(op?'o':'c')+i+'.png?v=1');if(im.complete&&im.naturalWidth){const w=ch*.62;x.drawImage(im,r.ox+gx*r.w-w/2,r.oy+gy*r.h-w*.92,w,w)}}}}catch(e){}return _c.apply(this,arguments)}}
async function sq70c(Q){Q.st='STARTED';save();spotCut(SQ70C);T2.goal=null;await imgReady(EPA.ol70p.im,3000);await spotGo(SQ70C);sqBgm('ep0calm');
 const A=()=>CUT.acts.ol70,pose=an=>{const a=A();if(a){a.k=an==='idle'?'ol70':'ol70p';a.anim=an;a.t0=performance.now()}};
 Q.give=Q.give||{};
 try{if(!Q.gave){await epSay(ME('말씀하신 보물상자 전부 가져왔어요.'),O70('오 다찾아왔음.',1),O70('이게 제 평생의 재산임.',3));
   await epSay(NAR('주인공은 노인 대머리에게 보물상자 세 개를 전달한다.'));for(const [,q] of S70K)S.qitems[q]=0;Q.gave=1;save();try{SFX.play('buy')}catch(e){}}
  const a=A();await epSay(NAR('노인 대머리는 세 개의 보물상자를 바닥에 내려놓는다.'));pose('open');
  S70G=[[a.x-.045,a.y+.035,0,0],[a.x,a.y+.05,0,1],[a.x+.045,a.y+.035,0,2]];try{SFX.play('heavy')}catch(e){}await wait(500);pose('idle');
  await epSay(ME('정말 제가 받아도 돼요?'),O70('ㅇㅇ 근데 상속세 내야됨.',3),ME('얼마인데요?'),O70('500골드임.',3),ME('누구한테 내는 건데요?'),O70('저한테.',3),ME('…….'));
  await epSay(NAR('잠시 침묵이 흐른다.'));await wait(600);await epSay(O70('아님말고. 그냥 드림.',1));
  await epSay(NAR('노인 대머리는 보물상자를 하나씩 개봉한다.'),NAR('먼저 낡은 보물상자를 열어 무기를 꺼낸다.'));S70G[0][2]=1;try{SFX.play('open')}catch(e){}pose('give');
  await epSay(O70('이건 제가 예전에 쓰던 무기임.'));
  if(!Q.give.w){const it=mkWpn(RECIPE.find(r=>r.id==='w_gs'),4);Object.assign(it,{name:S70W,pic:S70A+'eq/sword.png?v=1',sq70:1});S.items.push(it);Q.give.w=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_070&&sv.sq.SQ_070.give&&sv.sq.SQ_070.give.w)}
  await sqItemAcq({top:'NEW EQUIPMENT',title:'★4 무기 획득!',img:S70A+'eq/sword.png?v=1',name:S70W,desc:'노인 대머리가 젊은 시절 쓰던 대검. 오래됐지만 날은 아직 살아 있다.',eq:1,saved:1});
  await epSay(NAR('다음으로 은빛 보물상자를 열어 방어구를 꺼낸다.'));S70G[1][2]=1;try{SFX.play('open')}catch(e){}
  await epSay(O70('이거 덕분에 안죽고 여기까지 살아왔음.',1));
  if(!Q.give.a){sqGear('heavy',S70R,S70A+'eq/armor.png?v=1',3);Q.give.a=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_070&&sv.sq.SQ_070.give&&sv.sq.SQ_070.give.a)}
  await sqItemAcq({top:'NEW EQUIPMENT',title:'★4 방어구 획득!',img:S70A+'eq/armor.png?v=1',name:S70R,desc:'푸른 보석이 박힌 은빛 흉갑. 노인 대머리를 끝까지 살아남게 해 준 갑옷.',eq:1,saved:1});
  await epSay(NAR('마지막으로 황금빛 보물상자를 열어 장신구를 꺼낸다.'));S70G[2][2]=1;try{SFX.play('open')}catch(e){}
  await epSay(O70('이건 꽤 귀한 물건임. 잘쓰셈.',3));
  if(!Q.give.n){sqGear('neck',S70N,S70A+'eq/neck.png?v=1',3);Q.give.n=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_070&&sv.sq.SQ_070.give&&sv.sq.SQ_070.give.n)}
  await sqItemAcq({top:'NEW EQUIPMENT',title:'★4 장신구 획득!',img:S70A+'eq/neck.png?v=1',name:S70N,desc:'커다란 자수정이 박힌 금 목걸이. 꽤 귀한 물건이라고 한다.',eq:1,saved:1});
  pose('idle');S70G=null;
  await epSay(ME('감사합니다. 그런데 이제 은퇴하시는 거예요?'),O70('ㄴㄴ.',2),ME('네?'),O70('인벤토리 꽉차서 정리한거임.',2),ME('……유산이라면서요?'),O70('드립이었음.',3),O70('이제 인벤토리 세칸 비었음.',1),O70('다시 파밍하러감.',3));
  await epSay(NAR('노인 대머리는 정수리를 번쩍인 뒤 지하철 이동 포탈을 향해 빠르게 뛰어간다.'));pose('point');TGLOW.ol70={w:1.1};try{SFX.play('buff')}catch(e){}await wait(900);TGLOW.ol70=0;
  {const b=A();if(b){b.k='ol70p';b.anim='run';b.ms=90;T2.camX=T2.camY=null;const d=t3Door('cave'),ex=cutSnap(T2P.plaza,d[0],d[1]+.01);await cutWalk('ol70',ex[0],ex[1],{spd:.2});for(let i=1;i<=10;i++){b.alpha=1-i/10;await wait(40)}delete CUT.acts.ol70}}
  await epSay(IN('아직 한참 더 모험하실 것 같다…….'))}
 catch(e){console.error('sq70c',e)}finally{S70G=null;TGLOW.ol70=0}
 if(Q.give.w&&Q.give.a&&Q.give.n)await spotEnd(SQ70C,'70',SQ70T,`<span>획득 보상</span><p>⚔️ ★4 무기 〈${S70W}〉</p><p>🛡️ ★4 방어구 〈${S70R}〉</p><p>📿 ★4 장신구 〈${S70N}〉</p>`);else{Q.st='HUNT';save();cutEnd()}}
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_070;if(Q&&!Q.done&&Q.st==='STARTED'&&!SQ.busy&&!CUT.on){Q.st='HUNT';save()}}catch(e){}},1500);
QLOG.push({id:'SQ_070',no:'70',t:SQ70T,ic:S70A+'p/f0.png?v=1',im:S70A+'c/c2.png?v=1',fit:1,d:'고급 정장을 입은 노인 대머리가 평생 모은 보물을 물려주겠다며 동화세계·트럼프카드 성·겨울궁전에 숨긴 보물상자를 가져오라고 했다. 상자를 모두 찾아 주자 ★4 장비 세 개를 넘겨 줬지만, 사실은 인벤토리가 꽉 차서 정리한 것이었다.',r:()=>[`★4 무기 〈${S70W}〉`,`★4 방어구 〈${S70R}〉`,`★4 장신구 〈${S70N}〉`]});
Object.assign(QLH,{SQ_070:[['ep6'],'서브퀘스트를 아주 많이 해낸 뒤 광장에서 정장 차림의 노신사를 찾아보세요']});
SQTEST[70]=()=>{S.ep6=S.ep6||{};S.ep6.done=1;for(let i=1;i<=60&&sqDoneN()<35;i++){const k='SQ_0'+String(i).padStart(2,'0');if(i!==70&&!(S.sq[k]&&S.sq[k].done))S.sq[k]={st:'COMPLETED',done:1}}S.castleLegacy=1;S.iceLegacy=1;T2.pan='camp';toast('광장에 노인 대머리가 있어요')};
