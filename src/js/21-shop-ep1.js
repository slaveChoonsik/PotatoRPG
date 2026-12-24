/* ===== 마법·잡화점 (마법상인) ===== */
T2P.mshop={n:'마법·잡화점',iw:1672,ih:941,cs:.11,mask:'000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000|000000000000000000000000000011100000000000000000000000000000000001100000000000000000000000000000|000000000000000001111000001111100000000000000000000000000000000001111100000000000000000000000000|000000000000000000111100011111100000000000000000000000000000000001111110001011111110011000000000|000000000000000000011111111111100000000000000000000000000000000001111111111100000000111100000000|000000010000000000001111111111110000000000000000000000000000000001111111111111111110001100000000|000000011111110000011111111111110000000000000000000000000000000011111111111111111100000110000000|000000011111110000011111111111111100000000000000000000000000011111111111111111111100000110000000|000000011111111100111111111111111111111111111100001111111111111101111111111111111000000010000000|000000011111111111111111111110000111111111111111111111111111110000011111111111100000000010000000|000000011111111111111111111000000011111111111111111111111111100000011111111111100000000000000000|000000111111111111111111110000000000001111111111111111111110000000001111111111100000000000000000|000000011000000001111111100000000000000011111111111111111100000000000011111111100011100000000000|000000011000000000111111100000000000000011111011111111111000000000000001111111110111000000000000|000000011000000000111111100000000000000011111111111111111000000000000001111111111111000000000000|000000011000000000111111100000000000000011111111111111111000000000000001111111111111000000000000|000000000000000000111111100000000000000011111011111111111000000000000001111111111111000000000000|000000000000000000111111100000000000000011111111111111111000000000000001111111111111000000000000|000000000000000000111111100000000000000011111111111111111000000000000001111111111111000000000000|000000000000000000111111100000000000000011111111111111111000000000000001111111111111000000000000|000000000000000000111111110000000000000011111111111111111000000000000001111111110000000000000000|000000000000000000111111111000000000000111111111111111111100000000000011111111110000000000000000|000000000000000000011111111111111111111111111111111111111111111111111111111111100000000000000000|000000000000000000011111111111111111111111111111111111111111111111111111111100000000000000000000|000000000000000000011111111111111111111111111111111111111111111111111111111000000000000000000000|000000000000000000011111111111111111111111111111111111111111111111111111111000000000000000000000|000000000000000000011111111111111111100111111111111111111110111111111111111000000111000000000000|000100001000000111111111111111111111100111111111111111111100011111111111111000001111111111111000|000111111111000000011111111111111000000011111111111111111100010111111111111000001111111111100000|000000001110000000000111111110000000000011111111111111111100000000110000000000000000000000000000|000000000000000000000000000000000000000011111111111111111000000000000000000000000000000000000000|000000000000000000000000000000000000000001111111111111110000000000000000000000000000000000000000|000000000000000000000000000000000000000001111111111111110000000000000000000000000000000000000000|000000000000000000000000000000000000000001111111111111110000000000000000000000000000000000000000|000000000000000000000000000000000000000001111111111111110000000000000000000000000000000000000000|000000000000000000000000000000000000000001111111111111110000000000000000000000000000000000000000|000000000000000000000000000000000000000001111111111111100000000000000000000000000000000000000000|000000000000000000000000000000000000000001111111111111100000000000000000000000000000000000000000|000000000000000000000000000000000000000001111111111111100000000000000000000000000000000000000000|000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',ex:{},out:{pan:'west',x:.17,y:.44},exit:[.5,.955,.07],clamp:(x,y)=>[Math.max(.02,Math.min(.98,x)),Math.max(.25,Math.min(.985,y))],
 h:[{id:'mclerk',n:'마법상인 · 물건 사기',r:[.33,.12,.68,.42],door:[.5,.47]},{id:'mbrew',n:'가마솥 · 물약 제조',r:[.76,.10,.93,.33],door:[.82,.37]}]};
T2IN.alchemy=Object.assign(T2IN.alchemy||{},{west:'mshop',plaza:'mshop'}); /* 새 오픈월드 마을(plaza)에서도 마법·잡화점 문은 이 실내로: 옛 타일 방(연금술사 방)은 2026-12-18 삭제 */
const MSI=[
 {t:0,k:'pot:heal',n:'회복 물약',ic:'p_heal',g:60,d:'가장 다친 동료 1명의 체력 50% 회복'},
 {t:0,k:'pot:rage',n:'투지의 영약',ic:'p_rage',g:120,d:'파티 전원 3턴 동안 공격력 30% 증가'},
 {t:0,k:'pot:revive',n:'소생의 물약',ic:'p_revive',g:240,d:'던전에서 쓰러진 동료 1명을 체력 50%로 일으킴'},
 {t:2,k:'res:dust',n:'마법 가루',ic:'dust',g:50,d:'반짝이는 마력의 가루. 마법·잡화점 가마솥 업그레이드 재료'},
 {t:2,k:'res:dried',n:'건조 약초',ic:'dried',g:35,d:'잘 말린 약초. 정화제·강화 물약 재료'},
 {t:3,k:'herb:r',n:'붉은 약초',ic:'h_r',g:15,d:'물약의 기본 재료. 회복 물약에 들어가요'},
 {t:3,k:'herb:b',n:'푸른 약초',ic:'h_b',g:25,d:'투지의 영약 · 단련의 비약 재료'},
 {t:3,k:'herb:g',n:'황금 약초',ic:'h_g',g:60,d:'귀한 약초. 소생의 물약 · 단련의 비약 재료'}];
const MS={tab:0,sel:0,qty:1,pg:0};
const msHave=o=>{const [a,b]=o.k.split(':');return a==='pot'?((S.pots||{})[b]||0):a==='herb'?(S.herbs[b]||0):((S.res||{})[b]||0)};
const msList=()=>MSI.filter(o=>o.t===MS.tab);
function openMShop(){const W=1672,H=941,st=uiOv('msov','assets/ui/mshop.jpg?v=1',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),L=msList();if(MS.sel>=L.length)MS.sel=0;
 let h=`<button class="msx" style="${X(1560,20,90,90)}" data-ms="close" aria-label="닫기"></button><div class="mstl" style="${X(560,92,540,56)}"><span>마법</span><span>상점</span></div>`;
 const TX=[[480,610],[620,742],[752,875],[887,1008],[1018,1140]],TN=['물약','책','결정','새싹','선물'];
 TX.forEach(([a,b],i)=>h+=`<button class="mstab ${MS.tab===i?'on':''}" style="${X(a,205,b-a,75)}" data-ms="tab" data-v="${i}" title="${TN[i]}" aria-label="${TN[i]}"></button>`);
 const CX=[497,626,752,879,1006],CY=[316,447,578,710];
 for(let j=0;j<20;j++){const o=L[MS.pg*20+j];if(!o)continue;h+=`<button class="mscell ${j===MS.sel?'on':''}" style="${X(CX[j%5],CY[Math.floor(j/5)],112,110)}" data-ms="s" data-v="${j}"><img src="assets/i/${o.ic}.png" alt=""><small>${numF(o.g)}G</small></button>`}
 if(!L.length)h+=`<div class="msemp" style="${X(500,500,620,70)}">마법상인: "이 칸은 아직 물건이 안 들어왔다네. 조만간 채워 두지."</div>`;
 const o=L[MS.sel];
 if(o){const tot=o.g*MS.qty,ok=S.gold>=tot;
  h+=`<div class="msic" style="${X(1212,244,118,118)}"><img src="assets/i/${o.ic}.png" alt=""></div><div class="msnm" style="${X(1368,258,220,42)}">${esc(o.n)}</div>
  <div class="msds" style="${X(1212,400,378,124)}">${esc(o.d)}<small>보유 ${numF(msHave(o))}개 · 내 골드 ${numF(S.gold)}G</small></div>
  <button class="mspm" style="${X(1232,588,58,56)}" data-ms="q-" aria-label="수량 줄이기"></button><div class="msq" style="${X(1300,590,200,50)}">${MS.qty}</div><button class="mspm" style="${X(1510,588,58,56)}" data-ms="q+" aria-label="수량 늘리기"></button>
  <div class="msp ${ok?'':'no'}" style="${X(1300,668,270,52)}">${numF(tot)} G</div>
  <button class="msbuy" style="${X(1240,770,320,72)}" data-ms="buy" ${ok?'':'disabled'}>${ok?'구매하기':'골드가 부족해요'}</button>`}
 st.innerHTML=h;
 st.onclick=e=>{const t=e.target.closest('[data-ms]');if(!t)return;const a=t.dataset.ms,v=+t.dataset.v;try{SFX.play('ui')}catch(_){}
  if(a==='close')return $('#msov').remove();
  if(a==='tab'){MS.tab=v;MS.sel=0;MS.qty=1;MS.pg=0}
  if(a==='s'){MS.sel=v;MS.qty=1}
  const o=msList()[MS.sel];
  if(a==='q-')MS.qty=Math.max(1,MS.qty-(e.shiftKey?10:1));
  if(a==='q+'&&o)MS.qty=Math.min(99,MS.qty+(e.shiftKey?10:1));
  if(a==='buy'&&o){const tot=o.g*MS.qty;if(S.gold<tot)return;S.gold-=tot;const [k1,k2]=o.k.split(':');if(k1==='pot'){S.pots=S.pots||{};S.pots[k2]=(S.pots[k2]||0)+MS.qty}else if(k1==='herb')S.herbs[k2]=(S.herbs[k2]||0)+MS.qty;else{S.res=S.res||{};S.res[k2]=(S.res[k2]||0)+MS.qty}save();try{SFX.play('coin')}catch(_){}toast(`마법상인: "${o.n} ${MS.qty}개, 좋은 선택이야."`);MS.qty=1}
  openMShop()}}

