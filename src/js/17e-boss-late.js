/* ===== 보스 전용 패턴 4: 중반·후반 메인 보스 3막 (백장미 왕자 · 발레 듀오 · 겨울마녀 · 아홉 꼬리 신령) + 탱커 시험 =====
   17c의 막 틀(BPAT·bActGo·bossTurn 감싸기)을 그대로 쓰고, 여기서 더하는 것:
   - LMAIN: 막 3개·배율·끊기 타수·막별 주기·광폭화 / 막간 연타 / 탱버(탱커 강타) bTank
   - 예고에 step(u,W): 보스 차례마다 카운트다운 전에 한 번 (대상 따라가기·회전)
   - 맵을 바꾼 칸은 lSetG → D.bmap 에 원래 값, 보스가 쓰러지거나 층을 떠나면 lRestoreG
   - 그림 없이 캔버스 도형으로 그림 (사용자 그림이 오면 바꿈) */
const LMAIN={bboss:{tier:1,need:4,cd:[5,5,4]},pboss:{tier:2,need:5,cd:[5,4,3],ber:45},iboss:{tier:2,need:7,cd:[4,4,3],ber:40},kboss:{tier:2,need:7,cd:[4,3,3],ber:40}};
LMAIN.bboss2=LMAIN.pboss;
/* 보스 QA(12-22, 해금 시점 파티 자동 전투 각 6판): 발레 듀오 Lv25는 광폭화(45턴) 전에 못 잡아 0/6 → 체력 ×.7,
   겨울마녀 Lv40 3/6 → ×1.05/.9, 아홉 꼬리 Lv33 0/6(발톱 한 방에 후열 사망) → ×.8/.65. 물약 챙기면 듀오 3/6·마녀 5/6·여우 4/6 */
Object.assign(BMUL,{bboss:[1.15,1.05],pboss:[.7,1],bboss2:[.7,1],iboss:[1.05,.9],kboss:[.8,.65]});
Object.assign(BCAP,{bboss:.6,pboss:.6,bboss2:.6,iboss:.6,kboss:.6});
Object.assign(BNAME,{bboss:'알폰소'});Object.assign(BFACE,{bboss:'assets/book/bboss_face.png?v=2',pboss:'assets/castle/pboss_face.png?v=2',bboss2:'assets/castle/bboss2_face.png?v=2',iboss:'assets/ice/iboss_face.png?v=2',kboss:'assets/fox/kboss_face.png?v=1'});
Object.assign(BGRG,{cboss:'칼로리 계산… 안 했어…',hboss:'가발… 가발 어디 감…',hboss2:'가발… 가발 어디 감…',bboss:'이런 전개는… 원작에 없었다…!',pboss:'발목… 발목 삐었어…',bboss2:'박자를… 놓쳤다…',iboss:'내 왕관이… 녹는다…?',kboss:'꼬리털… 다 빠지겠네…'});
const BTANK={bboss:'soft',pboss:1,iboss:1,kboss:1};
/* 보스 그림 크기 (칸은 2×2 그대로, 그림만 크게) · 12-boss-big.js bigDraw 에서 씀 */
function bossScale(u){if(!u)return 1;if(LMAIN[u.type]||u.type==='cboss'||u.type==='hboss'||u.type==='hboss2')return 1.75;if(u.type==='joker'||u.type==='fmid')return 1.5;return 1.4}
/* 탱커: 직업 역할에 「탱」이 들어가거나 기사·성기사 (요리사 선택 화면 방패 판정과 같은 기준) */
function isTank(m){if(!m)return false;const j=JOBS[m.job]||{};return['knight','paladin'].includes(m.job)||/탱/.test(j.role||'')}
const tankU=a=>!!(a&&a.m&&isTank(a.m));
const bAl=()=>onMap('a').filter(a=>a.hp>0);
const inCells=(t,a)=>t.some(([x,y])=>x===a.x&&y===a.y);
const bKey=(x,y)=>x+','+y;
function bBoom(a=7){try{SFX.play('boom')}catch(e){}if(D)D.shake={at:performance.now(),amp:a}}
function lHit(u,a,m){let v=0;withB(u,99,0,2,()=>{v=hit(u,a,m)});return v}
function lRaw(a,frac,lb){const v=Math.max(1,Math.round(a.maxhp*frac));a.hp=Math.max(0,a.hp-v);dpop(a.id,'-'+v,'dmg');if(a.hp<=0){a.st={};dlog(`${a.name}이(가) ${lb}에 쓰러졌어요`,'bad')}return v}
/* 여러 줄 대사 (다른 대사가 떠 있으면 끝난 뒤) */
function lSay(lines,delay=700){lines=(lines||[]).filter(l=>l&&l.t);if(!D||!lines.length)return;const W0=D;const go=()=>{if(D!==W0)return;if($('#dlg')||(D.dlgLock&&!D.lSaying)){setTimeout(go,300);return}D.busy=true;D.dlgLock=true;D.lSaying=1;dlgShow(lines).then(()=>{if(D===W0){D.busy=false;D.dlgLock=false;D.lSaying=0;hud()}})};setTimeout(go,delay)}
const LBL=(k,t)=>({get n(){return BNAME[k]||EN[k].n},f:BFACE[k]||'',t}); // 이름은 대사가 뜰 때 읽음 (EP 파일이 나중에 바꾸는 이름: 겨울마녀·여우신)
function lHint(t,once){if(!D)return;D.lb=D.lb||{};D.lb.hinted=D.lb.hinted||{};if(once){if(D.lb.hinted[once])return;D.lb.hinted[once]=1}bHint('💡 '+t)}
function lSetG(x,y,v){if(!D.g[y]||D.g[y][x]==null)return;D.bmap=D.bmap||{};const k=bKey(x,y);if(!(k in D.bmap))D.bmap[k]=D.g[y][x];D.g[y][x]=v}
function lRestoreG(){if(!D||!D.bmap)return;for(const k in D.bmap){const [x,y]=k.split(',').map(Number);if(D.g[y])D.g[y][x]=D.bmap[k]}D.bmap=null}
function bigFree(x,y,B,self){for(let i=0;i<B;i++)for(let j=0;j<B;j++){const X=x+i,Y=y+j;if(!dWalk(X,Y))return false;const o=occAt(X,Y);if(o&&o!==self)return false}return true}
function bigNear(x,y,B,self,r=6){if(bigFree(x,y,B,self))return[x,y];for(let k=1;k<=r;k++)for(let a=-k;a<=k;a++)for(let b=-k;b<=k;b++){if(Math.max(Math.abs(a),Math.abs(b))!==k)continue;if(bigFree(x+a,y+b,B,self))return[x+a,y+b]}return null}
function lCells(f){const t=[];for(let y=0;y<D.H;y++)for(let x=0;x<D.W;x++)if(dWalk(x,y)&&f(x,y))t.push([x,y]);return t}
function lSq(cx,cy,r){const t=[];for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)if(dWalk(cx+i,cy+j))t.push([cx+i,cy+j]);return t}
function lLine(x0,y0,x1,y1){const t=[];const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=1;i<n;i++)t.push([Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n)]);return t}
function lText(x,t,X,Y,sz,col,bd='#000'){x.font=`900 ${sz}px ${BFONT}`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=Math.max(3,sz/5);x.strokeStyle=bd;x.strokeText(t,X,Y);x.fillStyle=col;x.fillText(t,X,Y)}

/* ---------- 대상 고르기 · 가로막기 ---------- */
function lTaunter(u,r){const A=bAl().filter(a=>a.st.taunt&&(r==null||cheb(u,a)<=r));A.sort((a,b)=>(b.st.taunt||0)-(a.st.taunt||0));return A[0]||null}
const BACKB=new Set(['arc','mag','hea']);
function bTarget(u,mode){const A=bAl();if(!A.length)return null;let t;
 if(mode==='tb'){const tt=lTaunter(u,null);if(tt)return tt;return A.slice().sort((a,b)=>thrOf(b)-thrOf(a)||cheb(u,b)-cheb(u,a))[0]}
 if(mode==='near')return A.slice().sort((a,b)=>cheb(a,u)-cheb(b,u))[0];
 if(mode==='far')t=A.slice().sort((a,b)=>cheb(u,b)-cheb(u,a)||(BACKB.has(b.m&&b.m.base)?1:0)-(BACKB.has(a.m&&a.m.base)?1:0))[0];
 else if(mode==='atk')t=A.slice().sort((a,b)=>b.atk-a.atk)[0];
 else if(mode==='heal'){const H=D.healBy||{};t=A.slice().sort((a,b)=>(H[b.id]||0)-(H[a.id]||0)||((b.m&&b.m.base==='hea')?1:0)-((a.m&&a.m.base==='hea')?1:0))[0]}
 else t=A[0];
 const tn=lTaunter(u,6);if(tn&&tn!==t){dlog(`${tn.name}이(가) 도발로 공격을 받아냈어요!`,'ok');return tn}return t}
function lBlock(u,t){const [cx,cy]=bCen(u);for(const [x,y] of lLine(Math.round(cx),Math.round(cy),t.x,t.y)){const o=occAt(x,y);if(o&&o.side==='a'&&o!==t&&o.hp>0){dlog(`${o.name}이(가) 앞을 가로막았어요!${tankU(o)?' (탱커 피해 50%)':''}`,'ok');return{t:o,m:tankU(o)?.5:1}}}return{t,m:1}}

/* ---------- 막 · 예고 · 주기 ---------- */
const lmOf=u=>u&&LMAIN[u.type];
const lMainU=()=>D&&D.units.find(u=>u.on&&u.hp>0&&LMAIN[u.type]&&u.bact);
function lWarn(u,o){const M=lmOf(u)||{};const W=Object.assign({u:u.id,t:[],cd:1,need:M.need||3,stop:'hit',hits:0},o);D.warn=W;try{SFX.play('warn');tut('warn')}catch(e){}
 const st=W.tb?'탱커가 도발로 받아야 해요':W.stop==='no'?'끊을 수 없어요 · 피하세요!':W.stop==='groggy'?'그로기로만 취소할 수 있어요':W.stop==='obj'?`${W.objN||'오브젝트'}을(를) 부수면 사라져요`:W.stop==='taunt'?'탱커가 도발해서 떼어 내세요':`${W.need}타(궁극기 ${Math.ceil(W.need/3)}방)로 끊을 수 있어요`;
 dlog(`${u.name}: ${W.nm}! ${W.cd>1?W.cd+'턴 뒤':'다음 차례에'} — ${st}`,'red');/* 2026-12-30 알폰소 점검: 머리 위 큰 이름표(기술 이름+남은 턴)와 같은 글자가 떠올라 두 번 겹쳐 보였음 → 떠오르는 글자 뺌 */
 if(W.say)lSay(Array.isArray(W.say)?W.say:[LBL(u.type,W.say)],500);return true}
function lPick(u,P){const act=u.act||1,M=lmOf(u);const L=P.pats.filter(p=>(!p.act||p.act.includes(act))&&(!p.who||p.who===u.type)&&(!p.ok||p.ok(u)));
 for(const p of L.filter(p=>p.per)){const per=typeof p.per==='function'?p.per(u,act):p.per;u.pt=u.pt||{};if(u.pt[p.k]==null)u.pt[p.k]=p.first!=null?D.turn-per+p.first:D.turn;if(D.turn-u.pt[p.k]>=per){u.pt[p.k]=D.turn;return p}}
 const cd=M.cd[Math.min(act,M.cd.length)-1];if(u.lastR==null)u.lastR=D.turn-Math.max(0,cd-3);if(D.turn-u.lastR<cd)return null;
 const R=L.filter(p=>!p.per);if(!R.length)return null;u.lastR=D.turn;const pr=R.find(p=>p.prio);if(pr&&u.lastK!==pr.k){u.lastK=pr.k;return pr}u.pi=u.pi||0;const q=R.filter(p=>!p.prio||R.length===1);const r=q.length?q[u.pi++%q.length]:R[0];u.lastK=r.k;return r}
/* 공용 start: 주기 패턴 → 순환 패턴 → (후반) 막간 연타 */
function lStart(u){const P=BPAT[u.type];if(P.pre){const r=P.pre(u);if(r!=null)return r}if(!bAl().some(a=>cheb(a,u)<=12))return false;
 const p=lPick(u,P);if(p){try{if(p.go(u)!==false)return true}catch(e){console.error('lStart',e)}}
 if(lmOf(u).tier===2&&P.inter)P.inter(u);return false}
