/* ===================== 지하 도박장 세븐포커 (사람끼리 2~4인) — 2026-12-26 사용자 =====================
   규칙·칩 이동은 전부 서버 supabase/014_poker.sql(pk_*)이 함. 게임은 1초마다 pk_state로 테이블을 받아 그리기만 함.
   - 들어가는 곳: 도박장 사장 메뉴 「🃏 세븐포커」(casBossMenu 감쌈).
   - 칩: 서버 지갑. 도박장 코인(S.coin) → 칩 넣기(pk_deposit, 코인을 먼저 빼고 저장 → 실패하면 돌려줌), 칩 → 코인 빼기(pk_withdraw가 성공한 뒤에만 코인을 줌).
   - 테스트서버(window.__TEST)는 서버가 없어서 같은 규칙의 로컬 엔진(pkDemo) + 컴퓨터 상대 2명. 칩도 이 화면 안에서만(저장 안 함).
   카드 번호: 0~51, 숫자 = c%13 (0=2 … 12=A), 무늬 = c/13 (0♣ 1♥ 2◆ 3♠). */
const PK={on:false,room:null,st:null,busy:false,tm:null,lastHid:null,lastN:0,err:null};
const PKR=['2','3','4','5','6','7','8','9','10','J','Q','K','A'],PKS=['♣','♥','◆','♠'];
const PKPH={pick:'공개 카드 고르기',b4:'4구 베팅',b5:'5구 베팅',b6:'6구 베팅',b7:'7구 베팅 (히든)',done:'결과'};
const PKACT={die:'다이',check:'체크',call:'콜',bbing:'삥',ddadang:'따당',half:'하프',full:'풀',allin:'올인'};
const pkRpc=(n,a)=>window.__TEST?Promise.resolve(pkDemo(n,a||{})):rkRpc(n,a||{});
const pkLive=()=>window.__TEST||(typeof rkOn==='function'&&rkOn());
function pkCard(c,opts={}){if(c==null)return`<div class="pkc back${opts.sm?' sm':''}"></div>`;const s=Math.floor(c/13),r=c%13,red=s===1||s===2;
 return`<div class="pkc${red?' red':''}${opts.sm?' sm':''}${opts.up?' up':''}${opts.pick?' pick':''}"${opts.pick?` data-pki="${opts.i}"`:''}><b>${PKR[r]}<i>${PKS[s]}</i></b><em>${PKS[s]}</em>${opts.up?'<u>공개</u>':''}</div>`}

/* ---------- 로비 ---------- */
async function pkLobby(msg){if(!pkLive())return toast('로그인해야 다른 플레이어와 세븐포커를 할 수 있어요');
 let w,rs;try{w=await pkRpc('pk_wallet');rs=await pkRpc('pk_rooms')}catch(e){return toast('서버에 연결하지 못했어요 (014_poker.sql 실행 확인)')}
 if(!w||!w.ok)return toast((w&&w.err)||'서버 오류');
 if(w.room)return pkTable(w.room);
 const coin=S.coin|0,ch=w.chips|0,rooms=(rs&&rs.rooms)||[];
 modal(`<div class="mhead"><h2>🃏 세븐포커 · 다른 플레이어와</h2><div class="row"><button data-act="close">닫기</button></div></div>
 ${window.__TEST?`<div class="mc pkwarn"><small>테스트서버: 서버가 없어서 컴퓨터 상대 2명과 해요. 칩·결과는 저장되지 않아요(넣은 코인은 빼면 돌아와요).</small></div>`:''}
 ${msg?`<div class="mc pkwarn"><small>${esc(msg)}</small></div>`:''}
 <div class="mc pkbank"><div class="pkbal"><span>🎰 내 칩 <b>${numF(ch)}</b></span><span>🪙 도박장 코인 <b>${numF(coin)}</b></span></div>
  <div class="pkrow"><input id="pkamt" type="number" min="1" step="100" value="${Math.min(coin,5000)||1000}"><button class="btn" data-pk="dep">코인 → 칩 넣기</button><button class="btn" data-pk="wd">칩 → 코인 빼기</button></div>
  <small>코인 1 = 칩 1 · 오늘 넣은 칩 ${numF(w.dep_today|0)} / 하루 한도 ${numF(w.dep_cap|0)}</small></div>
 <div class="mc"><b>열린 테이블</b>${rooms.length?rooms.map(r=>`<div class="pkroom"><span class="st">참가비 ${numF(r.stake)}</span><span class="nk">${(r.nicks||[]).map(esc).join(' · ')}</span><span class="n">${r.n}/4${r.playing?' · 진행 중':''}</span><button class="btn" data-pk="join" data-r="${r.id}" data-s="${r.stake}" ${r.n>=4?'disabled':''}>앉기</button></div>`).join(''):'<small>아직 열린 테이블이 없어요. 새로 만들어 보세요.</small>'}</div>
 <div class="mc"><b>새 테이블 만들기</b><div class="pkrow">${[100,500,1000].map(s=>`<button class="btn" data-pk="new" data-s="${s}">참가비 ${numF(s)}</button>`).join('')}</div>
  <div class="pkrow"><span>가지고 앉을 칩</span><input id="pkbuy" type="number" min="2000" step="500" value="${Math.max(2000,Math.min(ch,10000))}"></div>
  <small>참가비의 20배 이상 가지고 앉아야 해요 · 2~4명 · 레이즈 제한 없음 · 올인 가능 · 차례마다 20초</small></div>`,'pkmod');
 document.querySelectorAll('.pkmod [data-pk]').forEach(b=>b.onclick=()=>pkLobbyAct(b.dataset.pk,b.dataset))}
