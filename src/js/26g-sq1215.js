/* ===================== SUB QUEST #12 「구걸 시즌2」 · #13 「감자스프 먹고싶어.」 · #14 「미아를 찾습니다」 · #15 「패면 안됩니다」 =====================
   - #12 S.sq.SQ_012 = {st, d0(EP.05 완료일), choice:'give'|'no', paid, done}. EP.05 완료 다음 날부터, 광장에 새로 들어오면 시작. 고르는 순간 골드·선택을 한 번에 저장
   - #13 S.sq.SQ_013 = {st, d0, regAt, crafted, soupGiven, hatGot, hatId, done}. EP.05 완료 이틀 뒤 아침에 시작. 등록 뒤 직접 만든 감자 수프 1그릇을 도야에게 (식당 레벨이 낮아도 이 퀘스트 동안은 감자 수프를 만들 수 있음)
   - #14 S.sq.SQ_014 = {st, staffGot, staffId, done}. 책속세계 완주(S.bookClear) 3회 이상이면 열림. 휴대용티슈(★5)를 파티에 넣고 도야에게 말 걸기
   - #15 S.sq.SQ_015 = {st, got, itemId, done}. 삼도천춘식(★5)을 가진 뒤, 파티에 넣고 춘식이 식당에 새로 들어가면 시작
   - EP.05는 아직 스토리가 없어요. EP.05를 만들 때 끝나는 순간 S.ep5={...,done:1,doneDay:S.day}로 저장하면 #12·#13이 그 날짜로 열려요
   - 보상 장비 능력치는 같은 등급 장비 기본값(임시). 이름: #13 모자 「핑크 하트 베레모」(임시), #14 「휴지는영어로티슈」, #15 「황천의검」 */
