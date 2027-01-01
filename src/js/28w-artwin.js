/* ===== 사용자 그림 창 (2026-12-27, assets/ui/win/*.webp) =====
   그림 위에 글자·단추를 퍼센트 좌표(PX)로 올림. 좌표는 그림 원본 픽셀 기준(W×H).
   AW(id,img,W,H) = 그림 창 하나(바깥 누르면 닫힘). 글자 크기는 창 폭 기준(cqw) → PC·휴대폰 비율 같음. */
function AW(id,img,W,H){let d=$('#'+id);if(!d){d=document.createElement('div');d.id=id;d.className='uiov awov';document.body.appendChild(d);
  d.addEventListener('click',e=>{if(e.target===d)d.remove()})}
 d.innerHTML=`<div class="uist awst" style="aspect-ratio:${W}/${H};width:${document.documentElement.classList.contains('mob')?`min(100vw,calc(100dvh*${W/H}))`:`min(96vw,calc(94vh*${W/H}),1400px)`};background-image:url(${img})"></div>`;return d.querySelector('.awst')}
const AWP=(W,H)=>(x,y,w,h)=>PX(x,y,w,h,W,H);

/* ---------- 📊 전투 기록 (28h-meter.js 화면만 바꿈, 그림 meter.webp 1672×941) ---------- */
openMeter=function(){const R=MTR,P=AWP(1672,941);
 const draw=()=>{const st=AW('mtrov','assets/ui/win/meter.webp?v=1',1672,941),L=R?Object.values(R.u):[],k=MTRTAB;
  const sec=R?Math.max(1,Math.round((R.t1-R.t0)/1000)):0,tm=sec>=60?`${Math.floor(sec/60)}분 ${sec%60}초`:`${sec}초`;
  const sum=x=>numF(L.reduce((a,b)=>a+b[x],0));
  let h=`<div class="awt" style="${P(560,92,550,82)}"><b>📊 전투 기록</b>${R?`<small>${D?'지금 던전':'지난 던전'} · ${R.fl?R.fl+'층까지 · ':''}${tm} · 지속 피해(화상·독)는 딜량에 안 들어가요</small>`:''}</div>
   <button class="awx" data-ms="x" style="${P(1505,106,92,92)}" aria-label="닫기">✕</button>`;
  h+=MTRK.map(([q,t],i)=>`<button class="awtab${q===k?' on':''}" data-ms="${q}" style="${P([128,612,1074][i],208,[468,446,474][i],70)}">${t} <small>${L.length?sum(q):''}</small></button>`).join('');
  if(!L.length){h+=`<p class="awemp" style="${P(120,300,1440,500)}"><span class="awpill">아직 기록이 없어요.<br>던전에 다녀오면 용병별 딜량·힐량을 볼 수 있어요.</span></p>`}
  else{const col=MTRK.find(x=>x[0]===k)[2],tot=L.reduce((a,b)=>a+b[k],0)||0,mx=Math.max(1,...L.map(x=>x[k]));
   L.slice().sort((a,b)=>b[k]-a[k]).slice(0,4).forEach((x,i)=>{const y=298+i*130;
    h+=`<img class="awface rnd" src="${faceOf(x.m)}" alt="" style="${P(150,y+12,100,100)}">
    <div class="awbar" style="${P(292,y+34,1010,52)}"><i style="width:${(x[k]/mx*100).toFixed(1)}%;background:${col}"></i><b>${i+1}. ${esc(x.n)}</b><small>${k==='dmg'?`처치 ${x.kill} · 최대 한 방 ${numF(x.max)}`:k==='heal'?`딜량 ${numF(x.dmg)} · 받은 피해 ${numF(x.tk)}`:`딜량 ${numF(x.dmg)} · 힐량 ${numF(x.heal)}`}</small></div>
    <div class="awval" style="${P(1338,y+24,200,72)}"><b>${numF(x[k])}</b><small>${tot?Math.round(x[k]/tot*100):0}%</small></div>`});
   const best=x=>{const b=L.slice().sort((p,q)=>q[x]-p[x])[0];return b&&b[x]>0?b:null};
   [['dmg','⚔️ 최고 딜러'],['heal','💚 최고 힐러'],['tk','🛡️ 가장 많이 버팀']].forEach(([q,t],i)=>{const b=best(q);
    h+=`<div class="awsm" style="${P([248,680,1098][i],838,[328,312,326][i],52)}"><small>${t}</small><b>${b?`${esc(b.n)} ${numF(b[q])}`:'—'}</b></div>`});
   if(k==='heal'&&R.oth)h+=`<p class="awnote" style="${P(560,896,550,30)}">물약 등 기타 회복 ${numF(R.oth)}</p>`}
  st.innerHTML=h;
  st.onclick=e=>{const b=e.target.closest('[data-ms]');if(!b)return;e.stopPropagation();const a=b.dataset.ms;if(a==='x')return $('#mtrov').remove();MTRTAB=a;draw();try{SFX.play('ui')}catch(_){}}};
 draw()};

