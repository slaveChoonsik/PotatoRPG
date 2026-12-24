/* ===================== 서브퀘스트 (SQ) 공통 + SUB QUEST #01 「유기몽」 =====================
   - 서브퀘스트는 번호와 관계없이 각자 발동조건을 가지며, S.sq[ID]에 따로 저장돼요.
   - 상태: LOCKED → AVAILABLE → STARTED → VISIT_MASTER → MASTER_DIALOGUE → PET_ACQUIRED → PET_TUTORIAL → COMPLETED */
const SQ={busy:0};
const sqQ=id=>{S.sq=S.sq||{};return S.sq[id]};
const sqSet=(id,o)=>{S.sq=S.sq||{};S.sq[id]=Object.assign(S.sq[id]||{},o);save()};
const MGS=t=>({n:'메타몽',f:'assets/pet/mong1_body.png?v=1',t});
EPA.mongp={im:'assets/pet/mong1.png?v=1',cw:64,ch:64,ref:118,foot:3,runR:0,F:{idle:[0,1,2,3],run:[4,5,6,7,8,9],happy:[0,1,2,3]}};
/* 펫 시스템 해금 여부 (이미 펫을 가진 기존 세이브는 해금 상태로 유지) */
function petOk(){if(S.petUnlock)return true;if(S.pets&&S.pets.length&&!(S.sq&&S.sq.SQ_001)){S.petUnlock=1;return true}return false}
{const _d=petDrop;petDrop=boss=>{if(!petOk())return;return _d(boss)}}
/* 서브퀘스트 목표(워치·화살표) — 메인 에피소드 목표가 없을 때만 */
const SQARW={master:{camp:[.5,.88],plaza:[.29,.42],north:[.17,.95],west:[.78,.34],east:[.04,.5],south:[.5,.03],ghq1:[.91,.32],ghq2:[.79,.31],ghq3:[.5,.46]}};
function sqObj(t,arw){const Q=sqQ('SQ_001');if(!Q)return;Q.obj=t||null;Q.arw=arw||null;if(!epCur())CUT.arrow=arw||null;save();try{epHudUpd()}catch(e){}}
/* 서브퀘스트 알림 카드 */
function sqCard(top,title,sub){return new Promise(res=>{try{SFX.play('event')}catch(e){}const d=cutOv('sqcard');d.innerHTML=`<div class="c"><small>${esc(top)}</small><b>${esc(title)}</b>${sub?`<i>${esc(sub)}</i>`:''}</div>`;d.classList.add('in');setTimeout(()=>{d.classList.remove('in');d.classList.add('out');setTimeout(()=>{d.remove();res()},450)},window.EP0AUTO?900:2300)})}
/* 얼굴 확대 컷 (메타몽 / 의사맨) */
function sqZoom(src,cls=''){return new Promise(res=>{const d=cutOv('sqzoom',cls);d.innerHTML=`<div class="bg"></div><img src="${src}" alt=""><i class="ln"></i>`;void d.offsetWidth;d.classList.add('on');setTimeout(res,700)})}
function sqZoomHide(){const d=$('#sqzoom');if(!d)return wait(1);d.classList.remove('on');return wait(400).then(()=>d.remove())}
/* ---- 임시 동행(의사맨·메타몽): 퀘스트 중 자유 이동에서도 뒤따라와요. 맵을 바꾸면 주인공 곁에 다시 나타나요 ---- */
const SQC={on:0,trail:[]};
function sqCompOn(){SQC.on=1;SQC.trail=[];for(const [id,k,gx] of [['doc','doc',-.05],['mongc','mongp',-.09]]){const q=cutSnap(T2P[T2.pan],T2.x+gx,T2.y+.01);if(!CUT.acts[id]||CUT.acts[id].pan!==T2.pan)cutAct(id,k,q[0],q[1],'idle');CUT.acts[id].pan=T2.pan}}
function sqCompOff(){SQC.on=0;delete CUT.acts.doc;delete CUT.acts.mongc}
function sqTick(dt){if(!SQC.on||CUT.on)return;const L=SQC.trail,l=L[L.length-1];if(!l||l[2]!==T2.pan||Math.hypot((l[0]-T2.x)*1.33,l[1]-T2.y)>.004)L.push([T2.x,T2.y,T2.pan]);if(L.length>300)L.shift();
 const now=performance.now();let gap=.06;for(const id of ['doc','mongc']){const a=CUT.acts[id];if(!a){sqCompOn();return}
  if(a.pan!==T2.pan){const q=cutSnap(T2P[T2.pan],T2.x-.04,T2.y+.01);a.x=q[0];a.y=q[1];a.pan=T2.pan;SQC.trail=[[T2.x,T2.y,T2.pan]];continue}
  let acc=0,tgt=null,prev=[T2.x,T2.y];for(let i=L.length-1;i>=0;i--){if(L[i][2]!==T2.pan)break;const sd=Math.hypot((L[i][0]-prev[0])*1.33,L[i][1]-prev[1]);if(acc+sd>=gap){const k=sd?(gap-acc)/sd:0;tgt=[prev[0]+(L[i][0]-prev[0])*k,prev[1]+(L[i][1]-prev[1])*k];break}acc+=sd;prev=L[i]}
  let mv=false;if(tgt){const dx=(tgt[0]-a.x)*1.33,dy=tgt[1]-a.y,d=Math.hypot(dx,dy);if(d>.0015){const v=Math.min(.34,Math.max(.12,d*7)),st=Math.min(d,v*dt);a.x+=dx/d*st/1.33;a.y+=dy/d*st;mv=st>.0004;if(Math.abs(dx)>.01)a.flip=a.k==='doc'?(dx>0?1:0):(dx<0?1:0)}}
  if(mv||T2.mv){a._still=0;if(a.anim!=='run'){a.anim='run';a.t0=now}a.ms=a.k==='doc'?95:90}else{a._still=a._still||now;if(a.anim==='run'&&now-a._still>220){a.anim='idle';a.t0=now;a.ms=a.k==='doc'?260:200}}
  gap+=.05}}
/* 진짜 펫 메타몽과 임시 동행 메타몽이 같이 나오지 않게 */
{const _p=petDraw;petDraw=(x,r,t,P)=>{if(SQC.on&&S.petOn==='mong1')return;return _p(x,r,t,P)}}
/* ---- 메타몽 지급 + 펫 시스템 해금 + 퀘스트 상태 + 지급 기록을 한 번에 저장 (최초 1회) ---- */
async function sqGrantMong(){const Q=sqQ('SQ_001');if(Q&&Q.granted)return true;S.pets=S.pets||[];const had=S.pets.includes('mong1');if(!had)S.pets.push('mong1');S.petUnlock=1;S.petNew=1;
 S.sq.SQ_001=Object.assign(Q||{},{st:'PET_ACQUIRED',granted:1,grantAt:Date.now(),dupe:had?1:0});
 try{save()}catch(e){}let ok=false;try{const sv=JSON.parse(localStorage.getItem(KEY)||'{}');ok=!!(sv.sq&&sv.sq.SQ_001&&sv.sq.SQ_001.granted&&sv.pets&&sv.pets.includes('mong1'))}catch(e){}
 if(window.CLOUD&&CLOUD.flush){try{await Promise.race([CLOUD.flush(),wait(3500)])}catch(e){}}
 return ok}
function sqPetAcq(){return new Promise(res=>{try{SFX.play('genesis');setTimeout(()=>SFX.play('fanfare'),300)}catch(e){}const d=cutOv('petacq');
 let sp='';for(let i=0;i<18;i++)sp+=`<span style="left:${(i*41)%100}%;top:${(i*29)%90}%;animation-delay:${(i*.17)%2}s">${i%3?'✦':'♥'}</span>`;
 d.innerHTML=`<div class="pa"><div class="sp">${sp}</div><h2>신규 펫 획득!</h2><div class="pic"><img src="assets/pet/mong1_body.png?v=1" alt="유기몽"></div><b class="nm">유기몽 <small>× 1마리</small></b><div class="st">${'★'.repeat(PETG.mong1||1)}</div><p class="sv">✔ 자동 저장 완료</p><button>확인</button></div>`;
 let gone=0;const go=()=>{if(gone)return;gone=1;d.classList.add('out');setTimeout(()=>{d.remove();res()},400)};d.querySelector('button').onclick=go;setTimeout(()=>{d.onclick=go},500);if(window.EP0AUTO)setTimeout(go,1400)})}
function sqDoneCard(){return sqDone('01','유기몽','<span>획득 보상</span><p><img src="assets/pet/mong1_body.png?v=1" alt="">펫 유기몽 × 1</p><p>🐾 펫 시스템 영구 해금</p>','사기꾼 메타몽이 새 가족이 되었다.')}
function sqRun(fn){if(SQ.busy)return;SQ.busy=1;(async()=>{try{await fn()}catch(e){console.error('SQ',e);try{cutEnd()}catch(_){}}finally{SQ.busy=0}})()}
/* SCENE 01~02 : 주인공 숙소 */
async function sq1Start(){sqSet('SQ_001',{st:'STARTED'});epClear();cutStart();window.__bgmForce='ep0calm';
 await cutGo('camp',.745,.775,2);await cutFade(0,500);await sqCard('SUB QUEST #01','유기몽','서브퀘스트 발생!');
 for(let i=0;i<3;i++){try{SFX.play('door')}catch(e){}await wait(330)}await epSay(IN('…누구지? 아침부터.'));
 cutAct('doc','doc',.66,.80,'idle',{flip:1});cutAct('mongc','mongp',.62,.81,'idle',{flip:0});cutFace('me',3);await wait(300);cutEmo('doc','e:angry',1600);
 await epSay(DO('님아 일어났음?'),ME('…아침부터 무슨 일이세요?'));try{MONGA.play()}catch(e){}cutEmo('mongc','e:heart',1200);await epSay(MGS('몽.'),ME('이건 뭐예요?'),DO('님아 나 어제 사기당했음.'),ME('무슨 사기요?'),DO('어제 퇴근하는데 개예쁜 여자 한 명이 있었음.'),DO('근데 나한테 먼저 다가오는 거임.'),DO('솔직히 좀 당황했음. 아무리 내가 잘생겼어도 이 정도일 줄은 몰랐음.'));
 await wait(700);await epSay(ME('…….'));await epSay(DO('아무튼 같이 밥 먹으러 갔음.'),DO('근데 밥 다 먹고 나니까 갑자기 이렇게 변하는 거임.'));
 await sqZoom('assets/pet/mong1_body.png?v=1','mong');await epSay(MGS('몽!'),DO('이 새끼였음.'));await sqZoomHide();
 await wait(600);await epSay(ME('…….'));await epSay(DO('밥값도 내가 냈음.'),DO('심지어 곱빼기 처먹었음.'));cutEmo('mongc','e:shine',1400);await wait(500);await epSay(DO('진짜 악질임.'));
 /* SCENE 02 */
 await epSay(IN('서대문구는 대머리가 메타몽에게 삥 뜯기는 동네구나….'));await wait(800);
 try{MONGA.play()}catch(e){}await epSay(MGS('몽!'),DO('근데 이 녀석을 어쩌면 좋을지 모르겠음.'),DO('마스터님한테 물어보러 가셈.'),ME('…제가요?'),DO('ㄴㄴ 같이 가는 거임.'),ME('나는 왜?'));
 await sqZoom('assets/u/doctor_full.png?v=1','doc docfull');await epSay(DO('동료임.'));await sqZoomHide();await wait(500);await epSay(ME('…….'));
 await cutFade(1,500);await wait(250);await cutFade(0,500);
 sqSet('SQ_001',{st:'VISIT_MASTER',heard:1});cutEnd();window.__bgmForce=undefined;sqCompOn();
 await sqCard('퀘스트 갱신','의사맨과 함께 길드 마스터 찾아가기','✔ 의사맨의 이야기 듣기');sqObj('의사맨과 함께 길드 3층 마스터실 가기',SQARW.master)}
