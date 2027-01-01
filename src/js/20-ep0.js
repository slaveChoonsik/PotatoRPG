/* ===================== EP.0 — 신입사원 교육 (튜토리얼 에피소드) ===================== */
const EPA={
 suit:{im:'assets/ep0/suit.png?v=1',cw:200,ch:200,ref:170,foot:8,runR:0,
  F:{idle:[0,1,2,3,4],stand:[5],back:[6],fw:[7,8,9,10,11,12],bw:[13,14,15,16,17,18],run:[19,20,21,22,23,24],sit:[25,26,27],doc:[28,29,30],point:[31,32,33],take:[34,35,36],puton:[37,38,39],nod:[40,41,42]}},
 doc:{im:'assets/ep0/doct.png?v=1',cw:260,ch:220,ref:170,foot:8,runR:0,
  F:{eat:[3,4,5,6,7],idle:[0,1],hold:[2],run:[10,11,12,13,14,15,16,17],hit:[18,19,20,21,22,23,24,25],up:[26,27,28,29,30,31,32,33],heart:[33]}}};
const CUT={on:0,lock:0,acts:{},emo:[],mv:[],tw:[],hideMe:0,trail:[],follow:null,arrow:null,lastT:0};
const EP0={run:0,ev:{},sp:1};
const EMA={ex:3,exq:2,sweat:3,gloom:3,dizzy:3};
const EPN={suit:'정장대머리',doc:'의사맨',w:'춘식이워치'};
const SF=i=>'assets/ep0/suit_f'+i+'.png?v=1',DOCF='assets/u/doctor_face.png?v=501';
const epMe=()=>(typeof heroM==='function'&&heroM())||S.roster.find(z=>z.id===S.party[0])||S.roster[0];
const epMeN=()=>{if(S.nick)return S.nick;const m=epMe();return m?m.name:'나'};
const epMeF=()=>{const m=epMe();const u=m&&m.uq&&uqOf(m);return u?u.face||`assets/u/${uqK(m)}_face.png${FV[uqK(m)]||''}`:''};
const ME=t=>({n:epMeN(),f:epMeF(),t});
const IN=t=>({n:epMeN(),f:epMeF(),t,k:'in'});
const SU=(t,i=0)=>({n:'정장대머리',f:SF(i),t});
const docM=()=>S.roster.find(m=>m.uq==='doctor')||null,docUp=()=>uq4(docM()),docF=()=>docUp()?UQ4.doctor.face:DOCF; // 의사맨 얼굴은 지금 등급에 맞춰
const DO=t=>({n:'의사맨',f:docF(),t});
const WEX=t=>/일어나셈/.test(t)?6:/6시까지|교육 시작/.test(t)?3:/잘함|ㅊㅋ|축하|끝남|완료|생김|획득/.test(t)?10:/\?/.test(t)?4:/ㅎㅎ|ㄱㄱ/.test(t)?2:/!!/.test(t)?1:0;
const WA=(t,e)=>({n:'춘식이워치',t,k:'w',e:e!=null?e:WEX(t)});
const wait=ms=>new Promise(r=>setTimeout(r,ms/(EP0.sp||1)));
function epSave(st){S.ep0=S.ep0||{};if(st)S.ep0.st=st;save()}
function epSay(...lines){return dlgShow(lines.flat())}

/* ---------- 경로 찾기 (걸을 수 있는 칸만) ---------- */
/* 장면(컷신) 인물만 피해 가는 장애물: 걸을 수 있는 칸 표시(mask)에는 길로 칠해져 있지만 그림으로는 분수·화단·가로등·정자인 곳.
   플레이어가 직접 걷는 곳은 바꾸지 않고, 장면에서 걷는 인물(정장대머리 등)이 이걸 뚫고 지나가지 않게 길로 돌아가요.
   r:[x0,y0,x1,y1] 사각형, e:[cx,cy,rx,ry] 타원 (지도 비율 좌표) */
const CUTBLK={
 ghq1:[{e:[.5,.50,.102,.115]}/* 1층 로비 가운데 분수 */,{r:[.355,.40,.645,.59]}/* 분수 양옆 화단 4개 */],
 ghq2:[{r:[.94,.25,1,.8]}/* 2층 오른쪽 바깥벽 기둥 줄 */],
 plaza:[{r:[.531,.341,.587,.378]}/* 길드 오른쪽 버스정류장 화단 */,{r:[.553,.37,.565,.386]}/* 그 앞 가로등 */,{r:[.557,.305,.606,.339]}/* 큰 벚꽃 화단 */,{r:[.592,.335,.599,.354]}/* 그 옆 가로등 */,
  {r:[.615,.34,.622,.403]}/* 나무 화단 왼쪽 가로등 */,{r:[.622,.344,.665,.403]}/* 가로등 있는 나무 화단 */,{r:[.64,.35,.703,.412]}/* 정자 */,{r:[.634,.29,.64,.326]}/* 수용소 앞 가로등 */,{r:[.640,.296,.68,.333]}/* 수용소 앞 화단 */]};
/* 2층 면접 자리: 회의실 안(벽 너머)이 아니라 회의실 앞 복도에 의자를 놓고 앉고, 주인공은 그 왼쪽에 서요 */
const EP0SIT=[.84,.712],EP0SITME=[.775,.72];
function cutBlkOf(P){if(P._cbk===undefined){const k=Object.keys(T2P).find(k=>T2P[k]===P);P._cbk=(k&&CUTBLK[k])||null}return P._cbk}
function cutBlkAt(L,x,y){if(!L)return false;for(const b of L){if(b.r&&x>=b.r[0]&&x<=b.r[2]&&y>=b.r[1]&&y<=b.r[3])return true;if(b.e&&((x-b.e[0])/b.e[2])**2+((y-b.e[1])/b.e[3])**2<=1)return true}return false}
function cutPath(P,x0,y0,x1,y1,noBlk){if(!P||!P.mask)return[[x1,y1]];if(!P._m)P._m=P.mask.split('|');const M=P._m,H=M.length,W=M[0].length,BL=noBlk?null:cutBlkOf(P),ok=(gx,gy)=>gy>=0&&gy<H&&gx>=0&&gx<W&&M[gy][gx]==='1'&&!(BL&&cutBlkAt(BL,(gx+.5)/W,(gy+.5)/H));
 const snap=(x,y)=>{let gx=Math.floor(x*W),gy=Math.floor(y*H);if(ok(gx,gy))return[gx,gy];for(let r=1;r<10;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(Math.max(Math.abs(a),Math.abs(b))===r&&ok(gx+a,gy+b))return[gx+a,gy+b];return[gx,gy]};
 const [sx,sy]=snap(x0,y0),[ex,ey]=snap(x1,y1);const prev=new Int32Array(W*H).fill(-1),q=[sy*W+sx];prev[sy*W+sx]=sy*W+sx;let found=false;
 const N8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 for(let h=0;h<q.length;h++){const c=q[h],cx=c%W,cy=(c/W)|0;if(cx===ex&&cy===ey){found=true;break}for(const [a,b] of N8){const nx=cx+a,ny=cy+b;if(!ok(nx,ny))continue;if(a&&b&&(!ok(cx+a,cy)||!ok(cx,cy+b)))continue;const k=ny*W+nx;if(prev[k]>=0)continue;prev[k]=c;q.push(k)}}
 if(!found)return BL?cutPath(P,x0,y0,x1,y1,1):[[x1,y1]];/* 장애물 때문에 길이 막히면 예전처럼 걸을 수 있는 칸만 보고 다시 */const cells=[];for(let c=ey*W+ex;;c=prev[c]){cells.push(c);if(c===sy*W+sx)break}cells.reverse();
 const pts=cells.map(c=>[(c%W+.5)/W,(((c/W)|0)+.5)/H]);pts[pts.length-1]=ok(Math.floor(x1*W),Math.floor(y1*H))?[x1,y1]:pts[pts.length-1];
 const los=(a,b)=>{const n=Math.ceil(Math.hypot((b[0]-a[0])*W,(b[1]-a[1])*H)*(BL?6:3))+1;for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;if(!t2Walk(P,x,y)||(BL&&cutBlkAt(BL,x,y)))return false}return true};
 const out=[];let cur=[x0,y0],i=0;while(i<pts.length){let j=pts.length-1;while(j>i&&!los(cur,pts[j]))j--;out.push(pts[j]);cur=pts[j];i=j+1}return out}

/* ---------- 배우(정장대머리·의사맨) ---------- */
/* 정장대머리도 플레이어처럼 못 가는 곳(벽·분수·가구)에 서거나 지나가지 않게: 가장 가까운 걸을 수 있는 곳으로 붙여요 */
const WALKERS={suit:1,doc:1,doc4:1};
/* 걸을 수 있는 칸을 덩어리로 나눠 가장 큰 덩어리(맵의 본 바닥)를 기억 — 작은 고립 칸에 끼지 않게 */
function t2Main(P){if(P._main)return P._main;if(!P._m)P._m=P.mask.split('|');const M=P._m,H=M.length,W=M[0].length,lab=new Int32Array(W*H).fill(-1);let best=-1,bestN=0,id=0;
 for(let i=0;i<W*H;i++){if(lab[i]>=0||M[(i/W)|0][i%W]!=='1')continue;const q=[i];lab[i]=id;for(let h=0;h<q.length;h++){const c=q[h],cx=c%W,cy=(c/W)|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+a,ny=cy+b;if(nx<0||ny<0||nx>=W||ny>=H)continue;const k=ny*W+nx;if(lab[k]>=0||M[ny][nx]!=='1')continue;lab[k]=id;q.push(k)}}if(q.length>bestN){bestN=q.length;best=id}id++}
 return P._main={lab,best,W,H}}
