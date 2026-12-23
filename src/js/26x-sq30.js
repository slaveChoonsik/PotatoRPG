/* ===================== SUB QUEST #30 「펫 자랑 대회」 (춘식이 동물사육장) =====================
   - 개방: 서로 다른 펫 5종 이상 보유(S.pets 중복 제외, 등급·레벨·동행 무관, 예전에 얻은 펫 포함).
   - 시작: 개방 뒤 마을 「춘식이 동물사육장」 문을 누르면 자동 시작(sqFreeB). 최초 1회.
     사육장은 아직 실내 맵이 없어서(문을 누르면 「곧 열려요」 안내) 광장 지도의 울타리 안 풀밭에서 장면을 찍는다.
   - 대머리 A(suit)·B(baldB)·C(baldC) + 똑같은 메타몽 3마리(mongp) 임시 배치 → 끝나면 지움. 플레이어 펫은 건드리지 않음.
   - 선택(1·2·3번 메타몽 우승)은 고르는 순간 Q.pick 저장. 어느 쪽이든 보상 같음: ★4 장신구(반지) 1개 — 이름은 임시 「심사위원의 반지」.
   - 보상은 Q.got으로 한 번만. 도중에 끊기면: 고르기 전 → 처음부터 / 고른 뒤 → 심사 결과부터 / 보상 뒤 → 마무리만. */
const sq30=()=>sqQ('SQ_030'),SQ30T='펫 자랑 대회',SQ30N=5,SQ30R='심사위원의 반지',SQ30PIC='assets/i/ring.png?v=1';SQIDS.push('SQ_030');
const sq30Pets=()=>new Set((S.pets||[]).filter(Boolean)).size;
const SQ30B=[{id:'a30',k:'suit',L:'A',f:SF(0)},{id:'b30',k:'baldB',L:'B',f:'assets/sq/baldB_f0.png?v=1'},{id:'c30',k:'baldC',L:'C',f:SF(2)}];
const B30=(i,t)=>({n:'대머리 '+SQ30B[i].L,f:SQ30B[i].f,t}),BS30=t=>({n:'대머리들',f:SF(1),t});
EPA.ring30={im:SQ30PIC,cw:64,ch:64,ref:200,foot:4,F:{idle:[0]}};
/* 자리 (광장 지도 비율) — 울타리 안 풀밭 */
const SQ30ME=[.905,.352],SQ30P0=[[.868,.302],[.908,.296],[.948,.302]],SQ30M0=[[.868,.322],[.908,.316],[.948,.322]],
      SQ30P1=[[.88,.296],[.905,.29],[.93,.296]],SQ30M1=[[.88,.326],[.905,.326],[.93,.326]],SQ30OUT=[.805,.335],SQ30OFF=[.74,.36];

function sq30Put(pos,mpos){SQ30B.forEach((b,i)=>{cutAct(b.id,b.k,pos[i][0],pos[i][1],'idle',{free:1})});mpos.forEach((p,i)=>cutAct('m30'+i,'mongp',p[0],p[1],'idle',{free:1,ms:180}))}
function sq30Clean(){for(const k of Object.keys(CUT.acts))if(/30$|^m30/.test(k))delete CUT.acts[k]}
async function sq30Set(late){e4Cut();T2.goal=null;if(T2.pan!=='plaza')await cutGo('plaza',SQ30OUT[0],SQ30OUT[1],3);await imgReady(EPA.mongp.im,3000);
 T2.x=late?SQ30ME[0]:SQ30OUT[0]+.02;T2.y=late?SQ30ME[1]:SQ30OUT[1];sq30Put(late?SQ30P1:SQ30P0,late?SQ30M1:SQ30M0);cutCam(.89,.31,500)}

