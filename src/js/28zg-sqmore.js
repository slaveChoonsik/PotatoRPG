/* ===================== 서브퀘 #41·#44·#45·#46·#48·#49 (2026-12-30 사용자 기획서) ===================== */
SQIDS.push('SQ_041','SQ_044','SQ_045','SQ_046','SQ_048','SQ_049');
/* 퀘스트 보상 방어구·장신구: rollItem과 같은 공식, 등급(rar)만 정해서 */
function sqGear(rid,name,pic,rar){const rc=RECIPE.find(r=>r.id===rid),lv=Math.max(1,Math.min(10,Math.ceil(Math.max(1,...S.roster.map(m=>m.lv))/4))),m=RAR[rar].m,R2=x=>Math.round(x*m),
 it={id:++S.uid,rc:rid,slot:rc.slot,cls:rc.cls.slice(),lv,rar,req:reqLv(lv),name,opt:[],pic,sqg:1};
 if(rid==='heavy'){it.def=R2(2+lv*3);it.hp=R2(10+lv*14)}if(rid==='light'){it.def=R2(1+lv*2);it.hp=R2(6+lv*9);it.spd=R2(lv*.6)}if(rid==='robe'){it.def=R2(1+lv*1.5);it.hp=R2(5+lv*8);it.atk=R2(lv*1.5)}/* 2026-12-31 몸 방어구(#68·#70) */
 if(rid==='helm'){it.def=R2(1+lv*1.5);it.hp=R2(4+lv*6)}if(rid==='neck'){it.hp=R2(5+lv*7);it.atk=R2(lv)}if(rid==='cape'){it.def=R2(1+lv);it.hp=R2(4+lv*5);it.spd=R2(lv*.3)}
 if(rid==='ring'){it.spd=R2(1+lv*.8);it.hp=R2(lv*5);it.crit=+(lv*.01*m).toFixed(3)}
 const ks=Object.keys(OPT);for(let i=0;i<[0,1,1,2,3][rar];i++){const k=pick(ks.filter(k=>!it.opt.some(o=>o[0]===k)));it.opt.push([k,OPT[k].v(lv)])}
 if(ASL[rc.slot]!=null)it.aset=aSetOf(it);S.items.push(it);return it}
const sqLead=()=>typeof ep5Lead==='function'?ep5Lead():null;
const docIn=()=>{const m=docM();return !!m&&S.party.includes(m.id)};
/* 던전 한 판이 끝났을 때(완주 기록이 늘었을 때) 들어갈 때 의사맨이 파티에 있었는지 기억 */
const RUNW={d:null,doc:0,c:null};
const CLRK=['castle','ice','fox','mushw','lotte','clinic','sev'];
const clrOf=k=>S[k+'Clear']|0;
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.roster)return;
 if(SCREEN==='dungeon'&&D&&D!==RUNW.d){RUNW.d=D;RUNW.doc=docIn()?1:0;RUNW.c={};for(const k of CLRK)RUNW.c[k]=clrOf(k);RUNW.tot=typeof dunClears==='function'?dunClears():0}
 if(SCREEN==='village'&&RUNW.c){const gain={};let any=0;for(const k of CLRK){const g=clrOf(k)-(RUNW.c[k]|0);if(g>0){gain[k]=g;any=1}}
  const tot=(typeof dunClears==='function'?dunClears():0)-(RUNW.tot|0);
  if(tot>0&&RUNW.doc){S.rec=S.rec||{};S.rec.docRun=(S.rec.docRun|0)+tot}
  if(any){sq41Gain(gain);sq44Gain(gain,RUNW.doc)}
  RUNW.c=null;save()}}catch(e){console.error('runw',e)}},600);

/* ===================== #41 「전설의 장비 제작법」 (대장간) =====================
   개방 EP.09 완료. 대장간 「무기 제작」 자리(fcraft)를 누르면 대장장이 대화(대장장이 얼굴 그림은 아직 없음 → 이름만).
   수락 뒤 지정 던전 완주마다 그 재료 1개(최대 5) = S.qitems.m41_*(퀘스트 아이템, 가방 「퀘스트」 탭). 수락 전 완주는 안 셈.
   다 모으면 대장장이에게 → 재료 25개 소모 → ★5 장신구 〈불굴의 증표〉(목걸이 neck, 전설 등급, 능력치 = 목걸이 기본 공식·임시). */
const SQ41T='전설의 장비 제작법',S41A='assets/sq/sq41/';
const M41=[['castle','왕권의 보석','트럼프카드 성'],['ice','영원의 얼음결정','겨울궁전'],['fox','여우신의 영혼석','여우신의 숲'],['mushw','오염된 신성 결정','뒤틀린 버섯숲'],['lotte','사도의 마력 파편','롯데월드']];
const M41IMG={castle:'m_castle',ice:'m_ice',fox:'m_fox',mushw:'m_mush',lotte:'m_lotte'};
for(const [k,n,dn] of M41)QITEM['m41_'+k]={n,d:`${dn}을(를) 완주하면 얻을 수 있는 마력 재료. 대장장이가 전설의 장신구를 만드는 데 필요하다고 했다. (퀘스트 아이템 · 판매·분해·버리기 불가)`,img:S41A+M41IMG[k]+'.png?v=1'};
const SMT=t=>({n:'대장장이',f:'assets/sq/sq41/smith_f.png?v=1',t}); /* 대장장이 얼굴 그림이 없어 임시 실루엣 */
const sq41=()=>sqQ('SQ_041');
const m41N=k=>(S.qitems&&S.qitems['m41_'+k])|0;
const m41All=()=>M41.every(([k])=>m41N(k)>=5);
const m41Txt=()=>M41.map(([k,n])=>`${n} ${m41N(k)}/5`).join(' · ');
function sq41Obj(){const Q=sq41();if(!Q||Q.done||!Q.acc)return;if(m41All())sqObjOf('SQ_041','대장장이에게 제작 재료 전달하기',{plaza:t3Door('forge'),v3:1});else sqObjOf('SQ_041','제작 재료 모으기 — '+m41Txt(),null)}
function sq41Gain(g){const Q=sq41();if(!Q||!Q.acc||Q.done||Q.used)return;S.qitems=S.qitems||{};const got=[];
 for(const [k,n] of M41){const add=Math.min(g[k]|0,5-m41N(k));if(add>0){S.qitems['m41_'+k]=m41N(k)+add;got.push(`${n} ${m41N(k)}/5`)}}
 if(got.length){save();toast('〈전설의 장비 제작법〉 '+got.join(' · '));sq41Obj()}}