function t2InMain(P,x,y){if(!P||!P.mask)return true;const m=t2Main(P),gx=Math.floor(x*m.W),gy=Math.floor(y*m.H);return gx>=0&&gy>=0&&gx<m.W&&gy<m.H&&m.lab[gy*m.W+gx]===m.best}
function t2SnapMain(P,x,y){const m=t2Main(P);let bd=1e9,bx=x,by=y;for(let gy=0;gy<m.H;gy++)for(let gx=0;gx<m.W;gx++){if(m.lab[gy*m.W+gx]!==m.best)continue;const cx=(gx+.5)/m.W,cy=(gy+.5)/m.H,d=((cx-x)*1.33)**2+(cy-y)**2;if(d<bd){bd=d;bx=cx;by=cy}}return[bx,by]}
/* 마을·건물 안에서 못 가는 칸이나 고립된 작은 칸에 서 있으면(스폰 위치 오류 등) 가장 가까운 본 바닥으로 */
function t2Unstick(){if(typeof T2==='undefined'||SCREEN!=='village')return;const P=T2P[T2.pan];if(!P||!P.mask||T2.x==null)return;if(t2InMain(P,T2.x,T2.y))return;const q=t2SnapMain(P,T2.x,T2.y);T2.x=q[0];T2.y=q[1];T2.goal=null}
function cutSnap(P,x,y){if(!P||!P.mask||t2InMain(P,x,y))return[x,y];return t2SnapMain(P,x,y)}
function cutSnapOld(P,x,y){if(!P||!P.mask||t2Walk(P,x,y))return[x,y];for(let r=.004;r<.25;r+=.004)for(let k=0;k<32;k++){const a=k/32*Math.PI*2,nx=x+Math.cos(a)*r/1.33,ny=y+Math.sin(a)*r;if(t2Walk(P,nx,ny))return[nx,ny]}return[x,y]}
/* 앞사람이 간 길(경유점)을 그대로 따라 걷기 — 같은 길로 뒤따라가게 */
async function cutWalkVia(who,pts,x,y,o={}){for(const q of pts){await cutWalk(who,q[0],q[1],{spd:o.spd,direct:true})}return cutWalk(who,x,y,o)}
function cutAct(id,k,x,y,anim='idle',o={}){if(WALKERS[k]&&!o.free)[x,y]=cutSnap(T2P[T2.pan],x,y);CUT.acts[id]=Object.assign({id,k,x,y,anim,t0:performance.now(),flip:0,pan:T2.pan,ms:anim==='run'?85:140,vis:1},o);return CUT.acts[id]}
function cutAnim(id,anim,o={}){const a=CUT.acts[id];if(!a)return;a.anim=anim;a.t0=performance.now();a.once=!!o.once;a.ms=o.ms||(anim==='run'?85:anim==='fw'||anim==='bw'?110:140);if(o.flip!=null)a.flip=o.flip;a.hold=o.hold;return new Promise(r=>{if(!o.once)return r();const n=EPA[a.k].F[anim].length;setTimeout(r,n*a.ms/(EP0.sp||1))})}
function cutDirAnim(a,dx,dy){const E=EPA[a.k];if(a.k==='mongp'){a.anim='run';a.ms=90;if(Math.abs(dx)>.0001)a.flip=dx<0?1:0;return}if(a.k==='doc'){a.anim='run';a.ms=80;if(Math.abs(dx)>.0001)a.flip=E.runR?(dx<0?1:0):(dx>0?1:0);return}
 if(Math.abs(dx)>Math.abs(dy)*.7){a.anim='run';a.ms=90;a.flip=E.runR?(dx<0?1:0):(dx>0?1:0)}else{a.anim=dy>0?'fw':'bw';a.ms=110;a.flip=0}}
function cutWalk(who,x,y,o={}){return new Promise(res=>{const P=T2P[T2.pan],a=who==='me'?null:CUT.acts[who];/* 걷는 배우가 못 가는 칸(벽·가구 속)에서 출발하면 벽을 뚫고 가로질렀음 → 가장 가까운 바닥으로 먼저 옮기고 길 찾기 */if(a&&WALKERS[a.k]&&!o.direct&&P&&P.mask&&!t2InMain(P,a.x,a.y)){const q=cutSnap(P,a.x,a.y);a.x=q[0];a.y=q[1]}const x0=a?a.x:T2.x,y0=a?a.y:T2.y;if(a&&WALKERS[a.k]&&!o.direct)[x,y]=cutSnap(P,x,y);const path=o.direct?[[x,y]]:cutPath(P,x0,y0,x,y);CUT.mv=CUT.mv.filter(m=>m.who!==who);CUT.mv.push({who,path,spd:(o.spd||.2),res,end:o.end,face:o.face})})}
function cutFace(who,f){if(who==='me'){T2.face=f;return}const a=CUT.acts[who];if(!a)return;const E=EPA[a.k];if(a.k==='suit'){a.anim=f===0?'back':f===2?'idle':'stand';a.flip=f===3?1:0}else{a.flip=f===1?1:0}}
function cutEmo(who,n,ms=1400){CUT.emo.push({who,n,t0:performance.now(),ms});const n0=n;n=n.replace('e:','');try{SFX.play(n0==='e:shine'?'buff':n0==='e:heart'?'heal':n0==='e:gloom'?'ep0sigh':n0==='e:angry'?'hurt':n==='q'||n==='qy'?'pop':n==='sweat'?'nd':n==='sigh'?'ep0sigh':'event')}catch(e){}}
function cutTick(t){const dt=Math.min(50,t-(CUT.lastT||t))/1000*(EP0.sp||1);CUT.lastT=t;let meMv=0;
 for(const m of CUT.mv.slice()){const a=m.who==='me'?null:CUT.acts[m.who];let px=a?a.x:T2.x,py=a?a.y:T2.y;const ox=px,oy=py;let rem=m.spd*dt;
  while(rem>0&&m.path.length){const [tx,ty]=m.path[0],dx=(tx-px)*1.33,dy=ty-py,d=Math.hypot(dx,dy);if(d<=rem){px=tx;py=ty;rem-=d;m.path.shift()}else{px+=dx/d*rem/1.33;py+=dy/d*rem;rem=0}}
  const ddx=(px-ox)*1.33,ddy=py-oy;
  if(a){a.x=px;a.y=py;if(Math.hypot(ddx,ddy)>1e-5&&!m.keepAnim)cutDirAnim(a,ddx,ddy)}else{T2.x=px;T2.y=py;meMv=1;if(Math.abs(ddx)>Math.abs(ddy))T2.face=ddx>0?1:3;else if(Math.abs(ddy)>1e-6)T2.face=ddy>0?2:0}
  if(!m.path.length){CUT.mv.splice(CUT.mv.indexOf(m),1);if(a){a.anim=m.end||(a.k==='doc'?'idle':'idle');a.hold=a.anim==='sit'?1:undefined;a.t0=performance.now();a.flip=a.k==='doc'?a.flip:0}if(m.face!=null)cutFace(m.who,m.face);m.res()}}
 T2.mv=meMv;
 if(meMv){const L=CUT.trail,l=L[L.length-1];if(!l||Math.hypot((l[0]-T2.x)*1.33,l[1]-T2.y)>.004)L.push([T2.x,T2.y]);if(L.length>400)L.shift()}
 if(CUT.follow){const f=CUT.follow,a=CUT.acts[f.who];if(a&&!CUT.mv.some(m=>m.who===f.who)){
  /* 따라오기: 발자취에서 정확히 gap 만큼 뒤의 점(보간)을 목표로, 거리에 비례한 속도로 부드럽게. 걷기↔서기는 잠깐 멈췄을 때만 바꿔 버벅임 없음 */
  let acc=0,tgt=null;const L=CUT.trail;let prev=[T2.x,T2.y];for(let i=L.length-1;i>=0;i--){const sd=Math.hypot((L[i][0]-prev[0])*1.33,L[i][1]-prev[1]);if(acc+sd>=f.gap){const k=sd?(f.gap-acc)/sd:0;tgt=[prev[0]+(L[i][0]-prev[0])*k,prev[1]+(L[i][1]-prev[1])*k];break}acc+=sd;prev=L[i]}
  const now_=performance.now();let moving=false;
  if(tgt){const dx=(tgt[0]-a.x)*1.33,dy=tgt[1]-a.y,d=Math.hypot(dx,dy);if(d>.0015){const v=Math.min(.34,Math.max(.12,d*7));const st=Math.min(d,v*dt);a.x+=dx/d*st/1.33;a.y+=dy/d*st;moving=st>.0004;if(Math.abs(dx)>.01)a.flip=dx>0?1:0}}
  if(moving||meMv){a._still=0;if(a.anim!=='run'){a.anim='run';a.t0=now_}a.ms=95}else{a._still=a._still||now_;if(a.anim==='run'&&now_-a._still>220){a.anim='idle';a.t0=now_}}}}
 const now=performance.now();for(const w of CUT.tw.slice()){const k=Math.min(1,(now-w.t0)/(w.ms/(EP0.sp||1))),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;w.f(e);if(k>=1){CUT.tw.splice(CUT.tw.indexOf(w),1);w.res()}}}