async function pkLobbyAct(a,d){const amt=Math.floor(+($('#pkamt')||{}).value||0),buy=Math.floor(+($('#pkbuy')||{}).value||0);
 if(PK.busy)return;PK.busy=true;try{
 if(a==='dep'){if(amt<=0||amt>(S.coin|0))return toast('코인이 모자라요');S.coin-=amt;save();let r;try{r=await pkRpc('pk_deposit',{p_amt:amt})}catch(e){r={ok:false,err:'연결 실패'}}
   if(!r||!r.ok){S.coin+=amt;save();return toast((r&&r.err)||'넣지 못했어요')}try{SFX.play('coin')}catch(e){}return pkLobby(`칩 ${numF(amt)} 넣었어요`)}
 if(a==='wd'){if(amt<=0)return;const r=await pkRpc('pk_withdraw',{p_amt:amt});if(!r||!r.ok)return toast((r&&r.err)||'빼지 못했어요');S.coin=(S.coin|0)+(r.amount|0);save();try{SFX.play('coin')}catch(e){}return pkLobby(`코인 ${numF(r.amount)} 받았어요`)}
 if(a==='join'||a==='new'){const stake=+d.s,b=Math.max(buy,stake*20);const r=await pkRpc('pk_join',{p_room:a==='join'?+d.r:null,p_stake:stake,p_buyin:b});if(!r||!r.ok)return toast((r&&r.err)||'앉지 못했어요');closeModal();return pkTable(r.room)}
 }finally{PK.busy=false}}

/* ---------- 테이블 ---------- */
function pkTable(room){PK.on=true;PK.room=room;PK.st=null;PK.lastHid=null;let o=$('#pkov');if(!o){o=document.createElement('div');o.id='pkov';document.body.appendChild(o)}
 o.innerHTML=`<div class="pkt"><div class="pktop"><b>🃏 세븐포커</b><span id="pkinfo"></span><button class="btn" data-pk="leave">일어나기</button></div><div class="pkfelt" id="pkfelt"></div><div class="pkbar" id="pkbar"></div></div>`;
 o.onclick=e=>{const b=e.target.closest('[data-pk],[data-pki]');if(!b)return;if(b.dataset.pki!=null)return pkSend('pk_pick',{p_idx:+b.dataset.pki});const a=b.dataset.pk;
  if(a==='leave'){const h=PK.st&&PK.st.hand,me=PK.st&&PK.st.me,p=h&&h.players&&h.players.find(x=>x.seat===me);if(h&&h.phase!=='done'&&p&&!p.folded&&!confirm('판 도중에 일어나면 이번 판은 다이 처리돼요. 일어날까요?'))return;return pkLeave()}
  if(a.startsWith('act:'))return pkSend('pk_act',{p_act:a.slice(4)})};
 clearInterval(PK.tm);PK.tm=setInterval(pkPoll,900);pkPoll()}
