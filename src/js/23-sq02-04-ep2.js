/* =============== #02 =============== */
const sq2=()=>sqQ('SQ_002');
const SQ2MINE={plaza:[.72,.89],north:[.70,.46],south:[.71,.36],east:[.18,.89],camp:[.5,.88],ghq1:[.5,.95],cvs:[.52,.92],rest:[.5,.92],smithy:[.5,.9]};
/* 2026-12-30 QA: 광산 안에서는 화살표가 없던 것 → 가장 가까운 남은 광맥을 가리킴(광맥 자리는 날마다 바뀌어 그때그때 계산) */
Object.defineProperty(SQ2MINE,'mine',{enumerable:true,get(){try{if(typeof T2==='undefined'||T2.pan!=='mine')return [.5,.5];let b=null,bd=9;for(const o of mineNodes()){if(o.done)continue;const d=Math.hypot((o.x-T2.x)*1.33,o.y-T2.y);if(d<bd){bd=d;b=o}}return b?[b.x,b.y+.02]:null}catch(e){return null}}});
const SQ2FORGE={plaza:[.03,.52],west:[.43,.26],ghq1:[.5,.95],camp:[.5,.88],north:[.5,.98],south:[.5,.03],east:[.04,.5],mine:[.53,.88],cvs:[.52,.92],rest:[.5,.92]};
const SQ2DOC=['오 잘 캠.','재능 있는 듯.','조금만 더 캐셈.','역시 내 동료임.','광부 해도 될 듯.','난 여기서 정신적으로 도와주고 있음.','님아 땀 많이 남.','완드 예쁘게 만들어주셈.','나 응원 열심히 하고 있음.','노력하는 모습 보기 좋음.'];
const SQ2AFTER=['님이 만들어준 완드 잘 쓰고 있음.','이거 내 보물임.','환자들도 완드 예쁘다고 함.','님 덕분에 치료할 맛 남.','이거 돈 줘도 안 팖.','동료한테 받은 거라 소중함.','님 생각하면서 매일 완드 닦고 있음.','이제 완드에서 이상한 소리 안 남.','님아 나 요즘 방어구도 갖고 싶음.'];
const SQ2NEED=1;/* 2026-12-24 사용자: 의사맨 완드 재료 최소한으로(광석 캐기·완드 재료 모두 1개, 예전 3) */
function sq2NeedTalk(){const Q=sq2();return !!(Q&&Q.st==='GIVE_WAND')}
function sq2Free(){const Q=sq2();return !!(Q&&Q.st==='CRAFT_WAND'&&!fgS().some(x=>x&&x.sq===2)&&!S.items.some(x=>x.sq2))}
/* 대장간 1회 한정: 의사맨의 번쩍! 으로 제작시간 삭제 */
async function sq2Flash(slot,idx){const o=$('#fgov');if(o)o.remove();epClear();cutStart();const q=cutSnap(T2P[T2.pan],T2.x+.06,T2.y+.01);cutAct('doc','doc',q[0]+.12,q[1],'idle',{flip:1});await cutWalk('doc',q[0],q[1],{spd:.16});cutFace('me',T2.x<q[0]?1:3);
 await epSay(DO('님아 잠깐.'),DO('이건 내가 해낼 수 있음.'),DO('보셈 보셈.'));cutAnim('doc','up',{once:true});await wait(500);
 try{SFX.play('genesis')}catch(e){}sqFlash(900,'rgba(255,250,230,.85)');await epSay(DO('번쩍!!!!!!!!!'));slot.t0=Date.now()-slot.dur-10;save();
 await wait(500);cutEmo('me','e:q',1600);await epSay(IN('대머리는 번쩍으로 뭐든지 해낼 수 있는 걸까…?'),IN('…아무렴 어때.'));
 delete CUT.acts.doc;cutEnd();
 /* 바로 받기 → 제작 완료 창 → 의사맨 대화 */
 const sl=fgS();if(sl[idx]===slot){const it=slot.it;it.id=++S.uid;S.items.push(it);sl[idx]=null;sq2Crafted(it);save();render();
  await sqItemAcq({top:'CRAFT COMPLETE',title:'제작 완료!',html:'<img src="assets/sq/newwand.png?v=2" alt="">',name:'의사맨을 위한 완드',desc:'직접 캔 철광석으로 만든 완드. 의사맨에게 선물하자.'})}
 await sq2Give()}
function sq2Obj(){const Q=sq2();if(!Q)return;const m={TRAVEL_MINE:['의사맨과 함께 지하철 타고 광산 가기 (던전 입구 → 탄광)',SQ2MINE],MINING:[`광산에서 직접 광석 캐기 ${Math.min(Q.mined||0,SQ2NEED)}/${SQ2NEED}`,SQ2MINE],RETURN_TOWN:['지하철 타고 마을로 돌아가기',{mine:[.53,.88]}],SMELT:['대장간 용광로에서 철광석을 철괴로 만들기',{...SQ2FORGE,smithy:[.50,.50]}],CRAFT_WAND:[fgS().some(x=>x&&x.sq===2)?'대장간에서 완드 제작 완료 기다리기':'대장간 제작 메뉴에서 완드 만들기',{...SQ2FORGE,smithy:[.18,.58]}],GIVE_WAND:['직접 만든 완드를 의사맨에게 선물하기 (의사맨에게 말 걸기)',null]}[Q.st];if(m)sqObjOf('SQ_002',m[0],m[1])}
async function sq2Start(){const Q=sq2();if(!Q||Q.st!=='AVAILABLE')return;epClear();cutStart();
 const P=T2P.camp,q=cutSnap(P,.66,.45);cutAct('doc','doc',q[0],q[1],'idle');if(T2.pan!=='camp'||Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.15)await cutGo('camp',q[0]-.06,q[1]+.01,1);cutFace('me',T2.x<q[0]?1:3);
 await epSay(DO('님아.'),ME('네?'),DO('나 요즘 갖고 싶은 거 있음.'),ME('뭔데요?'),DO('새 완드.'));
 await cutCG('assets/sq/cg_wand_old.jpg?v=1');try{SFX.play('poison')}catch(e){}await epSay(DO('이거 너무 오래 썼음.'),DO('환자 치료할 때마다 완드에서 이상한 소리 남.'));await cutCGHide(400);
 await epSay(ME('새로 사시면 되잖아요.'),DO('돈 아까움.'),ME('…….'),DO('직접 만들면 됨.'),ME('그럼 만드세요.'),DO('ㅇㅇ 광산 ㄱㄱ.'),ME('또 나도?'));
 await sqZoom('assets/u/doctor_full.png?v=1','doc docfull');await epSay(DO('동료임.'));await sqZoomHide();cutEmo('me','gloom',1800);await epSay(IN('이놈이 말하는 동료의 정의가 뭔지 궁금하다.'));
 sqSet('SQ_002',{st:'TRAVEL_MINE'});delete CUT.acts.doc;cutEnd();sqfOn([['docF','doc']]);
 await sqCard('SUB QUEST #02','새 완드가 가지고싶어요.','신규 목표: 의사맨과 함께 광산으로 이동하기');sq2Obj()}
/* 지하철 타고 광산으로 */
queueMicrotask(()=>{const _m=ACT.tomine;ACT.tomine=()=>{const Q=sq2();if(Q&&Q.st==='TRAVEL_MINE'&&!mainOn()){closeModal();return sqRun(sq2Ride)}return _m()}});
async function sq2Ride(){cutStart();sqfOff();await cutCG('assets/ep0/cg_subway.jpg?v=1');try{SFX.play('ep0train')}catch(e){}
 await epSay(ME('근데 광산까지 지하철이 다녀요?'),DO('ㅇㅇ 수도권임.'),ME('광산이요?'),DO('서울 살면서 그런 것도 모름?'),ME('…….'),IN('내가 알던 서울은 이런 곳이 아니었는데….'));
 try{SFX.play('ep0tick');SFX.play('event')}catch(e){}await wait(700);await cutFade(1,500);await cutCGHide(10);t2Enter('mine');await wait(200);
 const P=T2P.mine;const q=cutSnap(P,T2.x+.05,T2.y);cutAct('doc','doc',q[0],q[1],'idle',{flip:0});cutFace('me',1);await cutFade(0,500);
 sqSet('SQ_002',{st:'MINING',mined:0});
 await epSay(DO('여기서 완드 만들 재료 캐면 됨.'),ME('네. 캐세요.'),DO('나 힐러임.'),ME('그게 무슨 상관인데요?'),DO('님이 캐면 내가 응원해 드림.'),ME('…….'));cutAnim('doc','up',{once:true});for(let i=0;i<4;i++){try{SFX.play(i%2?'pop':'hit')}catch(e){}await wait(200)}await epSay(DO('파이팅임.'));await epSay(IN('…….'));
 epWatchFx('shake');await epW('님아 근처에 캘 수 있는 광석 있음.','광석 가까이 가서 상호작용하면 재료 획득 가능함.','완드 제작에 필요한 재료 확인하고 캐면 됨.','열심히 캐셈.','노동의 기쁨을 느껴보셈.');epWatchFx(null);await epSay(ME('…….'));
 delete CUT.acts.doc;cutEnd();sqfOn([['docF','doc']]);sq2Obj()}
