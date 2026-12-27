/* ===================== 메인 EP.04 「파워업.」 =====================
   S.ep4 = {st, d0(해금한 날), wait(다음 날 대기), away(도야 부재), note(쪽지 읽음), arrived, boss, met(머쉬 첫 등장 봄), clone(분신 처치), rewarded, home, told, up(4성 적용), upSeen, goal, done, doneDay}
   - 해금은 EP.03 직후, 본편은 다음 날 아침부터 (하루 마치기는 플레이어가 직접)
   - 머쉬 분신은 별도 보스 데이터 EN.mushc (나중에 나올 머쉬 본체와 다름) */
const heroM=()=>{if(!S||!S.roster)return null;let m=S.heroId&&S.roster.find(z=>z.id===S.heroId);if(!m){m=S.roster.find(z=>z.uq==='kail'||z.uq==='rina')||null;if(m&&!S.pickHero)S.heroId=m.id}return m}; /* 주인공 = 처음 고른 카일·리나(S.heroId). 대사창 얼굴·이름(ME/IN)은 파티장이 아니라 이 주인공으로 고정(2026-12-23 사용자) */   // 파티장이 아니라 처음 고른 주인공
const e4F=()=>{const m=heroM();return m?`assets/u/${uqK(m)}_face.png${FV[uqK(m)]||''}`:epMeF()};
const e4N=()=>S.nick||(heroM()||{}).name||epMeN(); // 얼굴(주인공)과 이름이 어긋나지 않게
const M4=t=>({n:e4N(),f:e4F(),t}),I4=t=>({n:e4N(),f:e4F(),t,k:'in'});
{const _e=cutEnd;cutEnd=()=>{CUT.meM=null;return _e()}}
function e4Cut(){epClear();cutStart();CUT.meM=heroM()}
const E4ARW={sub:Object.assign({ghq3:[.91,.31],ghq2:[.79,.31]},EP2ARW),
 bed:{plaza:[.76,.40],camp:[.5,.43],south:[.5,.03],west:[.93,.5],east:[.04,.5],north:[.5,.98],mshop:[.5,.92],ghq1:[.5,.95]}};
function ep4Obj(t,arw){const E=S.ep4;if(!E)return;E.obj=t||null;E.arw=arw||null;if(!epCur())CUT.arrow=arw||null;save();try{epHudUpd()}catch(e){}}

/* ---------- SCENE 01 : 새로운 목적지 (EP.03 직후) ---------- */
async function ep4s01(){S.ep4={st:'00',wait:1,d0:S.day};save();e4Cut();
 await epSay(I4('300년 넘게 살아온 마법사보다 더 오래된 존재라…….'),I4('그 사람들은 대머리들이 왜 저주받았는지 알고 있을까?'));await wait(900);
 await epSay(I4('내일은 트럼프궁전에 가봐야겠다.'));cutEnd();ep4Obj('수용소 「벽난로 라운지」에서 하루 마치기',null)}
/* ---------- SCENE 02 : 편하게 가는 방법 (다음 날 아침 · 수용소) ---------- */
async function ep4s02(){const E=S.ep4;E.wait=0;E.st='01';E.away=1;E.obj=null;E.arw=null;save();e4Cut();{const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1}
 if(T2.pan!=='camp')await cutGo('camp',.745,.775,2);sqBgm('ep0calm');await cutFade(0,700);
 await cutBanner('파워업.',false,'04');await wait(300);
 await epSay(I4('오늘은 트럼프궁전에 가봐야지.'),I4('근데 굳이 지하철 타고 갈 필요가 있나?'),I4('우리 길드에 순간이동 마법을 쓸 줄 아는 사람이 있잖아.'));
 CUT.fx=[{x:T2.x,y:T2.y,t0:performance.now()}];try{SFX.play('portal')}catch(e){}await wait(1100);CUT.fx=[];
 await epSay(I4('마스터님한테 부탁해서 마법진 타고 가면 되겠다.'));await epW('님앙 좋은생각임!!','마스터님 찾아가보셈!!');
 E.st='02';sqBgm(undefined);cutEnd();ep4Obj('길드마스터 도야 찾아가기',SQARW.master)}
/* ---------- SCENE 03 : 부재중 ---------- */
async function ep4s03(){const E=S.ep4;e4Cut();sqBgm('');await cutWalk('me',.5,.46,{spd:.18});cutFace('me',0);T2.camX=.5;T2.camY=.36;
 await epSay(M4('마스터님?'));await wait(1200);await cutCG('assets/ep4/cg_empty.jpg?v=1');await wait(700);await epSay(M4('……어디 가셨나?'));await cutCGHide(400);
 E.st='03';cutEnd();sqBgm(undefined);ep4Obj('도야의 책상 위 쪽지 확인하기',{ghq3:[.5,.40]})}
async function ep4s04(){const E=S.ep4;e4Cut();sqBgm('');cutFace('me',0);T2.camX=.5;T2.camY=.36;
 try{SFX.play('ui')}catch(e){}await cutCG('assets/ep4/cg_desk.jpg?v=1');await wait(900);try{SFX.play('open')}catch(e){}await cutCG('assets/ep4/cg_note.jpg?v=1',{ms:500});await wait(window.EP0AUTO?400:2200);
 await epSay(I4('존나 쓸모없네.'));await epW('님앙.. 마스터님 메타몽 팝업 가신듯..');await epSay(M4('나도 읽을 줄 알아.'),I4('그냥 지하철 타고 가야겠다.'));await cutCGHide(400);
 E.note=1;E.st='04';save();
 /* SCENE 04 : 출근보다 힘든 이동 */
 await epSay(M4('워치야, 트럼프궁전까지 얼마나 걸려?'));await ep4Route();await epW('님앙!! 지하철 타고 2시간 30분 걸림!!');
 await epSay(M4('…….'),M4('왕복 다섯 시간이잖아.'));await cutCG('assets/ep4/cg_empty.jpg?v=1',{ms:400});await wait(800);await epSay(I4('진짜 존나 쓸모없네.'));await cutCGHide(400);
 await epW('님앙 늦기전에 출발하셈!!','ㄱㄱ!!');
 E.st='05';cutEnd();sqBgm(undefined);ep4Obj('지하철을 이용하여 트럼프카드 궁전 방문하기',E4ARW.sub)}
