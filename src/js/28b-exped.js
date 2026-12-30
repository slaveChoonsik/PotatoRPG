/* ===================== 원정대 (2026-12-24 사용자) =====================
   - 길드 1층 안내 데스크 대머리 → 안내 데스크 창에 「🧭 원정대 보내기」 칸.
   - 지금 파티에 없는 용병 1~4명을 골라 1~3일 동안 바깥 아르바이트를 보냄. 한 번에 원정대 하나(EXP_MAX).
     원정대장 = 고른 용병 중 레벨이 가장 높은 사람. 원정지마다 대장 레벨 조건(lv)이 있어서, 높은 곳일수록 대장이 강해야 감.
   - 원정 중인 용병: m.exped=1 → 파티에 넣을 수 없음(02-merc-traits canSortie), 훈련 목록에서도 빠짐.
   - 돌아오는 날: 출발한 날 + days (하루 마치기로 날짜가 넘어가야 함). 그 뒤 마을에서 다른 장면이 없을 때 결과 창이 자동으로 뜸.
   - 보상(원정지 표 EXPD, 수치는 임시):
       경험치 = 대원마다 xpNeed(자기 레벨) × xp × 일수 (레벨이 오르면 여러 번 오름, MAX_LV에서 멈춤)
       골드 = g × 일수 × (0.85 + 0.15×인원) ±10% · 감자 = p × 일수 × 인원 ±20%
       특별한 아이템(낮은 확률, 원정 한 번에 한 번만 굴림): 노예소환권 1장(tix%) · 높은 곳은 ★4 무기(w4%)
   - 결과는 받는 순간 바로 저장(S.exp.res → 지급 → 지움). 저장: S.exp = {on:{to,ids,day0,ret,lead}, log:[최근 10]} */
const EXP_MAX=1;
const EXPD=[
 {k:'farm', n:'감자밭 일손 돕기',        ic:'🥔',lv:1, d:1,xp:.30,g:120, p:6, tix:2, w4:0, t:'옆 마을 감자밭에서 하루 종일 감자를 캡니다.'},
 {k:'mart', n:'광진마트 재고 정리',      ic:'🛒',lv:15,d:1,xp:.35,g:220, p:4, tix:3, w4:0, t:'밤새 창고 상자를 나르고 진열대를 채웁니다.'},
 {k:'clinic',n:'연세탈모의원 야간 경비',  ic:'🏥',lv:25,d:2,xp:.40,g:320, p:3, tix:4, w4:0, t:'수상한 링거대가 돌아다니는 병원을 지킵니다.'},
 {k:'mir',  n:'미르스타디움 경기장 청소',ic:'🏟️',lv:35,d:2,xp:.45,g:450, p:4, tix:5, w4:1, t:'경기가 끝난 관중석과 잔디를 정리합니다.'},
 {k:'fox',  n:'여우 신사 참배객 안내',    ic:'⛩️',lv:45,d:3,xp:.50,g:600, p:5, tix:6, w4:2, t:'신사에 찾아온 참배객을 안내하고 부적을 팝니다.'},
 {k:'ice',  n:'겨울궁전 얼음 운반',       ic:'❄️',lv:60,d:3,xp:.55,g:800, p:5, tix:8, w4:3, t:'궁전 지하에서 거대한 얼음 덩어리를 옮깁니다.'},
 {k:'mush', n:'뒤틀린 버섯숲 포자 채집',  ic:'🍄',lv:75,d:3,xp:.60,g:1050,p:6, tix:10,w4:4, t:'위험한 숲 깊은 곳에서 희귀한 포자를 모읍니다.'}];
