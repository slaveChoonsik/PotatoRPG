/* ===================== 디저트카페 「파티시에 슈가」 패턴 리마스터 (2026-12-29 사용자) =====================
   17c 의 BPAT.cboss 를 덮어씀(컨베이어·디저트 굽기·설탕 폭발은 안 씀). 배달 졸개·오븐·믹서는 그대로 이어 씀.
   - 1막 「오늘의 코스」(4턴 간격): 롤케이크 굴리기(두 줄) → 도넛 링(가운데 구멍이 안전) → 생크림 짜기(부채꼴 — 3번 때리거나 궁극기로 끊을 수 있는 유일한 패턴)
   - 2막 「디저트 폭주」(체력 50%, 3턴 간격): 케이크 커팅(상하좌우 조각 → 대각선 조각) → 딸기 토핑(발밑 십자) → 롤케이크 두 개(가로+세로) → 도넛 링 + 가운데
   - 피할 시간은 원장(27k)과 같은 기준: 한 칸이면 2턴, 두 칸 넘게 움직여야 하면 3턴.
   - 그림: assets/boss/sg_{roll,donut,cake,berry,cream}.webp (tools/cafeboss/art.py 가 만듦, berry 는 사용자 그림 cut.py). 도넛·케이크는 반지름 5.1칸·4.9칸 기준.
   - 굴러오고 떨어지는 것이 "닿는 순간"에 피해 숫자·맞는 번쩍임이 뜨도록 sgHit 가 시각을 늦춤(계산은 바로). */
/* 슈가 새 도트(2026-12-29 사용자 시트 3장, tools/cafeboss/sugar.py): 420칸 16개, 키 390px → 크게 그려도 안 흐림
   0·1 서기 / 2·3 왼쪽 걷기 / 4~9 공격(4 준비 5 뒤로 6 위로 7 머리 위 8 내려오는 중 9 내려찍음) / 10·11 주문서 / 12~14 앉아 먹기 / 15 화남 */
Object.assign(EN.cboss,{ws:'assets/cafe/sugar.webp?v=1',S:420,hd:1,wf:{d:[0,1],u:[0,1],l:[2,3]},rage:null,sty:2.7,pose(u,now){
 if(D.sgg&&D.sgg.b===u)return [10,11][Math.floor(now/620)%2];
 if(u.down>0){if(!u.sgEat)return 1;return now-(u.sgEatAt||0)<900?12:[13,14][Math.floor(now/520)%2]}
 const e=u.atkAt?now-u.atkAt:9e9;if(e<80)return 8;if(e<650)return 9;if(u.sgMad&&now<u.sgMad)return 15;
 if(D.warn&&D.warn.u===u.id&&D.warn.cd<=1){if(!u._wu)u._wu=now;return [4,5,6,7][Math.min(3,Math.floor((now-u._wu)/90))]}u._wu=0;
 if(u.binv&&D.turn<=u.binv)return 11;
 if(u.ax!=null&&now-(u.at||0)<340)return [2,3][Math.floor(now/150)%2];
 return now%1500<1000?0:1}});
{const _bs=bossScale;bossScale=function(u){const r=_bs.apply(this,arguments);return u&&u.type==='cboss'?1.5:r}}
{const _m=bMid;bMid=function(b){const r=_m.apply(this,arguments);if(b&&b.type==='cboss')r[1]-=62;return r}}/* 이름표·배지를 머리 위로 */
const SGC={cream:'206,20,104',roll:'206,16,70',donut:'214,20,112',cut:'200,8,70',berry:'206,8,46'};
const SGR=5.1,SGCR=4.9;                                       // 도넛·케이크 반지름(칸)
const sgAl=()=>onMap('a').filter(a=>a.hp>0);
const sgIm=k=>bpI('sg_'+k);
function sgPut(x,k,cx,cy,w,o={}){const im=sgIm(k);if(!im)return;const h=w*im.naturalHeight/im.naturalWidth;x.save();if(o.a!=null)x.globalAlpha*=Math.max(0,Math.min(1,o.a));x.imageSmoothingEnabled=im.naturalWidth===128;/* 128px = 사용자 그림(줄여 그림) */x.imageSmoothingQuality='high';x.translate(cx,cy);if(o.r)x.rotate(o.r);x.scale(o.sx||1,o.sy||1);x.drawImage(im,-w/2,o.b?-h:-h/2,w,h);x.restore()}
function sgFx(o){(D.sgfx=D.sgfx||[]).push(Object.assign({at:performance.now(),dur:900},o))}
function sgFirst(u,k,line,hint){D.sgSeen=D.sgSeen||{};if(D.sgSeen[k])return;D.sgSeen[k]=1;if(hint)setTimeout(()=>{if(D)bHint('💡 '+hint)},line?1400:200);if(line)bSay(u,line,250)}
/* 맞은 아군에게 피해 — delay(a): 그림이 그 칸에 닿기까지 걸리는 시간(ms) */
function sgHit(u,t,m,nm,delay,after){const L=bHitList(u,t),now=performance.now();if(!L.length){dlog(`${nm}을(를) 피했어요!`.replace('을(를)',(c=>c>=0&&c<11172&&c%28?'을':'를')(nm.charCodeAt(nm.length-1)-0xAC00)),'ok');return 0}
 const n0=(D.pops||[]).length,h0=(D.hsp||[]).length,f0=(D.fx2||[]).length,H=new Map(L.map(a=>[a,a.hp]));withB(u,9,0,2,()=>{log(`${u.name}: ${nm}!`);for(const a of L){hit(u,a,m);if(after)after(a)}});if(!D)return L.length;
 /* 체력바·깜빡임은 28i 의 _vh(보이는 체력 미루기), 숫자는 그 아군 것만 늦춤 */
 if(delay)for(const a of L){const dl=Math.max(0,delay(a));if(dl<40)continue;if(a.hp<H.get(a))a._vh={hp:H.get(a),until:now+dl};for(const p of (D.pops||[]).slice(n0))if(p.uid===a.id)p.at+=dl;const [hx,hy]=C32(a);for(const p of [...(D.hsp||[]).slice(h0),...(D.fx2||[]).slice(f0)])if(p.x===hx&&p.y===hy)p.at+=dl}
 return L.length}
