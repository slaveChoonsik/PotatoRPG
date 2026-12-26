/* ===================== SUB QUEST #34 「낯선대머리」 (마을 광장) =====================
   - 개방: 10일 차 이상(다른 퀘스트 완료 여부 무관).
   - 시작: 개방 뒤 광장에 들어와 잠깐(2초) 동안 다른 장면이 없으면 광장에 낯선 대머리(! 표시)가 나타남 → 직접 말 걸면 시작.
     그날 광장에서 다른 퀘스트 장면이 돌았으면(S.sq34blk=S.day) 그날은 나오지 않고 다음 날 다시. 최초 1회.
   - 그림: 2026-12-27 사용자 대머리 그림(tools/sq34cut.py) — 전신 assets/sq/sq34/bald.webp(240×200 칸 16개)·얼굴 f0~7.
   - 퀴즈 한 문제(정답 ④). 정답이면 1,000골드, 오답이면 보상 없음. 재도전 없음.
   - S.sq.SQ_034 = {st, ans(1~4), ok, gold, done}. 고른 답은 바로 저장 → 도중에 꺼지면 SCENE 03부터(골드 중복 없음). 답 전에 꺼지면 처음부터. */
const sq34=()=>sqQ('SQ_034'),SQ34T='낯선대머리',SQ34DAY=10,SQ34G=1000,S34A='assets/sq/sq34/';SQIDS.push('SQ_034');
const sq34St=st=>sqSet('SQ_034',{st});
const SB34=(t,i=0)=>({n:'낯선 대머리',f:S34A+'f'+i+'.png?v=1',t});
/* 칸: 0 노래 · 1 손가락 위로 · 2 가리키며 설명 · 3 으쓱(반짝) · 4 놀라며 가리킴 · 5 설명 · 6 두 팔 벌림 · 7 으쓱 가리킴
       8 신남 · 9 윙크 설명 · 10 시큰둥(한숨) · 11 손 흔들기 · 12~15 오른쪽 걷기
   얼굴: 0 씨익 · 1 웃음(눈 감음) · 2 씨익(입 벌림) · 3 놀람 · 4 활짝 · 5 반쯤 뜬 눈 · 6 시큰둥 · 7 흐뭇 */