/* 원정지 그림(2026-12-31 사용자 도트 7장, assets/ui/exp/키.webp) — 그림이 없는 원정지는 이모지 */
const EXPIC={farm:1,mart:1,clinic:1,mir:1,fox:1,ice:1,mush:1};
const exIc=d=>EXPIC[d.k]?`<img class="exim" src="assets/ui/exp/${d.k}.webp?v=1" alt="" draggable="false">`:d.ic;
const expS=()=>{S.exp=S.exp||{log:[]};S.exp.log=S.exp.log||[];return S.exp};
const expBusy=()=>S.roster.filter(m=>m.exped);
const expFree=()=>S.roster.filter(m=>!m.exped&&!S.party.includes(m.id)&&canSortie(m));
const expLead=ms=>ms.reduce((a,m)=>!a||m.lv>a.lv?m:a,null);
let EXSEL=[],EXTO=null;

/* ---------- 안내 데스크 창에 칸 추가 ---------- */
{const _d=deskMenu;deskMenu=function(){_d.apply(this,arguments);try{const all=document.querySelectorAll('#modal .modal .mc'),mc=all[all.length-1];if(!mc)return;
 const E=expS(),on=E.on,dt=on?EXPD.find(x=>x.k===on.to):null,left=on?Math.max(0,on.ret-(S.day|0)):0;
 const el=document.createElement('div');el.className='mc';el.innerHTML=`<b>🧭 원정대 보내기</b><small>${on?`<b>${esc(dt?dt.n:'원정')}</b> 원정 중 · ${left>0?`${left}일 뒤 돌아와요`:'오늘 돌아와요!'}`:'파티에 없는 용병들을 1~3일 동안 바깥 일에 보내 경험치·골드·감자를 벌어 와요.'}</small><button class="pri" data-act="expgo">${on?'원정 현황 보기':'원정대 꾸리기'}</button>`;
 mc.after(el)}catch(e){console.error('exped desk',e)}}}
ACT.expgo=()=>{DESKS.pose={f:22,t:performance.now()+1200};expOpen()};

/* ---------- 원정지 고르기 ---------- */
function expOpen(){const E=expS();if(E.on)return expNow();EXSEL=[];EXTO=null;
 const free=expFree(),best=expLead(free),bl=best?best.lv:0;
 modal(`<div class="mhead"><h2>🧭 원정대</h2><div class="row"><button data-act="desk0">뒤로</button><button data-act="close">닫기</button></div></div>
 <div class="mc"><small>지금 파티에 없는 용병만 보낼 수 있어요 (최대 4명). 레벨이 가장 높은 용병이 <b>원정대장</b>이 되고, 원정대장 레벨이 높을수록 더 먼 곳에 갈 수 있어요.<br>보낼 수 있는 용병 <b>${free.length}명</b>${best?` · 가장 높은 레벨 Lv.${bl}`:''}</small></div>
 <div class="exlist">${EXPD.map(d=>{const ok=bl>=d.lv;return `<button class="exd ${ok?'':'off'}" data-act="expto" data-v="${d.k}" ${ok&&free.length?'':'aria-disabled="true"'}>
  <span class="exi">${exIc(d)}</span><span class="ext"><b>${esc(d.n)} ${ok?'':'🔒'}</b><small>${esc(d.t)}</small>
  <small>원정대장 Lv.${d.lv} 이상 · ${d.d}일 · 💰 약 ${numF(d.g*d.d)} · 🥔 ${d.p*d.d}개/명 · 특별 보상 ${d.tix+d.w4}%</small></span></button>`}).join('')}</div>`,'exw')}
ACT.desk0=()=>deskMenu();
ACT.expto=v=>{const d=EXPD.find(x=>x.k===v);if(!d)return;const free=expFree();if(!free.length)return toast('보낼 수 있는 용병이 없어요 (파티에 없는 용병만 갈 수 있어요)');
 const bl=expLead(free).lv;if(bl<d.lv)return toast(`원정대장이 Lv.${d.lv} 이상이어야 해요`);EXTO=v;
 /* 처음엔 레벨 높은 순으로 갈 수 있는 사람을 미리 골라 둠: 대장 1명만 */
 EXSEL=[expLead(free).id];expPick()};

