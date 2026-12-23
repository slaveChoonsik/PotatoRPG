/* ===================== 메인 EP.05 「마녀의 호기심」 =====================
   - 시작 조건(25-ep4.js ep5Ready): EP.04 완료 + 지금 파티장 LV.40 이상 + 서브퀘 #10 완료 → 마스터실 도야에게 말 걸기
     · EP.04·LV.40만 되고 #10이 안 끝났으면 편의점 힌트(ep5Hint, 몇 번이든 다시 들을 수 있음)
   - S.ep5 = {st, d0, unlock, unlockDay, arrived, met, win, info, rwd, told, done, doneDay, obj, arw}
     st: 01 면담 · 02 여우신 보고 · 03 저주 발설의 위험 · 04 머쉬의 과거 · 05 약점 조사 결정 · 06 겨울궁전 해금
         07 궁전 도착 · 09 겨울마녀 보스전 · 10 겨울마녀 처치(장면 시작) · 11 본명 · 12 정체 · 14 약점 획득(보상 지급 전후)
         15 마을 복귀(보고하러 가기) · 16 보고 끝 · COMPLETE
   - 겨울궁전 = 기존 「얼음 궁전」 던전(6층, 6층 왕좌의 보스가 겨울마녀). EP.05로 영구 해금, 예전에 완주한 세이브는 S.iceLegacy=1로 계속 열림
   - 겨울마녀는 스토리 런(D.ep5)에서만 전투 전·후 대화. 체력이 0이 되면 쓰러지는 연출 없이 장면 → 끝나면 원래 얼음 궁전 완주 보상(iceClear)
   - EP.06: 완료한 날(doneDay)로부터 3게임일 + 파티장 LV.50 → 도야에게 말 걸기 (26q-ep6.js)
   - 그림: assets/ep5/ (tools/witchcut.py로 겨울마녀 도트·얼굴을 땀, CG는 사용자 그림) */
const E5='assets/ep5/',ep5=()=>S.ep5;
const WM=(t,i=0)=>({n:'겨울마녀',f:E5+'wf'+i+'.png?v=1',t});   // 얼굴: 0 기본 · 1 눈웃음 · 2 놀람 · 3 생각 · 4 무표정
if(typeof DTH!=='undefined'&&DTH.ice)DTH.ice.n='겨울궁전';if(typeof EN!=='undefined'&&EN.iboss)EN.iboss.n='겨울마녀';if(typeof BINFO!=='undefined'&&BINFO.ice)BINFO.ice.t='겨울궁전의 마녀';
function ep5Obj(t,arw){const E=ep5();if(!E)return;E.obj=t||null;E.arw=arw||null;if(!epCur())CUT.arrow=arw||null;save();try{epHudUpd()}catch(e){}}
const ep6Left=()=>{const d=ep5Day();return d==null?null:Math.max(0,3-(S.day-d))};
const E6LV=50,ep6Ready=()=>!!(S.ep5&&S.ep5.done&&!S.ep6&&ep6Left()===0&&ep5Lead()&&ep5Lead().lv>=E6LV);
function ep5Idle(){const E=ep5();if(!E)return'';if(!E.done)return E.obj||'';if(S.ep6)return typeof ep6Idle==='function'?ep6Idle():'';const n=ep6Left();return n>0?`다음 면담까지 ${n}일 남음 · 길드마스터 도야`:ep5Lead()&&ep5Lead().lv>=E6LV?'길드 3층 마스터실에서 도야에게 말 걸기':`파티장 LV.${E6LV} 이상으로 키운 뒤 마스터실 도야 찾아가기`}

/* ---------- 겨울궁전 잠금 · 이름 ---------- */
function iceLocked(){const E=ep5();return !S.iceLegacy&&!(E&&(E.unlock||E.done))}
{const _dl=dselList;dselList=()=>{const L=_dl(),c=L.find(x=>x.a==='ice');if(c){if(iceLocked())Object.assign(c,{n:'🔒 ???',d:'아직 알려지지 않은 던전이에요. 길드에서 이야기를 들을 수 있을지도 몰라요.',b:'잠김',a:'icelock',drops:0});
 else{c.n='겨울궁전 · 6층';c.d=c.d.replace('「얼음 궁전의 마녀」','「겨울마녀」');const E=ep5();if(E&&!E.done&&E.unlock&&!E.win)c.hl=1}}return L}}
queueMicrotask(()=>{ACT.icelock=()=>toast('🔒 아직 가는 길을 모르는 던전이에요');const _f=ACT.ice;ACT.ice=()=>{if(iceLocked())return ACT.icelock();return _f()}});