async function sq41a(){e4Cut();T2.goal=null;sqSet('SQ_041',{st:'STARTED'});
 await epSay(SMT('마침 잘 왔군.'),ME('무슨 일이에요?'),SMT('얼마 전에 오래된 장비 제작법을 하나 발견했어.'),SMT('제대로 만들 수만 있다면 꽤 쓸 만한 물건이 나올 거야. 문제는 재료지.'));
 await sqCard('SUB QUEST #41',SQ41T,'서브퀘스트 발생!');
 await epSay(ME('어떤 재료가 필요한데요?'),SMT('서로 다른 마력을 품은 재료 다섯 종류가 필요해.'));
 await epSay(NAR('대장장이는 제작에 필요한 재료 목록을 보여준다.<br>'+M41.map(([k,n,d])=>`· ${n} — ${d}`).join('<br>')));
 await epSay(SMT('각각 다섯 개씩 구해 와. 제작비는 받지 않지.'),ME('총 스물다섯 개요?'),SMT('좋은 장비를 만드는 데 그 정도 수고는 필요한 법이야.'));
 S.qitems=S.qitems||{};for(const [k] of M41)S.qitems['m41_'+k]=S.qitems['m41_'+k]|0;
 sqSet('SQ_041',{st:'COLLECT',acc:1,accDay:S.day});sq41Obj();cutEnd();try{render()}catch(e){}}
async function sq41b(){const Q=sq41();e4Cut();T2.goal=null;
 if(!Q.used){await epSay(ME('말씀하신 재료 전부 가져왔어요.'),SMT('전부 구해 왔군. 고생했어.'),SMT('잠시 기다려. 금방 끝낼 테니.'));
  for(const [k] of M41)S.qitems['m41_'+k]=Math.max(0,m41N(k)-5);Q.used=1;Q.st='CRAFTING';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_041&&sv.sq.SQ_041.used)}
 if(!Q.got){await cutFade(1,500);for(let i=0;i<4;i++){try{SFX.play('hit')}catch(e){}await wait(380)}try{SFX.play('genesis')}catch(e){}await cutFade(0,500);
  await epSay(NAR('잠시 후 장신구 제작이 완료된다.'));
  const it=sqGear('neck','불굴의 증표',S41A+'pendant.png?v=1',4);it.wst=5;Q.got=it.id;Q.st='CRAFTED';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_041&&sv.sq.SQ_041.got)}
 await epSay(SMT('완성됐다. 한번 확인해 봐.'));
 if(!Q.shown){await sqItemAcq({top:'NEW EQUIPMENT',title:'★5 장신구 〈불굴의 증표〉 획득!',name:'불굴의 증표',img:S41A+'pendant.png?v=1',desc:'다섯 가지 마력 재료가 하나로 융합된 전설의 펜던트. 모든 직업이 장착할 수 있다.',eq:1,saved:1});Q.shown=1;save()}
 await epSay(ME('감사합니다.'),SMT('모처럼 공들여 만든 물건이니 잘 써 줬으면 좋겠군.'));
 await cutFade(1,500);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});sqObjOf('SQ_041',null,null);await sqCommit(sv=>sv.sq&&sv.sq.SQ_041&&sv.sq.SQ_041.done);epClear();cutEnd();try{render()}catch(e){}
 await sqDone('41',SQ41T,`<span>획득 보상</span><p><img src="${S41A}pendant.png?v=1" alt="">★5 불굴의 증표 × 1</p>`,'좋은 장비를 만드는 데는, 그 정도 수고가 필요한 법이다.');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,500)}
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='fcraft'&&sqFree()&&!SQ.busy){let Q=sq41();
  if(!Q&&S.ep9&&S.ep9.done){Q=S.sq.SQ_041={st:'AVAILABLE',openDay:S.day};save()}
  if(Q&&!Q.done){if(!Q.acc&&['AVAILABLE','STARTED'].includes(Q.st)){sqRun(sq41a);return true}if(Q.acc&&(Q.used||m41All())){sqRun(sq41b);return true}}}return _i(o)}}
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_041;if(!Q||Q.done||SCREEN!=='village'||CUT.on)return;if(Q.st==='STARTED'&&!SQ.busy){Q.st='AVAILABLE';save()}if(Q.acc&&!Q.obj)sq41Obj()}catch(e){}},1500);
QLOG.push({id:'SQ_041',no:'41',t:SQ41T,ic:S41A+'pendant.png?v=1',im:S41A+'pendant.png?v=1',fit:1,d:'대장장이가 오래된 장비 제작법을 발견했다며, 서로 다른 마력을 품은 재료 다섯 종류를 다섯 개씩 구해 오라고 했다.',r:()=>{const Q=sq41();return Q&&Q.acc&&!Q.done?[m41Txt(),'★5 장신구 〈불굴의 증표〉']:['★5 장신구 〈불굴의 증표〉']}});
Object.assign(QLH,{SQ_041:[['ep9'],'EP.09를 마친 뒤 대장간에 들러 보세요']});

