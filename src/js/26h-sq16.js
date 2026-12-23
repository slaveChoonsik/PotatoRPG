/* ===================== SUB QUEST #16 「여동생이 있었던 것 같아」(가제) · 마을 광장 =====================
   개방: 5성 블화 획득 → 다음 날부터 광장에 NPC 블화(퀘스트 표시) → 말 걸면 SCENE 01
   진행: 5성 슈슈 획득(이미 있으면 바로 충족) → 광장에 블화가 다시 나타남 → 말 걸면 SCENE 02 → 4성 무기 2개 → 완료
   파티 편성·다른 서브퀘 완료 여부는 조건에 넣지 않는다. 완료 뒤 광장의 블화는 사라지고, 보유한 블화·슈슈는 그대로 */
SQIDS.push('SQ_016');
const SQ16A='assets/sq/sq16/',SQ16T='여동생이 있었던 것 같아',SQ16MACE='신분증을제시해주세요',SQ16BRUSH='아마겟돈';
const sq16=()=>sqQ('SQ_016'),sq16St=st=>sqSet('SQ_016',{st});
const bhM=()=>S.roster.find(m=>m.uq==='noel'),ssM=()=>S.roster.find(m=>m.uq==='shushu');
const BH16=t=>({n:UNIQ.noel.name,f:UNIQ.noel.face,t}),SS16=t=>({n:UNIQ.shushu.name,f:UNIQ.shushu.face,t});
const sq16P=()=>cutSnap(T2P.plaza,.415,.69);
const sq16Arw=()=>{const M=SQARW.master;return{camp:M.camp,north:M.north,west:M.west,east:M.east,south:M.south,ghq1:[.5,.95],plaza:sq16P(),v3:1}}; /* v3: 광장 좌표가 새 지도 기준(블화 자리) — 없으면 길드 문을 가리켰음 */
function sq16Obj(){const Q=sq16();if(!Q||Q.done)return;let m=null;
 if(Q.st==='SEARCH')m=ssM()?(Q.away?['블화의 여동생 찾기 (1/1) · 광장을 한 번 나갔다 오면 블화가 다시 나타나요',null]:['블화의 여동생 찾기 (1/1) · 마을 광장의 블화에게 말 걸기',sq16Arw()]):['블화의 여동생 찾기 (0/1) · 이름도 생김새도 모름. 전설 용병 중 누군가일지도?',null];
 sqObjOf('SQ_016',m&&m[0],m&&m[1])}
/* 광장의 NPC 블화 (퀘스트 표시 포함) */
function sq16Npc(){const p=sq16P();return cutAct('bh16',uqActor('noel'),p[0],p[1],'idle',{ms:220,free:1,mark:1})}
const sq16Here=Q=>!!Q&&!Q.done&&(Q.st==='AVAILABLE'||Q.st==='SEARCH'&&!!ssM()&&!Q.away);
async function sq16Go(){const a=CUT.acts.bh16,q=cutSnap(T2P.plaza,a.x,a.y+.085);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.04)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',0);await cutCam(a.x,a.y,700)}
/* ---------- SCENE 01 : 불확실한 기억 ---------- */
async function sq16a(){const Q=sq16();e4Cut();T2.goal=null;await imgReady(UNIQ.noel.ws,3000);sq16Npc().mark=0;sq16St('TALK');await sq16Go();
 await epSay(BH16('그게.. 내가말이야.. 여동생이 있었던거같아..'));cutEmo('me','e:q',1400);await epSay(M4('있었던 것 같다는 게 무슨 소리야?'));
 cutEmo('bh16','ex',1100);await epSay(BH16('아무튼 찾아줘 부탁!'));
 const a=CUT.acts.bh16;try{SFX.play('portal')}catch(e){}for(let i=1;i<=10;i++){a.alpha=1-i/10;await wait(55)}delete CUT.acts.bh16;await wait(700);
 cutEmo('me','sweat',1500);await wait(500);await epSay(I4('이름도 생김새도 안 알려주고 어떻게 찾으라는 거야?'));
 Object.assign(Q,{st:'SEARCH',away:ssM()?1:0,regDay:S.day}); /* 슈슈가 이미 있으면 광장을 한 번 나갔다 오면 다시 나타남 */await sqCommit(sv=>sv.sq&&sv.sq.SQ_016&&sv.sq.SQ_016.st==='SEARCH');
 await sqCard('SUB QUEST #16',SQ16T,'서브퀘스트 발생! · 블화의 여동생 찾기');T2.camX=T2.camY=null;cutEnd();sq16Obj();try{render()}catch(e){}}
/* ---------- SCENE 02 : 자매 상봉 ---------- */
function sq16Grant(){const Q=sq16();if(Q.got)return;const mk=(rid,name,pic,tag)=>{const it=mkWpn(RECIPE.find(r=>r.id===rid),4);Object.assign(it,{name,pic,sq16:tag});S.items.push(it);return it.id};
 Object.assign(Q,{got:1,maceId:mk('w_gs',SQ16MACE,SQ16A+'mace_ic.png?v=1','mace'),brushId:mk('w_wand',SQ16BRUSH,SQ16A+'brush_ic.png?v=1','brush'),st:'REWARD_ACQUIRED'});save()}
