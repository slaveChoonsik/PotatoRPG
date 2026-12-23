/* ===== 지하 도박장: 대머리 직원에게 말 걸어서 열기 (2026-12-23 사용자 "대머리들한테 말 걸어서 도박장 여는걸로 바꿔주고, 경품 대머리가 하늘에 있어 땅에 붙어있게") =====
   26n-casino.js(방·게임) · 26x-casstaff.js(직원 그림) 위에 덧붙임.
   - 룰렛 딜러에게 말 걸기 → 홀짝 주사위 · 환전원(경품 대머리)에게 말 걸기 → 환전소/오늘의 경품
   - 사장에게 말 걸기 → 메뉴(슬롯머신 · 홀짝 · 환전·경품 · 이야기). 슬롯머신 줄은 기계라 그대로 앞에서 Z로도 열림.
   - 테이블·카운터 자체에 있던 말 걸기 자리는 직원 자리로 옮김.
   - 환전원은 계산대 뒤(가림 처리)에 서 있어서 계산대 위에 떠 보였음 → 계산대 왼쪽 바닥에 서게 옮김(가림 없음). */
/* 2026-12-23 사용자: 「깃발 있는 곳 빈 공간으로 들어가고, 가려지는 부분은 잘리게」 → 깃발 위 계산대 뒤, 계산대 윗면 뒤쪽 선(y .612)에서 잘라 그림 */
{const o=CSTF.find(z=>z.id==='cash');if(o){o.x=.877;o.y=.672;o.cut=.612}}
{const P=T2P.casino,H=P.h.filter(z=>z.id!=='cdice'&&z.id!=='ccounter');
 H.push({id:'cdice',n:'룰렛 딜러 · 홀짝 주사위',r:[.445,.4,.535,.6],door:[.47,.66]},
        {id:'ccounter',n:'환전원 · 환전소 · 오늘의 경품',r:[.84,.46,.92,.62],door:[.745,.66]});
 P.h=H}
/* 사장 자리 이름 바꾸기 */
{const _h=t2H;t2H=P=>{const L=_h(P);if(P!==T2P.casino)return L;for(const z of L)if(z.id==='cboss')z.n='도박장 사장 · 게임 고르기';return L}}
function casBossMenu(){const l=pick(CSTL.boss);
 modal(`<div class="mhead"><h2>지하 도박장</h2><div class="row"><button data-act="close">닫기</button></div></div>
 <div class="mc"><div class="hd"><img src="${CSFF(4)}" alt="" style="object-fit:contain;border-radius:8px;background:#f6e9ef"><div><b>도박장 사장 <span class="tag">사장</span></b><br><small>“${esc(l[0])}”</small></div></div></div>
 <div class="mc"><b>🎰 슬롯머신</b><small>감자 슬롯 · 코인을 걸고 돌려요.</small><button class="pri" data-act="casgo" data-v="slot">슬롯머신 하기</button></div>
 <div class="mc"><b>🎲 홀짝 주사위</b><small>룰렛 딜러가 주사위를 굴려 줘요.</small><button class="pri" data-act="casgo" data-v="dice">홀짝 하기</button></div>
 <div class="mc"><b>🥔 환전소 · 🎁 오늘의 경품</b><small>감자를 코인으로 바꾸고, 코인으로 경품을 사요.</small><button class="pri" data-act="casgo" data-v="counter">환전·경품 보기</button></div>`)}
queueMicrotask(()=>{ACT.casgo=v=>{closeModal();if(v==='slot'){cstSay('boss',pick(CSTB.cslot),1800);openSlot()}else if(v==='dice'){cstSay('crou',pick(CSTB.cdice));openCasino('dice')}else{cstSay('cash',pick(CSTB.ccounter));openCasino('counter')}}});
{const _i=t2Inner;t2Inner=function(o){if(o&&o.id==='cboss'&&cstOn()&&!CUT.on){CSTS.boss=CSTS.boss||{};CSTS.boss.pose={f:11,t:performance.now()+2500};casBossMenu();return true}return _i.apply(this,arguments)}}