/* ---------- 대원 고르기 ---------- */
function expPick(){const d=EXPD.find(x=>x.k===EXTO);if(!d)return expOpen();const free=expFree().sort((a,b)=>b.lv-a.lv);
 EXSEL=EXSEL.filter(id=>free.some(m=>m.id===id));const sel=free.filter(m=>EXSEL.includes(m.id)),L=expLead(sel),ok=L&&L.lv>=d.lv;
 const est=expEst(d,sel);
 modal(`<div class="mhead"><h2>${d.ic} ${esc(d.n)}</h2><div class="row"><button data-act="expgo">뒤로</button><button data-act="close">닫기</button></div></div>
 <div class="mc"><small>${esc(d.t)} · <b>${d.d}일</b> 뒤 돌아와요 · 원정대장 Lv.${d.lv} 이상</small>
 <small>대원 ${sel.length}/4 · 원정대장 ${L?`<b>${esc(L.name)}</b> Lv.${L.lv}`:'없음'} ${L&&!ok?'<b style="color:#ff7070">(레벨 부족)</b>':''}</small>
 <small>예상 보상: 💰 ${numF(est.g)} · 🥔 ${numF(est.p)} · 대원마다 경험치 · 특별한 아이템 ${d.tix+d.w4}%</small></div>
 <div class="exmem">${free.map(m=>{const on=EXSEL.includes(m.id),lead=L&&L.id===m.id,c=condOf(m);return `<button class="exm ${on?'on':''}" data-act="expsel" data-v="${m.id}" aria-pressed="${on}">
  <img src="${faceOf(m)}" alt=""><span><b>${esc(m.name)}</b>${lead?' <i class="tag">원정대장</i>':''}<small>Lv.${m.lv}${c==='hurt'?' · 부상':c==='tired'?' · 피곤':''}</small></span></button>`}).join('')||'<div class="mc"><small>보낼 수 있는 용병이 없어요.</small></div>'}</div>
 <div class="row" style="justify-content:center;margin-top:8px"><button class="pri" data-act="expdep" ${ok?'':'disabled'}>원정 출발 (${d.d}일)</button></div>`,'exw')}
ACT.expsel=v=>{const id=+v,i=EXSEL.indexOf(id);if(i>=0)EXSEL.splice(i,1);else{if(EXSEL.length>=4)return toast('원정대는 최대 4명이에요');EXSEL.push(id)}try{SFX.play('ui')}catch(e){}expPick()};
function expEst(d,ms){const n=ms.length||1;return{g:Math.round(d.g*d.d*(.85+.15*n)),p:Math.round(d.p*d.d*n)}}
ACT.expdep=()=>{const d=EXPD.find(x=>x.k===EXTO),E=expS();if(!d||E.on)return;const free=expFree(),ms=free.filter(m=>EXSEL.includes(m.id));
 if(!ms.length)return toast('원정 보낼 용병을 골라 주세요');const L=expLead(ms);if(L.lv<d.lv)return toast(`원정대장이 Lv.${d.lv} 이상이어야 해요`);
 ms.forEach(m=>{m.exped=1});S.train=(S.train||[]).filter(id=>!ms.some(m=>m.id===id));
 E.on={to:d.k,ids:ms.map(m=>m.id),day0:S.day|0,ret:(S.day|0)+d.d,lead:L.id};save();try{SFX.play('event')}catch(e){}
 closeModal();toast(`🧭 원정대 ${ms.length}명이 「${d.n}」(으)로 떠났어요 · ${d.d}일 뒤 돌아와요`);try{render()}catch(e){}};

