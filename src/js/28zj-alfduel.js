/* ===================== 알폰소 「결투의 맹세」 (2026-12-30 사용자) =====================
   1페이즈 체력 75%에 한 번. 알폰소 뒤에서 콜로세움 벽이 솟고 → 리더 1명만 콜로세움(그림 한 장)으로 끌려가 실시간 1:1 결투.
   돌진 찌르기(피하면 검이 박혀 빈틈) → 받아치기(검이 번쩍일 때 공격) → 장미 가시밭(빈 줄로) 을 돌며, 먼저 3번 맞힌 쪽이 이김.
   이기면 알폰소 3턴 무방비 / 지면 리더 체력 45% 깎임(쓰러지지는 않음) / 60초가 지나면 무승부.
   - 틀은 sggBegin/sggEnd. 콜로세움은 칸이 아니라 그림 좌표(1536×1024)로 움직이고, 지도 위에 화면째 덮어 그림(bossScreen).
   - 그림: assets/boss/al_arena.webp · al_wall.webp(360×300 6칸), 알폰소는 alf1.webp */
const DUA={cx:768,cy:592,rx:556,ry:200},DUSEC=60,DUW=[0,330,660,1000,1350],DUGO=2500;   // 바닥 타원 · 제한 시간 · 벽이 솟는 시각(ms) · 콜로세움으로 넘어가는 시각
/* 100번대 = 결투 전용 시트 alf3.webp */const DUS='assets/book/alf3.webp?v=1',DUF={i:[0,1],w:[2,3,4,5],prep:100,dash:101,stuck:102,pull:103,raise:104,hit:7,rec:105,cast:12,win:15};
const duSpr=(x,f,cx,by,w,o)=>alSpr(x,GIMG(f>=100?DUS:ALS[0]),[405,405],f%100,cx,by,w,w,o);
const duIn=(x,y)=>{const a=(x-DUA.cx)/DUA.rx,b=(y-DUA.cy)/DUA.ry,d=Math.hypot(a,b);return d<=1?[x,y]:[DUA.cx+a/d*DUA.rx,DUA.cy+b/d*DUA.ry]};
const duD=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.5);          // 바닥 거리(위아래는 비스듬히 보여서 1.5배)
const duK=G=>1-.13*(3-G.his);                                 // 한 대 맞을 때마다 빨라짐
function duSet(G,m){G.m=m;G.mt=G.t}
SGG.duel=function(b){const W0=D,L=D.chief&&D.chief.on&&D.chief.hp>0?D.chief:D.lead;if(!L||!alIm('arena')||!alIm('wall'))return false;
 if(D.warn&&D.warn.u===b.id)D.warn=null;D.busy=true;b.inv=1;alLook(b,L);b.alAct={at:performance.now(),L:[13,15],dt:900};D.alDu={at:performance.now(),ph:'rise',b:b.id,l:L.id};SFX.play('warn');dlog(`결투의 맹세! 알폰소가 ${L.name}에게 1:1 결투를 신청했어요`,'red');
 DUW.forEach((t,i)=>setTimeout(()=>{if(D!==W0)return;SFX.play(i<4?'heavy':'boom');D.shake={at:performance.now(),amp:i<4?5:10}},t));
 setTimeout(()=>{if(D!==W0)return;D.busy=false;b.alAct=null;const G={k:'duel',ext:1,m:'wait',mt:0,gap:500,n:0,my:3,his:3,inv:0,stun:0,cd:0,lt:0,fx:[],p:{x:DUA.cx-230,y:DUA.cy+70,f:1},a:{x:DUA.cx+210,y:DUA.cy-10,f:3},tick:duTick};D.alDu=null;document.body.classList.add('alduel');sggBegin(b,G,'결투의 맹세다. 여기서는 너와 나, 단둘뿐.')},DUGO);return true};
