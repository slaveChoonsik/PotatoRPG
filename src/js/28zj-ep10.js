/* ===================== 메인 EP.10 「정상화의 종말」 (2026-12-30 사용자 기획서 · 메인 스토리 1부 최종장) =====================
   - 신의 던전 = 이미 있던 50층 던전(28r-dream.js, 테마 키 dream). 들어가면 파티 공용 던전 레벨 D.dr 이 Lv.1부터, 나오면 진짜 레벨 그대로(그 파일의 규칙을 그대로 씀).
     2026-12-30 사용자 「입장·재입장 규칙」: 입구는 길드 3층 마스터실 포탈 하나(지하철 목록에서 뺌), 재입장은 늘 1층·Lv.1(중간 저장 없음 — 28r에서 뺌).
   - 조건: EP.09 완료(S.ep9.done·doneDay) + 7게임일 + 파티장 LV.90 + 주인공 ★5(uq5(heroM())) → 수용소·광장에서 춘식이워치 호출(SCENE 01) → 마스터실 도야.
     미달 대사: 7일 전 "아직 통로 만드는 중이야." "조금만 더 기다려." / 7일 뒤 LV 부족 "통로는 다 만들어놨어." "근데 너는 준비 좀 더 하고 와." "이번에는 진짜 위험할 수도 있거든."
     ※ EP.09가 아직 ★5 승급(SCENE 14·15) 앞에서 멈춰 있어서(EP9H5) 실제 게임에서는 테스트 메뉴로만 들어갈 수 있음.
   - S.ep10 = {st, d0, s5,s6,s7,s8,s9,s10,s11,s12, p2,p3, kill, s15, rw, s16, told17, s19, done, doneDay, obj, arw}
     st: CALL · 03(신의 던전 해금, 포탈 켜짐) · RUN · KILL(신 처치) · BACK(마을 귀환 장면 뒤) · 19(보고 끝) · COMPLETE
   - 던전 장면(최초 1회, 스토리 런 D.ep10에서만): 1층 05 · 첫 레벨업 06 · 10층 07 · 20층 08 · 30층 09(cg_curse) · 40층 10 · 49층 11 · 50층 12·13(cg_god·cg_godcast)
     전투 중 신 체력 66%·33%에 PHASE 02·03 대사. 처치 → SCENE 15(cg_godfade + 신 이펙트 깨짐) → 원래 완주 보상(dreamClear) → 마을 SCENE 16(광장) → 마스터실 17·18 → 광장 19 → 20(회상·PART 1 CLEAR).
   - 그림 assets/ep10 (tools/ep10cut.py): CG 8장 · 신 이펙트 godfx(256칸 4×4) · 포탈 portal(256칸 4×4) · 도야 dy10(300칸 6장: 책·지팡이·말·가리킴·시전·마법진) · 얼굴 dyf0~3.
   - 대사는 기획서 원문 그대로. 장면 설명은 해설 상자 NAR, 주인공 말 M4 / 속마음 I4. 별도 보상 없음(던전 원래 완주 보상만). */
const E10='assets/ep10/',ep10=()=>S.ep10,E10LV=90,E10D=7;
MAINEPS.push('ep10');
const GOD=t=>({n:'신',f:'assets/dream/boss/god_f.png?v=1',t});
const TC10=t=>Object.assign(TC9(t),{n:'국어교사 (회상)'}),RS10=t=>Object.assign(RS9(t,2),{n:'로젤리아 (회상)'});
function ep10Obj(t,arw){const E=ep10();if(!E)return;E.obj=t||null;E.arw=arw||null;if(!epCur())CUT.arrow=arw||null;save();try{epHudUpd()}catch(e){}}
const E10ARW=Object.assign({},SQARW.master,{ghq3:[.79,.74]});
const ep9Day=()=>S.ep9&&S.ep9.done&&S.ep9.doneDay!=null?S.ep9.doneDay:null;
const ep10Left=()=>{const d=ep9Day();return d==null?null:Math.max(0,E10D-(S.day-d))};
const ep10Five=()=>{const h=heroM();return !!(h&&uq5(h))};
const ep10Ready=()=>!!(S.ep9&&S.ep9.done&&!S.ep10&&ep10Left()===0&&ep5Lead()&&ep5Lead().lv>=E10LV&&ep10Five());
function ep10Mark(){const E=ep10();return !!(E&&!E.done&&(E.st==='CALL'||E.st==='BACK'))}
function ep10IdleT(){const E=ep10();if(E)return E.done?'':(E.obj||'');if(!(S.ep9&&S.ep9.done))return'';const n=ep10Left();
 return n>0?`도야의 통로가 완성될 때까지 ${n}일 남음`:!(ep5Lead()&&ep5Lead().lv>=E10LV)?`파티장 LV.${E10LV} 이상으로 키운 뒤 마을에 들르기`:!ep10Five()?'주인공의 ★5 승급이 필요해요':'마을에 들르면 춘식이워치로 연락이 와요'}
{const _i=ep6Idle;ep6Idle=function(){const r=_i.apply(this,arguments);if(!(S.ep9&&S.ep9.done))return r;const E=ep10();if(E&&E.done)return '메인 스토리 1부 완결 · 자유롭게 지내요';return ep10IdleT()||r}}
{const _m=ep6Mark;ep6Mark=function(){return _m.apply(this,arguments)||ep10Mark()}}
{const i=QLOG.findIndex(q=>q.id==='ep9');QLOG.splice(i<0?QLOG.length:i+1,0,{id:'ep10',no:'10',t:'정상화의 종말',ic:'assets/g/doya_face.png?v=3',im:E10+'cg_realm.webp?v=1',fit:1,
 d:'도야가 완성한 통로를 지나 50층으로 된 신의 영역에 들어갔다. 그곳에서는 모두의 레벨이 1로 돌아갔지만, 다시 성장하며 최상층의 신을 쓰러뜨렸다. 새로운 정상화는 멈췄지만 리선족의 저주는 그대로 남았고, 마을은 평소와 같은 하루로 돌아왔다.',
 r:()=>['신의 던전 해금','메인 스토리 1부 완결']});
 QLH.ep10=[['ep9'],'EP.09 뒤 일주일을 기다리며 파티장을 LV.90까지 키운 뒤 마을에 들러 보세요']}
/* 도야 도트(2026-12-30 사용자 시트): 마스터실 배우 dy5를 바꿔 씀 */
EPA.dy10={im:E10+'dy10.webp?v=1',cw:300,ch:300,ref:250,foot:4,runR:0,F:{book:[0],staff:[1],talk:[2],point:[3],cast:[4],circle:[5]}};
function dy10Pose(an){const a=CUT.acts.dy5;if(!a)return;if(a.k!=='dy10'){a.k='dy10';a.noShadow=1}cutAnim('dy5',an,{ms:420})}
const D10=(t,an)=>DY(t,{on:()=>dy10Pose(an)});