/* ---------- 📒 가계부 (28c-ledger.js 화면만 바꿈, 그림 ledger.webp 1672×940) ---------- */
openLedger=function(){ledHook();ledR();try{SFX.play('ui')}catch(e){}};
ledR=function(){const P=AWP(1672,940),st=AW('ledov','assets/ui/win/ledger.webp?v=1',1672,940);
 const L=ledDays(7),ti=L.reduce((a,x)=>a+x.i,0),to=L.reduce((a,x)=>a+x.o,0),mx=Math.max(1,...L.map(x=>Math.max(x.i,x.o)));
 const y=(S.led||{})[(S.day|0)-1],yi=y?Object.values(y.i).reduce((a,b)=>a+b,0):0,yo=y?Object.values(y.o).reduce((a,b)=>a+b,0):0,yb=y?ledSum([{e:y}],'i')[0]:null,yw=y?ledSum([{e:y}],'o')[0]:null;
 const cats=ledSum(L,LEDV.tab),cm=Math.max(1,...cats.map(c=>c.v)),tot=LEDV.tab==='i'?ti:to;
 let h=`<div class="awt" style="${P(560,52,540,82)}"><b>📒 가계부</b></div><button class="awx" data-ld="x" style="${P(1497,62,88,88)}" aria-label="닫기">✕</button>`;
 [['🟢','7일 수입',ti?'+'+numF(ti):'0','in'],['🔴','7일 지출',to?'−'+numF(to):'0','out'],['🟡','7일 합계',(ti-to>=0?'+':'')+ledFmt(ti-to),ti-to<0?'out':'in']].forEach(([ic,t,v,c],i)=>{const x=[236,660,1082][i];
  h+=`<span class="awic" style="${P(x+12,186,78,78)}">${ic}</span><div class="awsum" style="${P(x+100,182,280,86)}"><small>${t}</small><b class="${c}">${v}</b></div>`});
 /* 지난 7일 막대 (모눈 칸 7개) */
 h+=`<div class="awchart" style="${P(232,306,1236,168)}">${L.map(x=>`<div class="${x.d===(S.day|0)?'now':''}"><span class="bx"><i class="in" style="height:${x.i/mx*100}%"></i><i class="out" style="height:${x.o/mx*100}%"></i></span><b>${x.d===(S.day|0)?'오늘':x.d+'일'}</b><small class="${x.i-x.o<0?'neg':''}">${x.i-x.o>=0?'+':''}${ledFmt(x.i-x.o)}</small></div>`).join('')}</div>`;
 h+=`<button class="awtab2 p${LEDV.tab==='i'?' on':''}" data-ld="t" data-v="i" style="${P(226,502,618,64)}">어디서 벌었나</button><button class="awtab2 k${LEDV.tab==='o'?' on':''}" data-ld="t" data-v="o" style="${P(862,502,614,64)}">어디에 썼나</button>`;
 const yl=`<div class="ldy"><b>어제 정산${(S.day|0)>1?` · ${(S.day|0)-1}일 차`:''}</b> ${y&&(yi||yo)?`번 골드 <em class="in">+${numF(yi)}</em> · 쓴 골드 <em class="out">−${numF(yo)}</em> · 남은 골드 <em class="${yi-yo<0?'out':'in'}">${yi-yo>=0?'+':''}${ledFmt(yi-yo)}</em>${yb?` · 가장 많이 번 곳 「${esc(yb.c)}」 ${numF(yb.v)}G`:''}${yw?` · 가장 많이 쓴 곳 「${esc(yw.c)}」 ${numF(yw.v)}G`:''}`:'<span class="dim">어제는 골드 거래가 없었어요</span>'}</div>`;
 const rows=cats.length?cats.map(c=>{const sub=Object.entries(c.s).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([n,v])=>`${esc(n)} ${numF(v)}`).join(' · ');
   return`<div class="ldr"><div class="nm"><b>${esc(c.c)}</b>${sub?`<small>${sub}</small>`:''}</div><div class="br"><i class="${LEDV.tab==='i'?'in':'out'}" style="width:${c.v/cm*100}%"></i></div><em>${numF(c.v)}G<small>${Math.round(c.v/Math.max(1,tot)*100)}%</small></em></div>`}).join('')
  :`<p class="awemp in">${LEDV.tab==='i'?'지난 7일 동안 번 골드가 아직 없어요':'지난 7일 동안 쓴 골드가 아직 없어요'}<br><small>가계부는 이 기능이 생긴 뒤의 거래부터 적혀요</small></p>`;
 h+=`<div class="awlist ldl" style="${P(232,596,1200,252)}">${yl}${rows}</div>`;
 st.innerHTML=h;
 st.onclick=e=>{const b=e.target.closest('[data-ld]');if(!b)return;e.stopPropagation();if(b.dataset.ld==='x')return $('#ledov').remove();if(b.dataset.ld==='t'){LEDV.tab=b.dataset.v;ledR();try{SFX.play('ui')}catch(_){}}}};

/* ---------- 🧭 원정대 (28b-exped.js 화면만 바꿈, 그림 exp.webp 1672×941) ----------
   왼쪽 줄 6칸(그림에 그려진 줄) = 원정지 또는 대원 목록(쪽 넘김: 스크롤 홈 위/아래 또는 휠), 오른쪽 양피지 = 고른 원정지·대원 4칸·단추. */