/* ===================== #44 「의사맨의 파워업」 (마스터실) =====================
   개방: EP.09 완료 + #09 완료(★4 의사맨) + 의사맨 Lv.80. 의사맨을 파티에 넣고 마스터실 도야에게 말 걸기.
   과제: 수락 뒤 의사맨이 파티에 있는 채로 연세탈모의원 10회·세브란스병원 5회 완주(Q.c={clinic,sev}).
   ★5 의사맨 그림(설정화·도트·얼굴·승급 그림·스킬 이펙트)이 아직 없어서 SCENE 02~03(승급)은 그림이 오면 이어 붙임(DOC5=false 동안 과제 완료 뒤 도야가 기다리라고 함). */
const SQ44T='의사맨의 파워업',DOC5=false;
const sq44=()=>sqQ('SQ_044');
const sq44Open=()=>{const m=docM();return !!(S.ep9&&S.ep9.done)&&!!(S.sq&&S.sq.SQ_009&&S.sq.SQ_009.done)&&!!m&&m.gup==='E'&&m.lv>=80};
const sq44Txt=Q=>`연세탈모의원 ${Math.min(10,Q.c.clinic|0)}/10 · 세브란스병원 ${Math.min(5,Q.c.sev|0)}/5`;
const sq44Ok=Q=>Q&&Q.c&&(Q.c.clinic|0)>=10&&(Q.c.sev|0)>=5;
function sq44Obj(){const Q=sq44();if(!Q||Q.done||!Q.acc)return;sqObjOf('SQ_044',sq44Ok(Q)?'의사맨과 함께 마스터실로 돌아가기':'의사맨과 함께 던전 완주 — '+sq44Txt(Q),sq44Ok(Q)?SQARW.master:null)}
function sq44Gain(g,doc){const Q=sq44();if(!Q||!Q.acc||Q.done||!doc)return;let ch=0;for(const k of ['clinic','sev'])if(g[k]){Q.c[k]=(Q.c[k]|0)+g[k];ch=1}if(ch){save();toast('〈의사맨의 파워업〉 '+sq44Txt(Q));sq44Obj()}}
async function dyDoc(){await dySet('dy44');const P=T2P.ghq3,q=cutSnap(P,T2.x+.06,T2.y+.01);await imgReady(EPA[d9K()]?EPA[d9K()].im:'',2000);cutAct('doc44',d9K(),q[0],q[1],'idle',{free:1});cutFace('doc44',0)}
async function sq44a(){sqSet('SQ_044',{st:'STARTED'});try{await dyDoc();
 await epSay(DO('마스터님.'),DY('왜?'),DO('쟤는 5성인데 저는 왜 4성임?'));
 await sqCard('SUB QUEST #44',SQ44T,'서브퀘스트 발생!');
 await epSay(DY('너도 5성 되고 싶어?'),DO('당연한거 아님????'),DY('그럼 네가 가진 마력부터 좀 끌어올려야겠는데.'),DO('어케하면됨?'),
  DY('지금 상태에서 무작정 파워업을 시키면 몸이 감당하지 못할 수도 있어.'),DY('던전에 좀 더 다니면서 마력을 충분히 끌어올려 봐.'),
  NAR('도야는 의사맨에게 승급을 위한 과제를 제시한다.<br>· 의사맨과 함께 연세탈모의원 10회 완주<br>· 의사맨과 함께 세브란스병원 5회 완주'),
  DO('님 저랑 던전좀 가주셈.'),ME('……알겠어.'));
 sqSet('SQ_044',{st:'TRAIN',acc:1,accDay:S.day,c:{clinic:0,sev:0}});sq44Obj()}finally{dyEnd()}}
async function sq44b(){try{await dyDoc();await epSay(DO('마스터님 다하고왔음.'));await epSay(DY('조금만 더 기다려. 파워업 준비가 아직 덜 끝났어.'))}finally{dyEnd()}}
QLOG.push({id:'SQ_044',no:'44',t:SQ44T,ic:'assets/sq/mf/doc_f0.png?v=1',im:'assets/sq/mf/doc_f0.png?v=1',fit:1,d:'주인공이 5성이 되자 의사맨도 5성이 되고 싶다며 도야에게 파워업을 요구했다. 도야는 의사맨의 마력을 끌어올리기 위해 연세탈모의원과 세브란스병원을 함께 다녀오라고 했다.',r:()=>{const Q=sq44();return Q&&Q.acc&&!Q.done?[sq44Txt(Q),'의사맨 ★5 승급']:['의사맨 ★5 승급']}});
Object.assign(QLH,{SQ_044:[['ep9'],'EP.09를 마친 뒤 Lv.80이 된 ★4 의사맨과 함께 마스터실에 가 보세요']});

/* ===================== #45 「사람은 겉만 봐선 모른다」 (마스터실) =====================
   개방: EP.01 완료 + 의사맨을 파티에 넣고 던전 완주 누적 10회(S.rec.docRun, 이 기능 이후부터 셈). 의사맨을 파티에 넣고 도야에게 말 걸기 → 500골드. */
