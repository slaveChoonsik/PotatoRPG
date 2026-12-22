/* ===================== SUB QUEST #21~#25 (2026-12-22) =====================
   #21 「음유시인은 의자왕을 꿈꾼다」 마을 광장 · ★5 석주 보유 → 광장 입장 시 → 석주 파티장 + 지정 여성 캐릭터 3명 편성 → 광장의 석주에게 말 걸기 → ★4 무기
   #22 「대머리 괴담 모임」(가제) 춘식이 식당 · EP.06 클리어 다음 날(게임 날짜, S.ep6.doneDay) 이후 식당 입장 → ★4 방어구
   #23 「세금의 행방」 길드 2층 사무실 · 세금 누적 납부(S.mtax.cnt) 2회 이상 → 2층 사무실 입장 → 500골드. 메타몽 관리 담당 대머리는 그 뒤로 2층에 상주
   #24 「투명자전거 어떻게 하는건데」 마을 광장 · 10일 차부터, 그날 다른 광장 퀘스트 장면이 없을 때 광장 입장 → ★3 방어구
   #25 「지하철의 비밀」 수용소 의사맨 · 서로 다른 던전 6종 이상 입장 기록(S.dunV) → 의사맨에게 말 걸기 → 미르스타디움 해금(26l-mir.js)
   보상 장비 이름·능력치는 미정이라 이름은 임시, 능력치는 같은 등급·종류 기본값. 그림 assets/sq/sq2125/ (tools/sq2125/) */
SQIDS.push('SQ_021','SQ_022','SQ_023','SQ_024','SQ_025');
const Q25A='assets/sq/sq2125/';
const SQ21T='음유시인은 의자왕을 꿈꾼다',SQ22T='대머리 괴담 모임',SQ23T='세금의 행방',SQ24T='투명자전거 어떻게 하는건데',SQ25T='지하철의 비밀';
const SQ21W='백합 하프',SQ22A='순백의 웨딩드레스',SQ24A='핑크 리본 핀'; // 임시 이름 (사용자 미정)
const sq21=()=>sqQ('SQ_021'),sq22=()=>sqQ('SQ_022'),sq23=()=>sqQ('SQ_023'),sq24=()=>sqQ('SQ_024'),sq25=()=>sqQ('SQ_025');
/* 별 n개 장비 획득 창 (acq4와 같은 모양) */
const acqN=(n,pic,name,desc)=>sqItemAcq({top:'SPECIAL ITEM ACQUIRED',title:'특별 장비 획득!',html:`<img src="${pic}" alt="" class="sq1314i"><span class="hls4">${Array.from({length:n},(_,i)=>`<img src="assets/tr/st4.png?v=1" alt="★" style="animation-delay:${.6+i*.22}s!important">`).join('')}</span>`,name,desc,saved:1});
/* 방어구 (★ = rar+1). 능력치는 rollItem과 같은 식, 레벨은 sqArmor와 같게 */
function sqArm(rid,name,pic,rar){const rc=RECIPE.find(r=>r.id===rid),lv=Math.max(1,Math.min(10,Math.ceil(Math.max(1,...S.roster.map(m=>m.lv))/4))),R2=x=>Math.round(x*RAR[rar].m),it={id:++S.uid,rc:rid,slot:rc.slot,cls:rc.cls.slice(),lv,rar,req:reqLv(lv),name,opt:[],pic,sq2125:1};
 if(rid==='robe'){it.def=R2(1+lv*1.5);it.hp=R2(5+lv*8);it.atk=R2(lv*1.5)}
 if(rid==='helm'){it.def=R2(1+lv*1.5);it.hp=R2(4+lv*6)}
 if(ASL[rc.slot]!=null)it.aset=aSetOf(it);return it}

/* ---------- 새 도트: 메타몽 관리 담당 대머리 · 투명자전거 대머리 (tools/sq2125/npc.py) ---------- */
EPA.mm23={im:Q25A+'mm23.webp?v=1',cw:200,ch:200,ref:170,foot:8,runR:0,F:{front:[0],back:[1],stand:[2],idle:[4,5,6,7],nod:[4,5,6,7],fw:[8,9,10,11],bw:[12,13,14,15],run:[16,17,18,19],read:[24],wave:[25],show:[26],proud:[27],glass:[28],smirk:[29],sigh:[30],huh:[31],snicker:[32],pity:[33],smug:[34],coin:[35],give:[36],point:[26]}};
EPA.bike24={im:Q25A+'bike24.webp?v=1',cw:200,ch:200,ref:170,foot:8,runR:1,F:{idle:[12,13,14,15,16,17],stand:[24],back:[18,19,20,21,22,23],fw:[12,13,14,15,16,17],bw:[18,19,20,21,22,23],run:[0,1,2,3,4,5],laugh:[25],pity:[26],smirk:[27],suk:[28],dash:[29],nod:[24],point:[25]}};
WALKERS.mm23=WALKERS.bike24=1;BALDK.mm23=1;
const MM23=(t,i=0)=>({n:'메타몽 관리 담당 대머리',f:Q25A+'mm23_f'+i+'.png?v=1',t}),BK24=(t,i=0)=>({n:'대머리',f:Q25A+'bike24_f'+i+'.png?v=1',t});
const SJ21=t=>({n:UNIQ.seokju.name,f:UNIQ.seokju.face,t});

/* ---------- 장소 들어옴 감지 (광장·식당·2층 사무실) ---------- */
const SQ2X={pan:null,enter:{},blk:0,run24:0};
function sq2xEnter(p){const E=SQ2X.enter;if(!E[p])return false;return true}
function sq2xUse(p){delete SQ2X.enter[p]}

