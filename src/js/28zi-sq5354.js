/* ===================== 서브퀘 #53 「대머리가 복사가 된다고」 · #54 「대머리 감정평가사」 (2026-12-30 사용자 기획서) =====================
   대사는 기획서 원문 그대로. 행동 묘사는 해설 상자 NAR. 자리 NPC 틀은 28zf-sqnpc.js의 sqSpot. */
SQIDS.push('SQ_053','SQ_054');

/* ===================== #53 (수상한 비밀창고) =====================
   개방: 비밀창고에서 캐릭터 소환 누적 30명(가마솥 연성 S.alN + 감자 10연성 S.alc10N×10).
   시작: 다른 이벤트가 없는 날 창고에 들어오면 가마솥 근처에 공용 대머리(무작위) → 말 걸기.
   복제 대머리는 같은 그림 배우 c53b, 나타날 때 보라 번쩍 + 공명회 반짝임 이펙트(SQ49.fx). 보상 없음. */
const SQ53T='대머리가 복사가 된다고',SQ53N=30,alcChar=()=>(S.alN|0)+10*(S.alc10N|0);
const B53=(t,e=0)=>{const Q=sqQ('SQ_053');return PBF(Q&&Q.pb!=null?Q.pb:0,t,e)},C53=(t,e=0)=>{const Q=sqQ('SQ_053');return PBF(Q&&Q.pb!=null?Q.pb:0,t,e,'복제 대머리')};
const SQ53C=sqSpot({id:'SQ_053',act:'b53',sheet:Q=>'pb'+pbPick(Q),pan:'lab',pos:()=>cutSnap(T2P.lab,.60,.62),nm:'대머리',
 open:()=>alcChar()>=SQ53N,talk:()=>sq53a(),fix:Q=>{if(Q.st==='STARTED'){Q.st='AVAILABLE';save()}}});
async function sq53a(){const Q=spotQ(SQ53C),k=pbPick(Q);spotCut(SQ53C);T2.goal=null;await imgReady(EPA['pb'+k].im,3000);await imgReady(S49FX,2000);sqSet('SQ_053',{st:'STARTED'});await spotGo(SQ53C);
 await epSay(B53('님 저 엄청난 마법 개발했음.',1));
 await sqCard('SUB QUEST #53',SQ53T,'서브퀘스트 발생!');
 await epSay(ME('무슨 마법인데요?'),B53('자기복제임.',0));
 await epSay(NAR('대머리가 마법을 시전하자 똑같은 외형의 대머리가 한 명 더 나타난다.'));
 const a=CUT.acts.b53,q=cutSnap(T2P.lab,a.x+.08,a.y);cutEmo('b53','e:shine',1400);await wait(500);
 const c=cutAct('c53b','pb'+k,q[0],q[1],'idle',{free:1});c.alpha=0;c.flip=1;SQ49.ids=['c53b'];SQ49.any=1;SQ49.fx={star:[2,1]};
 try{SFX.play('genesis')}catch(e){}sqFlash(600,'rgba(190,120,255,.55)');for(let i=1;i<=10;i++){c.alpha=i/10;await wait(40)}
 for(let i=12;i>=0;i--){SQ49.fx.star[1]=i/12;await wait(45)}SQ49.fx=null;SQ49.ids=null;SQ49.any=0;
 cutEmo('me','ex',1100);
 await epSay(B53('대머리가 복사가 된다고!!!!!!',2),C53('반갑대머리.',1),B53('반갑대머리.',1),ME('신기하긴 하네요.'),B53('이제 복제한 저한테 일을 시키면 됨.',0),B53('님 대신 출근좀 하셈.',0),C53('싫음.',0),B53('왜요????',2),C53('일하기싫음.',0));
 cutEmo('b53','sweat',1400);await epSay(B53('하.. 나랑 성격까지 똑같음.',3));
 await epSay(NAR('복제 대머리는 원본 대머리에게 용돈을 요구하기 시작한다.'));
 cutEmo('c53b','e:angry',1300);await wait(400);
 await epSay(B53('아 망했음. 백수 한명 더 생김.',3));
 await epSay(NAR('두 대머리는 서로에게 일을 하라고 주장하며 창고를 떠난다.'));
 await Promise.all([spotExit('b53',.1),(async()=>{await wait(350);await spotExit('c53b',.1)})()]);
 cutEmo('me','dots',1300);await wait(500);await epSay(ME('…….'));
 await spotEnd(SQ53C,'53',SQ53T,'<span>획득 보상</span><p>없음</p>','백수가 한 명 더 생겼다.')}