const SQ45T='사람은 겉만 봐선 모른다',SQ45G=500;
const sq45=()=>sqQ('SQ_045');
async function sq45a(){const Q=sq45();sqSet('SQ_045',{st:'STARTED'});try{await dyDoc();
 if(!Q.gold){await epSay(DY('너, 의사맨이랑은 잘 지내고 있어?'));
  await sqCard('SUB QUEST #45',SQ45T,'서브퀘스트 발생!');
  await epSay(ME('뭐…… 나름대로요.'),DO('저 개유능함.'),DY('쟤가 저래 보여도 마력 잠재력은 꽤 높은 편이야.'),ME('의사맨이요?'),DY('아직 자기 능력을 제대로 활용하지 못하는 것뿐이지.'),
   DO('역시 마스터님은 사람 볼줄 아심.'),DY('그러니까 더 강한 동료가 생기더라도 너무 일찍 포기하지 마.'),DY('꾸준히 성장시키면 나중에 꽤 든든한 동료가 될 거야.'),DO('님 들었음???? 저 버리면 후회함.'));
  cutEmo('me','dots',1400);await wait(600);await epSay(ME('…….'));
  await epSay(NAR('도야가 격려의 의미로 500골드를 건넸다.'));
  goldPay(SQ45G);Q.gold=SQ45G;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_045&&sv.sq.SQ_045.gold);
  await sqPop(`+${numF(SQ45G)} G`,`${numF(SQ45G)}골드를 받았다!`,'#ffd84a')}
 await cutFade(1,500);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_045&&sv.sq.SQ_045.done)}finally{dyEnd()}
 await sqDone('45',SQ45T,`<span>획득 보상</span><p>💰 ${numF(SQ45G)}골드</p>`,'꾸준히 성장시키면, 나중에 꽤 든든한 동료가 될 거야.');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,500)}
QLOG.push({id:'SQ_045',no:'45',t:SQ45T,ic:'assets/sq/mf/doc_f0.png?v=1',im:'assets/sq/mf/doc_f0.png?v=1',fit:1,d:'도야는 의사맨이 저래 보여도 마력 잠재력이 꽤 높다며, 더 강한 동료가 생기더라도 너무 일찍 포기하지 말라고 했다.',r:()=>[numF(SQ45G)+' 골드']});
Object.assign(QLH,{SQ_045:[['ep1'],'의사맨과 함께 던전을 여러 번 완주한 뒤, 의사맨을 데리고 마스터실에 가 보세요']});
/* 마스터실 도야에게 말 걸기: #44 → #45 순서. 다른 도야 대화(메인·#13·#14)가 먼저 가로챘으면 거기로 */
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='gmaster'&&!doyaOut()&&sqFree()&&!SQ.busy&&docIn()){
  let A=sq44();if(!A&&sq44Open()){A=S.sq.SQ_044={st:'AVAILABLE',openDay:S.day};save()}
  if(A&&!A.done){if(!A.acc&&['AVAILABLE','STARTED'].includes(A.st)&&docM().gup==='E'){sqRun(sq44a);return true}if(A.acc&&sq44Ok(A)){sqRun(DOC5?sq44c:sq44b);return true}}
  let B=sq45();if(!B&&S.ep1&&S.ep1.done&&(S.rec&&S.rec.docRun|0)>=10){B=S.sq.SQ_045={st:'AVAILABLE',openDay:S.day};save()}
  if(B&&!B.done){sqRun(sq45a);return true}}return _i(o)}}
async function sq44c(){/* ★5 의사맨 그림이 오면 SCENE 02·03(승급) 채우기 */}
setInterval(()=>{try{const A=S&&S.sq&&S.sq.SQ_044;if(A&&!A.done&&SCREEN==='village'&&!CUT.on){if(A.st==='STARTED'&&!A.acc&&!SQ.busy){A.st='AVAILABLE';save()}if(A.acc&&!A.obj)sq44Obj()}
 const B=S&&S.sq&&S.sq.SQ_045;if(B&&!B.done&&B.st==='STARTED'&&!B.gold&&!SQ.busy&&!CUT.on){B.st='AVAILABLE';save()}}catch(e){}},1500);

/* ===================== #46 「돌아올 사람을 위한 선물」 (길드 1층) =====================
   개방: EP.09 완료 + 파티장 Lv.90. 다른 장면이 없는 날 길드 1층(ghq1)에 새로 들어오면 도야가 다가와 자동 시작.
   보상 ★4 방어구 〈수호자의 망토〉(망토 cape, 영웅 등급, 능력치 = 망토 기본 공식·임시, 사용자 그림 assets/sq/sq46/cloak.png). 장착은 바꾸지 않음. */
const SQ46T='돌아올 사람을 위한 선물',S46IMG='assets/sq/sq46/cloak.png?v=1';
const sq46=()=>sqQ('SQ_046');
async function sq46a(){const Q=sq46();e4Cut();T2.goal=null;sqSet('SQ_046',{st:'STARTED'});const dk=uqActor('doya');await imgReady(UNIQ.doya.ws,3000);
 const st=cutSnap(T2P.ghq1,.86,.36);cutAct('dy46',dk,st[0],st[1],'idle',{free:1,ms:240});const q=cutSnap(T2P.ghq1,T2.x+.07,T2.y-.01);
 await cutWalk('dy46',q[0],q[1],{spd:.12});cutFace('dy46',1);cutFace('me',3);
 if(!Q.got){await epSay(DY('잠깐, 시간 좀 있어?'));
  await sqCard('SUB QUEST #46',SQ46T,'서브퀘스트 발생!');
  await epSay(ME('무슨 일이에요?'),DY('이제 곧 신의 영역으로 갈 거잖아.'),DY('네가 강해진 건 알지만, 상대가 상대인 만큼 준비는 충분히 해두는 게 좋겠어.'),
   NAR('도야는 작은 상자를 건넨다.'),ME('이게 뭔데요?'),DY('예전에 내가 쓰던 방어구야. 지금은 네가 쓰는 게 더 좋을 것 같아서.'));
  const it=sqGear('cape','수호자의 망토',S46IMG,3);it.dy=1;Q.got=it.id;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_046&&sv.sq.SQ_046.got);
  await sqItemAcq({top:'NEW EQUIPMENT',title:'★4 방어구 〈수호자의 망토〉 획득!',name:'수호자의 망토',img:S46IMG,desc:'예전에 길드 마스터 도야가 쓰던 마법사 망토. 은은한 마력이 깃들어 있다.',eq:1,saved:1})}
 await epSay(ME('감사합니다.'),DY('그리고 너무 무리하지는 마.'),DY('이 일이 끝나도 길드는 계속 운영해야 하니까. 돌아와서 할 일이 많아.'),ME('네. 알겠어요.'),NAR('도야는 가볍게 미소 짓는다.'));
 await cutWalk('dy46',st[0],st[1],{spd:.12});for(let i=1;i<=8;i++){CUT.acts.dy46.alpha=1-i/8;await wait(40)}delete CUT.acts.dy46;
 await cutFade(1,500);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_046&&sv.sq.SQ_046.done);epClear();cutEnd();try{render()}catch(e){}
 await sqDone('46',SQ46T,`<span>획득 보상</span><p><img src="${S46IMG}" alt="">★4 수호자의 망토 × 1</p>`,'돌아와서 할 일이 많아.');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,500)}
