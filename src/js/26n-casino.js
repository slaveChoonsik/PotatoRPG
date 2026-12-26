/* ===== 비밀통로 지하 도박장 (2026-12-23 사용자 그림·지시) =====
   마을 「비밀통로」 문 → 걸어 다니는 방 T2P.casino(assets/casino/room.webp, 걷는 칸은 사용자 초록 마스크 → tools/casinocut.py).
   방 안에서 해당 자리로 가서 연다: 슬롯머신 줄(cslot) → 슬롯 그림 화면 #slov · 룰렛 테이블(cdice) → 홀짝 주사위 · 오른쪽 카운터(ccounter) → 환전소/오늘의 경품.
   원래 비밀통로로 가던 춘식이 제작소(lab · 더 깊은 계단 = 주간 레이드)는 「수상한 비밀창고」 문으로 그대로 들어간다.
   골드는 안 쓰고 감자로 코인을 산다: 감자 1 = 코인 10 (CSX.buy), 되팔기 코인 10 = 감자 1 (수수료 없음, 2026-12-26 사용자) (CSX.sell).
   슬롯(SLS, 9그림, 왼쪽부터 3개 = p3배 · 왼쪽 두 칸 = p2배, 환급률 약 93%) · 홀짝 주사위(홀·짝 ×1.9, 더블 ×5.5).
   경품은 날마다 바뀜(casShop, 저장마다 다른 씨앗 S.cas.salt + 날짜): 보통 4칸 + 희귀 1칸(60%) + 마지막 칸(대박 CJACK=7% · 희귀 40%). 보통·희귀는 10%로 특가 −40%. 초월석은 산 순간 그 등급 내 용병 중 초월 자리가 남은 용병에게.
   저장: S.coin · S.cas={salt,shop:{d,it:[{id,left,sale}]},log,won,lost}. 결과는 연출 전에 바로 저장. */