/* ---------- 겨울마녀 장면 도트 (던전 안) ---------- */
const WTA={im:E5+'witch.webp?v=1',cw:300,ch:232,foot:226,ref:185};
const WTP={throne:[0,0,0,0,0,0,0,1,2,1,0,0,0,0,0,0,3],rise:[4,5,6,7],cast:[8,9,10,11],castH:[11],fall:[12,13,14,15],down:[15],up:[16,17,18,19],stand:[19],
 talk:[20,21,22,23],think:[24,25,26,27],thinkH:[27],laugh:[28,29,30,31],smile:[29],pose:[32],shock:[33],hand:[34],cross:[35]};
function wtchDraw(x,m,T){const im=GIMG(WTA.im);if(!im.complete||!im.naturalWidth||m.vis===0)return;const now=performance.now(),px=(m.x+1)*T,py=(m.y+2)*T,k=T*2.83/WTA.ref,fr=WTP[m.an]||WTP.stand,n=fr.length;
 let i=Math.floor((now-(m.t0||0))/(m.ms||220));i=m.once?Math.min(i,n-1):i%n;
 x.save();x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(px,py-3,T*.75,T*.22,0,0,7);x.fill();
 x.globalCompositeOperation='lighter';{const a=.2+.06*Math.sin(now/340),g=x.createRadialGradient(px,py-T*1.3,0,px,py-T*1.3,T*2.2);g.addColorStop(0,`rgba(170,200,255,${a})`);g.addColorStop(1,'rgba(120,150,255,0)');x.fillStyle=g;x.beginPath();x.arc(px,py-T*1.3,T*2.2,0,7);x.fill()}x.globalCompositeOperation='source-over';
 x.imageSmoothingEnabled=true;if(m.alpha!=null)x.globalAlpha=m.alpha;x.drawImage(im,fr[i]*WTA.cw,0,WTA.cw,WTA.ch,px-WTA.cw*k/2,py-WTA.foot*k,WTA.cw*k,WTA.ch*k);x.restore()}
/* 눈꽃 · 얼음 마법진 */
function wtchSnow(cx,cy,n=24,R=120){for(let i=0;i<n;i++){const a=i*.65;mfxAdd({t:'petal',x0:cx+Math.cos(a)*R,y0:cy-30+Math.sin(a)*R*.6,x1:cx+Math.cos(a)*R*.2,y1:cy-40,p:a,c:['#ffffff','#cfe2ff','#9ec4ff'][i%3],dur:800+i*35})}}

/* ---------- 마스터실 장면 준비 (방의 도야를 배우로 세운다) ---------- */
let EP5ON=0;{const n=T2P.ghq3.npc,_h=n.hide;n.hide=()=>!!EP5ON||!!(_h&&_h())}
async function e5Set(){EP5ON=1;e4Cut();T2.goal=null;if(T2.pan!=='ghq3')await cutGo('ghq3',.5,.46,0);await imgReady(UNIQ.doya.ws,3000);const N=T2P.ghq3.npc;cutAct('dy5',uqActor('doya'),N.x,N.y,'idle',{ms:240,free:1});await dyMeet()}
function e5End(){EP5ON=0;T2.camX=T2.camY=null;for(const k of Object.keys(CUT.acts))delete CUT.acts[k];CUT.fx=[];sqBgm(undefined);cutEnd();try{render()}catch(e){}}

/* ---------- 선행조건 미충족 CASE C : 편의점 힌트 ---------- */
async function ep5Hint(){await e5Set();
 await epSay(M4('말씀하신 대로 강해져서 왔는데요.'),DY('오, 제법 강해졌네.'),DY('그런데 힘만 기르는 게 전부는 아니야.'),DY('가끔은 마을 사람들 이야기도 들어 보고 그래.'),DY('편의점에 자주 들러 보는 것도 좋고.'),M4('……편의점이요?'),DY('응.'));
 if(S.ep4&&!S.ep4.hint5){S.ep4.hint5=1;save()}e5End()}