function duDir(){if(typeof JOY!=='undefined'&&JOY.on&&Math.hypot(JOY.x,JOY.y)>.25){const m=Math.hypot(JOY.x,JOY.y);return[JOY.x/m,JOY.y/m]}let x=(HELD.r?1:0)-(HELD.l?1:0),y=(HELD.d?1:0)-(HELD.u?1:0);const m=Math.hypot(x,y)||1;return[x/m,y/m]}
function duHurt(G,why,kx){if(G.t<G.inv)return;G.my--;G.inv=G.t+1100;G.stun=G.t+320;const p=G.p;[p.x,p.y]=duIn(p.x+(kx||0)*90,p.y);G.fx.push({k:'hurt',x:p.x,y:p.y,at:G.t});G.red=G.t;G.shake=G.t;SFX.play('hurt');SFX.play('boom');G.cap={t:why,at:G.t,c:'#ff9a8a'};if(G.my<=0){G.over=G.t;G.res='lose'}}
function duScore(G,why){const a=G.a,p=G.p;G.his--;G.fx.push({k:'spark',x:a.x,y:a.y-110,at:G.t});G.shake=G.t;G.stop=G.t;SFX.play('crit');SFX.play('slash');G.cap={t:why,at:G.t,c:'#ffe88a'};const d=a.x>=p.x?1:-1;G.kb=[a.x,a.y,...duIn(a.x+d*130,a.y)];duSet(G,'reel');if(G.his<=0){G.over=G.t;G.res='win'}}
function duAtk(){const G=D&&D.sgg;if(!G||G.k!=='duel'||G.st!=='run'||G.over||G.t<G.cd||G.t<G.stun)return;const p=G.p,a=G.a;G.cd=G.t+330;p.atk=performance.now();p.f=a.x>=p.x?1:3;SFX.play('slash');const d=duD(p,a);
 if(G.m==='stuck'&&d<205)return duScore(G,'빈틈을 찔렀다!');
 if(G.m==='flash')return duScore(G,'받아쳤다!');
 if(G.m==='raise'&&d<230){G.early=1;duSet(G,'flash');G.mt=G.t-9999}}