/* 춘식이워치 경로 검색 화면 */
function ep4Route(){return new Promise(res=>{const d=cutOv('e4route');d.innerHTML=`<div class="rt"><img src="assets/ep0/watch_face.png?v=2" alt=""><b>경로 검색 중<i>…</i></b><div class="ln"><span class="a">모험가길드</span><em><u></u></em><span class="b">트럼프카드 궁전</span></div></div>`;let n=0;const iv=setInterval(()=>{try{SFX.play('ep0tick')}catch(e){}if(++n>=4)clearInterval(iv)},380);
 setTimeout(()=>{try{SFX.play('ep0ping')}catch(e){}d.querySelector('b').innerHTML='🚇 편도 <strong>2시간 30분</strong>';d.classList.add('ok')},1800);setTimeout(()=>{d.classList.add('out');setTimeout(()=>{d.remove();res()},350)},3300)})}
/* 빈 책상 위 쪽지 + 마스터실 핫스팟 */
{const _x=t2DrawEx;t2DrawEx=(x,r,t,P)=>{_x(x,r,t,P);if(T2.pan!=='ghq3'||!doyaAway())return;const w=r.w*.021,h=w*.72,px=r.ox+.478*r.w,py=r.oy+.272*r.h,E=S.ep4;x.save();
 if(E.st==='03'){const a=.45+.3*Math.sin(t/260),g=x.createRadialGradient(px,py,0,px,py,w*1.7);g.addColorStop(0,`rgba(255,240,170,${a})`);g.addColorStop(1,'rgba(255,240,170,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,w*1.7,0,7);x.fill()}
 x.translate(px,py);x.rotate(-.12);x.fillStyle='rgba(30,10,40,.45)';x.fillRect(-w/2+1.5,-h/2+2,w,h);x.fillStyle='#fff3dc';x.fillRect(-w/2,-h/2,w,h);x.strokeStyle='#8a5a3a';x.lineWidth=Math.max(1,w*.05);x.strokeRect(-w/2,-h/2,w,h);x.strokeStyle='#5a3a4a';x.lineWidth=Math.max(1,w*.045);for(const [a,b,c] of [[-.32,-.15,.3],[-.32,.1,.05]]){x.beginPath();x.moveTo(a*w,b*h);x.lineTo(c*w,b*h);x.stroke()}x.fillStyle='#e49adf';x.beginPath();x.arc(w*.28,h*.2,w*.1,0,7);x.fill();x.restore()}}
{const _h=t2H;t2H=P=>{const L=_h(P);if(P!==T2P.ghq3||!doyaAway())return L;const o=S.ep4.st==='03'||!S.ep4.note?{id:'ep4note',n:'책상 위의 쪽지 · 읽기',r:[.39,.15,.62,.37],door:[.50,.46]}:null;return L.map(h=>h.id==='gmaster'?(o||Object.assign({},h,{n:'길드마스터실 · 세금'})):h)}}
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='ep4note'){if(S.ep4&&S.ep4.st==='03')sqRun(ep4s04);return true}return _i(o)}}

/* ---------- SCENE 05 : 궁전 도착 (최초 1회) ---------- */
{const _dl=dselList;dselList=()=>{const L=_dl();if(S.ep4&&!S.ep4.done&&['05','06'].includes(S.ep4.st)){const c=L.find(x=>x.a==='castle');if(c)c.hl=1}return L}}
{const _s=startCastle;startCastle=function(){const r=_s.apply(this,arguments);try{const E=S.ep4;if(D&&D.th==='castle'&&E&&!E.done&&E.st==='05'&&!E.arrived){D.dlgLock=true;sqRun(ep4s05)}}catch(e){console.error(e)}return r}}
async function ep4s05(){const E=S.ep4,W=D,ok=()=>D===W;cutBars(1);sqBgm('');{const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1}
 await wait(2400);const cap=cutOv('cutcap');cap.textContent='2시간 30분 후……';await wait(2300);cap.remove();if(!ok())return ep4Clean();
 await cutCG('assets/ep4/cg_palace.jpg?v=1',{ms:10});sqBgm('castle');await cutFade(0,900);await wait(700);
 await epSay(M4('아…… 집에 가고 싶다.'));await epW('님앙!! 트럼프카드 궁전 도착함!!','이제 던전 돌면 됨!!');
 await epSay(M4('나 아직 아무것도 안 했는데 벌써 힘들어.'),I4('이래서 순간이동으로 오려고 했던 건데…….'));await epW('님앙 화이팅임!!');
 try{SFX.play('ep0sigh')}catch(e){}await cutCGHide(700);E.arrived=1;E.st='06';ep4Obj('트럼프카드 궁전 클리어하기',E4ARW.sub);ep4Clean();if(ok())D.dlgLock=false}
const e4Cine=on=>{cutBars(on);document.body.classList.toggle('e4cine',!!on)}; // 던전 안 컷신: 전투 UI를 잠깐 숨김
function ep4Clean(){e4Cine(0);sqBgm(undefined);const f=$('#cutfade');if(f){f.style.transition='opacity 300ms';f.style.opacity=0}for(const s of ['#cutcap','#cutcg'])$(s)&&$(s).remove()}

