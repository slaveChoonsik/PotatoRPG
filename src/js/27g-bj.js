/* ===== 지하 도박장 블랙잭 (2026-12-23 사용자 "카드 테이블 하나는 블랙잭 만들어줘") =====
   왼쪽 카드 테이블(보라 조끼 딜러 cdl)에 말 걸기 → 블랙잭. 오른쪽 테이블은 그대로 「준비 중」. 사장 메뉴에도 추가.
   창은 홀짝 주사위와 같은 #csov 틀(26n-casino.js 의 .csst·.cshd 모양)을 씀, 카드는 그림 없이 CSS(15-bj.css).
   규칙: 덱 무한(매번 52장 중 무작위) · 딜러는 17 이상이면 멈춤(소프트 17도 멈춤) · 이기면 ×2 · 블랙잭(처음 두 장 21) ×2.5 · 비기면 돌려받음
         · 더블다운(처음 두 장일 때 같은 금액 더 걸고 한 장만) · 스플릿·보험 없음.
   거는 코인은 딜 할 때 바로 빠지고 저장. 패 도중 창을 닫으면 자동으로 스탠드해서 결과를 냄. */
/* 카드 뒤집는 소리(2026-12-24 사용자 파일 assets/sfx/card.mp3) — 카드를 나눠 주거나 뒤집을 때마다 */
const CARDA={pool:[],i:0,play(){if(S&&S.opt&&S.opt.mute)return;try{if(!this.pool.length)for(let k=0;k<4;k++)this.pool.push(new Audio('assets/sfx/card.mp3?v=1'));const a=this.pool[this.i++%4];a.volume=.316*(typeof sfxV==='function'?sfxV():1);a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}};
const BJ={bet:10,ph:'bet',p:[],d:[],hole:1,msg:'',busy:0,dbl:0,last:null};
const BJS=['♠','♥','♦','♣'],BJR=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const bjDraw=()=>({r:BJR[(Math.random()*13)|0],s:BJS[(Math.random()*4)|0]});
function bjVal(h){let t=0,a=0;for(const c of h){if(c.r==='A'){a++;t+=11}else t+=(c.r==='J'||c.r==='Q'||c.r==='K')?10:+c.r}while(t>21&&a){t-=10;a--}return t}
const bjBJ=h=>h.length===2&&bjVal(h)===21;
function bjCard(c,i,down){if(down)return`<div class="bjc back" style="--i:${i}"></div>`;const red=c.s==='♥'||c.s==='♦';
 return`<div class="bjc ${red?'red':''} ${c.n?'new':''}" style="--i:${i}"><b>${c.r}<i>${c.s}</i></b><em>${c.s}</em><b class="rv">${c.r}<i>${c.s}</i></b></div>`}
function openBJ(){if(typeof S==='undefined'||!S)return;casS();if(BJ.ph!=='play'){BJ.ph='bet';BJ.p=[];BJ.d=[];BJ.msg='딜러: 블랙잭 테이블에 온 걸 환영해요. 걸 코인을 고르고 「딜」!'}bjR()}
function bjClose(){if(BJ.busy)return;if(BJ.ph==='play'){bjStand(true);return}const o=$('#csov');if(o)o.remove()}
function bjR(){let o=$('#csov');if(!o){o=document.createElement('div');o.id='csov';o.className='uiov';o.innerHTML='<div class="csst" style="aspect-ratio:16/9;width:min(100vw,calc(100vh*16/9))"></div>';document.body.appendChild(o);o.addEventListener('click',e=>{if(e.target===o&&o.dataset.bj)bjClose()})}
 delete o.dataset.hl;o.dataset.bj=1;const st=o.querySelector('.csst'),c=casS(),play=BJ.ph==='play',showD=!BJ.hole||BJ.ph!=='play';
 const dv=BJ.d.length?(showD?bjVal(BJ.d):bjVal([BJ.d[0]])):0,pv=bjVal(BJ.p);
 let h=`<div class="cshd"><b>카드 테이블 · 블랙잭</b><small>지하 도박장 · 감자 전용</small><span class="cswal"><i>${CCO()}<em>코인</em><b>${numF(S.coin)}</b></i><i>${II('potato')}<em>감자</em><b>${numF(casPot())}</b></i></span><button class="csx" data-bj="close" aria-label="닫기"><img src="${CASA}b_close.webp${CASV}" alt=""></button></div>`;
 h+=`<div class="csbody solo bjtab"><div class="bjarea">
  <div class="bjrow"><span class="bjlb">딜러${BJ.d.length?` <b>${dv}${showD?'':'+?'}</b>`:''}</span><div class="bjhand">${BJ.d.map((x,i)=>bjCard(x,i,i===1&&!showD)).join('')||'<div class="bjc ghost"></div><div class="bjc ghost"></div>'}</div></div>
  <div class="csmsg" id="bjmsg">${esc(BJ.msg)}</div>
  <div class="bjrow"><span class="bjlb">나${BJ.p.length?` <b class="${pv>21?'bust':''}">${pv}</b>`:''}${BJ.dbl?' <small>더블</small>':''}</span><div class="bjhand">${BJ.p.map((x,i)=>bjCard(x,i)).join('')||'<div class="bjc ghost"></div><div class="bjc ghost"></div>'}</div></div></div>
  <div class="csctl">`;
 if(play){const canD=BJ.p.length===2&&!BJ.dbl&&S.coin>=BJ.bet;
  h+=`<span>건 코인 <b class="bjbet">${numF(BJ.bet*(BJ.dbl?2:1))}</b></span><button class="csgo" data-bj="hit" ${BJ.busy?'disabled':''}>히트 (한 장 더)</button><button class="csgo bjst" data-bj="stand" ${BJ.busy?'disabled':''}>스탠드 (멈춤)</button><button class="csgo bjdb" data-bj="dbl" ${BJ.busy||!canD?'disabled':''}>더블 (×2 · 한 장만)</button>`}
 else h+=`<span>건 코인</span><div class="csbets">${CSX.bets.map(b=>`<button class="${b===BJ.bet?'on':''}" data-bj="bet" data-v="${b}" ${S.coin<b?'data-low="1"':''}>${numF(b)}</button>`).join('')}</div><button class="csgo" data-bj="deal" ${BJ.busy?'disabled':''}>${BJ.busy?'…':'딜!'}</button>`;
 h+=`</div><div class="csnote">21에 가까우면 이겨요 · 넘으면 버스트 · 이기면 ×2 · 블랙잭 ×2.5 · 딜러는 17부터 멈춰요</div></div>
  <div class="cslog">${c.log.length?c.log.map(t=>`<span>${esc(t)}</span>`).join(''):'<span>아직 기록이 없어요</span>'}</div>`;
 st.innerHTML=h;st.onclick=bjClick;for(const x of BJ.p.concat(BJ.d))delete x.n}
function bjMsg(t){BJ.msg=t;const m=$('#bjmsg');if(m)m.textContent=t}
const bjWait=ms=>new Promise(r=>setTimeout(r,ms));
function bjClick(e){const t=e.target.closest('[data-bj]');if(!t||t.disabled)return;const a=t.dataset.bj,v=t.dataset.v;
 if(a==='close')return bjClose();if(BJ.busy)return;
 if(a==='bet'){BJ.bet=+v;return bjR()}
 if(a==='deal')return bjDeal();if(a==='hit')return bjHit();if(a==='stand')return bjStand();if(a==='dbl')return bjDbl()}
function bjSay(t){try{cstSay('cdl',t,2000)}catch(_){}}
async function bjDeal(){const b=BJ.bet;if(S.coin<b)return toast(`코인이 모자라요 (필요 ${b}) · 카운터에서 감자를 코인으로 바꿔요`);
 S.coin-=b;casS().pend={g:'bj',b,dbl:0,p:[],d:[]};save();render();BJ.ph='play';BJ.p=[];BJ.d=[];BJ.hole=1;BJ.dbl=0;BJ.busy=1;BJ.msg='카드를 나눠 줘요…';bjR();
 for(const [who,k] of [['p',0],['d',0],['p',1],['d',1]]){await bjWait(330);const c=bjDraw();c.n=1;BJ[who].push(c);CARDA.play();bjR()}
 BJ.busy=0;bjPend();
 if(bjBJ(BJ.p)||bjBJ(BJ.d))return bjEnd();
 BJ.msg='히트? 스탠드?';bjR()}
async function bjHit(){if(BJ.ph!=='play')return;BJ.busy=1;const c=bjDraw();c.n=1;BJ.p.push(c);bjPend();CARDA.play();bjR();await bjWait(300);BJ.busy=0;
 const v=bjVal(BJ.p);if(v>21)return bjEnd();if(v===21)return bjStand();BJ.msg='히트? 스탠드?';bjR()}
async function bjDbl(){if(BJ.ph!=='play'||BJ.p.length!==2||BJ.dbl)return;if(S.coin<BJ.bet)return toast('코인이 모자라요');S.coin-=BJ.bet;BJ.dbl=1;save();render();
 BJ.busy=1;const c=bjDraw();c.n=1;BJ.p.push(c);bjPend();CARDA.play();try{SFX.play('coin')}catch(_){}bjR();await bjWait(450);BJ.busy=0;if(bjVal(BJ.p)>21)return bjEnd();return bjStand()}
async function bjStand(quick){if(BJ.ph!=='play')return;BJ.busy=1;BJ.hole=0;BJ.msg='딜러 차례…';if(!quick){CARDA.play();bjR()}
 while(bjVal(BJ.d)<17){if(!quick){await bjWait(520)}const c=bjDraw();c.n=1;BJ.d.push(c);if(!quick){CARDA.play();bjR()}}
 if(!quick)await bjWait(300);BJ.busy=0;bjEnd(quick)}
function bjEnd(quick){const b=BJ.bet*(BJ.dbl?2:1),pv=bjVal(BJ.p),dv=bjVal(BJ.d),pb=bjBJ(BJ.p),db=bjBJ(BJ.d);BJ.hole=0;BJ.ph='done';
 let pay=0,t;
 if(pv>21){t=`버스트! (${pv}) · 코인 −${numF(b)}`}
 else if(pb&&db){pay=b;t='둘 다 블랙잭 · 비겼어요 (돌려받음)'}
 else if(pb){pay=Math.floor(b*2.5);t=`블랙잭!! 코인 +${numF(pay)}`}
 else if(db){t=`딜러 블랙잭… 코인 −${numF(b)}`}
 else if(dv>21){pay=b*2;t=`딜러 버스트 (${dv})! 코인 +${numF(pay)}`}
 else if(pv>dv){pay=b*2;t=`${pv} 대 ${dv} · 이겼어요! 코인 +${numF(pay)}`}
 else if(pv===dv){pay=b;t=`${pv} 대 ${dv} · 비겼어요 (돌려받음)`}
 else t=`${pv} 대 ${dv} · 졌어요… 코인 −${numF(b)}`;
 S.coin+=pay;const c=casS();delete c.pend;if(pay>b)c.won+=pay-b;else if(pay<b)c.lost+=b-pay;
 casLog(`블랙잭 ${numF(b)} → ${pay>b?'+'+numF(pay):pay===b?'무승부':'꽝'}`);save();render();BJ.msg=t;
 try{SFX.play(pay>b?(pb?'fanfare':'coin'):'ui')}catch(_){}bjSay(pay>b?(pb?'블랙잭이라니! 축하해요!':'이번 판은 손님 승!'):pay===b?'비겼네요~ 한 판 더?':'아쉽네요~ 다음 판 가 볼까요?');
 if(quick){const o=$('#csov');if(o)o.remove();toast('🃏 '+t);return}
 bjR()}
/* 왼쪽 카드 테이블 = 블랙잭 (방 말 걸기 자리 이름·동작) */
{const P=T2P.casino;for(const z of P.h)if(z.id==='ccard'&&z.r[0]<.5){z.id='cbj';z.n='카드 딜러 · 블랙잭'}}
{const _i=t2Inner;t2Inner=function(o){if(o&&o.id==='cbj'&&cstOn()&&!CUT.on){bjSay(pick(['블랙잭 한 판 어때요?','패는 잘 섞어 놨어요~','21을 노려 보세요!']));openBJ();return true}return _i.apply(this,arguments)}}
/* 사장 메뉴에 블랙잭 추가 */
{const _m=casBossMenu;casBossMenu=function(){_m.apply(this,arguments);const b=document.querySelector('.modal [data-act=casgo][data-v=counter]');const mc=b&&b.closest('.mc');if(mc)mc.insertAdjacentHTML('beforebegin',`<div class="mc"><b>🃏 블랙잭</b><small>카드 딜러와 21 승부 · 이기면 ×2, 블랙잭 ×2.5</small><button class="pri" data-act="casgo" data-v="bj">블랙잭 하기</button></div>`)}}
queueMicrotask(()=>{const _g=ACT.casgo;ACT.casgo=v=>{if(v==='bj'){closeModal();bjSay('블랙잭 한 판 어때요?');return openBJ()}return _g(v)}});

/* ===== 하이로우 (2026-12-23 사용자 "하나는 하이로우로 하자") — 오른쪽 카드 테이블(빨간 조끼 딜러 cdr) =====
   펼친 카드보다 다음 카드가 높을지(하이) 낮을지(로우) 맞히기. 숫자 A=1 … K=13, 무늬는 상관없음.
   맞히면 배율이 쌓이고(그 선택이 맞을 확률로 계산, 수수료 5%) 언제든 「받기」로 코인을 챙김. 틀리거나 같은 숫자가 나오면 건 코인을 잃음.
   한 판 최대 10번 · 배율 최대 ×50(넘으면 자동으로 받기). */
const HL={bet:10,ph:'bet',cur:null,hist:[],mul:1,busy:0,msg:'',step:0};
const HLMAX=50,HLSTEP=10,hlRk=c=>BJR.indexOf(c.r)+1;
const hlOdds=(c,up)=>{const r=hlRk(c),n=up?13-r:r-1;return n<=0?0:Math.round(.95*13/n*100)/100};
function openHL(){if(typeof S==='undefined'||!S)return;casS();if(HL.ph!=='play'){HL.ph='bet';HL.cur=null;HL.hist=[];HL.mul=1;HL.step=0;HL.msg='딜러: 다음 카드가 높을까, 낮을까? 걸 코인을 고르고 「시작」!'}hlR()}
function hlClose(){if(HL.busy)return;if(HL.ph==='play'&&HL.step>0){hlCash(true);return}if(HL.ph==='play'&&HL.step===0){/* 아직 한 번도 안 골랐으면 그대로 돌려줌 */S.coin+=HL.bet;HL.ph='bet';delete casS().pend;save();render()}const o=$('#csov');if(o)o.remove()}
function hlR(){let o=$('#csov');if(!o){o=document.createElement('div');o.id='csov';o.className='uiov';o.innerHTML='<div class="csst" style="aspect-ratio:16/9;width:min(100vw,calc(100vh*16/9))"></div>';document.body.appendChild(o);o.addEventListener('click',e=>{if(e.target===o&&o.dataset.hl)hlClose()})}
 delete o.dataset.bj;o.dataset.hl=1;const st=o.querySelector('.csst'),c=casS(),play=HL.ph==='play',cur=HL.cur;
 const up=cur?hlOdds(cur,1):0,dn=cur?hlOdds(cur,0):0,win=Math.floor(HL.bet*HL.mul);
 let h=`<div class="cshd"><b>카드 테이블 · 하이로우</b><small>지하 도박장 · 감자 전용</small><span class="cswal"><i>${CCO()}<em>코인</em><b>${numF(S.coin)}</b></i><i>${II('potato')}<em>감자</em><b>${numF(casPot())}</b></i></span><button class="csx" data-hl="close" aria-label="닫기"><img src="${CASA}b_close.webp${CASV}" alt=""></button></div>`;
 h+=`<div class="csbody solo bjtab hltab"><div class="bjarea">
  <div class="hlhist">${HL.hist.slice(-9).map((x,i)=>bjCard(x,i)).join('')}</div>
  <div class="bjrow hlmain"><div class="hlcur">${cur?bjCard(cur,0):'<div class="bjc back"></div>'}</div>
   <div class="hlinfo"><span>배율 <b>×${HL.mul.toFixed(2)}</b></span><span>지금 받으면 <b>${play&&HL.step?numF(win):'-'}</b></span><span>맞힌 횟수 <b>${HL.step}/${HLSTEP}</b></span></div></div>
  <div class="csmsg" id="hlmsg">${esc(HL.msg)}</div></div>
  <div class="csctl">`;
 if(play)h+=`<button class="csgo hlup" data-hl="up" ${HL.busy||!up?'disabled':''}>▲ 하이 <small>×${up||'-'}</small></button><button class="csgo hldn" data-hl="dn" ${HL.busy||!dn?'disabled':''}>▼ 로우 <small>×${dn||'-'}</small></button><button class="csgo bjdb" data-hl="cash" ${HL.busy||!HL.step?'disabled':''}>💰 받기 ${HL.step?numF(win):''}</button>`;
 else h+=`<span>건 코인</span><div class="csbets">${CSX.bets.map(b=>`<button class="${b===HL.bet?'on':''}" data-hl="bet" data-v="${b}" ${S.coin<b?'data-low="1"':''}>${numF(b)}</button>`).join('')}</div><button class="csgo" data-hl="start" ${HL.busy?'disabled':''}>시작!</button>`;
 h+=`</div><div class="csnote">A가 가장 낮고 K가 가장 높아요 · 같은 숫자가 나오면 져요 · 맞힐 때마다 배율이 쌓여요 · 언제든 「받기」</div></div>
  <div class="cslog">${c.log.length?c.log.map(t=>`<span>${esc(t)}</span>`).join(''):'<span>아직 기록이 없어요</span>'}</div>`;
 st.innerHTML=h;st.onclick=hlClick;if(cur)delete cur.n;for(const x of HL.hist)delete x.n}
function hlMsg(t){HL.msg=t;const m=$('#hlmsg');if(m)m.textContent=t}
function hlClick(e){const t=e.target.closest('[data-hl]');if(!t||t.disabled)return;const a=t.dataset.hl,v=t.dataset.v;
 if(a==='close')return hlClose();if(HL.busy)return;
 if(a==='bet'){HL.bet=+v;return hlR()}if(a==='start')return hlStart();if(a==='up')return hlGuess(1);if(a==='dn')return hlGuess(0);if(a==='cash')return hlCash()}
function hlSay(t){try{cstSay('cdr',t,2000)}catch(_){}}
async function hlStart(){const b=HL.bet;if(S.coin<b)return toast(`코인이 모자라요 (필요 ${b}) · 카운터에서 감자를 코인으로 바꿔요`);
 S.coin-=b;casS().pend={g:'hl',b,step:0,mul:1};save();render();HL.ph='play';HL.hist=[];HL.mul=1;HL.step=0;HL.busy=1;HL.cur=null;HL.msg='카드를 펼쳐요…';hlR();await bjWait(300);
 HL.cur=bjDraw();HL.cur.n=1;hlPend();HL.busy=0;CARDA.play();HL.msg='다음 카드는 높을까요, 낮을까요?';hlR()}
async function hlGuess(up){if(HL.ph!=='play'||!HL.cur)return;const m=hlOdds(HL.cur,up);if(!m)return;HL.busy=1;hlR();await bjWait(250);
 const nx=bjDraw();nx.n=1;const a=hlRk(HL.cur),b=hlRk(nx),ok=up?b>a:b<a;HL.hist.push(HL.cur);HL.cur=nx;HL.busy=0;CARDA.play();if(ok)setTimeout(()=>{try{SFX.play('coin')}catch(_){}},220);
 if(!ok){HL.ph='done';const c=casS();delete c.pend;c.lost+=HL.bet;casLog(`하이로우 ${numF(HL.bet)} → 꽝 (${HL.step}번 맞힘)`);save();render();HL.msg=a===b?`같은 숫자(${nx.r})! 코인 −${numF(HL.bet)}`:`${up?'하이':'로우'}… 틀렸어요! 코인 −${numF(HL.bet)}`;hlSay(pick(['아깝다~ 한 판 더?','이번엔 제가 이겼군요.','흠, 다음엔 맞히실 거예요.']));return hlR()}
 HL.mul=Math.min(HLMAX,Math.round(HL.mul*m*100)/100);HL.step++;hlPend();
 if(HL.step>=HLSTEP||HL.mul>=HLMAX)return hlCash(false,'끝까지 맞혔어요! ');
 HL.msg=`맞았어요! 배율 ×${HL.mul.toFixed(2)} · 계속할까요, 받을까요?`;hlR()}
function hlCash(quick,pre=''){if(HL.ph!=='play'||!HL.step)return;const win=Math.floor(HL.bet*HL.mul);S.coin+=win;HL.ph='done';const c=casS();delete c.pend;if(win>HL.bet)c.won+=win-HL.bet;else c.lost+=HL.bet-win;
 casLog(`하이로우 ${numF(HL.bet)} → +${numF(win)} (×${HL.mul.toFixed(2)})`);save();render();try{SFX.play(HL.mul>=10?'fanfare':'coin')}catch(_){}
 HL.msg=`${pre}코인 +${numF(win)} 받았어요! (×${HL.mul.toFixed(2)})`;hlSay(HL.mul>=10?'이 외알 안경이 놀랄 정도군요!':'좋은 판이었어요.');
 if(quick){const o=$('#csov');if(o)o.remove();toast('🃏 '+HL.msg);return}hlR()}
/* 오른쪽 카드 테이블 = 하이로우 */
{const P=T2P.casino;for(const z of P.h)if(z.id==='ccard'&&z.r[0]>=.5){z.id='chl';z.n='카드 딜러 · 하이로우'}}
{const _i=t2Inner;t2Inner=function(o){if(o&&o.id==='chl'&&cstOn()&&!CUT.on){hlSay(pick(['하이일까요, 로우일까요?','이 외알 안경 앞에서 운을 시험해 보시죠.','욕심은 적당히… 아니면 끝까지?']));openHL();return true}return _i.apply(this,arguments)}}
{const _m=casBossMenu;casBossMenu=function(){_m.apply(this,arguments);const b=document.querySelector('.modal [data-act=casgo][data-v=counter]');const mc=b&&b.closest('.mc');if(mc)mc.insertAdjacentHTML('beforebegin',`<div class="mc"><b>🔼🔽 하이로우</b><small>다음 카드가 높을지 낮을지 · 맞힐수록 배율이 쌓여요</small><button class="pri" data-act="casgo" data-v="hl">하이로우 하기</button></div>`)}}
queueMicrotask(()=>{const _g=ACT.casgo;ACT.casgo=v=>{if(v==='hl'){closeModal();hlSay('하이일까요, 로우일까요?');return openHL()}return _g(v)}});

/* 2027-01-01 가오픈 점검: 블랙잭·하이로우 판 도중 새로고침·앱 종료·튕김이면 건 코인이 사라지던 것.
   판 상태(건 코인·나온 카드)를 S.cas.pend 에 같이 저장해 두고, 다시 켰을 때 끝나지 않은 판이 있으면
   창을 닫았을 때와 똑같이 마무리함: 블랙잭 = 남은 카드 채우고 자동 스탠드로 결과, 하이로우 = 맞힌 만큼 받기(한 번도 안 골랐으면 그대로 돌려줌).
   (건 코인만 돌려주면 나쁜 패에서 새로고침으로 무를 수 있어서, 결과를 내는 쪽으로 함) */
function bjPend(){const c=casS(),k=x=>({r:x.r,s:x.s});c.pend={g:'bj',b:BJ.bet,dbl:BJ.dbl?1:0,p:BJ.p.map(k),d:BJ.d.map(k)};save()}
function hlPend(){const c=casS(),k=x=>({r:x.r,s:x.s});c.pend={g:'hl',b:HL.bet,step:HL.step,mul:HL.mul,cur:HL.cur?k(HL.cur):null,hist:HL.hist.map(k)};save()}
function casResume(){try{if(typeof S==='undefined'||!S||!S.cas||!S.cas.pend)return false;if(BJ.ph==='play'||HL.ph==='play'||BJ.busy||HL.busy)return false;
 const p=S.cas.pend,b=Math.max(0,Math.floor(+p.b||0)),ok=x=>x&&BJR.includes(x.r)&&BJS.includes(x.s),cl=a=>(Array.isArray(a)?a:[]).filter(ok).map(x=>({r:x.r,s:x.s}));
 if(!b){delete S.cas.pend;save();return true}
 if(p.g==='hl'){const st=Math.max(0,Math.floor(+p.step||0)),mu=Math.min(HLMAX,Math.max(1,+p.mul||1));
  if(!st){S.coin=(+S.coin||0)+b;delete S.cas.pend;casLog(`끝나지 않은 하이로우 ${numF(b)} → 돌려받음`);save();render();toast(`🃏 끝나지 않은 하이로우 판이 있어서 건 코인 ${numF(b)}개를 돌려드렸어요`);return true}
  HL.bet=b;HL.step=st;HL.mul=mu;HL.hist=cl(p.hist);HL.cur=ok(p.cur)?{r:p.cur.r,s:p.cur.s}:bjDraw();HL.ph='play';hlCash(true,'끝나지 않은 판 · ');return true}
 BJ.bet=b;BJ.dbl=p.dbl?1:0;BJ.p=cl(p.p);BJ.d=cl(p.d);while(BJ.p.length<2)BJ.p.push(bjDraw());while(BJ.d.length<2)BJ.d.push(bjDraw());BJ.ph='play';BJ.hole=0;BJ.busy=0;
 if(bjVal(BJ.p)>21||bjBJ(BJ.p)||bjBJ(BJ.d))bjEnd(true);else bjStand(true);return true}catch(e){try{console.warn('casResume',e)}catch(_){}return false}}
{let n=0;const iv=setInterval(()=>{if(casResume()||++n>600)clearInterval(iv)},1000)}
{const _b=openBJ;openBJ=function(){casResume();return _b.apply(this,arguments)};const _h=openHL;openHL=function(){casResume();return _h.apply(this,arguments)}}
