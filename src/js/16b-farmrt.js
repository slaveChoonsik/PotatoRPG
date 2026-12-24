/* ===================== 서울 감자농장 · 현실 시간 밭 (2026-12-18) =====================
   편의점에서 산 씨앗을 심고 → 물 한 번(물뿌리개 무제한) → 현실 시간으로 자람(게임을 꺼도 흐름).
   다 자란 작물은 시들지 않음. 비료는 선택(수확량 +2). 하루 1회 제한 없음.
   수확할 때 「방향키 액션」을 켜 두면 옛 미니게임의 방향키 뽑기를 보너스로 함(성공 +1 · 쌍둥이 ×2 · 황금 ×2+골드, 실패해도 기본 수확).
   세이브: S.fr = {pl:[칸 9개: null | {k,t0,w,f,b}], sd:{c,w,p,s} 씨앗, ft 비료, qte 방향키 켜짐, g0 처음 선물 받음}
   시각은 모두 Date.now() (밀리초). 자라는 시간·가격은 FRC 한 줄씩만 고치면 된다. 옛 7×7 미니게임 코드(06)는 지우지 않고 남겨 둠. */
const FRC={c:{n:'당근',ic:'carrot',m:30,y:2,g:8},w:{n:'밀',ic:'wheat',m:45,y:2,g:6},p:{n:'감자',ic:'potato',m:60,y:2,g:5},s:{n:'고구마',ic:'sweet',m:480,y:3,g:15},
 /* 2026-12-24 사용자: 농장 레벨이 높으면 오래 키우는 감자. 거두면 감자(to:'p')로 들어와요. lv = 필요한 농장 레벨. 그림은 감자 그림 + 자루 색만 바꾼 임시 */
 P:{n:'왕감자',ic:'potato',m:240,y:7,g:15,to:'p',lv:3},G:{n:'대왕감자',ic:'potato',m:720,y:22,g:40,to:'p',lv:5}};
const frLk=k=>(FRC[k].lv||1)>Math.max(1,fl('farm')||1);
/* 황금 작물 확률(농장 Lv): 1% · 3% · 5% · 7%(Lv4 이상) — 2026-12-24 사용자. 황금은 방향키 액션을 안 해도 수확량 ×2 + 골드 */
const FRGOLD=[0,.01,.03,.05,.07,.07];
const FRK=['c','w','p','s','P','G'],FR_MAX=9,FR_FERT_G=20,FR_GIFT=10,FR_GOLD=50;
const frCap=()=>Math.min(FR_MAX,5+Math.max(1,fl('farm')||1));// 농장 Lv1 6칸 · Lv2 7칸 · Lv3 8칸 · Lv4 이상 9칸
const frNeedLv=i=>Math.max(1,i-4);
const frTm=m=>m>=60?(m%60?`${Math.floor(m/60)}시간 ${m%60}분`:`${m/60}시간`):`${m}분`;
const frSeedIc=(k,c='')=>`<img class="frsd ${c}" src="assets/farm/seed_${k}.png?v=1" alt="">`;
function frS(){let f=S.fr;if(!f||!Array.isArray(f.pl))f=S.fr={v:1,pl:[],sd:{c:0,w:0,p:0,s:0},ft:0,qte:1};f.sd=f.sd||{};FRK.forEach(k=>f.sd[k]=f.sd[k]||0);
 while(f.pl.length<FR_MAX)f.pl.push(null);
 if(!f.g0){f.g0=1;['c','w','p','s'].forEach(k=>f.sd[k]+=FR_GIFT);f.ft=(f.ft||0)+3;// 처음 한 번: 씨앗 각 10개 + 비료 3개, 농부가 심어 둔 감자 4칸(바로 수확 가능)
  const t=Date.now()-FRC.p.m*60000-1000;for(let i=0;i<4;i++)if(!f.pl[i])f.pl[i]={k:'p',t0:t,w:t,f:0};try{save()}catch(e){}}
 return f}