/* ---------- SCENE 01 : 강해진 춘식이 ---------- */
async function ep5Start(){if(!S.ep5){S.ep5={st:'01',d0:S.day};await sqCommit(sv=>sv.ep5)}return ep5Talk()}
/* 마스터실 장면 이어하기: 저장된 단계부터 */
async function ep5Talk(){const E=ep5();await e5Set();
 if(E.st==='01'){sqBgm('');await cutBanner('마녀의 호기심',false,'05');await wait(300);sqBgm(undefined);cutEmo('dy5','e:shine',1400);await wait(600);
  await epSay(DY('오, 제법 강해졌네.'),DY('역시 내 춘식이야.'),M4('그동안 꽤 열심히 돌아다녔으니까요.'),M4('아, 그리고 마스터님께 말씀드릴 게 있어요.'),DY('뭔데?'),M4('얼마 전에 여우신이라는 존재를 만나고 왔어요.'),M4('대머리들의 저주에 대해서도 이야기를 들었고요.'));
  /* 회상 : 서브퀘 #10 여우신 */
  try{SFX.play('harp')}catch(e){}await cutCG(F10+'cg_human2.jpg?v=1',{cls:'fb',ms:600});await wait(700);
  await epSay(M4('대머리들이 리선족이었다는 이야기부터, 신이 가진 정상화의 권능에 대해서도 들었어요.'));
  await cutCG(F10+'cg_give.jpg?v=1',{cls:'fb',ms:450});await epSay(M4('신을 따르고 싶지 않다면, 신을 쓰러뜨릴 수 있는 존재가 되라고 하더라고요.'));await cutCGHide(500);
  E.st='02';save()}
 if(E.st==='02')await ep5s02();if(E.st==='03')await ep5s03();if(E.st==='04')await ep5s04();if(E.st==='05')await ep5s05();
 e5End()}
/* ---------- SCENE 02 : 발설해서는 안 되는 이야기 ---------- */
async function ep5s02(){const E=ep5();sqBgm('');await wait(900);
 await epSay(DY('알아.'));sqBgm('ep0calm');cutEmo('me','exq',1400);await wait(500);
 await epSay(M4('……알고 계셨어요?'),M4('그럼 왜 지금까지 아무 말씀도 안 해주신 건데요?'),DY('그 이야기는 함부로 입 밖에 내면 안 되거든.'),DY('발설하는 자도, 듣는 자도 그 저주를 견딜 만큼 강하지 않다면 함께 저주받게 돼.'),M4('……네?'));
 /* 회상 : EP.03 신입사원 대머리 */
 try{SFX.play('harp')}catch(e){}await cutCG('assets/town/ghq2.jpg?v='+((typeof T2V!=='undefined'&&T2V.ghq2)||6),{cls:'fb',ms:600});await wait(500);
 await epSay(Object.assign(SRK('근데 님앙 그런 위험한 얘기는 다른사람한테 안하는게 좋음..',3),{n:'신입사원 대머리 (회상)'}));await cutCGHide(450);
 await epSay(I4('그래서 그렇게 필사적으로 화제를 돌렸던 건가.'));
 /* 머리카락 확인 */
 sqBgm('ep0silly');await cutCG(E5+'cg_hair.jpg?v=1',{ms:500});await wait(900);await epSay(DY('뭐, 아직 풍성한 걸 보니 저주받지는 않은 모양이네.'));await cutCGHide(350);
 cutEmo('me','exq',1500);cutShake(350);await epSay(M4('아니, 저도 대머리가 될 수도 있었다고요?!'));cutEmo('me','sweat',1600);
 await epW('님앙!! 아직 머리카락 있음!!','다행임!!');await epSay(I4('목숨만 걸고 다닌 줄 알았는데 머리카락도 걸려 있었네…….'));
 E.st='03';save()}
/* ---------- SCENE 03 : 신의 사도가 된 마녀 ---------- */
async function ep5s03(){const E=ep5();sqBgm(undefined);
 await epSay(DY('나도 그동안 나름대로 조사해 봤어.'),DY('머쉬라고 했지?'),M4('네. 뭔가 알아내신 게 있나요?'),DY('원래는 백수 히키코모리 출신 마녀였대.'),M4('……네?'),DY('그러다가 신의 은총으로 쌀먹을 맛봤나 봐.'),DY('그 뒤로 신을 따르면서 그의 사도가 된 거지.'));
 sqBgm('');await wait(1600);await epSay(M4('……쌀먹이요?'),DY('응.'));cutEmo('me','gloom',1500);
 await epSay(I4('그렇게 우아하고 위압적인 분위기를 풍기더니 백수 출신이라고?'),I4('신의 사도가 된 이유도 굉장히 현실적이잖아…….'));
 /* 회상 : EP.04 트럼프카드 궁전의 머쉬 */
 try{SFX.play('harp')}catch(e){}await cutCG('assets/ep4/cg_mush.jpg?v=1',{cls:'fb',ms:600});await wait(500);
 await epSay(Object.assign(MU('신의 자비를 가볍게 여기시는 모양이네요.',2),{n:'머쉬 (회상)'}));await cutCGHide(450);
 await epSay(I4('이제 보니까 신앙심인지 수익에 대한 충성심인지 모르겠네.'));sqBgm(undefined);
 E.st='04';save()}
