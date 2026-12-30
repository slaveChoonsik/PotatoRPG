/* ===================== 책속세계 6층 「백장미 왕자 알폰소」 리마스터 (2026-12-30 사용자 패턴 목록·그림) =====================
   17e 의 BPAT.bboss(가시 덤불·자정·페이지)를 덮어씀. LMAIN.bboss 는 이름표 틀(lMainU) 때문에 남겨 둠.
   1페이즈(3턴 쉬고 다음 패턴): 왕의 명령 → 왕의 검무 → 백장미 정원 / 왕실 근위대(6턴째, 그 뒤 18턴마다)
   체력 50% 「부서진 왕관」 → 2페이즈(3턴 쉼): 왕의 처형 → 왕의 검무(+회전) → 백장미 정원 → 왕의 명령(두 번 연속) / 체력 25%에 실시간 「무릎을 꿇어라」 1번
   - 그림: tools/alfonso/cut.py → assets/book/alf1.webp·alf2.webp(405칸)·al_guard.webp(220칸), assets/boss/al_{rose,sword,mark}.webp
   - 피해 계산·숫자 늦추기는 슈가의 sgHit, 실시간 틀은 28z-cafegame 의 sggBegin/sggEnd(G.ext=1 이면 슈가 그림을 안 그림) */
const ALS=['assets/book/alf1.webp?v=1','assets/book/alf2.webp?v=1'],ALWF=[{d:[0,1],u:[0,1],l:[2,3,4,5]},{d:[9,10],u:[9,10],l:[11,12,13,14]}];
/* 칸 번호 — 1페이즈: 0·1 서기 2~5 걷기 6~11 검무 12 검 꽂기 13 명령 14 검 치켜듦 15 결투 16 맞음 17 무릎(무방비)
              2페이즈: 0~4 왕관 깨짐 5 고개 숙임 6 분노 7 내리누름 8 처형 9·10 서기 11~14 걷기 15~20 검무 */
const ALF=[{i:[0,1],w:[2,3,4,5],d:6,g:12,c:13,s:14,e:14,t:17},{i:[9,10],w:[11,12,13,14],d:15,g:7,c:7,s:6,e:8,t:5}];
const ALCR=[[0,520],[1,900],[2,1300],[3,1750],[4,2750],[5,3350],[6,3950]],ALCRB=1750;   // 왕관 깨지는 장면: 칸과 끝나는 시각(ms), 깨지는 순간
Object.assign(EN.bboss,{ws:ALS[0],S:405,hd:1,lf:0,wf:ALWF[0],rage:null,sty:3.3,pc:'#cfe8c8',pc2:'rgba(255,250,225,.4)',bc:['#fff8f0','#ffe39a','#8adf9a','#ffffff'],pose(u,now){
 const F=ALF[u.alP2?1:0];
 if(u.alCr){const e=now-u.alCr;for(const [f,t] of ALCR)if(e<t)return f;return 6}
 if(D.sgg&&D.sgg.b===u)return F.c;
 if(u.down>0)return F.t;
 const z=u.alAct;if(z){const k=Math.floor((now-z.at)/z.dt);if(k<z.L.length)return z.L[k];u.alAct=null}
 const W=D.warn&&D.warn.u===u.id?D.warn:null;
 if(W&&W.al)return W.al==='waltz'?F.d+W.pf:W.al==='garden'?F.g:W.al==='order'?F.c:W.al==='exec'?(W.second?F.s:F.e):F.i[0];
 if(u.lt&&now-u.lt<460)return F.d+(now-u.lt<150?3:1);
 if(u.ax!=null&&now-(u.at||0)<360)return F.w[Math.floor(now/120)%4];
 return now%1700<1000?F.i[0]:F.i[1]}});
{const _bs=bossScale;bossScale=function(u){const r=_bs.apply(this,arguments);return u&&u.type==='bboss'?1.98:r}}
{const _m=bMid;bMid=function(b){const r=_m.apply(this,arguments);if(b&&b.type==='bboss')r[1]-=58;return r}}
{const _b=bigDraw;bigDraw=function(x,u){if(u&&u.type==='bboss'){const k=u.alP2?1:0;EN.bboss.ws=ALS[k];EN.bboss.wf=ALWF[k]}return _b.apply(this,arguments)}}
delete BTANK.bboss;
/* 왕실 근위 기사 */
EN.al_guard={...EN.slime,n:'왕실 근위 기사',hp:Math.round(EN.slime.hp*2.2),atk:Math.round(EN.slime.atk*1.35),def:Math.round(EN.slime.def*2),xp:Math.round(EN.slime.xp*1.6),gd:[8,16],grid:null,ws:'assets/book/al_guard.webp?v=1',S:220,lf:1,wf:{d:[0],u:[0],l:[1,2],a:[3,4,4,4]},hurt:5,atk2:1};ENMAT.al_guard='metal';
{const _w=walkDraw;walkDraw=function(x,u,q,vx,vy,T,now){if(u&&u.type==='al_guard'){const cx=vx*T+16,by=vy*T+T;x.save();x.translate(cx,by);x.scale(1.75,1.75);x.translate(-cx,-by-1);try{return _w.apply(this,arguments)}finally{x.restore()}}return _w.apply(this,arguments)}}
const alGuards=b=>D.units.filter(z=>z.alg===b.id&&z.on&&z.hp>0);
{const _d=bossDmg;bossDmg=function(u,t){const v=_d.apply(this,arguments);if(t&&t.type==='bboss'&&v>0&&D&&alGuards(t).length){if(!t._gT||performance.now()-t._gT>900){t._gT=performance.now();dpop(t.id,'근위대 보호','skill')}return v*.4}return v}}
{const _w=bossWin;bossWin=function(u){if(u&&u.type==='bboss'&&D)for(const z of D.units)if(z.alg===u.id&&z.on){z.on=false;z.hp=0}return _w.apply(this,arguments)}}

