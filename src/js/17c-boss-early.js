/* ===== 보스 전용 패턴 2: 막(幕) 틀 + 초반 보스 슈가·원장 (2막) ===== */
// BPAT[u.type] = {cd:[1막,2막,3막], init(u), tick(u) 매 턴 끝, start(u) 예고 시작}
const BPAT={};
const BMUL={cboss:[1,.9],hboss:[1.05,.95]};            // 체력·공격 배율 (지금 EN 값에 곱함)
const BCAP={cboss:.4,hboss:.4,hboss2:.4};              // 한 번에 깎는 최대 체력 비율 상한 (11-combat-core hit)
const BEARLY={cboss:1,hboss:1,hboss2:1};               // 초반 보스: 쓰러진 아군이 있으면 한 번 쉬어 줌
const BNAME={cboss:'슈가',hboss:'원장',hboss2:'원장'};
const BFACE={cboss:'assets/cafe/cboss_face.png?v=2',hboss:'assets/clinic/hboss_face.png?v=1',hboss2:'assets/clinic/hboss2_face.png?v=1'};
const bCen=u=>{const B=u.big||1;return[u.x+(B-1)/2,u.y+(B-1)/2]};
function bSay(u,t,ms=600){if(!D)return;const W0=D;D.busy=true;D.dlgLock=true;setTimeout(()=>{if(D!==W0)return;dlgShow([{n:BNAME[u.type]||u.name,f:BFACE[u.type]||'',t}]).then(()=>{if(D===W0){D.busy=false;D.dlgLock=false;hud()}})},ms)}
function bHint(t){if(!D)return;D.bhint={t,at:performance.now()};dlog(t,'gold')}
function bNearA(u){return onMap('a').filter(a=>a.hp>0).sort((a,b)=>cheb(a,u)-cheb(b,u))[0]||null}
function bFaceTo(u,a){const [cx,cy]=bCen(u),dx=a.x-cx,dy=a.y-cy;u.face=Math.abs(dx)>=Math.abs(dy)?(dx>0?1:3):(dy>0?2:0);return u.face}
// 정면 부채꼴(w: 퍼짐) · 반원(disc)
function bFan(u,fi,len,w,disc){const B=u.big||1,h=(B-1)/2,[cx,cy]=bCen(u),[fx,fy]=D4[fi],t=[];
 for(let X=Math.floor(cx-len-2);X<=cx+len+2;X++)for(let Y=Math.floor(cy-len-2);Y<=cy+len+2;Y++){const vx=X-cx,vy=Y-cy,p=vx*fx+vy*fy,q=Math.abs(vx*fy-vy*fx);
  if(p<=h||!dWalk(X,Y))continue;if(disc?vx*vx+vy*vy<=(len+h+.5)**2:(p<=h+len&&q<=(p-h)*w+h+.01))t.push([X,Y])}return t}
// 목표(g(x,y) 참인 칸)까지 한 걸음 (BFS)
function bStep(u,g){const k=(x,y)=>x+','+y,prev=new Map([[k(u.x,u.y),null]]),q=[[u.x,u.y]];let end=null;
 while(q.length&&prev.size<1200){const [x,y]=q.shift();if(g(x,y)){end=[x,y];break}for(const [dx,dy] of D4){const X=x+dx,Y=y+dy,K=k(X,Y);if(prev.has(K)||!dWalk(X,Y))continue;const o=occAt(X,Y);if(o&&o!==u)continue;prev.set(K,[x,y]);q.push([X,Y])}}
 if(!end||(end[0]===u.x&&end[1]===u.y))return null;let c=end;for(;;){const p=prev.get(k(c[0],c[1]));if(!p||(p[0]===u.x&&p[1]===u.y))return c;c=p}}