/* ---------- 그림 겹치기: 마스터실 포탈 · 신 이펙트 ---------- */
const E10PT=[.79,.68];
const e10PortalOn=()=>!!(dreamOpen()&&S.ep10&&(S.ep10.done||!['CALL'].includes(S.ep10.st)));
function e10Cell(x,src,k,cx,cy,w,h,a=1,add=0){const im=GIMG(src);if(!im.complete||!im.naturalWidth||a<=0)return;x.save();x.globalAlpha=Math.min(1,a);if(add)x.globalCompositeOperation='lighter';x.drawImage(im,(k%4)*256,Math.floor(k/4)*256,256,256,cx-w/2,cy-h/2,w,h);x.restore()}
{const _c=cutDraw;cutDraw=function(x,r,t,layer){try{if(layer!==1&&T2.pan==='ghq3'&&(e10PortalOn()||CUT.e10p)){const now=performance.now(),cx=r.ox+E10PT[0]*r.w,cy=r.oy+E10PT[1]*r.h,w=r.w*.12,o=CUT.e10p||0;
  e10Cell(x,E10+'portal.webp?v=1',10,cx,cy+r.h*.05,w,w,.9);/* 바닥 마법진 */
  const k=o>0&&o<1?4+Math.min(2,Math.floor(o*3)):(Math.floor(now/260)%2?6:5);e10Cell(x,E10+'portal.webp?v=1',k,cx,cy-r.h*.05,w*.9,w*.9,1);
  if(o>=1)e10Cell(x,E10+'portal.webp?v=1',3,cx,cy-r.h*.02,w*1.2,w*1.2,.85,1)}}catch(e){}return _c.apply(this,arguments)}}
/* 던전 안: 신 둘레 마법진·깨짐 · 쓰러진 신 */
function e10FxDraw(x,T,now){if(!D||!D.e10)return;const q=D.e10,b=D.units.find(u=>u.side==='e'&&u.type==='dr_god'&&u.hp>0);
 const p=b?[b.x,b.y]:q.k?[q.k.x,q.k.y]:null;if(!p)return;const cx=(p[0]+1)*T,cy=(p[1]+1.4)*T,W=T*5.2;
 if(q.k){const im=GIMG('assets/dream/boss/god.webp?v=1');const fade=q.gone?Math.max(0,1-(now-q.gone)/1800):1;if(im.complete&&im.naturalWidth&&fade>0){const H=T*4.2;x.save();x.globalAlpha=fade;x.drawImage(im,12*300,0,300,300,(p[0]+1)*T-H/2,(p[1]+1.6)*T-H,H,H);x.restore()}}
 if(q.seq){const i=Math.floor((now-q.t0)/(q.dt||260));if(i<q.seq.length||q.loop){const k=q.seq[q.loop?i%q.seq.length:i];e10Cell(x,E10+'godfx.webp?v=1',k,cx,q.flat?(p[1]+1.75)*T:cy-(q.up||0)*T,W,q.flat?W*.42:W,q.a||.95,q.add)}else if(q.after){q.seq=q.after;q.t0=now;q.loop=1;delete q.after}}}
{const _w=bossWorld;bossWorld=function(x,T){const r=_w.apply(this,arguments);try{e10FxDraw(x,T,performance.now())}catch(e){}return r}}
function e10Fx(seq,o={}){if(!D)return;D.e10=D.e10||{};Object.assign(D.e10,{seq,t0:performance.now(),loop:0,dt:260,a:.95,add:0,up:0,flat:0,after:null},o)}

/* ---------- SCENE 01 : 마지막 호출 (마을 · 춘식이워치) ---------- */
async function ep10s01(){if(!S.ep10){S.ep10={st:'CALL',d0:S.day};await sqCommit(sv=>sv.ep10)}e4Cut();T2.goal=null;
 await epW('님앙!! 마스터님한테 연락왔음!!','통로 다 만들었다고 함!!');await epSay(M4('벌써?'));
 await epW('님앙 드디어 신 만나러 가는 거임!!');await epSay(M4('그러게.'));await epW('마지막 심부름인듯함!!');await epSay(M4('그랬으면 좋겠다.'));
 cutEnd();ep10Obj('길드 3층 마스터실 방문',SQARW.master);await sqCard('메인 퀘스트 EP.10','정상화의 종말','도야가 신에게 가는 통로를 완성했다고 한다. 마스터실로 가 보자.')}
/* ---------- 마스터실 : 조건 미충족 ---------- */
async function ep10Wait(){await e5Set();const n=ep10Left();
 if(n>0)await epSay(DY('아직 통로 만드는 중이야.'),DY('조금만 더 기다려.'));
 else await epSay(DY('통로는 다 만들어놨어.'),DY('근데 너는 준비 좀 더 하고 와.'),DY('이번에는 진짜 위험할 수도 있거든.'));
 e5End()}