/* 채광 집계 (퀘스트 중 직접 캔 광석) */
{const _e=mqEnd;mqEnd=(c,b)=>{const ok=MQ&&!c;_e(c,b);try{const Q=sq2();if(ok&&Q&&Q.st==='MINING'){Q.mined=(Q.mined||0)+1;save();sq2Obj();const a=CUT.acts.docF;if(a){cutAnim('docF','up',{once:true});cutEmo('docF','e:heart',1000)}}}catch(e){}}}
let SQ2CHEER=0;
async function sq2Mined(){cutStart();const a=CUT.acts.docF;sqfOff();const q=cutSnap(T2P.mine,T2.x+.05,T2.y);cutAct('doc','doc',a?a.x:q[0],a?a.y:q[1],'idle');await cutWalk('doc',q[0],q[1],{spd:.15});cutFace('me',1);
 await epSay(DO('오 다 모았음?'),ME('네. 다 캤어요.'),DO('수고했음.'),ME('이제 직접 만드실 거죠?'),DO('나 대장장이 아님.'),ME('저도 아닌데요.'),DO('님은 배울 수 있음.'),ME('…….'),DO('사람은 평생 배워야 하는 거임.'),IN('진짜 대단한 인간이다.'));
 await epSay(DO('난 먼저 마을 가서 기다리고 있겠음.'),DO('완드 다 되면 바로 부르셈.'));/* 2026-12-24 사용자: 엉뚱한 쪽으로 걸어갔음 → 탄광 출구(지하철, T2P.mine.exit)로 */{const E=(T2P.mine&&T2P.mine.exit)||[.53,.90];await cutWalk('doc',E[0],E[1],{spd:.15})}sqSet('SQ_002',{st:'RETURN_TOWN'});delete CUT.acts.doc;cutEnd();await sqCard('퀘스트 갱신','마을로 돌아가 철광석을 철괴로 만들기','✔ 완드 제작에 필요한 재료 수집하기');sq2Obj()}
/* 2026-12-24 사용자: 완드 만들기 전에 철광석 → 철괴(용광로) 단계 + 의사맨이 「이번만」 번쩍으로 제련을 끝내 줌.
   RETURN_TOWN → SMELT → (용광로에서 철광석 제련 시작 = sq2SmeltGo) → 번쩍 → 철괴 받음 → CRAFT_WAND(Q.bar=1이면 완드는 철괴로 만듦).
   예전 저장에서 이미 CRAFT_WAND인 사람은 그대로 철광석으로 만듦. */
async function sq2SmeltTut(){const Q=sq2();Q.smTut=1;save();epWatchFx('shake');
 await epW('님아 캔 광석은 그대로 못 씀.','용광로에서 철광석을 철괴로 녹여야 함.','용광로 여셈.');epWatchFx(null);sq2Obj()}
function sq2SmeltGo(){const Q=sq2(),j=smS().job;if(Q&&Q.st==='SMELT'&&!Q.smFlash&&j&&((j.k||'iore')==='iore'||j.list&&j.list.some(x=>x.k==='iore')))sqRun(sq2SmeltFlash)}
async function sq2SmeltFlash(){const Q=sq2();if(!Q||Q.smFlash)return;const o=$('#smov');if(o)o.remove();epClear();cutStart();
 const q=cutSnap(T2P[T2.pan],T2.x+.06,T2.y+.01);cutAct('doc','doc',q[0]+.12,q[1],'idle',{flip:1});await cutWalk('doc',q[0],q[1],{spd:.16});cutFace('me',T2.x<q[0]?1:3);
 await epSay(DO('님아 잠깐.'),DO('그거 기다리다 해 지겠음.'),DO('이번만 도와줌.'),ME('이번만이요?'),DO('ㅇㅇ 다음부턴 직접 기다리셈.'));cutAnim('doc','up',{once:true});await wait(500);
 try{SFX.play('genesis')}catch(e){}sqFlash(900,'rgba(255,250,230,.85)');await epSay(DO('번쩍!!!!!!!!!'));
 const sm=smS(),j=sm.job;let n=0;if(j&&((j.k||'iore')==='iore'||j.list&&j.list.some(x=>x.k==='iore'))){n=j.list?((j.list.find(x=>x.k==='iore')||{}).n||0):j.n;smGive(j);sm.job=null}/* 한꺼번에 굽기면 다른 광석도 같이 받음 */
 Q.smFlash=1;Q.st='CRAFT_WAND';Q.bar=1;save();render();try{SFX.play('coin')}catch(e){}
 await wait(400);cutEmo('me','e:q',1600);await epSay(IN('용광로가 순식간에 식어 버렸다.'),IN('철괴 '+n+'개가 반짝이고 있다.'),DO('이제 대장간 제작 메뉴에서 완드 만드셈.'));
 delete CUT.acts.doc;cutEnd();await sqCard('퀘스트 갱신','대장간 제작 메뉴에서 완드 만들기','✔ 철광석을 철괴로 만들기');sq2Obj()}
async function sq2Smithy(){const Q=sq2();Q.forgeTut=1;save();epWatchFx('shake');
 await epW('님아 직접 모은 재료로 장비 제작 가능함.','대장간 제작 메뉴 여셈.');epWatchFx(null);sq2Obj()}
async function sq2ForgeTalk(){await epW('제작 메뉴에서 만들고 싶은 무기 선택하면 됨.','이번에는 완드 만들어야 함.','재료 충분한지 확인하셈.','준비됐으면 제작 ㄱㄱ.')}
/* 대장간: 퀘스트 완드 제작 (직접 캐 온 재료로 · 결과는 완드로 확정) */
function sq2Wand(){const rc=RECIPE.find(r=>r.id==='w_wand'),it=rollItem(rc,1);it.sq2=1;it.name='의사맨을 위한 '+it.name;return it}
function sq2Crafted(it){const Q=sq2();if(!Q)return;it.sq2=1;Q.st='GIVE_WAND';Q.wandId=it.id;Q.crafted=1;save()}
async function sq2CraftTalk(){const Q=sq2();Q.craftTalk=1;save();try{SFX.play('event')}catch(e){}await epW('제작 성공했음.','님아 이제 무기도 직접 만들 줄 앎.','점점 쓸모 있는 인재가 되어가고 있음.');await epSay(ME('…….'));sq2Obj()}
/* SCENE 06~08 : 선물 → 덩굴 대검 */
async function sq2Give(){const Q=sq2();const w=S.items.find(x=>x.sq2);if(!w){Q.st='CRAFT_WAND';Q.craftTalk=0;save();toast('직접 만든 완드가 없어요. 대장간에서 다시 만들어 주세요');return sq2Obj()}
 epClear();cutStart();const a=CUT.acts.docF;sqfOff();const q=a?[a.x,a.y]:cutSnap(T2P[T2.pan],T2.x+.05,T2.y);cutAct('doc','doc',q[0],q[1],'idle',{flip:T2.x<q[0]?0:1});cutFace('me',T2.x<q[0]?1:3);
 await epSay(DO('님아 만들었음?'),ME('네. 여기요.'));
 await cutCG('assets/sq/cg_wand_new.jpg?v=1');try{SFX.play('harp')}catch(e){}await wait(1600);await cutCGHide(400);cutAnim('doc','hold');cutEmo('doc','e:shine',1600);try{SFX.play('buff')}catch(e){}await wait(1100);
 await epSay(DO('오.'),DO('개예쁨.'),DO('이거 진짜 나 주는 거임?'),ME('네. 처음부터 그거 만들러 간 거잖아요.'),DO('…….'));await wait(900);
 sqBgm('ep0love');await epSay(DO('나한테 직접 만든 선물 주는 사람 처음임.'),ME('…….'),DO('고마움.'),ME('뭐… 별거 아니에요.'));
 cutAnim('doc','heart');cutEmo('doc','e:heart',2200);await epSay(DO('평생 쓸 거임.'),IN('그래도 기뻐하는 모습을 보니 나쁘지는 않네.'));
 /* SCENE 07 */
 cutAnim('doc','idle');await epSay(DO('님아 잠깐만.'),ME('네?'),DO('나도 줄 거 있음.'));
 /* 완드 회수 + ★3 덩굴 대검 지급 + 기록 → 한 번에 저장 (무기 밸런스 2026-12-18: ★4 → ★3) */
 let sw=null;if(!Q.rewarded){const w2=S.items.find(x=>x.sq2);if(w2){const ow=ownerOf(w2);if(ow)for(const k of Object.keys(ow.eq))if(ow.eq[k]===w2.id)delete ow.eq[k];S.items=S.items.filter(x=>x!==w2)}Q.wandGiven=1;
  const rc=RECIPE.find(r=>r.id==='w_gs');sw=mkWpn(rc,3);sw.name='덩굴 대검';sw.sqRew=2;
  S.items.push(sw);Q.swordId=sw.id;Q.rewarded=1;Q.st='COMPLETED';Q.done=1;Q.doneDay=S.day;Q.obj=null;Q.arw=null}
 else sw=S.items.find(x=>x.id===Q.swordId);
 const ok=await sqCommit(sv=>sv.sq&&sv.sq.SQ_002&&sv.sq.SQ_002.rewarded);
 /* 2026-12-30 QA: 완료 뒤에도 대장간 화살표가 남던 것 → 다음 할 일 화살표로 바꿈 */
 if(!epCur())CUT.arrow=objArw();try{epHudUpd()}catch(e){}
 await epSay(ME('…이게 뭐예요?'),DO('전에 얻은 검임.'),DO('좋은 거라고 들었음.'),DO('님 쓰셈.'),ME('이렇게 좋은 걸 그냥 줘도 돼요?'),DO('ㅇㅇ.'));
 await sqZoom('assets/u/doctor_full.png?v=1','doc docfull');await epSay(DO('동료임.'));await sqZoomHide();cutEmo('doc','e:heart',1600);
 await epSay(ME('…고마워요.'),DO('ㅇㅇ 다음에 방어구도 만들어주셈.'),ME('싫어요.'));await wait(900);sqBgm(undefined);
 try{SFX.play('event')}catch(e){}
 await sqItemAcq({top:'NEW EQUIPMENT',title:'신규 장비 획득!',html:sw?`<div class="wbig">${wIcon(sw,'')}</div>`:'',img:'',name:`★★★ ${sw?sw.name:'덩굴 대검'} × 1`,desc:sw?itStat(sw).replace(/<[^>]+>/g,''):'',saved:ok});
 epWatchFx('shake');await epW('님아 장비 획득했음.','무려 3성임.','동료 잘 사귀면 이런 것도 생기는 거임.','세이브도 했음.','소중하게 쓰셈.');epWatchFx(null);
 await cutFade(1,600);await sqDone('02','새 완드가 가지고싶어요.',`<span>획득 보상</span><p>⚔️ ★★★ ${esc(sw?sw.name:'덩굴 대검')} × 1</p>`);delete CUT.acts.doc;cutEnd();await cutFade(0,600);try{render()}catch(e){}}