async function pkSend(n,a){if(PK.busy)return;PK.busy=true;try{const r=await pkRpc(n,a);if(r&&r.ok===false)toast(r.err||'안 돼요');else try{SFX.play('ui')}catch(e){}}catch(e){toast('서버 연결이 불안정해요')}finally{PK.busy=false;pkPoll()}}
async function pkLeave(){clearInterval(PK.tm);PK.on=false;try{await pkRpc('pk_leave')}catch(e){}const o=$('#pkov');if(o)o.remove();pkLobby('자리에서 일어났어요. 남은 칩은 내 칩으로 돌아갔어요.')}
let PKPOLL=0;async function pkPoll(){if(!PK.on||PKPOLL)return;PKPOLL=1;try{const s=await pkRpc('pk_state',{p_room:PK.room});if(!PK.on)return;if(s&&s.ok){if(s.gone||s.me==null){PK.on=false;clearInterval(PK.tm);const o=$('#pkov');if(o)o.remove();return pkLobby('테이블에서 나왔어요 (칩이 모자라거나 오래 자리를 비움).')}PK.st=s;pkDraw()}}catch(e){}finally{PKPOLL=0}}
function pkDraw(){const s=PK.st,h=s.hand,me=s.me,felt=$('#pkfelt'),bar=$('#pkbar');if(!felt)return;
 const info=$('#pkinfo');if(info)info.innerHTML=`<i>참가비 <b>${numF(s.stake)}</b></i><i>내 칩 <b>${numF(s.stack|0)}</b></i>`;
 /* 카드 소리: 새로 보인 카드 수가 늘면 */
 const nC=h&&h.players?h.players.reduce((a,p)=>a+((p.cards||[]).length),0):0;if(h&&(h.id!==PK.lastHid||nC>PK.lastN)){try{if(typeof CARDA!=='undefined')CARDA.play();}catch(e){}}PK.lastHid=h&&h.id;PK.lastN=nC;
 const pos=seat=>(seat-me+4)%4;   /* 0 아래(나) 1 왼쪽 2 위 3 오른쪽 */
 const P=h&&h.players?Object.fromEntries(h.players.map(p=>[p.seat,p])):{},R=h&&h.result?Object.fromEntries(h.result.players.map(p=>[p.seat,p])):{};
 let html='';
 for(const sv of s.seats){const p=P[sv.seat],r=R[sv.seat],ps=pos(sv.seat),turn=h&&h.turn===sv.seat&&h.phase!=='done';
  let cards='';if(r&&r.cards)cards=r.cards.map(c=>pkCard(c,{sm:ps!==0})).join('');
  else if(p)cards=(p.cards||[]).map((c,i)=>pkCard(c,{sm:ps!==0,up:ps===0&&p.open&&p.open[i]&&c!=null,pick:ps===0&&h.phase==='pick'&&!p.picked,i})).join('');
  const tag=p?(p.folded?'<i class="die">다이</i>':p.allin?'<i class="ai">올인</i>':''):(h&&h.phase!=='done'?'<i class="wait">다음 판부터</i>':'');
  html+=`<div class="pks p${ps}${turn?' turn':''}${p&&p.folded?' fold':''}${r&&r.won?' win':''}"><div class="pkn"><b>${esc(sv.nick)}${sv.me?' (나)':''}</b><span>🎰 ${numF(sv.stack)}</span>${tag}</div>
   ${turn&&h.left!=null?`<div class="pktime"><i style="width:${Math.min(100,h.left/20*100)}%"></i></div>`:''}
   <div class="pkcards">${cards}</div>${p&&p.bet?`<div class="pkbet">${numF(p.bet)}</div>`:''}${r&&r.hand?`<div class="pkhand">${esc(r.hand)}</div>`:''}${r&&r.won?`<div class="pkwon">+${numF(r.won)}</div>`:''}</div>`}
 const last=(s.log||[]).slice(-1)[0];let lt='';
 if(last){const nk=x=>{const sv=s.seats.find(q=>q.seat===x);return sv?sv.nick:'누군가'};lt=last.t==='act'?`${esc(nk(last.seat))} · ${PKACT[last.act]||last.act}${last.auto?' (시간 초과)':''}${last.bet?' '+numF(last.bet):''}`:last.t==='join'?`${esc(last.nick)} 님이 앉았어요`:last.t==='leave'?`${esc(last.nick)} 님이 일어났어요`:last.t==='start'?`새 판 · 참가비 ${numF(last.ante)}`:last.t==='round'?`${PKPH[last.phase]||''} · 보스 ${esc(nk(last.boss))}`:''}
 html+=`<div class="pkmid"><div class="pkpot">판돈 <b>${numF(h?h.pot:0)}</b></div><div class="pkph">${h?PKPH[h.phase]||'':(s.seats.length<2?'다른 플레이어를 기다리는 중…':'곧 시작해요')}</div><div class="pklog">${lt}</div>
  ${h&&h.phase==='done'&&h.result?`<div class="pkres">${h.result.pots.map(x=>{const sv=s.seats.find(q=>q.seat===x.seat),rp=R[x.seat];return`<div>🏆 ${esc(sv?sv.nick:(rp&&rp.nick)||'')} ${rp&&rp.hand?'· '+esc(rp.hand):''} <b>+${numF(x.amt)}</b></div>`}).join('')}${s.next_in!=null?`<small>${s.next_in}초 뒤 다음 판</small>`:''}</div>`:''}</div>`;
 felt.innerHTML=html;
 /* 내 행동 단추 */
 const mp=P[me];let b='';
 if(h&&h.phase==='pick'&&mp&&!mp.picked)b=`<span class="pkhint">세 장 중 <b>공개할 카드</b>를 눌러 고르세요${h.left!=null?` · ${Math.ceil(h.left)}초`:''}</span>`;
 else if(h&&['b4','b5','b6','b7'].includes(h.phase)&&mp&&!mp.folded){
  if(h.turn===me&&!mp.allin){const call=h.call|0,cb=h.cur_bet|0,pot=h.pot|0,mine=mp.bet|0,stk=s.stack|0;
   const tgt=k=>k==='half'?cb+Math.floor((pot+call)/2):k==='full'?cb+pot+call:k==='ddadang'?cb*2:k==='bbing'?s.stake:0;
   const add=k=>Math.min(stk,Math.max(tgt(k),cb+s.stake)-mine);
   const B=(k,on,amt)=>`<button class="btn pkb ${k}" data-pk="act:${k}" ${on?'':'disabled'}>${PKACT[k]}${amt!=null?`<small>${numF(amt)}</small>`:''}</button>`;
   b=B('die',true)+(call>0?B('call',true,Math.min(call,stk)):B('check',true))+(cb===0?B('bbing',stk>0,add('bbing')):B('ddadang',stk>call,add('ddadang')))+B('half',stk>call,add('half'))+B('full',stk>call,add('full'))+B('allin',stk>0,stk)+`<span class="pkhint pktm"><i style="width:${(Math.max(0,Math.min(100,(h.left||0)/20*100))*.814).toFixed(1)}%"></i><em>내 차례 · ${Math.ceil(h.left||0)}초</em></span>`}
  else b=`<span class="pkhint">${mp.allin?'올인 · 결과를 기다리는 중':'다른 플레이어 차례'}</span>`}
 else if(h&&h.phase==='pick')b=`<span class="pkhint">다른 플레이어가 공개할 카드를 고르는 중…${h.left!=null?` · ${Math.ceil(h.left)}초`:''}</span>`;
 else if(h&&h.phase==='done')b=`<span class="pkhint">${s.next_in!=null?`${s.next_in}초 뒤 다음 판`:''}</span>`;
 else b=`<span class="pkhint">${s.seats.length<2?'두 명 이상 앉으면 시작해요':'곧 시작해요'}</span>`;
 if(bar.innerHTML!==b)bar.innerHTML=b}