/* 대박 경품이 나올 하루 확률 (2026-12-23 사용자: 7% 정도) */
const CJACK=.07;
const CSX={buy:10,sell:10,bets:[10,20,50,100,200,500]};
/* 슬롯 그림: assets/casino/sym.webp 칸 순서 */
const SLS=[{n:'감자',w:36,p3:6,p2:2},{n:'고구마',w:24,p3:10,p2:3},{n:'당근',w:15,p3:16,p2:3},{n:'코인',w:9,p3:25,p2:4},{n:'대머리',w:6,p3:40,p2:5},{n:'리본',w:4,p3:60,p2:6},{n:'메타몽',w:3,p3:100,p2:8},{n:'별',w:2,p3:250,p2:12},{n:'왕관',w:1,p3:1000,p2:30}];
const CASV='?v=1',CASA='assets/casino/';
/* 코인 그림 (2026-12-23 사용자 그림): 한 개 · 무더기 */
const CCO=(c='')=>`<img class="ii ${c}" src="${CASA}coin.webp${CASV}" alt="코인">`,CCS=(c='')=>`<img class="ii ${c}" src="${CASA}coins.webp${CASV}" alt="코인">`;
/* ---------- 경품 목록 (t: 0 보통 · 1 희귀 · 2 대박) — 2026-12-23 사용자: 골드·노예소환권·★3~5 장비·★3~5 초월석·철괴·도핑(물약), ★4·★5는 아주 비싸게 ---------- */
const casW=st=>{const it=mkWpn(pick(wTypes()),st);S.items.push(it);return it.name};
/* 초월석: 산 순간, 그 등급 용병 중 초월할 자리가 남은 용병을 먼저 골라 S.trs 에 1개 */
const casTrL=st=>S.roster.filter(m=>trOK(m)&&GSTAR[m.gr||(UNIQ[m.uq]||{}).gr||'L']===st);
const casTr=st=>{const L=casTrL(st);if(!L.length)return null;const R=L.filter(m=>trRoom(m.uq)),m=pick(R.length?R:L);S.trs=S.trs||{};S.trs[m.uq]=(S.trs[m.uq]||0)+1;return`${(UNIQ[m.uq]||{}).name||m.name}의 초월석`};
const casPot2=(k,n)=>()=>{S.pots[k]=(S.pots[k]||0)+n};
const CPOOL=[
 {id:'g1k',t:0,n:'골드 1,000',ic:'gold',c:300,q:3,give:()=>{S.gold+=1000}},
 {id:'g3k',t:0,n:'골드 3,000',ic:'gold',c:900,q:2,give:()=>{S.gold+=3000}},
 {id:'ore10',t:0,n:'철괴 ×10',ic:'ironore',c:250,q:3,give:()=>{S.ore=(S.ore||0)+10}},
 {id:'ore30',t:0,n:'철괴 ×30',ic:'ironore',c:700,q:1,give:()=>{S.ore=(S.ore||0)+30}},
 {id:'heal3',t:0,n:'회복 물약 ×3',ic:'p_heal',c:150,q:3,give:casPot2('heal',3)},
 {id:'rage2',t:0,n:'투지의 영약 ×2',ic:'p_rage',c:250,q:2,give:casPot2('rage',2)},
 {id:'might2',t:0,n:'강화 물약 ×2',ic:'p_might',c:250,q:2,give:casPot2('might',2)},
 {id:'cleanse2',t:0,n:'정화제 ×2',ic:'p_cleanse',c:150,q:2,give:casPot2('cleanse',2)},
 {id:'revive',t:0,n:'소생의 물약',ic:'p_revive',c:300,q:2,give:casPot2('revive',1)},
 {id:'w3',t:0,n:'★3 무기 (종류 랜덤)',wic:3,c:600,q:2,eq:1,give:()=>casW(3)},
 {id:'tr3',t:0,n:'★3 초월석 (내 ★3 용병 중)',img:'assets/tr/stone.png',tr:3,c:1500,q:1,give:()=>casTr(3)},
 {id:'tix',t:1,n:'노예소환권',img:'assets/ui/ticket.png?v=1',c:6000,q:1,give:()=>{S.tix=(S.tix||0)+1}},
 {id:'g10k',t:1,n:'골드 10,000',ic:'gold',c:3200,q:1,give:()=>{S.gold+=10000}},
 {id:'w4',t:1,n:'★4 무기 (종류 랜덤)',wic:4,c:15000,q:1,eq:1,give:()=>casW(4)},
 {id:'tr4',t:1,n:'★4 초월석 (내 ★4 용병 중)',img:'assets/tr/stone.png',tr:4,c:20000,q:1,give:()=>casTr(4)},
 {id:'tix3',t:2,n:'노예소환권 ×3',img:'assets/ui/ticket.png?v=1',c:15000,q:1,give:()=>{S.tix=(S.tix||0)+3}},
 {id:'g50k',t:2,n:'골드 50,000',ic:'gold',c:12000,q:1,give:()=>{S.gold+=50000}},
 {id:'w5',t:2,n:'★5 찬란한 무기',wic:5,c:80000,q:1,eq:1,give:()=>casW(5)},
 {id:'tr5',t:2,n:'★5 초월석 (내 ★5 용병 중)',img:'assets/tr/stone.png',tr:5,c:120000,q:1,give:()=>casTr(5)}];
/* 살 수 없는 이유 (없으면 '') */
const casWhy=p=>p.eq&&S.items.length>=storeCap()?'장비 보관함이 가득 찼어요':p.tr&&!casTrL(p.tr).length?`★${p.tr} 용병이 없어요`:'';
function casS(){const c=S.cas=S.cas||{};c.log=Array.isArray(c.log)?c.log:[];c.won=c.won||0;c.lost=c.lost||0;if(!c.salt)c.salt=1+Math.floor(Math.random()*1e9);if(typeof S.coin!=='number'||!isFinite(S.coin)||S.coin<0)S.coin=Math.max(0,Math.floor(+S.coin||0));return c}
const casPot=()=>(S.food&&S.food.p)||0;
function casLog(t){const c=casS();c.log.unshift(t);c.log.length=Math.min(c.log.length,8)}
/* 오늘의 경품: 날짜 + 저장 씨앗으로 정해서, 같은 날엔 다시 열어도 같음 */
function casShop(){const c=casS();if(c.shop&&c.shop.d===S.day&&Array.isArray(c.shop.it))return c.shop;
 let s=(c.salt^Math.imul(S.day,2654435761))>>>0;const R=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 const T=k=>CPOOL.filter(p=>p.t===k),used=[],take=L=>{const a=L.filter(p=>!used.includes(p.id));used.push(a[Math.floor(R()*a.length)].id)};
 for(let i=0;i<4;i++)take(T(0));
 take(R()<.6?T(1):T(0));
 {const r=R();take(r<CJACK?T(2):r<CJACK+.4?T(1):T(0))}
 c.shop={d:S.day,it:used.map(id=>{const p=CPOOL.find(x=>x.id===id);return{id,left:p.q,sale:p.t<2&&R()<.1?1:0}})};save();return c.shop}
