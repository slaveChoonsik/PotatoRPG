/* ===== 비밀통로 지하 도박장 (2026-12-23 사용자) =====
   마을 「비밀통로」 = 도박장. 원래 비밀통로로 가던 춘식이 제작소(lab · 더 깊은 계단 = 주간 레이드)는 「수상한 비밀창고」 문으로 그대로 들어간다.
   현금(골드)은 쓰지 않고 감자로 코인을 산다: 감자 1개 = 코인 10개 (CSX.buy). 되팔기는 코인 12개 = 감자 1개 (CSX.sell, 수수료).
   게임: 슬롯머신(환급률 약 91%) · 홀짝 주사위(홀·짝 ×1.9, 더블 ×5.5). 경품 교환소(CSP, 하루 한도 lim).
   저장: S.coin(보유 코인) · S.cas={d(한도 날짜),b:{경품:오늘 산 수},log:[최근 결과],won,lost}
   그림은 아직 없어서 아이콘 아틀라스(II)와 CSS로만 그림 — 사용자 그림이 오면 바탕만 바꾸면 됨. */
const CSX={buy:10,sell:12,bets:[10,50,100,500]};
/* 슬롯 그림 (왼쪽부터 같은 그림 3개 = p3배, 왼쪽 두 칸만 같으면 p2배) */
const CSS_=[{k:'potato',n:'감자',w:30,p3:6,p2:2},{k:'sweet',n:'고구마',w:24,p3:10,p2:2},{k:'carrot',n:'당근',w:18,p3:16,p2:2},{k:'wheat',n:'밀',w:14,p3:25,p2:3},{k:'key',n:'열쇠',w:9,p3:60,p2:5},{k:'g_red',n:'루비',w:5,p3:200,p2:10}];
const CSP=[
 {id:'tix',n:'노예소환권',ic:()=>'<img class="ii" src="assets/ui/ticket.png?v=1" alt="">',c:5000,lim:1,give:()=>{S.tix=(S.tix||0)+1},d:'가방 → 소비에서 소환'},
 {id:'key',n:'보물상자 열쇠',ic:()=>II('key'),c:400,lim:3,give:()=>{S.keys=(S.keys||0)+1},d:'던전 황금 보물상자'},
 {id:'gbar',n:'금괴',ic:()=>II('gbar'),c:300,lim:5,give:()=>{S.res.gbar=(S.res.gbar||0)+1},d:'대장간 보조 금속'},
 {id:'dust',n:'마법 가루',ic:()=>II('dust'),c:150,lim:10,give:()=>{S.res.dust=(S.res.dust||0)+1},d:'대장간 정수·시설 강화'},
 {id:'heal',n:'회복 물약',ic:()=>II('p_heal'),c:80,lim:10,give:()=>{S.pots.heal=(S.pots.heal||0)+1},d:'던전에서 동료 회복'},
 {id:'fert',n:'비료',ic:()=>'<img class="ii" src="assets/farm/fert.png?v=1" alt="">',c:60,lim:10,give:()=>{frS().ft=(frS().ft||0)+1},d:'감자농장 수확량 +2'}];