/* 도박장 사장 메뉴에 추가 */
{const _m=casBossMenu;casBossMenu=function(){_m.apply(this,arguments);const b=document.querySelector('.modal [data-act=casgo][data-v=counter]');const mc=b&&b.closest('.mc');if(mc)mc.insertAdjacentHTML('beforebegin',`<div class="mc"><b>🃏 세븐포커 <span class="tag">다른 플레이어와</span></b><small>2~4명 · 도박장 코인을 칩으로 바꿔 걸어요 · 레이즈 제한 없음·올인</small><button class="pri" data-act="pkgo">세븐포커 하기</button></div>`)}}
queueMicrotask(()=>{ACT.pkgo=()=>{closeModal();pkLobby()}});

/* ---------- 테스트서버용 로컬 엔진 (서버 014와 같은 규칙) ---------- */
const PKD={w:{},rooms:[],nid:1,hid:1,dep:0};const PKBOT=[['b1','딜러 견습 대머리'],['b2','손님 대머리'],['b3','단골 대머리']];
const pkd5=c=>{const r=c.map(x=>x%13),s=c.map(x=>Math.floor(x/13)),cnt=Array(13).fill(0),hs=Array(13).fill(-1);r.forEach((v,i)=>{cnt[v]++;hs[v]=Math.max(hs[v],s[i])});
 const fl=s.every(x=>x===s[0]);let st=-1;if(cnt.filter(x=>x===1).length===5){if(Math.max(...r)-Math.min(...r)===4)st=Math.max(...r)*2;else if(cnt[12]&&cnt[0]&&cnt[1]&&cnt[2]&&cnt[3])st=23}
 const g=[];for(let k=4;k>=1;k--)for(let i=12;i>=0;i--)if(cnt[i]===k)g.push(i);let cat,tb=null;
 if(st>=0&&fl){cat=st===24?9:8;tb=[st,0,0,0,0]}else if(cnt[g[0]]===4)cat=7;else if(cnt[g[0]]===3&&cnt[g[1]]===2)cat=6;else if(fl)cat=5;else if(st>=0){cat=4;tb=[st,0,0,0,0]}else if(cnt[g[0]]===3)cat=3;else if(cnt[g[0]]===2&&cnt[g[1]]===2)cat=2;else if(cnt[g[0]]===2)cat=1;else cat=0;
 if(!tb){tb=g.map(x=>x*2);while(tb.length<5)tb.push(0)}let v=cat;for(const t of tb)v=v*32+t;return v*4+(st===23?hs[12]:hs[g[0]])};
