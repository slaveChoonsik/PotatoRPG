/* ===== 연금술사 대머리 고르는 창 그림 화면 (2026-12-24 사용자 그림 1장째: 창 바탕) =====
   27h-alc10.js 의 alcMenu 를 감싸 가로 화면이면 그림 창 #alov(assets/ui/alc/menu_bg.webp 1672×941), 세로 화면이면 원래 창.
   자리(그림 픽셀 → %): 제목판 236~727×103~200 · 닫기 칸 1487~1596×96~201 · 1줄 159~1512×230~479 · 2줄 159~1512×510~758.
   줄 안 왼쪽 아이콘 자리는 지금 임시(가마솥 그림 칸) → 사용자 카드 그림 2번(가마솥)·잠금 덮개(4번)·부품(5번)이 오면 교체.
   감자 10연성 카드(2026-12-24 사용자 그림 3번) assets/ui/alc/card_ten.webp: 원본에서 그림 범위만 잘라 2020×469 → 1600폭. 2줄 자리에 창 그림 기준 x136·폭1400(높이 325, 위 467)로 겹쳐 그림,
   글자는 카드의 보라 막대(카드 가로 25~95%, 세로 24~79%) 안. 잠기면 카드도 회색. */
const ALUI='assets/ui/alc/menu_bg.webp?v=1';
function alcMenuArt(){al10Pre();const lv=al10Lv(),ok=lv>=AL10LV,p=S.food.p||0,r=sumR(),pc=v=>(v*100).toFixed(1)+'%',E=r.find(x=>x[0]==='E')[1],L=r.find(x=>x[0]==='L')[1],can=ok&&p>=AL10P;
 let o=$('#alov');if(o)o.remove();o=document.createElement('div');o.id='alov';o.className='uiov';
 o.innerHTML=`<div class="alw"><img class="albg" src="${ALUI}" alt="">
  <div class="altt">연금술사 대머리</div><button class="alx" data-al="x" aria-label="닫기">✕</button>
  <img class="alcard c1" src="assets/ui/alc/card_pot.webp?v=1" alt=""><button class="alrow r1 card" data-al="pot"><span class="altx"><b>가마솥 연성</b><small>골드·감자를 넣고 시간이 지나면 1명</small></span></button>
  <img class="alcard c2 ${ok?'':'lock'}" src="assets/ui/alc/card_ten.webp?v=1" alt=""><button class="alrow r2 card ${ok?'':'lock'} ${can?'':'cant'}" data-al="ten"><span class="altx"><b>감자 10연성 ${ok?'':'🔒'}</b>
   <small>${ok?`감자 ${AL10P}~${numF(AL10MAX)}개 직접 고르기 · 많이 넣을수록 ★4·★5↑ · 보유 ${numF(p)}개`:`수용소 용병 고용 Lv.${AL10LV}부터 (지금 Lv.${lv})`}</small>
   <small class="alpr"><em class="g3">★3 ${pc(1-E-L)}</em><em class="g4">★4 ${pc(E)}</em><em class="g5">★5 ${pc(L)}</em></small></span></button></div>`;
 document.body.appendChild(o);
 o.addEventListener('click',e=>{const b=e.target.closest('[data-al]');if(!b){if(e.target===o)o.remove();return}const a=b.dataset.al;
  if(a==='x')return o.remove();if(a==='pot'){o.remove();closeModal();return _openAlc0()}if(a==='ten'){alc10()}})}
{const _m=alcMenu;alcMenu=function(){if(innerWidth>innerHeight)return alcMenuArt();return _m.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent=`#alov{position:fixed;inset:0;z-index:8500;display:flex;align-items:center;justify-content:center;background:#0008;animation:acqPop .25s both}
#alov .alw{position:relative;width:min(96vw,calc(92vh*1672/941));aspect-ratio:1672/941;container-type:inline-size}
#alov .albg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;filter:drop-shadow(0 1cqw 2cqw #000a)}
#alov .altt{position:absolute;left:14.1%;width:29.4%;top:11%;height:10.3%;display:flex;align-items:center;justify-content:center;padding-left:3%;box-sizing:border-box;color:#ffe9a8;font-weight:900;font-size:2.5cqw;text-shadow:0 .2cqw 0 #2a0e38;white-space:nowrap}
#alov .alx{position:absolute;left:88.9%;width:6.5%;top:10.2%;height:11.2%;padding:0;border:0;background:transparent;color:#ffd98a;font-size:2.6cqw;font-weight:900;cursor:pointer;text-shadow:0 .2cqw 0 #2a0e38}
#alov .alx:hover{color:#fff;text-shadow:0 0 1cqw #ffd98a}
#alov .alrow{position:absolute;left:9.6%;width:81%;height:26.4%;padding:0 3% 0 2%;box-sizing:border-box;border:0;border-radius:1cqw;background:transparent;display:flex;align-items:center;gap:3%;text-align:left;cursor:pointer;color:#f3e4ff}
#alov .alrow.r1{top:24.5%}#alov .alrow.r2{top:54.3%}
#alov .alrow:hover{background:radial-gradient(ellipse at 30% 50%,#b070ff22,transparent 70%);box-shadow:inset 0 0 2cqw #c890ff33}
#alov .alic{flex:0 0 auto;width:11cqw;height:11cqw;border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative;font-size:6cqw;background:radial-gradient(circle,#5a2a7a 0,#2a1238 70%);box-shadow:inset 0 0 0 .25cqw #c9a35a,0 0 1.5cqw #7a3ab066}
#alov .alic .ii,#alov .alic img{width:7cqw;height:7cqw}#alov .alic i{position:absolute;right:.6cqw;bottom:.4cqw;font-style:normal;font-weight:900;font-size:2cqw;color:#ffe680;text-shadow:0 .15cqw 0 #000}
#alov .altx{display:flex;flex-direction:column;gap:.5cqw;min-width:0}#alov .altx b{font-size:2.6cqw;color:#fff3d6;text-shadow:0 .2cqw 0 #2a0e38}#alov .altx small{font-size:1.55cqw;opacity:.9;line-height:1.35}
#alov .alpr{display:flex;gap:1.2cqw}#alov .alpr em{font-style:normal;padding:.15cqw .8cqw;border-radius:2cqw;background:#00000055}#alov .g3{color:#d8c0a8}#alov .g4{color:#d0a0ff}#alov .g5{color:#ffe070}
#alov .alcard{position:absolute;pointer-events:none;filter:drop-shadow(0 .4cqw .8cqw #000a)}#alov .alcard.c2{left:8.13%;width:83.73%;top:49.6%}
#alov .alcard.c1{left:8.13%;width:83.73%;top:18.9%}#alov .alrow.r1.card{left:29.1%;width:58.6%;top:27.2%;height:19%;padding:0 1%}#alov .alrow.r1.card .altx b{font-size:2.4cqw}#alov .alrow.r1.card .altx small{font-size:1.45cqw}
#alov .alrow.r2.card{left:29.1%;width:58.6%;top:57.9%;height:19%;padding:0 1%}#alov .alcard.lock{filter:grayscale(.8) brightness(.75)}
#alov .alrow.r2.card .altx b{font-size:2.4cqw}#alov .alrow.r2.card .altx small{font-size:1.45cqw}
#alov .alrow.lock{filter:grayscale(.75) brightness(.8)}#alov .alrow.cant .alic{opacity:.75}`;document.head.appendChild(st)}