/* ---------- 머쉬 분신 (스토리 전용 보스) ---------- */
EN.mushc={...EN.slime,n:'머쉬',hp:EN.slime.hp*11,atk:Math.round(EN.slime.atk*1.9),def:EN.slime.def*2,xp:0,gd:[0,0],boss:1,grid:null,src:'assets/mush/face1.png?v=10',full:'assets/mush/face1.png?v=10'};
BINFO.mush={t:'신의 사도',c:'#d8a0ff',min:[],pats:[]};
/* 분신전 수치: 나중에 본체 보스를 만들 때는 이 표를 복사해 더 세게 쓰면 돼요 (m: 피해 배율 · cap: 한 번에 깎는 최대 체력 비율) */
const MUSHC={rest:3,cap:.16,pats:['bolt','circle','petal','blink','burst'],bolt:{m:.9,r:7},circle:{m:1},petal:{m:.75,r:4},burst:{m:.95,r:2},shot:{m:.5,r:6}};
function ep4Inv(x,cx,cy,T){const k=D.inv4;if(!k)return;x.save();x.globalCompositeOperation='difference';x.fillStyle='#fff';x.fillRect(3*T,3*T,MG().W*T,MG().H*T);x.globalCompositeOperation='source-over';x.fillStyle='rgba(40,0,70,.28)';x.fillRect(cx*T-4,cy*T-4,(VW+1)*32,(VH+1)*32);x.restore()}
const mfxAdd=o=>{if(D)(D.mfx=D.mfx||[]).push(Object.assign({at:performance.now(),dur:600},o))};
function mushDraw(x,m,T){const E=EPA.mush,im=GIMG(E.im),now=performance.now(),[vx,vy]=m.side?vpos(m):[m.x,m.y],px=vx*T+16,py=vy*T+T-3,H_=T*1.62,k=H_/E.ref;if(m.vis===0)return;
 x.save();x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(px,py,T*.42,T*.13,0,0,7);x.fill();x.globalCompositeOperation='lighter';
 {const a=.3+.08*Math.sin(now/280),g=x.createRadialGradient(px,py-H_*.5,0,px,py-H_*.5,H_*.95);g.addColorStop(0,`rgba(170,80,255,${a})`);g.addColorStop(1,'rgba(90,20,180,0)');x.fillStyle=g;x.beginPath();x.arc(px,py-H_*.5,H_*.95,0,7);x.fill()}x.globalCompositeOperation='source-over';
 for(let j=0;j<7;j++){const ph=((now/2600)+j/7)%1,a=j*2.3+now/1500,qx=px+Math.cos(a)*T*(.5+.25*Math.sin(j)),qy=py-ph*H_*1.2;x.save();x.globalAlpha=Math.sin(ph*Math.PI)*.9;x.translate(qx,qy);x.rotate(a*1.7);x.fillStyle=j%2?'#e0a8ff':'#c070f8';x.beginPath();x.ellipse(0,0,2.6,1.3,0,0,7);x.fill();x.restore()}
 const at=m.atkAt&&now-m.atkAt<780?now-m.atkAt:-1,fr=at>=0?E.F.cast:(E.F[m.an]||E.F.idle),ms=m.ms||(m.an==='idle'?220:150),n=fr.length;let i=at>=0?Math.min(n-1,Math.floor(at/130)):Math.floor((now-(m.t0||0))/ms);if(at<0)i=m.once?Math.min(i,n-1):i%n;if(m.rev&&at<0)i=n-1-i;
 if(im.complete&&im.naturalWidth){x.save();x.imageSmoothingEnabled=true;if(m.alpha!=null)x.globalAlpha=m.alpha;if(m.hitAt&&now-m.hitAt<240&&Math.floor(now/55)%2)x.globalAlpha=.5;const sh=m.hitAt&&now-m.hitAt<200?Math.sin(now/18)*1.6:0;x.translate(px+sh,py+Math.sin(now/520)*1.2);x.drawImage(im,fr[i]*E.cw,0,E.cw,E.ch,-E.cw*k/2,-(E.ch-E.foot)*k,E.cw*k,E.ch*k);x.restore()}
 if(m.leak)for(let j=0;j<22*m.leak;j++){const ph=((now/1100)+j*.137)%1,a=j*2.39,qx=px+Math.cos(a)*T*(.18+ph*.9),qy=py-H_*(.15+((j*.29)%1)*.75)-ph*T*.9;x.save();x.globalCompositeOperation='lighter';x.fillStyle=`rgba(${j%3?205:255},${j%3?120:210},255,${(1-ph)*.9})`;x.beginPath();x.arc(qx,qy,2.3*(1-ph)+.5,0,7);x.fill();x.restore()}
 x.restore()}
{const _d=drawUnit;drawUnit=function(x,u,T){if(u.type==='mushc')return mushDraw(x,u,T);return _d.apply(this,arguments)}}
/* 마법진(바닥) · 투사체 · 꽃잎 · 폭발 */
{const _o=dOverlay;dOverlay=(x,T,now)=>{_o(x,T,now);const im=GIMG('assets/emo/magic.png?v=1'),circ=(px,py,R_,a,rot)=>{if(!im.complete||!im.naturalWidth)return;x.save();x.translate(px,py);x.scale(1,.62);x.rotate(rot);x.globalAlpha=a;x.drawImage(im,-R_,-R_,R_*2,R_*2);x.restore()};
 if(D.warn&&D.warn.c4)for(const [X,Y] of D.warn.c4)circ(X*T+16,Y*T+18,T*1.75,.75+.2*Math.sin(now/130),now/700);
 for(const f of D.mfx||[])if(f.t==='circ'){const e=now-f.at;if(e<0||e>f.dur)continue;circ(f.x,f.y,f.r*Math.min(1,e/450),Math.min(1,(f.dur-e)/400),e/600)}}}
{const _d=drawFx;drawFx=(x,T)=>{_d(x,T);if(!D||!D.mfx||!D.mfx.length)return;const now=performance.now();D.mfx=D.mfx.filter(f=>now-f.at<f.dur);
 for(const f of D.mfx){const e=now-f.at,k=e/f.dur;if(e<0)continue;x.save();x.imageSmoothingEnabled=true;
  if(f.t==='orb'){const qx=f.x0+(f.x1-f.x0)*k,qy=f.y0+(f.y1-f.y0)*k;x.globalCompositeOperation='lighter';for(let j=0;j<6;j++){const q=Math.max(0,k-j*.05),ax=f.x0+(f.x1-f.x0)*q,ay=f.y0+(f.y1-f.y0)*q,R_=T*(f.s||.5)*(1-j*.13);const g=x.createRadialGradient(ax,ay,0,ax,ay,R_);g.addColorStop(0,j?'rgba(190,90,255,.5)':'rgba(255,240,255,1)');g.addColorStop(.4,'rgba(180,80,255,.6)');g.addColorStop(1,'rgba(90,10,180,0)');x.fillStyle=g;x.beginPath();x.arc(ax,ay,R_,0,7);x.fill()}void qx;void qy}
  else if(f.t==='petal'){const E_=1-(1-k)**2,qx=f.x0+(f.x1-f.x0)*E_+Math.sin(k*6+f.p)*5,qy=f.y0+(f.y1-f.y0)*E_+Math.cos(k*5+f.p)*4;x.globalAlpha=k>.75?(1-k)/.25:1;x.translate(qx,qy);x.rotate(f.p+k*9);x.fillStyle=f.c;x.strokeStyle='#7a2ab0';x.lineWidth=.7;x.beginPath();x.moveTo(-5,0);x.quadraticCurveTo(0,-4.5,5,0);x.quadraticCurveTo(0,3,-5,0);x.fill();x.stroke()}
  else if(f.t==='burst'){const im=BFXI('burst_p'),m=BFXM.burst_p;if(im.complete&&im.naturalWidth){const [W,H,n]=m,fi=Math.min(n-1,Math.floor(k*n)),w=T*(f.s||3);x.drawImage(im,fi*W,0,W,H,f.x-w/2,f.y-w/2,w,w*H/W)}}
  x.restore()}}}