/* 막 전환 (체력 70% · 35%) + 광폭화 */
function lActTick(b){const P=BPAT[b.type],M=lmOf(b);D.lb=D.lb||{};const r=P.ratio?P.ratio(b):b.hp/b.maxhp,n=r<=.35?3:r<=.7?2:1;
 if(n>(b.act||1)){const A=P.acts[n-1];for(const u of D.units)if(u.on&&u.hp>0&&LMAIN[u.type]&&u!==b){u.act=n;u.inv=1;u.binv=D.turn+1}bActGo(b,n,A.t,null);if(A.say)lSay(A.say,1000);if(P.onAct)P.onAct(b,n)}
 if(M.ber){if(D.lb.berT==null)D.lb.berT=M.ber;if(!D.lb.ber&&--D.lb.berT<=0){D.lb.ber=1;for(const u of D.units)if(u.on&&LMAIN[u.type])u.atk*=3;phaseFx(b,'시간 초과 · 광폭화');dlog(`${b.name}이(가) 광폭화했어요! 공격력 3배`,'red')}}
 if(D.lb.tank0==null)D.lb.tank0=bAl().some(tankU);if(D.lb.tank0&&!D.lb.tankLost&&!bAl().some(tankU)){D.lb.tankLost=1;dlog('도발할 탱커가 없어요! 강한 공격을 막을 수 없어요','red')}}

/* ---------- 막간 연타 · 탱버 ---------- */
function lInter(u){const t=bTarget(u,'far');if(!t||cheb(u,t)<=1)return false;const tn=!!t.st.taunt&&tankU(t);lHit(u,t,tn?.25:.5);const [x,y]=C32(t);fxBurst(x,y,['#ff8ac8','#fff'],8,40,350);return true}
function bTank(o){return{k:o.k,act:o.act,who:o.who,per:o.per,first:o.first,go(u){const t=bTarget(u,'tb');if(!t)return false;
 lWarn(u,{k:o.k,nm:o.n,stop:'no',tb:1,cd:2,tid:t.id,t:[[t.x,t.y]],say:o.say,
  step(b,W){const n=bTarget(b,'tb');if(n&&n.id!==W.tid){W.tid=n.id;dlog(`${n.name}이(가) 도발로 ${W.nm}의 표식을 가져갔어요!`,'ok')}const c=D.units.find(z=>z.id===W.tid);if(c)W.t=[[c.x,c.y]]},
  res(b,W){let t=D.units.find(z=>z.id===W.tid&&z.on&&z.hp>0)||bTarget(b,'tb');if(!t)return;const hits=o.hits||1;
   for(let i=0;i<hits;i++){if(!t||t.hp<=0)break;const r=lTankHit(b,t,o.mul,o.soft);if(o.after)o.after(b,t,r,i);if(o.next)t=o.next(b,t,i)}if(o.end)o.end(b)}});
 if(!bAl().some(tankU))lHint(o.soft?'탱커가 도발하면 이 공격을 대신 받아요':'탱커가 도발로 받아야 하는 공격이에요 · 지금 파티엔 탱커가 없어요','tb'+o.k);else if(o.soft)lHint('탱커가 도발하면 대신 받아요','tb'+o.k)}}}
function lTankHit(b,t,mul,soft){let r;const ta=tankU(t),tn=!!t.st.taunt;
 if(ta&&tn){r='taunt';lHit(b,t,mul*.35);b.brk=Math.max(0,(b.brk||0)-25);if(b.brk<=0&&!b.down){b.down=2;dpop(b.id,'그로기!','crit')}dlog(`${t.name}이(가) 강타를 받아냈어요!`,'gold');dpop(t.id,'받아냄!','heal');const [x,y]=C32(t);fxBurst(x,y,['#9ad0ff','#ffffff','#ffd84a'],16,60,500)}
 else if(ta){r='tank';lHit(b,t,mul*.7);dlog(`${t.name}이(가) 도발 없이 막았어요 (70%)`,'bad')}
 else if(soft){r='soft';lHit(b,t,mul)}
 else{r='raw';const b0=b.boss;b.boss=false;try{lHit(b,t,mul)}finally{b.boss=b0}if(t.hp>0){t.st.expo=2;dpop(t.id,'무방비','crit')}else if(!D.lb.tbWarned){D.lb.tbWarned=1;dlog('탱커가 도발로 받아야 하는 공격이에요','red')}}
 bBoom(7);return r}

/* ---------- 기존 함수 확장 ---------- */
// 예고 step: 보스 차례마다 카운트다운 전에 한 번
{const _t=bossTurn;bossTurn=function(u){try{if(D&&D.warn&&D.warn.u===u.id&&D.warn.step&&!(u.down>0)&&D.warn.stepT!==D.turn){const W=D.warn;W.stepT=D.turn;W.step(u,W);if(D.warn!==W)return true}if(D&&u.duoBack)return true}catch(e){console.error('lstep',e)}return _t.apply(this,arguments)}}
// 받는 피해 보정 · 듀오 그로기로 상대 예고도 취소 · 그로기로 취소될 때 onCut
{const _d=bossDmg;bossDmg=function(u,t,v,cr){const W=D&&D.warn,d0=t&&t.down;v=_d.apply(this,arguments);if(!D||!t||!D.lb)return v;
 if(!t.inv&&LMAIN[t.type]){let k=1;if(t.st.dizzy)k*=1.3;if(t.breathe>0)k*=1.2;const P=BPAT[t.type];if(P&&P.take)k*=P.take(t,u);v*=k}
 if(W&&!d0&&t.down>0){if(D.warn===W&&W.duo&&t.duo&&['groggy','taunt','hit'].includes(bStop(W))){D.warn=null;dlog(`그로기로 ${W.nm}을(를) 취소했어요!`,'gold')}if(D.warn!==W&&W.onCut&&!W._cut){W._cut=1;try{W.onCut(t)}catch(e){console.error(e)}}}
 return v}}
{const _c=bCut;bCut=function(u,W){if(W&&W._cut)return;if(W)W._cut=1;return _c.apply(this,arguments)}}
// 아군이 받는 피해: 무방비·호박 +50%, 보스별 보정(스포트라이트 등)
{const _h=hit;hit=function(u,t,m,o){if(D&&D.lb&&t&&u&&t.side==='a'&&u.side==='e'){let k=1;if(t.st.expo)k*=1.5;if(t.st.pump)k*=1.5;const b=lMainU(),P=b&&BPAT[b.type];if(P&&P.ally)k*=P.ally(t,u);m*=k}return _h.call(this,u,t,m,o)}}
{const _h=hit;hit=function(u,t,m,o){if(D&&t&&t.lk==='tail'&&u&&u.side==='a'){const b=D.units.find(z=>z.type==='kboss'&&z.on);if(b){const [cx,cy]=bCen(b),tx=t.x-cx,ty=t.y-cy,ax=u.x-cx,ay=u.y-cy;if(ax*tx+ay*ty<0){if(!D.lb||!D.lb.tailMsg||performance.now()-D.lb.tailMsg>1500){if(D.lb)D.lb.tailMsg=performance.now();dlog('꼬리는 정면에선 못 베요 · 보스 옆이나 뒤로 돌아가세요','bad')}dpop(t.id,'막힘','skill');return 0}}}return _h.apply(this,arguments)}}
{const _d=doSkill;doSkill=function(u,k,p){const t0=u.st&&u.st.taunt||0;if(D)D.curActor=u;try{return _d.apply(this,arguments)}finally{if(D){D.curActor=null;if(u.side==='a'&&(u.st.taunt||0)>t0){const b=lMainU(),P=b&&BPAT[b.type];if(P&&P.onTaunt)try{P.onTaunt(u)}catch(e){console.error(e)}}}}}}
{const _h=heal;heal=function(t,amt){if(D&&D.curActor&&D.curActor.side==='a'){D.healBy=D.healBy||{};D.healBy[D.curActor.id]=(D.healBy[D.curActor.id]||0)+amt}return _h.apply(this,arguments)}}
// 새 상태: expo 무방비 · pump 호박(행동 불가) · dizzy 어지러움 · charm 매혹 · bthorn 가시
Object.assign(STN,{expo:'무방비',pump:'호박',dizzy:'어지러움',charm:'매혹',bthorn:'가시'});
{const _s=startAct;startAct=function(u){if(u&&u._held){u._held=false;return false}let skip=_s(u);if(!D||u.hp<=0)return skip;const s=u.st;
 if(s.bthorn&&u.hp>0){lRaw(u,.02,'가시');if(--s.bthorn<=0)delete s.bthorn}
 if(u.breathe>0)u.breathe--;for(const k of['expo','pump','dizzy'])if(s[k]&&--s[k]<=0)delete s[k];if(s.pump)skip=true;
 if(s.charm>0&&u.hp>0){if(--s.charm<=0)delete s.charm;dpop(u.id,'매혹','crit');if(u.side==='a'&&u!==D.lead){const v=onMap('a').find(a=>a!==u&&man(a,u)===1);if(v)withB(u,1,0,2,()=>{log(`${u.name}이(가) 매혹되어 ${v.name}을(를) 공격해요!`);hit(u,v,.8)})}skip=true}
 return skip||u.hp<=0}}
// 동료가 피하는 칸: 보스 예고 칸(탱버 제외) + 보스별 장판
{const _i=inTele;inTele=function(x,y){if(_i.apply(this,arguments))return true;if(!D||!D.lb)return false;const W=D.warn;if(W&&W.lb&&!W.tb&&W.t&&W.t.some(([a,b])=>a===x&&b===y))return true;const b=lMainU(),P=b&&BPAT[b.type];return!!(P&&P.danger&&P.danger(x,y))}}
// 동료 AI: 탱커는 탱버·회전 예고 때 도발 궁극기 먼저, 탱버 대상이 된 비탱커는 탱커 쪽으로
{const _a=aAI;aAI=function(u){try{if(D&&D.lb&&u.hp>0){const W=D.warn,b=W&&D.units.find(z=>z.id===W.u);
 if(W&&(W.tb||bStop(W)==='taunt')&&W.k!=='gpdW'&&tankU(u)){const k=u.skills[0];if(k&&(u.gauge||0)>=100&&SK[k].k!=='atk'){const p=plan(u,k);if(!p.err){doSkill(u,k,p);return}}const tg=D.units.find(z=>z.id===W.tid);if(tg&&tg!==u&&cheb(u,tg)>1){const s=stepToward(u,tg.x,tg.y,400,true);if(s){stepUnit(u,...s);return}}}
 if(W&&W.tb&&W.tid===u.id&&!tankU(u)){const tk=bAl().find(tankU);if(tk&&cheb(u,tk)>1){const s=safeStep(u,stepToward(u,tk.x,tk.y,400,true));if(s){stepUnit(u,...s);return}}}
 if(W&&b&&['groggy','obj'].includes(bStop(W))){const k=u.skills[0];if(k&&(u.gauge||0)>=100&&SK[k].k==='atk'){const tg=bStop(W)==='obj'?D.units.find(z=>z.on&&z.hp>0&&z.bobj===W.u&&man(z,u)===1):man(b,u)===1?b:null;if(tg){faceTo(u,tg);const p=plan(u,k);if(!p.err){doSkill(u,k,p);return}}}}}}catch(e){console.error('l aAI',e)}return _a(u)}}
// 보스가 쓰러지면 맵·규칙 원래대로, 층을 옮기면 초기화
{const _w=bossWin;bossWin=function(u){try{if(LMAIN[u.type]){lRestoreG();D.visOv=0;if(D.lb)D.lb.over=1;/* 2026-12-30 알폰소 점검: 예고(페이지 넘기기 등) 중에 쓰러지면 빨간 구역이 남아 동료가 계속 피했음 */if(D.warn&&D.units.some(z=>z.id===D.warn.u&&LMAIN[z.type]))D.warn=null;for(const z of D.units)if(z.bobj&&z.on){z.on=false;z.hp=0}}}catch(e){console.error(e)}return _w.apply(this,arguments)}}
{const _g=genFloor;genFloor=function(){if(D){D.bmap=null;D.lb=null}const r=_g.apply(this,arguments);try{const th=DT();if(th&&D.floor===th.F&&BTANK[th.boss]&&!partyM().some(m=>m.hp>0&&isTank(m)))dlog(BTANK[th.boss]==='soft'?'이 층의 보스는 탱커가 있으면 편해요.':'이 층 보스의 강한 공격은 탱커가 도발로 받아야 해요. 지금 파티엔 탱커가 없어요.','bad')}catch(e){}return r}}
// 던전 선택: 탱커 없는 파티 경고 (막지는 않음)
/* 던전 선택 카드의 노란 탱커 경고는 뺌 (2026-12-23 사용자: 칸을 넘쳐서 전부 안 나오게) — 층 입장 로그·보스 패턴 안내는 그대로 */
// 쓰러짐: 얼음 결정 → 모닥불, 거울·꼬리 부서짐, 듀오 한 명 → 커튼콜
{const _r=reap;reap=function(){try{if(D&&D.units&&D.lb&&!D.lb.over){for(const u of D.units){if(!u.on||u.hp>0)continue;
 if(u.type==='icrys'&&D.lb.cold){(D.lb.fires=D.lb.fires||[]).push({x:u.x,y:u.y,t:3});dlog('얼음 결정이 깨진 자리에 모닥불이 피어났어요! 불가에서 턴을 마치면 냉기가 풀려요','ok')}
 if(u.lk==='mirror'){D.lb.mirDown=D.lb.mirDown||{};D.lb.mirDown[u.mi]=D.turn;dlog('거울이 깨졌어요! 그쪽 레이저가 사라져요','gold')}
 if(u.lk==='tail'){D.lb.seal[u.tk]=1;const b=D.units.find(z=>z.type==='kboss'&&z.on);if(b){b.brk=Math.max(0,(b.brk||0)-50);if(b.brk<=0&&!b.down){b.down=2;dpop(b.id,'그로기!','crit')}}D.lb.tailsCut=(D.lb.tailsCut||0)+1;dlog(`「${TAILN[u.tk]}」를 잘랐어요! 그 패턴이 봉인돼요 · 그로기 게이지 -50`,'gold');if(D.warn&&D.warn.tk===u.tk)D.warn=null}
 if(u.duo){const o=D.units.find(z=>z.duo&&z!==u&&z.on&&z.hp>0);if(o)duoKo(u,o)}}}}catch(e){console.error('l reap',e)}return _r.apply(this,arguments)}}