function bSpawn(t,x,y,o={}){const q=freeNear(x,y,3);if(!q||!EN[t])return null;const f=mkFoe(t,q[0],q[1],false);place(f,q[0],q[1]);f.aware=true;Object.assign(f,o);D.units.push(f);return f}
function bActInit(u){if(u.bact)return;u.bact=1;u.act=1;const m=BMUL[u.type];if(m){u.maxhp=Math.round(u.maxhp*m[0]);u.hp=Math.round(u.hp*m[0]);u.atk=Math.round(u.atk*m[1])}const P=BPAT[u.type];if(P&&P.init)P.init(u)}
function bActGo(b,n,title,line){b.act=n;if(D.warn&&D.warn.u===b.id)D.warn=null;phaseFx(b,`${n}막 · ${title}`);b.inv=1;b.binv=D.turn+1;b.lastW=D.turn;dlog(`${n}막 「${title}」${(c=>c>=0&&c<11172&&c%28?'이':'가')(title.charCodeAt(title.length-1)-0xAC00)} 시작됐어요`,'red');if(line)bSay(b,line,900)}
function bClear(){D.visOv=0;D.bk=null;D.rail=null;D.bomb=null;D.bst2=null;for(const u of D.units)if(u.deliv||u.bobj)u.on=false}
function bWarn(u,o){D.warn=Object.assign({u:u.id,t:[],cd:2,need:3,stop:'hit'},o);SFX.play('warn');try{tut('warn')}catch(e){}if(D.warn.cd>1)dpop(u.id,`${o.nm} ${D.warn.cd}`,'crit');return true}
function bHitList(u,tiles){return onMap('a').filter(a=>a.hp>0&&tiles.some(([x,y])=>x===a.x&&y===a.y))}

// 보스 차례: 막 규칙 → 예고 시작 (예고 진행·그로기·파도는 원래 처리)
{const _t=bossTurn;bossTurn=function(u){const P=BPAT[u.type];if(!P||!D)return _t.apply(this,arguments);bInit(u);bActInit(u);
 if((D.warn&&D.warn.u===u.id)||u.down>0||(D.wave&&D.wave.u===u.id))return _t.apply(this,arguments);
 if(u.binv&&D.turn<=u.binv){dpop(u.id,'막 전환','skill');return true}
 if(BEARLY[u.type]&&!u.restUsed&&D.bst&&D.bst.falls>0){u.restUsed=1;dpop(u.id,'숨 고르기','skill');dlog(`${u.name}이(가) 잠깐 숨을 골라요 · 쓰러진 동료가 있어 한 번 쉬어 줘요`,'ok');return true}
 const cd=P.cdf?P.cdf(u):P.cd[Math.min(P.cd.length,u.act||1)-1];
 if(u.aware&&D.turn-(u.lastW||0)>=cd&&onMap('a').some(a=>cheb(a,u)<=6)){u.lastW=D.turn;let ok=false;try{ok=P.start(u)}catch(e){console.error(e);if(D.warn&&D.warn.u===u.id)D.warn=null}if(ok)return true}
 return false}}
{const _r=bossResolve;bossResolve=function(u){const W=D.warn;if(W&&W.res){D.warn=null;try{W.res(u,W)}catch(e){console.error(e)}return}return _r.apply(this,arguments)}}
{const _k=bossTick;bossTick=function(){_k.apply(this,arguments);if(!D)return;try{const b=D.units.find(u=>u.boss&&u.on&&u.hp>0&&u.intro&&BPAT[u.type]);if(!b){if(D.bk)bClear();return}bActInit(b);D.bk={u:b.id};if(b.binv&&D.turn>b.binv){b.inv=0;b.binv=0}const P=BPAT[b.type];if(P.tick)P.tick(b);bBombTick(b)}catch(e){console.error(e)}}}
// 오브젝트(링거대)는 행동하지 않고, 배달 졸개는 따로 걸음
{const _e=eAI;eAI=function(u){if(u.bobj)return;if(u.deliv)return bDeliv(u);return _e.apply(this,arguments)}}
// 원장 링거: 연결된 링거 하나당 받는 피해 -15%
{const _d=bossDmg;bossDmg=function(u,t,v,cr){v=_d.apply(this,arguments);if(t.type==='hboss'&&v>0&&D){const n=D.units.filter(z=>z.on&&z.hp>0&&z.bobj===t.id).length;if(n)v*=1-.15*n}return v}}
// 동료가 피하는 칸: 오븐 · 설탕 폭발
function bHazAt(x,y){if(!D)return false;if(D.rail&&D.rail.rows.some(r=>r.oven[0]===x&&r.oven[1]===y))return true;return !!(D.bomb&&D.bomb.some(b=>Math.abs(b.x-x)<=1&&Math.abs(b.y-y)<=1))}
{const _i=inTele;inTele=function(x,y){return _i.apply(this,arguments)||bHazAt(x,y)}}