const pkdPart=c=>{if(!c.length)return-1;const cnt=Array(13).fill(0),hs=Array(13).fill(-1);c.forEach(x=>{cnt[x%13]++;hs[x%13]=Math.max(hs[x%13],Math.floor(x/13))});const g=[];for(let k=4;k>=1;k--)for(let i=12;i>=0;i--)if(cnt[i]===k)g.push(i);
 let cat=cnt[g[0]]===4?7:cnt[g[0]]===3?3:cnt[g[0]]===2&&g.length>1&&cnt[g[1]]===2?2:cnt[g[0]]===2?1:0,v=cat;for(let i=0;i<5;i++)v=v*32+(g[i]!=null?g[i]*2:0);return v*4+hs[g[0]]};
const pkdBest=c=>{if(c.length<5)return pkdPart(c);let b=-1;const n=c.length;for(let a=0;a<n;a++)for(let e=a+1;e<n;e++)for(let f=e+1;f<n;f++)for(let g=f+1;g<n;g++)for(let h=g+1;h<n;h++)b=Math.max(b,pkd5([c[a],c[e],c[f],c[g],c[h]]));return b};
const pkdName=v=>{const cat=Math.floor(v/4/33554432),t=Math.floor(v/4/1048576)%32;return['탑','원페어','투페어','트리플',t===24?'마운틴':t===23?'백 스트레이트':'스트레이트','플러시','풀하우스','포카드',t===23?'백 스트레이트 플러시':'스트레이트 플러시','로열 스트레이트 플러시'][cat]};
const PKME='me',pkdNick=u=>u===PKME?(S.nick||(typeof heroM==='function'&&heroM()?heroM().name:'나')):(PKBOT.find(b=>b[0]===u)||[0,'?'])[1];
const pkdLog=(R,m)=>{R.log.push(m);if(R.log.length>40)R.log.shift()};
const pkdHP=(H,s)=>H.pl.find(p=>p.seat===s);
const pkdCanAct=H=>H.pl.filter(p=>!p.folded&&!p.allin).length,pkdAlive=H=>H.pl.filter(p=>!p.folded).length;
function pkdPay(R,H,seat,amt){const sv=R.seats.find(x=>x.seat===seat),p=pkdHP(H,seat),st=sv?sv.stack:0,pay=Math.min(Math.max(amt,0),st);if(sv)sv.stack-=pay;p.bet+=pay;p.total+=pay;p.allin=st-pay===0;return pay}
function pkdBoss(H){let b=-2,bs=null;for(const p of H.pl.slice().sort((a,c)=>a.seat-c.seat)){if(p.folded||p.allin)continue;const v=pkdPart(p.cards.filter((c,i)=>p.open[i]));if(v>b){b=v;bs=p.seat}}return bs}
function pkdNext(H,from){for(let i=1;i<=4;i++){const s=(from+i)%4,p=pkdHP(H,s);if(p&&!p.folded&&!p.allin)return s}return null}
function pkdDeal(H,open){for(const p of H.pl.slice().sort((a,c)=>a.seat-c.seat))if(!p.folded){p.cards.push(H.deck.shift());p.open.push(open)}}
function pkdRound(R,H,ph){H.pl.forEach(p=>{p.bet=0;p.acted=false});H.phase=ph;H.cur=0;H.turn=pkdBoss(H);H.dl=Date.now()+20000;H.t0=Date.now();pkdLog(R,{t:'round',phase:ph,boss:H.turn});if(pkdCanAct(H)<=1)pkdAdv(R,H)}
function pkdAdv(R,H){if(H.phase==='done')return;if(pkdAlive(H)<=1)return pkdFin(R,H);const n={pick:'b4',b4:'b5',b5:'b6',b6:'b7'}[H.phase];if(!n)return pkdFin(R,H);pkdDeal(H,n!=='b7');if(pkdCanAct(H)<=1){H.phase=n;return pkdAdv(R,H)}pkdRound(R,H,n)}
function pkdFin(R,H){if(H.phase==='done')return;const show=pkdAlive(H)>1,sc={};H.pl.forEach(p=>{if(!p.folded)sc[p.seat]=pkdBest(p.cards)});
 const lv=[...new Set(H.pl.map(p=>p.total).filter(x=>x>0))].sort((a,b)=>a-b);let prev=0;const wins={},pots=[];
 for(const L of lv){const pot=H.pl.reduce((a,p)=>a+Math.min(p.total,L)-Math.min(p.total,prev),0);if(pot>0){let cand=H.pl.filter(p=>!p.folded&&p.total>=L);if(!cand.length)cand=H.pl.filter(p=>!p.folded);const w=cand.sort((a,b)=>sc[b.seat]-sc[a.seat])[0];wins[w.seat]=(wins[w.seat]||0)+pot;
  if(pots.length&&pots[pots.length-1].seat===w.seat)pots[pots.length-1].amt+=pot;else pots.push({amt:pot,seat:w.seat})}prev=L}
 for(const k in wins){const sv=R.seats.find(x=>x.seat===+k&&x.uid===pkdHP(H,+k).uid);if(sv)sv.stack+=wins[k];else PKD.w[pkdHP(H,+k).uid]=(PKD.w[pkdHP(H,+k).uid]||0)+wins[k]}
 H.result={show,pots,players:H.pl.slice().sort((a,b)=>a.seat-b.seat).map(p=>({seat:p.seat,nick:pkdNick(p.uid),folded:p.folded,cards:show&&!p.folded?p.cards.slice():null,hand:show&&!p.folded?pkdName(sc[p.seat]):null,won:wins[p.seat]||0,bet:p.total}))};
 H.phase='done';H.turn=null;H.dl=null;R.next=Date.now()+7000;pkdLog(R,{t:'end',pots})}