function cutTween(ms,f){return new Promise(res=>CUT.tw.push({t0:performance.now(),ms,f,res}))}
function cutCam(x,y,ms=900){const sx=T2.camX!=null?T2.camX:T2.x,sy=T2.camY!=null?T2.camY:T2.y;return cutTween(ms,e=>{T2.camX=sx+(x-sx)*e;T2.camY=sy+(y-sy)*e})}
async function cutCamBack(ms=700){if(T2.camX==null)return;const sx=T2.camX,sy=T2.camY;await cutTween(ms,e=>{T2.camX=sx+(T2.x-sx)*e;T2.camY=sy+(T2.y-sy)*e});T2.camX=T2.camY=null}
function cutPush(who,dx,ms=260){const a=who==='me'?null:CUT.acts[who];const sx=a?a.x:T2.x;return cutTween(ms,e=>{if(a)a.x=sx+dx*e;else T2.x=sx+dx*e})}

/* ---------- 그리기 (마을 캔버스 위) ---------- */
function cutDraw(x,r,t,layer){const P=T2P[T2.pan],sz=r.h*(P.cs||.07),w=sz*1.6,chH=w*102/120,now=performance.now();
 const pos=who=>{if(who==='me')return[r.ox+T2.x*r.w,r.oy+T2.y*r.h];if(who==='doya'&&P.npc)return[r.ox+P.npc.x*r.w,r.oy+P.npc.y*r.h];const a=CUT.acts[who];return a?[r.ox+a.x*r.w,r.oy+a.y*r.h]:null};
 if(layer!==1&&CUT.fx&&CUT.fx.length)for(const f of CUT.fx){const age=(now-f.t0)*(EP0.sp||1),k=Math.min(1,age/700),px=r.ox+f.x*r.w,py=r.oy+f.y*r.h,R_=chH*1.35*k,mi=GIMG('assets/emo/magic.png?v=1');x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(px,py,0,px,py,R_*1.4);g.addColorStop(0,'rgba(200,130,255,.45)');g.addColorStop(1,'rgba(150,80,255,0)');x.fillStyle=g;x.beginPath();x.ellipse(px,py,R_*1.4,R_*.6,0,0,7);x.fill();
  if(mi.complete&&mi.naturalWidth){x.globalCompositeOperation='source-over';x.translate(px,py);x.scale(1,.42);x.rotate(age/600);x.globalAlpha=.95;x.drawImage(mi,-R_,-R_,R_*2,R_*2)}x.restore();
  x.save();x.globalCompositeOperation='lighter';for(let j=0;j<10;j++){const ph=((age/900)+j/10)%1,ax=px+Math.cos(j*2.4)*R_*.8,ay=py-ph*chH*1.6;x.fillStyle=`rgba(240,210,255,${(1-ph)*.9})`;x.beginPath();x.arc(ax,ay,chH*.035*(1-ph)+1,0,7);x.fill()}
  if(age>800){const a2=Math.min(1,(age-800)/500);const g2=x.createLinearGradient(px,py-chH*2.2,px,py);g2.addColorStop(0,'rgba(255,240,255,0)');g2.addColorStop(1,`rgba(200,150,255,${.05*a2})`);x.fillStyle=g2;for(let j=1;j<=12;j++){const w=R_*.75*j/12;x.fillRect(px-w,py-chH*2.2,w*2,chH*2.2)}}x.restore()}
 for(const a of Object.values(CUT.acts).sort((p,q)=>p.y-q.y)){if(!a.vis||a.pan!==T2.pan)continue;const front=a.y>T2.y&&!CUT.hideMe;if((layer===1)!==front)continue;
  const E=EPA[a.k],im=GIMG(E.im);if(!im.complete||!im.naturalWidth)continue;const fr=a.seq||E.F[a.anim]||E.F.idle;let i=Math.floor((now-a.t0)*(EP0.sp||1)/a.ms);i=a.hold!=null?a.hold:(a.once?Math.min(i,fr.length-1):i%fr.length);const fi=fr[i],k=chH/E.ref,px=r.ox+a.x*r.w,py=r.oy+a.y*r.h;
  if(!a.noShadow){x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(px,py,sz*.3,sz*.09,0,0,7);x.fill()}
  cutDrawX(x,a,E,im,fi,k,px,py,sz,chH,now)}
 if(layer!==1)return;
 {const A_=CUT.ptr&&CUT.ptr[T2.pan]?CUT.ptr:(CUT.arrow&&!CUT.on?CUT.arrow:null);const AP_=A_&&arwAt(A_);if(AP_){const [ax,ay]=AP_,im=GIMG('assets/ep0/mpoint.png?v=1');if(im.complete&&im.naturalWidth){const px=r.ox+ax*r.w,py=r.oy+ay*r.h,s=chH*.85,hh=s*im.naturalHeight/im.naturalWidth,b=Math.abs(Math.sin(now/280))*chH*.16;x.save();const g=x.createRadialGradient(px,py,0,px,py,s*.7);g.addColorStop(0,`rgba(255,230,120,${.3+.15*Math.sin(now/200)})`);g.addColorStop(1,'rgba(255,230,120,0)');x.fillStyle=g;x.beginPath();x.ellipse(px,py,s*.7,s*.25,0,0,7);x.fill();x.drawImage(im,px-s/2,py-hh*.92-b,s,hh);x.restore()}}}
 for(const e of CUT.emo.slice()){const age=(now-e.t0)*(EP0.sp||1);if(age>e.ms){CUT.emo.splice(CUT.emo.indexOf(e),1);continue}const p=pos(e.who);if(!p)continue;const ea=CUT.acts[e.who],eE=ea&&EPA[ea.k],hf=eE?Math.min(1,eE.ch/eE.ref):1,ex=hf<1?-chH*.34:0,ey=hf<1?chH*1.08*(1-hf)+chH*.12:0; /* 작은 캐릭터(메타몽 등)는 머리 옆에 */const ema=EMA[e.n],im=GIMG(e.n.startsWith('e:')?'assets/emo/'+e.n.slice(2)+'.png?v=2':'assets/ep0/'+(ema?'ema_':'em_')+e.n+'.png?v=3');if(!im.complete||!im.naturalWidth)continue;const nf=e.n==='sigh'?8:ema||1;
  const pop=age<160?age/160*1.25:age<260?1.25-(age-160)/100*.25:1,s=chH*.46*pop,fade=age>e.ms-200?(e.ms-age)/200:1;x.save();x.globalAlpha=nf>1?1:fade;if(ema){const fi=Math.min(nf-1,Math.floor(age/130)),fw=im.naturalWidth/nf;x.globalAlpha=fade;x.drawImage(im,fi*fw,0,fw,im.naturalHeight,p[0]-s/2+chH*.12+ex,p[1]-chH*1.08-s+ey,s,s)}else if(nf>1){const fi=Math.min(nf-1,Math.floor(age/e.ms*nf)),fw=im.naturalWidth/nf;x.drawImage(im,fi*fw,0,fw,im.naturalHeight,p[0]+chH*.12+ex,p[1]-chH*.95-s+ey,s*1.1,s*1.1)}else x.drawImage(im,p[0]-s/2+chH*.12+ex,p[1]-chH*1.08-s+ey,s,s);x.restore()}}

/* ---------- 화면 연출 (암전·CG·흔들림·러브러브) ---------- */
function cutOv(id,cls=''){let d=document.getElementById(id);if(!d){d=document.createElement('div');d.id=id;document.body.appendChild(d)}d.className=cls;return d}
function cutFade(o,ms=700){const d=cutOv('cutfade');d.style.transition=`opacity ${ms/(EP0.sp||1)}ms`;void d.offsetWidth;d.style.opacity=o;return wait(ms+30)}
function cutBars(on){document.body.classList.toggle('cutmode',!!on)}
function cutShake(ms=320){const c=$('#town2')||$('#cutcg');if(!c)return;c.classList.remove('cshake');void c.offsetWidth;c.classList.add('cshake');setTimeout(()=>c.classList.remove('cshake'),ms)}
async function cutCG(src,o={}){await imgReady(src,2500);const d=cutOv('cutcg',o.cls||'');d.innerHTML=`<img src="${src}" alt="">${o.html||''}`;d.style.opacity=0;void d.offsetWidth;d.style.transition=`opacity ${(o.ms||700)/(EP0.sp||1)}ms`;d.style.opacity=1;return wait(o.ms||700)}
/* 그림을 미리 불러와 두고, 다 불러와질 때까지(최대 ms) 기다려요 */
function imgReady(src,ms=2000){return new Promise(r=>{const im=GIMG(src);if(im.complete&&im.naturalWidth)return r();const done=()=>{clearTimeout(tm);r()},tm=setTimeout(r,ms);im.addEventListener('load',done,{once:1});im.addEventListener('error',done,{once:1})})}
/* 에피소드에 쓰는 그림(CG·얼굴·감정 아이콘)을 게임 시작 때 미리 불러와요 */
function epPreloadAll(){try{const txt=[...document.scripts].map(x=>x.textContent).join('\n'),seen=new Set();for(const m of txt.matchAll(/assets\/(?:ep0|ep1|emo)\/[\w\-.]+\.(?:png|jpg|jpeg|webp)(?:\?v=\d+)?/g)){if(seen.has(m[0]))continue;seen.add(m[0]);GIMG(m[0])}}catch(e){}}
async function cutCGHide(ms=600){const d=$('#cutcg');if(!d)return;d.style.transition=`opacity ${ms/(EP0.sp||1)}ms`;d.style.opacity=0;await wait(ms);d.remove()}
function cutLove(on){if(!on){const d=$('#cutlove');if(d){d.style.opacity=0;setTimeout(()=>d.remove(),500)}return}const d=cutOv('cutlove');let h='';for(let i=0;i<26;i++){const ch=['🌸','💗','✨','🌸','💕'][i%5];h+=`<span style="left:${(i*37)%100}%;animation-delay:${(i*0.23)%3}s;animation-duration:${3+(i%4)*.7}s;font-size:${18+(i*7)%22}px">${ch}</span>`}d.innerHTML=h;d.style.opacity=0;void d.offsetWidth;d.style.opacity=1}
async function cutMono(lines){const d=cutOv('cutmono');d.innerHTML='';d.style.opacity=1;for(const L of lines){/* 2027-01-01 사용자 「ep0 시작할 때 모바일에서 전 글자 내려가기 전에 새 글자가 들어가서 겹쳐」: 휴대폰은 앞 줄이 다 사라진 뒤 다음 줄 */if(document.documentElement.classList.contains('mob')&&d.lastChild){const pv=d.lastChild;pv.classList.add('off');await wait(450);pv.remove()}const p=document.createElement('p');d.appendChild(p);while(d.children.length>3)d.firstChild.remove();void p.offsetWidth;p.classList.add('on');
 await new Promise(res=>{let c=0,typing=true,done=false;TYPEW.play();const iv=setInterval(()=>{c++;p.textContent=L.slice(0,c);if(c>=L.length)fin()},Math.max(20,70/(EP0.sp||1)));let tm=0;
  function fin(){if(!typing)return;typing=false;clearInterval(iv);p.textContent=L;TYPEW.stop();tm=setTimeout(go,1300/(EP0.sp||1))}
  function go(){if(done)return;done=true;clearTimeout(tm);d.onclick=null;res()}
  d.onclick=()=>{typing?fin():go()}})}
 await wait(900);d.style.opacity=0;await wait(800);d.remove()}