// 설탕 폭발(슈가 2막): n턴 뒤 주변 1칸
function bBombTick(b){if(!D.bomb||!D.bomb.length)return;for(const z of D.bomb){z.t--;if(z.t<=0){const tl=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(dWalk(z.x+i,z.y+j))tl.push([z.x+i,z.y+j]);const L=bHitList(b,tl);if(L.length)withB(b,9,0,2,()=>{log('설탕 폭발!');for(const a of L)hit(b,a,.8)});dflash(tl,'#ffb0d8');SFX.play('boom');D.shake={at:performance.now(),amp:5};if(!L.length)dlog('설탕 폭발을 피했어요!','ok')}}D.bomb=D.bomb.filter(z=>z.t>0)}

/* ----- 디저트카페 6층 「파티시에 슈가」 ----- */
function cStations(u){const [cx,cy]=bCen(u);let L=null,R=null;for(let dy=-3;dy<=3;dy++)for(let dx=-9;dx<=9;dx++){const X=Math.round(cx)+dx,Y=Math.round(cy)+dy;if(!dWalk(X,Y))continue;if(Math.abs(dx)<4)continue;const sc=Math.abs(dx)*2-Math.abs(dy);if(dx<0&&(!L||sc>L.s))L={x:X,y:Y,s:sc};if(dx>0&&(!R||sc>R.s))R={x:X,y:Y,s:sc}}return [L,R].filter(Boolean).map((p,i)=>({x:p.x,y:p.y,nm:i?'믹서':'오븐'}))}
function cRails(u){const B=u.big||1,rows=[];const [cx]=bCen(u);for(const [base,dir] of [[u.y-2,1],[u.y+B+1,-1]]){for(const off of [0,dir>0?-1:1,dir>0?1:-1]){const y=base+off;let x0=Math.round(cx),x1=x0;if(!dWalk(x0,y))continue;while(x0-1>=cx-9&&dWalk(x0-1,y))x0--;while(x1+1<=cx+9&&dWalk(x1+1,y))x1++;if(x1-x0<4)continue;const cells=[];for(let x=x0;x<=x1;x++)cells.push([x,y]);rows.push({y,dir,cells,oven:dir>0?[x1,y]:[x0,y]});break}}return rows}
BPAT.cboss={cd:[6,5],
 init(u){u.marks=[.5];D.bst2={st:cStations(u),ordT:D.turn+2,n:0}},
 tick(b){const s=D.bst2||(D.bst2={st:cStations(b),ordT:D.turn+2,n:0});
  if(b.act===1&&b.hp/b.maxhp<=.5){bActGo(b,2,'컨베이어 가동','대량 생산 들어갑니다~ 손님도 같이 구워 드릴게요♪');D.rail={rows:cRails(b),next:D.turn+2};for(const z of D.units)if(z.deliv)z.dfrz=1;setTimeout(()=>{if(D&&D.rail)bHint('레일 화살표가 깜빡이면 다음 턴에 한 칸 밀려요 · 끝의 붉은 오븐 칸은 피하세요')},1200);return}
  if(b.act===1&&D.turn>=s.ordT&&s.st.length){s.ordT=D.turn+5;s.n++;const menu=pick(['마카롱 2','컵케이크 2','마카롱 1 · 컵케이크 1']);D.bnote={t:`주문서 · ${menu}`,at:performance.now()};dpop(b.id,'주문!','crit');
   let k=0;for(const st of s.st){const f=bSpawn(k%2?'macaron':'cupcake',st.x,st.y,{deliv:b.id,dt:0});if(f){f.hp=f.maxhp=1;f.atk=0;f.name='배달 '+f.name;k++}}
   if(s.n===1){bHint('배달 졸개가 슈가에게 닿으면 슈가가 회복해요 · 한 대만 때려도 쓰러져요');bSay(b,'주문 들어왔어요~ 오늘의 메뉴는… 손님이에요♪',300)}else dlog(`${b.name}이(가) 주문서를 띄웠어요 · 배달 졸개 ${k}마리`,'red')}
  if(D.rail){const R=D.rail;if(D.turn>=R.next){R.next=D.turn+2;let mv=0;for(const r of R.rows){const on=D.units.filter(z=>z.on&&z.hp>0&&!z.boss&&!z.bobj&&z.y===r.y&&r.cells.some(([x])=>x===z.x)).sort((p,q)=>(q.x-p.x)*r.dir);for(const z of on){const X=z.x+r.dir;if(!r.cells.some(([x])=>x===X)||occAt(X,r.y))continue;const f=z.face;stepUnit(z,X,r.y);z.face=f;if(z===D.lead)syncLead(false);mv++}}if(mv)dlog('컨베이어가 움직여 레일 위가 한 칸 밀렸어요','red')}
   for(const r of R.rows){const a=onMap('a').find(z=>z.x===r.oven[0]&&z.y===r.oven[1]);if(a){const v=Math.round(a.maxhp*.15);a.hp=Math.max(1,a.hp-v);dpop(a.id,'-'+v,'dmg');dlog(`${a.name}이(가) 오븐 칸에서 데었어요!`,'red')}}}},
 start(u){const a=bNearA(u);if(!a)return false;
  if(u.act===1){const fi=bFaceTo(u,a),t=bFan(u,fi,4,.6);if(!t.length)return false;dlog(`${u.name}이(가) 짤주머니를 들어요! 2턴 뒤 앞쪽 부채꼴에 생크림 · 3번 때리면(궁극기는 한 방) 끊어요`,'red');
   return bWarn(u,{k:'cream',t,nm:'생크림 짜기',res(u,W){const L=bHitList(u,W.t);if(L.length)withB(u,9,0,2,()=>{log(`${u.name}: 생크림 짜기!`);for(const z of L){hit(u,z,.8);z.st.slow=Math.max(z.st.slow||0,2);dpop(z.id,'둔화','crit')}});dflash(W.t,'#fff0f8');SFX.play('boom');if(!L.length)dlog('생크림을 피했어요!','ok')}})}
  const cells=[];for(const r of (D.rail?D.rail.rows:[]))for(const c of r.cells)if(!(c[0]===r.oven[0]&&c[1]===r.oven[1])&&!occAt(c[0],c[1]))cells.push(c);if(cells.length<2)return false;
  const dough=[];for(let i=0;i<2&&cells.length;i++)dough.push(cells.splice(Math.floor(Math.random()*cells.length),1)[0]);
  dlog(`${u.name}이(가) 레일 위에 반죽을 올렸어요! 2턴 안에 3번 때려(궁극기는 한 방) 끊지 못하면 졸개가 구워져 나와요`,'red');
  return bWarn(u,{k:'bake',dough,nm:'디저트 굽기',onCut(u){dlog('반죽이 망가졌어요! 디저트 굽기를 막았어요','gold')},res(u,W){let k=0;for(const [x,y] of W.dough){const f=bSpawn(k%2?'macaron':'cupcake',x,y);if(f){(D.bomb=D.bomb||[]).push({x:f.x,y:f.y,t:3});k++}}if(k){dlog(`디저트가 구워져 졸개 ${k}마리가 나왔어요 · 3턴 뒤 그 자리에서 설탕 폭발!`,'red');SFX.play('roar')}}})}};

