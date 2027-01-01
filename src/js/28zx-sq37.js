/* ===================== SUB QUEST #37 「헌 치치 줄게 새 치치 다오」 (2026-12-31 사용자 기획서) =====================
   ※ 펫 치치 = PETS.deer(★3), 황금치치 = PETS.gdeer(★4) — 그림 assets/pet/deer·gdeer(.png 64칸 10개·_ic.png). 2027-01-01 키를 기존 펫에 맞춤(예전 코드는 없는 키 chichi·gchichi를 기다려 안 열렸음).
     황금치치는 보스 드랍 펫 목록에도 그대로 있음(이미 가진 경우 보상은 획득 창만 뜨고 중복 지급 없음).
   개방: 치치와 함께 끝낸 던전 150회(S.petClr.deer — #31이 세는 펫별 완주, 중도 귀환·패배 제외, 다른 펫으로 바꿔도 유지).
   시작: 그 뒤 치치를 데리고(S.petOn==='deer') 마을광장에 들어오면 자동(sqAuto). 다른 광장 장면이 먼저면 다음 날.
   S.sq.SQ_037 = {st AVAILABLE→COMPLETED, got}. 보상 = 황금치치 1마리 추가(동행 펫은 그대로, 치치도 그대로). 대사는 기획서 원문 그대로. */