const CSN={tab:'slot',bet:10,dbet:10,pick:null,n:1,spin:false,reels:[0,1,2],msg:'',dice:[1,1],roll:false};
function casS(){const c=S.cas=S.cas||{d:0,b:{},log:[],won:0,lost:0};if(c.d!==S.day){c.d=S.day;c.b={}}if(typeof S.coin!=='number'||!isFinite(S.coin)||S.coin<0)S.coin=Math.max(0,Math.floor(+S.coin||0));return c}
const casPot=()=>(S.food&&S.food.p)||0;
function casLog(t){const c=casS();c.log.unshift(t);c.log.length=Math.min(c.log.length,8)}
function casRand(){const T=CSS_.reduce((a,s)=>a+s.w,0);let r=Math.random()*T;for(let i=0;i<CSS_.length;i++){r-=CSS_[i].w;if(r<0)return i}return 0}
function casPay(r){const a=CSS_[r[0]];if(r[0]===r[1]&&r[1]===r[2])return{m:a.p3,t:`${a.n} 3개! ×${a.p3}`};if(r[0]===r[1])return{m:a.p2,t:`${a.n} 2개 ×${a.p2}`};return{m:0,t:'꽝'}}
function openCasino(){if(typeof S==='undefined'||!S)return;casS();CSN.spin=false;CSN.roll=false;CSN.msg=CSN.msg||'어서 와. 여기선 골드 안 받아. 감자만 받지.';casR()}
function casClose(){const o=$('#csov');if(o)o.remove();CSN.spin=false;CSN.roll=false}
function casR(){let o=$('#csov');if(!o){o=document.createElement('div');o.id='csov';o.className='uiov';o.innerHTML='<div class="csst" style="aspect-ratio:16/9;width:min(100vw,calc(100vh*16/9))"></div>';document.body.appendChild(o);o.addEventListener('click',e=>{if(e.target===o&&!CSN.spin&&!CSN.roll)casClose()})}
 const st=o.querySelector(".csst"),c=casS(),T=CSN.tab,TB=[['slot','🎰 슬롯머신'],['dice','🎲 홀짝 주사위'],['ex','🥔 환전소'],['prize','🎁 경품 교환소']];
 let h=`<div class="cshd"><b>지하 도박장</b><small>비밀통로 아래 · 감자 전용</small><span class="cswal"><i>${II('gold')}<em>코인</em><b>${numF(S.coin)}</b></i><i>${II('potato')}<em>감자</em><b>${numF(casPot())}</b></i></span><button class="csx" data-cs="close" aria-label="닫기">✕</button></div>`;
 h+=`<div class="cstabs">${TB.map(([k,n])=>`<button class="${k===T?'on':''}" data-cs="tab" data-v="${k}" ${CSN.spin||CSN.roll?'disabled':''}>${n}</button>`).join('')}</div><div class="csbody">`;
 const betRow=(cur,key)=>`<div class="csbets">${CSX.bets.map(b=>`<button class="${b===cur?'on':''}" data-cs="${key}" data-v="${b}" ${S.coin<b?'data-low="1"':''}>${numF(b)}</button>`).join('')}</div>`;
 if(T==='slot'){
  h+=`<div class="csslot"><div class="csreels">${CSN.reels.map((r,i)=>`<div class="csreel" id="csr${i}">${II(CSS_[r].k)}</div>`).join('')}</div>
   <div class="csmsg" id="csmsg">${esc(CSN.msg)}</div>
   <div class="csctl"><span>건 코인</span>${betRow(CSN.bet,'bet')}<button class="csgo" data-cs="spin" ${CSN.spin?'disabled':''}>${CSN.spin?'돌아가는 중…':'당기기!'}</button></div></div>
   <div class="cstable"><b>배당표</b>${CSS_.slice().reverse().map(s=>`<p>${II(s.k)}${II(s.k)}${II(s.k)}<em>×${s.p3}</em></p>`).join('')}<p class="cs2">왼쪽 두 칸만 같아도 ×2~×10</p></div>`}
 else if(T==='dice'){
  const P=[['odd','홀',1.9],['even','짝',1.9],['dbl','더블',5.5]];
  h+=`<div class="csdice"><div class="csdd">${CSN.dice.map((v,i)=>`<div class="csdie" id="csd${i}">${casPips(v)}</div>`).join('')}</div>
   <div class="csmsg" id="csmsg">${esc(CSN.msg)}</div>
   <div class="cspick">${P.map(([k,n,m])=>`<button class="${CSN.pick===k?'on':''}" data-cs="pick" data-v="${k}"><b>${n}</b><small>${k==='dbl'?'두 주사위가 같은 수':'두 주사위 합이 '+n+'수'} · ×${m}</small></button>`).join('')}</div>
   <div class="csctl"><span>건 코인</span>${betRow(CSN.dbet,'dbet')}<button class="csgo" data-cs="roll" ${CSN.roll||!CSN.pick?'disabled':''}>${CSN.roll?'굴리는 중…':CSN.pick?'굴리기!':'먼저 고르세요'}</button></div></div>`}
 else if(T==='ex'){
  const n=CSN.n,mxB=casPot(),mxS=Math.floor(S.coin/CSX.sell);
  h+=`<div class="csex"><div class="csexc"><b>감자 → 코인</b><p>${II('potato')} 1개 = ${II('gold')} ${CSX.buy}개</p>
    <div class="csnum"><button data-cs="n-" data-v="10">−10</button><button data-cs="n-" data-v="1">−1</button><span>${numF(n)}</span><button data-cs="n+" data-v="1">+1</button><button data-cs="n+" data-v="10">+10</button></div>
    <button class="csgo" data-cs="buy" ${n<1||n>mxB?'disabled':''}>감자 ${numF(n)}개 → 코인 ${numF(n*CSX.buy)}개</button><small>보유 감자 ${numF(mxB)}개 <button class="cslink" data-cs="nmax" data-v="b">전부</button></small></div>
   <div class="csexc"><b>코인 → 감자</b><p>${II('gold')} ${CSX.sell}개 = ${II('potato')} 1개 <em>(수수료 포함)</em></p>
    <div class="csnum"><button data-cs="n-" data-v="10">−10</button><button data-cs="n-" data-v="1">−1</button><span>${numF(n)}</span><button data-cs="n+" data-v="1">+1</button><button data-cs="n+" data-v="10">+10</button></div>
    <button class="csgo" data-cs="sell" ${n<1||n>mxS?'disabled':''}>코인 ${numF(n*CSX.sell)}개 → 감자 ${numF(n)}개</button><small>바꿀 수 있는 감자 ${numF(mxS)}개 <button class="cslink" data-cs="nmax" data-v="s">최대</button></small></div></div>
   <div class="csnote">골드로는 코인을 살 수 없어요. 감자는 감자농장에서 길러요.</div>`}
 else{h+=`<div class="csprize">${CSP.map(p=>{const got=c.b[p.id]||0,left=p.lim-got,ok=left>0&&S.coin>=p.c;return`<div class="cspz ${left>0?'':'sold'}">${p.ic()}<b>${p.n}</b><small>${p.d}</small><em>오늘 ${left}/${p.lim}</em><button class="csgo" data-cs="prize" data-v="${p.id}" ${ok?'':'disabled'}>${II('gold')}${numF(p.c)}</button></div>`}).join('')}</div><div class="csnote">경품은 하루 한도가 있어요 (하루 마치기 뒤 다시 채워짐)</div>`}
 h+=`</div><div class="cslog">${c.log.length?c.log.map(t=>`<span>${esc(t)}</span>`).join(''):'<span>아직 기록이 없어요</span>'}</div>`;
 st.innerHTML=h;st.onclick=casClick}