const casPrice=e=>{const p=CPOOL.find(x=>x.id===e.id);return p?Math.round(p.c*(e.sale?.6:1)):0};
const casIc=p=>p.tr?`<span class="cstr"><img class="ii" src="${p.img}" alt=""><b>★${p.tr}</b></span>`:p.wic?wIcon({wt:0,wst:p.wic,wset:'rose'},'cswi'):p.img?`<img class="ii" src="${p.img}" alt="">`:II(p.ic);

/* ---------- 홀짝 주사위 · 카운터(환전/경품) 창 (#csov) ---------- */
const CSN={mode:'dice',tab:'ex',dbet:10,pick:null,n:1,roll:false,msg:'',dice:[1,1]};
function openCasino(mode){if(typeof S==='undefined'||!S)return;casS();CSN.mode=mode||'dice';CSN.tab=CSN.mode==='counter'?(CSN.tab==='prize'?'prize':'ex'):'dice';CSN.roll=false;CSN.n=1;CSN.msg=CSN.mode==='dice'?'딜러: 홀이야 짝이야? 골라 봐.':'';casR()}
function casClose(){const o=$('#csov');if(o)o.remove();CSN.roll=false}
function casR(){let o=$('#csov');if(!o){o=document.createElement('div');o.id='csov';o.className='uiov';o.innerHTML='<div class="csst" style="aspect-ratio:16/9;width:min(100vw,calc(100vh*16/9))"></div>';document.body.appendChild(o);o.addEventListener('click',e=>{if(e.target===o&&!CSN.roll)casClose()})}
 const st=o.querySelector('.csst'),c=casS(),T=CSN.tab,dice=CSN.mode==='dice';
 let h=`<div class="cshd"><b>${dice?'룰렛 테이블 · 홀짝 주사위':'카운터'}</b><small>지하 도박장 · 감자 전용</small><span class="cswal"><i>${CCO()}<em>코인</em><b>${numF(S.coin)}</b></i><i>${II('potato')}<em>감자</em><b>${numF(casPot())}</b></i></span><button class="csx" data-cs="close" aria-label="닫기"><img src="${CASA}b_close.webp${CASV}" alt=""></button></div>`;
 if(!dice)h+=`<div class="cstabs">${[['ex','🥔 환전소'],['prize','🎁 오늘의 경품']].map(([k,n])=>`<button class="${k===T?'on':''}" data-cs="tab" data-v="${k}">${n}</button>`).join('')}</div>`;
 h+=`<div class="csbody ${dice?'solo':''}">`;
 if(dice){const P=[['odd','홀',1.9],['even','짝',1.9],['dbl','더블',5.5]];
  h+=`<div class="csdice"><div class="csdd">${CSN.dice.map((v,i)=>`<div class="csdie" id="csd${i}">${casPips(v)}</div>`).join('')}</div>
   <div class="csmsg" id="csmsg">${esc(CSN.msg)}</div>
   <div class="cspick">${P.map(([k,n,m])=>`<button class="${CSN.pick===k?'on':''}" data-cs="pick" data-v="${k}"><b>${n}</b><small>${k==='dbl'?'두 주사위가 같은 수':'두 주사위 합이 '+n+'수'} · ×${m}</small></button>`).join('')}</div>
   <div class="csctl"><span>건 코인</span><div class="csbets">${CSX.bets.map(b=>`<button class="${b===CSN.dbet?'on':''}" data-cs="dbet" data-v="${b}" ${S.coin<b?'data-low="1"':''}>${numF(b)}</button>`).join('')}</div><button class="csgo" data-cs="roll" ${CSN.roll||!CSN.pick?'disabled':''}>${CSN.roll?'굴리는 중…':CSN.pick?'굴리기!':'먼저 고르세요'}</button></div></div>`}
 else if(T==='ex'){const n=CSN.n,mxB=casPot(),mxS=Math.floor(S.coin/CSX.sell);
  const num=`<div class="csnum"><button data-cs="n-" data-v="10">−10</button><button data-cs="n-" data-v="1">−1</button><span>${numF(n)}</span><button data-cs="n+" data-v="1">+1</button><button data-cs="n+" data-v="10">+10</button></div>`;
  h+=`<div class="csex"><div class="csexc"><b>감자 → 코인</b><p>${II('potato')} 1개 = ${CCS()} ${CSX.buy}개</p>${num}
    <button class="csgo" data-cs="buy" ${n<1||n>mxB?'disabled':''}>감자 ${numF(n)}개 → 코인 ${numF(n*CSX.buy)}개</button><small>보유 감자 ${numF(mxB)}개 <button class="cslink" data-cs="nmax" data-v="b">전부</button></small></div>
   <div class="csexc"><b>코인 → 감자</b><p>${CCS()} ${CSX.sell}개 = ${II('potato')} 1개 <em>(수수료 없음)</em></p>${num}
    <button class="csgo" data-cs="sell" ${n<1||n>mxS?'disabled':''}>코인 ${numF(n*CSX.sell)}개 → 감자 ${numF(n)}개</button><small>바꿀 수 있는 감자 ${numF(mxS)}개 <button class="cslink" data-cs="nmax" data-v="s">최대</button></small></div></div>
   <div class="csnote">골드로는 코인을 살 수 없어요. 감자는 감자농장에서 길러요.</div>`}
 else{const sh=casShop();
  h+=`<div class="csprize">${sh.it.map((e,i)=>{const p=CPOOL.find(x=>x.id===e.id);if(!p)return'';const pr=casPrice(e),why=casWhy(p),ok=e.left>0&&S.coin>=pr&&!why;
   return`<div class="cspz t${p.t} ${e.left>0?'':'sold'}">${p.t===2?'<i class="cstag big">대박!</i>':p.t===1?'<i class="cstag">희귀</i>':''}${e.sale?'<i class="cstag sale">특가 −40%</i>':''}${casIc(p)}<b>${esc(p.n)}</b><em>${why?`<span class="why">${why}</span>`:'남은 수량 '+e.left}</em><button class="csgo" data-cs="prize" data-v="${i}" ${ok?'':'disabled'}>${CCO()}${e.sale?`<s>${numF(p.c)}</s>`:''}${numF(pr)}</button></div>`}).join('')}</div>
   <div class="csnote">경품은 날마다 바뀌어요 · 가끔 대박 경품이 들어와요</div>`}
 h+=`</div><div class="cslog">${c.log.length?c.log.map(t=>`<span>${esc(t)}</span>`).join(''):'<span>아직 기록이 없어요</span>'}</div>`;
 st.innerHTML=h;st.onclick=casClick}
