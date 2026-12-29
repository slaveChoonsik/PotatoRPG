/* ===== 가계부 · 일일 정산 (2026-12-24 사용자 기획 7번 「거래 내역 & 일일 정산 로그」) =====
   골드가 바뀔 때마다(S.gold 접근자) 그날(S.day) 장부에 어디서 벌고 어디에 썼는지 적어요.
   - 어디서: ① ledTag()로 직접 붙인 이름(아이템 판매는 물건 이름까지) ② 호출한 함수 이름(LEDF) ③ 열려 있는 창(LEDW) ④ 기타
   - 저장 S.led = {날짜: {i:{'분류|세부':골드}, o:{...}}}, 최근 LEDK일만 남김. 세이브를 불러온 순간의 골드는 거래로 안 셈.
   - 춘식이워치 → 📒 가계부 (지난 7일 막대그래프 · 분류별 순위 · 어제 정산). 처음 쓰는 저장은 이 기능 이후 거래부터 쌓여요. */
const LEDK=14;let LEDT=null,LEDON=1;
function ledTag(t,f){const o=LEDT;LEDT=t;try{return f()}finally{LEDT=o}}
// 함수 이름 → 분류(안쪽 함수부터 봄). 이름이 바뀌거나 새 수입·지출 함수를 만들면 여기 한 줄
const LEDF=[
 [/^(smBuy|smBuy1)$/,'비밀 상인'],
 [/^(sell|sellm|sello)$/,'판매'],
 [/^(frTake|fmEnd|ex)$/,'농사'],
 [/^(retreat|add|raidEnd|clearRw|afterRun|mushwRw|.*Clear)$/,'던전'],
 [/^achCheck$/,'업적'],[/^mailGrant$/,'우편'],[/^expGrant$/,'원정'],[/^dxClaim$/,'도감 보상'],[/^give$/,'도박장 경품'],
 [/^(rescout|bcancel|facdel2)$/,'돌려받음'],
 [/^openPlace$/,'마을 탐색'],
 [/^(fgTake|forge|craft|enh)$/,'대장간'],[/^shopbuy$/,'상점'],[/^payCost$/,'시설 강화'],
 [/^(tax|mtaxPay)$/,'세금'],[/^doadv$/,'전직'],[/^(rest|heal)$/,'숙소·치료'],[/^(hire|doScout)$/,'고용'],
 [/^(sq\w*|ep\w*|qdone|.*Pay|.*Report|.*Resume|.*VilRw)$/,'퀘스트'],
];
// 열린 창 → 분류(이름으로 못 찾았을 때)
const LEDW=[['#cvov','편의점'],['#fuov','시설 강화'],['#alov,#alcov','연금술'],['#casov,#csov,#slov','도박장'],['#shov,#shopov','상점'],['#fgov,#smov','대장간'],['#ckov','식당'],['#mlov','우편']];
function ledCat(){if(LEDT)return LEDT;let st='';try{st=new Error().stack||''}catch(e){}
 const nm=[...st.matchAll(/at (?:async )?(?:[\w$]+\.)*([\w$]+) [(]/g)].map(m=>m[1]).filter(n=>!/^(led\w*|set|get|Object)$/.test(n));
 for(const n of nm)for(const [r,c] of LEDF)if(r.test(n))return c;
 for(const [q,c] of LEDW)if(document.querySelector(q))return c;
 if(typeof D!=='undefined'&&D)return'던전';return'기타'}
function ledAdd(d){try{const c=ledCat(),day=S.day|0;S.led=S.led&&typeof S.led==='object'?S.led:{};const e=S.led[day]||(S.led[day]={i:{},o:{}}),b=d>0?e.i:e.o;b[c]=(b[c]||0)+Math.abs(d);
 for(const k in S.led)if(+k<day-LEDK)delete S.led[k]}catch(e){}}
function ledHook(){if(typeof S!=='object'||!S)return;const ds=Object.getOwnPropertyDescriptor(S,'gold');if(ds&&ds.get&&ds.get.__led)return;
 let v=+S.gold||0;const g=()=>v;g.__led=1;Object.defineProperty(S,'gold',{get:g,set(n){n=+n||0;const d=n-v;v=n;if(d&&LEDON)ledAdd(d)},enumerable:true,configurable:true})}
setInterval(ledHook,150);
// 세이브를 고치거나 다시 불러오는 동안 바뀐 골드는 거래가 아님
{const _m=migrate;migrate=function(s){LEDON=0;try{return _m.apply(this,arguments)}finally{LEDON=1}}}
// 판매는 물건 이름까지 적어요
setTimeout(()=>{const W=(k,nm)=>{const f=ACT[k];if(!f||f.__led)return;ACT[k]=function(v){let n='';try{n=nm(v)}catch(e){}return ledTag('판매'+(n?'|'+n:''),()=>f.apply(this,arguments))};ACT[k].__led=1};
 W('sell',v=>{const it=itemById(+v);return it&&(it.n||it.name)||''});W('sellm',v=>matName(v));W('sello',()=>'철광석')},0);

/* ---- 화면 ---- */
const LEDV={tab:'i'};
const ledFmt=n=>(n<0?'−':'')+numF(Math.round(Math.abs(n)));
function ledDays(n){const t=S.day|0,L=[];for(let d=t-n+1;d<=t;d++){if(d<1)continue;const e=(S.led||{})[d]||{i:{},o:{}},s=o=>Object.values(o||{}).reduce((a,b)=>a+b,0);L.push({d,i:s(e.i),o:s(e.o),e})}return L}
function ledSum(L,t){const m={};for(const x of L)for(const [k,v] of Object.entries(x.e[t]||{})){const [c,sub]=k.split('|');const o=m[c]||(m[c]={c,v:0,s:{}});o.v+=v;if(sub)o.s[sub]=(o.s[sub]||0)+v}return Object.values(m).sort((a,b)=>b.v-a.v)}
function openLedger(){ledHook();let d=$('#ledov');if(!d){d=document.createElement('div');d.id='ledov';d.className='uiov';document.body.appendChild(d);
  d.onclick=e=>{const b=e.target.closest('[data-ld]');if(e.target===d||(b&&b.dataset.ld==='x')){d.remove();return}if(b&&b.dataset.ld==='t'){LEDV.tab=b.dataset.v;ledR()}}}
 ledR();try{SFX.play('ui')}catch(e){}}
function ledR(){const d=$('#ledov');if(!d)return;const L=ledDays(7),ti=L.reduce((a,x)=>a+x.i,0),to=L.reduce((a,x)=>a+x.o,0),mx=Math.max(1,...L.map(x=>Math.max(x.i,x.o)));
 const y=(S.led||{})[(S.day|0)-1],yi=y?Object.values(y.i).reduce((a,b)=>a+b,0):0,yo=y?Object.values(y.o).reduce((a,b)=>a+b,0):0,yb=y?ledSum([{e:y}],'i')[0]:null,yw=y?ledSum([{e:y}],'o')[0]:null;
 const cats=ledSum(L,LEDV.tab),cm=Math.max(1,...cats.map(c=>c.v)),tot=LEDV.tab==='i'?ti:to;
 const bars=L.map(x=>`<div class="ldday${x.d===(S.day|0)?' now':''}"><div class="ldbx"><i class="in" style="height:${x.i/mx*100}%"></i><i class="out" style="height:${x.o/mx*100}%"></i></div><b>${x.d===(S.day|0)?'오늘':x.d+'일'}</b><small class="${x.i-x.o<0?'neg':''}">${x.i-x.o>=0?'+':''}${ledFmt(x.i-x.o)}</small></div>`).join('');
 const rows=cats.length?cats.map(c=>{const sub=Object.entries(c.s).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([n,v])=>`${esc(n)} ${numF(v)}`).join(' · ');
   return`<div class="ldrow"><div class="ldnm"><b>${esc(c.c)}</b>${sub?`<small>${sub}</small>`:''}</div><div class="ldbar"><i class="${LEDV.tab==='i'?'in':'out'}" style="width:${c.v/cm*100}%"></i></div><em>${numF(c.v)}G<small>${Math.round(c.v/Math.max(1,tot)*100)}%</small></em></div>`}).join('')
  :`<p class="ldemp">${LEDV.tab==='i'?'지난 7일 동안 번 골드가 아직 없어요':'지난 7일 동안 쓴 골드가 아직 없어요'}<br><small>가계부는 이 기능이 생긴 뒤의 거래부터 적혀요</small></p>`;
 d.innerHTML=`<div class="ldw"><button class="ldx" data-ld="x">✕</button><h3>📒 가계부</h3>
  <div class="ldyest"><b>어제 정산${(S.day|0)>1?` · ${(S.day|0)-1}일 차`:''}</b>${y&&(yi||yo)?`<span>번 골드 <em class="in">+${numF(yi)}</em> · 쓴 골드 <em class="out">−${numF(yo)}</em> · 남은 골드 <em class="${yi-yo<0?'out':'in'}">${yi-yo>=0?'+':''}${ledFmt(yi-yo)}</em></span><small>${yb?`가장 많이 번 곳 「${esc(yb.c)}」 ${numF(yb.v)}G`:''}${yb&&yw?' · ':''}${yw?`가장 많이 쓴 곳 「${esc(yw.c)}」 ${numF(yw.v)}G`:''}</small>`:'<span class="dim">어제는 골드 거래가 없었어요</span>'}</div>
  <div class="ldsum"><div><small>7일 수입</small><b class="in">${ti?"+":""}${numF(ti)}</b></div><div><small>7일 지출</small><b class="out">${to?"−":""}${numF(to)}</b></div><div><small>7일 합계</small><b class="${ti-to<0?'out':'in'}">${ti-to>=0?'+':''}${ledFmt(ti-to)}</b></div></div>
  <div class="ldchart">${bars}</div><div class="ldleg"><span><i class="in"></i>번 골드</span><span><i class="out"></i>쓴 골드</span></div>
  <div class="ldtabs"><button data-ld="t" data-v="i" class="${LEDV.tab==='i'?'on':''}">어디서 벌었나</button><button data-ld="t" data-v="o" class="${LEDV.tab==='o'?'on':''}">어디에 썼나</button></div>
  <div class="ldlist">${rows}</div></div>`}
// 춘식이워치에 「📒 가계부」
{const _w=wmenuOpen;wmenuOpen=function(){const r=_w.apply(this,arguments);const d=$('#wmenu');if(d&&!d.querySelector('[data-w="led"]')){const x=d.querySelector('[data-w="x"]'),b=document.createElement('button');b.dataset.w='led';b.textContent='📒 가계부';x.parentNode.insertBefore(b,x);b.addEventListener('click',()=>setTimeout(openLedger,0))}return r}}
