/* 세븐포커: 내 패를 아래 베팅 띠 쪽으로 크게 옮기고, 지금 내 족보를 위에 보여 줌(2026-12-27 사용자 「내 패가 너무 작아」「무슨 족보인지」).
   pkDraw 가 테이블을 다시 그린 뒤, 내 자리(.pks.p0)의 카드 줄을 #pkmy 로 옮김(카드 고르기 data-pki 클릭은 #pkov 전체에서 받으니 그대로 됨).
   족보는 테스트 엔진과 같은 판정(pkdBest/pkdName, 서버 014와 같은 규칙)으로 내가 볼 수 있는 내 카드만 셈. */
function pkMyRank(cs){const c=(cs||[]).filter(x=>x!=null);if(!c.length)return'';const v=pkdBest(c),cat=Math.floor(v/4/33554432),r1=Math.floor(v/4/1048576)%32/2,r2=Math.floor(v/4/32768)%32/2;
 let n=pkdName(v);if(cat===0||cat===1||cat===3||cat===7)n+=` (${PKR[r1]})`;else if(cat===2)n+=` (${PKR[r1]}·${PKR[r2]})`;else if(cat===6)n+=` (${PKR[r1]}·${PKR[r2]})`;return n}
{const _d=pkDraw;pkDraw=function(){const r=_d.apply(this,arguments);try{
 const t=document.querySelector('#pkov .pkt');if(!t)return r;let my=t.querySelector('#pkmy');if(!my){my=document.createElement('div');my.id='pkmy';t.appendChild(my)}
 const row=t.querySelector('.pks.p0 .pkcards');my.innerHTML='';if(!row||!row.children.length){my.hidden=true;return r}
 const s=PK.st,h=s&&s.hand,me=s&&s.me,p=h&&h.players&&h.players.find(x=>x.seat===me),res=h&&h.result&&h.result.players.find(x=>x.seat===me);
 const cs=res&&res.cards?res.cards:p?p.cards:[];const nm=res&&res.hand?res.hand:pkMyRank(cs);
 my.hidden=false;my.innerHTML=`<div class="pkmyr"><span class="pkmyt">${nm?`<em>내 족보</em><b>${esc(nm)}</b>`:'내 패'}${p&&p.folded?' <i>다이</i>':''}</span></div>`;my.appendChild(row);{const pl=my.querySelector('.pkmyr');if(pl){let f=1;pl.style.fontSize='';const tx=pl.querySelector('.pkmyt'),cw=pl.clientWidth-117;const lb=pl.querySelector('em');if(tx&&lb&&tx.offsetWidth>cw)lb.remove();while(tx&&tx.offsetWidth>cw&&f>.5){f-=.05;pl.style.fontSize=(12*f)+'px';const bb=pl.querySelector('b');if(bb)bb.style.fontSize=(16*f)+'px'}}}
 }catch(e){console.error(e)}return r}}