// 빙판 미끄러짐 · 도리이 순간이동
{const _s=stepUnit;stepUnit=function(u,x,y){const ox=u.x,oy=u.y;_s(u,x,y);if(!D||!D.lb||D.lb.over||u.big||D.lMv)return;const dx=x-ox,dy=y-oy;if(Math.abs(dx)+Math.abs(dy)!==1)return;
 const I=D.lb.ice;if(I&&I.has(bKey(x,y))){D.lMv=1;try{let cx=x,cy=y,n=0;while(I.has(bKey(cx,cy))&&n++<30){const nx=cx+dx,ny=cy+dy;if(!dWalk(nx,ny)||occAt(nx,ny))break;cx=nx;cy=ny}if(cx!==x||cy!==y){u.ax=ox;u.ay=oy;u.x=cx;u.y=cy;u.at=performance.now();dpop(u.id,'미끄러짐!','skill')}}finally{D.lMv=0}}
 const G=D.lb.gates;if(G&&u.side==='a'&&!(D.lb.seal&&D.lb.seal.torii)){const g=G.find(g=>g.a[0]===u.x&&g.a[1]===u.y||g.b[0]===u.x&&g.b[1]===u.y);if(g){const to=g.a[0]===u.x&&g.a[1]===u.y?g.b:g.a,q=freeNear(to[0],to[1],2);if(q){u.x=q[0];u.y=q[1];u.ax=null;dpop(u.id,'도리이!','skill');try{SFX.play('portal')}catch(e){}}}}}}
{const _g=gGain;gGain=function(u,n){if(D&&D.lb&&D.lb.spots&&u&&u.side==='a'&&lInSpot(u.x,u.y))n*=2;return _g(u,n)}}
// 리더가 가시 벽에 부딪히면 벽을 때림 (3번이면 부서짐)
{const _m=move;move=function(dx,dy){try{if(D&&D.lead&&D.lb&&D.lb.thorn&&!D.busy&&!D.dlgLock){const L=D.lead,X=L.x+dx,Y=L.y+dy,k=bKey(X,Y);if(D.lb.thorn[k]!=null){L.face=D4.findIndex(o=>o[0]===dx&&o[1]===dy);return pAct(()=>{lunge(L,L.face);D.lb.thorn[k]++;dpop(L.id,`가시 벽 ${D.lb.thorn[k]}/3`,'skill');try{SFX.play('slash')}catch(e){}if(D.lb.thorn[k]>=3){lSetG(X,Y,0);if(D.bmap)delete D.bmap[k];delete D.lb.thorn[k];dlog('가시 벽을 부쉈어요!','ok')}})}}}catch(e){console.error(e)}return _m.apply(this,arguments)}}
{const _p=pAttack;pAttack=function(){try{if(D&&D.lead&&D.lb&&D.lb.thorn&&!D.busy&&!D.dlgLock){const L=D.lead,[dx,dy]=D4[L.face]||[0,0];if(D.lb.thorn[bKey(L.x+dx,L.y+dy)]!=null&&!frontFoe(L))return move(dx,dy)}}catch(e){console.error(e)}return _p.apply(this,arguments)}}
// 전투 기록 상자(B) 밖에서 회복·피해 숫자를 띄우면 멈추던 문제 방지 (슈가 배달 회복·하트 카드·모발 이식 회복)
{const _f=fx;fx=function(u,t,c){if(!B){try{if(D&&u&&u.id!=null)dpop(u.id,t,c)}catch(e){}return}return _f.apply(this,arguments)}}
// 그리기 연결
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{const b=lMainU();if(b&&D.lb&&!D.lb.over&&BPAT[b.type].under)BPAT[b.type].under(x,T,now||performance.now(),b)}catch(e){console.error('l under',e)}return r}}
{const _w=bossWorld;bossWorld=function(x,T){const r=_w.apply(this,arguments);try{if(!D)return r;const now=performance.now(),b=lMainU();if(b&&D.lb&&!D.lb.over){const P=BPAT[b.type];if(P.over)P.over(x,T,now,b);lInfo(x,T,b)}lTauntDraw(x,T,now);lTbDraw(x,T,now)}catch(e){console.error('l over',e)}return r}}
const TAILN={charm:'매혹의 꼬리',rain:'여우비의 꼬리',torii:'도리이의 꼬리'};
/* 도발 남은 턴 (탱커 머리 위, 1이면 깜빡) */
function lTauntDraw(x,T,now){if(!D||!D.lb)return;for(const a of onMap('a')){if(!a.st.taunt)continue;if(a.st.taunt<=1&&Math.floor(now/250)%2)continue;const [vx,vy]=vpos(a);x.save();bPill(x,vx*T+16,vy*T-20,`도발 ${a.st.taunt}`,a.st.taunt<=1?'#ff5a3a':'#ffb02a','#2a1200');x.restore()}}
/* 탱버 대상 머리 위 방패 + 카운트다운 */
function lTbDraw(x,T,now){const W=D&&D.warn;if(!W||!W.tb)return;const t=D.units.find(z=>z.id===W.tid&&z.on);if(!t)return;const [vx,vy]=vpos(t),cx=vx*T+16,cy=vy*T-30;x.save();x.translate(cx,cy+Math.sin(now/150)*2);x.fillStyle='#ffb02a';x.strokeStyle='#3a1a00';x.lineWidth=2;x.beginPath();x.moveTo(-10,-11);x.lineTo(10,-11);x.lineTo(9,2);x.lineTo(0,11);x.lineTo(-9,2);x.closePath();x.fill();x.stroke();lText(x,String(W.cd||1),0,-1,12,'#fff','#3a1a00');x.restore();x.save();x.globalAlpha=.5+.3*Math.sin(now/120);x.strokeStyle='#ff9a2a';x.lineWidth=3;x.strokeRect(vx*T+2,vy*T+2,T-4,T-4);x.restore()}
/* 보스 머리 위 정보: 광폭화 · 보스별 정보 · 방패 깨짐 */
function lInfo(x,T,b){const [cx,top]=bMid(b),P=BPAT[b.type],parts=[];if(D.lb.berT!=null)parts.push(D.lb.ber?'광폭화!':`광폭화까지 ${D.lb.berT}턴`);if(P.info){const t=P.info(b);if(t)parts.push(t)}if(D.lb.tankLost&&BTANK[b.type])parts.push('도발할 탱커 없음');if(!parts.length)return;
 const sc=bossScale(b);let y=top-T*2.7*1.15*sc*.55;const m=x.getTransform();if(m.d*y+m.f<x.canvas.height*.25)y=top+T*(b.big||1)+T*.9;x.save();bPill(x,cx,y,parts.join(' · '),D.lb.berT!=null&&D.lb.berT<=5&&!D.lb.ber?'rgba(200,30,30,.92)':'rgba(30,20,50,.85)','#ffe8c8');x.restore()}

/* ---------- 그림 도우미 (이모지 대신 캔버스로 그림, 사용자 그림 오면 교체) ---------- */
const lHash=(x,y,k=0)=>{let h=(x*73856093)^(y*19349663)^(k*83492791);h=(h^(h>>>13))*1274126177;return((h^(h>>>16))>>>0)/4294967296};
function lRose(x,cx,cy,r,col='#fff8f4',mid='#f1c4c8'){x.save();x.fillStyle=col;x.strokeStyle='rgba(120,80,90,.55)';x.lineWidth=1;for(let i=0;i<5;i++){const a=i*1.2566-1.57;x.beginPath();x.arc(cx+Math.cos(a)*r*.55,cy+Math.sin(a)*r*.55,r*.55,0,7);x.fill();x.stroke()}x.fillStyle=mid;x.beginPath();x.arc(cx,cy,r*.42,0,7);x.fill();x.strokeStyle='rgba(150,80,90,.6)';x.beginPath();x.arc(cx,cy,r*.22,0,4.5);x.stroke();x.restore()}
function lVine(x,x0,y0,x1,y1,cx1,cy1,w=3,thorn=1){x.lineCap='round';x.strokeStyle='#18240f';x.lineWidth=w+2.2;x.beginPath();x.moveTo(x0,y0);x.quadraticCurveTo(cx1,cy1,x1,y1);x.stroke();x.strokeStyle='#3f6a2c';x.lineWidth=w;x.beginPath();x.moveTo(x0,y0);x.quadraticCurveTo(cx1,cy1,x1,y1);x.stroke();
 if(thorn){x.fillStyle='#d9c79a';for(let t=.2;t<.95;t+=.25){const u=1-t,px=u*u*x0+2*u*t*cx1+t*t*x1,py=u*u*y0+2*u*t*cy1+t*t*y1,dx=2*u*(cx1-x0)+2*t*(x1-cx1),dy=2*u*(cy1-y0)+2*t*(y1-cy1),l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,sd=(t*8|0)%2?1:-1;x.beginPath();x.moveTo(px+dx/l*2,py+dy/l*2);x.lineTo(px-dx/l*2,py-dy/l*2);x.lineTo(px+nx*sd*5,py+ny*sd*5);x.closePath();x.fill()}}}
function lLeaf(x,cx,cy,a,s){x.save();x.translate(cx,cy);x.rotate(a);x.fillStyle='#5d9440';x.strokeStyle='#22361a';x.lineWidth=1;x.beginPath();x.ellipse(0,0,s,s*.45,0,0,7);x.fill();x.stroke();x.restore()}
function lHeart(x,cx,cy,s,col='#ff5a8a'){x.save();x.translate(cx,cy);x.fillStyle=col;x.strokeStyle='#5a1030';x.lineWidth=1.5;x.beginPath();x.moveTo(0,s*.35);x.bezierCurveTo(-s*1.1,-s*.35,-s*.5,-s*1.05,0,-s*.45);x.bezierCurveTo(s*.5,-s*1.05,s*1.1,-s*.35,0,s*.35);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(-s*.35,-s*.45,s*.16,s*.1,-.6,0,7);x.fill();x.restore()}
function lPumpkin(x,cx,cy,s){x.save();x.translate(cx,cy);x.strokeStyle='#5a2a08';x.lineWidth=1.5;for(const [ox,rw] of [[-s*.45,.5],[s*.45,.5],[0,.6]]){x.fillStyle=ox?'#e8781e':'#f58e2a';x.beginPath();x.ellipse(ox,0,s*rw,s*.75,0,0,7);x.fill();x.stroke()}x.fillStyle='#4a7a2a';x.fillRect(-s*.1,-s*1.05,s*.2,s*.38);x.fillStyle='#3a1a04';x.beginPath();x.moveTo(-s*.42,-s*.12);x.lineTo(-s*.18,-s*.12);x.lineTo(-s*.3,-s*.34);x.fill();x.beginPath();x.moveTo(s*.42,-s*.12);x.lineTo(s*.18,-s*.12);x.lineTo(s*.3,-s*.34);x.fill();x.beginPath();x.moveTo(-s*.4,s*.18);x.quadraticCurveTo(0,s*.5,s*.4,s*.18);x.lineTo(s*.2,s*.26);x.lineTo(0,s*.2);x.lineTo(-s*.2,s*.26);x.closePath();x.fill();x.restore()}
function lSlipper(x,cx,cy,s,now){x.save();x.translate(cx,cy);x.globalAlpha=.9;x.fillStyle='rgba(215,240,255,.85)';x.strokeStyle='#ffffff';x.lineWidth=1.5;x.beginPath();x.moveTo(-s,s*.35);x.quadraticCurveTo(-s*.9,-s*.2,-s*.3,-s*.15);x.quadraticCurveTo(s*.2,-s*.1,s*.55,-s*.55);x.lineTo(s*.8,-s*.5);x.lineTo(s*.75,s*.35);x.closePath();x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.9)';x.fillRect(s*.6,-s*.5,s*.12,s*.85);
 const t=now/300;x.fillStyle='#fff';for(let i=0;i<3;i++){const a=t+i*2.1,r=s*(.9+.15*Math.sin(t*1.3+i));x.globalAlpha=.5+.5*Math.sin(t*2+i);x.beginPath();x.arc(Math.cos(a)*r,Math.sin(a)*r*.6-s*.1,1.4,0,7);x.fill()}x.restore()}