// 배달 졸개: 2턴에 1칸씩 슈가에게
function bDeliv(u){const b=D.units.find(z=>z.id===u.deliv&&z.on&&z.hp>0);if(!b){u.on=false;return}if(u.dfrz)return;
 if(cheb(u,b)<=1){u.on=false;withB(b,9,0,2,()=>heal(b,b.maxhp*.04));dpop(b.id,'냠!','skill');dlog(`${b.name}이(가) 배달된 디저트를 먹고 체력을 회복했어요`,'bad');return}
 u.dt=(u.dt||0)+1;if(u.dt%2)return;const s=bStep(u,(x,y)=>cheb({x,y},b)<=1);if(s)stepUnit(u,s[0],s[1])}

/* ----- 연세탈모의원 5층 「원장」 (1막 hboss → 2막 hboss2) ----- */
BPAT.hboss={cd:[6,5],
 init(u){u.marks=[];const B=u.big||1,hp=Math.max(1,Math.round(u.maxhp*.03));let k=0;for(const dx of [-3,B+2]){const f=bSpawn('hdrip',u.x+dx,u.y+(k?0:1),{bobj:u.id,still:1});if(f){f.hp=f.maxhp=hp;f.atk=0;f.name='링거대';k++}}if(k)setTimeout(()=>{if(D)bHint('초록 선으로 이어진 링거대를 부수면 원장이 받는 피해가 늘고 회복이 멈춰요')},2800)},
 tick(b){if(b.type==='hboss2'){if(b.act!==2){b.act=2;b.lastW=D.turn;for(const z of D.units)if(z.bobj===b.id)z.on=false;D.visOv=9;D.bhint={t:'💡 불이 꺼졌어요 · 원장 머리의 빛을 보고 위치를 찾으세요',at:performance.now()};/* 1막 링거 힌트가 남지 않게 */D.bst2={babyT:D.turn+4,glare:0};dlog('2막 「수술실 소등」 · 불이 꺼져 가까운 곳만 보여요. 원장의 머리만 빛나요','red')}
   const s=D.bst2||(D.bst2={babyT:D.turn+4});if(D.turn>=s.babyT){s.babyT=D.turn+4;const f=bSpawn('hbaby',b.x+(Math.random()<.5?-2:(b.big||1)+1),b.y+1);if(f)dlog('어둠 속에서 졸개가 기어 나왔어요','red')}return}
  if(D.units.some(z=>z.on&&z.hp>0&&z.bobj===b.id)&&b.hp<b.maxhp){const v=Math.max(1,Math.round(b.maxhp*.01));b.hp=Math.min(b.maxhp,b.hp+v);dpop(b.id,'+'+v,'heal')}},
 start(u){const a=bNearA(u);if(!a)return false;
  if(u.type==='hboss'){dlog(`${u.name}이(가) 모발 이식 시술을 준비해요! 2턴 안에 3번 때리면(궁극기는 한 방) 끊어요 · 못 끊으면 체력 8% 회복`,'red');bSay(u,'풍성함은 돈으로 사는 거임.',300);
   return bWarn(u,{k:'implant',nm:'모발 이식',onCut(u){u.skipT=true;u.brk=Math.max(1,(u.brk||0)-30);dpop(u.id,'시술 실패!','crit');dlog(`시술 실패! ${u.name}이(가) 한 턴 쓰러져요 · 그로기 게이지가 줄었어요`,'gold');bSay(u,'아 내 모낭!!!',200)},res(u){if(typeof B!=='undefined'&&B)heal(u,u.maxhp*.08);else withB(u,9,0,2,()=>heal(u,u.maxhp*.08));dlog(`${u.name}이(가) 시술을 마치고 체력을 회복했어요`,'bad')}})}
  const fi=bFaceTo(u,a),t=bFan(u,fi,4,0,true);if(!t.length)return false;const s=D.bst2||(D.bst2={});if(!s.glare){s.glare=1;bHint('보스 반대쪽을 보면 반사광을 피할 수 있어요')}
  dlog(`${u.name}의 머리가 번쩍여요! 2턴 뒤 붉은 반원 안에서 원장 쪽을 보고 있으면 실명 · 끊을 수 없어요`,'red');bSay(u,'보지 마셈!!! 보지 말라고!!!',300);
  return bWarn(u,{k:'glare',t,nm:'반사광',stop:'no',res(u,W){const [cx,cy]=bCen(u),L=bHitList(u,W.t).filter(z=>{const [fx,fy]=D4[z.face]||[0,1];return fx*(cx-z.x)+fy*(cy-z.y)>0});const safe=bHitList(u,W.t).length-L.length;
   if(L.length)withB(u,9,0,2,()=>{log(`${u.name}: 대머리 반사광!`);for(const z of L){hit(u,z,1);if(z.hp>0){z.st.stun=Math.max(z.st.stun||0,1);dpop(z.id,'실명!','crit')}}});dflash(W.t,'#fff6c0');SFX.play('boom');D.shake={at:performance.now(),amp:5};
   if(safe)dlog(`등을 돌린 ${safe}명은 반사광을 피했어요!`,'ok');else if(!L.length)dlog('반사광을 피했어요!','ok')}})}};
