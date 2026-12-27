/* ===== 던전 보물상자: 던전에 들어갈 때마다 딱 1개, 무작위 층·무작위 자리 + 그 층 몹 하나가 열쇠를 가짐 (2026-12-26 사용자) =====
   상태 D.tc = {fl 놓을 층, put 놓았나, flo 놓인 층, who 열쇠 가진 몹, key 열쇠 얻음, shown 화면 표시에 들어감, dr 떨어지는 연출, c 상자}
   층은 들어갈 때 정함: 테마 던전 = 마지막(보스) 층 빼고 아무 층, 광진마트 = 1~2층, 지하 미궁 = 시작 층부터 5층 안. 레이드·견습 숲길은 없음. 몹이 없는 층이면 다음 층으로 미룸.
   자리는 시작 지점에서 걸어갈 수 있고 시작점·포탈·보스·몹과 떨어지고 둘레 8칸이 모두 걷는 칸인 곳. 열쇠가 있을 때 밟으면 열림, 없으면 덜컹거리며 안내.
   열쇠: 그 층 일반 몹(정예 포함, 보스·보스 짝 제외) 중 무작위 하나. 쓰러지면(궁극기면 타격 시각 뒤) 몸에서 튀어 올라 빙글 → 통통 → 빛기둥과 함께 멈췄다가 미니맵 아래 표시로 날아감. 다음 층으로 가면 사라짐.
   보상은 무작위: 골드는 이번 탐험 골드(D.runGold)로, 나머지 하나는 바로 지급. 수치 TCG·TCL 은 Claude 제안(임시). 그림 = tools/chestcut.py. 옛 열쇠 S.keys(광진마트 황금 상자)와는 따로임. */
const TCIM={c:'assets/t/tchest.webp?v=1',o:'assets/t/tchesto.webp?v=1',k:'assets/t/tkey.webp?v=1'};
const TCG=[60,120],TCGI=.3; /* 골드 범위, 던전 순서(DSORD) 한 단계마다 +30% */
const TCL=[ /* [확률 무게, 주는 함수 → 글자] */
 [35,()=>{if(S.items.length>=storeCap())return null;const it=mkWpn2();S.items.push(it);return`★${it.wst||2} ${it.name}`}],
 [30,()=>{const n=R(2,4);S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+n;return`회복약 ${n}개`}],
 [20,()=>{const n=R(3,6);S.ore=(S.ore||0)+n;return`철괴 ${n}개`}],
 [15,()=>{S.tix=(S.tix||0)+1;return'노예소환권 1장'}]];
const tcOk=()=>!!D&&!D.raid&&!D.novice;
const tcHere=()=>D&&D.tc&&D.tc.put&&D.tc.flo===D.floor?D.tc:null;
const tcFloor=()=>D.th==='dream'?D.floor+R(0,8):D.th&&DT()?R(1,Math.max(1,DT().F-1)):D.mart?R(1,2):D.floor+R(0,4);
function tcSpot(){const q=[[D.px,D.py]],d=new Map([[D.px+','+D.py,0]]),L=[];
 for(let i=0;i<q.length;i++){const [x,y]=q[i],n=d.get(x+','+y);for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,k=X+','+Y;if(!d.has(k)&&dWalk(X,Y)){d.set(k,n+1);q.push([X,Y])}}L.push([x,y,n])}
 const U=onMap('e'),far=(x,y,r)=>U.every(u=>Math.max(Math.abs(u.x-x),Math.abs(u.y-y))>=(u.boss?r+2:r)),wide=(x,y)=>{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(!dWalk(x+a,y+b))return false;return true};
 const base=L.filter(([x,y,n])=>n>=6&&!onPortal(x,y)&&!(x===D.sx&&y===D.sy)&&!D.ch.some(c=>c.x===x&&c.y===y)&&!occAt(x,y));
 for(const f of [c=>c[2]>=10&&wide(c[0],c[1])&&far(c[0],c[1],2),c=>wide(c[0],c[1]),()=>true]){const P=base.filter(f);if(P.length)return pick(P)}return null}