const EXROW=[[150,268,166,244,226,254],[281,397,295,374,356,383],[409,521,422,505,481,507],[533,645,546,624,605,630],[655,760,668,736,716,740],[768,867,777,844,829,854]];/* 줄 위·아래, 아이콘 칸 위·아래, 막대 홈 위·아래 */let EXMODE='to',EXPG=0,EXBACK=0;
function expArt(){const E=expS(),on=E.on,P=AWP(1672,941),st=AW('exov','assets/ui/win/exp.webp?v=2',1672,941);
 const free=expFree().sort((a,b)=>b.lv-a.lv),best=expLead(free),bl=best?best.lv:0;
 if(on){EXMODE='to';EXTO=on.to}
 if(!EXTO){const ok=EXPD.filter(d=>bl>=d.lv);EXTO=(ok[ok.length-1]||EXPD[0]).k}
 const d=EXPD.find(x=>x.k===EXTO)||EXPD[0];
 EXSEL=EXSEL.filter(id=>free.some(m=>m.id===id));const sel=on?on.ids.map(byId).filter(Boolean):free.filter(m=>EXSEL.includes(m.id)),L=on?byId(on.lead):expLead(sel),ok=!on&&L&&L.lv>=d.lv&&sel.length;
 const items=EXMODE==='mem'?free:EXPD,pages=Math.max(1,Math.ceil(items.length/6));EXPG=Math.min(EXPG,pages-1);
 let h=`<div class="awt" style="${P(560,30,560,80)}"><b>${on?'🧭 원정 중':EXMODE==='mem'?'🧭 대원 고르기':'🧭 원정대'}</b><small>${on?`${esc(d.n)} · ${Math.max(0,on.ret-(S.day|0))>0?`${on.ret-(S.day|0)}일 뒤 돌아와요`:'오늘 돌아와요!'}`:EXMODE==='mem'?`파티에 없는 용병만 · 최대 4명 · 레벨이 가장 높은 용병이 원정대장`:`보낼 수 있는 용병 ${free.length}명${best?` · 가장 높은 레벨 Lv.${bl}`:''}`}</small></div>
  <button class="awx" data-ex="x" style="${P(1535,35,90,90)}" aria-label="닫기">✕</button>`;
 if(EXBACK||EXMODE==='mem')h+=`<button class="awback" data-ex="${EXMODE==='mem'?'tomode':'desk'}" style="${P(150,58,210,50)}">← ${EXMODE==='mem'?'원정지':'안내 데스크'}</button>`;
 items.slice(EXPG*6,EXPG*6+6).forEach((x,i)=>{const [y0,y1,a0,a1,g0,g1]=EXROW[i],ih=a1-a0,iy=a0,th=g0-a0-4;
  if(EXMODE==='mem'){const m=x,s=EXSEL.includes(m.id),lead=L&&L.id===m.id,c=condOf(m);
   h+=`<button class="exrow${s?' on':''}" data-ex="mem" data-v="${m.id}" style="${P(97,y0+2,876,y1-y0-4)}"></button><img class="awface" src="${faceOf(m)}" alt="" style="${P(176-ih/2+4,iy+4,ih-8,ih-8)}">
   <div class="exrt" style="${P(258,iy-2,690,th+2)}"><b>${esc(m.name)}${lead?' <i class="tag">원정대장</i>':''}${s?' ✔':''}</b><small>Lv.${m.lv}${c==='hurt'?' · 부상':c==='tired'?' · 피곤':''}</small></div>
   <div class="exrb" style="${P(256,g0+1,686,g1-g0-2)}"><i style="width:${Math.min(100,m.lv/MAX_LV*100)}%"></i></div>`}
  else{const g=x,can=bl>=g.lv,cur=g.k===EXTO;
   h+=`<button class="exrow${cur?' on':''}${can?'':' off'}" data-ex="to" data-v="${g.k}" style="${P(97,y0+2,876,y1-y0-4)}"></button><span class="exic${can?'':' off'}" style="${P(176-ih/2,iy,ih,ih)}">${exIc(g)}</span>
   <div class="exrt${can?'':' off'}" style="${P(258,iy-2,690,th+2)}"><b>${esc(g.n)} ${can?'':'🔒'}</b><small>원정대장 Lv.${g.lv} 이상 · ${g.d}일 · 💰 약 ${numF(g.g*g.d)} · 🥔 ${g.p*g.d}개/명 · 특별 보상 ${g.tix+g.w4}%</small></div>
   <div class="exrb lv" style="${P(256,g0+1,686,g1-g0-2)}"><i style="width:${Math.min(100,bl/g.lv*100)}%"></i><small>${can?'갈 수 있어요':`원정대장 Lv.${g.lv}까지 ${g.lv-bl}`}</small></div>`}});
 if(!items.length)h+=`<p class="awemp" style="${P(100,150,870,700)}"><span class="awpill">보낼 수 있는 용병이 없어요.<br><small>파티에 없는 용병만 원정을 갈 수 있어요.</small></span></p>`;
 if(pages>1)h+=`<button class="expg" data-ex="pg" data-v="-1" style="${P(994,146,40,355)}" ${EXPG?'':'disabled'}>▲</button><button class="expg" data-ex="pg" data-v="1" style="${P(994,505,40,355)}" ${EXPG<pages-1?'':'disabled'}>▼</button>
  <i class="expgt" style="${P(1004,150+EXPG*(710/pages),20,710/pages)}"></i>`;
 /* 오른쪽 양피지 */
 h+=`<div class="exill" style="${P(1100,192,422,222)}"><span>${exIc(d)}</span><b>${esc(d.n)}</b></div>
  <div class="exdesc" style="${P(1098,436,436,124)}">${esc(d.t)}<br><small>${d.d}일 · 원정대장 Lv.${d.lv} 이상 · 대원 ${sel.length}/4${L?` · 대장 <b>${esc(L.name)}</b> Lv.${L.lv}`:''}${!on&&L&&L.lv<d.lv?' <b class="bad">(레벨 부족)</b>':''}</small><br><small>예상 보상: 💰 ${numF(expEst(d,sel).g)} · 🥔 ${numF(expEst(d,sel).p)} · 경험치 · 특별 ${d.tix+d.w4}%</small></div>`;
 [1096,1213,1330,1444].forEach((x,i)=>{const m=sel[i];h+=`<button class="exslot" data-ex="slot" style="${P(x+4,605,90,80)}" ${on?'disabled':''}>${m?`<img src="${faceOf(m)}" alt=""><small>${esc(m.name)}</small>`:'<i>＋</i>'}</button>`});
 h+=on?`<button class="exgo" disabled style="${P(1098,766,440,82)}">${Math.max(0,on.ret-(S.day|0))>0?`${on.ret-(S.day|0)}일 뒤 돌아와요`:'곧 도착해요'}</button>`
  :EXMODE==='to'?`<button class="exgo" data-ex="tomem" style="${P(1098,766,440,82)}">${sel.length?`대원 ${sel.length}명 · 다시 고르기`:'대원 고르기'}</button>`
  :`<button class="exgo" data-ex="dep" style="${P(1098,766,440,82)}" ${ok?'':'disabled'}>원정 출발 (${d.d}일)</button>`;
 st.innerHTML=h;
 st.onclick=e=>{const b=e.target.closest('[data-ex]');if(!b||b.disabled)return;e.stopPropagation();const a=b.dataset.ex,v=b.dataset.v;
  if(a==='x')return $('#exov').remove();if(a==='desk'){$('#exov').remove();return deskMenu()}
  if(a==='pg'){EXPG+=+v;return expArt()}
  if(a==='to'){const g=EXPD.find(x=>x.k===v);if(bl<g.lv)return toast(`원정대장이 Lv.${g.lv} 이상이어야 해요`);EXTO=v;if(!EXSEL.length&&best)EXSEL=[best.id];try{SFX.play('ui')}catch(_){}return expArt()}
  if(a==='tomem'||a==='slot'){if(!free.length)return toast('보낼 수 있는 용병이 없어요 (파티에 없는 용병만 갈 수 있어요)');EXMODE='mem';EXPG=0;if(!EXSEL.length&&best)EXSEL=[best.id];return expArt()}
  if(a==='tomode'){EXMODE='to';EXPG=0;return expArt()}
  if(a==='mem')return ACT.expsel(v);
  if(a==='dep')return ACT.expdep()};
 st.onwheel=e=>{if(pages<2)return;e.preventDefault();const n=Math.max(0,Math.min(pages-1,EXPG+(e.deltaY>0?1:-1)));if(n!==EXPG){EXPG=n;expArt()}}}