/* ---------- SCENE 02~04 : 완성된 통로 · 처음부터 다시 · 마지막 심부름 (마스터실) ---------- */
async function ep10s02(){const E=ep10();await e5Set();await imgReady(EPA.dy10.im,3000);
 if(E.st==='CALL'){sqBgm('');await cutBanner('정상화의 종말',false,'10');await wait(300);sqBgm('ep0calm');dy10Pose('book');await wait(700);
  await epSay(NAR('도야는 책상 위에 여러 장의 마법진 설계도와 연구 자료를 펼쳐놓고 있다.'),NAR('책상 한쪽에는 롯데월드에서 회수했던 정상화의 핵심 매개체가 놓여 있다.'),ON(NAR('주인공이 다가오자 도야가 고개를 든다.'),()=>dy10Pose('staff')));
  await epSay(D10('왔어?','talk'),D10('다 만들었어.','staff'),M4('신한테 갈 수 있는 거예요?'),D10('응.','staff'),D10('저번에 가져온 이걸 좀 활용했어.','point'));
  await cutCG(E10+'cg_portal.webp?v=1',{ms:900});
  await epSay(NAR('도야는 정상화의 핵심 매개체를 가리킨다.'),NAR('도야는 EP.09에서 알아낸 신의 영역 좌표와 매개체의 마력 전달 구조를 이용하여 공간을 연결하는 마법진을 완성했다.'),NAR('기존에는 신의 영역에서 현세로 마력을 전달하기 위해 사용되었던 연결을 반대로 응용한 것이다.'));
  await epSay(M4('그럼 신이 눈치채지 않을까요?'),DY('들어가는 것까지는 괜찮을 거야.'),DY('원래 연결되어 있던 경로를 쓰는 거니까.'),DY('근데 들어간 다음에는 모르지.'),M4('…….'),DY('그래도 돌아올 길은 만들어놨어.'),DY('중간에 힘들면 그냥 돌아와.'),
   M4('마스터님은 여기 계시는 거죠?'),DY('응.'),DY('내가 같이 가면 신한테 위치를 알려주는 꼴이니까.'),DY('여기서 통로 관리하고 있을게.'));
  await epSay(NAR('통로는 정상화의 핵심 매개체와 완성된 마법진을 통해 유지되며, 도야가 지속적으로 대규모 마력을 방출할 필요는 없다.'));
  await cutCGHide(700);
  /* SCENE 03 */
  await epSay(ON(NAR('도야는 신의 영역에 관한 연구 자료를 펼쳐놓는다.'),()=>dy10Pose('book')));
  await epSay(D10('근데 하나 알아둘 게 있어.','staff'),M4('뭔데요?'),D10('거기 들어가면 레벨 초기화될 거야.','talk'),M4('……네?'),DY('1부터 다시 시작해야 된다고.'),M4('저 레벨 90까지 찍었는데요?'),DY('그러게.'),M4('그러게가 아니잖아요.'));
  await epSay(NAR('도야는 신의 영역이 현세와 다른 마력 법칙에 따라 작동하는 공간이라는 사실을 설명한다.'),NAR('현세에서 쌓은 레벨과 경험치는 신의 영역에서 그대로 적용되지 않는다.'),NAR('신의 영역으로 진입한 존재는 해당 공간의 성장 법칙에 따라 새롭게 성장해야 한다.'));
  await epSay(M4('그럼 지금까지 강해진 건 소용없는 거예요?'),D10('아니. 레벨만 초기화되는 거야.','talk'),DY('네가 얻은 힘 자체가 없어지는 건 아니니까.'),M4('5성은 유지되고요?'),DY('응.'),DY('내가 넘겨준 마력도 이제 완전히 네 거잖아.'),DY('그건 안 없어져.'),
   M4('다행이다.'),DY('밖으로 나오면 원래 레벨로 돌아올 거니까 걱정하지 마.'),M4('그래도 안에서는 처음부터 다시 키워야 하는 거죠?'),DY('응.'),M4('…….'));
  await epW('님앙!! 뉴비 체험 가능함!!');await epSay(M4('안 하고 싶은데.'),DY('아무튼 들어가서 차근차근 강해지면 돼.'),DY('무리하지 말고.'));
  /* SCENE 04 */
  await epSay(ON(NAR('도야는 주인공을 바라본다.'),()=>dy10Pose('staff')));
  await epSay(DY('신을 만나면 아마 별별 이야기를 다 할 거야.'),M4('무슨 이야기요?'),DY('자기가 뭘 잘못했는지 모를 테니까.'),DY('정상화가 좋은 거라고 생각하겠지.'),M4('말로 해결할 수는 없을까요?'),DY('그게 됐으면 여기까지 올 필요도 없었겠지.'));
  await epSay(NAR('잠시 정적이 흐른다.'));
  await epSay(M4('제가 정말 신을 이길 수 있을까요?'),DY('모르지.'),M4('…….'),D10('그래도 너 처음 왔을 때보다는 엄청 강해졌잖아.','talk'),DY('광진마트 보내기도 불안했는데.'),M4('그 정도였어요?'),DY('응.'),DY('지금은 신 만나러 보내도 될 정도니까.'));
  await epSay(ON(NAR('도야는 주인공에게 마지막 임무를 전달한다.'),()=>dy10Pose('point')));
  await epSay(D10('가서 정상화 좀 끝내고 와.','point'),M4('그게 이번 심부름이에요?'),DY('응.'),M4('심부름의 규모가 너무 커진 것 같은데요.'),D10('많이 컸네.','staff'),M4('…….'));
  await epW('님앙!!!! 새로운 정규 임무 생김!!!!','신 잡으러 ㄱㄱ!!!!');
  await epSay(I4('식빵 물고 달리던 대머리랑 부딪혔을 때만 해도 이렇게 될 줄은 몰랐다.'));
  /* 포탈 켜기 */
  await epSay(ON(D10('준비 다 되면 들어가.','cast'),()=>{dy10Pose('cast');CUT.e10p=.01;const t0=performance.now();const tk=()=>{const o=(performance.now()-t0)/1500;CUT.e10p=Math.min(1,o);if(o<1)requestAnimationFrame(tk);else setTimeout(()=>{CUT.e10p=0},900)};requestAnimationFrame(tk);try{SFX.play('genesis')}catch(e){}}));
  dreamUnlock();E.st='03';E.uDay=S.day;await sqCommit(sv=>sv.ep10&&sv.ep10.st==='03');
  await sqDark(.92,500);await sqItemAcq({top:'신규 지역 발견',title:'신의 던전',img:E10+'cg_realm.webp?v=1',name:'“신이 있는 곳.”',desc:'입구 길드 3층 마스터실 포탈 · 던전 규모 50층 · 들어가면 LV.1부터',saved:1});await sqDark(0,400);
  ep10Obj('마스터실 포탈로 신의 영역 진입',E10ARW);await sqCard('메인 퀘스트 EP.10','마지막 심부름','도야가 만든 통로로 신의 영역에 들어가자. 준비는 마을에서 자유롭게 해도 된다.')}
 else if(E.st==='03'||E.st==='RUN'){dy10Pose('staff');await epSay(DY('준비 다 되면 들어가.'))}
 else if(E.st==='BACK')await ep10s17();
 sqBgm(undefined);e5End()}

