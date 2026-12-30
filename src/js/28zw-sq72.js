/* ===================== SUB QUEST #72 「의사맨의 휴진일」 (2026-12-31 사용자 기획서·의사맨 앉은 그림·돈까스·곰돌이 열쇠고리 그림) =====================
   개방: EP.04 완료 + 의사맨을 파티에 넣고 던전 완주 누적 50회(S.rec.docRun — #45가 세는 기록, 같은 던전 반복 포함·중도 귀환/실패 제외) + 서브퀘 #68 완료.
   ※ #68 「의사맨의 보물상자」는 아직 이 게임에 없음(2026-12-31) → #68이 SQIDS에 들어오기 전까지는 #68 조건을 빼고 셈(s72Pre). #68을 만들면 저절로 조건이 됨.
   시작: 다른 장면이 없는 날 춘식이식당, 테이블에 혼자 앉은 의사맨(sqSpot, act d72) 말 걸기. 파티 편성·등급·능력치·체력은 건드리지 않음, 식사도 골드·음식 차감 없음.
   주인공은 존댓말(2026-12-31 사용자 「72번 주인공 존댓말 사용하게 해」) — 기획서의 주인공 반말 대사를 존댓말로만 바꿈, 의사맨 대사는 원문 그대로.
   그림: tools/sq7174/cut.py → assets/sq/sq72/doc.webp(340칸 9개: 0~3 ★3 앉음·먹음·포크·땀 / 4~7 ★4 같은 것 / 8 열쇠고리 건네기), f0~2 피곤·걱정·웃음 얼굴(★3 안경),
   katsu·katsu2 돈까스 접시(먹은 접시) · bear 곰돌이 열쇠고리. ★4 의사맨은 얼굴을 기존 DO()로(등급 얼굴 유지). 건네기 칸은 ★3 그림 하나뿐. */
const sq72=()=>sqQ('SQ_072'),SQ72T='의사맨의 휴진일',S72A='assets/sq/sq72/';SQIDS.push('SQ_072');
EPA.doc72={im:S72A+'doc.webp?v=1',cw:340,ch:330,ref:300,foot:2,F:{idle:[0],sit3:[0],eat3:[1,2],sweat3:[3],sit4:[4],eat4:[5,6],sweat4:[7],give:[8],stand:[8]}};
const d72A=k=>k+(docUp()?'4':'3');
const DF72=(t,i=0)=>docUp()?DO(t):{n:'의사맨',f:S72A+'f'+i+'.png?v=1',t};
const s72Pre=()=>!SQIDS.includes('SQ_068')||!!(S.sq&&S.sq.SQ_068&&S.sq.SQ_068.done);
const S72P=()=>cutSnap(T2P.rest,.52,.66);
const SQ72C=sqSpot({id:'SQ_072',act:'d72',sheet:()=>'doc72',pan:'rest',pos:S72P,nm:'의사맨',anim:'sit3',
 open:()=>!!(S.ep4&&S.ep4.done)&&(S.rec&&S.rec.docRun|0)>=50&&s72Pre()&&!!docM(),here:Q=>Q.st==='AVAILABLE',talk:Q=>sq72a(Q),
 fix:Q=>{const a=CUT.acts.d72;if(a&&!SQ.busy){const w=d72A('sit');if(a.anim!==w&&a.anim!=='eat3'&&a.anim!=='eat4'){a.anim=w;a.t0=performance.now()}}},
 resume:(Q,pan)=>Q.meal&&!Q.done&&pan==='plaza'?(()=>sq72c(Q)):null});
/* ---------- SCENE 01 휴진 · SCENE 02 동료 ---------- */
async function sq72a(Q){spotCut(SQ72C);T2.goal=null;await imgReady(EPA.doc72.im,3000);for(const f of ['f0','f1','f2'])await imgReady(S72A+f+'.png?v=1',1500);
 const a=CUT.acts.d72;a.anim=d72A('sit');a.mark=0;
 /* 주인공은 테이블 맞은편(오른쪽)에 섬 */
 const q=cutSnap(T2P.rest,a.x+.075,a.y+.005);if(Math.hypot((T2.x-q[0])*1.33,T2.y-q[1])>.02)await cutWalk('me',q[0],q[1],{spd:.2});cutFace('me',1);await cutCam(a.x+.03,a.y-.03,500);sqBgm('ep0calm');
 try{await epSay(ME('뭐 하세요?'),DF72('휴진중임.',0));
  await sqCard('SUB QUEST #72',SQ72T,'서브퀘스트 발생!');
  a.anim=d72A('sweat');
  await epSay(ME('어디 아프세요?'),DF72('ㄴㄴ 좀 피곤함.',0),DF72('맨날 남들 치료하다보니 제 마력이 부족해졌음.',1),ME('그럼 좀 쉬세요.'),DF72('근데 저 없으면 님 던전 어케감?',1),ME('하루쯤 안 가면 되죠.'),DF72('님 오늘 파밍 안함????',2),ME('같이 밥이나 먹으려고요.'));
  a.anim=d72A('sit');await epSay(DF72('오.',2),DF72('그럼 돈까스 먹겠음.',2));
  await epSay(NAR('주인공은 의사맨의 맞은편 자리에 앉는다.'));
  /* SCENE 02 — 식사 */
  a.anim=d72A('eat');a.ms=420;a.t0=performance.now();
  await epSay(NAR('주인공과 의사맨은 함께 식사를 한다.'));
  await epSay(DF72('님 요즘 강해졌음.',2),ME('그런가요?'),DF72('처음 만났을땐 개약했음.',2),ME('의사맨도 그랬거든요.'),DF72('저는 원래 강했음.',2),ME('…….'));
  a.anim=d72A('sit');await epSay(NAR('잠시 식사를 이어가던 의사맨이 주인공을 바라본다.'));
  await epSay(DF72('근데 님 나중에 저보다 좋은 힐러 구하면 어케함?',1),ME('뭘 어떻게 해요?'),DF72('저 수용소에 평생 있는거임?',1),ME('던전 안 가도 이렇게 만나면 되잖아요.'),DF72('아 그러네.',0),ME('던전만 같이 가려고 친해진 것도 아니잖아요.'));
  await epSay(NAR('의사맨은 잠시 주인공을 바라보다가 웃는다.'));
  a.anim=d72A('eat');a.t0=performance.now();
  await epSay(DF72('님 좀 착한듯.',2),ME('이제 아셨어요?'),DF72('돈까스 하나 더 사주면 개착한거임.',2),ME('…….'));
  await epSay(NAR('의사맨은 이전보다 한결 밝아진 표정으로 식사를 이어간다.'));await wait(900);
  Q.meal=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_072&&sv.sq.SQ_072.meal)}
 catch(e){console.error('sq72',e)}
 finally{epClear();T2.camX=T2.camY=null}
 if(Q.meal)await sq72c(Q,1);else{sqBgm(undefined);cutEnd();try{render()}catch(e){}}}