function lFlame(x,cx,cy,s,now){x.save();x.translate(cx,cy);const w=Math.sin(now/90)*s*.08;for(const [c,k] of [['#d8431a',1],['#ff9a2a',.72],['#ffe27a',.42]]){x.fillStyle=c;x.beginPath();x.moveTo(-s*.55*k,s*.45);x.quadraticCurveTo(-s*.75*k,-s*.2*k,w,-s*1.05*k);x.quadraticCurveTo(s*.75*k,-s*.2*k,s*.55*k,s*.45);x.closePath();x.fill()}x.fillStyle='#5a3418';x.fillRect(-s*.6,s*.42,s*1.2,s*.16);x.restore()}
function lSnow(x,cx,cy,s,col='#dff4ff'){x.save();x.translate(cx,cy);x.strokeStyle='#123050';x.lineWidth=3.5;x.lineCap='round';const arm=()=>{for(let i=0;i<6;i++){const a=i*1.047;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*s,Math.sin(a)*s);x.stroke()}};arm();x.strokeStyle=col;x.lineWidth=1.6;arm();x.restore()}
/* 가시 덤불 칸 그림 (assets/boss/thorn_*.webp, tools/thorncut.py): 부서진 정도 1 → b1, 2 → b2,
   가로로만 이어지면 가로 덤불, 세로로만 이어지면 세로 덤불(칸마다 다른 부분을 잘라 이어 보이게), 그 밖은 기본·장미 섞어서 */
function thornTile(x,X,Y,px,py,T,TH){if(typeof bpI!=='function')return false;const n=TH[bKey(X,Y)]||0,L=TH[bKey(X-1,Y)]!=null,R=TH[bKey(X+1,Y)]!=null,U=TH[bKey(X,Y-1)]!=null,Dn=TH[bKey(X,Y+1)]!=null;
 const k=n>=2?'thorn_b2':n===1?'thorn_b1':(L||R)&&!(U||Dn)?'thorn_h':(U||Dn)&&!(L||R)?'thorn_v':lHash(X,Y)<.35?'thorn_rose':'thorn_base',im=bpI(k);if(!im)return false;
 const W=im.naturalWidth,H=im.naturalHeight,S2=T*1.18,ox=px-(S2-T)/2,oy=py-(S2-T)*.7;x.save();x.imageSmoothingEnabled=true;
 if(k==='thorn_h'){const sw=Math.min(W,H),sx=(X%3)/2*(W-sw);x.drawImage(im,sx,0,sw,H,ox,oy+(S2-S2*H/sw)/2,S2,S2*H/sw)}
 else if(k==='thorn_v'){const sh=Math.min(W,H),sy=(Y%3)/2*(H-sh);x.drawImage(im,0,sy,W,sh,ox+(S2-S2*W/sh)/2,oy,S2*W/sh,S2)}
 else x.drawImage(im,ox,oy,S2,S2*H/W);x.restore();return true}
/* =================== 책속세계 6층 백장미 왕자 (중반) =================== */
function lReach(b){const d=bfs(D.g,D.lead.x,D.lead.y),B=b.big||1;for(let i=-1;i<=B;i++)for(let j=-1;j<=B;j++){const x=b.x+i,y=b.y+j;if(d[y]&&d[y][x]>=0)return true}return false}
function thornGrow(b){const L=D.lead;if(!L)return null;const [cx,cy]=bCen(b),mx=Math.round((cx+L.x)/2),my=Math.round((cy+L.y)/2),vert=Math.random()<.5;
 for(let k=0;k<12;k++){const ox=mx+R(-3,3),oy=my+R(-3,3),c=[],gap=R(0,6);for(let i=-3;i<=3;i++){if(i===gap-3)continue;const x=vert?ox:ox+i,y=vert?oy+i:oy;if(dWalk(x,y)&&!occAt(x,y))c.push([x,y])}
  if(c.length<4)continue;for(const [x,y] of c)D.g[y][x]=1;const ok=lReach(b);for(const [x,y] of c)D.g[y][x]=0;if(ok)return c}return null}
function thornSet(c){D.lb.thorn=D.lb.thorn||{};for(const [x,y] of c){lSetG(x,y,1);D.lb.thorn[bKey(x,y)]=0}}
function thornClear(){for(const k in D.lb.thorn||{}){const [x,y]=k.split(',').map(Number);if(D.bmap&&k in D.bmap){D.g[y][x]=D.bmap[k];delete D.bmap[k]}}D.lb.thorn={}}
function slipZones(b){const L=lCells((x,y)=>dWalk(x+1,y)&&!occAt(x,y)&&!occAt(x+1,y)&&cheb({x,y},b)>=3&&cheb({x,y},b)<=9);const Z=[];for(let k=0;k<40&&Z.length<2;k++){const c=pick(L);if(c&&!Z.some(z=>Math.abs(z[0]-c[0])+Math.abs(z[1]-c[1])<5))Z.push(c)}return Z.map(([x,y])=>[[x,y],[x+1,y]])}
const onSlip=a=>D.lb.slip&&D.lb.slip.some(z=>z.some(([x,y])=>x===a.x&&y===a.y));
function midnight(b){let n=0;for(const a of bAl()){if(onSlip(a))continue;for(const k of['shield','atkUp','wall','cheer','regen','shu','thorns'])delete a.st[k];a.st.pump=2;dpop(a.id,'호박!','crit');n++}D.lb.pumpAt=performance.now();bBoom(5);try{SFX.play('harp')}catch(e){}dlog(n?`자정! 유리구두 칸 밖의 ${n}명이 호박이 됐어요 (1턴 행동 불가 · 받는 피해 +50%)`:'자정! 모두 유리구두 칸에 있었어요','red');D.lb.slip=slipZones(b);D.lb.clock=6}
BPAT.bboss={cd:[1],cdf:()=>1,
 acts:[{t:'잠자는 공주의 가시성'},{t:'신데렐라의 자정',say:[LBL('bboss','자정이 되면… 모든 마법은 풀린다.')]},{t:'마지막 페이지',say:[LBL('bboss','이 이야기의 마지막 페이지를… 넘기겠다.')]}],
 init(u){u.marks=[.7,.35];D.lb=D.lb||{};D.lb.growAt=D.turn;if(!bAl().some(tankU))lSay([LBL('bboss','방패 하나 없이 왔다고? 무례하군.')],5600);lHint('가시 덤불은 3턴마다 자라요 · 벽에 3번 부딪히면 부서져요','thorn')},
 start:lStart,
 pats:[
  bTank({k:'rose',n:'장미 검무',act:[2,3],per:6,first:2,mul:.3,hits:6,soft:1,say:'장미 검무, 여섯 송이를 받아 보아라!',
   next(b,t){if(t.st.taunt&&tankU(t))return t;const back=bAl().filter(a=>!tankU(a));return pick(back.length?back:bAl())},
   after(b,t,r){if(r==='soft')t.st.bthorn=2},end(b){if(bAl().some(a=>a.st.taunt&&tankU(a))){b.breathe=1;dpop(b.id,'숨 고르기','skill');lSay([LBL('bboss','…방패 뒤에 숨은 기사도도 기사도인가.')],300)}}}),
  {k:'duel',act:[1],go(u){const t0=bTarget(u,'far');if(!t0)return false;const tn=lTaunter(u,6);
   return lWarn(u,{lb:1,k:'duel',nm:'장미 결투',cd:2,tid:t0.id,t:[[t0.x,t0.y]],say:tn?'방패를 든 자가 먼저인가. 좋다.':'그대, 결투를 받아라.',
    step(b,W){const c=D.units.find(z=>z.id===W.tid);if(c)W.t=[[c.x,c.y]]},
    res(b,W){const t=D.units.find(z=>z.id===W.tid&&z.on&&z.hp>0);if(!t)return;let q=null;for(const [dx,dy] of [[1,0],[-2,0],[0,1],[0,-2],[1,1],[-2,-2]]){q=bigNear(t.x+dx,t.y+dy,2,b,1);if(q&&man({x:q[0],y:q[1],big:2},t)===1)break;q=null}if(!q)q=bigNear(t.x,t.y,2,b,3);if(q){b.x=q[0];b.y=q[1];b.ax=null;fxBurst(q[0]*32+32,q[1]*32+32,['#fff','#ffb0c8'],14,60,500)}lHit(b,t,1.6);bBoom(6)}})}},
  {k:'garden',act:[2,3],go(u){const C=lCells((x,y)=>{const d=cheb({x,y},u);return d>=1&&d<=2});return lWarn(u,{lb:1,k:'garden',nm:'가시 정원',cd:1,t:C,res(b,W){D.lb.garden={t:W.t.slice(),n:4};for(const a of bAl())if(inCells(W.t,a))lHit(b,a,.9);dflash(W.t,'#3aa83a');dlog('보스 둘레에 가시 정원이 4턴 동안 남아요','red')}})}},
  {k:'page',act:[3],go(u){const [cx]=bCen(u),A=bAl(),l=A.filter(a=>a.x<cx).length,side=l>=A.length-l?-1:1,half=s=>lCells(x=>s<0?x<cx:x>=cx);
   if(Math.random()<.5){const c=thornGrow(u);if(c){thornSet(c);D.lb.tmpWall=2;dlog('가시 덤불이 다시 자라났어요 (2턴)','red')}}else{D.lb.slip=slipZones(u);D.lb.clock=2;D.lb.mini=1;dlog('짧은 자정이 다가와요! 2턴 안에 유리구두 칸으로','red')}
   return lWarn(u,{lb:1,k:'page',nm:'페이지 넘기기',stop:'no',cd:3,t:half(side),res(b,W){for(const a of bAl())if(inCells(W.t,a))lHit(b,a,1.5);dflash(W.t,'#ffe0a0');bBoom(7);
    lWarn(b,{lb:1,k:'page2',nm:'다음 페이지',stop:'no',cd:2,t:half(-side),res(b2,W2){for(const a of bAl())if(inCells(W2.t,a))lHit(b2,a,1.5);dflash(W2.t,'#ffe0a0');bBoom(7);D.lb.theEnd=performance.now()}})}})}}],
 onAct(b,n){if(n===2){thornClear();D.lb.slip=slipZones(b);D.lb.clock=6;lHint('자정에 유리구두 칸(한 칸에 1명) 밖에 있으면 호박이 돼요','slip')}if(n===3){D.lb.slip=null;D.lb.clock=null}},
 tick(b){lActTick(b);const B=D.lb;if(B.over)return;
  if((b.act||1)===1){if(B.sprout){thornSet(B.sprout.filter(([x,y])=>!occAt(x,y)&&dWalk(x,y)));B.sprout=null;dlog('가시 덤불 벽이 자라났어요!','bad')}else if(D.turn-B.growAt>=3&&Object.keys(B.thorn||{}).length<28){B.growAt=D.turn;B.sprout=thornGrow(b)}}
  if(B.tmpWall&&--B.tmpWall<=0){thornClear();B.tmpWall=0}
  if(B.garden){for(const a of bAl())if(inCells(B.garden.t,a)){lHit(b,a,.3);a.st.slow=Math.max(a.st.slow||0,2);dpop(a.id,'가시','dmg')}if(--B.garden.n<=0)B.garden=null}
  if(B.clock!=null){B.clock--;if(B.clock<=0){midnight(b);if(B.mini||b.act===3){B.clock=null;B.slip=null;B.mini=0}}else if(B.clock<=2)dlog(`자정까지 ${B.clock}턴! 유리구두 칸으로`,'red')}},
 danger(x,y){const B=D.lb;return!!(B.sprout&&B.sprout.some(c=>c[0]===x&&c[1]===y)||B.garden&&B.garden.t.some(c=>c[0]===x&&c[1]===y))},
 info(){const B=D.lb;return B.clock!=null?`자정까지 ${B.clock}턴`:''},
 under(x,T,now){const B=D.lb,TH=B.thorn||{};
  // 가시 정원: 흩날린 꽃잎과 가는 덩굴, 테두리만 붉게 깜빡
  for(const [X,Y] of (B.garden&&B.garden.t)||[]){const px=X*T,py=Y*T;x.fillStyle=`rgba(190,30,60,${.10+.06*Math.sin(now/260)})`;x.fillRect(px,py,T,T);{const im=typeof bpI==='function'&&bpI('thorn_b2');if(im){const h=lHash(X,Y),w=T*1.05;x.save();x.translate(px+T/2,py+T/2);x.rotate((h-.5)*1.2);if(h<.5)x.scale(-1,1);x.globalAlpha=.95;x.drawImage(im,-w/2,-w*im.naturalHeight/im.naturalWidth/2,w,w*im.naturalHeight/im.naturalWidth);x.restore();continue}}x.save();x.globalAlpha=.85;lVine(x,px+3,py+T-5,px+T-4,py+T-9,px+T*.5,py+T*.45,1.6,1);x.restore();for(let i=0;i<2;i++){const h=lHash(X,Y,i);x.save();x.translate(px+6+h*20,py+7+lHash(Y,X,i)*16);x.rotate(h*6);x.fillStyle=i?'#ffe2e8':'#fff6f2';x.strokeStyle='rgba(150,70,90,.5)';x.beginPath();x.ellipse(0,0,4,2.4,0,0,7);x.fill();x.stroke();x.restore()}}
  // 곧 자랄 덩굴: 흐린 덩굴 윤곽
  for(const [X,Y] of B.sprout||[]){const px=X*T,py=Y*T,a=.35+.25*Math.sin(now/160);x.save();x.globalAlpha=a;x.setLineDash([3,3]);x.strokeStyle='#d8ffd0';x.lineWidth=2;x.beginPath();x.moveTo(px+6,py+T-3);x.quadraticCurveTo(px+T*.2,py+T*.3,px+T*.55,py+5);x.moveTo(px+T-6,py+T-3);x.quadraticCurveTo(px+T*.8,py+T*.4,px+T*.4,py+8);x.stroke();x.setLineDash([]);x.restore()}
  // 가시 덤불 벽: 엉킨 가시 덩굴 + 하얀 장미, 이웃 칸과 이어 그림
  const ks=Object.keys(TH).map(k=>k.split(',').map(Number)).sort((a,b)=>a[1]-b[1]);
  for(const [X,Y] of ks){const px=X*T,py=Y*T;x.fillStyle='rgba(20,10,20,.28)';x.beginPath();x.ellipse(px+T/2,py+T-3,T*.5,T*.17,0,0,7);x.fill()}
  for(const [X,Y] of ks){const px=X*T,py=Y*T,h=lHash(X,Y),R=TH[bKey(X+1,Y)]!=null,Dn=TH[bKey(X,Y+1)]!=null;if(thornTile(x,X,Y,px,py,T,TH)){const n=TH[bKey(X,Y)];if(n)lText(x,`${n}/3`,px+16,py+T-6,9,'#fff');continue}if(bpD(x,TH[bKey(X,Y)]?'book_thorn_x':'book_thorn',px+T/2,py+T+2,T*1.12)){const n=TH[bKey(X,Y)];if(n)lText(x,`${n}/3`,px+16,py+T-6,9,'#fff');continue}
   lVine(x,px+2,py+T-4,px+T-3,py+5,px+T*(.2+h*.3),py+T*.2,3.2);lVine(x,px+T-3,py+T-3,px+4,py+7,px+T*(.7-h*.2),py+T*.3,2.8);
   if(R)lVine(x,px+T*.6,py+T*.55,px+T*1.4,py+T*.45,px+T,py+T*.2,2.6);if(Dn)lVine(x,px+T*.45,py+T*.6,px+T*.55,py+T*1.4,px+T*.8,py+T,2.6);
   lLeaf(x,px+T*.3,py+T*.55,h*3,4.5);lLeaf(x,px+T*.72,py+T*.35,-h*3,4);
   if(h<.45)lRose(x,px+T*(.35+h*.4),py+T*(.3+lHash(Y,X)*.3),5.5);
   const n=TH[bKey(X,Y)];if(n){x.save();x.strokeStyle='rgba(255,235,200,.95)';x.lineWidth=1.8;for(let i=0;i<n;i++){x.beginPath();x.moveTo(px+8+i*8,py+6);x.lineTo(px+12+i*8,py+T*.5);x.lineTo(px+7+i*8,py+T-6);x.stroke()}x.restore()}}
  // 유리구두 칸: 바닥 마법진 + 유리구두
  for(const z of B.slip||[]){const [a,b2]=z,cx=(a[0]+b2[0]+1)/2*T,cy=(a[1]+b2[1]+1)/2*T,rx=T*1.05,ry=T*.5;x.save();const g=x.createRadialGradient(cx,cy,2,cx,cy,rx);g.addColorStop(0,'rgba(220,245,255,.55)');g.addColorStop(1,'rgba(160,210,255,.05)');x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill();
   x.strokeStyle=`rgba(255,255,255,${.6+.3*Math.sin(now/220)})`;x.lineWidth=1.5;x.beginPath();x.ellipse(cx,cy,rx-2,ry-2,0,0,7);x.stroke();x.setLineDash([2,4]);x.beginPath();x.ellipse(cx,cy,rx*.7,ry*.7,now/2000,0,7);x.stroke();x.setLineDash([]);x.restore();lSlipper(x,cx,cy-2,8,now)}},
 over(x,T,now,b){const e=D.lb.theEnd?now-D.lb.theEnd:9e9;if(e<2600){const [X,Y]=bMid(b);x.globalAlpha=e<200?e/200:e>2000?(2600-e)/600:1;lText(x,'THE END?',X,Y-T*5,34,'#fff4d0','#5a3a10');x.globalAlpha=1}
  const p=D.lb.pumpAt?now-D.lb.pumpAt:9e9;if(p<600){x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=(1-p/600)*.6;x.fillStyle='#ffa83a';x.fillRect(0,0,x.canvas.width,x.canvas.height);x.restore()}
  for(const a of bAl())if(a.st.pump){const [vx,vy]=vpos(a);lPumpkin(x,vx*T+16,vy*T+4+Math.sin(now/200)*1.5,10)}}};