const sq37=()=>sqQ('SQ_037'),SQ37T='헌 치치 줄게 새 치치 다오',SQ37N=150;SQIDS.push('SQ_037');
const s37Ok=()=>!!(PETS.deer&&PETS.gdeer);
const s37Pet=(k,id)=>{EPA[id]={im:'assets/pet/'+k+'.png?v=2',cw:64,ch:64,ref:118,foot:3,runR:1,F:{idle:[0,1,2,3],stop:[0],run:[4,5,6,7,8,9],fw:[4,5,6,7,8,9],bw:[4,5,6,7,8,9]}};return id};
const CC37=t=>({n:'치치',f:'assets/pet/deer_ic.png?v=2',t});
sqAuto({id:'SQ_037',pan:'plaza',open:()=>s37Ok()&&((S.petClr&&S.petClr.deer)|0)>=SQ37N,next:Q=>Q.st==='AVAILABLE'&&S.petOn==='deer'?()=>sq37a(Q):null});
async function sq37a(Q){e4Cut();T2.goal=null;const pv=S.petOn;
 try{await imgReady('assets/pet/deer.png?v=2',2000);await imgReady('assets/pet/gdeer.png?v=2',2000);S.petOn=null;
  const c=cutAct('cc37',s37Pet('deer','cc37'),T2.x-.035,T2.y+.005,'idle',{ms:220});sqBgm('ep0silly');await cutCam(T2.x,T2.y-.03,500);
  /* SCENE 01 말을 하는 치치 */
  await epSay(NAR('평소처럼 주인공을 따라다니던 치치가 갑자기 말을 건다.'),CC37('인간.'));
  await sqCard('SUB QUEST #37',SQ37T,'서브퀘스트 발생!');
  await epSay(NAR('주인공이 걸음을 멈추고 치치를 바라본다.'));cutFace('me',1);
  await epSay(ME('……?'),CC37('개힘든칫. 마라탕훠궈피자치킨떡볶이햄버거곱도리탕 사주는칫.'),ME('뭔 개소리야?'),CC37('맨날 던전 끌고 다니는칫. 너무 힘든칫.'),CC37('150번이나 따라다녔는데 맛있는 것도 안 사주는칫.'),ME('너 말을 할 줄 알았어?'),CC37('지금 그게 중요한 게 아닌칫.'));
  await epSay(NAR('치치는 그동안 던전에 동행하느라 자신이 너무 힘들었다고 주장하며 주인공에게 불만을 쏟아낸다.'));
  /* SCENE 02 황금치치의 등장 */
  await epSay(CC37('마라탕훠궈피자치킨떡볶이햄버거곱도리탕 사주는칫.'),ME('안 돼.'),CC37('150번이나 따라다닌칫!!!!!'),ME('그래도 안 돼.'),CC37('마라탕만이라도 사주는칫.'),ME('안 된다고.'));
  await epSay(NAR('치치와 주인공의 실랑이가 계속된다.'),NAR('그때 저 멀리서 의사맨이 황금빛으로 반짝이는 4성 펫 〈황금치치〉를 데리고 걸어온다.'));
  const st=cutSnap(T2P.plaza,Math.min(.95,T2.x+.2),T2.y);cutAct('doc','doc',st[0],st[1],'idle');const g=cutAct('gc37',s37Pet('gdeer','gc37'),st[0]-.03,st[1]+.005,'idle',{ms:220});
  await epSay(NAR('주인공과 치치는 동시에 의사맨을 바라본다.'));cutFace('me',3);c.flip=0;cutEmo('me','q',1400);await wait(800);
  await epSay(NAR('의사맨과 황금치치가 주인공 앞으로 다가온다.'));
  {const q=cutSnap(T2P.plaza,T2.x+.07,T2.y),q2=cutSnap(T2P.plaza,T2.x+.04,T2.y+.01);await Promise.all([cutWalk('doc',q[0],q[1],{spd:.12}),cutWalk('gc37',q2[0],q2[1],{spd:.12})]);CUT.acts.doc.flip=1;g.flip=1}
  /* SCENE 03 헌 치치 줄게 새 치치 다오 */
  await epSay(DO('반갑대머리. 저 이거 밖에서 주움.'));
  await epSay(NAR('의사맨은 자신이 데리고 있던 4성 펫 황금치치를 주인공에게 선물한다.'));
  if(!Q.got){S.pets=S.pets||[];if(!S.pets.includes('gdeer'))S.pets.push('gdeer');Q.got=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_037&&sv.sq.SQ_037.got)}
  await sqItemAcq({top:'NEW PET',title:'4성 펫 〈황금치치〉 획득!',html:'<img src="assets/pet/gdeer_ic.png?v=2" alt="" class="sq1314i">',name:'★★★★ '+PETS.gdeer,desc:'의사맨이 밖에서 주웠다는 황금빛 치치. 펫 창에서 데려갈 수 있어요.',saved:1});
  await epSay(NAR('기존 3성 치치와 새로 획득한 4성 황금치치가 서로를 바라본다.'));c.flip=1;g.flip=1;await wait(300);
  cutEmo('cc37','q',1400);cutEmo('gc37','q',1400);await wait(1000);await epSay(NAR('잠시 침묵이 흐른다.'));
  await epSay(DO('그럼 헌 치치는 저한테 양도하셈.'));
  await epSay(NAR('치치가 화들짝 놀라 주인공을 바라본다.'));cutEmo('cc37','e:sweat',1200);c.flip=0;await wait(600);
  await epSay(CC37('잘못한칫!!!!!'),CC37('마라탕훠궈피자치킨떡볶이햄버거곱도리탕 안 먹어도 되는칫!!!!!'),CC37('제발 대머리한테 보내지 말아주는칫!!!!!'),ME('…….'))}
 catch(e){console.error('sq37',e)}
 finally{S.petOn=pv}
 await cutFade(1,600);for(const k of ['cc37','gc37','doc'])delete CUT.acts[k];Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_037&&sv.sq.SQ_037.done);
 epClear();T2.camX=T2.camY=null;sqBgm(undefined);cutEnd();await sqDone('37',SQ37T,'<span>획득 보상</span><p><img src="assets/pet/gdeer_ic.png?v=2" alt="">★4&nbsp;황금치치</p><p>치치는 그대로 함께</p>','헌 치치도, 새 치치도 우리 치치.');toast('자동 저장 완료 ✔');await cutFade(0,500)}
QLOG.push({id:'SQ_037',no:'37',t:SQ37T,ic:'assets/npc/pc/f6.png?v=1',im:'assets/npc/pc/f6.png?v=1',fit:1,d:'150번이나 던전을 함께한 치치가 갑자기 말을 하며 맛있는 걸 사 달라고 졸랐다. 의사맨이 황금치치를 선물하고 헌 치치를 달라고 하자, 치치는 보내지 말아 달라고 애원했다.',r:()=>['★4 펫 황금치치']});
Object.assign(QLH,{SQ_037:[[],'오래 함께한 펫을 데리고 마을광장에 가 보세요']});
SQTEST[37]=()=>{if(!s37Ok())return toast('치치·황금치치 펫 그림이 아직 없어요');S.pets=S.pets||[];if(!S.pets.includes('deer'))S.pets.push('deer');S.petOn='deer';S.petClr=S.petClr||{};S.petClr.deer=Math.max(SQ37N,S.petClr.deer|0);save();toast('치치를 데리고 광장에 가 보세요')};