function casPips(v){const P={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]}[v]||[5];return Array.from({length:9},(_,i)=>`<i class="${P.includes(i+1)?'on':''}"></i>`).join('')}
function casMsg(t){CSN.msg=t;const m=$('#csmsg');if(m)m.textContent=t}
function casClick(e){const t=e.target.closest('[data-cs]');if(!t||t.disabled)return;const a=t.dataset.cs,v=t.dataset.v;
 if(a==='close'){if(CSN.roll)return;return casClose()}
 if(CSN.roll)return;
 if(a==='tab'){CSN.tab=v;CSN.n=1;return casR()}
 if(a==='dbet'){CSN.dbet=+v;return casR()}if(a==='pick'){CSN.pick=v;return casR()}
 if(a==='n+'){CSN.n=Math.min(99999,CSN.n+ +v);return casR()}if(a==='n-'){CSN.n=Math.max(1,CSN.n-+v);return casR()}
 if(a==='nmax'){CSN.n=Math.max(1,v==='b'?casPot():Math.floor(S.coin/CSX.sell));return casR()}
 if(a==='buy'){const n=CSN.n;if(n<1||casPot()<n)return toast('감자가 모자라요');S.food.p-=n;S.coin+=n*CSX.buy;casLog(`환전 감자 ${n} → 코인 ${n*CSX.buy}`);save();render();try{SFX.play('coin')}catch(x){}CSN.n=1;return casR()}
 if(a==='sell'){const n=CSN.n;if(n<1||S.coin<n*CSX.sell)return toast('코인이 모자라요');S.coin-=n*CSX.sell;S.food.p=(S.food.p||0)+n;casLog(`환전 코인 ${n*CSX.sell} → 감자 ${n}`);save();render();try{SFX.play('coin')}catch(x){}CSN.n=1;return casR()}
 if(a==='prize'){const sh=casShop(),e=sh.it[+v],p=e&&CPOOL.find(x=>x.id===e.id);if(!p)return;const pr=casPrice(e);if(e.left<=0)return toast('다 팔렸어요');if(S.coin<pr)return toast('코인이 모자라요');
  {const w=casWhy(p);if(w)return toast(w)}
  const r=p.give();S.coin-=pr;e.left--;casLog(`경품 ${p.n} (−${pr})`);save();render();try{SFX.play(p.t===2?'fanfare':'buy')}catch(x){}toast(`🎁 ${typeof r==='string'?r:p.n}을(를) 받았어요!`);return casR()}
 if(a==='roll')return casRoll()}