/* ---------- SCENE 01 : 펫 자랑 대회 ---------- */
async function sq30a(){sqSet('SQ_030',{st:'STARTED'});await sq30Set(0);sqBgm('ep0silly');
 cutFace('me',3);await wait(500);cutEmo('me','e:q',1200);await wait(900);
 await sqCard('SUB QUEST #30',SQ30T,'서브퀘스트 발생!');sqSet('SQ_030',{st:'CONTEST'});
 cutAnim('a30','point');await epSay(B30(0,'님아 제 메타몽은 앉아 할줄암.'));cutFace('a30',2);
 cutEmo('a30','e:angry',900);await epSay(B30(0,'앉아!!!!'));
 /* 메타몽은 가만히 */
 await wait(1300);cutEmo('m300','dots',1400);await wait(1300);
 cutAnim('a30','nod');await epSay(B30(0,'거보셈. 천재임.'));cutAnim('a30','idle');
 cutEmo('b30','sweat',1200);await epSay(B30(1,'님아.. 원래 앉아있는 생물임..'));
 cutAnim('b30','point');await epSay(B30(1,'제 메타몽은 말 안 해도 알아서 가만히 있음.'));cutAnim('b30','idle');
 cutAnim('c30','nod');await epSay(B30(2,'제 메타몽은 대머리로 변신 안 함. 지능 높음.'));cutAnim('c30','idle');
 cutEmo('me','dots',1300);await epSay(IN('그게 자랑할 만한 일인가…?'));
 await sq30b()}

/* ---------- SCENE 02 : 전문가 등장 ---------- */
async function sq30b(){sqSet('SQ_030',{st:'EXPERT'});
 cutFace('a30',1);cutEmo('a30','ex',1100);try{SFX.play('event')}catch(e){}await wait(700);
 await epSay(B30(0,'반갑대머리!!!!!'));
 cutFace('b30',1);await epSay(B30(1,'님아 이분 펫 다섯종 이상 키움.'));
 cutFace('c30',1);cutEmo('c30','ex',1000);await epSay(B30(2,'전문가였음????'));
 /* 일제히 다가온다 · 주인공은 풀밭 가운데로 떠밀림 */
 cutEmo('me','sweat',1200);
 await Promise.all([cutWalk('me',SQ30ME[0],SQ30ME[1],{spd:.14,direct:true}),
  ...SQ30B.map((b,i)=>cutWalk(b.id,SQ30P1[i][0],SQ30P1[i][1],{spd:.12,direct:true})),
  ...SQ30M0.map((p,i)=>cutWalk('m30'+i,SQ30M1[i][0],SQ30M1[i][1],{spd:.12,direct:true}))]);
 cutFace('me',0);SQ30B.forEach(b=>{cutAnim(b.id,'idle');cutFace(b.id,2)});[0,1,2].forEach(i=>cutAnim('m30'+i,'idle'));
 SQ30B.forEach(b=>{const a=CUT.acts[b.id];if(a){a.hop=1;a.ph=Math.random()*3}});
 await epSay(BS30('심사 고고!!!!'));SQ30B.forEach(b=>{const a=CUT.acts[b.id];if(a)a.hop=0});
 await epSay(ME('저 그냥 지나가던 사람인데요.'));
 await epSay(B30(0,'공정한 심사 부탁드림.'));
 /* 똑같이 생긴 메타몽 세 마리 */
 await cutCam(.905,.315,500);for(let i=0;i<3;i++){cutEmo('m30'+i,'e:q',900);await wait(350)}await wait(500);
 await epSay(IN('똑같이 생겼잖아.'));
 await sq30c()}