/* 길드 2층 회의실 안쪽 바닥 열기 (테이블 제외) */
(()=>{const P=T2P.ghq2;if(!P||!P.mask)return;const M=P.mask.split('|'),H=M.length,W=M[0].length;for(let y=0;y<H;y++){const r=M[y].split(''),fy=(y+.5)/H;for(let x=0;x<W;x++){const fx=(x+.5)/W;const room=fx>.605&&fx<.905&&fy>.575&&fy<.715,table=fx>.69&&fx<.88&&fy>.605&&fy<.67,door=fx>.565&&fx<.62&&fy>.655&&fy<.715;if((room&&!table)||door)r[x]='1'}M[y]=r.join('')}P.mask=M.join('|');P._m=null})();
/* 길드 1층 분수는 통과 불가 */
(()=>{const P=T2P.ghq1;if(!P||!P.mask)return;const M=P.mask.split('|'),H=M.length,W=M[0].length;for(let y=0;y<H;y++){let r=M[y].split('');for(let x=0;x<W;x++){const nx=((x+.5)/W-.5)/.105,ny=((y+.5)/H-.425)/.135;if(nx*nx+ny*ny<1)r[x]='0'}M[y]=r.join('')}P.mask=M.join('|');P._m=null})();

/* ===================== EP.01 — 500골드짜리 심부름 ===================== */
const EP1G={adv:500,reward:500};  // 선지급 심부름값 · 성공보수 (기획서 시스템 메시지 기준 500 / 500)
const EP1={busy:0};
const DYF='assets/g/doya_face.png?v=3';
const DY=(t,o={})=>Object.assign({n:'도야',f:DYF,t},o);

function ep1Save(st){S.ep1=S.ep1||{};if(st)S.ep1.st=st;save()}
/* 골드 획득 사운드(띠링) */
const COINA={pool:[],i:0,play(){if(S&&S.opt&&S.opt.mute)return;try{if(!this.pool.length)for(let k=0;k<4;k++)this.pool.push(new Audio('assets/sfx/coin.mp3'));const a=this.pool[this.i++%4];a.volume=.132*(typeof sfxV==='function'?sfxV():1);a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}};
const CLACKA={a:null,play(){if(S&&S.opt&&S.opt.mute)return;try{if(!this.a)this.a=new Audio('assets/sfx/watch_clack.mp3?v=1');const a=this.a;a.volume=.064*(typeof sfxV==='function'?sfxV():1);a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}};
const BUZZA={a:null,t:0,play(){if(S&&S.opt&&S.opt.mute)return;const n=performance.now();if(n-this.t<250)return;this.t=n;try{if(!this.a)this.a=new Audio('assets/sfx/watch_buzz.mp3?v=1');const a=this.a;a.volume=.023*(typeof sfxV==='function'?sfxV():1);a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}};
{const _p=SFX.play;SFX.play=k=>{if(k==='coin'||k==='gold')return COINA.play();if(k==='clack')return CLACKA.play();if(k==='ep0buzz')return BUZZA.play();if(k==='mong'){_p('pop');return setTimeout(()=>_p('pop'),120)}return _p(k)}}

/* ---------- 연출 도구 ---------- */
function epGoldShow(ms,amt,from){const sp=$('.hudv span[title="골드"]'),r=sp?sp.getBoundingClientRect():{left:150,top:10,width:80,height:30};let d=$('#gfx');if(d)d.remove();d=document.createElement('div');d.id='gfx';d.innerHTML=`${ic('coin','골드')}<b>${from!=null?from:S.gold}</b>${amt?`<i class="gplus">+${amt.toLocaleString()}</i>`:''}`;
 d.style.cssText=`left:${r.left-6}px;top:${Math.max(r.top-4,4)+(document.body.classList.contains('cutmode')?Math.round(innerHeight*.065)-r.top+6:0)}px`;document.body.appendChild(d);
 if(amt){const b=d.querySelector('b'),a0=from,t0=performance.now();d.classList.add('gup');const st=()=>{const k=Math.min(1,(performance.now()-t0)/900);b.textContent=Math.round(a0+(S.gold-a0)*k);if(k<1)requestAnimationFrame(st)};setTimeout(st,250)}
 setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),400)},ms)}
function epGoldFx(amt,from){try{SFX.play('gold')}catch(e){}epGoldShow(3200,amt,from!=null?from:S.gold-amt);const b=$('.hudv span[title="골드"] b');if(b)b.textContent=S.gold}
function epFlash(ms=900){const d=cutOv('cutflash');d.style.transition='none';d.style.opacity=0;void d.offsetWidth;d.style.transition=`opacity ${180/(EP0.sp||1)}ms`;d.style.opacity=1;return wait(220).then(()=>{setTimeout(()=>{d.style.transition=`opacity ${ms/(EP0.sp||1)}ms`;d.style.opacity=0;setTimeout(()=>d.remove(),ms+100)},120)})}
function epWatchFx(mode){if(mode==='shake'&&!(S.ep0&&S.ep0.done&&S.ep1&&!S.ep1.done))mode=null;/* EP.01에서만 떨기. 화면 오른쪽 위에 떠 있는 춘식이워치: shake(공포) · off(화면 끔) · null(제거) */
 if(!mode){const d=$('#cutwatch');if(d){d.classList.add('out');setTimeout(()=>d.remove(),400)}return}
 const d=cutOv('cutwatch',mode+(EP0.dlgTop?' lo':''));d.innerHTML=`<img src="assets/ep0/watch_face.png?v=2" alt="">${mode==='shake'?'<i>덜덜</i>':'<i class="o">…</i>'}`;if(mode==='shake'){try{SFX.play('ep0buzz')}catch(e){}}}
function epNotice(){return new Promise(res=>{try{SFX.play('ep0ping');setTimeout(()=>SFX.play('event'),200)}catch(e){}const d=cutOv('cutntf');
 d.innerHTML=`<div class="nf"><div class="nh"><img src="assets/ep0/watch_face.png?v=2" alt=""><span>춘식이워치 신규 알림</span></div><b>마스터의 면담 <em>제안</em></b><p>마스터님이 님에게 면담을 <em>제안</em>함!!<br>길드 3층 마스터실로 오셈!</p><small>화면을 누르면 계속</small></div>`;
 let ok=false;const go=()=>{if(ok)return;ok=true;d.classList.add('out');setTimeout(()=>{d.remove();res()},350)};setTimeout(()=>{d.onclick=go;if(window.EP0AUTO)setTimeout(go,1400)},600)})}
function epUnlock(name,sub,img,o={}){return new Promise(res=>{try{SFX.play('genesis');if(!o.noFan)setTimeout(()=>SFX.play('fanfare'),350)}catch(e){}const d=cutOv('cutunl');
 d.innerHTML=`<div class="ul"><div class="rays"></div><span class="k">신규 기능 해금</span><img src="${img||'assets/emo/shine.png?v=1'}" alt="" ${img?'class="pix"':''}><b>${esc(name)}</b><small>${esc(sub)}</small></div>`;
 let ok=false;const go=()=>{if(ok)return;ok=true;d.classList.add('out');setTimeout(()=>{d.remove();res()},400)};setTimeout(()=>{d.onclick=go;if(window.EP0AUTO)setTimeout(go,1200)},900)})}
