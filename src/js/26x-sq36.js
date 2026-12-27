/* ===================== SUB QUEST #36 「백룸」 + 백룸(탐사 공간) (2026-12-27 사용자 기획서·맵 5장) =====================
   - 백룸: 마을 실내 방과 같은 방식(T2P.br1~5)으로 걷는 공간. 전투 없음. 맵 자료 26x-br-data.js(tools/backrooms/grid.py), 그림 assets/backrooms/.
     포탈 25개(맵마다 4~6개)는 들어올 때마다 새로 무작위로 이어짐: 25개를 한 바퀴로 잇되 바로 다음은 늘 다른 맵 → 어디서든 계속 타면 모든 포탈을 지나므로 갇히지 않음.
     시작 맵·주인 대머리 자리도 매번 무작위(시작 맵과 다른 맵). 7번 넘게 타면 다음 포탈은 주인이 있는 맵으로 이어 줌(너무 오래 헤매지 않게).
   - 안에서는 워치·긴급탈출·일반 귀환이 안 되고, 주인 대머리에게 말 걸어야만 나감. 안에 있는 동안 SQ.busy=1 → 다른 퀘스트·알림이 끼어들지 않음.
     안에서 게임을 껐다 켜면 마을 광장에서 시작(안에 있던 위치는 저장하지 않음) → 워치 정상, 노란 문은 그대로.
   - 개방: EP.04 완료 + 연금술 누적 5회(가마솥 S.alN + 감자 10연성 S.alc10N). 시작: 개방 뒤 「저녁」에 창고 방문
     (기획서의 오후 10시 = 이 게임에는 시각이 없어서 하루의 마지막 시간대 「저녁」. 던전에 다녀오면 저녁이 됨). 그날 창고에서 다른 장면이 돌았으면 다음 날로.
   - S.sq.SQ_036 = {st: AVAILABLE→INSIDE→OUT→COMPLETED, s2(워치 장면 봄), done}. 문은 INSIDE부터 늘 보임. 완료 = 백룸 영구 해금. */
const sq36=()=>sqQ('SQ_036'),SQ36T='백룸',SQ36AL=5,S36A='assets/sq/sq36/';SQIDS.push('SQ_036');
const sq36St=st=>sqSet('SQ_036',{st});
const BRB=(t,i=0)=>({n:'백룸주인 대머리',f:S36A+'f'+i+'.png?v=1',t}); /* 얼굴: 0 보통 · 1 활짝 · 2 갸웃 · 3 놀람 · 4 화남 · 5 시무룩 · 6 눈 감고 미소 · 7 무표정 */
EPA.brown={im:S36A+'bald.webp?v=1',cw:160,ch:200,ref:172,foot:8,runR:1,F:{idle:[0],stand:[0],right:[1],back:[2],left:[3],fw:[4,5,6,7,8,9],bw:[10,11,12,13,14,15],run:[4,5,6,7,8,9]}};
const alcAll=()=>(S.alN|0)+(S.alc10N|0);

/* ---------- 백룸 공간 ---------- */
const BRR=h=>{const n=BigInt('0x'+h).toString(2);return'0'.repeat(128-n.length)+n};
BRMAPS.forEach((q,i)=>{T2P['br'+(i+1)]={n:'백룸',img:`assets/backrooms/b${i+1}.webp?v=1`,iw:1672,ih:941,zoom:1.7,mask:q.m.split('.').map(BRR).join('|'),ex:{},h:[],noMark:1,br:i}});
const BR={on:0,nx:{},hold:null,n:0,own:null,busy:0};
const inBr=()=>SCREEN==='village'&&typeof T2!=='undefined'&&/^br\d$/.test(T2.pan||'');
const brKey=(m,i)=>m+':'+i,brAll=()=>BRMAPS.flatMap((q,m)=>q.p.map((_,i)=>[m,i]));
function brShuffle(){const L=brAll();for(let t=0;t<6000;t++){for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}
  /* 이웃이 같은 맵이면 뒤에서 바꿔치기 */
  for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length];if(a[0]===b[0]){const k=L.findIndex((c,j)=>j!==(i+1)%L.length&&c[0]!==a[0]&&c[0]!==L[(i+2)%L.length][0]&&L[(j+L.length-1)%L.length][0]!==b[0]&&L[(j+1)%L.length][0]!==b[0]);if(k>=0)[L[(i+1)%L.length],L[k]]=[L[k],L[(i+1)%L.length]]}}
  if(L.every((a,i)=>a[0]!==L[(i+1)%L.length][0]))break}
 BR.nx={};L.forEach((a,i)=>BR.nx[brKey(...a)]=L[(i+1)%L.length])}