/* ---------- 마스터실 포탈 ---------- */
{const _h=t2H;t2H=function(P){const L=_h.apply(this,arguments);try{if(P===T2P.ghq3&&e10PortalOn()&&!L.some(h=>h.id==='gportal'))return L.concat([{id:'gportal',n:'신의 영역 포탈',r:[E10PT[0]-.05,E10PT[1]-.12,E10PT[0]+.05,E10PT[1]+.04],door:[E10PT[0],E10PT[1]+.07]}])}catch(e){}return L}}
{const _i=t2Inner;t2Inner=function(h){if(h&&h.id==='gportal'){if(!e10PortalOn())return;if(SQ.busy||CUT.on)return;return sqRun(e10Enter)}return _i.apply(this,arguments)}}
async function e10Enter(){if(S.phase==='evening'||S.phase==='night'){toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');return}
 if(!partyM().some(m=>m.hp>0)){toast('출전할 수 있는 용병이 없어요. 하루를 마치고 쉬면 회복돼요.');return}
 const ok=await sqAsk2('신의 영역으로 들어갈까요?',['들어간다. (1층 · LV.1부터)','아직 준비 중.']);if(ok!==1)return;
 CUT.e10p=.01;try{SFX.play('genesis')}catch(e){}for(let i=0;i<=20;i++){CUT.e10p=Math.min(1,i/20);await wait(45)}sqFlash(700,'rgba(220,200,255,.9)');await wait(500);CUT.e10p=0;startDream()}
/* ---------- 던전 : 스토리 런 ---------- */
const ep10Run=()=>{const E=ep10();return !!(E&&!E.done&&(E.st==='03'||E.st==='RUN')&&!E.kill)};
{const _s=startDream;startDream=function(){const d0=D,r=_s.apply(this,arguments);try{if(D&&D!==d0&&D.th==='dream'&&ep10Run()){D.ep10=1;const E=ep10();E.st='RUN';ep10Obj('신의 던전 최상층(50층)에서 신 만나기',null)}}catch(e){console.error(e)}return r}}
{const _k=dreamKill;dreamKill=function(u){const l0=D&&D.dr?D.dr.lv:0,r=_k.apply(this,arguments);try{if(D&&D.ep10&&D.dr&&D.dr.lv>l0){const E=ep10();if(E&&!E.s6)D._e10up=1}}catch(e){}return r}}
const e10Lock=W=>{W.dlgLock=true},e10Free=W=>{try{cutCGHide(400)}catch(e){}if(D===W){W.dlgLock=false;try{hud()}catch(e){}}};
/* SCENE 05 : 신의 영역 (1층) */
async function ep10s05(W){const E=ep10();e10Lock(W);await wait(900);
 sqFlash(900,'rgba(255,255,255,.95)');await wait(500);await cutCG(E10+'cg_realm.webp?v=1',{ms:1100});await wait(900);await cutCGHide(800);
 await epW('님앙!!!!','레벨 1 됐음!!!!');await epSay(M4('……진짜네.'));await epW('님앙 뉴비임!!');await epSay(M4('너도 초기화하고 싶다.'));await epW('저 레벨없음.');await epSay(M4('…….'));
 await epSay(NAR('주인공은 자신의 마력을 확인한다.'),NAR('레벨은 초기화되었지만 도야에게 전달받았던 마력과 5성 캐릭터의 외형은 그대로 유지되고 있다.'),NAR('춘식이워치가 주변을 분석한다.'));
 await epW('님앙!! 여기는 총 50층임!!');await epSay(M4('……몇 층?'));await epW('50층임!!');await epSay(M4('1레벨로 50층을 가라고?'));await epW('올라가면서 레벨업하면 됨!!');await epSay(M4('마스터님도 너무하시지.'));await epW('님앙 일단 사냥 ㄱㄱ!!');
 await epSay(NAR('주인공 일행은 최상층을 향해 탐사를 시작한다.'));E.s5=1;save();e10Free(W)}
/* SCENE 06 : 다시 성장하는 모험가 (첫 레벨업) */
async function ep10s06(W){const E=ep10();W._e10up=0;e10Lock(W);await wait(600);
 await epW('님앙!! 레벨업했음!!');await epSay(M4('이걸 또 처음부터 하는구나.'));await epW('님앙 그래도 5성 뉴비임!!');await epSay(M4('그건 또 뭐야.'));await epW('초보자인데 개쎈듯함!!');
 await epSay(NAR('주인공은 처음 모험가길드에 입사했던 시절을 떠올린다.'),NAR('당시에는 모든 것이 낯설고 어려웠지만, 지금은 수많은 던전을 탐험한 경험과 성장한 동료들이 함께하고 있다.'),I4('레벨만 처음으로 돌아간 거지.'),I4('그때랑은 다르니까.'));
 E.s6=1;save();e10Free(W)}
/* SCENE 07 : 차이가 없는 세계 (10층) */
async function ep10s07(W){const E=ep10();e10Lock(W);await wait(900);
 await epSay(NAR('주인공은 탐사 도중 정상화의 마력이 집중되어 있는 공간을 발견한다.'),NAR('해당 공간에는 서로 다른 생명체들이 동일한 형태와 능력을 갖도록 변화하는 모습이 마력의 잔상으로 남아 있다.'),NAR('신의 권능이 만들어낸 일종의 기록이다.'));
 await epW('님앙!! 건대부고에서 봤던 거랑 비슷함!!');await epSay(M4('여기도 능력을 똑같이 만들고 있는 건가?'));
 await epSay(NAR('주인공은 주변을 살펴본다.'),NAR('각기 다른 특징을 가지고 있던 존재들은 정상화가 진행되면서 점차 개성을 잃어버린다.'));
 await epW('님앙!! 쟤네 다 똑같이 생겨짐!!');await epSay(M4('그러네.'));
 await epSay(NAR('주인공은 건대부고에서 만났던 국어교사의 말을 떠올린다.'),TC10('이제 누구도 다른 학생을 부러워할 필요가 없지.'),I4('정말 부러워할 일이 없어지는 걸까.'),I4('부러워할 대상 자체를 없애버리는 것 같은데.'));
 await epSay(NAR('주인공은 남은 탐사를 계속한다.'));E.s7=1;save();e10Free(W)}
/* SCENE 08 : 행복의 기준 (20층) */
async function ep10s08(W){const E=ep10();e10Lock(W);await wait(900);
 await epSay(NAR('주인공은 정상화의 마력이 남아 있는 또 다른 공간을 발견한다.'),NAR('공간 내부에는 서로 다른 감정을 표현하던 존재들이 점차 동일한 표정을 짓게 되는 모습이 나타난다.'),NAR('주인공은 롯데월드에서 보았던 사람들의 모습을 떠올린다.'));
 await epSay(RS10('모두가 행복해졌잖아.'),M4('또 웃는 얼굴이네.'));await epW('님앙 저거 좀 무서움.');await epSay(M4('그러게.'));
 await epSay(NAR('마력의 잔상 속 존재들은 슬픔이나 분노를 표현하지 않는다.'),NAR('그러나 기뻐하거나 즐거워하는 이유 역시 존재하지 않는다.'),NAR('모든 표정과 반응은 신의 권능에 의해 동일하게 유지되고 있다.'),I4('저게 정말 신이 만들고 싶었던 세상인가.'));
 await epSay(NAR('주인공은 공간을 벗어나 상층부로 향한다.'));E.s8=1;save();e10Free(W)}
/* SCENE 09 : 정상화의 대상 (30층) */
async function ep10s09(W){const E=ep10();e10Lock(W);await wait(900);sqBgm('');
 await epSay(NAR('주인공은 과거 신이 사용했던 권능의 흔적이 남아 있는 공간에 도달한다.'));
 await cutCG(E10+'cg_curse.webp?v=1',{ms:1100});
 await epSay(NAR('공간 내부에는 저주가 내려지기 이전의 리선족과 저주가 내려진 이후의 모습을 보여주는 마력의 잔상이 나타난다.'),NAR('머리카락이 풍성했던 리선족들이 점차 현재와 같은 모습으로 변화한다.'),NAR('주인공은 여우신과 도야에게 들었던 이야기들을 떠올린다.'));
 await epSay(M4('이게 그때 있었던 일이구나.'));await epW('님앙!! 저거 리선족인듯함!!');await epSay(M4('응.'));
 await cutCGHide(800);sqBgm(undefined);
 await epSay(NAR('주인공은 신에게 저주받기 전의 리선족들이 지금과는 다른 모습으로 살아가고 있었다는 사실을 다시 한번 확인한다.'));
 await epW('신 잡으면 다 원래대로 돌아오는 거 아님?');await epSay(M4('모르겠어.'),M4('일단 만나봐야 알겠지.'));
 await epSay(NAR('주인공은 신의 권능으로 인해 삶의 모습 자체가 강제로 변화한 리선족들을 생각하며 탐사를 계속한다.'));E.s9=1;save();e10Free(W)}
/* SCENE 10 : 되돌아가는 마력 (40층) */
async function ep10s10(W){const E=ep10();e10Lock(W);await wait(900);
 await epSay(NAR('주인공은 상층부에서 강한 마력의 흐름을 감지한다.'),NAR('마력은 신의 영역 중심부로 이어져 있다.'),NAR('춘식이워치가 마력의 흐름을 분석한다.'));
 await epW('님앙!! 이거 김순덕이 사라질 때랑 비슷함!!');await epSay(M4('롯데월드에서도 봤던 그거?'));await epW('ㅇㅇ!!');
 await epSay(NAR('주인공은 신이 자신의 사도들에게 부여했던 마력을 회수하던 모습을 떠올린다.'),NAR('이곳은 외부로 전달된 신의 마력이 다시 돌아오는 경로와 연결되어 있다.'),M4('지금까지 신이 계속 여기서 힘을 보내고 있었던 거네.'));
 await epW('그런듯함!!');await epSay(M4('그럼 신을 막으면 더 이상 그런 일은 없겠지.'));
 await epSay(NAR('주인공은 신의 권능이 자신이 방문했던 수많은 던전과 연결되어 있다는 사실을 실감한다.'),NAR('이후 최상층을 향해 이동한다.'));E.s10=1;save();e10Free(W)}
/* SCENE 11 : 최상층을 앞두고 (49층) */
async function ep10s11(W){const E=ep10();e10Lock(W);await wait(900);
 await epSay(NAR('주인공은 최상층으로 연결되는 입구 앞에 도착한다.'));
 await epW('님앙!! 이제 한 층 남았음!!');await epSay(M4('드디어?'));await epW('50층에 신 있는듯함!!');
 await epSay(NAR('잠시 후 춘식이워치를 통해 도야의 연락이 전달된다.'));
 await epSay(DY('어디쯤이야?'),M4('49층이요.'),DY('꽤 높네.'),M4('50층인 거 알고 보내신 거 아니었어요?'),DY('거기 층수까지는 몰랐지.'),M4('…….'),DY('레벨은 좀 올렸어?'),M4('열심히 올렸죠.'),M4('1부터 다시 올리느라 힘들어 죽겠어요.'),DY('그래도 한번 해봤던 거니까 처음보다는 쉽지?'),M4('전혀요.'),DY('그래?'));
 await epSay(NAR('잠시 후 주인공은 도야에게 질문한다.'),M4('마스터님.'),DY('응?'),M4('신을 쓰러뜨리면 저주도 풀리는 거예요?'),NAR('도야는 잠시 생각하다가 대답한다.'),
  DY('그건 장담 못 해.'),DY('이미 오래전에 몸 자체가 바뀌어 버린 거니까.'),DY('신을 쓰러뜨리는 것과 원래대로 돌리는 건 다른 문제야.'),M4('그럼 지금까지 저희가 한 일은요?'),DY('앞으로 같은 일이 안 일어나게 하려는 거지.'),DY('신이 또 누굴 자기 마음대로 바꾸지 못하도록.'));
 await epSay(NAR('주인공은 잠시 침묵한다.'),M4('알겠어요.'),DY('잘하고 와.'),NAR('연락이 종료된다.'));
 await epW('님앙!! 이제 진짜 마지막임!!','준비 다 됐으면 ㄱㄱ!!');E.s11=1;save();e10Free(W)}
/* SCENE 12·13 : 신 · 새로운 사도 (50층) */
async function ep10s12(W){const E=ep10();e10Lock(W);await wait(900);sqBgm('');
 await epSay(NAR('주인공 일행이 최상층에 도착한다.'));
 e10Fx([4,5,6],{dt:420,after:[6],flat:1,a:.8});try{SFX.play('genesis')}catch(e){}await wait(1300);
 {const b=W.units.find(u=>u.type==='dr_god'&&u.hp>0);if(b){bInit(b);b.aware=true;b.intro=1;b.landAt=performance.now()+700;W.bfx={at:performance.now(),uid:b.id};W.bst={t0:W.turn,falls:0}}}
 await epSay(NAR('보스방 중앙에는 거대한 마법진과 함께 신이 모습을 드러낸다.'));
 await cutCG(E10+'cg_god.webp?v=1',{ms:1200});
 await epSay(NAR('신은 주인공 일행을 바라본다.'),GOD('여기까지 왔군.'),M4('당신이 신이에요?'),GOD('그렇다.'),NAR('신은 주인공에게서 느껴지는 강력한 마력을 확인한다.'),
  GOD('이곳에서는 외부에서 쌓아 온 레벨을 사용할 수 없었을 텐데.'),GOD('잘도 여기까지 올라왔구나.'),M4('다시 올렸거든요.'),GOD('그럴 만한 힘을 가지고 있기는 하군.'),GOD('내가 부여한 힘은 아닌 것 같은데.'),M4('…….'),
  GOD('지금까지 정상화를 방해했던 것도 너인가?'),M4('네.'),GOD('이유가 무엇이지?'),M4('사람들한테 무슨 짓을 하고 있는지 아세요?'),GOD('알고 있다.'),GOD('불균형을 해소하고 있을 뿐이다.'),
  M4('리선족에게 저주를 내린 것도요?'),GOD('그것 역시 정상화의 일부였다.'),M4('그게 왜 정상화인데요?'),GOD('차이가 존재하면 비교가 발생한다.'),GOD('비교가 발생하면 누군가는 우월감을 느끼고, 누군가는 박탈감을 느끼지.'),GOD('그 차이를 줄이면 괴로워할 이유도 줄어든다.'),
  NAR('신은 자신이 지금까지 진행한 정상화가 잘못된 행동이라고 생각하지 않는다.'),M4('그래서 다들 똑같이 만들어버리는 거예요?'),GOD('그것이 가장 효율적인 방법이다.'),M4('사람들이 원하는 건 물어봤어요?'),GOD('개개인의 의견을 전부 반영한다면 정상화는 이루어질 수 없다.'),M4('…….'),
  GOD('모두에게 이로운 결과를 위해 일부의 불만은 감수해야 한다.'),M4('당신이 정한 결과잖아요.'),GOD('그렇다.'),NAR('주인공은 신이 자신이 옳다고 확신하고 있으며, 앞으로도 정상화를 멈출 생각이 없다는 사실을 깨닫는다.'));
 await cutCGHide(700);
 /* SCENE 13 */
 await epSay(NAR('신은 주인공의 힘을 확인한 뒤 새로운 제안을 한다.'),GOD('너 정도의 힘이라면 유용하게 활용할 수 있겠군.'),M4('……?'),GOD('내 사도가 되어라.'),GOD('네가 가진 힘보다 더 큰 권능을 부여해주겠다.'),
  NAR('주인공은 머쉬와 롯데월드의 여성 사도가 소멸했던 모습을 떠올린다.'),M4('싫어요.'),GOD('이유가 무엇이지?'),M4('실패하면 힘 다시 가져가실 거잖아요.'),GOD('필요에 따라 부여했던 힘을 회수하는 것은 당연하다.'),M4('사도들이 사라지는 것도요?'),
  GOD('임무를 수행하지 못하는 존재에게 힘을 유지해 줄 이유는 없다.'),M4('그럼 더더욱 싫어요.'),GOD('이해하기 어렵군.'),M4('이미 충분히 받았거든요.'));
 await epSay(NAR('신은 주인공에게 깃든 마력을 다시 확인한다.'),NAR('그러나 주인공의 힘에는 외부의 마력 공급원과 연결된 흔적이 존재하지 않는다.'),NAR('EP.09에서 도야가 전달한 마력은 완전히 주인공의 힘으로 귀속되어 있다.'),NAR('신의 영역에서 레벨이 초기화되었더라도 주인공의 마력 자체가 사라진 것은 아니다.'),
  NAR('신은 해당 마력을 부여한 존재를 알아낼 수 없다.'),NAR('또한 자신의 사도에게 하던 것처럼 마력을 강제로 회수할 수도 없다.'));
 await cutCG(E10+'cg_godcast.webp?v=1',{ms:900});
 await epSay(GOD('그렇다면 너 역시 정상화의 대상이다.'),M4('……역시 이렇게 되네.'));await cutCGHide(600);
 await epW('님앙!!!! 최종 보스임!!!!','이번에는 진짜 신임!!!!');await epSay(M4('알아.'));
 await epSay(NAR('신은 전투 태세에 돌입한다.'));
 E.s12=1;save();try{sqBgm('boss');await sqPop('BOSS BATTLE','신')}catch(e){}sqBgm(undefined);
 await epSay(GOD('너희의 힘으로 나를 막을 수 있다고 생각하나?'));if(D&&D.e10)D.e10.seq=null;e10Free(W)}
/* 전투 중 PHASE 02 · 03 */
async function ep10p2(W){const E=ep10();e10Lock(W);E.p2=1;save();e10Fx([4,5,6],{dt:300,after:[5,6],flat:1,a:.85});await wait(500);
 await epSay(GOD('그 불균형부터 바로잡아야겠군.'));try{SFX.play('warn')}catch(e){}e10Fx([8,9,10,11],{dt:180,add:1});await wait(800);e10Fx([5,6],{dt:300,loop:1,flat:1,a:.7});
 await epSay(GOD('이상하군.'),GOD('어디에서도 연결이 느껴지지 않아.'),M4('제 힘이니까요.'));e10Free(W)}
async function ep10p3(W){const E=ep10();e10Lock(W);E.p3=1;save();e10Fx([12,13],{dt:500,after:[12,13]});try{SFX.play('crit')}catch(e){}await wait(700);
 await epSay(NAR('신의 영역을 구성하는 마력과 거대한 마법진이 불안정해지기 시작한다.'),GOD('정상화를 거부하겠다는 것인가?'),M4('처음부터 원한 적 없어요.'));e10Free(W)}
{const _t=bossTick;bossTick=function(){try{if(D&&D.ep10&&S.ep10&&!S.ep10.s12)for(const u of D.units)if(u.type==='dr_god'){u.aware=false;u.intro=0}}catch(e){}return _t.apply(this,arguments)}}
/* 처치 → SCENE 15 → 원래 완주 보상(dreamClear) */
let E10U=null,DRCLR=null;
{const _c=dreamClear;DRCLR=_c;dreamClear=function(u){const E=ep10();if(!(D&&D.th==='dream'&&D.ep10&&E&&!E.s15))return _c(u);
 D.dlgLock=true;E10U=u;const W=D;D.e10=D.e10||{};D.e10.k={x:u.x,y:u.y};D.e10.seq=null;if(!E.kill){E.kill=1;E.st='KILL';sqCommit(sv=>sv.ep10&&sv.ep10.kill)}setTimeout(()=>{if(D===W)W._e10w=1},700)}}
async function ep10s15(){const E=ep10();sqBgm('');
 await epSay(NAR('전투에서 패배한 신은 자신의 마력을 제대로 유지하지 못한다.'));
 if(D&&D.e10)e10Fx([12],{dt:400,after:[12]});
 await epSay(NAR('보스방 중앙의 거대한 마법진이 흔들리기 시작한다.'),GOD('이해할 수 없군.'),GOD('불균형을 그대로 두겠다는 것인가?'),M4('네.'),GOD('그러면 앞으로도 누군가는 고통받을 것이다.'),M4('그렇겠죠.'),GOD('그것이 옳다고 생각하나?'),M4('적어도 당신이 마음대로 정할 일은 아니잖아요.'));
 await epSay(NAR('신은 더 이상 이전과 같은 권능을 행사하지 못한다.'),GOD('…….'));
 await cutCG(E10+'cg_godfade.webp?v=1',{ms:1100});
 await epSay(NAR('신의 몸을 구성하고 있던 마력이 흩어지기 시작한다.'),NAR('보스방 중앙의 마법진에 균열이 발생한다.'),NAR('신은 자신의 권능을 잃으며 점차 빛의 입자로 변한다.'));
 await cutCGHide(700);if(D&&D.e10){e10Fx([12,13,14,15],{dt:420});D.e10.k&&(D.e10.gone=performance.now())}try{SFX.play('genesis')}catch(e){}await wait(1900);
 await epSay(NAR('이후 신의 형체가 완전히 사라진다.'),NAR('신의 영역에서 현세로 이어져 있던 마력의 공급 경로가 끊어진다.'),NAR('신이 유지하고 있던 정상화의 마법진과 권능 역시 작동을 멈춘다.'),NAR('주인공은 신이 사라진 자리를 바라본다.'));
 await epW('님앙…….','신 잡았음?');await epSay(M4('그런 것 같아.'));await epW('님앙 진짜 신 잡았음!!!!','개쎔!!!!');await epSay(M4('그러게.'));
 await epSay(NAR('주인공은 지금까지의 여정을 떠올린다.'),NAR('길드 입사, 의사맨과의 첫 만남, 광진마트에서의 첫 임무, 머쉬와의 전투, 도야의 정체, 그리고 마지막 파워업.'),
  NAR('신의 영역에서는 처음으로 돌아가 다시 성장해야 했지만, 지금까지 쌓아 온 경험과 동료들은 사라지지 않았다.'),NAR('주인공은 자신이 신입 모험가였던 시절과 비교할 수 없을 정도로 성장했다는 사실을 실감한다.'),NAR('잠시 후 신의 영역 내부의 마력이 불안정해지기 시작한다.'));
 await epW('님앙!! 여기 마력 이상해짐!!','빨리 돌아가는 게 좋을듯함!!');
 await epSay(NAR('주인공은 도야가 준비해 둔 귀환 통로를 이용하여 현세로 돌아간다.'));
 E.s15=1;E.gone=1;await sqCommit(sv=>sv.ep10&&sv.ep10.s15)}
async function ep10Win(W){W._e10w=0;for(const u of W.units)if(u.side==='e')u.on=false;W.units=W.units.filter(u=>u.side==='a');W.warn=null;W.hz=[];e4Cine(1);
 for(let i=0;i<40&&$('#dlg');i++)await wait(100);await wait(600);await ep10s15();e4Cine(0);for(const s of ['#cutcap','#cutcg'])$(s)&&$(s).remove();
 if(D!==W)return;W.dlgLock=false;const E=ep10();E.rw=1;save();ep10Obj('마을에서 숨 돌리기',null);DRCLR(E10U||{})}
/* 마을에서 이어하기: 처치 뒤 장면 도중에 끊겼을 때 → 장면 + 같은 첫 완주 보상 */
async function ep10Resume(){const E=ep10();e4Cut();await wait(300);if(!E.s15)await ep10s15();
 if(!E.rw){E.rw=1;const q=drS();q.rw=q.rw||{};const L=[];if(!q.rw[50]){q.rw[50]=1;S.gold+=DRRW[50].g;L.push(`50층 첫 돌파: 골드 +${numF(DRRW[50].g)}`);S.tix=(S.tix||0)+DRRW[50].t;L.push(`노예소환권 ${DRRW[50].t}장`)}
  S.dreamClear=(S.dreamClear||0)+1;delete q.ck;save();cutEnd();clearRw('신의 던전 완주!','귀환 통로를 지나 마을로 돌아왔어요.',L);await wait(300);for(let i=0;i<600&&modalOpen();i++)await wait(200)}
 cutEnd()}
/* ---------- SCENE 16 : 돌아온 레벨 (광장 가운데) ---------- */
async function ep10s16(){const E=ep10();e4Cut();T2.goal=null;if(T2.pan!=='plaza')await cutGo('plaza',.50,.62,2);else{await cutWalk('me',.50,.62,{spd:.2})}cutFace('me',2);
 await epW('님앙!! 레벨 원상복구됐음!!');await epSay(M4('드디어 돌아왔네.'));await epW('님앙 이제 뉴비 아님!!');await epSay(M4('다시는 1레벨부터 키우고 싶지 않다.'));
 await epSay(NAR('주인공은 자신의 상태를 확인한 뒤 주변을 둘러본다.'),NAR('마을은 평소와 크게 다르지 않은 모습을 하고 있다.'),NAR('대머리들은 여전히 광장을 돌아다니고 있으며, 메타몽들도 평소와 같이 생활하고 있다.'));
 const k=(S.day+3)%6;await imgReady(EPA['pb'+k].im,2000);const f=cutSnap(T2P.plaza,T2.x+.22,T2.y+.02),p=cutSnap(T2P.plaza,T2.x+.07,T2.y+.01);cutAct('b16','pb'+k,f[0],f[1],'idle',{free:1});
 await Promise.all([cutWalk('b16',p[0],p[1],{spd:.11}),epSay(NAR('주인공은 지나가는 대머리를 바라본다.'))]);cutFace('b16',3);cutFace('me',1);
 await epSay(M4('……?'));await epW('님앙 왜 그러심?');await epSay(M4('다들 아직 대머리인데?'));
 await epSay(NAR('지나가던 대머리가 주인공을 바라본다.'),PBF(k,'님 저한테 뭐 볼거있음?',0),M4('아니요. 죄송합니다.'),PBF(k,'정수리 구경 유료임.',1));
 await epSay(NAR('대머리는 그대로 자리를 떠난다.'));cutAnim('b16','run');await spotLeave('b16',-.3,.12);
 await epSay(NAR('주인공은 신을 쓰러뜨렸음에도 리선족들에게 변화가 없다는 사실을 알아차린다.'),NAR('주인공은 도야에게 임무를 보고하기 위해 길드로 향한다.'));
 E.s16=1;E.st='BACK';await sqCommit(sv=>sv.ep10&&sv.ep10.s16);cutEnd();T2.camX=T2.camY=null;ep10Obj('길드 3층 마스터실에서 도야에게 임무 완료 보고',SQARW.master)}
/* ---------- SCENE 17·18 : 마지막 임무 보고 · 마스터의 자유 (마스터실) ---------- */
async function ep10s17(){const E=ep10();sqBgm('ep0calm');
 await cutCG(E10+'cg_doya.webp?v=1',{ms:900});
 await epSay(NAR('도야는 평소와 같이 책상 앞에 앉아 있다.'),NAR('주인공이 들어오자 도야가 고개를 든다.'));await cutCGHide(600);dy10Pose('staff');
 await epSay(DY('왔어?'),M4('네.'),DY('어떻게 됐어?'),M4('신 잡았어요.'),DY('그래?'),DY('잘했네.'),M4('반응이 그게 다예요?'),DY('축하해.'),M4('…….'));
 await epSay(ON(NAR('도야는 책상 위에 놓여 있던 정상화의 핵심 매개체를 보여준다.'),()=>{try{e8Ov('img',QITEM.e9core.img)}catch(e){}}),NAR('매개체에서는 더 이상 신의 마력이 감지되지 않는다.'));
 await epSay(DY('마력이 끊긴 걸 보니까 진짜 잡았나 보네.'),DY('지금은 신의 마력도 안 느껴지고.'));try{e8Ov(null)}catch(e){}
 await epSay(M4('근데 마을 사람들은 그대로던데요?'),M4('머리카락도 안 생겼고요.'),DY('저주는 안 풀렸네.'),M4('신을 쓰러뜨렸는데도요?'),DY('저주가 내려질 때 이미 몸이 바뀌어 버렸거든.'),DY('신이 계속 힘을 공급해야 유지되는 마법이 아니야.'),DY('이제 신이 없어졌다고 바뀐 몸까지 원래대로 돌아오는 건 아니지.'));
 await epSay(ON(NAR('도야는 자신의 연구 자료를 다시 살펴본다.'),()=>dy10Pose('book')),DY('신한테서 오는 마력은 끊겼어.'),DY('앞으로 새로운 정상화가 일어날 일도 없겠지.'),DY('근데 이미 생긴 변화까지 없어진 건 아니야.'),
  M4('그럼 마스터님도 계속 안 늙으시는 거예요?'),D10('아마 그렇겠지.','staff'),M4('리선족은요?'),DY('지금 모습 그대로 살아가겠지.'),M4('그렇군요.'));
 await epSay(NAR('잠시 정적이 흐른다.'));
 await epSay(D10('그래도 네가 한 일이 소용없었던 건 아니야.','talk'),DY('이제 누가 와서 멋대로 몸 바꾸고, 능력 바꾸고 그러지는 않을 테니까.'),DY('그걸 막으려고 갔던 거잖아.'),M4('……네.'));
 await epSay(NAR('도야는 만족스러운 표정으로 주인공을 바라본다.'),DY('고생했어.'),M4('네.'),DY('진짜 많이 컸네.'),NAR('주인공은 잠시 미소를 짓는다.'));
 /* SCENE 18 */
 await epSay(NAR('주인공은 도야에게 질문한다.'),M4('그럼 이제 마스터님도 신한테 들킬 걱정은 없는 거예요?'),DY('그렇겠지.'),DY('나 찾는 마력도 안 느껴지니까.'),M4('이제 직접 던전 다니셔도 되겠네요.'),DY('왜?'),M4('마스터님도 직접 일하실 수 있잖아요.'),DY('직원들 두고 내가 왜 가.'),M4('…….'),DY('난 원래 여기 있는 게 좋아.'));
 await epSay(NAR('도야는 책상 한쪽에 놓여 있는 메타몽을 쓰다듬는다.'));try{MONGA.play()}catch(e){}
 await epSay(I4('결국 바뀌는 건 없구나.'));
 E.told17=1;E.st='19';await sqCommit(sv=>sv.ep10&&sv.ep10.told17);ep10Obj('마스터실을 나와 마을광장으로',SQARW.master)}
/* ---------- SCENE 19·20 : 의사맨 · 평범한 하루 (광장) ---------- */
async function ep10s19(){const E=ep10();e4Cut();T2.goal=null;cutFace('me',2);
 await epSay(NAR('주인공은 마스터실을 나와 광장으로 이동한다.'),NAR('광장에서 의사맨을 발견한다.'));
 const dk=d9K(),f=cutSnap(T2P.plaza,T2.x-.25,T2.y+.02),p=cutSnap(T2P.plaza,T2.x-.06,T2.y+.01);cutAct('doc10',dk,f[0],f[1],'idle',{free:1});await cutWalk('doc10',p[0],p[1],{spd:.15});cutFace('doc10',1);cutFace('me',3);
 await epSay(DO('님 신 잡았다면서요.'),M4('응.'),DO('개고수임.'));
 await epSay(NAR('주인공은 의사맨의 정수리를 바라본다.'),DO('님 왜 제 머리봄?'),M4('아니. 머리카락 안 생겼네.'),DO('저 머리카락 있는데요.'),M4('두 가닥?'),DO('ㅇㅇ.'),DO('소중한 머리임.'),
  M4('머리카락 많아지고 싶지는 않아?'),DO('이제 와서 많아지면 관리하기 귀찮을듯함.'),M4('그래?'),DO('샴푸값도 아까움.'));
 await epSay(NAR('주인공은 잠시 웃는다.'),NAR('의사맨은 평소와 같은 모습으로 주인공의 곁에 서 있다.'),NAR('저주가 풀리지 않았더라도 리선족들은 자신들의 방식으로 삶을 이어간다.'));
 E.s19=1;await sqCommit(sv=>sv.ep10&&sv.ep10.s19);await ep10s20()}
async function ep10s20(){const E=ep10();sqBgm('ep0calm');
 await cutCG(E10+'cg_town.webp?v=1',{ms:1200});
 await epSay(NAR('마을의 전경을 보여준다.'),NAR('광장을 돌아다니는 대머리들.'),NAR('감자를 키우는 춘식이들.'),NAR('길드 곳곳에서 생활하는 메타몽들.'),NAR('평소와 같이 운영되는 상점과 시설들.'),
  NAR('주인공은 마을을 바라본다.'),NAR('신과의 싸움이 끝났지만 마을의 모습은 크게 달라지지 않았다.'),NAR('주인공 역시 여전히 모험가길드의 직원이다.'));
 await epW('님앙!!');await epSay(M4('왜?'));await epW('신 토벌 완료했음!!');await epSay(M4('응.'));await epW('고생 많았음!!');await epSay(M4('너도.'));
 await epSay(NAR('잠시 정적이 흐른다.'));await epW('근데 님앙.');await epSay(M4('왜 또.'));await epW('세금도 잘 내야 됨!!');await epSay(M4('…….'),I4('신을 쓰러뜨려도 출근은 해야 하는구나.'));
 await cutCGHide(900);await cutFade(1,1200);delete CUT.acts.doc10;
 await e10Recap();
 Object.assign(E,{st:'COMPLETE',done:1,doneDay:S.day,obj:null,arw:null});S.part1=1;await sqCommit(sv=>sv.ep10&&sv.ep10.done);
 await e10Clear();await cutFade(0,800);cutEnd();T2.camX=T2.camY=null;toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}sqBgm(undefined)}