const frDur=p=>FRC[p.k].m*60000;
function frSt(p,i){if(i!=null&&i>=frCap())return'lock';if(!p)return'empty';if(!p.w)return'dry';return Date.now()>=p.w+frDur(p)?'ripe':'grow'}
const frLeft=p=>Math.max(0,p.w+frDur(p)-Date.now());
function frBonus(p){if(p.b==null){const r=Math.random(),gl=FRGOLD[Math.min(5,Math.max(1,fl('farm')||1))];p.b=r<gl?2:r<gl+.22?1:0}return p.b}
function frAdd(k,n){if(k==='p')S.food.p=(S.food.p||0)+n;else if(k==='s')S.food.s=(S.food.s||0)+n;else{S.res=S.res||{};const r=k==='c'?'carrot':'wheat';S.res[r]=(S.res[r]||0)+n}S.rec=S.rec||{};S.rec.harvest=(S.rec.harvest||0)+n}
function frHave(k){return k==='p'?S.food.p||0:k==='s'?S.food.s||0:(S.res&&S.res[k==='c'?'carrot':'wheat'])||0}
/* 한 칸 수확. qte: 0 그냥 / 1 방향키 성공 / -1 방향키 실패(기본만). 거둔 개수를 돌려줌 */
function frTake(i,qte,fast){const f=frS(),p=f.pl[i];if(!p||frSt(p,i)!=='ripe')return 0;const C=FRC[p.k],kd=frBonus(p);
 let n=C.y+(p.f?2:0);for(let j=0;j<C.y;j++)if(Math.random()<.1*((fl('farm')||1)-1))n++;// 농장 레벨: 작물마다 10%씩 +1
 if(S.bonus&&S.bonus.day===S.day&&S.bonus.farm)n*=2;// 풍작
 let g=0;if(kd===2){n*=2;g=FR_GOLD;S.gold+=g}/* 황금은 방향키 없이도 */if(qte>0){if(kd===0)n+=1;else if(kd===1)n*=2;if(fast)n+=1}
 frAdd(C.to||p.k,n);f.pl[i]=null;S.farmed=true;return{n,g,kd,nm:C.to?'감자':C.n}}
function frHarvestOne(i,qte,fast){const r=frTake(i,qte,fast);if(!r)return;save();render2();
 try{SFX.play(qte>0&&r.kd===2?'lvup':'coin')}catch(e){}
 toast(`${r.kd===2?'🌟 황금 '+r.nm+'! ':qte>0&&r.kd===1?'쌍둥이 '+r.nm+'! ':''}${qte>0&&fast?'퍼펙트! ':''}${r.nm} ${r.n}개 수확!${r.g?` · 골드 +${r.g}`:''}`)}
/* 작물 성장 그림: 0 씨앗 · 1 새싹 · 2 자라는 중 · 3 다 자람 (사용자 그림, tools/cropcut.py) */
function frImg(k,st){return`<img class="frst" src="assets/farm/crop_${k}${st}.png?v=1" alt="">`}
function frJo(w){const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c<11172&&c%28?'을':'를'}
function frHud(){try{document.querySelectorAll('.hudv').forEach(h=>{const t=document.createElement('div');t.innerHTML=hudHtml();const n=t.querySelector('.hudv');if(n)h.replaceWith(n)})}catch(e){}}
function render2(){frHud();if($('#fmov')&&FRU.on)frR()}
const FRU={on:0,tool:'seed',pick:null,iv:0,rp:-1};
function frOpen(){frS();FRU.on=1;FRU.pick=null;const o=$('#fmov');if(o)o.remove();frR();clearInterval(FRU.iv);FRU.iv=setInterval(frTick,1000)}
function frClose(){FRU.on=0;FRU.pick=null;clearInterval(FRU.iv);const o=$('#fmov');if(o)o.remove()}
function frTick(){if(!FRU.on||!$('#fmov')){FRU.on=0;clearInterval(FRU.iv);return}if(FQ)return;const f=frS(),rp=f.pl.filter((p,i)=>frSt(p,i)==='ripe').length;if(rp!==FRU.rp)return frR();
 document.querySelectorAll('#fmov [data-frt]').forEach(el=>{const k=el.dataset.frt;if(k==='n'){el.textContent=frNextTx();return}const p=f.pl[+k];if(!p||!p.w)return;el.textContent=fmtT(frLeft(p))});
 document.querySelectorAll('#fmov [data-frb]').forEach(el=>{const p=f.pl[+el.dataset.frb];if(p&&p.w)el.style.width=Math.min(100,(1-frLeft(p)/frDur(p))*100)+'%'})}