function sgBoom(ms,amp,fx){const W=D;setTimeout(()=>{if(D!==W)return;SFX.play('boom');D.shake={at:performance.now(),amp};if(fx)fx()},ms)}
const SGCOL=['#ff7ab8','#fff4fa','#ffe07a','#8ae0ff','#b8ffb0'];
/* 슈가 가운데에서 잰 거리로 고른 칸 */
function sgCells(u,g){const [cx,cy]=bCen(u),B=u.big||1,t=[];for(let X=Math.floor(cx-6);X<=Math.ceil(cx+6);X++)for(let Y=Math.floor(cy-6);Y<=Math.ceil(cy+6);Y++){if(!dWalk(X,Y)||(X>=u.x&&X<u.x+B&&Y>=u.y&&Y<u.y+B))continue;const dx=X-cx,dy=Y-cy;if(g(Math.hypot(dx,dy),Math.atan2(dy,dx)))t.push([X,Y])}return t}
/* 롤케이크가 지나갈 두 줄. o: 'h' 가로 / 'v' 세로 */
function sgLane(u,a,o){const [bx,by]=bCen(u),c=o==='h'?a.y:a.x,cn=o==='h'?by:bx,c2=c+(cn>c?1:-1),k=[Math.min(c,c2),Math.max(c,c2)],m=o==='h'?a.x:a.y,t=[];let lo=1e9,hi=-1e9;
 for(const q of k)for(let i=m-9;i<=m+9;i++){const X=o==='h'?i:q,Y=o==='h'?q:i;if(X<0||Y<0||X>=D.W||Y>=D.H||!dWalk(X,Y))continue;t.push([X,Y]);lo=Math.min(lo,i);hi=Math.max(hi,i)}
 return t.length>3?{o,k:k[0],lo,hi,dir:Math.random()<.5?1:-1,t}:null}