expOpen=function(){const E=expS();EXMODE='to';EXPG=0;if(!E.on){EXSEL=[];EXTO=null}closeModal();expArt()};
expPick=function(){closeModal();expArt()};expNow=function(){closeModal();EXMODE='to';expArt()};
ACT.expgo=(()=>{const f=ACT.expgo;return function(){EXBACK=1;const r=f.apply(this,arguments);return r}})();
{const f=ACT.expdep;ACT.expdep=function(){const r=f.apply(this,arguments);if(S.exp&&S.exp.on){$('#exov')&&$('#exov').remove()}return r}}
/* 워치 메뉴에서 열면 뒤로(안내 데스크) 없음 */
{const _w=wmenuOpen;wmenuOpen=function(){EXBACK=0;return _w.apply(this,arguments)}}

/* ---------- 🏰 길드 본부 (07 P.guild 화면만, 그림 guild.webp 1672×941) ---------- */
let GDMIM=0;
P.guild=function(){closeModal();const P_=AWP(1672,941),st=AW('gdov','assets/ui/win/guild.webp?v=1',1672,941);
 const wk=Math.ceil(S.day/7),left=7-((S.day-1)%7),price=taxOf(wk),paid=S.taxWeek===wk,sp=S.spirits||0,top=Math.max(...S.roster.map(m=>m.lv)),g=S.guild,nx=GLV[g.lv],pv=GLV[g.lv-1]||0;
 const line=doyaAway()?'책상 위에 「메타몽 팝업 갔어요」라고 적힌 쪽지가 놓여 있다.':doyaOut()?'“(왕좌 위에 쪽지) 출전 중이다. 세금은 세금함에 넣어 두도록.” — 도야를 파티에서 빼면 왕좌로 돌아와요.':paid?'“이번 주 세금은 확인했다. 몽들도… 뭐, 기뻐하는 것 같군. 다음 주도 기한 엄수다.”':'“이번 주 세금 납부일이다. 납부하면 몽을 한 마리 본부에 들이도록 하지. …약속은 지킨다.”';
 const mt=S.mtax&&S.mtax.on;
 let h=`<div class="awt" style="${P_(540,108,590,72)}"><b>🏰 길드 본부</b></div><button class="awx" data-gd="x" style="${P_(1505,95,90,90)}" aria-label="닫기">✕</button>
 <button class="awtab on" style="${P_(200,209,408,54)}">🏰 길드 본부</button><button class="awtab" data-gd="build" style="${P_(638,209,398,54)}">🔨 건설 · 시설</button><button class="awtab" data-gd="ginfo" style="${P_(1064,209,408,54)}">📜 길드 기록</button>
 <img class="awface" src="assets/g/doya_face.png" alt="" style="${P_(236,340,322,342)};border-radius:2cqw">
 <div class="gdbub" style="${P_(206,742,382,90)}"><b>길드마스터 도야</b> ${esc(line)}</div>
 <span class="gdic" style="${P_(692,337,112,116)}">🏅</span>
 <div class="gdtx" style="${P_(836,322,620,145)}"><b>길드 Lv.${g.lv} · 명성 ${numF(g.fame)}</b><span class="gdbar"><i style="width:${nx?Math.min(100,(g.fame-pv)/(nx-pv)*100):100}%"></i></span><small>${nx?`다음 레벨까지 명성 ${numF(nx-g.fame)}`:'최고 레벨'} · 명성은 새 던전 발견·더 깊은 층·수호자 처치·의뢰·업적으로 올라요</small></div>
 <span class="gdic" style="${P_(692,515,112,116)}"><img class="px" src="${icon('spirit')}" alt=""></span>`;
 h+=GDMIM&&sp>0?`<div class="gdmim" style="${P_(830,505,640,145)}">${S.roster.map(m=>`<button data-gd="mimic" data-v="${m.id}" ${m.lv>=top?'disabled':''}>${esc(m.name)}<small>Lv.${m.lv} → ${top}</small></button>`).join('')}</div>`
  :`<div class="gdtx" style="${P_(836,502,490,150)}"><b>본부에 사는 몽 ${S.mongs||0}마리 · 남은 흉내 ${sp}번</b><small>몽의 흉내: 용병 1명을 길드에서 레벨이 가장 높은 용병(Lv.${top})과 같은 레벨로 만들어요. 세금을 걷을 때마다 몽이 한 마리씩 들어와요.</small></div><button class="gdsm" data-gd="mim" style="${P_(1340,540,125,70)}" ${sp<1?'disabled':''}>흉내<br>쓰기</button>`;
 h+=`<span class="gdic" style="${P_(692,699,112,116)}">💰</span>`;
 h+=mt?`<div class="gdtx" style="${P_(836,686,385,145)}"><b>세금 납부</b><small>${mtaxDue()?'오늘은 납부일이에요!':`다음 납부일 ${S.mtax.next}일차 (D-${S.mtax.next-S.day})`} · 납부 ${S.mtax.cnt}회 · 마을의 메타몽 ${S.mongs||0}마리</small></div><button class="gdgo" data-gd="mtax" style="${P_(1234,719,226,79)}">세금 납부 열기</button>`
  :`<div class="gdtx" style="${P_(836,686,385,145)}"><b>${wk}주차 세금 · ${numF(price)}골드</b><small>세금을 내면 몽이 한 마리 본부에 들어와요. 다음 주까지 ${left}일. 주마다 세금이 올라요.</small></div><button class="gdgo" data-gd="tax" style="${P_(1234,719,226,79)}" ${paid||S.gold<price?'disabled':''}>${paid?'납부 완료':S.gold<price?`골드 부족`:'세금 내기'}</button>`;
 st.innerHTML=h;
 st.onclick=e=>{const b=e.target.closest('[data-gd]');if(!b||b.disabled)return;e.stopPropagation();const a=b.dataset.gd;
  if(a==='x'){GDMIM=0;return $('#gdov').remove()}if(a==='build'){$('#gdov').remove();return P.build()}if(a==='ginfo'){$('#gdov').remove();return P.ginfo()}
  if(a==='mim'){GDMIM=1;return P.guild()}if(a==='mimic'){GDMIM=0;ACT.mimic(b.dataset.v);closeModal();return P.guild()}
  if(a==='mtax'){$('#gdov').remove();return ACT.mtax?ACT.mtax():openTax()}if(a==='tax'){ACT.tax();closeModal();return P.guild()}}};

