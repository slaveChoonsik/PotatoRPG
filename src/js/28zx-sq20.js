/* ===================== SUB QUEST #20 「비익연리」 (2026-12-31 사용자 기획서) =====================
   개방: ★5 저격(jeogyeok)·도트(gungsung) 중 한 명 이상 획득. 시작: 그 뒤 마을광장에 들어오면 자동(sqAuto) — 의사맨이 궁성마녀에게 시비.
   나오는 궁성마녀: 한 명만 있으면 그 사람, 둘 다면 먼저 얻은 사람(도감 첫 획득일 → 같으면 저격).
   S.sq.SQ_020 = {st AVAILABLE→PAIR→COMPLETED, w1, got, itemId}. PAIR: 둘 다 보유하면 광장에 두 사람이 나란히(sqSpot act dt20 + jg20, ! 표시) → 말 걸기.
   날개: 저격은 화면 왼쪽, 도트는 오른쪽에 날개가 있어서 저격을 왼쪽·도트를 오른쪽에 세우면 한 쌍(그림은 뒤집지 않음).
   보상 ★5 활(이름·능력치 미정 → 「비익연리의 활」 임시, 대장간 활 공식) 인벤토리로. 대사는 기획서 원문 그대로, 행동 묘사는 NAR. */
const sq20=()=>sqQ('SQ_020'),SQ20T='비익연리',SQ20W='비익연리의 활';SQIDS.push('SQ_020');
const DT20=UQS('gungsung'),JG20=UQS('jeogyeok'),BOTH20=t=>({n:'도트 & 저격',f:UNIQ.gungsung.face,t});
const s20First=()=>{const a=hasUq('jeogyeok'),b=hasUq('gungsung');if(a&&!b)return'jeogyeok';if(b&&!a)return'gungsung';const da=uqDay('jeogyeok'),db=uqDay('gungsung');return(db!=null&&(da==null||db<da))?'gungsung':'jeogyeok'};
const s20Both=()=>hasUq('jeogyeok')&&hasUq('gungsung');
const S20P=[.50,.66],S20G=.032;   /* 두 사람 가운데·간격 */
sqAuto({id:'SQ_020',pan:'plaza',open:()=>hasUq('jeogyeok')||hasUq('gungsung'),next:Q=>Q.st==='AVAILABLE'?()=>sq20a(Q):null});
const SQ20C=sqSpot({id:'SQ_020',act:'jg20',sheet:()=>uqActor('jeogyeok'),pan:'plaza',pos:()=>cutSnap(T2P.plaza,S20P[0]-S20G,S20P[1]),nm:'도트 & 저격',
 open:()=>false,here:Q=>Q.st==='PAIR'&&s20Both(),talk:Q=>sq20c(Q)});
/* 도트는 저격 오른쪽에 같이 세움 */
setInterval(()=>{try{const a=CUT.acts.jg20,Q=S&&S.sq&&S.sq.SQ_020;if(a&&Q&&!Q.done&&Q.st==='PAIR'){a.flip=0;if(!CUT.acts.dt20){const p=cutSnap(T2P.plaza,S20P[0]+S20G,S20P[1]);cutAct('dt20',uqActor('gungsung'),p[0],p[1],'idle',{ms:220,free:1,mark:1})}}
 else if(CUT.acts.dt20&&!CUT.on&&!SQ.busy&&(!Q||Q.st!=='PAIR'||!a))delete CUT.acts.dt20}catch(e){}},300);
{const _h=t2H;t2H=P=>{let L=_h(P);try{const b=CUT.acts.dt20,Q=S&&S.sq&&S.sq.SQ_020;if(b&&CUT.acts.jg20&&Q&&Q.st==='PAIR'&&T2.pan==='plaza'&&P===T2P.plaza)L=L.concat([{id:'spot_SQ_020',n:'도트 & 저격 · 대화',r:[b.x-.035,b.y-.11,b.x+.035,b.y],door:[b.x,b.y+.03]}])}catch(e){}return L}}
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_020;if(Q&&Q.st==='PAIR'&&!CUT.on){const t=s20Both()?'마을광장의 도트와 저격에게 말 걸기':'남은 궁성마녀를 동료로 맞이하기';if(Q.obj!==t)sqObjOf('SQ_020',t,s20Both()?{plaza:cutSnap(T2P.plaza,S20P[0],S20P[1]),v3:1}:null)}}catch(e){}},1200);
async function sq20a(Q){const k=Q.w1||(Q.w1=s20First());save();const W=k==='gungsung'?DT20:JG20;e4Cut();T2.goal=null;await imgReady(UNIQ[k].ws,3000);
 const c=cutSnap(T2P.plaza,Math.max(.12,Math.min(.88,T2.x)),Math.max(.45,T2.y-.12));
 const w=cutAct('w20',uqActor(k),c[0]+.035,c[1],'idle',{ms:220});w.flip=1;const d=cutAct('doc','doc',c[0]-.035,c[1],'idle');d.flip=0;
 await epSay(NAR('의사맨이 '+UNIQ[k].name+'와 대화를 나누고 있다.'),NAR('평범한 대화처럼 보이지만, 가까이 다가가자 의사맨이 일방적으로 시비를 걸고 있다는 사실을 알게 된다.'));
 {const q=cutSnap(T2P.plaza,c[0],c[1]+.09);await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',2)}await cutCam(c[0],c[1],500);sqBgm('ep0silly');
 await epSay(DO('님앙.. 마법도 검술도. 심지어 마검사도 있는데 왜 활을 쏨?'));
 await sqCard('SUB QUEST #20',SQ20T,'서브퀘스트 발생!');
 await epSay(NAR(UNIQ[k].name+'가 어이없다는 표정으로 의사맨을 바라본다.'));cutEmo('w20','dots',1200);await wait(800);
 await epSay(IN('쟤는 또 왜 멀쩡한 사람한테 시비를 걸고 있는 거야.'),NAR('의사맨이 말을 이어간다.'),DO('심지어 날개도 한짝임.. 중학교 2학년때 그린 자캐같음..'));
 await epSay(NAR('주인공이 궁성마녀의 모습을 가만히 살펴본다.'),IN('…솔직히 조금 공감했다.'));
 await epSay(NAR(UNIQ[k].name+'의 표정이 점점 굳어간다.'));cutEmo('w20','e:angry',1200);await wait(800);
 await epSay(W('궁성마녀를 모욕하더니.. 두고봐.. 두고보자고..!!!'));
 await epSay(NAR('궁성마녀가 분노하며 외치더니 그대로 사라진다.'));
 {try{SFX.play('magic')}catch(e){}for(let i=1;i<=10;i++){w.alpha=1-i/10;await wait(50)}delete CUT.acts.w20}
 await epSay(DO('?'));cutEmo('doc','q',1400);await wait(900);
 await epSay(IN('또 뭔가 귀찮은 일이 생길 것 같다.'));
 Q.st='PAIR';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_020&&sv.sq.SQ_020.st==='PAIR');
 await cutFade(1,500);delete CUT.acts.doc;epClear();sqBgm(undefined);T2.camX=T2.camY=null;cutEnd();await cutFade(0,400);
 await sqCard('SUB QUEST #20','퀘스트 갱신',s20Both()?'마을광장의 도트와 저격에게 말 걸기':'남은 궁성마녀를 동료로 맞이하기')}
