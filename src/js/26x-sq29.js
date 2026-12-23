/* ===================== SUB QUEST #29 「편의점 심야 괴담」 (편의점) =====================
   - 개방: 인게임 20일 차(S.day>=20).
   - 시작: 개방 뒤 편의점(cvs)에 새로 들어오면 자동 시작. 최초 1회. 시간대 제한 없음. 진행 중인 다른 퀘스트는 상관없음(sqFreeB만 봄).
   - 우선순위: 서브퀘 #04 〈종족의 비밀〉·#10 〈여우신의 숲〉 편의점 시작 이벤트가 먼저.
     그날 편의점에서 다른 이야기 장면이 일어났거나(#04·#10 시작 대기 포함) 일어날 예정이면 S.sq29blk=그날 → 다음 날로 미룸(같은 날 다시 들어와도 안 함).
   - 아르바이트생은 편의점 바탕 그림에 그려져 있어서, 그 부분을 오린 그림(assets/sq/sq29/clerk.png, cvs.jpg 300,690 100×125)을 같은 자리에 덮어 그리고 흔든다(떨림).
   - 단골 대머리 도트 assets/sq/sq29/bald.webp(150×200 칸 27개, /tmp/s29/cut.py 방식 — 원본 사용자 시트) · 얼굴 f0~f4(기본·활짝·놀람·곤란·윙크).
   - S.sq.SQ_029 = {st, done, doneDay}. 보상 없음. 장면 도중 끊기면 다음에 편의점 들어올 때 처음부터(보상이 없어서 중복 지급 걱정 없음). */
const sq29=()=>sqQ('SQ_029'),SQ29T='편의점 심야 괴담',SQ29DAY=20,S29A='assets/sq/sq29/';SQIDS.push('SQ_029');
const ALB=t=>({n:'편의점 아르바이트생',f:'assets/sq/clerk_f.png?v=1',t});
const BD29=(t,i=0)=>({n:'대머리',f:S29A+'f'+i+'.png?v=1',t});
{const r=(a,n)=>Array.from({length:n},(_,i)=>a+i);
 EPA.b29={im:S29A+'bald.webp?v=1',cw:150,ch:200,ref:172,foot:6,runR:1,F:{idle:[0],stand:[0],left:[1],right:[2],back:[3],fw:r(4,6),bw:r(10,6),run:r(16,6),wave:[22],bow:[23],cross:[24],shock:[25],joy:[26]}};
 /* 바탕 그림 1087px 높이 기준 1:1 크기가 되도록 ref = 1087 × cs(.1) × 1.6 × 102/120 */
 EPA.clk29={im:S29A+'clerk.png?v=1',cw:100,ch:125,ref:1087*.1*1.6*102/120,foot:0,F:{idle:[0]}};}
/* 2026-12-23 사용자: 아르바이트생이 두 명 겹쳐 보임 → 장면 중에는 바탕에 그려진 아르바이트생을 지운 조각(clerk_bg.png, tools/sq29clean.py)을 덮고,
   흔들리는 배우는 바탕 그림과 같은 1:1 크기로(편의점 cs 가 화면마다 다시 계산돼서 ref 를 고정값으로 두면 크기가 어긋났음) */
Object.defineProperty(EPA.clk29,'ref',{get(){return 1087*((T2P.cvs&&T2P.cvs.cs)||.1)*1.6*102/120},configurable:true});
{const _x=t2DrawEx;t2DrawEx=(x,r,t,P)=>{_x(x,r,t,P);if(T2.pan!=='cvs'||!CUT.acts||!CUT.acts.clk29)return;const im=GIMG(S29A+'clerk_bg.png?v=1');if(im.complete&&im.naturalWidth)x.drawImage(im,r.ox+300/1447*r.w,r.oy+690/1087*r.h,100/1447*r.w,125/1087*r.h)}}
const SQ29CK=[(300+50)/1447,(690+125)/1087],SQ29ME=[.41,.68],SQ29IN=[.52,.95],SQ29B=[.56,.665];