function casRoll(){const b=CSN.dbet,k=CSN.pick;if(!k)return;if(S.coin<b)return toast(`코인이 모자라요 (필요 ${b}) · 카운터에서 감자를 코인으로 바꿔요`);S.coin-=b;const d=[1+((Math.random()*6)|0),1+((Math.random()*6)|0)],sum=d[0]+d[1],
  hit=k==='odd'?sum%2===1:k==='even'?sum%2===0:d[0]===d[1],m=k==='dbl'?5.5:1.9,win=hit?Math.floor(b*m):0;
 S.coin+=win;const c=casS();if(win>b)c.won+=win-b;else c.lost+=b-win;casLog(`주사위 ${{odd:'홀',even:'짝',dbl:'더블'}[k]} ${b} → ${win?'+'+win:'꽝'}`);save();
 CSN.roll=true;casMsg('데구르르…');casR();const st=Date.now(),tick=()=>{if(!$('#csov')){CSN.roll=false;CSN.dice=d;return}const dt=Date.now()-st;
  if(dt<1000){for(let i=0;i<2;i++){const el=$('#csd'+i);if(el){el.innerHTML=casPips(1+((Math.random()*6)|0));el.classList.add('run')}}return setTimeout(tick,80)}
  CSN.roll=false;CSN.dice=d;CSN.msg=`${d[0]} + ${d[1]} = ${sum} (${sum%2?'홀':'짝'}${d[0]===d[1]?' · 더블':''}) · ${win?'코인 +'+numF(win):'꽝!'}`;render();casR();try{SFX.play(win?'coin':'ui')}catch(x){}};
 setTimeout(tick,80)}