/* SCENE 04~06 : 마스터실 */
async function sq1Master(){sqSet('SQ_001',{st:'MASTER_DIALOGUE'});sqObj(null,null);SQC.on=0;cutStart();window.__bgmForce='ep0calm';
 await cutWalk('me',.5,.46,{spd:.15});cutFace('me',0);for(const [id,x,y] of [['doc',.42,.5],['mongc',.45,.54]]){const a=CUT.acts[id];if(a){a.pan='ghq3';await cutWalk(id,x,y,{spd:.25})}else cutAct(id,id==='doc'?'doc':'mongp',x,y,'idle')}
 CUT.acts.doc.flip=1;await cutCam(.48,.42,600);
 await epSay(DY('무슨 일이야?'),DO('마스터님. 저 어제 사기당했음.'),DY('사기?'),DO('어제 퇴근하다가 개예쁜 여자를 만났음. 먼저 다가오길래 같이 밥 먹으러 갔음.'),DO('근데 밥 다 먹고 나니까 메타몽으로 변했음.'));
 {const m=CUT.acts.mongc;await cutWalk('mongc',.47,.45,{spd:.3});m.anim='happy'}try{MONGA.play()}catch(e){}cutEmo('mongc','e:shine',1400);await epSay(MGS('몽!'));
 await wait(1100);cutEmo('doya','e:q',1600);await wait(500);await epSay(DY('…? 그래서?'));
 cutEmo('doc','e:angry',2200);try{SFX.play('shout')}catch(e){}await epSay(Object.assign(DO('아니!! 이 자식한테 삥 뜯겼다고요!!'),{shk:1}),Object.assign(DO('밥값도 내가 냈음!! 곱빼기까지 처먹었음!!'),{shk:1}));
 cutEmo('mongc','e:heart',1500);await epSay(MGS('몽~♪'));await wait(500);await epSay(ME('…….'));await wait(400);
 /* SCENE 05 */
 await epSay(DY('키우면 되잖아.'));await wait(700);await epSay(DO('…….'),DO('나에게 사기 친 놈과 함께할 수 없음….'));
 cutFace('doc',1);CUT.acts.doc.flip=1;await wait(500);cutEmo('me','e:q',1300);await epSay(ME('…왜요?'));
 await cutWalk('mongc',.5,.52,{spd:.3});cutFace('me',2);await epSay(DO('님이 키우셈.'),ME('?'),DO('잘 부탁함.'),ME('아니, 잠깐만요.'));
 cutEmo('mongc','e:heart',1800);try{MONGA.play()}catch(e){}await epSay(MGS('몽~!'));await wait(500);await epSay(ME('…….'));
 cutEmo('doc','e:shine',1500);await epSay(DO('좋은 주인 만나서 다행임.'),IN('유기하는 거잖아….'));
 /* SCENE 06 : 지급 → 저장 → 획득 화면 */
 epWatchFx('buzz');try{SFX.play('ep0ping');SFX.play('event')}catch(e){}await wait(500);
 const ok=await sqGrantMong();if(!ok){await epW('님아 저장이 안 됐음…','잠깐 있다 다시 마스터님한테 말 거셈.');sqSet('SQ_001',{st:'VISIT_MASTER'});cutCamBack(400);cutEnd();sqCompOn();return}
 delete CUT.acts.mongc;await cutFade(.85,500);await sqPetAcq();await cutFade(0,400);try{toast('자동 저장 완료 ✔')}catch(e){}
 await sq1After()}
async function sq1After(){if(!CUT.on)cutStart();if(T2.pan==='ghq3'&&!CUT.acts.doc)cutAct('doc','doc',.42,.5,'idle',{flip:1});
 await epSay(ME('…어?'));await epW('님아 축하함. 펫 생겼음.');await epSay(ME('아니, 저 키운다고 한 적 없는데요.'));await epW('이미 등록 완료됐음.');await epSay(ME('제 말 듣고 있어요?'));
 await epW('참고로 세이브도 했음.');await wait(500);await epSay(ME('…….'));
 await epW('이제부터 펫 기능 이용 가능함.','펫은 님이랑 같이 모험하는 소중한 동료임.','춘식이워치에 펫 메뉴 생겼으니까 확인하셈.','거기서 보유한 펫 확인하고 같이 다닐 펫 고르면 됨.','펫마다 능력도 다름. 잘 활용하셈.');
 await epSay(ME('…….'));await epW('그리고 한번 가족이 됐으면 끝까지 책임지셈.');
 if(CUT.acts.doc)cutFace('me',3);await wait(500);await epSay(DO('왜 나 봄?'),DY('좋겠다. 메타몽도 생기고.'),MGS('몽~♡'),IN('이 동네는 대체 뭘까….'));
 await epUnlock('펫 시스템 해금!','이제 펫과 함께 모험할 수 있습니다!');
 sqSet('SQ_001',{st:'PET_TUTORIAL',tut:1});cutCamBack(400);cutEnd();window.__bgmForce=undefined;await sq1Tut()}
/* SCENE 07 : 펫 튜토리얼 (중간에 꺼도 그 단계부터) */
const SQHL={sel:null};setInterval(()=>{document.querySelectorAll('.tuthl').forEach(e=>{if(!SQHL.sel||!e.matches(SQHL.sel))e.classList.remove('tuthl')});if(SQHL.sel)document.querySelectorAll(SQHL.sel).forEach(e=>e.classList.add('tuthl'))},250);
async function sq1Tut(){const Q=()=>sqQ('SQ_001'),st=n=>{Q().tut=n;save()};const until=f=>epWaitFor(f);
 if(Q().tut<=1){SQHL.sel='.ep0w';EP0.ev={};await epW('님아 일단 춘식이워치 여셈.');sqObj('춘식이워치 열기',null);await until(()=>EP0.ev['w:menu']||$('#wmenu'));st(2)}
 if(Q().tut<=2){if(!$('#wmenu'))wmenuOpen();SQHL.sel='#wmenu [data-w="pets"]';await epW('펫 메뉴 새로 생겼음. 눌러보셈.');sqObj('펫 메뉴 열기',null);await until(()=>$('.petg'));st(3)}
 if(Q().tut<=3){if(!$('.petg'))ACT.pets();SQHL.sel='.petc[data-v="mong1"]';await epW('여기 님이 키우는 펫들 나오는 거임.','지금은 메타몽 한 마리 있음. 눌러보셈.');sqObj('메타몽 눌러보기',null);await until(()=>PETSEL.k==='mong1'&&$('.petd'));st(4)}
 if(Q().tut<=4){if(!$('.petg'))ACT.pets();PETSEL.k='mong1';if($('.petg'))ACT.pets();SQHL.sel='.petd [data-act="petset"][data-v="mong1"]';await epW('같이 데리고 다닐 펫은 동행 설정하면 됨.','메타몽 데리고 다니셈.');sqObj('메타몽 동행 설정하기',null);await until(()=>S.petOn==='mong1');Q().petSet=1;st(5)}
 if(Q().tut<=5){SQHL.sel='#modal .mhead [data-act="close"]';await epW('설정했으면 메뉴 닫으셈.');sqObj('펫 메뉴 닫기',null);await until(()=>!modalOpen());SQHL.sel=null;await wait(500);
  epClear();cutStart();if(T2.pan==='ghq3')cutAct('doc','doc',.42,.5,'idle',{flip:1});T2.pet=null;await wait(700);
  await epW('ㅇㅇ 설정 끝났음.','이제 어디 가든 님 따라다님.','좋은 주인 되셈. 유기하면 안 됨.');
  if(CUT.acts.doc)await epSay(DO('님아 축하함.'),ME('…진짜 양심 없으시네요.'),DO('동료끼리 그러는 거 아님.'));await epSay(MGS('몽~!'));
  st(6)}
 /* 완료 카드가 뜬 사이에 게임을 끄면 tut=6으로만 저장돼 영영 안 끝나던 것: 6단계면 카드부터 이어서 완료 */
 if(Q().tut>=6&&Q().st!=='COMPLETED'){await sqDoneCard();sqSet('SQ_001',{st:'COMPLETED',done:1,doneDay:S.day});sqObj(null,null);sqCompOff();if(CUT.on)cutEnd();render()}}