QLOG.push({id:'SQ_046',no:'46',t:SQ46T,ic:S46IMG,im:S46IMG,fit:1,d:'신과의 결전을 앞두고 도야가 예전에 자신이 쓰던 방어구를 건네며, 돌아와서 할 일이 많으니 너무 무리하지 말라고 했다.',r:()=>['★4 방어구 〈수호자의 망토〉']});
Object.assign(QLH,{SQ_046:[['ep9'],'EP.09를 마치고 파티장이 Lv.90이 되면 길드 1층에 들러 보세요']});

/* ===================== #48 「진짜 의사맨을 찾아라」 (마을광장, 사용자 제안 조건·보상) =====================
   개방: EP.01 완료 + 펫 시스템 해금(petOk) + 세금 3회 납부(S.mtax.cnt). 의사맨을 파티에 넣고 광장에 새로 들어오면 자동 시작.
   진짜는 왼쪽(의사면허를 묻자 「그걸 왜 물어봄?」 — #06 무면허 의료행위). 고른 답은 바로 저장(Q.pick), 정답이면 1,000골드 Q.gold 1회. */
const SQ48T='진짜 의사맨을 찾아라',SQ48G=1000;
const sq48=()=>sqQ('SQ_048');
const DOA=t=>({n:'의사맨 A',f:docF(),t}),DOB=t=>({n:'의사맨 B',f:docF(),t}),MONG=t=>({n:'메타몽',f:'assets/pet/mong1_ic.png?v=1',t});
async function sq48a(){const Q=sq48();e4Cut();T2.goal=null;const dk=d9K();await imgReady(EPA.mongp.im,2000);
 const L=cutSnap(T2P.plaza,T2.x-.09,T2.y),R=cutSnap(T2P.plaza,T2.x+.09,T2.y);
 if(!Q.pick){sqSet('SQ_048',{st:'STARTED'});
  const L0=cutSnap(T2P.plaza,T2.x-.22,T2.y),R0=cutSnap(T2P.plaza,T2.x+.22,T2.y);
  cutAct('dA',dk,L0[0],L0[1],'idle',{free:1});await cutWalk('dA',L[0],L[1],{spd:.12});cutFace('dA',1);cutFace('me',0);
  await epSay(DOA('반갑대머리.'));
  cutAct('dB',dk,R0[0],R0[1],'idle',{free:1});await cutWalk('dB',R[0],R[1],{spd:.12});cutFace('dB',0);
  await epSay(DOB('반갑대머리.'));cutEmo('me','q',1400);await wait(600);await epSay(ME('……?'));
  await sqCard('SUB QUEST #48',SQ48T,'서브퀘스트 발생!');
  await epSay(DOA('님 누구임????'),DOB('님 누구임????'),DOA('제가 진짜 의사맨임.'),DOB('제가 진짜 의사맨임.'),NAR('둘 중 하나는 의사맨으로 변신한 메타몽이 분명하다.'));
  await epSay(ME('둘 다 자기소개 좀 해봐.'),DOA('개유능한 의사맨임.'),DOB('개유능한 의사맨임.'),ME('……그럼 의사면허는 있어?'),DOA('그걸 왜 물어봄?'),DOB('있음.'),NAR('두 의사맨을 번갈아 바라본다.'));
  const v=await sqAsk2('누가 진짜 의사맨일까?',['왼쪽 의사맨이 진짜다.','오른쪽 의사맨이 진짜다.']);Q.pick=v;Q.ok=v===1?1:0;Q.st='PICKED';
  if(Q.ok&&!Q.gold){goldPay(SQ48G);Q.gold=SQ48G}save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_048&&sv.sq.SQ_048.pick)}
 else{if(!CUT.acts.dA)cutAct('dA',dk,L[0],L[1],'idle',{free:1});if(!CUT.acts.dB)cutAct('dB',dk,R[0],R[1],'idle',{free:1})}
 const fake=CUT.acts.dB,poof=async()=>{try{SFX.play('genesis')}catch(e){}sqFlash(350,'#e8c8ff');const x=fake.x,y=fake.y;delete CUT.acts.dB;cutAct('mg48','mongp',x,y,'idle',{free:1});await wait(500)};
 if(Q.ok){await poof();try{MONGA.play()}catch(e){}await epSay(MONG('몽.'));await epSay(DO('역시 님은 저를 잘 아는듯.'),DO('감동받았음. 이거 드셈.'));
  await sqPop(`+${numF(SQ48G)} G`,`${numF(SQ48G)}골드를 받았다!`,'#ffd84a')}
 else{cutEmo('dA','e:angry',1500);await wait(500);await epSay(DO('님 저랑 지금까지 같이 다닌거 맞음????'));await poof();try{MONGA.play()}catch(e){}await epSay(MONG('몽ㅋㅋ'));
  await epSay(DO('개실망임.'),ME('……미안.'))}
 const m=CUT.acts.mg48;if(m){cutAnim('mg48','run');await spotLeave('mg48',.3,.12)}
 delete CUT.acts.dA;await cutFade(1,500);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_048&&sv.sq.SQ_048.done);epClear();T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}
 await sqDone('48',SQ48T,Q.ok?`<span>획득 보상</span><p>💰 ${numF(SQ48G)}골드 (정답)</p>`:'<span>획득 보상</span><p>없음 (오답)</p>',Q.ok?'역시 의사면허는 없었다.':'의사면허가 있다는 쪽이 가짜였다.');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,500)}