/* 회상(기존 메인 에피소드 그림) · EP.10 CLEAR / MAIN STORY / PART 1 CLEAR */
const E10RC=()=>{const h=heroM(),k=h&&h.uq==='rina'?'rina5':'kail5';return[['assets/ep0/cg_contract.jpg?v=1','모험가길드 입사'],['assets/ep0/cg_toast.jpg?v=1','의사맨과의 첫 만남'],['assets/ep0/cg_subway.jpg?v=1','광진마트 첫 임무'],['assets/ep6/cg_mush.jpg?v=1','머쉬와의 전투'],
 ['assets/ep8/young.webp?v=1','도야의 정체'],[`assets/acq/${k}.jpg?v=1`,'주인공의 5성 승급'],[E10+'cg_godcast.webp?v=1','신과의 최종 결전'],[E10+'cg_town.webp?v=1','평범한 마을']]};
function e10Css(){if($('#e10css'))return;const st=document.createElement('style');st.id='e10css';st.textContent=`
#e10rc,#e10end{position:fixed;inset:0;z-index:9800;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden}
#e10rc img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .9s;transform:scale(1.03)}
#e10rc img.on{opacity:1;transform:scale(1);transition:opacity .9s,transform 2.6s ease-out}
#e10rc .cap{position:absolute;left:50%;bottom:7%;transform:translateX(-50%);padding:.5em 1.6em;border-radius:99px;background:rgba(10,6,24,.72);border:1px solid rgba(255,220,150,.55);color:#ffeab8;font:600 clamp(14px,2.2vw,24px) GameKR,sans-serif;letter-spacing:.06em;opacity:0;transition:opacity .6s;white-space:nowrap}
#e10rc .cap.on{opacity:1}
#e10end{flex-direction:column;gap:.35em;text-align:center;font-family:GameKR,sans-serif;color:#fff;cursor:pointer}
#e10end b{display:block;opacity:0;transform:translateY(12px);transition:opacity 1s,transform 1s}
#e10end b.on{opacity:1;transform:none}
#e10end .a{font-size:clamp(30px,6vw,72px);color:#ffe7a8;text-shadow:0 0 24px rgba(255,200,90,.6);letter-spacing:.08em}
#e10end .b{font-size:clamp(14px,2.2vw,24px);color:#cfc4ff;letter-spacing:.5em;margin-top:.6em}
#e10end .c{font-size:clamp(24px,4.4vw,52px);color:#fff;letter-spacing:.12em}
#e10end .t{position:absolute;bottom:6%;left:0;right:0;font-size:clamp(11px,1.4vw,15px);color:rgba(255,255,255,.55);opacity:0;transition:opacity .8s}
#e10end .t.on{opacity:1}`;document.head.appendChild(st)}
async function e10Recap(){e10Css();const L=E10RC();for(const [s] of L)await imgReady(s,2500);const d=document.createElement('div');d.id='e10rc';d.innerHTML=L.map(([s])=>`<img src="${s}" alt="">`).join('')+'<div class="cap"></div>';document.body.appendChild(d);
 const im=[...d.querySelectorAll('img')],cap=d.querySelector('.cap');let skip=0;const sk=e=>{if(e.type==='click'||/^(z|Z|Enter| |Escape)$/.test(e.key))skip=1};d.addEventListener('click',sk);document.addEventListener('keydown',sk);
 for(let i=0;i<L.length&&!skip;i++){im.forEach((x,j)=>x.classList.toggle('on',j===i));cap.textContent=L[i][1];cap.classList.add('on');for(let t=0;t<26&&!skip;t++)await wait(100);cap.classList.remove('on');await wait(300)}
 document.removeEventListener('keydown',sk);im.forEach(x=>x.classList.remove('on'));await wait(700);d.remove()}
