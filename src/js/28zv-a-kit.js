/* ===================== 서브퀘 #62~#71 공용 장치 (2026-12-31) =====================
   1) qdDraw(x,E,fr,tx,ty,T,o) — 던전 칸 위에 EPA 시트(cw×ch, ref=사람 키 픽셀) 한 칸을 그림. 사람 키 ≈ 26/32칸(테마 던전은 1.6배).
   2) dunPost(c) — 그 던전의 최종 보스를 쓰러뜨린 뒤, 원래 완주 처리(보상·귀환)를 미루고 보스 옆에 퀘스트 오브젝트/NPC를 세움.
      c = {id, get:()=>xxxClear, set:f=>xxxClear=f, when:()=>참이면 이번 판에 세움, obj:{E:EPA키|img:그림, fr, w, nm}, talk:async(W,o)=>{}}
      다가가면(옆 칸) talk → 끝나면 원래 완주 처리. 말을 걸기 전에 「귀환」하면 원래 완주 처리만(퀘스트 진행 없음 = 다시 탐사).
      다른 메인·서브 스토리 판(D.ep*·D.sq3·sq10·sq55·sq59)에서는 세우지 않음.
   3) dunFollow(id) — 이번 판 동안 리더 뒤를 따라오는 퀘스트 동행 NPC(전투·충돌 없음). D.qf={k,E,an,trail}. */
function qdDraw(x,E,fr,tx,ty,T,o={}){const im=GIMG(E.im);if(!im.complete||!im.naturalWidth)return;const s=(o.h||26)/E.ref*(T/32)*(D&&D.mart?1.6:1),w=E.cw*s,h=E.ch*s,cx=tx*T+T/2+(o.dx||0)*T,by=ty*T+T+1+(o.dy||0)*T;
 x.save();if(o.a!=null)x.globalAlpha=o.a;x.fillStyle='rgba(20,10,30,.3)';x.beginPath();x.ellipse(cx,by-2,w*.16,w*.05,0,0,7);x.fill();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 if(o.flip){x.translate(cx,0);x.scale(-1,1);x.translate(-cx,0)}x.drawImage(im,fr*E.cw,0,E.cw,E.ch,cx-w/2,by-(E.ch-(E.foot||6))*s+(o.bob||0),w,h);x.restore();return{cx,top:by-E.ref*s,s}}
function qdMark(x,cx,top,T,t){const y=top-T*.32+Math.sin(t/260)*2;x.save();x.font=`900 ${Math.round(T*.7)}px GameKR,sans-serif`;x.textAlign='center';x.lineWidth=4;x.strokeStyle='#3a2200';x.strokeText('!',cx,y);x.fillStyle='#ffd84a';x.fillText('!',cx,y);x.restore()}
function qdGlow(x,cx,top,s,t){const g=GIMG('assets/sq/sq63/glow'+[0,1,2,1][Math.floor(t/150)%4]+'.png?v=1');if(!g.complete||!g.naturalWidth)return;const w=70*s;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.6+.4*Math.abs(Math.sin(t/200));x.drawImage(g,cx-w/2,top+10*s-w/2,w,w);x.restore()}
const QPOST=[];
function dunPost(c){QPOST.push(c);const _c=c.get();c.set(function(u){try{if(D&&(!D.qpost||D.qpost.done)&&c.when()&&!Object.keys(D).some(k=>/^(ep\d+|sq3|sq10|sq55|sq59)$/.test(k)&&D[k])){
   const W=D,p=freeNear(u.x+2,u.y,4)||freeNear(u.x,u.y+2,4)||freeNear(W.lead.x+1,W.lead.y,3);if(p){const o={x:p[0],y:p[1],open:true,qp:c.id,at:performance.now(),g0:W.g[p[1]][p[0]]};W.g[p[1]][p[0]]=4;W.ch.push(o);
    W.qpost={c,o,u,args:[...arguments],orig:_c,done:0};try{SFX.play('event')}catch(e){}dlog(c.obj.log||'보스방 한쪽에 무언가 나타났어요…','gold');return}}}catch(e){console.error('dunPost',e)}return _c.apply(this,arguments)})}
