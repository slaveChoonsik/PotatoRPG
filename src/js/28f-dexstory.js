/* ===== 도감 「지난 이야기」 탭 (2026-12-25, 사용자 「도감에서 지난 이야기 스크립트 볼 수 있게」) =====
   28e-dex.js 도감(춘식이워치 → 📖 도감)에 넷째 탭 'st' 를 덧붙임. 완료한 메인·서브 퀘스트 목록(퀘스트 창 카드 qlCard 그대로) → 보기 → 대사 전체(27y-story.js stView).
   28e 의 탭 이름 갱신(dxDraw)이 모르는 탭에서 멈추지 않게, 원래 dxDraw 를 부를 동안만 이 탭 단추를 잠깐 빼 둠. Esc: 대사 → 목록 → 도감 닫기. */
const DXS={id:''};
const dxStDone=()=>QLOG.filter(q=>qlSt(q)==='done'&&STORY[q.id]);
function dxStDraw(){const b=$('#dxbody'),bar=$('#dxbar');if(!b)return;const L=dxStDone();
 document.querySelectorAll('#dxov .frtabs button').forEach(x=>x.setAttribute('aria-selected',x.dataset.v==='st'));const sb=$('#dxov .frtabs [data-v=st] span');if(sb)sb.textContent=`지난 이야기 ${L.length}`;
 if(bar)bar.innerHTML=`<span><b>지난 이야기 ${L.length}개</b><small>${L.length?'완료한 이야기의 대사를 처음부터 다시 읽어요':'이야기를 끝내면 여기서 다시 읽을 수 있어요'}</small></span>`;
 const q=DXS.id&&QLOG.find(x=>x.id===DXS.id);
 if(q){b.innerHTML=stView(q).replace(/data-act="qlscr" data-v=""/g,'data-act="dxstory" data-v=""');b.scrollTop=0;return}
 const sec=(t,A)=>A.length?`<h3 class="qlh">${t}</h3><ul class="frl">${A.map(x=>qlCard(x,'done').replace(/data-act="qlsee"/,'data-act="dxstory"').replace('다시 보기','대사 보기')).join('')}</ul>`:'';
 b.innerHTML=L.length?sec('메인 퀘스트',L.filter(qlMain))+sec('서브 퀘스트',L.filter(x=>!qlMain(x))):'<div class="fremp"><p>아직 끝낸 이야기가 없어요.</p></div>';b.scrollTop=DXS.y||0}
{const _o=openDex;openDex=function(){const r=_o.apply(this,arguments);const t=$('#dxov .frtabs');if(t&&!t.querySelector('[data-v=st]'))t.insertAdjacentHTML('beforeend','<button role="tab" data-act="dxtab" data-v="st"><span>지난 이야기</span></button>');if(DX.tab==='st')dxStDraw();else dxDraw();return r}}
{const _d=dxDraw;dxDraw=function(){if(DX.tab==='st')return dxStDraw();const t=$('#dxov .frtabs'),sb=t&&t.querySelector('[data-v=st]');if(sb)sb.remove();try{_d.apply(this,arguments)}finally{if(sb&&t){t.appendChild(sb);sb.setAttribute('aria-selected','false');const s=sb.querySelector('span');if(s)s.textContent=`지난 이야기 ${dxStDone().length}`}}}}
/* 대사를 보는 동안 DX.id 를 '__st' 로 둬서, 28e 의 Esc(창 캡처) 가 closeDex 대신 dxsee('') 를 부르게 함 → 아래에서 목록으로. 화살표(dxnav)는 이 탭에선 무시 */
queueMicrotask(()=>{ACT.dxstory=v=>{const b=$('#dxbody');if(v&&b&&!DXS.id)DXS.y=b.scrollTop;DXS.id=v||'';DX.id=v?'__st':'';try{SFX.play('ui')}catch(e){}dxStDraw()};
 const _t=ACT.dxtab;ACT.dxtab=v=>{DXS.id='';DXS.y=0;_t(v)};
 const _s=ACT.dxsee;ACT.dxsee=v=>{if(DX.tab==='st'){if(!v)return ACT.dxstory('');return}return _s(v)};
 const _n=ACT.dxnav;ACT.dxnav=v=>{if(DX.tab==='st')return;return _n(v)}});
