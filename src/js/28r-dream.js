/* ===================== 꿈결 정원 (50층 던전, 2026-12-27 사용자 맵 50장·표지 · 이름 임시) =====================
   사용자: 「새로운 던전 50층짜리고 레벨 1부터 초기화야 이 던전 한해서」
   - 이 던전 안에서만 파티 전원이 「꿈 레벨」(D.dr.lv)로 싸움. 들어가면 Lv.1, 던전 안에서 적을 잡아 함께 오르고(한 층을 다 잡으면 약 1레벨), 나오면 원래 레벨·체력 그대로.
     진짜 레벨·경험치(m.lv·m.xp)는 절대 안 건드림 → stats()를 감싸서 던전 안에서만 레벨을 바꿔 계산. 장비·등급·초월·궁극기 레벨은 그대로 적용.
     체력은 들어갈 때 S.dream.hp0에 적어 두고 귀환·전멸·새로고침 뒤에 되돌림(drWake). 진짜 경험치는 안 오름. 빌린 용병은 같이 못 감(대여 기록은 그대로 남음).
   - 맵 50장: 28r-a-dreammap.js(자동 생성, tools/dream/grid.py → emit.py), 그림 assets/dream/f1~50.webp(tools/dream/esr3.py). 숲→버섯→과일 동산→수몰 도시→네온→바다→가면 축제→붉은 폐허→달·별→천공 순서로 Claude가 배열(order.py). 10층마다 넓은 터 = 보스.
   - 보스: 지금까지 만난 보스의 「환영」(그림·패턴 그대로, 전용 보스 그림이 오면 DRBOSS 교체). 쓰러뜨리면 파티 전원 부활·완전 회복 + 중간 저장(S.dream.ck) → 다음에 그 층부터 그때 꿈 레벨로 이어서 갈 수 있음.
   - 적 능력치는 층마다 직접 정함(drFoe): 기준 = 그 층과 같은 꿈 레벨 + 중상 장비 파티. 몹 종류끼리의 차이만 원래 값 비율로 남김.
   - 잠금 S.unlock.dream / dreamUnlock() (새 맵은 잠가 둠 — 열리는 때 미정). TEST 메뉴 「꿈결 정원 …」. 보상·난이도 수치는 Claude 제안(임시). */
const DRF=50,DRMAX=60,DRNM=f=>(DRMAPS[f-1]||DRMAPS[0])[0];
const DRBOSS={10:'mr_golem',20:'dr_mb1',30:'iboss',40:'dr_mb2',50:'dr_god'}; /* 20·40층 중간보스·50층 최종 보스 = 2026-12-29 사용자 그림(전용), 10·30층은 옛 보스의 환영 */
/* 꿈결 정원 전용 몹 18종(2026-12-29 사용자 시트 3장, tools/mob10cut.py → assets/dream/m/). 칸 0~3 대기·걷기 · 4~7 공격 · 8 맞음, 오른쪽을 봄 */
const DRMOB=[['wisp','등불 물방울 요정',2.2,2.6,'ess'],['moth','달빛 나방',2.1,2.8,'ess'],['turtle','꽃등 거북',3.6,2,'hide'],['cake','산딸기 케이크',3,2.3,'hide'],['berry','블루베리 새',2.2,2.6,'hide'],['snail','크림 달팽이',3.2,2.1,'hide'],
 ['cfox','구름 별여우',2.5,2.8,'hide'],['owl','등불 부엉이',2.4,2.9,'ess'],['clock','태엽 시계',3.2,2.4,'metal'],['mask','축제 가면',2.3,3,'ess'],['cshroom','수정 버섯',3,2.4,'metal'],['train','꿈 기차',3.6,2.4,'metal'],
 ['jelly','별 해파리',2.5,2.8,'ess'],['goat','밤하늘 염소',3,2.8,'hide'],['crys','후광 수정',3.2,2.6,'metal'],['knight','초승달 기사',3.6,2.7,'metal'],['galaxy','은하 구슬',2.7,3.1,'ess'],['seraph','천공의 눈',3,3.1,'ess']];