function duThorn(G){const n=8,C=[];let best=null;for(let k=0;k<40;k++){const s=Array.from({length:n},()=>Math.random()<.62?1:0);if(s.every((v,i)=>!v||s[i-1]===0||s[i+1]===0)&&s.filter(v=>v).length>=4){best=s;break}}best=best||Array.from({length:n},(_,i)=>(i+G.tw)%2);return best}
const duCol=x=>Math.max(0,Math.min(7,Math.floor((x-(DUA.cx-DUA.rx))/(DUA.rx*2/8))));
function duTick(G){const dt=Math.min(120,G.t-G.lt)/1000;G.lt=G.t;const p=G.p,a=G.a,e=G.t-G.mt,k=duK(G);
 if(G.over){if(G.t-G.over>1300)duEnd(G,G.res);return}
 if(G.t>=DUSEC*1000)return duEnd(G,'draw');
 /* 리더 걷기 */if(G.t>=G.stun){const [dx,dy]=duDir();p.mv=!!(dx||dy);if(p.mv){let x=p.x+dx*335*dt,y=p.y+dy*235*dt;if(!['dash1'].includes(G.m)){const q={x,y},d=duD(q,a);if(d<70&&d<duD(p,a)){x=p.x;y=p.y}}[p.x,p.y]=duIn(x,y);if(Math.abs(dx)>.3)p.f=dx>0?1:3;else p.f=dy>0?2:0;p.last=G.t}}else p.mv=false;
 const face=()=>{a.f=p.x>=a.x?1:3};
 switch(G.m){
 case'wait':face();if(e>=G.gap*k)duSet(G,['dash0','walk','thorn0'][G.n++%3]);break;
 case'dash0':{const D0=1000*k;if(e<D0-300||G.aim==null||e<40){G.aim=Math.atan2((p.y-a.y)*1.5,p.x-a.x);face();const cx=Math.cos(G.aim),cy=Math.sin(G.aim)/1.5;let x=a.x,y=a.y;for(let i=0;i<260;i++){const q=duIn(x+cx*6,y+cy*6);if(Math.hypot(q[0]-x-cx*6,q[1]-y-cy*6)>1)break;x+=cx*6;y+=cy*6}G.to=[x,y]}if(e>=D0){G.fr=[a.x,a.y];SFX.play('slash');duSet(G,'dash1');G.hitd=0}break}
 case'dash1':{const T=250,q=Math.min(1,e/T),x0=a.x,y0=a.y;a.x=G.fr[0]+(G.to[0]-G.fr[0])*q;a.y=G.fr[1]+(G.to[1]-G.fr[1])*q;
  if(!G.hitd){/* 지나간 선분과 리더 사이 거리 */const vx=a.x-x0,vy=(a.y-y0)*1.5,wx=p.x-x0,wy=(p.y-y0)*1.5,l=vx*vx+vy*vy||1,t=Math.max(0,Math.min(1,(wx*vx+wy*vy)/l));if(Math.hypot(wx-vx*t,wy-vy*t)<66){G.hitd=1;duHurt(G,'돌진에 찔렸다!',vx>0?1:-1)}}
  if(q>=1&&!G.over){G.shake=G.t;SFX.play('boom');G.fx.push({k:'dust',x:a.x,y:a.y,at:G.t});duSet(G,G.hitd?'pull':'stuck');if(!G.hitd)G.cap={t:'검이 박혔다! 다가가서 공격!',at:G.t,c:'#a8ffb8'}}break}
 case'stuck':if(e>=1900)duSet(G,'pull');break;
 case'pull':if(e>=420){G.gap=450;duSet(G,'wait')}break;
 case'walk':{face();const d=duD(p,a);if(d>125){const vx=p.x-a.x,vy=(p.y-a.y),m=Math.hypot(vx,vy)||1,s=430/k*dt;a.x+=vx/m*s;a.y+=vy/m*s*.8;a.mv=1}else a.mv=0;if(d<=130||e>2600){a.mv=0;G.rs=650+Math.random()*650;G.early=0;duSet(G,'raise');SFX.play('warn')}break}
 case'raise':face();if(e>=G.rs*k){duSet(G,'flash');SFX.play('coin')}break;
 case'flash':if(e>=430*Math.max(.8,k)||G.early){const d=duD(p,a);G.fx.push({k:'slash',x:a.x,y:a.y,f:a.f,at:G.t});SFX.play('slash');if(d<230)duHurt(G,G.early?'너무 빨랐다!':'늦었다!',a.f===1?1:-1);else G.cap={t:'멀리 피했다!',at:G.t,c:'#a8ffb8'};G.early=0;G.gap=650;duSet(G,'swing')}break;
 case'swing':if(e>=380)duSet(G,'wait');break;
 case'reel':{const q=Math.min(1,e/260);a.x=G.kb[0]+(G.kb[2]-G.kb[0])*q;a.y=G.kb[1]+(G.kb[3]-G.kb[1])*q;if(e>=900){G.gap=350;duSet(G,'wait')}break}
 case'thorn0':{const q=Math.min(1,e/450);if(!G.t0||e<60)G.t0=[a.x,a.y];a.x=G.t0[0]+(DUA.cx-G.t0[0])*q;a.y=G.t0[1]+(DUA.cy-DUA.ry+16-G.t0[1])*q;if(q>=1){G.t0=null;G.tw=0;G.col=duThorn(G);duSet(G,'tw');SFX.play('warn')}break}
 case'tw':if(e>=1050*k){duSet(G,'te');SFX.play('boom');G.shake=G.t;if(G.col[duCol(p.x)])duHurt(G,'가시에 찔렸다!',0)}break;
 case'te':if(e>=520){if(++G.tw>=3){G.gap=300;duSet(G,'wait')}else{G.col=duThorn(G);duSet(G,'tw');SFX.play('warn')}}break}}
function duEnd(G,res){const b=G.b,L=D.lead;document.body.classList.remove('alduel');sggEnd(G);if(!D)return;D.alDu={at:performance.now(),ph:'fall',b:b.id};SFX.play('boom');D.shake={at:performance.now(),amp:8};
 if(res==='win'){b.down=3;b.brk=0;D.sgcap={t:'결투 승리!',at:performance.now()};SFX.play('lvup');dlog(`${L.name}의 결투 승리! 알폰소가 3턴 동안 무방비예요 · 받는 피해 1.5배`,'gold');bSay(b,'…훌륭하다. 이 결투, 그대의 승리로 하지.',1300)}
 else if(res==='lose'){const v=Math.min(L.hp-1,Math.round(L.maxhp*.45));if(v>0){L.hp-=v;dpop(L.id,'-'+v,'dmg')}dlog(`${L.name}이(가) 결투에서 졌어요 · 체력이 크게 깎였어요`,'red');bSay(b,'그 정도 각오로 왕에게 검을 겨눈 것인가.',1300)}
 else{dlog('승부가 나지 않아 결투가 끝났어요','bad');bSay(b,'…승부는 다음으로 미루지.',1300)}dSync();hud();draw()}