/* =============== #03 =============== */
const sq3=()=>sqQ('SQ_003');
function cafeLocked(){const Q=S.sq&&S.sq.SQ_003;return !S.cafeLegacy&&!(Q&&Q.st==='COMPLETED')&&!S.cafeOpen}
{const _dl=dselList;dselList=()=>{const L=_dl();const c=L.find(x=>x.a==='cafe');if(c&&cafeLocked()){c.n='🔒 디저트카페';c.d='아직 입장 허가가 없어요. 길드 마스터의 허가가 있어야 들어갈 수 있어요.';c.b='잠김';c.a='cafelock'}return L}}
queueMicrotask(()=>{ACT.cafelock=()=>toast('🔒 디저트카페는 아직 입장 허가가 없어요');const _c=ACT.cafe;ACT.cafe=()=>{if(cafeLocked())return ACT.cafelock();return _c()}});
function sq3Msg(){return new Promise(res=>{try{SFX.play('event')}catch(e){}const d=cutOv('sqmsg');d.innerHTML=`<div class="m"><small>📩 신규 메시지</small><p class="fr">발신자: 길드 마스터 도야</p><p class="tx">“급한 일이 생겼어. 지금 바로 마스터실로 와 줘.”</p><button>확인</button></div>`;d.querySelector('button').onclick=()=>{try{SFX.play('ui')}catch(e){}d.remove();res()};if(window.EP0AUTO)setTimeout(()=>{if(d.isConnected){d.remove();res()}},900)})}
async function sq3Start(){const Q=sq3();epClear();cutStart();if(T2.pan!=='camp')await cutGo('camp',.745,.775,2);
 sqSet('SQ_003',{st:'MESSAGE_RECEIVED'});epWatchFx('shake');await epW('님아 마스터한테 메시지 왔음.');epWatchFx(null);
 await sq3Msg();sqSet('SQ_003',{st:'MASTER_SUMMON'});
 CUT.fx=[{x:T2.x,y:T2.y,t0:performance.now()}];try{SFX.play('portal')}catch(e){}await epSay(ME('…어?'));await epW('긴급 호출임. 이동함.');await epSay(ME('잠깐만, 저 아직 준비도….'));
 try{SFX.play('genesis')}catch(e){}sqFlash(700,'#fff3c0');await cutFade(1,500);CUT.fx=[];await cutGo('ghq3',.5,.46,0);await wait(300);await cutFade(0,600);
 await epSay(IN('이럴 거면 메시지는 왜 보낸 거지….'));await sqCard('SUB QUEST #03','어디가는대머리','신규 목표: 길드 마스터의 긴급 호출 확인하기');
 sqSet('SQ_003',{st:'MASTER_DIALOGUE'});
 await epSay(DY('왔구나.'),ME('…무슨 일이세요?'),DY('어제 입사하기로 한 대머리가 실종됐어.'),ME('실종이요?'),DY('어제부터 출근하기로 했는데 아직도 안 왔어.'),ME('연락은 해보셨어요?'),DY('응. 지하철을 탔다고 연락이 온 게 마지막이야.'),ME('…….'),DY('아무래도 지하철을 반대로 탄 것 같아.'));
 await wait(1300);await epSay(ME('어제부터요?'),DY('응.'),IN('대체 어디까지 간 거야….'));
 await epSay(ME('그럼 어디 있는지도 모르는 거예요?'),DY('대략적인 위치는 알아.'),ME('어딘데요?'),DY('디저트가게.'),ME('…거기 던전 아니에요?'),DY('맞아.'),ME('그럼 지하철 타고 찾아가면 되나요?'),DY('그럴 필요 없어.'));
 await sq3Teleport(true)}
async function sq3Teleport(first){const P=T2P.ghq3;if(!CUT.on)cutStart();
 CUT.fx=[{x:P.npc.x,y:P.npc.y+.02,t0:performance.now()}];try{SFX.play('fire');SFX.play('buff')}catch(e){}sqFlash(400,'#ffb060');
 await epSay(DY(first?'하지만 내 마법은 위대하니까.':'다시 보내 줄게. 이번엔 꼭 찾아와.'),DY('지금 바로 이동시켜 줄게.'));
 if(first)await epSay(ME('아, 잠시만요. 준비 좀 하고….'));
 CUT.fx=[{x:T2.x,y:T2.y,t0:performance.now()}];try{SFX.play('portal')}catch(e){}await epSay(DY('잘 다녀와.'));if(first)await epSay(ME('아니…!'));
 try{SFX.play('genesis')}catch(e){}sqFlash(800);await cutFade(1,500);CUT.fx=[];
 sqSet('SQ_003',{st:'DUNGEON_TELEPORT'});cutEnd();
 if(S.phase==='evening'||S.phase==='night')S.phase='morning';
 startCafe();await wait(400);await cutFade(0,600);
 if(!(SCREEN==='dungeon'&&D&&D.cafe)){toast('출전할 수 있는 용병이 없어요. 파티를 회복한 뒤 마스터실의 도야에게 다시 말을 걸어 주세요');return}
 D.sq3=1;sqSet('SQ_003',{st:'SEARCHING'});await wait(600);
 await epW('님아 디저트가게 도착했음.');await epSay(IN('오늘 아침부터 내 의지로 이동한 적이 없다.'));
 if(first)await sqCard('퀘스트 갱신','디저트가게 던전에서 실종된 대머리 찾기','✔ 긴급 호출 확인 · ✔ 신입사원의 행방 파악');
 await epW('님아 실종된 대머리 찾으면 됨.','아무래도 위층에 있는 듯.');await epSay(IN('출근 첫날부터 던전에 들어가는 사람이 어딨어….'));sqObjOf('SQ_003','디저트가게 던전 최종 보스 처치 · 실종된 대머리 찾기',null)}
/* 최종 보스를 쓰러뜨리면: 기존 보상 → 구조 이벤트 (자동 귀환은 이벤트가 끝날 때까지 보류) */
{const _c=cafeClear;cafeClear=u=>{try{const Q=sq3();if(Q&&Q.st==='SEARCHING'&&D&&D.cafe){Q.st='BOSS_CLEARED';Q.bossAt=Date.now();D._sq3hold=1;save()}}catch(e){}return _c(u)}}
{const _r=retreat;retreat=function(){if(D&&D._sq3hold&&!D._sq3go){D._sq3pend=1;return}return _r.apply(this,arguments)}}
async function sq3Rescue(){const Q=sq3();cutStart();sqBgm('');
 const d=cutOv('sq3bg');d.innerHTML=`<img class="bg" src="assets/cafe/f6.png?v=1" alt=""><img class="rk" src="assets/sq/rookie_big.png?v=2" alt="">`;await wait(900);
 sqSet('SQ_003',{st:'RESCUED'});
 await sqItemAcq({top:'???',title:'신입사원 대머리를 주웠다!',img:'assets/sq/rookie_big.png?v=2',name:'신입사원 대머리',desc:'생크림과 과자 부스러기 범벅'});
 epWatchFx('shake');await epW('님아 신입사원 대머리 주웠음.');epWatchFx(null);await epSay(ME('사람한테 줍는다는 표현을 써도 되는 거예요?'));await epW('이미 주웠음.');await epSay(ME('…….'));
 d.classList.add('cl');await wait(500);
 await epSay(SRK('님아….'),ME('…….'),SRK('저 무서웠음….',4),SRK('지하철 반대로 타서 여기까지 와버림….'));await wait(1100);await epSay(IN('그게 왜 던전 5층까지 이어지는데.'));
 await epSay(SRK('처음엔 그냥 낯선 역이었음….'),SRK('근데 문 열리고 내렸더니 케이크랑 몬스터가 있었음….'),SRK('무서워서 앞으로 갔는데 계단이 또 있었음….'),IN('보통 그쯤 되면 돌아가야 하는 거 아닌가.'),SRK('올라가다 보니까 더 깊이 들어왔음….'),SRK('중간에 마카롱한테 맞기도 했음….'),ME('…….'),SRK('그래도 살려고 열심히 도망쳤음.'),IN('대체 뭘 어떻게 해야 반대 방향 지하철이 디저트가게 던전 5층으로 이어지는 거지.'));
 await epSay(SRK('님아… 저 이제 집 가도 됨?'),ME('출근부터 하셔야죠.'),SRK('아.',3));d.classList.add('gloom');await wait(1500);
 await sqCard('퀘스트 갱신','신입사원 대머리를 길드로 데려가기','✔ 디저트가게 최종 보스 처치 · ✔ 실종된 신입사원 찾기');
 epWatchFx('shake');await epW('님아 대머리 수거 완료했음.');epWatchFx(null);await epSay(ME('구조라고 해주세요.'));await epW('이제 길드로 배송하면 됨.');
 await epSay(ME('…….'),SRK('님아 근데 돌아갈 때도 지하철 타야 됨?',2),ME('네.'),SRK('나 지하철 무서움….'),ME('제가 같이 타잖아요.'),SRK('님만 믿겠음.',2),IN('어쩌다가 성인 남성의 보호자가 된 거지.'));
 sqSet('SQ_003',{st:'ESCORT',ride:0});sqObjOf('SQ_003','신입사원 대머리와 지하철 타고 마을로 돌아가기',null);d.remove();sqBgm(undefined);cutEnd();
 if(D&&D._sq3pend){D._sq3go=1;D._sq3pend=0;retreat()}}