/* ---------- SCENE 04 : 사도의 약점 ---------- */
async function ep5s04(){const E=ep5();
 await epSay(DY('신을 상대하려면 그 수족부터 잘라야겠지.'),DY('머쉬를 해치울 방법이 뭐라고 생각해?'));cutEmo('me','e:q',1400);await wait(1200);
 await epSay(M4('히키코모리 시절에 대한 폭로?'),DY('나랑 생각이 같구나.'));sqBgm('');await wait(1700);
 await epSay(I4('……진심으로 물어본 거였어?'));sqBgm(undefined);
 await epSay(DY('머쉬와 같은 스승 밑에서 배운 마녀를 알고 있어.'),DY('그 마녀라면 머쉬의 과거에 대해 자세히 알고 있겠지.'),M4('그분은 어디에 계시는데요?'),DY('겨울궁전.'),DY('한번 찾아가 봐.'));
 await epSay(I4('신의 사도를 쓰러뜨리기 위해 흑역사를 캐러 다닌다니.'),I4('이게 맞나…….'));
 cutAnim('dy5','point',{once:true,ms:220});CUT.fx=[{x:T2.x,y:T2.y,t0:performance.now()}];try{SFX.play('ep0ping')}catch(e){}await wait(900);CUT.fx=[];
 E.st='05';save()}
/* ---------- SCENE 05 : 겨울궁전 해금 ---------- */
async function ep5s05(){const E=ep5();E.unlock=1;E.unlockDay=S.day;E.st='06';await sqCommit(sv=>sv.ep5&&sv.ep5.unlock);
 await sqDark(.92,500);await sqItemAcq({top:'신규 지역 발견',title:'겨울궁전',img:'assets/ice/icon.jpg?v=1',name:'“눈꽃이 흩날리는 수정 궁전.”',desc:'이동 수단 지하철 · 던전 규모 6층 · 최종 보스 겨울마녀',saved:1});await sqDark(0,400);
 await epW('님앙!! 새로운 목적지 생김!!','겨울궁전 갈수있음!!','머쉬 흑역사 찾으러 ㄱㄱ');await epSay(M4('너까지 그러냐.'));
 ep5Obj('겨울궁전을 방문하여 마녀 만나기',EP2ARW);await sqCard('퀘스트 갱신','겨울궁전을 방문하여 마녀 만나기','머쉬와 같은 스승 밑에서 마법을 배운 마녀가 겨울궁전에 있다고 한다. 그녀를 찾아가 머쉬의 과거와 약점에 관한 정보를 얻어 보자.')}

/* ---------- SCENE 06 : 겨울궁전 도착 (최초 1회) ---------- */
{const _s=startIce;startIce=function(){const d0=D,r=_s.apply(this,arguments);try{const E=ep5();if(D&&D!==d0&&D.th==='ice'&&E&&!E.done&&E.unlock&&!E.win){D.ep5=1;if(!E.arrived){D.dlgLock=true;const W=D;setTimeout(()=>{if(D===W)W._e5a=1},50)}}}catch(e){console.error(e)}return r}}
async function ep5Arrive(W){W._e5a=0;const E=ep5(),ok=()=>D===W;cutBars(1);sqBgm('');{const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1}
 await wait(1200);sqBgm(undefined);await cutFade(0,900);await wait(500);
 await epSay(I4('머쉬와 같은 스승 밑에서 배운 마녀라…….'),I4('이번에는 싸우지 않고 이야기만 듣고 돌아올 수 있으면 좋겠는데.'));
 E.arrived=1;E.st='07';ep5Obj('겨울궁전 가장 깊은 곳(6층)에서 마녀 만나기',EP2ARW);ep4Clean();if(ok()){W.dlgLock=false;hud()}}

