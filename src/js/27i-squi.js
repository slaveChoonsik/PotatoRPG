/* ===== 서브퀘스트 시작 띠 · 장비 획득 카드 그림 (2026-12-24 사용자 그림 「서브퀘스트 시작, 장비」) =====
   - sqCard(top,…)에서 top이 'SUB QUEST'로 시작하면 #sqcard에 .sub → 띠 그림 assets/ui/quest/sub_banner.webp (위 리본 = SUB QUEST #번호, 가운데 = 제목·부제)
   - sqItemAcq(o)에서 장비(top: SPECIAL ITEM ACQUIRED · NEW EQUIPMENT · CRAFT COMPLETE, 또는 o.eq)면 #petacq에 .eq → 카드 그림 assets/ui/quest/eq_card.webp
     (위 리본 = 제목, 원 = 그림, 이름판 = 이름, 가운데 판 = 위 글자·설명, 아래 판 = 확인 단추). 메인 퀘스트 카드·지역 해금·퀘스트 아이템 창은 그대로.
   - 자리는 16-squi.css (그림 1086×1448 기준 %) */
const SQEQ=['SPECIAL ITEM ACQUIRED','NEW EQUIPMENT','CRAFT COMPLETE'];
{const _c=sqCard;sqCard=function(top){const r=_c.apply(this,arguments);try{if(/^SUB QUEST/.test(String(top||''))){const d=document.getElementById('sqcard');if(d)d.classList.add('sub')}
 /* 2026-12-24 사용자: 「퀘스트 갱신」 카드도 같은 띠 그림 (리본 = 퀘스트 갱신, 가운데 = 새 목표, 아래 = 끝낸 목표) */else if(/^퀘스트 갱신/.test(String(top||''))){const d=document.getElementById('sqcard');if(d)d.classList.add('sub','upd')}}catch(e){}return r}}
{const _a=sqItemAcq;sqItemAcq=function(o){const r=_a.apply(this,arguments);try{if(o&&(o.eq||SQEQ.includes(o.top))){const d=document.getElementById('petacq');if(d){d.classList.add('eq');const pa=d.querySelector('.pa');if(pa&&!pa.querySelector('.eqtop')){const t=pa.querySelector('.top');if(t)t.classList.add('eqtop')}}}}catch(e){}return r}}
