/* ===================== SUB QUEST #60 「대머리의 타임캡슐」 (2026-12-30 사용자 기획서·캡슐 그림) =====================
   개방: EP.05 완료 + 던전 누적 완주 50회(dunClears()). 시작: 마을광장 공용 대머리(무작위 pbPick, sqSpot — 그날 광장에 다른 장면이 있으면 다음 날) 말 걸기.
   S.sq.SQ_060 = {st: AVAILABLE→COLLECT→COMPLETED, n:{r,g,b,y} 확정 수(각 3), got 로켓 장비 id, give 캡슐 소모}.
   타임캡슐: COLLECT 동안 지정 던전(광진마트 빨강 · 책속세계(기획서의 「동화세계」) 초록 · 트럼프카드 궁전 파랑 · 겨울궁전 노랑)에 들어가면 그 색이 3개 미만일 때
   한 번에 1개 — 보스·중간 보스 층을 뺀 무작위 층, 걸어갈 수 있는 빈 칸(보물상자와 같은 tcSpot)에 반짝이며 놓임(D.ch {cap}). 밟으면 「발견」(미확정 P60),
   그 던전을 완주한 순간(S.<던전>Clear가 늘면) 확정 n+1. 중도 귀환·전멸이면 없음. 대사는 기획서 원문 그대로. 그림 tools/sq60/cut.py → assets/sq/sq60/. */
const sq60=()=>sqQ('SQ_060'),SQ60T='대머리의 타임캡슐';SQIDS.push('SQ_060');
const S60K={mart:['r','martClear','빨간색'],book:['g','bookClear','초록색'],castle:['b','castleClear','파란색'],ice:['y','iceClear','노란색']},S60C=['r','g','b','y'],S60N={r:'빨간색',g:'초록색',b:'파란색',y:'노란색'};
const S60IMG=k=>'assets/sq/sq60/'+k+'.png?v=1',S60LOCK=S60IMG('locket');
const s60n=Q=>{Q.n=Q.n||{r:0,g:0,b:0,y:0};return Q.n},s60All=Q=>S60C.every(c=>(s60n(Q)[c]|0)>=3);
const s60Obj=Q=>s60All(Q)?'마을광장의 대머리에게 타임캡슐 전달하기':'대머리의 타임캡슐 수집하기 ('+S60C.map(c=>S60N[c].slice(0,1)+' '+Math.min(3,s60n(Q)[c]|0)+'/3').join(' · ')+')';
const S60ARW={plaza:t3Door('cave'),v3:1};
/* 바닥에 내려놓은 캡슐(장면용): [{k,x,y}] 정규 좌표 */
let S60P=null;
{const _c=cutDraw;cutDraw=function(x,r,t,layer){try{if(layer!==1&&S60P&&T2.pan==='plaza'){const w=r.h*.06;for(const p of S60P){const im=GIMG(S60IMG(p.k));if(im.complete&&im.naturalWidth)x.drawImage(im,r.ox+p.x*r.w-w/2,r.oy+p.y*r.h-w*.92,w,w)}}}catch(e){}return _c.apply(this,arguments)}}
const SQ60C=sqSpot({id:'SQ_060',act:'b60',sheet:Q=>'pb'+pbPick(Q),pan:'plaza',pos:()=>cutSnap(T2P.plaza,.43,.64),nm:'대머리',
 open:()=>!!(S.ep5&&S.ep5.done)&&dunClears()>=50,here:Q=>!Q.done,talk:Q=>Q.st==='AVAILABLE'?sq60a(Q):s60All(Q)?sq60b(Q):sq60w(Q)});
const B60=(t,e=0)=>PBF(pbPick(sq60()),t,e);
/* ---------- SCENE 01 : 과거의 추억 ---------- */
async function sq60a(Q){spotCut(SQ60C);T2.goal=null;await imgReady(EPA['pb'+pbPick(Q)].im,3000);await spotGo(SQ60C);sqBgm('ep0calm');
 try{await epSay(B60('반갑대머리.',1));
  await sqCard('SUB QUEST #60',SQ60T,'서브퀘스트 발생!');
  await epSay(B60('님 저 어릴때 타임캡슐 묻어놨음.'),ME('어디에 숨겨뒀는데요?'),B60('여러군데임.'),B60('어릴때 추억좀 되찾고싶음. 찾아주셈.',3),ME('직접 찾으시면 되잖아요.'),B60('지금은 몬스터 개많아서 못감.',3),
   ME('얼마나 많이 묻어두셨는데요?'),B60('총 12개임.'),ME('……왜 그렇게 많이 묻으셨어요?'),B60('추억이 개많았음.',1));
  await epSay(NAR('대머리는 주인공에게 타임캡슐을 숨겨둔 장소를 알려준다.'),NAR('광진마트 · 책속세계 · 트럼프카드 궁전 · 겨울궁전에 색깔별로 3개씩 묻혀 있다.'));
  Q.st='COLLECT';s60n(Q);save();sqObjOf('SQ_060',s60Obj(Q),S60ARW);await sqCommit(sv=>sv.sq&&sv.sq.SQ_060&&sv.sq.SQ_060.st==='COLLECT')}
 finally{const a=CUT.acts.b60;if(a)a.mark=0;epClear();sqBgm(undefined);T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}}}