/* ---------- 📜 길드 기록 (13 P.ginfo 화면만, 그림 ginfo.webp 1672×941) ---------- */
let GIPG=0;
P.ginfo=function(){closeModal();const P_=AWP(1672,941),st=AW('giov','assets/ui/win/ginfo.webp?v=1',1672,941);
 const g=S.guild,nx=GLV[g.lv],pv=GLV[g.lv-1]||0,R_=S.rec,zn=ZONES.filter(z=>R_.zones.includes(z.id)).length,T=S.titles||[];
 const pages=Math.max(1,Math.ceil(ACH.length/12));GIPG=Math.min(GIPG,pages-1);
 let h=`<div class="awt" style="${P_(480,128,700,76)}"><b>📜 길드 기록</b><small>업적 ${S.ach.length}/${ACH.length}</small></div><button class="awx" data-gi="x" style="${P_(1566,111,79,80)}" aria-label="닫기">✕</button>
 <button class="awback" data-gi="rank" style="${P_(150,150,230,52)}">🏆 전투력 랭킹</button>
 <div class="gibox" style="${P_(100,245,470,100)}"><b>길드 Lv.${g.lv} · 명성 ${numF(g.fame)}</b><span class="gdbar"><i style="width:${nx?Math.min(100,(g.fame-pv)/(nx-pv)*100):100}%"></i></span><small>${nx?`다음 레벨까지 ${numF(nx-g.fame)}`:'최고 레벨'} · 본부 최대 Lv.${Math.min(5,Math.floor((g.lv+1)/2))}</small></div>
 <div class="gibox" style="${P_(605,245,462,100)}"><b>${S.day}일차 · ${PHN[S.phase]}</b><small>탐험 ${R_.runs}회 · 처치 ${numF(R_.kills)} · 수호자 ${R_.bossKills} · 최고 지하 ${S.best||0}층</small><small>용병 ${S.roster.length}명 · 장비 ${S.items.length}개 · 발견한 던전 ${zn}/${ZONES.length}</small></div>
 <button class="gibox gititle" data-gi="title" style="${P_(1103,245,474,100)}" ${T.length?'':'disabled'}><b>대표 칭호 ${S.title?`「${esc(S.title)}」`:'없음'}</b><small>${T.length?`가진 칭호 ${T.length}개 · 누르면 다음 칭호로 바꿔 달아요`:'수호자를 처음 쓰러뜨리면 칭호를 받아요'}</small></button>`;
 const cx=[92,460,828,1196],cy=[395,550,705],bx=[113,481,849,1217],by=[503,658,814];
 ACH.slice(GIPG*12,GIPG*12+12).forEach((a,i)=>{const c=i%4,r=(i/4)|0,ok=S.ach.includes(a.id);
  h+=`<span class="giic${ok?' ok':''}" style="${P_(cx[c]+25,cy[r]+18,77,79)}">${ok?'🏆':'🔒'}</span><div class="gitx${ok?' ok':''}" style="${P_(cx[c]+120,cy[r]+14,228,88)}"><b>${esc(a.n)}</b><small>${esc(a.d)}</small></div>
  <span class="gibar" style="${P_(bx[c],by[r],313,19)}"><i style="width:${ok?100:0}%"></i><small>명성 ${a.fame}${a.gold?` · ${a.gold}골드`:''}</small></span>`});
 if(pages>1)h+=`<button class="expg" data-gi="pg" data-v="-1" style="${P_(1566,398,36,222)}" ${GIPG?'':'disabled'}>▲</button><button class="expg" data-gi="pg" data-v="1" style="${P_(1566,622,36,222)}" ${GIPG<pages-1?'':'disabled'}>▼</button>`;
 st.innerHTML=h;
 st.onclick=e=>{const b=e.target.closest('[data-gi]');if(!b||b.disabled)return;e.stopPropagation();const a=b.dataset.gi;
  if(a==='x')return $('#giov').remove();if(a==='rank'){$('#giov').remove();return ACT.rank()}if(a==='pg'){GIPG+=+b.dataset.v;return P.ginfo()}
  if(a==='title'){const i=T.indexOf(S.title),n=T[(i+1)%(T.length+1)];S.title=n||null;save();render();toast(S.title?`대표 칭호 「${S.title}」`:'대표 칭호를 뗐어요');return P.ginfo()}};
 st.onwheel=e=>{if(pages<2)return;e.preventDefault();const n=Math.max(0,Math.min(pages-1,GIPG+(e.deltaY>0?1:-1)));if(n!==GIPG){GIPG=n;P.ginfo()}}};