/* ---------- 원정 중 ---------- */
function expNow(){const E=expS(),on=E.on,d=EXPD.find(x=>x.k===on.to)||EXPD[0],left=Math.max(0,on.ret-(S.day|0)),ms=on.ids.map(byId).filter(Boolean);
 modal(`<div class="mhead"><h2>🧭 원정 중</h2><div class="row"><button data-act="desk0">뒤로</button><button data-act="close">닫기</button></div></div>
 <div class="mc"><b>${d.ic} ${esc(d.n)}</b><small>${esc(d.t)}</small><small>${left>0?`<b>${left}일</b> 뒤 돌아와요 (하루를 마치면 날짜가 넘어가요)`:'오늘 돌아와요! 마을에 있으면 곧 도착해요.'}</small></div>
 <div class="exmem">${ms.map(m=>`<div class="exm on"><img src="${faceOf(m)}" alt=""><span><b>${esc(m.name)}</b>${m.id===on.lead?' <i class="tag">원정대장</i>':''}<small>Lv.${m.lv}</small></span></div>`).join('')}</div>`,'exw')}

/* ---------- 돌아오기 · 보상 ---------- */
function expRoll(){const E=expS(),on=E.on;if(!on)return null;const d=EXPD.find(x=>x.k===on.to)||EXPD[0],ms=on.ids.map(byId).filter(Boolean),n=Math.max(1,ms.length);
 const r=(a,b)=>a+Math.random()*(b-a);
 const res={to:d.k,day:S.day|0,g:Math.round(d.g*d.d*(.85+.15*n)*r(.9,1.1)),p:Math.max(1,Math.round(d.p*d.d*n*r(.8,1.2))),xp:[],tix:0,w:null};
 for(const m of ms){const g=Math.round(xpNeed(m.lv)*d.xp*d.d);res.xp.push({id:m.id,g})}
 const x=Math.random()*100;if(x<d.w4)res.w=4;else if(x<d.w4+d.tix)res.tix=1;
 return res}
function expGrant(res){const E=expS(),on=E.on;if(!on||E.got===res)return;
 const ups=[];for(const q of res.xp){const m=byId(q.id);if(!m)continue;const lv0=m.lv;if(m.lv<MAX_LV){m.xp=(m.xp||0)+q.g;while(m.lv<MAX_LV&&m.xp>=xpNeed(m.lv)){m.xp-=xpNeed(m.lv);m.lv++}if(m.lv>=MAX_LV)m.xp=0;try{m.hp=Math.min(stats(m).hp,Math.max(m.hp,1))}catch(e){}}
  ups.push({m,lv0,g:q.g})}
 S.gold=(S.gold||0)+res.g;S.food.p=(S.food.p||0)+res.p;if(res.tix)S.tix=(S.tix||0)+res.tix;let wn='';if(res.w){const it=mkWpn(pick(wTypes()),res.w);S.items.push(it);wn=it.name}
 on.ids.forEach(id=>{const m=byId(id);if(m)delete m.exped});
 E.log.unshift({to:res.to,day:res.day,n:on.ids.length,g:res.g,p:res.p,tix:res.tix,w:wn});E.log.length=Math.min(E.log.length,10);
 delete E.on;delete E.res;save();return{ups,wn}}
function expShow(res,out){const d=EXPD.find(x=>x.k===res.to)||EXPD[0];try{SFX.play(res.tix||res.w?'fanfare':'coin')}catch(e){}
 modal(`<div class="mhead"><h2>🧭 원정대가 돌아왔어요!</h2><div class="row"><button data-act="close">확인</button></div></div>
 <div class="mc"><b>${d.ic} ${esc(d.n)}</b><small>모두 무사히 돌아왔어요. 원정 보상은 바로 받았어요.</small>
 <small>💰 골드 +${numF(res.g)} · 🥔 감자 +${numF(res.p)}</small>
 ${res.tix?`<small class="exsp">✨ 특별한 아이템: 노예소환권 ×${res.tix}</small>`:''}${out.wn?`<small class="exsp">✨ 특별한 아이템: ★4 ${esc(out.wn)}</small>`:''}</div>
 <div class="exmem">${out.ups.map(u=>`<div class="exm on"><img src="${faceOf(u.m)}" alt=""><span><b>${esc(u.m.name)}</b><small>경험치 +${numF(u.g)} · Lv.${u.lv0}${u.m.lv>u.lv0?` → <b style="color:#7be08f">Lv.${u.m.lv}</b>`:''}</small></span></div>`).join('')}</div>`,'exw')}
