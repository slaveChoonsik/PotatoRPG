/* 여러 번 때리는 공격의 피해 숫자를 위로 쌓아 「파바바박」 (2026-12-24 사용자: 타격 수가 많으면 전부 위로 띄워 줘)
   - 같은 대상의 피해·치명 숫자가 앞 숫자 뒤 0.7초 안에 또 나오면: 앞 숫자보다 0.07초 늦게 나오고(궁극기 연출 중엔 원래 UFX 타이밍 그대로)
     한 칸에 한 단(약 0.5칸)씩 위로, 좌우로 살짝 엇갈려 쌓여요. 9개를 넘으면 다시 아래부터. 회복·글자(skill) 숫자는 그대로.
   - 대상별 기록 D._hs[id]={at:마지막 숫자 시각, n:쌓인 칸} */
{const _dp=dpop;dpop=function(id,t,c){_dp(id,t,c);try{if(!D||!D.pops||!D.pops.length)return;if(c!=='dmg'&&c!=='crit')return;const p=D.pops[D.pops.length-1];if(!p||p._stk!=null)return;
 const H=D._hs=D._hs||{},r=H[id],ufx=D.ufx&&performance.now()-D.ufx.at<4000;let n=0;
 if(r&&p.at<=r.at+700){n=(r.n+1)%9;if(!ufx&&p.at<r.at+70)p.at=r.at+70}
 H[id]={at:p.at,n};p._stk=n;if(n){p.y-=n*.52;p.x+=(n%2?1:-1)*.22}}catch(e){}}}