QLOG.push({id:'SQ_048',no:'48',t:SQ48T,ic:'assets/sq/mf/doc_f0.png?v=1',im:'assets/pet/mong1_ic.png?v=1',fit:1,d:'광장에 의사맨이 두 명 나타났다. 둘 중 하나는 의사맨으로 변신한 메타몽이었다. 의사면허가 있냐고 묻자 한 명은 「그걸 왜 물어봄?」, 다른 한 명은 「있음.」이라고 대답했다.',r:()=>{const Q=sq48();return[Q&&Q.done?(Q.ok?'정답 1,000골드':'오답 · 보상 없음'):'정답 시 1,000골드']}});
Object.assign(QLH,{SQ_048:[['ep1'],'펫과 세금 납부에 익숙해진 뒤, 의사맨과 함께 마을광장을 걸어 보세요']});

/* ===================== #49 「대머리 공명회」 (마을광장, 공용 대머리 6명) =====================
   개방: 15일 차 + 마을광장 누적 방문 20회(S.rec.plazaN, 다른 장소에서 광장으로 들어올 때 1, 이 기능 이후부터 셈).
   다른 장면이 없는 날 광장에 6명이 둥글게 서 있음 → 가까이 가면 자동 시작. 관람비 최대 500골드(가진 만큼) 강제 차감 Q.paid 1회 → ★3 방어구 〈공명의 머리띠〉(투구 helm, 희귀, 그림은 아직 없어 기존 투구 아이콘).
   공명 장면은 사용자 포즈 시트(pr0~5: 기본·팔 벌림·번쩍)와 반짝임 이펙트(육각형 → 채움 → 마법진 → 흩어짐, SQ49.fx)로 그림, 걷는 장면만 걷는 시트(pb)로 바꿈. */
const SQ49T='대머리 공명회',SQ49G=500,SQ49C=[.56,.60];
const G49A=t=>({n:'대머리 전원',f:'assets/npc/pb/f0_1.png?v=1',t}),G49=(t,e=0,i=3)=>PBF(i,t,e,i===3?'대머리':'대머리 '+(i+1)),sq49=()=>sqQ('SQ_049'),SQ49={pan:null,t:0,fx:null,run:0};
/* 2026-12-30 사용자 그림: 공명회 포즈 시트(기본·팔 벌림+반짝·크게 번쩍, tools/pb49cut.py) + 반짝임 이펙트(tools/sq49fx.py, 256칸 4×3) */
for(let k=0;k<6;k++)EPA['pr'+k]={im:'assets/npc/pb/r'+k+'.webp?v=1',cw:260,ch:260,ref:172,foot:6,runR:0,F:{idle:[0],stand:[0],open:[1],shine:[2]}};
const S49FX='assets/sq/sq49/fx.webp?v=1',S49BAND='assets/sq/sq49/band.png?v=1';
/* 그릴 것: SQ49.fx={hex:[칸,알파],star:[칸,알파],big:알파} — 육각형은 정수리 여섯 점에 꼭짓점을 맞춤 */
function s49Fx(x,k,cx,cy,w,h,al){const im=GIMG(S49FX);if(!im.complete||!im.naturalWidth||al<=0)return;x.save();x.globalAlpha=Math.min(1,al);x.drawImage(im,(k%4)*256,Math.floor(k/4)*256,256,256,cx-w/2,cy-h/2,w,h);x.restore()}
const sq49Pos=()=>Array.from({length:6},(_,i)=>{const a=i/6*Math.PI*2-Math.PI/2;return cutSnap(T2P.plaza,SQ49C[0]+Math.cos(a)*.045,SQ49C[1]+Math.sin(a)*.06)});
function sq49Npc(){sq49Pos().forEach((p,i)=>{if(!CUT.acts['g49_'+i]){const a=cutAct('g49_'+i,'pr'+i,p[0],p[1],'idle',{free:1,ms:700});a.flip=p[0]>SQ49C[0]?1:0;if(i===0)a.mark=1}})}
const sq49Clear=()=>{for(let i=0;i<6;i++)delete CUT.acts['g49_'+i]};
/* 육각형·마법진은 바닥(발밑)에 깔고 사람 뒤로(cutDraw 아래층), 정수리 별은 사람 위로(t2Draw 뒤) */
function s49Pts(r){const ids=SQ49.ids||['g49_0','g49_1','g49_2','g49_3','g49_4','g49_5'],P=[];for(const id of ids){const a=CUT.acts[id];if(a)P.push([r.ox+a.x*r.w,r.oy+a.y*r.h])}return P}
{const _c=cutDraw;cutDraw=function(x,r,t,layer){try{const F=SQ49.fx;if(layer!==1&&F&&F.hex&&T2.pan==='plaza'){const P=s49Pts(r);if(P.length===6){
  const cx=P.reduce((s,p)=>s+p[0],0)/6,cy=P.reduce((s,p)=>s+p[1],0)/6,rx=Math.max(...P.map(p=>Math.abs(p[0]-cx))),ry=(P[3][1]-P[0][1])/2,big=F.hex[0]===10?1.3:1;
  s49Fx(x,F.hex[0],cx,cy,256*(2*rx)/115*big,256*(2*ry)/106*big,F.hex[1])}}}catch(e){}return _c.apply(this,arguments)}}
{const _d=t2Draw;t2Draw=function(){const r0=_d.apply(this,arguments);try{const F=SQ49.fx;if(F&&F.star&&(T2.pan==='plaza'||SQ49.any)){const cv=$('#town2'),x=cv&&cv.getContext('2d'),r=t2Rect();if(x&&r){
  const P=s49Pts(r),hy=r.h*.085;x.save();x.globalCompositeOperation='lighter';
  for(const p of P)s49Fx(x,F.star[0],p[0],p[1]-hy*1.05,r.h*.07,r.h*.07,F.star[1]*(.8+.2*Math.sin(performance.now()/140+p[0])));
  x.restore()}}}catch(e){}return r0}}