/* 장면 전에는 겨울마녀가 먼저 알아채지 않게 (장면이 끝나면 met) */
{const _e=eAI;eAI=function(u){try{if(D&&D.ep5&&u.type==='iboss'&&S.ep5&&!S.ep5.met)return}catch(e){}return _e.apply(this,arguments)}}
/* 장면 중에는 전투용 겨울마녀 대신 장면 도트를 그린다 */
{const _d=drawUnit;drawUnit=function(x,u,T){if(u&&u.type==='iboss'&&D&&D.wtch&&D.wtch.hide)return;return _d.apply(this,arguments)}}
/* ---------- SCENE 07 : 마녀의 호기심 (6층 보스방) ---------- */
async function ep5Meet(W,b){const E=ep5(),ok=()=>D===W,now=()=>performance.now();W.dlgLock=true;e4Cine(1);sqBgm('');
 const P=(an,o={})=>{if(W.wtch)Object.assign(W.wtch,{an,once:0,ms:230,t0:now()},o)};W.wtch={x:b.x,y:b.y,an:'throne',t0:now(),ms:260,hide:1};
 await wait(500);try{SFX.play('harp')}catch(e){}await cutCG(E5+'cg_throne.jpg?v=1',{ms:900});await wait(1600);await cutCGHide(600);if(!ok())return ep4Clean();
 await epSay(M4('잠깐만요. 저는 싸우러 온 게 아니에요.'),M4('혹시 머쉬라는 마녀를 아시나요?'));
 sqBgm('ep0calm');await epSay(WM('흐음. 내게 질문할 것이 있느냐?',1),WM('마녀에게 질문하고 싶다면 마녀의 호기심을 채워줘야 한다는 규칙이 있지.',0),M4('……호기심이요?'));
 P('rise',{once:1,ms:300});try{SFX.play('step')}catch(e){}await wait(1300);P('stand');
 await epSay(WM('나는 지금 네 강함이 궁금하구나.',4));
 /* 얼음 마법진 */
 sqBgm('');P('cast',{once:1,ms:260});const cx=(b.x+1)*32,cy=(b.y+2)*32-8;mfxAdd({t:'circ',x:cx,y:cy,r:32*3.2,dur:9000});W.shake={at:now(),amp:5};try{SFX.play('genesis');SFX.play('buff')}catch(e){}wtchSnow(cx,cy-30,30,150);await wait(1100);P('castH');
 await cutCG(E5+'cg_cast.jpg?v=1',{ms:500});await wait(500);
 await epSay(M4('아니, 잠깐만요. 질문 하나 하러 왔다니까요?'),WM('어디 한번 보여 다오.',0),WM('내 호기심을 충족시켜 줄 수 있을지.',1));
 await epW('님앙!! 보스전 시작함!!','마녀님 궁금증 해결해드리셈!!');await cutCGHide(350);
 await epSay(I4('이 세계에서는 대화 한 번 하려면 목숨부터 걸어야 하나.'));if(!ok())return ep4Clean();
 /* 실제 보스전 : 떨어지는 등장 연출 없이 그 자리에서 */
 E.met=1;E.st='09';save();sqFlash(300,'#e8f0ff');W.wtch=null;W.mfx=[];bInit(b);b.aware=true;b.intro=1;b.landAt=now()-2000;b.landed=1;W.bfx={at:now(),uid:b.id};W.bst={t0:W.turn,falls:0};
 try{SFX.play('roar')}catch(e){}sqBgm('boss');e4Cine(0);await sqPop('BOSS BATTLE','겨울마녀');sqBgm(undefined);if(ok()){W.dlgLock=false;hud()}}

/* ---------- 겨울마녀 격파 : 쓰러지는 연출 없이 장면으로 ---------- */
let E5U=null,E5ICE=null;
{const _r=reap;reap=function(){let b=null;try{if(D&&D.ep5&&S.ep5&&!S.ep5.win)b=D.units.find(u=>u.type==='iboss'&&u.on&&u.hp<=0)||null;if(b)D.e5at={x:b.x,y:b.y}}catch(e){}
 const r=_r.apply(this,arguments);if(b&&D&&D.dead)D.dead=D.dead.filter(d=>d.u.id!==b.id);return r}}
{const _c=iceClear;E5ICE=_c;iceClear=function(u,q){const E=ep5();if(!(D&&D.th==='ice'&&D.ep5&&E&&!E.done&&!E.rwd))return _c(u,q);
 D.dlgLock=true;E.win=1;E.st='10';save();E5U=u;const W=D,p=D.e5at||{x:u&&u.x,y:u&&u.y};W.wtch={x:p.x,y:p.y,an:'down',t0:performance.now(),ms:260,hide:1};setTimeout(()=>{if(D===W)W._e5w=1},900)}}
