/* ===================== SUB QUEST #19 「고양이를 찾습니다」(가제) (2026-12-31 사용자 기획서) =====================
   개방: ★5 카프네(kafne) 획득(파티 편성 무관). 시작: 마을광장에 임시로 선 카프네(sqSpot act kf19, ! 표시)에게 말 걸기.
   S.sq.SQ_019 = {st AVAILABLE→STARTED→SEARCH→COMPLETED, got, itemId}. 완료 조건 = ★3 펫 반이(bani) 보유(원래 펫 얻는 방법으로만, 이미 있으면 바로 됨) + 카프네에게 말 걸기.
   보상 ★4 무기(종류·이름 미정 → 카프네에게 맞는 지팡이 「새벽꽃 지팡이」 임시, 대장간 지팡이 공식) 인벤토리로(장착 안 함). 반이는 그대로 내 펫.
   대사는 기획서 원문 그대로, 행동 묘사는 NAR. */
const sq19=()=>sqQ('SQ_019'),SQ19T='고양이를 찾습니다',SQ19W='새벽꽃 지팡이';SQIDS.push('SQ_019');
const KF19=UQS('kafne'),S19P=[.56,.70];
EPA.bani19={im:'assets/pet/bani.png?v=3',cw:64,ch:64,ref:118,foot:3,runR:1,F:{idle:[0,1,2,3],stop:[0],run:[4,5,6,7,8,9],fw:[4,5,6,7,8,9],bw:[4,5,6,7,8,9]}};
const s19Has=()=>(S.pets||[]).includes('bani');
const s19Obj=Q=>sqObjOf('SQ_019',s19Has()?'마을광장의 카프네에게 대화하기':'빨간 목도리를 두른 턱시도 고양이 찾기',s19Has()?{plaza:cutSnap(T2P.plaza,S19P[0],S19P[1]),v3:1}:null);
const SQ19C=sqSpot({id:'SQ_019',act:'kf19',sheet:()=>uqActor('kafne'),pan:'plaza',pos:()=>cutSnap(T2P.plaza,S19P[0],S19P[1]),nm:'카프네',
 open:()=>hasUq('kafne'),here:Q=>['AVAILABLE','SEARCH'].includes(Q.st),talk:Q=>Q.st==='AVAILABLE'?sq19a(Q):sq19b(Q),fix:Q=>{if(Q.st==='STARTED'){Q.st='AVAILABLE';save()}}});
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_019;if(Q&&Q.st==='SEARCH'&&!CUT.on){const t=s19Has()?'마을광장의 카프네에게 대화하기':'빨간 목도리를 두른 턱시도 고양이 찾기';if(Q.obj!==t)s19Obj(Q)}}catch(e){}},1200);
async function sq19a(Q){spotCut(SQ19C);T2.goal=null;await imgReady(UNIQ.kafne.ws,3000);Q.st='STARTED';save();await spotGo(SQ19C);sqBgm('ep0silly');
 await epSay(KF19('고양이를 잃어버렸어.'));
 await sqCard('SUB QUEST #19',SQ19T,'서브퀘스트 발생!');
 await epSay(KF19('좀 찾아줘.'),IN('저번엔 하프더니 이번엔 고양이인가.'),ME('어디서 잃어버렸는데요?'),KF19('그걸 알면 내가 찾았을거야..'),IN('틀린 말은 아닌데….'),ME('그럼 어떻게 생겼는지는 알려주세요.'),KF19('빨간 목도리를 두른 턱시도냥이야.'),KF19('보면 바로 알아볼 수 있을 거야.'));
 Q.st='SEARCH';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_019&&sv.sq.SQ_019.st==='SEARCH');
 epClear();sqBgm(undefined);T2.camX=T2.camY=null;cutEnd();
 await sqCard('SUB QUEST #19','퀘스트 갱신','빨간 목도리를 두른 턱시도 고양이 찾기');s19Obj(Q);
 if(s19Has())toast('🐈 이미 반이가 있어요! 카프네에게 다시 말을 걸어 보세요')}
async function sq19b(Q){spotCut(SQ19C);T2.goal=null;await imgReady(UNIQ.kafne.ws,3000);await spotGo(SQ19C);
 if(!s19Has()){await epSay(KF19('빨간 목도리를 두른 턱시도냥이야.'));epClear();cutEnd();return}
 sqBgm('ep0silly');await imgReady(EPA.bani19.im,2000);const pv=S.petOn;
 try{S.petOn=null;
  await epSay(NAR('반이가 주인공 옆에 등장한다.'));
  {const b=cutAct('bani19','bani19',T2.x+.035,T2.y+.01,'idle',{ms:220});b.flip=0}
  await wait(500);await epSay(NAR('카프네가 빨간 목도리를 두른 고양이의 모습을 확인한다.'));cutEmo('kf19','e:heart',1200);await wait(900);
  if(!Q.got){await epSay(KF19('반이가 맞네. 고마워.'));
   await epSay(NAR('카프네가 고양이를 찾아준 보답으로 주인공에게 무기를 건넨다.'));try{SFX.play('open')}catch(e){}
   const it=sqWpnMake('w_staff',4,SQ19W,'assets/i/staff.png?v=1','sq19');Object.assign(Q,{got:1,itemId:it.id});save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_019&&sv.sq.SQ_019.got)}
  const it=S.items.find(x=>x.id===Q.itemId);if(it&&!Q.shown){await sqWpnAcq(4,'assets/i/staff.png?v=1',it,'고양이를 찾아준 보답으로 카프네가 건넨 지팡이. 무기(지팡이)');Q.shown=1;save()}}
 catch(e){console.error('sq19',e)}
 finally{S.petOn=pv;delete CUT.acts.bani19}
 sqObjOf('SQ_019',null,null);
 await spotEnd(SQ19C,'19',SQ19T,`<span>획득 보상</span><p>🌸 ★4 ${SQ19W} × 1</p>`,'빨간 목도리는 금방 눈에 띄었다.')}
QLOG.push({id:'SQ_019',no:'19',t:SQ19T,ic:UNIQ.kafne.face,im:'assets/pet/bani_ic.png?v=1',fit:1,d:'카프네가 잃어버린 고양이는 빨간 목도리를 두른 턱시도냥 반이였다. 반이를 데려가자 보답으로 지팡이를 건넸다.',r:()=>['★4 '+SQ19W+' × 1']});
Object.assign(QLH,{SQ_019:[[],'새벽꽃의 치유사를 동료로 맞이한 뒤 마을광장에 가 보세요']});
SQTEST[19]=()=>{giveUqT('kafne');toast('광장에 카프네가 있어요 (반이 펫이 있어야 끝낼 수 있음)')};