for(const [k,n,h,a,mt] of DRMOB){EN['dr_'+k]={...EN.slime,n,hp:Math.round(EN.slime.hp*h),atk:Math.round(EN.slime.atk*a),def:Math.round(EN.slime.def*1.8),xp:Math.round(EN.slime.xp*2.6),gd:[10,18],grid:null,ws:'assets/dream/m/'+k+'.png?v=1',S:120,lf:1,wf:{d:[0,1,2,3],u:[0,1,2,3],l:[0,1,2,3],a:[4,5,6,7]},hurt:8,src:'assets/dream/m/'+k+'_full.png?v=1',atk2:1};ENMAT['dr_'+k]=mt}

/* 전용 보스(2026-12-29 사용자 시트, tools/bosscut.py FLIP=1 → 300칸, 모두 왼쪽을 봄). 이름은 임시. 패턴은 기본 보스 패턴(BINFO.dream) */
const DRB='assets/dream/boss/';
EN.dr_mb1={...EN.slime,n:'꿈거울의 마녀',big:2,hp:EN.slime.hp*30,atk:Math.round(EN.slime.atk*3.5),def:EN.slime.def*3.5,xp:EN.slime.xp*24,gd:[240,320],boss:1,grid:null,ws:DRB+'mb1.webp?v=1',S:300,lf:0,wf:{d:[0,1,2,3],u:[4,5,6,7,8,9],l:[4,5,6,7,8,9],a:[22,23,24,25]},hf:[30],pc:'#5a2a8a',pc2:'rgba(200,150,255,.35)',bc:['#c890ff','#ffd0f8','#a0e0ff','#ffffff'],full:DRB+'mb1_full.png?v=1',src:DRB+'mb1_full.png?v=1',drReal:1};
EN.dr_mb2={...EN.slime,n:'꿈실의 거미술사',big:2,hp:EN.slime.hp*32,atk:Math.round(EN.slime.atk*3.6),def:EN.slime.def*3.7,xp:EN.slime.xp*26,gd:[260,340],boss:1,grid:null,ws:DRB+'mb2.webp?v=1',S:300,lf:0,wf:{d:[0,1,2,3],u:[10,11,10,11],l:[4,5,6,7,8,9],a:[19,20,21,22]},hf:[25,26],pc:'#3a2a5a',pc2:'rgba(180,140,255,.35)',bc:['#b090ff','#e0d0ff','#8060c0','#ffffff'],full:DRB+'mb2_full.png?v=1',src:DRB+'mb2_full.png?v=1',drReal:1};
EN.dr_god={...EN.slime,n:'신',big:2,hp:EN.slime.hp*36,atk:Math.round(EN.slime.atk*3.9),def:EN.slime.def*3.9,xp:EN.slime.xp*32,gd:[320,420],boss:1,grid:null,ws:DRB+'god.webp?v=1',S:300,lf:0,wf:{d:[0,1,2,3],u:[8,9,8,9],l:[4,5,6,7],a:[10,10,11,11]},hf:[12,13],pc:'#8a6a20',pc2:'rgba(255,230,150,.4)',bc:['#ffe27a','#fff4c8','#ffffff','#d8c0ff'],full:DRB+'god_full.png?v=1',src:DRB+'god_full.png?v=1',drReal:1};
for(const k of ['dr_mb1','dr_mb2','dr_god'])ENMAT[k]='ess';
Object.assign(BNAME,{dr_mb1:'꿈거울의 마녀',dr_mb2:'꿈실의 거미술사',dr_god:'신'});Object.assign(BFACE,{dr_mb1:DRB+'mb1_f.png?v=1',dr_mb2:DRB+'mb2_f.png?v=1',dr_god:DRB+'god_f.png?v=1'});Object.assign(BCAP,{dr_mb1:.45,dr_mb2:.45,dr_god:.45});
{const _bs=bossScale;bossScale=function(u){const r=_bs.apply(this,arguments);return u&&(u.type==='dr_mb1'||u.type==='dr_mb2')?3:u&&u.type==='dr_god'?2.8:r}}
/* 10층씩: 숲·버섯 / 과일 동산·수몰 도시 / 네온·바다 / 가면 축제·붉은 폐허 / 달·별·천공 */
const DRP=[['wisp','moth','turtle','berry','cshroom'],['cake','snail','berry','jelly','turtle'],['train','clock','jelly','cfox','owl'],['mask','goat','owl','crys','clock'],['knight','galaxy','seraph','crys','cfox']].map(L=>L.map(k=>'dr_'+k));
const DRGR={},DRPOOL={};PZONE.dream={};
{const row=h=>{const n=BigInt('0x'+h).toString(2);return'0'.repeat(53-n.length)+n};DRMAPS.forEach((q,i)=>{const f=i+1;DRGR[f]={W:53,H:30,g:q[4].split('.').map(row),st:q[1],ex:q[2]};DRPOOL[f]=DRP[Math.min(4,Math.floor(i/10))];if(f<DRF)PZONE.dream[f]=q[3]})}
DTH.dream={n:'신의 던전',hn:'신의 영역',ic:'🌙',F:DRF,G:()=>DRGR,img:f=>`assets/dream/f${f}.webp?v=1`,P:()=>DRPOOL,CH:{},bz:'dream',clear:u=>dreamClear(u),n0:f=>f%10===0?1:3,fl:f=>`${f}층 · ${DRNM(f)}`,
 get boss(){return DRBOSS[DRF]},get mid(){const f=D&&D.floor;return f&&f<DRF&&DRBOSS[f]?f:-1},get midBoss(){return DRBOSS[D&&D.floor]||DRBOSS[10]}};