/* SCENE 08~10. W: 던전(도트로 연출) / null: 마을에서 이어하기(그림으로 연출) */
async function ep5Witch(W){const E=ep5(),V=!W,now=()=>performance.now(),P=(an,o={})=>{if(W&&W.wtch)Object.assign(W.wtch,{an,once:0,ms:230,t0:now()},o)},bg=()=>V?cutCG(E5+'cg_after.jpg?v=1',{ms:500}):0;
 if(!['11','12','14'].includes(E.st)){
  if(!V){P('up',{once:1,ms:320});try{SFX.play('harp')}catch(e){}await wait(1500);P('smile')}
  await cutCG(E5+'cg_after.jpg?v=1',{ms:700});await wait(800);
  await epSay(WM('제법이구나.',1),WM('덕분에 오랜만에 즐거웠다.',1),WM('그래. 무엇이 궁금하다고 했느냐?',0));if(!V)await cutCGHide(450);sqBgm('ep0calm');P('talk',{ms:260});
  /* SCENE 08 : 마녀의 본명 */
  await epSay(M4('머쉬라는 마녀를 아시나요?'),WM('머쉬?',2));P('thinkH');await wait(800);
  await epSay(WM('처음 듣는 이름인데.',3),M4('보라색 드레스를 입고 다니는 마녀인데요.'));P('pose');await epSay(WM('그런 마녀가 한둘이더냐?',4),M4('마녀님과 같은 스승 밑에서 마법을 배운…….'));
  P('think',{ms:420});await wait(2200);P('shock');await epSay(WM('아. 순덕이? 김순덕.',2));sqBgm('');await wait(900);
  P('stand');await epSay(M4('……김순덕이요?'),WM('그래. 김순덕.',0));P('smile');await epSay(WM('걔가 요즘은 머쉬라고 하고 다니나 보구나.',1));
  try{SFX.play('harp')}catch(e){}await cutCG('assets/ep4/cg_mush.jpg?v=1',{cls:'fb',ms:500});await wait(600);await epSay(I4('정상화의 신을 섬기는 사도이자 강력한 마녀…….'));await wait(700);await epSay(I4('김순덕.'));await (V?bg():cutCGHide(450));
  await epW('님앙!! 신규정보 확보함!!','머쉬 본명 김순덕임!!');E.st='11';save()}
 if(E.st==='11'){
  /* SCENE 09 : 또 하나의 진실 */
  sqBgm('ep0calm');P('talk',{ms:300});
  await epSay(M4('그녀는 지금 신의 사도를 자처하고 있어요.'),M4('저희 길드에 정상화 경고장을 보내고, 직접 공격까지 했습니다.'),M4('저는 어떻게든 길드를 지키고 싶어요.'),M4('그래서 그녀에 대해 알아보려고 찾아온 거예요.'));
  P('thinkH');await wait(1200);await epSay(WM('그런데 아까부터 왜 그녀라고 하는 것이냐?',3),M4('……네?'));P('pose');await epSay(WM('순덕이 남자잖느냐.',4));
  sqBgm('');await wait(1600);await epSay(M4('…………?'));
  for(const s of ['assets/ep4/cg_mush.jpg?v=1','assets/ep4/cg_palace.jpg?v=1','assets/ep4/cg_mush.jpg?v=1']){await cutCG(s,{cls:'fb',ms:220});await wait(650)}await (V?bg():cutCGHide(300));
  await epSay(M4('잠깐만요. 저희 같은 사람 이야기하고 있는 거 맞죠?'),WM('김순덕. 나와 같은 스승 밑에서 마법을 배웠던 녀석 말이다.',0),M4('……아.'));
  await epW('님앙.. 신규정보 갱신됨..','머쉬 본명 김순덕..','남자였음..');await epSay(I4('길드를 지킬 방법을 알아보러 왔는데 대체 무슨 정보만 얻고 있는 거야.'));
  sqBgm('ep0silly');P('laugh',{ms:240});await epSay(WM('집에서 안 나오고 여자 캐릭터 키우는 게임만 한다더니.',1),WM('여자가 되고 싶었던 거구나.',1));P('smile');
  await epSay(I4('신의 사도라는 사람이 여기서는 그냥 옛날 동창이구나.'));sqBgm(undefined);
  await epSay(M4('아무튼 지금은 굉장히 강력한 마법사가 된 것 같던데요.'),M4('혹시 그 사람의 약점 같은 건 모르시나요?'));E.st='12';save()}
 if(E.st==='12'){
  /* SCENE 10 : 사도의 약점 */
  P('thinkH');await wait(1000);P('smile');sqBgm('book');
  await epSay(WM('순덕이는 예전부터 재능에 비해 허영심이 큰 녀석이었지.',1),WM('자존심은 높은데 감정을 다스리는 데에는 영 소질이 없었어.',0),WM('조금만 흥분해도 마력의 흐름이 엉망이 되곤 했지.',4));P('stand');
  await epSay(M4('그럼 평정심을 잃게 만들면 약해진다는 건가요?'),WM('그래.',0));P('talk',{ms:300});await epSay(WM('마법이란 섬세한 것이다. 아무리 막대한 마력을 지녔다 한들 통제하지 못하면 소용없지.',4));
  P('cross');await epSay(WM('하물며 지금은 신에게 빌린 힘까지 사용한다면서?',3),WM('그 녀석의 성격으로는 감정이 격해지는 순간 감당하기 어려울 게다.',4),M4('그런데 어떻게 평정심을 잃게 만들죠?'));
  P('hand');await epSay(WM('정 급하면 김순덕이라고 크게 불러 보거라.',1),WM('예전부터 본명으로 부르면 발작하던 녀석이었으니.',1));P('laugh',{ms:240});try{SFX.play('event')}catch(e){}
  await epW('님앙!! 머쉬 공략법 확보함!!','김순덕이라고 부르면 됨!!');P('smile');await epSay(I4('신의 사도를 쓰러뜨리는 방법이 이름 석 자라니…….'),I4('도야님한테 뭐라고 보고하지?'));
  E.info=1;E.st='14';await sqCommit(sv=>sv.ep5&&sv.ep5.info)}
 if(V)await cutCGHide(400);sqBgm(undefined)}
