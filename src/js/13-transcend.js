/* ===== 초월: 3~5성 중복 획득 → 초월석 → 최대 5회 (1회당 능력치 +10% · 단계별 해금) ===== */
const TR_MAX=5,TRU=[null,{n:'초월 1',d:'모든 능력치 +10%'},{n:'초월 2',d:'능력치 +20% · 【선제의 기운】 전투 시작 시 궁극기 게이지 20%'},{n:'초월 3',d:'능력치 +30% · 【궁극기 강화】 궁극기 피해 +25%'},{n:'초월 4',d:'능력치 +40% · 【날카로운 감각】 치명타 확률 +8%'},{n:'초월 5',d:'능력치 +50% · 【궁극기 각성】 궁극기 사용 후 게이지 30% 회복 · 이름에 금빛 테두리'}];
const trMax=m=>Math.min(5,GSTAR[m.gr||(UNIQ[m.uq]||{}).gr||'L']||3),trStars=(t,mx)=>Array.from({length:mx},(_,i)=>`<i class="ts ${i<t?(i<2?'sv':'gd'):'em'}">✦</i>`).join(''),trOK=m=>m&&m.uq&&['R','E','L'].includes(m.gr||(UNIQ[m.uq]||{}).gr||'L');
function trRoom(k){const m=S.roster.find(r=>r.uq===k);return !!m&&trOK(m)&&(m.tr||0)+((S.trs||{})[k]||0)<trMax(m)}
function dupFold(){const seen={},gone=[];for(const m of S.roster){if(!m.uq||!trOK(m))continue;const o=seen[m.uq];if(!o){seen[m.uq]=m;continue}const keep=(o.lv>=m.lv?o:m),drop=keep===o?m:o;seen[m.uq]=keep;if(drop.gup&&!keep.gup){keep.gup=drop.gup;keep.gr=drop.gup} /* 등급 상승은 중복으로 합쳐져도 유지 */gone.push(drop)}
 if(!gone.length)return[];S.trs=S.trs||{};for(const d of gone){S.trs[d.uq]=(S.trs[d.uq]||0)+1;S.roster=S.roster.filter(r=>r!==d);S.party=S.party.filter(id=>id!==d.id)}return gone}
