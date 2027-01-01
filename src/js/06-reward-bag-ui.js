/* ===== 던전 클리어 보상 창 (assets/ui/reward.jpg 1670x941) ===== */
function rwIc(t){const k=/골드/.test(t)?'gold':/회복약/.test(t)?'p_heal':/광석/.test(t)?'ironore':/약초/.test(t)?'h_g':/부산물/.test(t)?'ess':/증표/.test(t)?'relic':/열쇠/.test(t)?'key':null;
 return k?II(k,'big'):/칭호|명성/.test(t)?'<i>👑</i>':/전리품|보상:/.test(t)?'<i>⚔️</i>':'<i>🎁</i>'}
const RWD={"골드": "길드 금고에 들어가는 돈. 상점·제작·고용에 써요.", "회복약": "전투 중 HP를 회복하는 물약. 던전 가방에 들어가요.", "광석": "대장간에서 장비 강화·제련에 쓰는 재료예요.", "증표": "토벌 증표. 길드 명성과 특수 교환에 쓰여요.", "부산물": "몬스터 부산물. 연성·제작 재료로 쓰여요.", "약초": "약초. 회복약·요리 재료가 돼요.", "명성": "길드 명성. 높을수록 좋은 의뢰와 용병이 와요."};
function clearRw(title,flavor,lines){closeModal();const R=window.LASTRUN||{},it=[],txt=[];
 const strip=t=>String(t).replace(/<[^>]*>/g,'');
 if(R.gold)it.push({ic:rwIc('골드'),n:'골드',v:'+'+numF(R.gold)});
 for(const k of R.pets||[])it.push({ic:`<img class="rwpet" src="assets/pet/${k}_ic.png?v=2" alt="">`,n:PETS[k],v:'★'+(PETG[k]||1)+' 펫',c:'#ff9ad0',d:'새 펫을 얻었어요! '+petBTxt(k)+' — 춘식이워치의 펫 메뉴에서 동행을 설정해요.'});
 for(const l of lines){const t=strip(l);if(/골드 \+/.test(t))continue;let m;
  if((m=t.match(/^회복약 (\d+)개/)))it.push({ic:rwIc(t),n:'회복약',v:'×'+m[1]});
  else if((m=t.match(/전리품: (.*)/))){const nm=m[1].trim(),eq=S.items.slice().reverse().find(x=>strip(x.name)===nm||strip(itName(x))===nm);let ic=rwIc('전리품'),v='장비';if(eq){try{ic=eq.wt!=null?wIcon(eq):ASL[eq.slot]!=null?aIcon(eq):II(eq.rc)}catch(e){}v='★'+(eq.wt!=null?(eq.wst||1):Math.min(5,(eq.rar||0)+1))}it.push({ic,n:nm,v,c:eq?RAR[eq.rar].c:null,d:eq?(()=>{try{return strip(itName(eq))+' · '+v+(eq.atk?' · 공격 +'+eq.atk:'')+(eq.def?' · 방어 +'+eq.def:'')+(eq.hp?' · HP +'+eq.hp:'')+' — 가방(장비)에 들어갔어요.'}catch(e){return '획득한 장비. 가방에서 확인해요.'}})():'획득한 장비. 가방에서 확인해요.'})}
  else if((m=t.match(/칭호 「([^」]*)」/))){it.push({ic:rwIc('칭호'),n:'「'+m[1]+'」',v:'칭호',d:'새 칭호를 얻었어요. 길드 정보에서 볼 수 있어요.'});const f=t.match(/명성 \+(\d+)/);if(f)it.push({ic:'<i>⭐</i>',n:'명성',v:'+'+f[1]})}
  else txt.push(t)}
 if(R.ore)it.push({ic:rwIc('광석'),n:'광석',v:'+'+R.ore});if(R.mark)it.push({ic:rwIc('증표'),n:'증표',v:'+'+R.mark});
 if(R.nm)it.push({ic:rwIc('부산물'),n:'부산물',v:'+'+R.nm});if(R.nh)it.push({ic:rwIc('약초'),n:'약초',v:'+'+R.nh});
 if(it.length>6)txt.push('그 외 '+it.slice(6).map(o=>o.n+' '+o.v).join(', ')); // 보상 칸은 6개
 const W=1670,H=941,st=uiOv('rwov','assets/ui/reward.jpg?v=1',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),SX=[402,553,704,855,1006,1158];
 try{SFX.play('fanfare')}catch(e){}
 st.innerHTML=`<div class="rwt" style="${X(545,282,580,66)}">${esc(title)}</div>
 <div class="rwf" style="${X(380,380,910,98)}">${esc(flavor)}${txt.length?`<small>${txt.map(esc).join(' · ')}</small>`:''}${R.qd?`<small>${esc(R.qd.trim())}</small>`:''}</div>
 <div class="rwl" style="${X(640,512,150,36)}">획득 보상</div><div class="rwl" style="${X(880,512,150,36)}">${R.floor?`지하 ${R.floor}층`:''}</div>
 ${it.slice(0,6).map((o,i)=>`<div class="rws ${o.c?'eq':''}" data-rwi="${i}" style="${X(SX[i],592,121,116)}${o.c?';--gc:'+o.c:''};cursor:pointer">${o.ic}<b>${esc(o.v)}</b><small class="rwsn">${esc(o.n)}</small></div><div class="rwn" style="${X(SX[i]-10,712,141,30)}">${esc(o.n)}</div>`).join('')}
 <button class="rwok" style="${X(660,800,350,72)}" data-rw="ok">확인</button>`;
 const t0=Date.now();st.parentElement.onclick=e=>{const sl=e.target.closest('[data-rwi]'),tip=$('#rwtip');if(sl){e.stopPropagation();const o=it[+sl.dataset.rwi];if(tip)tip.remove();const r=sl.getBoundingClientRect(),d=document.createElement('div');d.id='rwtip';d.innerHTML=`<b>${esc(o.n)}</b><span>${esc(o.d||RWD[o.n]||'획득한 보상이에요.')}</span>`;document.body.appendChild(d);const w=d.offsetWidth;d.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';d.style.top=(r.top-d.offsetHeight-8)+'px';return}if(tip){tip.remove();return}if(Date.now()-t0>500){const o=$('#rwov');if(o)o.remove()}};st.onclick=null}
/* ===== 의뢰 게시판 UI (assets/ui/qboard.jpg 1448x1086) ===== */
function openQb(){closeModal();if(!S.qb||S.qb.day!==S.day)S.qb=genQuests();if(S.qb.list.length<5){const n=genQuests().list.filter(q=>!S.qb.list.some(o=>o.t===q.t));while(S.qb.list.length<5&&n.length)S.qb.list.push(n.shift());save()}const W=1448,H=1086,st=uiOv('qbov','assets/ui/qboard.jpg?v=1',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),L=S.qb.list,c=S.chain||0;
 let h=`<button class="uix qbx" style="${X(1360,30,64,60)}" data-qb="close">✕</button><div class="qbtt" style="${X(520,52,410,62)}">의뢰 게시판 · ${S.day}일차</div>`;
 const CX=[288,597,905],RY=[200,525];
 L.slice(0,6).forEach((q,i)=>{const T=QOf(q),pr=T.prog(q),nd=T.need(q),ok=pr>=nd,x=CX[i%3],y=RY[Math.floor(i/3)];
  h+=`<div class="qbst" style="${X(x+22,y+30,214,40)}">${'★'.repeat(q.stars)}</div>`;
  h+=`<div class="qbbd ${q.done?'done':''}" style="${X(x+22,y+90,214,120)}"><b>${T.n(q)}</b><small>${document.documentElement.classList.contains('mob')?`${q.rw}골드 · 명성${5*q.stars}`:`보상 ${q.rw}골드 · 명성 ${5*q.stars}`}</small>${q.acc&&!q.done?`<div class="qbpr"><i style="width:${Math.min(100,pr/nd*100)}%"></i></div><small>${T.deliver?'보유':'진행'} ${Math.min(pr,nd)}/${nd}</small>`:''}</div>`;
  const bt=q.done?['완료','',1]:q.acc?[T.deliver?'납품하기':'보상 받기','qdone',!ok]:['수주하기','qacc',0];
  h+=`<button class="qbbtn ${bt[2]?'off':''}" style="${X(x+42,y+225,174,52)}" data-qb="${bt[1]}" data-v="${i}">${bt[0]}</button>`});
 for(let i=L.length;i<6;i++){const x=CX[i%3],y=RY[Math.floor(i/3)];h+=`<div class="qbbd done" style="${X(x+22,y+90,214,120)}"><small>내일 새 의뢰가 붙어요</small></div><button class="qbbtn off" style="${X(x+42,y+225,174,52)}" data-qb="" disabled>빈 자리</button>`} /* QA #7: 그림에 그려진 분홍 버튼이 글자 없이 비어 보이지 않게 */
 h+=`<div class="qbch" style="${X(140,915,1170,104)}">${c>=CHAIN.length?'<b>연속 의뢰 · 길 잃은 탐험가 — 완료!</b><small>탐험가는 무사히 고향으로 돌아갔어요.</small>':`<div><b>연속 의뢰 · 길 잃은 탐험가 ${c+1}/${CHAIN.length}단계 · ${CHAIN[c].n}</b><small>${CHAIN[c].d}</small></div><button class="qbcb ${CHAIN[c].ok()?'':'off'}" data-qb="chainnext">${c===CHAIN.length-1?'선물 받기':'다음 단계로'}</button>`}</div>`;
 st.innerHTML=h;
 st.onclick=e=>{const t=e.target.closest('[data-qb]');if(!t)return;const a=t.dataset.qb;
  if(a==='close')return $('#qbov').remove();if(!a||t.classList.contains('off'))return;
  ACT[a]&&ACT[a](t.dataset.v);closeModal();if($('#qbov'))openQb()}}
queueMicrotask(()=>{P.quests=()=>openQb();P.ptback=()=>{closeModal();ptR()}});
/* 던전 아래 용병 정보창: 끌어서 옮기기(위치 저장) · 접기 */
/* 리더 창은 상단 고정 (옮기기 기능 없음) */
function openParty(){ptDragInit();/* 드래그 순서 바꾸기는 openParty2에서만 켜져 있었음(2026-12-24) */PT.off=0;PT.sel=S.party[0]||null;ptR()}
function ptDragInit(){if(window.__ptdg)return;window.__ptdg=1;let D0=null;
 document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#ptov .ptslot,#ptov .ptc');if(!b||e.target.closest('.ptheart'))return;e.preventDefault();D0={i:b.dataset.slot!=null?+b.dataset.slot:-1,id:b.dataset.v,x:e.clientX,y:e.clientY,b,mv:false,gh:null}},true);
 document.addEventListener('pointermove',e=>{if(!D0)return;const dx=e.clientX-D0.x,dy=e.clientY-D0.y;if(!D0.mv&&Math.hypot(dx,dy)<8)return;
  if(!D0.mv){D0.mv=true;const r=D0.b.getBoundingClientRect();D0.gh=D0.b.cloneNode(true);Object.assign(D0.gh.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',zIndex:99999,pointerEvents:'none',opacity:.85,transform:'scale(1.08)'});document.body.appendChild(D0.gh);D0.b.style.opacity=.3;D0.r=r}
  D0.gh.style.left=(D0.r.left+dx)+'px';D0.gh.style.top=(D0.r.top+dy)+'px';
  document.querySelectorAll('#ptov .ptslot,#ptov .ptdrop').forEach(z=>z.classList.toggle('ptover',(()=>{const q=z.getBoundingClientRect();return e.clientX>q.left&&e.clientX<q.right&&e.clientY>q.top&&e.clientY<q.bottom})()))},true);
 document.addEventListener('pointerup',e=>{if(!D0)return;const d=D0;D0=null;if(!d.mv)return;e.preventDefault();e.stopPropagation();d.gh.remove();d.b.style.opacity='';
  let to=-1;document.querySelectorAll('#ptov [data-slot]').forEach(z=>{const q=z.getBoundingClientRect();if(e.clientX>q.left&&e.clientX<q.right&&e.clientY>q.top&&e.clientY<q.bottom)to=+z.dataset.slot});
  if(to>=0&&d.i<0){const m=byId(d.id)||S.roster.find(z=>String(z.id)===String(d.id));/* data-v는 글자라 숫자 id와 안 맞았음 → 목록에서 끌어 넣기가 늘 「부상」으로 막혔음 */if(m&&canSortie(m)){const P=S.party.slice();while(P.length<4)P.push(null);const old=P.indexOf(m.id);if(old>=0){P[old]=P[to];P[to]=m.id}else P[to]=m.id;S.party=P.filter(Boolean);save();try{SFX.play('click')}catch(_){}}else toast('부상이 심해 출전할 수 없어요')}
  else if(to>=0&&to!==d.i){const P=S.party.slice();while(P.length<4)P.push(null);const t=P[to];P[to]=P[d.i];P[d.i]=t;S.party=P.filter(Boolean);save&&save();try{SFX.play('click')}catch(_){}}
  window.__ptSup=performance.now();ptR()},true);
 document.addEventListener('click',e=>{if(window.__ptSup&&performance.now()-window.__ptSup<300&&e.target.closest&&e.target.closest('#ptov')){e.stopPropagation();e.preventDefault()}},true)}
function openParty2(){ptDragInit();if(!byId(PT.sel))PT.sel=S.party[0]||null;ptR()}
/* 칸보다 긴 글자는 칸에 맞게 글자 크기를 줄여요 (잘림·줄바꿈 방지) */
function fitTx(root,sel){const go=()=>root.querySelectorAll(sel).forEach(e=>{e.style.fontSize='';const W=e.clientWidth;if(!W||e.scrollWidth<=W)return;let f=parseFloat(getComputedStyle(e).fontSize);while(e.scrollWidth>W&&f>6){f-=.5;e.style.setProperty('font-size',f+'px','important')}});go();try{document.fonts.ready.then(go)}catch(e){}}
function ptR(){const W=1672,H=941,st=uiOv('ptov','assets/ui/party.jpg?v=2',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),L=ptList();
 const rows=Math.max(1,Math.ceil(L.length/5));PT.off=Math.max(0,Math.min(PT.off,rows-3));
 const xs=[154,300,445,591,737],ys=[297,433,570];let cells='';for(let k=0;k<15;k++){const m=L[PT.off*5+k];if(!m)continue;const pi=S.party.indexOf(m.id),bad=!canSortie(m);
  cells+=`<button class="cscell ptc ${PT.sel===m.id?'sel':''} ${pi>=0?'inp':''} ${bad?'bad':''}" style="${X(xs[k%5],ys[Math.floor(k/5)],118,109)}" data-pt="pick" data-v="${m.id}" title="${esc(m.name)} Lv.${m.lv}${pi>=0?' · 파티 '+(pi+1)+'번':''}${bad?' · 부상이 심해 출전 불가':''}"><img src="${faceOf(m)}" class="${m.uq?'':'pxi'}" alt=""><i class="ptheart ${m.fav?'on':''}" data-pt="fav" data-v="${m.id}" title="즐겨찾기 (공용 숙소 침대에 누워 있어요)">${m.fav?'♥':'♡'}</i><span>${esc(m.name)}</span></button>`}
 const sl=[970,1115,1258,1402].map((x,i)=>{const m=S.roster.find(z=>z.id===S.party[i]);if(!m)return `<div class="ptdrop" data-slot="${i}" style="${X(x+10,318,106,104)}"></div>`;return m?`<button class="ptslot" style="${X(x+10,318,106,104)}" data-pt="out" data-v="${i}" data-slot="${i}" title="${esc(m.name)} — 누르면 정보 보기 · 한 번 더 누르면 빼기 · 끌어서 순서 바꾸기"><img src="${faceOf(m)}" class="${m.uq?'':'pxi'}" alt=""><span>${esc(m.name)}</span></button>`:''}).join('');
 const tr=[[157,196,113,56],[281,196,72,56],[361,196,72,56],[442,196,74,56],[522,196,76,56],[603,196,76,56],[684,196,82,56]],TB=['all','sw','sh','rg','hl','bw','mg'];
 const tabs=TB.map((t,i)=>`<button class="cstab ${PT.tab===t?'on':''}" style="${X(...tr[i])}" data-pt="tab" data-v="${t}" title="${['전체','전사','방어(기사·탱커)','도적','사제·음유시인','궁수','마법사'][i]}"></button>`).join('');
 const m=S.roster.find(z=>z.id===PT.sel),g=m?(GST[m.gr||'N']||2):0,j=m&&JOBS[m.job];
 st.innerHTML=`<button class="uix csx" style="${X(1484,95,76,72)}" data-pt="close"></button>${tabs}
 <button class="cssort" style="${X(806,198,124,52)}" data-pt="sort" title="정렬 방향 바꾸기">${PT.asc?'<i>▲</i>':''}</button>${cells}
 <button class="ckar ${PT.off>0?'':'off'}" style="${X(885,286,38,46)}" data-pt="up" aria-label="위로"></button><button class="ckar ${PT.off<rows-3?'':'off'}" style="${X(885,658,38,46)}" data-pt="dn" aria-label="아래로"></button><div class="ptbar" style="${X(893,336,22,318)}"><i style="top:${rows>3?PT.off/(rows-3)*(100-300/rows):0}%;height:${Math.min(100,300/rows)}%"></i></div>${sl}
 <div class="csport" style="${X(980,508,150,155)}">${m?`<img src="${faceOf(m)}" class="${m.uq?'':'pxi'}" alt="">`:''}</div>
 <div class="csstar pts" style="${X(1158,484,290,62)}">${m?`<b class="fit1"><i>${esc(m.name)}</i> <small>Lv.${m.lv}</small></b><span class="ystar">${'★'.repeat(g)}</span>`:'<b class="dim">용병을 골라요</b>'}</div>
 ${(()=>{const t1=m?((j&&j.role)||'-'):'-';return`<div class="csv ptv ptrole" style="${X(1376,566,150,46)}">${esc(t1)}</div>`})()}
 ${m?`<div class="pteq" style="${X(1282,746,268,86)}">${SLOTS.map(sl=>{const it=m.eq&&itemById(m.eq[sl]);return`<button class="pteqs ${it?'on':''}" style="--gc:${it?RAR[it.rar].c:'transparent'}" data-pt="eq" title="${SLOTN[sl]}${it?' · '+esc(itName(it).replace(/<[^>]*>/g,'')):' · 비어 있음'} — 눌러서 장비 바꾸기">${it?(it.wt!=null?wIcon(it):ASL[it.slot]!=null?aIcon(it):II(it.rc)):`<small>${SLOTN[sl].slice(0,2)}</small>`}</button>`}).join('')}</div>`:''}<div class="csv ptv" style="${X(1380,633,142,36)}">${m?numF(mPow(m)):'-'}</div>
 ${m?`<button class="ptfav ${m.fav?'on':''}" style="${X(1452,486,82,66)}" data-pt="fav" title="즐겨찾기 — 춘식이 수용소 공용 숙소에 서 있어요">${m.fav?'♥':'♡'}</button>`:''}
 <button class="ptbtn" style="${X(414,747,368,80)}" data-pt="auto"></button><button class="ptbtn" style="${X(830,744,424,86)}" data-pt="done"></button>
`;fitTx(st,'.fit1,.ptrole');
 st.onclick=e=>{const t=e.target.closest('[data-pt]');if(!t)return;const a=t.dataset.pt,v=t.dataset.v;
  if(a==='close'||a==='done'){$('#ptov').remove();save();render();if(a==='done')toast(`파티 편성 완료 · ${S.party.length}명`);return}
  if(a==='eq'){const id=PT.sel;if(!byId(id))return;$('#ptov').remove();save();window.__mdPT=1;try{EP0.ev['p:eq']=1}catch(e){}return openMdet(id)}
  if(a==='tab'){PT.tab=v;PT.off=0;return ptR()}if(a==='sort'){PT.asc=!PT.asc;return ptR()}if(a==='up'){PT.off--;return ptR()}if(a==='dn'){PT.off++;return ptR()}
  if(a==='fav'){const mm=S.roster.find(z=>z.id===(v?+v:PT.sel));if(!mm)return;mm.fav=!mm.fav;if(mm.fav&&S.roster.filter(z=>z.fav).length>CAMPSP.length){mm.fav=false;return toast(`즐겨찾기는 최대 ${CAMPSP.length}명이에요 (침대 수)`)}save();toast(mm.fav?`${mm.name} 즐겨찾기! 공용 숙소 침대에서 쉬고 있어요`:`${mm.name} 즐겨찾기 해제`);return ptR()}
  /* 2026-12-25 사용자: 장비 보려고 누르면 자꾸 빠짐 → 처음 누르면 고르기만(오른쪽에 정보·장비), 고른 용병을 한 번 더 누르면 빼기 */
  if(a==='out'){const id=S.party[+v];if(PT.sel!==id){PT.sel=id;return ptR()}if(S.party.length<=1)return toast('파티에는 최소 1명이 있어야 해요');S.party.splice(+v,1);PT.sel=id;save();return ptR()}
  if(a==='pick'){const id=+v,mm=S.roster.find(z=>z.id===id),i=S.party.indexOf(id);
   if(PT.sel!==id){PT.sel=id;if(i<0&&S.party.length<4&&canSortie(mm))S.party.push(id);save();return ptR()}/* 아래 목록: 처음 누르면 고르기(빈자리가 있으면 넣기) — 원래대로. 위 파티 칸만 처음엔 고르기만 */
   if(i>=0){if(S.party.length<=1)return toast('파티에는 최소 1명이 있어야 해요');S.party.splice(i,1)}else{if(!canSortie(mm))return toast(mm&&mm.exped?'원정 중이라 출전할 수 없어요':'부상이 심해서 출전할 수 없어요');if(S.party.length>=4)return toast('파티는 최대 4명이에요. 위 칸을 눌러 먼저 빼 주세요');S.party.push(id)}save();return ptR()}
  if(a==='auto'){const c=S.roster.filter(canSortie).sort((x,y)=>mPow(y)-mPow(x)).slice(0,4);if(!c.length)return;const rk=x=>{const b=(JOBS[x.job]||{}).base;return b==='war'?0:b==='rog'?1:b==='arc'?2:b==='mag'?3:4};S.party=c.sort((x,y)=>rk(x)-rk(y)).map(x=>x.id);save();toast('전투력 순으로 자동 편성했어요');return ptR()}};
 /* 휠: 목록 쪽 아무 데서나 (트랙패드는 조금씩 모아서 한 줄) · 막대: 누르거나 끌어서 이동 */
 st.onwheel=e=>{if(e.clientX>=st.getBoundingClientRect().left+st.clientWidth*.56)return;e.preventDefault();PT.wh=(PT.wh||0)+e.deltaY*(e.deltaMode?40:1);if(Math.abs(PT.wh)<40)return;const d=PT.wh>0?1:-1;PT.wh=0;const o=PT.off;PT.off=Math.max(0,Math.min(rows-3,PT.off+d));if(PT.off!==o)ptR()};
 {const bar=st.querySelector('.ptbar');if(bar&&rows>3)bar.onpointerdown=e=>{e.preventDefault();e.stopPropagation();bar.setPointerCapture(e.pointerId);const go=q=>{const r=bar.getBoundingClientRect(),k=Math.max(0,Math.min(1,(q.clientY-r.top)/r.height)),n=Math.round(k*(rows-3));if(n!==PT.off){PT.off=n;ptR()}};go(e);bar.onpointermove=go;bar.onpointerup=bar.onpointercancel=()=>{bar.onpointermove=null}}}}


/* ===== 시작 주인공 선택 ===== */
function heroPick(){if(!S.pickHero||$('#heropick'))return;const d=document.createElement('div');d.id='heropick';
 const card=(k,g)=>{const u=UNIQ[k],j=JOBS[u.job],sk=SK[j.sk];return`<button class="hpc" data-k="${k}"><img src="assets/u/${k}_full.png${FV[k]||''}" alt=""><div class="hpi"><small>${g}</small><b>${u.name} <i>★★★</i></b><span>${j.n} · ${j.role}</span><em>${sk?`<i class="ii2">${II('sk_'+j.sk)}</i>${sk.n} — ${sk.d}`:''}</em></div></button>`};
 d.innerHTML=`<div class="hpw"><h2>함께 모험을 떠날 주인공을 골라 주세요</h2><p>처음에는 고른 주인공 한 명과 함께 시작해요. 동료는 마을에서 모을 수 있어요.</p><div class="hpr">${card('kail','남자 주인공')}${card('rina','여자 주인공')}</div></div>`;
 d.onclick=e=>{const b=e.target.closest('.hpc');if(!b)return;const k=b.dataset.k,u=UNIQ[k],m=S.roster.find(x=>x.uq==='kail'||x.uq==='rina')||S.roster[0];
  Object.assign(m,{name:u.name,job:u.job,uq:k,qk:(UQQK[k]||[]).slice(),gr:'R'});m.hp=stats(m).hp;S.heroId=m.id;delete S.pickHero;const dm=docGrant();save();d.remove();render();showAcquire(m);if(dm){const w=setInterval(()=>{if(!$('#acq')){clearInterval(w);showAcquire(dm)}},500)}};
 document.body.appendChild(d)}


function t2Snap(){const P=T2P[T2.pan];if(!P||!P.mask||t2Walk(P,T2.x,T2.y))return;let best=null,bd=9;for(let a=-12;a<=12;a++)for(let b=-12;b<=12;b++){const x=T2.x+a/96,y=T2.y+b/64;if(t2Walk(P,x,y)){const d=a*a+b*b;if(d<bd*bd||best===null){if(best===null||d<best[2])best=[x,y,d]}}}if(best){T2.x=best[0];T2.y=best[1]}}
function t2Walk(P,x,y){if(P._ow){const o=OW.pans[P._ow],wx=x+o.ox,wy=y+o.oy,k=owOwner(wx,wy);if(!k)return false;if(k!==P._ow){const Q=OW.pans[k];return t2Walk0(T2P[k],wx-Q.ox,wy-Q.oy)}}return t2Walk0(P,x,y)}
function t2Walk0(P,x,y){if(!P.mask)return true;if(!P._m)P._m=P.mask.split('|');const M=P._m,H=M.length,W=M[0].length,gx=Math.floor(x*W),gy=Math.floor(y*H);return gy>=0&&gy<H&&gx>=0&&gx<W&&M[gy][gx]==='1'}
/* ===== 탄광 광맥 (날마다 무작위 배치) ===== */
const ORE_K=['gold','silver','blue','purple','red','green','rock'],ORE_N={gold:'금 광맥',silver:'은 광맥',blue:'사파이어 광맥',purple:'자수정 광맥',red:'루비 광맥',green:'에메랄드 광맥',rock:'바위'};
const ORE_W={rock:30,silver:20,gold:15,blue:10,green:10,purple:8,red:7};
const MINESP=[[.30,.40],[.36,.33],[.54,.43],[.62,.41],[.45,.55],[.56,.60],[.30,.70],[.38,.78],[.62,.72],[.70,.67],[.24,.74],[.47,.71],[.68,.36],[.80,.37],[.86,.44],[.40,.62],[.58,.50],[.33,.55]];
function mineSpots(){const P=T2P.mine,c=[],doors=P.h.map(o=>o.door).concat([[.53,.88],[.5,.26]]);for(let gy=18;gy<56;gy+=2)for(let gx=6;gx<90;gx+=2){const x=(gx+.5)/96,y=(gy+.5)/64;let ok=true;for(let a=-2;a<=2&&ok;a++)for(let b=-2;b<=2;b++)if(!t2Walk(P,x+a/96,y+b/64)){ok=false;break}if(ok&&doors.every(d=>Math.hypot((d[0]-x)*1.4,d[1]-y)>.09))c.push([x,y])}return c}
function mineNodes(){if(S.mine&&S.mine.day===S.day&&S.mine.v!==3)S.mine=null;if(!S.mine||S.mine.day!==S.day){const all=mineSpots().sort(()=>Math.random()-.5),sp=[];for(const p of all){if(sp.every(q=>Math.hypot((q[0]-p[0])*1.4,q[1]-p[1])>.09))sp.push(p);if(sp.length>=7)break}const tot=Object.values(ORE_W).reduce((a,b)=>a+b,0);
  S.mine={day:S.day,n:sp.map(([x,y])=>{let r=Math.random()*tot,k='rock';for(const [kk,w] of Object.entries(ORE_W)){if((r-=w)<0){k=kk;break}}const sh=k!=='rock'&&k!=='silver'&&Math.random()<.15;return{x,y,k,sh}}),v:3}}
 /* 2026-12-24 사용자: 캔 광맥은 1분 뒤 그 자리에 새 광석으로 다시 생김(MINE_RESP). 시각 o.dt는 캐거나 부서질 때 적음 */
 const now=Date.now();for(const o of S.mine.n)if(o.done&&now-(o.dt||0)>=MINE_RESP){let r=Math.random()*Object.values(ORE_W).reduce((a,b)=>a+b,0),k='rock';for(const [kk,w] of Object.entries(ORE_W)){if((r-=w)<0){k=kk;break}}o.k=k;o.sh=k!=='rock'&&k!=='silver'&&Math.random()<.15;o.done=0;delete o.dt}
 return S.mine.n}
const MINE_RESP=60000;
function t2H(P){if(P._ow)return P._hv||(P._hv=P.h.filter(o=>owIn(P._ow,o.door[0],o.door[1])));if(P!==T2P.mine)return P.h;return P.h.concat(mineNodes().map((o,i)=>o.done?null:{id:'ore',i,n:(o.sh?'✨ 빛나는 ':'')+ORE_N[o.k]+' · 캐기',r:[o.x-.035,o.y-.08,o.x+.035,o.y+.01],door:[o.x,o.y+.035]}).filter(Boolean))}
function mineDraw(x,r,t){const im=GIMG('assets/mine/ore.png?v=1');if(!im.complete||!im.naturalWidth)return;const w=r.w*.05;
 for(const o of mineNodes()){if(o.done)continue;const ci=ORE_K.indexOf(o.k),row=o.sh?1:0,col=o.sh?ci:ci,px=r.ox+o.x*r.w,py=r.oy+o.y*r.h;x.save();x.imageSmoothingEnabled=true;if(o.sh){x.globalAlpha=.75+.25*Math.sin(t/250+o.x*20)}x.drawImage(im,col*128,row*128,128,128,px-w/2,py-w*.9,w,w);x.restore()}}
/* ===== 대장간 (UI) ===== */
const FG={tab:'craft',in:{g:0,w:0,i:0,e:0,c:0,s:0,a:0},eu:false,ein:{g:0,w:0,i:0,e:0},eeu:false,sel:null};
const fgS=()=>{S.fcraft=S.fcraft||[null,null];return S.fcraft};
const FGR={g:['gold',500,500],w:['wood',10,10],i:['ore',5,5],e:['dust',1,1],c:['cbar',0,1],s:['sbar',0,1],a:['gbar',0,1]};
/* 보조 금속 (제련소에서 구운 구리괴·은괴·금괴, 넣지 않아도 됨): 확률 점수 V에 구리괴 1 = 0.2(철괴와 같음) · 은괴 1 = 0.5 · 금괴 1 = 1, 한 번에 넣을 수 있는 최대치 FGX */
const FGX={c:25,s:10,a:5},FGB={c:'cbar',s:'sbar',a:'gbar'};
const fgHave=k=>k==='g'?S.gold:k==='w'?(S.res.wood||0):k==='i'?(S.ore||0):FGB[k]?(S.res[FGB[k]]||0):(S.res.dust||0);
const fgTake=(k,n)=>{if(k==='g')S.gold-=n;else if(k==='w')S.res.wood-=n;else if(k==='i')S.ore-=n;else if(FGB[k])S.res[FGB[k]]-=n;else S.res.dust-=n};
/* 제작 확률 (무작위·지정 공통): V = 골드/500 + 나무/10 + 철괴/5 + 구리괴/5 + 은괴/2 + 금괴 (최소 투입이면 3)
   ★5 = min(3%, 0.3% + 0.1%×V + 0.15%×가루) · ★4 = min(25%, 1% + 0.8%×V + 1.2%×가루) · ★3 = min(45%, 10% + 3%×V + 1.5%×가루) · ★2 = 나머지
   대장간 상한(Lv1 ★3, Lv2 ★4, Lv3 이상 ★5)을 넘는 별의 확률은 ★2에 합쳐요. 천장: ★4 이상이 아닌 결과 29번 뒤 다음 제작은 ★4 확정(★5는 천장 없음) */
const FPITY=30;
function fgOdds(I,eu){const V=I.g/500+I.w/10+I.i/5+(I.c||0)/5+(I.s||0)/2+(I.a||0),e=eu?I.e:0,cap=fgCap();let p5=cap>=5?Math.min(.03,.003+.001*V+.0015*e):0,p4=Math.min(.25,.01+.008*V+.012*e),p3=Math.min(.45,.10+.03*V+.015*e);if(cap<4)p4=0;else if((S.fpity||0)>=FPITY-1){p4=1-p5;p3=0}return{p5,p4,p3,p2:Math.max(0,1-p5-p4-p3)}}
const fgDur=(I,eu)=>Math.round(120+I.g/50+I.w*2+I.i*4+(I.c||0)*4+(I.s||0)*6+(I.a||0)*10+(eu?I.e*15:0))*1000;
/* 지정 제작 추가 비용: 넣은 골드만큼 한 번 더 (최소 500) + 수호자의 증표 1개 */
const fgXG=I=>Math.max(500,I.g||0);
function fgRoll(I,eu,wt){const o=fgOdds(I,eu),r=Math.random(),st=r<o.p5?5:r<o.p5+o.p4?4:r<o.p5+o.p4+o.p3?3:2;if(fgCap()>=4)S.fpity=st>=4?0:Math.min(FPITY-1,(S.fpity||0)+1);
 const rc=wt!=null&&RECIPE.find(x=>x.wt===wt)||pick(wTypes());return mkWpn(rc,st)}
const EN_MAX=10,ENB2=[.9,.85,.8,.7,.6,.5,.42,.35,.28,.2];
function enOdds(it,I,eu){const en=it.en||0,need=(1+en)*(400+itLv(it)*80),v=(I.g/need)*.5+I.w/(20+en*10)*.25+I.i/(10+en*5)*.25;let s=Math.min(.98,ENB2[en]*Math.min(1.25,.55+v*.45));const d=en<3?0:Math.max(0,(en-2)*.025-(eu?I.e*.01:0));return{s,d,f:Math.max(0,1-s-d)}}
function openForge(){FG.tab=FG.tab||'craft';fgR();clearInterval(openForge.iv);openForge.iv=setInterval(()=>{if(!$('#fgov'))return clearInterval(openForge.iv);fgUpd()},500)}
function fgUpd(){fgS().forEach((x,i)=>{const t=$('#fgt'+i);if(!x||!t)return;const done=Date.now()>=x.t0+x.dur;if(done&&!t.dataset.d)return fgR();if(!done)t.textContent=fmtT(x.t0+x.dur-Date.now())})}
const fgIcon=it=>it?(it.sq2?'<img class="fgi" src="assets/sq/newwand.png?v=2" alt="" style="width:100%;height:100%;object-fit:contain">':wIcon(it,'fgi')):'';
function fgR(){const W=1672,H=941,isC=FG.tab==='craft',st=uiOv('fgov',isC?'assets/forge/craft.jpg?v=4':'assets/forge/enh.jpg?v=5',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H);
 const res=[[800,118],[1060,90],[1290,98],[1520,80]].map(([x,w],i)=>`<div class="uival fgv" style="${X(x+(isC?0:6),26,w,32)}">${numF(fgHave('gwie'[i]))}</div>`).join('');
 let h=`<button class="uix" style="${X(1600,80,56,56)}" data-fg="close">✕</button>${res}<button class="fgtab ${isC?'on':''}" style="${X(20,205,245,80)}" data-fg="tab" data-v="craft"></button><button class="fgtab ${isC?'':'on'}" style="${X(20,305,245,78)}" data-fg="tab" data-v="enh"></button>`;
 const inRow=(I,key,eu,ys,xm,xv,xp,w)=>['g','w','i','e'].map((k,i)=>{const y=ys[i];return`<button class="alpm" style="${X(xm,y-25,52,50)}" data-fg="${key}-" data-v="${k}"></button><div class="alv fgin ${k==='e'&&!eu?'off':''}" style="${X(xv,y-20,w,40)}">${numF(I[k])}</div><button class="alpm" style="${X(xp,y-25,52,50)}" data-fg="${key}+" data-v="${k}"></button>`}).join('');
 if(isC){for(const k of['c','s','a'])FG.in[k]=Math.min(FG.in[k]||0,fgHave(k));const I=FG.in,o=fgOdds(I,FG.eu),sl=fgS(),q2=sq2Free(),ok=q2?sl.includes(null):sl.includes(null)&&['g','w','i'].every(k=>I[k]>=FGR[k][1]&&fgHave(k)>=I[k])&&['c','s','a'].every(k=>fgHave(k)>=(I[k]||0))&&(!FG.eu||fgHave('e')>=I.e)&&(FG.mode!=='pick'||FG.wt!=null&&fgHave('g')>=I.g+fgXG(I)&&(S.marks||0)>=1),pc=v=>Math.round(v*100)+'%';
  h+=sl.map((x,i)=>{const x0=[812,1055][i];if(!x)return`<div class="fgslot empty" style="${X(x0,244,200,212)}"></div>`;const done=Date.now()>=x.t0+x.dur;return`<button class="fgslot ${done?'done':'run'}" style="${X(x0,244,200,212)}" data-fg="claim" data-v="${i}">${done?`${fgIcon(x.it)}<b>완성! 받기</b>`:`<i class="fgq">?</i><b id="fgt${i}">${fmtT(x.t0+x.dur-Date.now())}</b>`}</button>`}).join('');
  h+=inRow(I,'c',FG.eu,[614,680,746,812],478,538,692,146)+`<button class="fgchk ${FG.eu?'on':''}" style="${X(440,798,30,30)}" data-fg="eu"></button>`;
  {const pk=FG.mode==='pick',rcs=RECIPE.filter(r=>r.wt!=null),cap=fgCap(),left=FPITY-(S.fpity||0);
   h+=`<button class="fgmode ${pk?'':'on'}" style="${X(18,404,236,62)}" data-fg="mode" data-v="rand">🎲 무작위 제작<small>파티 무기 종류 중</small></button><button class="fgmode ${pk?'on':''}" style="${X(18,474,236,62)}" data-fg="mode" data-v="pick">🎯 지정 제작<small>종류를 골라요</small></button>`;
   h+=`<div class="fgpity" style="${X(18,546,236,58)}">${cap<4?'<b>★4 천장</b><small>대장간 Lv2부터 ★4가 나와요</small>':left<=1?'<b>다음 제작 ★4 확정!</b><small>무작위·지정 공통</small>':`<b>★4 확정까지 ${left}회</b><small>무작위·지정 공통</small>`}</div>`;
   if(!q2)h+=`<div class="fgmet" style="${X(18,614,236,262)}"><b>보조 금속 <small>(선택)</small></b>${[['c','구리괴'],['s','은괴'],['a','금괴']].map(([k,n])=>`<div class="fgmr ${fgHave(k)?'':'zero'}" title="${n} · 보유 ${numF(fgHave(k))}">${II(FGB[k])}<button class="fgmb" data-fg="c-" data-v="${k}">−</button><span>${numF(I[k]||0)}<small>/${numF(fgHave(k))}</small></span><button class="fgmb" data-fg="c+" data-v="${k}">＋</button></div>`).join('')}<p>넣을수록 ★3·★4 확률 ↑</p></div>`;
   if(pk){const xg=fgXG(I),mk=S.marks||0;h+=`<div class="fgpick" style="${X(400,140,420,350)}"><b>만들 무기 고르기</b><div>${rcs.map(r=>`<button data-fg="wt" data-v="${r.wt}" class="${FG.wt===r.wt?'on':''}">${wIcon({wt:r.wt,wst:3},'fgi')}<span>${r.n}<small>${r.cls.map(c=>CL[c].n).join('·')}</small></span></button>`).join('')}</div><p>추가 비용 · 골드 +${numF(xg)} · 수호자의 증표 1 <em class="${mk<1?'bad':''}">(보유 ${mk})</em></p></div><div class="fgpinfo" style="${X(798,578,436,78)}">${FG.wt!=null?`고른 무기 <b>${RECIPE.find(r=>r.wt===FG.wt).n}</b>이(가) 만들어져요`:'위에서 무기 종류를 골라 주세요'}</div>`}}
  h+=`<div class="fgodd" style="${X(812,748,412,24)}"><span>★2 ${pc(o.p2)}</span><span>★3 ${pc(o.p3)}</span><span>★4 ${pc(o.p4)}</span>${o.p5?`<span>★5 ${(o.p5*100).toFixed(1)}%</span>`:''}</div><div class="alv fgtm" style="${X(1058,797,150,34)}">${fmtT(fgDur(I,FG.eu))}</div><button class="fggo ${ok?'':'off'}" style="${X(1265,615,278,170)}" data-fg="start"></button>`+(q2?`<div class="fgq2" style="${X(780,860,800,60)}">🪄 퀘스트 · 의사맨에게 줄 완드를 만들어요 (광산에서 캐 온 재료 사용)</div>`:'')}
 else{const it=itemById(FG.sel),I=FG.ein,o=it&&enOdds(it,I,FG.eeu),pc=v=>Math.round(v*100)+'%',mx=it&&(it.en||0)>=EN_MAX;
  h+=`<button class="fgtab2" style="${X(590,150,300,70)}" data-fg="tab" data-v="craft"></button>`;
  h+=`<button class="fgw" style="${X(388,408,96,94)}" data-fg="pick">${it?fgIcon(it):'<i class="fgplus">＋</i>'}</button><button class="fgwn" style="${X(503,405,165,83)}" data-fg="pick">${it?`<b>${esc(it.name)}${it.en?' +'+it.en:''}</b><span>${'★'.repeat(it.wst||2)}<i>${'★'.repeat(5-(it.wst||2))}</i></span>`:'<b class="dim2">무기를 골라요</b>'}</button>`;
  h+=`<div class="fgw" style="${X(388,664,96,94)}">${it?fgIcon(it)+(mx?'':`<em>+${(it.en||0)+1}</em>`):''}</div><div class="fgwn" style="${X(503,660,165,83)}">${it?`<b>${esc(it.name)} <span class="up">+${mx?it.en:(it.en||0)+1}</span></b><span>${'★'.repeat(it.wst||2)}<i>${'★'.repeat(5-(it.wst||2))}</i></span>`:''}</div>`;
  h+=inRow(I,'e',FG.eeu,[396,458,519,581],925,982,1108,122)+`<button class="fgchk ${FG.eeu?'on':''}" style="${X(898,566,28,28)}" data-fg="eeu"></button>`;
  h+=[['s',374,'#8affa0'],['f',436,'#ff8a9a'],['d',498,'#ff6a7a']].map(([k,y,c])=>`<div class="alv fgp" style="${X(1462,y,96,36)};color:${c}">${o?pc(o[k]):'-'}</div>`).join('');
  h+=`<button class="fggo ${it&&!mx&&fgHave('g')>=I.g&&fgHave('w')>=I.w&&fgHave('i')>=I.i&&(!FG.eeu||fgHave('e')>=I.e)?'':'off'}" style="${X(882,708,556,122)}" data-fg="enh">${mx?'<i class="fgmax">최대 강화</i>':''}</button>`;
  if(FG.list){const L=S.items.filter(x=>x.wt!=null).sort((a,b)=>(b.wst||0)-(a.wst||0)||(b.en||0)-(a.en||0));h+=`<div class="fglist" style="${X(330,250,380,610)}"><b>강화할 무기</b><div>${L.map(x=>`<button data-fg="sel" data-v="${x.id}" class="${x.id===FG.sel?'on':''}">${fgIcon(x)}<span>${esc(x.name)}${x.en?' +'+x.en:''}<small>${'★'.repeat(x.wst||2)}${ownerOf(x)?' · '+esc(ownerOf(x).name)+' 착용':''}</small></span></button>`).join('')||'<p>강화할 무기가 없어요. 먼저 무기를 제작하세요.</p>'}</div></div>`}}
 const ly=st.querySelector('.fglist>div'),y0=ly?ly.scrollTop:0;st.innerHTML=h;{const l=st.querySelector('.fglist>div');if(l)l.scrollTop=y0}
 st.onclick=e=>{const t=e.target.closest('[data-fg]');if(!t)return;const a=t.dataset.fg,v=t.dataset.v,mul=e.shiftKey?10:1;
  if(a==='close')return $('#fgov').remove();if(a==='tab'){FG.tab=v;FG.list=false;$('#fgov').remove();return fgR()}
  const adj=(I,sgn)=>{const [,mn,stp]=FGR[v];I[v]=Math.max(0,Math.min(fgHave(v),FGX[v]||1e12,(I[v]||0)+sgn*stp*mul));if(v!=='e'&&I[v]<mn&&sgn<0)I[v]=0;if(v!=='e'&&sgn>0&&I[v]<mn&&fgHave(v)>=mn)I[v]=mn;fgR()};
  if(a==='c+')return adj(FG.in,1);if(a==='c-')return adj(FG.in,-1);if(a==='e+')return adj(FG.ein,1);if(a==='e-')return adj(FG.ein,-1);
  if(a==='eu'){FG.eu=!FG.eu;return fgR()}if(a==='mode'){FG.mode=v;return fgR()}if(a==='wt'){FG.wt=+v;return fgR()}if(a==='eeu'){FG.eeu=!FG.eeu;return fgR()}
  if(a==='start'){const I=FG.in,sl=fgS(),i=sl.indexOf(null);if(i<0)return toast('제작대가 모두 사용 중이에요');if(sq2Free()){const bar=!!(sq2()&&sq2().bar);/* 철괴 단계를 거친 퀘스트는 철괴로(2026-12-24) */if(bar){if((S.ore||0)<SQ2NEED)return toast(`철괴 ${SQ2NEED}개가 필요해요 (보유 ${S.ore||0}) · 용광로에서 철광석을 녹이세요`);S.ore-=SQ2NEED}else{if((S.res.iore||0)<SQ2NEED)return toast(`철광석 ${SQ2NEED}개가 필요해요 (보유 ${S.res.iore||0}) · 광산에서 캐 오세요`);S.res.iore-=SQ2NEED}const slot={t0:Date.now(),dur:30000,it:sq2Wand(),sq:2};sl[i]=slot;save();render();fgR();try{SFX.play('heavy')}catch(e){}sq2Obj();sqRun(()=>sq2Flash(slot,i));return}for(const k of ['g','w','i'])if(I[k]<FGR[k][1])return toast(`최소 투입량을 채워 주세요 · 골드 500 · 나무 10 · 철괴 5 이상`);const pk=FG.mode==='pick',xg=pk?fgXG(I):0;if(pk&&FG.wt==null)return toast('만들 무기 종류를 먼저 골라 주세요');{const NM={g:'골드',w:'나무',i:'철괴',e:'정수',c:'구리괴',s:'은괴',a:'금괴'},need=k=>k==='g'?I.g+xg:I[k],lack=['g','w','i',FG.eu?'e':null,'c','s','a'].filter(k=>k&&fgHave(k)<(need(k)||0)).map(k=>`${NM[k]} ${numF(need(k)-fgHave(k))} 부족`);if(pk&&(S.marks||0)<1)lack.push('수호자의 증표 1개 부족');if(lack.length)return toast(`${pk?'지정 제작 ':''}재료가 부족해요 · ${lack.join(' · ')}`)}if(S.items.length>=storeCap())return toast('장비 보관함이 가득 찼어요');
   for(const k of ['g','w','i'])fgTake(k,I[k]);for(const k of ['c','s','a'])if(I[k])fgTake(k,I[k]);if(FG.eu)fgTake('e',I.e);if(pk){fgTake('g',xg);S.marks-=1}sl[i]={t0:Date.now(),dur:fgDur(I,FG.eu),it:fgRoll(I,FG.eu,pk?FG.wt:null)};save();render();fgR();return toast(pk?'🔨 지정 제작을 시작했어요!':'🔨 제작을 시작했어요!')}
  if(a==='claim'){const sl=fgS(),x=sl[+v];if(!x||Date.now()<x.t0+x.dur)return;if(S.items.length>=storeCap())return toast('장비 보관함이 가득 찼어요');const it=x.it;it.id=++S.uid;S.items.push(it);sl[+v]=null;if(x.sq===2)sq2Crafted(it);save();render();fgR();
   const strip=t=>String(t).replace(/<[^>]*>/g,'');return sqItemAcq({top:'CRAFT COMPLETE',title:'제작 완료!',html:it.sq2?'<img src="assets/sq/newwand.png?v=2" alt="">':`<div style="width:62%;aspect-ratio:1;margin:auto">${wIcon(it,'fgi big')}</div>`,name:strip(itName(it)),desc:`${SLOTN[it.slot]}${it.wt!=null?'':' · 장비 Lv'+it.lv}${reqTx(it)} · ${strip(itStat(it))}`}).then(()=>{if(x.sq===2){const o=$('#fgov');if(o)o.remove();SQ.busy=0;sqRun(sq2Give)}})}
  if(a==='pick'){FG.list=!FG.list;return fgR()}if(a==='sel'){FG.sel=+v;FG.list=false;return fgR()}
  if(a==='enh'){const it=itemById(FG.sel),I=FG.ein;if(!it||(it.en||0)>=EN_MAX)return;for(const k of ['g','w','i',FG.eeu?'e':null].filter(Boolean))if(fgHave(k)<I[k])return toast('재료가 부족해요');if(I.g<FGR.g[1])return toast('골드를 500 이상 넣어 주세요');
   const o=enOdds(it,I,FG.eeu);for(const k of ['g','w','i'])fgTake(k,I[k]);if(FG.eeu)fgTake('e',I.e);const r=Math.random();
   if(r<o.s){it.en=(it.en||0)+1;toast(`✨ 강화 성공! ${it.name} +${it.en}`);try{SFX.play('lvup')}catch(e){}}
   else if(r<o.s+o.d){const ow=ownerOf(it);if(ow)for(const k of Object.keys(ow.eq))if(ow.eq[k]===it.id)delete ow.eq[k];S.items=S.items.filter(x=>x!==it);FG.sel=null;toast(`💀 강화 실패… ${it.name}이(가) 부서졌어요`)}
   else toast('강화 실패… 단계는 그대로예요');save();render();return fgR()}};}

/* ===== 감자 농장 미니게임 ===== */
const FM={tool:'seed'};
function fmNew(){const l=Math.max(1,fl('farm')||1);return{day:S.day,on:0,g:Array(49).fill(0),seed:12+l*3,water:18+l*2,fert:2+l,turn:30+l*3,goal:8+l*2,got:0,sw:0,tick:0}}
function fmS(){if(!S.fm||S.fm.day!==S.day)S.fm=fmNew();return S.fm}
function openFarm(){return frOpen()}// 2026-12-18: 현실 시간 밭(16b-farmrt.js). 옛 7×7 미니게임은 openFarmMini()
function openFarmMini(){fmS();FM.tool='seed';fmR()}
function fmR(){const W=1672,H=941,st=uiOv('fmov','assets/farm/ui.jpg?v=3',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),f=fmS(),done=f.on===2;
 const cnt={pl:f.g.filter(v=>v>0).length,gr:f.g.filter(v=>v>=1&&v<=3).length,rd:f.g.filter(v=>v===4).length};
 const T=(x,y,w,h,t,c='')=>`<div class="fmt ${c}" style="${X(x,y,w,h)}">${String(t).split('<br>').map(z=>`<span>${z}</span>`).join('')}</div>`;
 let h=`<button class="uix" style="${X(1585,150,52,52)}" data-fm="close">✕</button>`;
 h+=T(672,48,348,64,'감자 농장','fmtitle')+T(730,118,210,34,'농장 미니게임','fmsub')+T(303,180,130,58,'감자<br>농장','fmbadge');
 h+=T(500,168,690,94,done?`오늘 농사 끝! 감자 <b>${f.got}</b>개를 거뒀어요${f.got>=f.goal?' · 목표 달성 보너스!':''}<br>내일 아침에 다시 와 주세요.`:f.on?`칸을 눌러 <b>${{seed:'씨감자 심기',water:'물 주기',fert:'비료 주기'}[FM.tool]}</b> · 다 자란 감자(✨)를 누르면 <b>방향키 액션</b>으로 뽑아요!<br>3턴마다 심은 감자가 저절로 한 단계 자라요.`:'서울 감자농장에 온 걸 환영해!<br>씨감자를 심고, 물과 비료로 키워서 감자를 수확해 보세요.<br>준비됐으면 아래 버튼을 눌러요!','fmwel');
 h+=T(292,308,136,36,'밭 정보','fmhd')+T(272,366,175,60,'밭 크기<br><small>7 × 7 (49칸)</small>','fmrow')+T(272,441,175,54,`감자 목표<br><small>${f.got} / ${f.goal}개</small>`,'fmrow')+T(272,514,175,54,`남은 턴<br><small>${f.turn}턴</small>`,'fmrow');
 h+=T(288,606,124,38,'보상','fmhd')+T(288,656,200,66,`황금 감자 ×5 · 쌍둥이 ×2<br>목표 달성 시 골드 ${80+fl('farm')*30}`,'fmrw');
 h+=T(1262,304,158,38,'농사 도구','fmhd');
 h+=[['seed',368,'씨감자',f.seed],['water',430,'물뿌리개',f.water],['fert',494,'비료',f.fert]].map(([k,y,n,c])=>`<button class="fmtool ${FM.tool===k?'on':''}" style="${X(1185,y-8,300,50)}" data-fm="tool" data-v="${k}"></button>`+T(1262,y,125,32,n,'fmtn')+T(1450,y+2,24,28,c,'fmcnt')).join('');
 h+=T(1262,562,158,36,'작물 현황','fmhd')+T(1250,615,215,40,`심은 칸 : ${cnt.pl} / 49`,'fmst')+T(1250,660,215,40,`자라는 중 : ${cnt.gr}`,'fmst')+T(1250,705,215,40,`수확 가능 : ${cnt.rd}${f.g.some((v,i)=>v===4&&fmKind(f,i)===2)?' 🌟':''}`,'fmst');
 const cw=(1118-560)/7,chh=(788-300)/7;
 h+=f.g.map((v,i)=>`<button class="fmplot s${v}" style="${X(560+(i%7)*cw,300+Math.floor(i/7)*chh,cw,chh)}" data-fm="plot" data-v="${i}" ${f.on!==1?'disabled':''}>${v===1?'<i class="fmseed"></i>':v===2?'<i class="fmsp sm"></i>':v===3?'<i class="fmsp"></i>':v===4?`<i class="fmpt t${fmKind(f,i)}"></i>${fmKind(f,i)?`<b class="fmx">×${[1,2,5][fmKind(f,i)]}</b>`:''}`:''}</button>`).join('');
 h+=`<button class="fmgo ${done?'off':''}" style="${X(640,830,425,78)}" data-fm="go"></button>`+T(745,838,260,60,done?'오늘은 끝!':f.on?'농사 끝내기':'농사 시작!','fmgot');
 st.innerHTML=h;
 st.onclick=e=>{const t=e.target.closest('[data-fm]');if(!t)return;const a=t.dataset.fm,v=t.dataset.v;
  if(a==='close'){$('#fmov').remove();return}
  if(a==='tool'){FM.tool=v;return fmR()}
  if(a==='go'){if(f.on===0){f.on=1;save();return fmR()}if(f.on===1)return fmEndAsk();return}
  if(a==='plot'&&f.on===1){const i=+v,c=f.g[i];
   if(c===4){if(FQ)return;return fmQte(i)}
   else if(FM.tool==='seed'){if(c!==0)return toast('이미 심은 칸이에요');if(f.seed<=0)return toast('씨감자가 없어요');f.seed--;f.g[i]=1}
   else if(FM.tool==='water'){if(c<1||c>3)return toast('씨감자를 심은 칸에 물을 줘요');if(f.water<=0)return toast('물이 없어요');f.water--;f.g[i]=Math.min(4,c+1)}
   else{if(c<1||c>3)return toast('씨감자를 심은 칸에 비료를 줘요');if(f.fert<=0)return toast('비료가 없어요');f.fert--;f.g[i]=Math.min(4,c+2)}
   f.turn--;f.tick++;if(f.tick%3===0)f.g=f.g.map(x=>x>=1&&x<=3?x+1:x);
   save();if(f.turn<=0)return fmEnd();fmR()}};}
/* 농사 끝내기: 턴이나 씨감자·밭의 감자가 남아 있으면 한 번 더 물어봐요 (QA #3) */
function fmEndAsk(){const f=fmS();if(f.on!==1)return;const gr=f.g.filter(v=>v>=1&&v<=3).length,rd=f.g.filter(v=>v===4).length;
 if(f.turn<=0||(f.seed<=0&&!gr&&!rd))return fmEnd();
 const d=cutOv('txcf');d.innerHTML=`<div class="cf"><b>농사를 끝낼까요?</b><p>아직 <em>${f.turn}턴</em>이 남았어요.<br><small>${[f.seed>0?`씨감자 ${f.seed}개`:'',gr?`자라는 감자 ${gr}칸`:'',rd?`수확 가능 ${rd}칸`:''].filter(Boolean).join(' · ')}</small></p><p class="rw">${gr||rd?'밭에 남은 감자는 수확되지 않고 사라져요. ':''}오늘은 다시 할 수 없어요.</p><div class="row"><button data-c="0">계속하기</button><button class="pri" data-c="1">끝내기</button></div></div>`;
 d.onclick=e=>{const b=e.target.closest('[data-c]');if(!b&&e.target!==d)return;d.remove();if(b&&b.dataset.c==='1')fmEnd()}}
function fmEnd(){const f=fmS();if(f.on!==1)return;f.on=2;const mul=S.bonus&&S.bonus.day===S.day&&S.bonus.farm?2:1,n=f.got*mul;S.food.p+=n;let g=0;if(f.got>=f.goal){g=80+fl('farm')*30;S.gold+=g}S.farmed=true;S.rec.harvest=(S.rec.harvest||0)+n;save();render();fmR();
 toast(`🥔 감자 ${n}개 수확!${mul>1?' (풍작 2배)':''}${g?` · 목표 달성 골드 +${g}`:''}`)}


function fmKind(f,i){f.kk=f.kk||{};if(f.g[i]!==4){delete f.kk[i];return 0}if(f.kk[i]==null){const r=Math.random(),gl=.06+(fl('farm')||1)*.01;f.kk[i]=r<gl?2:r<gl+.24?1:0}return f.kk[i]}
/* 감자 수확 방향키 액션 */
const QA={u:'↑',d:'↓',l:'←',r:'→'},QK_={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r',W:'u',S:'d',A:'l',D:'r'};
let FQ=null;
function fmQte(i){const f=fmS(),n=3+fmKind(f,i)+Math.min(2,Math.floor(f.got/6)),seq=Array.from({length:n},()=>pick(['u','d','l','r'])),lim=2200+n*500;
 FQ={i,seq,k:0,t0:performance.now(),lim};const st=$('#fmov .uist');let q=document.createElement('div');q.id='fmq';st.appendChild(q);fmQdraw();
 const tick=()=>{if(!FQ)return;const left=FQ.lim-(performance.now()-FQ.t0),b=$('#fmqbar');if(b)b.style.width=Math.max(0,left/FQ.lim*100)+'%';if(left<=0)return fmQend(false,'time');requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function fmQdraw(){const q=$('#fmq');if(!q||!FQ)return;const KI={u:0,d:1,l:2,r:3};q.innerHTML=`<div class="fmqw"><div class="fmqf"><div class="fmqin"><b>방향키를 순서대로 눌러요!</b><div class="fmqs" style="--n:${FQ.seq.length}">${FQ.seq.map((d,j)=>`<i class="qk ${j<FQ.k?'ok':j===FQ.k?'now':''}" style="background-position:${KI[d]*25}% 100%!important"></i>`).join('')}</div><div class="fmqt"><i id="fmqbar"></i></div></div></div><div class="fmqp">${['u','d','l','r'].map(d=>`<button class="qk" data-q="${d}" style="background-position:${KI[d]*25}% 100%!important"></button>`).join('')}</div></div>`;
 q.querySelectorAll('[data-q]').forEach(b=>b.onclick=e=>{e.stopPropagation();fmQkey(b.dataset.q)})}
function fmQkey(d){if(!FQ)return;if(FQ.seq[FQ.k]===d){FQ.k++;try{SFX.play('hit')}catch(e){}if(FQ.k>=FQ.seq.length)return fmQend(true);fmQdraw()}else fmQend(false,'key')}
function fmQend(ok,why){const q=FQ;FQ=null;const el=$('#fmq');if(el)el.remove();if(!q)return;if(q.rt)return frQend(ok,q,why);const f=fmS();
 if(ok){const fast=performance.now()-q.t0<q.lim*.5,kd=fmKind(f,q.i),mul=[1,2,5][kd],n=mul+(fast?1:0);f.g[q.i]=0;delete f.kk[q.i];f.got+=n;if(kd===2)try{SFX.play('lvup')}catch(e){};if(Math.random()<.1){S.food.s=(S.food.s||0)+1;toast('🍠 고구마도 하나 나왔어요!')}toast(`${kd===2?'🌟 황금 감자! ':kd===1?'🥔🥔 쌍둥이 감자! ':''}${fast?'퍼펙트! ':''}감자 ${n}개 수확!`)}
 else{f.g[q.i]=3;if(f.kk)delete f.kk[q.i];toast(why==='time'?'시간이 다 됐어요! 감자가 다시 흙 속으로 들어갔어요… 다시 도전!':'방향이 틀렸어요! 감자가 다시 흙 속으로 들어갔어요… 다시 도전!')}
 f.turn--;f.tick++;if(f.tick%3===0)f.g=f.g.map(x=>x>=1&&x<=3?x+1:x);save();if(f.turn<=0)return fmEnd();fmR()}
addEventListener('keydown',e=>{if(!FQ)return;const d=QK_[e.key];if(!d)return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat||performance.now()-FQ.t0<150)return;fmQkey(d)},true);

/* 광석 캐기 게이지 타이밍 */
let MQ=null;
function mineDig(i){const o=mineNodes()[i];if(!o||o.done||MQ)return;const hard={rock:0,silver:1,gold:2,green:2,blue:3,purple:3,red:4}[o.k]||0,zw=Math.max(.1,.24-hard*.03),hits=o.k==='rock'?1:o.sh?3:2;
 MQ={i,o,zw,z0:.15+Math.random()*(.7-zw),hits,got:0,miss:0,p:0,dir:1,sp:.9+hard*.18,t:performance.now()};
 const d=document.createElement('div');d.id='mqov';d.innerHTML=`<div class="mqb"><div class="mqt">${ORE_N[o.k]}${o.sh?' ✨':''}</div><div class="mqf"><div class="mqg"><i class="mqz"></i><i class="mqzp"></i><i class="mqn"></i></div><i class="mqpf"></i></div><div class="mqrow"><button class="mqsp"></button><div class="mqh"></div></div><small class="mqhint">빛나는 칸에 바늘이 왔을 때 Space · Z · 클릭!</small><button class="mqx">그만두기</button></div>`;d.querySelector('.mqsp').onclick=e=>{e.stopPropagation();mqHit()};document.body.appendChild(d);
 d.querySelector('.mqx').onclick=e=>{e.stopPropagation();mqEnd(true)};d.onclick=()=>mqHit();mqDraw();
 const tick=t=>{if(!MQ)return;const dt=Math.min(.05,(t-MQ.t)/1000);MQ.t=t;MQ.p+=MQ.dir*MQ.sp*dt;if(MQ.p>1){MQ.p=1;MQ.dir=-1}if(MQ.p<0){MQ.p=0;MQ.dir=1}const n=d.querySelector('.mqn');if(n)n.style.left=(MQ.p*100)+'%';requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function mqDraw(){const d=$('#mqov');if(!d||!MQ)return;const z=d.querySelector('.mqz'),zp=d.querySelector('.mqzp');z.style.left=MQ.z0*100+'%';z.style.width=MQ.zw*100+'%';const pw=MQ.zw*.3;zp.style.left=(MQ.z0+MQ.zw/2-pw/2)*100+'%';zp.style.width=pw*100+'%';
 d.querySelector('.mqh').innerHTML=Array.from({length:MQ.hits},(_,j)=>`<i class="mqi ${j<MQ.got?'ok':''}"></i>`).join('')+(MQ.miss?` <span>실수 ${MQ.miss}/2</span>`:'')}
function mqHit(){if(!MQ)return;const p=MQ.p,c=MQ.z0+MQ.zw/2,inZ=p>=MQ.z0&&p<=MQ.z0+MQ.zw,perf=Math.abs(p-c)<=MQ.zw*.15,g=$('#mqov .mqg');
 if(inZ){MQ.got++;MQ.perf=(MQ.perf||0)+(perf?1:0);try{SFX.play(perf?'crit':'hit')}catch(e){}g.classList.remove('bad');g.classList.add(perf?'perf':'good');setTimeout(()=>g&&g.classList.remove('good','perf'),180);if(perf){const pf=$('#mqov .mqpf');if(pf){pf.classList.remove('on');void pf.offsetWidth;pf.classList.add('on')}}
  if(MQ.got>=MQ.hits)return mqEnd(false);MQ.zw=Math.max(.08,MQ.zw*.85);MQ.z0=.1+Math.random()*(.8-MQ.zw);MQ.sp*=1.12}
 else{MQ.miss++;try{SFX.play('miss')}catch(e){}g.classList.add('bad');setTimeout(()=>g&&g.classList.remove('bad'),220);if(MQ.miss>=2){toast('광석이 부서져 버렸어요… 다음 광맥을 노려 봐요');const o=MQ.o;o.done=1;o.dt=Date.now();save();return mqEnd(true,true)}}
 mqDraw()}
function mqEnd(cancel,broke){const q=MQ;MQ=null;const d=$('#mqov');if(d)d.remove();if(!q||(cancel&&!broke))return;if(broke){render();return}
 const o=q.o;o.done=1;o.dt=Date.now();const got=[];const bonus=(q.perf||0)>=q.hits?2:(q.perf||0)>0?1:0;const add=(k,n)=>{S.res[k]=(S.res[k]||0)+n;got.push(`${RES[k]} +${n}`)};
 if(o.k==='rock'){add('stone',R(1,3)+bonus);if(Math.random()<.5){S.res.iore=(S.res.iore||0)+1;got.push('철광석 +1')}}
 else{add('g_'+o.k,(o.sh?R(3,5):R(1,2))+bonus);if(Math.random()<.3+bonus*.2){S.res.iore=(S.res.iore||0)+1;got.push('철광석 +1')}if(o.sh){const g=R(30,80);S.gold+=g;got.push(`골드 +${g}`)}}
 save();render();toast(`⛏ ${bonus===2?'퍼펙트! ':bonus?'좋아요! ':''}${ORE_N[o.k]} 채굴 · ${got.join(' · ')}`)}
addEventListener('keydown',e=>{if(!MQ)return;if(e.key===' '||e.key==='z'||e.key==='Z'||e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();mqHit()}else if(e.key==='Escape'){e.stopImmediatePropagation();mqEnd(true)}else if(/^Arrow/.test(e.key)){e.preventDefault();e.stopImmediatePropagation()}},true);



/* ===== 제련소 UI ===== */
/* 광석 종류 (2026-12-23 사용자: 구리·금·은광석도 구워서 쓰게). r = 광석(S.res 키), o = 결과(철괴는 S.ore, 나머지는 S.res 키), c = oreing2.png 칸, t = 1개당 시간 */
const SMO=[{r:'iore',o:'ore',n:'철광석',b:'철괴',c:0,t:15000},{r:'copper',o:'cbar',n:'구리광석',b:'구리괴',c:2,t:15000},{r:'g_silver',o:'sbar',n:'은광석',b:'은괴',c:6,t:20000},{r:'g_gold',o:'gbar',n:'금광석',b:'금괴',c:4,t:30000}];
const SM={n:0,k:0},SM_T=15000;
const smS=()=>{S.smelt=S.smelt||{job:null};return S.smelt};
const smO=j=>SMO.find(o=>o.r===(j&&j.k||'iore'))||SMO[0];
const smHave=o=>S.res[o.r]||0,smOut=o=>o.o==='ore'?(S.ore||0):(S.res[o.o]||0);
/* 제련 결과 넣기: 한 종류(j.k·j.n) 또는 한꺼번에(j.list). 받은 내용 글자를 돌려줌 */
function smGive(j){const L=j.list||[{k:j.k||'iore',n:j.n}];return L.map(x=>{const o=smO(x);if(o.o==='ore')S.ore=(S.ore||0)+x.n;else S.res[o.o]=(S.res[o.o]||0)+x.n;return `${o.b} ${x.n}개`}).join(' · ')}
const smI=(c,cl='')=>`<i class="smi ${cl}" style="background-position:${c/7*100}% 0"></i>`;
function openSmelt2(){SM.n=Math.min(SM.n,smHave(SMO[SM.k]||SMO[0]));smR();clearInterval(openSmelt2.iv);openSmelt2.iv=setInterval(()=>{if(!$('#smov'))return clearInterval(openSmelt2.iv);const j=smS().job,t=$('#smtm');if(j&&t){const l=j.t0+j.dur-Date.now();if(l<=0){if(t.textContent!=='완료!')smR();return}t.textContent=fmtT(l)}},250)}
function smR(){const W=1672,H=941,st=uiOv('smov','assets/forge/smelt2.jpg?v=1',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),sm=smS(),j=sm.job,done=j&&Date.now()>=j.t0+j.dur;
 if(!SMO[SM.k])SM.k=0;const O=SMO[SM.k],have=smHave(O),jo=j&&smO(j);if(SM.n>have)SM.n=have;
 let h=`<button class="uix csx" style="${X(1405,132,58,54)}" data-sm="close"></button>`;
 h+=`<div class="uival smv" style="${X(1170,18,120,34)}">${numF(S.gold)}</div><div class="smlab" style="${X(1418,18,100,34)}">${O.b}</div><div class="uival smv" style="${X(1530,18,92,34)}">${numF(smOut(O))}</div>`;
 /* 왼쪽 칸 6개 중 앞 4칸 = 광석 종류. 눌러서 고른다 */
 const CX=[252,380,505],CY=[342,465];
 h+=SMO.map((o,i)=>{const n=smHave(o);return`<button class="smslot smpick ${i===SM.k?'on':''} ${n?'':'zero'}" style="${X(CX[i%3],CY[i/3|0],110,104)}" data-sm="ore" data-v="${i}" title="${o.n} → ${o.b}">${smI(o.c)}<b>${numF(n)}</b><span>${o.n}</span></button>`}).join('');
 /* 결과 칸: 한꺼번에 굽기면 광석마다 칸 하나씩(3×2) */if(j)h+=(j.list||[{k:j.k||'iore',n:j.n}]).map((x,i)=>{const o=smO(x);return`<button class="smslot smout ${done?'done':''}" style="${X(1070+126*(i%3),345+122*(i/3|0),108,100)}" data-sm="claim" title="${o.b}">${smI(o.c+1)}<b>${x.n}</b>${done?'<em>받기</em>':''}</button>`}).join('');
 h+=`<button class="alpm" style="${X(366,610,48,48)}" data-sm="-"></button><input class="alv smq smin" style="${X(415,612,93,42)}" type="text" inputmode="numeric" pattern="[0-9]*" enterkeyhint="done" maxlength="6" value="${SM.n}" aria-label="투입할 광석 수량"><button class="alpm" style="${X(511,610,48,48)}" data-sm="+"></button><div class="smmax" style="${X(562,612,70,42)}">/&nbsp;${numF(have)}</div>`;
 h+=`<div class="alv smtime" id="smtm" style="${X(770,634,155,40)}">${j?(done?'완료!':fmtT(j.t0+j.dur-Date.now())):fmtT(SM.n*O.t)}</div>`;
 if(O.o!=='ore')h+=`<img class="smbar" src="assets/forge/smbar_${O.o[0]}.webp?v=1" alt="" style="${X(548,820,84,64)}">`;
 h+=`<button class="alpm" style="${X(252,828,44,44)}" data-sm="-"></button><input class="alv smq2 smin" style="${X(318,832,80,38)}" type="text" inputmode="numeric" pattern="[0-9]*" enterkeyhint="done" maxlength="6" value="${SM.n}" aria-label="투입할 광석 수량"><button class="alpm" style="${X(410,828,44,44)}" data-sm="+"></button><div class="alv smq2" id="smout2" style="${X(645,832,64,38)}">${SM.n}</div>`;
 h+=`<div class="sminfo" style="${X(912,793,188,32)}">${O.n} 1개 → ${O.b} 1개</div><div class="sminfo" style="${X(1052,836,110,32)}">${fmtT(O.t)}</div>`;
 h+=`<button class="fggo ${!j&&SM.n>0?'':'off'}" style="${X(1190,752,322,128)}" data-sm="go"></button>`;
 h+=`<button class="small small-all ${!j&&SMO.some(o=>smHave(o)>0)?'':'off'}" style="${X(1196,662,310,52)}" data-sm="all">🔥 가진 광석 전부 굽기</button>`;
 st.innerHTML=h;
 /* 숫자 칸을 눌러 직접 입력: 0~보유량으로 맞추고, 두 입력 칸·예상 결과·시간을 함께 갱신 */
 const sync=(n,skip)=>{st.querySelectorAll('.smin').forEach(i=>{if(i!==skip)i.value=n});const o=st.querySelector('#smout2');if(o)o.textContent=n;if(!j){const tm=st.querySelector('#smtm');if(tm)tm.textContent=fmtT(n*O.t);const g=st.querySelector('.fggo');if(g)g.classList.toggle('off',!(n>0))}};
 st.querySelectorAll('.smin').forEach(i=>{i.onfocus=()=>i.select();i.oninput=()=>{const v=i.value.replace(/[^0-9]/g,'');if(v!==i.value)i.value=v;if(v)sync(Math.min(have,+v),i)};const ok=()=>{const v=i.value.trim();if(/^[0-9]+$/.test(v))SM.n=Math.max(0,Math.min(have,+v));sync(SM.n,null)};i.onkeydown=ev=>{ev.stopPropagation();if(ev.key==='Enter'){ev.preventDefault();i.blur()}else if(ev.key==='Escape'){ev.preventDefault();i.value=SM.n;i.blur()}};i.onblur=ok});
 st.onclick=e=>{const t=e.target.closest('[data-sm]');if(!t)return;const a=t.dataset.sm,mul=e.shiftKey?10:1;
  if(a==='close')return $('#smov').remove();
  if(a==='ore'){const k=+t.dataset.v;if(k!==SM.k){SM.k=k;SM.n=0}return smR()}
  if(a==='+'){SM.n=Math.min(have,SM.n+mul);return smR()}if(a==='-'){SM.n=Math.max(0,SM.n-mul);return smR()}
  if(a==='go'){if(j)return toast('제련 중이에요. 끝나면 결과를 받아 주세요');if(SM.n<=0)return toast(have?'투입할 광석 수량을 정해 주세요':`${O.n}이 없어요. 탄광이나 던전에서 모아 오세요`);if(SM.n>have)return smR();S.res[O.r]-=SM.n;sm.job={k:O.r,n:SM.n,t0:Date.now(),dur:SM.n*O.t};SM.n=0;save();render();smR();toast('🔥 제련을 시작했어요!');try{sq2SmeltGo()}catch(_){}return}
  /* 2026-12-25 사용자: 광석 종류마다 따로 굽기 불편 → 가진 광석 전부 한 번에(시간은 모두 더함, 받을 때 한꺼번에) */
  if(a==='all'){if(j)return toast('제련 중이에요. 끝나면 결과를 받아 주세요');const L=SMO.filter(o=>smHave(o)>0).map(o=>({k:o.r,n:smHave(o)}));if(!L.length)return toast('구울 광석이 없어요. 탄광이나 던전에서 모아 오세요');
   for(const x of L)S.res[x.k]-=x.n;sm.job={k:L[0].k,n:L.reduce((a,x)=>a+x.n,0),list:L,t0:Date.now(),dur:L.reduce((a,x)=>a+x.n*smO(x).t,0)};SM.n=0;save();render();smR();toast(`🔥 광석 ${L.length}종을 한 번에 굽기 시작했어요!`);try{sq2SmeltGo()}catch(_){}return}
  if(a==='claim'){if(!j)return;if(!done)return toast('아직 제련 중이에요');const tx=smGive(j);sm.job=null;save();render();smR();try{SFX.play('coin')}catch(e){}return toast(`${tx}를 받았어요!`)}}}