const mPet=(x0,y0,x1,y1,n=1)=>{for(let i=0;i<n;i++)mfxAdd({t:'petal',x0,y0,x1:x1+(Math.random()-.5)*22,y1:y1+(Math.random()-.5)*18,p:Math.random()*6.3,c:['#e8b8ff','#cf86ff','#ffd0f4'][i%3],dur:520+Math.random()*380})};
/* 한 번에 너무 크게 다치지 않게 배율을 눌러 준다 (직전에 보스전을 치른 상태이므로) */
function mushHit(u,a,m){const mx=a.maxhp*MUSHC.cap,c0=u.crit;u.crit=0;const mm=Math.min(m,(mx/1.1+a.def*.6)/Math.max(1,u.atk));hit(u,a,mm);u.crit=c0}
function mushStart(u,k,A){const t=A[0],ux=u.x,uy=u.y,dx=t.x-ux,dy=t.y-uy,[ex,ey]=Math.abs(dx)>=Math.abs(dy)?[Math.sign(dx)||1,0]:[0,Math.sign(dy)||1];const T_=[],add=(X,Y)=>{if(dWalk(X,Y)&&!(X===ux&&Y===uy)&&!T_.some(([p,q])=>p===X&&q===Y))T_.push([X,Y])};let c4=null,msg='';
 u.face=D4.findIndex(o=>o[0]===ex&&o[1]===ey);
 if(k==='blink'){const far=[];for(let a=-5;a<=5;a++)for(let b=-4;b<=4;b++){const X=t.x+a,Y=t.y+b,d=Math.max(Math.abs(a),Math.abs(b));if(d>=2&&d<=4&&dWalk(X,Y)&&!occAt(X,Y))far.push([X,Y])}const q=far.length?pick(far):null;if(!q)return mushStart(u,'bolt',A);
  const [a0,b0]=C32(u);mfxAdd({t:'burst',x:a0,y:b0,s:2.4,dur:520});mPet(a0,b0,a0,b0-30,10);u.x=q[0];u.y=q[1];u.ax=null;const [a1,b1]=C32(u);mfxAdd({t:'circ',x:a1,y:b1+4,r:T32*1.1,dur:900});mfxAdd({t:'burst',x:a1,y:b1,s:2.4,dur:620});mPet(a1,b1-20,a1,b1+8,10);try{SFX.play('portal')}catch(e){}dlog('머쉬가 꽃잎 속으로 사라졌다가 다른 곳에 나타났어요','bad');u.cdn=2;return}
 if(k==='bolt'){let X=ux,Y=uy;for(let i=0;i<MUSHC.bolt.r;i++){X+=ex;Y+=ey;if(!dWalk(X,Y))break;add(X,Y)}msg='보랏빛 마력이 한 줄로 모여요! 다음 차례에 붉은 줄로 투사체가 날아가요'}
 if(k==='circle'){c4=[];for(const a of A.slice(0,A.length>2?2:1)){c4.push([a.x,a.y]);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)add(a.x+i,a.y+j)}msg='바닥에 마법진이 떠올라요! 다음 차례에 마법진이 폭발해요'}
 if(k==='petal'){for(let d=1;d<=MUSHC.petal.r;d++){const w=Math.floor(d/2);for(let s=-w;s<=w;s++)add(ux+ex*d+(ey?s:0),uy+ey*d+(ex?s:0))}msg='꽃잎이 소용돌이쳐요! 다음 차례에 부채꼴로 흩날려요'}
 if(k==='burst'){const r=MUSHC.burst.r;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(Math.abs(a)+Math.abs(b)<=r)add(ux+a,uy+b);c4=[[ux,uy]];msg='머쉬 주변의 마력이 부풀어 올라요! 다음 차례에 폭발해요 · 떨어지세요'}
 if(T_.length<2){if(k!=='burst')return mushStart(u,'burst',A);return}
 D.warn={u:u.id,k:'mush',pk:k,t:T_,c4};u.atkAt=performance.now();u.cdn=MUSHC.rest+1;try{SFX.play('warn')}catch(e){}dlog(msg+' · 3번 때리면(궁극기는 한 방) 끊을 수 있어요','red')}
const T32=32;
function mushFire(u){const W=D.warn;D.warn=null;const P_=MUSHC[W.pk],[sx,sy]=C32(u),inW=a=>W.t.some(([x,y])=>x===a.x&&y===a.y);let n=0;u.atkAt=performance.now();
 withB(u,30,0,2,()=>{log(`머쉬: ${{bolt:'마력 투사체',circle:'마법진 폭발',petal:'꽃잎 난무',burst:'마력 폭발'}[W.pk]}!`);for(const a of foes(u))if(inW(a)){mushHit(u,a,P_.m);n++}});dflash(W.t,'#b06aff');
 if(W.pk==='bolt'){const [X,Y]=W.t[W.t.length-1];mfxAdd({t:'orb',x0:sx,y0:sy-20,x1:X*32+16,y1:Y*32+12,s:.85,dur:420});setTimeout(()=>D&&mfxAdd({t:'burst',x:X*32+16,y:Y*32+12,s:2.2,dur:450}),400);try{SFX.play('bolt')}catch(e){}}
 if(W.pk==='petal'){for(const [X,Y] of W.t)mPet(sx,sy-16,X*32+16,Y*32+12,3);try{SFX.play('slash')}catch(e){}}
 if(W.pk==='circle'||W.pk==='burst'){for(const [X,Y] of W.c4){mfxAdd({t:'burst',x:X*32+16,y:Y*32+8,s:4.6,dur:620});mPet(X*32+16,Y*32+10,X*32+16,Y*32-20,10)}try{SFX.play('boom')}catch(e){}D.shake={at:performance.now(),amp:5}}
 if(!n)dlog('모두 피했어요!','ok')}
function mushAI(u){if(u.fin||D.dlgLock)return;if(u.down>0){u.down--;dpop(u.id,'그로기','crit');if(!u.down){u.brk=u.brkMax;dlog('머쉬가 옷자락을 가다듬고 다시 일어났어요','bad')}return}
 if(D.warn&&D.warn.u===u.id)return mushFire(u);const A=onMap('a').filter(a=>a.hp>0).sort((a,b)=>cheb(a,u)-cheb(b,u));if(!A.length)return;
 u.cdn=(u.cdn==null?2:u.cdn)-1;if(u.cdn<=0){const L=MUSHC.pats;return mushStart(u,L[(u.pi++)%L.length],A)}
 if(D.turn%2===0&&cheb(A[0],u)<=MUSHC.shot.r){const a=A[0],[x0,y0]=C32(u),[x1,y1]=C32(a);faceTo(u,a);u.atkAt=performance.now();mfxAdd({t:'orb',x0,y0:y0-18,x1,y1,s:.5,dur:260});try{SFX.play('bolt')}catch(e){}withB(u,30,0,2,()=>{log('머쉬 → '+a.name+' 마력탄');mushHit(u,a,MUSHC.shot.m)})}}
{const _e=eAI;eAI=u=>u.type==='mushc'?mushAI(u):_e(u)}
/* 분신의 체력이 0이 되면 보통 보스처럼 쓰러지지 않고 정체 공개로 (처치 수·골드·드랍 없음) */
{const _r=reap;reap=function(){try{if(D&&D.units)for(const u of D.units)if(u.type==='mushc'&&u.on&&u.hp<=0&&!u.fin){u.fin=1;u.on=false;u.hp=1;D.warn=null;D.curse=null;D.hz=[];D.dlgLock=true;D.mush={x:u.x,y:u.y,an:'idle',t0:performance.now(),ms:220};D.units=D.units.filter(z=>z!==u);const W=D;S.ep4.clone=1;S.ep4.cloneAt=S.day;S.ep4.st='11';save();setTimeout(()=>{if(D===W)sqRun(()=>ep4s10(W))},350)}}catch(e){console.error(e)}return _r.apply(this,arguments)}}