function casPips(v){const P={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]}[v]||[5];return Array.from({length:9},(_,i)=>`<i class="${P.includes(i+1)?'on':''}"></i>`).join('')}
function casMsg(t){CSN.msg=t;const m=$('#csmsg');if(m)m.textContent=t}
function casClick(e){const t=e.target.closest('[data-cs]');if(!t||t.disabled)return;const a=t.dataset.cs,v=t.dataset.v;
 if(a==='close'){if(CSN.spin||CSN.roll)return;return casClose()}
 if(CSN.spin||CSN.roll)return;
 if(a==='tab'){CSN.tab=v;CSN.n=1;CSN.msg='';return casR()}
 if(a==='bet'){CSN.bet=+v;return casR()}if(a==='dbet'){CSN.dbet=+v;return casR()}if(a==='pick'){CSN.pick=v;return casR()}
 if(a==='n+'){CSN.n=Math.min(99999,CSN.n+ +v);return casR()}if(a==='n-'){CSN.n=Math.max(1,CSN.n-+v);return casR()}
 if(a==='nmax'){CSN.n=Math.max(1,v==='b'?casPot():Math.floor(S.coin/CSX.sell));return casR()}
 if(a==='buy'){const n=CSN.n;if(n<1||casPot()<n)return toast('감자가 모자라요');S.food.p-=n;S.coin+=n*CSX.buy;casLog(`환전 감자 ${n} → 코인 ${n*CSX.buy}`);save();render();try{SFX.play('coin')}catch(x){}CSN.n=1;return casR()}
 if(a==='sell'){const n=CSN.n;if(n<1||S.coin<n*CSX.sell)return toast('코인이 모자라요');S.coin-=n*CSX.sell;S.food.p=(S.food.p||0)+n;casLog(`환전 코인 ${n*CSX.sell} → 감자 ${n}`);save();render();try{SFX.play('coin')}catch(x){}CSN.n=1;return casR()}
 if(a==='prize'){const p=CSP.find(x=>x.id===v),c=casS();if(!p)return;if((c.b[p.id]||0)>=p.lim)return toast('오늘은 다 팔렸어요');if(S.coin<p.c)return toast('코인이 모자라요');S.coin-=p.c;c.b[p.id]=(c.b[p.id]||0)+1;p.give();casLog(`경품 ${p.n} (−${p.c})`);save();render();try{SFX.play('buy')}catch(x){}toast(`🎁 ${p.n}을(를) 받았어요!`);return casR()}
 if(a==='spin')return casSpin();if(a==='roll')return casRoll()}