/* ---------- 슬롯머신 그림 화면 (#slov, assets/casino/slotbg.webp 1672×941) ---------- */
const SL={bet:10,spin:false,auto:0,r:[0,1,2],last:0,msg:'',table:false,lv:0};
function casRand(){const T=SLS.reduce((a,s)=>a+s.w,0);let r=Math.random()*T;for(let i=0;i<SLS.length;i++){r-=SLS[i].w;if(r<0)return i}return 0}
function casPay(r){const a=SLS[r[0]];if(r[0]===r[1]&&r[1]===r[2])return{m:a.p3,t:`${a.n} 3개! ×${a.p3}`};if(r[0]===r[1])return{m:a.p2,t:`${a.n} 2개 ×${a.p2}`};return{m:0,t:'꽝'}}
const slSym=(k,cl='')=>`<i class="slsym ${cl}" style="background-position:${k/8*100}% 0"></i>`;
function openSlot(){if(typeof S==='undefined'||!S)return;casS();SL.spin=false;SL.auto=0;SL.table=false;SL.msg=SL.msg||'레버를 당겨요!';slR()}
function slClose(){if(SL.spin)return;SL.auto=0;const o=$('#slov');if(o)o.remove()}
function slR(){const W=1672,H=941,st=uiOv('slov',CASA+'slotbg.webp'+CASV,W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),b=SL.bet,can=!SL.spin&&S.coin>=b;
 const btn=(k,x,y,s,act,off,tip,cl='')=>`<button class="slb ${cl}" style="${X(x,y,s,s)}" data-sl="${act}" ${off?'disabled':''} aria-label="${tip}" title="${tip}"><img src="${CASA}b_${k}.webp${CASV}" alt=""><img class="p" src="${CASA}b_${k}${k==='close'?'':'_p'}.webp${CASV}" alt=""></button>`;
 let h=`<div class="slval" style="${X(60,92,330,80)}">${CCS()}<span><em>코인</em><b>${numF(S.coin)}</b></span></div><div class="slval" style="${X(1290,92,330,80)}">${II('potato')}<span><em>감자</em><b>${numF(casPot())}</b></span></div>`;
 h+=`<button class="slttl" style="${X(590,84,490,96)}" data-sl="table"><b>감자 슬롯</b><small>배당표 보기 ▸</small></button>`;
 h+=[468,722,976].map((x,i)=>`<div class="slreel" id="slr${i}" style="${X(x,272,229,388)}">${slReel(i)}</div>`).join('');
 h+=`<div class="slwin" id="slwin" style="${X(468,272,737,388)}"></div>`;
 h+=`<div class="slbox" style="${X(497,745,196,80)}"><em>베팅</em><b>${numF(b)}</b></div><div class="slbox" style="${X(737,745,196,80)}"><em>당첨</em><b>${SL.last?'+'+numF(SL.last):'-'}</b></div><div class="slbox msg" style="${X(977,745,196,80)}" id="slmsg">${esc(SL.auto?`자동 ${SL.auto}회 남음`:SL.msg)}</div>`;
 h+=`<button class="sllev" style="${X(1210,300,180,380)}" data-sl="spin" ${can?'':'disabled'} aria-label="레버 당기기"><i id="sllv" style="background-position:${SL.lv/5*100}% 0"></i></button>`;
 h+=btn('minus',35,775,92,'minus',SL.spin,'베팅 내리기')+btn('plus',135,775,92,'plus',SL.spin,'베팅 올리기')+btn('max',235,775,92,'max',SL.spin,'최대 베팅');
 h+=btn('auto',1372,775,92,'auto',SL.spin&&!SL.auto,SL.auto?'자동 멈추기':'자동 10회',SL.auto?'on':'');
 h+=`<button class="slb big" style="${X(1478,745,150,150)}" data-sl="spin" ${can?'':'disabled'} aria-label="돌리기"><img src="${CASA}b_${can||SL.spin?'spin':'spin_x'}.webp${CASV}" alt=""><img class="p" src="${CASA}b_spin_p.webp${CASV}" alt=""></button>`;
 h+=btn('close',1592,208,68,'close',false,'닫기');
 if(SL.auto)h+=`<div class="slauto" style="${X(1352,738,132,34)}">AUTO ${SL.auto}</div>`;
 if(SL.table)h+=`<div class="sltab" style="${X(462,196,748,540)}" data-sl="table"><b>배당표 <small>(왼쪽부터 같은 그림)</small></b><div>${SLS.map((s,k)=>({s,k})).reverse().map(({s,k})=>`<p>${slSym(k)}${slSym(k)}${slSym(k)}<em>×${s.p3}</em><span>${slSym(k)}${slSym(k)}<i>×${s.p2}</i></span></p>`).join('')}</div><small>눌러서 닫기 · 환급률 약 93%</small></div>`;
 st.innerHTML=h;st.onclick=slClick}
function slReel(i,mid){const m=mid==null?SL.r[i]:mid;return`<div class="slstrip">${slSym(casRand(),'dim')}${slSym(m)}${slSym(casRand(),'dim')}</div>`}
function slClick(e){const t=e.target.closest('[data-sl]');if(!t||t.disabled)return;const a=t.dataset.sl;
 if(a==='close')return slClose();if(a==='table'){SL.table=!SL.table;return slR()}
 if(a==='auto'){if(SL.auto){SL.auto=0;return slR()}SL.auto=10;return slSpin()}
 if(SL.spin)return;const B=CSX.bets;
 if(a==='minus'){SL.bet=B[Math.max(0,B.indexOf(SL.bet)-1)]||B[0];return slR()}
 if(a==='plus'){SL.bet=B[Math.min(B.length-1,B.indexOf(SL.bet)+1)]||B[0];return slR()}
 if(a==='max'){SL.bet=B.filter(x=>x<=S.coin).pop()||B[0];return slR()}
 if(a==='spin')return slSpin()}