function cutSys(text,icon=''){return new Promise(res=>{const d=cutOv('cutsys');d.innerHTML=`<div class="cs">${icon?`<img src="${icon}" alt="">`:''}<b>${esc(text)}</b><small>화면을 누르면 계속</small></div>`;let ok=false;const go=()=>{if(ok)return;ok=true;d.remove();res()};setTimeout(()=>{d.onclick=go;if(window.EP0AUTO)setTimeout(go,900)},500)})}
function cutBanner(sub,done,num='0'){return new Promise(res=>{const d=cutOv('cutban',done?'done':'start');d.innerHTML=`<div class="cb"><img src="assets/ep0/epbanner.png?v=2" alt=""><span class="n">${esc(num)}</span><span class="s">${esc(sub)}</span>${done?`<div class="epst"><img src="assets/ui/ep_stamp.png?v=1" alt="참 잘했어요!"><b>EP.${esc(num)} CLEAR</b><i class="ink"></i></div>`:''}</div>${done?'<span class="c">COMPLETE</span>':'<button class="bstart c" type="button">START</button>'}`;try{SFX.play(done?'fanfare':'portal')}catch(e){}
 const close=()=>{d.classList.add('out');setTimeout(()=>{d.remove();res()},700)};
 if(done){imgReady('assets/ui/ep_stamp.png?v=1',800);setTimeout(()=>{try{SFX.play('brk');setTimeout(()=>SFX.play('chest'),140)}catch(e){}const cb=d.querySelector('.cb');if(cb){cb.classList.add('thud')}},1150/(EP0.sp||1));setTimeout(close,4800/(EP0.sp||1));return}
 const b=d.querySelector('.bstart');let ok=false;const go=()=>{if(ok)return;ok=true;try{SFX.play('ui')}catch(e){}b.classList.add('pressed');setTimeout(close,250)};b.onclick=go;const kd=e=>{if(e.repeat)return;if(e.key==='Enter'||e.key===' '||e.key==='z'||e.key==='Z'||e.code==='KeyZ'){e.preventDefault();e.stopPropagation();document.removeEventListener('keydown',kd);go()}};document.addEventListener('keydown',kd);if(window.EP0AUTO)setTimeout(go,1600)})}
/* 근로계약서: 서명 칸에 닉네임을 직접 입력 (친구·길드 기능에서 쓰는 고유 닉네임 · 서버에서 중복 확인) */
const NICKRE=/^[가-힣A-Za-z0-9]{2,12}$/;
function nickErr(v){if(!v)return'닉네임을 입력해 주세요.';if(/[ㄱ-ㅎㅏ-ㅣ]/.test(v))return'완성된 글자로 입력해 주세요.';if(v.length<2||v.length>12)return'닉네임은 2~12자로 정해 주세요.';if(!NICKRE.test(v))return'한글·영문·숫자만 쓸 수 있어요. (띄어쓰기·기호 불가)';return''}
async function nickClaim(v){ // 서버에 등록. 로그인 기능이 꺼져 있거나 SQL(003) 설치 전이면 이 기기에만 저장
 const A=window.ACCT;if(!A||!A.sb||!A.user)return{ok:true,local:true};
 try{const {data,error}=await A.sb.rpc('set_nickname',{p_nick:v});
  if(error){if(/set_nickname|PGRST202|schema cache|does not exist/i.test((error.code||'')+' '+(error.message||'')))return{ok:true,local:true};return{ok:false,msg:A.korErr(error)}}
  if(data&&data.ok){A.profile=Object.assign(A.profile||{},{nickname:v});return{ok:true}}
  return{ok:false,msg:data&&data.reason==='taken'?'이미 다른 플레이어가 쓰고 있는 닉네임이에요.':data&&data.reason==='bad'?'쓸 수 없는 닉네임이에요.':'닉네임을 등록하지 못했어요.'}}
 catch(e){return{ok:false,msg:'서버에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.'}}}
function nickApply(v){S.nick=v;save()}
function cutContract(){return new Promise(res=>{try{SFX.play('open')}catch(e){}const d=cutOv('cutdoc');
 const pf=window.ACCT&&ACCT.profile,pre=S.nick||(pf&&pf.nickname&&pf.nickname!=='모험가'?pf.nickname:'');
 d.innerHTML=`<div class="cd"><img src="assets/ep0/cg_contract.jpg?v=1" alt="근로계약서"><div class="cf"><label class="chk"><input type="checkbox" id="ctok"> 위 근로 조건을 모두 확인했으며 이에 동의합니다.</label><div class="sg"><span>근로자 서명</span><div class="sgb" id="ctsig"><input id="ctnick" maxlength="12" autocomplete="off" spellcheck="false" placeholder="닉네임 입력 (2~12자)" value="${esc(pre)}"></div><button id="ctsign" disabled>서명하기</button></div><small class="ctm" id="ctmsg">이 이름이 게임 속 내 이름이자 친구·길드에서 보이는 닉네임이 돼요.</small><button id="ctgo" class="go" disabled>계약서 제출</button></div></div>`;
 const ok=d.querySelector('#ctok'),sb=d.querySelector('#ctsign'),go=d.querySelector('#ctgo'),sig=d.querySelector('#ctsig'),inp=d.querySelector('#ctnick'),mg=d.querySelector('#ctmsg');
 const tip=(t,bad)=>{mg.textContent=t;mg.classList.toggle('bad',!!bad)};
 const upd=()=>{const v=inp.value.trim(),e=nickErr(v);sb.disabled=!ok.checked||!!e||sig.classList.contains('stamp');if(v&&e)tip(e,1);else tip(ok.checked?'서명하기를 누르면 닉네임이 확정돼요.':'먼저 위 근로 조건에 동의해 주세요.')};
 ok.onchange=()=>{try{SFX.play('ui')}catch(e){}upd();if(ok.checked)setTimeout(()=>inp.focus(),50)};
 inp.oninput=upd;inp.onkeydown=e=>{if(e.key==='Enter'&&!sb.disabled){e.preventDefault();sb.click()}e.stopPropagation()};inp.onkeyup=e=>e.stopPropagation();
 sb.onclick=async()=>{const v=inp.value.trim(),e=nickErr(v);if(e)return tip(e,1);sb.disabled=true;inp.disabled=true;ok.disabled=true;tip('닉네임 확인 중…');
  const r=await nickClaim(v);if(!r.ok){tip(r.msg,1);inp.disabled=false;ok.disabled=false;upd();inp.focus();inp.select();return}
  nickApply(v);inp.remove();let i=0;const iv=setInterval(()=>{i++;sig.textContent=v.slice(0,i);try{SFX.play('step')}catch(e){}if(i>=v.length){clearInterval(iv);setTimeout(()=>{sig.classList.add('stamp');try{SFX.play('brk')}catch(e){}tip(`「${v}」 님, 계약이 체결됐어요!`);go.disabled=false;if(window.EP0AUTO)setTimeout(()=>go.click(),500)},300)}},140)};
 go.onclick=()=>{try{SFX.play('chest')}catch(e){}d.classList.add('out');setTimeout(()=>{d.remove();res()},500)};
 upd();
 if(window.EP0AUTO){setTimeout(()=>{ok.checked=true;ok.onchange();if(!inp.value)inp.value='테스터'+Math.floor(Math.random()*900+100);upd()},700);setTimeout(()=>sb.click(),1200)}})}
function cutWatchGet(){return new Promise(async res=>{try{SFX.play('drop5');setTimeout(()=>SFX.play('fanfare'),300)}catch(e){}await cutCG('assets/ep0/cg_watch.jpg?v=1',{cls:'gold',html:'<div class="rays"></div><div class="glint"></div>',ms:500});await cutSys('「춘식이워치」를 획득했습니다!','assets/ep0/watch_face.png?v=2');await cutCGHide(500);res()})}