const qpFinish=W=>{const P=W&&W.qpost;if(!P||P.done)return;P.done=1;try{W.g[P.o.y][P.o.x]=P.o.g0||0;const i=W.ch.indexOf(P.o);if(i>=0&&!P.keep)W.ch.splice(i,1)}catch(e){}if(D===W)P.orig.apply(null,P.args)};
async function qpTalk(W){const P=W.qpost;if(!P||P.done||P.busy)return;P.busy=1;W.dlgLock=true;const t0=EP0.dlgTop;EP0.dlgTop=1;try{await P.c.talk(W,P.o)}catch(e){console.error('qpTalk',e)}finally{EP0.dlgTop=t0;if(D===W){W.dlgLock=false;qpFinish(W)}}}
const qpAdj=W=>{const P=W.qpost;return P&&!P.done&&W.lead&&Math.max(Math.abs(W.lead.x-P.o.x),Math.abs(W.lead.y-P.o.y))<=1};
{const _m=move;move=function(dx,dy){const W=D,P=W&&W.qpost;if(P&&!P.done&&W.lead&&!P.busy&&W.lead.x+dx===P.o.x&&W.lead.y+dy===P.o.y){sqRun(()=>qpTalk(W));return}
 const r=_m.apply(this,arguments);try{if(D===W&&qpAdj(W)&&!P.busy)setTimeout(()=>{if(D===W&&qpAdj(W)&&!W.qpost.busy&&!$('#dlg')&&!(inCombat&&inCombat()))sqRun(()=>qpTalk(W))},260)}catch(e){}return r}}
addEventListener('keydown',e=>{if((e.key==='z'||e.key==='Z')&&D&&SCREEN==='dungeon'&&qpAdj(D)&&!$('#dlg'))sqRun(()=>qpTalk(D))});
/* 말 걸기 전에 귀환하면: 원래 완주 처리(보상 + 귀환)만 */
{const _r=retreat;retreat=function(){const W=D,P=W&&W.qpost;if(P&&!P.done&&!P.busy){qpFinish(W);return}return _r.apply(this,arguments)}}
{const _d=chestDraw;chestDraw=function(x,c,T){if(c.qp){const P=D&&D.qpost;if(!P||P.o!==c)return;const t=performance.now(),O=P.c.obj,a=Math.min(1,(t-c.at)/700);
   if(O.drawFn){O.drawFn(x,c,T,t,a);return}
   if(O.E){const E=EPA[O.E],fr=c.fr!=null?c.fr:typeof O.fr==='function'?O.fr(t):O.fr||0,r=qdDraw(x,E,fr,c.x,c.y,T,{a,flip:c.flip!=null?c.flip:O.flip,h:O.h});if(r&&!P.talked)qdMark(x,r.cx,r.top,T,t);if(r&&c.glow)qdGlow(x,r.cx,r.top,r.s,t);return}
   const im=GIMG(c.img||O.img);if(im.complete&&im.naturalWidth){const w=T*(O.w||1.2)*(D.mart?1.6:1),cx=c.x*T+T/2,by=c.y*T+T+2;x.save();x.globalAlpha=a;
    if(O.glow){x.globalCompositeOperation='lighter';const G=x.createRadialGradient(cx,by-w*.4,0,cx,by-w*.4,w*.8);G.addColorStop(0,`rgba(255,215,110,${.32+.12*Math.sin(t/300)})`);G.addColorStop(1,'rgba(255,200,80,0)');x.fillStyle=G;x.fillRect(cx-w,by-w*1.3,w*2,w*1.6);x.globalCompositeOperation='source-over'}
    x.drawImage(im,cx-w/2,by-w,w,w);x.restore();if(!P.talked)qdMark(x,cx,by-w,T,t)}return}
  if(c.qf){const F=D&&D.qf;if(!F||F.o!==c)return;const t=performance.now(),E=EPA[typeof F.E==='function'?F.E(t):F.E],an=typeof F.an==='function'?F.an(t):F.an;const fr=(E.F[an]||E.F.idle||[0]);qdDraw(x,E,fr[Math.floor(t/(F.ms||180))%fr.length],c.x,c.y,T,{a:F.a,flip:F.flip,h:F.h,bob:F.shake?Math.sin(t/40)*1.2:0,dx:F.shake?Math.sin(t/33)*.02:0});return}
  return _d.apply(this,arguments)}}
