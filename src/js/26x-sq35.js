/* ===================== SUB QUEST #35 「대머리의 소개팅」 (춘식이식당) =====================
   - 개방: 음식을 누적 10번 먹기(S.rec.ate). 요리실에서 바로 먹기·가방에서 먹기 모두 S.buff를 새로 만들므로, 새 S.buff마다 한 번 셈(하루 한 끼라 최소 10일).
     예전 세이브는 먹은 횟수를 따로 센 기록이 없어서 지금부터 셈.
   - 시작: 개방 뒤 식당(rest)에 들어왔을 때 그날 식당에서 다른 퀘스트 장면이 없었으면 자리에 앉은 대머리(! 표시)가 있음 → 직접 말 걸면 시작. 최초 1회.
   - 선택 ① 같이 식사 = 파티 전원 HP 전부 회복 / ② 거절 = 대머리가 혼자 2인분. 고른 답·회복은 한 번만 저장(pick·heal).
   - 새 그림 없음: 정장 대머리 색바꿈 도트(EPA.baldB 앉은 칸)·얼굴 baldB_f0/f2. */
const sq35=()=>sqQ('SQ_035'),SQ35T='대머리의 소개팅',SQ35NEED=10;SQIDS.push('SQ_035');
const sq35St=st=>sqSet('SQ_035',{st});
const SB35=(t,i=0)=>({n:'소개팅 대머리',f:'assets/sq/baldB_f'+(i?2:0)+'.png?v=1',t});
const ateN=()=>{S.rec=S.rec||{};return S.rec.ate|0};
function ateTick(){const b=S.buff;if(b&&!b.ct){b.ct=1;ateN();S.rec.ate=(S.rec.ate|0)+1;save()}}
const SQ35P=[.592,.735],SQ35M=[.655,.765];
function sq35Npc(){return cutAct('sb35','baldB',SQ35P[0],SQ35P[1],'sit',{ms:900,free:1,mark:1,seq:[26,26,26,27]})}
function sqAsk2(q,L,auto){return new Promise(res=>{const d=cutOv('sq11c'),t0=performance.now();try{SFX.play('open')}catch(e){}
 d.innerHTML=`<div class="bx" role="dialog" aria-label="선택"><p>${q}</p>${L.map((t,i)=>{const o=typeof t==='object'&&t?t:{t};return `<button data-c="${i+1}"${o.off?' disabled':''}><b>${i+1}</b><span>${o.t}</span></button>`}).join('')}</div>`;
 const off=i=>{const o=L[i-1];return !!(o&&typeof o==='object'&&o.off)},go=v=>{if(d._gone||off(+v)||performance.now()-t0<350)return;d._gone=1;removeEventListener('keydown',kd,true);try{SFX.play('event')}catch(e){}d.classList.add('out');setTimeout(()=>{d.remove();res(+v)},220)};
 const kd=e=>{const n=+e.key;if(n>=1&&n<=L.length)go(n);if(!['Tab','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation()}};addEventListener('keydown',kd,true);
 d.onclick=e=>{const b=e.target.closest('[data-c]');if(b)go(b.dataset.c)};if(window.SQ11AUTO)setTimeout(()=>{let v=window.SQASKPICK||auto||1;if(off(v))v=L.findIndex((o,i)=>!off(i+1))+1;go(v)},700)})}
async function sq35Set(){e4Cut();T2.goal=null;await imgReady(EPA.baldB.im,3000);if(!CUT.acts.sb35)sq35Npc();CUT.acts.sb35.mark=0;const q=cutSnap(T2P.rest,...SQ35M);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.02)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',3)}
/* ---------- 소개팅 자리 ---------- */
async function sq35a(){sq35St('STARTED');await sq35Set();
 await epSay(SB35('오늘 소개팅임.'));await sqCard('SUB QUEST #35',SQ35T,'서브퀘스트 발생!');
 cutEmo('sb35','dots',1400);await wait(700);await epSay(SB35('근데 상대방이 3시간째 안옴.',1));
 await epSay(ME('연락은 해보셨어요?'),SB35('차단당했음.',1));
 cutEmo('me','sweat',1500);await epSay(ME('그럼 끝난 거 아닌가요?'),SB35('예약금 아까움.',1),SB35('님이라도 앉으셈.'));
 const v=await sqAsk2('같이 앉을까?',['같이 식사한다.','거절한다.'],1);const Q=sq35();if(!Q.pick){Q.pick=v;Q.st='PICKED';save()}
 await sqCommit(sv=>sv.sq&&sv.sq.SQ_035&&sv.sq.SQ_035.pick);await sq35b()}
/* ---------- 식사 ---------- */
async function sq35b(){const Q=sq35(),a=CUT.acts.sb35,om=async(who,n)=>{for(let i=0;i<n;i++){try{SFX.play('pop')}catch(e){}if(who!=='me'&&CUT.acts[who]){const c=CUT.acts[who],y0=c.y;await cutTween(120,e=>{c.y=y0-.006*Math.sin(e*Math.PI)})}else await wait(120);await wait(190)}};
 if(Q.pick===1){if(!Q.heal){await om('sb35',5);
   for(const m of partyM())m.hp=stats(m).hp;Q.heal=1;save();try{render()}catch(e){}try{SFX.play('heal')}catch(e){}await sqPop('HP 전부 회복','대머리와 함께 맛있게 식사했다!','#7cf0a0')}}
 else{cutEmo('sb35','gloom',1500);await wait(900);await om('sb35',9);await epSay(NAR('대머리가 혼자 2인분을 먹었다.'))}
 cutEmo('sb35','sigh',1400);await wait(600);await epSay(SB35('다음엔 머리카락 있는 척 안해야겠음.'));await sq35Fin()}
async function sq35Fin(){await cutFade(1,700);const Q=sq35();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_035&&sv.sq.SQ_035.done);epClear();CUT.mfx=[];T2.camX=T2.camY=null;delete CUT.acts.sb35;cutEnd();try{render()}catch(e){}
 await sqDone('35',SQ35T,`<span>획득 보상</span><p>${Q.pick===1?'💚 파티 HP 전부 회복':'없음 (대머리가 혼자 2인분을 먹음)'}</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}
/* ---------- 말 걸기 · 등장 · 이어하기 ---------- */
{const _h=t2H;t2H=P=>{const L=_h(P);const a=CUT.acts.sb35,Q=S&&S.sq&&S.sq.SQ_035;if(a&&P===T2P[T2.pan]&&a.pan===T2.pan&&Q&&Q.st==='AVAILABLE')return L.concat([{id:'sq35sb',n:'혼자 앉은 대머리 · 대화',r:[a.x-.035,a.y-.13,a.x+.035,a.y+.01],door:SQ35M}]);return L}}
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='sq35sb'){if(sqFree()&&!SQ.busy&&sq35().st==='AVAILABLE'){SQ35.run=1;sqRun(sq35a)}return true}return _i(o)}}
const SQ35={pan:null,t:0,run:0};
function sq35Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;ateTick();S.sq=S.sq||{};const pan=SCREEN==='village'&&!D?T2.pan:null;if(pan!==SQ35.pan){SQ35.pan=pan;SQ35.t=performance.now()}
 let Q=S.sq.SQ_035;if(!Q){if(ateN()<SQ35NEED)return;Q=S.sq.SQ_035={st:'AVAILABLE',openDay:S.day};save()}
 if(Q.done)return;if(!SQ.busy)SQ35.run=0;
 if(pan==='rest'&&(CUT.on||SQ.busy)&&!SQ35.run&&Q.st==='AVAILABLE'&&S.sq35blk!==S.day){S.sq35blk=S.day;save()}
 if(!CUT.on&&!SQ.busy&&Q.st==='STARTED'&&!Q.pick){Q.st='AVAILABLE';save()}
 if(CUT.on)return;const res=!!Q.pick&&!Q.done,show=pan==='rest'&&!res&&Q.st==='AVAILABLE'&&S.sq35blk!==S.day&&sqFree()&&performance.now()-SQ35.t>900;
 if(show&&!CUT.acts.sb35)sq35Npc();else if(!show&&CUT.acts.sb35&&!SQ.busy)delete CUT.acts.sb35;
 if(res&&pan==='rest'&&sqFree()&&sqVil()){SQ35.run=1;sqRun(async()=>{await sq35Set();await sq35b()})}
 }catch(e){console.error('sq35Poll',e)}}
setInterval(sq35Poll,300);
QLOG.push({id:'SQ_035',no:'35',t:SQ35T,ic:'assets/sq/baldB_f0.png?v=1',im:'assets/town/rest.jpg?v=6',d:'식당에 혼자 앉아 있던 대머리는 소개팅 상대를 3시간째 기다리고 있었다. 연락했다가 차단까지 당했지만 예약금이 아깝다며 자리를 권했다. 다음부터는 머리카락 있는 척을 하지 않겠다고 했다.',r:Q=>[Q&&Q.pick===1?'파티 HP 전부 회복':'보상 없음']});
Object.assign(QLH,{SQ_035:[['ep1'],'춘식이식당 음식을 여러 번 먹은 뒤 식당에 들러 보세요']});