/* ---------- SCENE 07~09 : 뒤틀린 세계 → 신의 사도 → 전투 ---------- */
let E4U=null;
{const _c=castleClear;castleClear=function(u,q){const E=S.ep4;if(!(E&&!E.done&&E.st==='06'&&E.arrived&&!E.clone&&D&&D.th==='castle'))return _c(u,q);D.dlgLock=true;E.boss=1;save();E4U=u;const W=D;setTimeout(()=>{if(D===W)sqRun(()=>ep4s07(W))},900)}}
async function ep4s07(W){const E=S.ep4,ok=()=>D===W,again=!!E.met;if(!ok())return;for(const u of W.units)if(u.side==='e')u.on=false;W.units=W.units.filter(u=>u.side==='a');W.warn=null;W.curse=null;W.hz=[];e4Cine(1);sqBgm('');
 await cutCG('assets/ep4/cg_bossdown.jpg?v=1',{ms:500});try{SFX.play('die')}catch(e){}await wait(again?700:1500);
 if(!again)await epSay(M4('……?'),M4('왜 클리어 화면이 안 나오지?'));await cutCGHide(400);await wait(350);
 /* 색반전: 짧게 깜빡인 뒤 고정 */
 for(const [v,ms] of [[1,90],[0,130],[1,70],[0,220],[1,0]]){if(!ok())return ep4Clean();W.inv4=v;try{SFX.play(v?'brk':'nd')}catch(e){}if(ms)await wait(ms)}
 try{SFX.play('heavy');SFX.play('poison')}catch(e){}W.shake={at:performance.now(),amp:9};sqFlash(450,'#d8ffe8');await wait(900);sqBgm('cave');
 if(!again){await epW('님앙.. 뭔가 이상함..','이거 원래 이러는거 아님..');await epSay(M4('이번엔 또 뭐야…….'))}if(!ok())return ep4Clean();
 /* 머쉬 등장 : 소멸 동작을 거꾸로 */
 const L=W.lead,q=[[3,-1],[-3,-1],[3,0],[-3,0],[0,-2],[2,-2],[-2,-2],[0,-3]].map(([a,b])=>[L.x+a,L.y+b]).find(([X,Y])=>dWalk(X,Y)&&!occAt(X,Y))||freeNear(L.x,L.y-2,4)||[L.x,L.y-1],cx=q[0]*32+16,cy=q[1]*32+24;
 W.mfx=[];mfxAdd({t:'circ',x:cx,y:cy,r:32*2.1,dur:4200});try{SFX.play('portal')}catch(e){}await wait(900);
 for(let i=0;i<26;i++){const a=i*.62;mfxAdd({t:'petal',x0:cx+Math.cos(a)*110,y0:cy-30+Math.sin(a)*70,x1:cx,y1:cy-26,p:a,c:i%2?'#e8b8ff':'#cf86ff',dur:700+i*38})}
 const vn=EPA.mush.F.vanish.length;W.mush={x:q[0],y:q[1],an:'vanish',rev:1,once:1,t0:performance.now(),ms:210};try{SFX.play('genesis')}catch(e){}await wait(vn*210+150);if(!ok())return ep4Clean();
 Object.assign(W.mush,{an:'idle',rev:0,once:0,ms:220,t0:performance.now()});
 const pose=(an,ms,once)=>{if(W.mush)Object.assign(W.mush,{an,ms,once:once?1:0,t0:performance.now()})};
 if(!again){await epSay(M4('……당신은.'));await wait(600);
  /* SCENE 08 */
  pose('bow',230,1);await wait(1500);await epSay(MU('다시 뵙는군요.',1),MU('전해 드린 경고장은 잘 전달하셨나요?',1),M4('네. 마스터님께 전달했습니다.'),MU('어떤 답변을 주시던가요?',1),M4('세금만 잘 내면 된다고 하시던데요.'));pose('stand',220);sqBgm('');await wait(1600);
  await epSay(MU('……그렇군요.',2),MU('신의 자비를 가볍게 여기시는 모양이네요.',2));sqBgm('cave');pose('cast',220,1);mfxAdd({t:'circ',x:cx,y:cy,r:32*1.6,dur:9000});mfxAdd({t:'circ',x:cx-64,y:cy-20,r:30,dur:9000});mfxAdd({t:'circ',x:cx+64,y:cy-20,r:30,dur:9000});try{SFX.play('buff')}catch(e){}await wait(900);
  await cutCG('assets/ep4/cg_mush.jpg?v=1',{ms:500});await wait(500);await epSay(MU('경고를 받고도 그들을 보호하겠다는 것이 귀 길드의 뜻이라면…….',2),MU('그에 걸맞은 힘을 가지고 계신지 확인할 필요가 있겠군요.',2),M4('잠깐만요. 설마 지금 싸우자는 건가요?'),MU('그리 긴장하지 않으셔도 됩니다.',1),MU('잠시 확인하는 것뿐이니까요.',1));
  await epW('님앙!! 전투준비하셈!!','마력반응 감지됨!!');await epSay(M4('아니, 방금 보스 잡았잖아!'),M4('지하철도 두 시간 반이나 타고 왔다고!'));await cutCGHide(300)}
 E.met=1;save();if(!ok())return ep4Clean();mfxAdd({t:'circ',x:cx,y:cy,r:32*3.6,dur:1600});try{SFX.play('genesis')}catch(e){}W.shake={at:performance.now(),amp:7};await wait(900);await cutFade(1,350);
 /* SCENE 09 : 분신전 */
 W.mush=null;W.mfx=[];const o=occAt(q[0],q[1])?freeNear(q[0],q[1],3)||q:q,u=mkFoe('mushc',o[0],o[1],true);Object.assign(u,{one:1,bz:'mush',brkMax:100,brk:100,down:0,phase:9,guard:0,pcd:0,pi:0,intro:1,aware:true,still:true,cdn:3,an:'idle',ms:220,t0:performance.now()});W.units.push(u);W.bfx={at:performance.now(),uid:u.id};try{SFX.play('roar')}catch(e){}sqBgm('boss');await cutFade(0,350);await wait(2000);
 e4Cine(0);await epSay(MU('어디 한번 보여주시겠어요?',1),MU('그들을 지켜줄 만한 힘이 있는지 말이에요.',1));sqBgm(undefined);if(ok()){W.dlgLock=false;hud()}}