/* ---------- 마을 장면 전환 ---------- */
async function cutGo(pan,x,y,face=2){T2.pan=pan;T2.x=x;T2.y=y;T2.face=face;T2.goal=null;T2.camX=T2.camY=null;CUT.trail=[];for(const k in TKEY)delete TKEY[k];if(SCREEN!=='village'){SCREEN='village'}render();await wait(60)}
function cutStart(){CUT.on=1;if(typeof T2!=='undefined')T2.goal=null;cutBars(1);closeModal&&$('#modal')&&!$('#modal').hidden&&closeModal()}
function cutEnd(){CUT.on=0;cutBars(0);CUT.mv=[];T2.mv=0;T2.camX=T2.camY=null}
function epClear(){CUT.acts={};CUT.emo=[];CUT.follow=null;CUT.hideMe=0}

/* ===================== 장면 ===================== */
async function ep0s01(){epSave('01');window.__bgmForce='ep0calm';const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1;
 await new Promise(res=>{const st=cutOv('cutstart');st.innerHTML='<div><b>춘식 RPG</b><span>새로운 이야기를 시작해요</span><button>▶ 시작하기</button></div>';const kz=e=>{if(e.repeat)return;if(e.key==='Enter'||e.key===' '||e.key==='z'||e.key==='Z'||e.code==='KeyZ'){e.preventDefault();e.stopPropagation();st.querySelector('button').click()}};document.addEventListener('keydown',kz);st.querySelector('button').onclick=()=>{document.removeEventListener('keydown',kz);try{SFX.unlock();BGM.start()}catch(e){}st.remove();res()};if(window.EP0AUTO)setTimeout(()=>st.querySelector('button').click(),300)});
 await wait(600);
 await cutMono(['나는 서울특별시 서대문구에 거주하는 평범한 취업준비생이다.','취업을 위해 이력서를 스무 군데에 넣었다.','그리고 면접을 보러 오라는 연락이 온 곳은 단 한 곳.','(주) 모험가길드.','회사 이름이 조금 이상하긴 했지만, 지금은 그런 걸 따질 처지가 아니다.','심지어 지하철역에서 도보 3분 거리라고 한다.','역세권은 못 참지.']);
 if(S.pickHero){heroPick();{const hp=$('#heropick');if(hp)hp.style.zIndex=9500}await new Promise(res=>{const w=setInterval(()=>{if(!$('#acq')&&!$('#heropick')){clearInterval(w);res()}},300)})}
 await cutBanner('신입사원 교육');return ep0s02()}
async function ep0s02(){epSave('02');epClear();cutStart();window.__bgmForce='village';await cutGo('plaza',.50,.90,0);const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1;await wait(200);cutFade(0,1500);
 await cutWalk('me',.50,.37,{spd:.16});cutFace('me',0);await wait(500);
 await cutCam(.50,.18,900);await wait(300);await cutCam(.73,.20,1100);await wait(400);cutEmo('me','q',1600);await wait(400);
 await epSay(ME('여기가 맞나?'),IN('…근데 옆 건물 이름이 왜 춘식이 수용소야?'),IN('수용소…?'),IN('뭔가 심상치 않은데.'));
 window.__bgmForce=null;await wait(1100);
 await cutCamBack(800);window.__bgmForce='village';
 await epSay(IN('그래도 면접은 보고 가야지.'),IN('여기가 아니면 나를 불러주는 곳도 없으니까.'));
 await cutWalk('me',.50,.335,{spd:.16});try{SFX.play('door')}catch(e){}await cutFade(1,500);return ep0s03()}
async function ep0s03(){epSave('03');epClear();cutStart();window.__bgmForce='ep0silly';await cutGo('ghq1',.5,.92,0);cutAct('suit','suit',.5,.34,'idle');const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1;await wait(100);cutFade(0,700);
 await cutWalk('me',.5,.70,{spd:.16});await wait(300);cutEmo('suit','ex',1300);try{SFX.play('shout')}catch(e){}await wait(700);
 await cutWalk('suit',.5,.61,{spd:.42,end:'idle'});cutFace('me',0);
 await epSay(SU('님앙!! 면접보러옴? 오셈!',3),ME('아… 네. 안녕하세요.'));
 CUT.follow=null;const p1=cutWalk('suit',.79,.31,{spd:.2,end:'back'});await wait(500);await cutWalk('me',.77,.36,{spd:.2});await p1;try{SFX.play('stairs')}catch(e){}await cutFade(1,500);
 /* 2026-12-24 사용자: 대머리가 벽을 뚫고 지나감 → 둘 다 걸을 수 있는 계단참·복도에서 시작(.79,.33은 벽 속이었음) */await cutGo('ghq2',.80,.20,2);cutAct('suit','suit',.80,.27,'idle');cutFade(0,600);
 const sp2=cutPath(T2P.ghq2,CUT.acts.suit.x,CUT.acts.suit.y,EP0SIT[0],EP0SIT[1]);const p2=cutWalk('suit',EP0SIT[0],EP0SIT[1],{spd:.2,end:'sit'});await wait(650);await cutWalkVia('me',[[.80,.27],...sp2.slice(0,-1)]/* 대머리가 출발한 자리부터 같은 길로 */,EP0SITME[0],EP0SITME[1],{spd:.2,face:1});await p2;await wait(400);return ep0s04()}
async function ep0s04(){
 await epSay(ME('혹시 사장님이신가요?'));cutEmo('suit','sweat',1800);await wait(500);
 await epSay(SU('님앙.. 우리 대장.. 아니지 사장님 메타몽송 듣느라 바쁨.. 저는 면접관임',1),IN('…메타몽송?'));
 cutAct('suit','suit',EP0SIT[0],EP0SIT[1],'doc',{once:1,ms:260});await wait(900);
 await epSay(SU('이거 작성 고고. 다 쓰면 숙소 안내해줌',4),ME('…벌써 합격인가요?'),IN('아니, 아직 면접 질문도 하나 안 했는데?'));
 return ep0s05()}
async function ep0s05(){epSave('05');if(T2.pan!=='ghq2'||!CUT.acts.suit){epClear();cutStart();await cutGo('ghq2',EP0SITME[0],EP0SITME[1],1);cutAct('suit','suit',EP0SIT[0],EP0SIT[1],'doc',{hold:2})}
 await cutContract();S.ep0.contract=1;epSave('06');await wait(400);return ep0s06()}
async function ep0s06(){epSave('06');epClear();cutStart();window.__bgmForce='ep0silly';await cutFade(1,500);await cutGo('plaza',.50,.37,2);cutAct('suit','suit',.53,.37,'idle');cutFade(0,700);await wait(300);
 const p=cutWalk('suit',.66,.345,{spd:.2,end:'stand'});await wait(500);await cutWalk('me',.61,.355,{spd:.2,face:1});await p;
 await cutCam(.72,.20,900);await epSay(IN('설마 여기는 아니겠지.'));
 cutAct('suit','suit',CUT.acts.suit.x,CUT.acts.suit.y,'point',{once:1,ms:240})/* 걸어서 멈춘 자리 그대로 (화단 칸으로 튀지 않게) */;await wait(800);await epSay(IN('……진짜 여기네.'));await cutCamBack(600);
 cutAnim('suit','idle');await epSay(SU('님앙 이제 여기 머물면 됨! 숙소도 주고 좋은 직장임!',3));cutEmo('suit','shine',1500);await wait(600);
 await epSay(ME('저기… 숙소 이름이 왜 수용소인가요?'));await wait(300);
 await cutWalk('suit',.694,.325,{spd:.22});CUT.acts.suit.vis=0;try{SFX.play('door')}catch(e){}await wait(300);await cutWalk('me',.694,.33,{spd:.2});await cutFade(1,500);return ep0s07()}
async function ep0s07(){epSave('07');epClear();cutStart();window.__bgmForce='ep0silly';await cutGo('camp',.5,.62,0);cutAct('suit','suit',.5,.48,'idle');cutFade(0,600);await wait(400);
 cutEmo('suit','ex',1200);await wait(500);await epSay(SU('아 맞다! 님앙 신입 복지도 있음!',3));
 await cutAnim('suit','take',{once:1,ms:300});await wait(300);await epSay(SU('춘식이워치임!!',3));
 await cutWatchGet();S.ep0.watch=1;epSave('07');
 await epSay(ME('이거… 족쇄 아닌가요?'),SU('워치임!',0),ME('아니, 아무리 봐도….'),SU('최신형임!',3));
 await cutWalk('suit',.5,.545,{spd:.18,end:'idle'});{const n=((EPA.suit&&EPA.suit.F.puton)||[0]).length*300/(EP0.sp||1);setTimeout(()=>{try{SFX.play('clack')}catch(e){}},Math.max(0,n-500))}await cutAnim('suit','puton',{once:1,ms:300});cutShake(260);await wait(500);
 await epSay(IN('왜 잠기는 소리가 나지?'));try{SFX.play('ep0ping')}catch(e){}await wait(300);
 await epSay(WA('님앙!! 신규 사용자 등록 완료임!!'),WA('(주) 모험가길드 입사 ㅊㅋㅊㅋ'),WA('앞으로 잘 부탁함!!'));cutEmo('me','sigh',1600);await wait(900);await epSay(IN('…나 취업한 거 맞지?'));
 window.__bgmForce=null;await cutFade(1,1600);epClear();return ep0s08()}