function sq29Clerk(sh){const a=CUT.acts.clk29||cutAct('clk29','clk29',SQ29CK[0],SQ29CK[1],'idle',{free:1,noShadow:1});a.shake=sh;return a}
async function sq29Set(){e4Cut();T2.goal=null;if(T2.pan!=='cvs')await cutGo('cvs',SQ29IN[0],SQ29IN[1]-.04,0);await imgReady(EPA.clk29.im,3000);await imgReady(S29A+'clerk_bg.png?v=1',3000);await imgReady(EPA.b29.im,3000);sq29Clerk(1)}

/* ---------- SCENE 01 : 수상한 단골손님 ---------- */
async function sq29a(){sqSet('SQ_029',{st:'STARTED'});await sq29Set();sqBgm('ep0silly');
 cutEmo('clk29','sweat',1600);await wait(500);await cutWalk('me',SQ29ME[0],SQ29ME[1],{spd:.16});cutFace('me',1);await wait(300);
 await epSay(ME('무슨 일이에요?'));
 /* 입구를 살피다가 조심스럽게 */
 sq29Clerk(.4);cutEmo('clk29','dots',1300);await wait(1300);sq29Clerk(1);
 await epSay(ALB('요즘 매일같이 편의점에 오는 대머리가 있거든요…'));
 await sqCard('SUB QUEST #29',SQ29T,'서브퀘스트 발생!');sqSet('SQ_029',{st:'RUMOR'});
 await epSay(ME('그게 왜요?'),IN('이 동네에서 대머리가 편의점에 오는 게 무서워할 일인가?'));
 sq29Clerk(1.8);cutEmo('clk29','sweat',1800);await wait(500);
 await epSay(ALB('이상해요..'),ALB('3일 전에는 머리빗을 사갔고요.'),ALB('2일 전에는 샴푸를 사갔어요.'));
 cutEmo('clk29','e:gloom',1600);await epSay(ALB('그리고 어제는 린스를 사갔어요…'));
 cutFace('me',2);cutEmo('me','dots',1300);await wait(1100);cutFace('me',1);
 await epSay(ME('…대머리가요?'));
 /* 덜덜 떨며 고개를 끄덕인다 */
 {const a=sq29Clerk(2.2),y0=a.y;for(let i=0;i<2;i++){await cutTween(150,e=>{a.y=y0+.006*e});await cutTween(150,e=>{a.y=y0+.006*(1-e)})}a.y=y0}
 cutEmo('me','sweat',1300);await epSay(IN('…확실히 무섭긴 하네.'));
 /* 두 사람은 말없이 입구를 바라본다 */
 sqBgm('');cutFace('me',2);sq29Clerk(1.2);await wait(1800);
 await sq29b()}

/* ---------- SCENE 02 : 공포의 단골손님 ---------- */
async function sq29b(){sqSet('SQ_029',{st:'REGULAR'});
 try{SFX.play('door')}catch(e){try{SFX.play('open')}catch(_){}}
 const b=cutAct('b29','b29',SQ29IN[0],SQ29IN[1]+.04,'bw',{free:1,ms:110});await cutWalk('b29',SQ29IN[0],.74,{spd:.13,direct:true});await cutWalk('b29',SQ29B[0],SQ29B[1],{spd:.13,direct:true});cutFace('me',3);
 cutAnim('b29','wave',{flip:1});cutEmo('b29','e:shine',1100);sqBgm('ep0silly');
 await epSay(BD29('님앙 하이하이! 반갑대머리!',1));cutAnim('b29','left');await epSay(BD29('여기 혹시 헤어스프레이 팜?',0));
 /* 아르바이트생 비명 */
 sqBgm('');sq29Clerk(3.5);cutEmo('clk29','ex',1300);try{SFX.play('hurt')}catch(e){}await wait(450);
 await epSay(ALB('꺄아아악!!!!!! 저대머리에요!!!!!!!'));
 /* 대머리도 화들짝 */
 cutAnim('b29','shock');cutEmo('b29','ex',1300);{const y0=b.y;await cutTween(140,e=>{b.y=y0-.025*Math.sin(Math.PI*e)});b.y=y0}
 await epSay(BD29('모임 모임 대끼야아아악악!!!!!!!',2));
 /* 비명을 지르며 밖으로 도망 */
 const st=setInterval(()=>{try{SFX.play('step')}catch(e){}},170);
 await cutWalk('b29',SQ29IN[0],.74,{spd:.36,direct:true});await cutWalk('b29',SQ29IN[0],SQ29IN[1]+.08,{spd:.36,direct:true});clearInterval(st);delete CUT.acts.b29;
 try{SFX.play('door')}catch(e){}
 /* 다시 정적 */
 sq29Clerk(.8);await wait(1400);cutFace('me',2);await wait(400);cutFace('me',1);await wait(900);
 await epSay(IN('저 녀석 머리카락 한 가닥도 없었다.'));await wait(500);
 await sq29Fin()}