const qfSpot=()=>{const L=D.lead,x=L?L.x:D.px,y=L?L.y:D.py;for(const [a,b] of [[-1,0],[1,0],[0,1],[0,-1],[-1,1],[1,1]])if(dWalk(x+a,y+b)&&!occAt(x+a,y+b))return[x+a,y+b];return[x,y]};
/* 동행 NPC: 리더가 지나간 칸을 세 칸 늦게 따라옴 */
function dunFollow(E,o={}){if(!D||!D.lead)return;const q=qfSpot();const c={x:q[0],y:q[1],open:true,qf:1};D.ch.push(c);D.qf=Object.assign({E,an:'idle',o:c,trail:[]},o);return D.qf}
{const _m=move;move=function(dx,dy){const W=D,F=W&&W.qf,p0=W&&W.lead?[W.lead.x,W.lead.y]:null;const r=_m.apply(this,arguments);try{if(D===W&&F&&W.lead&&p0&&(W.lead.x!==p0[0]||W.lead.y!==p0[1])){F.trail.push(p0);if(F.trail.length>Math.max(2,(W.party||[]).length)){const q=F.trail.shift();F.flip=q[0]>F.o.x?0:q[0]<F.o.x?1:F.flip;F.up=q[1]<F.o.y?1:q[1]>F.o.y?0:F.up;F.mv=performance.now();F.o.x=q[0];F.o.y=q[1]}}}catch(e){}return r}}
/* 층이 바뀌면 동행 NPC를 리더 옆에 다시 세움 */
{const _x=dExtra;dExtra=function(){const r=_x.apply(this,arguments);try{if(D&&D.qf){const F=D.qf;D.ch=D.ch||[];const q=qfSpot();const c={x:q[0],y:q[1],open:true,qf:1};D.ch.push(c);F.o=c;F.trail=[]}}catch(e){}return r}}
/* 공용: 장면 안 대사 얼굴 */
const QF=(n,dir)=>(t,e=0)=>({n,f:dir+'f'+e+'.png?v=1',t});
/* TEST 메뉴: 서브퀘 준비 (테스트서버 전용 단추가 부름) */
const SQTEST={};
function sqTestRun(n){const f=SQTEST[n];if(!f)return toast('준비 함수 없음');if(SCREEN!=='village'||D)return toast('마을에서 눌러 주세요');closeModal();S.rec=S.rec||{};S.sq=S.sq||{};const id='SQ_0'+n;delete S.sq[id];if(S.sqBlk)delete S.sqBlk[id];try{f()}catch(e){console.error(e)}save();render()}
/* 마을: 배우 정수리 반짝임(공용) — TGLOW[배우 id]=1 이면 그 배우 머리 위에 황금빛 (assets/sq/sq63/glow*) */
const TGLOW={};
{const _d=t2Draw;t2Draw=function(){const r0=_d.apply(this,arguments);try{const ids=Object.keys(TGLOW).filter(k=>TGLOW[k]&&CUT.acts[k]);if(ids.length){const cv=$('#town2'),x=cv&&cv.getContext('2d'),r=t2Rect(),P=T2P[T2.pan];if(x&&r){const sz=r.h*(P.cs||.07),chH=sz*1.6*102/120,now=performance.now();
 for(const k of ids){const a=CUT.acts[k];if(a.pan!==T2.pan)continue;const v=TGLOW[k],g=GIMG('assets/sq/sq63/glow'+[0,1,2,1][Math.floor(now/150)%4]+'.png?v=1');if(!g.complete||!g.naturalWidth)continue;
  const px=r.ox+a.x*r.w,py=r.oy+a.y*r.h,w=chH*(v.w||.55),hy=py-chH*(v.h||.95);x.save();{const G=x.createRadialGradient(px,hy,0,px,hy,w*.6);G.addColorStop(0,'rgba(255,236,150,.85)');G.addColorStop(1,'rgba(255,200,70,0)');x.globalAlpha=.7;x.fillStyle=G;x.fillRect(px-w,hy-w,w*2,w*2)}x.globalCompositeOperation='lighter';x.globalAlpha=(v.a||1)*(.6+.4*Math.abs(Math.sin(now/200)));x.drawImage(g,px-w/2,hy-w/2,w,w);x.restore()}}}}catch(e){}return r0}}