function pkdDo(R,H,seat,act,auto){if(!['b4','b5','b6','b7'].includes(H.phase)||H.turn!==seat)return{ok:false,err:'차례가 아니에요'};const me=pkdHP(H,seat),pot=H.pl.reduce((a,p)=>a+p.total,0),call=Math.max(H.cur-me.bet,0),sv=R.seats.find(x=>x.seat===seat);
 if(act==='check'&&call>0){if(!auto)return{ok:false,err:'체크할 수 없어요'};act='die'}if(act==='bbing'&&H.cur>0)return{ok:false,err:'이미 베팅이 있어요'};if(act==='ddadang'&&H.cur===0)return{ok:false,err:'따당은 앞 베팅이 있을 때만'};
 let raise=false;if(act==='die')me.folded=true;else if(act==='check');else if(act==='call')pkdPay(R,H,seat,call);else if(act==='allin'){const t=me.bet+sv.stack;pkdPay(R,H,seat,t-me.bet);raise=t>H.cur}
 else{let t={bbing:R.stake,ddadang:H.cur*2,half:H.cur+Math.floor((pot+call)/2),full:H.cur+pot+call}[act];if(t==null)return{ok:false,err:'모르는 행동'};t=Math.max(t,H.cur+R.stake);const b0=me.bet;pkdPay(R,H,seat,t-b0);raise=me.bet>H.cur}
 me.acted=true;if(raise){H.cur=me.bet;H.pl.forEach(p=>{if(p.seat!==seat&&!p.folded&&!p.allin)p.acted=false})}
 if(sv)sv.tmo=auto?sv.tmo+1:0;pkdLog(R,{t:'act',seat,act,auto,bet:me.bet});
 if(pkdAlive(H)<=1){pkdFin(R,H);return{ok:true}}if(!H.pl.some(p=>!p.folded&&!p.allin&&(!p.acted||p.bet<H.cur))){pkdAdv(R,H);return{ok:true}}
 H.turn=pkdNext(H,seat);H.dl=Date.now()+20000;H.t0=Date.now();return{ok:true}}