async function ep0s08(){if(!S.ep0.d2){S.ep0.d2=1;S.day++;S.phase='morning'}/* 「다음 날」 장면이라 날짜도 하루 넘겨요 (이어하기 때 두 번 넘어가지 않게 d2) */epSave('08');S.ep0.watch=1;cutStart();window.__bgmForce=null;const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1;
 const cap=cutOv('cutcap');cap.textContent='다음 날 · 오전 5시 50분';await wait(400);for(let i=0;i<4;i++){try{SFX.play('ep0tick')}catch(e){}await wait(800)}cap.remove();
 await cutGo('camp',.745,.775,2);await cutCG('assets/ep0/cg_morning.jpg?v=1',{ms:1600,cls:'dawn'});d.style.opacity=0;window.__bgmForce='ep0calm';
 await epSay(IN('결국 한숨도 못 잤다.'),IN('어제 일어난 일들이 도무지 현실 같지가 않다.'),IN('…지금이라도 집에 갈까.'));
 window.__bgmForce=null;for(let i=0;i<3;i++){try{SFX.play('ep0alarm')}catch(e){}cutShake(300);await wait(380)}
 await epSay(WA('님앙!! 일어나셈!!'),WA('6시까지 출근임!!'),WA('10분 남음. 빨리 준비 ㄱㄱ'),ME('……6시?'));
 cutShake(200);try{SFX.play('pop')}catch(e){}await cutCGHide(400);
 await epSay(IN('잠깐만. 근로계약서에 출근 시간이 적혀 있었나?'));try{SFX.play('ep0ping')}catch(e){}
 await epSay(WA('님앙 오늘도 화이팅임!!'),WA('지각하면 안댐 ㅎㅎ'));cutEmo('me','sigh',1600);await wait(900);await epSay(ME('미치겠네.'));
 EP0.dlgTop=0;window.__bgmForce='village';return ep0s08b()}
async function ep0s08b(){epSave('08b');if(T2.pan!=='camp'){await cutGo('camp',.745,.775,2)}cutEnd();epObj('수용소 밖으로 나가기',{camp:[.5,.88]});
 await epWaitFor(()=>SCREEN==='village'&&T2.pan==='plaza');return ep0s09()}
async function ep0s09(){epSave('09');epObj(null);epClear();cutStart();window.__bgmForce='village';if(T2.pan!=='plaza'||Math.abs(T2.x-.694)>.08)await cutGo('plaza',.694,.345,2);T2.y=Math.max(T2.y,.345);cutFace('me',2);await wait(400);
 cutAct('doc','doc',.48,.345,'run');/* 화단 옆 길, 더 먼 곳(2026-12-24 사용자: 너무 가까이서 시작)에서 달려 나와요 */await cutCam((.48+T2.x)/2,.34,700);
 const tx=T2.x-.045,ty=T2.y;await cutWalk('doc',tx,ty,{spd:.42,direct:0});
 try{SFX.play('ep0bonk')}catch(e){}cutShake(380);cutEmo('me','exq',1300);cutAnim('doc','hit',{once:1,ms:110});setTimeout(()=>cutEmo('doc','dizzy',1400),500);await Promise.all([cutPush('doc',-.035,300),cutPush('me',.02,300)]);await wait(700);await cutCamBack(300);
 cutLove(1);window.__bgmForce='ep0love';try{SFX.play('ep0love')}catch(e){}await cutCG('assets/ep0/cg_toast.jpg?v=1',{cls:'love',ms:700});
 await epSay(IN('이게 무슨 순정만화 클리셰야.'),IN('그것도 대머리랑.'));
 await cutCGHide(600);cutLove(0);window.__bgmForce='ep0silly';
 await cutAnim('doc','up',{once:1,ms:150});cutAct('doc','doc',CUT.acts.doc.x,CUT.acts.doc.y,'hold',{flip:1});await wait(300);
 await epSay(DO('식빵 물고 부딪혀서 인연임. 우리 동료임.'),ME('네?'));
 await cutWalk('doc',T2.x-.035,T2.y+.03,{spd:.12,end:'idle'});CUT.acts.doc.flip=1;
 await epSay(IN('뭐지. 나 동의한 적 없는데.'));try{SFX.play('ep0ping')}catch(e){}
 await epSay(WA('님앙 동료 생김!! 축하함!!'),WA('이제 출근 ㄱㄱ'));return ep0s10()}
async function ep0s10(){epSave('10');if(!CUT.acts.doc){epClear();cutStart();await cutGo('plaza',.694,.345,3);cutAct('doc','doc',.655,.36,'idle',{flip:1})}
 CUT.trail=[[CUT.acts.doc.x,CUT.acts.doc.y],[T2.x,T2.y]];CUT.follow={who:'doc',gap:.06};
 await cutWalk('me',.50,.335,{spd:.17});CUT.follow=null;await wait(150);try{SFX.play('door')}catch(e){}await cutFade(1,500);return ep0s11()}
async function ep0s11(){epSave('11');epClear();cutStart();window.__bgmForce='ep0silly';await cutGo('ghq1',.5,.92,0);cutAct('doc','doc',.46,.96,'idle',{flip:1});cutAct('suit','suit',.5,.34,'idle');cutFade(0,600);
 CUT.trail=[[.46,.96],[.5,.92]];CUT.follow={who:'doc',gap:.06};await cutWalk('me',.5,.69,{spd:.16});await wait(400);CUT.follow=null;
 cutEmo('suit','ex',1100);await cutWalk('suit',.5,.60,{spd:.42,end:'idle'});
 await epSay(SU('모임! 님 성실함! 오늘은 기본적인 ot 있음!.. 근데 옆에는 뭐임?',3));cutEmo('suit','q',1700);await wait(500);
 await epSay(ME('아, 이분은…'));
 await cutWalk('doc',.55,.66,{spd:.16,end:'idle',face:0});
 await epSay(DO('님아 동료임.'));
 window.__bgmForce=null;cutEmo('me','gloom',1800);await wait(1600);return ep0s12()}
async function ep0s12(){epSave('12');S.ep0=S.ep0||{};
 const d=cutOv('cutfade');d.style.transition=`opacity ${600/(EP0.sp||1)}ms`;d.style.opacity=.85;await wait(700);
 let m=S.roster.find(z=>z.uq==='doctor');if(!m&&!S.ep0.doc){const u=UNIQ.doctor;m=mk(u.base,1);Object.assign(m,{name:u.name,job:u.job,uq:'doctor',qk:(UQQK.doctor||[]).slice(),gr:'R'});m.hp=stats(m).hp;S.roster.push(m)}
 S.ep0.doc=1;S.docGot=1;epSave('12');
 if(m){showAcquire(m);await epWaitFor(()=>!$('#acq'))}
 d.style.opacity=0;await wait(600);window.__bgmForce='ep0silly';
 if(!CUT.acts.suit){epClear();cutStart();await cutGo('ghq1',.5,.69,0);cutAct('suit','suit',.5,.60,'idle');cutAct('doc','doc',.55,.66,'idle')}
 cutEmo('me','sigh',1600);await wait(900);await epSay(IN('…이렇게 동료가 생긴다고?'));try{SFX.play('ep0ping')}catch(e){}
 await epSay(WA('님앙 첫 동료 획득함!!'),WA('ㅊㅋㅊㅋ'));cutAnim('suit','nod',{once:1,ms:260});await wait(500);
 await epSay(SU('아 동료임? ㅇㅋㅇㅋ',2));return ep0s13()}
async function ep0s13(){epSave('13');if(!CUT.acts.suit){epClear();cutStart();await cutGo('ghq1',.5,.69,0);cutAct('suit','suit',.5,.60,'idle');cutAct('doc','doc',.55,.66,'idle')}
 await epSay(SU('암튼 오늘은 ot임!',3),SU('기본적인건 춘식이워치가 알려줄거임!',4),SU('님앙 잘 따라하셈!',3));try{SFX.play('ep0ping')}catch(e){}
 await epSay(WA('님앙!! 신입사원 교육 시작함!!'),WA('시키는대로 하면 됨! 어렵지 않음 ㅎㅎ'));
 await cutWalk('suit',.5,.34,{spd:.2,end:'idle'});CUT.acts.doc&&cutWalk('doc',.44,.72,{spd:.15,end:'idle'});
 cutFace('me',2);T2.face=2;/* 2026-12-24 사용자: 조작 시작할 때 왼쪽을 보고 있었음 → 정면 */cutEnd();T2.face=2;epClear();window.__bgmForce=undefined;S.ep0.tut=S.ep0.tut||1;epSave('T');return ep0Tut()}