function slSpin(){if(SL.spin)return;const b=SL.bet;if(S.coin<b){SL.auto=0;SL.msg='코인 부족 · 카운터로';slR();return toast(`코인이 모자라요 (필요 ${b}) · 카운터에서 감자를 코인으로 바꿔요`)}
 S.coin-=b;const r=[casRand(),casRand(),casRand()],pay=casPay(r),win=b*pay.m;
 /* 결과는 돌리기 전에 바로 저장 (도중에 창을 닫거나 새로고침해도 결과가 같음) */
 S.coin+=win;const c=casS();if(win>b)c.won+=win-b;else c.lost+=b-win;casLog(`슬롯 ${b} → ${win?'+'+win:'꽝'}`);save();
 SL.spin=true;SL.table=false;SL.last=0;SL.msg='드르르르…';slR();try{SFX.play('ui')}catch(x){}
 /* 레버가 내려갔다 올라옴 (6프레임) */
 [1,2,3,4,5,0].forEach((f,i)=>setTimeout(()=>{SL.lv=f;const l=$('#sllv');if(l)l.style.backgroundPosition=`${f/5*100}% 0`},i*60));
 for(let i=0;i<3;i++){const el=$('#slr'+i);if(el)el.classList.add('run')}
 const st=Date.now(),stop=[800,1200,1600];const tick=()=>{if(!$('#slov')){SL.spin=false;SL.auto=0;SL.r=r;return}const dt=Date.now()-st;let all=true;
  for(let i=0;i<3;i++){const el=$('#slr'+i);if(!el)continue;if(dt<stop[i]){all=false;el.innerHTML=`<div class="slstrip spin">${slSym(casRand())}${slSym(casRand())}${slSym(casRand())}</div>`}else if(el.classList.contains('run')){el.classList.remove('run');el.innerHTML=slReel(i,r[i]).replace('slstrip','slstrip stop');try{SFX.play('step')}catch(x){}}}
  if(!all)return setTimeout(tick,60);SL.spin=false;SL.r=r;SL.last=win;SL.msg=win?pay.t:'꽝!';if(SL.auto>0)SL.auto--;render();slR();
  if(win){try{SFX.play(pay.m>=40?'fanfare':'coin')}catch(x){}const w=$('#slwin');if(w){w.innerHTML=`<b>${esc(pay.t)}</b><span>+${numF(win)}</span>`;w.className='slwin on'+(pay.m>=40?' jack':'')}}
  if(SL.auto>0)setTimeout(()=>{if($('#slov')&&SL.auto>0&&!SL.spin)slSpin()},win?1200:650)};
 setTimeout(tick,60)}