/* ================= #21 음유시인은 의자왕을 꿈꾼다 ================= */
const SQ21F=['mudi','noel','kafne','doya','ber','kokyo','shushu','rina'];
const sjM=()=>S.roster.find(m=>m.uq==='seokju');
function sq21Pt(){const P=S.party||[];if(P.length<4)return false;const L=byId(P[0]);if(!L||L.uq!=='seokju')return false;const k=P.slice(1,4).map(id=>{const m=byId(id);return m&&m.uq});return k.every(x=>SQ21F.includes(x))&&new Set(k).size===3}
const sq21P=()=>cutSnap(T2P.plaza,.585,.66);
function sq21Obj(){const Q=sq21();if(!Q||Q.done)return;let m=null;
 if(Q.st==='PARTY')m=['석주를 파티장으로 지정하고 지정된 여성 캐릭터 3명을 파티원으로 편성하기 (뮤디·블화·카프네·도야·베르·코쿄·슈슈·리나 중 3명)',null];
 if(Q.st==='TALK2')m=['마을광장에서 석주에게 대화하기',{v3:1,plaza:sq21P()}];
 sqObjOf('SQ_021',m&&m[0],m&&m[1])}
function sq21Npc(mark){const p=sq21P();return cutAct('sj21',uqActor('seokju'),p[0],p[1],'idle',{ms:220,free:1,mark:mark?1:0})}
async function sq21Go(){const a=CUT.acts.sj21,q=cutSnap(T2P.plaza,a.x,a.y+.085);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.04)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',0);await cutCam(a.x,a.y,700)}
/* SCENE 01 : 헌팅 */
async function sq21a(){const Q=sq21();e4Cut();T2.goal=null;Q.st='SCENE1';save();await imgReady(UNIQ.seokju.ws,3000);sq21Npc(0);await wait(400);
 cutEmo('me','e:q',1200);await wait(500);await sq21Go();await wait(300);
 await epSay(M4('여기서 헌팅이라도 하려는 생각이에요?'));
 cutEmo('sj21','ex',1300);try{SFX.play('event')}catch(e){}await wait(900);
 /* 대답 없이 황급히 도망 (실제로 걸어서 광장 밖 쪽으로) */
 const a=CUT.acts.sj21,P=T2P.plaza,dir=a.x<.5?-1:1,to=cutSnap(P,Math.max(.05,Math.min(.95,a.x+dir*.33)),a.y+.02);
 try{SFX.play('step')}catch(e){}const run=cutWalk('sj21',to[0],to[1],{spd:.5});(async()=>{for(let i=0;i<8;i++){try{SFX.play('step')}catch(e){}await wait(120)}})();
 await run;for(let i=1;i<=8;i++){const b=CUT.acts.sj21;if(b)b.alpha=1-i/8;await wait(45)}delete CUT.acts.sj21;
 await cutCam(to[0],to[1],600);await wait(500);await epSay(I4('…맞았나 보네.'));await wait(600);
 Object.assign(Q,{st:'PARTY',regDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_021&&sv.sq.SQ_021.st==='PARTY');
 await sqCard('SUB QUEST #21',SQ21T,'서브퀘스트 발생! · 석주를 파티장으로, 지정된 여성 캐릭터 3명을 파티원으로');
 T2.camX=T2.camY=null;cutEnd();sq21Obj();sq21Ck();try{render()}catch(e){}}
/* 편성 조건 검사 (파티가 바뀔 때마다 · 시작 때 이미 맞춰져 있어도). 한 번 달성하면 그대로 유지 */
function sq21Ck(){const Q=sq21();if(!Q||Q.done||Q.st!=='PARTY'||!sq21Pt())return;Object.assign(Q,{st:'TALK2',ptDay:S.day,pt:1});save();sq21Obj();
 try{SFX.play('fanfare')}catch(e){}toast('퀘스트 목표 달성! · 마을광장에서 석주에게 대화하기');try{epHudUpd()}catch(e){}}
/* SCENE 03 : 의자왕 */
function sq21Grant(){const Q=sq21();if(Q.got)return;const it=mkWpn(RECIPE.find(r=>r.id==='w_harp'),4);Object.assign(it,{name:SQ21W,pic:Q25A+'harp4_ic.png?v=1',sq21:1});S.items.push(it);Object.assign(Q,{got:1,itemId:it.id,st:'REWARD_ACQUIRED'});save()}
async function sq21b(){const Q=sq21();e4Cut();T2.goal=null;CUT.arrow=null;await imgReady(UNIQ.seokju.ws,3000);sq21Npc(0);Q.st='SCENE3';save();await sq21Go();
 cutFace('sj21',2);await wait(900);cutEmo('sj21','dots',1500);await wait(1400);
 await epSay(SJ21('… 고맙다.'));
 await cutWalk('sj21',T2.x+.035,T2.y-.01,{spd:.08,direct:true});cutAnim('sj21','idle',{ms:220});try{SFX.play('open')}catch(e){}await wait(500);
 sq21Grant();await sqCommit(sv=>sv.sq&&sv.sq.SQ_021&&sv.sq.SQ_021.got);
 await epSay(I4('이렇게까지 고마워할 일인가….'));await sq21c()}
async function sq21c(){const Q=sq21(),it=S.items.find(x=>x.id===Q.itemId);if(!CUT.on)e4Cut();await cutFade(.85,500);
 await acqN(4,Q25A+'harp4.png?v=1','★★★★ '+SQ21W+' × 1','석주가 건넨 감사의 표시. 무기(하프)'+itTxt(it));
 await cutFade(1,600);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});CUT.arrow=null;await sqCommit(sv=>sv.sq&&sv.sq.SQ_021&&sv.sq.SQ_021.done);
 delete CUT.acts.sj21;epClear();T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}
 await sqDone('21',SQ21T,`<span>획득 보상</span><p><img src="${Q25A}harp4_ic.png?v=1" alt="">${SQ21W} ×1</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}
{const _h=t2H;t2H=P=>{const L=_h(P);const a=CUT.acts.sj21,Q=S.sq&&S.sq.SQ_021;if(a&&!CUT.on&&P===T2P[T2.pan]&&a.pan===T2.pan&&Q&&Q.st==='TALK2')return L.concat([{id:'sq21sj',n:'석주 · 대화',r:[a.x-.03,a.y-.1,a.x+.03,a.y],door:[a.x,a.y+.03]}]);return L}}
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='sq21sj'&&sqFree()&&!SQ.busy){const Q=sq21();if(Q&&Q.st==='TALK2'){sqRun(sq21b);return true}}return _i(o)}}

/* ================= #22 대머리 괴담 모임 (가제) ================= */
/* EP.06 클리어 기록: S.ep6.done · S.ep6.doneDay (EP.05와 같은 방식). EP.06이 아직 없으면 열리지 않음 */
const ep6Day=()=>S.ep6&&S.ep6.done&&S.ep6.doneDay!=null?S.ep6.doneDay:null;
const sq22Open=()=>{const d=ep6Day();return d!=null&&S.day>d};
const BA=t=>({n:'대머리 A',f:SF(0),t}),BB=t=>({n:'대머리 B',f:'assets/sq/baldB_f0.png?v=1',t}),BC=t=>({n:'대머리 C',f:SF(2),t}),BALL=t=>({n:'대머리들',f:SF(1),t});
const SQ22G=[['ga','suit',.44,.62],['gb','baldB',.56,.62],['gc','baldC',.5,.70],['g1','baldD',.38,.69],['g2','suit',.62,.69],['g3','baldC',.41,.77],['g4','baldD',.59,.77],['g5','baldB',.5,.56]];
function sq22Grant(){const Q=sq22();if(Q.got)return;const it=sqArm('robe',SQ22A,Q25A+'dress4_ic.png?v=1',3);S.items.push(it);Object.assign(Q,{got:1,itemId:it.id,st:'REWARD_ACQUIRED'});save()}
async function sq22a(){const Q=sq22();Q.st='STARTED';save();epClear();cutStart();CUT.meM=heroM();
 if(T2.pan!=='rest')await cutGo('rest',.5,.89,0);else{T2.x=.5;T2.y=.89;T2.face=0}
 for(const [id,k,x,y] of SQ22G){const a=cutAct(id,k,x,y,y<.65?'back':'idle',{free:1});a.flip=x>.5?1:0}
 const turn=on=>{for(const [id,,x,y] of SQ22G){const a=CUT.acts[id];if(!a)continue;if(on){a.anim='idle';a.flip=0}else{a.anim=y<.65?'back':'idle';a.flip=x>.5?1:0}a.t0=performance.now()}};
 sqBgm('ep0silly');await cutCam(.5,.68,700);await wait(500);
 /* SCENE 01 : 모임 */
 cutAnim('ga','point',{once:true});cutEmo('ga','ex',900);await epSay(BA('모임! 모임!'));
 cutAnim('gb','nod',{once:true});cutEmo('gb','ex',900);await epSay(BB('모임!!!!'));
 await epSay(M4('뭐가?'));
 turn(1);try{SFX.play('event')}catch(e){}await wait(700);for(const [id] of SQ22G)cutEmo(id,'dots',1300);await wait(1100);
 await epSay(BALL('모이라는건데 아.. 님아..'));cutEmo('me','sweat',1500);await epSay(I4('아니, 내가 잘못한 건가?'));
 /* 고개를 절레절레 흔들며 다시 모임 */
 for(let i=0;i<4;i++){for(const [id] of SQ22G){const a=CUT.acts[id];if(a)a.flip=i%2?0:1}await wait(260)}turn(0);await wait(500);
 /* SCENE 02 : 무서운 이야기 — 이야기를 들을 때마다 점점 떨어요 */
 Q.st='STORY';save();sqBgm('');await sqDark(.35,900);
 cutAnim('ga','point',{once:true});await epSay(BA('님아.. 무서운 얘기 고고..'),BA('저부터함..'),BA('어제. 비올때 메론소다 들고 맨발로 걸어다니는 남자 봄…'));
 for(const [id] of SQ22G){const a=CUT.acts[id];if(a)a.shake=.5}try{SFX.play('ep0tick')}catch(e){}await wait(900);
 cutAnim('gb','point',{once:true});await epSay(BB('님아.. 저는 스탠바이미를 펫이라고 들고다니는여자 봄..'));
 for(const [id] of SQ22G){const a=CUT.acts[id];if(a)a.shake=1;cutEmo(id,'sweat',2000)}await sqDark(.5,600);await wait(900);
 cutAnim('gc','point',{once:true});await epSay(BC('님아.. 저는 똑같은여자한테 58번 구애하는 남자 봄…'));
 for(const [id] of SQ22G){const a=CUT.acts[id];if(a)a.shake=1.6}sqBgm('');await wait(1800);
 for(const [id] of SQ22G)cutEmo(id,'ex',1500);try{SFX.play('event')}catch(e){}cutShake(400);await wait(900);
 await sqDark(0,300);cutShake(500);try{SFX.play('shout')}catch(e){}await epSay(BALL('대끼야아악!!!!!!!!!!'));
 /* 비명을 지르며 식당 밖으로 (#07과 같은 단체 도주) */
 Q.st='ESCAPE';save();try{SFX.play('brk')}catch(e){}const ex=T2P.rest.exit,runs=[];
 SQ22G.forEach(([id],i)=>{const a=CUT.acts[id];if(!a)return;a.shake=0;runs.push((async()=>{await wait(i*90);await cutWalk(id,ex[0]+(Math.random()-.5)*.05,ex[1]+.02,{spd:.55});delete CUT.acts[id]})())});
 (async()=>{for(let i=0;i<10;i++){try{SFX.play('step')}catch(e){}await wait(150)}try{SFX.play('brk')}catch(e){}})();
 await Promise.all(runs);await wait(900);
 cutFace('me',2);await epSay(I4('…전부 아는 사람들 같은데.'));await wait(600);
 /* SCENE 03 : 또 떨어뜨렸다 */
 Q.st='ARMOR_DROPPED';save();await sq22b(true)}
async function sq22b(live){const Q=sq22();if(!live){epClear();cutStart();CUT.meM=heroM();if(T2.pan!=='rest')await cutGo('rest',.5,.84,0)}sqBgm('');
 const px=.5,py=.66;cutAct('dr22','dr22',px,py,'idle',{free:1});cutEmo('dr22','e:shine',1400);try{SFX.play('drop')}catch(e){}await wait(900);
 await cutWalk('me',px,py+.03,{spd:.18});cutFace('me',0);await wait(400);delete CUT.acts.dr22;try{SFX.play('open')}catch(e){}
 sq22Grant();await sqCommit(sv=>sv.sq&&sv.sq.SQ_022&&sv.sq.SQ_022.got);await sq22c()}
async function sq22c(){const Q=sq22(),it=S.items.find(x=>x.id===Q.itemId);if(!CUT.on){epClear();cutStart()}await cutFade(.85,500);
 await acqN(4,Q25A+'dress4.png?v=1','★★★★ '+SQ22A+' × 1','대머리들이 떨어뜨리고 간 방어구. 방어구(로브)'+itTxt(it));
 await cutFade(1,600);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_022&&sv.sq.SQ_022.done);
 epClear();T2.camX=T2.camY=null;cutEnd();sqBgm(undefined);try{render()}catch(e){}
 await sqDone('22',SQ22T,`<span>획득 보상</span><p><img src="${Q25A}dress4_ic.png?v=1" alt="">${SQ22A} ×1</p>`);toast('자동 저장 완료 ✔');await cutFade(0,600)}
EPA.dr22={im:Q25A+'dress4_ic.png?v=1',cw:296,ch:300,ref:900,foot:4,F:{idle:[0]}};
EPA.pin24={im:Q25A+'pin3_ic.png?v=1',cw:300,ch:199,ref:900,foot:4,F:{idle:[0]}};

/* ================= #23 세금의 행방 ================= */
const taxN=()=>(S.mtax&&S.mtax.cnt)|0;
const SQ23P=[.66,.64];
function sq23Npc(){const p=cutSnap(T2P.ghq2,SQ23P[0],SQ23P[1]);const a=cutAct('mm23','mm23',p[0],p[1],'stand',{free:1,ms:300});a.flip=0;return a}
async function sq23a(){const Q=sq23();Q.st='STARTED';save();e4Cut();T2.goal=null;await imgReady(EPA.mm23.im,3000);
 const a=sq23Npc();cutAnim('mm23','read',{ms:400});sqBgm('ep0calm');
 /* SCENE 01 : 세금은 어디로 */
 await epSay(I4('그러고 보니 저 많은 메타몽들은 도대체 어디서 데려오는 거지?'));
 const q=cutSnap(T2P.ghq2,a.x-.08,a.y+.03);await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',1);await cutCam(a.x-.04,a.y-.02,600);
 cutAnim('mm23','wave',{ms:300});cutEmo('mm23','e:shine',1200);await epSay(MM23('반갑대머리! 메타몽 관리 담당임.',1));
 cutAnim('mm23','stand');a.flip=0;await epSay(M4('궁금한 게 있는데요. 저희가 내는 세금은 정확히 어디에 쓰이는 건가요?'));
 cutAnim('mm23','proud');await epSay(MM23('메타몽값임.',3));
 await epSay(M4('그건 아는데요…'));
 /* SCENE 02 : 철저한 관리 */
 Q.st='MANAGEMENT';save();cutAnim('mm23','show',{ms:300});await epSay(MM23('메타몽 수급 담당 대머리 월급, 메타몽 밥 포핀값 등으로 쓰이고 있음.',0));
 cutAnim('mm23','glass');cutEmo('mm23','e:shine',1300);await epSay(MM23('본인이 아주 철저하게 관리하고 있음.',4));
 cutAnim('mm23','smirk');await epSay(MM23('전임자는 횡령했다가 마스터한테 인페르노 맞고 죽었음.',5));
 cutEmo('me','sweat',1600);await epSay(I4('여기는 횡령하면 징계가 아니라 사형이구나….'));await wait(500);
 await epSay(M4('그런데 메타몽은 대체 어디서 수급하는 건가요?'));
 cutAnim('mm23','smug');await epSay(MM23('홍련섬 포켓몬저택 지하나 한자랑네 뒷마당임.',5));
 cutEmo('me','e:q',1500);await epSay(M4('……?'));await epSay(I4('이 동네 지하철은 대체 어디까지 연결되어 있는 거야?'));
 /* SCENE 03 : 지식의 빈곤 */
 Q.st='POVERTY';save();await epSay(M4('아니, 거길 어떻게 가는데요?'));
 cutAnim('mm23','huh');cutEmo('mm23','e:q',1200);await wait(700);cutAnim('mm23','snicker');await epSay(MM23('님 그것도 모름? 에바에바.',2));
 await epSay(I4('모르는 게 정상 아니야…?'));
 cutAnim('mm23','pity');await epSay(MM23('지식 수준이 가난하니 세금이라도 열심히 내셈.',7));
 cutAnim('mm23','coin');await wait(600);cutAnim('mm23','give');try{SFX.play('coin')}catch(e){}await wait(500);
 {const Q2=sq23();if(!Q2.got){S.gold=(S.gold||0)+500;Object.assign(Q2,{got:1,gold:500,st:'REWARD_ACQUIRED'})}}await sqCommit(sv=>sv.sq&&sv.sq.SQ_023&&sv.sq.SQ_023.got);try{rTop()}catch(e){}
 await sqPop('500골드를 적선받았다!','+500 G · 자동 저장 완료','#ffd84a');cutAnim('mm23','stand');
 await sq23c(true)}
async function sq23c(live){const Q=sq23();if(!live){e4Cut();sq23Npc()}
 cutEmo('me','sweat',1600);await epSay(I4('내가 낸 세금으로 나한테 적선하는 건가…?'));await wait(400);
 await cutFade(1,700);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_023&&sv.sq.SQ_023.done);
 epClear();T2.camX=T2.camY=null;cutEnd();sqBgm(undefined);try{render()}catch(e){}
 await sqDone('23',SQ23T,'<span>획득 보상</span><p>💰 500 GOLD</p>');toast('자동 저장 완료 ✔');await cutFade(0,600)}
/* 상시 배치 + 말 걸기 */
{const _h=t2H;t2H=P=>{const L=_h(P);const a=CUT.acts.mm23,Q=S.sq&&S.sq.SQ_023;if(a&&!CUT.on&&P===T2P.ghq2&&T2.pan==='ghq2'&&Q&&Q.done)return L.concat([{id:'sq23mm',n:'메타몽 관리 담당 대머리 · 대화',r:[a.x-.03,a.y-.12,a.x+.03,a.y],door:[a.x-.05,a.y+.02]}]);return L}}
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='sq23mm'){dlgShow([MM23(pick(['반갑대머리! 메타몽 관리 담당임.','본인이 아주 철저하게 관리하고 있음.','지식 수준이 가난하니 세금이라도 열심히 내셈.']),pick([0,1,4,5]))]);return true}return _i(o)}}

/* ================= #24 투명자전거 어떻게 하는건데 ================= */
function sq24Grant(){const Q=sq24();if(Q.got)return;const it=sqArm('helm',SQ24A,Q25A+'pin3_ic.png?v=1',2);S.items.push(it);Object.assign(Q,{got:1,itemId:it.id,st:'REWARD_ACQUIRED'});save()}
async function sq24a(){const Q=sq24();SQ2X.run24=1;Q.st='STARTED';Q.day=S.day;save();e4Cut();T2.goal=null;await imgReady(EPA.bike24.im,3000);sqBgm('ep0silly');
 /* SCENE 01 : 저 멀리서 투명자전거 (보이지 않는 자전거, 페달 밟는 자세만) */
 const P=T2P.plaza,L=T2.x>.5,s0=cutSnap(P,L?T2.x-.36:T2.x+.36,T2.y-.06),stop=cutSnap(P,L?T2.x-.07:T2.x+.07,T2.y);
 cutAct('bk24','bike24',s0[0],s0[1],'run',{ms:90});cutFace('me',L?3:1);await cutCam((s0[0]+T2.x)/2,T2.y-.03,700);
 const rd=(async()=>{for(let i=0;i<14;i++){try{SFX.play('step')}catch(e){}await wait(130)}})();
 await cutWalk('bk24',stop[0],stop[1],{spd:.22});rd;cutAnim('bk24','stand',{ms:300});CUT.acts.bk24.flip=L?0:1;
 cutEmo('me','e:q',1400);await epSay(M4('…저게 뭐야?'));await wait(400);
 cutAnim('bk24','laugh');cutEmo('bk24','ex',1100);await epSay(BK24('님아 이거 못탐?!!!!!!',2));
 cutEmo('me','sweat',1500);await epSay(I4('아니, 뭘 타라는 건데.'));
 /* SCENE 02 : 님 가여움 */
 Q.st='PITY';save();cutAnim('bk24','pity');await epSay(BK24('투명자전거도 못 타다니 님 가여움..',3));
 cutAnim('bk24','smirk');await wait(600);cutAnim('bk24','suk');await epSay(BK24('슥슥슥슥슥',4));
 const out=cutSnap(P,L?T2.x+.4:T2.x-.4,T2.y+.04);cutAnim('bk24','run',{ms:80});
 (async()=>{for(let i=0;i<12;i++){try{SFX.play('step')}catch(e){}await wait(120)}})();
 await cutWalk('bk24',out[0],out[1],{spd:.3});for(let i=1;i<=8;i++){const b=CUT.acts.bk24;if(b)b.alpha=1-i/8;await wait(45)}
 const dropAt=[stop[0],stop[1]];delete CUT.acts.bk24;await cutCam(T2.x,T2.y-.02,500);
 cutEmo('me','sweat',1600);await epSay(I4('효과음까지 직접 내는 거야…?'));await wait(500);
 /* SCENE 03 : 또 떨어뜨렸다 */
 Object.assign(Q,{st:'ARMOR_DROPPED',dx:dropAt[0],dy:dropAt[1]});save();await sq24b(true)}
async function sq24b(live){const Q=sq24();if(!live){e4Cut();T2.goal=null}const px=Q.dx||T2.x+.07,py=Q.dy||T2.y;
 cutAct('pn24','pin24',px,py,'idle',{free:1});cutEmo('pn24','e:shine',1400);try{SFX.play('drop')}catch(e){}await wait(900);
 const q=cutSnap(T2P.plaza,px,py+.03);await cutWalk('me',q[0],q[1],{spd:.18});cutFace('me',0);await wait(400);delete CUT.acts.pn24;try{SFX.play('open')}catch(e){}
 sq24Grant();await sqCommit(sv=>sv.sq&&sv.sq.SQ_024&&sv.sq.SQ_024.got);await sq24c()}
async function sq24c(){const Q=sq24(),it=S.items.find(x=>x.id===Q.itemId);if(!CUT.on)e4Cut();await cutFade(.85,500);
 await acqN(3,Q25A+'pin3.png?v=1','★★★ '+SQ24A+' × 1','투명자전거 대머리가 떨어뜨리고 간 방어구. 방어구(모자)'+itTxt(it));
 await cutFade(1,600);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_024&&sv.sq.SQ_024.done);
 epClear();T2.camX=T2.camY=null;cutEnd();sqBgm(undefined);SQ2X.run24=0;try{render()}catch(e){}
 await sqDone('24',SQ24T,`<span>획득 보상</span><p><img src="${Q25A}pin3_ic.png?v=1" alt="">${SQ24A} ×1</p>`);toast('자동 저장 완료 ✔');await cutFade(0,600)}

/* ================= #25 지하철의 비밀 ================= */
/* 던전 입장 기록: S.dunV = {종류:1}. 층은 따로 세지 않음. 작업 중인 머쉬 던전(테스트 전용)은 빼요 */
function dunKey(){if(!D||!D.floor)return null;if(D.th)return D.th==='mushw'?null:D.th;if(D.cafe)return'cafe';if(D.mart)return'mart';if(D.novice)return'novice';if(D.raid||D.ep4||D.octoRaid)return null;return'cave'}
function dunSeed(){if(S.dunV&&S.dunV._s)return;const V=S.dunV=S.dunV||{};
 /* 예전 기록도 인정: 완주 기록 · 그 던전을 지나야 끝나는 메인·서브 퀘스트 */
 const c=(k,ok)=>{if(ok)V[k]=1};c('mart',S.martClear||(S.ep1&&S.ep1.done));c('cafe',S.cafeClear||(S.sq&&S.sq.SQ_003&&S.sq.SQ_003.st==='COMPLETED'));c('fox',S.foxClear||(S.sq&&S.sq.SQ_010&&S.sq.SQ_010.done));
 c('ice',S.iceClear||(S.ep5&&S.ep5.done));c('book',S.bookClear||(S.ep3&&S.ep3.done));c('castle',S.castleClear||(S.ep4&&S.ep4.done));c('clinic',S.clinicClear||(S.ep2&&S.ep2.done));c('novice',S.novClear);c('cave',(S.best|0)>0);
 V._s=1;save()}
const dunN=()=>Object.keys(S.dunV||{}).filter(k=>k[0]!=='_').length;
async function sq25a(){const Q=sq25();Q.st='STARTED';save();e4Cut();T2.goal=null;
 const d0=CUT.acts.docN||{x:.66,y:.45};const dp=cutSnap(T2P.camp,d0.x,d0.y);delete CUT.acts.docN;const a=cutAct('doc25','doc',dp[0],dp[1],'idle');
 const q=cutSnap(T2P.camp,a.x-.07,a.y+.03);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',1);a.flip=1;await cutCam(a.x-.03,a.y-.02,600);sqBgm('ep0calm');
 /* SCENE 01 : 이상한 지하철 */
 await epSay(M4('그러고 보니 여기 지하철, 좀 이상하지 않아요?'));await epSay(DO('뭐가 이상함?'));
 await epSay(M4('지하철을 탔는데 얼음으로 만들어진 궁전이 나오질 않나, 여우신이 사는 숲이 나오질 않나…'),M4('심지어 책 속 세계에도 들어갈 수 있고.'),M4('여긴 분명 서울이잖아요?'),M4('대체 지하철이 어떻게 그런 곳까지 연결되어 있는 거예요?'));
 cutEmo('doc25','sweat',2200);sqBgm('');await wait(900);await epSay(DO('어..'),DO('그게말임..'));
 for(let i=0;i<4;i++){a.flip=i%2?1:0;await wait(380)}a.flip=0;cutEmo('doc25','sweat',1800);await wait(800);
 /* SCENE 02 : 축구 보러 고고 */
 Q.st='TOPIC_CHANGE';save();a.flip=1;sqBgm('ep0silly');await epSay(DO('어.. 그게 중요한 게 아님..'),DO('님 축구 좋아함?'));
 cutEmo('me','e:q',1300);await epSay(M4('…갑자기요?'));
 await epSay(DO('축구 경기나 보러 가셈.'),DO('미르스타디움이라고 있음. 위치 알려주겠음.'));
 try{SFX.play('ep0ping')}catch(e){}epWatchFx('shake');await epW('님앙! 신규 던전 정보 입수했음!');epWatchFx(null);
 {const Q2=sq25();if(!Q2.mir){Q2.mir=1;Q2.mirDay=S.day;Q2.st='DUNGEON_UNLOCKED'}}await sqCommit(sv=>sv.sq&&sv.sq.SQ_025&&sv.sq.SQ_025.mir);
 await sqDark(.9,500);await sqItemAcq({top:'NEW DUNGEON UNLOCKED',title:'신규 던전 미르스타디움이 해금되었습니다!',img:'assets/mir/cover.jpg?v=1',name:'미르스타디움',desc:'총 6층 · 지하철 → 던전 선택에서 입장',saved:1});await sqDark(0,400);
 await epSay(M4('아니, 지하철 얘기하고 있었잖아요.'));await epSay(I4('누가 봐도 의도적으로 말을 돌리고 있다.'));
 await sq25b(true)}
/* SCENE 03 : 지하철의 비밀 (해금 뒤 끊겼으면 여기부터) */
async function sq25b(live){const Q=sq25();if(!live){e4Cut();const d0={x:.66,y:.45},dp=cutSnap(T2P.camp,d0.x,d0.y);delete CUT.acts.docN;cutAct('doc25','doc',dp[0],dp[1],'idle').flip=1;const q=cutSnap(T2P.camp,dp[0]-.07,dp[1]+.03);T2.x=q[0];T2.y=q[1];cutFace('me',1)}
 const a=CUT.acts.doc25;Q.st='PUSHED';save();cutAnim('doc25',EPA[a.k].F.up?'up':'idle',{ms:140});await epSay(DO('경기보러 고고!'));cutAnim('doc25','idle');
 /* 등을 떠밀어 출구 쪽으로 */
 const ex=T2P.camp.exit;cutEmo('me','ex',1100);await epSay(M4('아니, 잠깐만요!'));
 const pushTo=[ex[0],ex[1]-.02];await Promise.all([cutWalk('me',pushTo[0],pushTo[1],{spd:.14}),(async()=>{await wait(250);await cutWalk('doc25',pushTo[0]+.02,pushTo[1]-.08,{spd:.13})})()]);
 await cutTween(450,e=>{T2.y=pushTo[1]+e*.08});CUT.hideMe=1;try{SFX.play('door')}catch(e){}
 /* 주인공이 사라진 뒤: 카메라가 의사맨에게 */
 sqBgm('');await wait(600);const b=CUT.acts.doc25;b.flip=0;await wait(700);b.flip=1;await wait(500);b.flip=0;await cutCam(b.x,b.y-.03,800);
 cutEmo('doc25','sweat',2600);await wait(900);await epSay({n:'의사맨 (독백)',f:docF(),t:'대머리들이 지하철 불법연장중인거 말할순없음..',k:'in'});
 await wait(1600);await cutFade(1,1400);
 Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_025&&sv.sq.SQ_025.done);
 const q=cutSnap(T2P.camp,ex[0],ex[1]-.06);T2.x=q[0];T2.y=q[1];T2.face=0;CUT.hideMe=0;epClear();T2.camX=T2.camY=null;cutEnd();sqBgm(undefined);try{render()}catch(e){}
 await sqDone('25',SQ25T,'<span>획득 보상</span><p>⚽ 신규 던전 미르스타디움</p>');toast('자동 저장 완료 ✔');await cutFade(0,700)}
/* 의사맨에게 말 걸기: 기존 의사맨 이야기(#02 등)가 남아 있으면 그쪽 먼저 */
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='sqdoc'&&T2.pan==='camp'&&sqFree()&&!SQ.busy){const Q=sq25(),Q2=S.sq&&S.sq.SQ_002;
 const other=Q2&&['AVAILABLE','GIVE_WAND'].includes(Q2.st);if(!other&&Q&&!Q.done&&Q.st==='AVAILABLE'){sqRun(sq25a);return true}}return _i(o)}}

/* ================= 개방 · 발동 · 이어하기 ================= */
function sq2xPoll(){try{if(typeof S==='undefined'||!S||!S.roster||typeof T2==='undefined')return;S.sq=S.sq||{};
 const pan=SCREEN==='village'&&!D?T2.pan:null;
 /* 던전 입장 기록 */
 if(SCREEN==='dungeon'&&D){const k=dunKey();S.dunV=S.dunV||{};if(k&&!S.dunV[k]){S.dunV[k]=1;save()}}
 dunSeed();
 /* 장소 들어옴 */
 if(pan!==SQ2X.pan){if(SQ2X.pan)for(const k in SQ2X.enter)if(k!==pan)delete SQ2X.enter[k];if(pan){SQ2X.enter[pan]=performance.now()}SQ2X.pan=pan}
 /* 들어온 뒤 다른 장면이 먼저 돌면 이번 입장은 써 버린 것으로 (같은 입장에 장면 두 개가 이어지지 않게) */
 if(pan&&(CUT.on||SQ.busy))delete SQ2X.enter[pan];
 /* 광장에서 다른 퀘스트 장면이 돌면 그날은 #24를 미룸 */
 if(pan==='plaza'&&(CUT.on||SQ.busy)&&!SQ2X.run24){const Q=S.sq.SQ_024;if(!Q||!Q.done){if(S.sq24blk!==S.day){S.sq24blk=S.day;save()}}}
 /* 개방 */
 if(!S.sq.SQ_021&&sjM()){S.sq.SQ_021={st:'AVAILABLE',openDay:S.day};save()}
 if(!S.sq.SQ_022&&sq22Open()){S.sq.SQ_022={st:'AVAILABLE',openDay:S.day};save()}
 if(!S.sq.SQ_023&&taxN()>=2){S.sq.SQ_023={st:'AVAILABLE',openDay:S.day};save()}
 if(!S.sq.SQ_024&&S.day>=10){S.sq.SQ_024={st:'AVAILABLE',openDay:S.day};save()}
 if(!S.sq.SQ_025&&dunN()>=6){S.sq.SQ_025={st:'AVAILABLE',openDay:S.day};save()}
 const Q1=S.sq.SQ_021,Q2=S.sq.SQ_022,Q3=S.sq.SQ_023,Q4=S.sq.SQ_024,Q5=S.sq.SQ_025;
 /* 장면 도중 끊긴 경우: 보상 전이면 처음부터, 보상 뒤면 획득 창부터 (다시 주지 않음) */
 if(!CUT.on&&!SQ.busy){
  if(Q1&&Q1.st==='SCENE1'){Q1.st='AVAILABLE';save()}if(Q1&&Q1.st==='SCENE3'&&!Q1.got){Q1.st='TALK2';save();sq21Obj()}
  if(Q2&&!Q2.got&&['STARTED','STORY','ESCAPE'].includes(Q2.st)){Q2.st='AVAILABLE';save()}
  if(Q3&&!Q3.got&&['STARTED','MANAGEMENT','POVERTY'].includes(Q3.st)){Q3.st='AVAILABLE';save()}
  if(Q4&&!Q4.got&&['STARTED','PITY'].includes(Q4.st)){Q4.st='AVAILABLE';save()}
  if(Q5&&!Q5.mir&&['STARTED','TOPIC_CHANGE'].includes(Q5.st)){Q5.st='AVAILABLE';save()}}
 /* #21 편성 검사는 마을·던전 어디서든 */
 if(Q1&&Q1.st==='PARTY')sq21Ck();
 {const O=sqActObj();if(O&&(O===Q1)&&O.arw&&!epCur()&&!CUT.on&&!CUT.arrow)CUT.arrow=O.arw}
 /* NPC: 광장 석주(목표 단계) · 2층 메타몽 관리 담당 대머리(완료 뒤 상시) */
 if(!CUT.on){const show=pan==='plaza'&&Q1&&Q1.st==='TALK2'&&sqFreeB();if(show&&!CUT.acts.sj21)sq21Npc(1);else if(!show&&CUT.acts.sj21&&!SQ.busy)delete CUT.acts.sj21;
  const sm=pan==='ghq2'&&Q3&&Q3.done&&sqFreeB();if(sm&&!CUT.acts.mm23)sq23Npc();else if(!sm&&CUT.acts.mm23&&!SQ.busy)delete CUT.acts.mm23}
 if(!pan||!sqFree()||!sqVil()||SQ.busy)return;
 if(Q1&&Q1.got&&!Q1.done)return sqRun(sq21c);
 if(Q2&&Q2.got&&!Q2.done)return sqRun(sq22c);if(Q2&&Q2.st==='ARMOR_DROPPED'&&!Q2.got&&pan==='rest')return sqRun(()=>sq22b(false));
 if(Q3&&Q3.got&&!Q3.done&&pan==='ghq2')return sqRun(()=>sq23c(false));
 if(Q4&&Q4.got&&!Q4.done)return sqRun(sq24c);if(Q4&&Q4.st==='ARMOR_DROPPED'&&!Q4.got&&pan==='plaza')return sqRun(()=>sq24b(false));
 if(Q5&&Q5.mir&&!Q5.done&&pan==='camp')return sqRun(()=>sq25b(false));
 /* 입장 시 자동 시작 */
 const E=SQ2X.enter;
 if(E.plaza&&pan==='plaza'&&Q1&&Q1.st==='AVAILABLE'){sq2xUse('plaza');return sqRun(sq21a)}
 if(E.rest&&pan==='rest'&&Q2&&Q2.st==='AVAILABLE'&&S.sq.SQ_007&&S.sq.SQ_007.st==='COMPLETED'){sq2xUse('rest');return sqRun(sq22a)}
 if(E.ghq2&&pan==='ghq2'&&Q3&&Q3.st==='AVAILABLE'){sq2xUse('ghq2');return sqRun(sq23a)}
 /* #24: 들어오고 잠깐 기다려 다른 광장 장면이 먼저 돌 기회를 줌. 그날 다른 장면이 있었으면 다음 날로 */
 if(E.plaza&&pan==='plaza'&&Q4&&Q4.st==='AVAILABLE'&&S.day>=10&&performance.now()-E.plaza>1500){sq2xUse('plaza');if(S.sq24blk===S.day)return;
  const o1=Q1&&Q1.st==='AVAILABLE';if(o1)return;return sqRun(sq24a)}
 }catch(e){console.error('sq2xPoll',e)}}
setInterval(sq2xPoll,300);

/* ---------- 퀘스트 창 ---------- */
QLOG.push(
 {id:'SQ_021',no:'21',t:SQ21T,ic:UNIQ.seokju.face,im:Q25A+'harp4.png?v=1',fit:1,d:'마을광장에서 서성이던 석주에게 헌팅이라도 하려는 거냐고 묻자, 석주는 아무 대답 없이 도망쳤다. 석주를 파티장으로 두고 여성 캐릭터 세 명과 파티를 꾸려 주자, 석주는 짧게 고맙다며 무기를 건넸다.',r:()=>['★4 '+SQ21W]},
 {id:'SQ_022',no:'22',t:SQ22T,ic:SF(0),im:Q25A+'dress4.png?v=1',fit:1,d:'춘식이식당에 대머리들이 또 모여 무서운 이야기를 나눴다. 기묘한 사람들 이야기를 하나씩 할 때마다 점점 겁에 질리더니, 결국 비명을 지르며 식당 밖으로 도망쳤다. 자리에는 방어구 하나가 떨어져 있었다.',r:()=>['★4 '+SQ22A]},
 {id:'SQ_023',no:'23',t:SQ23T,ic:Q25A+'mm23_f0.png?v=1',im:Q25A+'mm23_f1.png?v=1',fit:1,d:'길드 2층 사무실의 메타몽 관리 담당 대머리에게 세금이 어디에 쓰이는지, 메타몽은 어디서 데려오는지 물었다. 대답을 들을수록 궁금한 것만 늘었고, 끝내 지식 수준을 지적당하며 500골드를 적선받았다.',r:()=>['500 골드']},
 {id:'SQ_024',no:'24',t:SQ24T,ic:Q25A+'bike24_f0.png?v=1',im:Q25A+'pin3.png?v=1',fit:1,d:'마을광장에서 보이지 않는 자전거를 타는 대머리를 만났다. 대머리는 투명자전거도 못 타냐며 비웃고, 직접 입으로 소리를 내며 광장을 떠났다. 끝내 타는 방법은 알아내지 못했다.',r:()=>['★3 '+SQ24A]},
 {id:'SQ_025',no:'25',t:SQ25T,ic:'assets/u/doctor_face.png?v=1',im:'assets/mir/cover.jpg?v=1',fit:1,d:'서울의 지하철이 얼음 궁전과 여우신의 숲까지 이어져 있다는 게 이상해 의사맨에게 물었다. 의사맨은 갑자기 축구 이야기로 말을 돌리며 미르스타디움의 위치를 알려 주었다.',r:()=>['신규 던전 미르스타디움']});
Object.assign(QLH,{SQ_021:[['ep1'],'5성 용병 석주를 만난 뒤 마을광장에 들러 보세요'],SQ_022:[['ep1'],'메인 EP.06을 마친 다음 날 춘식이식당에 들러 보세요'],SQ_023:[['ep1'],'세금을 두 번 이상 낸 뒤 길드 2층 사무실에 들러 보세요'],SQ_024:[['ep1'],'10일 차가 지나면 마을광장을 걸어 보세요'],SQ_025:[['ep1'],'여러 던전을 다녀온 뒤 수용소의 의사맨에게 말을 걸어 보세요']});