function frNextTx(){const f=frS(),L=f.pl.filter((p,i)=>frSt(p,i)==='grow');if(f.pl.some((p,i)=>frSt(p,i)==='ripe'))return'지금 수확할 수 있어요!';if(!L.length)return f.pl.some((p,i)=>frSt(p,i)==='dry')?'물을 주면 자라요':'씨앗을 심어 보세요';return fmtT(Math.min(...L.map(frLeft)))}
function frStatus(){const f=frS(),c={ripe:0,grow:0,dry:0,empty:0};f.pl.forEach((p,i)=>{const s=frSt(p,i);if(s!=='lock')c[s]++});return c.ripe?`작물 ${c.ripe}칸이 다 자랐어요 · 수확 가능`:c.grow?`자라는 중 ${c.grow}칸 · 다음 수확 ${frNextTx()}`:c.dry?`물을 기다리는 밭 ${c.dry}칸`:`빈 밭 ${c.empty}칸 · 씨앗을 심어 보세요`}
function frR(){const W=1672,H=941,st=uiOv('fmov','assets/farm/ui.jpg?v=3',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),f=frS(),cap=frCap(),ST=f.pl.map((p,i)=>frSt(p,i));
 st.parentElement.classList.add('frmode');FRU.rp=ST.filter(s=>s==='ripe').length;
 const T=(x,y,w,h,t,c='',at='')=>`<div class="fmt ${c}" style="${X(x,y,w,h)}"${at}>${String(t).split('<br>').map(z=>`<span>${z}</span>`).join('')}</div>`;
 const cnt={pl:ST.filter(s=>s==='dry'||s==='grow'||s==='ripe').length,gr:ST.filter(s=>s==='grow'||s==='dry').length,rd:FRU.rp},seeds=FRK.reduce((a,k)=>a+f.sd[k],0);
 let h=`<button class="uix" style="${X(1585,150,52,52)}" data-fr="close" aria-label="닫기">✕</button>`;
 h+=T(672,48,348,64,'감자 농장','fmtitle')+T(730,118,210,34,'내 밭','fmsub')+T(303,180,130,58,'감자<br>농장','fmbadge');
 h+=T(500,168,690,94,FRU.pick!=null?'심을 씨앗을 골라요 · 씨앗은 <b>편의점</b>에서 팔아요':FRU.tool==='fert'?'자라는 작물을 눌러 <b>비료</b>를 줘요 · 수확할 때 <b>+2개</b>':'씨앗 심고 <b>물 한 번</b>이면 게임을 꺼도 자라요 · 시들지 않아요<br>당근 30분 · 밀 45분 · 감자 1시간 · 고구마 8시간','fmwel');
 h+=T(292,308,136,36,'밭 정보','fmhd')+T(272,366,175,60,`밭 크기<br><small>${cap}칸 (농장 Lv.${Math.max(1,fl('farm')||1)})</small>`,'fmrow')+T(272,441,175,54,`씨앗 보유<br><small>${seeds}개</small>`,'fmrow')+T(272,514,190,54,`다음 수확<br><small data-frt="n">${frNextTx()}</small>`,'fmrow');
 h+=T(250,606,200,38,'수확 보너스','fmhd')+`<button class="frqt ${f.qte?'on':''}" style="${X(284,650,206,84)}" data-fr="qte"><b>방향키 액션 ${f.qte?'켜짐':'꺼짐'}</b><small>성공 +1 · 쌍둥이 ×2<br>실패해도 기본 수확</small></button>`;
 h+=T(1262,304,158,38,'농사 도구','fmhd');
 h+=[['seed',368,'씨앗',seeds],['water',430,'물뿌리개','∞'],['fert',494,'비료',f.ft||0]].map(([k,y,n,c])=>`<button class="fmtool ${FRU.tool===k?'on':''}" style="${X(1185,y-8,300,50)}" data-fr="tool" data-v="${k}"></button>`+T(1262,y,125,32,n,'fmtn')+T(1446,y+2,32,28,c,'fmcnt')).join('');
 h+=T(1262,562,158,36,'작물 현황','fmhd')+T(1250,615,215,40,`심은 칸 : ${cnt.pl} / ${cap}`,'fmst')+T(1250,660,215,40,`자라는 중 : ${cnt.gr}`,'fmst')+T(1250,705,215,40,`수확 가능 : ${cnt.rd}`,'fmst');
 h+=`<div class="frbd" style="${X(556,296,566,496)}"></div>`;
 const gx=12,gy=12,pw=(566-gx*4)/3,ph=(496-gy*4)/3;
 f.pl.forEach((p,i)=>{const s=ST[i],x=556+gx+(i%3)*(pw+gx),y=296+gy+Math.floor(i/3)*(ph+gy),C=p&&FRC[p.k];let in_='';
  if(s==='lock')in_=`<span class="frlk"><b>🔒</b><small>농장 Lv.${frNeedLv(i)}</small></span>`;
  else if(s==='empty')in_=`<em class="frhint">＋ 씨앗 심기</em>`;
  else if(s==='dry')in_=`${frImg(p.k,0)}<span class="frnm">${C.n}</span><em class="frhint frw">💧 물 주기</em>`;
  else if(s==='grow'){const pr=1-frLeft(p)/frDur(p);in_=`${frImg(p.k,pr<.4?1:2)}<span class="frnm">${C.n}</span><span class="frbar"><i data-frb="${i}" style="width:${Math.min(100,pr*100)}%"></i></span><small class="frtm" data-frt="${i}">${fmtT(frLeft(p))}</small>`}
  else{const kd=frBonus(p);in_=`${frImg(p.k,3)}<span class="frnm frnb">${C.n} 수확!</span>${kd===2?'<b class="fmx">🌟</b>':kd&&f.qte?'<b class="fmx">×2</b>':''}`}
  if(p&&p.f&&s!=='lock')in_+=`<img class="frft" src="assets/farm/fert.png?v=1" alt="비료" title="비료를 줬어요">`;
  h+=`<button class="frpl s-${s}" style="${X(x,y,pw,ph)}" data-fr="plot" data-v="${i}">${in_}</button>`});
 if(FRU.pick!=null){h+=`<div class="frpk frpk6" style="${X(566,262,546,580)}"><b class="frpkt">어떤 씨앗을 심을까요?</b><div class="frpkl">${FRK.map(k=>{const C=FRC[k],n=f.sd[k];const lk=frLk(k);return`<button class="frpki ${n&&!lk?'':'off'}" data-fr="plant" data-v="${k}">${frSeedIc(k)}<b>${C.n}</b><small>${frTm(C.m)} · ${C.to?'감자 ':''}${C.y}개</small><em>${lk?`🔒 농장 Lv.${C.lv}`:n?`씨앗 ${n}개`:'편의점에서 사요'}</em></button>`}).join('')}</div><button class="frpkx" data-fr="unpick">취소</button></div>`}
 h+=`<button class="fmgo ${FRU.rp?'':'off'}" style="${X(640,830,425,78)}" data-fr="all"></button>`+T(745,838,260,60,FRU.rp?`모두 수확 (${FRU.rp})`:'다 자라면 수확',FRU.rp?'fmgot':'fmgot frgoff');
 st.innerHTML=h;
 st.onclick=e=>{const t=e.target.closest('[data-fr]');if(!t)return;e.stopPropagation();const a=t.dataset.fr,v=t.dataset.v;
  if(a==='close')return frClose();
  if(a==='tool'){FRU.tool=v;FRU.pick=null;if(v==='water')toast('물뿌리개는 무제한이에요 · 씨앗을 심은 칸을 눌러 물을 한 번 줘요');if(v==='fert'&&!(f.ft>0))toast('비료가 없어요 · 편의점 「기타」에서 살 수 있어요');return frR()}
  if(a==='qte'){f.qte=f.qte?0:1;save();return frR()}
  if(a==='unpick'){FRU.pick=null;return frR()}
  if(a==='plant'){const i=FRU.pick,k=v;if(i==null||f.pl[i])return;if(frLk(k))return toast(`${FRC[k].n}은 농장 Lv.${FRC[k].lv}부터 심을 수 있어요`);if(!(f.sd[k]>0))return toast(`${FRC[k].n} 씨앗이 없어요 · 편의점 「기타」에서 살 수 있어요`);f.sd[k]--;f.pl[i]={k,t0:Date.now(),w:0,f:0};FRU.pick=null;S.farmed=true;save();try{SFX.play('pop')}catch(e){}toast(`${FRC[k].n}${frJo(FRC[k].n)} 심었어요 · 물을 한 번 주면 ${frTm(FRC[k].m)} 뒤에 다 자라요`);return frR()}
  if(a==='all'){if(!FRU.rp)return toast('아직 다 자란 작물이 없어요');const got={};let g=0,gd=0;f.pl.forEach((p,i)=>{const r=frTake(i,0);if(r){got[r.nm]=(got[r.nm]||0)+r.n;g+=r.g;if(r.kd===2)gd++}});save();try{SFX.play(gd?'lvup':'coin')}catch(e){}toast((gd?`🌟 황금 ${gd}개! `:'')+'수확! '+Object.entries(got).map(([n,c])=>`${n} ${c}개`).join(' · ')+(g?` · 골드 +${g}`:''));return render2()}
  if(a==='plot'){const i=+v,p=f.pl[i],s=frSt(p,i);FRU.pick=null;
   if(s==='lock')return toast(`농장을 Lv.${frNeedLv(i)}로 올리면 열리는 밭이에요`);
   if(s==='empty'){if(FRU.tool==='fert')toast('비료는 씨앗을 심은 뒤에 줄 수 있어요');FRU.pick=i;return frR()}
   if(s==='ripe'){if(f.qte)return frQte(i);return frHarvestOne(i,0)}
   if(FRU.tool==='fert'){if(p.f)return toast('이 칸에는 이미 비료를 줬어요');if(!(f.ft>0))return toast('비료가 없어요 · 편의점 「기타」에서 살 수 있어요');f.ft--;p.f=1;save();try{SFX.play('heal')}catch(e){}toast(`비료를 줬어요 · ${FRC[p.k].n} 수확량 +2`);return frR()}
   if(s==='dry'){p.w=Date.now();save();try{SFX.play('pop')}catch(e){}toast(`물을 줬어요 · ${frTm(FRC[p.k].m)} 뒤에 다 자라요 (게임을 꺼도 자라요)`);return frR()}
   if(s==='grow')return toast(`${FRC[p.k].n} · ${fmtT(frLeft(p))} 뒤에 다 자라요${p.f?'':' · 비료를 주면 수확량 +2'}`)}};}