BINFO.dream={t:'신의 영역',c:'#9ab8ff',min:['dr_wisp','dr_moth'],pats:['slam','charge','curse','charge']};
WCAP_TH.dream=4;if(!DSORD.includes('dream'))DSORD.push('dream');
const drOn=()=>!!(D&&D.th==='dream'&&D.dr),dreamOpen=()=>!!(S&&S.unlock&&S.unlock.dream),drS=()=>S.dream=S.dream||{best:0,rw:{}};
function dreamUnlock(){S.unlock=S.unlock||{};S.unlock.dream=1;save()}
/* ----- 꿈 레벨 ----- */
let DRRAW=0;const dLv=m=>drOn()&&m&&!m.gst&&!DRRAW?D.dr.lv:m.lv;
{const _s=stats;stats=function(m){return m&&drOn()&&!m.gst&&!DRRAW&&m.lv!==D.dr.lv?_s(Object.assign({},m,{lv:D.dr.lv})):_s(m)}}
{const _p=rkPow;rkPow=function(){DRRAW++;try{return _p.apply(this,arguments)}finally{DRRAW--}}} /* 랭킹 전투력은 언제나 진짜 레벨 */
{const _g=guestJoin;guestJoin=function(L){if(drOn()){if(S.guest)setTimeout(()=>{if(drOn())toast('빌린 용병은 신의 영역까지 함께 올 수 없어요')},900);return L}return _g.apply(this,arguments)}}
const drXpNeed=100;
function dreamKill(u){if(!drOn())return false;const R0=D.dr;if(u.boss)R0.xp+=120;else if(u._dx)R0.xp+=u._dx;let up=0;while(R0.lv<DRMAX&&R0.xp>=drXpNeed){R0.xp-=drXpNeed;R0.lv++;up++}if(R0.lv>=DRMAX)R0.xp=0;
 if(up){for(const a of D.party){if(!a.m||a.m.gst)continue;const s=stats(a.m),live=a.on&&a.hp>0;a.maxhp=s.hp;a.atk=Math.round(s.atk*Math.pow(1.15,D.altar||0));a.def=s.def;a.spd=s.spd;a.crit=s.crit;a.lv=R0.lv;if(!live)continue;a.hp=Math.min(a.maxhp,a.hp+Math.round(a.maxhp*.35));dpop(a.id,'LEVEL UP','crit');const [x,y]=C32(a);fxAdd({t:'pillar',x,y,c:'#a8c8ff',dur:700});fxAdd({t:'rise',x,y,glyph:'✦',pal:PAL.gold,n:6,dur:900})}
  try{SFX.play('lvup')}catch(e){}dlog(`레벨 업! 모두 Lv.${R0.lv} (체력 35% 회복 · 신의 영역 안에서만)`,'gold')}
 return true}