/* 돌아올 날이 되면: 마을·컷신 아님·다른 창 없음 → 결과(먼저 저장) → 창 */
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.exp||!S.exp.on)return;const E=S.exp,on=E.on;if((S.day|0)<on.ret)return;
 if(SCREEN!=='village'||(typeof D!=='undefined'&&D)||CUT.on||!$('#modal').hidden)return;if((typeof SQ!=='undefined'&&SQ.busy)||(typeof EP0!=='undefined'&&EP0.run)||(typeof EP1!=='undefined'&&EP1.busy))return;if(typeof sqVil==='function'&&!sqVil())return;
 if(!E.res){E.res=expRoll();save()}const res=E.res,out=expGrant(res);if(out){try{render()}catch(e){}/* 2026-12-25 사용자: 골드·감자 숫자가 맵을 옮겨야 바뀌었음 → 받자마자 화면 다시 그림 */expShow(res,out)}}catch(e){console.error('exped',e)}},1000);
/* 원정 중인 용병이 어쩌다 파티에 들어가 있으면 뺌(이야기 장면이 억지로 넣은 경우 등) */
setInterval(()=>{try{if(!S||!S.exp||!S.exp.on||!S.party)return;const ids=S.exp.on.ids;if(S.party.some(id=>ids.includes(id))&&S.party.length>1){S.party=S.party.filter(id=>!ids.includes(id));if(!S.party.length)S.party=[S.roster.find(m=>!m.exped).id]}}catch(e){}},3000);
{const st=document.createElement('style');st.textContent=`.exw .exlist{display:flex;flex-direction:column;gap:8px;max-height:58vh;overflow:auto;padding:2px}
.exw .exd{display:flex;gap:12px;align-items:center;text-align:left;padding:10px 12px;min-height:64px}
.exw .exd.off{filter:grayscale(.8);opacity:.6}.exw .exi{font-size:1.9em;flex:none;width:1.6em;text-align:center}
.exw .ext{display:flex;flex-direction:column;gap:2px;min-width:0}.exw .ext small{opacity:.85;line-height:1.35}
.exw .exmem{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px;max-height:46vh;overflow:auto;padding:2px}
.exw .exm{display:flex;gap:8px;align-items:center;text-align:left;padding:6px 8px;border-radius:10px;border:2px solid rgba(255,255,255,.15);background:rgba(255,255,255,.07);color:inherit}
.exw .exm.on{border-color:#e0a020;background:rgba(224,160,32,.22)}.exw .exm img{width:44px;height:44px;object-fit:cover;border-radius:8px;flex:none;background:#f1e6ef}
.exw .exm span{display:flex;flex-direction:column;min-width:0}.exw .exm b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.exw .exm .tag{font-style:normal}.exw .exsp{color:#ff8fd8;font-weight:700}`;document.head.appendChild(st)}
/* 춘식이워치 메뉴에서도 원정대 열기(2026-12-25 사용자). 마을에서만. 원정 중이면 진행 상황, 아니면 원정지 고르기 */
{const _w=wmenuOpen;wmenuOpen=function(){const r=_w.apply(this,arguments);const d=$('#wmenu');if(d&&!d.querySelector('[data-w="exp"]')){const x=d.querySelector('[data-w="x"]');if(x){const b=document.createElement('button');b.dataset.w='exp';const E=(S.exp&&S.exp.on);b.textContent=E?`🧭 원정대 (D-${Math.max(0,E.ret-(S.day|0))})`:'🧭 원정대';x.parentNode.insertBefore(b,x);b.addEventListener('click',()=>setTimeout(()=>{if(D||SCREEN!=='village')return toast('마을에서 볼 수 있어요');try{const w=$('#wmenu');if(w)w.remove()}catch(e){}expOpen()},0))}}return r}}