const SGRT=620;                                               // 롤케이크가 끝에서 끝까지 굴러가는 시간
const sgLaneMs=(L,a)=>{const p=L.o==='h'?a.x:a.y,n=Math.max(1,L.hi-L.lo);return 60+SGRT*(L.dir>0?p-L.lo:L.hi-p)/n};
const SGP={
 cream(u){const a=bNearA(u);if(!a)return false;const fi=bFaceTo(u,a),t=bFan(u,fi,4,.6);if(!t.length)return false;
  sgFirst(u,'cream',null,'생크림은 2턴 안에 3번 때리거나 궁극기를 맞히면 끊을 수 있어요');
  dlog(`${u.name}이(가) 짤주머니를 들어요! 2턴 뒤 앞쪽 부채꼴에 생크림 · 3번 때리면(궁극기는 한 방) 끊어요`,'red');
  return bWarn(u,{k:'sg_cream',sg:'cream',nm:'생크림 짜기',t,onCut(u){dlog('짤주머니가 터졌어요! 생크림 짜기를 막았어요','gold');sgFx({k:'splat',t:[[u.x,u.y+1],[u.x+1,u.y+1]]})},
   res(u,W){const [cx,cy]=bCen(u),ms=q=>120+45*Math.hypot(q.x-cx,q.y-cy);u.atkAt=performance.now();sgHit(u,W.t,.8,'생크림 짜기',ms,z=>{z.st.slow=Math.max(z.st.slow||0,2);dpop(z.id,'둔화','crit')});sgFx({k:'cream',t:W.t,c:[cx,cy],dur:1500});sgBoom(260,4)}})},
 roll(u,act){const A=sgAl().filter(a=>cheb(a,u)<=10).sort(()=>Math.random()-.5);if(!A.length)return false;const L=[sgLane(u,A[0],act>=2||Math.random()<.65?'h':'v')];if(act>=2)L.push(sgLane(u,A[1]||A[0],'v'));const lanes=L.filter(Boolean);if(!lanes.length)return false;
  const t=[],s=new Set;for(const l of lanes)for(const c of l.t){const k=c+'';if(!s.has(k)){s.add(k);t.push(c)}}const cd=act>=2?3:2;
  sgFirst(u,'roll','갓 구운 롤케이크 나갑니다~ 비켜 주세요♪','화살표 줄 위로 롤케이크가 굴러와요 · 줄 밖으로 비켜 서세요');
  dlog(`${u.name}이(가) 롤케이크를 굴릴 준비를 해요! ${cd}턴 뒤 화살표 줄로 ${lanes.length>1?'두 개가 ':''}굴러와요 · 끊을 수 없어요`,'red');
  return bWarn(u,{k:'sg_roll',sg:'roll',nm:'롤케이크 굴리기',stop:'no',cd,t,lanes,res(u,W){u.atkAt=performance.now();sgHit(u,W.t,.85,'롤케이크 굴리기',a=>Math.min(...W.lanes.filter(l=>l.t.some(([x,y])=>x===a.x&&y===a.y)).map(l=>sgLaneMs(l,a))));sgFx({k:'roll',lanes:W.lanes,dur:SGRT+260});sgBoom(80,4);sgBoom(SGRT,4)}})},
 donut(u,act){const t=sgCells(u,d=>d>2.3&&d<=SGR);if(!t.length)return false;
  sgFirst(u,'donut','도넛은 가운데가 제일 맛있는 거 아시죠?','도넛 구멍(슈가 바로 옆)이나 도넛 바깥으로 피하세요');
  dlog(`${u.name} 둘레에 커다란 도넛이 떨어져요! 3턴 뒤 · 슈가 바로 옆이나 도넛 바깥이 안전 · 끊을 수 없어요`,'red');
  const drop=(u,W)=>{u.atkAt=performance.now();sgHit(u,W.t,.85,W.hole?'도넛 구멍':'도넛 링',()=>300);sgFx({k:W.hole?'hole':'donut',c:W.c,dur:950});sgBoom(300,6,()=>sgBurst(W.t,.3));
   if(act>=2&&!W.hole&&u.hp>0&&u.on){const h=sgCells(u,d=>d<=2.3);if(h.length){dlog('이번엔 도넛 구멍! 2턴 뒤 슈가 바로 옆 칸이 터져요 · 한 칸 물러서세요','red');bWarn(u,{k:'sg_donut',sg:'donut',nm:'도넛 구멍',stop:'no',cd:2,t:h,c:bCen(u),hole:1,res:drop})}}};
  return bWarn(u,{k:'sg_donut',sg:'donut',nm:'도넛 링',stop:'no',cd:3,t,c:bCen(u),res:drop})},
 cut(u){const Q=p=>(d,an)=>d<=SGCR&&((Math.floor((an+Math.PI/8+Math.PI*2)/(Math.PI/4))%2)===p),T=[sgCells(u,Q(0)),sgCells(u,Q(1))];if(!T[0].length||!T[1].length)return false;
  sgFirst(u,'cut','특제 케이크, 인원수대로 잘라 드릴게요♪','상하좌우 조각이 먼저, 이어서 대각선 조각이 터져요 · 터진 조각 쪽으로 옮겨 서세요');
  dlog(`${u.name}이(가) 케이크를 잘라요! 3턴 뒤 상하좌우 조각 → 이어서 대각선 조각 · 끊을 수 없어요`,'red');
  const go=(u,W)=>{u.atkAt=performance.now();sgHit(u,W.t,.9,W.p?'남은 조각':'케이크 커팅',()=>180);sgFx({k:'cut',c:W.c,p:W.p,dur:900});sgBoom(180,6,()=>sgBurst(W.t,.35));
   if(!W.p&&u.hp>0&&u.on){dlog('남은 대각선 조각 차례예요! 2턴 뒤 · 방금 터진 상하좌우 조각으로 옮기세요','red');bWarn(u,{k:'sg_cut',sg:'cut',nm:'남은 조각',stop:'no',cd:2,t:sgCells(u,Q(1)),c:bCen(u),p:1,res:go})}};
  return bWarn(u,{k:'sg_cut',sg:'cut',nm:'케이크 커팅',stop:'no',cd:3,t:T[0],c:bCen(u),p:0,res:go})},
 berry(u){const A=sgAl();if(!A.length)return false;const marks=A.map(a=>[a.x,a.y]),t=[],s=new Set;for(const [x,y] of marks)for(const [i,j] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const k=(x+i)+','+(y+j);if(!s.has(k)&&dWalk(x+i,y+j)){s.add(k);t.push([x+i,y+j])}}
  sgFirst(u,'berry','마무리는 역시 딸기죠! 듬뿍 올려 드릴게요♪','발밑 십자 칸에 딸기가 떨어져요 · 두 칸 비켜 서고, 동료와 흩어지면 편해요');
  dlog(`${u.name}이(가) 딸기를 던져 올려요! 3턴 뒤 발밑 십자 칸에 떨어져요 · 끊을 수 없어요`,'red');
  return bWarn(u,{k:'sg_berry',sg:'berry',nm:'딸기 토핑',stop:'no',cd:3,t,marks,res(u,W){u.atkAt=performance.now();sgHit(u,W.t,.8,'딸기 토핑',()=>280);sgFx({k:'berry',marks:W.marks,dur:1300});sgBoom(280,5,()=>{for(const [x,y] of W.marks)fxBurst(x*32+16,y*32+16,['#ff4a6a','#ffb0c0','#fff'],10,70,520)})}})}};