function casSpin(){const b=CSN.bet;if(S.coin<b)return toast(`코인이 모자라요 (필요 ${b})`);S.coin-=b;const r=[casRand(),casRand(),casRand()],pay=casPay(r),win=b*pay.m;
 /* 결과는 돌리기 전에 바로 저장 (도중에 창을 닫거나 새로고침해도 결과가 같음) */
 S.coin+=win;const c=casS();if(win>b)c.won+=win-b;else c.lost+=b-win;casLog(`슬롯 ${b} → ${win?'+'+win:'꽝'}`);save();
 CSN.spin=true;casMsg('드르르르…');casR();try{SFX.play('ui')}catch(x){}
 const st=Date.now(),stop=[700,1100,1500];const tick=()=>{if(!$('#csov')){CSN.spin=false;CSN.reels=r;return}const dt=Date.now()-st;let all=true;
  for(let i=0;i<3;i++){const el=$('#csr'+i);if(!el)continue;if(dt<stop[i]){all=false;el.innerHTML=II(CSS_[(Math.random()*CSS_.length)|0].k);el.classList.add('run')}else if(el.classList.contains('run')){el.classList.remove('run');el.innerHTML=II(CSS_[r[i]].k);try{SFX.play('step')}catch(x){}}}
  if(!all)return setTimeout(tick,70);CSN.spin=false;CSN.reels=r;CSN.msg=win?`${pay.t} · 코인 +${numF(win)}`:'꽝! 다음엔 될 거야…';render();casR();
  if(win){try{SFX.play(pay.m>=25?'fanfare':'coin')}catch(x){}if(pay.m>=25){const s=$('#csov .csreels');if(s)s.classList.add('jack')}}};
 setTimeout(tick,70)}
function casRoll(){const b=CSN.dbet,k=CSN.pick;if(!k)return;if(S.coin<b)return toast(`코인이 모자라요 (필요 ${b})`);S.coin-=b;const d=[1+((Math.random()*6)|0),1+((Math.random()*6)|0)],sum=d[0]+d[1],
  hit=k==='odd'?sum%2===1:k==='even'?sum%2===0:d[0]===d[1],m=k==='dbl'?5.5:1.9,win=hit?Math.floor(b*m):0;
 S.coin+=win;const c=casS();if(win>b)c.won+=win-b;else c.lost+=b-win;casLog(`주사위 ${{odd:'홀',even:'짝',dbl:'더블'}[k]} ${b} → ${win?'+'+win:'꽝'}`);save();
 CSN.roll=true;casMsg('데구르르…');casR();const st=Date.now(),tick=()=>{if(!$('#csov')){CSN.roll=false;CSN.dice=d;return}const dt=Date.now()-st;
  if(dt<1000){for(let i=0;i<2;i++){const el=$('#csd'+i);if(el){el.innerHTML=casPips(1+((Math.random()*6)|0));el.classList.add('run')}}return setTimeout(tick,80)}
  CSN.roll=false;CSN.dice=d;CSN.msg=`${d[0]} + ${d[1]} = ${sum} (${sum%2?'홀':'짝'}${d[0]===d[1]?' · 더블':''}) · ${win?'코인 +'+numF(win):'꽝!'}`;render();casR();try{SFX.play(win?'coin':'ui')}catch(x){}};
 setTimeout(tick,80)}
/* 마을 「비밀통로」 문 → 도박장. 제작소(lab)에서 나오면 비밀창고 문 앞으로 */
/* t2Inner 에 끼워서 신입 교육 잠금(tutLk)·지도 잠금(26f) 검사는 그대로 거친 뒤 열림 (문 소리는 원래 t2Open 이 냄) */
{const _i=t2Inner;t2Inner=function(o){if(o&&o.id==='passage'&&!CUT.on&&T2.pan==='plaza'){openCasino();return true}return _i.apply(this,arguments)}}
if(typeof T3REV!=='undefined')T3REV.lab='secret';
{const P=T2P.plaza&&T2P.plaza.h&&T2P.plaza.h.find(x=>x.id==='passage');if(P)P.n='비밀통로 · 지하 도박장'}