/* 던전 안에서 겨울마녀를 이긴 직후 → 장면 → 원래 겨울궁전 완주 보상 */
async function ep5Win(W){W._e5w=0;const E=ep5();for(const u of W.units)if(u.side==='e')u.on=false;W.units=W.units.filter(u=>u.side==='a');W.warn=null;W.curse=null;W.hz=[];e4Cine(1);sqBgm('');
 for(let i=0;i<40&&$('#dlg');i++)await wait(100);await ep5Witch(W);
 e4Cine(0);for(const s of ['#cutcap','#cutcg'])$(s)&&$(s).remove();
 if(D!==W)return;E.rwd=1;E.obj='마을로 복귀하기';E.arw=null;save();W.dlgLock=false;E5ICE(E5U||{},true)}
/* 마을에서 이어하기(겨울마녀를 이긴 뒤 장면 도중에 끊겼을 때): 원래 완주 보상과 같게 지급 */
function ep5VilRw(){const first=!S.iceClear;S.iceClear=(S.iceClear||0)+1;const L=[];let g;
 if(first){g=1500;L.push('첫 완주 보상: 골드 +1500');S.titles=S.titles||[];if(!S.titles.includes('얼어붙은 왕좌를 녹인 자')){S.titles.push('얼어붙은 왕좌를 녹인 자');addFame(50);L.push('칭호 「얼어붙은 왕좌를 녹인 자」 · 명성 +50')}
  S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+5;L.push('회복약 5개');if(S.items.length<storeCap()){const it=mkWpn2();S.items.push(it);L.push(`전리품: ${it.name}`)}}else{g=300;L.push('완주 보상: 골드 +300')}
 S.gold+=g;window.LASTRUN={gold:g,pets:[],floor:6};const E=ep5();E.rwd=1;save();return['겨울궁전 완주!','얼어붙었던 궁전에 따스한 햇살이 스며들었어요.',L]}
async function ep5Resume(){const E=ep5();e4Cut();{const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1}await cutFade(0,10);
 if(!E.info)await ep5Witch(null);const a=E.rwd?null:ep5VilRw();cutEnd();if(a){clearRw(...a);await wait(300);for(let i=0;i<600&&modalOpen();i++)await wait(200)}}

/* ---------- SCENE 11 : 성과 보고하러 (마을 복귀 직후) ---------- */
async function ep5s11(){const E=ep5();e4Cut();await wait(400);cutEmo('me','sigh',1400);await wait(600);
 await epSay(I4('일단 머쉬를 상대할 방법은 알아냈으니 다행이긴 한데…….'),I4('이걸 어디서부터 설명해야 하지?'));await epW('님앙!! 정보수집 완료함!!','마스터님한테 보고하러 가셈!!');
 E.st='15';cutEnd();ep5Obj('길드마스터 도야에게 조사 결과 보고하기',SQARW.master)}