function epQuestCard(){return new Promise(res=>{try{SFX.play('open')}catch(e){}const d=cutOv('cutqst');
 d.innerHTML=`<div class="qc"><span class="k">신규 메인 퀘스트</span><h3>마스터의 초코크림찹쌀떡</h3><dl><dt>의뢰인</dt><dd>길드마스터 도야</dd><dt>목적지</dt><dd>광진마트</dd><dt>임무 목표</dt><dd>광진마트에 방문하여 초코크림찹쌀떡을 구해 오기</dd><dt>선지급 심부름값</dt><dd>${EP1G.adv.toLocaleString()}골드</dd></dl><p>마스터님이 광진마트에서만 파는 초코크림찹쌀떡 먹고 싶어하심! 빨리 다녀오셈!</p><img src="assets/ep1/mochi.png?v=1" alt=""><small>화면을 누르면 계속</small></div>`;
 let ok=false;const go=()=>{if(ok)return;ok=true;d.classList.add('out');setTimeout(()=>{d.remove();res()},350)};setTimeout(()=>{d.onclick=go;if(window.EP0AUTO)setTimeout(go,1500)},600)})}
function epFloor(t){const d=cutOv('cutfloor');d.innerHTML=`<b>${esc(t)}</b>`;try{SFX.play('portal')}catch(e){}return wait(2300).then(()=>{d.classList.add('out');setTimeout(()=>d.remove(),600)})}
function epFlashback(kind){const d=cutOv('cutfb');d.className=kind;
 d.innerHTML=kind==='camp'?'<div class="fbi" style="background-image:url(assets/town/plaza3.webp?v=2)"></div>':`<div class="fbi" style="background-image:url(assets/ep0/${kind==='watch'?'cg_watch':'cg_contract'}.jpg?v=1)"></div>`;
 try{SFX.play('ui')}catch(e){}}
function epFlashbackOff(){const d=$('#cutfb');if(d){d.classList.add('out');setTimeout(()=>d.remove(),500)}}

/* ---------- 시작 · 진행 ---------- */
async function ep1Run(fn){if(EP1.busy)return;EP1.busy=1;try{await fn()}catch(e){console.error('EP1',e);cutEnd();epClear()}finally{EP1.busy=0}}
function ep1Obj(t,arrows){S.ep1.obj=t||null;S.ep1.arw=arrows||null;CUT.arrow=arrows||null;save();epHudUpd()}
const EP1ARW={guild:{camp:[.5,.88],plaza:[.29,.42],north:[.17,.95],west:[.78,.34]},
 out:{ghq3:[.91,.29],ghq2:[.79,.29],ghq1:[.5,.95]},
 sub:{plaza:[.72,.89],ghq1:[.5,.95],camp:[.5,.88],north:[.70,.46],south:[.71,.36],east:[.18,.89]},
 master:{camp:[.5,.88],plaza:[.29,.42],north:[.17,.95],west:[.78,.34],ghq1:[.91,.32],ghq2:[.79,.31],ghq3:[.5,.46]}};

async function ep1s01(){ep1Save('01');epClear();cutStart();window.__bgmForce=null;const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1;
 if(!S.ep1.ban){S.ep1.ban=1;await wait(400);await cutBanner('500골드짜리 심부름',0,'1')}
 const cap=cutOv('cutcap');cap.textContent='오전 5시 50분';await wait(500);
 for(let i=0;i<3;i++){try{SFX.play('ep0alarm')}catch(e){}await wait(420)}cap.remove();
 await cutGo('camp',.745,.775,2);await cutCG('assets/ep0/cg_morning.jpg?v=1',{ms:1600,cls:'dawn'});d.style.opacity=0;
 await epSay(WA('님앙!! 기상하셈!!',6),WA('5시 50분임!!',3));
 window.__bgmForce='ep0calm';await epSay(IN('…또 아침이네.'));
 await cutCGHide(500);cutEmo('me','e:ex',1200);await wait(500);
 await epNotice();
 cutEmo('me','e:q',1500);
 await epSay(ME('…제안?'),ME('제안이면 거절해도 되는 거 아니야?'),ME('거절하면 어떻게 되는데?'));
 window.__bgmForce=null;await wait(1700);
 epWatchFx('shake');await wait(700);
 await epSay(Object.assign(WA('…………',7),{shk:1}));
 await epSay(ME('저기요?'));cutEmo('me','e:sweat',1500);
 epWatchFx('shake');await wait(1400);
 await epSay(IN('…제안이 아닌 것 같은데.'));
 epWatchFx(null);EP0.dlgTop=0;ep1Save('02');return ep1s02()}
async function ep1s02(){epClear();cutStart();if(T2.pan!=='camp')await cutGo('camp',.745,.775,2);window.__bgmForce='ep0calm';
 cutEmo('me','sigh',1600);await wait(900);
 await epSay(IN('기계가 겁에 질려서 떠는 건 처음 보네.'),IN('…일단 출근이나 하자.'));EP0.dlgTop=0;
 cutEnd();window.__bgmForce=undefined;ep1Save('02');ep1Obj('모험가길드로 출근하기',EP1ARW.guild)}

async function ep1s03(){GIMG('assets/emo/magic.png?v=1');ep1Save('03');ep1Obj(null);epClear();cutStart();for(const k in TKEY)delete TKEY[k];T2.goal=null;window.__bgmForce=null;
 CUT.fx=[{k:'magic',x:T2.x,y:T2.y,t0:performance.now()}];try{SFX.play('genesis')}catch(e){}cutShake(300);await wait(1300);
 try{SFX.play('portal')}catch(e){}await epFlash(900);
 if(!S.ep1.pre&&T2.pan!=='ghq3')S.ep1.pre={pan:T2.pan,x:T2.x,y:T2.y,face:T2.face};S.ep1.tele=1;CUT.fx=[];await cutGo('ghq3',.5,.46,0);T2.x=.5;T2.y=.46;T2.goal=null;T2.camX=.5;T2.camY=.36;ep1Save('04');
 window.__bgmForce='ep0silly';await wait(700);T2.x=.5;T2.y=.46;
 cutFace('me',3);cutEmo('me','e:q',900);await wait(500);cutFace('me',1);cutEmo('me','e:q',900);await wait(500);cutFace('me',0);
 await epSay(ME('……어?'));cutEmo('me','e:q',1100);
 await epSay(ME('여긴 어디야?'));cutFace('me',3);cutEmo('me','e:q',1100);
 await epSay(ME('분명 방금 현관으로 들어왔는데?'));cutFace('me',0);
 await cutCam(.5,.27,1400);await cutCG('assets/ep1/cg_guildmaster.jpg?v=1',{ms:900,cls:'gm'});try{SFX.play('event')}catch(e){}
 await epSay(DY('너무 느리길래 순간이동시켰어.'));
 await cutCGHide(500);await cutCam(.5,.36,700);
 await epSay(ME('…네?'),IN('아니, 출근 시간도 안 지났는데?'),IN('그보다 순간이동이 되는 회사였어?'));
 cutFace('me',2);await wait(700);epWatchFx('off');await wait(900);
 await epSay(IN('이 자식, 아까부터 조용하네.'));epWatchFx(null);cutFace('me',0);
 return ep1s04()}
async function ep1s04(){ep1Save('04');
 await epSay(DY('못 알아들었어?'),DY('춘식이는 오라면 오는 거야.'),ME('저기… 죄송한데 제 이름은 춘식이가 아닌데요.'));
 await wait(1200);
 await epSay(DY('여기 입사한 이상 전부 내 춘식이야.'),ME('…….'));
 window.__bgmForce=null;cutEmo('me','e:gloom',1800);await wait(1200);
 epFlashback('camp');await epSay(IN('춘식이 수용소.'));
 epFlashback('watch');await epSay(IN('춘식이워치.'));
 epFlashback('contract');await epSay(IN('그리고 노예계약서.'));
 epFlashbackOff();await epSay(IN('……설마.'));
 cutFace('me',2);await wait(500);epWatchFx('off');try{SFX.play('close')}catch(e){}await wait(1000);
 await epSay(IN('취업이 아니라 입양당한 건가?'));epWatchFx(null);cutFace('me',0);
 ep1Save('05');return ep1s05()}
async function ep1s05(){window.__bgmForce='ep0silly';
 await epSay(DY('뭐, 그렇다고 공짜로 일하라는 건 아니야.'),DY('춘식이들이 던전을 돌거나, 감자를 팔거나.'),DY('그렇게 노동을 통해 벌어들인 골드는 월급으로 가져가도 돼.'),IN('잠깐, 내가 벌어들인 돈이 왜 월급이지?'),
  DY('대신 내가 요청할 때는 세금을 내야 해.',{hl:'세금'}),ME('…세금이요?',{}),DY('응. 세금.',{hl:'세금'}),ME('그건 국가에 내는 거 아닌가요?'));
 window.__bgmForce=null;await wait(1400);
 await epSay(DY('여기서는 내가 국가야.'),ME('……'+'.'));
 cutEmo('me','e:sweat',1600);await wait(700);window.__bgmForce='ep0silly';
 await epSay(DY('뭐, 당장은 한 푼도 안 들고 있으니 조금 봐줄게.'),IN('내가 직접 일해서 번 돈을 월급이라고 부르고, 사장한테 세금까지 내야 한다고?'),IN('이 회사는 대체 근로기준법이 어떻게 되는 거지?'));
 try{SFX.play('ep0ping')}catch(e){}
 await epSay(WA('님앙 세금은 성실하게 납부하셈..',5),WA('부탁임..',8),IN('…넌 대체 무슨 일을 겪은 거냐.'));
 ep1Save('06');return ep1s06()}
