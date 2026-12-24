/* ===== 춘식이워치 할 일 표시(.ep0w) 키우기 + 글자 접기 (2026-12-25 사용자 「크기가 너무 작아, 키워주고 대사 접는 기능」) =====
   20-ep0.js epHud/epHudUpd 를 감쌈. 할 일 글자 옆 ◀ 단추(data-act ep0fold)로 접기 → 워치 아이콘만, ▶로 다시 펴기. S.opt.wFold 로 기억.
   크기는 src/css/19-ep0w.css (PC 아이콘 76→96px·글자 13→16px, 휴대폰 50→66px·11→14px). */
const ep0Fold=()=>!!(S&&S.opt&&S.opt.wFold);
{const _h=epHud;epHud=function(){let h=_h.apply(this,arguments);if(!h)return h;const f=ep0Fold();h=h.replace('class="ep0w ',`class="ep0w ${f?'fold ':''}`).replace('</span></button>',`</span><i class="ep0fd" data-act="ep0fold" role="button" aria-label="${f?'할 일 펴기':'할 일 접기'}" title="${f?'펴기':'접기'}">${f?'▶':'◀'}</i></button>`);return h}}
{const _u=epHudUpd;epHudUpd=function(){const r=_u.apply(this,arguments);const w=$('.ep0w');if(w){const f=ep0Fold(),o=w.querySelector('.ep0o'),d=w.querySelector('.ep0fd');w.classList.toggle('fold',f);if(d){d.textContent=f?'▶':'◀';d.title=f?'펴기':'접기';d.hidden=!(o&&!o.hidden&&o.textContent)}}return r}}
queueMicrotask(()=>{ACT.ep0fold=()=>{S.opt=S.opt||{};S.opt.wFold=!S.opt.wFold;save();try{SFX.play('ui')}catch(e){}epHudUpd()}});