async function sq16b(){const Q=sq16();if(!ssM()){sq16Obj();return}e4Cut();T2.goal=null;await Promise.all([imgReady(UNIQ.noel.ws,3000),imgReady(UNIQ.shushu.ws,3000)]);sq16Npc().mark=0;sq16St('REUNION');await sq16Go();
 const a=CUT.acts.bh16,sk=uqActor('shushu');await epSay(M4('혹시 이 사람 아니야?'));
 cutAct('ss16',sk,a.x+.22,a.y+.02,'idle',{ms:200,free:1});await cutWalk('ss16',a.x+.075,a.y+.01,{spd:.12,direct:true});cutAnim('ss16','idle',{ms:200});cutFace('ss16',3);cutFace('bh16',1);
 await wait(500);cutEmo('bh16','e:q',1600);await cutWalk('bh16',a.x+.03,a.y+.005,{spd:.05,direct:true});cutAnim('bh16','idle',{ms:220});await wait(1200);cutEmo('bh16','dots',1600);await wait(1500);
 cutEmo('bh16','ex',1100);await epSay(BH16('맞아! 내 동생이 맞는거같아!'));cutEmo('ss16','e:heart',1500);await epSay(SS16('언니가 저를 찾았다니 믿기지않네요..'));
 await wait(600);cutEmo('me','sweat',1500);await epSay(I4('아직도 확신이 없는 것 같은데.'));
 cutFace('bh16',0);cutFace('ss16',0);await wait(300);await epSay(BH16('동생을 찾아준 보답이야!'),SS16('저도 드릴게요. 받아 주세요!'));
 sq16Grant();await sqCommit(sv=>sv.sq&&sv.sq.SQ_016&&sv.sq.SQ_016.got);await sq16c()}
async function sq16c(){const Q=sq16(),A=S.items.find(x=>x.id===Q.maceId),B=S.items.find(x=>x.id===Q.brushId);if(!CUT.on)e4Cut();await cutFade(.85,500);
 await acq4(SQ16A+'mace.png?v=1','★★★★ '+SQ16MACE+' × 1','블화가 건넨 동생 찾기의 답례. 무기(메이스 · 대검 계열)'+itTxt(A));
 await acq4(SQ16A+'brush.png?v=1','★★★★ '+SQ16BRUSH+' × 1','슈슈가 건넨 언니 찾기의 답례. 무기(붓 · 완드 계열)'+itTxt(B));
 await cutFade(1,600);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null,away:0});CUT.arrow=null;await sqCommit(sv=>sv.sq&&sv.sq.SQ_016&&sv.sq.SQ_016.done);epClear();T2.camX=T2.camY=null;sqBgm(undefined);cutEnd();try{render()}catch(e){}
 await sqDone('16',SQ16T,`<span>획득 보상</span><p><img src="${SQ16A}mace_ic.png?v=1" alt="">${SQ16MACE} ×1</p><p><img src="${SQ16A}brush_ic.png?v=1" alt="">${SQ16BRUSH} ×1</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}
/* ---------- 말 걸기 ---------- */
{const _h=t2H;t2H=P=>{const L=_h(P);const a=CUT.acts.bh16;if(a&&P===T2P[T2.pan]&&a.pan===T2.pan&&sq16Here(sq16()))return L.concat([{id:'sq16bh',n:'블화 · 대화',r:[a.x-.03,a.y-.1,a.x+.03,a.y],door:[a.x,a.y+.03]}]);return L}}
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='sq16bh'&&sqFree()&&!SQ.busy){const Q=sq16();if(sq16Here(Q)){sqRun(Q.st==='AVAILABLE'?sq16a:sq16b);return true}}return _i(o)}}
/* ---------- 개방 · 이어하기 · NPC 배치 ---------- */
let SQ16PAN=null;
function sq16Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;S.sq=S.sq||{};const pan=SCREEN==='village'?T2.pan:null;let Q=S.sq.SQ_016;
 if(!Q&&bhM()){Q=S.sq.SQ_016={st:'WAITING',d0:S.day};save()}if(!Q)return;
 if(Q.st==='WAITING'&&S.day>Q.d0){Q.st='AVAILABLE';save()}
 if(Q.st==='TALK'){Q.st='AVAILABLE';save()}if(Q.st==='REUNION'&&!Q.got){Q.st='SEARCH';save()}
 if(Q.away&&pan&&pan!=='plaza'){Q.away=0;save()}
 if(!Q.done&&Q.st==='SEARCH'){const k=(ssM()?1:0)+''+(Q.away?1:0);if(sq16Poll.k!==k){sq16Poll.k=k;sq16Obj()}}
 {const O=sqActObj();if(O===Q&&O.arw&&!epCur()&&!CUT.on&&!CUT.arrow)CUT.arrow=O.arw}
 /* 광장의 블화 */
 if(!CUT.on){const show=pan==='plaza'&&sq16Here(Q)&&sqFree();if(show&&!CUT.acts.bh16)sq16Npc();else if(!show&&CUT.acts.bh16)delete CUT.acts.bh16}
 if(Q.got&&!Q.done&&pan&&sqFree()&&sqVil())return sqRun(sq16c);
 }catch(e){console.error('sq16Poll',e)}}
setInterval(sq16Poll,300);