/* ---------- SCENE 10~11 : 분신의 정체 → 보상 ---------- */
async function ep4s10(W){const E=S.ep4,ok=()=>D===W;e4Cine(1);sqBgm('');for(let i=0;i<60&&$('#dlg');i++)await wait(100);const m=W.mush;m.leak=.5;try{SFX.play('brk')}catch(e){}await wait(1000);
 await epSay(M4('……이긴 건가?'));await epW('님앙.. 이상함..','마력반응이 사라지고있음..');m.leak=.8;m.alpha=.85;await wait(500);
 await epSay(MU('이 정도면 충분하겠군요.',1),M4('뭐라고요?'),MU('설마 제가 직접 이곳까지 찾아왔다고 생각하셨나요?',1));m.leak=1.3;m.alpha=.72;try{SFX.play('buff')}catch(e){}await wait(700);
 await epSay(MU('지금 여러분이 상대하신 것은 제 마력으로 만들어낸 작은 분신에 불과합니다.',3),MU('그럼에도 꽤 흥미로운 힘을 보여주셨군요.',3),M4('……분신이라고?'),MU('부디 다음에 만날 때까지 현명한 선택을 하시길 바랍니다.',1),MU('신의 자비가 영원히 계속되지는 않을 테니까요.',2));
 Object.assign(m,{an:'bow',ms:240,once:1,t0:performance.now()});await wait(1700);const px=m.x*32+16,py=m.y*32+10;mfxAdd({t:'circ',x:px,y:py+10,r:32*1.8,dur:2600});Object.assign(m,{an:'vanish',ms:230,once:1,alpha:null,leak:2,t0:performance.now()});try{SFX.play('genesis')}catch(e){}await wait(900);
 for(let i=0;i<34;i++){const a=i*.55;mfxAdd({t:'petal',x0:px,y0:py-22,x1:px+Math.cos(a)*130,y1:py-22+Math.sin(a)*90,p:a,c:['#e8b8ff','#cf86ff','#ffd0f4'][i%3],dur:900+Math.random()*700})}await wait(750);W.mush=null;await wait(900);
 sqFlash(700,'#ffffff');try{SFX.play('portal')}catch(e){}W.inv4=0;W.mfx=[];await wait(1500);
 E.reveal=1;save();await epW('님앙.. 분신이었음..','진짜 머쉬는 얼마나 강한거임..?');await epSay(I4('지하철 두 시간 반 타고 와서 보스까지 두 번 잡았는데…….'),I4('그중 하나는 가짜였다고?'));try{SFX.play('ep0sigh')}catch(e){}await wait(500);
 E.st='13';E.obj='마을로 복귀하기';E.arw=null;await sqCommit(sv=>sv.ep4&&sv.ep4.clone);ep4Clean();if(!ok())return;
 E.rewarded=1;W.dlgLock=false;castleClear(E4U||{},true)}

/* ---------- SCENE 12 : 돌아온 길드마스터 ---------- */
async function ep4s12(){const E=S.ep4;e4Cut();E.st='14';E.home=1;save();{const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1}
 const P=T2P.plaza,q=cutSnap(P,.5,.62);await cutGo('plaza',q[0],.80,0);const dk=uqActor('doya');cutAct('dy4',dk,q[0],q[1],'idle',{ms:240});await cutFade(0,800);await cutWalk('me',q[0],q[1]+.085,{spd:.11});cutFace('me',0);cutEmo('me','sigh',1400);await wait(700);
 await cutCG('assets/ep4/cg_doya_plaza.jpg?v=1');await wait(900);await epSay(DY('춘식아, 오늘 나 찾아오지 않았어?'),M4('찾아가긴 했죠…….'),I4('누구 때문에 오늘 지하철만 다섯 시간을 탔는데.'));await cutCGHide(400);
 await epSay(DY('무슨 일로 찾아왔는데?'),M4('트럼프카드 궁전에 가려고 했거든요.'),M4('마스터님한테 순간이동 좀 부탁드리려고 했는데 안 계시더라고요.'),DY('아, 메타몽 팝업 갔다 왔어.'),M4('……네. 쪽지 봤어요.'));cutEmo('me','sigh',1500);await wait(1100);
 await epSay(M4('그래서 그냥 지하철 타고 갔다 왔는데, 거기서 그 여자를 또 만났어요.'));cutEmo('dy4','e:q',1400);await epSay(DY('그 여자?'),M4('저번에 정상화 경고장 전달했던 사람이요. 머쉬라고 했던.'));
 /* 회상 */
 await cutCG('assets/ep4/cg_bossdown.jpg?v=1',{cls:'fb',ms:450});await wait(900);await cutCG('assets/castle/f6.png?v=1',{cls:'fb e4inv',ms:350});await epSay(M4('보스를 잡았더니 갑자기 주변 색깔이 이상하게 변하면서 나타나더라고요.'));
 await cutCG('assets/ep4/cg_mush.jpg?v=1',{cls:'fb',ms:450});await epSay(M4('경고장은 잘 전달했냐고 물어보길래 마스터님이 하셨던 말씀 그대로 전해 드렸어요.'),M4('그러더니 저희가 대머리들을 지켜줄 만한 힘이 있는지 확인하겠다면서 공격했어요.'));await cutCGHide(450);
 await epSay(M4('어떻게든 쓰러뜨리긴 했는데, 그것도 본인이 아니라 마법으로 만든 분신이었대요.'),M4('다음에 만날 때까지 현명한 선택을 하라는 말도 남겼고요.'));await wait(700);E.told=1;E.st='15';save();await ep4s13()}