async function e10Clear(){e10Css();const d=document.createElement('div');d.id='e10end';d.innerHTML='<b class="a">EP.10 CLEAR</b><b class="b">MAIN STORY</b><b class="c">PART 1 CLEAR</b><b class="t">화면을 누르면 계속</b>';document.body.appendChild(d);
 try{SFX.play('genesis')}catch(e){}const B=[...d.querySelectorAll('b')];for(let i=0;i<3;i++){B[i].classList.add('on');await wait(900)}B[3].classList.add('on');
 await new Promise(res=>{const go=e=>{if(e.type==='keydown'&&!/^(z|Z|Enter| |Escape)$/.test(e.key))return;d.removeEventListener('click',go);document.removeEventListener('keydown',go);res()};d.addEventListener('click',go);document.addEventListener('keydown',go)});
 d.style.transition='opacity .8s';d.style.opacity=0;await wait(800);d.remove()}

/* ---------- 마스터실 도야 (25-ep4.js t2Inner → ep5Door) ---------- */
{const _d=ep5Door;ep5Door=function(){const E=S.ep10,E9=S.ep9;
 if(E&&!E.done){if(E.st==='CALL'||E.st==='03'||E.st==='RUN'||E.st==='BACK')return ep10s02;return null}
 if(E9&&E9.done&&!E){if(ep10Ready())return null;return ep10Wait}
 return _d()}}