async function ep1s06(){
 await epSay(DY('아, 그리고 세금은 일주일에 한 번씩 걷을 거야.'),DY('얼마를 낼지는 네가 정하면 돼.'),DY('성의껏 내면 나도 그만큼 챙겨줄 테니까.'),ME('그런데 세금은 대체 어디에 쓰시는 건데요?'),DY('세금.'),ME('…네?'),DY('메타몽 사야 된다고.'));
 window.__bgmForce=null;await wait(1300);window.__bgmForce='ep0silly';
 await epSay(IN('내가 지금 메타몽을 사주려고 취업한 건가?'),DY('나머지 설명은 춘식이워치한테 들어.'));
 mtaxUnlock();await epUnlock('세금 납부','7일마다 마스터님께 골드를 내고 보상과 메타몽을 받아요','assets/i/metamong.png',{noFan:1}/* 2026-12-24 사용자: 빵빠레 촌스러움 */);
 await epW('님앙!! 새로운 기능 생김!!','세금 납부 시스템임!!','7일마다 마스터님한테 골드 내면 됨!','얼마 낼지는 님 자유임!','많이 내면 보상도 받을 수 있음!!','그리고 납부할 때마다 마을에 메타몽 한 마리씩 생김!!','마을이 메타몽으로 가득해짐!! 좋지 않음?');
 await epSay(IN('좋은 건 사장님뿐인 것 같은데.'));
 if(!S.ep1.ttut){await mtaxTutorial();S.ep1.ttut=1}
 ep1Save('07');return ep1s07()}
async function ep1s07(){window.__bgmForce='ep0silly';
 await epSay(DY('이제 네 첫 번째 정규 임무를 줄게.'),IN('드디어 제대로 된 일을 시키려나 보다.'));
 window.__bgmForce='boss';await wait(900);
 await epSay(DY('광진마트에 다녀와.'));
 window.__bgmForce=null;cutEmo('me','e:q',1400);await wait(600);
 await epSay(ME('…마트요?'),ME('아니, 저희 서대문구에 살고 있잖아요.'),ME('왜 광진구에 있는 마트까지 가야 하는데요?'));
 window.__bgmForce='ep0silly';
 await epSay(DY('거기서만 파는 초코크림찹쌀떡이 먹고 싶어.'),ME('아니, 아무리 그래도 그렇지. 그거 하나 사러 광진구까지 가는 건 좀……'+'.'));
 return ep1s08()}
async function ep1s08(){ep1Save('08');
 if(!S.ep1.g1){const g0=S.gold;S.gold+=EP1G.adv;S.ep1.g1=1;S.ep1.mc0=S.martClear||0;S.ep1.st='08';save();window.__bgmForce=null;epGoldFx(EP1G.adv,g0)}else window.__bgmForce=null;
 await cutSys(`심부름값으로 ${EP1G.adv.toLocaleString()}골드를 지급받았습니다!`,'assets/i/gold.png');
 await epW('님앙!! 500골드 입금됨!!','마스터님이 심부름값 주심!!');
 epGoldShow(2400);await wait(2100);
 cutEmo('me','e:shine',1600);try{SFX.play('buff')}catch(e){}await wait(700);window.__bgmForce='ep0silly';
 await epSay(ME('다녀오겠습니다.'),DY('응. 조심히 다녀와.'),IN('광진구 정도면 가깝지.'));
 await epW('님앙!! 첫 정규 임무 생김!!','광진마트 ㄱㄱ');
 await epQuestCard();
 if(S.ep1.mc0==null)S.ep1.mc0=S.martClear||0;
 /* 호출 전에 있던 자리로 그대로 돌려보내요 (길드마스터실에 붙잡아 두지 않음) */
 const pre=S.ep1.pre;if(pre&&T2P[pre.pan]&&pre.pan!=='ghq3'){CUT.fx=[{k:'magic',x:T2.x,y:T2.y,t0:performance.now()}];try{SFX.play('portal')}catch(e){}await wait(700);await epFlash(700);CUT.fx=[];await cutGo(pre.pan,pre.x,pre.y,pre.face??2);await wait(300)}
 S.ep1.pre=null;cutEnd();window.__bgmForce=undefined;ep1Save('08b');
 if(['ghq1','ghq2','ghq3'].includes(T2.pan))ep1Obj('길드 건물 밖으로 나가기',EP1ARW.out);else ep1Obj('마을로 나가기',{camp:[.5,.88],rest:[.5,.92],lab:[.5,.9],smithy:[.5,.92],wshop:[.5,.92],pfarm:[.415,.87],mine:[.53,.9]})}

async function ep1s09(){ep1Save('09');ep1Obj(null);epClear();cutStart();window.__bgmForce='village';
 cutFace('me',2);await wait(400);
 await epSay(IN('심부름 한 번에 500골드라니.'),IN('생각보다 괜찮은 직장일지도?'));
 {const sg=T2.x<.6?1:-1,q=cutSnap(T2P[T2.pan],T2.x+sg*.3,T2.y+.04);cutAct('doc','doc',q[0],q[1],'idle',{flip:sg>0?0:1});await cutCam((T2.x+q[0])/2,T2.y,900);cutEmo('doc','e:ex',1300);try{SFX.play('shout')}catch(e){}await wait(700);
 const pr=cutWalk('doc',T2.x+sg*.05,T2.y+.03,{spd:.42});await cutCamBack(700);await pr;CUT.acts.doc.flip=sg>0?0:1;cutFace('me',sg>0?1:3)}
 await epSay(DO('님앙!! 어디감?'),ME('마스터님 심부름으로 광진마트에 가려고요.'),DO('모임!! 같이 가셈!!'),DO('우리 동료잖슴!'));
 ep1Party();try{SFX.play('buff');setTimeout(()=>SFX.play('fanfare'),150)}catch(e){}
 await cutSys('의사맨이 파티에 합류했습니다!',DOCF);
 await epW('님앙!! 의사맨 파티에 들어옴!!','이제 같이 다니면 됨!!');
 await epSay(IN('이 사람은 항상 내 의사를 묻지 않는다.'),DO('광진마트면 지하철 타고 가면 됨!'),DO('ㄱㄱ!!'));
 ep1Save('10');return ep1s10()}
function ep1Party(){let m=docM();if(!m){const u=UNIQ.doctor;m=mk(u.base,1);Object.assign(m,{name:u.name,job:u.job,uq:'doctor',qk:(UQQK.doctor||[]).slice(),gr:'R'});m.hp=stats(m).hp;S.roster.push(m)}
 if(!S.party.includes(m.id)){if(S.party.length>=4){const out=S.party[S.party.length-1];S.party=S.party.filter(x=>x!==out);S.ep1.benched=out}S.party.push(m.id)}
 S.ep1.party=1;save();try{rTop()}catch(e){}}
async function ep1s10(){ep1Save('10');
 if(!CUT.on){epClear();cutStart();await cutGo('plaza',.50,.345,2)}
 if(!CUT.acts.doc)cutAct('doc','doc',T2.x+.05,T2.y+.03,'idle');window.__bgmForce='ep0silly';
 /* 2026-12-24 사용자: 예전 지하철 자리(.74,.86)가 아니라 새 마을 왼쪽 아래 지하철 입구로 */
 const SD=(typeof t3Door==='function'&&t3Door('cave'))||[.158,.905];
 const pd=cutWalk('doc',SD[0]+.045,SD[1]+.01,{spd:.2,end:'idle'});await wait(700);
 const pm=cutWalk('me',SD[0],SD[1]+.01,{spd:.19});
 await epSay(IN('그래. 혼자 가는 것보다는 낫겠지.'),IN('설마 마트 가는데 무슨 일이 생기겠어.'));
 await Promise.all([pd,pm]);cutFace('me',2);CUT.acts.doc.flip=1;await wait(400);
 cutEnd();epClear();window.__bgmForce=undefined;ep1Save('11');ep1Obj('지하철에서 「광진마트」 선택하기',EP1ARW.sub);await wait(200);try{openDsel()}catch(e){}}