function sgBurst(t,p){for(const [x,y] of t)if(Math.random()<p)fxBurst(x*32+16,y*32+16,SGCOL,4,60,520)}
const SGORD={1:['roll','donut','cream'],2:['cut','berry','roll','donut']};   // 처음 만날 땐 이 순서, 한 번 완주한 뒤로는 시작 자리를 무작위로(늘 같은 두세 개만 보고 끝나지 않게)
const sgStart=n=>S.cafeClear?Math.floor(Math.random()*n):0;
const SGMENU=[['마카롱 2',['macaron','macaron']],['컵케이크 2',['cupcake','cupcake']],['마카롱 1 · 컵케이크 1',['macaron','cupcake']],['도넛 1 · 푸딩 1',['donut','pudding']]];
BPAT.cboss={cd:[4,3],
 init(u){u.marks=[.5];u.sgI=sgStart(3);u.lastW=D.turn-3;/* 첫 패턴은 등장 바로 다음 턴 */D.bst2={st:cStations(u),ordT:D.turn+2,n:0}},
 tick(b){const s=D.bst2||(D.bst2={st:cStations(b),ordT:D.turn+2,n:0});
  if(b.act===1&&b.hp/b.maxhp<=.5){b.sgI=sgStart(4);s.ordT=D.turn+6;bActGo(b,2,'디저트 폭주','대량 생산 들어갑니다~ 전부 맛보고 가셔야 해요♪');b.lastW=D.turn-1;/* 막 전환 무적이 풀리면 곧바로 첫 패턴 */sgFx({k:'rain',dur:3200});return}
  if(D.turn>=s.ordT&&s.st&&s.st.length&&!D.units.some(z=>z.deliv===b.id&&z.on&&z.hp>0)){s.ordT=D.turn+(b.act===2?7:5);s.n++;const [menu,L]=pick(SGMENU);D.bnote={t:`주문서 · ${menu}`,at:performance.now()};dpop(b.id,'주문!','crit');
   let k=0;s.st.forEach((st,i)=>{const f=bSpawn(L[i%2],st.x,st.y,{deliv:b.id,dt:0});if(f){f.hp=f.maxhp=1;f.atk=0;f.name='배달 '+f.name;k++}});
   if(s.n===1){bHint('배달 졸개가 슈가에게 닿으면 슈가가 회복해요 · 한 대만 때려도 쓰러져요');bSay(b,'주문 들어왔어요~ 오늘의 메뉴는… 손님이에요♪',300)}else dlog(`${b.name}이(가) 주문서를 띄웠어요 · 배달 졸개 ${k}마리`,'red')}},
 start(u){const act=u.act===2?2:1,L=SGORD[act];for(let i=0;i<L.length;i++){const k=L[(u.sgI||0)%L.length];u.sgI=(u.sgI||0)+1;let ok=false;try{ok=SGP[k](u,act)}catch(e){console.error('sugar',k,e)}if(ok)return true}return false}};

/* ----- 바닥 예고: 산딸기색 칸 + 생크림 방울 테두리 ----- */
function sgBase(x,T,t,rgb,now,a0,urgent){const S=new Set(t.map(([a,b])=>a+','+b)),pul=.5+.5*Math.sin(now/(urgent?70:160));x.beginPath();for(const [X,Y] of t)x.rect(X*T,Y*T,T,T);x.fillStyle=`rgba(${rgb},${a0+(urgent?.18:.07)*pul})`;x.fill();
 x.beginPath();for(const [X,Y] of t){const L=X*T,Q=Y*T;if(!S.has((X-1)+','+Y)){x.moveTo(L,Q);x.lineTo(L,Q+T)}if(!S.has((X+1)+','+Y)){x.moveTo(L+T,Q);x.lineTo(L+T,Q+T)}if(!S.has(X+','+(Y-1))){x.moveTo(L,Q);x.lineTo(L+T,Q)}if(!S.has(X+','+(Y+1))){x.moveTo(L,Q+T);x.lineTo(L+T,Q+T)}}
 x.save();x.lineCap='round';x.setLineDash([.01,8]);x.strokeStyle='rgba(120,16,64,.85)';x.lineWidth=7;x.stroke();x.strokeStyle='#fff6fa';x.lineWidth=5;x.stroke();x.restore()}