/* ----- 적 능력치 ----- */
const drAvg=(()=>{let M=null;return()=>{if(M)return M;const L=[...new Set(DRP.flat())].map(k=>EN[k]);M={};for(const k of ['hp','atk'])M[k]=L.reduce((a,e)=>a+e[k],0)/L.length;return M}})();
const DRBK={iboss:[.9,.8],kboss:[.9,.72],ros:[1.35,1.5],dr_mb1:[1,1],dr_mb2:[1.05,1.05],dr_god:[1.4,1.5]}; /* 보스마다 패턴 세기가 달라 맞추는 배율 [체력,공격] */
function drFoe(e){const f=D.floor,d=EN[e.type],hit=136+3.7*f,bh=690+11.2*f,bd=104+.95*f,df=dif(),Q=(v,a,b)=>Math.max(a,Math.min(b,v));
 let h,a,def;if(d.boss){const K=DRBK[e.type]||[1,1];def=hit*.3;h=hit*.82*(42+1.4*f)*K[0];a=(bh*(.16+.0075*f)+.6*bd)*K[1]}
 else{const A=drAvg();def=hit*.25;h=hit*.85*(2.2+.075*f)*Q(d.hp/A.hp,.75,1.35);a=(bh*(.055+.005*f)+.6*bd)*Q(d.atk/A.atk,.88,1.12)}
 e.maxhp=e.hp=Math.max(1,Math.round(h*df.hp));e.atk=Math.max(1,Math.round(a*df.atk));e.def=Math.round(def);e.spd=Math.round(8+f*.35);if(d.boss&&!d.drReal)e.name='환영의 '+d.n;return e}
{const _m=mkFoe0;mkFoe0=function(){const e=_m.apply(this,arguments);return drOn()?drFoe(e):e}}
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);if(D&&D.th==='dream'&&D.floor<DRF&&D.bossFloor){const b=D.units.find(u=>u.side==='e'&&u.boss),q=DRMAPS[D.floor-1][2];if(b){b.x=q[0]+3;b.y=q[1]+3;delete b.vx;delete b.vy;delete b.ax;delete b.ay}} /* 보스는 포탈 앞이 아니라 넓은 터 한가운데 */
 if(drOn()){const E=D.units.filter(u=>u.side==='e'&&!u.boss);for(const u of E)u._dx=102/E.length;const q=drS();if(D.floor>q.best){q.best=D.floor;save()}}return r}}
/* ----- 들어가기 · 깨어나기 ----- */
function startDream(from){if(!dreamOpen())return toast('🔒 아직 가는 길을 모르는 던전이에요');const P=partyM().filter(m=>m.hp>0);if(!P.length)return toast('출전할 수 있는 용병이 없어요. 하루를 마치고 쉬면 회복돼요.');if(S.phase==='evening'||S.phase==='night')return toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');
 const q=drS(),ck=from==='ck'&&q.ck?q.ck:null;S.phase='afternoon';S.rec.runs++;closeModal();q.hp0={};for(const m of P)q.hp0[m.id]=[m.hp,m.inj||0];
 D={floor:ck?ck.f:1,mart:true,th:'dream',dr:{lv:ck?ck.lv:1,xp:ck?ck.xp:0},runGold:0,runOre:0,runMark:0,runMats:{},ck0:S.ckpt};for(const m of P)m.hp=stats(m).hp;genFloor();SCREEN='dungeon';save();render();toast('신의 영역에 들어서자 모두가 Lv.1로 돌아갔어요. 나오면 원래 레벨로 돌아와요.')}
function drAsk(){if(!dreamOpen())return toast('🔒 아직 가는 길을 모르는 던전이에요');const q=drS();delete q.ck;return startDream(); /* 2026-12-30 사용자: 중간층 재입장 없음, 늘 1층·Lv.1 */
 modal(`<div class="mhead"><h2>🌙 꿈결 정원</h2><button data-act="close">닫기</button></div><p>꿈속에서는 모두의 레벨이 처음으로 돌아가요. 어디서부터 꿈을 꿀까요?</p><div class="cards"><div class="mc"><b>이어서 꾸기</b><small>${q.ck.f}층부터 · 꿈 레벨 ${q.ck.lv}</small><button class="pri" data-act="dreamgo" data-v="ck">${q.ck.f}층부터</button></div><div class="mc"><b>처음부터 꾸기</b><small>1층부터 · 꿈 레벨 1<br>이어서 꾸던 기록은 새 보스를 잡을 때까지 남아 있어요</small><button data-act="dreamgo" data-v="new">1층부터</button></div></div>`)}