function brPut(m,i){const q=BRMAPS[m].p[i];T2.pan='br'+(m+1);T2.x=q[0];T2.y=q[1];T2.face=2;T2.goal=null;T2.mv=0;T2.camX=T2.camY=null;T2.pet=null;CUT.trail=[];for(const k in TKEY)TKEY[k]=0;BR.hold=brKey(m,i);rTown2();document.body.classList.add('brin')}
function brOwn(){const o=BR.own;if(!o)return;const a=CUT.acts.brown;if(!a||a.pan!=='br'+(o.m+1)){const c=cutAct('brown','brown',o.x,o.y,'idle',{free:1,ms:400});c.pan='br'+(o.m+1);c.mark=!(sq36()&&sq36().done)}}
async function brEnter(){BR.on=1;BR.n=0;SQ.busy=1;brShuffle();const A=brAll().filter(([m,i])=>!(m===0&&i===4)),s=pick(A),ms=[0,1,2,3,4].filter(m=>m!==s[0]),m=pick(ms),o=pick(BRMAPS[m].o);BR.own={m,x:o[0],y:o[1],r:o[2]};
 await Promise.race([Promise.all([imgReady(T2P['br'+(s[0]+1)].img,6000),imgReady(EPA.brown.im,3000)]),wait(6000)]);BRMAPS.forEach((_,k)=>GIMG(T2P['br'+(k+1)].img));
 brPut(...s);try{render()}catch(e){}brOwn();BR.hold=brKey(...s)}
function brClear(){BR.on=0;BR.busy=0;BR.own=null;BR.hold=null;delete CUT.acts.brown;document.body.classList.remove('brin')}
const BRDOOR=[.262,.792],BRFRONT=[.262,.835];
async function brLeave(){brClear();const q=cutSnap(T2P.lab,...BRFRONT);T2.pan='lab';T2.x=q[0];T2.y=q[1];T2.face=2;T2.goal=null;T2.pet=null;T2.camX=T2.camY=null;const d=t3Door('secret');T2.ret=d?{pan:'plaza',x:d[0],y:d[1]}:null;for(const k in TKEY)TKEY[k]=0;try{render()}catch(e){rTown2()}}
/* 포탈 밟기 */
function brStep(){if(!BR.on||BR.busy||CUT.on||!inBr())return;const m=T2P[T2.pan].br,P=BRMAPS[m].p,ds=q=>Math.hypot((T2.x-q[0])*1.78,T2.y-q[1]);
 if(BR.hold){const [hm,hi]=BR.hold.split(':').map(Number);if(hm!==m||ds(BRMAPS[hm].p[hi])>.062)BR.hold=null;else return}
 const i=P.findIndex(q=>ds(q)<.036);if(i<0||$('#dlg')||modalOpen())return;brWarp(m,i)}