function sgBadge(x,cx,cy,n,rgb){x.save();x.fillStyle='rgba(60,8,34,.92)';x.beginPath();x.arc(cx,cy,12,0,7);x.fill();x.strokeStyle='#fff6fa';x.lineWidth=2.4;x.stroke();x.strokeStyle=`rgb(${rgb})`;x.lineWidth=1.2;x.beginPath();x.arc(cx,cy,14,0,7);x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`900 15px ${BFONT}`;x.fillText(n,cx,cy+1);x.restore()}
/* 조각(p=0 상하좌우, 1 대각선) 모양으로 자르기 */
function sgWedge(x,cx,cy,r,p,i){const c=(i*2+p)*Math.PI/4;x.moveTo(cx,cy);x.arc(cx,cy,r,c-Math.PI/8,c+Math.PI/8);x.closePath();return c}
/* 굴러가는 롤케이크: 몸통(두 줄 굵기) + 앞면 소용돌이. ph = 굴러간 거리(px) */
function sgRoll(x,T,l,pos,ph,a){x.save();x.globalAlpha*=a==null?1:a;x.imageSmoothingEnabled=false;const R=T*.78;
 if(l.o==='h'){const cx=pos*T+T/2,top=l.k*T-T*.35,bot=(l.k+2)*T-R-2;x.fillStyle='rgba(70,10,30,.28)';x.beginPath();x.ellipse(cx,(l.k+2)*T-3,R*1.1,T*.24,0,0,7);x.fill();
  x.save();x.beginPath();if(x.roundRect)x.roundRect(cx-R,top,R*2,bot-top+R,[R*.7,R*.7,0,0]);else x.rect(cx-R,top,R*2,bot-top+R);x.fillStyle='#ff8fbc';x.fill();x.clip();
  /* 겉빵 무늬가 굴러가는 만큼 흐름 */for(let i=-1;i<5;i++){const q=((ph*l.dir/(R*Math.PI)*4+i)%4+4)%4,sx=cx-R*Math.cos(q/4*Math.PI);if(i%2){x.fillStyle='rgba(206,52,112,.75)';x.fillRect(sx-2.5,top,5,bot-top+R)}else{x.fillStyle='#fff6fa';for(let y=top+3,n=0;y<bot+R;y+=7,n++)x.fillRect(sx-2+(n%2?2.5:-2.5),y,4,5)}}
  {const g=x.createLinearGradient(cx-R,0,cx+R,0);g.addColorStop(0,'rgba(120,10,60,.45)');g.addColorStop(.3,'rgba(255,255,255,.35)');g.addColorStop(.55,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(120,10,60,.5)');x.fillStyle=g;x.fillRect(cx-R,top,R*2,bot-top+R)}x.restore();x.strokeStyle='#461028';x.lineWidth=2;x.beginPath();if(x.roundRect)x.roundRect(cx-R,top,R*2,bot-top+R,[R*.7,R*.7,0,0]);else x.rect(cx-R,top,R*2,bot-top+R);x.stroke();
  sgPut(x,'roll',cx,bot,R*2.12,{r:ph*l.dir/R})}
 else{const cy=pos*T+T/2-R*.35,L=l.k*T+2,Wd=T*2-4;x.fillStyle='rgba(70,10,30,.28)';x.beginPath();x.ellipse(L+Wd/2,pos*T+T/2+R*.62,Wd*.54,T*.24,0,0,7);x.fill();
  x.save();x.beginPath();if(x.roundRect)x.roundRect(L,cy-R,Wd,R*2,[13,13,16,16]);else x.rect(L,cy-R,Wd,R*2);x.fillStyle='#ff8fbc';x.fill();x.clip();for(let i=-1;i<5;i++){const q=((ph*l.dir/(R*Math.PI)*4+i)%4+4)%4,sy=cy-R*Math.cos(q/4*Math.PI);if(i%2){x.fillStyle='rgba(206,52,112,.75)';x.fillRect(L,sy-2.5,Wd,5)}else{x.fillStyle='#fff6fa';for(let q2=L+3,n=0;q2<L+Wd;q2+=7,n++)x.fillRect(q2,sy-2+(n%2?2.5:-2.5),5,4)}}
  x.fillStyle='#ffe2a8';x.fillRect(L,cy-R,4,R*2);x.fillRect(L+Wd-4,cy-R,4,R*2);{const g=x.createLinearGradient(0,cy-R,0,cy+R);g.addColorStop(0,'rgba(120,10,60,.3)');g.addColorStop(.25,'rgba(255,255,255,.4)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(110,6,54,.62)');x.fillStyle=g;x.fillRect(L,cy-R,Wd,R*2)}x.restore();x.strokeStyle='#461028';x.lineWidth=2;x.beginPath();if(x.roundRect)x.roundRect(L,cy-R,Wd,R*2,[13,13,16,16]);else x.rect(L,cy-R,Wd,R*2);x.stroke()}
 x.restore()}
function sgFloor(x,T,now,W){const rgb=SGC[W.sg],urg=W.cd<=1;x.save();
 if(W.sg==='cut'){const cx=W.c[0]*T+T/2,cy=W.c[1]*T+T/2,r=SGCR*T;x.save();x.beginPath();for(let i=0;i<4;i++)sgWedge(x,cx,cy,r,W.p,i);x.clip();sgPut(x,'cake',cx,cy,r*2.06,{a:.8});x.restore();sgBase(x,T,W.t,rgb,now,.36,urg);
  /* 자를 자리 칼금 */x.strokeStyle=`rgba(${rgb},.9)`;x.lineWidth=2.4;x.setLineDash([7,5]);x.lineDashOffset=-now/40;for(let i=0;i<8;i++){const c=i*Math.PI/4+Math.PI/8;x.beginPath();x.moveTo(cx+Math.cos(c)*T*1.4,cy+Math.sin(c)*T*1.4);x.lineTo(cx+Math.cos(c)*r,cy+Math.sin(c)*r);x.stroke()}x.setLineDash([]);
  for(let i=0;i<4;i++){const c=(i*2+W.p)*Math.PI/4;sgPut(x,'berry',cx+Math.cos(c)*r*.7,cy+Math.sin(c)*r*.7+Math.sin(now/170+i)*1.5,T*.8,{a:.95})}}
 else if(W.sg==='donut'){const cx=W.c[0]*T+T/2,cy=W.c[1]*T+T/2,tot=W.hole?2:3,k=1-(W.cd-1)/tot;if(!W.hole){/* 떨어지는 도넛 그림자 + 흐린 도넛 */sgPut(x,'donut',cx,cy,SGR*2*T*(.9+.08*k),{a:.3+.3*k,r:now/9000})}else{x.fillStyle='rgba(255,246,250,.4)';x.beginPath();x.arc(cx,cy,2.3*T,0,7);x.fill()}
  sgBase(x,T,W.t,rgb,now,W.hole?.42:.24,urg)}
 else if(W.sg==='roll'){sgBase(x,T,W.t,rgb,now,.38,urg);for(const l of W.lanes){/* 굴러올 방향 화살표 */x.save();x.beginPath();for(const [X,Y] of l.t)x.rect(X*T,Y*T,T,T);x.clip();x.strokeStyle='rgba(255,250,252,.85)';x.lineWidth=5;x.lineJoin='round';x.lineCap='round';const st=T*2.2,off=(now/14)%st,m=(l.k+1)*T;for(let p=(l.lo-3)*T;p<(l.hi+4)*T;p+=st){const q=l.dir>0?p+off:p-off+st;x.beginPath();if(l.o==='h'){x.moveTo(q-l.dir*8,m-13);x.lineTo(q+l.dir*6,m);x.lineTo(q-l.dir*8,m+13)}else{x.moveTo(m-13,q-l.dir*8);x.lineTo(m,q+l.dir*6);x.lineTo(m+13,q-l.dir*8)}x.stroke()}x.restore()}}
 else if(W.sg==='berry'){sgBase(x,T,W.t,rgb,now,.4,urg);const k=1-(W.cd-1)/3;for(const [X,Y] of W.marks){/* 떨어질 딸기 그림자: 가까울수록 커지고 진해짐 */x.fillStyle=`rgba(70,4,24,${.25+.35*k})`;x.beginPath();x.ellipse(X*T+T/2,Y*T+T*.62,T*(.28+.42*k),T*(.15+.24*k),0,0,7);x.fill()}}
 else if(W.sg==='cream'){sgBase(x,T,W.t,rgb,now,.38,urg);x.save();x.globalAlpha=.55;for(const [X,Y] of W.t)if((X*5+Y*3)%4===0)bpD(x,'cafe_cream',X*T+T/2,Y*T+T/2,T*(.9+.08*Math.sin(now/200+X)),{c:1});x.restore()}
 x.restore()}
/* 캐릭터보다 위에 그리는 예고: 대기 중인 롤케이크·떠 있는 딸기·남은 턴 */
function sgTop(x,T,now,W){const rgb=SGC[W.sg],b=D.units.find(z=>z.id===W.u);if(!b)return;const [vx,vy]=vpos(b),B=b.big||1;x.save();
 if(W.sg==='roll'){for(const l of W.lanes){const p=l.dir>0?l.lo-.2:l.hi+.2,wob=Math.sin(now/(W.cd<=1?45:110))*.08;sgRoll(x,T,l,p+wob,wob*T*3,.97);const q=p-l.dir*.1;if(l.o==='h')sgBadge(x,q*T+T/2,l.k*T-T*.75,W.cd,rgb);else sgBadge(x,(l.k+1)*T,q*T-T*.75,W.cd,rgb)}}
 else if(W.sg==='berry'){for(const [i,[X,Y]] of W.marks.entries()){const h=T*(1.6+.8*W.cd)+Math.sin(now/180+i)*3;sgPut(x,'berry',X*T+T/2,Y*T-h+T*.6,T*1.15,{a:.55+.15*(3-W.cd),r:Math.sin(now/260+i)*.18});sgBadge(x,X*T+T/2,Y*T-h-T*.35,W.cd,rgb)}}
 else if(W.sg==='cream'){const m=W.t[Math.floor(W.t.length/2)];sgBadge(x,m[0]*T+T/2,m[1]*T+T/2,W.cd,rgb)}
 else{const y=(W.c[1]+(W.hole?2:W.sg==='cut'?3.4:3.6))*T+T/2;if(W.sg==='donut')sgBadge(x,W.c[0]*T+T/2,W.hole?y+2:y,W.cd,rgb);else for(let i=0;i<4;i++){const c=(i*2+W.p)*Math.PI/4;sgBadge(x,W.c[0]*T+T/2+Math.cos(c)*T*2.3,W.c[1]*T+T/2+Math.sin(c)*T*2.3,W.cd,rgb)}}
 x.restore()}
{const _w=bWarnDraw;bWarnDraw=function(x,T,now,W){if(!W||!W.sg)return _w.apply(this,arguments);try{sgFloor(x,T,now,W)}catch(e){console.error(e);return _w.apply(this,arguments)}}}

/* ----- 터질 때 연출 (바닥층 / 위층) ----- */
function sgFxFloor(x,T,now){if(!D||!D.sgfx)return;D.sgfx=D.sgfx.filter(f=>now-f.at<f.dur);for(const f of D.sgfx){const t=now-f.at,e=t/f.dur;x.save();
 if(f.k==='cream'||f.k==='splat'){/* 생크림이 바닥에 튀어 남았다가 사라짐 */for(const [X,Y] of f.t){const d=f.c?120+45*Math.hypot(X-f.c[0],Y-f.c[1]):0;if(t<d)continue;const g=Math.min(1,(t-d)/140);bpD(x,'cafe_cream',X*T+T/2,Y*T+T/2,T*1.25*g,{c:1,a:e>.65?(1-e)/.35:.95})}}
 else if(f.k==='berry'&&t>280){for(const [X,Y] of f.marks){const g=Math.min(1,(t-280)/120),a=e>.6?(1-e)/.4:1;x.fillStyle=`rgba(224,24,60,${.75*a})`;for(const [i,j,r] of [[0,0,.62],[.75,.1,.3],[-.8,-.05,.32],[.1,.7,.28],[-.1,-.7,.26],[.5,-.5,.18],[-.55,.5,.2]]){x.beginPath();x.ellipse((X+i*g)*T+T/2,(Y+j*g)*T+T/2,r*T*g,r*T*.72*g,0,0,7);x.fill()}x.fillStyle=`rgba(255,150,170,${.7*a})`;x.beginPath();x.ellipse(X*T+T*.38,Y*T+T*.4,T*.16*g,T*.1*g,-.4,0,7);x.fill()}}
 else if(f.k==='hole'&&t>=0){const g=Math.min(1,t/300),a=1-e;x.fillStyle=`rgba(255,250,252,${.8*a})`;x.beginPath();x.arc(f.c[0]*T+T/2,f.c[1]*T+T/2,2.4*T*g,0,7);x.fill();x.strokeStyle=`rgba(${SGC.donut},${a})`;x.lineWidth=5;x.stroke()}
 else if(f.k==='donut'){const g=Math.min(1,t/300),s=1+(1-g)*(1-g)*.55,sq=t>300?1-.06*Math.sin(Math.min(1,(t-300)/260)*Math.PI):1;sgPut(x,'donut',f.c[0]*T+T/2,f.c[1]*T+T/2-(1-g)*T*2.2,SGR*2*T*s,{a:t<300?.35+.65*g:e>.6?(1-e)/.4:1,sx:2-sq,sy:sq})}
 else if(f.k==='cut'){/* 잘린 조각이 바깥으로 튕겨 나가며 사라짐 */const cx=f.c[0]*T+T/2,cy=f.c[1]*T+T/2,r=SGCR*T,q=Math.max(0,(t-180)/(f.dur-180)),o=t<180?0:(1-(1-q)*(1-q))*T*1.1;for(let i=0;i<4;i++){const c=(i*2+f.p)*Math.PI/4;x.save();x.translate(Math.cos(c)*o,Math.sin(c)*o);x.beginPath();sgWedge(x,cx,cy,r,f.p,i);x.clip();sgPut(x,'cake',cx,cy,r*2.06,{a:1-q});x.restore();x.save();x.globalAlpha=1-q;sgPut(x,'berry',cx+Math.cos(c)*(r*.7+o*1.6),cy+Math.sin(c)*(r*.7+o*1.6)-Math.sin(Math.min(1,q)*Math.PI)*T*.9,T*.9,{r:q*2.4});x.restore()}
  /* 칼금 번쩍 */if(t<360){x.globalCompositeOperation='lighter';x.strokeStyle=`rgba(255,250,240,${1-t/360})`;x.lineWidth=6*(1-t/360)+1;x.lineCap='round';for(let i=0;i<4;i++){const c=i*Math.PI/4+Math.PI/8;x.beginPath();x.moveTo(cx-Math.cos(c)*r,cy-Math.sin(c)*r);x.lineTo(cx+Math.cos(c)*r,cy+Math.sin(c)*r);x.stroke()}}}
 x.restore()}}
function sgFxTop(x,T,now){if(!D||!D.sgfx)return;for(const f of D.sgfx){const t=now-f.at,e=t/f.dur;if(e<0||e>=1)continue;x.save();
 if(f.k==='roll'){for(const l of f.lanes){const n=l.hi-l.lo,g=Math.min(1.12,Math.max(0,(t-60)/SGRT)),p=l.dir>0?l.lo+n*g:l.hi-n*g;sgRoll(x,T,l,p,n*g*T,g>1?Math.max(0,1-(g-1)/.12):1);/* 뒤로 날리는 부스러기 */if(g>0&&g<1)for(let i=1;i<7;i++){const q=p-l.dir*(i*.55+.6),z=Math.abs(Math.sin(i*2.1+t/50))*T*.5;x.fillStyle=['#ffe0b0','#ff9ac0','#fff'][i%3];const r=3.4-i*.35;if(l.o==='h')x.fillRect(q*T+T/2,(l.k+.6+(i*.37)%1.3)*T-z,r,r);else x.fillRect((l.k+.3+(i*.37)%1.4)*T,q*T+T/2-z,r,r)}}}
 else if(f.k==='cream'){/* 짤주머니에서 날아가는 크림 덩이 */const [cx,cy]=f.c;for(const [i,[X,Y]] of f.t.entries()){const d=120+45*Math.hypot(X-cx,Y-cy),k=t/d;if(k<=0||k>=1)continue;const px=cx+(X-cx)*k,py=cy+(Y-cy)*k;sgPut(x,'cream',px*T+T/2,py*T+T/2-Math.sin(k*Math.PI)*T*.9,T*.62,{r:i+t/90})}}
 else if(f.k==='berry'&&t<280){const k=t/280;for(const [X,Y] of f.marks)sgPut(x,'berry',X*T+T/2,Y*T+T/2-(1-k*k)*T*2.6,T*1.35,{})}
 else if(f.k==='rain'){/* 막 전환: 디저트 비 */const m=x.getTransform().inverse(),a=m.transformPoint(new DOMPoint(0,0)),b=m.transformPoint(new DOMPoint(x.canvas.width,x.canvas.height)),w=b.x-a.x,h=b.y-a.y,al=Math.min(1,t/250)*(e>.75?(1-e)/.25:1);for(let i=0;i<34;i++){const u1=(i*.618034)%1,u2=(i*.7548777)%1,sp=.75+.6*u2,k=((t/1500*sp+u2*1.3)%1.3)-.15,ks=['berry','cream','roll','berry','cream'][i%5],z=T*(.5+.5*u1);sgPut(x,ks,a.x+w*(u1+Math.sin(t/600+i)*.012),a.y+h*k,z,{a:al*.95,r:t/420*(i%2?1:-1)+i})}}
 x.restore()}}
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{const s=D&&D.bst2,b=D&&D.bk&&D.units.find(z=>z.id===D.bk.u&&z.on);if(b&&b.type==='cboss'&&b.act===2&&s&&s.st)for(const st of s.st)bStation(x,st.x*T+T/2,st.y*T+T/2,st.nm,now);sgFxFloor(x,T,now)}catch(e){}return r}}
{const _b=bossWorld;bossWorld=function(x,T){_b.apply(this,arguments);if(!D)return;try{const now=performance.now();if(D.warn&&D.warn.sg)sgTop(x,T,now,D.warn);sgFxTop(x,T,now)}catch(e){console.error(e)}}}
for(const k of ['roll','donut','cake','berry','cream'])GIMG('assets/boss/sg_'+k+'.webp?v='+BPV);