/* 입력: 공격 단추·Z·Space·궁극기 단추 = 결투 공격 */
const duOn=()=>!!(D&&D.sgg&&D.sgg.k==='duel');
{const _p=pAttack;pAttack=function(){return duOn()?duAtk():_p.apply(this,arguments)}}
{const _p=pWait;pWait=function(){return duOn()?duAtk():_p.apply(this,arguments)}}
{const _p=pAct;pAct=function(){return duOn()?duAtk():_p.apply(this,arguments)}}
{const _s=sggMove;sggMove=function(){if(duOn())return;return _s.apply(this,arguments)}}
{const _t=BPAT.bboss.tick;BPAT.bboss.tick=function(b){if(D.sgg||D.busy)return;const r=b.hp/b.maxhp;if((b.act||1)===1&&!b.alP2&&!b.alD&&r<=.75&&!b.binv&&!(b.down>0)){b.alD=1;if(SGG.duel(b))return}return _t(b)}}
{const _i=BPAT.bboss.init;BPAT.bboss.init=function(u){_i(u);u.marks=[.75,.5,.25]}}

/* ----- 지도 위: 솟는 벽(알폰소 뒤)·지목 문양 ----- */
function duWall(x,T,now){const Q=D.alDu;if(!Q)return;const b=D.units.find(z=>z.id===Q.b);if(!b)return;const [vx,vy]=vpos(b),e=now-Q.at,w=T*9.2,h=w*300/360,cx=(vx+1)*T,by=(vy+2)*T-T*.55+h*30/300;let f=4,a=1;
 if(Q.ph==='rise'){f=0;DUW.forEach((t,i)=>{if(e>=t)f=i})}else{f=5;if(e>1300){D.alDu=null;return}a=e<500?1:1-(e-500)/800}
 const j=Q.ph==='rise'&&e<1700?Math.sin(e/17)*2:0;alSpr(x,alIm('wall'),[360,300],f,cx+j,by,w,h,{a})}
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{if(D&&D.alDu)duWall(x,T,now)}catch(e){console.error(e)}return r}}
{const _b=bossWorld;bossWorld=function(x,T){_b.apply(this,arguments);const Q=D&&D.alDu;if(!Q||Q.ph!=='rise')return;const l=D.units.find(z=>z.id===Q.l);if(!l)return;const e=performance.now()-Q.at,[vx,vy]=vpos(l),k=Math.min(1,e/260);alMark(x,3,vx*T+T/2,vy*T-T*1.3+Math.sin(e/160)*2,T*(3.4-1.5*k),k)}}