const Q1A='assets/sq/sq1314/';SQIDS.push('SQ_012','SQ_013','SQ_014','SQ_015');
const sq12=()=>sqQ('SQ_012'),sq13=()=>sqQ('SQ_013'),sq14=()=>sqQ('SQ_014'),sq15=()=>sqQ('SQ_015');
const SQ12COST=3000,SQ13HAT='핑크 하트 베레모',SQ14STAFF='휴지는영어로티슈',SQ15DAGGER='황천의검';
/* EP.05 완료 날짜 (스토리가 doneDay를 안 남겼으면 처음 본 날로 기록) */
function ep5Day(){const E=S.ep5;if(!(E&&E.done))return null;if(E.doneDay==null){E.doneDay=E.endDay!=null?E.endDay:S.day;save()}return E.doneDay}
/* 춘식이워치 메시지 창 (서브퀘 #03과 같은 모양) */
function sqMsgBox(tx,btn='확인'){return new Promise(res=>{try{SFX.play('event')}catch(e){}const d=cutOv('sqmsg');d.innerHTML=`<div class="m"><small>📩 신규 메시지</small><p class="fr">발신자: 길드 마스터 도야</p><p class="tx">“${esc(tx)}”</p><button>${esc(btn)}</button></div>`;
 let gone=0;const go=()=>{if(gone)return;gone=1;removeEventListener('keydown',kd,true);try{SFX.play('ui')}catch(e){}d.remove();res()};const kd=e=>{if(['z','Z','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)go()}};
 setTimeout(()=>addEventListener('keydown',kd,true),300);d.querySelector('button').onclick=go;if(window.EP0AUTO)setTimeout(go,900)})}
const SQ1215ARW={rest:Object.assign({},EP2ARW,{plaza:t3Door('kitchen'),v3:1}),master:SQARW.master};delete SQ1215ARW.rest.rest;
/* 마스터실 장면 중에는 도야를 배우로 세운다 */
let SQ1314ON=0;{const n=T2P.ghq3.npc,_h=n.hide;n.hide=()=>!!SQ1314ON||!!(_h&&_h())}
const dyN=()=>T2P.ghq3.npc;
async function dySet(id){SQ1314ON=1;e4Cut();T2.goal=null;if(T2.pan!=='ghq3')await cutGo('ghq3',.5,.46,0);await imgReady(UNIQ.doya.ws,3000);cutAct(id,uqActor('doya'),dyN().x,dyN().y,'idle',{ms:240,free:1});await dyMeet()}
function dyEnd(){SQ1314ON=0;T2.camX=T2.camY=null;for(const k of Object.keys(CUT.acts))delete CUT.acts[k];CUT.fx=[];CUT.mfx=[];try{mfZoom(.5,.5,1,0)}catch(e){}sqBgm(undefined);cutEnd();try{render()}catch(e){}}
/* 장비 그림 확대 창 */
async function sqShow(src,cls,ms=1600){try{SFX.play('harp')}catch(e){}await sqZoom(src,'sq1314 '+cls);await wait(window.EP0AUTO?400:ms);await sqZoomHide()}
const acq4=(pic,name,desc)=>sqItemAcq({top:'SPECIAL ITEM ACQUIRED',title:'특별 장비 획득!',html:`<img src="${pic}" alt="" class="sq1314i"><span class="hls4">${[0,1,2,3].map(i=>`<img src="assets/tr/st4.png?v=1" alt="★" style="animation-delay:${.6+i*.22}s!important">`).join('')}</span>`,name,desc,saved:1});
const itTxt=it=>it?' · '+itStat(it).replace(/<[^>]+>/g,'').trim():'';

/* ======================= SUB QUEST #12 「구걸 시즌2」 (마을 광장) ======================= */
const sq12St=st=>sqSet('SQ_012',{st});
/* 주인공 왼쪽에 대머리를 세운다 (서브퀘 #11과 같은 배치) */
function sq12Pos(){const P=T2P[T2.pan];return{me:[T2.x,T2.y],rx:cutSnap(P,T2.x-.075,T2.y)}}
async function sq12Set(){e4Cut();T2.goal=null;await imgReady(EPA.rolex.im,3000);const p=sq12Pos();cutFace('me',3);cutAct('rx','rolex',p.rx[0],p.rx[1],'idle',{free:1,ms:230});cutCam((T2.x+p.rx[0])/2,T2.y-.05,300)}
/* ---------- SCENE 01 : 돌아온 롤렉스 대머리 ---------- */
async function sq12a(){sq12St('STARTED');e4Cut();T2.goal=null;await imgReady(EPA.rolex.im,3000);const P=T2P[T2.pan],p=sq12Pos(),s0=cutSnap(P,T2.x-.2,T2.y+.04);
 await wait(400);cutAct('rx','rolex',s0[0],s0[1],'run',{free:1,ms:95});cutCam((T2.x+p.rx[0])/2,T2.y-.05,900);const st=setInterval(()=>{try{SFX.play('step')}catch(e){}},330);
 await cutWalk('rx',p.rx[0],p.rx[1],{spd:.11});clearInterval(st);rxP('idle');cutFace('me',3);rxHead();await wait(450);
 rxP('greet');try{SFX.play('event')}catch(e){}await epSay(RX('반갑대머리!!!',0));await epSay(M4('…무슨 일이세요?'));
 sq12St('DONATION_REQUEST');rxP('hand');await epSay(RX('님아 저 후원좀 해주셈.',1),M4('얼마나요?'));rxP('hand2');await epSay(RX('3천골드 주셈.',1));
 sqBgm('');await wait(900);rxP('show');rxShine(.02,.5);await wait(600);await rxZoom(0);sqBgm(undefined);
 const s11=sq11();await epSay(I4(s11&&s11.st==='COMPLETED'?'그새 후원금도 세 배로 올랐네….':'저 시계는 장식인가….'));rxP('hand2');await wait(500);
 await sqCard('SUB QUEST #12','구걸 시즌2','서브퀘스트 발생!');await sq12b()}
/* ---------- SCENE 02 : 이유는 없음 ---------- */
async function sq12b(){sq12St('DONATION_REQUEST');rxP('hand2');
 await epSay(M4('왜요.'));rxP('hand');await epSay(RX('후원하셈.',1));await epSay(M4('그러니까 어디에 쓰시려고요?'));rxP('hand2');await epSay(RX('3천골드 주셈.',1));cutEmo('me','sweat',1400);
 await epSay(M4('이유라도 알려주셔야죠.'));rxP('hand');await epSay(RX('님아 후원좀.',1));cutEmo('me','gloom',1500);await epSay(M4('…….'));
 rxP('hand2');await wait(500);rxShine(.03,.44);await wait(700);await epSay(I4('대화가 안 된다.'));rxP('hand');await epSay(RX('주셈.',1));sqBgm('');await wait(1300);sqBgm(undefined);await sq12c()}
/* ---------- SCENE 03 : 선택 ---------- */
function sq12Ask(){return new Promise(res=>{const d=cutOv('sq11c'),t0=performance.now(),poor=(S.gold|0)<SQ12COST;try{SFX.play('open')}catch(e){}
 d.innerHTML=`<div class="bx" role="dialog" aria-label="후원 선택"><p>롤렉스 대머리에게 후원하시겠습니까?</p><button data-c="give" ${poor?'disabled':''}><b>1</b><span>3,000골드 주기</span><small>${poor?'골드 부족':'보유 '+numF(S.gold)+'골드'}</small></button><button data-c="no"><b>2</b><span>안 주기</span></button></div>`;
 const go=v=>{if(d._gone||performance.now()-t0<350)return;if(v==='give'&&(S.gold|0)<SQ12COST)return;d._gone=1;removeEventListener('keydown',kd,true);try{SFX.play('event')}catch(e){}sq12Pick(v);d.classList.add('out');setTimeout(()=>{d.remove();res(v)},220)};
 const kd=e=>{if(e.key==='1'||e.key==='2'){go(e.key==='1'?'give':'no')}if(!['Tab','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation()}};addEventListener('keydown',kd,true);
 d.onclick=e=>{const b=e.target.closest('[data-c]');if(b&&!b.disabled)go(b.dataset.c)};if(window.SQ12AUTO)setTimeout(()=>go(window.SQ12AUTO),700)})}
/* 선택 확정: 골드 차감 + 선택 기록을 한 번에 (최초 1회) */
function sq12Pick(v){const Q=sq12();if(!Q||Q.choice)return;if(v==='give'){if((S.gold|0)<SQ12COST)return;S.gold-=SQ12COST;Object.assign(Q,{choice:'give',paid:SQ12COST,st:'DONATION_ACCEPTED'})}else Object.assign(Q,{choice:'no',paid:0,st:'DONATION_REFUSED'});save()}
async function sq12c(){sq12St('CHOICE_PENDING');rxP('hand2');rxShine(.03,.44);await wait(500);const v=await sq12Ask();await sqCommit(sv=>sv.sq&&sv.sq.SQ_012&&sv.sq.SQ_012.choice);try{render()}catch(e){}await (v==='give'?sq12d():sq12e())}
/* 맵 밖으로 걸어 나가기: 걷다가 화면에서 흐려지며 사라진다 */
async function rxLeave(tx,ty,spd,ms){const a=CUT.acts.rx;if(!a)return;const q=cutSnap(T2P[T2.pan],tx,ty);cutWalk('rx',q[0],q[1],{spd});await wait(ms);await cutTween(700,e=>{if(CUT.acts.rx)CUT.acts.rx.alpha=1-e});CUT.mv=CUT.mv.filter(m=>m.who!=='rx');delete CUT.acts.rx}
/* ---------- SCENE 04-A : 3,000골드 주기 ---------- */
async function sq12d(){const Q=sq12();if(Q.st!=='NPC_EXIT'){cutFace('me',3);rxP('coin');try{SFX.play('coin')}catch(e){}await sqPop('-3,000 G','롤렉스 대머리에게 후원했습니다.','#ffd84a');rxP('bag');try{SFX.play('coin')}catch(e){}await wait(800)}
 sq12St('NPC_EXIT');rxP('greet');cutEmo('rx','e:heart',1500);try{SFX.play('buff')}catch(e){}await wait(500);await epSay(RX('씹덕피규어 사러가야징~',3));
 const a=CUT.acts.rx;if(a){a.say={t:'♪ 흥~ 흥흥~',t0:performance.now(),ms:3200}}const sub=t3Door('cave')||[.16,.9],hm=setInterval(()=>{try{SFX.play('pop')}catch(e){}},600);
 await rxLeave(T2.pan==='plaza'?sub[0]:T2.x-.4,T2.pan==='plaza'?sub[1]:T2.y+.2,.13,2600);clearInterval(hm);
 await wait(500);cutFace('me',3);await epSay(M4('…….'));await epSay(I4('홍대 가나 보네.'));sqBgm('');await wait(1300);await sq12Fin()}
/* ---------- SCENE 04-B : 안 주기 ---------- */
async function sq12e(){sq12St('NPC_EXIT');rxP('hand');await wait(700);rxP('sigh');cutEmo('rx','gloom',1800);try{SFX.play('ep0sigh')}catch(e){}await wait(1300);sqBgm('');
 const st=setInterval(()=>{try{SFX.play('step')}catch(e){}},700);await rxLeave(T2.x-.35,T2.y-.12,.045,3400);clearInterval(st);
 await wait(600);await epSay(M4('…….'));await wait(1100);await sq12Fin()}
async function sq12Fin(){await cutFade(1,900);const Q=sq12();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_012&&sv.sq.SQ_012.done);epClear();CUT.mfx=[];T2.camX=T2.camY=null;sqBgm(undefined);cutEnd();try{render()}catch(e){}
 await sqDone('12','구걸 시즌2','<span>완료 보상 없음</span>');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ======================= SUB QUEST #13 「감자스프 먹고싶어.」 ======================= */
const sq13St=st=>sqSet('SQ_013',{st}),SQ13CK=['AUTO_QUEST_REGISTERED','VISIT_RESTAURANT','COOKING','SOUP_CRAFTED','VISIT_MASTER'];
const soupN=()=>{const c=S.cook;return c&&c.st&&c.st.soup?c.st.soup.length:0};
/* 퀘스트 동안은 식당 레벨과 상관없이 감자 수프를 고를 수 있게 (재료·수량은 원래 레시피 그대로) */
{const o=MEAL.find(x=>x.id==='soup');if(o){const lv0=o.lv;Object.defineProperty(o,'lv',{get(){const Q=typeof S!=='undefined'&&S&&S.sq&&S.sq.SQ_013;return Q&&!Q.soupGiven&&SQ13CK.includes(Q.st)?Math.min(lv0,kitLv()):lv0},configurable:true})}}
/* 등록 뒤에 시작한 감자 수프가 완성되면 '직접 만들었음'으로 센다 */
{const _t=ckTick;ckTick=function(){const Q=typeof S!=='undefined'&&S&&S.sq&&S.sq.SQ_013,c=S&&S.cook;let n=0;if(Q&&Q.regAt&&!Q.crafted&&!Q.soupGiven&&c&&c.q)n=c.q.filter(q=>q&&q.id==='soup'&&q.t0>=Q.regAt&&Date.now()>=q.t0+q.dur).length;const r=_t.apply(this,arguments);
 if(n&&!Q.crafted){Q.crafted=1;if(SQ13CK.includes(Q.st))Q.st='SOUP_CRAFTED';save();setTimeout(()=>{try{toast('퀘스트: 감자스프 완성! 도야에게 가져가요');sq13Obj()}catch(e){}},400)}return r}}
function sq13Obj(){const Q=sq13();if(!Q||Q.done)return;let m=null;
 if(['AUTO_QUEST_REGISTERED','VISIT_RESTAURANT'].includes(Q.st))m=['춘식이 식당 방문하기',SQ1215ARW.rest];
 else if(Q.st==='COOKING'||Q.st==='SOUP_CRAFTED'&&!soupN())m=[Q.crafted?'감자스프 다시 만들기 (춘식이 식당 · 요리)':'감자스프 만들기 (춘식이 식당 · 요리)',SQ1215ARW.rest];
 else if(Q.st==='SOUP_CRAFTED'||Q.st==='VISIT_MASTER')m=['도야에게 감자스프 전달하기 (길드 3층 마스터실)',SQ1215ARW.master];
 sqObjOf('SQ_013',m&&m[0],m&&m[1])}
/* ---------- SCENE 01~02 : 숙소에서 받은 메시지 → 읽씹 실패 ---------- */
async function sq13a(){const Q=sq13();e4Cut();if(T2.pan!=='camp')await cutGo('camp',.745,.775,2);await wait(400);
 sq13St('MESSAGE_RECEIVED');epWatchFx('shake');try{SFX.play('ep0ping')}catch(e){}await epW('님앙 마스터한테 문자 왔음.');epWatchFx(null);
 await epSay(I4('머쉬의 본거지를 벌써 찾으셨나?'));await sqMsgBox('감자스프 먹고싶어.');sq13St('MESSAGE_READ');
 sqBgm('');await wait(900);await epSay(M4('…….'));await epSay(I4('아직 하루 남았구나.'));sqBgm(undefined);
 /* SCENE 02 */
 await epSay(I4('딱히 만들어 달라는 말은 없으니까….'),I4('그냥 못 본 척하자.'));await sqMsgBox('감자스프 먹고싶어.','닫기');
 epWatchFx('shake');try{SFX.play('ep0ping')}catch(e){}await wait(400);Object.assign(Q,{st:'AUTO_QUEST_REGISTERED',regAt:Date.now()});await sqCommit(sv=>sv.sq&&sv.sq.SQ_013&&sv.sq.SQ_013.regAt);
 await epW('님아 신규 퀘스트 등록했음.');epWatchFx(null);cutEmo('me','e:q',1300);await epSay(M4('…뭐?'));await epW('마스터한테 감자스프 만들어다 주면 됨.');
 await epSay(M4('아니, 만들어 달라고는 안 하셨잖아.'));await epW('그걸 꼭 말로 해야 앎?');await epSay(M4('…….'));await epW('사회생활 열심히 하셈.');
 await sqCard('SUB QUEST #13','감자스프 먹고싶어.','춘식이식당 방문 · 감자스프 제작 · 도야에게 전달');await epSay(I4('직장생활에 최적화된 시계다.'));
 sq13St('VISIT_RESTAURANT');cutEnd();sqBgm(undefined);sq13Obj()}
/* ---------- SCENE 03 : 춘식이식당 ---------- */
async function sq13b(){e4Cut();await wait(300);await epW('님아 여기서 요리 가능함.','감자스프 선택하고 재료 확인하셈.');if(!(ckS().ch||[]).some(Boolean))await epW('요리사 자리에 용병 한 명은 앉혀야 함.');await epW('마스터 배고프심. 빨리 ㄱㄱ.');
 await epSay(I4('내 아침도 아직 안 먹었는데….'));const Q=sq13();if(!Q.crafted)sq13St('COOKING');else sq13St('SOUP_CRAFTED');cutEnd();sq13Obj();
 await sqCard('퀘스트 갱신','감자스프 만들기','✔ 춘식이식당 방문하기')}
/* ---------- SCENE 04 : 감자스프의 보답 ---------- */
/* 수프 1그릇 차감 + 모자 지급 + 기록을 한 번에 (최초 1회) */
function sq13Grant(){const Q=sq13();if(Q.hatGot)return true;const c=ckS(),arr=c.st.soup;if(!arr||!arr.length)return false;arr.splice(arr.indexOf(Math.min(...arr)),1);if(!arr.length)delete c.st.soup;
 const it=sqArmor('helm',SQ13HAT,Q1A+'beret_ic.png?v=1');S.items.push(it);Object.assign(Q,{soupGiven:1,hatGot:1,hatId:it.id,st:'REWARD_ACQUIRED'});save();return true}
/* ★4(영웅) 방어구. 전용 능력치가 정해지기 전이라 같은 종류 기본 능력치만 씀 (서브퀘 #11 핑크하이힐과 같은 방식) */
function sqArmor(rid,name,pic){const rc=RECIPE.find(r=>r.id===rid),lv=Math.max(1,Math.min(10,Math.ceil(Math.max(1,...S.roster.map(m=>m.lv))/4))),k=RAR[3].m,R2=x=>Math.round(x*k),it={id:++S.uid,rc:rid,slot:rc.slot,cls:rc.cls.slice(),lv,rar:3,req:reqLv(lv),name,aset:0,opt:[],pic,sq1215:1};
 if(rid==='helm'){it.def=R2(1+lv*1.5);it.hp=R2(4+lv*6)}return it}
async function sq13c(){const Q=sq13();await dySet('dy13');sqBgm('ep0calm');
 if(!Q.hatGot){sq13St('SOUP_DELIVERED');await epSay(M4('마스터님, 감자스프 가져왔어요.'));await sqShow(Q1A+'soup.png?v=1','soup',1300);
  cutAnim('dy13','nod',{ms:240});cutEmo('dy13','e:heart',1500);await epSay(DY('어? 만들어 왔어?'),M4('…네.'),DY('그냥 먹고 싶다고 한 건데.'));
  sqBgm('');await wait(1500);await epSay(M4('…….'));cutFace('me',2);await wait(700);await epW('님아 왜 봄?');await epSay(M4('…….'));cutFace('me',0);sqBgm('ep0calm');
  cutEmo('dy13','e:shine',1400);await epSay(DY('고마워. 잘 먹을게.'));await wait(600);cutAnim('dy13','point',{once:true,ms:220});await epSay(DY('참, 이거 가져가.'));
  if(!sq13Grant()){await epW('님아 감자스프가 없음…','다시 만들어서 가져가셈.');sq13St('SOUP_CRAFTED');dyEnd();sq13Obj();return}
  await sqCommit(sv=>sv.sq&&sv.sq.SQ_013&&sv.sq.SQ_013.hatGot)}
 const it=S.items.find(x=>x.id===Q.hatId);await cutFade(.85,500);await acq4(Q1A+'beret.png?v=1','★★★★ '+SQ13HAT+' × 1','도야가 감자스프의 답례로 건넨 모자. 방어구(모자)'+itTxt(it));await cutFade(0,400);
 await epW('님아 사회생활 잘했음.');await epSay(M4('…….'));await sq13Fin()}
async function sq13Fin(){await cutFade(1,900);const Q=sq13();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});CUT.arrow=null;await sqCommit(sv=>sv.sq&&sv.sq.SQ_013&&sv.sq.SQ_013.done);epClear();dyEnd();
 await sqDone('13','감자스프 먹고싶어.',`<span>획득 보상</span><p><img src="${Q1A}beret_ic.png?v=1" alt="">${SQ13HAT} ×1</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ======================= SUB QUEST #14 「미아를 찾습니다」 ======================= */
const sq14St=st=>sqSet('SQ_014',{st});
const tisM=()=>S.roster.find(m=>m.uq==='tissue'),tisIn=()=>S.party.some(id=>{const m=byId(id);return m&&m.uq==='tissue'});
const SQ14HUNT=['CHARACTER_SEARCH','CHARACTER_OWNED','PARTY_FORMATION','RETURN_MASTER'];
function sq14Obj(){const Q=sq14();if(!Q||Q.done)return;let m=null;
 if(['MESSAGE_READ','VISIT_MASTER'].includes(Q.st))m=['길드 마스터에게 자세한 사정 듣기 (길드 3층 마스터실)',SQARW.master];
 else if(SQ14HUNT.includes(Q.st))m=!tisM()?['도야의 아들 찾기 · 휴대용티슈 획득하기 (0/1)',null]:!tisIn()?['휴대용티슈 획득하기 (1/1) · 휴대용티슈를 전투 파티에 편성하기 (0/1)',null]:['휴대용티슈를 전투 파티에 편성하기 (1/1) · 도야에게 휴대용티슈 데려가기 (0/1)',SQARW.master];
 sqObjOf('SQ_014',m&&m[0],m&&m[1])}
/* 퀘스트 목표 카드 (찾아야 할 캐릭터 초상화) */
function sq14Card(){return new Promise(res=>{try{SFX.play('event')}catch(e){}const u=UNIQ.tissue,d=cutOv('sqmsg','sq14w');
 d.innerHTML=`<div class="m"><small>📜 퀘스트 갱신 · SUB QUEST #14</small><p class="fr">도야의 아들 찾기</p><div class="wt"><img src="${u.face}" alt=""><div><em>찾아야 할 캐릭터</em><b>★★★★★ ${esc(u.name)}</b></div></div><ul><li>휴대용티슈 획득하기</li><li>휴대용티슈를 전투 파티에 편성하기</li><li>휴대용티슈를 도야에게 데려가기</li></ul><button>확인</button></div>`;
 let gone=0;const go=()=>{if(gone)return;gone=1;removeEventListener('keydown',kd,true);try{SFX.play('ui')}catch(e){}d.remove();res()};const kd=e=>{if(['z','Z','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)go()}};
 setTimeout(()=>addEventListener('keydown',kd,true),300);d.querySelector('button').onclick=go;if(window.EP0AUTO)setTimeout(go,900)})}
/* ---------- SCENE 01 : 마스터의 아들 ---------- */
async function sq14a(){e4Cut();T2.goal=null;await wait(300);sq14St('MESSAGE_RECEIVED');epWatchFx('shake');try{SFX.play('ep0ping')}catch(e){}await epW('님앙 마스터한테 문자 왔음.');epWatchFx(null);
 await sqMsgBox('내 아들 좀 찾아줘.');sq14St('MESSAGE_READ');cutEmo('me','e:q',1500);await wait(700);await epSay(M4('…아들?'),I4('마스터님 결혼하셨었나?'));
 await sqCard('SUB QUEST #14','미아를 찾습니다','길드 마스터에게 자세한 사정 듣기 · 모험가길드 3층 마스터실');sq14St('VISIT_MASTER');cutEnd();sq14Obj()}
/* ---------- SCENE 02 : 20년 전의 이야기 ---------- */
async function sq14b(){sq14St('MISSING_SON_DIALOGUE');sqObjOf('SQ_014',null,null);await dySet('dy14');sqBgm('ep0calm');const a=CUT.acts.dy14;
 await epSay(M4('마스터님, 아들을 찾아달라는 게 무슨 말씀이세요?'),DY('20년 전에 잃어버렸거든.'));cutEmo('me','e:q',1300);await epSay(M4('20년이요?'),DY('응. 아직도 못 찾았어.'));
 sqBgm('');await wait(1600);cutEmo('me','sweat',1500);await wait(600);mfZoom(a.x,a.y-.06,2.2,2400);await wait(2600);await epSay(I4('당신 대체 몇 살이야.'));await wait(900);mfZoom(.5,.5,1,700);await wait(700);sqBgm('ep0calm');
 await epSay(M4('혹시 아드님 성함이 어떻게 되는데요?'),DY('휴대용티슈.'));sqBgm('');await epSay(M4('…네?'));await wait(400);await epSay(DY('휴대용티슈.'));await wait(1700);cutEmo('me','gloom',1500);
 await epSay(I4('나이보다 작명 센스가 더 궁금해졌다.'));sqBgm('ep0calm');await epSay(DY('찾으면 데려와 줘.'));await epW('님아 미아 찾기 ㄱㄱ.');
 sq14St(!tisM()?'CHARACTER_SEARCH':!tisIn()?'CHARACTER_OWNED':'PARTY_FORMATION');await sqCommit(sv=>sv.sq&&sv.sq.SQ_014&&SQ14HUNT.includes(sv.sq.SQ_014.st));dyEnd();await sq14Card();sq14Obj()}
/* ---------- SCENE 04 : 20년 만의 재회 ---------- */
function sq14Grant(){const Q=sq14();if(Q.staffGot)return;const rc=RECIPE.find(r=>r.id==='w_staff'),it=mkWpn(rc,4);Object.assign(it,{name:SQ14STAFF,pic:Q1A+'staff_ic.png?v=1',sq14:1});S.items.push(it);Object.assign(Q,{staffGot:1,staffId:it.id,st:'REWARD_ACQUIRED'});save()}
async function sq14c(){const Q=sq14();if(!Q.staffGot&&!(tisM()&&tisIn())){sq14Obj();return}await dySet('dy14');sqBgm('ep0calm');const N=dyN();
 const tk=uqActor('tissue');await imgReady(UNIQ.tissue.ws,3000);cutAct('tis',tk,.44,.5,'idle',{free:1,ms:200});
 if(!Q.staffGot){sq14St('REUNION');await epSay(M4('마스터님, 데려왔어요.'));await wait(400);cutEmo('dy14','ex',1200);await wait(900);cutEmo('dy14','e:heart',1600);await epSay(DY('어, 우리 아들.'));
  await cutWalk('dy14',.465,N.y+.08,{spd:.09,direct:true});cutAnim('dy14','idle',{ms:240});await epSay(DY('오랜만이네.'));await wait(900);await epSay(I4('20년 만에 만난 아들에게 하는 인사가 저게 끝인가.'));
  await cutWalk('dy14',.5,N.y+.04,{spd:.09,direct:true});cutAnim('dy14','idle',{ms:240});await epSay(DY('찾아줘서 고마워.'));cutAnim('dy14','point',{once:true,ms:220});await epSay(DY('이거 가져가.'));
  if(!tisIn()){await epW('님아 휴대용티슈가 파티에 없음.','파티에 넣고 다시 오셈.');sq14St('CHARACTER_OWNED');dyEnd();sq14Obj();return}
  sq14Grant();await sqCommit(sv=>sv.sq&&sv.sq.SQ_014&&sv.sq.SQ_014.staffGot)}
 const it=S.items.find(x=>x.id===Q.staffId);await cutFade(.85,500);await acq4(Q1A+'staff.png?v=1','★★★★ '+SQ14STAFF+' × 1','20년 만에 아들을 찾아 준 답례. 무기(지팡이)'+itTxt(it));await cutFade(0,300);await sq14Fin()}
async function sq14Fin(){await cutFade(1,700);const Q=sq14();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});CUT.arrow=null;await sqCommit(sv=>sv.sq&&sv.sq.SQ_014&&sv.sq.SQ_014.done);epClear();dyEnd();
 await sqDone('14','미아를 찾습니다',`<span>획득 보상</span><p><img src="${Q1A}staff_ic.png?v=1" alt="">${SQ14STAFF} ×1</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ======================= SUB QUEST #15 「패면 안됩니다」 (춘식이 식당) ======================= */
const sq15St=st=>sqSet('SQ_015',{st});
const csM=()=>S.roster.find(m=>m.uq==='chunsik'),csIn=()=>S.party.some(id=>{const m=byId(id);return m&&m.uq==='chunsik'});
const B15A=t=>({n:'대머리 A',f:SF(0),t}),B15B=t=>({n:'대머리 B',f:'assets/sq/baldB_f2.png?v=1',t}),B15C=t=>({n:'대머리 C',f:SF(3),t}),B15S=t=>({n:'대머리들',f:SF(1),t}),CS15=t=>({n:UNIQ.chunsik.name,f:UNIQ.chunsik.face,t});
EPA.dg15={im:Q1A+'dagger_ic.png?v=1',cw:422,ch:381,ref:1150,foot:30,F:{idle:[0]}};
const B15=[['b1','suit',.44,.62],['b2','baldB',.50,.60],['b3','baldC',.56,.62]];
function sq15Grant(){const Q=sq15();if(Q.got)return;const rc=RECIPE.find(r=>r.id==='w_dagger'),it=mkWpn(rc,4);Object.assign(it,{name:SQ15DAGGER,pic:Q1A+'dagger_ic.png?v=1',sq15:1});S.items.push(it);Object.assign(Q,{got:1,itemId:it.id,st:'DAGGER_ACQUIRED'});save()}
async function sq15a(){const Q=sq15();sq15St('STARTED');e4Cut();T2.goal=null;await imgReady(UNIQ.chunsik.ws,3000);if(T2.pan!=='rest')await cutGo('rest',.5,.89,0);else{T2.x=.5;T2.y=.89;T2.face=0}
 cutAct('cs',uqActor('chunsik'),.455,.93,'back',{free:1,ms:200});B15.forEach(([id,k,x,y],i)=>cutAct(id,k,x,y,i===1?'idle':'stand',{shine:1,ph:i*.4,flip:i===0?1:0}));
 await Promise.all([cutWalk('me',.5,.74,{spd:.15}),(async()=>{await wait(250);await cutWalk('cs',.455,.775,{spd:.15,direct:true});cutAnim('cs','back',{ms:200})})()]);cutFace('me',0);await cutCam(.5,.64,700);
 /* SCENE 01 : 덜덜번쩍 */
 await epSay(B15A('님앙.. 무서움..'),B15B('덜덜번쩍'),B15C('덜번덜번'),B15B('뭐임 님 mz임'));await epSay(I4('대체 뭘 줄인 거야.'));
 await sqCard('SUB QUEST #15','패면 안됩니다','서브퀘스트 발생!');
 /* SCENE 02 : 나타남 */
 sq15St('REVEALED');cutFace('b1',2);cutEmo('b1','ex',1400);try{SFX.play('shout')}catch(e){}cutShake(300);await wait(500);await epSay(Object.assign(B15A('대끼야아악!!!!!!!!!!'),{shk:1}),B15A('나타남!!!!!!'));
 for(const [id] of B15){cutFace(id,2);cutEmo(id,'sweat',1800)}await Promise.all(B15.map(([id,,x,y])=>cutWalk(id,x+(x-.5)*.3,y-.035,{spd:.06,direct:true})));for(const [id] of B15)cutFace(id,2);
 await epSay(M4('…?'));cutFace('me',2);await wait(500);await epSay(M4('대체 무슨 짓을 한 거야?'));cutEmo('cs','e:q',1500);await epSay(CS15('나 아무것도 안 했는데..??'));
 cutFace('me',0);cutEmo('b1','e:angry',1300);await epSay(B15A('아님!!!!!! 저 봤음!!!!!!'),B15B('비 오는 날 저 사람이 여자를 개패듯이 패는 거 봤음!!!!'),B15C('저도 봤음.. 개무서웠음..'),B15A('덜덜번쩍..'));
 cutFace('me',2);await wait(900);await epSay(CS15('그게 왜..?'));await wait(500);await epSay(CS15('니네 그리고 성비 100:0이잖아.'));
 sqBgm('');await wait(2200);cutFace('me',0);await wait(1200);
 /* SCENE 03 : 분실물 */
 sq15St('ESCAPE');await cutWalk('cs',.47,.70,{spd:.08,direct:true});cutAnim('cs','back',{ms:200});for(const [id] of B15)cutEmo(id,'ex',1500);try{SFX.play('event')}catch(e){}await wait(900);
 cutShake(400);await epSay(Object.assign(B15S('대끼야아악!!!!!!!!!!'),{shk:1}));try{SFX.play('brk')}catch(e){}
 const ex=T2P.rest.exit,drop=[CUT.acts.b2.x,CUT.acts.b2.y+.02],runs=B15.map(([id],i)=>(async()=>{await wait(i*120);await cutWalk(id,ex[0]+(i-1)*.03,ex[1]+.02,{spd:.55});delete CUT.acts[id]})());
 (async()=>{for(let i=0;i<8;i++){try{SFX.play('step')}catch(e){}await wait(140)}})();await wait(350);cutAct('dg','dg15',drop[0],drop[1],'idle',{free:1});try{SFX.play('drop')}catch(e){}
 await Promise.all(runs);sqBgm(undefined);await wait(900);cutEmo('dg','e:shine',1300);await wait(700);
 await cutWalk('cs',drop[0]-.03,drop[1]+.02,{spd:.12,direct:true});cutAnim('cs','idle',{ms:200});await wait(500);delete CUT.acts.dg;try{SFX.play('open')}catch(e){}await wait(400);
 await epSay(CS15('어제 잃어버렸어.'));await wait(500);await epSay(I4('…그럼 저 사람들은 왜 가지고 있었던 거지?'));
 sq15Grant();await sqCommit(sv=>sv.sq&&sv.sq.SQ_015&&sv.sq.SQ_015.got);await sq15b()}
async function sq15b(){const Q=sq15(),it=S.items.find(x=>x.id===Q.itemId);if(!CUT.on)e4Cut();await cutFade(.85,500);await acq4(Q1A+'dagger.png?v=1','★★★★ '+SQ15DAGGER+' × 1','대머리들이 떨어뜨리고 간 단검. 무기(단검)'+itTxt(it));
 await cutFade(1,600);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_015&&sv.sq.SQ_015.done);epClear();T2.camX=T2.camY=null;sqBgm(undefined);cutEnd();try{render()}catch(e){}
 await sqDone('15','패면 안됩니다',`<span>획득 보상</span><p><img src="${Q1A}dagger_ic.png?v=1" alt="">${SQ15DAGGER} ×1</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ======================= 마스터실 도야에게 말 걸기 (#13 전달 · #14 사정 듣기·재회) ======================= */
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='gmaster'&&!doyaOut()&&sqFree()&&!SQ.busy){const A=sq14(),B=sq13();
 if(A&&!A.done&&['MESSAGE_READ','VISIT_MASTER'].includes(A.st)){sqRun(sq14b);return true}
 if(A&&!A.done&&(SQ14HUNT.includes(A.st)||A.st==='REUNION')&&tisM()&&tisIn()){sqRun(sq14c);return true}
 if(B&&!B.done&&['SOUP_CRAFTED','VISIT_MASTER','SOUP_DELIVERED'].includes(B.st)&&soupN()){sqRun(sq13c);return true}}return _i(o)}}

/* ======================= 개방 · 발동 · 이어하기 ======================= */
let SQ1215PAN=null;
function sq1215Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;S.sq=S.sq||{};const pan=SCREEN==='village'?T2.pan:null,prev=SQ1215PAN;SQ1215PAN=pan;const entered=pan&&pan!==prev;
 const e5=ep5Day();let A=S.sq.SQ_012,B=S.sq.SQ_013,C=S.sq.SQ_014,E=S.sq.SQ_015;
 if(e5!=null){if(!A){A=S.sq.SQ_012={st:'WAITING',d0:e5};save()}if(!B){B=S.sq.SQ_013={st:'WAITING',d0:e5};save()}}
 if(!C&&(S.bookClear|0)>=3){C=S.sq.SQ_014={st:'AVAILABLE',openDay:S.day};save()}
 if(!E&&csM()){E=S.sq.SQ_015={st:'AVAILABLE',openDay:S.day};save()}
 if(A&&A.st==='WAITING'&&S.day>A.d0){A.st='AVAILABLE';save()}if(B&&B.st==='WAITING'&&S.day>=B.d0+2){B.st='AVAILABLE';save()}
 /* 목표 갱신 */
 if(B&&!B.done){if(B.crafted&&['VISIT_RESTAURANT','COOKING'].includes(B.st)&&pan!=='rest'){B.st='SOUP_CRAFTED';save()}const k='B'+B.st+soupN();if(sq1215Poll.b!==k){sq1215Poll.b=k;sq13Obj()}}
 if(C&&!C.done){if(SQ14HUNT.includes(C.st)&&!CUT.on){const s=!tisM()?'CHARACTER_SEARCH':!tisIn()?'CHARACTER_OWNED':'PARTY_FORMATION';if(C.st!==s&&C.st!=='RETURN_MASTER'||C.st==='RETURN_MASTER'&&!tisIn()){C.st=s;save()}}const k='C'+C.st+(tisM()?1:0)+(tisIn()?1:0);if(sq1215Poll.c!==k){sq1215Poll.c=k;sq14Obj()}}
 {const O=sqActObj();if(O&&O.arw&&[A,B,C].includes(O)&&!epCur()&&!CUT.on&&!CUT.arrow)CUT.arrow=O.arw}
 if(!pan||!sqFree()||!sqVil())return;
 /* #12 */
 if(A&&!A.done){if(A.choice)return sqRun(async()=>{await sq12Set();await (A.choice==='give'?sq12d():sq12e())});
  if(['STARTED','DONATION_REQUEST','CHOICE_PENDING'].includes(A.st)){A.st='AVAILABLE';save()}if(A.st==='AVAILABLE'&&entered&&pan==='plaza')return sqRun(sq12a)}
 /* #13 */
 if(B&&!B.done){if(B.hatGot)return sqRun(async()=>{await sq13c()});
  if(['AVAILABLE','MESSAGE_RECEIVED','MESSAGE_READ'].includes(B.st)&&S.phase==='morning')return sqRun(sq13a);
  if(['AUTO_QUEST_REGISTERED','VISIT_RESTAURANT'].includes(B.st)&&pan==='rest')return sqRun(sq13b);
  if(B.st==='SOUP_DELIVERED'){B.st='SOUP_CRAFTED';save()}}
 /* #14 */
 if(C&&!C.done){if(C.staffGot)return sqRun(sq14c);if(['AVAILABLE','MESSAGE_RECEIVED'].includes(C.st))return sqRun(sq14a);if(C.st==='MISSING_SON_DIALOGUE'){C.st='VISIT_MASTER';save()}if(C.st==='REUNION'){C.st='PARTY_FORMATION';save()}}
 /* #15 */
 if(E&&!E.done){if(E.got)return sqRun(sq15b);if(['STARTED','REVEALED','ESCAPE'].includes(E.st)){E.st='AVAILABLE';save()}if(E.st==='AVAILABLE'&&entered&&pan==='rest'&&csIn())return sqRun(sq15a)}
 }catch(e){console.error('sq1215Poll',e)}}
setInterval(sq1215Poll,300);