async function sq3Subway(){const Q=sq3();cutStart();await cutCG('assets/ep0/cg_subway.jpg?v=1');try{SFX.play('ep0train')}catch(e){}
 await epSay(SRK('님아 이거 방향 맞음?',1),ME('네.'),SRK('확실함?',1),ME('네.'),SRK('나 또 케이크한테 맞기 싫음.'),IN('평생 디저트는 못 먹겠네.'));
 try{SFX.play('ep0tick');SFX.play('event')}catch(e){}await wait(600);await cutFade(1,500);await cutCGHide(10);await cutGo('ghq3',.5,.46,0);T2.camX=.5;T2.camY=.36;await cutFade(0,500);
 sqSet('SQ_003',{st:'REPORT_MASTER',ride:1});cutEnd();sqfOn([['rkF','rookie']]);await wait(500);await sq3Report()}
async function sq3Report(){const Q=sq3();epClear();cutStart();T2.camX=.5;T2.camY=.36;const a=CUT.acts.rkF;sqfOff();const q=cutSnap(T2P.ghq3,T2.x+.05,T2.y+.01);cutAct('rk','rookie',a?a.x:q[0],a?a.y:q[1],'back');await cutWalk('rk',q[0],q[1],{spd:.15,face:0});cutFace('me',0);
 await epSay(DY('찾아왔구나. 수고했어.'),SRK('마스터님 죄송함….'),DY('다친 데는 없어?'),SRK('ㅇㅇ 괜찮음.',1),DY('다행이네.'));cutEmo('rk','sigh',1400);await wait(900);
 await epSay(DY('그럼 이제 출근하면 되겠다.'),SRK('…지금부터임?',3),DY('응.'),SRK('님아 저 어제부터 한숨도 못 잤음….'),DY('그럼 오늘은 일찍 퇴근해.'),SRK('감사함….',2),DY('한 10분 정도 일찍 가도 돼.'));
 await wait(1300);cutEmo('rk','gloom',2000);await epSay(SRK('…….',3),IN('그냥 던전에 있는 게 나았을지도 모르겠다.'));
 await cutWalk('rk',.91,.33,{spd:.07});delete CUT.acts.rk;
 /* SCENE 09 */
 await epSay(DY('참, 이번에 다녀온 디저트가게 말인데.'),ME('네?'),DY('앞으로 자유롭게 탐험할 수 있도록 허가해 줄게.'),DY('마법 재료나 장비를 구하는 데 도움이 될 거야.'),ME('거기를 또 가라고요?'),DY('응. 디저트도 많고 좋잖아.'),IN('먹을 수 있는 디저트가 아니잖아….'));
 CUT.fx=[{x:T2.x,y:T2.y,t0:performance.now()}];try{SFX.play('buff')}catch(e){}await wait(900);CUT.fx=[];epWatchFx('shake');try{SFX.play('event')}catch(e){}
 /* 정식 해금 + 사무실 배치 + 완료 → 한 번에 저장 */
 if(!Q.rewarded){S.cafeOpen=1;S.rookieNPC=1;Q.unlocked=1;Q.rewarded=1;Q.st='COMPLETED';Q.done=1;Q.doneDay=S.day;Q.obj=null;Q.arw=null}
 const ok=await sqCommit(sv=>sv.cafeOpen&&sv.sq&&sv.sq.SQ_003&&sv.sq.SQ_003.rewarded);epWatchFx(null);
 await sqItemAcq({top:'NEW DUNGEON UNLOCKED',title:'신규 던전 해금!',img:'assets/cafe/f1.png?v=1',name:'디저트가게',desc:'디저트카페 던전에 자유롭게 입장할 수 있어요 · 던전 선택에서 입장',saved:ok});
 await epW('님아 신규 던전 해금됐음.','이제 디저트가게 자유롭게 입장 가능함.','던전 선택 메뉴에 추가해 뒀음.','장비도 얻고 동료도 얻고 열심히 굴러다니셈.');await epSay(ME('…….'));await epW('세이브도 했음.');
 await cutFade(1,600);await sqDone('03','어디가는대머리','<span>완료 보상</span><p>🍰 디저트가게 던전 영구 해금</p>');cutEnd();await cutFade(0,600)}

/* =============== #04 =============== */
const sq4=()=>sqQ('SQ_004');
const SQ4AFTER=['저번에 말씀드렸던 이야기요? 저도 자세한 건 몰라요.','신기하죠? 다들 아무렇지도 않게 살아가는 게.','이 동네는 오래 살수록 이상한 일이 많더라고요.','오늘도 대머리 손님만 열 명 넘게 왔어요.','뭐, 그래도 나쁜 사람들은 아니니까요.'];
function sq4Visit(){const V=S.cvsVisit||(S.cvsVisit={last:null,streak:0});if(V.last===S.day)return;V.streak=V.last===S.day-1?(V.streak||0)+1:1;V.last=S.day;S.sq=S.sq||{};if(!S.sq.SQ_004)S.sq.SQ_004={st:'VISIT_RECORDED'};const Q=S.sq.SQ_004;if(Q.st!=='COMPLETED'&&V.streak>=2&&(Q.st==='VISIT_RECORDED'||Q.st==='LOCKED'))Q.st='AVAILABLE';save()}
/* 전설 컷씬: 오래된 기록 · 거대한 빛 · 실루엣 · 저주 (신의 얼굴·이름은 그리지 않아요) */
function sq4Legend(step){const d=$('#sqleg')||cutOv('sqleg');if(step===0){d.innerHTML=`<div class="pg"><i class="lt"></i><div class="sil">${'<b></b>'.repeat(7)}</div><i class="cu"></i></div>`;void d.offsetWidth;d.classList.add('on')}d.dataset.s=step;if(step<0){d.classList.remove('on');return wait(700).then(()=>d.remove())}return wait(600)}
function sq4Flash(){const L=[['assets/town/plaza3.webp?v=2','어딜 가나 마주치는 대머리들.']];
 if(S.pets&&(S.pets.includes('mong1')||S.pets.includes('mong')))L.push([S.pets.includes('mong1')?'assets/pet/mong1_ic.png?v=1':'assets/pet/mong_ic.png?v=2',null,'pet']);
 L.push(['assets/ep0/cg_subway.jpg?v=1','서울 한복판에 존재하는 던전들.']);
 if(S.ep1&&S.ep1.done)L.push(['assets/ep1/cg_guildmaster.jpg?v=1',null]);
 L.push(['assets/town/plaza3.webp?v=2',null,'g3']);return L}
