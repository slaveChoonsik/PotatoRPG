/* ===== 궁극기: 먼저 시전 → 그다음 몬스터가 맞음 (2026-12-26 사용자 「진행을 대부분 A가 먼저 스킬을 쓰고 몬스터에게 타격 효과가 들어가는 느낌으로」) =====
   궁극기 피해 계산은 쓰는 순간 그대로 하고(게임 규칙·저장·처치 판정은 안 바뀜), 맞은 쪽이 「보이는 것」만 그 궁극기의 타격 시각까지 미룬다.
   - 타격 시각 = 그 타격의 첫 피해 숫자가 뜨는 시각(궁극기 UFX: at+d0+n·dt, 도야 운석: DRG_IMP, 제네시스: 빛기둥이 떨어지는 시각). 원래 바로 뜨던 숫자(제네시스)도 그 시각으로 미룸
   - 미루는 것: 몹·보스 머리 위 체력바와 보스 체력바(맞기 전 체력으로 보임), 맞는 깜빡임·피격 동작(타격 시각부터 시작), 쓰러지는 연출(타격 시각까지 서 있다가 쓰러짐)
   - 같이 고친 것: 12-boss-big dpop 의 「궁극기 시작 직후인가」 판정이 컷인 건너뛰기(D.ufx.sk, 27-ult5)로 앞당긴 시각을 빼지 않아서, ★4 이하 궁극기의 피해 숫자가 연출보다 먼저 바로 떠 있었음 → sk 를 빼서 숫자도 타격 시각에 뜸.
   - 궁극기 연출이 아닌 평타·몹 공격은 그대로. 새 궁극기는 UFX 의 d0(첫 타격까지 걸리는 시간)만 연출에 맞게 적으면 됨. */
{
/* 궁극기(doSkill 안, D.skillHit) 중에 아군이 적을 때리면 맞기 전 체력을 걸어 두고(_vh, 시각은 아직 모름),
   궁극기 계산이 끝난 뒤 그 적의 피해 숫자 중 가장 이른 시각을 「타격 시각」으로 정함 — 숫자를 미루는 방식(UFX d0·도야 운석 DRG_IMP·스킬이 직접 미루기)이 달라도 늘 숫자와 맞음.
   원래 바로 뜨던 숫자(제네시스)는 빛기둥이 떨어지는 시각으로 미룸. 숫자가 없으면 걸지 않음. */
let UHL=null;
/* 숫자마다 누구 것인지 적어 둠(28d 쌓기가 자리를 옮겨서 자리로는 못 찾음) */
{const _p=dpop;dpop=function(id){const n0=D&&D.pops?D.pops.length:0;const r=_p.apply(this,arguments);if(D&&D.pops)for(let i=n0;i<D.pops.length;i++)D.pops[i].uid=id;return r}}
function uhGen(t){const f=D&&D.gfx;if(!f||performance.now()-f.at>400)return 0;const z=D.units.find(q=>q.id===f.uid);if(z&&typeof CIRC!=='undefined'&&CIRC[z.m&&z.m.uq])return f.at+900;const p=f.P.find(q=>q.main&&q.x===t.x&&q.y===t.y);return f.at+(p?p.d+140:440)}
{const _h=hit;hit=function(u,t){if(UHL&&D&&D.skillHit&&t&&u&&u.side==='a'&&t.side!=='a'){const v=t._vh;if(!v||v.until<=performance.now()){t._vh={hp:t.hp,until:Infinity};UHL.push(t)}}return _h.apply(this,arguments)}}
{const _d=doSkill;doSkill=function(u,k,p){if(!D||u.side!=='a'||UHL)return _d.apply(this,arguments);const n0=(D.pops||[]).length;UHL=[];let r;try{r=_d.apply(this,arguments)}finally{const L=UHL;UHL=null;const now=performance.now(),P=(D.pops||[]).slice(n0);
  for(const t of L){const v=t._vh;if(!v||v.until!==Infinity)continue;if(t.hp>=v.hp&&t.on){delete t._vh;continue}
   const g=uhGen(t);let m=Infinity;for(const q of P){if(q.c==='skill'||q.uid!==t.id)continue;if(g&&q.at<=now+5)q.at=g;m=Math.min(m,q.at)}
   if(m===Infinity&&g)m=g;if(m===Infinity||m<=now+30)delete t._vh;else v.until=m}}
  return r}}
/* 그리는 동안만 맞기 전 체력·깜빡임 없음으로 바꿔 둠. 타격 시각이 지나면 그때부터 깜빡임 */
function uhSwap(u,now){const v=u&&u._vh;if(!v)return null;if(now>=v.until){u.hitAt=v.until;delete u._vh;return null}const s=[u.hp,u.hitAt];u.hp=Math.max(1,v.hp);u.hitAt=0;return s}
function uhWrap(f){return function(x,u){const s=uhSwap(u,performance.now());try{return f.apply(this,arguments)}finally{if(s){u.hp=s[0];u.hitAt=s[1]}}}}
drawUnit=uhWrap(drawUnit);bigDraw=uhWrap(bigDraw);
{const _b=bossScreen;bossScreen=function(x,cv){const b=D&&typeof bossNow==='function'?bossNow():null,s=b?uhSwap(b,performance.now()):null;try{return _b.apply(this,arguments)}finally{if(s){b.hp=s[0];b.hitAt=s[1]}}}}
/* 쓰러짐: 타격 시각까지 서 있다가(맞기 전 체력바) 그때 쓰러지는 연출 */
{const _y=dyingDraw;dyingDraw=function(x,T){if(!D||!D.dead||!D.dead.length)return _y.apply(this,arguments);const now=performance.now();
  /* 새로 쓰러진 몹이 궁극기 타격 전이면 쓰러짐 시작을 타격 시각으로 (reap 는 hit 안에서도 불려서 여기서 한 번에 봄) */
  for(const d of D.dead){if(d._uh)continue;d._uh=1;const o=D.units.find(z=>z.id===d.u.id),v=(o&&o._vh)||d.u._vh;if(v&&v.until>now){d.at=v.until;d.u.hp=Math.max(1,v.hp);d.hold=1}}
  const fut=D.dead.filter(d=>d.at>now);if(!fut.length)return _y.apply(this,arguments);
  D.dead=D.dead.filter(d=>d.at<=now);try{_y.apply(this,arguments)}finally{for(const d of fut){try{drawUnit(x,d.u,T)}catch(e){}}D.dead=D.dead.concat(fut)}}}
}