/* 선택: 1·2·3번 메타몽 우승. 고르는 순간 저장 */
function sq30Ask(){return new Promise(res=>{const d=cutOv('sq11c'),t0=performance.now();try{SFX.play('open')}catch(e){}
 d.innerHTML=`<div class="bx" role="dialog" aria-label="우승 메타몽 고르기"><p>어느 메타몽을 우승시킬까요?</p>${['첫 번째','두 번째','세 번째'].map((s,i)=>`<button data-c="${i+1}"><b>${i+1}</b><span>${s} 메타몽 우승</span></button>`).join('')}</div>`;
 const go=v=>{if(d._gone||performance.now()-t0<350)return;d._gone=1;removeEventListener('keydown',kd,true);try{SFX.play('event')}catch(e){}const Q=sq30();if(Q&&!Q.pick){Q.pick=+v;Q.st='JUDGED';save()}d.classList.add('out');setTimeout(()=>{d.remove();res(+v)},220)};
 const kd=e=>{if(['1','2','3'].includes(e.key))go(+e.key);if(!['Tab','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation()}};addEventListener('keydown',kd,true);
 d.onclick=e=>{const b=e.target.closest('[data-c]');if(b)go(b.dataset.c)};if(window.SQ11AUTO)setTimeout(()=>go(2),700)})}
async function sq30c(){sqSet('SQ_030',{st:'CHOICE_PENDING'});await sq30Ask();await sqCommit(sv=>sv.sq&&sv.sq.SQ_030&&sv.sq.SQ_030.pick);await sq30d()}

/* ---------- SCENE 03 : 심사 결과 (우승자에 따라 분기) ---------- */
async function sq30d(){const Q=sq30(),w=(Q.pick|0)-1,lo=[0,1,2].filter(i=>i!==w),W=SQ30B[w],L1=SQ30B[lo[0]],L2=SQ30B[lo[1]];
 sqBgm('ep0silly');cutEmo('m30'+w,'e:shine',1400);try{SFX.play('buff')}catch(e){}await wait(600);
 /* 우승한 대머리: 방방 */
 {const a=CUT.acts[W.id];if(a){a.hop=1;a.shine=1.6;a.ph=0}cutAnim(W.id,'point')}{const m=CUT.acts['m30'+w];if(m){m.hop=1;cutAnim('m30'+w,'happy')}}
 await epSay(B30(w,'역시 전문가임!!!!'));await epSay(B30(w,'반짝? 번쩍!!!!!'));
 /* 나머지는 부들부들 */
 for(const b of [L1,L2]){const a=CUT.acts[b.id];if(a){a.shake=1.2;a.red=.4}}cutEmo(L1.id,'e:angry',1500);cutEmo(L2.id,'e:angry',1500);try{SFX.play('heavy')}catch(e){}await wait(700);
 cutFace(L1.id,lo[0]<w?3:1);await epSay(B30(lo[0],'심사위원 매수한거임????'));
 cutFace(L2.id,1);await epSay(B30(lo[1],'주작임!!!!!!!!'));
 {const a=CUT.acts[W.id];if(a){a.hop=0;a.shine=1}cutAnim(W.id,'idle')}{const m=CUT.acts['m30'+w];if(m)m.hop=0}
 cutEmo('me','sweat',1300);await epSay(ME('아니, 당신들이 고르라면서요!'));
 /* 너임마번쩍 (#07 연출 재활용) */
 sqBgm('');const A=CUT.acts[L1.id];if(A){A.red=1;A.shake=2}cutEmo(L1.id,'e:angry',1800);try{SFX.play('heavy')}catch(e){}await wait(900);
 cutShake(900);try{SFX.play('roar')}catch(e){}sqFlash(380,'#fff6c8');await sqBig('너임마번쩍!!!!!!!!!!');await epSay(B30(lo[0],'너임마번쩍!!!!!!!!!!'));
 for(const b of SQ30B){const a=CUT.acts[b.id];if(a){a.shake=0;a.red=0}cutEmo(b.id,'ex',1600)}try{SFX.play('event')}catch(e){}await wait(1300);
 cutShake(400);await epSay(BS30('대끼야아악!!!!!!!!!!'));
 /* 메타몽을 챙겨 일제히 도망 */
 const st=setInterval(()=>{try{SFX.play('step')}catch(e){}},150);
 await Promise.all([0,1,2].map(async i=>{const b=SQ30B[i].id,m='m30'+i;await wait(i*120);
  await Promise.all([cutWalk(b,SQ30OUT[0]+.01,SQ30OUT[1],{spd:.34,direct:true}),cutWalk(m,SQ30OUT[0]+.02,SQ30OUT[1]+.01,{spd:.34,direct:true})]);
  await Promise.all([cutWalk(b,SQ30OFF[0],SQ30OFF[1],{spd:.34,direct:true}),cutWalk(m,SQ30OFF[0],SQ30OFF[1]+.01,{spd:.34,direct:true})]);delete CUT.acts[b];delete CUT.acts[m]}));
 clearInterval(st);sq30Clean();await wait(1200);
 await sq30e()}

/* ---------- SCENE 04 : 심사위원의 보수 ---------- */
async function sq30e(){const Q=sq30();sqSet('SQ_030',{st:'REWARD'});
 if(!Q.got){const p=[SQ30P1[1][0],SQ30P1[1][1]+.012];cutAct('rg30','ring30',p[0],p[1],'idle',{free:1,noShadow:1});cutEmo('rg30','e:shine',1400);try{SFX.play('drop')}catch(e){}await wait(1000);
  cutFace('me',0);cutEmo('me','e:q',1000);await wait(700);await cutWalk('me',p[0],p[1]+.025,{spd:.1,direct:true});cutFace('me',0);await wait(300);delete CUT.acts.rg30;try{SFX.play('pop')}catch(e){}
  const it=sq30Grant();await sqCommit(sv=>sv.sq&&sv.sq.SQ_030&&sv.sq.SQ_030.got);try{render()}catch(e){}
  await acqN(4,SQ30PIC,'★★★★ '+SQ30R+' × 1','대머리들이 도망치며 떨어뜨리고 간 장신구. 장신구(반지)'+(it?itTxt(it):''))}
 await epSay(IN('다음부터는 전문가 소리 들으면 도망가야겠다.'));await sq30Fin()}
/* ★4 반지 (영웅 등급, 반지 기본 공식). 한 번만 */
function sq30Grant(){const Q=sq30();if(!Q||Q.got)return null;const rc=RECIPE.find(r=>r.id==='ring'),lv=Math.max(1,Math.min(10,Math.ceil(Math.max(1,...S.roster.map(m=>m.lv))/4))),m=RAR[3].m,R2=x=>Math.round(x*m);
 const it={id:++S.uid,rc:'ring',slot:rc.slot,cls:rc.cls.slice(),lv,rar:3,req:reqLv(lv),name:SQ30R,opt:[],pic:SQ30PIC,sq30:1,spd:R2(1+lv*.8),hp:R2(lv*5),crit:+(lv*.01*m).toFixed(3)};
 if(typeof ASL!=='undefined'&&ASL[rc.slot]!=null)it.aset=aSetOf(it);S.items.push(it);Object.assign(Q,{got:1,itemId:it.id,st:'REWARD_ACQUIRED'});save();return it}
async function sq30Fin(){await cutFade(1,800);const Q=sq30();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_030&&sv.sq.SQ_030.done);
 sq30Clean();epClear();T2.camX=T2.camY=null;sqBgm(undefined);T2.x=SQ30OUT[0];T2.y=SQ30OUT[1]+.02;cutEnd();try{render()}catch(e){}
 await sqDone('30',SQ30T,`<span>획득 보상</span><p><img src="${SQ30PIC}" alt="">★4 ${SQ30R} ×1</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ---------- 개방 · 발동 ---------- */
function sq30Open(){S.sq=S.sq||{};let Q=S.sq.SQ_030;if(!Q&&sq30Pets()>=SQ30N){Q=S.sq.SQ_030={st:'AVAILABLE',openDay:S.day};save()}return Q}
async function sq30Go(){const Q=sq30();try{
 if(Q.got){await sq30Set(1);await sq30e()}
 else if(Q.pick){await sq30Set(1);await sq30d()}
 else await sq30a()}finally{sq30Clean()}}
{const _o=t2Open;t2Open=function(o){try{if(o&&o.id==='ranch'&&!CUT.on&&T2.pan==='plaza'){const Q=sq30Open();if(Q&&!Q.done&&sqFreeB()){sqRun(sq30Go);return}}}catch(e){console.error('sq30',e)}return _o.apply(this,arguments)}}
setInterval(()=>{try{if(typeof S!=='undefined'&&S&&S.pets)sq30Open()}catch(e){}},1500);
QLOG.push({id:'SQ_030',no:'30',t:SQ30T,ic:'assets/pet/mong1_ic.png?v=1',im:SQ30PIC,fit:1,d:'동물사육장에서 대머리 세 명이 각자의 메타몽을 자랑하는 대회를 열고 있었다. 펫을 다섯 종 넘게 키운다는 이유로 전문가 취급을 받아 심사를 맡았지만, 결과에 불만을 품은 대머리가 「너임마번쩍」을 외치는 바람에 모두 비명을 지르며 도망쳤다. 그 자리에는 장신구 하나가 떨어져 있었다.',r:()=>['★4 '+SQ30R]});
Object.assign(QLH,{SQ_030:[[],'서로 다른 펫을 다섯 종 넘게 모은 뒤 동물사육장에 들러 보세요']});
