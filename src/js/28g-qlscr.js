/* ===== 퀘스트 창 완료 카드에서 바로 「📜 대사」 (2026-12-25 사용자 「지난 스크립트는 퀘스트창에서 볼 수 있게」) =====
   27y-story.js 의 스크립트 보기(QLS·stView)를 쓰되, 완료 탭 카드마다 「보기」 옆에 「📜 대사」 단추를 달아 요약을 거치지 않고 대사로 바로 감.
   대사 화면의 「← 요약으로」/Esc 는 그 퀘스트 요약, 한 번 더 Esc 면 목록. 도감의 「지난 이야기」 탭(28f)은 이 요청으로 뺌. */
{const _c=qlCard;qlCard=function(q,st){const h=_c.apply(this,arguments);if(st!=='done'||typeof STORY==='undefined'||!STORY[q.id])return h;
 return h.replace('<span class="frbt">','<span class="frbt qls2">').replace('</button></span></li>',`</button><button class="qlsb" data-act="qlscrgo" data-v="${esc(q.id)}" aria-label="${esc(q.t)} 대사 보기">📜 대사</button></span></li>`)}}
{const _d=qlDraw;qlDraw=function(){_d.apply(this,arguments);if(QL.tab!=='done'||QL.id)return;const s=$('#qlbar small');if(s&&typeof STORY!=='undefined'&&QLOG.some(q=>qlSt(q)==='done'&&STORY[q.id]))s.textContent='「📜 대사」를 누르면 지난 이야기 대사를 처음부터 다시 읽어요'}}
queueMicrotask(()=>{ACT.qlscrgo=v=>{const b=$('#qlbody');if(b&&!QL.id)QL.y=b.scrollTop;QL.id=v||'';if(ACT.qlscr)ACT.qlscr(v);else qlDraw()}});
{const st=document.createElement('style');st.textContent=`
#qlov .frbt.qls2 button{width:calc(180*var(--u))}
#qlov .frbt .qlsb{background:linear-gradient(#ffe7a8,#e0a84a)!important;color:#4a1838!important}
@media (max-aspect-ratio:1/1){#qlov .frbt.qls2 button{width:calc(198*var(--u))}}`;document.head.appendChild(st)}
