/* ===================== 전투 기록 (딜량·힐량 미터기) — 2026-12-25 사용자 =====================
   던전 한 판 동안 용병별로 넣은 피해(hit 반환값)·회복량(heal 전후 HP 차이 = 실제로 찬 양)·받은 피해·처치 수를 센다.
   - 피해: hit(u,t,…)을 감쌈. 때린 쪽이 아군 용병(u.m)이면 딜량, 맞은 쪽이 아군 용병이면 받은 피해. 화상·독처럼 hit을 안 거치는 지속 피해는 안 셈.
   - 회복: heal(t,amt)을 감쌈. 누가 회복시켰는지는 27b-tr2.js의 TR2C(withB 동안 행동하는 유닛)로 앎. 물약처럼 시전자가 없으면 「기타 회복」.
   - 판이 바뀌면(D가 새 객체) 새로 셈. 저장하지 않음(게임을 새로 열면 사라짐).
   - 보는 곳: 던전 보상창(clearRw) 「📊 전투 기록」 단추, 춘식이워치 메뉴 「📊 전투 기록」(지난 판). */
let MTR=null;
const mtrNew=()=>({d:D,u:{},oth:0,fl:D&&D.floor||0,t0:Date.now(),t1:Date.now()});
function mtrCur(){if(D&&(!MTR||MTR.d!==D))MTR=mtrNew();return MTR}
function mtrU(u){const m=u&&u.m;if(!m)return null;const S0=mtrCur();if(!S0)return null;const k=m.id||m.name;let o=S0.u[k];if(!o)o=S0.u[k]={m,n:m.name,dmg:0,heal:0,tk:0,kill:0,crit:0,max:0};return o}
setInterval(()=>{try{if(D){mtrCur();MTR.fl=Math.max(MTR.fl,D.floor||0);MTR.t1=Date.now()}}catch(e){}},500);
{const _h=hit;hit=function(u,t,m,o){const alive=t&&t.hp>0;const v=_h.apply(this,arguments);
 try{if(D&&SCREEN==='dungeon'&&v>0&&u&&t){if(u.side==='a'&&t.side!=='a'){const r=mtrU(u);if(r){r.dmg+=v;if(v>r.max)r.max=v;if(alive&&t.hp<=0)r.kill++}}
  if(t.side==='a'&&u.side!=='a'){const r=mtrU(t);if(r)r.tk+=v}}}catch(e){}return v}}
{const _hl=heal;heal=function(t,amt){const h0=t?t.hp:0;const r=_hl.apply(this,arguments);
 try{if(D&&SCREEN==='dungeon'&&t&&t.side==='a'){const g=Math.max(0,(t.hp||0)-h0);if(g>0){const src=typeof TR2C!=='undefined'?TR2C:null,o=src&&src.side==='a'?mtrU(src):null;if(o)o.heal+=g;else{mtrCur();if(MTR)MTR.oth+=g}}}}catch(e){}return r}}