const alIm=k=>bpI('al_'+k),alAct=(u,L,dt=130)=>{u.alAct={at:performance.now(),L,dt}},alK=u=>ALF[u.alP2?1:0];
function alSpr(x,im,S,fr,cx,by,w,h,o={}){if(!im)return;x.save();if(o.a!=null)x.globalAlpha*=Math.max(0,Math.min(1,o.a));x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.translate(cx,by);if(o.f)x.scale(-1,1);if(o.sy)x.scale(1,o.sy);x.drawImage(im,fr*S[0],0,S[0],S[1],-w/2,-h,w,h);x.restore()}
const alDone=u=>{u.lastW=D.turn};
/* 왼쪽·오른쪽 보기만 정함(그림이 옆모습이라 위·아래는 없음) */
const alLook=(u,a)=>{const [cx]=bCen(u);u.face=a.x>=cx?1:3};
const ALN={fan:'왕의 검무 · 앞 베기',side:'왕의 검무 · 양옆 베기',thrust:'왕의 검무 · 찌르기',spin:'왕의 검무 · 회전 베기'};
const ALO={stop:{t:'멈춰라!',s:'숫자가 1일 때 움직이지 마세요 · 공격과 대기는 괜찮아요',m:0},come:{t:'다가오라!',s:'알폰소에게서 두 칸 안으로 들어가세요',m:1},away:{t:'물러서라!',s:'알폰소에게서 네 칸 넘게 떨어지세요',m:2}};
const ALP={
 /* ---- 왕의 검무: 앞 → 양옆 → 찌르기 (→ 회전) ---- */
 waltz(u,act){const steps=act>=2?['fan','side','thrust','spin']:['fan','side','thrust'];let fi=null;
  const go=(u,i)=>{const a=bNearA(u);if(!a)return false;const k=steps[i];if(k!=='side')fi=bFaceTo(u,a);const B=u.big||1,[cx,cy]=bCen(u);let t;
   if(k==='fan')t=bFan(u,fi,3,1.1);else if(k==='side')t=[...bFan(u,(fi+1)%4,3,1.1),...bFan(u,(fi+3)%4,3,1.1)].filter((c,j,A)=>A.findIndex(z=>z[0]===c[0]&&z[1]===c[1])===j);
   else if(k==='spin')t=sgCells(u,d=>d<=3.3);
   else{const [dx,dy]=D4[fi];t=[];for(let j=0;j<B;j++)for(let n=1;n<=9;n++){const X=dx>0?u.x+B-1+n:dx<0?u.x-n:u.x+j,Y=dy>0?u.y+B-1+n:dy<0?u.y-n:u.y+j;if(!dWalk(X,Y))break;t.push([X,Y])}}
   const f0=fi;alLook(u,a);if(!t.length)return i+1<steps.length?go(u,i+1):false;
   if(i===0){sgFirst(u,'al_waltz','나의 검무에 발을 맞춰 보아라.','앞 → 양옆 → 찌르기 순서로 이어서 베어요 · 방금 벤 자리로 옮기면 안전해요');dlog(`${u.name}이(가) 검무를 시작해요! 2턴 뒤 앞 → 양옆 → 찌르기 · 끊을 수 없어요`,'red')}
   return bWarn(u,{k:'al_waltz',al:'waltz',w:k,fi:f0,pf:[0,2,2,0][i],nm:ALN[k].split(' · ')[1],stop:'no',cd:2,t,c:[cx,cy],
    res(u,W){const d=alK(u).d;alAct(u,k==='fan'?[d,d+1,d+1,d+1]:k==='side'?[d+2,d+3,d+3,d+3]:k==='spin'?[d+2,d+1,d+2,d+3,d+3]:[d,d+4,d+4,d+4,d+5],120);const ms=k==='thrust'?q=>90+18*Math.hypot(q.x-cx,q.y-cy):()=>120;sgHit(u,W.t,k==='thrust'?.95:.75,ALN[k],ms);
     sgFx({k:'al_slash',w:k,fi:W.fi,c:[cx,cy],dur:460,g:u.alP2});if(u.alP2)alPetal([cx,cy],k,W.fi);try{SFX.play('slash')}catch(e){}sgBoom(110,k==='thrust'?6:4);
     if(u.hp>0&&u.on&&i+1<steps.length){if(go(u,i+1))return}alDone(u)}})};return go(u,0)},
 /* ---- 백장미 정원: 대각선 줄무늬로 핀 장미가 세 번에 나눠 솟음 ---- */
 garden(u){const s0=Math.floor(Math.random()*3),G=k=>sgCells(u,d=>d<=6.6).filter(([x,y])=>((x+y)%3+3)%3===(s0+k)%3);if(G(0).length<6)return false;
  sgFirst(u,'al_garden','피어나라, 나의 백장미들이여.','장미가 핀 칸에서 가시가 솟아요 · 세 번 이어지니 방금 솟은 자리로 한 칸 옮기세요');
  dlog(`${u.name} 둘레에 백장미가 피어나요! 3턴 뒤 가시가 솟고 두 번 더 이어져요 · 끊을 수 없어요`,'red');
  const go=(u,i)=>bWarn(u,{k:'al_garden',al:'garden',nm:i?'이어지는 가시':'백장미 정원',stop:'no',cd:i?2:3,t:G(i),wv:i,res(u,W){alAct(u,[alK(u).g],420);const [cx,cy]=bCen(u);sgHit(u,W.t,.7,'백장미 가시',a=>80+28*Math.hypot(a.x-cx,a.y-cy),z=>{z.st.slow=Math.max(z.st.slow||0,1)});sgFx({k:'al_rose',t:W.t,c:[cx,cy],dur:1500});sgBoom(140,5);
   if(i<2&&u.hp>0&&u.on)return void go(u,i+1);alDone(u)}});return go(u,0)},
 /* ---- 왕의 명령: 멈춰라 / 다가오라 / 물러서라 ---- */
 order(u,act){const mk=(u,n)=>{const L=D.lead;if(!L)return false;const d=cheb(u,L),P=(d<=2?['away','stop']:d<=5?['come','stop']:['stop']).filter(k=>k!==u.alLO),k=pick(P.length?P:['stop']);u.alLO=k;const O=ALO[k];alLook(u,L);
   const [cx,cy]=bCen(u),t=k==='stop'?[]:lCells((x,y)=>{const q=cheb({x,y},u);if(x>=u.x&&x<u.x+2&&y>=u.y&&y<u.y+2)return false;return k==='come'?q>2&&q<=11:q<=3});
   sgFirst(u,'al_order',null,'왕의 명령은 꼭 따라야 해요 · 화면 위 문양과 글을 보고 움직이세요');dlog(`왕의 명령 「${O.t}」 3턴 뒤 · ${O.s}`,'red');D.alOrd={k,at:performance.now()};
   return bWarn(u,{k:'al_order',al:'order',o:k,nm:O.t.replace('!',''),stop:'no',cd:3,t,c:[cx,cy],mv:new Set(),res(u,W){alAct(u,[alK(u).c],600);const V=onMap('a').filter(a=>a.hp>0&&(k==='stop'?W.mv.has(a.id):inCells(W.t,a)));
    if(V.length){sgHit(u,V.map(a=>[a.x,a.y]),1.05,'왕명을 어긴 벌',()=>160,z=>{z.st.slow=Math.max(z.st.slow||0,2)});sgFx({k:'al_smite',t:V.map(a=>[a.x,a.y]),dur:800});sgBoom(150,7);bSay(u,pick(['왕명을 거역하는가.','감히 내 말을 어기다니.']),900)}
    else{dlog('모두 왕의 명령을 따랐어요! 알폰소의 자세가 흔들려요','ok');u.brk=Math.max(1,(u.brk||0)-30);dpop(u.id,'흔들림','skill');SFX.play('heal')}
    if(u.hp>0&&u.on&&n<(act>=2?1:0)&&mk(u,n+1))return;alDone(u)}})};return mk(u,0)},
 /* ---- 왕의 처형: 거대한 성검 → 십자 → 대각선 ---- */
 exec(u){const A=sgAl();if(!A.length)return false;const a=D.lead&&D.lead.hp>0&&Math.random()<.5?D.lead:pick(A),c=[a.x,a.y],core=lSq(c[0],c[1],1);alLook(u,a);
  const arms=dg=>{const t=[...core],s=new Set(core.map(String));for(const [i,j] of dg?[[1,1],[1,-1],[-1,1],[-1,-1]]:D4)for(let n=2;n<=6;n++){const X=c[0]+i*n,Y=c[1]+j*n;if(!dWalk(X,Y))break;if(!s.has(X+','+Y))t.push([X,Y])}return t};
  sgFirst(u,'al_exec','하늘의 성검이여, 죄인을 벌하라!','그림자 자리에 성검이 꽂히고 십자로 충격이 퍼져요 · 이어서 대각선 차례예요');
  dlog(`하늘에 거대한 성검이 나타났어요! 3턴 뒤 그림자 자리와 십자 방향 · 끊을 수 없어요`,'red');D.alSw={c,st:0};
  const go=(u,sec)=>bWarn(u,{k:'al_exec',al:'exec',second:sec,nm:sec?'성검의 여파':'왕의 처형',stop:'no',cd:sec?2:3,t:arms(sec),c,core,res(u,W){alAct(u,[alK(u).e,alK(u).s],260);const T0=sec?90:240,ms=q=>T0+38*Math.max(0,Math.hypot(q.x-c[0],q.y-c[1])-1);
    const far=W.t.filter(([x,y])=>Math.max(Math.abs(x-c[0]),Math.abs(y-c[1]))>1);const nc=bHitList(u,core).length,nf=bHitList(u,far).length;if(nc)sgHit(u,core,sec?.8:1.35,sec?'성검의 여파':'왕의 처형',ms);if(D&&nf)sgHit(u,far,.85,'성검의 충격파',ms);if(!nc&&!nf)dlog(sec?'성검의 여파를 피했어요!':'왕의 처형을 피했어요!','ok');if(!D)return;
    sgFx({k:'al_shock',t:far,c,T0,dur:900,dg:sec});D.alSw={c,st:sec?2:1,at:performance.now()};sgBoom(T0,sec?7:12,()=>fxBurst(c[0]*32+16,c[1]*32+16,['#fff8e0','#ffe39a','#9affb0'],24,130,800));
    if(!sec&&u.hp>0&&u.on){dlog('꽂힌 성검에서 빛이 새어 나와요! 2턴 뒤 이번엔 대각선','red');return void go(u,1)}alDone(u)}});return go(u,0)}};