async function sq4Start(){const Q=sq4();epClear();cutStart();if(T2.pan!=='cvs')await cutGo('cvs',.52,.9,0);
 sqSet('SQ_004',{st:'STARTED'});await wait(400);
 await epSay(SCLK('저기요. 손님.'),ME('네?'));cutFace('me',3);sqSet('SQ_004',{st:'STRANGE_TOWN'});
 await epSay(SCLK('이 동네, 묘하게 대머리가 많지 않아요?'),ME('…….'),SCLK('그냥 대머리가 많은 거면 모르겠는데, 전부 이상한 말투를 쓰더라고요.'),SCLK('뭐만 하면 ~했음, ~임, ~하셈 이러고.'),SCLK('처음에는 단체로 인터넷 커뮤니티라도 하는 줄 알았어요.'),ME('저도 처음에는 그렇게 생각했어요.'),SCLK('근데 어린애부터 직장인까지 전부 그러잖아요.'));
 await wait(700);await epSay(IN('그러고 보니 춘식이워치까지 그 말투를 쓴다.'));cutFace('me',2);await wait(600);await epW('님아 왜 봄?');await wait(900);await epSay(ME('…….'));
 await epSay(SCLK('손님은 이 동네가 뭔가 이상하다고 생각해 본 적 없어요?'));await wait(1400);
 await sqCard('SUB QUEST #04','종족의 비밀','서브퀘스트 발생!');
 /* SCENE 02 */
 sqSet('SQ_004',{st:'LEGEND_DIALOGUE'});sqBgm('ep0calm');
 await epSay(SCLK('사실 저도 들은 이야기인데요.'));await sq4Legend(0);try{SFX.play('harp')}catch(e){}
 await epSay(SCLK('이 동네의 대머리들은 옛날에 ‘리선족’이라고 불리던 종족이었대요.'),ME('…리선족이요?'));await sq4Legend(1);try{SFX.play('buff')}catch(e){}
 await epSay(SCLK('네. 아주 오래전부터 존재했던 종족이라는데, 과거에 신에게 거역한 적이 있었나 봐요.'));await sq4Legend(2);try{SFX.play('poison')}catch(e){}
 await epSay(SCLK('그 죄로 신에게 저주를 받아 지금과 같은 모습이 되었다고 하더라고요.'),ME('머리카락을 잃는 저주요?'),SCLK('외모뿐만 아니라 그 특이한 말투도 저주의 영향이라는 이야기가 있어요.'));await sq4Legend(-1);
 await epSay(ME('…….'));await epW('님아 재밌는 얘기임.');await epSay(ME('넌 대체 정체가 뭐니….'));
 await epSay(SCLK('물론 저도 직접 본 건 아니니까요. 그냥 오래전부터 전해 내려오는 이야기예요.'),SCLK('그런데 이 동네를 보고 있으면 마냥 지어낸 이야기는 아닌 것 같기도 하고요.'));
 /* SCENE 03 */
 sqSet('SQ_004',{st:'FLASHBACK'});sqBgm('');await sqDark(1,1400);await epSay(IN('…신?'));await wait(1200);await epSay(IN('그러고 보니 이상하다.'));
 for(const [src,line,cls] of sq4Flash()){try{SFX.play('harp')}catch(e){}await cutCG(src,{cls:'fb'+(cls?' '+cls:''),ms:700});if(line)await epSay(IN(line));else await wait(1600);await cutCGHide(500)}
 sqSet('SQ_004',{st:'MONOLOGUE'});
 await epSay(IN('대머리도 그렇고, 던전도 그렇고….'),IN('분명 내가 알던 세상에서는 있을 수 없는 일들인데.'),IN('너무나 자연스럽게 일상에 섞여 있다.'),IN('그리고 나 역시 어느 순간부터 그걸 당연하게 받아들이고 있었다.'));await wait(1400);
 await epSay(IN('…대체 이곳은 어떤 곳인 걸까.'));await wait(1000);
 try{SFX.play('event')}catch(e){}epWatchFx('shake');await epW('님아 생각 너무 많이 하면 머리 빠짐.');epWatchFx(null);await epSay(ME('…….'));await wait(800);
 {const Q2=sq4();S.lore=S.lore||{};S.lore.risun=1;Q2.st='COMPLETED';Q2.done=1;Q2.doneDay=S.day}await sqCommit(sv=>sv.lore&&sv.lore.risun);
 await cutFade(1,700);await sqDark(0,10);await sqDone('04','종족의 비밀','<span>신규 세계관 정보</span><p>📜 리선족의 전설</p>','당연하다고 생각했던 일상에는, 아직 알지 못하는 이야기가 숨어 있다.');sqBgm(undefined);cutEnd();await cutFade(0,600)}

/* =============== NPC 대화 =============== */
{const _i=t2Inner;t2Inner=o=>{
 if(o&&o.id==='sqdoc'){const Q=sq2(),ok=!mainOn();if(ok&&Q&&Q.st==='AVAILABLE'){sqRun(sq2Start);return true}if(ok&&Q&&Q.st==='GIVE_WAND'){sqRun(sq2Give);return true}if(Q&&Q.st==='COMPLETED'&&Math.random()<.6){dlgShow([DO(pick(SQ2AFTER))]);return true}dlgShow([DO(pick(['님아 뭐 함?','오늘도 치료 열심히 할 거임.','님아 다치면 말하셈. 의사임.']))]);return true}
 if(o&&o.id==='sqrook'){dlgShow([SRK(pick(['님아 그때 구해줘서 고마웠음.','요즘 지하철 탈 때 방향 세 번 확인함.','나 이제 케이크 안 먹음.','마카롱만 보면 심장이 빨리 뜀.','님아 출근보다 던전이 나은 것 같음.','퇴사하고 싶음. 입사 2일 차임.']),2)]);return true}
 if(o&&o.id==='gmaster'&&!doyaOut()&&!mainOn()){const Q=sq3();if(Q&&(Q.st==='REPORT_MASTER'||Q.st==='ESCORT'&&Q.ride)){sqRun(sq3Report);return true}if(Q&&['DUNGEON_TELEPORT','SEARCHING'].includes(Q.st)){sqRun(async()=>{epClear();cutStart();await sq3Teleport(false)});return true}}
 if(o&&o.id==='cvcounter'){const Q=sq4();if(Q&&Q.st==='COMPLETED'&&Math.random()<.35){dlgShow([SCLK(pick(SQ4AFTER))]).then(()=>openCvs());return true}}
 return _i(o)}}

/* =============== 발동 · 이어하기 =============== */
let SQ3_PAN=null;
function sqPoll3(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const pan=SCREEN==='village'?T2.pan:null,prev=SQ3_PAN;if(pan)SQ3_PAN=pan;S.sq=S.sq||{};
 /* 편의점 방문 기록 (#04) */
 if(pan==='cvs'&&prev!=='cvs')sq4Visit();
 if(S.cafeLegacy==null){S.cafeLegacy=(S.cafeClear>0&&!S.sq.SQ_003)?1:0;save()}
 /* 던전 안: 구조 이벤트 대기 */
 if(SCREEN==='dungeon'&&D&&D._sq3pend&&!modalOpen()&&!SQ.busy&&!CUT.on)return sqRun(sq3Rescue);
 /* 메인 EP 중엔 서브퀘 전체 대기: 동행도 잠시 빠졌다가 메인이 끝나면 다시 붙어요 */
 if(mainOn()){if(sqFreeB()&&SQF.ids.length)sqfOff();return}
 if(!sqFree())return;const vil=sqVil();
 /* #02 */
 {let Q=S.sq.SQ_002;
  if(!Q&&S.ep1&&S.ep1.done&&S.ep1.endDay!=null){Q=S.sq.SQ_002={st:'WAITING',d0:S.ep1.endDay};save()}
  if(Q&&Q.st==='WAITING'&&S.day>=Q.d0+3){Q.st='AVAILABLE';save()}
  if(Q&&['TRAVEL_MINE','MINING','RETURN_TOWN','SMELT','CRAFT_WAND','GIVE_WAND'].includes(Q.st)){
   if(pan&&!CUT.acts.docF)sqfOn([['docF','doc']]);
   if(!Q.obj||Q._o!==Q.st+(Q.mined||0)){Q._o=Q.st+(Q.mined||0);sq2Obj()}
   if(Q.st==='MINING'){if((Q.mined||0)>=SQ2NEED&&vil)return sqRun(sq2Mined);if(pan==='mine'&&vil&&!MQ&&performance.now()-SQ2CHEER>24000){if(SQ2CHEER){const a=CUT.acts.docF;if(a)cutAnim('docF','up',{once:true});toast('의사맨: “'+pick(SQ2DOC)+'”')}SQ2CHEER=performance.now()}}
   if(Q.st==='RETURN_TOWN'&&pan&&pan!=='mine'){Q.st='SMELT';save();try{subwayFx()}catch(e){}sq2Obj()}
   if(Q.st==='SMELT'&&pan==='smithy'&&!Q.smTut&&vil)return sqRun(sq2SmeltTut);
   if(Q.st==='CRAFT_WAND'){if(S.items.some(x=>x.sq2)){Q.st='GIVE_WAND';save();sq2Obj()}else if(pan==='smithy'&&!Q.forgeTut&&vil)return sqRun(sq2Smithy)}
   if(Q.st==='GIVE_WAND'){if(!S.items.some(x=>x.sq2)&&!Q.rewarded){Q.st='CRAFT_WAND';Q.craftTalk=0;save();sq2Obj()}else if(!Q.craftTalk&&vil)return sqRun(sq2CraftTalk)}}
  else if(SQF.ids.includes('docF'))sqfOff()}
 /* #03 */
 {let Q=S.sq.SQ_003;const Q2=S.sq.SQ_002;
  if(!Q&&Q2&&Q2.st==='COMPLETED'){Q=S.sq.SQ_003={st:'WAITING',d0:Q2.doneDay!=null?Q2.doneDay:S.day};save()}
  if(Q&&Q.st==='WAITING'&&S.day>Q.d0&&S.phase==='morning'&&vil&&pan)return sqRun(sq3Start);
  if(Q&&['MESSAGE_RECEIVED','MASTER_SUMMON','MASTER_DIALOGUE'].includes(Q.st)&&vil&&pan){Q.st='WAITING';Q.d0=-1;return sqRun(sq3Start)}
  if(Q&&Q.st==='DUNGEON_TELEPORT'&&pan&&!Q.obj)sqObjOf('SQ_003','마스터실의 도야에게 말 걸어 디저트가게로 다시 이동하기',SQARW.master);
  if(Q&&Q.st==='SEARCHING'&&pan){Q.st='DUNGEON_TELEPORT';sqObjOf('SQ_003','마스터실의 도야에게 말 걸어 디저트가게로 다시 이동하기',SQARW.master)}
  if(Q&&(Q.st==='BOSS_CLEARED'||Q.st==='RESCUED')&&vil&&pan)return sqRun(sq3Rescue);
  if(Q&&Q.st==='ESCORT'&&!Q.ride&&vil&&pan)return sqRun(sq3Subway);
  if(Q&&(Q.st==='REPORT_MASTER'||Q.st==='ESCORT'&&Q.ride)){if(pan&&!CUT.acts.rkF)sqfOn([['rkF','rookie']]);if(!Q.obj)sqObjOf('SQ_003','신입사원과 함께 길드 3층 마스터실에서 도야에게 보고하기',SQARW.master)}
  else if(SQF.ids.includes('rkF'))sqfOff()}
 /* #04 */
 {const Q=S.sq.SQ_004;if(Q&&['AVAILABLE','STARTED','STRANGE_TOWN','LEGEND_DIALOGUE','FLASHBACK','MONOLOGUE'].includes(Q.st)&&pan==='cvs'&&vil)return sqRun(sq4Start)}
 }catch(e){console.error('sqPoll3',e)}}