async function ep1Mart(){/* 광진마트 첫 입장 (던전 화면) */S.ep1.mintro=1;ep1Save('12');const W=D;if(!W)return;W.busy=true;W.dlgLock=true;await wait(2600);if(D!==W)return;
 window.__bgmForce=null;await wait(1300);
 await epSay(ME('그럼 그렇지, 왜 500골드나 주나 했다'));
 try{SFX.play('ep0sigh')}catch(e){}await wait(600);
 await epSay(Object.assign(DO('님앙 저 힐밖에못함 님이 지켜주셔야함..'),{emo:'sweat'}),ME('…그걸 이제 말해요?'),IN('심부름에 목숨까지 걸어야 할 줄은 몰랐는데.'));
 await epW('님앙!! 광진마트 도착함!!','초코크림찹쌀떡 찾아오셈!!','마스터님 기다리심 ㅎㅎ');
 window.__bgmForce=undefined;await epFloor('광진마트 — 1F');
 if(D===W){W.busy=false;W.dlgLock=false;try{hud()}catch(e){}}
 ep1Obj('광진마트 클리어하기 (3층 「문어」)',null)}

async function ep1s13(){ep1Save('13');ep1Obj(null);epClear();cutStart();window.__bgmForce=null;
 await cutGo('plaza',SUBOUT[0],SUBOUT[1],2);cutAct('doc','doc',SUBOUT[0]-.06,SUBOUT[1]+.005,'idle',{flip:1});const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1;await wait(150);cutFade(0,800);await wait(600);
 cutEmo('me','sigh',1600);await wait(1000);cutEmo('me','e:ex',1300);try{SFX.play('event')}catch(e){}await wait(600);
 await epSay(ME('초코크림찹쌀떡은 구경도 못 했는데.. 망했다.. '),IN('500골드까지 받았는데 빈손으로 돌아가면 어떻게 되는 거지?'));
 cutEmo('me','e:gloom',2200);await wait(1500);
 await cutWalk('doc',T2.x-.035,T2.y+.01,{spd:.1,end:'idle'});CUT.acts.doc.flip=1;await wait(400);
 window.__bgmForce='ep0calm';
 await cutCG('assets/ep1/cg_doc_mochi.jpg?v=1',{cls:'love',ms:900});cutLove(1);
 await epSay(DO('님앙 제가 챙겨놨음. 우리 동료임.'));
 cutFace('me',3);cutEmo('me','e:ex',1200);await wait(600);
 if(!S.ep1.mochiGot){S.ep1.mochiGot=1;S.ep1.mochi=1;save()}
 try{SFX.play('drop5');setTimeout(()=>SFX.play('chest'),250)}catch(e){}
 await cutSys('「초코크림찹쌀떡」을 획득했습니다!','assets/ep1/mochi.png?v=1');
 await epSay(ME('…당신 정말 좋은 사람이었군요.'),IN('앞으로는 대머리라고 무시하지 말아야겠다.'));await cutCGHide(600);
 cutEmo('doc','e:heart',1600);await wait(1200);cutLove(0);
 await epW('님앙!! 초코크림찹쌀떡 확보함!!','마스터님한테 갖다드리셈!!','길드 복귀 ㄱㄱ');
 EP0.dlgTop=0;cutEnd();delete CUT.acts.doc;sqfOn([['docF','doc']]);window.__bgmForce=undefined;ep1Save('14');ep1Obj('길드 3층 마스터실 · 도야에게 찹쌀떡 전달하기',EP1ARW.master)}

async function ep1s15(){if(SQF.ids.includes('docF'))sqfOff();ep1Save('15');ep1Obj(null);epClear();cutStart();window.__bgmForce='ep0calm';
 if(T2.pan!=='ghq3')await cutGo('ghq3',.5,.46,0);await cutCam(.5,.36,600);await cutWalk('me',.5,.46,{spd:.15});cutFace('me',0);
 if(!S.ep1.gave){
  await epSay(ME('마스터님, 심부름 다녀왔습니다.'),ME('여기 말씀하신 초코크림찹쌀떡이요.'));
  S.ep1.mochi=0;S.ep1.gave=1;save();try{SFX.play('ui')}catch(e){}
  cutEmo('doya','e:ex',1400);try{SFX.play('event')}catch(e){}await wait(800);
  window.__bgmForce='ep0love';cutLove(1);await cutCG('assets/ep1/cg_gm_mochi.jpg?v=1',{cls:'love',ms:800});
  await epSay(DY('초코크림찹쌀떡..!'));
  await epSay(IN('저렇게 좋아하는 표정은 처음 보네.'),IN('사람을 광진구까지 보내더니 진짜 먹고 싶었던 건가.'));
  await cutCGHide(600);cutLove(0)}
 window.__bgmForce='ep0silly';
 if(!S.ep1.g2){const g0=S.gold;S.gold+=EP1G.reward;S.ep1.g2=1;save();epGoldFx(EP1G.reward,g0)}
 await cutSys(`${EP1G.reward.toLocaleString()}골드를 지급받았습니다!`,'assets/i/gold.png');
 await epW('님앙!! 500골드 입금됨!!');
 await epSay(ME('…이건 또 뭔가요?'),DY('성공보수.'),ME('아……'),IN('목숨 걸고 다녀온 보람은 있네.'));
 ep1Save('16');return ep1s16()}
async function ep1s16(){if(!CUT.on){epClear();cutStart();if(T2.pan!=='ghq3')await cutGo('ghq3',.5,.46,0);T2.camX=.5;T2.camY=.36}window.__bgmForce='ep0calm';
 await epSay(DY('이번에는 믿을 수 있는 신입이 들어온 것 같네.'),DY('앞으로도 잘 부탁해.'),DY('다음 일정이 있을 때까지는 쉬고 있어.'),ME('네. 감사합니다.'),IN('던전까지 돌면서 찹쌀떡을 구해 오는 게 정규 업무라니.'),IN('앞으로는 또 무슨 일을 시키려는 걸까.'));
 cutEmo('me','e:q',1400);await wait(700);epGoldShow(2600);await wait(1400);
 await epSay(IN('…그래도 돈은 잘 주네.'));
 await epW('님앙!! 첫 정규 임무 완료함!!','마스터님 만족도 높음!!','님 잘했음!!','다음 일정 생길 때까지 자유시간임 ㅎㅎ');
 await cutFade(1,1400);await cutBanner('500골드짜리 심부름',1,'1');
 S.ep1.done=1;S.ep1.endDay=S.day;S.ep1.st='END';S.ep1.obj=null;S.ep1.arw=null;CUT.arrow=null;save();
 await cutFade(0,900);cutEnd();epClear();window.__bgmForce=undefined;render()}

/* ---------- 진행 감시 (상태 머신) ---------- */
const EP1SC={'01':ep1s01,'03':ep1s03,'04':async()=>{epClear();cutStart();await cutGo('ghq3',.5,.46,0);T2.camX=.5;T2.camY=.36;window.__bgmForce='ep0silly';return ep1s04()},
 '05':async()=>{epClear();cutStart();await cutGo('ghq3',.5,.46,0);T2.camX=.5;T2.camY=.36;return ep1s05()},'06':async()=>{epClear();cutStart();await cutGo('ghq3',.5,.46,0);T2.camX=.5;T2.camY=.36;return ep1s06()},
 '07':async()=>{epClear();cutStart();await cutGo('ghq3',.5,.46,0);T2.camX=.5;T2.camY=.36;return ep1s07()},'08':async()=>{epClear();cutStart();await cutGo('ghq3',.5,.46,0);T2.camX=.5;T2.camY=.36;return ep1s08()},
 '09':ep1s09,'10':ep1s10,'13':ep1s13,'15':ep1s15,'16':ep1s16};
/* ===== EP.0 → EP.1 사이 하루: 감자농장 → 서브퀘스트(연금술) → 하루 마치기 유도 ===== */
const G0ARW={farm:{plaza:[.5,.97],west:[.93,.5],east:[.03,.5],smithy:[.5,.92],wshop:[.5,.92],lab:[.5,.9],south:[.3,.64],pfarm:[.5,.36],camp:[.5,.88],ghq1:[.5,.95]},
 alc:{plaza:[.97,.5],east:[.70,.29],south:[.5,.03],pfarm:[.415,.87],west:[.93,.5],camp:[.5,.88],ghq1:[.5,.95],lab:[.5,.53]},
 sleep:{plaza:[.76,.40],camp:[.5,.43],south:[.5,.03],pfarm:[.415,.87],west:[.93,.5],east:[.03,.5],lab:[.5,.9],ghq1:[.5,.95]}};