/* 2026-12-30 알폰소 점검: 동료 AI가 유리구두 칸을 몰라서 자정마다 4명 다 호박(1턴 행동 불가·받는 피해 +50%)이 됐음
   → 자정까지 남은 턴이 그 칸까지 거리만큼 줄면 동료는 가장 가까운 빈 유리구두 칸으로 걸어감 (한 칸에 한 명, 조종하는 리더는 직접) */
function slipGo(u){const B=D&&D.lb;if(!B||B.over||B.clock==null||!B.slip||!u||u===D.lead||u.hp<=0||u.side!=='a'||onSlip(u))return false;
 if(u.st&&(u.st.pump||u.st.stun||u.st.freeze||u.st.sleep))return false;
 const taken=new Set(bAl().filter(a=>a!==u&&a._slipT&&a._slipT.t===D.turn).map(a=>a._slipT.k));
 let best=null;for(const z of B.slip)for(const [x,y] of z){const k=bKey(x,y);if(taken.has(k))continue;const o=occAt(x,y);if(o&&o!==u)continue;const d=bfs(D.g,x,y),n=d[u.y]&&d[u.y][u.x];if(n==null||n<0)continue;if(!best||n<best.n)best={x,y,k,n,d}}
 if(!best||best.n+2<B.clock)return false;u._slipT={t:D.turn,k:best.k};
 let st=null,sn=best.n;for(const [dx,dy] of D4){const X=u.x+dx,Y=u.y+dy,n=best.d[Y]&&best.d[Y][X];if(n==null||n<0||n>=sn||occAt(X,Y))continue;sn=n;st=[X,Y]}
 if(!st)return false;stepUnit(u,st[0],st[1]);if(best.n<=1)dpop(u.id,'유리구두!','skill');return true}
{const _a=aAI;aAI=function(u){try{if(D&&D.lb&&lMainU()&&lMainU().type==='bboss'&&slipGo(u))return}catch(e){console.error('slip',e)}return _a.apply(this,arguments)}}

/* =================== 궁성 6층 발레 듀오 (후반) =================== */
const duoP=()=>D.units.find(z=>z.type==='pboss'&&z.on&&z.hp>0),duoB=()=>D.units.find(z=>z.type==='bboss2'&&z.on&&z.hp>0);
const lInSpot=(x,y)=>!!(D&&D.lb&&D.lb.spots&&D.lb.spots.some(s=>Math.max(Math.abs(s.x-x),Math.abs(s.y-y))<=1));
const lSpotOn=u=>{for(let i=0;i<(u.big||1);i++)for(let j=0;j<(u.big||1);j++)if(lInSpot(u.x+i,u.y+j))return true;return false};
function duoSpots(n){const L=lCells(()=>true),S2=[];for(let i=0;i<n;i++){const c=pick(L);if(c)S2.push({x:c[0],y:c[1],n:null,goal:c})}return S2}
function duoKo(u,o){if(D.lb.ko)return;u.hp=0;u.on=false;D.lb.ko={u,at:D.turn};D.warn=null;D.lb.gpd=null;
 /* 2026-12-27 QA: 2막 교대 중에 무대 위 프리마가 쓰러지면 남은 쪽이 백스테이지(무적·턴 안 셈)라 커튼콜이 영원히 안 끝나고 전투가 멈췄음
    → 쓰러진 자리 옆 무대로 바로 나오게(무적 풀림) */
 if(o.duoBack||o.inv){o.duoBack=0;o.inv=0;const q=bigNear(u.x,u.y,2,o,6);if(q){o.ax=o.x;o.ay=o.y;o.at=performance.now();o.x=q[0];o.y=q[1]}dlog(`${o.name}이(가) 백스테이지에서 뛰쳐나왔어요!`,'red')}
 lWarn(o,{k:'curtain',nm:'커튼콜',stop:'groggy',cd:3,t:[],duo:1,say:'무대는 아직 안 끝났어!',
  res(b){const k=D.lb.ko;if(!k||k.dead)return;const q=bigNear(k.u.x,k.u.y,2,null,8)||bigNear(b.x+2,b.y,2,null,8);if(!q)return;Object.assign(k.u,{x:q[0],y:q[1],ax:null,on:true,hp:Math.round(k.u.maxhp*.5),st:{},down:0,brk:k.u.brkMax});D.units.push(k.u);D.lb.ko=null;phaseFx(b,'커튼콜 · 부활');dlog(`${k.u.name}이(가) 체력 50%로 다시 무대에 섰어요!`,'red')},
  onCut(){if(D.lb.ko){D.lb.ko.dead=1;dlog('커튼콜을 막았어요! 이제 남은 한 명만 쓰러뜨리면 돼요','gold')}}});
 dlog(`${u.name}이(가) 쓰러졌어요! 3턴 안에 ${o.name}을(를) 쓰러뜨리거나 그로기를 걸지 않으면 부활해요`,'red')}