setInterval(sqPoll3,600);
/* 마을 NPC 배치 — 서브퀘 진행과 분리: 메인 EP 중에도 항상 서 있어요. 메인 중엔 의사맨의 새 서브퀘 「!」만 숨김 */
function sqNpcs(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined'||!sqFreeB())return;const pan=SCREEN==='village'?T2.pan:null,Q2=S.sq&&S.sq.SQ_002;
 const put=(id,k,on,x,y,anim,o)=>{if(!on){delete CUT.acts[id];return}if(!CUT.acts[id]||CUT.acts[id].pan!==pan){const q=cutSnap(T2P[pan],x,y);cutAct(id,k,q[0],q[1],anim,o)}};
 const doc=pan==='camp'&&Q2&&['AVAILABLE','COMPLETED'].includes(Q2.st)&&!SQC.on&&!sq9Has(); // 서브퀘 #09가 데리고 있으면 숨김
 put('docN','doc',doc,.66,.45,'idle');if(doc)CUT.acts.docN.mark=(Q2.st==='AVAILABLE'||(Q2.st==='COMPLETED'&&S.sq.SQ_025&&S.sq.SQ_025.st==='AVAILABLE'))&&!mainOn()?1:0;
 put('rookN','rookie',pan==='ghq2'&&(S.rookieNPC||!!(S.ep3&&(S.ep3.done||+S.ep3.st>=6))),/* 서브퀘 #04를 안 했어도 EP.03 「신입사원 대머리와 대화」부터는 2층에 있어야 진행됨 */.30,.64,'doc',{ms:420});
 }catch(e){console.error('sqNpcs',e)}}
setInterval(sqNpcs,600);

/* ===================== 메인 EP.02 「동료임.」 + 연세탈모의원 던전 ===================== */
const CLING={"1":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000001100000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000111111000000000000000000000","000000000000000000001111111100000000000000000000","000000000000000000001111111100000000000000000000","000001000000000111011111111110110001000100000000","000111100000001111111111111111110111111111111100","001111111111111110100000000001011111111111111100","000000000111111110000000000000011111111000000000","000000000011110000000000000000011011110000000000","000000000011100000000000000000010001110000000000","000000000011110000000000000000000001110000000000","000000000111110000000000000000000011111000000000","000000000111111100000000000000000011111000000000","000000011111111110000000000000001011111110000000","000000111111111110000000000000111111111110000000","001111001000000111111101101111111000000100111100","000000001000001111111111111111111100000100000000","000000001100000111111101111111111000001100000000","000000001000000111111111111111111000000100000000","000000001000011111111111111111111110001100000000","000000001000000111111111111111111000000100000000","000000011000000110111111111110011000000110000000","001011111111111100011111111110011111111111110100","001111001111111100001111111100001111111100111100","000000001111111000001111111100000111111100000000","000000000000000000001111111100000000000000000000","000000000000000000001111111100000000000000000000","000000000000000000000011110000000000000000000000"],"st":[24,29],"ex":[24,3]},"2":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000111111000000000000000000000","000000000000000000001111111100000000000000000000","000111111111111111111111111111111111111111111000","000111111111111111111111111111111111111111111000","000111111111111111111111111111111111111111111000","000000000000111101100000000001101111000000000000","000000000000011100000000000000001110000000000000","000000000000111100000000000000001111000000000000","000000000000111100000000000000001111000000000000","000000000001111110000000000000011111100000000000","000000000001111100000000000000001111100000000000","000000000000111100000000000000001111000000000000","000000000000111100000001100000001111000000000000","000000000000011100000011110000001110000000000000","000000000000111111111111111111111111000000000000","000000000001111111111111111111111111100000000000","000000000001111111101000000101111111100000000000","000000000000111100000000000000001111000000000000","000000000000111100000000000000001111000000000000","000000000000111100000111111000001111000000000000","000000000000111100000111111000001111000000000000","000000000000111111011111111110111111000000000000","000000000001111111111111111111111111100000000000","000000000001111111111111111111111111100000000000","000000000000011100001111111100001110000000000000","000000000000000000001111111100000000000000000000","000000000000000000000011110000000000000000000000"],"st":[24,29],"ex":[24,3]},"3":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000001100000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000111111000000000000000000000","000000000000000000001111111100000000000000000000","000000000000000000001111111100000000000000000000","000001000000000111011111111110110001000100000000","000111100000001111111111111111110111111111111100","001111111111111110100000000001011111111111111100","000000000111111110000000000000011111111000000000","000000000011110000000000000000011011110000000000","000000000011100000000000000000010001110000000000","000000000011110000000000000000000001110000000000","000000000111110000000000000000000011111000000000","000000000111111100000000000000000011111000000000","000000011111111110000000000000001011111110000000","000000111111111110000000000000111111111110000000","001111001000000111111101101111111000000100111100","000000001000001111111111111111111100000100000000","000000001100000111111101111111111000001100000000","000000001000000111111111111111111000000100000000","000000001000011111111111111111111110001100000000","000000001000000111111111111111111000000100000000","000000011000000110111111111110011000000110000000","001011111111111100011111111110011111111111110100","001111001111111100001111111100001111111100111100","000000001111111000001111111100000111111100000000","000000000000000000001111111100000000000000000000","000000000000000000001111111100000000000000000000","000000000000000000000011110000000000000000000000"],"st":[24,29],"ex":[24,3]},"4":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000111111000000000000000000000","000000000000000000001111111100000000000000000000","000111111111111111111111111111111111111111111000","000111111111111111111111111111111111111111111000","000111111111111111111111111111111111111111111000","000000000000111101100000000001101111000000000000","000000000000011100000000000000001110000000000000","000000000000111100000000000000001111000000000000","000000000000111100000000000000001111000000000000","000000000001111110000000000000011111100000000000","000000000001111100000000000000001111100000000000","000000000000111100000000000000001111000000000000","000000000000111100000001100000001111000000000000","000000000000011100000011110000001110000000000000","000000000000111111111111111111111111000000000000","000000000001111111111111111111111111100000000000","000000000001111111101000000101111111100000000000","000000000000111100000000000000001111000000000000","000000000000111100000000000000001111000000000000","000000000000111100000111111000001111000000000000","000000000000111100000111111000001111000000000000","000000000000111111011111111110111111000000000000","000000000001111111111111111111111111100000000000","000000000001111111111111111111111111100000000000","000000000000011100001111111100001110000000000000","000000000000000000001111111100000000000000000000","000000000000000000000011110000000000000000000000"],"st":[24,29],"ex":[24,3]},"5":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000001100000000000000000000000","000000000000000000000001100000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","011111101111111111110011110011111111111110001110","000000000000000000010011110010000000000110000000","000000000110001110010111111010011110111010000000","000000000101000110011111111110001000001010000000","011111110001000000011111111110000000001000000000","000000000001111000111111111111100111101011110000","000000000000001000111111111111100100000011110000","000000000000000000111111111111100000000011000110","010000011100100000111111111111000000000110000110","000000001101100011111111111111110010101110000000","000000001100001111111111111111111110000110000000","000000001100000111111111111111111000000110000000","010000011100000111111111111111111000000110000000","011111111100000111111111111111111000001111111100","001110000000100111111111111111111000111010000000","001000000000111111111111111111111111110000000000","001000000000111111111111111111111111100000000000","001000000000111000011111110110001111100000000000","001000000000110000000011110000000011100110000000","000011111111111000000011110010000011111111110000","000011110000000000010011110010000000000011110000","000011100000000000000011110000000000000001110000","000011100000000000000011110000000000000000110000","000000000000000000000011110000000000000000000000","000000000000000000001111111100000000000000000000"],"st":[24,29],"ex":[24,8]}};
const CLSH=(k,n)=>({ws:'assets/clinic/'+k+'_c.png?v=1',S:120,wf:{d:Array.from({length:n},(_,i)=>i),u:Array.from({length:n},(_,i)=>i),l:Array.from({length:n},(_,i)=>i)},src:'assets/clinic/'+k+'_full.png?v=1'});
EN.hbaby={...EN.slime,n:'탈모 인턴',hp:Math.round(EN.slime.hp*1.3),atk:Math.round(EN.slime.atk*1.25),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CLSH('hbaby',4)};
EN.hpump={...EN.slime,n:'발모 샴푸',hp:Math.round(EN.slime.hp*1.4),atk:Math.round(EN.slime.atk*1.2),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CLSH('hpump',4)};
EN.hwigm={...EN.slime,n:'떠도는 가발',hp:Math.round(EN.slime.hp*1.5),atk:Math.round(EN.slime.atk*1.35),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CLSH('hwigm',4)};
EN.hmon={...EN.slime,n:'두피 진단 모니터',hp:Math.round(EN.slime.hp*1.8),atk:Math.round(EN.slime.atk*1.4),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CLSH('hmon',4)};
EN.hdryer={...EN.slime,n:'발모 레이저 헬멧',hp:Math.round(EN.slime.hp*2.1),atk:Math.round(EN.slime.atk*1.55),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CLSH('hdryer',4)};
EN.hdrip={...EN.slime,n:'모근 영양 링거',hp:Math.round(EN.slime.hp*2.0),atk:Math.round(EN.slime.atk*1.5),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CLSH('hdrip',4)};
EN.hcap={...EN.slime,n:'두피 광선 캡',hp:Math.round(EN.slime.hp*2.4),atk:Math.round(EN.slime.atk*1.7),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CLSH('hcap',4)};
const HBW={d:[0,1,2,3,4],u:[5,6,7,8,9],l:[5,6,7,8,9],a:[10,11,12,13]};
EN.hboss={...EN.slime,n:'탈모 전문 병원 원장',big:2,hp:EN.slime.hp*16,atk:Math.round(EN.slime.atk*2.4),def:EN.slime.def*3,xp:EN.slime.xp*14,gd:[120,170],boss:1,grid:null,ws:'assets/clinic/hboss_c.png?v=1',S:160,wf:HBW,hf:[14,15,16],full:'assets/clinic/hboss_full.jpg?v=1',src:'assets/clinic/hboss_full.jpg?v=1'};
EN.hboss2={...EN.hboss,n:'탈모 전문 병원 원장 (가발 탈락)',atk:Math.round(EN.slime.atk*2.8),ws:'assets/clinic/hboss2_c.png?v=1',full:'assets/clinic/hboss2_full.jpg?v=1',src:'assets/clinic/hboss2_full.jpg?v=1'};
Object.assign(ENMAT,{hbaby:'hide',hpump:'ess',hwigm:'hide',hmon:'metal',hdryer:'metal',hdrip:'ess',hcap:'metal',hboss:'ess',hboss2:'ess'});
const CLINP={1:['hbaby','hpump','hwigm'],2:['hbaby','hpump','hmon','hwigm'],3:['hmon','hdryer','hwigm','hdrip'],4:['hdryer','hcap','hdrip','hmon'],5:['hbaby','hcap']};
DTH.clinic={n:'연세탈모의원',ic:'💈',F:5,G:()=>CLING,img:f=>'assets/clinic/f'+f+'.jpg?v=1',P:()=>CLINP,CH:{},boss:'hboss',bz:'clinic',clear:u=>clinicClear(u),n0:f=>f===5?2:4+f};
BINFO.clinic={t:'탈모 전문 병원 원장',c:'#c890ff',min:['hbaby','hbaby'],pats:['slam','charge','rock','slam']};
const HB=(t,i=0)=>({n:'병원 원장',f:['assets/clinic/hboss_face.png?v=1','assets/clinic/hboss_face2.png?v=1','assets/clinic/f2/0.png?v=1','assets/clinic/f2/5.png?v=1',...[0,1,2,3,4,5,6,7].map(k=>'assets/clinic/f2/'+k+'.png?v=1')][i],t});
const MU=(t,i=0)=>({n:'머쉬',f:'assets/mush/face'+i+'.png?v=10',t});
EPA.mush={im:'assets/mush/mush.png?v=2',cw:200,ch:200,ref:170,foot:8,runR:0,F:{idle:[3,4,5,6,7],stand:[0],back:[1],sideL:[2],sideR:[49],fw:[14,15,16,17,18,19],bw:[20,21,22,23,24,25],run:[8,9,10,11,12,13],bow:[26,27,28,29,30,31],give:[32,33,34,35],cast:[36,37,38,39,40,41],vanish:[42,43,44,45,46,47,48]}};
WALKERS.mush=1;
/* 연세탈모의원: 잠금 → 스토리용 임시 해금(의사맨 동행 불가) → 정식 해금 */
const ep2=()=>S.ep2||null;
function clinicState(){const E=S.ep2;if(!E)return 'lock';if(E.open)return 'open';if(E.temp)return 'temp';return 'lock'}
function startClinic(){const cs=clinicState();if(cs==='lock')return toast('🔒 아직 갈 수 없는 곳이에요');
 if(cs==='temp'&&partyM().some(m=>m.uq==='doctor')){closeModal();return sqRun(ep2DocBlock)}
 if(!partyM().some(m=>m.hp>0))return toast('출전할 수 있는 용병이 없어요. 하루를 마치고 쉬면 회복돼요.');if(S.phase==='evening'||S.phase==='night')return toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');
 const story=cs==='temp'&&!S.ep2.entered;
 S.phase='afternoon';S.rec.runs++;closeModal();if(story){try{subwayFx()}catch(e){}}D={floor:1,mart:true,th:'clinic',runGold:0,runOre:0,runMark:0,runMats:{}};genFloor();SCREEN='dungeon';render();toast('연세탈모의원에 들어섰어요… 소독약 냄새가 나요');if(story)setTimeout(()=>sqRun(ep2Intro),1600)}
