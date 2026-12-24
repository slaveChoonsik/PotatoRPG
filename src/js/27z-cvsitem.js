/* 2026-12-25 사용자: 편의점에서 산 상품은 효과는 회복 물약·투지의 영약과 같고, 모양은 산 그대로 가져감.
   S.cvi={상품id:개수} (치즈 컵라면처럼 q=2면 1개 살 때 2개). 예전에 사서 S.pots로 바뀐 물약은 그대로 둠. */
const cvsN=id=>{const o=CVS.find(x=>x.id===id);return o&&o.n};
function cvsIc(id){const i=CVS.findIndex(x=>x.id===id),o=CVS[i];if(!o)return '';return o.img?`<img class="cvim" src="${o.img}" alt="">`:`<i class="cvsi" style="background-position:${i*100/7}% 0"></i>`}
/* 던전 아래 소모품 칸 목록(버튼 HTML): 물약 먼저, 그다음 편의점 상품 */
function dItemSlots(){const L=[];S.pots=S.pots||{};
 Object.keys(POT).filter(k=>S.pots[k]>0).forEach(k=>L.push(`<button class="u2slot food" data-act="dpot" data-v="${k}" title="${POT[k].n} · ${POT[k].d}">${II('p_'+k)}<span class="cnt">×${S.pots[k]}</span></button>`));
 CVS.forEach(o=>{const q=(S.cvi||{})[o.id]||0;if(q>0&&o.pot)L.push(`<button class="u2slot food cvf" data-act="dcvi" data-v="${o.id}" title="${esc(o.n)} · ${POT[o.pot].d}">${cvsIc(o.id)}<span class="cnt">×${q}</span></button>`)});
 return L}
queueMicrotask(()=>{ACT.dcvi=id=>{const o=CVS.find(x=>x.id===id);if(o&&o.pot)pPot(o.pot,id)}});