QLOG.push({id:'SQ_053',no:'53',t:SQ53T,ic:'assets/npc/pb/f1_1.png?v=1',im:'assets/npc/pb/f1_2.png?v=1',fit:1,d:'수상한 비밀창고에서 대머리가 자기복제 마법을 보여 줬다. 복제한 대머리에게 출근을 시키려 했지만, 성격까지 똑같아서 일하기 싫다고 한다. 백수가 한 명 더 생겼다.',r:()=>['없음']});
Object.assign(QLH,{SQ_053:[[],'수상한 비밀창고에서 동료를 많이 불러내다 보면 누군가 찾아올지도 몰라요']});

/* ===================== #54 (마을광장, 감정평가사 대머리) =====================
   개방: 던전에서 장비 누적 20개 획득(S.rec.eqN — 던전 안에 있는 동안 가방에 새로 들어온 장비만 셈, 이 기능 이후부터).
   그림: 2026-12-30 사용자 시트(tools/sq54cut.py) — 몸 8칸(앞·옆·뒤·안경 올리기·손가락·돋보기·정수리·화남), 얼굴 f0~3(으쓱·웃음·물음·화남).
   대머리 2 = 공용 대머리 무작위. 선택 3개 어느 것이든 같은 보상: ★3 투구 〈감정평가사의 안경〉(이름은 기획서 제안 그대로). */
const SQ54T='대머리 감정평가사',S54='assets/sq/sq54/',S54G=S54+'glass.png?v=1',SQ54N=20;
EPA.ap54={im:S54+'bald.webp?v=1',cw:260,ch:260,ref:172,foot:6,runR:0,F:{idle:[0],stand:[0],side:[1],back:[2],glass:[3],point:[4],loupe:[5],head:[6],angry:[7],run:[1],walk:[1]}};
const A54=(t,e=0,n='대머리')=>({n,f:S54+'f'+e+'.png?v=1',t}),AP54=(t,e=0)=>A54(t,e,'감정평가사'),D54=(t,e=0)=>{const Q=sqQ('SQ_054');return PBF(Q&&Q.pb!=null?Q.pb:0,t,e,'대머리 2')};
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.roster||!Array.isArray(S.items))return;S.rec=S.rec||{};const mx=S.items.reduce((m,it)=>Math.max(m,+it.id||0),0);
 if(S.rec.eqMax==null){S.rec.eqMax=mx;return}if(mx>S.rec.eqMax){if(D&&SCREEN!=='village')S.rec.eqN=(S.rec.eqN|0)+S.items.filter(it=>(+it.id||0)>S.rec.eqMax).length;S.rec.eqMax=mx}}catch(e){}},400);
const SQ54C=sqSpot({id:'SQ_054',act:'ap54',sheet:()=>'ap54',pan:'plaza',pos:()=>cutSnap(T2P.plaza,.30,.64),nm:'감정평가사 대머리',
 open:()=>(S.rec&&S.rec.eqN|0)>=SQ54N,talk:()=>sq54a(),fix:Q=>{if(Q.st==='STARTED'&&!Q.pick){Q.st='AVAILABLE';save()}},
 resume:(Q,pan)=>Q.pick&&!Q.done&&pan==='plaza'?(async()=>{await imgReady(EPA.ap54.im,3000);spotCut(SQ54C);await spotGo(SQ54C);await sq54r(Q)}):null});