queueMicrotask(()=>{ACT.clinic=()=>startClinic();ACT.clinlock=()=>toast('🔒 아직 갈 수 없는 곳이에요')});
{const _dl=dselList;dselList=()=>{const L=_dl(),cs=clinicState();const o={n:'연세탈모의원 · 5층',img:'assets/clinic/f1.jpg?v=1',d:cs==='lock'?'아직 알려지지 않은 곳이에요.':cs==='temp'?'수상한 탈모 전문 병원. 5층에 원장이 있대요 · 의사맨은 데려갈 수 없어요':`탈모 전문 병원 던전. 5층에 「원장」${S.clinClear?` · 완주 ${S.clinClear}회`:''}`,b:cs==='lock'?'잠김':'입장',a:cs==='lock'?'clinlock':'clinic',hl:cs==='temp'};const i=L.findIndex(x=>x.a==='cafe'||x.a==='cafelock');L.splice(i<0?1:i,0,o);return L}}
function clinicClear(u){const first=!S.clinClear;S.clinClear=(S.clinClear||0)+1;const lines=[];
 if(first){D.runGold+=800;lines.push('첫 완주 보상: 골드 +800');S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+4;lines.push('회복약 4개');if(S.items.length<storeCap()){const it=mkWpn2();S.items.push(it);lines.push(`전리품: ${it.name}`)}}
 else{D.runGold+=220;lines.push('완주 보상: 골드 +220')}
 if(S.ep2&&S.ep2.temp&&!S.ep2.open){S.ep2.cleared=1;S.ep2.st='08'}
 save();const W=D;D.dlgLock=true;setTimeout(()=>{if(D!==W)return;dlgShow([HB('대머리인거 들킨거 비밀로 해주셈…',3)]).then(()=>{if(D!==W)return;D.px=D.stx;D.py=D.sty;retreat();clearRw('연세탈모의원 완주!','원장은 가발을 주워 들고 수술실 안쪽으로 도망쳤어요.',lines)})},1300)}
/* 원장 2페이즈: 체력이 0이 되면 가발이 벗겨지며 다시 일어나요 (1페이즈는 처치로 치지 않아요) */
{const _r=reap;reap=function(){try{if(D&&D.units)for(const u of D.units){if(u.on&&u.hp<=0&&u.type==='hboss'&&!u.ph2){u.ph2=1;u.type='hboss2';u.phase=1;u.st={};u.name=EN.hboss2.n;u.maxhp=Math.round(u.maxhp*.8);u.hp=u.maxhp;u.atk=Math.round((u.atk||0)*1.15);D.dlgLock=true;setTimeout(()=>ep2Phase(),200)}}}catch(e){console.error(e)}return _r.apply(this,arguments)}}
function hRage(u){try{SFX.play('roar')}catch(_){}const d=document.createElement('div');d.id='hrage';d.innerHTML='<div class="hb"></div><img alt=""><b>원장 폭주!</b>';document.body.appendChild(d);const im=d.querySelector('img');let k=0;const tk=()=>{im.src='assets/clinic/hrage'+(k%4)+'.png?v=1';k++};tk();const iv=setInterval(tk,260);requestAnimationFrame(()=>d.classList.add('on'));if(D)D.shake={at:performance.now(),amp:8};try{dlog(`${u.name}이(가) 폭주해요! 공격력이 올라가요`,'red')}catch(_){}u.atk=Math.round(u.atk*1.12);setTimeout(()=>{d.classList.remove('on');setTimeout(()=>{clearInterval(iv);d.remove()},400)},1900)}
async function ep2Phase(){const story=S.ep2&&S.ep2.temp&&!S.ep2.open;sqBgm('');try{SFX.play('drop')}catch(e){}
 await cutCG('assets/clinic/cg_wigoff.jpg?v=1',{ms:500});cutShake(400);await wait(2000);
 await cutCG('assets/clinic/cg_head.jpg?v=1',{ms:300});await epSay(HB('대머리인거 들킴 뭐임!!!!!',3));await epSay(HB('보지 마!!! 이건 치료 과정의 일부라고!!!',8));
 if(story){await epSay(IN('탈모 전문 병원 원장이 대머리잖아.'),IN('광고지에 원장님이 직접 증명한다며…….'));S.ep2.st='07';save()}
 await cutCGHide(200);sqFlash(500,'#e0a0ff');cutShake(700);sqBgm(undefined);await sqCard('BOSS — 탈모 전문 병원 원장','PHASE 2','');if(D)D.dlgLock=false}