const G0OBJ={farm:'서울 감자농장에서 밭 돌보기',alc:'동쪽 「수상한 비밀창고」 가마솥 살펴보기',sleep:'수용소 「벽난로 라운지」에서 하루 마치기'};
const G0W={farm:['님앙 좋은 아침임!!','오늘도 「서울 감자농장」 가서 밭부터 돌보셈!','다 자란거 캐고, 빈 밭엔 씨앗 심고 물 한 번!'],alc:['님앙 좋은 아침임!!','근데 동쪽 거리에 「수상한 비밀창고」 있음..','안에 커다란 가마솥이 있다는 소문임. 한번 가보셈!'],sleep:['오늘 할 일 다 했음!! 수고하셈 ㅎㅎ','수용소 「벽난로 라운지」에서 하루 마치셈!','내일부터 진짜 출근임!!']};
function g0Guide(){if(!S.ep0||!S.ep0.done||S.ep1||S.day!==S.ep0.endDay)return;
 const q=S.sq&&S.sq.SQ_005,st=!(q&&q.st==='COMPLETED')?'alc':'sleep';// 2026-12-18: '감자농장에서 밭 돌보기' 단계 뺌 (감자가 현실 시간 1시간이라 바로 못 캐서 막힘). 멈춰 있던 세이브는 다음 확인 때 비밀창고 단계로
 if(st==='alc'&&q){if(S.g0&&S.g0.obj){S.g0.st='alc';S.g0.obj=null;CUT.arrow=null;save();try{epHudUpd()}catch(e){}}return} // 서브퀘스트가 시작되면 퀘스트 목표가 대신 안내
 if(!S.g0||S.g0.st!==st||!S.g0.obj){const fresh=!S.g0||S.g0.st!==st;S.g0={st,obj:G0OBJ[st]};CUT.arrow=G0ARW[st];save();try{epHudUpd()}catch(e){}
  if(fresh&&SCREEN==='village'&&!modalOpen()&&!CUT.on&&!SQ.busy){SQ.busy=1;(async()=>{try{await epW(...G0W[st])}catch(e){}finally{SQ.busy=0}})()}}
 else if(!CUT.arrow&&!CUT.on)CUT.arrow=G0ARW[st]}
function ep1Poll(){try{if(typeof S==='undefined'||!S||!S.ep0||!S.ep0.done||EP1.busy||EP0.run||CUT.on)return;
 if(!S.ep1){if(SCREEN==='village'&&S.day>(S.ep0.endDay||0)&&!modalOpen()){S.g0=null;CUT.arrow=null;S.ep1={st:'01',on:1};save();ep1Run(ep1s01)}else g0Guide();return}
 const E=S.ep1;if(E.arw&&!CUT.arrow&&!E.done)CUT.arrow=E.arw;if(E.done){mtaxPoll();return}
 const st=E.st,vil=SCREEN==='village'&&!modalOpen();if(st==='14'&&vil&&!SQF.ids.includes('docF')&&!CUT.on)sqfOn([['docF','doc']]);
 if(EP1SC[st]&&st!=='13'&&st!=='15'){if(vil||st==='01')ep1Run(EP1SC[st]);return}
 if(st==='02'){if(!E.obj&&vil)ep1Obj('모험가길드로 출근하기',EP1ARW.guild);return}
 if(st==='08b'){if(vil&&['plaza','north','west','south','east'].includes(T2.pan))ep1Run(ep1s09);else if(vil&&!E.obj)ep1Obj('길드 건물 밖으로 나가기',EP1ARW.out);return}
 if(st==='11'||st==='12'){
  if(SCREEN==='dungeon'&&D&&D.mart&&!D.th&&!E.mintro){ep1Run(ep1Mart);return}
  if((S.martClear||0)>(E.mc0||0)&&vil){ep1Run(ep1s13);return}
  if(vil&&(!E.obj||!E.arw))ep1Obj(E.mintro?'광진마트 클리어하기 (지하철 → 광진마트)':'지하철에서 「광진마트」 선택하기',EP1ARW.sub);return}
 if(st==='13'){if(vil)ep1Run(ep1s13);return}
 if(st==='14'){if(vil&&!E.obj)ep1Obj('길드 3층 마스터실 · 도야에게 찹쌀떡 전달하기',EP1ARW.master);mtaxPoll();return}
 if(st==='15'||st==='16'){if(vil)ep1Run(EP1SC[st]);return}
 if(['07','08','08b','09','10','11','12','14'].includes(st))mtaxPoll()}catch(e){console.error('ep1Poll',e)}}
setInterval(ep1Poll,500);
/* 길드 첫 출근 → 마스터실 순간이동 */
{const _e=t2Enter;t2Enter=pan=>{if(pan==='ghq1'&&S.ep1&&S.ep1.st==='02'&&!S.ep1.tele&&!EP1.busy){ep1Run(ep1s03);return}return _e(pan)}}
/* 도야에게 말 걸기 */
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='gmaster'&&!doyaOut()){
  if(S.ep1&&S.ep1.st==='14'&&S.ep1.mochi){ep1Run(ep1s15);return true}
  if(S.mtax&&S.mtax.on){dlgShow([DY(mtaxDue()?pick(['세금 낼 때 됐지?','왔어? 이번 주 세금.']):pick(['왔어?','메타몽은 언제 봐도 귀엽지.','납부일 아니면 그냥 쉬어도 돼.']))]).then(()=>openTax());return true}}
 return _i(o)}}

/* ===================== 세금 납부 ===================== */
const MTAX_T=[ // 납부 구간: 금액 · 보상
 {g:100,r:{}},{g:300,r:{heal:1}},{g:600,r:{mimic:1}},{g:1000,r:{mimic:1,heal:2,fame:10}},{g:2000,r:{mimic:2,heal:3,fame:20,key:1}},{g:5000,r:{mimic:3,heal:5,fame:40,key:2}}];
const MTAX_MS=n=>n<4?[1000,3000,6000,10000][n]:10000+(n-3)*5000; // 누적 납부 보상 구간
const MTAX_MSR={mimic:1,key:1,heal:2};
const mtRw=r=>[r.mimic?`몽의 흉내 ${r.mimic}`:'',r.heal?`회복약 ${r.heal}`:'',r.key?`열쇠 ${r.key}`:'',r.fame?`명성 +${r.fame}`:''].filter(Boolean);
const mtRwS=r=>[r.mimic?`흉내 ${r.mimic}`:'',r.heal?`회복약 ${r.heal}`:'',r.key?`열쇠 ${r.key}`:'',r.fame?`명성+${r.fame}`:''].filter(Boolean);
function mtaxUnlock(){if(S.mtax&&S.mtax.on)return;S.mtax={on:1,d0:S.day,next:S.day+7,cnt:0,total:0,ms:0,mons:S.mtax&&S.mtax.mons||[]};mmSync();save()}
const mtaxDue=()=>!!(S.mtax&&S.mtax.on&&S.day>=S.mtax.next);
function mtaxGive(r){S.pots=S.pots||{};if(r.heal)S.pots.heal=(S.pots.heal||0)+r.heal;if(r.mimic)S.spirits=(S.spirits||0)+r.mimic;if(r.key)S.keys=(S.keys||0)+r.key;if(r.fame)try{addFame(r.fame)}catch(e){}}
function mtaxPay(i){const T=MTAX_T[i],M=S.mtax;if(!T||!M||!M.on||!mtaxDue())return false;const g=T.g|0;if(!(g>0)||S.gold<g)return false;
 S.gold-=g;M.cnt++;M.total+=g;M.next=S.day+7;M.last=S.day;mtaxGive(T.r);const got=mtRw(T.r);
 while(M.total>=MTAX_MS(M.ms)){M.ms++;mtaxGive(MTAX_MSR);got.push(`누적 납부 보상 상자 (${mtRw(MTAX_MSR).join(' · ')})`)}
 S.mongs=(S.mongs||0)+1;mmSync(1);save();return got}
/* 마을 메타몽 배치 */
const MM_PANS=['plaza'];
function mmSpot(pan){const P=T2P[pan];if(!P||!P.mask)return null;if(!P._m)P._m=P.mask.split('|');const M=P._m,H=M.length,W=M[0].length;
 const ex=t2ExPts(P).map(q=>[q.x,q.y]),doors=t2H(P).map(o=>o.door);
 for(let k=0;k<300;k++){const gx=(Math.random()*W)|0,gy=(Math.random()*H)|0;if(M[gy][gx]!=='1')continue;const x=(gx+.5)/W,y=(gy+.5)/H;
  if(y<.12||y>.93||x<.05||x>.95)continue;if([...doors,...ex].some(d=>Math.hypot((d[0]-x)*1.33,d[1]-y)<(P.v3?.06:.13)))continue;
  if(pan==='plaza'&&((x-.5)/.12)**2+((y-.47)/.14)**2<1)continue;
  if((S.mtax.mons||[]).some(m=>m.p===pan&&Math.hypot((m.x-x)*1.33,m.y-y)<.05))continue;return[x,y]}return null}