/* 아직 덜 모았을 때 */
async function sq60w(Q){spotCut(SQ60C);await spotGo(SQ60C);try{await epSay(NAR('아직 타임캡슐을 다 찾지 못했다.'),NAR(S60C.map(c=>S60N[c]+' 타임캡슐 '+Math.min(3,s60n(Q)[c]|0)+'/3').join('  ·  ')))}
 finally{epClear();T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}}}
/* ---------- SCENE 02·03 : 추억의 물건 · 소중한 추억 ---------- */
async function sq60b(Q){spotCut(SQ60C);T2.goal=null;await spotGo(SQ60C);sqBgm('ep0silly');const a=CUT.acts.b60;
 try{if(!Q.got){await epSay(ME('타임캡슐 전부 찾아왔어요.'),B60('와 이걸 다 찾아왔음????',2),B60('개감동임.',1));
   await epSay(NAR('주인공은 대머리에게 타임캡슐 12개를 전달한다.'));if(!Q.give){Q.give=1;save()}
   await epSay(NAR('대머리는 타임캡슐을 바닥에 내려놓고 하나씩 열기 시작한다.'));
   const bx=a?a.x:.43,by=a?a.y+.05:.69;S60P=S60C.map((c,i)=>({k:'c_'+c,x:bx-.06+i*.04,y:by}));await wait(500);
   for(let i=0;i<4;i++){S60P[i].k='o_'+S60C[i];try{SFX.play('ui')}catch(e){}await wait(380)}
   await epSay(ME('뭐가 들어 있어요?'),B60('머리카락임.'),ME('네?'),B60('어릴때 빠질때마다 하나씩 모아뒀음.'),ME('…….'),B60('와 이건 초등학교때 빠진거임.',1),B60('이건 중학교때 빠진거임.',1),ME('그걸 어떻게 구분해요?'),B60('보면 앎.'));
   await epSay(NAR('대머리는 타임캡슐 안에 들어 있는 머리카락을 바라보며 추억에 잠긴다.'),B60('이렇게보니 저도 꽤 풍성했었음.',3),ME('그러셨군요…….'));
   await epSay(NAR('대머리는 타임캡슐을 소중하게 챙긴다.'));S60P=null;
   await epSay(B60('귀한 추억 찾아주셔서 감사함.',1),B60('이건 답례임. 잘쓰셈.',1),NAR('대머리는 주인공에게 오래된 목걸이를 건넨다.'));
   const it=sqGear('neck','추억의 로켓',S60LOCK,3);Q.got=it.id;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_060&&sv.sq.SQ_060.got);
   await sqItemAcq({top:'NEW EQUIPMENT',title:'4성 장신구 〈추억의 로켓〉 획득!',name:'추억의 로켓',img:S60LOCK,desc:'작은 사진을 넣어 둘 수 있는 앤티크풍 펜던트. 오래된 추억을 간직한 듯 따뜻하게 빛난다.',eq:1,saved:1})}
  await epSay(B60('이제 이거 연금술로 합쳐보겠음.'),ME('……그러지 마세요.'),B60('머리카락 12개면 뭔가 될수도있음.',1),ME('안 될 것 같은데요.'),B60('일단 해보겠음. 수고하셈.',1));
  await epSay(NAR('대머리는 타임캡슐을 챙겨 마을광장을 떠난다.'));await spotLeave('b60',.24);
  await epSay(IN('괜한 물건을 찾아다 준 것 같다.'))}
 finally{S60P=null}
 await spotEnd(SQ60C,'60',SQ60T,`<span>획득 보상</span><p><img src="${S60LOCK}" alt="">4성 장신구 〈추억의 로켓〉</p>`)}