/* ---------- 방 (T2P.casino) ---------- */
const CASMASK='000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000110000111100000000000000000000000000000000000000000000001111100011100010000000000|000011110010000110000111100000000000000000000000000000000000000000000001111100011100010001111000|000011111110000110000111100000000000000000000000000000000000000000000001111100011100011111111000|000011111110000110000111100000000000000000000000000000000000000000000001111100011000011111111000|000011111000000000000011100000000000000000000000000000000000000000000001110000000000000111111000|000011111000000000000011111111000000000000000000000000000000000000011111110000000000000111111000|000011111000000000000011111111111111111111111111111111111111111111111111110000000000000111111000|000011111000000000000011111111111111111111111111111111111111111111111111110000000000000111111000|000011111000000000000011111111111111111111111111111111111111111111111111110000000000000111111000|000111111000000000000011111111111111111111111111111111111111111111111111110000000000000111111000|000111111000000000000011111111111111111111111111111111111111111111111111110000000000000111111000|000111111110000000000111111111111111111111111111111111111111111111111111111100000000011111111000|000111111110000000000111111111111111111111111111111111111111111111111111111100000000011111111000|000111111110000000000111111111111111111111111111111111111111111111111111111100000000011111111000|000111111111111111111111111111111111111111111111111110001111100111111111111111111111111111111000|000111100011111111111111111111111111111111111111111110001111000111111111111111111111111100000000|000110000011111111111111111111111111111111111111111110000000000111111111111111111100000000000000|000100000001111111111111000001111111111111111111111100000000000111111111111111111100000000000000|000000000000000000001111000001111111111111111111100000000000000000111111111111111100000000000000|000000000000000000000111000001111111111111111111100000000000000000111111111100111100000000000000|000000000000000000000000000000011111111111111111100000000000000000111111111000011100000000000000|000000000000000000000000000000001111111111111111100000000000000000111111111000011100000000000000|000000000000000000000000000000001111111111111111100000000000000000111111110000011100000000000000|000000000000000000000000000000001111111111111111000000000000000000011111110000000000000000000000|000000000000000000000000000000001111111111111111000000000000000000011111110000000000000000000000|000000000000000000000000000000001111111111111111000000000000000000011111110000000000000000000000|000000000000000000000000000000001111111111111111000000000000000000011111110000000000000000000000|000000000000000000000000000000001111111111111111000000000000000000011111110000000000000000000000|000000000000000000000000000000001111111111111111000000000000000000011111110000000000000000000000|000000000000000000000000000000001111111111111111000000000000000000011111110000000000000000000000|000000000000000000000000000000001111111111111111100000000000000000111111110000000000000000000000|000000000000000000000000000000001111111111111111100000000000000000111111110000000000000000000000|000000000000000000000000000000001111111111111111110000000000000001111111110000000000000000000000|000000000000000000000000000000001111111111111111111110000000001111111111111000000000000000000000|000100000000000000000000000000001111111111111111111111111111111111111111111000000000000000011000|000100000000000000000000000000001111111111111111111111111111111111111111111000000000000111111000|000111110000000000000000000000001111111111111111111111111111111111111111111100000000001111111000|000111111110000000111111111111111111111111111111111111111111111111111111111110000000011111111000|000011000111111111111111111111111111111111111111111111111111111111111111111111111111111000110000|000000000111111111111111111111111111111111111111111111111111111111111111111111111111111000000000|000000000011111111111111111111111111111100011111111110001111111111111111111111111111110000000000|000000000011111111111111111111111111111100011111111100001111111111111111111111111111110000000000|000000000011111111111111111111111111111100000111111000001111111111111111111111111111110000000000|000000000011111111111111111111111111111100000111111000001111111111111111111111111111110000000000|000000000000000000000000000000000000000000000111111000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000111111000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000111111000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000111111000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000111111000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000';
T2P.casino={n:'비밀통로 · 지하 도박장',img:CASA+'room.webp'+CASV,iw:1672,ih:941,mask:CASMASK,ex:{},out:{pan:'plaza',x:.778,y:.80},exit:[.5,.93,.05],
 /* 실내 방은 clamp 가 꼭 있어야 함(없으면 걸을 때마다 오류로 끊겨 보임) — 벽은 마스크가 막고, 여기선 화면 밖으로만 안 나가게 */
 clamp:(x,y)=>[Math.max(.03,Math.min(.97,x)),Math.max(.1,Math.min(.96,y))],h:[
 {id:'cslot',n:'슬롯머신 · 감자 슬롯',r:[.31,.11,.70,.31],door:[.50,.34]},
 {id:'cdice',n:'룰렛 테이블 · 홀짝 주사위',r:[.50,.42,.70,.73],door:[.60,.76]},
 {id:'ccounter',n:'카운터 · 환전소 · 오늘의 경품',r:[.78,.44,.98,.75],door:[.745,.62]},
 {id:'ccard',n:'카드 테이블',r:[.10,.21,.23,.42],door:[.17,.44]},{id:'ccard',n:'카드 테이블',r:[.77,.21,.91,.42],door:[.85,.44]}]};
T2IN.passage=Object.assign({},T2IN.passage,{plaza:'casino'});
if(typeof T3REV!=='undefined'){T3REV.lab='secret';T3REV.casino='passage'}
{const P=T2P.plaza&&T2P.plaza.h&&T2P.plaza.h.find(x=>x.id==='passage');if(P)P.n='비밀통로 · 지하 도박장'}
{const _i=t2Inner;t2Inner=function(o){if(o&&T2.pan==='casino'&&!CUT.on){if(o.id==='cslot'){openSlot();return true}if(o.id==='cdice'){openCasino('dice');return true}if(o.id==='ccounter'){openCasino('counter');return true}if(o.id==='ccard'){toast('🃏 딜러가 아직 출근 전이에요. 카드 게임은 준비 중!');return true}}return _i.apply(this,arguments)}}