function duoPlace(G){for(const [u,o] of [[duoP(),0],[duoB(),Math.PI]]){if(!u)continue;const a=G.ang+o;u.ax=u.x;u.ay=u.y;u.at=performance.now();u.x=Math.round(G.ax+Math.cos(a)*3-.5);u.y=Math.round(G.ay+Math.sin(a)*3-.5)}}
function duoSector(G,a0,a1){const lo=Math.min(a0,a1),hi=Math.max(a0,a1),inA=(a,l,h)=>{a=((a-l)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);return a<=h-l+.05};return lCells((x,y)=>{const d=Math.hypot(x-G.ax,y-G.ay);if(d<1.6||d>3.6)return false;const a=Math.atan2(y-G.ay,x-G.ax);return inA(a,lo,hi)||inA(a,lo+Math.PI,hi+Math.PI)})}
function duoLand(){for(const u of [duoP(),duoB()]){if(!u)continue;const q=bigNear(u.x,u.y,2,u,8);if(q){u.x=q[0];u.y=q[1]}}}
function duoBreak(){D.lb.gpd=null;if(D.warn&&['spin','gpdW'].includes(D.warn.k))D.warn=null;for(const u of [duoP(),duoB()]){if(!u)continue;u.st.stun=Math.max(u.st.stun||0,1);u.st.dizzy=2;u.brk=Math.max(0,(u.brk||0)-30);dpop(u.id,'어지러움','crit')}duoLand();lSay([LBL('pboss','어, 어지러워…'),LBL('bboss2','손을… 놓쳤다…')],200);dlog('두 프리마의 손이 풀렸어요! 1턴 동안 어지러움 · 받는 피해 +30%','gold')}
function duoSpin(){const P=duoP(),B=duoB();if(!P||!B)return false;const [m1,m2]=[bCen(P),bCen(B)];let ax=Math.round(((m1[0]+m2[0])/2)*.6+D.W/2*.4),ay=Math.round(((m1[1]+m2[1])/2)*.6+D.H/2*.4);const q=freeNear(ax,ay,6)||[ax,ay];D.lb.gpd={ax:q[0],ay:q[1],ang:0,dir:1,n:0,rev:P.act===3};
 lHint('회전이 시작되면 탱커가 도발(보스 4칸 안)해서 손을 떼어 낼 수 있어요 · 축 바로 옆 칸은 안전해요','gpd');
 return lWarn(P,{lb:1,k:'gpdW',nm:'그랑 파 드 되',stop:'taunt',cd:3,duo:1,t:[],step(){const G=D.lb.gpd;if(!G)return;for(const [u,o] of [[duoP(),0],[duoB(),Math.PI]]){if(!u)continue;const gx=Math.round(G.ax+Math.cos(G.ang+o)*3-.5),gy=Math.round(G.ay+Math.sin(G.ang+o)*3-.5);for(let i=0;i<2;i++){const dx=Math.sign(gx-u.x),dy=Math.sign(gy-u.y);if(!dx&&!dy)break;const c=[[dx,dy],[dx,0],[0,dy]].find(([a,b])=>(a||b)&&bigFree(u.x+a,u.y+b,2,u));if(!c)break;u.ax=u.x;u.ay=u.y;u.at=performance.now();u.x+=c[0];u.y+=c[1]}}},say:[LBL('pboss','손 잡아, 블루! 한 바퀴만 더~♪'),LBL('bboss2','박자 맞춰. 하나, 둘, 셋, 넷.')],onCut(){duoBreak()},
  res(b){const G=D.lb.gpd;if(!G)return;duoPlace(G);lWarn(b,{lb:1,k:'spin',nm:'회전',stop:'taunt',cd:4,duo:1,t:duoSector(G,G.ang,G.ang+G.dir*Math.PI/2),onCut(){duoBreak()},
   step(b2,W){const G=D.lb.gpd;if(!G)return;const a0=G.ang,a1=a0+G.dir*Math.PI/2,C=duoSector(G,a0,a1);for(const a of bAl())if(inCells(C,a)){lHit(b2,a,1.2);const ta=Math.atan2(a.y-G.ay,a.x-G.ax)+G.dir*Math.PI/2,nx=a.x+Math.round(Math.cos(ta)),ny=a.y+Math.round(Math.sin(ta));if(dWalk(nx,ny)&&!occAt(nx,ny)){stepUnit(a,nx,ny);if(a===D.lead)syncLead(true)}}
    dflash(C,'#ff9ad0');bBoom(4);G.ang=a1;G.n++;if(G.rev&&G.n===1){G.flip=performance.now();dlog('다음 차례에 회전 방향이 바뀌어요!','red')}if(G.rev&&G.n===2){G.dir*=-1;G.flip=performance.now();dlog('회전 방향이 바뀌었어요!','red')}duoPlace(G);W.t=duoSector(G,G.ang,G.ang+G.dir*Math.PI/2)},
   res(b2){const G=D.lb.gpd;D.lb.gpd=null;if(!G)return;const ring=lCells((x,y)=>Math.abs(Math.hypot(x-G.ax,y-G.ay)-3)<.7);for(const a of bAl())if(inCells(ring,a))lHit(b2,a,1.4);dflash(ring,'#ffd0f0');bBoom(8);D.lb.inStripe={t:2,ax:G.ax,ay:G.ay};lSay([LBL('pboss','브라보~!'),LBL('bboss2','브라보~!')],300);duoLand()}})}})}