const ALORD={1:['order','waltz','garden'],2:['exec','waltz','garden','order']};
function alGuardGo(b){let k=0;for(const dx of [-3,4]){const f=bSpawn('al_guard',b.x+dx,b.y+1,{alg:b.id});if(f){f.hp=f.maxhp=Math.max(1,Math.round(b.maxhp*.055));f.face=2;const [x,y]=C32(f);fxBurst(x,y,['#ffe39a','#fff','#ffd060'],18,70,600);k++}}if(!k)return;
 alAct(b,[alK(b).s],900);SFX.play('roar');sgFirst(b,'al_guard','근위대여, 왕을 지켜라!','근위 기사가 살아 있는 동안 알폰소가 받는 피해가 크게 줄어요 · 기사부터 쓰러뜨리세요');dlog(`왕실 근위대 ${k}명이 나타났어요! 근위대가 있는 동안 알폰소가 받는 피해 −60%`,'red')}
/* ---- 부서진 왕관 ---- */
function alBreak(b){const W0=D;if(D.warn&&D.warn.u===b.id)D.warn=null;D.alSw=null;b.down=0;b.brk=b.brkMax||100;b.act=2;b.inv=1;b.binv=D.turn+1;b.alP2=1;b.alCr=performance.now();b.alI=S.bookClear?Math.floor(Math.random()*ALORD[2].length):0;D.busy=true;D.alBrk=performance.now();try{SFX.play('warn')}catch(e){}
 dlog('알폰소의 왕관에 금이 가기 시작했어요…','red');
 setTimeout(()=>{if(D!==W0)return;bActGo(b,2,'부서진 왕관',null);D.pfx=null;/* 큰 붉은 글자 대신 alHud 가 그림 */b.lastW=D.turn-1;D.shake={at:performance.now(),amp:14};SFX.play('boom');SFX.play('roar');const [cx,cy]=bCen(b);for(let i=0;i<3;i++)fxBurst(cx*32+16,cy*32-70,['#ffd84a','#fff2b0','#ffb02a','#8affa0'],20,150,1000)},ALCRB);
 setTimeout(()=>{if(D!==W0)return;b.alCr=0;D.busy=false;bSay(b,'왕관 따위 없어도… 이 이야기의 왕은 나다!',200)},ALCR[6][1])}
BMUL.bboss=[1,1.05];/* 패턴을 피하느라 때리는 시간이 줄어서 체력은 예전 1.15배 → 1배 */
BPAT.bboss={cd:[3,3],
 init(u){u.marks=[.5,.25];u.alI=S.bookClear?Math.floor(Math.random()*3):0;u.lastW=D.turn-2;u.alG=D.turn+5;D.lb=D.lb||{};D.alSw=null},
 tick(b){if(D.sgg)return;const r=b.hp/b.maxhp;if(b.alEat&&!(b.down>0))b.alEat=0;
  if((b.act||1)===1&&!b.alP2&&r<=.5)return alBreak(b);
  if(b.act===2&&!b.alK&&r<=.25&&!b.binv&&!(b.down>0)&&!D.busy&&!b.alCr){b.alK=1;if(SGG.kneel(b))return}
  if(D.turn>=b.alG&&!(b.down>0)&&!b.binv&&!(D.warn&&D.warn.u===b.id)&&!alGuards(b).length){b.alG=D.turn+18;alGuardGo(b)}},
 start(u){const act=u.act===2?2:1,L=ALORD[act];for(let i=0;i<L.length;i++){const k=L[(u.alI||0)%L.length];u.alI=(u.alI||0)+1;let ok=false;try{ok=ALP[k](u,act)}catch(e){console.error('alfonso',k,e)}if(ok)return true}return false},
 info(b){const n=alGuards(b).length;return n?`근위대 ${n}명 · 받는 피해 −60%`:''}};