async function sq49a(){const Q=sq49();SQ49.run=1;e4Cut();T2.goal=null;sqSet('SQ_049',{st:'STARTED'});for(let i=0;i<6;i++){await imgReady(EPA['pr'+i].im,2000);await imgReady(EPA['pb'+i].im,2000)}await imgReady(S49FX,2000);sq49Npc();CUT.acts.g49_0.mark=0;
 const q=cutSnap(T2P.plaza,SQ49C[0],SQ49C[1]+.13);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',0);await cutCam(SQ49C[0],SQ49C[1],600);
 if(!Q.paid&&!Q.got){await epSay(NAR('대머리 여섯 명이 서로를 바라보며 둥글게 모여 있다. 걸음을 멈추고 지켜본다.'));
  await sqCard('SUB QUEST #49',SQ49T,'서브퀘스트 발생!');
  const OP=i=>()=>{cutAnim('g49_'+i,'open');try{SFX.play('ui')}catch(e){}};
  await epSay(Object.assign(G49('반짝.',0,0),{on:OP(0)}),Object.assign(G49('반짝.',0,1),{on:OP(1)}),Object.assign(G49('번쩍.',0,2),{on:OP(2)}),Object.assign(G49('번쩍.',0,3),{on:OP(3)}),Object.assign(G49('반짝번쩍.',1,4),{on:OP(4)}),Object.assign(G49('공명 시작함.',0,5),{on:OP(5)}));
  await epSay(NAR('대머리들이 동시에 눈을 감는다.'));
  SQ49.fx={star:[1,0]};for(let k=0;k<=12;k++){SQ49.fx.star[1]=k/12;await wait(40)}
  SQ49.fx.hex=[8,0];for(let k=0;k<=15;k++){SQ49.fx.hex[1]=k/15;await wait(45)}await wait(400);
  SQ49.fx.hex=[9,1];try{SFX.play('ui')}catch(e){}await wait(700);
  await epSay(Object.assign(G49A('반짝!!!!!!!! 번쩍!!!!!!!!'),{on:()=>{for(let i=0;i<6;i++)cutAnim('g49_'+i,'shine');SQ49.fx={hex:[10,1],star:[2,1]};try{SFX.play('genesis')}catch(e){}sqFlash(700,'rgba(255,215,90,.55)');D_shake()}}));
  await wait(300);SQ49.fx={hex:[11,1],star:[3,1]};for(let k=14;k>=0;k--){SQ49.fx.hex[1]=SQ49.fx.star[1]=k/14;await wait(60)}SQ49.fx=null;
  for(let i=0;i<6;i++)cutAnim('g49_'+i,'idle');
  cutEmo('me','dots',1400);await wait(500);await epSay(ME('……뭐 하는 거지?'));
  /* SCENE 02 */
  const a=CUT.acts.g49_3;a.k='pb3';const p=cutSnap(T2P.plaza,T2.x+.06,T2.y-.01);await cutWalk('g49_3',p[0],p[1],{spd:.12});cutFace('g49_3',0);cutFace('me',3);
  await epSay(G49('님 잘봤음?',1),ME('뭘 본 건데요?'),G49('대머리 공명회임.',0),G49('관람비 500골드임.',0),ME('제가 보고 싶어서 본 게 아닌데요?'),G49('봤잖음.',0));
  await epSay(NAR('대머리는 관람비 명목으로 골드를 가져갔다.'));
  Q.paid=goldTake(SQ49G);Q.paidSet=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_049&&sv.sq.SQ_049.paidSet);try{SFX.play('coin')}catch(e){}
  await sqPop(`-${numF(Q.paid)} G`,`${numF(Q.paid)}G를 빼앗겼습니다!`,'#ff5a5a')}
 if(!CUT.acts.g49_3){sq49Npc()}
 /* SCENE 03 */
 await epSay(G49('아 맞다. 관람객 특전 드림.',1));
 if(!Q.got){const it=sqGear('helm','공명의 머리띠',S49BAND,2);Q.got=it.id;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_049&&sv.sq.SQ_049.got);
  await sqItemAcq({top:'NEW EQUIPMENT',title:'★3 방어구 〈공명의 머리띠〉 획득!',name:'공명의 머리띠',img:S49BAND,desc:'대머리 공명회 관람객 특전. 정수리의 공명을 조금 나눠 받은 듯한 머리띠.',eq:1,saved:1})}
 await epSay(G49('다음 공연도 보러오셈.',1));
 T2.camX=T2.camY=null;await Promise.all(sq49Pos().map((p,i)=>{const id='g49_'+i,a=CUT.acts[id];if(!a)return;a.k='pb'+i;const ang=i/6*Math.PI*2-Math.PI/2;return spotLeave(id,Math.cos(ang)*.3,.1)}));
 cutEmo('me','dots',1400);await wait(600);await epSay(ME('…….'));
 SQ49.fx=null;sq49Clear();await cutFade(1,500);Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_049&&sv.sq.SQ_049.done);epClear();cutEnd();try{render()}catch(e){}
 await sqDone('49',SQ49T,`<span>결과</span><p>💸 관람비 ${numF(Q.paid|0)}골드</p><p><img src="${S49BAND}" alt="">★3 공명의 머리띠 × 1</p>`,'보고 싶어서 본 게 아니었다. 그래도 봤다.');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,500)}