/* ===================== 춘식이워치 튜토리얼 ===================== */
function epWaitFor(fn,iv=250){const g=EP0.gen||0;return new Promise(res=>{const w=setInterval(()=>{if((EP0.gen||0)!==g){clearInterval(w);return}/* 처음부터 다시 시작하면 이전 판의 기다림은 멈춤 */let ok=false;try{ok=fn()}catch(e){}if(ok){clearInterval(w);res()}},iv)})}
function campArw(){const F=S.roster.filter(m=>m.fav).slice(0,CAMPSP.length);let i=F.findIndex(m=>m.uq==='kail');if(i<0)i=F.length?0:-1;if(i<0)return [.30,.50];const [x,y]=CAMPSP[i];return [x,y-.065]}
function epObj(t,arrows){S.ep0=S.ep0||{};S.ep0.obj=t||null;CUT.arrow=arrows||null;S.ep0.arw=arrows||null;epHudUpd()}
const epCur=()=>S.ep0&&!S.ep0.done?S.ep0:S.ep1&&!S.ep1.done?S.ep1:null;
const epObjT=()=>{const E=epCur();if(E&&E.obj)return E.obj;if(S.g0&&S.g0.obj&&!S.ep1&&!(typeof sqActObj==='function'&&sqActObj()))return S.g0.obj;{const M=(S.ep8&&!S.ep8.done&&S.ep8.obj)||(S.ep6&&!S.ep6.done&&S.ep6.obj)||(S.ep5&&!S.ep5.done&&S.ep5.obj)||(S.ep4&&!S.ep4.done&&!S.ep4.wait&&S.ep4.obj)||(S.ep3&&!S.ep3.done&&S.ep3.obj)||(S.ep2&&!S.ep2.done&&S.ep2.obj);if(M)return M}const Q=sqActObj();if(Q)return '[서브] '+Q.obj;return typeof mtaxDue==='function'&&mtaxDue()?'세금 납부일! (워치를 눌러 납부)':(typeof ep4Idle==='function'&&ep4Idle())||''};
function epHud(){if(!S.ep0||!S.ep0.watch&&!S.ep0.done)return'';const o=epObjT();return`<button class="ep0w ${typeof mtaxDue==='function'&&mtaxDue()?'due':''}" data-act="ep0w" title="춘식이워치" aria-label="춘식이워치"><img src="assets/ep0/watch_face.png?v=2" alt=""><span class="ep0o" ${o?'':'hidden'}>${esc(o)}</span></button>`}
function epHudUpd(){const b=$('.ep0w .ep0o'),o=epObjT();if(b){b.hidden=!o;b.textContent=o;b.parentNode.classList.toggle('due',typeof mtaxDue==='function'&&mtaxDue())}else if(SCREEN==='village'&&$('#town2')&&S.ep0&&(S.ep0.watch||S.ep0.done)){const sec=$('.townw');if(sec&&!$('.ep0w'))sec.insertAdjacentHTML('beforeend',epHud())}}
(()=>{for(let i=0;i<=11;i++){const im=new Image();im.src='assets/ep0/watch_e'+i+'.png?v=1'}})();
/* 워치 말풍선이 다른 창을 가리지 않게 (QA #4): 장면 밖에서는 다른 대사·획득 연출이 끝난 뒤에 말하고,
   설정 같은 창(#modal)이나 그림 창(.uiov)이 열려 있으면 화면 가운데 대신 왼쪽 아래 작은 말풍선(side)으로 말해요.
   편성창(#ptov)은 원래대로 위쪽에 나와요. */
async function epW(...t){if(!CUT.on){if($('#dlg')||$('#acq'))await epWaitFor(()=>!$('#dlg')&&!$('#acq'),150);
  const win=!EP0.dlgSide&&!CUT.on&&!$('#ptov')&&(($('#modal')&&!$('#modal').hidden)||$('.uiov'));if(win){EP0.dlgSide=1;try{return await epW0(...t)}finally{EP0.dlgSide=0}}}
 return epW0(...t)}
async function epW0(...t){const snd=!document.querySelector('#cutwatch.shake');const b=$('.ep0w');if(b){b.classList.remove('buzz');void b.offsetWidth;b.classList.add('buzz')}await epSay(t.map((x,i)=>{const o=WA(x);if(i===0&&snd)o.snd='ep0ping';return o}))}
/* 튜토리얼 단계 시작 안내: 창이 열려 있으면 닫힌 뒤에 말해요 */
async function epWq(...t){if(modalOpen())await epWaitFor(()=>!modalOpen());return epW(...t)}
function epHook(){if(EP0.hooked)return;EP0.hooked=1;
 for(const k of ['quests','roster','mdet','bag','ginfo','eq']){if(typeof P[k]==='function'){const f=P[k];P[k]=(...a)=>{EP0.ev['p:'+k]=1;return f(...a)}}}
 {const f=openParty;openParty=(...a)=>{EP0.ev.party=1;return f(...a)}}
 {const f=t2Open;t2Open=o=>{if(o&&!tutLk(o))EP0.ev['o:'+o.id]=1;return f(o)}}}
/* 튜토리얼 화살표: 새 마을 지도(T2P.plaza.h)의 건물 문 좌표를 그대로 씀(v3). 건물 위치가 바뀌어도 t3Door만 따라감 */
function tutA(id,o){const d=typeof t3Door==='function'&&t3Door(id);return Object.assign({},o||{},d?{v3:1,plaza:[d[0],d[1]+.012]}:{})}
function tutCam(id){const d=t3Door(id);return cutCam(d[0],d[1]-.08,800)}
/* 신입사원 교육(EP.0) 중에는 마을 건물을 튜토리얼이 안내한 단계부터 열어요. 교육을 마친 세이브(S.ep0.done)는 전부 그대로 열림.
   숫자 = 그 건물이 열리는 튜토리얼 단계(S.ep0.tut). 길드는 처음부터, 5단계 마을 구경 뒤(6)에 소개한 가게들이 열림. */