/* 「멈춰라」: 마지막 턴에 리더(전술 모드면 조종한 용병)가 움직였는지 기록, AI 동료는 제자리에서만 싸움 */
const alStop=()=>{const W=D&&D.warn;return !!(W&&W.al==='order'&&W.o==='stop'&&W.cd<=1)};
{const _m=move;move=function(){if(!alStop())return _m.apply(this,arguments);const W=D.warn,L=D.lead,X=L.x,Y=L.y,r=_m.apply(this,arguments);if(L&&(L.x!==X||L.y!==Y))W.mv.add(L.id);return r}}
{const _p=pAct;pAct=function(fn){if(!alStop())return _p.apply(this,arguments);const W=D.warn;return _p.call(this,()=>{const L=D.lead,X=L.x,Y=L.y,r=fn();if(L&&(L.x!==X||L.y!==Y))W.mv.add(L.id);return r})}}
{const _a=aAI;aAI=function(u){if(alStop()&&u.hp>0&&!inTele(u.x,u.y)){const e=onMap('e').filter(e=>e.hp>0&&man(u,e)===1)[0]||rngTarget(u);if(e){faceTo(u,e);basicHit(u,e)}return}return _a.apply(this,arguments)}}
{const _c=chainFollow;chainFollow=function(){if(alStop()){D.chained=null;return}return _c.apply(this,arguments)}}

/* ===== 실시간 「무릎을 꿇어라」: 왕관 문양이 내려와 있는 동안 멈추고, 올라간 사이에 알폰소 앞까지 걸어감 ===== */
const ALKSEC=16,ALKSTEP=300,ALKW=750,ALKH=1000;                // 제한 시간(초) · 한 걸음 간격 · 내려오는 예고 · 누르는 시간(ms)
SGG.kneel=function(b){const L=D.chief&&D.chief.on&&D.chief.hp>0?D.chief:D.lead;if(!L)return false;let q=null;
 const near=(X,Y)=>{const r=[];for(let i=0;i<2;i++)r.push([X+i,Y-1],[X+i,Y+2],[X-1,Y+i],[X+2,Y+i]);return r.filter(([x,y])=>dWalk(x,y))};
 for(let X=L.x-11;X<=L.x+10;X++)for(let Y=L.y-4;Y<=L.y+3;Y++){if(!bigFree(X,Y,2,b))continue;const dx=X>L.x?X-L.x:L.x-X-1;if(dx<7||dx>10)continue;const sv=[b.x,b.y];b.x=X;b.y=Y;let dm=99;for(const p of near(X,Y)){const d=sggDist([L.x,L.y],p,new Set);if(d!=null&&d<dm)dm=d}b.x=sv[0];b.y=sv[1];if(dm<7||dm>13)continue;const s=Math.abs(dm-9)+Math.abs(Y-L.y)*.7+(typeof chUi==='function'&&(chUi(X,Y)||chUi(X+1,Y-3))?4:0);if(!q||s<q.s)q={X,Y,s}}
 if(!q)return false;stepUnit(b,q.X,q.Y);b.face=L.x>q.X?1:3;
 const G={k:'kneel',ext:1,ph:'go',pt:0,pd:1500,stun:0,ls:0,back:[],tip:'왕관이 내려오면 멈추고, 올라가면 알폰소 앞으로!',
  tick(G){const left=ALKSEC*1000-G.t,sc=Math.ceil(left/1000);if(sc<=3&&sc!==G.sec&&sc>0){G.sec=sc;SFX.play('ui')}if(left<=0)return alKneelEnd(G,0);
   if(G.t-G.pt>=G.pd){G.pt=G.t;if(G.ph==='go'){G.ph='warn';G.pd=ALKW;SFX.play('warn')}else if(G.ph==='warn'){G.ph='hold';G.pd=ALKH;SFX.play('boom');D.shake={at:performance.now(),amp:5}}else{G.ph='go';G.pd=1300+Math.random()*900}}}};
 dlog('「무릎을 꿇어라」 왕관 문양이 내려와 있을 때 움직이면 짓눌려요 · 올라간 사이에 알폰소 앞까지 가세요 · 그동안 알폰소는 무적이고 공격하지 않아요','red');
 return sggBegin(b,G,'무릎을 꿇어라. 왕의 앞이다.')};
{const _s=sggMove;sggMove=function(dx,dy){const G=D.sgg;if(!G||G.k!=='kneel')return _s.apply(this,arguments);const L=D.lead;if(!L||G.st!=='run'||D.busy||D.dlgLock||$('#dlg')||!$('#modal').hidden)return _s.apply(this,arguments);if(G.t<G.stun)return;
  if(G.ph==='hold'&&G.t-G.pt>140){G.stun=G.t+1200;for(const k in HELD)delete HELD[k];dpop(L.id,'짓눌림!','crit');D.shake={at:performance.now(),amp:7};SFX.play('miss');fxBurst(L.x*32+16,L.y*32+20,['#ffe39a','#8affa0'],12,60,500);const p=G.back.pop();if(p&&!occAt(p[0],p[1])){const f=L.face;stepUnit(L,p[0],p[1]);L.face=f;syncLead(true)}return}
  if(G.t-G.ls<ALKSTEP)return;const X=L.x,Y=L.y;_s.apply(this,arguments);if(D&&D.sgg===G&&(L.x!==X||L.y!==Y)){G.ls=G.t;G.back.push([X,Y]);if(man(G.b,L)===1)alKneelEnd(G,1)}}}
function alKneelEnd(G,ok){const b=G.b;sggEnd(G);if(!D)return;
 if(ok){b.down=3;b.brk=0;D.sgcap={t:'왕의 위압감을 이겨냈다!',at:performance.now()};SFX.play('lvup');const [cx,cy]=bCen(b);fxBurst(cx*32+16,cy*32,['#ffe39a','#8affa0','#fff'],30,130,900);dlog(`${b.name} 앞에 당당히 섰어요! 알폰소가 3턴 동안 무방비예요 · 받는 피해 1.5배`,'gold');bSay(b,'내 위압감을… 견뎌 냈다고?',900);hud();draw();return}
 dlog('왕의 위압감에 짓눌렸어요!','red');sgHit(b,onMap('a').map(a=>[a.x,a.y]),1.3,'무릎을 꿇어라',()=>220,z=>{z.st.slow=Math.max(z.st.slow||0,2)});sgFx({k:'al_smite',t:onMap('a').map(a=>[a.x,a.y]),dur:900});sgBoom(210,11);bSay(b,'그래, 그것이 왕 앞에서의 예의다.',1200);sggSettle(700)}

