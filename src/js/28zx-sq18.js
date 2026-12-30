/* ===================== SUB QUEST #18 「하프 잃어버렸어」 (2026-12-31 사용자 기획서) =====================
   개방: ★5 뮤디(mudi) 획득(파티 편성 무관). 시작: 그 뒤 마을광장에 들어오면 자동(sqAuto) — 뮤디가 다가와 말을 검.
   S.sq.SQ_018 = {st AVAILABLE→SEARCH→BACK→COMPLETED, m0: 시작 때 광진마트 클리어 수, got, itemId}.
   SEARCH: 시작 뒤 광진마트 클리어(S.martClear — 최종 층까지 끝낸 판만 오름)가 3 늘면 BACK. 던전·난이도는 그대로, 하프 아이템 배치 없음.
   BACK: 광장의 뮤디(sqSpot act md18, ! 표시)에게 말 걸기 → ★4 하프(이름·능력치 미정 → 「뮤디의 하프」 임시, 대장간 하프 공식) 인벤토리로(장착 안 함).
   대사는 기획서 원문 그대로, 행동 묘사는 NAR. */
const sq18=()=>sqQ('SQ_018'),SQ18T='하프 잃어버렸어',SQ18W='뮤디의 하프';SQIDS.push('SQ_018');
const MD18=UQS('mudi'),S18P=[.47,.66];
const s18N=Q=>Math.max(0,Math.min(3,(S.martClear|0)-(Q.m0|0)));
const S18ARW={mart:{plaza:t3Door('cave'),v3:1},back:{plaza:cutSnap(T2P.plaza,S18P[0],S18P[1]),v3:1}};
const s18Obj=Q=>Q.st==='BACK'?sqObjOf('SQ_018','마을광장에서 뮤디에게 대화하기',S18ARW.back):sqObjOf('SQ_018','광진마트 수색 ('+s18N(Q)+'/3)',S18ARW.mart);
sqAuto({id:'SQ_018',pan:'plaza',open:()=>hasUq('mudi'),next:Q=>Q.st==='AVAILABLE'?()=>sq18a(Q):null});
const SQ18C=sqSpot({id:'SQ_018',act:'md18',sheet:()=>uqActor('mudi'),pan:'plaza',pos:()=>cutSnap(T2P.plaza,S18P[0],S18P[1]),nm:'뮤디',
 open:()=>false,here:Q=>Q.st==='BACK',talk:Q=>sq18c(Q)});
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_018;if(!Q||Q.done)return;if(Q.st==='SEARCH'){if(s18N(Q)>=3){Q.st='BACK';save();if(!D)toast('🎵 광진마트를 세 번 돌았어요. 광장의 뮤디에게 가 보세요');s18Obj(Q)}else if(!Q.obj||Q.obj.indexOf('('+s18N(Q)+'/3)')<0)s18Obj(Q)}
 else if(Q.st==='BACK'&&!Q.obj)s18Obj(Q)}catch(e){}},1000);