async function sq20c(Q){if(Q.st!=='PAIR'||!s20Both())return;spotCut(SQ20C);T2.goal=null;await imgReady(UNIQ.jeogyeok.ws,3000);await imgReady(UNIQ.gungsung.ws,3000);
 let dt=CUT.acts.dt20;if(!dt){const p=cutSnap(T2P.plaza,S20P[0]+S20G,S20P[1]);dt=cutAct('dt20',uqActor('gungsung'),p[0],p[1],'idle',{ms:220,free:1})}
 const jg=CUT.acts.jg20;jg.mark=0;dt.mark=0;jg.flip=0;dt.flip=0;
 {const mx=(jg.x+dt.x)/2,q=cutSnap(T2P.plaza,mx,jg.y+.1);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.03)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',0);await cutCam(mx,jg.y-.02,500)}
 sqBgm('ep0love');
 try{if(!Q.got){
  await epSay(NAR('각각 한쪽 날개를 가진 두 사람이 나란히 서자 비로소 한 쌍의 날개를 이룬다.'),IN('아… 한쪽씩 있었던 거구나.'));
  await epSay(NAR('도트와 저격이 나란히 서서 주인공에게 인사한다.'),DT20('만나서 반가워요 난 도트'),JG20('난 저격이에요.'));
  cutEmo('jg20','e:heart',1400);cutEmo('dt20','e:heart',1400);await epSay(BOTH20('사이좋게 지내요'));
  await epSay(NAR('두 사람이 나란히 서서 미소를 짓는다.'),NAR('잠시 정적이 흐른다.'),IN('이 멘트가 하고싶은거였구나..'));
  await epSay(NAR('도트와 저격이 주인공에게 활을 선물한다.'));try{SFX.play('open')}catch(e){}
  const it=sqWpnMake('w_bow',5,SQ20W,'assets/i/bow.png?v=1','sq20');Object.assign(Q,{got:1,itemId:it.id});save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_020&&sv.sq.SQ_020.got)}
  const it=S.items.find(x=>x.id===Q.itemId);if(it&&!Q.shown){await sqWpnAcq(5,'assets/i/bow.png?v=1',it,'두 궁성마녀가 함께 건넨 활. 무기(활)');Q.shown=1;save()}}
 catch(e){console.error('sq20',e)}
 sqObjOf('SQ_020',null,null);
 try{await spotEnd(SQ20C,'20',SQ20T,`<span>획득 보상</span><p>🏹 ★5 ${SQ20W} × 1</p>`,'한쪽 날개 둘이 모여, 한 쌍이 되었다.')}finally{delete CUT.acts.dt20}}
QLOG.push({id:'SQ_020',no:'20',t:SQ20T,ic:UNIQ.gungsung.face,im:UNIQ.jeogyeok.face,fit:1,d:'의사맨이 한쪽 날개뿐인 궁성마녀에게 시비를 걸었다. 나머지 한 명까지 모이자 두 사람의 날개가 한 쌍이 되었고, 인사와 함께 활을 선물했다.',r:()=>['★5 '+SQ20W+' × 1']});
Object.assign(QLH,{SQ_020:[[],'궁성마녀를 동료로 맞이한 뒤 마을광장에 가 보세요']});
SQTEST[20]=()=>{giveUqT('jeogyeok');giveUqT('gungsung');toast('광장에 가면 의사맨이 궁성마녀에게 시비를 걸어요')};