/* ----- 콜로세움 화면 ----- */
function duDraw(x,cv){const G=D.sgg,Q=D.alDu,now=performance.now();let W=cv.width,H=cv.height,VX=0,VY=0;/* 캔버스가 화면보다 커서 가장자리가 잘리므로, 보이는 부분에만 맞춤 */{const r=cv.getBoundingClientRect();if(r.width&&r.height){const kx=cv.width/r.width,ky=cv.height/r.height,l=Math.max(0,r.left),t=Math.max(0,r.top),R=Math.min(innerWidth,r.right),B=Math.min(innerHeight,r.bottom);if(R-l>50&&B-t>50){VX=(l-r.left)*kx;VY=(t-r.top)*ky;W=(R-l)*kx;H=(B-t)*ky}}}
 if(Q&&Q.ph==='rise'){const e=now-Q.at;if(e>DUGO-450){x.save();x.setTransform(1,0,0,1,VX,VY);x.fillStyle=`rgba(255,252,240,${Math.min(1,(e-DUGO+450)/420)})`;x.fillRect(0,0,W,H);x.restore()}return}
 if(Q&&Q.ph==='fall'){const e=now-Q.at;if(e<450){x.save();x.setTransform(1,0,0,1,VX,VY);x.fillStyle=`rgba(255,252,240,${1-e/450})`;x.fillRect(0,0,W,H);x.restore()}return}
 if(!G||G.k!=='duel')return;const im=alIm('arena');if(!im)return;const s=Math.min(W,H)/720,sc=Math.min(Math.max(H*1.25/1024,W/1536),H*1.32/1024),t=G.t,p=G.p,a=G.a,L=D.lead,b=G.b;G.open=G.open||now;
 const sh=G.shake!=null&&t-G.shake<260&&G.st==='run'?(1-(t-G.shake)/260)*9*s:0,ox=VX+W/2-768*sc+Math.sin(now/13)*sh,oy=VY+H/2-565*sc+Math.cos(now/11)*sh;
 x.save();x.setTransform(1,0,0,1,VX,VY);x.fillStyle='#050308';x.fillRect(0,0,W,H);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.setTransform(sc,0,0,sc,ox,oy);x.drawImage(im,0,0);
 const run=G.st==='run',e=run?t-G.mt:0,k=duK(G),m=run?G.m:'wait';
 /* 바닥 예고 */
 if(m==='dash0'&&G.to){const lk=e>=1000*k-300,ang=Math.atan2(G.to[1]-a.y,G.to[0]-a.x),len=Math.hypot(G.to[0]-a.x,G.to[1]-a.y);x.save();x.translate(a.x,a.y);x.rotate(ang);const w=46;x.fillStyle=lk?`rgba(255,30,50,${.5+.2*Math.sin(now/35)})`:'rgba(255,40,60,.3)';x.fillRect(0,-w,len,w*2);x.fillStyle='rgba(255,60,70,.55)';x.fillRect(0,-w,len*Math.min(1,e/(1000*k)),w*2);x.strokeStyle='#ffdf8a';x.lineWidth=4;x.strokeRect(0,-w,len,w*2);x.restore()}
 if(m==='tw'||m==='te'){const cw=DUA.rx*2/8,x0=DUA.cx-DUA.rx,im2=alIm('rose'),fr=m==='tw'?Math.min(2,Math.floor(e/(1050*k)*3)):e<260?3:4;x.save();x.beginPath();x.ellipse(DUA.cx,DUA.cy+6,DUA.rx+28,DUA.ry+26,0,0,7);x.clip();G.col.forEach((v,i)=>{if(!v){if(m==='tw'){x.fillStyle=`rgba(120,255,150,${.13+.06*Math.sin(now/120)})`;x.fillRect(x0+i*cw,DUA.cy-260,cw,520)}return}x.fillStyle=`rgba(255,30,55,${m==='tw'?.22+.2*e/(1050*k):.5*(1-e/520)})`;x.fillRect(x0+i*cw,DUA.cy-260,cw,520);x.strokeStyle='rgba(255,223,138,.75)';x.lineWidth=3;x.strokeRect(x0+i*cw+2,DUA.cy-262,cw-4,524)});x.restore();
  G.ros=()=>{const R=[];G.col.forEach((v,i)=>{if(!v)return;for(let j=0;j<7;j++){const X=x0+(i+.5)*cw+(j%2?20:-20),Y=DUA.cy-DUA.ry+20+j*62;if(((X-DUA.cx)/(DUA.rx+18))**2+((Y-DUA.cy)/(DUA.ry+18))**2<=1)R.push([X,Y])}});return R};for(const [X,Y] of G.ros())if(fr<3)alSpr(x,im2,[200,200],fr,X,Y+30,150,150)}
 if(m==='stuck'){x.strokeStyle=`rgba(140,255,170,${.7+.3*Math.sin(now/80)})`;x.lineWidth=5;x.beginPath();x.ellipse(a.x,a.y,130+6*Math.sin(now/90),84,0,0,7);x.stroke()}
 /* 인물: 뒤에 선 쪽부터 */
 const F=DUF,al=()=>{const w=405*.76;let f=F.i[Math.floor(now/700)%2];if(G.over&&G.res==='win')f=F.stuck;else if(G.over)f=F.win;else if(m==='dash0')f=F.prep;else if(m==='dash1')f=F.dash;else if(m==='stuck')f=F.stuck;else if(m==='pull')f=F.pull;else if(m==='walk')f=a.mv?F.w[Math.floor(now/95)%4]:F.i[0];else if(m==='raise'||m==='flash')f=F.raise;else if(m==='swing')f=F.hit;else if(m==='reel')f=F.rec;else if(m==='tw'||m==='te')f=F.cast;else if(m==='thorn0')f=F.w[Math.floor(now/95)%4];
   x.fillStyle='rgba(40,16,10,.35)';x.beginPath();x.ellipse(a.x,a.y,62,20,0,0,7);x.fill();const jx=m==='stuck'?Math.sin(now/40)*3:0;if(m==='dash1')for(let i=3;i>0;i--){const q=Math.max(0,e/250-i*.13);duSpr(x,f,G.fr[0]+(G.to[0]-G.fr[0])*q,G.fr[1]+(G.to[1]-G.fr[1])*q+17*.76,w,{a:.16*(4-i),f:a.f===1})}
   duSpr(x,f,a.x+jx,a.y+17*.76,w,{f:a.f===1});if(m==='stuck'){/* 검 끝이 박힌 자리 금 */const d=a.f===1?1:-1,X=a.x+d*118,Y=a.y-98;x.save();x.strokeStyle='#4a2c1c';x.lineWidth=5;x.lineCap='round';for(let i=0;i<7;i++){const A=(i-3)*.52+(d<0?Math.PI:0);x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(A)*(20+i*7%18),Y+Math.sin(A)*(20+i*5%16));x.stroke()}x.fillStyle='#2a1810';x.beginPath();x.ellipse(X,Y,9,12,0,0,7);x.fill();x.restore()}
   if(m==='flash'){const q=e/430,r=60*(1-q*.4),fx=a.x+(a.f===1?-68:68),fy=a.y-196;x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(fx,fy,0,fx,fy,r*1.6);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,240,150,.75)');g.addColorStop(1,'rgba(255,220,100,0)');x.fillStyle=g;x.beginPath();x.arc(fx,fy,r*1.6,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=6;for(let i=0;i<4;i++){const A=i*Math.PI/4+now/300;x.beginPath();x.moveTo(fx-Math.cos(A)*r*1.5,fy-Math.sin(A)*r*1.5);x.lineTo(fx+Math.cos(A)*r*1.5,fy+Math.sin(A)*r*1.5);x.stroke()}x.restore()}};
 const ld=()=>{const z=2.35,blink=t<G.inv&&run&&Math.floor(now/70)%2;x.save();x.fillStyle='rgba(40,16,10,.35)';x.beginPath();x.ellipse(p.x,p.y,34,12,0,0,7);x.fill();x.strokeStyle='#ffd86a';x.lineWidth=3;x.beginPath();x.ellipse(p.x,p.y,40,15,0,0,7);x.stroke();if(blink)x.globalAlpha=.4;x.translate(p.x,p.y);x.scale(z,z);const u={id:'du',m:L.m,side:'a',face:p.f,ax:p.mv?0:null,at:p.mv?now-10:0,atkAt:p.atk&&now-p.atk<700?p.atk:0,atkL:p.f===3,st:{},wEnd:p.mv?now+100:0},uq=(L.m.uq&&uqOf(L.m))||(!L.m.uq&&JW[L.m.job]);/* walkDraw 는 칸 좌표 기준: 발이 (0,0)에 오게 */if(!(uq&&uq.ws&&walkDraw(x,u,uq,-.5,-1,32,now))){const mi=mercSpr(L.m).im;if(mi&&mi.complete)x.drawImage(mi,-22,-44,45,45)}x.restore();
   if(p.atk&&now-p.atk<260&&run){const q=(now-p.atk)/260,d=p.f===3?-1:1;x.save();x.translate(p.x+d*34,p.y-44);x.scale(d,1);alArc(x,0,0,52,-1.2,1.2,q,0);x.restore()}};
 const E=[[a.y,al],[p.y,ld]];if(m==='te'&&G.ros)for(const [X,Y] of G.ros())E.push([Y+1,()=>alSpr(x,alIm('rose'),[200,200],e<260?3:4,X,Y+34,185,185,{sy:e<80?.4+.7*e/80:1,a:e>400?1-(e-400)/120:1})]);E.sort((q,w)=>q[0]-w[0]).forEach(q=>q[1]());
 /* 이펙트 */for(const f of G.fx){const q=(t-f.at)/520;if(q>=1)continue;x.save();x.globalCompositeOperation='lighter';if(f.k==='spark'||f.k==='hurt'){const c=f.k==='spark'?'255,236,150':'255,90,80',y=f.k==='hurt'?f.y-46:f.y;for(let i=0;i<10;i++){const A=i*.628+f.at,r0=30+130*q,r1=r0+60*(1-q);x.strokeStyle=`rgba(${c},${1-q})`;x.lineWidth=8*(1-q)+1;x.beginPath();x.moveTo(f.x+Math.cos(A)*r0,y+Math.sin(A)*r0);x.lineTo(f.x+Math.cos(A)*r1,y+Math.sin(A)*r1);x.stroke()}}
   else if(f.k==='slash'){const d=f.f===3?-1:1;x.translate(f.x+d*40,f.y-90);x.scale(d,1);alArc(x,0,0,140,-1.4,1.3,q,0)}else if(f.k==='dust'){x.globalCompositeOperation='source-over';for(let i=0;i<9;i++){x.fillStyle=`rgba(226,190,140,${.7*(1-q)})`;x.beginPath();x.arc(f.x+(i-4)*22*(1+q),f.y-8-Math.abs(Math.sin(i*2.3))*50*q,16*(1-q*.4),0,7);x.fill()}}x.restore()}
 /* 화면 고정 글자 */x.setTransform(1,0,0,1,VX,VY);if(G.red!=null&&t-G.red<300&&run){x.fillStyle=`rgba(255,20,30,${.35*(1-(t-G.red)/300)})`;x.fillRect(0,0,W,H)}
 x.textAlign='center';x.textBaseline='middle';const txt=(tx,X,Y,px,c,o='#2a1408')=>{x.font=`900 ${Math.round(px)}px ${BFONT}`;x.lineJoin='round';x.lineWidth=px*.28;x.strokeStyle=o;x.strokeText(tx,X,Y);x.fillStyle=c;x.fillText(tx,X,Y)};
 const Y=H-44*s;/* 이름·남은 목숨은 화면 아래 가운데(전투 기록 자리) */x.fillStyle='rgba(20,10,8,.82)';x.strokeStyle='#ffdf8a';x.lineWidth=3*s;x.beginPath();if(x.roundRect)x.roundRect(W/2-290*s,Y-34*s,580*s,68*s,18*s);else x.rect(W/2-290*s,Y-34*s,580*s,68*s);x.fill();x.stroke();txt('VS',W/2,Y,28*s,'#ffdf8a');
 {const nm=L.name;x.font=`900 ${22*s}px ${BFONT}`;const nw=x.measureText(nm).width,ns=nw>130*s?22*130*s/nw:22;txt(nm,W/2-222*s,Y,ns*s,'#fff');for(let i=0;i<3;i++){x.globalAlpha=i<G.my?1:.22;lHeart(x,W/2-132*s+i*36*s,Y+3*s,15*s,'#ff4a5a')}x.globalAlpha=1;txt('알폰소',W/2+236*s,Y,22*s,'#fff');for(let i=0;i<3;i++)alSpr(x,alIm('rose'),[200,200],1,W/2+54*s+i*42*s,Y+27*s,88*s,88*s,{a:i<G.his?1:.2})}
 const left=run?Math.max(0,DUSEC-t/1000):DUSEC;txt(String(Math.ceil(left)),W/2+320*s,Y,30*s,left<=10?'#ff7a6a':'#fff');
 const tip=G.st==='ready'?'결투 시작!':!run||G.over?'':m==='dash0'?'옆으로 피하세요!':m==='stuck'?'지금 공격!':m==='raise'?'검이 번쩍일 때 공격!':m==='flash'?'지금!!':m==='tw'?'빈 줄로 피하세요!':'';
 if(tip)txt(tip,W/2,H-112*s,(m==='flash'||m==='stuck'||G.st==='ready'?46:34)*s*(1+.04*Math.sin(now/70)),m==='stuck'||m==='flash'?'#a8ffb8':'#fff4c8');
 if(G.cap&&t-G.cap.at<900&&run)txt(G.cap.t,W/2,H-165*s,30*s,G.cap.c);
 if(G.over)txt(G.res==='win'?'승리!':'패배…',W/2,H*.42,92*s*(1+.5*Math.max(0,1-(t-G.over)/220)),G.res==='win'?'#ffe88a':'#ff9a8a');
 {const q=(now-G.open)/500;if(q<1){x.fillStyle=`rgba(255,252,240,${1-q})`;x.fillRect(0,0,W,H)}}
 x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
{const _s=bossScreen;bossScreen=function(x,cv){_s.apply(this,arguments);if(!D||!(D.alDu||duOn()))return;try{duDraw(x,cv)}catch(e){console.error('duel',e)}}}
{const _g=genFloor;genFloor=function(){document.body.classList.remove('alduel');const r=_g.apply(this,arguments);try{if(D&&D.units.some(u=>u.type==='bboss')){alIm('arena');alIm('wall');GIMG(DUS)}}catch(e){}return r}}