function duoSwap(){const P=duoP(),B=duoB();if(!P||!B)return false;const out=P.duoBack?B:P,inn=P.duoBack?P:B,t=bTarget(inn,'near');if(!t)return false;
 const [o1,o2]=bCen(out),[i1,i2]=bCen(inn),mx=(o1+i1)/2,my=(o2+i2)/2,rr=Math.max(1.5,Math.hypot(o1-i1,o2-i2)/2),a0=Math.atan2(o2-my,o1-mx),arc=lCells((x,y)=>{const d=Math.hypot(x-mx,y-my);if(Math.abs(d-rr)>1)return false;let a=Math.atan2(y-my,x-mx)-a0;a=((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);return a<=Math.PI+.05});
 return lWarn(out,{lb:1,k:'swap',nm:'회전 교대',stop:'no',cd:1,t:lSq(t.x,t.y,1).concat(arc),duo:1,res(b,W){for(const a of bAl())if(inCells(arc,a))lHit(b,a,1);dflash(arc,'#ffd0f0');const q=bigNear(t.x-1,t.y-1,2,inn,4);inn.duoBack=0;inn.inv=0;if(q){inn.x=q[0];inn.y=q[1];inn.ax=null}const LZ=lSq(t.x,t.y,1);for(const a of bAl())if(inCells(LZ,a))lHit(inn,a,1);dflash(LZ,'#ffb0e0');bBoom(6);
  out.duoBack=1;out.inv=1;const top=lCells((x,y)=>bigFree(x,y,2,out)).sort((p,q)=>p[1]-q[1]||Math.abs(p[0]-D.W/2)-Math.abs(q[0]-D.W/2))[0];if(top){out.x=top[0];out.y=top[1];out.ax=null}dlog(`${out.name}이(가) 백스테이지로, ${inn.name}이(가) 무대로!`,'red')}})}
BPAT.pboss={cd:[1],cdf:()=>1,
 acts:[{t:'스포트라이트'},{t:'교대 공연'},{t:'피날레'}],
 ratio(){const U=D.units.filter(z=>z.duo);let h=0,m=0;for(const z of U){h+=z.on?Math.max(0,z.hp):0;m+=z.maxhp}if(D.lb.ko&&!U.includes(D.lb.ko.u))m+=D.lb.ko.u.maxhp;return m?h/m:1},
 init(u){if(u.type!=='pboss')return;u.marks=[.7,.35];u.duo=1;D.lb=D.lb||{};let b=D.units.find(z=>z.type==='bboss2'&&z.on);
  if(b){const q=bigNear(b.x,b.y,2,b,8);if(q){b.x=q[0];b.y=q[1]}Object.assign(b,{boss:true,big:2,duo:1,intro:1,landed:1,landAt:0,aware:true,still:true});b.maxhp=Math.round(u.maxhp*.9/1.3);b.hp=b.maxhp;bInit(b);bActInit(b);b.marks=[.7,.35];b.one=1}
  D.lb.spots=duoSpots(2);if(!bAl().some(tankU))lSay([LBL('bboss2','무대 위에선 한 명만 받쳐 주면 돼. 거기 방패!')],5600);lHint('조명 안의 프리마는 거의 안 아파요 · 탱커가 도발로 조명 밖으로 끌어내세요','spot')},
 start:lStart,
 pats:[
  bTank({k:'jete',n:'그랑 주떼',who:'bboss2',per:4,first:2,mul:2.6,say:'무대 위에선 한 명만 받쳐 주면 돼. 거기 방패!',after(b,t,r){if(r==='raw'||r==='tank'){const q=bigNear(t.x+1,t.y-1,2,b,3);if(q){b.x=q[0];b.y=q[1];b.ax=null}}if(r==='taunt')dlog('탱커가 그랑 주떼를 받아냈어요!','gold')}}),
  {k:'gpd',who:'pboss',act:[1,3],per:(u,a)=>(a===3?5:6)+7,first:3,/* 예고 3턴 + 회전 4턴이 끝난 뒤 6턴(3막 5턴) 쉬고 다시: 그 사이에 피루엣이 나와요 */ok:u=>!!duoB()&&!duoB().duoBack&&!u.duoBack,go:()=>duoSpin()},
  {k:'swap',who:'pboss',act:[2],per:3,first:1,go:()=>duoSwap()},
  {k:'piro',who:'pboss',act:[1,3],ok:u=>!u.duoBack,go(u){const C=lCells((x,y)=>{const d=cheb({x,y},u);return d>=1&&d<=2});return lWarn(u,{lb:1,k:'piro',nm:'피루엣 회오리',cd:2,t:C,say:'주인공은 조명 아래에 서는 거야♪',res(b,W){for(const a of bAl())if(inCells(W.t,a))lHit(b,a,1.5);dflash(W.t,'#ff9ad0');bBoom(6);const t=bTarget(b,'near');if(t)for(let i=0;i<3;i++){const [cx,cy]=bCen(b),dx=Math.sign(t.x-cx),dy=Math.sign(t.y-cy);if(bigFree(b.x+dx,b.y+dy,2,b)){b.ax=b.x;b.ay=b.y;b.at=performance.now();b.x+=dx;b.y+=dy}}}})}},
  {k:'seat',who:'bboss2',act:[2],ok:u=>!u.duoBack,go(u){const t=bTarget(u,'far');if(!t)return false;const C=lSq(t.x,t.y,1);return lWarn(u,{lb:1,k:'seat',nm:'객석 정리',stop:'no',cd:2,t:C,say:'관객은 객석에 앉아 있어야지. 우리가 앉혀 주마!',res(b,W){for(const a of bAl())if(inCells(W.t,a)){lHit(b,a,1.6);a.st.stun=Math.max(a.st.stun||0,1);dpop(a.id,'기절!','crit')}const q=bigNear(t.x-1,t.y-1,2,b,3);if(q){b.x=q[0];b.y=q[1];b.ax=null}dflash(W.t,'#7ab8ff');bBoom(8)}})}}],
 pre(u){if(D.lb&&D.lb.gpd&&u.type==='bboss2')return true;if(u.duoBack)return true;if(D.warn&&D.warn.u!==u.id)return false;return null},
 inter(u){if(u.type!=='pboss'||u.duoBack)return false;const r=lInter(u);if(r&&!D.lb.interSaid){D.lb.interSaid=1;lSay([LBL('pboss','뒷줄 관객도 춤춰야지~')],200)}return r},
 onAct(b,n){const P=duoP(),B=duoB();if(n===2){D.lb.spots=null;if(P&&B){B.duoBack=1;B.inv=1;const top=lCells((x,y)=>bigFree(x,y,2,B)).sort((p,q)=>p[1]-q[1])[0];if(top){B.x=top[0];B.y=top[1]}}}
  if(n===3){for(const u of [P,B])if(u){u.duoBack=0;u.inv=0}D.lb.spots=duoSpots(4);D.lb.stripeP=0;lHint('바닥 줄무늬가 박자마다 번갈아 붉어져요 · 붉은 줄을 피하세요','stripe')}},
 tick(b){lActTick(b);const B=D.lb;if(B.over)return;const P=duoP(),Bl=duoB(),src=P||Bl||b;
  if(B.spots)for(const s of B.spots){if(s.n){s.x=s.n[0];s.y=s.n[1]}if(s.x===s.goal[0]&&s.y===s.goal[1])s.goal=pick(lCells((x,y)=>Math.hypot(x-s.x,y-s.y)<=6))||[s.x,s.y];s.n=[s.x+Math.sign(s.goal[0]-s.x),s.y+Math.sign(s.goal[1]-s.y)]}
  if(b.act===3){const p=B.stripeP||0;for(const a of bAl())if(a.y%2===p)lHit(src,a,1.1);B.stripeP=1-p}
  if(B.inStripe){const Z=B.inStripe;for(const a of bAl())if(Math.hypot(a.x-Z.ax,a.y-Z.ay)<2.6&&a.y%2===D.turn%2)lHit(src,a,.8);if(--Z.t<=0)B.inStripe=null}
  if(B.gpd&&!(D.warn&&['spin','gpdW'].includes(D.warn.k))){B.gpd=null;duoLand()}},
 take(t){let k=1;if(lSpotOn(t))k=Math.min(k,.3);const P=duoP(),B=duoB();if(P&&B&&cheb(P,B)<=3)k=Math.min(k,.7);if(D.lb.gpd&&D.warn&&D.warn.k==='spin')k=Math.min(k,.5);return k},
 ally(t){return lInSpot(t.x,t.y)?1.3:1},
 danger(x,y){const B=D.lb;if((duoP()||duoB()||{}).act===3&&y%2===(B.stripeP||0))return true;const W=D.warn;return!!(W&&W.k==='spin'&&W.t.some(c=>c[0]===x&&c[1]===y))},
 onTaunt(t){const W=D.warn;if(!W||!tankU(t))return;if(W.k==='gpdW'){dlog('도발은 회전이 시작된 뒤에 써야 손을 떼어 낼 수 있어요','bad');return}if(W.k!=='spin')return;const P=duoP(),B=duoB();if((P&&cheb(P,t)<=4)||(B&&cheb(B,t)<=4)){D.warn=null;duoBreak()}},
 info(){const W=D.warn,t=[];if(W&&W.k==='spin')t.push(`♪ 회전 중 ${W.cd||1}`);if(D.lb.spots)t.push(`조명 ${D.lb.spots.length}`);return t.join(' · ')},
 under(x,T,now,b){const B=D.lb;
  if(b.act===3){const p=B.stripeP||0;for(let y=p;y<D.H;y+=2)for(let X=0;X<D.W;X++)if(dWalk(X,y)){x.fillStyle=`rgba(255,40,90,${.09+.06*Math.sin(now/120)})`;x.fillRect(X*T,y*T,T,T);x.fillStyle='rgba(255,90,140,.55)';x.fillRect(X*T,y*T,T,1.5);x.fillRect(X*T,(y+1)*T-1.5,T,1.5)}}
  for(const s of B.spots||[]){const g=x.createRadialGradient(s.x*T+16,s.y*T+16,4,s.x*T+16,s.y*T+16,T*1.7);g.addColorStop(0,'rgba(255,250,200,.55)');g.addColorStop(1,'rgba(255,250,200,0)');x.fillStyle=g;x.beginPath();x.arc(s.x*T+16,s.y*T+16,T*1.7,0,7);x.fill();/* 조명 자리: 네모 모서리 대신 둥근 테두리 */const rr=(X,Y,w,h,r)=>{x.beginPath();if(x.roundRect)x.roundRect(X,Y,w,h,r);else x.rect(X,Y,w,h)};x.strokeStyle='rgba(255,240,170,.8)';x.lineWidth=1.5;rr((s.x-1)*T+1,(s.y-1)*T+1,T*3-2,T*3-2,T*.6);x.stroke();bpD(x,'duo_spot',s.x*T+16,s.y*T+T*1.55,T*2.6,{a:.6+.15*Math.sin(now/300)});if(s.n){x.setLineDash([3,4]);x.strokeStyle='rgba(255,240,170,.35)';rr((s.n[0]-1)*T+2,(s.n[1]-1)*T+2,T*3-4,T*3-4,T*.6);x.stroke();x.setLineDash([])}}
  const G=B.gpd;if(G){x.save();x.strokeStyle='rgba(255,200,240,.7)';x.lineWidth=2;x.setLineDash([6,5]);x.lineDashOffset=-now/30*G.dir;x.beginPath();x.arc(G.ax*T+16,G.ay*T+16,3*T,0,7);x.stroke();x.setLineDash([]);x.fillStyle='rgba(120,255,160,.25)';x.fillRect((G.ax-1)*T,(G.ay-1)*T,T*3,T*3);lText(x,'안전',G.ax*T+16,G.ay*T+T+18,9,'#bfffcf');bpD(x,'duo_whirl',G.ax*T+16,G.ay*T+16,T*2.4,{c:1,a:.45,r:Math.sin(now/400)*.1});
   const fl=G.flip&&now-G.flip<1500&&Math.floor(now/120)%2;x.fillStyle=fl?'#fff':'#ff9ad0';for(let i=0;i<4;i++){const a=now/600*G.dir+i*Math.PI/2,px=G.ax*T+16+Math.cos(a)*T*1.2,py=G.ay*T+16+Math.sin(a)*T*1.2;x.save();x.translate(px,py);x.rotate(a+G.dir*Math.PI/2);x.beginPath();x.moveTo(6,0);x.lineTo(-4,-5);x.lineTo(-4,5);x.closePath();x.fill();x.restore()}x.restore()}},
 over(x,T,now){const P=duoP(),B=duoB();if(P&&B&&!P.duoBack&&!B.duoBack&&(cheb(P,B)<=3||D.lb.gpd)){const [a,b]=[bCen(P),bCen(B)];x.save();for(const [c,w,o] of [[D.lb.gpd?'#ff8ad0':'rgba(255,180,230,.6)',4,-20],[D.lb.gpd?'#7ab8ff':'rgba(140,190,255,.6)',2,-14]]){x.lineWidth=w;x.strokeStyle=c;x.beginPath();x.moveTo(a[0]*T+16,a[1]*T+12);x.quadraticCurveTo((a[0]+b[0])/2*T+16,(a[1]+b[1])/2*T+o,b[0]*T+16,b[1]*T+12);x.stroke()}x.restore();bpD(x,'duo_ribbon',(a[0]+b[0])/2*T+16,(a[1]+b[1])/2*T-12,T*1.6,{c:1,a:D.lb.gpd?1:.8})}
  for(const u of [P,B])if(u&&u.duoBack){const [X,Y]=bMid(u);x.save();bPill(x,X,Y-8,'백스테이지 · 무적','rgba(60,30,80,.9)','#ffd0f0');x.restore()}
  // 블루 프리마 체력바 (두 번째)
  if(B){const [X,Y]=bMid(B),w=T*2.4,r=B.hp/B.maxhp;x.fillStyle='rgba(0,0,0,.7)';x.fillRect(X-w/2-2,Y-T*3.9-2,w+4,9);x.fillStyle='#6aa8ff';x.fillRect(X-w/2,Y-T*3.9,w*r,5);x.fillStyle='#e8c25a';x.fillRect(X-w/2,Y-T*3.9+5,w*(B.down?1:(B.brk||0)/(B.brkMax||100)),2)}
  const K=D.lb.ko;if(K&&!K.dead)bpD(x,'duo_curtain',K.u.x*T+32,K.u.y*T+T*2,T*1.8,{a:.85});if(K&&!K.dead)lText(x,`${K.u.name} 커튼콜 대기`,K.u.x*T+32,K.u.y*T+20,12,'#ffd0f0')}};
BPAT.bboss2=BPAT.pboss;

/* =================== 얼음 궁전 6층 겨울마녀 (후반) =================== */
function iceMake(b){const I=new Set(),L=lCells(()=>true),N=Math.floor(L.length*.48);let k=0;while(I.size<N&&k++<60){const c=pick(L),r=R(2,4);for(const [x,y] of L)if(Math.hypot(x-c[0],y-c[1])<=r&&cheb({x,y},b)>1)I.add(bKey(x,y))}return I}
function iceMirror(b,i){const [cx,cy]=bCen(b),f=bSpawn('icrys',Math.round(cx+(i?7:-6)),Math.round(cy),{bobj:b.id,lk:'mirror',mi:i,still:1});if(f){f.hp=f.maxhp=Math.max(5,Math.round(b.maxhp*.04));f.atk=0;f.def=0;f.name='얼음 거울';D.lb.mir[i]=f.id}}
function iceLaser(b){const [cx,cy]=bCen(b),S2=[];for(const id of (D.lb.mir||[])){const m=D.units.find(z=>z.id===id&&z.on&&z.hp>0);if(!m){S2.push([]);continue}S2.push(lLine(Math.round(cx),Math.round(cy),m.x,m.y).filter(([x,y])=>dWalk(x,y)&&!(x>=b.x&&x<b.x+2&&y>=b.y&&y<b.y+2)))}return S2}
BPAT.iboss={cd:[1],cdf:()=>1,
 acts:[{t:'빙판 궁전'},{t:'얼음 거울',say:[LBL('iboss','거울아 거울아, 이 성에서 누가 제일 차갑니?')]},{t:'영원의 겨울',say:[LBL('iboss','봄은 오지 않아. 이 궁전엔 영원히.')]}],
 init(u){u.marks=[.7,.35];D.lb=D.lb||{};D.lb.ice=iceMake(u);if(!(D.ep5))lSay([LBL('iboss','얼음 위에서 춤춰 보렴. 넘어지면 끝이지만.')],5600);lHint('빙판에 들어가면 벽·사람·빙판 끝까지 미끄러져요 · 흰 점선이 도착 칸이에요','ice')},
 start:lStart,
 pats:[
  bTank({k:'hammer',n:'빙하 망치',per:4,first:2,mul:3.0,say:'얼음은 단단한 것부터 깨는 거란다.',after(b,t,r){if(t.hp<=0)return;if(t.st.freeze){lHit(b,t,1.0);dpop(t.id,'산산조각!','crit')}t.st.freeze=Math.max(t.st.freeze||0,2);dpop(t.id,'빙결','crit');if(r==='taunt')lSay([LBL('iboss','어머, 안 깨지네?')],300)}}),
  {k:'icicle',act:[1,2],go(u){const I=[...(D.lb.ice||[])].map(k=>k.split(',').map(Number)),A=bAl(),C=[];for(let i=0;i<3;i++){const a=A[i%A.length];let c=[a.x+R(-1,1),a.y+R(-1,1)];if(I.length&&Math.random()<.6){I.sort((p,q)=>Math.hypot(p[0]-a.x,p[1]-a.y)-Math.hypot(q[0]-a.x,q[1]-a.y));c=I[R(0,Math.min(6,I.length-1))]}for(const z of lSq(c[0],c[1],1))if(!C.some(q=>q[0]===z[0]&&q[1]===z[1]))C.push(z)}
   return lWarn(u,{lb:1,k:'icicle',nm:'고드름 낙하',cd:2,t:C,res(b,W){for(const a of bAl())if(inCells(W.t,a))lHit(b,a,1.4);dflash(W.t,'#bfe8ff');bBoom(6)}})}},
  {k:'laser',act:[2],per:3,first:1,go(u){const s=iceLaser(u).flat();if(!s.length)return false;lHint('얼음 거울을 부수면 그쪽 레이저가 사라져요','mirror');
   return lWarn(u,{lb:1,k:'laser',nm:'거울 레이저',stop:'obj',objN:'얼음 거울',cd:3,t:s,step(b,W){W.t=iceLaser(b).flat();if(!W.t.length){D.warn=null;dlog('거울을 모두 부숴서 레이저가 사라졌어요!','gold')}},res(b){const s=iceLaser(b).flat();for(const a of bAl())if(inCells(s,a))lHit(b,a,1.8);dflash(s,'#9ae8ff');bBoom(8)}})}},
  {k:'mark',act:[2,3],go(u){const t=bTarget(u,'heal');if(!t)return false;return lWarn(u,{lb:1,k:'mark',nm:'빙결 표식',cd:2,tid:t.id,t:lSq(t.x,t.y,1),step(b,W){const c=D.units.find(z=>z.id===W.tid);if(c)W.t=lSq(c.x,c.y,1)},res(b,W){for(const a of bAl())if(inCells(W.t,a)){lHit(b,a,1.4);a.st.freeze=Math.max(a.st.freeze||0,1)}dflash(W.t,'#bfe8ff');bBoom(6)}})}}],
 inter:u=>lInter(u),
 onAct(b,n){if(n===2){D.lb.mir=[];D.lb.mirDown={};iceMirror(b,0);iceMirror(b,1)}
  if(n===3){D.lb.ice=null;for(const f of D.units)if(f.lk==='mirror'&&f.on){f.hp=0;f.on=false}D.lb.mir=null;D.lb.fires=[];D.lb.cold=1;D.lb.crysAt=D.turn;for(const a of bAl())a.cold=0;dlog('빙판이 녹았어요… 대신 매서운 추위가 몰아쳐요! 냉기 5중첩이면 빙결','red');lHint('얼음 결정을 잡으면 모닥불이 생겨요 · 불가에서 턴을 마치면 냉기가 풀려요','fire')}},
 tick(b){lActTick(b);const B=D.lb;if(B.over)return;
  if(B.mir&&B.mirDown)for(const i of [0,1]){const alive=D.units.some(z=>z.id===B.mir[i]&&z.on&&z.hp>0);if(!alive&&B.mirDown[i]!=null&&D.turn-B.mirDown[i]>=4){delete B.mirDown[i];iceMirror(b,i);dlog('얼음 거울이 다시 생겼어요','bad')}}
  if(B.cold){if(D.turn-B.crysAt>=2){B.crysAt=D.turn;const f=bSpawn('icrys',b.x+R(-5,6),b.y+R(-4,5));if(f){f.maxhp=f.hp=Math.round(f.maxhp*.6)}}
   for(const a of bAl()){lRaw(a,.04,'추위');if(B.fires.some(f=>f.x===a.x&&f.y===a.y)){if(a.cold)dpop(a.id,'따뜻해','heal');a.cold=0}else{a.cold=(a.cold||0)+1;if(a.cold>=5){a.cold=0;a.st.freeze=Math.max(a.st.freeze||0,2);dpop(a.id,'동결!','crit');dlog(`${a.name}이(가) 냉기 5중첩으로 얼어붙었어요!`,'red')}}}
   for(const f of B.fires)f.t--;B.fires=B.fires.filter(f=>f.t>0)}},
 info(b){return b.act===3?'영원의 겨울 · 매 턴 냉기 +1':b.act===2?`거울 ${D.units.filter(z=>z.lk==='mirror'&&z.on&&z.hp>0).length}개`:''},
 under(x,T,now){const B=D.lb;if(B.ice){/* 빙판: 칸마다 네모 대신 한 판으로 · 바깥 테두리 + 빛 줄기 + 반짝임 */x.save();x.beginPath();for(const k of B.ice){const [X,Y]=k.split(',').map(Number);x.rect(X*T,Y*T,T,T)}x.fillStyle='rgba(175,228,255,.26)';x.fill();x.save();x.clip();x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=3;x.beginPath();for(const k of B.ice){const [X,Y]=k.split(',').map(Number);if((X*5+Y*3)%4)continue;x.moveTo(X*T+4,Y*T+T-6);x.lineTo(X*T+T*.7,Y*T+6)}x.stroke();x.restore();x.beginPath();for(const k of B.ice){const [X,Y]=k.split(',').map(Number),L=X*T,Tp=Y*T;if(!B.ice.has(bKey(X-1,Y))){x.moveTo(L,Tp);x.lineTo(L,Tp+T)}if(!B.ice.has(bKey(X+1,Y))){x.moveTo(L+T,Tp);x.lineTo(L+T,Tp+T)}if(!B.ice.has(bKey(X,Y-1))){x.moveTo(L,Tp);x.lineTo(L+T,Tp)}if(!B.ice.has(bKey(X,Y+1))){x.moveTo(L,Tp+T);x.lineTo(L+T,Tp+T)}}x.lineCap='round';x.strokeStyle='rgba(225,245,255,.7)';x.lineWidth=2;x.stroke();for(const k of B.ice){const [X,Y]=k.split(',').map(Number);if((X*7+Y*13+Math.floor(now/400))%11===0){const cx=X*T+10,cy=Y*T+10;x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.moveTo(cx,cy-4);x.lineTo(cx+1,cy-1);x.lineTo(cx+4,cy);x.lineTo(cx+1,cy+1);x.lineTo(cx,cy+4);x.lineTo(cx-1,cy+1);x.lineTo(cx-4,cy);x.lineTo(cx-1,cy-1);x.fill()}}x.restore();
   const L=D.lead;if(L&&!D.busy)for(const [dx,dy] of D4){let cx=L.x+dx,cy=L.y+dy;if(!dWalk(cx,cy)||occAt(cx,cy)||!B.ice.has(bKey(cx,cy)))continue;let n=0;while(B.ice.has(bKey(cx,cy))&&n++<30){const nx=cx+dx,ny=cy+dy;if(!dWalk(nx,ny)||occAt(nx,ny))break;cx=nx;cy=ny}x.save();x.strokeStyle='rgba(255,255,255,.75)';x.setLineDash([4,4]);x.lineWidth=2;x.beginPath();x.moveTo(L.x*T+16,L.y*T+16);x.lineTo(cx*T+16,cy*T+16);x.stroke();x.setLineDash([]);x.fillStyle='#fff';x.beginPath();x.arc(cx*T+16,cy*T+16,4,0,7);x.fill();x.restore()}}
  for(const f of B.fires||[]){const g=x.createRadialGradient(f.x*T+16,f.y*T+18,2,f.x*T+16,f.y*T+18,T);g.addColorStop(0,'rgba(255,200,80,.7)');g.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=g;x.fillRect(f.x*T-16,f.y*T-16,T*2,T*2);lFlame(x,f.x*T+16,f.y*T+18,10,now);lText(x,String(f.t),f.x*T+28,f.y*T+4,9,'#ffe0a0')}},
 over(x,T){if(D.lb.cold)for(const a of bAl()){const [vx,vy]=vpos(a);lSnow(x,vx*T+9,vy*T-32,5,(a.cold||0)>=4?'#ff9a9a':'#dff4ff');lText(x,String(a.cold||0),vx*T+20,vy*T-32,10,(a.cold||0)>=4?'#ff8a8a':'#cfefff','#0a1a3a')}}};

/* =================== 여우 신사 9층 여우신 (후반 · 최종) =================== */
function foxTails(b){const L=D.lead||bAl()[0],[cx,cy]=bCen(b),bx=Math.sign(cx-(L?L.x:cx))||1,by=Math.sign(cy-(L?L.y:cy));D.lb.seal={};for(const [i,tk] of ['charm','rain','torii'].entries()){const f=bSpawn('fairy',Math.round(cx+bx*2+(i-1)*(by?1:0)),Math.round(cy+by*2+(i-1)*(bx?1:0)),{bobj:b.id,lk:'tail',tk,still:1});if(f){f.hp=f.maxhp=Math.max(6,Math.round(b.maxhp*.05));f.atk=0;f.def=0;f.name=TAILN[tk]}}}
function foxGates(){const L=lCells((x,y)=>!occAt(x,y)),G=[];for(let i=0;i<2;i++){const a=pick(L),b=a&&pick(L.filter(c=>Math.hypot(c[0]-a[0],c[1]-a[1])>8));if(a&&b)G.push({a,b,c:i?'#ffb0d0':'#ff5a4a'})}return G}
function foxRain(u,n){const A=bAl();if(!A.length)return false;const C=[];for(let i=0;i<3;i++){const a=A[R(0,A.length-1)],c=[a.x+R(-2,2),a.y+R(-2,2)];for(const z of lSq(c[0],c[1],1))if(!C.some(q=>q[0]===z[0]&&q[1]===z[1]))C.push(z)}
 return lWarn(u,{lb:1,k:'rain',tk:'rain',nm:'여우비 낙뢰',stop:'no',cd:1,t:C,res(b,W){for(const a of bAl())if(inCells(W.t,a))lHit(b,a,1.4);dflash(W.t,'#fff6a0');bBoom(6);if(n>1&&!D.lb.seal.rain)foxRain(b,n-1)}})}
BPAT.kboss={cd:[1],cdf:()=>1,
 acts:[{t:'신사의 시험'},{t:'환영 신사',say:[LBL('kboss','네 그림자가 너를 쫓는구나.')]},{t:'천호 강림',say:[LBL('kboss','천 년의 꼬리 앞에 무릎 꿇으라.')]}],
 init(u){u.marks=[.7,.35];D.lb=D.lb||{};foxTails(u);D.lb.gates=foxGates();lSay([LBL('kboss','발톱이 아홉이면, 방패도 아홉 개는 있어야지?')],5600);lHint('보스 뒤의 꼬리를 자르면 그 꼬리의 패턴이 봉인돼요','tail')},
 start:lStart,
 pats:[
  bTank({k:'claw',n:'천호의 발톱',per:4,first:2,mul:2.4,hits:2,next(b,t){if(t.st.taunt&&tankU(t)&&t.hp>0)return t;return bAl().filter(a=>a!==t).sort((p,q)=>thrOf(q)-thrOf(p))[0]||t},
   after(b,t,r,i){if(r==='taunt'&&i===0)lSay([LBL('kboss','흐응, 제법 단단한 아이를 데려왔구나.')],300)},end(b){if(b.act===2){const t=bTarget(b,'tb');if(t){dlog('그림자 분신도 발톱을 휘둘러요!','red');lTankHit(b,t,.6)}}}}),
  {k:'charm',prio:1,ok:()=>!D.lb.seal.charm,go(u){const t0=lTaunter(u,null)||bTarget(u,'atk');if(!t0)return false;return lWarn(u,{lb:1,k:'charm',tk:'charm',nm:'구미호의 유혹',cd:2,tid:t0.id,t:[[t0.x,t0.y]],say:'이리 오렴. 내 편이 되면 덜 아플 거야.',step(b,W){const n=lTaunter(b,null);if(n)W.tid=n.id;const c=D.units.find(z=>z.id===W.tid);if(c)W.t=[[c.x,c.y]]},res(b,W){const t=D.units.find(z=>z.id===W.tid&&z.on&&z.hp>0);if(!t)return;t.st.charm=2;dpop(t.id,'매혹!','crit');dlog(`${t.name}이(가) 매혹됐어요! 2턴 동안 같은 편을 공격해요`,'red')}})}},
  {k:'rain',ok:()=>!D.lb.seal.rain,go:u=>foxRain(u,3)},
  {k:'gate',ok:()=>!D.lb.seal.torii&&D.lb.gates&&D.lb.gates.length>0,go(u){const t=bTarget(u,'far');if(!t||cheb(u,t)<=2)return false;const q=bigNear(t.x+1,t.y,2,u,3);if(!q)return false;const Z=lSq(q[0],q[1],2).filter(([x,y])=>cheb({x,y},{x:q[0],y:q[1],big:2})===1);D.lb.gateGlow=performance.now();
   return lWarn(u,{lb:1,k:'gate',tk:'torii',nm:'도리이 이동',cd:1,t:Z,dest:q,res(b,W){if(!bigFree(W.dest[0],W.dest[1],2,b))return;b.x=W.dest[0];b.y=W.dest[1];b.ax=null;try{SFX.play('portal')}catch(e){}for(const a of bAl())if(inCells(W.t,a))lHit(b,a,1);dflash(W.t,'#ff5a4a');dlog(`${b.name}이(가) 도리이로 뒷줄 옆에 나타났어요!`,'red')}})}},
  {k:'wipe',act:[3],per:6,first:0,go(u){lHint('5턴 안에 그로기를 걸어야 전멸기를 막을 수 있어요 · 궁극기를 모아 두세요','wipe');return lWarn(u,{lb:1,k:'wipe',nm:'천호 강림',stop:'groggy',cd:5,t:[],res(b){D.lb.wipeFx=performance.now();for(const a of bAl()){const v=Math.round(a.maxhp*.8);a.hp=Math.max(1,a.hp-v);dpop(a.id,'-'+v,'crit')}bBoom(12);dlog('천호 강림! 모두 큰 피해를 받았어요','red')},onCut(b){b.down=3;lSay([LBL('kboss','…이 정도는 인정해 주마.')],200)}})}}],
 inter:u=>lInter(u),
 onAct(b,n){for(const f of D.units)if(f.lk==='tail'&&f.on){f.on=false;f.hp=0}foxTails(b);D.lb.gates=foxGates();if(n===2){D.lb.hist={};for(const a of bAl())D.lb.hist[a.id]=[[a.x,a.y],[a.x,a.y]]}if(n===3)D.lb.hist=null},
 tick(b){lActTick(b);const B=D.lb;if(B.over)return;if(B.hist)for(const a of bAl()){const h=B.hist[a.id]=B.hist[a.id]||[[a.x,a.y],[a.x,a.y]];if(h[0][0]===a.x&&h[0][1]===a.y){lHit(b,a,1);dpop(a.id,'그림자!','crit')}h.push([a.x,a.y]);while(h.length>2)h.shift()}if(B.seal&&B.seal.torii)B.gates=null},
 danger(x,y){const B=D.lb;if(B.hist)for(const a of bAl()){const h=B.hist[a.id];if(h&&h[1]&&h[1][0]===x&&h[1][1]===y)return true}return false},
 info(){const left=D.units.filter(z=>z.lk==='tail'&&z.on&&z.hp>0).length;return`남은 꼬리 ${left}/3 · 자른 꼬리 ${D.lb.tailsCut||0}/9`},
 under(x,T,now){const B=D.lb;for(const g of B.gates||[])for(const p of [g.a,g.b]){const gl=B.gateGlow&&now-B.gateGlow<1600;x.save();x.fillStyle=g.c;x.globalAlpha=.45;x.beginPath();x.ellipse(p[0]*T+16,p[1]*T+T-3,15,5,0,0,7);x.fill();x.globalAlpha=1;if(bpD(x,'ice_torii',p[0]*T+16,p[1]*T+T+1,T*1.3,{a:gl?1:.95})){x.restore();continue}x.strokeStyle=gl?'#fff':g.c;x.lineWidth=4;x.beginPath();x.moveTo(p[0]*T+5,p[1]*T+T);x.lineTo(p[0]*T+5,p[1]*T+4);x.moveTo(p[0]*T+T-5,p[1]*T+T);x.lineTo(p[0]*T+T-5,p[1]*T+4);x.moveTo(p[0]*T,p[1]*T+5);x.lineTo(p[0]*T+T,p[1]*T+5);x.moveTo(p[0]*T+3,p[1]*T+11);x.lineTo(p[0]*T+T-3,p[1]*T+11);x.stroke();x.restore()}
  if(B.hist)for(const a of bAl()){const h=B.hist[a.id];if(!h)continue;const [X,Y]=h[0];x.save();x.globalAlpha=.55;x.fillStyle='#1a0a2a';x.beginPath();x.ellipse(X*T+16,Y*T+22,10,13,0,0,7);x.fill();x.fillStyle='#ff4a8a';x.fillRect(X*T+12,Y*T+16,2,2);x.fillRect(X*T+18,Y*T+16,2,2);x.restore()}},
 over(x,T,now){const e=D.lb.wipeFx?now-D.lb.wipeFx:9e9,W=D.warn;if(W&&W.k==='wipe'||e<800){x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=e<800?(1-e/800)*.7:.18+.1*Math.sin(now/160);x.fillStyle='#ff1a3a';x.fillRect(0,0,x.canvas.width,x.canvas.height);x.restore()}
  if(W&&W.k==='charm'){const c=D.units.find(z=>z.id===W.tid);if(c){const [vx,vy]=vpos(c);lHeart(x,vx*T+16,vy*T-24+Math.sin(now/150)*3,9)}}
  for(const a of bAl())if(a.st.charm){const [vx,vy]=vpos(a);lHeart(x,vx*T+16,vy*T-6,6,'#ff8ab0')}}};