/* 방향키 액션(옛 미니게임의 뽑기)을 수확 보너스로 */
function frQte(i){const f=frS(),p=f.pl[i];if(!p||FQ)return;const kd=frBonus(p),n=3+(kd?1:0),seq=Array.from({length:n},()=>pick(['u','d','l','r'])),lim=2600+n*600;
 FQ={i,seq,k:0,t0:performance.now(),lim,rt:1};const st=$('#fmov .uist');const q=document.createElement('div');q.id='fmq';st.appendChild(q);fmQdraw();
 const tick=()=>{if(!FQ||!FQ.rt)return;const left=FQ.lim-(performance.now()-FQ.t0),b=$('#fmqbar');if(b)b.style.width=Math.max(0,left/FQ.lim*100)+'%';if(left<=0)return fmQend(false,'time');requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function frQend(ok,q,why){if(ok){const fast=performance.now()-q.t0<q.lim*.4;return frHarvestOne(q.i,1,fast)}
 const r=frTake(q.i,-1);save();render2();if(r)toast(`${why==='time'?'시간이 다 됐어요!':'방향이 틀렸어요!'} 보너스 없이 ${r.nm} ${r.n}개만 거뒀어요`)}
/* 테스트 서버용: 심어 둔 작물 바로 다 자라게 */
function frRipeAll(){const f=frS();let n=0;f.pl.forEach(p=>{if(p){if(!p.w)p.w=Date.now();p.w=Math.min(p.w,Date.now()-frDur(p)-1000);n++}});save();toast(n?`작물 ${n}칸을 다 자라게 했어요`:'심은 작물이 없어요');render2()}
/* 편의점: 씨앗·비료 (「기타」 칸, 유형 특수) */
CVS.push(...FRK.map(k=>({id:'seed_'+k,n:FRC[k].n+' 씨앗',cat:'etc2',t:'sp',g:FRC[k].g,gr:'일반',img:`assets/farm/seed_${k}.png?v=1`,have:()=>frS().sd[k],buy:n=>{frS().sd[k]+=n},hide:FRC[k].lv?()=>frLk(k):null,
  d:`서울 감자농장 밭에 심어요. 물을 한 번 주면 ${frTm(FRC[k].m)} 뒤에 ${FRC[k].to?'감자':FRC[k].n} ${FRC[k].y}개${FRC[k].lv?` · 농장 Lv.${FRC[k].lv}부터`:''} (게임을 꺼도 자라요)`})),
 {id:'fert',n:'비료',cat:'etc2',t:'sp',g:FR_FERT_G,gr:'일반',img:'assets/farm/fert.png?v=1',have:()=>frS().ft||0,buy:n=>{const f=frS();f.ft=(f.ft||0)+n},d:'자라는 작물에 한 번 주면 수확량이 2개 늘어요. 심은 뒤 수확 전까지 언제든 줄 수 있어요'});
/* 말 걸기·입장 버튼, 이동 패드: 눌러도 키보드 포커스를 가져가지 않게 (눌린 뒤 Z·방향키가 안 먹던 문제) */
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('#joyt,[data-pad],button[data-act="vz"]'))e.preventDefault()},true);
/* 마우스로 누른 버튼은 포커스를 놓아 줌 → 마을·실내에서 방향키·Z가 바로 먹힘 (키보드로 누른 건 그대로) */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,#joyt,[data-pad]');if(b&&(e.detail>0||b.matches('#joyt,[data-pad],[data-act="vz"]')))setTimeout(()=>{if(document.activeElement===b&&(SCREEN==='village'||SCREEN==='room'))b.blur()},0)},true);