/* ===================== 그리기 ===================== */
/* 바닥 예고: 붉은 칸 + 금테 */
function alBase(x,T,t,now,a0,urg,rgb='255,40,64'){if(!t.length)return;const S=new Set(t.map(String)),pul=.5+.5*Math.sin(now/(urg?70:170));x.beginPath();for(const [X,Y] of t)x.rect(X*T,Y*T,T,T);x.fillStyle=`rgba(${rgb},${a0+(urg?.18:.08)*pul})`;x.fill();
 x.beginPath();for(const [X,Y] of t){const L=X*T,Q=Y*T;if(!S.has((X-1)+','+Y)){x.moveTo(L,Q);x.lineTo(L,Q+T)}if(!S.has((X+1)+','+Y)){x.moveTo(L+T,Q);x.lineTo(L+T,Q+T)}if(!S.has(X+','+(Y-1))){x.moveTo(L,Q);x.lineTo(L+T,Q)}if(!S.has(X+','+(Y+1))){x.moveTo(L,Q+T);x.lineTo(L+T,Q+T)}}
 x.save();x.lineCap='round';x.strokeStyle='rgba(60,14,20,.85)';x.lineWidth=5;x.stroke();x.strokeStyle='#ffdf8a';x.lineWidth=2.4;x.stroke();x.restore()}
function alBadge(x,cx,cy,n){x.save();x.fillStyle='rgba(16,44,24,.94)';x.beginPath();x.arc(cx,cy,12,0,7);x.fill();x.strokeStyle='#ffdf8a';x.lineWidth=2.6;x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`900 15px ${BFONT}`;x.fillText(n,cx,cy+1);x.restore()}
const alMark=(x,k,cx,cy,w,a)=>alSpr(x,alIm('mark'),[256,256],k,cx,cy+w/2,w,w,{a});
function alRose(x,T,X,Y,fr,o={}){const w=T*(o.w||1.75);alSpr(x,alIm('rose'),[200,200],fr,X*T+T/2,Y*T+T*.72+w*.175,w,w,o)}
function alFloor(x,T,now,W){const urg=W.cd<=1;x.save();
 if(W.al==='waltz'){alBase(x,T,W.t,now,.34,urg);/* 칼끝이 지나갈 길 */const cx=W.c[0]*T+T/2,cy=W.c[1]*T+T/2,A=[-Math.PI/2,0,Math.PI/2,Math.PI];x.strokeStyle=`rgba(255,250,230,${.55+.3*Math.sin(now/120)})`;x.lineWidth=2.6;x.setLineDash([9,7]);x.lineDashOffset=-now/30;
  if(W.w==='thrust'){const [dx,dy]=D4[W.fi];x.beginPath();x.moveTo(cx+dx*T*1.2,cy+dy*T*1.2);x.lineTo(cx+dx*T*9,cy+dy*T*9);x.stroke()}else for(const f of W.w==='fan'?[W.fi]:W.w==='side'?[(W.fi+1)%4,(W.fi+3)%4]:[0,2]){const w=W.w==='spin'?Math.PI/2:.75;x.beginPath();x.arc(cx,cy,T*3,A[f]-w,A[f]+w);x.stroke()}x.setLineDash([])}
 else if(W.al==='garden'){for(const [X,Y] of W.t){x.fillStyle=`rgba(255,30,60,${(urg?.42:.3)+.12*Math.sin(now/(urg?70:170))})`;x.fillRect(X*T+1,Y*T+1,T-2,T-2);x.strokeStyle='rgba(255,223,138,.8)';x.lineWidth=1.6;x.strokeRect(X*T+2,Y*T+2,T-4,T-4)}const fr=Math.max(0,3-W.cd);for(const [X,Y] of W.t.slice().sort((a,b)=>a[1]-b[1]))alRose(x,T,X,Y,fr,{sy:1+.03*Math.sin(now/220+X*2+Y),f:(X*7+Y*3)%2})}
 else if(W.al==='order'){if(W.o==='come'){const b=D.units.find(z=>z.id===W.u);alBase(x,T,W.t,now,.16,urg);if(b){const s=lCells((X,Y)=>cheb({x:X,y:Y},b)<=2);x.beginPath();for(const [X,Y] of s)x.rect(X*T,Y*T,T,T);x.fillStyle=`rgba(120,255,160,${.24+.12*Math.sin(now/170)})`;x.fill()}}else if(W.o==='away')alBase(x,T,W.t,now,.34,urg);
  else for(const a of onMap('a')){const [vx,vy]=vpos(a),r=T*(.62+.06*Math.sin(now/130));x.strokeStyle=urg?`rgba(255,60,70,${.7+.3*Math.sin(now/70)})`:'rgba(255,223,138,.85)';x.lineWidth=3;x.beginPath();x.ellipse(vx*T+T/2,vy*T+T*.86,r,r*.45,0,0,7);x.stroke()}}
 else if(W.al==='exec'){const cx=W.c[0]*T+T/2,cy=W.c[1]*T+T/2;alBase(x,T,W.t,now,.26,urg);x.beginPath();for(const [X,Y] of W.core)x.rect(X*T,Y*T,T,T);x.fillStyle=`rgba(255,20,50,${.22+.12*Math.sin(now/120)})`;x.fill();
  if(!W.second){const k=1-(W.cd-1)/3;x.fillStyle=`rgba(20,6,16,${.3+.35*k})`;x.beginPath();x.ellipse(cx,cy+T*.2,T*(.6+.9*k),T*(.3+.4*k),0,0,7);x.fill()}
  else{const g=x.createRadialGradient(cx,cy,2,cx,cy,T*2);g.addColorStop(0,`rgba(200,255,190,${.6+.25*Math.sin(now/90)})`);g.addColorStop(1,'rgba(255,230,140,0)');x.globalCompositeOperation='lighter';x.fillStyle=g;x.beginPath();x.arc(cx,cy,T*2,0,7);x.fill()}}
 x.restore()}
{const _w=bWarnDraw;bWarnDraw=function(x,T,now,W){if(!W||!W.al)return _w.apply(this,arguments);try{alFloor(x,T,now,W)}catch(e){console.error(e);return _w.apply(this,arguments)}}}
/* 성검 본체 (st 0 공중 · 1 꽂힘 · 2 부서짐) */
function alSword(x,T,now){const s=D.alSw;if(!s)return;const im=alIm('sword'),cx=s.c[0]*T+T/2,by=s.c[1]*T+T*.75,h=T*7.2,w=h*300/520,pad=h*40/520;
 if(s.st===0){const W=D.warn&&D.warn.al==='exec'?D.warn:null;if(!W){D.alSw=null;return}const up=T*(1.6+1.15*W.cd)+Math.sin(now/260)*4;const g=x.createLinearGradient(0,by-up-h,0,by);g.addColorStop(0,'rgba(190,255,190,0)');g.addColorStop(1,'rgba(230,255,200,.35)');x.save();x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(cx-T*.5,by-up-h*.6,T,up+h*.6);x.restore();alSpr(x,im,[300,520],0,cx,by-up+pad,w,h,{a:.72+.1*(3-W.cd)});alBadge(x,cx+T*1.1,by-T*1.6,W.cd);return}
 const e=now-s.at;if(s.st===1){if(e<240){const k=e/240;alSpr(x,im,[300,520],0,cx,by-(1-k*k)*T*3+pad,w,h);return}alSpr(x,im,[300,520],1,cx+(e<520?Math.sin(e/14)*3*(1-(e-240)/280):0),by+pad,w,h);const W=D.warn&&D.warn.al==='exec'?D.warn:null;if(W)alBadge(x,cx+T*1.4,by-T*2.2,W.cd);else if(e>1500)D.alSw=null}
 else{const k=Math.max(0,(e-200)/800);if(k>=1){D.alSw=null;return}alSpr(x,im,[300,520],2,cx+Math.sin(e/12)*2*(1-k),by+pad+k*T*.3,w,h,{a:1-k})}}
