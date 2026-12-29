/* ===== 몹 공격·맞음 동작 (2026-12-29) =====
   EN[종류].atk2가 있는 몹(꿈결 정원·연모의 저택 새 몹)은 때릴 때 wf.a 공격 칸, 맞을 때 hurt 칸을 잠깐 보여 줌.
   walkDraw(16-farm2)가 u.atkAt·u.atkL(공격)과 u.poseFr·u.poseAt(0.2초 자세)을 이미 그려 주므로 그 값만 채움. */
{const _l=lunge;lunge=function(u,d){_l.apply(this,arguments);try{const q=u&&u.side==='e'&&EN[u.type];if(q&&q.atk2&&q.wf&&q.wf.a){u.atkAt=performance.now();u.atkL=d===3}}catch(e){}}}
{const _h=hit;hit=function(a,t){const r=_h.apply(this,arguments);try{const q=t&&t.side==='e'&&EN[t.type];if(q&&q.atk2&&q.hurt!=null&&t.hp>0&&!(t.atkAt&&performance.now()-t.atkAt<ATKF*4)){t.poseFr=q.hurt;t.poseAt=performance.now()}}catch(e){}return r}}
/* 큰 보스(bigDraw는 대기 칸 wf.d만 씀): EN.bigA가 있으면 때리는 순간(lunge, u.lt) 0.5초 동안 wf.a 칸을 보여 줌 */
{const _bd=bigDraw;bigDraw=function(x,u,T,now){const q=u&&EN[u.type];if(q&&q.bigA&&q.wf&&q.wf.a&&u.lt&&now-u.lt<500){const o=q.wf.d,L=q.wf.a;q.wf.d=[L[Math.min(L.length-1,Math.floor((now-u.lt)/(500/L.length)))]];try{return _bd.apply(this,arguments)}finally{q.wf.d=o}}return _bd.apply(this,arguments)}}
queueMicrotask(()=>{for(const k of ['lover','dr_mb1','dr_mb2','dr_god'])if(EN[k])EN[k].bigA=1});