BPAT.hboss2=BPAT.hboss;

/* ----- 그리기 ----- */
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{bEarlyFloor(x,T,now)}catch(e){}return r}}
function bEarlyFloor(x,T,now){if(!D||!D.bk)return;const b=D.units.find(z=>z.id===D.bk.u&&z.on);if(!b)return;x.save();
 const s=D.bst2;if(b.type==='cboss'&&s&&s.st&&b.act===1)for(const st of s.st){const X=st.x*T,Y=st.y*T;x.fillStyle='rgba(255,176,216,.22)';x.beginPath();x.ellipse(X+T/2,Y+T*.62,T*.46,T*.3,0,0,7);x.fill();x.strokeStyle='rgba(255,122,184,.8)';x.lineWidth=1.5;x.stroke();bStation(x,X+T/2,Y+T/2,st.nm,now)}
 if(D.rail){const bl=D.turn+1>=D.rail.next,k=bl?.5+.5*Math.sin(now/90):.55;for(const r of D.rail.rows){/* 컨베이어 벨트: 어두운 벨트 + 움직이는 칸살 + 양쪽 레일, 오븐은 그림 */for(const [X,Y] of r.cells){if(X===r.oven[0])continue;const L=X*T,Tp=Y*T+4,H=T-8;if(bpD(x,'cafe_rail',X*T+T/2,Y*T+T/2,T*1.04,{c:1})){const cx=L+T/2,cy=Tp+H/2;x.fillStyle=`rgba(255,120,90,${.5+.45*k})`;x.beginPath();x.moveTo(cx+r.dir*6,cy);x.lineTo(cx-r.dir*3,cy-5);x.lineTo(cx-r.dir*3,cy+5);x.fill();continue}x.fillStyle='rgba(60,40,50,.62)';x.fillRect(L,Tp,T,H);x.save();x.beginPath();x.rect(L,Tp,T,H);x.clip();x.strokeStyle='rgba(255,220,200,.18)';x.lineWidth=2;const ph=((now/40)*r.dir)%8;for(let i=-8;i<T+8;i+=8){x.beginPath();x.moveTo(L+i+ph,Tp);x.lineTo(L+i+ph,Tp+H);x.stroke()}x.restore();x.fillStyle='rgba(200,170,150,.85)';x.fillRect(L,Tp-1.5,T,2.5);x.fillRect(L,Tp+H-1,T,2.5);const cx=L+T/2,cy=Tp+H/2;x.fillStyle=`rgba(255,120,90,${.5+.45*k})`;x.beginPath();x.moveTo(cx+r.dir*6,cy);x.lineTo(cx-r.dir*3,cy-5);x.lineTo(cx-r.dir*3,cy+5);x.fill()}for(const [X,Y] of r.cells)if(X===r.oven[0])bStation(x,X*T+T/2,Y*T+T/2,'오븐',now,1)}}
 if(D.warn&&D.warn.u===b.id&&D.warn.dough)for(const [X,Y] of D.warn.dough){const cx=X*T+T/2,cy=Y*T+T/2+3;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(cx,cy+5,10,3.5,0,0,7);x.fill();x.fillStyle='#f3d9a8';x.strokeStyle='#8a5a2a';x.lineWidth=1.6;x.beginPath();x.moveTo(cx-10,cy+3);x.bezierCurveTo(cx-11,cy-6,cx-4,cy-9,cx,cy-6);x.bezierCurveTo(cx+5,cy-10,cx+12,cy-5,cx+10,cy+3);x.closePath();x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(cx-3,cy-3,3,1.6,-.4,0,7);x.fill()}
 for(const z of D.bomb||[]){const t=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)t.push([z.x+i,z.y+j]);bWarnDraw(x,T,now,{k:'sbomb',t})}
 if(b.type==='hboss'){const [bx,by]=vpos(b),B=b.big||1;for(const o of D.units.filter(z=>z.on&&z.hp>0&&z.bobj===b.id)){const [ox,oy]=vpos(o);x.strokeStyle=`rgba(90,255,120,${.55+.25*Math.sin(now/160)})`;x.lineWidth=2.5;x.setLineDash([6,4]);x.beginPath();x.moveTo((bx+B/2)*T,(by+B/2)*T);x.lineTo(ox*T+T/2,oy*T+T/2);x.stroke();x.setLineDash([])}}
 x.restore();x.textAlign='start'}
{const _w=bossWorld;bossWorld=function(x,T){_w.apply(this,arguments);try{bEarlyTop(x,T)}catch(e){}}}
function bEarlyTop(x,T){if(!D||!D.bk)return;const now=performance.now(),b=D.units.find(z=>z.id===D.bk.u&&z.on);if(!b)return;x.save();x.textAlign='center';x.textBaseline='middle';
 for(const z of D.bomb||[])bIcoNum(x,(X,Y)=>bBombIco(x,X,Y,1,now),z.x*T+T/2,z.y*T-8,z.t,'#ffd0e8');
 if(D.visOv&&D.visOv<1500/* 2000 = 미니게임 동안 시야 넓힘(28z-cafegame), 소등 아님 */&&D.lead){/* 수술실 소등: 리더 주변(반지름 √visOv칸)만 남기고 어둡게. 테마 던전은 안개를 안 그려서 여기서 직접 덮어요 */const L=D.lead,[lx,ly]=vpos(L),cx=lx*T+T/2,cy=ly*T+T/2,rr=Math.sqrt(D.visOv)*T+T*.5,m=x.getTransform().inverse(),c0=m.transformPoint(new DOMPoint(0,0)),c1=m.transformPoint(new DOMPoint(x.canvas.width,x.canvas.height)),dg=x.createRadialGradient(cx,cy,rr*.55,cx,cy,rr);dg.addColorStop(0,'rgba(6,2,14,0)');dg.addColorStop(1,'rgba(6,2,14,.8)');x.fillStyle=dg;x.beginPath();x.rect(c0.x,c0.y,c1.x-c0.x,c1.y-c0.y);x.fill()}
 if(D.visOv&&D.visOv<1500){const [vx,vy]=vpos(b),B=b.big||1,g=x.createRadialGradient((vx+B/2)*T,vy*T+T*.3,2,(vx+B/2)*T,vy*T+T*.3,T*1.4);g.addColorStop(0,`rgba(255,255,220,${.75+.2*Math.sin(now/200)})`);g.addColorStop(1,'rgba(255,255,200,0)');x.fillStyle=g;x.beginPath();x.arc((vx+B/2)*T,vy*T+T*.3,T*1.4,0,7);x.fill();bpD(x,'clinic_light',(vx+B/2)*T,vy*T+T*.3,T*3,{c:1,a:.55+.2*Math.sin(now/200)});
  for(const e of onMap('e'))if(e!==b&&e.hp>0&&D.lead&&(e.x-D.lead.x)**2+(e.y-D.lead.y)**2>D.visOv){/* 시야 밖 졸개는 작은 점 */if(!bpD(x,'clinic_dot',e.x*T+T/2,e.y*T+T/2,11,{c:1,a:.75+.25*Math.sin(now/150)})){x.fillStyle='rgba(255,70,70,.85)';x.beginPath();x.arc(e.x*T+T/2,e.y*T+T/2,4,0,7);x.fill()}}}
 x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
{const _s=bossScreen;bossScreen=function(x,cv){_s.apply(this,arguments);try{if(!D)return;const now=performance.now(),s=Math.min(cv.width,cv.height)/700,M=x.getTransform();x.save();x.setTransform(1,0,0,1,0,0);x.textAlign='center';x.textBaseline='middle';let y=cv.height*.2;
  /* 안내 띠가 보스 그림이나 위쪽 UI를 덮지 않게: 화면 위 20% → 보스 아래 → 보스 위 → 화면 아래쪽 순으로 빈자리를 찾음 */
  {const L=[D.bhint&&now-D.bhint.at<=5000,D.bnote&&now-D.bnote.at<=3500].filter(Boolean).length;if(L){const h=28*s,tot=L*h+(L-1)*6*s,b=bossNow(),H=cv.height,cr=cv.getBoundingClientRect(),ky=cr.height?cr.height/H:1;let T0=-1,T1=-1;if(b){const [vx,vy]=vpos(b),B=b.big||1;T0=M.transformPoint(new DOMPoint(vx*32,(vy-2.6)*32)).y;T1=M.transformPoint(new DOMPoint(vx*32,(vy+B+(D.warn&&D.warn.u===b.id?2.8:.4))*32)).y}
   const ui=[];for(const el of document.querySelectorAll('.dlead,.dmmw,.dfl')){for(const z of [el,...el.children]){const q=z.getBoundingClientRect();if(q.height&&q.width)ui.push([(q.top-cr.top)/ky,(q.bottom-cr.top)/ky,(q.left-cr.left)/ky,(q.right-cr.left)/ky])}}
   /* 리더 둘레·예고 칸도 덮지 않게 */const bands=[];if(D.lead)bands.push([(D.lead.y-1.4)*32,(D.lead.y+1.2)*32]);if(D.warn&&D.warn.t&&D.warn.t.length&&D.warn.t.length<40){let y0=1e9,y1=-1e9;for(const [,Y] of D.warn.t){y0=Math.min(y0,Y);y1=Math.max(y1,Y)}bands.push([y0*32,(y1+1)*32])}const SB=bands.map(([a,e])=>[M.transformPoint(new DOMPoint(0,a)).y,M.transformPoint(new DOMPoint(0,e)).y]);
   const bad=c=>{const a=c-h/2,e=c-h/2+tot;if(a<4*s||e>H*.72)return true;if(b&&a<T1&&e>T0)return true;if(SB.some(([p,q])=>a<q&&e>p))return true;return ui.some(([t,bo,l,r])=>a<bo&&e>t&&l<cv.width*.7&&r>cv.width*.3)};
   const cand=[H*.2,T1+h*.7,T0-tot-h*.2,H*.62,H*.12,H*.68,H*.5];y=cand.find(c=>!bad(c));if(y==null)y=H*.2}}
  /* 보스 그림이 위쪽 대장 카드에 가리면 카드를 반투명하게 (마우스·터치는 그대로) */
  {const el=document.querySelector('.dlead'),b=bossNow();if(el){let hit=false;if(b&&b.on&&b.hp>0){const cr=cv.getBoundingClientRect(),ky=cr.height?cr.height/cv.height:1,kx=cr.width?cr.width/cv.width:1,[vx,vy]=vpos(b),B=b.big||1,p0=M.transformPoint(new DOMPoint((vx-.3)*32,(vy-2.6)*32)),p1=M.transformPoint(new DOMPoint((vx+B+.3)*32,(vy+B)*32)),q=el.getBoundingClientRect(),L=cr.left+p0.x*kx,R=cr.left+p1.x*kx,Tp=cr.top+p0.y*ky,Bo=cr.top+p1.y*ky;hit=q.width>0&&q.left<R&&q.right>L&&q.top<Bo&&q.bottom>Tp}const v=hit?'.4':'';if(el.style.opacity!==v){el.style.transition='opacity .25s';el.style.opacity=v}}}
  for(const [o,dur,bg,fg] of [[D.bhint,5000,'rgba(30,20,0,.82)','#ffe07a'],[D.bnote,3500,'rgba(255,245,230,.95)','#6a3a1a']]){if(!o||now-o.at>dur)continue;const al=Math.min(1,(dur-(now-o.at))/400);x.globalAlpha=al;x.font=`bold ${Math.round(14*s)}px ${BFONT}`;const w=x.measureText(o.t).width+24*s,h=28*s;x.fillStyle=bg;x.fillRect(cv.width/2-w/2,y-h/2,w,h);x.fillStyle=fg;x.fillText(o.t,cv.width/2,y+1);y+=h+6*s}x.restore()}catch(e){}}}

// 슈가 작업대 아이콘 (오븐·믹서) · 이름은 위에 작게 그대로
function bStation(x,cx,cy,nm,now,big){x.save();const s=big?1.1:1;x.translate(cx,cy);x.scale(s,s);
 if(/믹서/.test(nm)){x.fillStyle='#d8d0e8';x.strokeStyle='#4a3a5a';x.lineWidth=1.4;x.beginPath();x.moveTo(-9,-1);x.quadraticCurveTo(0,13,9,-1);x.closePath();x.fill();x.stroke();x.fillStyle='#fff6e0';x.beginPath();x.ellipse(0,-1,9,2.6,0,0,7);x.fill();x.stroke();x.strokeStyle='#8a8aa0';x.lineWidth=1.6;x.beginPath();x.moveTo(4,-12);x.lineTo(1,-3);x.moveTo(7,-11);x.lineTo(3,-3);x.stroke();x.fillStyle='#ff9ac8';x.fillRect(2,-15,7,4)}
 else{x.fillStyle='#8a5a4a';x.strokeStyle='#2a1410';x.lineWidth=1.4;x.beginPath();if(x.roundRect)x.roundRect(-11,-10,22,19,3);else x.rect(-11,-10,22,19);x.fill();x.stroke();const g=.6+.4*Math.sin(now/160);x.fillStyle=`rgba(255,${140+60*g|0},60,.95)`;x.fillRect(-8,-4,16,9);x.strokeStyle='#2a1410';x.strokeRect(-8,-4,16,9);x.fillStyle='#e8c25a';x.fillRect(-7,-8,3,2);x.fillRect(-2,-8,3,2);x.fillRect(4,-8,3,2)}
 x.restore();x.font=`bold 9px ${BFONT}`;x.textAlign='center';x.textBaseline='alphabetic';x.lineWidth=3;x.strokeStyle='#000';x.fillStyle='#fff';x.strokeText(nm,cx,cy-15);x.fillText(nm,cx,cy-15)}
