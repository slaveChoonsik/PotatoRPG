/* 동료가 예고 패턴을 먼저 피함 (2026-12-30 사용자 「AI가 계속 보스 때려서 패턴을 다 맞는데 패턴이 오면 AI도 먼저 피하게」)
   전에는 한 턴 한 칸·동료에게 막히면 포기라 넓고 빠른 예고(내려찍기 등)는 피할 수가 없었음.
   지금: 예고 칸에 서 있으면 공격·회복보다 먼저 피함 / 터지기 직전이면 최대 DGMAX칸까지 한 번에 뜀 / 길을 막은 동료는 옆으로 비키거나 자리를 바꿈 /
         되도록 계속 때릴 수 있는 안전한 칸으로 / 어떻게 해도 못 피하는 자리면 그냥 하던 일을 함 */
const DGMAX=3;
/** 이 칸이 터지기까지 남은 행동 수 */
function dgLeft(x,y){const W=D.warn;if(W&&W.t&&W.t.some(([a,b])=>a===x&&b===y))return Math.max(1,W.cd||1);return 1}
/** 안전한 칸에서 계속 때릴 수 있는가 */
function dgHit(u,x,y){const b=onMap('e').find(e=>e.boss&&e.hp>0)||onMap('e').find(e=>e.hp>0&&cheb(e,u)<=3);if(!b)return false;const B=b.big||1,dx=x<b.x?b.x-x:x>b.x+B-1?x-b.x-B+1:0,dy=y<b.y?b.y-y:y>b.y+B-1?y-b.y-B+1:0;
 if(dx+dy===1)return true;const r=aRng(u)||0;return r>1&&(dx===0||dy===0)&&dx+dy<=r}
function dgPlan(u){const K=(x,y)=>x+','+y,L=D.lead,seen=new Map([[K(u.x,u.y),null]]);let q=[[u.x,u.y]],best=null;
 for(let d=1;d<=7&&q.length;d++){const nq=[];
  for(const [x,y] of q)for(const [dx,dy] of D4){const X=x+dx,Y=y+dy,k=K(X,Y);if(seen.has(k)||!dWalk(X,Y))continue;const o=occAt(X,Y);if(o&&(o.side!=='a'||o===L||o.big))continue;seen.set(k,[x,y]);nq.push([X,Y]);
   if(inTele(X,Y))continue;if(o&&!dgRoom(o,u))continue;
   const s=d*2+(dgHit(u,X,Y)?0:2.5)+(o?1.5:0)+Math.max(Math.abs(X-L.x),Math.abs(Y-L.y))*.25;if(!best||s<best.s)best={s,d,x:X,y:Y,o}}
  if(best&&d>=best.d+2)break;q=nq}
 if(!best)return null;const p=[[best.x,best.y]];let c=[best.x,best.y];while((c=seen.get(K(...c)))&&!(c[0]===u.x&&c[1]===u.y))p.unshift(c);best.path=p;return best}
/** 안전한 칸에 서 있는 동료 o가 옆으로 비킬 안전한 칸 */
function dgRoom(o,u){if(o.st&&(o.st.stun||o.st.freeze))return null;for(const [dx,dy] of D4){const X=o.x+dx,Y=o.y+dy;if(dWalk(X,Y)&&!inTele(X,Y)&&!(X===u.x&&Y===u.y)&&!occAt(X,Y))return[X,Y]}return null}
teleDodge=function(u){if(!inTele(u.x,u.y))return false;const P=dgPlan(u);if(!P)return false;const T=dgLeft(u.x,u.y);
 /* 남은 행동 안에 닿으려면 이번에 몇 칸 뛰어야 하는지 (보통 1칸, 급하면 2~3칸) */const n=Math.ceil(P.d/T);if(n>DGMAX)return false;
 let i=Math.min(n,P.d)-1;/* 중간에 멈추는 칸에 동료가 있으면 한 칸 더 가거나 덜 감 */
 if(i<P.d-1&&occAt(...P.path[i])){if(i+1<DGMAX&&(i+1===P.d-1||!occAt(...P.path[i+1])))i++;else if(i>0&&!occAt(...P.path[i-1]))i--;else{/* 자리 바꾸기 */const o=occAt(...P.path[i]);if(o.swT===D.turn||o.st&&(o.st.stun||o.st.freeze))return false;const x=u.x,y=u.y;o.swT=D.turn;stepUnit(o,x,y);stepUnit(u,...P.path[i]);return true}}
 const [X,Y]=P.path[i],o=occAt(X,Y);if(o){const r=dgRoom(o,u);if(!r)return false;stepUnit(o,...r)}
 stepUnit(u,X,Y);u._dgT=D.turn;if(i>0||Math.random()<.5)dpop(u.id,'회피!','skill');return true};
/* 자리가 안전하면, 가려던 칸이 예고 칸일 때 옆으로 서성이지 않고 기다림 */
{const _s=safeStep;safeStep=function(u,s){if(s&&inTele(s[0],s[1])&&!inTele(u.x,u.y))return null;return _s.apply(this,arguments)}}
/* 다른 보스별 행동(탱커 이동·끊기 등)보다 피하기가 먼저 */
{const _a=aAI;aAI=function(u){try{if(D&&u.hp>0&&teleDodge(u))return}catch(e){console.error('dodge',e)}return _a.apply(this,arguments)}}