/* 장면 중간에 다시 들어온 경우: 광장에 두 사람을 세워 둔다 */
async function ep4Set(){e4Cut();const q=cutSnap(T2P.plaza,.5,.62);await cutGo('plaza',q[0],q[1]+.085,0);cutAct('dy4',uqActor('doya'),q[0],q[1],'idle',{ms:240});await wait(300)}
/* ---------- SCENE 13 : 길드마스터의 마법 (실제 4성 상승) ---------- */
function ep4Up(){const E=S.ep4,m=heroM();if(!E||E.up)return m;if(m&&(m.gr||'R')==='R'){const h0=stats(m).hp;m.gup='E';m.gr='E';if(m.hp>0)m.hp=Math.min(stats(m).hp,m.hp+Math.max(0,stats(m).hp-h0))}E.up=1;E.st='16';save();return m}
async function ep4s13(){const E=S.ep4;sqBgm('');await epSay(DY('그렇구나..'));await wait(500);cutAnim('dy4','point',{once:true,ms:220});await cutCG('assets/ep4/cg_doya_magic.jpg?v=1',{ms:600});try{SFX.play('buff')}catch(e){}await wait(700);await epSay(M4('……?'));await cutCGHide(450);
 CUT.fx=[{x:T2.x,y:T2.y,t0:performance.now()}];try{SFX.play('portal')}catch(e){}cutShake(500);await wait(1200);await epW('님앙??','엄청난 마력반응 감지됨!!');
 ep4Up();await sqCommit(sv=>sv.ep4&&sv.ep4.up);CUT.fx=[];await ep4UpFx();cutAnim('dy4','idle',{ms:240});E.upSeen=1;save();try{render()}catch(e){}await wait(60);
 await epW('님앙!!!!','4성 됐음!!!!');cutEmo('me','exq',1500);await epSay(M4('……네?'));await ep4s14()}
/* 각성 연출: 금빛·보랏빛 마법진 → 빛기둥 → 별 세 개 옆에 네 번째 별 */
function ep4UpFx(mm,o={}){return new Promise(res=>{const m=mm||heroM()||epMe(),q=UNIQ[m.uq]||{},F5=!!o.five,NS=F5?5:4,fk=F5&&UQ5[m.uq]?m.uq+'5':UQ4[m.uq]?m.uq+'4':m.uq,d=cutOv('e4up');if(F5)d.classList.add('five');d.innerHTML=`<canvas></canvas><div class="pn"><img class="fu" src="assets/u/${fk}_full.png${FV[fk]||''}" alt=""><div class="tx"><div class="ss">${Array.from({length:NS},(_,i)=>`<img class="s${i===NS-1?3:i}${F5&&i===3?' s2b':''}" src="assets/tr/st4.png?v=1" alt="★">`).join('')}</div>${o.top?`<small>${esc(o.top)}</small>`:''}<b class="t1">${esc(o.t1||'캐릭터 등급 상승!')}</b><span class="t2"><i>${'★'.repeat(NS-1)}</i> → <i>${'★'.repeat(NS)}</i></span><em>${esc(q.name||m.name)}</em><button>확인</button></div></div>`;
 const c=d.querySelector('canvas'),x=c.getContext('2d'),im=GIMG('assets/emo/magic.png?v=1'),t0=performance.now();let dead=0;const PT=Array.from({length:110},()=>({a:Math.random()*6.283,r:.15+Math.random()*.85,s:Math.random(),v:.5+Math.random(),g:Math.random()<.5}));
 try{SFX.play('genesis');setTimeout(()=>SFX.play('lvup'),900);setTimeout(()=>SFX.play('boom'),1500)}catch(e){}
 const fr=()=>{if(dead)return;requestAnimationFrame(fr);const e=performance.now()-t0,W=c.width=d.clientWidth,H=c.height=d.clientHeight,px=W/2,py=H*.8,R_=Math.min(W,H)*.42*Math.min(1,e/900),al=Math.max(0,1-Math.max(0,e-2900)/900);x.clearRect(0,0,W,H);x.globalAlpha=al;
  if(im.complete&&im.naturalWidth)for(const [k,rot,f] of [[1,e/900,'sepia(1) saturate(6) hue-rotate(-12deg) brightness(1.35)'],[.66,-e/700,'none']]){x.save();x.translate(px,py);x.scale(1,.34);x.rotate(rot);x.filter=f;x.drawImage(im,-R_*k,-R_*k,R_*2*k,R_*2*k);x.restore()}
  x.save();x.globalCompositeOperation='lighter';const p=Math.max(0,Math.min(1,(e-700)/800));if(p>0){const bw=R_*(.25+.55*p);for(const [k,cc] of [[1,'150,60,255'],[.72,'255,190,70'],[.34,'255,250,225']]){const g=x.createLinearGradient(px-bw*k,0,px+bw*k,0);g.addColorStop(0,`rgba(${cc},0)`);g.addColorStop(.5,`rgba(${cc},${.75*p})`);g.addColorStop(1,`rgba(${cc},0)`);x.fillStyle=g;x.fillRect(px-bw*k,py*(1-Math.min(1,p*1.6)),bw*k*2,py*Math.min(1,p*1.6))}
   const g2=x.createRadialGradient(px,py,0,px,py,R_);g2.addColorStop(0,`rgba(255,240,200,${.8*p})`);g2.addColorStop(1,'rgba(160,80,255,0)');x.save();x.translate(px,py);x.scale(1,.34);x.translate(-px,-py);x.fillStyle=g2;x.beginPath();x.arc(px,py,R_,0,7);x.fill();x.restore()}
  for(const o of PT){const ph=(e/1800*o.v+o.s)%1,ax=px+Math.cos(o.a+e/1400)*R_*o.r,ay=py+Math.sin(o.a+e/1400)*R_*o.r*.34-ph*H*.75;x.fillStyle=o.g?`rgba(255,214,110,${1-ph})`:`rgba(200,130,255,${1-ph})`;x.beginPath();x.arc(ax,ay,Math.max(1,(3.6-ph*2.6)*Math.min(W,H)/700),0,7);x.fill()}x.restore();
  if(e>1500&&e<3100){const f=e<2000?(e-1500)/500:1-(e-2000)/1100;x.globalAlpha=Math.max(0,f);x.fillStyle='#fffaf0';x.fillRect(0,0,W,H)}x.globalAlpha=1};fr();
 setTimeout(()=>d.classList.add('p1'),2000);[0,1,2].forEach(i=>setTimeout(()=>{d.classList.add('z'+i);try{SFX.play('ui')}catch(e){}},2750+i*230));
 setTimeout(()=>{d.classList.add('z3');try{SFX.play('drop5');SFX.play('fanfare')}catch(e){}},3900);let gone=0;const go=()=>{if(gone)return;gone=1;d.classList.add('out');setTimeout(()=>{dead=1;d.remove();res()},450)};
 setTimeout(()=>{d.classList.add('rdy');d.onclick=go;if(window.EP0AUTO)setTimeout(go,900)},4700)})}