/* 펫 메뉴: 카드를 누르면 선택 → 「동행 설정」 버튼으로 데려가기 */
const PETSEL={k:null};
queueMicrotask(()=>{ACT.pets=()=>{if(!petOk()){toast('아직 펫이 없어요.');return}S.pets=S.pets||[];if(S.petNew){S.petNew=0;save()}const k=PETSEL.k&&S.pets.includes(PETSEL.k)?PETSEL.k:null;
 modal(`<div class="mhead"><h2>🐾 펫 (${S.pets.length}/${Object.keys(PETS).length})</h2><button data-act="close">닫기</button></div><p class="dim">펫을 눌러 정보를 보고 「동행 설정」으로 데리고 다녀요. 펫은 보스를 쓰러뜨리면 가끔 떨어뜨려요.</p>
 ${k?`<div class="petd"><img src="assets/pet/${k}_ic.png?v=2" alt=""><div><b>${PETS[k]}</b><small>${'★'.repeat(PETG[k]||1)} · ${petBTxt(k)}${S.petOn===k?' · 동행 중':''}</small></div>${S.petOn===k?'<button data-act="petset" data-v="">쉬게 하기</button>':`<button class="pri" data-act="petset" data-v="${k}">동행 설정</button>`}</div>`:''}
 <div class="petg">${Object.entries(PETS).map(([p,n])=>{const has=S.pets.includes(p);return `<button class="petc ${S.petOn===p?'on':''} ${k===p?'sel':''} ${has?'':'lock'}" data-v="${p}" ${has?`data-act="petsel"`:'disabled'}><img src="assets/pet/${p}_ic.png?v=2" alt=""><b>${has?n:'???'}</b><small>${has?(S.petOn===p?'동행 중':'★'+(PETG[p]||1)):'미획득'}</small><em class="petbf">${petBTxt(p)}</em></button>`}).join('')}</div>`)};
 ACT.petsel=v=>{PETSEL.k=v;try{SFX.play('ui')}catch(e){}ACT.pets()};
 ACT.petset=v=>{S.petOn=v||null;T2.pet=null;save();if(v)toast(`${PETS[v]}와(과) 함께 다녀요!`);ACT.pets()}});
/* 춘식이워치 메뉴 */
function wmenuOpen(){EP0.ev['w:menu']=1;let d=$('#wmenu');if(d){d.remove();return}d=document.createElement('div');d.id='wmenu';
 d.innerHTML=`<div class="wm"><b class="t">춘식이워치</b><button data-w="quest">📜 퀘스트</button><button data-w="bag">🎒 가방</button>${petOk()?`<button data-w="pets">🐾 펫${S.petNew?'<i>NEW</i>':''}</button>`:''}${S.mtax&&S.mtax.on?`<button data-w="tax" class="${mtaxDue()?'due':''}">💰 세금${mtaxDue()?'<i>!</i>':''}</button>`:''}<button data-w="x" class="x">닫기</button></div>`;
 d.onclick=e=>{const b=e.target.closest('[data-w]');if(!b){if(e.target===d)d.remove();return}const w=b.dataset.w;d.remove();try{SFX.play('ui')}catch(_){}
  if(w==='quest')openQlog();else if(w==='bag')openBag();else if(w==='pets')ACT.pets();else if(w==='tax')openTax()};
 document.body.appendChild(d)}
queueMicrotask(()=>{const _w=ACT.ep0w;ACT.ep0w=()=>{if(S.ep0&&!S.ep0.done)return _w();if(CUT.on)return;wmenuOpen()}});
/* 마스터실에서 도야에게 말 걸기 */
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='gmaster'&&!doyaOut()){const Q=!mainOn()&&S.sq&&S.sq.SQ_001;if(Q&&(Q.st==='VISIT_MASTER'||Q.st==='MASTER_DIALOGUE')&&!Q.granted){sqRun(sq1Master);return true}}return _i(o)}}
/* 발동·이어하기 */
function sqPoll(){try{if(typeof S==='undefined'||!S||SQ.busy||CUT.on||EP0.run||(typeof EP1!=='undefined'&&EP1.busy))return;
 if(!(S.ep1&&S.ep1.done))return;if(S.ep1.endDay==null){S.ep1.endDay=S.day;save()}
 S.sq=S.sq||{};let Q=S.sq.SQ_001;if(Q&&Q.granted&&Q.st!=='COMPLETED'&&S.pets&&S.pets.includes('mong')&&!S.pets.includes('mong1')){S.pets.push('mong1');if(S.petOn==='mong')S.petOn='mong1';save()}const vil=SCREEN==='village'&&!modalOpen()&&!$('#wmenu');
 if(!Q){S.sq.SQ_001={st:'AVAILABLE',d0:S.ep1.endDay};save();return}
 if(Q.st==='COMPLETED')return;
 if(mainOn()){if(SQC.on)sqCompOff();return} // 메인 EP 중엔 서브퀘 #01 대기 (끝나면 이어짐)
 if(Q.arw&&!epCur()&&!CUT.arrow)CUT.arrow=Q.arw;
 if(Q.st==='AVAILABLE'){if(vil&&S.day>Q.d0&&!epCur())sqRun(sq1Start);return}
 if(Q.st==='STARTED'){if(vil)sqRun(sq1Start);return}
 if(Q.st==='VISIT_MASTER'||Q.st==='MASTER_DIALOGUE'&&!Q.granted){if(Q.st!=='VISIT_MASTER')sqSet('SQ_001',{st:'VISIT_MASTER'});if(SCREEN==='village'&&!SQC.on)sqCompOn();if(!Q.obj)sqObj('의사맨과 함께 길드 3층 마스터실 가기',SQARW.master);return}
 if((Q.st==='MASTER_DIALOGUE'||Q.st==='PET_ACQUIRED')&&Q.granted){if(vil){SQC.on=0;delete CUT.acts.mongc;sqRun(async()=>{sqSet('SQ_001',{st:'PET_ACQUIRED'});epClear();await sq1After()})}return}
 if(Q.st==='PET_TUTORIAL'){if(vil){SQC.on=0;epClear();sqRun(sq1Tut)}return}}catch(e){console.error('sqPoll',e)}}
setInterval(sqPoll,600);