async function brWarp(m,i){BR.busy=1;try{BR.n++;let d=BR.nx[brKey(m,i)];const o=BR.own;if(BR.n>=7&&m!==o.m&&d[0]!==o.m){const L=BRMAPS[o.m].p.map((q,k)=>[o.m,k,q[2]]).filter(q=>q[2]===o.r);d=pick(L)}
  T2.goal=null;T2.mv=0;for(const k in TKEY)TKEY[k]=0;try{SFX.play('door')}catch(e){}await cutFade(1,260);await imgReady(T2P['br'+(d[0]+1)].img,6000);brPut(d[0],d[1]);brOwn();await wait(80);await cutFade(0,320)}finally{BR.busy=0}}
{const _t=t2Tick;t2Tick=function(t){if(BR.busy){T2.lastT=t;T2.mv=0;return}const r=_t.apply(this,arguments);if(BR.on)try{brStep()}catch(e){console.error('brStep',e)}return r}}
/* 포탈 빛 + 노란 문 그리기 */
function brDoorOn(){const Q=S&&S.sq&&S.sq.SQ_036;if(!Q)return false;if(Q.done||Q.st==='INSIDE'||Q.st==='OUT')return true;return Q.st==='AVAILABLE'&&(S.phase==='evening'||S.phase==='night')&&S.sq36blk!==S.day&&!mainOn()}
{const _c=cutDraw;cutDraw=function(x,r,t,layer){try{const P=T2P[T2.pan];
  if(P&&P.br!=null&&layer!==1){const T=performance.now();x.save();x.globalCompositeOperation='lighter';for(const q of BRMAPS[P.br].p){const px=r.ox+q[0]*r.w,py=r.oy+q[1]*r.h,R0=r.w*.026,a=.35+.25*Math.sin(T/420+q[0]*9),g=x.createRadialGradient(px,py,0,px,py,R0);g.addColorStop(0,`rgba(120,240,255,${a})`);g.addColorStop(1,'rgba(60,200,255,0)');x.save();x.translate(px,py);x.scale(1,.55);x.translate(-px,-py);x.fillStyle=g;x.beginPath();x.arc(px,py,R0,0,7);x.fill();x.restore();for(let i=0;i<4;i++){const k=((T/1500)+i/4+q[1])%1;x.fillStyle=`rgba(190,250,255,${.7*(1-k)})`;x.fillRect(px+Math.cos(i*2.1+q[0]*7)*R0*.55,py-k*r.h*.055,2,3)}}x.restore()}
  if(T2.pan==='lab'&&brDoorOn()&&(layer===1)===(T2.y<BRDOOR[1])){const im=GIMG(S36A+'door.webp?v=1');if(im.complete&&im.naturalWidth){const chH=r.h*(P.cs||.07)*1.36,h=chH*1.5,w=h*im.naturalWidth/im.naturalHeight,px=r.ox+BRDOOR[0]*r.w,py=r.oy+BRDOOR[1]*r.h,a=.45+.2*Math.sin(performance.now()/500);
   x.save();x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(px,py,w*.62,h*.05,0,0,7);x.fill();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,px-w/2,py-h,w,h);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(px,py,0,px,py,w*1.1);g.addColorStop(0,`rgba(255,225,90,${a*.6})`);g.addColorStop(1,'rgba(255,200,40,0)');x.save();x.translate(px,py);x.scale(1,.32);x.translate(-px,-py);x.fillStyle=g;x.beginPath();x.arc(px,py,w*1.1,0,7);x.fill();x.restore();x.restore()}}
 }catch(e){}return _c.apply(this,arguments)}}
{const _h=t2H;t2H=P=>{let L=_h(P);if(P===T2P.lab&&T2.pan==='lab'&&brDoorOn())L=L.concat([{id:'brdoor',n:sq36().done?'노란색 문 · 백룸':'정체불명의 노란색 문',r:[BRDOOR[0]-.03,BRDOOR[1]-.19,BRDOOR[0]+.03,BRDOOR[1]+.01],door:BRFRONT}]);
 const a=CUT.acts.brown;if(BR.on&&a&&P===T2P[T2.pan]&&a.pan===T2.pan)L=L.concat([{id:'brown',n:'백룸주인 대머리 · 대화',r:[a.x-.025,a.y-.12,a.x+.025,a.y+.01],door:[a.x,a.y+.02]}]);return L}}
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='brdoor'){if(CUT.on||SQ.busy||BR.on||performance.now()-(BR.t||0)<1500)return true;const Q=sq36();if(!Q.done&&!sqFree())return toast('지금은 다른 이야기가 진행 중이에요'),true;sqRun0(Q.done||Q.st==='INSIDE'?brGo:Q.st==='OUT'?sq36d:sq36a);return true}
 if(o&&o.id==='brown'){if(!BR.on||BR.busy||CUT.on)return true;BR.busy=1;(async()=>{try{await(sq36().done?brTalk():sq36c())}catch(e){console.error('SQ36',e);try{cutEnd()}catch(_){}SQ.busy=BR.on?1:0}finally{BR.busy=0}})();return true}return _i(o)}}