function mmSync(fresh){if(!S.mtax)return;const L=S.mtax.mons=S.mtax.mons||[];let guard=0;while(L.length<(S.mongs||0)&&guard++<200){const cnt=MM_PANS.map(p=>L.filter(m=>m.p===p).length),p=MM_PANS[cnt.indexOf(Math.min(...cnt))],s=mmSpot(p);if(!s)continue;L.push({p,x:+s[0].toFixed(4),y:+s[1].toFixed(4),v:Math.random()<.2?1+((Math.random()*4)|0):0,fr:fresh?1:0})}}
const MMA={idle:{r:0,n:5,ms:200},wr:{r:2,n:5,ms:130},wl:{r:3,n:5,ms:130},wu:{r:4,n:5,ms:130},wd:{r:5,n:5,ms:130},sleep:{r:6,n:4,ms:420},stretch:{r:7,n:6,ms:170},happy:{r:8,n:6,ms:160}};
const MMS={};
function mmDraw(x,r,t){if(!S.mtax||!S.mtax.mons||!S.mtax.mons.length)return;const im=GIMG('assets/town/metamong.png?v=1');if(!im.complete||!im.naturalWidth)return;const P=T2P[T2.pan],now=performance.now(),sz=r.h*(P.cs||.07)*1.6*.62;
 S.mtax.mons.forEach((m,i)=>{if(m.p!==T2.pan)return;let s=MMS[i];if(!s||s.p!==m.p)s=MMS[i]={p:m.p,x:m.x,y:m.y,a:'idle',t0:now,until:now+2000+Math.random()*4000,tx:null,ty:null,fx:m.fr?now:0};
  if(m.fr){m.fr=0;s.fx=now;try{SFX.play('genesis')}catch(e){}save()}
  if(now>s.until){const r_=Math.random();s.t0=now;if(r_<.45){const a=Math.random()*6.28,d=.02+Math.random()*.035,tx=m.x+Math.cos(a)*d/1.33,ty=m.y+Math.sin(a)*d;if(t2Walk(P,tx,ty)){s.tx=tx;s.ty=ty;s.a='walk'}s.until=now+4000}else{s.a=r_<.62?'sleep':r_<.78?'happy':r_<.88?'stretch':'idle';s.until=now+2500+Math.random()*4000}}
  let an=s.a;if(s.a==='walk'){const dx=(s.tx-s.x)*1.33,dy=s.ty-s.y,d=Math.hypot(dx,dy),st=.035*Math.min(50,t-(s.lt||t))/1000;if(d<.003){s.a='idle';s.until=now+1500+Math.random()*3000;an='idle'}else{s.x+=dx/d*Math.min(st,d)/1.33;s.y+=dy/d*Math.min(st,d);an=Math.abs(dx)>Math.abs(dy)?(dx>0?'wr':'wl'):(dy>0?'wd':'wu')}}
  s.lt=t;const A=MMA[an]||MMA.idle;let row=A.r,fi=Math.floor((now-s.t0)/A.ms)%A.n;if(m.v&&(an==='idle'||an==='sleep'||an==='happy'||an==='stretch')){row=9;fi=m.v-1}
  const tk=s.tk&&now-s.tk<MMT?now-s.tk:-1;if(tk>=0){row=MMA.happy.r;fi=Math.floor(tk/110)%MMA.happy.n;an='happy'}
  const px=r.ox+s.x*r.w,py=r.oy+s.y*r.h,w=sz*1.2,h=w*100/120,jp=tk>=0&&tk<MMG+520?Math.abs(Math.sin((tk%MMG)/MMG*Math.PI))*h*.22*(tk>MMG+MMG?0:1):0;
  if(s.fx&&now-s.fx<1800){const k=(now-s.fx)/1800;x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(px,py-h*.3,0,px,py-h*.3,w*(.4+k));g.addColorStop(0,`rgba(255,230,160,${.7*(1-k)})`);g.addColorStop(1,'rgba(200,150,255,0)');x.fillStyle=g;x.beginPath();x.arc(px,py-h*.3,w*(.4+k),0,7);x.fill();
   x.fillStyle=`rgba(255,240,180,${1-k})`;for(let j=0;j<8;j++){const a=j/8*6.28+k*2,rr=w*(.3+k*.7);x.beginPath();x.arc(px+Math.cos(a)*rr,py-h*.35+Math.sin(a)*rr*.6,w*.04*(1-k)+1,0,7);x.fill()}x.restore();if(k<.35)return}
  x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(px,py,w*.3,w*.08,0,0,7);x.fill();
  x.save();x.imageSmoothingEnabled=true;x.drawImage(im,fi*120,row*100,120,100,px-w/2,py-h+w*.03-jp,w,h);
  if(an==='sleep'&&!m.v){const zz=GIMG('assets/emo/zzz.png?v=1');if(zz.complete){const b=Math.sin(now/500)*w*.04;x.globalAlpha=.85;x.drawImage(zz,px+w*.18,py-h-w*.12+b,w*.32,w*.32)}}x.restore()})}
/* 마을 메타몽에게 말 걸기: 근처에서 Z(말풍선 버튼) 또는 직접 누르기 → 폴짝폴짝 「몽 !!!! 몽 !!!!」 + 목소리 */
const MONGA={pool:[],i:0,play(rate=1){if(S&&S.opt&&S.opt.mute)return;try{if(!this.pool.length)for(let k=0;k<4;k++){const a=new Audio('assets/sfx/mong.mp3?v=1');a.preload='auto';this.pool.push(a)}const a=this.pool[this.i++%4];a.volume=Math.max(0,Math.min(1,.066*(typeof sfxV==='function'?sfxV():1)));a.preservesPitch=a.webkitPreservesPitch=false;a.playbackRate=rate;a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}};
const mmList=()=>S&&S.mtax&&S.mtax.mons||[],MMT=1900,MMG=640; // 말하는 시간 · 두 번째 「몽」까지 간격(ms)
const mmBusy=()=>CUT.on||SQ.busy||EP0.run&&!(S.ep0&&S.ep0.tut)||EP1.busy;
const mmObj=i=>{const s=MMS[i];return{id:'mmong',i,n:'메타몽 · 말 걸기',r:[s.x-.02,s.y-.05,s.x+.02,s.y+.01],door:[s.x,s.y]}};
/* 화면에서 메타몽을 눌렀는지 */
function mmHit(x,y){if(mmBusy())return;const P=T2P[T2.pan],h=(P.cs||.07)*1.1,w=h/1.33*.62;let b=null,bd=9;mmList().forEach((m,i)=>{const s=MMS[i];if(m.p!==T2.pan||!s||s.p!==m.p)return;if(Math.abs(x-s.x)<w&&y<s.y+h*.15&&y>s.y-h*.85){const d=Math.hypot(x-s.x,y-s.y);if(d<bd){bd=d;b=i}}});return b==null?undefined:mmObj(b)}
/* 건물·NPC가 가까이 없을 때만 메타몽이 말 걸기 대상이 됨 */
{const _n=t2Near;t2Near=()=>{const o=_n();if(o||mmBusy())return o;let b=null,bd=(T2P[T2.pan].cs||.07)*.75;mmList().forEach((m,i)=>{const s=MMS[i];if(m.p!==T2.pan||!s||s.p!==m.p)return;const d=Math.hypot((s.x-T2.x)*1.33,s.y-T2.y);if(d<bd){bd=d;b=i}});return b==null?null:mmObj(b)}}
function mmTalk(i){const s=MMS[i],now=performance.now();if(!s||s.tk&&now-s.tk<MMT-250)return;s.tk=now;s.a='idle';s.t0=now;s.tx=null;s.until=now+MMT+900;const v=.94+((i*7)%9)*.02;MONGA.play(v);setTimeout(()=>MONGA.play(v*1.06),MMG)}
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='mmong'){mmTalk(o.i);return true}return _i(o)}}
/* 말풍선 (캐릭터보다 위에) */
function mmBubble(x,r){const now=performance.now(),P=T2P[T2.pan],sz=r.h*(P.cs||.07)*1.6*.62,h=sz;mmList().forEach((m,i)=>{const s=MMS[i];if(m.p!==T2.pan||!s||!s.tk)return;const e=now-s.tk;if(e>MMT)return;const two=e>=MMG,q=two?e-MMG:e,pop=q<140?.7+.45*q/140:q<230?1.15-.15*(q-140)/90:1,al=Math.min(1,(MMT-e)/250),t=two?'몽 !!!! 몽 !!!!':'몽 !!!!',fs=Math.max(12,sz*.3)*pop,px=r.ox+s.x*r.w+(q<320?Math.sin(q/22)*sz*.02:0),py=r.oy+s.y*r.h-h*1.18-fs;
 x.save();x.globalAlpha=al;x.font=`900 ${fs}px GameKR,"Nanum Gothic","Malgun Gothic",sans-serif`;x.textAlign='center';x.textBaseline='middle';const w=x.measureText(t).width+fs*1.1,hh=fs*1.75;x.fillStyle='#fffafd';x.strokeStyle='#8a4ab0';x.lineWidth=Math.max(2,fs*.12);x.beginPath();x.roundRect(px-w/2,py-hh/2,w,hh,hh*.45);x.fill();x.stroke();x.beginPath();x.moveTo(px-fs*.32,py+hh/2-x.lineWidth*.4);x.lineTo(px,py+hh/2+fs*.5);x.lineTo(px+fs*.32,py+hh/2-x.lineWidth*.4);x.fill();x.beginPath();x.moveTo(px-fs*.32,py+hh/2);x.lineTo(px,py+hh/2+fs*.5);x.lineTo(px+fs*.32,py+hh/2);x.stroke();x.fillStyle='#7a2a9a';x.fillText(t,px,py+fs*.05);x.restore()})}