async function sq29Fin(){await cutFade(1,800);const Q=sq29();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_029&&sv.sq.SQ_029.done);
 delete CUT.acts.b29;delete CUT.acts.clk29;epClear();T2.camX=T2.camY=null;sqBgm(undefined);cutEnd();try{render()}catch(e){}
 await sqDone('29',SQ29T,'<span>보상</span><p>없음</p>');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ---------- 개방 · 발동 ---------- */
/* #04·#10 편의점 시작 이벤트가 이번 방문에 일어날 차례인지 */
function sq29Other(){const sq=S.sq||{},Q4=sq.SQ_004,Q10=sq.SQ_010;
 if(Q4&&['AVAILABLE','STARTED','STRANGE_TOWN','LEGEND_DIALOGUE','FLASHBACK','MONOLOGUE'].includes(Q4.st))return 1;
 if(Q10&&!s10at(Q10,'FOREST_UNLOCKED')&&(Q10.pend||['AVAILABLE','STARTED','FOX_RUMOR'].includes(Q10.st)))return 1;return 0}
let SQ29PAN=null,SQ29AT=0,SQ29RUN=0;
function sq29Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const pan=SCREEN==='village'?T2.pan:null;
 if(pan!==SQ29PAN){SQ29AT=pan==='cvs'&&SQ29PAN!=='cvs'&&SQ29PAN!=null?performance.now():0}SQ29PAN=pan;
 S.sq=S.sq||{};let Q=S.sq.SQ_029;if(!Q){if((S.day|0)<SQ29DAY)return;Q=S.sq.SQ_029={st:'AVAILABLE',openDay:S.day};save()}
 if(Q.done||pan!=='cvs')return;
 /* 편의점 안에서 다른 이야기 장면이 돌면 오늘은 미룸 */
 if((CUT.on||SQ.busy)&&!SQ29RUN){if(S.sq29blk!==S.day){S.sq29blk=S.day;save()}return}
 if(!SQ29AT||performance.now()-SQ29AT<1500)return;   /* 들어온 직후 #04·#10이 먼저 시작할 틈 */
 if(S.sq29blk===S.day){SQ29AT=0;return}
 if(sq29Other()){S.sq29blk=S.day;save();SQ29AT=0;return}
 if(!sqFreeB()||!sqVil())return;
 SQ29AT=0;SQ29RUN=1;return sqRun(async()=>{try{await sq29a()}finally{SQ29RUN=0;delete CUT.acts.b29;delete CUT.acts.clk29}})
 }catch(e){console.error('sq29Poll',e)}}
setInterval(sq29Poll,300);
QLOG.push({id:'SQ_029',no:'29',t:SQ29T,ic:S29A+'f0.png?v=1',im:S29A+'f2.png?v=1',fit:1,d:'편의점 아르바이트생이 덜덜 떨며, 머리카락이 한 가닥도 없는 단골 대머리가 매일같이 머리빗·샴푸·린스를 사 간다고 털어놓았다. 이야기 도중 그 대머리가 헤어스프레이를 찾으러 들어왔고, 아르바이트생과 대머리가 서로 비명을 지르며 끝났다.',r:()=>['없음']});
Object.assign(QLH,{SQ_029:[[],'20일 차가 지난 뒤 편의점에 들러 보세요']});