/* ---------- SCENE 14~16 ---------- */
async function ep4s14(){const E=S.ep4;E.st='17';save();sqBgm('ep0silly');await wait(500);await epSay(M4('……이게 뭐예요?'),DY('파워업.'),M4('아니, 이런 걸 할 수 있으면 진작 해주시지 그랬어요?'));sqBgm('');await epSay(DY('어제 배웠어.'));await wait(1700);await epSay(I4('……거짓말도 성의 없이 하네.'));await epW('님앙!! 아무튼 4성 됐음!!','축하함!!');cutEmo('me','gloom',1500);await wait(1100);
 /* SCENE 15 */
 await epSay(M4('……공짜는 아니죠?'),DY('당연히 아니지.'),I4('그럼 그렇지.'),I4('이번에는 또 얼마나 뜯어가려고…….'));sqBgm('book');await wait(1300);await epSay(DY('춘식이들을 지킬 힘이 필요하니까.'));await wait(1500);await epSay(M4('…….'));await wait(1500);
 sqBgm('');await epSay(DY('춘식이들이 다 죽으면 메타몽 살 돈이 부족하거든.'));await wait(1000);await epSay(M4('…….'),I4('잠깐이나마 감동받은 내가 병신이지.'));await wait(500);
 /* SCENE 16 */
 sqBgm('village');await epSay(DY('아직은 너무 약해.'),DY('좀 더 강해지고 다시 와.'),M4('얼마나요?'),DY('파티장 레벨 40 정도면 되겠네.'));try{SFX.play('event')}catch(e){}E.goal=1;E.st='18';save();
 await epW('님앙!! 새로운 목표 생김!!','파티장 캐릭터 LV.40 이상 달성하셈!!');await epSay(I4('결국 메타몽 살 돈 벌어오라는 거잖아.'));await ep4Fin()}
async function ep4Fin(){const E=S.ep4;await cutFade(1,1400);E.done=1;E.st='COMPLETE';E.doneDay=S.day;E.away=0;E.obj=null;E.arw=null;CUT.arrow=null;await sqCommit(sv=>sv.ep4&&sv.ep4.done);epClear();sqBgm(undefined);await cutBanner('파워업.',true,'04');cutEnd();try{epHudUpd();render()}catch(e){}await cutFade(0,700)}

/* ---------- EP.05 해금 조건: EP.04 완료 + 지금 파티장 LV.40 이상 (스토리는 아직 없음) ---------- */
const E5LV=40,ep5Lead=()=>byId(S.party[0]);
function ep5Sq10(){const Q=S.sq&&S.sq.SQ_010;return !!(Q&&(Q.done||Q.st==='COMPLETED'))}
const ep5Ready=()=>!!(S.ep4&&S.ep4.done&&!S.ep5&&ep5Lead()&&ep5Lead().lv>=E5LV&&ep5Sq10());
function ep5Line(){if(!(S.ep4&&S.ep4.done))return'';if(S.ep5)return S.ep5.done&&!S.ep6&&!ep6Ready()?'아직 수색이 끝나지 않았어.':'';if(ep5Lead()&&ep5Lead().lv>=E5LV)return'';return'아직은 너무 약해. 좀 더 강해지고 와.'}
function ep4Idle(){const E=S.ep4;if(!E)return'';if(E.wait)return E.obj||'';if(!E.done)return'';if(S.ep5)return ep5Idle();if(ep5Ready())return'길드 3층 마스터실에서 도야에게 말 걸기';if(ep5Lead()&&ep5Lead().lv>=E5LV)return E.hint5?'다음 에피소드 해금 조건 · 마을 사람들 이야기 들어 보기':'길드 3층 마스터실에서 도야에게 말 걸기';return`다음 에피소드 해금 조건 · 파티장 캐릭터 LV.${E5LV} 이상 달성`}
/* EP.05 스토리는 26j-ep5.js. 마스터실 도야에게 말 걸면 ep5Door()가 고른 장면(시작·이어하기·보고·힌트·EP.06 안내)을 튼다 */
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='gmaster'&&!doyaOut()&&sqFreeB()&&!(S.sq&&(S.sq.SQ_001&&['VISIT_MASTER','MASTER_DIALOGUE'].includes(S.sq.SQ_001.st)||S.sq.SQ_003&&!['COMPLETED','LOCKED','AVAILABLE'].includes(S.sq.SQ_003.st)))){const f=ep5Door();if(f){sqRun(f);return true}}return _i(o)}}

/* ---------- 발동 · 이어하기 ---------- */
function ep4Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const pan=SCREEN==='village'?T2.pan:null;
 if(!CUT.on&&pan&&S.ep4)ep3Mark('m5doya','ghq3',.5,.345,(ep5Ready()||ep6Ready()||(typeof ep6Mark==='function'&&ep6Mark())||!!(S.ep5&&!S.ep5.done&&S.ep5.st==='15'))&&!doyaOut());
 if(pan&&S.ep4&&(S.ep4.done||S.ep4.wait)){const o=ep4Idle();if(ep4Poll.o!==o){ep4Poll.o=o;try{epHudUpd()}catch(e){}}}
 if(!sqFreeB()||!pan)return;const vil=sqVil(),E=S.ep4;
 if(!E){if(S.ep3&&S.ep3.done&&!$('#cutban')&&vil)return sqRun(ep4s01);return}
 if(E.done)return;
 if(E.wait){if(S.day>E.d0&&S.phase==='morning'&&vil)return sqRun(ep4s02);return}
 if(E.obj&&!epCur()&&!CUT.arrow&&E.arw)CUT.arrow=E.arw;
 if(E.st==='01'&&vil)return sqRun(ep4s02);
 if(E.st==='02'){if(!E.obj)ep4Obj('길드마스터 도야 찾아가기',SQARW.master);if(pan==='ghq3'&&vil)return sqRun(ep4s03)}
 if(E.st==='04'){E.st='03';E.note=0;ep4Obj('도야의 책상 위 쪽지 확인하기',{ghq3:[.5,.40]})}
 if(E.st==='11'){E.st='13';save()} // 분신을 쓰러뜨린 직후에 꺼진 경우: 처치 기록은 남아 있으므로 마을 장면부터
 if(!vil)return;
 if(E.st==='13'||E.st==='14')return sqRun(ep4s12);
 if(E.st==='15')return sqRun(async()=>{await ep4Set();await ep4s13()});
 if(E.st==='16')return sqRun(async()=>{await ep4Set();if(!E.upSeen){await ep4UpFx();E.upSeen=1;save()}await epW('님앙!!!!','4성 됐음!!!!');await epSay(M4('……네?'));await ep4s14()});
 if(E.st==='17')return sqRun(async()=>{await ep4Set();await ep4s14()});
 if(E.st==='18')return sqRun(async()=>{await ep4Set();await ep4Fin()})
 }catch(e){console.error('ep4Poll',e)}}
setInterval(ep4Poll,600);