/* ---------- SCENE 03 내일도 함께 (마을광장 춘식이식당 입구 근처) ---------- */
async function sq72c(Q,go){if(Q.done)return;await cutFade(1,600);delete CUT.acts.d72;
 const dr=t3Door('kitchen'),me=cutSnap(T2P.plaza,dr[0]+.03,dr[1]+.05),dp=cutSnap(T2P.plaza,dr[0]+.09,dr[1]+.05);
 e4Cut();T2.goal=null;await cutGo('plaza',me[0],me[1],3);const dk=docUp()?'doc4':'doc';await imgReady(EPA.doc72.im,3000);cutAct('dc72',dk,dp[0],dp[1],'idle',{free:1});CUT.acts.dc72.flip=1;
 await cutCam((me[0]+dp[0])/2,me[1]-.03,10);sqBgm('ep0calm');await cutFade(0,600);
 try{if(!Q.got){
  await epSay(DF72('덕분에 기력회복했음.',2),DF72('내일은 던전 가도 될듯.',2),ME('무리하지 마세요.'),DF72('ㅇㅋ임.',2));
  await epSay(NAR('의사맨은 자신의 주머니를 뒤적거리다가 작은 곰돌이 열쇠고리를 꺼낸다.'));
  if(!docUp()){delete CUT.acts.dc72;cutAct('dc72','doc72',dp[0],dp[1],'give',{free:1});CUT.acts.dc72.flip=1}
  await epSay(DF72('아 이거 님 가지셈.',2),ME('이건 뭐예요?'),DF72('제 슬리퍼랑 세트임.',2),ME('귀엽네요.'),DF72('저 생각나면 한번씩 보셈.',2));
  await epSay(NAR('의사맨은 주인공에게 곰돌이 열쇠고리를 건넨다.'));
  const it=sqGear('neck','의사맨의 곰돌이 열쇠고리',S72A+'bear.png?v=1',2);Q.got=it.id;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_072&&sv.sq.SQ_072.got);
  await sqItemAcq({top:'NEW EQUIPMENT',title:'3성 장신구 〈의사맨의 곰돌이 열쇠고리〉 획득!',name:'의사맨의 곰돌이 열쇠고리',img:S72A+'bear.png?v=1',desc:'의사맨의 곰돌이 슬리퍼를 본떠 만든 귀여운 열쇠고리. 던전에 가지 않고 함께 보낸 어느 평범한 하루의 기념품이다.',eq:1,saved:1})}
  delete CUT.acts.dc72;cutAct('dc72',dk,dp[0],dp[1],'idle',{free:1});CUT.acts.dc72.flip=1;
  await epSay(DF72('그럼 내일보셈.',2));
  headGlow('dc72','burst');try{SFX.play('genesis')}catch(e){}
  await epSay(DF72('반짝!!!!',2));
  await epSay(NAR('의사맨의 정수리가 황금빛으로 반짝인다.'));
  await epSay(NAR('평소의 기운을 되찾은 의사맨은 주인공에게 인사한 뒤 자리를 떠난다.'));
  await spotLeave('dc72',.22,.1);headGlow('dc72')}
 catch(e){console.error('sq72c',e)}
 finally{headGlow('dc72');delete CUT.acts.dc72}
 await spotEnd(SQ72C,'72',SQ72T,`<span>획득 보상</span><p><img src="${S72A}bear.png?v=1" alt="">3성 장신구 〈의사맨의 곰돌이 열쇠고리〉</p>`)}
QLOG.push({id:'SQ_072',no:'72',t:SQ72T,ic:S72A+'f2.png?v=1',im:S72A+'katsu.png?v=1',fit:1,d:'맨날 남들 치료하다 마력이 바닥났다며 휴진 중이던 의사맨과 던전 대신 돈까스를 먹었다. 더 좋은 힐러가 생기면 어쩌냐는 의사맨에게, 던전만 같이 가려고 친해진 게 아니라고 말해 주었다. 의사맨은 슬리퍼와 세트인 곰돌이 열쇠고리를 주었다.',r:()=>['3성 장신구 〈의사맨의 곰돌이 열쇠고리〉']});
Object.assign(QLH,{SQ_072:[[],'의사맨과 오래 함께 던전을 다닌 뒤 춘식이식당에 가 보세요']});