function pkdStart(R){if(R.hand&&R.hand.phase!=='done')return;if(R.next&&R.next>Date.now())return;
 R.seats=R.seats.filter(sv=>{if(sv.stack<R.stake){if(sv.uid===PKME)PKD.w[PKME]=(PKD.w[PKME]||0)+sv.stack;pkdLog(R,{t:'leave',nick:pkdNick(sv.uid)});return false}return true});
 for(const [u] of PKBOT){if(R.seats.length>=3)break;if(!R.seats.some(x=>x.uid===u)&&!PKD.rooms.some(r=>r.seats.some(x=>x.uid===u))){const s=[0,1,2,3].find(x=>!R.seats.some(q=>q.seat===x));R.seats.push({seat:s,uid:u,stack:R.stake*(30+Math.floor(Math.random()*40)),tmo:0});pkdLog(R,{t:'join',nick:pkdNick(u),seat:s})}}
 if(R.seats.length<2){R.hand=null;return}const deck=[...Array(52).keys()].sort(()=>Math.random()-.5),H={id:PKD.hid++,deck,phase:'pick',cur:0,turn:null,dl:Date.now()+15000,t0:Date.now(),pl:[]};
 for(const sv of R.seats.slice().sort((a,b)=>a.seat-b.seat)){const p={seat:sv.seat,uid:sv.uid,cards:H.deck.splice(0,3),open:[false,false,false],picked:false,folded:false,allin:false,acted:false,bet:0,total:0};H.pl.push(p);pkdPay(R,H,sv.seat,R.stake);p.bet=0}
 R.hand=H;R.next=null;pkdLog(R,{t:'start',n:R.seats.length,ante:R.stake})}
function pkdPick(H,p,i){if(p.picked||p.folded)return;const c=p.cards.splice(i,1)[0];p.cards.push(c);p.open=[false,false,true];p.picked=true}
function pkdBot(R,H){const now=Date.now();if(H.phase==='pick'){for(const p of H.pl)if(p.uid!==PKME&&!p.picked&&now-H.t0>900+p.seat*400){const i=[0,1,2].sort((a,b)=>(p.cards[a]%13)-(p.cards[b]%13))[0];pkdPick(H,p,i)}if(H.pl.every(p=>p.picked||p.folded))pkdAdv(R,H);return}
 if(!['b4','b5','b6','b7'].includes(H.phase))return;const p=pkdHP(H,H.turn);if(!p||p.uid===PKME||now-H.t0<1300)return;
 const sc=pkdBest(p.cards),cat=Math.floor(sc/4/33554432),call=Math.max(H.cur-p.bet,0),pot=H.pl.reduce((a,q)=>a+q.total,0),rnd=Math.random();let a;
 if(call===0)a=cat>=3&&rnd<.6?'half':cat>=1&&rnd<.35?'bbing':'check';else if(cat>=4&&rnd<.4)a='half';else if(call>pot*.8&&cat<2&&rnd<.7)a='die';else if(cat===0&&H.phase==='b7'&&call>R.stake*3&&rnd<.6)a='die';else a='call';
 pkdDo(R,H,p.seat,a,false)}
function pkdTick(R){const H=R.hand;if(H&&H.phase!=='done'){pkdBot(R,H);if(H.phase==='pick'&&H.dl<Date.now()){H.pl.forEach(p=>{if(!p.picked)pkdPick(H,p,2)});pkdAdv(R,H)}else if(['b4','b5','b6','b7'].includes(H.phase)&&H.dl<Date.now())pkdDo(R,H,H.turn,'check',true)}
 if(!R.hand||R.hand.phase==='done')pkdStart(R)}