/* ===================== 서브퀘스트 공통 확장 (#05 감자인간 · #06 의사면허가 가지고싶어요. · #07 너임마번쩍) ===================== */
/* 대머리 계열 도트: 정장대머리 시트를 색만 바꿔 써요 (흑마법사 = 검보라 로브 톤) */
for(const k of ['baldB','baldC','baldD'])EPA[k]=Object.assign({},EPA.suit,{im:'assets/sq/'+k+'.png?v=1'});
EPA.dmage={im:'assets/sq/dmage2.png?v=1',cw:200,ch:200,ref:170,foot:8,runR:0,F:{idle:[0,0,1,0,0,4],stand:[0],back:[5],fw:[13,14,15,16,17,18],bw:[19,20,21,22,23,24],run:[25,26,27,28,29],sit:[0],doc:[30,31,32,33],point:[34,35,36],take:[30,31,32],puton:[34,35,36,37],nod:[1,2],cast:[34,35,36,37],read:[38,39]}};
EPA.polish={im:'assets/sq/polish.png?v=2',cw:256,ch:256,ref:700,foot:16,F:{idle:[0]}};
Object.assign(WALKERS,{dmage:1,baldB:1,baldC:1,baldD:1});
const BALDK={suit:1,dmage:1,baldB:1,baldC:1,baldD:1};
{const _f=cutFace;cutFace=(who,f)=>{const a=who!=='me'&&CUT.acts[who];if(a&&BALDK[a.k]&&a.k!=='suit'){a.anim=f===0?'back':f===2?'idle':'stand';a.flip=f===3?1:0;return}return _f(who,f)}}
{const _d=cutDirAnim;cutDirAnim=(a,dx,dy)=>{if(BALDK[a.k]&&a.k!=='suit'){const k0=a.k;a.k='suit';_d(a,dx,dy);a.k=k0;return}if(a.k==='polish')return;return _d(a,dx,dy)}}
/* 인물 그리기 확장: 오라(흑마법사) · 떨림 · 통통 뛰기 · 붉어짐 · 정수리 반짝임 */
function cutDrawX(x,a,E,im,fi,k,px,py,sz,chH,now){
 if(a.aura){x.save();x.globalCompositeOperation='lighter';const R_=chH*(.9+.08*Math.sin(now/300));const g=x.createRadialGradient(px,py-chH*.5,0,px,py-chH*.5,R_);g.addColorStop(0,'rgba(140,60,220,.42)');g.addColorStop(1,'rgba(60,10,120,0)');x.fillStyle=g;x.beginPath();x.ellipse(px,py-chH*.5,R_*.8,R_,0,0,7);x.fill();
  for(let j=0;j<9;j++){const ph=((now/1300)+j/9)%1,ax=px+Math.sin(j*2.1+now/700)*sz*.32,ay=py-ph*chH*1.3;x.fillStyle=`rgba(${j%2?190:120},${j%2?120:60},255,${(1-ph)*.85})`;x.beginPath();x.arc(ax,ay,chH*.03*(1-ph)+1,0,7);x.fill()}
  const g2=x.createRadialGradient(px,py,0,px,py,sz*.55);g2.addColorStop(0,'rgba(90,20,150,.55)');g2.addColorStop(1,'rgba(40,0,80,0)');x.fillStyle=g2;x.beginPath();x.ellipse(px,py,sz*.55,sz*.16,0,0,7);x.fill();x.restore()}
 let qx=px,qy=py;if(a.shake)qx+=(Math.random()-.5)*sz*.07*a.shake;if(a.hop)qy-=Math.abs(Math.sin(now/165+(a.ph||0)))*chH*.16;
 x.save();x.imageSmoothingEnabled=true;if(a.filter)x.filter=a.filter;if(a.alpha!=null)x.globalAlpha=a.alpha;x.translate(qx,qy);if(a.flip)x.scale(-1,1);x.drawImage(im,fi*E.cw,0,E.cw,E.ch,-E.cw*k/2,-(E.ch-E.foot)*k,E.cw*k,E.ch*k);x.restore();
 if(a.red){x.save();x.globalCompositeOperation='lighter';const hy=qy-chH*.72,g=x.createRadialGradient(qx,hy,0,qx,hy,chH*.32);g.addColorStop(0,`rgba(255,40,40,${.35*a.red})`);g.addColorStop(1,'rgba(255,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(qx,hy,chH*.32,0,7);x.fill();x.restore()}
 if(a.shine||a.k==='polish'){const per=a.k==='polish'?900:1500+(a.ph||0)*300,ph=((now+(a.ph||0)*977)%per)/per,al=Math.max(0,Math.sin(ph*Math.PI*2));if(al>.05){const hx=qx+(a.k==='polish'?chH*.06:chH*.08),hy=qy-(a.k==='polish'?chH*.21:chH*.98),s=chH*(a.k==='polish'?.13:.11)*(.6+al*.6)*(a.shine||1);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=al;x.fillStyle='#fff8c8';x.shadowColor='#ffe680';x.shadowBlur=s*1.4;x.beginPath();x.moveTo(hx,hy-s);x.lineTo(hx+s*.22,hy-s*.22);x.lineTo(hx+s,hy);x.lineTo(hx+s*.22,hy+s*.22);x.lineTo(hx,hy+s);x.lineTo(hx-s*.22,hy+s*.22);x.lineTo(hx-s,hy);x.lineTo(hx-s*.22,hy-s*.22);x.closePath();x.fill();x.restore()}}}
/* 서브퀘스트 목표: 활성 퀘스트 아무거나 */
const SQIDS=['SQ_001','SQ_005','SQ_006','SQ_007'];
function sqActObj(){if(!S||!S.sq)return null;for(const id of SQIDS){const Q=S.sq[id];if(Q&&Q.obj&&Q.st!=='COMPLETED')return Q}return null}
function sqObjOf(id,t,arw){const Q=sqQ(id);if(!Q)return;Q.obj=t||null;Q.arw=arw||null;if(!epCur())CUT.arrow=objArw();save();try{epHudUpd()}catch(e){}}
/* 화면 위 「지금 할 일」(epObjT)과 같은 퀘스트의 화살표: 진행 중 메인 EP → 앞 순서 서브퀘. 서브퀘 여러 개가 겹쳐도 글과 화살표가 다른 곳을 가리키지 않게 */
function objArw(){const M=(S.ep8&&!S.ep8.done&&S.ep8.obj&&S.ep8)||(S.ep6&&!S.ep6.done&&S.ep6.obj&&S.ep6)||(S.ep5&&!S.ep5.done&&S.ep5.obj&&S.ep5)||(S.ep4&&!S.ep4.done&&!S.ep4.wait&&S.ep4.obj&&S.ep4)||(S.ep3&&!S.ep3.done&&S.ep3.obj&&S.ep3)||(S.ep2&&!S.ep2.done&&S.ep2.obj&&S.ep2)||sqActObj();return M&&M.arw||null}
/* 공통 연출 */
function sqFlash(ms=500,col='#fff'){const d=cutOv('sqflash');d.style.cssText=`position:fixed;inset:0;z-index:9200;pointer-events:none;background:${col};opacity:1;transition:opacity ${ms}ms`;void d.offsetWidth;d.style.opacity=0;setTimeout(()=>d.remove(),ms+50)}
function sqDark(o,ms=1200){const d=cutOv('sqdark');d.style.cssText=`position:fixed;inset:0;z-index:40;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(30,0,50,.25),rgba(8,0,20,.82));transition:opacity ${ms}ms;opacity:${d.style.opacity||0}`;void d.offsetWidth;d.style.opacity=o;if(!o)setTimeout(()=>{if(d.style.opacity==='0')d.remove()},ms+50);return wait(ms)}
function sqPop(txt,sub,col='#ff5a5a'){return new Promise(res=>{const d=cutOv('sqpop');/* 2026-12-24 사용자: 골드 받을 때 글자만 떠서 허전 → 서브퀘 띠 그림 + 도박장 금화 무더기 그림을 뒷배경으로 */const gold=/골드/.test(txt+' '+(sub||''))||/^[+-]?\s*[\d,]+\s*G$/.test(String(txt).trim());/* 2026-12-25 사용자: '+500 G'처럼 큰 글자에 「골드」가 없으면 배경이 안 깔렸음 → 아래 줄·「숫자 G」도 봄 */d.className=gold?'gold':'';d.innerHTML=gold?`<i class="gr">GOLD</i><img class="gc" src="assets/casino/coins.webp" alt=""><b>${esc(txt)}</b>${sub?`<small>${esc(sub)}</small>`:''}`:`<b style="color:${col}">${esc(txt)}</b>${sub?`<small>${esc(sub)}</small>`:''}`;d.classList.add('in');setTimeout(()=>{d.classList.add('out');setTimeout(()=>{d.remove();res()},400)},window.EP0AUTO?900:2000)})}
function sqBig(txt){return new Promise(res=>{const d=cutOv('sqbig');d.textContent=txt;d.classList.add('in');setTimeout(()=>{d.classList.add('out');setTimeout(()=>{d.remove();res()},350)},window.EP0AUTO?700:1500)})}
function sqItemAcq(o){return new Promise(res=>{try{SFX.play('genesis');setTimeout(()=>SFX.play('fanfare'),300)}catch(e){}const d=cutOv('petacq','item');
 let sp='';for(let i=0;i<22;i++)sp+=`<span style="left:${(i*41)%100}%;top:${(i*29)%90}%;animation-delay:${(i*.17)%2}s">${i%3?'✦':'★'}</span>`;
 d.innerHTML=`<div class="pa"><div class="sp">${sp}</div><small class="top">${esc(o.top||'ITEM ACQUIRED')}</small><h2>${esc(o.title)}</h2><div class="pic">${o.html||`<img src="${o.img}" alt="">`}</div><b class="nm">${esc(o.name)}</b>${o.desc?`<p class="ds">${esc(o.desc)}</p>`:''}${o.saved?'<p class="sv">✔ 자동 저장 완료</p>':''}<button>확인</button></div>`;
 let gone=0;const go=()=>{if(gone)return;gone=1;d.classList.add('out');setTimeout(()=>{d.remove();res()},400)};d.querySelector('button').onclick=go;setTimeout(()=>{d.onclick=go},500);if(window.EP0AUTO)setTimeout(go,1400)})}
function sqDone(num,title,rows,quote){return new Promise(res=>{try{SFX.play('fanfare')}catch(e){}const d=cutOv('sqdone');
 const tmp=document.createElement('div');tmp.innerHTML=rows||'';const lab=(tmp.querySelector('span')||{}).textContent||'완료 보상';
 const its=[...tmp.querySelectorAll('p')].slice(0,4).map(p=>{const im=p.querySelector('img');let ic,tx=p.textContent.trim();
  if(im)ic=`<img src="${im.getAttribute('src')}" alt="">`;else{const m=tx.match(/^(\p{Extended_Pictographic}️?|✔)\s*/u);ic=m?`<i>${m[1]}</i>`:p.classList.contains('neg')?'<i>💸</i>':'<i>🎁</i>';if(m)tx=tx.slice(m[0].length)}
  return{ic,tx,neg:p.classList.contains('neg')}});
 const SL=['left:20.14%','left:35.92%','left:51.71%','left:67.49%'];
 d.innerHTML=`<div class="c"><img class="fr" src="assets/ui/sqdone.webp?v=1" alt="">
  <div class="rib" style="left:23.21%;top:19.6%;width:53.58%;height:7.77%">QUEST COMPLETE</div>
  <div class="np" style="left:22.35%;top:34.21%;width:55.89%;height:7.77%"><small>SUB QUEST #${num}</small><b>${esc(title)}</b></div>
  <div class="sc" style="left:21%;top:46.45%;width:58%;height:13.02%">${quote?`“${esc(quote)}”`:'서브퀘스트를 완료했어요!'}</div>
  <div class="lb" style="left:39.42%;top:63.27%;width:21.33%;height:3.79%">${esc(lab)}</div>
  ${its.map((o,k)=>`<div class="sl ${o.neg?'neg':''}" style="${SL[k]};top:69.19%;width:12.4%;height:13.02%">${o.ic}<em>${esc(o.tx)}</em></div>`).join('')}
  <button style="left:29.18%;top:87.95%;width:41.81%;height:9.72%">확인</button></div>`;
 /* 긴 제목은 이름판 안에 들어가게 줄여요 */
 {const b=d.querySelector('.np b'),fit=()=>{if(!b||!b.isConnected)return;b.style.fontSize='';b.style.whiteSpace='nowrap';const W=b.parentNode.clientWidth*.82,w=b.offsetWidth;if(w>W)b.style.fontSize=parseFloat(getComputedStyle(b).fontSize)*W/w+'px'};requestAnimationFrame(fit);try{document.fonts.ready.then(fit)}catch(e){}}
 let gone=0;const go=()=>{if(gone)return;gone=1;d.classList.add('out');setTimeout(()=>{d.remove();res()},400)};d.querySelector('button').onclick=go;setTimeout(()=>{d.onclick=go},500);if(window.EP0AUTO)setTimeout(go,1200)})}
/* 저장 확인(로컬 + 클라우드) */
async function sqCommit(check){try{save()}catch(e){}let ok=true;try{const sv=JSON.parse(localStorage.getItem(KEY)||'{}');ok=!check||check(sv)}catch(e){}if(window.CLOUD&&CLOUD.flush){try{await Promise.race([CLOUD.flush(),wait(3500)])}catch(e){}}return ok}
const sqBgm=v=>{window.__bgmForce=v};
const sqVil=()=>SCREEN==='village'&&!modalOpen()&&!$('#wmenu')&&!$('#petacq')&&!$('#sqdone');
/* 진행 조건 (역할을 섞지 말 것)
   sqFreeB() : 컷신·대화가 안 돌고 있음. 메인 EP.02~ 진행 확인과 마을 NPC 배치는 이것만 본다
   mainOn()  : 메인 EP가 진행 중. 새 메인 에피소드를 만들면 MAINEPS에 이름만 추가
   sqFree()  : 서브퀘스트를 시작·진행해도 됨. 서브퀘 코드에서만 쓴다 (메인 EP·NPC 배치에는 쓰지 말 것) */
const MAINEPS=['ep1','ep2','ep3','ep4','ep5','ep6'];
const mainOn=()=>MAINEPS.some(k=>S[k]&&!S[k].done&&!S[k].wait); // wait: 다음 날을 기다리는 중 (서브퀘는 할 수 있음)
const sqFreeB=()=>!epCur()&&!EP0.run&&!(typeof EP1!=='undefined'&&EP1.busy)&&!CUT.on&&!SQ.busy,sqFree=()=>sqFreeB()&&!mainOn();
/* 퀘스트 아이템 (가방 · 퀘스트 탭에 표시, 판매·분해·사용 불가) */
const QITEM={polish:{n:'대머리 전용 광택제',d:'대머리의 광택을 한층 더 빛나게 해주는 물건.',img:'assets/sq/polish.png?v=2'}};
queueMicrotask(()=>{const _b=P.bag;P.bag=tab=>{_b(tab);if(BAGT!=='quest')return;const q=S.qitems||{},ks=Object.keys(q).filter(k=>q[k]>0&&QITEM[k]);if(!ks.length)return;const c=$('#modal .cards');if(!c)return;const p=c.querySelector('p.dim');if(p&&/받은 의뢰가 없어요/.test(p.textContent))p.remove();c.insertAdjacentHTML('afterbegin',ks.map(k=>`<div class="mc"><img src="${QITEM[k].img}" alt="" style="width:48px;height:48px;object-fit:contain"><b>${QITEM[k].n}</b> <span class="tag">×${q[k]}</span><small>${QITEM[k].d}</small><small class="dim">퀘스트 아이템 · 거래 불가</small></div>`).join(''))}});

/* =============== SUB QUEST #05 「감자인간」 (수상한 비밀창고 = 지하 연구실) =============== */
/* 동쪽 창고 거리의 「수상한 비밀창고」 셔터도 같은 연구실로 이어져요 */
T2IN.secret={east:'lab',plaza:'lab'};
const DMG=t=>({n:'흑마법사 대머리',f:'assets/sq/dmage_fp.png?v=2',t});
const sq5=()=>sqQ('SQ_005');
function sq5Free(){const Q=sq5();return !!(Q&&Q.st==='MATERIAL_RECEIVED'&&!(alS().sl||[]).some(x=>x&&x.sq===5))}
function sq5Near(){return Math.hypot(T2.x-.5,(T2.y-.53)*.8)<.11}
async function sq5Start(){sqSet('SQ_005',{st:'STARTED',seen:1});epClear();cutStart();sqBgm('book');
 cutFace('me',0);await wait(300);
 await epSay(ME('…여기는 대체 뭐 하는 곳이지?'),IN('이름부터 수상한 비밀창고라니. 수상하다는 걸 숨길 생각도 없는 건가.'));
 sqSet('SQ_005',{st:'INVESTIGATING'});try{SFX.play('poison')}catch(e){}await wait(700);
 await epSay(ME('…이건 또 뭐야.'));await epW('님아 함부로 만지지 마셈.');await epSay(ME('왜?'));await epW('나도 뭔지 모름.');await epSay(ME('…….'));
 /* SCENE 02 : 어두워지고 흑마법사 등장 */
 sqSet('SQ_005',{st:'DARK_MAGE_APPEAR'});sqBgm('');await sqDark(1,1600);
 for(let i=0;i<4;i++){try{SFX.play('step')}catch(e){}await wait(520)}await epSay(ME('…?'));
 cutAct('dm','dmage',.5,.9,'bw',{aura:1});cutCam(.47,.66,1400);sqBgm('cave');await cutWalk('dm',.47,.62,{spd:.07});cutFace('dm',2);await wait(400);/* 2026-12-24 사용자: 첫 등장 확대(빵빠레) 연출 삭제 */
 await epSay(DMG('님아.'),ME('…….'),DMG('여기서 뭐 함?'),IN('등장 연출은 최종 보스인데 말투는 역시 대머리다.'));cutFace('me',2);await cutCamBack(600);
 await sqCard('SUB QUEST #05','감자인간','서브퀘스트 발생!');
 /* SCENE 03 */
 sqSet('SQ_005',{st:'ALCHEMY_DIALOGUE'});await cutWalk('dm',.5,.47,{spd:.12});cutFace('dm',3);cutFace('me',1);
 await epSay(DMG('님아 여기가 뭐 하는 곳인지 앎?'),ME('…모르겠는데요.'),DMG('어둠의 마법으로 인체를 연성하는 곳임.'),ME('…네?'));try{SFX.play('poison')}catch(e){}cutEmo('dm','e:magic',1400);
 await epSay(DMG('생명이 없는 물질에 생명을 불어넣는 거임.'),DMG('금기를 넘어선 위대한 마법임.'),IN('이거 경찰에 신고해야 하는 거 아닌가.'));cutAnim('dm','take',{once:true});
 await epSay(DMG('백문이 불여일견임.'),DMG('님도 한번 해보셈.'));
 await sqZoom('assets/i/potato.png?v=1','potato');await sqBig('✦ 감자 ✦');await sqZoomHide();
 await epSay(ME('…감자잖아요.'),DMG('ㅇㅇ.'),ME('이걸로 사람을 만든다고요?'),DMG('ㅇㅇ 가능함.'));await wait(900);
 epWatchFx('shake');await epW('님앙 이런 건 처음 봄!');epWatchFx(null);await epSay(ME('너도 모르는 거야?'));await epW('ㅇㅇ 개신기함.');await epSay(IN('도움이 되는 사람이 단 한 명도 없다.'));
 /* 체험용 감자 지급 (최초 1회) */
 {const Q=sq5();if(!Q.potGiven){S.food.p=(S.food.p||0)+5;Q.potGiven=1;Q.potAt=Date.now()}Q.st='MATERIAL_RECEIVED';await sqCommit()}
 await sqItemAcq({top:'ITEM ACQUIRED',title:'감자를 받았다!',img:'assets/i/potato.png?v=1',name:'감자 × 5',desc:'캐릭터 연성 1회분'});
 /* SCENE 04 */
 cutAnim('dm','point',{once:true});await epSay(DMG('여기에 감자 넣고 마력을 주입하면 됨.'),ME('그게 끝이에요?'),DMG('나머지는 어둠의 힘이 알아서 해줌.'),ME('…….'),DMG('재료는 내가 줬으니까 한번 만들어보셈.'));
 await epW('님아 일단 해보셈. 나도 궁금함.');await epSay(ME('실패하면 어떻게 되는데요?'),DMG('그건 해봐야 앎.'),IN('이딴 식으로 생명을 만들어도 되는 건가.'));
 await sqDark(0,900);cutEnd();sqBgm(undefined);
 await sqCard('퀘스트 갱신','연금술을 통해 캐릭터 1명 연성하기','✔ 비밀창고 조사 · ✔ 흑마법사와 대화 · ✔ 감자 받기');sq5Obj()}
function sq5Obj(){const Q=sq5();if(!Q)return;const run=(alS().sl||[]).find(x=>x&&x.sq===5);sqObjOf('SQ_005',run?(Date.now()>=run.t0+run.dur?'가마솥에서 연성 결과 수령하기':'연성 완료 기다리기 (가마솥)'):'가마솥에 감자 넣고 연성 시작하기',{lab:[.5,.53],west:[.25,.76],east:[.70,.29]})}
/* 흑마법사·체험 중엔 연금술사 대사 없이 바로 가마솥 UI. 체험 감자가 모자라면 5개까지 채워 둬요(진행 불가 방지) */
{const _i=t2Inner;t2Inner=o=>{const Q=S.sq&&S.sq.SQ_005;
 if(o&&o.id==='alc'&&Q&&['MATERIAL_RECEIVED','ALCHEMY_STARTED','ALCHEMY_WAITING'].includes(Q.st)){if(sq5Free()){if((S.food.p||0)<5){S.food.p=5;save()}AL.g=0;AL.p=5}openAlc();return true}
 if(o&&o.id==='dmage'){dlgShow([DMG(pick(['님아.','어둠의 힘은 오늘도 성실하게 일하는 중임.','감자 남으면 솥에 넣으셈. 사람 됨.','체험은 끝났음. 이제 님도 흑마법사임 ㅇㅇ']))]);return true}
 return _i(o)}}
function sq5Started(slot){const Q=sq5();if(!Q)return;slot.sq=5;Q.st='ALCHEMY_STARTED';Q.startAt=Date.now();save();setTimeout(()=>{if(sq5()&&sq5().st==='ALCHEMY_STARTED'){sq5().st='ALCHEMY_WAITING';save();sq5Obj()}},300);
 /* 체험 1회는 흑마법사가 도와줘서 바로 완성 */
 if(!Q.quick){Q.quick=1;save();setTimeout(async()=>{try{await dlgShow([DMG('원래는 한참 기다려야 함.'),DMG('근데 체험이니까 내가 도와주겠음.'),DMG('번쩍!')]);try{SFX.play('genesis')}catch(e){}sqFlash(900,'rgba(255,250,230,.8)');slot.t0=Date.now()-slot.dur-10;save();try{alUpd()}catch(e){}await wait(500);await dlgShow([DMG('다 됐음. 꺼내 보셈.')])}catch(e){slot.t0=Date.now()-slot.dur-10;save()}},700)}}
async function sq5Claimed(m){const Q=sq5();if(!Q||Q.acq)return;Q.acq=1;Q.st='PAYMENT_PENDING';Q.mName=m.name;Q.mGr=m.gr||'N';Q.mUq=m.uq||null;Q.mJob=m.job;Q.mId=m.id;sqObjOf('SQ_005',null,null);await sqCommit(sv=>sv.sq&&sv.sq.SQ_005&&sv.sq.SQ_005.acq);
 if(!m.uq)await sqItemAcq({top:'NEW MERCENARY',title:'연성 성공!',img:mercSpr(m).url,name:`${(GRADE[m.gr||'N']||{}).n||''} ${(JOBS[m.job]||{}).n||''} ${m.name}`,desc:'가마솥에서 새로운 동료가 태어났어요!',saved:1})}
/* SCENE 05~06 : 감탄 → 「유료임.」 → 체험비 강제 차감 */
async function sq5Pay(){const Q=sq5();if(!Q||Q.payDone)return;epClear();cutStart();sqBgm('cave');
 if(T2.pan!=='lab'||Math.hypot(T2.x-.44,T2.y-.47)>.12)await cutGo('lab',.44,.47,1);else cutFace('me',1);
 cutAct('dm','dmage',.5,.47,'idle',{aura:1,flip:1});/* 연성 뒤 마법진 삭제(2026-12-24 사용자) */try{SFX.play('genesis')}catch(e){}cutShake(500);await wait(1400);
 await epSay(ME('와… 사람이다….'),ME('진짜 감자로 사람을 만들었어요….'));await epW('님아 감자가 사람이 됐음!');await epSay(ME('이게 진짜 되는구나….'),DMG('ㅇㅇ 잘 만들었음.'),ME('정말 대단하시네요.'));
 await wait(1100);cutAnim('dm','take',{once:true});await epSay(DMG('유료임.'),ME('…?'));
 /* 실제 차감 → 기록 → 저장 → 표시 */
 const gold=Math.max(0,S.gold|0),amt=Math.min(gold,1000);if(!Q.payDone){S.gold=gold-amt;Q.paid=amt;Q.payDone=1;Q.st='COMPLETED';Q.done=1;Q.doneDay=S.day;Q.obj=null;Q.arw=null}
 await sqCommit(sv=>sv.sq&&sv.sq.SQ_005&&sv.sq.SQ_005.payDone);try{render()}catch(e){}
 if(amt>=1000){try{SFX.play('coin')}catch(e){}await sqPop('-1,000 G','연금술 체험 비용이 차감되었습니다.');
  await epSay(ME('아니 잠깐만요.'),DMG('체험비임.'),ME('무료 체험 아니었어요?'),DMG('무료라고 한 적 없음.'),ME('…….'));await epW('님아 또 삥 뜯겼음.');await epSay(IN('이 동네는 사기꾼밖에 없는 건가.'))}
 else if(amt>0){await epSay(DMG('님아 돈이 부족함.'),ME('그럼 나중에 드릴게요.'),DMG('ㄱㅊ 있는 만큼만 받겠음.'));try{SFX.play('coin')}catch(e){}await sqPop(`-${numF(amt)} G`,'연금술 체험 비용이 차감되었습니다.');
  await epW('님아 전 재산 털렸음.');await epSay(ME('…….'),DMG('특별히 할인해 드렸음.'),IN('그걸 할인이라고 부르는구나.'))}
 else{await epSay(DMG('님아 거지임?'),ME('…….'),DMG('이번만 봐드림.'));await epW('님아 무일푼이라 삥도 못 뜯김.');await epSay(ME('…….'))}
 await cutFade(1,600);
 const gn=(GRADE[Q.mGr]||{}).n||'';
 await sqDone('05','감자인간',`<span>체험 결과</span><p>🧪 연성된 캐릭터 · ${esc(gn)} ${esc(Q.mName||'')}</p><p>✔ 연금술 체험 1회 완료</p><span>지출 내역</span><p class="neg">연금술 체험 비용 -${numF(Q.paid||0)} G</p>`);
 delete CUT.acts.dm;sqDark(0,10);cutEnd();sqBgm(undefined);await cutFade(0,600)}

/* =============== SUB QUEST #06 「의사면허가 가지고싶어요.」 =============== */
const sq6=()=>sqQ('SQ_006');
/* 의사맨이 전투 파티에 있는 채로 던전을 클리어하면 1회 (같은 출정은 한 번만) */
{const _b=bossWin;bossWin=u=>{try{if(D&&S.ep1&&S.ep1.done){const fin=DT()?D.floor>=DT().F:true;if(fin&&partyM().some(m=>m.uq==='doctor')){S.sq=S.sq||{};const Q=S.sq.SQ_006||(S.sq.SQ_006={st:'COUNTING',n:0});const rid=S.rec.runs;if(Q.st==='COUNTING'&&Q.lastRun!==rid){Q.lastRun=rid;Q.n=(Q.n||0)+1;if(Q.n>=3){Q.st='WAITING';Q.d3=S.day}save()}}}}catch(e){console.error(e)}return _b(u)}}
async function sq6Run(){const Q=sq6();sqSet('SQ_006',{st:'STARTED'});epClear();cutStart();sqBgm('village');
 const P=T2P[T2.pan],q0=cutSnap(P,T2.x+.12,T2.y+.03);cutAct('doc','doc',q0[0],q0[1],'idle',{flip:0});await wait(450);
 cutEmo('doc','ex',1500);try{SFX.play('event')}catch(e){}await wait(700);cutAnim('doc','up',{once:true});await wait(600);
 const q1=cutSnap(P,T2.x+.055,T2.y+.005);await cutWalk('doc',q1[0],q1[1],{spd:.16});cutFace('doc',0);cutFace('me',T2.x<q1[0]?1:3);
 await epSay(DO('님아!'),ME('…안녕하세요?'),DO('좋은 아침임!'),ME('아침부터 여기서 뭐 하세요?'),DO('님 기다리고 있었음.'),ME('저를요?'),DO('ㅇㅇ.'),IN('아침부터 나를 기다리는 대머리라니. 불길하다.'));
 await sqCard('SUB QUEST #06','의사면허가 가지고싶어요.','서브퀘스트 발생!');
 sqSet('SQ_006',{st:'LAW_DIALOGUE'});
 await epSay(DO('님 혹시 법 좀 알고 있음?'),ME('…법이요?'),DO('ㅇㅇ 물어볼 게 있음.'),ME('전문적으로 아는 건 아닌데요. 왜요?'),DO('요즘 좀 고민되는 일이 있음.'),ME('무슨 일인데요?'));
 for(let i=0;i<3;i++){const a=CUT.acts.doc;if(a)a.flip=i%2?0:1;await wait(380)}const a0=CUT.acts.doc;if(a0)a0.flip=T2.x<a0.x?0:1;
 const q2=cutSnap(P,T2.x+.04,T2.y+.004);await cutWalk('doc',q2[0],q2[1],{spd:.08});sqBgm('ep0calm');
 await epSay(DO('무면허 의료행위를 하면… 어떻게 됨?'));sqBgm('');await wait(1300);
 await epSay(ME('범죄죠. 처벌받을 수도 있고요.'),DO('…….'),ME('왜요?'));cutEmo('doc','sweat',1800);await epSay(DO('음….'),ME('잠깐만요.'));await wait(600);await epSay(ME('설마 의사 면허 없으세요?'));
 {const a=CUT.acts.doc;if(a)a.flip=a.flip?0:1}cutEmo('doc','sweat',2000);sqBgm('cave');await epSay(IN('아니겠지. 이름부터 의사맨인데.'));
 /* SCENE 03 : 도주 */
 sqSet('SQ_006',{st:'TELEPORT_ESCAPE'});const a=CUT.acts.doc;CUT.fx=[{x:a.x,y:a.y,t0:performance.now()}];try{SFX.play('portal')}catch(e){}await epSay(ME('…어?'));
 await wait(500);try{SFX.play('genesis')}catch(e){}sqFlash(600);delete CUT.acts.doc;CUT.fx=[];sqBgm('');await wait(700);
 cutFace('me',2);await epSay(ME('…….'));await wait(3000);
 const Q2=sq6();Q2.st='COMPLETED';Q2.done=1;Q2.doneDay=S.day;await sqCommit();
 await sqDone('06','의사면허가 가지고싶어요.','');cutEnd();sqBgm(undefined)}

/* =============== SUB QUEST #07 「너임마번쩍」 (춘식이 식당) =============== */
const SLB=t=>({n:'왼쪽 대머리',f:SF(0),t}),SRB=t=>({n:'오른쪽 대머리',f:'assets/sq/baldB_f2.png?v=1',t}),SCB=t=>({n:'관중 대머리들',f:SF(3),t}),SAB=t=>({n:'모든 대머리들',f:SF(1),t});
const sq7=()=>sqQ('SQ_007');
const SQ7RING=[['c1','baldC',.40,.60],['c2','suit',.50,.585],['c3','baldD',.60,.60],['c4','baldD',.385,.685],['c5','baldC',.615,.685],['c6','suit',.42,.76],['c7','baldB',.50,.775],['c8','suit',.58,.76]];
/* 추가한 대머리 용병도 전부 참석 (의사맨은 장면 뒤에 따로 등장하므로 제외). 새 대머리를 만들면 여기에 이름만 추가 */
const SQ7UQ=['dancer','moon','angel','pirate','chunsam','chunbae','minsik','banjjak','doyun','yong','nerio','polly','rose','grok','bitdol','cutie','butler','bear','allr','teddy','pack','crus','sprout','crim','labd','aqua','cheer','lazy','agent','beach','spear','miko','knight3','fairy','assn'];
/* 용병 걷기 시트(120칸)를 컷신 배우로 쓰기 */
function uqActor(k){const u=UNIQ[k],w=u&&u.wf;if(!w||!u.ws)return null;const id='uq_'+k;if(!EPA[id]){const S0=u.S||120,r=w.l||w.d,at=w.a||w.d;EPA[id]={im:u.ws,cw:S0,ch:S0,ref:S0*.85,foot:S0*.035,runR:1,F:{idle:w.i||[w.d[0]],stand:w.i||[w.d[0]],back:[(w.u||w.d)[0]],fw:w.d,bw:w.u||w.d,run:r,point:at.slice(0,4),nod:w.i||[w.d[0]]}};WALKERS[id]=1}return id}
/* 빈 바닥을 가운데에서 가까운 순으로 골라 빙 둘러 세우기 (주인공 앞·출구 길은 비움) */
function sq7Spots(n,used){const P=T2P.rest,m=t2Main(P),c=[];for(let y=0;y<m.H;y++)for(let x=0;x<m.W;x++)if(m.lab[y*m.W+x]===m.best){const X=(x+.5)/m.W,Y=(y+.5)/m.H;if(Y<.42||Y>.93||Math.abs(X-.5)<.075&&Y>.79)continue;c.push([X,Y,Math.hypot((X-.5)*1.1,(Y-.68)*1.25)])}
 c.sort((a,b)=>a[2]-b[2]);let best=[];for(const gap of [.085,.075,.066,.058,.05]){const out=[];for(const [X,Y] of c){if(out.length>=n)break;if([...used,...out].every(([a,b])=>Math.hypot((X-a)*1.33,(Y-b)*.95)>=gap))out.push([X,Y])}best=out;if(out.length>=n)break}return best}
let SQ7ALL=SQ7RING.slice();
async function sq7Start(){sqSet('SQ_007',{st:'STARTED',seen:1});epClear();cutStart();
 const U=SQ7UQ.map(k=>[k,uqActor(k)]).filter(x=>x[1]);await Promise.race([Promise.all(U.map(([k])=>{const im=GIMG(UNIQ[k].ws);return im.complete?0:new Promise(r=>{im.addEventListener('load',r,{once:1});im.addEventListener('error',r,{once:1})})})),wait(3500)]);
 if(T2.pan!=='rest')await cutGo('rest',.5,.89,0);else{T2.x=.5;T2.y=.89;T2.face=0}
 cutAct('L','suit',.455,.665,'stand',{shine:1,ph:.1});cutAct('R','baldB',.545,.665,'stand',{shine:1,ph:.6,flip:1});
 {const sp=sq7Spots(U.length,[[.455,.665],[.545,.665],...SQ7RING.map(r=>[r[2],r[3]])]);SQ7ALL=SQ7RING.concat(sp.map(([x,y],i)=>['u'+i,U[i][1],x,y]))}
 SQ7ALL.forEach(([id,k,x,y],i)=>{const a=cutAct(id,k,x,y,y<.665&&!k.startsWith('uq_')?'back':'idle',{shine:1,ph:i*.37});if(k.startsWith('uq_'))a.flip=x>.5?1:0});
 sqBgm('boss');await wait(700);
 await epSay(ME('……?'));
 sqSet('SQ_007',{st:'BALD_STANDOFF'});
 await cutCam(.5,.62,900);await wait(300);await cutCam(.47,.62,600);await wait(500);await cutCam(.53,.62,600);await wait(500);
 for(let i=0;i<3;i++){try{SFX.play('harp')}catch(e){}await wait(380)}
 await epSay(IN('뭔 상황인지는 모르겠는데….'));await wait(900);await epSay(IN('눈부시다.'));cutEmo('me','sweat',1400);
 await sqCard('SUB QUEST #07','너임마번쩍','서브퀘스트 발생!');
 /* SCENE 02 */
 sqSet('SQ_007',{st:'POLISH_ARGUMENT'});cutAnim('L','point',{once:true});cutEmo('L','e:angry',1500);cutShake(260);
 await epSay(SLB('님아!!! 연봉 30만골드 이하는 광택제 금지 모름??'));for(const [id] of SQ7ALL)cutEmo(id,'ex',900);try{SFX.play('shout')}catch(e){}await wait(700);
 await epSay(IN('뭐지.'),IN('생각보다 훨씬 더 모르는 얘기다.'));
 cutAnim('R','nod',{once:true});CUT.acts.R.shine=2.2;try{SFX.play('buff')}catch(e){}cutEmo('R','e:shine',1400);await wait(1100);CUT.acts.R.shine=1;
 sqSet('SQ_007',{st:'CHEERING'});
 const cheer=on=>{SQ7ALL.forEach(([id,k],i)=>{const a=CUT.acts[id];if(!a)return;const u=k.startsWith('uq_');a.hop=on?1:0;a.ph=i*.8;a.shine=on?1.6:1;if(on)cutAnim(id,i%2?'nod':'point');else cutAnim(id,a.y<.665&&!u?'back':'idle')})};
 const clap=async n=>{for(let i=0;i<n;i++){try{SFX.play(i%2?'pop':'hit')}catch(e){}await wait(240)}};
 cheer(1);clap(6);await epSay(SCB('파이팅파이팅 반짝반짝!'));clap(6);await epSay(SCB('반짝? 번쩍!!!'));clap(8);await epSay(SCB('이기는 대머리 우리팀!!!'));
 await epSay(IN('왜 다들 이렇게 진심인 거지.'),IN('그리고 왜 응원 구호까지 있는 건데.'));
 /* SCENE 03 */
 await epSay(SRB('울아빠 광택제 사업함.'));cheer(0);sqBgm('');await wait(1500);
 const L=CUT.acts.L;L.shake=1;L.red=.5;try{SFX.play('heavy')}catch(e){}cutEmo('L','e:angry',2200);
 await epSay(IN('광택제 수저도 있구나….'));L.red=1;L.shake=2;cutCam(L.x,L.y-.04,700);await wait(900);
 sqSet('SQ_007',{st:'FLASH_SHOUT'});
 cutShake(900);try{SFX.play('roar')}catch(e){}sqFlash(380,'#fff6c8');await sqBig('너임마번쩍!!!!!');await epSay(SLB('너임마번쩍!!!!!'));L.shake=0;L.red=0;
 await cutCamBack(300);
 for(const id of ['L','R',...SQ7ALL.map(r=>r[0])])cutEmo(id,'ex',1600);try{SFX.play('event')}catch(e){}await wait(1500);
 sqSet('SQ_007',{st:'MASS_ESCAPE'});cutShake(400);
 await epSay(SAB('대끼야아악!!!!'));
 try{SFX.play('brk')}catch(e){}const ex=T2P.rest.exit;const runs=[];
 const ids=['L','R',...SQ7ALL.map(r=>r[0])];ids.forEach((id,i)=>{const a=CUT.acts[id];a.hop=0;runs.push((async()=>{await wait(i<10?i*90:900+(i-10)*45);await cutWalk(id,ex[0]+(Math.random()-.5)*.05,ex[1]+.02,{spd:.55});delete CUT.acts[id]})())});
 (async()=>{for(let i=0;i<10;i++){try{SFX.play('step')}catch(e){}await wait(150)}try{SFX.play('brk')}catch(e){}})();
 /* 오른쪽 대머리가 도망가다 광택제를 떨어뜨려요 */
 (async()=>{await wait(650);const a=CUT.acts.R;const px=a?a.x:.52,py=a?a.y:.74;cutAct('pol','polish',px,py,'idle',{free:1});try{SFX.play('drop')}catch(e){}sqSet('SQ_007',{st:'POLISH_DROPPED',dropX:px,dropY:py})})();
 await Promise.all(runs);await wait(400);
 if(!CUT.acts.pol){cutAct('pol','polish',.52,.74,'idle',{free:1});sqSet('SQ_007',{st:'POLISH_DROPPED',dropX:.52,dropY:.74})}
 await wait(1600);
 /* SCENE 04 */
 cutFace('me',2);await epSay(IN('…….'),IN('처음부터 끝까지 단 하나도 이해하지 못했다.'));await wait(900);
 const pl=CUT.acts.pol;cutEmo('pol','e:shine',1200);await wait(500);await cutWalk('me',pl.x,pl.y+.025,{spd:.2});cutFace('me',0);await wait(400);
 delete CUT.acts.pol;try{SFX.play('open')}catch(e){}
 {const Q=sq7();if(!Q.polGot){S.qitems=S.qitems||{};S.qitems.polish=(S.qitems.polish||0)+1;Q.polGot=1;Q.polAt=Date.now()}Q.st='POLISH_ACQUIRED';const ok=await sqCommit(sv=>sv.sq&&sv.sq.SQ_007&&sv.sq.SQ_007.polGot);
  await cutFade(.6,300);await sqItemAcq({title:'광택제를 주웠다!',img:'assets/sq/polish.png?v=2',name:'대머리 전용 광택제 × 1',desc:'“대머리의 광택을 한층 더 빛나게 해주는 물건.”',saved:ok});await cutFade(0,300)}
 await epSay(ME('…이걸 어디다 쓰지?'));
 await sq7Doctor()}
async function sq7Doctor(){const Q=sq7();if(!Q||Q.rewarded&&Q.st==='COMPLETED')return;if(!CUT.on){epClear();cutStart()}sqBgm('');
 if(T2.pan!=='rest'){await cutGo('rest',.52,.72,2)}
 sqSet('SQ_007',{st:'DOCTOR_ARRIVAL'});const ex=T2P.rest.exit;try{SFX.play('door')}catch(e){}await wait(500);
 cutAct('doc','doc',ex[0],ex[1]+.01,'idle');await cutWalk('doc',T2.x+.03,Math.min(.86,T2.y+.07),{spd:.13});cutFace('me',2);
 await epSay(DO('님아 여기서 뭐 함?'),ME('…저도 잘 모르겠어요.'));
 for(let i=0;i<3;i++){const a=CUT.acts.doc;if(a)a.flip=i%2?0:1;await wait(420)}
 await epSay(DO('오늘따라 사람 없네.'),ME('…….'));
 sqSet('SQ_007',{st:'GIVE_POLISH'});await epSay(ME('혹시 이거 필요하세요?'));
 await sqZoom('assets/sq/polish.png?v=2','polish');cutAnim('doc','hold');await sqZoomHide();
 await epSay(DO('음….'),DO('유행 지난 색이지만 받아주겠음….'));await wait(1000);await epSay(IN('광택제에도 유행하는 색이 있구나….'));
 /* 광택제 회수 + 500골드 + 기록 → 한 번에 저장 */
 {const Q2=sq7();if(!Q2.rewarded){S.qitems=S.qitems||{};if(Q2.polGot&&S.qitems.polish>0)S.qitems.polish--;Q2.polGiven=1;S.gold=(S.gold||0)+500;Q2.rewarded=1;Q2.rewardAt=Date.now();Q2.st='COMPLETED';Q2.done=1;Q2.doneDay=S.day}
  await sqCommit(sv=>sv.sq&&sv.sq.SQ_007&&sv.sq.SQ_007.rewarded);try{render()}catch(e){}}
 await epSay(DO('여기 500골드임.'));try{SFX.play('coin')}catch(e){}await sqPop('+500 G','골드를 받았습니다 · 자동 저장 완료','#ffd84a');
 await epSay(ME('…감사합니다?'),IN('연봉 30만골드, 광택제, 너임마번쩍….'),IN('처음부터 끝까지 아무것도 이해하지 못했다.'));
 await cutFade(1,700);
 await sqDone('07','너임마번쩍','<span>획득 보상</span><p>💰 500 GOLD</p>','대머리들의 세계는 생각보다 복잡하다.');
 delete CUT.acts.doc;cutEnd();sqBgm(undefined);await cutFade(0,600)}

/* =============== 발동 · 이어하기 =============== */
let SQ_PAN=null,SQ6X=0;
function sqPoll2(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const pan=SCREEN==='village'?T2.pan:null,prev=SQ_PAN;if(pan)SQ_PAN=pan;if(prev==='camp'&&pan&&pan!=='camp')SQ6X=1;if(pan==='camp')SQ6X=0;
 if(!sqFree())return;S.sq=S.sq||{};
 /* 목표 화살표 복구 */
 {const A=sqActObj();if(A&&A.arw&&!epCur()&&!CUT.arrow)CUT.arrow=A.arw}
 /* #05 */
 {const Q=S.sq.SQ_005;
  if(Q&&Q.st!=='COMPLETED'){
   if(['CHARACTER_ACQUIRED','PAYMENT_PENDING','PAYMENT_PROCESSED'].includes(Q.st)||Q.acq){if(sqVil()&&!$('#acq')&&!$('#alc'))sqRun(sq5Pay);return}
   if(['MATERIAL_RECEIVED','ALCHEMY_STARTED','ALCHEMY_WAITING'].includes(Q.st)){const has=(alS().sl||[]).some(x=>x&&x.sq===5);if(Q.st!=='MATERIAL_RECEIVED'&&!has){Q.st='MATERIAL_RECEIVED';save()}if(!$('#alc'))sq5Obj()}
   else if(pan==='lab'&&sqVil()&&sq5Near())return sqRun(sq5Start)}
  else if(!Q&&pan==='lab'&&sqVil()&&sq5Near())return sqRun(sq5Start);
  /* 완료 후: 흑마법사 대머리는 비밀창고에 남아 있어요 */
  if(Q&&Q.st==='COMPLETED'&&pan==='lab'){const h=T2P.lab.h;}}
 /* #06 */
 {const Q=S.sq.SQ_006;
  if(!Q&&S.ep1&&S.ep1.done){S.sq.SQ_006={st:'COUNTING',n:0};save()}
  if(Q&&Q.st==='WAITING'&&S.day>Q.d3){Q.st='AVAILABLE';save()}
  if(Q&&Q.st==='AVAILABLE'&&SQ6X&&pan&&pan!=='camp'&&sqVil()){SQ6X=0;return sqRun(sq6Run)}
  if(Q&&['STARTED','LAW_DIALOGUE','TELEPORT_ESCAPE'].includes(Q.st)&&sqVil()&&pan&&pan!=='camp'){Q.st='AVAILABLE';return sqRun(sq6Run)}}
 /* #07 */
 {const Q=S.sq.SQ_007;
  if(Q&&Q.st!=='COMPLETED'&&(Q.polGot||['POLISH_ACQUIRED','DOCTOR_ARRIVAL','GIVE_POLISH','REWARD'].includes(Q.st))){if(sqVil())sqRun(sq7Doctor);return}
  if((!Q||Q.st!=='COMPLETED')&&pan==='rest'&&sqVil())return sqRun(sq7Start)}
 }catch(e){console.error('sqPoll2',e)}}
setInterval(sqPoll2,600);

/* ===================== SUB QUEST #02 「새 완드가 가지고싶어요.」 · #03 「어디가는대머리」 · #04 「종족의 비밀」 ===================== */
EPA.rookie=Object.assign({},EPA.suit,{im:'assets/sq/rookie.png?v=2'});EPA.rookieC=Object.assign({},EPA.suit,{im:'assets/sq/rookie_c.png?v=2'});
Object.assign(WALKERS,{rookie:1,rookieC:1});Object.assign(BALDK,{rookie:1,rookieC:1});
SQIDS.splice(1,0,'SQ_002','SQ_003','SQ_004');
const SRK=(t,i=0)=>({n:'신입사원 대머리',f:['assets/sq/rookie_fc.png?v=3','assets/sq/rookie_f0.png?v=3','assets/sq/rookie_f1.png?v=3','assets/sq/rookie_f3.png?v=3','assets/sq/rookie_f4.png?v=3'][i],t}),SCLK=t=>({n:'편의점 직원',f:'assets/sq/clerk_f.png?v=1',t});
/* 머리 위 「!」 표시 (퀘스트 시작 가능) */
{const _x=cutDrawX;cutDrawX=(x,a,E,im,fi,k,px,py,sz,chH,now)=>{_x(x,a,E,im,fi,k,px,py,sz,chH,now);if(!a.mark)return;const b=Math.abs(Math.sin(now/300))*chH*.08,cx=px,cy=py-chH*1.3-b,r=chH*.17;x.save();x.fillStyle='#ffd84a';x.strokeStyle='#6a3a00';x.lineWidth=Math.max(2,chH*.03);x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();x.fillStyle='#6a3a00';x.font=`900 ${Math.round(r*1.5)}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('!',cx,cy+r*.05);x.restore()}}
/* ---- 임시 동행 (여러 명 · 맵 전환에도 유지) ---- */
const SQF={ids:[],trail:[]};
/* list: [이름, 그림, x, y] — x,y 를 주면(장면이 끝난 자리) 거기서부터 걸어서 따라와요 */
function sqfOn(list){SQF.trail=[];SQF.ids=list.map(([id])=>id);for(const [id,k,x,y] of list){let a=CUT.acts[id];if(x!=null){a=cutAct(id,k,x,y,'idle');delete a._in}else if(!a||a.pan!==T2.pan){a=cutAct(id,k,T2.x,T2.y,'idle');sqfIn(a)}a.pan=T2.pan}}
function sqfOff(){for(const id of SQF.ids)delete CUT.acts[id];SQF.ids=[]}
/* 장소가 바뀌면 주인공 옆에 갑자기 나타나지 않고, 주인공이 들어온 자리에서 걸어 나와요 (가만히 서 있으면 잠시 뒤 옆에 스르르) */
function sqfIn(a){a.x=T2.x;a.y=T2.y;a.pan=T2.pan;a.vis=0;a.alpha=0;a._in={x:T2.x,y:T2.y,at:performance.now()}}
/* 이동 방향에 맞는 걷기: 좌우는 옆모습(가는 쪽을 봄), 위는 뒷모습, 아래는 앞모습. 대각선에서 왔다 갔다 하지 않게 지금 방향을 조금 더 유지 */
function sqfFace(a,dx,dy,now){const E=EPA[a.k],ax=Math.abs(dx),ay=Math.abs(dy),side=ax>ay*(a._ax==='y'?1.35:.75)||!E.F.bw;a._ax=side?'x':'y';let an='run';
 if(BALDK[a.k]||!String(a.k).startsWith('mf_')){if(!side)an=dy>0?'fw':'bw'}
 if(side){if(ax>1e-4)a.flip=(dx>0)!==!!(E.runR&&!BALDK[a.k])?1:0}else if(an==='bw'||String(E.F.fw)!==String(E.F.run))a.flip=0;else{const lx=T2.x-a.x;if(Math.abs(lx)>.006)a.flip=(lx>0)!==!!E.runR?1:0} /* 앞걷기 그림이 따로 없으면 주인공 쪽을 봄 */
 if(a.anim!==an){a.anim=an;a.t0=now}a.ms=an==='run'?95:105}
function sqfTick(dt){if(!SQF.ids.length||CUT.on||SCREEN!=='village')return;const L=SQF.trail,l=L[L.length-1];if(!l||l[2]!==T2.pan||Math.hypot((l[0]-T2.x)*1.33,l[1]-T2.y)>.004)L.push([T2.x,T2.y,T2.pan]);if(L.length>300)L.shift();
 const now=performance.now();let gap=.065;for(const id of SQF.ids){const a=CUT.acts[id];if(!a)continue;
  if(a.pan!==T2.pan){sqfIn(a);SQF.trail=[[T2.x,T2.y,T2.pan]];continue}
  if(a._in){const q=a._in;if(Math.hypot((q.x-T2.x)*1.33,q.y-T2.y)>=gap*.8){delete a._in;a.vis=1;a._fd=now}else if(now-q.at>900&&!T2.mv){const p=cutSnap(T2P[T2.pan],T2.x-.045,T2.y+.004);a.x=p[0];a.y=p[1];delete a._in;a.vis=1;a._fd=now}else{gap+=.055;continue}}
  if(a._fd){const k=(now-a._fd)/280;if(k>=1){delete a._fd;delete a.alpha}else a.alpha=Math.max(0,k)}
  let acc=0,tgt=null,prev=[T2.x,T2.y];for(let i=L.length-1;i>=0;i--){if(L[i][2]!==T2.pan)break;const sd=Math.hypot((L[i][0]-prev[0])*1.33,L[i][1]-prev[1]);if(acc+sd>=gap){const k=sd?(gap-acc)/sd:0;tgt=[prev[0]+(L[i][0]-prev[0])*k,prev[1]+(L[i][1]-prev[1])*k];break}acc+=sd;prev=L[i]}
  let mv=false;if(tgt){const dx=(tgt[0]-a.x)*1.33,dy=tgt[1]-a.y,d=Math.hypot(dx,dy);if(d>(a._go?.0015:.008)){const v=Math.min(.34,Math.max(.12,d*7)),st=Math.min(d,v*dt);a.x+=dx/d*st/1.33;a.y+=dy/d*st;mv=st>.0004;if(mv)sqfFace(a,dx,dy,now)}}
  a._go=mv;if(mv)a._still=0;else{a._still=a._still||now;if(now-a._still>160&&['run','fw','bw'].includes(a.anim)){const up=a.anim==='bw'&&EPA[a.k].F.back;a.anim=up&&!BALDK[a.k]?'back':'idle';a.t0=now;a.ms=260}}
  gap+=.055}}
{const _t=sqTick;sqTick=dt=>{_t(dt);sqfTick(dt)}}
/* 대화용 핫스팟 (따라오는 의사맨 · 수용소 의사맨 · 사무실 신입사원) */
function sqHot(P){const o=[];for(const [id,hid,n] of [['docF','sqdoc','의사맨 · 대화'],['docN','sqdoc','의사맨 · 대화'],['rookN','sqrook','신입사원 대머리 · 대화']]){const a=CUT.acts[id];if(!a||a.pan!==T2.pan||P!==T2P[T2.pan])continue;if(id==='docF'&&!sq2NeedTalk())continue;o.push({id:hid,n,r:[a.x-.03,a.y-.09,a.x+.03,a.y],door:[a.x,a.y+.025]})}return o}
{const _h=t2H;t2H=P=>{const L=_h(P);const e=sqHot(P);return e.length?L.concat(e):L}}