/* 납부 알림 */
function mtaxPoll(){const M=S.mtax;if(!M||!M.on||!mtaxDue()||M.ntf===M.next)return;if(SCREEN!=='village'||CUT.on||EP1.busy||modalOpen())return;M.ntf=M.next;save();epHudUpd();
 EP1.busy=1;epW('님앙!! 세금 낼 시간임!!','마스터님이 세금 요청함!','얼마 낼지 정하셈!').then(()=>{EP1.busy=0;openTax()})}
/* 납부 UI (assets/ui/tax.webp 1536x1024) */
const TXS={sel:2};
const TXROW=[298,371,443,517,593,670],TXRH=[62,62,64,68,64,75];
/* 칸보다 긴 글자는 잘리거나 옆 그림을 덮지 않게 줄여요 */
function txFit(st){requestAnimationFrame(()=>st.querySelectorAll('.txms,.txnd,.txv').forEach(b=>{const E=[...b.querySelectorAll('b,small')].concat(b.firstChild&&b.firstChild.nodeType===3?[b]:[]);for(let i=0;i<12&&(b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1);i++)E.forEach(e=>e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*.93/st.clientWidth*100+'cqw')}))}
function openTax(o={}){if(!S.mtax||!S.mtax.on)return toast('아직 해금되지 않았어요');mmSync();closeModal();const W=1536,H=1024,st=uiOv('taxov','assets/ui/tax.webp?v=2',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),M=S.mtax,due=mtaxDue(),T=MTAX_T[TXS.sel];
 const ms=MTAX_MS(M.ms),prevMs=M.ms?MTAX_MS(M.ms-1):0,pr=Math.max(0,Math.min(1,(M.total-prevMs)/(ms-prevMs))),left=Math.max(0,M.next-S.day);
 let h=`<button class="txx" style="${X(1398,88,92,92)}" data-tx="close" aria-label="닫기"></button>`;
 h+=`<div class="txgold" style="${X(500,749,420,28)}">보유 골드 <b>${S.gold.toLocaleString()}</b></div>`;
 MTAX_T.forEach((t,i)=>{const on=i===TXS.sel,poor=S.gold<t.g,rw=mtRw(t.r);h+=`<button class="txrow ${on?'on':''} ${poor?'poor':''}" style="${X(494,TXROW[i]+2,428,TXRH[i]-4)}" data-tx="sel" data-v="${i}"><i class="ck"></i><b>${t.g.toLocaleString()} 골드</b><small>메타몽 +1${mtRwS(t.r).map(x=>' · '+x).join('')}</small></button>`});
 h+=`<div class="txv" style="${X(1275,304,160,48)}">${M.cnt}회<small>누적 ${M.total.toLocaleString()}G</small></div><div class="txv" style="${X(1275,376,160,48)}">${S.mongs||0}마리</div>`;
 h+=`<div class="txms" style="${X(1052,556,196,62)}">${Math.max(0,ms-M.total).toLocaleString()} 골드 더<small>누적 ${ms.toLocaleString()}G 달성 시 보상 상자</small></div>`;
 h+=`<div class="txbar" style="${X(1004,622,428,30)}"><i style="width:${pr*100}%"></i></div>`;
 h+=`<div class="txnd" style="${X(1138,760,142,76)}">${due?'<b class="due">납부일이에요!</b>':`<b>D-${left}</b>`}<small>${M.next}일차</small>${M.last?`<small>지난 납부 ${M.last}일차</small>`:''}</div>`;
 const can=due&&S.gold>=T.g&&!o.tut;
 h+=`<button class="txpay ${can?'':'off'}" style="${X(500,800,425,104)}" data-tx="pay">${o.tut?'':`<small>${due?(S.gold<T.g?'골드가 부족해요':`${T.g.toLocaleString()}골드 납부`):`다음 납부일 ${M.next}일차 (D-${left})`}</small>`}</button>`;
  st.innerHTML=h;txFit(st);st.parentNode.classList.toggle('tut',!!o.tut);
 st.onclick=e=>{const b=e.target.closest('[data-tx]');if(!b||o.tut&&b.dataset.tx!=='x')return;const k=b.dataset.tx;
  if(k==='close'){st.parentNode.remove();return}
  if(k==='sel'){TXS.sel=+b.dataset.v;try{SFX.play('ui')}catch(_){}return openTax(o)}
  if(k==='pay'){if(!mtaxDue())return toast(`다음 납부일은 ${S.mtax.next}일차예요 (D-${S.mtax.next-S.day})`);const T=MTAX_T[TXS.sel];if(S.gold<T.g)return toast('골드가 부족해요');
   mtaxConfirm(T).then(okk=>{if(!okk)return;const got=mtaxPay(TXS.sel);if(!got)return toast('납부할 수 없어요');try{SFX.play('coin')}catch(_){}/* 납부 빵빠레도 뺌(2026-12-24) */try{rTop()}catch(_){}openTax(o);
    EP1.busy=1;epW('님앙!! 세금 납부 완료임!!','마스터님 좋아하심!!','마을에 메타몽 한 마리 추가됨!!').then(()=>{EP1.busy=0;if(got.length)toast('납부 보상: '+got.join(' · '))})})}}}
function mtaxConfirm(T){return new Promise(res=>{const d=cutOv('txcf');d.innerHTML=`<div class="cf"><b>세금 납부</b><p><em>${T.g.toLocaleString()}골드</em>를 납부할까요?<br><small>보유 ${S.gold.toLocaleString()} → ${(S.gold-T.g).toLocaleString()}골드</small></p><p class="rw">받는 보상: 메타몽 +1${mtRw(T.r).map(s=>' · '+s).join('')}</p><div class="row"><button data-c="0">취소</button><button class="pri" data-c="1">납부하기</button></div></div>`;d.onclick=e=>{const b=e.target.closest('[data-c]');if(!b&&e.target!==d)return;d.remove();res(!!(b&&b.dataset.c==='1'))}})}
async function mtaxTutorial(){openTax({tut:1});const ov=$('#taxov');if(!ov)return;EP0.dlgSide=1;const st=ov.querySelector('.uist'),W=1536,H=1024;
 const hl=(x,y,w,h)=>{let d=st.querySelector('.txhl');if(!d){d=document.createElement('div');d.className='txhl';st.appendChild(d)}d.setAttribute('style',PX(x,y,w,h,W,H))};
 hl(490,240,436,512);await epW('님앙 여기서 낼 금액 고르면 됨!','누르면 선택됨 ㅎㅎ');
 hl(680,296,246,454);await epW('많이 낼수록 보상 좋아짐!!','옆에 적혀있음! 몽의 흉내는 용병 레벨 확 올려줌 ㅎㅎ');
 hl(972,240,486,200);await epW('여기는 낸 횟수랑 마을 메타몽 수임!','한번 낼때마다 메타몽 한마리씩 늘어남!! 금액 상관없음!');
 hl(972,468,486,212);await epW('누적으로 많이 내면 상자 보상도 줌!!');
 hl(972,694,486,180);await epW('다음 납부일은 여기 나옴!','7일마다 마스터님이 요청함! 그때 워치가 알려줌 ㅎㅎ');
 hl(494,790,436,124);await epW('납부일 되면 이 버튼 누르면 됨!','지금은 아직 아님 ㅎㅎ 나중에 길드 3층 마스터님한테 말걸어도 열림!');
 EP0.dlgSide=0;ov.remove()}

/* 계정·클라우드 저장(auth.js·cloud.js)이 쓰는 연결 통로 — 게임 코드는 블록 안에 있어서 밖에서 직접 못 봐요 */