/* 베기·가시·충격파·벌 */
function alArc(x,cx,cy,r,a0,a1,k,gr){const n=Math.min(1,k*2.2),f=k<.45?1:1-(k-.45)/.55,b=a0+(a1-a0)*n,s=a0+(a1-a0)*Math.max(0,n-.75);x.save();x.globalCompositeOperation='lighter';x.lineCap='round';for(const [w,c] of [[26,gr?'90,255,130':'255,214,120'],[14,'220,255,215'],[6,'255,255,255']]){x.strokeStyle=`rgba(${c},${(w===26?.35:.85)*f})`;x.lineWidth=w*f+1;x.beginPath();x.arc(cx,cy,r-(26-w)*.12,Math.min(s,b),Math.max(s,b));x.stroke()}x.restore()}
function alFxFloor(x,T,now){for(const f of D.sgfx||[]){const t=now-f.at,e=t/f.dur;if(e<0||e>=1)continue;x.save();
 if(f.k==='al_rose'){for(const [X,Y] of f.t.slice().sort((a,b)=>a[1]-b[1])){const d=t-(80+28*Math.hypot(X-f.c[0],Y-f.c[1]))+70;if(d<0){alRose(x,T,X,Y,2);continue}if(d<330)alRose(x,T,X,Y,3,{sy:d<90?.4+.7*d/90:1.1-.1*Math.min(1,(d-90)/80),w:1.95});else if(d<560)alRose(x,T,X,Y,4,{w:1.95});else alRose(x,T,X,Y,5,{a:1-(d-560)/600,w:1.95})}}
 else if(f.k==='al_shock'){x.globalCompositeOperation='lighter';for(const [X,Y] of f.t){const d=t-f.T0-38*(Math.hypot(X-f.c[0],Y-f.c[1])-1);if(d<0||d>420)continue;const a=1-d/420;x.fillStyle=`rgba(200,255,180,${.7*a})`;x.fillRect(X*T+2,Y*T+2,T-4,T-4);x.fillStyle=`rgba(255,240,170,${a})`;const h=T*1.6*Math.sin(Math.min(1,d/260)*Math.PI);x.beginPath();x.moveTo(X*T+T*.25,Y*T+T*.8);x.lineTo(X*T+T*.5,Y*T+T*.8-h);x.lineTo(X*T+T*.75,Y*T+T*.8);x.fill()}
  if(t>f.T0){const k=Math.min(1,(t-f.T0)/420);x.strokeStyle=`rgba(255,244,190,${1-k})`;x.lineWidth=9*(1-k)+1;x.beginPath();x.ellipse(f.c[0]*T+T/2,f.c[1]*T+T/2,T*(.5+3*k),T*(.35+2.1*k),0,0,7);x.stroke()}}
 x.restore()}}
function alFxTop(x,T,now){for(const f of D.sgfx||[]){const t=now-f.at,e=t/f.dur;if(e<0||e>=1)continue;
 if(f.k==='al_slash'){const cx=f.c[0]*T+T/2,cy=f.c[1]*T+T/2-4,A=[-Math.PI/2,0,Math.PI/2,Math.PI];if(f.w==='fan')alArc(x,cx,cy,T*3,A[f.fi]-1,A[f.fi]+1,e,f.g);else if(f.w==='side'){alArc(x,cx,cy,T*3,A[(f.fi+1)%4]-1,A[(f.fi+1)%4]+1,e,f.g);alArc(x,cx,cy,T*3,A[(f.fi+3)%4]+1,A[(f.fi+3)%4]-1,e,f.g)}else if(f.w==='spin'){alArc(x,cx,cy,T*3.1,-Math.PI/2,Math.PI*1.5,e,f.g);alArc(x,cx,cy,T*2,Math.PI/2,Math.PI*2.5,e,f.g)}
   else{const [dx,dy]=D4[f.fi],n=Math.min(1,e*2.6),a=e<.4?1:1-(e-.4)/.6,L=T*9.5*n;x.save();x.globalCompositeOperation='lighter';x.translate(cx,cy);x.rotate(Math.atan2(dy,dx));for(const [w,c,o] of [[T*1.7,f.g?'90,255,130':'255,214,120',.32],[T*.8,'220,255,215',.7],[T*.28,'255,255,255',1]]){x.fillStyle=`rgba(${c},${o*a})`;x.beginPath();x.moveTo(T*.8,-w/2*a);x.lineTo(L,0);x.lineTo(T*.8,w/2*a);x.closePath();x.fill()}x.restore()}}
 else if(f.k==='al_petal'){const im=alIm('petal');for(const [px,py,d,w] of f.P){const z=t-d;if(z<0||z>820)continue;const i=Math.min(5,Math.floor(z/115)),W2=w*T,q=z/820;alSpr(x,im,[220,220],i,px*T+T/2+(f.f?-1:1)*q*T*.5,py*T+T/2+W2/2-q*T*.35,W2,W2,{f:f.f,a:z>600?1-(z-600)/220:1})}}
 else if(f.k==='al_smite'){for(const [X,Y] of f.t){const cx=X*T+T/2,cy=Y*T+T*.3;if(t<170)alMark(x,4,cx,cy-T*3.2*(1-(t/170)**2),T*1.9,.95);else{const k=(t-170)/(f.dur-170);alMark(x,4,cx,cy,T*(1.9+.8*k),1-k);x.save();x.globalCompositeOperation='lighter';x.strokeStyle=`rgba(255,226,130,${1-k})`;x.lineWidth=6*(1-k)+1;x.beginPath();x.ellipse(cx,Y*T+T*.85,T*(.4+1.3*k),T*(.18+.55*k),0,0,7);x.stroke();x.restore()}}}}}