EPA.sb34={im:S34A+'bald.webp?v=1',cw:240,ch:200,ref:172,foot:6,runR:1,F:{idle:[3,3,3,6],stand:[3],sing:[0],up:[1],point:[2],smug:[3],shock:[4],talk:[5],open:[6],quiz:[7],joy:[8],wink:[9],bored:[10],wave:[11],run:[12,13,14,15],fw:[12,13,14,15],bw:[12,13,14,15]}};
WALKERS.sb34=1;
const sq34P=()=>cutSnap(T2P.plaza,.52,.70);
function sq34Npc(){const p=sq34P();return cutAct('sb34','sb34',p[0],p[1],'idle',{ms:700,free:1,mark:1})}
async function sq34Go(){const a=CUT.acts.sb34,q=cutSnap(T2P.plaza,a.x-.07,a.y+.01);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',1);cutAnim('sb34','idle',{flip:1});await cutCam(a.x-.035,a.y,600)}

/* ---------- SCENE 01 : 낯선 대머리 ---------- */
async function sq34a(){const Q=sq34();e4Cut();T2.goal=null;await imgReady(EPA.sb34.im,3000);sq34Npc().mark=0;sq34St('STARTED');await sq34Go();
 cutAnim('sb34','sing',{flip:1});try{SFX.play('buff')}catch(e){}
 await epSay(SB34('낯선 내가 나타나 모두 watching on me~',1));
 cutAnim('sb34','smug',{flip:1});await epSay(ME('……?'));
 cutAnim('sb34','up',{flip:1});await epSay(SB34('님. 퀴즈 고고.',2));
 await sqCard('SUB QUEST #34',SQ34T,'서브퀘스트 발생!');
 cutEmo('me','q',1400);await wait(700);await epSay(ME('갑자기요?'));
 await sq34b()}
/* ---------- SCENE 02 : 갑작스러운 퀴즈 ---------- */
const SQ34C=['집에 가고 싶음','머리카락 갖고 싶음','배고픔','퀴즈 그만하고 싶음'],SQ34OK=4;
function sq34Ask(){return new Promise(res=>{const d=cutOv('sq11c'),t0=performance.now();try{SFX.play('open')}catch(e){}
 d.innerHTML=`<div class="bx" role="dialog" aria-label="퀴즈"><p>제가 지금 가장 하고 싶은 말은?</p>${SQ34C.map((t,i)=>`<button data-c="${i+1}"><b>${i+1}</b><span>${t}</span></button>`).join('')}</div>`;
 const go=v=>{if(d._gone||performance.now()-t0<350)return;d._gone=1;removeEventListener('keydown',kd,true);try{SFX.play('event')}catch(e){}
  const Q=sq34();if(Q&&!Q.ans){Q.ans=+v;Q.ok=+v===SQ34OK?1:0;Q.st='ANSWERED';save()}d.classList.add('out');setTimeout(()=>{d.remove();res(+v)},220)};
 const kd=e=>{if(['1','2','3','4'].includes(e.key))go(+e.key);if(!['Tab','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation()}};addEventListener('keydown',kd,true);
 d.onclick=e=>{const b=e.target.closest('[data-c]');if(b)go(b.dataset.c)};if(window.SQ11AUTO)setTimeout(()=>go(window.SQ34PICK||SQ34OK),700)})}
async function sq34b(){sq34St('QUIZ');cutAnim('sb34','quiz',{flip:1});
 await epSay(SB34('제가 지금 가장 하고 싶은 말은?',0));
 await sq34Ask();await sqCommit(sv=>sv.sq&&sv.sq.SQ_034&&sv.sq.SQ_034.ans);
 await sq34r()}
/* 정답·오답 반응 + 정답이면 1,000골드(한 번만) */
async function sq34r(){const Q=sq34();
 if(Q.ok){if(!Q.gold){cutAnim('sb34','shock',{flip:1});cutEmo('sb34','ex',1000);await epSay(SB34('오 어떻게 알았음?',3));
   sq34Pay();await sqCommit(sv=>sv.sq&&sv.sq.SQ_034&&sv.sq.SQ_034.gold);try{SFX.play('coin')}catch(e){}try{render()}catch(e){}
   await sqPop(`+${numF(SQ34G)} G`,`퀴즈 정답! ${numF(SQ34G)}골드를 받았다!`,'#ffd84a')}}
 else{cutAnim('sb34','wink',{flip:1});await epSay(SB34('틀렸음. 정답은 퀴즈 그만하고 싶음임.',5))}
 await sq34c()}
function sq34Pay(){const Q=sq34();if(!Q||!Q.ok||Q.gold)return;S.gold=(S.gold|0)+SQ34G;Object.assign(Q,{gold:SQ34G,st:'GOLD_PAID'});save()}
/* ---------- SCENE 03 : 퀴즈 종료 ---------- */
async function sq34c(){sq34St('ENDING');
 cutAnim('sb34','bored',{flip:1});cutEmo('sb34','sigh',1400);await epSay(SB34('생각보다 재미없음.',6));
 cutEmo('me','dots',1400);await epSay(ME('…….'));
 cutAnim('sb34','wave',{flip:1});await epSay(SB34('그럼 수고하셈.',7));
 /* 유유히 광장 밖으로 */
 const a=CUT.acts.sb34;if(a){T2.camX=T2.camY=null;const ex=cutSnap(T2P.plaza,Math.min(.97,a.x+.22),a.y);await cutWalk('sb34',ex[0],ex[1],{spd:.09});
  for(let i=1;i<=10;i++){a.alpha=1-i/10;await wait(50)}delete CUT.acts.sb34}
 await sq34Fin()}
async function sq34Fin(){await cutFade(1,700);const Q=sq34();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_034&&sv.sq.SQ_034.done);epClear();CUT.mfx=[];T2.camX=T2.camY=null;delete CUT.acts.sb34;cutEnd();try{render()}catch(e){}
 await sqDone('34',SQ34T,Q.ok?`<span>획득 보상</span><p>💰 ${numF(SQ34G)}골드 (퀴즈 정답)</p>`:`<span>획득 보상</span><p>없음 (퀴즈 오답)</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ---------- 말 걸기 ---------- */
const sq34Here=Q=>!!Q&&Q.st==='AVAILABLE';
{const _h=t2H;t2H=P=>{const L=_h(P);const a=CUT.acts.sb34;if(a&&P===T2P[T2.pan]&&a.pan===T2.pan&&sq34Here(sq34()))return L.concat([{id:'sq34sb',n:'낯선 대머리 · 대화',r:[a.x-.03,a.y-.1,a.x+.03,a.y],door:[a.x,a.y+.03]}]);return L}}
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='sq34sb'&&sqFree()&&!SQ.busy){if(sq34Here(sq34())){SQ34.run=1;sqRun(sq34a);return true}}return _i(o)}}

/* ---------- 개방 · 등장 · 이어하기 ---------- */
const SQ34={pan:null,t:0,run:0};
function sq34Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;S.sq=S.sq||{};const pan=SCREEN==='village'&&!D?T2.pan:null;
 if(pan!==SQ34.pan){SQ34.pan=pan;SQ34.t=performance.now()}
 let Q=S.sq.SQ_034;if(!Q){if((S.day|0)<SQ34DAY)return;Q=S.sq.SQ_034={st:'AVAILABLE',openDay:S.day};save()}
 if(Q.done)return;
 if(!SQ.busy)SQ34.run=0;
 /* 광장에서 다른 장면이 돌면 그날은 미룸 (이 퀘스트 장면 제외) */
 if(pan==='plaza'&&(CUT.on||SQ.busy)&&!SQ34.run&&Q.st==='AVAILABLE'&&S.sq34blk!==S.day){S.sq34blk=S.day;save()}
 /* 답 전에 끊김 → 처음부터 / 답 뒤에 끊김 → 광장에서 SCENE 03부터 */
 if(!CUT.on&&!SQ.busy&&['STARTED','QUIZ'].includes(Q.st)&&!Q.ans){Q.st='AVAILABLE';save()}
 const resume=!!Q.ans&&!Q.done;
 /* NPC */
 if(!CUT.on){const show=pan==='plaza'&&!resume&&sq34Here(Q)&&S.sq34blk!==S.day&&sqFree()&&performance.now()-SQ34.t>2000;
  if(show&&!CUT.acts.sb34)sq34Npc();else if(!show&&CUT.acts.sb34&&!SQ.busy)delete CUT.acts.sb34}
 if(resume&&pan==='plaza'&&sqFree()&&sqVil()&&!SQ.busy)return sqRun(async()=>{SQ34.run=1;e4Cut();T2.goal=null;await imgReady(EPA.sb34.im,3000);sq34Npc().mark=0;await sq34Go();if(Q.ok&&!Q.gold)await sq34r();else await sq34c()});
 }catch(e){console.error('sq34Poll',e)}}
setInterval(sq34Poll,300);
QLOG.push({id:'SQ_034',no:'34',t:SQ34T,ic:S34A+'f0.png?v=1',im:S34A+'f1.png?v=1',fit:1,d:'마을광장에 나타난 낯선 대머리가 갑자기 노래를 부르더니 퀴즈를 냈다. 「제가 지금 가장 하고 싶은 말은?」 정답은 퀴즈 그만하고 싶음이었다. 대머리는 생각보다 재미없다며 유유히 광장을 떠났다.',r:()=>{const Q=sq34();return[Q&&Q.done?(Q.ok?'퀴즈 정답 1,000 골드':'퀴즈 오답 · 보상 없음'):'정답 시 1,000 골드']}});
Object.assign(QLH,{SQ_034:[['ep1'],'10일 차가 지나면 마을광장에 낯선 사람이 나타날지도 몰라요']});