function trDo(v){const m=byId(+v);if(!m||!trOK(m))return;S.trs=S.trs||{};const t=m.tr||0;if(t>=trMax(m)||(S.trs[m.uq]||0)<1)return;S.trs[m.uq]--;const old=stats(m).hp;m.tr=t+1;m.hp=Math.min(stats(m).hp,m.hp+(stats(m).hp-old));save();trFx(m);};
function trFx(m){const q=UNIQ[m.uq]||{},d=document.createElement('div');d.id='trfx';d.innerHTML=`<div class="trr"></div><canvas class="trc2" width="256" height="256"></canvas><img src="assets/u/${uqK(m)}_full.png${FV[uqK(m)]||''}" alt=""><div class="trt"><small>초월 성공!</small><b>${esc(m.name)}</b><span>${trStars(m.tr,trMax(m))}</span><p>${TRU[m.tr].d}${typeof TR2!=='undefined'&&TR2[m.uq]&&m.tr>=2?`<br>고유 특성 【${TR2[m.uq].n}】 ${m.tr===2?'개방':'강화'} — ${TR2[m.uq].d(tr2k(m))}`:''}</p></div><div class="tap">화면을 누르면 닫혀요</div>`;document.body.append(d);{const cv=d.querySelector('.trc2'),x=cv.getContext('2d'),im=GIMG('assets/fx/trans.jpg?v=1'),t0=performance.now();const f=()=>{if(!d.isConnected)return;const e=performance.now()-t0,fi=Math.min(23,Math.floor(e/95));x.clearRect(0,0,256,256);if(im.complete&&im.naturalWidth)x.drawImage(im,fi*256,0,256,256,0,0,256,256);if(fi<23)requestAnimationFrame(f)};f()}try{SFX.play('fanfare');setTimeout(()=>SFX.play('drop5'),400)}catch(e){}d.onclick=()=>{d.remove();TRNEW=1;trUI(m.id)}}
const TRS=[null,'모든 능력치 +10%','능력치 +20% · 시작 궁극기 게이지 20%','능력치 +30% · 궁극기 피해 +25%','능력치 +40% · 치명타 확률 +8%','능력치 +50% · 궁극기 후 게이지 30% 회복'];const TRP=[[50.2,23.6],[61.3,38.3],[56.9,58.2],[42.7,58.2],[38.5,38.2]];let TRSEL=null,TRNEW=0;
function trList(){return S.roster.filter(trOK).sort((a,b)=>{const ga=((S.trs||{})[a.uq]||0)>0&&(a.tr||0)<trMax(a),gb=((S.trs||{})[b.uq]||0)>0&&(b.tr||0)<trMax(b);return (gb-ga)||(GSTAR[b.gr||(UNIQ[b.uq]||{}).gr]-GSTAR[a.gr||(UNIQ[a.uq]||{}).gr])||((b.lv||0)-(a.lv||0))})}
function trUI(id){const L=trList();document.getElementById('trui')?.remove();if(!L.length){toast('초월할 수 있는 3~5성 영웅이 없어요');return}
 let i=L.findIndex(m=>m.id===+id);if(i<0)i=0;const m=L[i];TRSEL=m.id;const t=m.tr||0,mx=trMax(m),hv=(S.trs||{})[m.uq]||0,q=UNIQ[m.uq]||{};
 const P=TRP.map(([x,y])=>[x,y*9/16]);let ln='';for(let k=0;k<5;k++){const a=P[k],b=P[(k+1)%5];const on=k+1<t||(k===4&&t>=5);if(on)ln+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#ffd86a" stroke-width=".45" stroke-linecap="round" filter="url(#trg)"/>`}
 let st='';TRP.forEach(([x,y],k)=>{const cls=k<t?(k<2?'st1':'st2'):'st0',c=k>=mx?'x':k>=t?'e':'';st+=`<img class="a st ${c} ${TRNEW&&k===t-1?'new':''}" src="assets/tr/${cls}.png?v=2" style="left:${x}%;top:${y}%" alt="">`+(k>=mx?`<img class="a lk" src="assets/tr/lock.png?v=1" style="left:${x}%;top:${y}%" alt="">`:'')});
 let rw='';for(let k=1;k<=5;k++){const y=23.86+(k-1)*7.86,ok=k<=t,cap=k>mx;rw+=`${ok?'':`<i class="a rd" style="top:${y}%"></i><img class="a rk" src="assets/tr/lock.png?v=1" style="top:${y}%${cap?';opacity:.45':''}" alt="">`}<div class="a rt ${ok?'':cap?'cap':'dim'}" style="top:${y}%"><b>${TRU[k].n}${cap?' · 태생 한계':''}${k===2&&typeof TR2!=='undefined'&&TR2[m.uq]?` 【${TR2[m.uq].n}】`:''}</b>${TRS[k]}</div>`}
 const can=t<mx&&hv>0,lab=t>=mx?'초월 완료':hv<1?'초월석이 부족해요':'초월하기 · 초월석 1';
 const d=document.createElement('div');d.id='trui';d.innerHTML=`<div class="tb">
 <div class="a ttl">✦ 별 의 초 월 ✦</div>
 <div class="a cir"><img src="assets/u/${uqK(m)}_full.png${FV[uqK(m)]||''}" alt=""></div>
 <div class="a hn"><b>${esc(m.name)}</b><small>태생 ★${mx} · Lv.${m.lv} · ${i+1}/${L.length}</small></div>
 <button class="a ar" style="left:4.2%" data-act="trui" data-v="${L[(i-1+L.length)%L.length].id}" ${L.length<2?'disabled':''} aria-label="이전 영웅">◀</button>
 <button class="a ar" style="left:26.6%" data-act="trui" data-v="${L[(i+1)%L.length].id}" ${L.length<2?'disabled':''} aria-label="다음 영웅">▶</button>
 <svg viewBox="0 0 100 56.25" preserveAspectRatio="none"><defs><filter id="trg"><feGaussianBlur stdDeviation=".35" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${ln}</svg>
 ${st}<div class="a mid"><b>${t} / ${mx}</b><small>${t>=mx?'모든 별이 빛나요!':'별을 밝혀 힘을 깨워요'}</small></div>
 ${rw}<div class="a sn">초월석<b>${hv}</b>개</div>
 <button class="a bt" data-act="trans" data-v="${m.id}" ${can?'':'disabled'}><span>${lab}</span></button>
 <button class="a cx" data-act="truix" aria-label="닫기"><img src="assets/tr/x.png?v=2" alt=""></button>
 <div class="a tip">냐옹~ 같은 영웅을 또 만나면 「초월석」이 돼. 태생 ★만큼 별을 밝힐 수 있어!</div></div>`;document.body.append(d);TRNEW=0}
function openTrans(){trUI(TRSEL)}
function openTransOld(){const L=S.roster.filter(trOK).sort((a,b)=>((S.trs||{})[b.uq]||0)-((S.trs||{})[a.uq]||0));
 modal(`<div class="mhead"><h2>✦ 별냥이의 초월</h2><button data-act="close">닫기</button></div><p class="dim">냐옹~ 같은 영웅의 인연(초월석)을 별빛으로 엮어 줄게. 태생 ★만큼 초월할 수 있어!</p><div class="cards">${L.length?L.map(m=>{const t=m.tr||0,mx=trMax(m),hv=(S.trs||{})[m.uq]||0;return`<button class="mc" data-act="trm" data-v="${m.id}" style="text-align:left${hv>0&&t<mx?';box-shadow:0 0 0 2px #ffd86a':''}"><b>${esc(m.name)} ${trStars(t,mx)}</b><small>초월 ${t}/${mx} · 초월석 ${hv}${hv>0&&t<mx?' · <b style="color:#ffd86a">초월 가능!</b>':''}</small></button>`}).join(''):'<p class="dim">초월할 수 있는 3~5성 영웅이 없어요.</p>'}</div>`,'wide')}
function trCard(m){if(!trOK(m))return'';const t=m.tr||0,mx=trMax(m),have=(S.trs||{})[m.uq]||0;return`<div class="mc trc"><b>초월 ${trStars(t,mx)} ${t}/${mx}</b><small>같은 영웅을 또 얻으면 「초월석」이 돼요. 태생 ★${mx} 영웅은 ${mx}단계까지 초월할 수 있어요. 보유 초월석 <b>${have}</b>개</small>${TRU.slice(1,mx+1).map((u,i)=>`<small class="${i<t?'trok':'dim'}">${i<t?'✓':'·'} ${u.n} — ${u.d}</small>`).join('')}${typeof TR2!=='undefined'&&TR2[m.uq]?`<small class="${t>=2?'trok':'dim'}">★ 고유 특성 【${TR2[m.uq].n}】 — ${TR2[m.uq].d(t>=2?tr2k(m):.6)}${t>=2?` (세기 ${Math.round(tr2k(m)*100)}%)`:' (2초월부터 · 최대 초월에서 100%)'}</small>`:''}<button class="pri" data-act="trans" data-v="${m.id}" ${t>=mx||have<1?'disabled':''}>${t>=mx?'초월 완료':`초월하기 (초월석 1개)`}</button></div>`}

/* ---------- 입력 ---------- */
const ACT={dleadmin:()=>{S.opt=S.opt||{};S.opt.dlMin=!S.opt.dlMin;save();render()},trui:v=>trUI(v),truix:()=>{document.getElementById('trui')?.remove();render()},trlist:()=>openTrans(),trans:v=>trDo(v),trm:v=>{document.querySelectorAll('.uiov').forEach(e=>e.remove());try{closeModal()}catch(e){}trUI(v)},trmOld:v=>{const m=byId(+v);if(!m)return;document.querySelectorAll('.uiov').forEach(e=>e.remove());modal(`<div class="mhead"><h2>${esc(m.name)} · 초월</h2><button data-act="${SCREEN==='village'&&T2.pan==='ghq2'?'trlist':'mdet'}" data-v="${m.id}">돌아가기</button></div><div class="cards">${trCard(m)}</div>`)},
 eqback:()=>EQBACK.startsWith('mdet:')?P.mdet(+EQBACK.slice(5)):P[EQBACK](),
 open:v=>P[v](),place:v=>openPlace(v),close:closeModal,
 tp:v=>{const id=+v,i=S.party.indexOf(id);if(i>=0)S.party.splice(i,1);else if(S.party.length>=4)return toast('출전은 최대 4명이에요');else S.party.push(id);save();P.inn();render()},
 adv:v=>advModal(byId(+v)),
 doadv:v=>{const [id,j]=v.split('|'),m=byId(+id);if(!m||!canAdv(m)||JOBS[j].from!==m.job)return;const r=advReq(m);S.gold-=r.gold;S.marks-=r.mark;m.job=j;m.hp=stats(m).hp;save();render();P.mdet(m.id);if(JOBS[j].aw)awakenModal(m,j);else toast(`${m.name}이(가) ${JOBS[j].n}(으)로 전직했어요!`)},
 rest:()=>{const sc=snackCost();if(S.gold<sc)return toast(`야식값 ${sc}골드가 부족해요`);const sl=$('#slpov');if(sl)sl.remove();S.gold-=sc;S.roster.forEach(m=>{m.fat=0;m.inj=0;m.rest=0;const mx=stats(m).hp;m.hp=m.hp<=0?Math.round(mx*.3):mx});endDay('rest');render();nightModal('rest',0)},
 dpot:v=>pPot(v),
 brew:v=>{const o=POT[v];if(!o||!canPay(o))return;pay(o);S.pots[v]=(S.pots[v]||0)+1;save();render();P.alchemy();toast(`${o.n}을(를) 만들었어요!`)},
 elix:v=>{const m=byId(+v);if(!m||!canPay(ELIX)||(m.elix||0)>=5)return;pay(ELIX);const old=stats(m).hp;m.elix=(m.elix||0)+1;m.hp=Math.min(stats(m).hp,m.hp+(stats(m).hp-old));save();render();P.alchemy();toast(`${m.name}이(가) 단련의 비약을 마셨어요! (${m.elix}/5)`)},
 cureq:v=>{const m=byId(+v);const k=m&&(m.qk||[]).find(q=>QK[q].g===0);if(!k||!canPay(CURE))return;pay(CURE);m.qk=m.qk.filter(q=>q!==k);m.hp=Math.min(m.hp,stats(m).hp);save();render();P.alchemy();toast(`${m.name}의 '${QK[k].n}' 기벽이 사라졌어요`)},
 rescout:()=>{const v=S.lastScout,m0=S.scout;if(!m0||!v||fl('tavern')<3)return;const [k]=v.split(':'),o=SCOUT[k],half=Math.round(o.gold/2);if(S.gold<half)return;S.scout=null;S.gold+=o.gold-half;S.food.p+=o.pot;ACT.scout(v)},
 scout:v=>{S.lastScout=v;const [k,b]=v.split(':');const m=doScout(k,b);if(!m)return;render();P.tavern();toast(m.uq?`${GRADE[m.gr].n} 용병 ${m.name}이(가) 주점에 나타났어요!`:`브루노: ${m.name}을(를) 데려왔어. ${JOBS[m.job].n} Lv.${m.lv}이야.`)},
 sign:()=>{const m=S.scout;if(!m||S.roster.length>=capOf())return;S.roster.push(m);S.scout=null;if(S.party.length<4)S.party.push(m.id);save();setTimeout(()=>toast('💾 자동 저장했어요'),400);render();P.tavern();if(m.uq)showAcquire(m);toast(`${m.name}와(과) 계약했어요!`)},
 dismiss:()=>{const m=S.scout;if(!m)return;S.scout=null;save();render();P.tavern();toast(`${m.name}을(를) 돌려보냈어요`)},
 hire:v=>{const m=S.tavern[+v];if(!m||S.gold<m.cost||S.roster.length>=capOf())return;S.gold-=m.cost;delete m.cost;S.roster.push(m);S.tavern.splice(+v,1);if(S.party.length<4)S.party.push(m.id);save();render();P.tavern();if(m.uq)showAcquire(m);toast(`${m.name}을(를) 고용했어요`)},
 fire:v=>{const id=+v;if(S.roster.length<=1)return;S.roster=S.roster.filter(m=>m.id!==id);S.party=S.party.filter(x=>x!==id);save();render();P.tavern()},
 heal:()=>{const c=clinicCost();if(S.gold<c)return;S.gold-=c;S.roster.forEach(m=>{if(m.hp<=0&&fl('clinic')<5)m.rest=1;m.inj=0;if(fl('clinic')>=3)m.fat=0;m.hp=stats(m).hp});save();render();P.clinic();toast('모두 회복했어요')},
 forge:v=>{const lv=S.forge[v],g=forgeCost(lv),o=lv+1;if(lv>=10||S.gold<g||S.ore<o)return;S.gold-=g;S.ore-=o;S.forge[v]++;save();render();P.forge();toast(`${v==='w'?'무기':'방어구'} +${S.forge[v]} 강화 성공`)},
 farmgo:startFarm,farmquick:()=>{closeModal();fQuick()},
 gexit:()=>leaveGuild(),
 rexit:()=>leaveRoom(),
 vz:()=>{if(SCREEN==='village')tTalk();else if(SCREEN==='room')rTalk(rFacing());else if(SCREEN==='guild'&&G){for(const [a,b] of [[0,-1],[G.face,0],[-G.face,0],[0,1]]){const o=gAt(G.x+a,G.y+b);if(o)return gInteract(o)}}},
 ftab:v=>P.forge(v),
 fsel:v=>{if(v[0]==='r')FS.r=+v.slice(1);else FS.l=+v.slice(1);P.forge()},
 craft:()=>{const rc=RECIPE[FS.r],l=FS.l,cost=craftCost(l);if(rcLock(rc)||S.items.length>=storeCap())return;if(S.gold<cost||!Object.entries(rc.need).every(([k,n])=>(S.mats[mkey(k,l)]||0)>=n))return;
  for(const [k,n] of Object.entries(rc.need))S.mats[mkey(k,l)]-=n;S.gold-=cost;const it=rollItem(rc,l);S.items.push(it);save();render();P.forge();
  modal(`<div class="mhead"><h2>제작 완료!</h2><button data-act="open" data-v="forge">대장간으로</button></div><div class="mc">${itName(it)}<small>${SLOTN[it.slot]}${it.wt!=null?'':' · 장비 Lv'+it.lv}${reqTx(it)} · ${it.cls.length>2?'모든 직업':it.cls.map(c=>CL[c].n).join('/')+' 전용'}</small><small>${itStat(it)}</small></div><p class="dim">여관이나 용병단에서 장비 버튼을 눌러 착용하세요.</p>`)},
 enh:v=>{const it=itemById(+v);if(!it||(it.en||0)>=5)return;const c=enCost(it);if(S.gold<c)return;S.gold-=c;if(Math.random()<EN_RATE[it.en||0]){it.en=(it.en||0)+1;toast(`강화 성공! ${it.name} +${it.en}`)}else toast('강화 실패… 골드만 사라졌어요');save();render();P.forge('bag')},
 scrap:v=>{const it=itemById(+v);if(!it||ownerOf(it)||it.lock)return;S.items=S.items.filter(i=>i!==it);const rc=RECIPE.find(r=>r.id===it.rc),k=Object.keys(rc.need)[0],l=Math.min(10,itLv(it));S.mats[mkey(k,l)]=(S.mats[mkey(k,l)]||0)+1;save();P.forge('bag');toast(`분해해서 ${MAT[k]} Lv${l} 1개를 얻었어요`)},
 eqm:v=>P.eq(+v),
 doeq:v=>{const [mid,iid]=v.split('|').map(Number),m=byId(mid),it=itemById(iid);if(!m||!it||ownerOf(it)||canWear(m,it))return;const old=stats(m).hp;m.eq[it.slot]=it.id;m.hp=Math.min(stats(m).hp,m.hp+Math.max(0,stats(m).hp-old));save();render();P.eq(mid)},
 uneq:v=>{const [mid,sl]=v.split('|'),m=byId(+mid);if(!m)return;delete m.eq[sl];m.hp=Math.min(m.hp,stats(m).hp);save();render();P.eq(+mid)},
 mtax:()=>openTax(),
 tax:()=>{if(S.mtax&&S.mtax.on)return openTax();const wk=Math.ceil(S.day/7),p=taxOf(wk);if(S.taxWeek===wk||S.gold<p)return;S.gold-=p;S.taxWeek=wk;S.spirits=(S.spirits||0)+1;S.mongs=(S.mongs||0)+1;if(G)gMongs();save();render();P.guild();toast('도야: 세금 수령 완료. 몽 한 마리, 본부에 정식 등록이다.')},
 mimic:v=>{const m=byId(+v),top=Math.max(...S.roster.map(r=>r.lv));if(!m||!(S.spirits>0)||m.lv>=top)return;S.spirits--;SFX.play('lvup');m.lv=top;m.xp=0;m.hp=stats(m).hp;save();render();P.guild();toast(`몽이 ${m.name}을(를) 흉내 내며 힘을 나눠 줬어요! Lv.${top}`)},
 crop:v=>{if(!F)return;const p=F.plots[+v];if(p.s==='ripe'){SFX.play('pop');F.got[p.k]++;p.s=0;rFarm()}},
 dungeon:v=>startDungeon(+v),
 mv:()=>{},
 ret:()=>{if(D&&!B){dSync();retreat()}},
 t2out:()=>t2Leave(),tomine:()=>{closeModal();t2Enter('mine');toast('🚇 덜컹덜컹… 탄광역에 도착했어요')},dat:()=>pAttack(),dwait:()=>pWait(),dtab:()=>pSwitch(),dsk:v=>pSkill(+v),
 cmd:v=>{const u=B&&B.waiting;if(!u)return;if(v==='def'){u.defending=true;log(`${u.name} 방어 태세`);return endAct()}
  if(v==='atk'||SK[v].tg==='e'){if(v!=='atk'&&u.cd[v]>0)return;B.sel=v;return rBattle()}
  if(u.cd[v]>0)return;useSkill(u,v,null)},
 tgt:v=>{const u=B&&B.waiting,t=B&&B.e.find(x=>x.id===v);if(!u||!t||t.hp<=0)return;B.sel==='atk'?basic(u,t):useSkill(u,B.sel,t)},
 auto:()=>{SET.auto=!SET.auto;if(B&&SET.auto&&B.waiting){const u=B.waiting;B.waiting=null;allyAI(u)}else rBattle()},
 fast:()=>{SET.fast=!SET.fast;rBattle()},
 bdone:()=>{const cb=B.cb,w=B.res.win;B=null;rBattle();rTop();cb(w)},
 reset:()=>modal(`<div class="mhead"><h2>처음부터 시작할까요?</h2><button data-act="close">닫기</button></div><p>모든 용병과 진행 상황이 사라져요.</p><button class="pri" data-act="reset2">네, 새로 시작</button>`),
 reset2:()=>{newGame();S=migrate(S);syncBLD();D=null;B=null;F&&clearInterval(F.iv);F=null;SCREEN='village';save();closeModal();
  /* 새로 시작하면 EP.0이 바로 시작되게: 지난 판의 튜토리얼 상태를 비우고(EP0.gen으로 이전 튜토리얼 흐름은 멈춤) 장면·화살표·워치 말풍선도 정리 */
  EP0.gen=(EP0.gen||0)+1;EP0.run=0;EP0.tut=0;EP0.ev={};CUT.arrow=null;try{cutEnd();epClear()}catch(e){}document.body.classList.remove('tut-joy');['cutdlg','cutwatch','cutsys','cutstart','cutcg','cutfade'].forEach(i=>{const d=$('#'+i);d&&d.remove()});
  rBattle();render()}};
/* ===== 확장 ② 시간대 · 길드 명성/기록/업적 · 저장 · 용병단 · 가방 ===== */
const PHN={morning:'아침',forenoon:'오전',afternoon:'오후',evening:'저녁',night:'밤'};
const isDusk=()=>['afternoon','evening','night'].includes(S.phase);
const PH_TIP={morning:'아침이에요. 농장에서 작물을 거두세요. 바로 던전으로 가도 돼요.',forenoon:'오전이에요. 용병단을 편성하고 장비를 챙긴 뒤 던전으로 떠나세요.',
 afternoon:'오후예요. 던전에서 골드와 경험치를 모으세요.',evening:'저녁이에요. 시설을 둘러보고 야식을 먹거나 하루를 마치세요.',night:'밤이에요.'};
const GLV=[0,40,120,280,520,900,1400,2100,3000];
const capOf=()=>Infinity; // 길드 정원 무제한
function addFame(n){if(!S.guild||!n)return;S.guild.fame+=n;let up=false;while(S.guild.lv<GLV.length&&S.guild.fame>=GLV[S.guild.lv]){S.guild.lv++;up=true}if(up)setTimeout(()=>toast(`길드 레벨 ${S.guild.lv}! 길드 본부를 더 높이 올릴 수 있어요`),300)}
const ZONES=[{id:'forest',n:'초록 숲 미궁',a:1,b:5},{id:'cave',n:'이끼 동굴',a:6,b:10},{id:'deep',n:'심연 동굴',a:11,b:999}];
const zoneOf=f=>ZONES.find(z=>f>=z.a&&f<=z.b);
function floorHook(){const z=zoneOf(D.floor),R_=S.rec;
 if(!R_.zones.includes(z.id)){R_.zones.push(z.id);addFame(10);setTimeout(()=>toast(`새 던전 발견: ${z.n}`),400)}
 if(D.floor>(S.best||0))addFame(2);R_.deep=Math.max(R_.deep||0,D.floor)}
const ACH=[
 {id:'boss1',n:'첫 수호자',d:'수호자를 처음 쓰러뜨리기',ok:()=>S.rec.bossKills>=1,fame:20,gold:100},
 {id:'d10',n:'이끼 동굴의 끝',d:'지하 10층 도달',ok:()=>(S.best||0)>=10,fame:30,gold:200},
 {id:'d15',n:'심연을 엿보다',d:'지하 15층 도달',ok:()=>(S.best||0)>=15,fame:60,gold:400},
 {id:'k100',n:'백전노장',d:'몬스터 100마리 처치',ok:()=>S.rec.kills>=100,fame:25,gold:150},
 {id:'k500',n:'괴물 사냥꾼',d:'몬스터 500마리 처치',ok:()=>S.rec.kills>=500,fame:60,gold:400},
 {id:'r6',n:'북적이는 길드',d:'용병 6명 보유',ok:()=>S.roster.length>=6,fame:15,gold:80},
 {id:'hero',n:'영웅의 계약',d:'영웅 등급 이상 용병 보유',ok:()=>S.roster.some(m=>m.gr==='E'||m.gr==='L'),fame:20,gold:0},
 {id:'leg',n:'전설과 함께',d:'전설 용병 보유',ok:()=>S.roster.some(m=>m.gr==='L'),fame:50,gold:0},
 {id:'craft',n:'첫 작품',d:'장비를 처음 제작하기',ok:()=>S.items.length>0,fame:10,gold:50},
 {id:'epic',n:'빛나는 장비',d:'영웅 등급 이상 장비 보유',ok:()=>S.items.some(i=>i.rar>=3),fame:20,gold:100},
 {id:'lv20',n:'숙련된 용병',d:'용병 1명을 Lv.20까지 키우기',ok:()=>S.roster.some(m=>m.lv>=20),fame:25,gold:150},
 {id:'g1000',n:'두둑한 금고',d:'골드 1,000 모으기',ok:()=>S.gold>=1000,fame:10,gold:0},
 {id:'day30',n:'한 달의 기록',d:'30일차 맞이하기',ok:()=>S.day>=30,fame:20,gold:200}];
function achCheck(){if(!S||!S.ach||!S.rec)return;for(const a of ACH)if(!S.ach.includes(a.id)&&a.ok()){S.ach.push(a.id);S.gold+=a.gold;addFame(a.fame);setTimeout(()=>toast(`업적 달성: ${a.n}${a.gold?` · 골드 +${a.gold}`:''}`),200)}}
/* 저장: 버전 · 마이그레이션 · 하루 단위 백업 */
function validSave(s){return!!(s&&Array.isArray(s.roster)&&s.forge&&typeof s.day==='number')}
function migrate(s){
 s.items=s.items||[];s.items.forEach(wpnFix);(s.fcraft||[]).forEach(x=>{if(x&&x.it)wpnFix(x.it)});s.mats=s.mats||{};for(const k of Object.keys(s.mats))if(k.startsWith('undefined:')){/* 예전에 이름 없이 저장된 부산물을 세 종류로 고르게 되돌려요 */const l=k.slice(10),n=+s.mats[k]||0;delete s.mats[k];['metal','hide','ess'].forEach((t,i)=>{const c=Math.floor((n+2-i)/3);if(c>0)s.mats[t+':'+l]=(s.mats[t+':'+l]||0)+c})}s.herbs=s.herbs||{r:0,b:0,g:0};s.pots=s.pots||{heal:0,rage:0,revive:0};s.tavern=[];
 s.guild=s.guild||{lv:1,fame:0};s.rec=s.rec||{runs:0,kills:0,bossKills:0,deep:s.best||0,zones:[]};s.ach=s.ach||[];
 if(!PHN[s.phase])s.phase='morning';
 const fix=m=>{m.eq=m.eq||{};if(m.base==='rog'&&!m.lpc){m.lpc=1;if(m.qk&&Math.random()<.2&&!m.qk.includes('lockpick'))m.qk.push('lockpick')}if(!m.qk)m.qk=m.uq?(UQQK[m.uq]||[]):rollQuirks();if(m.uq&&UNIQ[m.uq]){m.gr=m.gup||UNIQ[m.uq].gr||'L';m.name=UNIQ[m.uq].name;if(m.uq==='bluff'&&m.base!=='rog'){m.base='rog';m.job='spadejack';m.bfx=1}}if(!m.gr)m.gr='N';if(!m.ps)m.ps=rollPers();if(!m.gt)m.gt=rollGT();m.fat=m.fat||0;m.inj=m.inj||0};
 s.roster.forEach(fix);if(s.scout)fix(s.scout);for(const m of s.roster)if(m.bfx){delete m.bfx;for(const sl in m.eq){const it=s.items.find(i=>i.id===m.eq[sl]);if(it&&it.cls&&!it.cls.includes('rog'))delete m.eq[sl]}} /* 블러프 도적 전환: 마법사 전용 장비는 벗겨서 창고로 */s.items.forEach(it=>{it.opt=it.opt||[]});
 if(!s.res)s.res={wood:12,stone:8};s.res=Object.assign({wood:0,stone:0,copper:0,cloth:0,dust:0,wheat:0,carrot:0,dried:0},s.res);
 s.fac=s.fac||{inn:1,tavern:1,forge:1,clinic:1,farm:1,guild:1,alchemy:1};s.pos=s.pos||{};s.opt=s.opt||{tac:true};if(!s.opt.diff)s.opt.diff='normal';s.train=s.train||[];s.brew=s.brew||[];s.dry=s.dry||[];s.chain=s.chain||0;if(s.keys==null)s.keys=1;
 s.ver=SAVE_VER;return s}
const enc=s=>btoa(unescape(encodeURIComponent(s))),dec=s=>decodeURIComponent(escape(atob(s.trim())));
/* 하루 진행 */
function afterRun(alive){const gb=guestLeave();partyM().filter(m=>m.id!==gb).forEach(m=>{m.ran=1;if(!(m.ps==='cheer'&&Math.random()<.5))m.fat=(m.fat||0)+1;if(alive&&m.hp>0&&m.hp<stats(m).hp*.35)m.inj=Math.max(m.inj||0,1)})}
/* 그냥 잠들기 회복 배율: 기본 25% × (1 + 숙소 보너스 + 하루 마치기 +10%) → 숙소 Lv.1이면 27.5% */
const snackCost=()=>S.roster.some(m=>hasQ(m,'thrifty'))?10:20; /* 절약가가 길드에 있으면 야식값 반값 */
const sleepB=()=>1+.05*(fl('inn')-1)+.1,sleepPct=()=>Math.round(25*sleepB()*10)/10;
function endDay(mode){
 const log=[];const fed=true; /* 밤마다 감자·고구마를 자동으로 먹던 것은 삭제(사용자 요청). 그때 받던 회복 +10%는 그대로 */
 const innB=fed?sleepB():sleepB()-.1;let rec=0;
 S.roster.forEach(m=>{const mx=stats(m).hp;
  if(m.hp>0&&m.hp<mx&&mode!=='rest'){const k=.25*innB*(m.ps==='kind'?1.1:1)*(m.ps==='lazy'?1.2:1);m.hp=Math.min(mx,m.hp+Math.round(mx*k));rec++}
  if(mode==='rest'){m.fat=0;m.inj=0}else{if(!m.ran)m.fat=Math.max(0,(m.fat||0)-1-(fl('inn')>=4?1:0));if(m.inj>0)m.inj--}
  m.ran=0;m.rest=0});
 const tl=fl('train');if(tl)for(const id of (S.train||[]).slice()){const m=byId(id);if(!m||S.party.includes(id)){S.train=S.train.filter(x=>x!==id);continue}if(m.lv>=MAX_LV)continue;const g=Math.round(xpNeed(m.lv)*(.12+.04*tl));m.xp+=g;let up=0;while(m.lv<MAX_LV&&m.xp>=xpNeed(m.lv)){m.xp-=xpNeed(m.lv);m.lv++;up++}
  if(m.tf&&tl>=3){m.tb=m.tb||{};if((m.tb[m.tf]||0)<15)m.tb[m.tf]=(m.tb[m.tf]||0)+1}log.push(`${m.name} 훈련: 경험치 +${g}${up?` · 레벨 업! Lv.${m.lv}`:''}${m.tf&&tl>=3?` · ${({hp:'체력',atk:'공격',def:'방어'})[m.tf]} 집중 훈련`:''}`)}
 S.day++;S.phase='morning';S.farmed=false;S.tavern=genTavern();S.evt=null;S.nightLog=log;if(log.some(t=>t.includes('레벨 업')))setTimeout(()=>SFX.play('lvup'),300);save();return rec}
function nightModal(mode,rec){const wk=Math.ceil(S.day/7),left=7-((S.day-1)%7);
 modal(`<div class="mhead"><h2>밤 · ${S.day-1}일차 정산</h2><button data-act="morning">아침 맞이하기</button></div>
 <div class="cards"><div class="mc"><b>용병 회복</b><small>${mode==='rest'?'따끈한 야식을 먹고 푹 자서 모두 회복하고 피로·부상이 사라졌어요.':`쓰러지지 않은 용병 ${rec}명이 체력을 ${sleepPct()}% 회복했어요${fl('inn')>1?` (숙소 Lv.${fl('inn')} 보너스 포함)`:''}. 출전하지 않은 용병은 피로가 풀렸어요.`}</small></div>
 ${(S.nightLog||[]).length?`<div class="mc"><b>밤사이</b>${S.nightLog.map(t=>`<small>${esc(t)}</small>`).join('')}</div>`:''}<div class="mc"><b>용병 상태</b><small>${S.roster.map(m=>`${esc(m.name)} ${condHtml(m)}`).join(' ')}</small></div>
 <div class="mc"><b>길드</b><small>길드 Lv.${S.guild.lv} · 명성 ${S.guild.fame} · 용병 ${S.roster.length}명 (정원 무제한)</small><small>${S.mtax&&S.mtax.on?`세금 납부 ${mtaxDue()?'· 오늘 납부일!':`· 다음 납부일 ${S.mtax.next}일차`}`:`${wk}주차 세금 ${S.taxWeek===wk?'납부 완료':`미납 · 주말까지 ${left}일`}`}</small></div></div>
 <p class="dim">${S.day}일차 아침이 밝았어요. 작물이 다 자랐어요. 오늘의 던전: ${DM().ic} ${DM().n} — ${DM().d}</p>`)}
function qmenuHtml(){return`<div class="qmenu"><button class="qmtog" onclick="this.parentElement.classList.toggle('open')" aria-label="메뉴 열기">☰ 메뉴</button><button data-act="open" data-v="roster">용병단</button><button data-act="open" data-v="bag">가방</button><button data-act="open" data-v="build">건설</button><button data-act="open" data-v="quests">의뢰</button><button data-act="open" data-v="ginfo">길드 기록</button><button data-act="sleep" title="오늘을 마치고 다음 날 아침으로">하루 마치기</button></div>`}
let EQBACK='inn',BAGT='wpn';
const SLOTS=['w','h','a','g','b','k','n','c'];
const itPrice=it=>Math.round((8+itLv(it)*12)*RAR[it.rar].m*(1+.15*(it.opt||[]).length));
const ALLC=['war','arc','rog','mag','hea'];
Object.assign(P,{
 roster(){EQBACK='roster';
  const row=m=>{const j=JOBS[m.job],idx=S.party.indexOf(m.id),ok=canSortie(m);return`<div class="rr ${idx>=0?'on':''}" data-act="mdet" data-v="${m.id}" role="button" tabindex="0">
   <img class="px" src="${mercSpr(m).url}" alt=""><span class="nm"><b>${esc(m.name)}</b><small>${j.n} · Lv.${m.lv}</small></span>${grHtml(m)}${condHtml(m)}
   <small class="${ok?'':'bad'}">${idx>=0?`출전 ${idx+1}번`:ok?'출정 가능':'출정 불가'}</small></div>`};
  modal(`<div class="mhead"><h2>용병단 <small class="dim">${S.roster.length}명 · 출전 ${S.party.length}/4</small></h2><button data-act="close">닫기</button></div>
  <p class="dim">용병을 누르면 능력치·특성·스킬·장비를 볼 수 있어요. 출전 순서 1번이 앞장서요.</p><div class="rlist">${S.roster.map(row).join('')}</div>`,'wide')},
 mdet(id){const m=byId(id);if(!m)return P.roster();EQBACK='mdet:'+id;const idx=S.party.indexOf(m.id),G=GTYPE[m.gt||'bal'],Ps=PERS[m.ps];
  const eqs=SLOTS.map(sl=>{const it=m.eq&&itemById(m.eq[sl]);return`<div class="eqr"><b>${SLOTN[sl]}</b> ${it?`${itName(it)}<small>${itStat(it)}</small>`:'<small class="dim">비어 있음</small>'}</div>`}).join('');
  modal(`<div class="mhead"><h2>${esc(m.name)}</h2><div class="row"><button data-act="tp2" data-v="${m.id}" ${idx>=0?'class="pri"':''} ${idx<0&&!canSortie(m)?'disabled':''}>${idx>=0?`출전 ${idx+1}번 · 빼기`:'출전시키기'}</button><button data-act="eqm" data-v="${m.id}">장비 바꾸기</button><button data-act="open" data-v="roster">목록</button></div></div>
  <div class="cards">${mercCard(m)}<div class="mc"><b>성격 · ${Ps?Ps.n:'-'}</b><small>${Ps?Ps.d:''}</small><b>성장 성향 · ${G.n}</b><small>${G.d} (레벨업 때 체력 ×${G.g[0]} · 공격 ×${G.g[1]} · 방어 ×${G.g[2]} · 속도 ×${G.g[3]})</small>
  <b>컨디션</b><small>${condHtml(m)} ${COND[condOf(m)].d}</small><small>피로 ${m.fat||0} · 연속 출전하면 쌓이고, 쉬는 날 풀려요</small>
  <b>성장</b><small>Lv.${m.lv} / ${MAX_LV} · 다음 레벨까지 ${xpNeed(m.lv)-m.xp} · 경험치 배율 ×${xpMul(m).toFixed(2)}</small>${advOpts(m).length?`<small>${canAdv(m)?'지금 전직할 수 있어요 (여관)':`전직 조건: Lv.${advReq(m).lv}`}</small>`:''}
  <b>장비 7부위</b>${eqs}</div><div class="mc"><b>궁극기 · 남은 포인트 ${spLeft(m)}</b><small class="dim">던전에서 때리거나 맞으면 게이지가 차고, 100%가 되면 쓸 수 있어요. 2레벨마다 포인트 1. Lv.2·4 위력 +12%씩, Lv.3 게이지 충전 +15%, Lv.5 특수 효과.</small>${(()=>{const k=ultOf(m),l=skLv(m,k);return`<div class="eqr">${II('sk_'+k,'big')}<b>${SK[k].n} Lv.${l}</b><small>${SK[k].d}</small><small class="dim">${skInfo(m,k)}${l<5?` · Lv.5: ${skL5(k)}`:''}</small><button data-act="skup" data-v="${m.id}|${k}" ${spLeft(m)<1||l>=5?'disabled':''}>${l>=5?'최대':'강화'}</button></div>`})()}</div>${trCard(m)}</div>`,'wide')},
 ginfo(){const g=S.guild,nx=GLV[g.lv],pv=GLV[g.lv-1]||0,R_=S.rec;
  modal(`<div class="mhead"><h2>길드 기록</h2><div class="row"><button data-act="rank">전투력 랭킹</button><button data-act="close">닫기</button></div></div>
  <div class="cards"><div class="mc"><b>길드 Lv.${g.lv} · 명성 ${g.fame}</b><div class="bar xp"><i style="width:${nx?Math.min(100,(g.fame-pv)/(nx-pv)*100):100}%"></i></div><small>${nx?`다음 레벨까지 명성 ${nx-g.fame}`:'최고 레벨'} · 길드 본부 최대 Lv.${Math.min(5,Math.floor((g.lv+1)/2))} (본부 Lv.n에는 길드 레벨 2n-1 필요)</small><small>명성은 새 던전 발견, 더 깊은 층 도달, 수호자 처치, 의뢰 완료, 업적으로 올라요.</small></div>
  <div class="mc"><b>기록</b><small>${S.day}일차 · ${PHN[S.phase]} · 탐험 ${R_.runs}회 · 처치 ${R_.kills} · 수호자 ${R_.bossKills} · 최고 지하 ${S.best||0}층</small><small>보유 용병 ${S.roster.length}명 · 장비 ${S.items.length}개</small></div>
  <div class="mc"><b>발견한 던전</b>${ZONES.map(z=>R_.zones.includes(z.id)?`<small>✓ ${z.n} (지하 ${z.a}${z.b<999?'–'+z.b:'층 이하'}층)</small>`:`<small class="dim">？ 미발견 던전</small>`).join('')}</div></div>
  <div class="mc"><b>칭호 ${S.title?`· 대표: 「${esc(S.title)}」`:''}</b>${(S.titles||[]).length?`<div class="row">${S.titles.map(t=>`<button data-act="settitle" data-v="${esc(t)}" ${S.title===t?'class="pri"':''}>${esc(t)}</button>`).join('')}</div><small class="dim">누르면 대표 칭호로 달아요. 대표 칭호는 화면 위 길드 이름 옆에 보여요.</small>`:'<small class="dim">아직 없어요. 층을 지키는 수호자를 처음 쓰러뜨리면 칭호를 받아요.</small>'}</div>
  <h2>업적 ${S.ach.length}/${ACH.length}</h2><div class="cards">${ACH.map(a=>{const ok=S.ach.includes(a.id);return`<div class="mc ${ok?'on':''}"><b>${ok?'✓ ':''}${a.n}</b><small>${a.d}</small><small class="dim">보상: 명성 ${a.fame}${a.gold?` · ${a.gold}골드`:''}</small></div>`}).join('')}</div>`,'wide')},
 record(){let bak=null,man=null;try{bak=JSON.parse(localStorage.getItem(KEY+'_bak'))}catch(e){}try{man=JSON.parse(localStorage.getItem(KEY+'_manual'))}catch(e){}
  modal(`<div class="mhead"><h2>저장 · 설정</h2><button data-act="close">닫기</button></div>
  <p class="dim">${window.__TEST?'행동할 때마다 이 기기에만 자동 저장돼요. 테스트 서버는 클라우드 저장이 꺼져 있어 본 서버 세이브와 섞이지 않아요.':'행동할 때마다 이 기기와 클라우드(계정)에 자동 저장돼요. 다른 기기에서 같은 계정으로 로그인하면 이어서 할 수 있어요.'}</p>
  <div class="mc"><b>배경음악 · ${S.opt.bgm===false?'꺼짐':'켜짐'}</b><small>장면마다 다른 곡이 흘러요 (마을·농장·숲·동굴·보스전). N 키로도 켜고 꺼요.</small><label class="vol">음량 <input type="range" min="0" max="100" data-vol="bgmv" value="${Math.round((S.opt.bgmv??1)*100)}"></label><button data-act="bgm">${S.opt.bgm===false?'배경음악 켜기':'배경음악 끄기'}</button></div><div class="mc"><b>효과음 · ${S.opt.mute?'꺼짐':'켜짐'}</b><small>M 키로도 켜고 끌 수 있어요.</small><label class="vol">음량 <input type="range" min="0" max="100" data-vol="sfxv" value="${Math.round((S.opt.sfxv??1)*100)}"></label><button data-act="mute">${S.opt.mute?'효과음 켜기':'효과음 끄기'}</button></div>
  <button data-act="reset">처음부터 다시 시작</button>`)},
 bag(tab){BAGT=tab||BAGT;const T=[['wpn','무기'],['arm','방어구'],['acc','장신구'],['use','소비'],['mat','제작 재료'],['farm','농장 자원'],['relic','던전 유물'],['quest','퀘스트']];
  const card=(o)=>`<div class="mc">${o.wi?wIcon(o.wi,'big'):o.ai?aIcon(o.ai,'big'):o.i?II(o.i,'big'):''}<b style="color:${o.c||'inherit'}">${o.wi?`<span class="wst">${'★'.repeat(o.wi.wst)}</span> `:o.g?`[${o.g}] `:''}${o.n}</b> ${o.q!=null?`<span class="tag">×${o.q}</span>`:''}<small>${o.d}</small>${o.use?`<small>사용: ${o.use}</small>`:''}<small class="dim">획득: ${o.src}${o.cls?` · 착용: ${o.cls}`:''} · ${o.price?`판매가 ${o.price}골드`:'거래 불가'}</small>${o.btn||''}</div>`;
  const eqCards=sl=>{const its=S.items.filter(i=>sl.includes(i.slot)).sort(itSort);return its.length?its.map(it=>{const o=ownerOf(it);ofiOk(it);return card({i:it.rc,wi:it.wt!=null?it:null,ai:ASL[it.slot]!=null?it:null,n:esc(it.name),g:RAR[it.rar].n,c:RAR[it.rar].c,d:`${SLOTN[it.slot]}${it.wt!=null?'':' · 장비 Lv'+it.lv} · ${itStat(it)}`,use:o?`${esc(o.name)} 착용 중`:'용병단에서 장착',src:'대장간 제작',cls:it.cls.length>2?'모든 직업':it.cls.map(c=>CL[c].n).join('/'),price:itPrice(it),btn:o?'':`<div class="row"><button data-act="lock" data-v="${it.id}">${it.lock?'🔒 잠금 해제':'잠그기'}</button><button data-act="sell" data-v="${it.id}" ${it.lock?'disabled title="잠긴 장비는 팔 수 없어요"':''}>판매 · ${itPrice(it)}골드</button></div>`})}).join(''):'<p class="dim">없어요. 대장간에서 만들 수 있어요.</p>'};
  let body='';
  if(BAGT==='wpn')body=eqCards(['w']);if(BAGT==='arm')body=eqCards(['h','a','g','b','k']);if(BAGT==='acc')body=eqCards(['n','c']);
  if(BAGT==='use')body=Object.entries(POT).map(([k,o])=>card({i:'p_'+k,n:o.n,q:S.pots[k]||0,d:o.d,use:'던전에서 아래 물약 버튼 (턴 소비)',src:'마법·잡화점'})).join('');
  if(BAGT==='mat')body=Object.keys(S.mats).filter(k=>S.mats[k]>0).sort().map(k=>{const l=+k.split(':')[1],p=l*4;return card({i:k.split(':')[0],n:matName(k),q:S.mats[k],d:'몬스터 부산물. 레벨이 높을수록 좋은 장비가 나와요.',use:'대장간 장비 제작',src:'던전 몬스터',price:p,btn:`<button data-act="sellm" data-v="${k}">1개 판매 · ${p}골드</button>`})}).join('')
   +Object.keys(HERB).map(k=>card({i:'h_'+k,n:HERB[k],q:S.herbs[k]||0,d:'던전에서 주운 약초',use:'마법·잡화점에서 물약·비약',src:'던전 몬스터·보물상자'})).join('')
   +card({i:'ironore',n:'철광석',q:S.ore,d:'단단한 철광석',use:'대장간 길드 강화',src:'던전',price:15,btn:S.ore>0?`<button data-act="sello">1개 판매 · 15골드</button>`:''})+Object.keys(RES).filter(k=>!['wheat','carrot'].includes(k)).map(k=>card({i:k,n:RES[k],q:S.res[k]||0,d:RESD[k].split('. ')[1]||'',use:RESD[k].split('. ')[1]||'',src:RESD[k].split('. ')[0]})).join('');
  if(BAGT==='farm')body=card({i:'wheat',n:'밀',q:S.res.wheat,d:'농장에서 거둔 밀',use:'식당 요리(파이·빵·만찬)',src:'농장 수확·상점'})+card({i:'carrot',n:'당근',q:S.res.carrot,d:'아삭한 당근',use:'식당 요리(수프·빵·만찬)',src:'농장 수확'})+card({i:'potato',n:'감자',q:S.food.p,d:'농장에서 거둔 감자',use:'요리 · 연금술사 소환 · 의뢰 납품',src:'농장 수확'})+card({i:'sweet',n:'고구마',q:S.food.s,d:'달콤한 고구마',use:'요리 · 의뢰 납품',src:'농장 수확'});
  if(BAGT==='relic')body=card({i:'key',n:'보물상자 열쇠',q:S.keys||0,d:'던전 보물상자를 여는 열쇠. 한 번 쓰면 사라져요',use:'던전 보물상자 열기',src:'몬스터(드물게)·정예(30%)·수호자(확정)·상점'})+card({n:'수호자의 증표',q:S.marks,d:'층을 지키는 수호자를 쓰러뜨린 증거',use:'2차 전직 조건',src:'수호자 처치'});
  if(BAGT==='quest'){const L=(S.qb&&S.qb.day===S.day?S.qb.list:[]).filter(q=>q.acc);body=L.map(q=>card({n:'의뢰서 · '+QOf(q).n(q),q:1,d:`보상 ${q.rw}골드 · 명성 ${5*q.stars}`,use:q.done?'완료!':'게시판에서 보고',src:'의뢰 게시판'})).join('')+(S.chain&&S.chain<CHAIN.length?card({n:'탐험가의 부탁',q:1,d:CHAIN[S.chain].n,use:'게시판의 연속 의뢰',src:'의뢰 게시판'}):'')||'<p class="dim">받은 의뢰가 없어요. 광장 의뢰 게시판에서 수주하세요.</p>'}
  modal(`<div class="mhead"><h2>가방 <small class="dim">골드 ${S.gold}</small></h2><button data-act="close">닫기</button></div><div class="row">${T.map(([k,n])=>`<button data-act="bagt" data-v="${k}" ${BAGT===k?'class="pri"':''}>${n}</button>`).join('')}</div><div class="cards">${body||'<p class="dim">비어 있어요.</p>'}</div>`,'wide')}
});
Object.assign(ACT,{
 sleep:()=>openSleep(),  sleep2:()=>{const sl=$('#slpov');if(sl)sl.remove();const r=endDay();render();nightModal('free',r)},
 morning:()=>{closeModal();showEvent()},
 mdet:v=>P.mdet(+v),
 tp2:v=>{const id=+v,i=S.party.indexOf(id);if(i>=0)S.party.splice(i,1);else if(S.party.length>=4)return toast('출전은 최대 4명이에요');else S.party.push(id);save();render();P.mdet(id)},
 bagt:v=>P.bag(v),
 sell:v=>{const it=itemById(+v);if(!it||ownerOf(it)||it.lock)return;const p=itPrice(it);S.items=S.items.filter(i=>i!==it);S.gold+=p;save();render();P.bag();toast(`${it.name}을(를) ${p}골드에 팔았어요`)},
 sellm:v=>{if(!(S.mats[v]>0))return;const p=+v.split(':')[1]*4;S.mats[v]--;S.gold+=p;save();render();P.bag();toast(`${matName(v)} 1개를 ${p}골드에 팔았어요`)},
 sello:()=>{if(S.ore<1)return;S.ore--;S.gold+=15;save();render();P.bag()},
 record:()=>P.record(),
 msave:()=>{save();localStorage.setItem(KEY+'_manual',JSON.stringify(S));P.record();toast('수동 슬롯에 저장했어요')},
 mload:()=>{try{const s=JSON.parse(localStorage.getItem(KEY+'_manual'));if(!validSave(s))throw 0;S=migrate(s);syncBLD();D=null;SCREEN='village';save();closeModal();render();toast('수동 저장을 불러왔어요')}catch(e){toast('불러올 수 없어요')}},
 bload:()=>{try{const s=JSON.parse(localStorage.getItem(KEY+'_bak'));if(!validSave(s))throw 0;S=migrate(s);syncBLD();D=null;SCREEN='village';save();closeModal();render();toast('백업으로 되돌렸어요')}catch(e){toast('백업을 불러올 수 없어요')}},
 mexport:()=>{save();const t=$('#savecode');t.value=enc(JSON.stringify(S));t.select();toast('코드를 복사해 보관하세요')},
 mimport:()=>{try{const s=JSON.parse(dec($('#savecode').value));if(!validSave(s))throw 0;S=migrate(s);syncBLD();D=null;SCREEN='village';save();closeModal();render();toast('저장 코드를 가져왔어요')}catch(e){toast('올바른 저장 코드가 아니에요')}}
});