/* 2페이즈 공격: 칼날이 지나간 자리에서 백장미가 피었다 흩어짐 (2026-12-30 사용자 그림 al_petal, 220칸 6장) */
function alPetal(c,k,fi){if(!D)return;const A=[-Math.PI/2,0,Math.PI/2,Math.PI],P=[],at=(a,r,d,w=2.7)=>P.push([c[0]+Math.cos(a)*r,c[1]-.25+Math.sin(a)*r,d,w]);
 if(k==='basic'){const s=fi===1?1:-1;P.push([c[0]+s*2.3,c[1]-.9,60,2.5],[c[0]+s*3,c[1]-.3,150,1.8])}else if(k==='fan'||k==='side')for(const f of k==='fan'?[fi]:[(fi+1)%4,(fi+3)%4])for(let i=-1;i<=1;i++)at(A[f]+i*.62,2.9,70+(i+1)*70,i?2.4:3);
 else if(k==='spin')for(let i=0;i<7;i++)at(i*.9,3.1,40+i*45,2.5);else for(let i=0;i<5;i++)at(A[fi],2.4+i*1.6,60+i*40,3.1-i*.25);
 sgFx({k:'al_petal',P,f:fi===3,dur:1050})}
/* 평타: 때리는 순간 칼끝에서 */
{const _l=lunge;lunge=function(u,d){_l.apply(this,arguments);try{if(u&&u.type==='bboss'&&u.alP2&&D)alPetal(bCen(u),'basic',u.face===1?1:3)}catch(e){}}}
/* 2026-12-30: 왕의 명령은 화면 위 큰 글자에 이름·남은 턴이 이미 있어 머리 위 이름표를 안 그림(겹침), 왕의 처형은 떨어지는 성검보다 위에 그림 */
let alBdg=0;{const _g=bBadge;bBadge=function(x,T){const W=D&&D.warn;if(W&&!alBdg&&(W.al==='order'||W.al==='exec'))return;return _g.apply(this,arguments)}}
function alTop(x,T,now){const W=D.warn,b=D.units.find(z=>z.type==='bboss'&&z.on&&z.hp>0);if(!b)return;const [vx,vy]=vpos(b);
 /* 근위대 → 왕 보호막 */const L=alGuards(b);if(L.length&&b.intro){x.save();x.globalCompositeOperation='lighter';const cx=(vx+1)*T,cy=(vy+2)*T-T*1.9;for(const g of L){const [gx,gy]=vpos(g);x.strokeStyle=`rgba(255,220,120,${.35+.2*Math.sin(now/160)})`;x.lineWidth=3;x.setLineDash([8,7]);x.lineDashOffset=-now/22;x.beginPath();x.moveTo(gx*T+T/2,gy*T);x.quadraticCurveTo((gx*T+cx)/2,Math.min(gy*T,cy)-T*1.2,cx,cy);x.stroke()}x.setLineDash([]);const r=T*2.35,gr=x.createRadialGradient(cx,cy,r*.55,cx,cy,r);gr.addColorStop(0,'rgba(255,220,120,0)');gr.addColorStop(.85,`rgba(255,220,120,${.2+.07*Math.sin(now/200)})`);gr.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=gr;x.beginPath();x.ellipse(cx,cy,r*.86,r*1.08,0,0,7);x.fill();x.restore()}
 if(W&&W.al==='waltz'&&W.t.length){const m=W.w==='side'||W.w==='spin'?[W.c[0]+.5-.5,W.c[1]+2.6]:W.t.reduce((a,c)=>[a[0]+c[0]/W.t.length,a[1]+c[1]/W.t.length],[0,0]);alBadge(x,m[0]*T+T/2,m[1]*T+T/2,W.cd)}
 if(W&&W.al==='garden')alBadge(x,(vx+1)*T,(vy+2)*T+T*.55,W.cd);
 if(W&&W.al==='order'&&W.o==='stop'&&W.cd<=1&&D.lead){const [lx,ly]=vpos(D.lead);alMark(x,0,lx*T+T/2,ly*T-T*1.35+Math.sin(now/90)*2,T*1.7,.95)}
 alSword(x,T,now);if(W&&W.al==='exec'){alBdg=1;try{bBadge(x,T)}finally{alBdg=0}}
 const G=D.sgg;if(G&&G.k==='kneel'&&D.lead){const p=G.st==='run'?G.ph:'go',e=G.t-G.pt,[lx,ly]=vpos(D.lead);let up=p==='warn'?1-Math.min(1,e/ALKW):p==='hold'?0:Math.min(1,e/250);if(G.st!=='run')up=1;
  /* 짓누르는 왕관: 리더와 동료 위 */if(up<1||p==='hold')for(const a of onMap('a')){const [ax,ay]=vpos(a);alMark(x,4,ax*T+T/2,ay*T-T*(.9+2.4*up),T*(a===D.lead?2:1.5),p==='hold'?1:.35+.6*(1-up))}
  if(G.t<G.stun&&G.st==='run'){x.save();x.font=`900 14px ${BFONT}`;x.textAlign='center';x.lineWidth=4;x.strokeStyle='#3a0a10';x.strokeText('짓눌림',lx*T+T/2,ly*T+T*1.6);x.fillStyle='#ff9a9a';x.fillText('짓눌림',lx*T+T/2,ly*T+T*1.6);x.restore()}
  x.save();bPill(x,(vx+1)*T,vy*T-T*3,'무적','rgba(120,80,200,.95)','#fff');x.restore();x.textAlign='start';x.textBaseline='alphabetic'}}