/* ---------- SCENE 12~13 : 김순덕에 관한 보고서 → 유능한 춘식이 ---------- */
async function ep5Report(){const E=ep5();await e5Set();
 if(E.st==='15'){
  await epSay(DY('다녀왔어?'),DY('뭐 좀 알아냈어?'),M4('네. 생각보다 많은 걸 알아냈는데요.'),M4('일단 머쉬의 본명은 김순덕이고요.'),DY('김순덕?'),M4('네. 그리고 남자래요.'));
  sqBgm('');await wait(1700);await epSay(DY('……그래?'));sqBgm(undefined);
  await epSay(M4('아무튼 중요한 건 그게 아니라, 감정을 조절하는 능력이 부족하대요.'),M4('흥분하면 마력의 흐름이 불안정해져서 제대로 통제하지 못한다고 합니다.'),M4('신에게 받은 권능까지 사용하고 있으니, 평정심을 잃으면 더 위험해질 거라고 하더라고요.'),DY('그래서 어떻게 흥분시키면 되는데?'),M4('김순덕이라고 부르면 된대요.'));
  await epW('ㅇㅇ!! 겨울마녀님이 직접 알려주심!!');await epSay(I4('나 지금 진지하게 업무 보고하고 있는 거 맞지?'));
  E.told=1;E.st='16';save()}
 /* SCENE 13 */
 sqBgm('ep0calm');await wait(500);await cutCG(E5+'cg_praise.jpg?v=1',{ms:600});await wait(800);await epSay(DY('유능하네, 우리 춘식이.'),DY('이 정도면 기대 이상인데?'));await cutCGHide(450);
 await epSay(M4('……감사합니다.'),I4('김순덕이라는 이름 하나 알아왔다고 이렇게 칭찬받을 줄이야.'));
 await epSay(DY('나도 대머리들을 파견해서 머쉬의 본거지를 찾고 있어.'),DY('슬슬 결과가 나올 때가 됐거든.'),DY('3일 뒤에 다시 와.'),M4('알겠습니다.'));
 try{SFX.play('ep0ping')}catch(e){}await epW('님앙!! 마스터님한테 칭찬받음!!','유능한 춘식이임!!','다음 면담까지 3일 남음!!');await epSay(I4('그래도 이번에는 제대로 된 일을 한 것 같네.'));
 await ep5Fin()}
async function ep5Fin(){const E=ep5();await cutFade(1,1400);E.done=1;E.st='COMPLETE';E.doneDay=S.day;E.obj=null;E.arw=null;CUT.arrow=null;await sqCommit(sv=>sv.ep5&&sv.ep5.done);sqBgm(undefined);
 await cutBanner('마녀의 호기심',true,'05');e5End();try{epHudUpd();render()}catch(e){}await cutFade(0,700);const f=$('#cutfade');if(f)f.remove()}
/* EP.06 은 26q-ep6.js (ep6Start · 대기 대사 ep6Wait) */

/* ---------- 마스터실 도야에게 말 걸기 (25-ep4.js 에서 부름) ---------- */
function ep5Door(){const E=S.ep5;
 if(E&&!E.done){if(['01','02','03','04','05'].includes(E.st))return ep5Talk;if(E.st==='15'||E.st==='16')return ep5Report;return null}
 if(ep5Ready())return ep5Start;
 if(S.ep4&&S.ep4.done&&!E&&ep5Lead()&&ep5Lead().lv>=E5LV&&!ep5Sq10())return ep5Hint;
 return null}

/* ---------- 감시 ---------- */
function ep5Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;
 if(S.iceLegacy==null){S.iceLegacy=S.iceClear>0?1:0;save()}
 const E=S.ep5;if(!E||E.done)return;
 /* 던전 안 */
 if(SCREEN==='dungeon'&&D&&D.th==='ice'&&D.ep5){if(SQ.busy||CUT.on)return;
  if(D._e5a)return sqRun(()=>ep5Arrive(D));
  if(D._e5w&&!modalOpen())return sqRun(()=>ep5Win(D));
  if(D.busy||D.tq||D.dlgLock||$('#dlg')||modalOpen())return;const T=DT();if(!T||!D.lead)return;
  if(D.floor===T.F&&!E.met){const b=D.units.find(u=>u.type===T.boss&&u.hp>0&&u.on);if(b&&cheb(D.lead,b)<=5)return sqRun(()=>ep5Meet(D,b))}
  return}
 const pan=SCREEN==='village'?T2.pan:null;if(!pan||!sqFreeB())return;const vil=sqVil();
 if(E.st==='07'&&!E.win&&E.obj&&!E.arw)E.arw=EP2ARW; /* 겨울궁전 탐사 중 마을로 돌아오면 지하철 화살표 (예전 세이브 포함) */
 if(E.obj&&!epCur()&&!CUT.arrow&&E.arw)CUT.arrow=E.arw;
 if(E.win&&(!E.info||!E.rwd)&&vil)return sqRun(ep5Resume);
 if(E.st==='14'&&E.rwd&&vil)return sqRun(ep5s11);
 }catch(e){console.error('ep5Poll',e)}}
setInterval(ep5Poll,600);