/* 층 이동 훅: 5층 최초 입장 (EP.02 진행 중) */
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{if(D&&D.th==='clinic'&&D.floor===5&&S.ep2&&S.ep2.temp&&!S.ep2.open&&!S.ep2.met)setTimeout(()=>sqRun(ep2Boss),900)}catch(e){}return r}}
/* ---- 스토리 ---- */
const EP2ARW={plaza:[.72,.89],ghq3:[.91,.31],ghq2:[.79,.31],north:[.70,.46],south:[.71,.36],east:[.18,.89],camp:[.5,.88],ghq1:[.5,.95],cvs:[.52,.92],rest:[.5,.92]};
function ep2Obj(t,arw){const E=S.ep2;if(!E)return;E.obj=t||null;E.arw=arw||null;if(!epCur())CUT.arrow=arw||null;save();try{epHudUpd()}catch(e){}}
async function ep2Start(){S.ep2={st:'01',d0:S.day};save();epClear();cutStart();sqBgm('village');
 await cutBanner('동료임.',false,'02');
 cutEmo('me','q',1400);try{SFX.play('ui')}catch(e){}await wait(1200);await epSay(ME('…뭐야, 이게?'));
 try{SFX.play('open')}catch(e){}await cutCG('assets/clinic/cg_flyer.jpg?v=1');await wait(window.EP0AUTO?300:1800);
 await epSay(IN('누가 봐도 사기잖아.'),IN('성공률이 999%라는 건 대체 무슨 소리야.'));await cutCGHide(400);
 /* SCENE 02 */
 S.ep2.st='02';save();sqBgm('ep0love');
 await cutCG('assets/u/doctor_full.png?v=2',{cls:'fb pet'});await wait(1200);await cutCGHide(400);
 await cutCG('assets/ep1/cg_doc_mochi.jpg?v=1',{cls:'fb'});await epSay({n:'의사맨 (회상)',f:DOCF,t:'우리 동료임.'});await cutCGHide(500);
 await epSay(IN('…의사맨도 머리카락이 있으면 좋아하려나?'),IN('아니, 그렇다고 이런 수상한 곳에 데려갈 수는 없지.'),IN('일단 내가 먼저 가서 확인해 볼까.'));
 epWatchFx('shake');await epW('님앙!! 어디 가려고 함?');epWatchFx(null);
 await epSay(ME('잠깐 확인해 보고 싶은 곳이 있어서.'),IN('별일 없으면 그때 의사맨한테 알려줘야겠다.'));
 /* SCENE 03 */
 S.ep2.st='03';S.ep2.temp=1;save();
 await sqItemAcq({top:'NEW DESTINATION',title:'신규 지역 발견',img:'assets/clinic/f1.jpg?v=1',name:'「연세탈모의원」',desc:'지하철 → 던전 선택에서 갈 수 있어요',saved:1});
 await epW('님앙!! 새로운 목적지 생김!!','연세탈모의원 갈수있음!!','지하철 타고 가면 됨!');await epSay(IN('일단 어떤 곳인지 확인만 하고 오자.'));
 sqBgm(undefined);cutEnd();S.ep2.st='04';ep2Obj('지하철을 타고 연세탈모의원 방문하기 (의사맨은 파티에서 빼기)',EP2ARW)}
async function ep2DocBlock(){cutStart();await epSay(IN('잠깐. 의사맨한테는 아직 비밀로 해야지.'),IN('괜히 기대하게 만들었다가 실망하게 하고 싶지는 않아.'));epWatchFx('shake');await epW('님앙!! 의사맨 파티에서 빼야함!!','이번엔 의사맨 몰래 가는거임!','파티 편성 다시하셈!');epWatchFx(null);cutEnd();toast('「의사맨을 파티에서 제외한 후 입장할 수 있습니다.」')}
async function ep2Intro(){if(!D||D.th!=='clinic')return;S.ep2.entered=1;S.ep2.st='05';save();D.dlgLock=true;
 await epSay(ME('아니, 어떻게 된 게 이거마저 던전이야?'),ME('마트도 던전이고 병원도 던전이고…….'),ME('이 동네에는 정상적인 건물이 없나?'));
 await epW('님앙!! 연세탈모의원 도착함!!','던전 탐사 ㄱㄱ');await epSay(ME('누가 던전 탐사하러 왔냐고…….'));
 await cutCG('assets/clinic/cg_flyer.jpg?v=1',{ms:400});await epSay(IN('그래도 여기까지 왔는데.'),IN('저렇게 자신만만하게 광고하는 원장놈 얼굴은 봐야겠다.'),IN('의사맨을 데려오기 전에 제대로 확인해 두는 게 좋겠지.'));await cutCGHide(300);
 await sqCard('연세탈모의원','— 1F —','');if(D)D.dlgLock=false;ep2Obj('연세탈모의원을 탐사하여 병원 원장 만나기',EP2ARW)}
async function ep2Boss(){if(!D||D.th!=='clinic')return;S.ep2.met=1;S.ep2.st='06';save();D.dlgLock=true;
 await cutCG('assets/clinic/hboss_full.jpg?v=1',{ms:600});await epSay(IN('저 사람이 그 광고지에 있던 원장인가?'));await wait(1300);
 await epSay(HB('자네, 탈모 끼가 있음.'),ME('…뭐라고요?'));await cutCGHide(300);sqBgm('boss');await sqCard('BOSS — 탈모 전문 병원 원장','PHASE 1','');sqBgm(undefined);if(D)D.dlgLock=false}
async function ep2End(){const E=S.ep2;epClear();cutStart();sqBgm('ep0calm');
 await epSay(IN('아, 안데려가기 잘했다. 역시 사기잖아..'));await cutCG('assets/clinic/cg_flyer.jpg?v=1');await wait(900);try{SFX.play('brk')}catch(e){}
 const cg=$('#cutcg');if(cg)cg.classList.add('crumple');await wait(700);await epSay(IN('괜히 기대하게 만들 뻔했네.'),IN('의사맨한테는 그냥 말하지 말아야겠다.'));await cutCGHide(500);
 epWatchFx('shake');try{SFX.play('event')}catch(e){}await epW('님앙!! 연세탈모의원 클리어함!!','이제 자유롭게 갈수있음!!','의사맨 데려가도 됨 ㅎㅎ');epWatchFx(null);
 E.open=1;E.st='09';E.obj=null;E.arw=null;CUT.arrow=null;await sqCommit(sv=>sv.ep2&&sv.ep2.open);
 await sqItemAcq({top:'DUNGEON UNLOCKED',title:'정식 해금 완료',img:'assets/clinic/f1.jpg?v=1',name:'연세탈모의원',desc:'의사맨을 포함한 모든 동료가 함께 갈 수 있어요',saved:1});
 /* SCENE 09 : 처음 보는 얼굴 */
 if(T2.pan!=='plaza'){await cutFade(1,400);await cutGo('plaza',.50,.72,0);await cutFade(0,400)}
 const q=cutSnap(T2P.plaza,.53,.63);cutAct('mush','mush',q[0],q[1],'idle',{ms:220});E.st='10';E.mush=1;save();
 await cutCam(q[0],q[1]-.03,1600);await wait(1000);cutEmo('me','q',1600);await wait(500);await epSay(IN('저런 사람도 길드에 있었나?'));await wait(1800);
 await cutFade(1,1200);await cutCamBack(10);
 E.done=1;E.st='COMPLETE';E.doneDay=S.day;await sqCommit(sv=>sv.ep2&&sv.ep2.done);sqBgm(undefined);
 await cutBanner('동료임.',true,'02');cutEnd();try{epHudUpd();render()}catch(e){}await cutFade(0,700)}
/* 발동·이어하기 */
function ep2Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const pan=SCREEN==='village'?T2.pan:null;
 /* 머쉬: EP.02 마지막 장면 이후 분수대 앞에 계속 서 있어요 (EP.03에서 사라지기 전까지) */
 const E=S.ep2;const mushHere=E&&E.mush&&!(S.ep3&&S.ep3.mushGone);
 if(pan==='plaza'&&mushHere&&!CUT.on){if(!CUT.acts.mush){const q=cutSnap(T2P.plaza,.53,.63);cutAct('mush','mush',q[0],q[1],'idle',{ms:220})}CUT.acts.mush.mark=typeof ep3Ready==='function'&&ep3Ready()?1:0}else if(CUT.acts.mush&&!CUT.on&&(pan!=='plaza'||!mushHere))delete CUT.acts.mush;
 if(!sqFreeB())return;const vil=sqVil();
 if(E&&E.temp&&E.entered&&!E.cleared&&!E.open&&E.obj&&!E.arw)E.arw=EP2ARW; /* 의원 탐사 중 마을로 돌아오면 지하철 화살표 (예전 세이브 포함) */
 if(E&&E.obj&&!epCur()&&!CUT.arrow&&E.arw)CUT.arrow=E.arw;
 if(!E){if(S.ep1&&S.ep1.done&&S.ep1.endDay!=null&&S.day>=S.ep1.endDay+5&&pan==='plaza'&&vil)return sqRun(ep2Start);return}
 if(E.done)return;
 if(['01','02','03'].includes(E.st)&&!E.temp&&pan==='plaza'&&vil){delete S.ep2;return sqRun(ep2Start)}
 if(E.temp&&!E.open&&!E.cleared&&!E.obj&&pan)ep2Obj(E.entered?'연세탈모의원을 탐사하여 병원 원장 만나기':'지하철을 타고 연세탈모의원 방문하기 (의사맨은 파티에서 빼기)',EP2ARW);
 if(E.cleared&&!E.open&&pan&&vil)return sqRun(ep2End);
 if(E.open&&!E.done&&pan&&vil)return sqRun(async()=>{epClear();cutStart();const q=cutSnap(T2P.plaza,.53,.63);if(T2.pan!=='plaza')await cutGo('plaza',.50,.72,0);cutAct('mush','mush',q[0],q[1],'idle');E.mush=1;await cutCam(q[0],q[1]-.03,1200);await epSay(IN('저런 사람도 길드에 있었나?'));await cutFade(1,900);await cutCamBack(10);E.done=1;E.st='COMPLETE';E.doneDay=S.day;await sqCommit();await cutBanner('동료임.',true,'02');cutEnd();await cutFade(0,600)})
 }catch(e){console.error('ep2Poll',e)}}
setInterval(ep2Poll,600);