async function sq18a(Q){e4Cut();T2.goal=null;const id=uqActor('mudi');await imgReady(UNIQ.mudi.ws,3000);
 const st=cutSnap(T2P.plaza,Math.min(.95,T2.x+.16),T2.y),a=cutAct('md18',id,st[0],st[1],'idle',{ms:220});
 await epSay(NAR('뮤디가 주인공에게 다가와 말을 건다.'));
 {const q=cutSnap(T2P.plaza,T2.x+.06,T2.y);await cutWalk('md18',q[0],q[1],{spd:.12});a.flip=1;cutFace('me',1)}
 await cutCam(T2.x+.03,T2.y-.03,500);sqBgm('ep0silly');
 await epSay(MD18('일단은 내가 힐 할수 있기는 한데말야..'),MD18('문제가 있어.'));
 await sqCard('SUB QUEST #18',SQ18T,'서브퀘스트 발생!');
 await epSay(ME('뭔데요.'),IN('워낙 문제가 많은 동네라 이제 문제 있다는 말 정도로는 아무렇지도 않다.'));
 await epSay(NAR('주인공이 무덤덤한 표정으로 뮤디를 바라본다.'),MD18('하프 잃어버렸어.'));
 await epSay(NAR('잠시 정적이 흐른다.'));cutEmo('me','dots',1200);await wait(900);
 await epSay(ME('하프 비싸지 않아요?'),ME('연주자들은 악기가 생명이라던데, 당신은 대체 왜 잃어버린 건데요?'));
 await epSay(NAR('뮤디가 잠시 시선을 피하며 대답한다.'));a.flip=0;await wait(300);
 await epSay(MD18('비둘기한테 쫓겨서 잃어버렸어..'),IN('5성 캐릭터가 비둘기한테 쫓겨?'));a.flip=1;
 await epSay(MD18('아마 광진마트 근처에서 잃어버린 것 같아.'),MD18('미안한데 좀 찾아줄 수 있어?'));
 await epSay(NAR('주인공이 어이없는 표정으로 뮤디를 바라본다.'));cutEmo('me','sweat',1200);await wait(800);
 await epSay(WA('님앙.. 광진마트 수색해야 할 듯함.'));
 Object.assign(Q,{st:'SEARCH',m0:S.martClear|0});save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_018&&sv.sq.SQ_018.st==='SEARCH');
 await cutFade(1,500);delete CUT.acts.md18;epClear();sqBgm(undefined);T2.camX=T2.camY=null;cutEnd();await cutFade(0,400);
 await sqCard('SUB QUEST #18','퀘스트 갱신','광진마트 수색 (0/3)');s18Obj(Q)}
async function sq18c(Q){if(Q.st!=='BACK')return;spotCut(SQ18C);T2.goal=null;await imgReady(UNIQ.mudi.ws,3000);await spotGo(SQ18C);sqBgm('ep0silly');
 try{if(!Q.got){
  await epSay(ME('광진마트를 세 바퀴나 돌았는데 하프는 없던데요.'),MD18('아. 방에서 찾았어.'));
  await epSay(NAR('잠시 정적이 흐른다.'));cutEmo('me','q',1400);await wait(1000);
  await epSay(ME('……네?'));
  await epSay(NAR('뮤디가 아무렇지도 않게 주인공에게 하프를 건넨다.'));try{SFX.play('open')}catch(e){}
  const it=sqWpnMake('w_harp',4,SQ18W,Q25A+'harp4_ic.png?v=1','sq18');Object.assign(Q,{got:1,itemId:it.id});save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_018&&sv.sq.SQ_018.got)}
  const it=S.items.find(x=>x.id===Q.itemId);if(it&&!Q.shown){await sqWpnAcq(4,Q25A+'harp4.png?v=1',it,'뮤디가 방에서 찾은 하프. 무기(하프)');Q.shown=1;save()}
  await epSay(IN('그럼 나는 대체 뭘 위해 마트를 세 바퀴나 돌았던 거야….'));
  await epSay(NAR('주인공이 몹시 억울한 표정을 짓는다.'));cutEmo('me','e:gloom',1400);await wait(1000)}
 catch(e){console.error('sq18',e)}
 sqObjOf('SQ_018',null,null);
 await spotEnd(SQ18C,'18',SQ18T,`<span>획득 보상</span><p>🎵 ★4 ${SQ18W} × 1</p>`,'하프는 처음부터 방에 있었다.')}
QLOG.push({id:'SQ_018',no:'18',t:SQ18T,ic:UNIQ.mudi.face,im:Q25A+'harp4_ic.png?v=1',fit:1,d:'비둘기한테 쫓기다 하프를 잃어버렸다는 뮤디의 부탁으로 광진마트를 세 바퀴나 돌았다. 하프는 뮤디의 방에 있었다.',r:()=>['★4 '+SQ18W+' × 1']});
Object.assign(QLH,{SQ_018:[[],'하프의 천사를 동료로 맞이한 뒤 마을광장에 가 보세요']});
SQTEST[18]=()=>{giveUqT('mudi');toast('광장에 가면 뮤디가 말을 걸어요')};