function drWake(){const h=S.dream&&S.dream.hp0;if(!h)return;for(const m of S.roster)if(h[m.id]){m.hp=Math.min(h[m.id][0],stats(m).hp);m.inj=h[m.id][1]}delete S.dream.hp0}
{const _r=retreat;retreat=function(){if(!drOn())return _r.apply(this,arguments);const W=D,c=W.ck0,P=partyM(),J=P.map(m=>[m,((S.dream.hp0||{})[m.id]||[0,m.inj||0])[1]]);D.dr=null;drWake();if(c!=null)S.ckpt=c;const r=_r.apply(this,arguments);if(D!==W){for(const [m,i] of J)m.inj=i;save()}return r}} /* 꿈에서 다친 것은 남지 않음 */
{const _w=wipe;wipe=function(){if(drOn()){const c=D.ck0;D.dr=null;drWake();if(c!=null)S.ckpt=c}return _w.apply(this,arguments)}}
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.dream||!S.dream.hp0||SCREEN!=='village'||D)return;drWake();save();render()}catch(e){}},1500); /* 꿈속에서 창을 닫았다가 다시 켠 경우 */
/* ----- 보스를 쓰러뜨리면: 전원 회복 + 중간 저장 + 첫 돌파 보상 ----- */
const DRRW={10:{g:1000},20:{g:1500,t:1},30:{g:2000,t:1},40:{g:2500,t:2},50:{g:5000,t:5}};
function drReward(f){const q=drS();q.rw=q.rw||{};const w=DRRW[f],L=[];if(!w||q.rw[f])return L;q.rw[f]=1;D.runGold+=w.g;L.push(`${f}층 첫 돌파: 골드 +${numF(w.g)}`);if(w.t){S.tix=(S.tix||0)+w.t;L.push(`노예소환권 ${w.t}장`)}return L}
function drHealAll(){for(const a of D.party){if(!a.m)continue;if(a.hp<=0||!a.on){const p=D.lead&&freeNear(D.lead.x,D.lead.y,3);if(!p)continue;place(a,...p);a.st={}}a.hp=a.maxhp;a.m.hp=a.hp;dpop(a.id,'회복','heal')}}
{const _b=bossWin;bossWin=function(u){if(!drOn())return _b.apply(this,arguments);S.ckpt=D.ck0!=null?D.ck0:S.ckpt;const f=D.floor,q=drS();
 if(f<DRF){const L=drReward(f);delete q.ck;const W=D;setTimeout(()=>{if(D!==W)return;drHealAll();hud();draw();dlog(`보스가 흩어지며 모두의 상처가 아물었어요${L.length?' · '+L.join(' · '):''}`,'gold');save()},700)}
 return _b.apply(this,arguments)}}
function dreamClear(u){const L=drReward(DRF);const first=!S.dreamClear;S.dreamClear=(S.dreamClear||0)+1;if(!first){D.runGold+=800;L.push('완주 보상: 골드 +800')}const q=drS();delete q.ck;const lv=D.dr.lv,W=D;D.dlgLock=true;
 setTimeout(()=>{if(D!==W)return;D.px=D.stx;D.py=D.sty;retreat();clearRw('신의 던전 완주!',`Lv.${lv}로 50층까지 올라갔어요. 귀환 통로를 지나 마을로 돌아왔어요.`,L)},1300)}
/* ----- 던전 목록 ----- */
/* 2026-12-30 사용자 EP.10: 신의 던전은 길드 3층 마스터실 포탈로만 들어감 → 지하철 목록에서 뺌(아래 줄은 쓰지 않음) */
{const _dl=dselList;dselList=function(){const L=_dl.apply(this,arguments);if(true)return L;const q=S.dream||{};const o=dreamOpen()?{n:'꿈결 정원 · 50층',img:'assets/dream/icon.jpg?v=2',d:`이 던전에서만 모두 Lv.1로 시작해요. 나오면 원래 레벨로 돌아와요.${q.best?` 최고 ${q.best}층`:''}${S.dreamClear?` · 완주 ${S.dreamClear}회`:''}`,b:'입장',a:'dream'}:{n:'🔒 ???',img:'assets/dream/icon.jpg?v=2',dark:1,lk:1,d:'아직 알려지지 않은 던전이에요. 누군가 위치를 알고 있을지도 몰라요.',b:'잠김',a:'dreamlock'};
 const i=L.findIndex(x=>/^cave/.test(x.a||''));L.splice(i<0?L.length:i,0,o);return L}}
queueMicrotask(()=>{ACT.dream=()=>drAsk();ACT.dreamgo=v=>startDream(v);ACT.dreamlock=()=>toast('🔒 아직 가는 길을 모르는 던전이에요')});