const TUTLK={tavern:3,clinic:6,kitchen:6,shop:6,alchemy:6,secret:6,store:6,ranch:6,passage:6,forge:7,farm:8,cave:9};
function tutLk(o){if(!o||typeof S==='undefined'||!S||!S.ep0||S.ep0.done||T2.pan!=='plaza')return false;const n=TUTLK[o.id];return n!=null&&(S.ep0.tut||0)<n}
{const f=t2Open;t2Open=o=>{if(!CUT.on&&tutLk(o)){toast('🔒 아직 신입사원 교육 중이에요 · 춘식이워치 안내를 먼저 따라가 주세요');return}return f(o)}}
const modalOpen=()=>($('#modal')&&!$('#modal').hidden)||$('.uiov')||$('#dlg')||$('#acq');
async function ep0Tut(){if(EP0.tut)return;EP0.tut=1;epHook();const g=EP0.gen||0,st=()=>S.ep0.tut;
 const step=n=>{if((EP0.gen||0)!==g)return;/* 지난 판의 튜토리얼이면 새 세이브에 손대지 않음 */S.ep0.tut=n;save()};
 if(SCREEN!=='village')await epWaitFor(()=>SCREEN==='village');
 if(st()<=1){epObj('조이스틱·방향키로 걸어보기',null);document.body.classList.add('tut-joy');const x0=T2.x,y0=T2.y;
  await epW('님앙!! 일단 걸어보셈!','방향키 누르거나 왼쪽 아래 조이스틱 밀면 됨!');
  await epWaitFor(()=>T2.pan!=='ghq1'||Math.hypot((T2.x-x0)*1.33,T2.y-y0)>.1);document.body.classList.remove('tut-joy');
  await epW('님 잘함!!','이제 다음거 ㄱㄱ');step(2)}
 if(st()<=2){epObj('길드 게시판 확인하기',{ghq1:[.155,.555]});EP0.ev={};
  await epWq('게시판 앞에 가서 Z 누르셈!','아니면 게시판 그냥 눌러도 됨! 의뢰 보는 곳임!');
  await epWaitFor(()=>EP0.ev['p:quests']);await epWaitFor(()=>!modalOpen());
  await epW('님 잘함!!','의뢰는 나중에 받으면 됨 ㅎㅎ 깨면 돈 줌!');step(3)}
 const doc=()=>S.roster.find(z=>z.uq==='doctor');
 if(st()<=3){if(!(doc()&&S.party.includes(doc().id))){epObj('수용소 「편성」에서 의사맨 파티에 넣기',tutA('tavern',{ghq1:[.5,.95],camp:[.23,.74]}));
  await epWq('이제 수용소 가서 의사맨 파티에 넣으셈!','수용소 들어가서 「편성」 누르면 됨!','길드 아래쪽 문으로 나가셈 ㄱㄱ');
  await epWaitFor(()=>doc()&&S.party.includes(doc().id));await wait(400);
  if($('#ptov')){EP0.ev={};await epW('님 잘함!! 이제 둘이 같이 싸움!','파티는 최대 4명까지 넣을 수 있음!','오른쪽 아래 작은 칸들이 장비칸임!! 눌러서 장비 확인해보셈!');
   epObj('편성 창 아래 장비칸 눌러서 장비 확인하기',null);await epWaitFor(()=>EP0.ev['p:eq']||!$('#ptov')&&!$('.modal:not([hidden])')&&!modalOpen());
   if(EP0.ev['p:eq']){await wait(500);await epW('여기가 장비칸임!','칸 누르면 장비 끼고 벗을 수 있음! 쎈거 끼셈 ㅎㅎ')}}
  await epWaitFor(()=>!modalOpen());
  if(!EP0.ev['p:eq'])await epW('님 잘함!! 이제 둘이 같이 싸움!','편성 창 아래 장비칸 누르면 장비도 바꿀 수 있음!')}step(4)}
 /* 4단계(공용 숙소에서 용병 목록 보기)는 사용자 요청으로 뺌(2026-12-19). 그 단계에 멈춰 있던 세이브는 바로 5단계로 넘어감 */
 if(st()<=4)step(5);
 if(st()<=5){epObj('수용소 밖 광장으로 나가기',{camp:[.5,.88]});
  await epWq('님앙 이제 마을 구경 ㄱㄱ','밖으로 나가셈!');
  await epWaitFor(()=>SCREEN==='village'&&T2.pan==='plaza'&&!modalOpen());epObj(null);
  cutStart();EP0.dlgTop=1;await wait(300);
  CUT.ptr=tutA('clinic');await tutCam('clinic');await epW('여기 편의점임! 물약이랑 먹을거 사는 곳임!','던전 가기 전에 들르셈!');
  CUT.ptr=tutA('kitchen');await tutCam('kitchen');await epW('춘식이 식당임! 감자로 밥 해먹을 수 있음 ㅎㅎ','밥 먹으면 힘남!');
  CUT.ptr=tutA('cave');await tutCam('cave');await epW('지하철임!! 여기가 던전 입구임!','일은 여기서 하는거임 ㅎㅎ');
  CUT.ptr=tutA('shop');await tutCam('shop');await epW('왼쪽엔 무기 상점이랑 대장간 있음!');
  /* 2026-12-24 사용자: 연금술사 소개 때는 「수상한 비밀창고」를 가리킴 */CUT.ptr=tutA('secret');await tutCam('secret');await epW('여기 수상한 비밀창고에 연금술사 있음!','연금술사한테 가면 동료 소환도 됨!');
  CUT.ptr=tutA('farm');await tutCam('farm');await epW('왼쪽 위는 서울 감자농장임!','감자 키워서 밥 해먹으셈! 농사도 업무임 ㅎㅎ');
  CUT.ptr=null;EP0.dlgTop=0;await cutCamBack(800);cutEnd();step(6)}
 const W2={v3:1,plaza:[.853,.68],ghq1:[.5,.95],camp:[.5,.88]}; /* 새 지도: 동쪽 「수상한 비밀창고」(춘식이 제작소) 문 */
 /* 6단계(수상한 비밀창고 연금술사 만나기)는 사용자 요청으로 교육이 끝난 뒤로 옮김(2026-12-19): 교육 끝난 날 춘식이워치가 비밀창고 가마솥으로 안내 → 서브퀘스트 #05. 6단계에 멈춰 있던 세이브는 바로 7단계로 */
 if(st()<=6)step(7);
 if(st()<=7){epObj('대장간 가보기',tutA('forge',Object.assign({},W2,{west:[.43,.26],lab:[.5,.9]})));EP0.ev={};
  await epWq('다음은 대장간임!','마을 왼쪽 무기 상점 옆에 있음! 가보셈!');
  await epWaitFor(()=>EP0.ev['o:forge']||T2.pan==='smithy');await wait(900);
  await epW('여기가 대장간임!!','던전에서 캔 광석 가져오면 장비 만들어줌!','장비 강화도 여기서 함! 쎄지려면 자주 오셈 ㅎㅎ');
  await epWaitFor(()=>!modalOpen());step(8)}
 if(st()<=8){const FA=tutA('farm',{west:[.93,.5],smithy:[.5,.92],wshop:[.5,.92],lab:[.5,.9],south:[.3,.64],pfarm:[.5,.36],camp:[.5,.88],ghq1:[.5,.95]});epObj('서울 감자농장에서 감자 캐기',FA);
  await epWq('님앙!! 제일 중요한거 알려줌!!','「서울 감자농장」 가서 감자 캐셈!','농부 아저씨가 심어 둔 감자 다 익었다고 함!!');
  await epWaitFor(()=>!!$('#fmov'));await wait(600);
  /* 2026-12-24 사용자: 감자 캔 뒤 씨앗 심기 → 물 주기까지 에피소드에서 직접 해 보기 */
  const T0=Date.now()-1000,fp=()=>(frS().pl||[]).filter(p=>p&&p.t0>=T0);
  epObj('다 자란 감자 눌러서 캐기',FA);
  await epW('다 자란거 누르면 뽑을 수 있음 ㅎㅎ','감자는 밥, 요리, 납품, 연금 소환까지 다 씀!!');
  await epWaitFor(()=>(frS().pl||[]).some((p,i)=>!p&&i<frCap())||fp().length);
  if(!fp().length){epObj('빈 밭 눌러서 씨앗 심기',FA);/* 씨앗이 하나도 없으면 감자 씨앗 3개 */if(!['c','w','p','s'].some(k=>frS().sd[k]>0)){frS().sd.p=(frS().sd.p||0)+3;save();try{frR()}catch(e){}}
   await epW('님 잘함!! 이제 직접 심어 보셈!','빈 밭 누르고 씨앗 고르면 됨!');
   await epWaitFor(()=>fp().length)}
  if(!fp().some(p=>p.w)){epObj('심은 밭 한 번 더 눌러서 물 주기',FA);await epW('심었으면 물 줘야 함!!','심은 밭 한 번 더 누르면 물 줌! 물은 무제한임 ㅎㅎ');
   await epWaitFor(()=>fp().some(p=>p.w))}
  epObj(null);await wait(500);
  await epW('님 잘함!! 이제 진짜 시간으로 자람!! 게임 꺼도 자람!','당근 30분 · 밀 45분 · 감자 1시간 · 고구마 8시간!','다 자란건 안 시드니까 천천히 와도 됨! 씨앗은 편의점에서 팜!!');
  epObj('감자농장 창 닫기',FA);await epWaitFor(()=>!$('#fmov')&&!modalOpen());step(9)}
 if(st()<=9){epObj('지하철 · 던전 입구로 가기',tutA('cave',{south:[.5,.03],pfarm:[.415,.87],west:[.93,.5],smithy:[.5,.92],lab:[.5,.9],ghq1:[.5,.95],camp:[.5,.88]}));
  await epWq('감자 다 캤으면 이제 첫 출근임!! 지하철 가서 던전 ㄱㄱ','들어가면 던전 고르는거 나옴! 광진마트 ㄱㄱ');
  await epWaitFor(()=>SCREEN==='dungeon'&&D);epObj(null);const k0=(S.rec&&S.rec.kills)||0;await wait(1500);
  await epW('님앙 던전임!!','몹한테 가까이 가서 공격 버튼 누르셈!','게이지 꽉 차면 궁극기 쓸 수 있음! 의사맨은 힐해줌 ㅎㅎ','아래 용병 정보창이 화면 가리면 위에 ✥ 잡고 끌어서 옮기셈!','▾ 누르면 작게 접힘! ✥ 두 번 누르면 원래 자리로 돌아감 ㅎㅎ');
  await epWaitFor(()=>((S.rec&&S.rec.kills)||0)>k0||SCREEN!=='dungeon');
  if(SCREEN==='dungeon'){await wait(800);await epW('님 잘함!! 첫 처치 ㅊㅋㅊㅋ','오늘은 1층까지만 하셈!','화면에 「귀환」 누르면 마을로 돌아감!')}
  await epWaitFor(()=>SCREEN==='village'&&!modalOpen());step(10)}
 if(st()<=10){const d0=S.day;epObj('수용소 「벽난로 라운지」에서 하루 마치기',tutA('tavern',{camp:[.5,.43],south:[.5,.03],pfarm:[.415,.87],west:[.93,.5],ghq1:[.5,.95]}));
  await epWq('오늘 일 끝!! 수고하셈 ㅎㅎ','하루 끝내려면 수용소 「벽난로 라운지」 가서 「하루 마치기」 누르면 됨!','자고 나면 다음 날 아침임! 감자도 다시 캘 수 있음!');
  await epWaitFor(()=>S.day>d0&&SCREEN==='village'&&!modalOpen());await wait(800);step(11)}
 if(st()<=11){await wait(400);return ep0End()}}
async function ep0End(){epObj(null);cutStart();await epW('님앙!! 신입사원 교육 끝남!!','이제 정식 직원임!!','앞으로 열심히 일하셈 ㅎㅎ');cutEmo('me','sigh',1600);await wait(900);await epSay(IN('…나 정말 괜찮은 회사에 들어온 거 맞겠지?'));
 await cutFade(1,1200);await cutBanner('신입사원 교육',1);S.ep0.done=1;S.ep0.endDay=S.day;S.ep0.st='END';S.ep0.obj=null;CUT.arrow=null;save();await cutFade(0,900);cutEnd();epClear();window.__bgmForce=undefined;render()}

/* ---------- 시작 · 이어하기 ---------- */
async function ep0Resume(){if(EP0.run||!S.ep0||S.ep0.done)return;EP0.run=1;epHook();try{const st=S.ep0.st||'01';
 if(st==='T'||S.ep0.tut){if(S.ep0.arw&&S.ep0.arw.camp&&S.ep0.arw.camp[0]===.30&&S.ep0.arw.camp[1]===.50)S.ep0.arw.camp=campArw();CUT.arrow=S.ep0.arw||null;cutEnd();return await ep0Tut()}
 const F={'01':ep0s01,'02':ep0s02,'03':ep0s03,'05':ep0s05,'06':ep0s06,'07':ep0s07,'08':ep0s08,'08b':ep0s08b,'09':ep0s09,'10':ep0s09,'11':ep0s11,'12':ep0s12,'13':ep0s13}[st]||ep0s01;
 if(st==='05'){epClear();cutStart();await cutGo('ghq2',EP0SITME[0],EP0SITME[1],1);cutAct('suit','suit',EP0SIT[0],EP0SIT[1],'doc',{hold:2})}
 if(st==='12'||st==='13'){epClear();cutStart();await cutGo('ghq1',.5,.69,0);cutAct('suit','suit',.5,.60,'idle');cutAct('doc','doc',.55,.66,'idle')}
 await F()}catch(e){console.error('EP0',e);cutEnd()}finally{EP0.run=0}}
ACT.ep0w=()=>{if(typeof mtaxDue==='function'&&mtaxDue()&&!(S.ep0&&!S.ep0.done))return openTax();const E=epCur(),o=E&&E.obj;epW(o?'지금 할일: '+o:'지금은 따로 할일 없음 ㅎㅎ',o?'화살표 따라가면 됨!':'마을 구경 ㄱㄱ')};