const tcMobs=()=>onMap('e').filter(u=>u.hp>0&&!u.boss&&!EN[u.type].boss&&!((DT()&&DT().duo)||[]).includes(u.type));
function tcPut(p){const M=tcMobs();if(!M.length)return false;p=p||tcSpot();if(!p)return false;const c={x:p[0],y:p[1],tre:1};D.ch.push(c);Object.assign(D.tc,{put:1,flo:D.floor,who:pick(M),key:0,shown:0,dr:null,c});for(const k in TCIM)GIMG(TCIM[k]);
 dlog('이 층에 보물상자가 있어요! 몬스터 하나가 열쇠를 갖고 있어요','gold');return true}
{const _x=dExtra;dExtra=function(){const r=_x.apply(this,arguments);try{if(tcOk()){if(!D.tc)D.tc={fl:tcFloor(),put:0};if(!D.tc.put&&D.floor>=D.tc.fl)tcPut()}}catch(e){console.error('tchest',e)}return r}}
/* 열쇠 가진 몹이 사라졌으면 그 자리에 떨어뜨림 (쓰러짐 정리 reap 뒤마다 확인) */
function tcCheck(){const t=tcHere();if(!t||t.key||!t.who)return;const u=t.who;if(u.on&&u.hp>0&&D.units.includes(u))return;if(u.on&&D.units.includes(u))return; /* 아직 정리 전 */
 const now=performance.now(),st=u._vh&&u._vh.until>now&&u._vh.until<now+9000?u._vh.until:now;t.key=1;
 let side=1;if(!dWalk(u.x+1,u.y)&&dWalk(u.x-1,u.y))side=-1;t.dr={x:u.x*32+16,y:u.y*32+26,s:side,at:st+260,snd:0};dlog(`${u.name}이(가) 보물상자 열쇠를 떨어뜨렸어요!`,'gold')}
{const _r=reap;reap=function(){const r=_r.apply(this,arguments);if(D)tcCheck();return r}}
/* 떨어지는 연출 (던전 이펙트 층에 그림): 0~560 튀어 오름 → ~800·~960 두 번 통통 → ~2100 빛나며 떠 있음 → 화면 표시로 */
const TKT=[560,800,960,2100];
function tcKeyDraw(x){const t=tcHere(),q=t&&t.dr;if(!q)return;const e=performance.now()-q.at;if(e<0)return;
 const W=D.mart?1.3:1,L=q.s*20*W;let X,Y,sx=1,rot=0;
 if(e<TKT[0]){const k=e/TKT[0];X=q.x+L*.7*k;Y=q.y-12-Math.sin(k*Math.PI)*62*W-(1-k)*8;sx=Math.cos(k*Math.PI*5);rot=q.s*k*.5}
 else if(e<TKT[1]){const k=(e-TKT[0])/(TKT[1]-TKT[0]);X=q.x+L*(.7+.22*k);Y=q.y-12-Math.sin(k*Math.PI)*17*W;rot=q.s*(.5-.35*k)}
 else if(e<TKT[2]){const k=(e-TKT[1])/(TKT[2]-TKT[1]);X=q.x+L*(.92+.08*k);Y=q.y-12-Math.sin(k*Math.PI)*6*W;rot=q.s*.15*(1-k)}
 else{const k=Math.min(1,(e-TKT[2])/420);X=q.x+L;Y=q.y-12-14*W*k*(2-k)-Math.sin((e-TKT[2])/260)*2.2*k}
 const S1=[TKT[0],TKT[1],TKT[2]];if(q.snd<3&&e>=S1[q.snd]){q.snd++;try{SFX.play(q.snd===1?'coin':'ui')}catch(_){}if(q.snd===1)fxBurst(q.x+L*.7,q.y-4,PAL.gold,14,60,520)}
 const up=Math.max(0,Math.min(1,(e-TKT[2])/300)),out=Math.max(0,Math.min(1,(TKT[3]-e)/200)),gy=q.y;
 x.save();x.globalAlpha=1;x.fillStyle='rgba(20,8,24,.35)';x.beginPath();x.ellipse(X,gy,9*W,3*W,0,0,7);x.fill();
 if(up>0){x.globalCompositeOperation='lighter';const g=x.createLinearGradient(0,gy-92*W,0,gy);g.addColorStop(0,'rgba(255,220,120,0)');g.addColorStop(1,`rgba(255,214,110,${.55*up*out})`);x.fillStyle=g;x.beginPath();x.moveTo(X-7*W,gy-92*W);x.lineTo(X+7*W,gy-92*W);x.lineTo(X+15*W,gy);x.lineTo(X-15*W,gy);x.fill();
  for(let i=0;i<2;i++){const k=((e/900)+i/2)%1;x.strokeStyle=`rgba(255,232,150,${(1-k)*.8*up*out})`;x.lineWidth=1.6;x.beginPath();x.ellipse(X,gy,(6+22*k)*W,(2+8*k)*W,0,0,7);x.stroke()}x.globalCompositeOperation='source-over'}
 {const r=26*W,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(255,236,150,${.75*Math.max(.55,up)})`);g.addColorStop(1,'rgba(255,214,90,0)');x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2)}
 const im=GIMG(TCIM.k),h=33*W;if(im.complete&&im.naturalWidth&&!q.fly){const w=h*im.naturalWidth/im.naturalHeight;x.save();x.translate(X,Y);x.rotate(rot);x.scale(Math.abs(sx)<.12?.12:sx,1);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,-w/2,-h/2,w,h);x.restore()}
 x.fillStyle='#fff8d0';for(let i=0;i<4;i++){const k=(e/700+i/4)%1,a=i*1.57+e/900,r=(12+8*k)*W,s=Math.sin(k*Math.PI)*3*W,A=X+Math.cos(a)*r,B=Y+Math.sin(a)*r*.8;x.beginPath();x.moveTo(A,B-s);x.quadraticCurveTo(A,B,A+s,B);x.quadraticCurveTo(A,B,A,B+s);x.quadraticCurveTo(A,B,A-s,B);x.quadraticCurveTo(A,B,A,B-s);x.fill()}
 if(up>0){x.globalAlpha=up*out;x.font=`900 ${Math.round(10*W)}px GameKR,"Nanum Gothic","Malgun Gothic",sans-serif`;x.textAlign='center';x.lineWidth=3;x.lineJoin='round';x.strokeStyle='#4a1a3a';x.fillStyle='#ffe9a0';x.strokeText('보물상자 열쇠!',X,Y-26*W);x.fillText('보물상자 열쇠!',X,Y-26*W)}
 if(e>=TKT[3]&&!q.fly){q.fly=1;const m=x.getTransform();tcFly(m.a*X+m.c*Y+m.e,m.b*X+m.d*Y+m.f,t)}
 x.restore();if(q.fly)t.dr=null}
{const _f=fxDraw;fxDraw=function(x){const r=_f.apply(this,arguments);try{tcKeyDraw(x)}catch(e){}return r}}
/* 화면 좌표 → 상자(#main .dgn) 안 좌표: 세로 휴대폰은 화면을 눕혀 보여 주므로 기준점 3개로 거꾸로 계산 */
function tcFly(cx,cy,t){const done=()=>{t.shown=performance.now();try{SFX.play('coin')}catch(e){}if(D&&D.tc===t)hud()},cv=$('#map'),box=cv&&cv.parentNode,chip=$('.tcui .k');if(!box||!chip)return done();
 const P=[[0,0],[100,0],[0,100]].map(([l,p])=>{const i=document.createElement('i');i.style.cssText=`position:absolute;left:${l}px;top:${p}px;width:0;height:0`;box.appendChild(i);const r=i.getBoundingClientRect();i.remove();return[r.left,r.top]}),a=(P[1][0]-P[0][0])/100,b=(P[1][1]-P[0][1])/100,c=(P[2][0]-P[0][0])/100,d=(P[2][1]-P[0][1])/100,q=a*d-b*c||1;
 const inv=(X,Y)=>{X-=P[0][0];Y-=P[0][1];return[(d*X-c*Y)/q,(a*Y-b*X)/q]},r=chip.getBoundingClientRect(),[ex,ey]=inv((r.left+r.right)/2,(r.top+r.bottom)/2);
 /* 캔버스는 object-fit 으로 그려지므로 실제 그림 크기로 */ const cw=cv.offsetWidth,ch=cv.offsetHeight,fit=getComputedStyle(cv).objectFit,dpr=window.devicePixelRatio||1,s=fit==='none'?1/dpr:Math.min(cw/cv.width,ch/cv.height),sx=cv.offsetLeft+cw/2+(cx-cv.width/2)*s,sy=cv.offsetTop+ch/2+(cy-cv.height/2)*s;
 const el=document.createElement('img');el.src=TCIM.k;el.alt='';el.className='tcfly';box.appendChild(el);const H=el.offsetHeight||40,mx=(sx+ex)/2+(ex-sx)*.05,my=Math.min(sy,ey)-H*1.2,K=[];
 for(let i=0;i<=16;i++){const k=i/16,u=1-k;K.push({transform:`translate(${u*u*sx+2*u*k*mx+k*k*ex}px,${u*u*sy+2*u*k*my+k*k*ey}px) translate(-50%,-50%) rotate(${k*360}deg) scale(${1+.35*Math.sin(k*Math.PI)-.45*k})`})}
 const A=el.animate(K,{duration:720,easing:'cubic-bezier(.45,.05,.6,1)',fill:'forwards'});let f=0;const fin=()=>{if(f)return;f=1;el.remove();done()};A.onfinish=fin;setTimeout(fin,1100)}
/* 화면 표시: 미니맵 바로 아래. 이 층에 상자가 있을 때만 (열쇠 없음 = 흐리게, 얻으면 빛남, 상자를 열면 사라짐) */
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{tcCheck();const t=tcHere(),m=$('#hud .dmmw');if(t&&m&&!t.c.open){const d=document.createElement('div'),on=!!t.shown;d.className='tcui'+(on?' on':'')+(on&&performance.now()-t.shown<900?' pop':'');d.title=on?'보물상자 열쇠를 가지고 있어요':'이 층 몬스터 하나가 보물상자 열쇠를 갖고 있어요';
  d.innerHTML=`<img class="b" src="${TCIM.c}" alt=""><span>${on?'열쇠 획득!':'열쇠 찾기'}</span><img class="k" src="${TCIM.k}" alt=""><b>${on?1:0}/1</b>`;m.appendChild(d)}}catch(e){}return r}}
function tcOpen(c){if(c.open)return;const t=tcHere();if(t&&t.c===c&&!t.key){c.shk=performance.now();try{SFX.play('miss')}catch(e){}toast('잠겨 있어요. 이 층 몬스터 하나가 열쇠를 갖고 있어요');return}
 c.open=true;c.oat=performance.now();if(t)t.dr=null;
 const i=D.th||D.mart?Math.max(0,DSORD.indexOf(D.th||'mart')):Math.floor(D.floor/5),ex=onMap('a').some(u=>hasQ(u.m,'explorer'))?1.3:1,g=Math.round(R(TCG[0],TCG[1])*(1+TCGI*i)*ex);
 D.runGold+=g;const out=[`골드 ${g}`];let w=Math.random()*TCL.reduce((s,l)=>s+l[0],0);const l=TCL.find(l=>(w-=l[0])<0)||TCL[1];out.push(l[1]()||TCL[1][1]());
 try{SFX.play('chest');setTimeout(()=>SFX.play('coin'),220)}catch(e){}const [cx,cy]=C32(c);fxBurst(cx,cy-10,PAL.gold,26,90,800);fxAdd({t:'pillar',x:cx,y:cy,c:'#ffe07a',dur:700});
 const s='보물상자: '+out.join(' · ');dlog(s,'gold');toast('🎁 '+s);save();hud();draw()}
{const _a=chestAt;chestAt=function(x,y){if(D&&SCREEN==='dungeon'){const c=D.ch.find(c=>c.tre&&c.x===x&&c.y===y&&!c.open);if(c)return tcOpen(c)}return _a.apply(this,arguments)}}
{const _d=chestDraw;chestDraw=function(x,c,T){if(!c.tre)return _d.apply(this,arguments);const im=GIMG(c.open?TCIM.o:TCIM.c);if(!im.complete||!im.naturalWidth)return;
 const t=performance.now(),el=c.open?t-c.oat:0,w=T*(D.mart?1.25:.95),h=w*im.naturalHeight/im.naturalWidth,sk=c.shk&&t-c.shk<420?Math.sin((t-c.shk)/28)*2.4*(1-(t-c.shk)/420):0,cx=c.x*T+T/2+sk,by=c.y*T+T-3,k=c.open&&el<360?Math.sin(el/360*Math.PI)*.16:0;
 x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.fillStyle='rgba(20,8,24,.32)';x.beginPath();x.ellipse(cx,by-1,w*.5,w*.13,0,0,7);x.fill();
 if(!c.open||el<1600){const a=c.open?Math.max(0,1-el/1600)*.75:.38+.16*Math.sin(t/420),r=w*(c.open?1.15:.95),G=x.createRadialGradient(cx,by-h*.45,0,cx,by-h*.45,r);G.addColorStop(0,`rgba(255,226,130,${a})`);G.addColorStop(1,'rgba(255,210,90,0)');x.fillStyle=G;x.fillRect(cx-r,by-h*.45-r,r*2,r*2)}
 x.drawImage(im,cx-w*(1-k*.5)/2,by-h*(1+k),w*(1-k*.5),h*(1+k));
 if(!c.open){x.fillStyle='#fff6c8';for(let i=0;i<3;i++){const p=(t/1500+i/3)%1,s=Math.sin(p*Math.PI)*w*.09,X=cx+[-.46,.42,.08][i]*w,Y=by-h*[.75,.55,1.08][i]-p*3;x.beginPath();x.moveTo(X,Y-s);x.quadraticCurveTo(X,Y,X+s,Y);x.quadraticCurveTo(X,Y,X,Y+s);x.quadraticCurveTo(X,Y,X-s,Y);x.quadraticCurveTo(X,Y,X,Y-s);x.fill()}}
 x.restore()}}