/* 백룸 안에 남는 동안에는 SQ.busy를 풀지 않음 */
function sqRun0(fn){if(SQ.busy)return;SQ.busy=1;SQ36.run=1;(async()=>{try{await fn()}catch(e){console.error('SQ36',e);try{cutEnd();cutFade(0,300)}catch(_){}}finally{SQ.busy=BR.on?1:0;SQ36.run=0}})()}

/* ---------- SCENE 01 : 정체불명의 노란색 문 ---------- */
async function sq36a(){e4Cut();T2.goal=null;cutFace('me',0);cutEmo('me','q',1400);await wait(500);await epSay(ME('이런 문이 있었나……?'));
 const v=await sqAsk2('정체불명의 노란색 문이다.',['들어간다.','나중에 들어간다.'],1);if(v!==1){epClear();cutEnd();try{render()}catch(e){}return}
 sq36St('INSIDE');try{SFX.play('door')}catch(e){}await cutFade(1,900);await brEnter();e4Cut();await wait(500);await cutFade(0,1100);await sqCard('SUB QUEST #36',SQ36T,'서브퀘스트 발생!');await sq36b()}
/* ---------- SCENE 02 : 작동하지 않는 워치 ---------- */
async function sq36b(){for(const f of [3,1,2]){cutFace('me',f);await wait(520)}await epSay(ME('워치?'));cutEmo('me','dots',1700);await wait(1800);await epSay(ME('……작동을 안 하네.'));
 const Q=sq36();Q.s2=1;save();epClear();cutEnd();try{render()}catch(e){}brOwn();toast('빛나는 원을 밟으면 다른 곳으로 이어져요. 나가는 길을 찾아 보세요')}
/* 다시 들어가기 (완료 뒤 · 안에서 껐다 켠 경우) */
async function brGo(){const Q=sq36();try{SFX.play('door')}catch(e){}CUT.on=1;await cutFade(1,600);CUT.on=0;await brEnter();if(!Q.done&&!Q.s2){e4Cut();await cutFade(0,900);return sq36b()}await cutFade(0,800)}
/* ---------- SCENE 03 : 백룸의 주인 ---------- */
const brFaceMe=()=>{const a=CUT.acts.brown;if(!a)return;const dx=(T2.x-a.x)*1.78,dy=T2.y-a.y;cutAnim('brown',Math.abs(dx)>Math.abs(dy)*1.2?(dx>0?'right':'left'):dy<0?'back':'idle');cutFace('me',Math.abs(dx)>Math.abs(dy)?(dx>0?3:1):dy>0?0:2)};
async function sq36c(){e4Cut();T2.goal=null;brOwn();const a=CUT.acts.brown;a.mark=0;brFaceMe();cutEmo('brown','ex',1100);await wait(700);
 await epSay(BRB('반갑대머리!… 머임? 님 어케옴????',3));
 await epSay(ME('수상한 비밀창고에 이상한 문이 있길래 들어왔는데…… 길을 잃어버렸어요.'));
 await epSay(BRB('아 죄송죄송 문 없애는거 깜빡함! 우리집임 여기. 직접만들음. 님은.. 내보내드림!',1));
 sq36St('OUT');await cutFade(1,900);epClear();cutEnd();await brLeave();SQ.busy=1;await sq36d()}