function D_shake(){try{const cv=$('#town2');if(!cv)return;cv.animate([{transform:'translate(0,0)'},{transform:'translate(5px,-3px)'},{transform:'translate(-4px,3px)'},{transform:'translate(0,0)'}],{duration:380})}catch(e){}}
QLOG.push({id:'SQ_049',no:'49',t:SQ49T,ic:'assets/npc/pb/f3_1.png?v=1',im:S49BAND,fit:1,d:'마을광장에 둥글게 모인 대머리 여섯 명이 정수리를 빛내며 공명회를 열었다. 끝나자 관람비 500골드를 가져가더니, 관람객 특전이라며 머리띠를 주고 흩어졌다.',r:()=>['관람비 최대 500골드','★3 방어구 〈공명의 머리띠〉']});
Object.assign(QLH,{SQ_049:[[],'15일 차가 지나고 마을광장을 자주 오가다 보면 이상한 모임을 보게 될지도 몰라요']});

/* ---------- #46·#48·#49 발동(장소에 들어올 때) ---------- */
function sqMorePoll(){try{if(typeof S==='undefined'||!S||!S.roster||typeof T2==='undefined')return;S.sq=S.sq||{};S.sqBlk=S.sqBlk||{};S.rec=S.rec||{};const pan=SCREEN==='village'&&!D?T2.pan:null,now=performance.now();
 if(pan!==SQ49.pan){if(pan==='plaza'&&SQ49.pan&&SQ49.pan!=='plaza'){S.rec.plazaN=(S.rec.plazaN|0)+1;save()}SQ49.pan=pan;SQ49.t=now;SQ49.ent=1}
 if(!SQ.busy)SQ49.run=0;
 /* 그 장소에서 다른 장면이 먼저 돌면 그날은 미룸 */
 for(const [id,p] of [['SQ_046','ghq1'],['SQ_048','plaza'],['SQ_049','plaza']]){const Q=S.sq[id];if(Q&&!Q.done&&Q.st==='AVAILABLE'&&pan===p&&(CUT.on||SQ.busy)&&!SQ49.run&&S.sqBlk[id]!==S.day){S.sqBlk[id]=S.day;save()}}
 /* 개방 */
 if(!S.sq.SQ_046&&S.ep9&&S.ep9.done&&sqLead()&&sqLead().lv>=90){S.sq.SQ_046={st:'AVAILABLE',openDay:S.day};save()}
 if(!S.sq.SQ_048&&S.ep1&&S.ep1.done&&petOk()&&(S.mtax&&S.mtax.cnt|0)>=3){S.sq.SQ_048={st:'AVAILABLE',openDay:S.day};save()}
 if(!S.sq.SQ_049&&(S.day|0)>=15&&(S.rec.plazaN|0)>=20){S.sq.SQ_049={st:'AVAILABLE',openDay:S.day};save()}
 for(const id of ['SQ_046','SQ_048','SQ_049']){const Q=S.sq[id];if(Q&&!Q.done&&Q.st==='STARTED'&&!SQ.busy&&!CUT.on&&!Q.got&&!Q.pick&&!Q.paidSet){Q.st='AVAILABLE';save()}}
 /* #49 무리 세우기·치우기 */
 const Q49=S.sq.SQ_049,show49=Q49&&!Q49.done&&pan==='plaza'&&(Q49.st!=='AVAILABLE'||S.sqBlk.SQ_049!==S.day)&&sqFree()&&now-SQ49.t>2000;
 if(!CUT.on&&!SQ.busy){if(show49&&!CUT.acts.g49_0)sq49Npc();else if(!show49&&CUT.acts.g49_0&&!SQ49.run)sq49Clear()}
 if(!pan||!sqFree()||!sqVil()||SQ.busy||now-SQ49.t<900)return;
 const Q46=S.sq.SQ_046;if(pan==='ghq1'&&SQ49.ent&&Q46&&!Q46.done&&(Q46.st!=='AVAILABLE'||S.sqBlk.SQ_046!==S.day)){SQ49.ent=0;return sqRun(sq46a)}
 const Q48=S.sq.SQ_048;if(pan==='plaza'&&SQ49.ent&&Q48&&!Q48.done&&docIn()&&(Q48.st!=='AVAILABLE'||S.sqBlk.SQ_048!==S.day)){SQ49.ent=0;return sqRun(sq48a)}
 if(show49&&CUT.acts.g49_0&&Math.hypot((T2.x-SQ49C[0])*1.33,T2.y-SQ49C[1])<.13){return sqRun(sq49a)}
 if(pan)SQ49.ent=0;
 }catch(e){console.error('sqMorePoll',e)}}
setInterval(sqMorePoll,300);