/* ---------- 📦 길드 창고 (07 P.stash 화면만, 그림 stash.webp 1602×981) ---------- */
let STT='eq',STPG=0,STSEL=null;
P.stash=function(){closeModal();const P_=AWP(1602,981),st=AW('stov','assets/ui/win/stash.webp?v=1',1602,981);
 const its=S.items.slice().sort(itSort),mats=Object.keys(S.mats).filter(k=>S.mats[k]>0).sort(),L=STT==='eq'?its:mats,pages=Math.max(1,Math.ceil(L.length/24));STPG=Math.min(STPG,pages-1);
 let h=`<div class="awt" style="${P_(470,72,660,78)}"><b>📦 길드 창고</b><small>장비 ${its.length}/${storeCap()} · 착용은 파티 편성, 제작·분해는 대장간</small></div><button class="awx" data-st="x" style="${P_(1450,87,90,90)}" aria-label="닫기">✕</button>
 <button class="awtab2 st${STT==='eq'?' on':''}" data-st="t" data-v="eq" style="${P_(96,200,212,62)}">장비 ${its.length}</button><button class="awtab2 st${STT==='mat'?' on':''}" data-st="t" data-v="mat" style="${P_(331,200,212,62)}">부산물 ${mats.length}</button>`;
 const gx=[111,267,421,574,728,882],gy=[301,459,616,773];
 L.slice(STPG*24,STPG*24+24).forEach((x,i)=>{const c=i%6,r=(i/6)|0,k=STT==='eq'?'i'+x.id:'m'+x,on=STSEL===k;
  const ic=STT==='eq'?(x.wt!=null?wIcon(x,'big'):ASL[x.slot]!=null?aIcon(x,'big'):II(x.rc,'big')):II(x.split(':')[0],'big');
  h+=`<button class="stc${on?' on':''}" data-st="sel" data-v="${k}" style="${P_(gx[c],gy[r],134,136)}">${ic}${STT==='eq'?(ownerOf(x)?'<i class="own">E</i>':'')+(x.lock?'<i class="lk">🔒</i>':''):`<b>×${S.mats[x]}</b>`}</button>`});
 if(!L.length)h+=`<p class="awemp" style="${P_(110,300,905,600)}"><span class="awpill">${STT==='eq'?'보관 중인 장비가 없어요.':'부산물이 없어요.'}</span></p>`;
 if(pages>1)h+=`<button class="expg" data-st="pg" data-v="-1" style="${P_(1028,300,28,300)}" ${STPG?'':'disabled'}>▲</button><button class="expg" data-st="pg" data-v="1" style="${P_(1028,605,28,300)}" ${STPG<pages-1?'':'disabled'}>▼</button>`;
 /* 오른쪽 자세히 */
 let it=null,mk=null;if(STSEL&&STSEL[0]==='i')it=its.find(x=>'i'+x.id===STSEL);if(STSEL&&STSEL[0]==='m'&&S.mats[STSEL.slice(1)]>0)mk=STSEL.slice(1);
 if(it){const o=ownerOf(it);h+=`<span class="stbig" style="${P_(1203,251,204,198)}">${it.wt!=null?wIcon(it,'big'):ASL[it.slot]!=null?aIcon(it,'big'):II(it.rc,'big')}</span>
  <div class="stinfo" style="${P_(1112,470,390,200)}"><b style="color:${RAR[it.rar].c}">${it.wt!=null?`<span class="wst">${'★'.repeat(it.wst)}</span> `:''}${esc(it.name)}</b><small>${SLOTN[it.slot]} · ${it.cls.length>2?'모든 직업':it.cls.map(c=>CL[c].n).join('/')}</small><small>${itStat(it)}</small><small>${o?esc(o.name)+' 착용 중':'보관 중'}</small></div>
  <button class="stgo" data-st="lock" style="${P_(1117,700,370,76)}" ${o?'disabled':''}>${it.lock?'🔒 잠금 풀기':'🔒 잠그기'}</button>
  <button class="stgo" data-st="sell" style="${P_(1117,808,370,78)}" ${o||it.lock?'disabled':''}>판매 · ${numF(itPrice(it))}골드</button>`}
 else if(mk){const l=+mk.split(':')[1],p=l*4;h+=`<span class="stbig" style="${P_(1203,251,204,198)}">${II(mk.split(':')[0],'big')}</span>
  <div class="stinfo" style="${P_(1112,470,390,200)}"><b>${esc(matName(mk))}</b><small>보유 ${S.mats[mk]}개</small><small>몬스터 부산물. 레벨이 높을수록 좋은 장비가 나와요.</small><small>대장간 장비 제작에 써요</small></div>
  <button class="stgo" data-st="sellm" style="${P_(1117,700,370,76)}">1개 판매 · ${p}골드</button><button class="stgo" data-st="bag" style="${P_(1117,808,370,78)}">가방 열기</button>`}
 else h+=`<div class="stinfo" style="${P_(1112,470,390,200)}"><small>칸을 누르면 여기에 자세히 나와요.</small><small>장비 착용은 파티 편성에서, 제작과 분해는 대장간에서 해요.</small></div><button class="stgo" data-st="bag" style="${P_(1117,700,370,76)}">가방 열기</button><button class="stgo" data-st="x" style="${P_(1117,808,370,78)}">닫기</button>`;
 st.innerHTML=h;
 const re=()=>{closeModal();P.stash()};
 st.onclick=e=>{const b=e.target.closest('[data-st]');if(!b||b.disabled)return;e.stopPropagation();const a=b.dataset.st,v=b.dataset.v;
  if(a==='x')return $('#stov').remove();if(a==='t'){STT=v;STPG=0;STSEL=null;return P.stash()}if(a==='pg'){STPG+=+v;return P.stash()}if(a==='sel'){STSEL=STSEL===v?null:v;return P.stash()}
  if(a==='bag'){$('#stov').remove();return P.bag('wpn')}
  if(a==='lock'&&it){it.lock=!it.lock;save();return P.stash()}
  if(a==='sell'&&it){ACT.sell(it.id);STSEL=null;return re()}
  if(a==='sellm'&&mk){ACT.sellm(mk);return re()}};
 st.onwheel=e=>{if(pages<2)return;e.preventDefault();const n=Math.max(0,Math.min(pages-1,STPG+(e.deltaY>0?1:-1)));if(n!==STPG){STPG=n;P.stash()}}};