const MTRK=[['dmg','⚔️ 딜량','#ff7a6a'],['heal','💚 힐량','#6fe08a'],['tk','🛡️ 받은 피해','#7ab8ff']];
let MTRTAB='dmg';
function openMeter(){const R=MTR;$('#mtrov')&&$('#mtrov').remove();
 const o=document.createElement('div');o.id='mtrov';document.body.appendChild(o);
 const draw=()=>{const L=R?Object.values(R.u):[];
  if(!L.length){o.innerHTML=`<div class="mtr-w"><div class="mtr-h"><b>📊 전투 기록</b><button data-ms="x" aria-label="닫기">✕</button></div><p class="mtr-0">아직 기록이 없어요.<br>던전에 다녀오면 용병별 딜량·힐량을 볼 수 있어요.</p></div>`;return}
  const k=MTRTAB,col=MTRK.find(x=>x[0]===k)[2],tot=L.reduce((a,b)=>a+b[k],0)||0,mx=Math.max(1,...L.map(x=>x[k])),S2=L.slice().sort((a,b)=>b[k]-a[k]);
  const sec=Math.max(1,Math.round((R.t1-R.t0)/1000)),tm=sec>=60?`${Math.floor(sec/60)}분 ${sec%60}초`:`${sec}초`;
  const sum=x=>numF(L.reduce((a,b)=>a+b[x],0));
  const best=(x)=>{const b=L.slice().sort((p,q)=>q[x]-p[x])[0];return b&&b[x]>0?b:null};
  const bd=best('dmg'),bh=best('heal'),bt=best('tk');
  o.innerHTML=`<div class="mtr-w"><div class="mtr-h"><b>📊 전투 기록</b><small>${D?'지금 던전':'지난 던전'} · ${R.fl?R.fl+'층까지 · ':''}${tm}</small><button data-ms="x" aria-label="닫기">✕</button></div>
  <div class="mtr-mvp">${bd?`<div><i>⚔️ 최고 딜러</i><img src="${faceOf(bd.m)}" alt=""><b>${esc(bd.n)}</b><small>${numF(bd.dmg)}</small></div>`:''}${bh?`<div><i>💚 최고 힐러</i><img src="${faceOf(bh.m)}" alt=""><b>${esc(bh.n)}</b><small>${numF(bh.heal)}</small></div>`:''}${bt?`<div><i>🛡️ 가장 많이 버팀</i><img src="${faceOf(bt.m)}" alt=""><b>${esc(bt.n)}</b><small>${numF(bt.tk)}</small></div>`:''}</div>
  <div class="mtr-tab">${MTRK.map(([q,t])=>`<button data-ms="${q}" class="${q===k?'on':''}">${t} <small>${sum(q)}</small></button>`).join('')}</div>
  <div class="mslist">${S2.map((x,i)=>`<div class="mtr-r"><span class="mtr-i">${i+1}</span><img src="${faceOf(x.m)}" alt=""><div class="mtr-b"><div class="mtr-t"><b>${esc(x.n)}</b><span>${numF(x[k])}<em>${tot?Math.round(x[k]/tot*100):0}%</em></span></div>
   <div class="mtr-bar"><i style="width:${(x[k]/mx*100).toFixed(1)}%;background:${col}"></i></div>
   <small>${k==='dmg'?`처치 ${x.kill} · 최대 한 방 ${numF(x.max)}`:k==='heal'?`딜량 ${numF(x.dmg)} · 받은 피해 ${numF(x.tk)}`:`딜량 ${numF(x.dmg)} · 힐량 ${numF(x.heal)}`}</small></div></div>`).join('')}</div>
  ${k==='heal'&&R.oth?`<p class="mtr-note">물약 등 기타 회복 ${numF(R.oth)}</p>`:''}
  <p class="mtr-note">화상·독 같은 지속 피해는 딜량에 들어가지 않아요.</p></div>`};
 draw();
 o.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-ms]');if(!b){if(e.target===o)o.remove();return}const a=b.dataset.ms;if(a==='x')return o.remove();MTRTAB=a;draw()})}