/* ---------- 감시 ---------- */
function ep10Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;
 if(!S.ep10){if(ep10Ready()&&SCREEN==='village'&&!D&&(T2.pan==='camp'||T2.pan==='plaza')&&sqFreeB()&&sqVil()&&!SQ.busy&&!CUT.on)sqRun(ep10s01);return}
 const E=S.ep10;if(E.done)return;
 if(SCREEN==='dungeon'&&D&&D.ep10&&D.th==='dream'){if(SQ.busy||CUT.on)return;
  if(D._e10w&&!modalOpen())return sqRun(()=>ep10Win(D));
  if(D.busy||D.tq||D.dlgLock||$('#dlg')||modalOpen()||!D.lead)return;
  const f=D.floor;
  if(f===1&&!E.s5)return sqRun(()=>ep10s05(D));
  if(D._e10up&&!E.s6)return sqRun(()=>ep10s06(D));
  if(f===10&&!E.s7)return sqRun(()=>ep10s07(D));if(f===20&&!E.s8)return sqRun(()=>ep10s08(D));if(f===30&&!E.s9)return sqRun(()=>ep10s09(D));
  if(f===40&&!E.s10)return sqRun(()=>ep10s10(D));if(f===49&&!E.s11)return sqRun(()=>ep10s11(D));if(f===50&&!E.s12&&!E.kill)return sqRun(()=>ep10s12(D));
  if(f===50&&E.s12&&!E.kill){const b=D.units.find(u=>u.side==='e'&&u.type==='dr_god'&&u.hp>0);if(b){const r=b.hp/b.maxhp;if(r<=.66&&!E.p2)return sqRun(()=>ep10p2(D));if(r<=.33&&!E.p3)return sqRun(()=>ep10p3(D))}}
  return}
 const pan=SCREEN==='village'?T2.pan:null;if(!pan||!sqFreeB())return;const vil=sqVil();
 if(E.obj&&!epCur()&&!CUT.arrow&&E.arw)CUT.arrow=E.arw;
 if(E.kill&&(!E.s15||!E.rw)&&vil&&!D&&!modalOpen())return sqRun(ep10Resume);
 if(E.kill&&E.s15&&E.rw&&!E.s16&&vil&&!D&&!modalOpen()&&!SQ.busy&&!CUT.on)return sqRun(ep10s16);
 if(E.st==='19'&&!E.s19&&pan==='plaza'&&vil&&!SQ.busy&&!CUT.on&&!modalOpen())return sqRun(ep10s19);
 }catch(e){console.error('ep10Poll',e)}}
setInterval(ep10Poll,600);