async function sq54a(){const Q=spotQ(SQ54C),k=pbPick(Q);spotCut(SQ54C);T2.goal=null;await imgReady(EPA.ap54.im,3000);await imgReady(EPA['pb'+k].im,3000);sqSet('SQ_054',{st:'STARTED'});await spotGo(SQ54C);
 cutAnim('ap54','glass');await epSay(A54('님 저 감정평가사임.',0));
 await sqCard('SUB QUEST #54',SQ54T,'서브퀘스트 발생!');
 cutAnim('ap54','loupe');await epSay(A54('귀중품 보면 얼마짜린지 바로 알수있음.',0),ME('정말요?'));
 cutAnim('ap54','head');await epSay(A54('제 정수리 감정가 얼마게요?',1),ME('……얼마인데요?'),A54('측정불가임.',0),A54('세상에 하나뿐인 명품임.',1));cutAnim('ap54','idle');
 await epSay(NAR('그때 지나가던 대머리가 말을 건다.'));
 const a=CUT.acts.ap54,p=cutSnap(T2P.plaza,a.x+.16,a.y),f=cutSnap(T2P.plaza,Math.min(.97,a.x+.36),a.y);cutAct('d54','pb'+k,f[0],f[1],'idle',{free:1});await cutWalk('d54',p[0],p[1],{spd:.16});cutFace('d54',3);
 await epSay(D54('님 저거랑 제 정수리 똑같이 생겼는데요.',0));
 cutAnim('ap54','angry');await epSay(AP54('님껀 짝퉁임.',3));cutEmo('d54','q',1300);await epSay(D54('????',2));
 await epSay(NAR('두 대머리가 서로의 정수리를 비교하기 시작한다.'));
 cutAnim('ap54','glass');await epSay(AP54('제꺼가 광택 더좋음.',0),D54('조명빨임.',4));cutAnim('ap54','head');await epSay(AP54('자연광에서도 개빛남.',1));cutAnim('ap54','idle');
 await epSay(NAR('결국 두 대머리는 주인공에게 감정을 부탁한다.'));
 const v=await sqAsk2('어느 정수리가 더 빛날까?',['왼쪽 정수리가 더 빛난다.','오른쪽 정수리가 더 빛난다.','둘 다 똑같다.']);
 Q.pick=v;Q.st='PICKED';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_054&&sv.sq.SQ_054.pick);await sq54r(Q)}
async function sq54r(Q){
 if(!CUT.acts.d54){const a=CUT.acts.ap54,p=cutSnap(T2P.plaza,a.x+.16,a.y);cutAct('d54','pb'+pbPick(Q),p[0],p[1],'idle',{free:1});cutFace('d54',3)}
 const v=Q.pick;
 /* 진 쪽(①이면 오른쪽 대머리 2, ②면 왼쪽 감정평가사, ③이면 둘 다)이 결과에 불복 */
 if(v===1){cutEmo('d54','e:angry',1500);await epSay(D54('님 감정평가 개못함.',4))}
 else if(v===2){cutAnim('ap54','angry');await epSay(AP54('님 감정평가 개못함.',3))}
 else{cutAnim('ap54','angry');cutEmo('d54','e:angry',1500);await epSay(AP54('님 감정평가 개못함.',3),D54('님 감정평가 개못함.',4))}
 cutAnim('ap54','glass');await epSay(AP54('이거 쓰고 보는 연습좀 하셈.',0));cutAnim('ap54','idle');
 if(!Q.got){const it=sqGear('helm','감정평가사의 안경',S54G,2);Q.got=it.id;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_054&&sv.sq.SQ_054.got);
  await sqItemAcq({top:'NEW EQUIPMENT',title:'3성 방어구 〈감정평가사의 안경〉 획득!',name:'감정평가사의 안경',img:S54G,desc:'감정평가사 대머리가 준 금테 안경. 이거 쓰고 보는 연습좀 하라고 한다.',eq:1,saved:1})}
 await epSay(NAR('두 대머리는 계속 말다툼을 하며 광장을 떠난다.'));
 cutAnim('ap54','side');await Promise.all([spotLeave('ap54',-.3,.1),(async()=>{await wait(200);await spotLeave('d54',-.3,.1)})()]);
 await spotEnd(SQ54C,'54',SQ54T,`<span>획득 보상</span><p><img src="${S54G}" alt="">★3 감정평가사의 안경 × 1</p>`,'정수리 감정은 어렵다.')}
QLOG.push({id:'SQ_054',no:'54',t:SQ54T,ic:S54+'f0.png?v=1',im:S54G,fit:1,d:'광장에서 감정평가사 대머리를 만났다. 자기 정수리는 측정불가의 명품이라더니, 지나가던 대머리와 누구 정수리가 더 빛나는지 감정을 부탁받았다.',r:()=>['★3 방어구 〈감정평가사의 안경〉']});
Object.assign(QLH,{SQ_054:[[],'던전에서 장비를 많이 모은 뒤 마을광장에 들러 보세요']});