function pkDemo(n,a){const myRoom=()=>PKD.rooms.find(r=>r.seats.some(x=>x.uid===PKME));const W=()=>PKD.w[PKME]||0;
 if(n==='pk_wallet')return{ok:true,chips:W(),dep_today:PKD.dep,dep_cap:200000,room:(myRoom()||{}).id||null};
 if(n==='pk_deposit'){if(!(a.p_amt>0)||PKD.dep+a.p_amt>200000)return{ok:false,err:'넣을 수 없는 금액이에요'};PKD.w[PKME]=W()+a.p_amt;PKD.dep+=a.p_amt;return pkDemo('pk_wallet')}
 if(n==='pk_withdraw'){if(!(a.p_amt>0)||W()<a.p_amt)return{ok:false,err:'칩이 모자라요'};PKD.w[PKME]=W()-a.p_amt;return{ok:true,amount:a.p_amt,chips:W()}}
 if(n==='pk_rooms')return{ok:true,rooms:PKD.rooms.map(r=>({id:r.id,stake:r.stake,n:r.seats.length,playing:!!(r.hand&&r.hand.phase!=='done'),nicks:r.seats.map(x=>pkdNick(x.uid))}))};
 if(n==='pk_join'){if(myRoom())return{ok:false,err:'이미 다른 테이블에 앉아 있어요'};let R=a.p_room?PKD.rooms.find(r=>r.id===a.p_room):null;if(!R){if(![100,500,1000].includes(a.p_stake))return{ok:false,err:'참가비를 골라 주세요'};R={id:PKD.nid++,stake:a.p_stake,seats:[],hand:null,next:Date.now()+3000,log:[]};PKD.rooms.push(R)}
  if(a.p_buyin<R.stake*20)return{ok:false,err:'최소 '+R.stake*20+'칩을 가지고 앉아야 해요'};if(W()<a.p_buyin)return{ok:false,err:'칩이 모자라요'};const s=[0,1,2,3].find(x=>!R.seats.some(q=>q.seat===x));if(s==null)return{ok:false,err:'자리가 꽉 찼어요 (최대 4명)'};
  PKD.w[PKME]=W()-a.p_buyin;R.seats.push({seat:s,uid:PKME,stack:a.p_buyin,tmo:0});pkdLog(R,{t:'join',nick:pkdNick(PKME),seat:s});return{ok:true,room:R.id,seat:s}}
 const R=myRoom();
 if(n==='pk_leave'){if(!R)return pkDemo('pk_wallet');const sv=R.seats.find(x=>x.uid===PKME),H=R.hand;if(H&&H.phase!=='done'){const p=pkdHP(H,sv.seat);if(p&&!p.folded){if(H.turn===sv.seat)pkdDo(R,H,sv.seat,'die',false);else{p.folded=true;p.acted=true;if(pkdAlive(H)<=1)pkdFin(R,H);else if(H.phase!=='pick'&&!H.pl.some(q=>!q.folded&&!q.allin&&(!q.acted||q.bet<H.cur)))pkdAdv(R,H)}}}
  PKD.w[PKME]=W()+sv.stack;R.seats=R.seats.filter(x=>x.uid!==PKME);PKD.rooms=PKD.rooms.filter(r=>r!==R);return pkDemo('pk_wallet')}
 if(!R)return{ok:true,gone:true};const H=R.hand,sv=R.seats.find(x=>x.uid===PKME);
 if(n==='pk_pick'){if(!H||H.phase!=='pick')return{ok:false,err:'지금은 고를 수 없어요'};pkdPick(H,pkdHP(H,sv.seat),a.p_idx);if(H.pl.every(p=>p.picked||p.folded))pkdAdv(R,H);return{ok:true}}
 if(n==='pk_act'){if(!H)return{ok:false,err:'진행 중인 판이 없어요'};return pkdDo(R,H,sv.seat,a.p_act,false)}
 if(n==='pk_state'){pkdTick(R);if(!PKD.rooms.includes(R)||!R.seats.some(x=>x.uid===PKME))return{ok:true,gone:true};const h=R.hand,me=sv.seat,mp=h&&pkdHP(h,me);
  return{ok:true,room:R.id,stake:R.stake,me,stack:sv.stack,next_in:R.next?Math.max(0,Math.ceil((R.next-Date.now())/1000)):null,seats:R.seats.slice().sort((a,b)=>a.seat-b.seat).map(x=>({seat:x.seat,nick:pkdNick(x.uid),stack:x.stack,me:x.uid===PKME})),
   hand:h?{id:h.id,phase:h.phase,pot:h.pl.reduce((a,p)=>a+p.total,0),cur_bet:h.cur,turn:h.turn,left:h.dl?Math.max(0,(h.dl-Date.now())/1000):null,call:mp?Math.max(h.cur-mp.bet,0):0,result:h.result||null,
    players:h.pl.slice().sort((a,b)=>a.seat-b.seat).map(p=>({seat:p.seat,nick:pkdNick(p.uid),folded:p.folded,allin:p.allin,picked:p.picked,bet:p.bet,total:p.total,cards:p.cards.map((c,i)=>p.uid===PKME||p.open[i]?c:null),open:p.open.slice()}))}:null,log:R.log.slice(-12)}}
 return{ok:false,err:'모르는 요청'}}