/* 무릎을 꿇어라: 알폰소 앞 목표 칸·위압감 바닥 */
function alKFloor(x,T,now){const G=D.sgg;if(!G||G.k!=='kneel')return;const b=G.b,hold=G.st==='run'&&G.ph==='hold',[cx,cy]=bCen(b);x.save();const s=lCells((X,Y)=>man(b,{x:X,y:Y})===1);x.beginPath();for(const [X,Y] of s)x.rect(X*T,Y*T,T,T);x.fillStyle=`rgba(120,255,160,${.4+.18*Math.sin(now/150)})`;x.fill();x.strokeStyle='#eafff0';x.lineWidth=2;x.stroke();
 if(D.lead){/* 가야 할 방향 화살표 */const [lx,ly]=vpos(D.lead),dx=cx+.5-lx-.5,dy=cy+.5-ly-.5,n=Math.hypot(dx,dy)||1,o=(now/420)%1;if(!hold&&n>2.5){x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=4;x.lineCap='round';x.lineJoin='round';for(let i=0;i<3;i++){const d=1.1+i*.75+o*.75,px=(lx+.5+dx/n*d)*T,py=(ly+.6+dy/n*d)*T,a=Math.atan2(dy,dx);x.globalAlpha=1-Math.abs(i+o-1.5)/2;x.beginPath();x.moveTo(px-Math.cos(a-.7)*9,py-Math.sin(a-.7)*9);x.lineTo(px,py);x.lineTo(px-Math.cos(a+.7)*9,py-Math.sin(a+.7)*9);x.stroke()}x.globalAlpha=1}}
 if(hold){const e=(G.t-G.pt)/ALKH;x.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const k=(e*1.6+i/3)%1;x.strokeStyle=`rgba(255,214,110,${.55*(1-k)})`;x.lineWidth=5;x.beginPath();x.ellipse((cx+.5)*T,(cy+1)*T,T*13*k,T*8*k,0,0,7);x.stroke()}}x.restore()}
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{if(D){alKFloor(x,T,now);if(D.sgfx)alFxFloor(x,T,now)}}catch(e){console.error(e)}return r}}
{const _b=bossWorld;bossWorld=function(x,T){_b.apply(this,arguments);if(!D)return;try{const now=performance.now();alTop(x,T,now);if(D.sgfx)alFxTop(x,T,now)}catch(e){console.error(e)}}}
/* 화면 고정: 명령 문양 · 무릎을 꿇어라 시간 · 왕관 장면 어둠 */
function alHud(x,cv){const now=performance.now(),W=cv.width,H=cv.height,s=Math.min(W,H)/720,w=D.warn,G=D.sgg;const im=alIm('mark');x.save();x.setTransform(1,0,0,1,0,0);x.textAlign='center';x.textBaseline='middle';
 const txt=(t,X,Y,px,c,o='#1c2a12')=>{x.font=`900 ${Math.round(px)}px ${BFONT}`;x.lineJoin='round';x.lineWidth=px*.28;x.strokeStyle=o;x.strokeText(t,X,Y);x.fillStyle=c;x.fillText(t,X,Y)};
 const top=D.bbR&&now-D.bbR[4]<700?D.bbR[1]+D.bbR[3]:H*.1;
 if(w&&w.al==='order'){const O=ALO[w.o],e=D.alOrd?now-D.alOrd.at:9e9,z=e<260?1.7-.7*e/260:1,urg=w.cd<=1,sz=112*s*z,Y=top+66*s;if(im){x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,O.m*256,0,256,256,W/2-190*s-sz/2,Y-sz/2,sz,sz)}
  txt(urg&&w.o==='stop'?'지금 멈춰!':O.t,W/2+20*s,Y-14*s,44*s*(urg?1+.06*Math.sin(now/70):1),urg?'#ffb0a0':'#fff4c8');txt(O.s,W/2+20*s,Y+26*s,17*s,'#fff');txt(String(w.cd),W/2+215*s,Y-8*s,50*s,urg?'#ff6a5a':'#fff')}
 if(G&&G.k==='kneel'&&G.st!=='intro'){const run=G.st==='run',left=run?Math.max(0,ALKSEC-G.t/1000):ALKSEC,hot=left<=3&&run,hold=run&&G.ph==='hold',wn=run&&G.ph==='warn',Y=H*.17;
  if(hold){x.fillStyle='rgba(20,6,30,.32)';x.fillRect(0,0,W,H)}
  txt(!run?G.tip:hold?'멈춰!':wn?'왕관이 내려온다…':'지금이다! 앞으로!',W/2,Y,(run?46:27)*s*(hold?1+.05*Math.sin(now/50):1),hold?'#ff8a7a':wn?'#ffd86a':run?'#a8ffb8':'#fff4c8');
  const bw=360*s,bh=15*s,by=Y+36*s;x.fillStyle='#1c2a12';x.fillRect(W/2-bw/2-3*s,by-3*s,bw+6*s,bh+6*s);x.fillStyle=hot?'#ff4a4a':'#ffdf8a';x.fillRect(W/2-bw/2,by,bw*left/ALKSEC,bh);txt(String(Math.ceil(left)),W/2+bw/2+34*s,by+bh/2,30*s,hot?'#ff6a5a':'#fff')}
 if(D.alBrk){const e=now-D.alBrk;if(e>ALCR[6][1]+300)D.alBrk=0;else{const k=Math.min(1,e/400)*(e>3700?Math.max(0,1-(e-3700)/500):1),g=x.createRadialGradient(W/2,H*.45,H*.2,W/2,H*.45,H*.85);g.addColorStop(0,'rgba(4,10,6,0)');g.addColorStop(1,`rgba(4,10,6,${.78*k})`);x.fillStyle=g;x.fillRect(0,0,W,H);if(e>=ALCRB&&e<ALCRB+420){x.fillStyle=`rgba(230,255,220,${.8*(1-(e-ALCRB)/420)})`;x.fillRect(0,0,W,H)}
  if(e>ALCRB&&e<3600&&im){const q=(e-ALCRB)/300,a=e>3200?1-(e-3200)/400:1,sz=150*s*(q<1?1.8-.8*q:1);x.globalAlpha=a;x.drawImage(im,5*256,0,256,256,W/2-190*s-sz/2,H*.52-sz/2,sz,sz);txt('부서진 왕관',W/2+50*s,H*.52-8*s,54*s,'#fff4c8');txt('2페이즈',W/2+50*s,H*.52+40*s,22*s,'#a8ffb8');x.globalAlpha=1}}}
 x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
{const _s=bossScreen;bossScreen=function(x,cv){_s.apply(this,arguments);if(!D||!((D.warn&&D.warn.al)||D.sgg||D.alBrk))return;try{alHud(x,cv)}catch(e){console.error(e)}}}
for(const k of ['rose','sword','mark','petal'])GIMG('assets/boss/al_'+k+'.webp?v='+BPV);
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{if(D&&D.units.some(u=>u.type==='bboss'))for(const k of ALS)GIMG(k)}catch(e){}return r}}