/* ---------- SCENE 04 : 기묘한 대머리 ---------- */
async function sq36d(){e4Cut();const q=cutSnap(T2P.lab,...BRFRONT);T2.x=q[0];T2.y=q[1];cutFace('me',2);await wait(300);await cutFade(0,900);await wait(400);cutEmo('me','dots',1500);await epSay(IN('기묘한 대머리였다…….'));
 const Q=sq36();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_036&&sv.sq.SQ_036.done);epClear();cutEnd();try{render()}catch(e){}
 await sqDone('36',SQ36T,'<span>획득 보상</span><p>🚪 백룸 영구 해금</p>','수상한 비밀창고의 노란색 문으로 언제든 들어갈 수 있다.');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}SQ.busy=0;BR.t=performance.now()}
/* ---------- 재입장 뒤 귀환 ---------- */
async function brTalk(){CUT.on=1;try{brFaceMe();await epSay(BRB('님 나가실거임?'));const v=await sqAsk2('백룸에서 나갈까?',['나간다.','더 둘러본다.'],1);if(v!==1){cutAnim('brown','idle');return}await cutFade(1,700)}finally{CUT.on=0}await brLeave();await wait(120);await cutFade(0,700);SQ.busy=0;BR.t=performance.now()}

/* ---------- 워치·긴급탈출·알림 막기 ---------- */
queueMicrotask(()=>{const _w=ACT.ep0w;ACT.ep0w=function(){if(BR.on)return toast('춘식이워치가 아무 반응이 없어요……');return _w.apply(this,arguments)}});
{const _e=escGo;escGo=function(){if(BR.on)return toast('춘식이워치가 아무 반응이 없어요……');return _e.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent='body.brin .ep0w img{filter:grayscale(1) brightness(.55)}body.brin .ep0w{animation:none!important}body.brin .ep0w .ep0o,body.brin .ep0w .ep0fd{display:none!important}';document.head.appendChild(st)}
/* ---------- 개방 · 정리 ---------- */
const SQ36={run:0};
function sq36Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;
 /* 어떤 이유로든 백룸 밖으로 나가 있으면 상태 정리 / 안에 있는데 꺼져 있으면 창고 앞으로 */
 if(BR.on&&!BR.busy&&!CUT.on&&!SQ36.run&&!inBr()){brClear();SQ.busy=0}
 if(!BR.on&&!SQ36.run&&!BR.busy&&!CUT.on&&inBr()){brLeave()}
 if(BR.on)brOwn();
 S.sq=S.sq||{};let Q=S.sq.SQ_036;if(!Q){if(!(S.ep4&&S.ep4.done)||alcAll()<SQ36AL)return;Q=S.sq.SQ_036={st:'AVAILABLE',openDay:S.day};save()}
 if(!Q.done&&Q.st==='AVAILABLE'&&!SQ36.run&&SCREEN==='village'&&T2.pan==='lab'&&(CUT.on||SQ.busy)&&S.sq36blk!==S.day){S.sq36blk=S.day;save()}
 }catch(e){console.error('sq36Poll',e)}}
setInterval(sq36Poll,300);
QLOG.push({id:'SQ_036',no:'36',t:SQ36T,ic:S36A+'f1.png?v=1',im:'assets/backrooms/b3.webp?v=1',d:'수상한 비밀창고 구석에 정체불명의 노란색 문이 나타났다. 문 너머는 끝없이 이어지는 이상한 공간이었고 춘식이워치도 작동하지 않았다. 헤매다 만난 대머리는 직접 만든 자기 집이라며, 문 없애는 걸 깜빡했다고 내보내 주었다.',r:()=>['백룸 영구 해금']});
Object.assign(QLH,{SQ_036:[['ep4'],'수상한 비밀창고에서 연금술을 여러 번 한 뒤, 저녁에 창고에 들러 보세요']});