/* ---------- ⚔️ 무기·방어구 상점 (14 P.shop 화면만, 그림 wshop.webp 1602×981) ---------- */
let SHSEL=null,SHQ=1;
/* 2027-01-01 재료·물약 칸이 전부 🧪로 나오던 것 → 물건마다 제 그림 */
const SHIC={'pot:heal':'p_heal','pot:rage':'p_rage','food:p':'potato','food:s':'sweet','herb:r':'h_r','herb:b':'h_b',key:'key','deco:banner':'fac_guild'};
const shIc=o=>{const k=o.i||SHIC[o.k]||(String(o.k).startsWith('res:')?o.k.slice(4):null);return k&&ICI[k]!=null?II(k,'big'):'🧪'};
P.shop=function(){closeModal();const P_=AWP(1602,981),st=AW('shov2','assets/ui/win/wshop.webp?v=1',1602,981);
 const sh=shopStock(),dc=1-.05*(Math.max(1,fl('shop'))-1),pr=o=>Math.round(o.p*dc),cap=o=>!!(o.it&&S.items.length>=storeCap());
 if(SHSEL!=null&&!sh.items[SHSEL])SHSEL=null;
 let h=`<div class="awt" style="${P_(490,40,630,90)}"><b>⚔️ 무기·방어구 상점</b><small>재고는 3일마다 바뀌어요 · 다음 갱신 ${sh.until}일차</small></div>
 <div class="shgold" style="${P_(1290,94,168,52)}">${numF(S.gold)}</div><button class="awx" data-sh="x" style="${P_(1480,70,90,90)}" aria-label="닫기">✕</button>`;
 const cx=[118,418,718],cy=[197,435,670];
 sh.items.slice(0,9).forEach((o,i)=>{const c=i%3,r=(i/3)|0,x=cx[c],y=cy[r],no=o.left<1||S.gold<pr(o)||cap(o);
  h+=`<button class="shcard${SHSEL===i?' on':''}" data-sh="sel" data-v="${i}" style="${P_(x+4,y+4,277,215)}"></button>
  <span class="shic" style="${P_(x+97,y+18,93,90)}">${o.it?(o.it.wt!=null?wIcon(o.it,'big'):ASL[o.it.slot]!=null?aIcon(o.it,'big'):II(o.it.rc,'big')):shIc(o)}</span>
  <div class="shtx" style="${P_(x+22,y+110,242,58)}"><b>${esc(o.n)}</b><small>남은 수량 ${o.left}</small></div>
  <button class="shbuy" data-sh="buy1" data-v="${i}" style="${P_(x+48,y+170,190,42)}" ${no?'disabled':''}>${numF(pr(o))}골드</button>`});
 const o=SHSEL!=null?sh.items[SHSEL]:null;
 if(o){const mx=Math.max(1,Math.min(o.left,Math.floor(S.gold/Math.max(1,pr(o))),o.it?storeCap()-S.items.length:99));SHQ=Math.max(1,Math.min(SHQ,mx));
  h+=`<span class="shbig" style="${P_(1180,240,160,160)}">${o.it?(o.it.wt!=null?wIcon(o.it,'big'):ASL[o.it.slot]!=null?aIcon(o.it,'big'):II(o.it.rc,'big')):shIc(o)}</span>
  <div class="shinfo" style="${P_(1080,520,370,135)}"><b>${esc(o.n)}</b>${o.it?`<small>${itStat(o.it)}</small>`:''}<small>남은 수량 ${o.left} · 한 개 ${numF(pr(o))}골드</small></div>
  <button class="shq" data-sh="q" data-v="-1" style="${P_(1112,682,68,66)}">−</button><span class="shqn" style="${P_(1197,682,132,66)}">${SHQ}</span><button class="shq" data-sh="q" data-v="1" style="${P_(1345,682,68,66)}">＋</button>
  <button class="shgo" data-sh="buy" style="${P_(1080,787,360,76)}" ${o.left<1||S.gold<pr(o)||cap(o)?'disabled':''}>${numF(pr(o)*SHQ)}골드 · ${SHQ}개 사기</button>`}
 else h+=`<div class="shinfo" style="${P_(1080,520,370,135)}"><small>물건을 누르면 여기에 자세히 나와요.</small><small>상점 레벨이 오르면 진열이 늘고 값이 싸져요. 파는 건 가방에서 할 수 있어요.</small></div><button class="shgo" disabled style="${P_(1080,787,360,76)}">물건을 골라 주세요</button>`;
 st.innerHTML=h;
 st.onclick=e=>{const b=e.target.closest('[data-sh]');if(!b||b.disabled)return;e.stopPropagation();const a=b.dataset.sh,v=b.dataset.v;
  if(a==='x')return $('#shov2').remove();if(a==='sel'){SHSEL=+v;SHQ=1;return P.shop()}if(a==='q'){SHQ+=+v;return P.shop()}
  if(a==='buy1'){ACT.shopbuy(v);closeModal();return P.shop()}
  if(a==='buy'){for(let n=0;n<SHQ;n++)ACT.shopbuy(String(SHSEL));SHQ=1;closeModal();return P.shop()}}};