/* ---------- 던전: 캡슐 놓기 · 발견 · 완주 때 확정 ---------- */
const s60Key=()=>D?(D.th||(D.mart?'mart':null)):null;
let P60=null; /* 발견했지만 아직 완주 전 {c,cnt,c0} — 저장 안 함 */
{const _x=dExtra;dExtra=function(){const r=_x.apply(this,arguments);try{const Q=sq60(),k=s60Key(),K=S60K[k];
 if(Q&&Q.st==='COLLECT'&&K&&(s60n(Q)[K[0]]|0)<3&&!D.raid&&!D.novice){
  if(!D.c60){const F=k==='mart'?2:Math.max(1,DT()?DT().F-1:2),mid=DT()&&DT().mid;let fl=R(1,F);if(fl===mid)fl=fl>1?fl-1:fl+1;D.c60={fl,put:0,k}}
  if(!D.c60.put&&D.floor===D.c60.fl){const p=tcSpot();if(p){D.ch.push({x:p[0],y:p[1],cap:K[0]});D.c60.put=1;GIMG(S60IMG('c_'+K[0]))}}}}catch(e){console.error('sq60',e)}return r}}
{const _a=chestAt;chestAt=function(x,y){if(D&&SCREEN==='dungeon'){const i=D.ch.findIndex(c=>c.cap&&c.x===x&&c.y===y);if(i>=0){const c=D.ch[i];D.ch.splice(i,1);
  const K=S60K[s60Key()];P60={c:c.cap,cnt:K[1],c0:S[K[1]]|0,D};try{SFX.play('coin')}catch(e){}
  sqRun(async()=>{const W=D;W.dlgLock=true;try{await epSay(IN('이게 그 타임캡슐인가 보네.'));sqPop('타임캡슐 발견!',`${S60N[c.cap]} 타임캡슐 · 던전을 완주하면 얻어요`,'#ffd84a');await wait(1400)}finally{if(D===W)W.dlgLock=false}});return}}
 return _a.apply(this,arguments)}}
{const _d=chestDraw;chestDraw=function(x,c,T){if(!c.cap)return _d.apply(this,arguments);const im=GIMG(S60IMG('c_'+c.cap));if(!im.complete||!im.naturalWidth)return;
 const t=performance.now(),w=T*(D.mart?1.15:.9),cx=c.x*T+T/2,by=c.y*T+T-2;x.save();
 const G=x.createRadialGradient(cx,by-w*.45,0,cx,by-w*.45,w*.9);G.addColorStop(0,`rgba(255,236,150,${.32+.14*Math.sin(t/380)})`);G.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=G;x.fillRect(cx-w,by-w*1.4,w*2,w*2);
 x.fillStyle='rgba(20,10,20,.3)';x.beginPath();x.ellipse(cx,by-1,w*.36,w*.1,0,0,7);x.fill();x.drawImage(im,cx-w/2,by-w*.95,w,w);
 x.fillStyle='#fff6c8';for(let i=0;i<3;i++){const p=(t/1400+i/3)%1,s=Math.sin(p*Math.PI)*w*.08,X=cx+[-.42,.4,.05][i]*w,Y=by-w*[.8,.55,1.05][i]-p*3;x.beginPath();x.moveTo(X,Y-s);x.quadraticCurveTo(X,Y,X+s,Y);x.quadraticCurveTo(X,Y,X,Y+s);x.quadraticCurveTo(X,Y,X-s,Y);x.quadraticCurveTo(X,Y,X,Y-s);x.fill()}
 x.restore()}}
/* 완주 확인: 발견한 탐험에서 그 던전 완주 수가 늘면 확정. 새 탐험이 시작되면(다른 D) 미확정은 사라짐 */
setInterval(()=>{try{if(!P60||typeof S==='undefined'||!S)return;const Q=sq60();if(!Q||Q.st!=='COLLECT'){P60=null;return}
 if((S[P60.cnt]|0)>P60.c0){const n=s60n(Q),P60c=P60.c;n[P60.c]=Math.min(3,(n[P60.c]|0)+1);P60=null;save();toast(`🕰️ ${S60N[P60c]} 타임캡슐 획득! (${n[P60c]}/3)`);
  Q.obj=null;sqObjOf('SQ_060',s60Obj(Q),s60All(Q)?SQ60ARW():S60ARW);return}
 if(D&&D!==P60.D)P60=null}catch(e){}},500);
function SQ60ARW(){const a=CUT.acts.b60;return {plaza:a?[a.x,a.y]:[.43,.64],v3:1}}
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_060;if(!Q||Q.done||Q.st!=='COLLECT'||Q.obj||SCREEN!=='village'||CUT.on)return;sqObjOf('SQ_060',s60Obj(Q),s60All(Q)?SQ60ARW():S60ARW)}catch(e){}},1500);
QLOG.push({id:'SQ_060',no:'60',t:SQ60T,ic:S60IMG('c_r'),im:S60IMG('o_r'),fit:1,d:'광장의 대머리가 어릴 때 여러 던전에 묻어 둔 타임캡슐 12개를 찾아 달라고 부탁했다. 모두 찾아다 주자 캡슐 안에서 나온 것은 어릴 때부터 빠질 때마다 모아 둔 머리카락이었다. 대머리는 답례로 오래된 목걸이를 건넸다.',r:()=>['4성 장신구 〈추억의 로켓〉']});
Object.assign(QLH,{SQ_060:[['ep5'],'던전을 많이 완주한 뒤 마을광장을 둘러보세요']});