/* 보상창에 단추 */
{const _c=clearRw;clearRw=function(){const r=_c.apply(this,arguments);try{const st=$('#rwov');if(st&&MTR&&Object.keys(MTR.u).length&&!st.querySelector('[data-msb]')){const W=1670,H=941,b=document.createElement('button');b.className='mtr-btn';b.dataset.msb=1;b.setAttribute('style',PX(1062,794,330,78,W,H));b.innerHTML='<span>전투 분석</span>';(st.querySelector('.rwok')||st.firstChild).parentNode.appendChild(b);b.addEventListener('click',e=>{e.stopPropagation();openMeter()})}}catch(e){console.error('meter',e)}return r}}
/* 춘식이워치 메뉴 */
{const _w=wmenuOpen;wmenuOpen=function(){const r=_w.apply(this,arguments);const d=$('#wmenu');if(d&&!d.querySelector('[data-w="ms"]')){const x=d.querySelector('[data-w="x"]');if(x){const b=document.createElement('button');b.dataset.w='ms';b.textContent='📊 전투 기록';x.parentNode.insertBefore(b,x);b.addEventListener('click',()=>setTimeout(openMeter,0))}}return r}}
{const st=document.createElement('style');st.textContent=`#mtrov{position:fixed;inset:0;z-index:9300;background:#0009;display:flex;align-items:center;justify-content:center;animation:acqPop .2s both}
#mtrov .mtr-w{width:min(94vw,560px);max-height:90vh;overflow:auto;box-sizing:border-box;padding:14px 16px 12px;border-radius:14px;background:linear-gradient(#2c1a3e,#1b1028);border:2px solid #c9a35a;box-shadow:0 10px 30px #000a;color:#f3e7ff}
#mtrov .mtr-h{display:flex;align-items:baseline;gap:10px;margin-bottom:10px}#mtrov .mtr-h b{font-size:20px;color:#ffe3a0}#mtrov .mtr-h small{opacity:.75;flex:1}
#mtrov .mtr-h button{background:none;border:0;color:#ffd98a;font-size:20px;cursor:pointer}
#mtrov .mtr-0{text-align:center;opacity:.85;line-height:1.7;margin:24px 0}
#mtrov .mtr-mvp{display:flex;gap:8px;margin-bottom:10px}#mtrov .mtr-mvp div{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:10px;background:#ffffff0d;border:1px solid #ffffff1a;min-width:0}
#mtrov .mtr-mvp i{font-style:normal;font-size:12px;opacity:.85}#mtrov .mtr-mvp img{width:48px;height:48px;border-radius:50%;object-fit:cover;background:#0004;border:2px solid #c9a35a}
#mtrov .mtr-mvp b{font-size:13px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#mtrov .mtr-mvp small{color:#ffd84a;font-weight:800}
#mtrov .mtr-tab{display:flex;gap:6px;margin-bottom:8px}#mtrov .mtr-tab button{flex:1;padding:7px 4px;border-radius:8px;border:1px solid #ffffff2a;background:#ffffff0f;color:#f3e7ff;font-weight:800;cursor:pointer;font-size:13px}
#mtrov .mtr-tab button small{display:block;font-weight:600;opacity:.75;font-size:11px}#mtrov .mtr-tab button.on{background:#c9a35a33;border-color:#e0b860;color:#ffe9b0}
#mtrov .mtr-r{display:flex;align-items:center;gap:8px;padding:6px 4px;border-bottom:1px solid #ffffff12}
#mtrov .mtr-i{width:20px;text-align:center;font-weight:900;color:#ffd98a}#mtrov .mtr-r img{width:38px;height:38px;border-radius:50%;object-fit:cover;background:#0004;flex:0 0 auto}
#mtrov .mtr-b{flex:1;min-width:0}#mtrov .mtr-t{display:flex;justify-content:space-between;gap:6px}#mtrov .mtr-t b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#mtrov .mtr-t span{font-weight:800;white-space:nowrap}#mtrov .mtr-t em{font-style:normal;opacity:.7;font-size:12px;margin-left:6px}
#mtrov .mtr-bar{height:8px;border-radius:4px;background:#ffffff14;margin:3px 0;overflow:hidden}#mtrov .mtr-bar i{display:block;height:100%;border-radius:4px}
#mtrov .mtr-r small{opacity:.65;font-size:11px}#mtrov .mtr-note{margin:8px 0 0;font-size:11px;opacity:.6;text-align:center}
#rwov .mtr-btn{position:absolute;border:0;padding:0;cursor:pointer;background:url(assets/ui/win/mbtn_n.webp?v=1) center/100% 100% no-repeat;container-type:size}
#rwov .mtr-btn span{position:absolute;left:29%;right:6%;top:0;bottom:0;display:flex;align-items:center;justify-content:center;color:#ffeec4;font-weight:900;font-size:36cqh;letter-spacing:.04em;text-shadow:0 2px 0 #3a0f4a,0 0 6px rgba(60,0,80,.6);white-space:nowrap}
#rwov .mtr-btn:hover{background-image:url(assets/ui/win/mbtn_h.webp?v=1)}
#rwov .mtr-btn:active{background-image:url(assets/ui/win/mbtn_p.webp?v=1)}#rwov .mtr-btn:active span{transform:translateY(3%)}
@media(hover:none){#rwov .mtr-btn:hover{background-image:url(assets/ui/win/mbtn_n.webp?v=1)}}`;document.head.appendChild(st)}