/* ---------- ⚙️ 저장 · 설정 (13 P.record 화면만, 그림 settings.webp 1672×941) ---------- */
P.record=function(){closeModal();const P_=AWP(1672,941),st=AW('setov','assets/ui/win/settings.webp?v=1',1672,941);let man=null;try{man=JSON.parse(localStorage.getItem(KEY+'_manual'))}catch(e){}
 const bOn=S.opt.bgm!==false,sOn=!S.opt.mute,bv=Math.round((S.opt.bgmv??1)*100),sv=Math.round((S.opt.sfxv??1)*100);
 const row=(y,ic,t,d,vk,v,on,act)=>`<span class="seic" style="${P_(175,y-2,118,113)}">${ic}</span><div class="setx" style="${P_(312,y,285,108)}"><b>${t} · ${on?'켜짐':'꺼짐'}</b><small>${d}</small></div>
  <input class="seslide" type="range" min="0" max="100" data-vol="${vk}" value="${v}" style="${P_(605,y+35,636,43)};--v:${v}%" aria-label="${t} 음량">
  <button class="setog${on?' on':''}" data-se="${act}" style="${P_(1317,y+22,184,70)}" aria-label="${t} 켜고 끄기"><i></i></button>`;
 let h=`<div class="awt" style="${P_(555,102,560,86)}"><b>⚙️ 저장 · 설정</b><small>${window.__TEST?'테스트 서버: 이 기기에만 자동 저장(클라우드 꺼짐)':'행동할 때마다 이 기기와 클라우드(계정)에 자동 저장돼요'}</small></div><button class="awx" data-se="x" style="${P_(1504,74,84,85)}" aria-label="닫기">✕</button>`;
 h+=row(265,'🎵','배경음악','장면마다 다른 곡 · N 키','bgmv',bv,bOn,'bgm')+row(449,'🔊','효과음','M 키로도 켜고 꺼요','sfxv',sv,sOn,'mute');
 h+=`<button class="sebtn" data-se="msave" style="${P_(142,629,426,104)}">💾 수동 저장</button><button class="sebtn" data-se="mload" style="${P_(624,629,428,104)}" ${man?'':'disabled'}>📂 수동 저장 불러오기</button><button class="sebtn" data-se="keys" style="${P_(1105,629,428,104)}">⌨️ 키 안내</button>
  <button class="sebtn red" data-se="reset" style="${P_(686,775,301,76)}">처음부터 다시 시작</button>`;
 st.innerHTML=h;
 st.querySelectorAll('.seslide').forEach(r=>r.addEventListener('input',()=>r.style.setProperty('--v',r.value+'%')));
 st.onclick=e=>{const b=e.target.closest('[data-se]');if(!b||b.disabled)return;e.stopPropagation();const a=b.dataset.se;
  if(a==='x')return $('#setov').remove();if(a==='bgm'||a==='mute'){ACT[a]();return P.record()}
  if(a==='msave'){save();localStorage.setItem(KEY+'_manual',JSON.stringify(S));toast('수동 슬롯에 저장했어요');return P.record()}
  if(a==='mload'){$('#setov').remove();return ACT.mload()}
  if(a==='keys')return toast('방향키·WASD 이동 · Z 말 걸기/넘기기 · N 배경음악 · M 효과음 · Esc 창 닫기');
  if(a==='reset'){$('#setov').remove();return ACT.reset()}}};

/* ---------- 💀 파티 전멸 (10 wipe 결과 창만, 그림 wipe.webp 1672×941) ---------- */
{const _wp=wipe;wipe=function(){const raid=D&&D.raid,pm=(S.party||[]).map(byId).filter(Boolean).slice(0,4);const r=_wp.apply(this,arguments);if(raid)return r;
 try{const mh=$('#modal');if(mh.hidden||!/파티 전멸/.test(mh.textContent))return r;const msg=(mh.querySelector('p')||{}).textContent||'';closeModal();
  const P_=AWP(1672,941),st=AW('wpov','assets/ui/win/wipe.webp?v=1',1672,941);
  let h=`<div class="awt" style="${P_(440,115,790,92)}"><b class="wpt">파티 전멸</b></div><button class="awx" data-wp="x" style="${P_(1484,94,90,90)}" aria-label="닫기">✕</button>`;
  [310,585,860,1135].forEach((x,i)=>{const m=pm[i];if(m)h+=`<img class="awface rnd wpf" src="${faceOf(m)}" alt="" style="${P_(x+20,262,186,186)}"><small class="wpn" style="${P_(x,452,226,30)}">${esc(m.name)}</small>`});
  h+=`<p class="wpmsg" style="${P_(225,500,1220,128)}">${esc(msg)}</p><button class="wpgo" data-wp="x" style="${P_(570,806,520,100)}">마을로 돌아가기</button>`;
  st.innerHTML=h;st.onclick=e=>{const b=e.target.closest('[data-wp]');if(!b)return;e.stopPropagation();$('#wpov').remove()}}catch(e){console.error('wipe art',e)}return r}}
