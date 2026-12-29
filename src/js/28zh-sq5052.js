/* ===================== 서브퀘 #50 「명예대머리」 · #51 「대머리 보험」 · #52 「내일의 대머리」 (2026-12-30 사용자 기획서) =====================
   대사는 기획서 원문 그대로(맞춤법·띄어쓰기·줄임말 교정 없음). 행동 묘사는 해설 상자 NAR. */
SQIDS.push('SQ_050','SQ_051','SQ_052');

/* ===================== #50 「명예대머리」 (마을광장, 자동 시작) =====================
   개방: 서브퀘스트 누적 25개 완료(S.sq의 SQ_ 기록 중 done, 번호·순서 무관 — sqDoneN()).
   시작: 개방 뒤 다른 이벤트가 없는 날 광장에 새로 들어오면 대머리 6명(공용 대머리, 걷는 시트 pb → 둘러선 뒤 공명회 포즈 pr)과 의사맨이 모여들며 자동 시작.
   보상 ★4 장신구 〈명예대머리 훈장〉(목걸이 neck, 영웅 등급, 사용자 그림 assets/sq/sq49/medal.png) Q.got 1회. 골드 없음. */
const SQ50T='명예대머리',S50IMG='assets/sq/sq49/medal.png?v=1',SQ50N=25;
const sq50=()=>sqQ('SQ_050'),sqDoneN=()=>Object.entries(S.sq||{}).filter(([k,q])=>/^SQ_\d+$/.test(k)&&k!=='SQ_050'&&q&&q.done).length;
const H50=(t,e=0)=>PBF(0,t,e,'대표 대머리'),H50A=t=>({n:'대머리 전원',f:'assets/npc/pb/f0_1.png?v=1',t});
const S50={pan:null,t:0,ent:0,run:0};
async function sq50a(){const Q=sq50();S50.run=1;e4Cut();T2.goal=null;sqSet('SQ_050',{st:'STARTED'});const dk=d9K();
 for(let i=0;i<6;i++){await imgReady(EPA['pb'+i].im,2000);await imgReady(EPA['pr'+i].im,2000)}await imgReady(S49FX,2000);
 const P=T2P.plaza,me=[T2.x,T2.y],ids=[];cutFace('me',2);await cutCam(me[0],me[1]-.02,500);
 /* 사방에서 걸어와 둘러쌈 */
 const ring=[];for(let i=0;i<6;i++){const a=i/6*Math.PI*2-Math.PI/2+Math.PI/6;ring.push(cutSnap(P,me[0]+Math.cos(a)*.075,me[1]+Math.sin(a)*.085))}
 const walks=ring.map((q,i)=>{const a=i/6*Math.PI*2-Math.PI/2+Math.PI/6,f=cutSnap(P,me[0]+Math.cos(a)*.3,me[1]+Math.sin(a)*.3);const id='h50_'+i;ids.push(id);cutAct(id,'pb'+i,f[0],f[1],'idle',{});return cutWalk(id,q[0],q[1],{spd:.16})});
 await epSay(NAR('마을광장에 들어서자 여러 대머리가 주인공을 둘러싼다.'));await Promise.all(walks);
 ids.forEach((id,i)=>{const a=CUT.acts[id];a.k='pr'+i;a.flip=a.x>T2.x?1:0;cutAnim(id,'idle')});cutEmo('me','q',1300);await wait(500);
 const rep='h50_0',ra=CUT.acts[rep];
 await epSay(H50('님. 축하함.',1));
 await sqCard('SUB QUEST #50',SQ50T,'서브퀘스트 발생!');
 await epSay(ME('뭐가요?'),H50('그동안 대머리 사회의 발전에 기여한 공로를 인정받았음.',0),ME('제가요?'),H50('대머리 만장일치로 님을 명예대머리로 임명하기로 했음.',1),ME('저 머리카락 있는데요?'),H50('명예직이라 상관없음.',0));
 /* 박수 + 정수리 반짝 */
 SQ49.ids=ids;await epSay(Object.assign(NAR('대머리들이 일제히 박수를 치며 정수리를 반짝인다.'),{on:()=>{ids.forEach(id=>cutAnim(id,'open'));SQ49.fx={star:[1,1]};try{SFX.play('coin')}catch(e){}}}));
 /* 의사맨 */
 const dq=cutSnap(P,T2.x-.05,T2.y+.02),df=cutSnap(P,T2.x-.3,T2.y+.02);cutAct('doc50',dk,df[0],df[1],'idle',{free:1});await cutWalk('doc50',dq[0],dq[1],{spd:.2});cutFace('doc50',1);
 await epSay(DO('님 출세했음.'));
 SQ49.fx=null;ids.forEach(id=>cutAnim(id,'idle'));
 await epSay(H50('앞으로도 대머리 사회를 위해 힘써주셈.',1));
 await epSay(NAR('대표 대머리가 주인공에게 훈장을 수여한다.'));
 if(!Q.got){const it=sqGear('neck','명예대머리 훈장',S50IMG,3);Q.got=it.id;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_050&&sv.sq.SQ_050.got);
  await sqItemAcq({top:'NEW EQUIPMENT',title:'4성 장신구 〈명예대머리 훈장〉 획득!',name:'명예대머리 훈장',img:S50IMG,desc:'대머리 사회의 발전에 기여한 공로로 받은 명예 훈장. 황금빛 대머리 얼굴이 빛난다.',eq:1,saved:1})}
 await epSay(ME('이걸 좋아해야 하나…….'));
 await epSay(Object.assign(H50A('반짝!!!!!!!!'),{on:()=>{ids.forEach(id=>cutAnim(id,'shine'));SQ49.fx={star:[2,1]};try{SFX.play('genesis')}catch(e){}sqFlash(600,'rgba(255,215,90,.5)');try{D_shake()}catch(e){}}}));
 for(let k=12;k>=0;k--){if(SQ49.fx)SQ49.fx.star[1]=k/12;await wait(50)}SQ49.fx=null;SQ49.ids=null;
 await cutFade(1,600);ids.forEach(id=>delete CUT.acts[id]);delete CUT.acts.doc50;
 Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_050&&sv.sq.SQ_050.done);epClear();T2.camX=T2.camY=null;cutEnd();try{render()}catch(e){}
 await sqDone('50',SQ50T,`<span>획득 보상</span><p><img src="${S50IMG}" alt="">★4 명예대머리 훈장 × 1</p>`,'머리카락이 있어도 명예대머리.');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,500)}
function sq50Poll(){try{if(typeof S==='undefined'||!S||!S.roster||typeof T2==='undefined')return;S.sq=S.sq||{};S.sqBlk=S.sqBlk||{};
 if(!SQ.busy)S50.run=0;const pan=SCREEN==='village'&&!D?T2.pan:null,now=performance.now();if(pan!==S50.pan){S50.pan=pan;S50.t=now;S50.ent=1}
 if(!S.sq.SQ_050&&sqDoneN()>=SQ50N){S.sq.SQ_050={st:'AVAILABLE',openDay:S.day};save()}
 const Q=S.sq.SQ_050;if(!Q||Q.done)return;
 if(Q.st==='STARTED'&&!SQ.busy&&!CUT.on&&!Q.got){Q.st='AVAILABLE';save()}
 if(pan==='plaza'&&(CUT.on||SQ.busy)&&!SQ49.ids&&Q.st==='AVAILABLE'&&S.sqBlk.SQ_050!==S.day&&!S50.run){S.sqBlk.SQ_050=S.day;save()}
 if(pan!=='plaza'||!sqFree()||!sqVil()||SQ.busy||CUT.on||now-S50.t<2000)return;
 if(S50.ent&&(Q.st!=='AVAILABLE'||S.sqBlk.SQ_050!==S.day)){S50.ent=0;return sqRun(sq50a)}S50.ent=0}catch(e){console.error('sq50Poll',e)}}
setInterval(sq50Poll,300);
QLOG.push({id:'SQ_050',no:'50',t:SQ50T,ic:'assets/npc/pb/f0_1.png?v=1',im:S50IMG,fit:1,d:'마을광장에서 대머리들에게 둘러싸였다. 대머리 사회의 발전에 기여한 공로로, 대머리 만장일치로 명예대머리에 임명됐다. 머리카락이 있지만 명예직이라 상관없다고 한다.',r:()=>['★4 장신구 〈명예대머리 훈장〉']});
Object.assign(QLH,{SQ_050:[[],'서브퀘스트를 많이 끝낸 뒤 마을광장에 들러 보세요']});

/* ===================== #51 「대머리 보험」 (길드 1층, 정장 대머리) =====================
   개방: 인게임 7일 이상 + 길드 1층 누적 방문 10회(S.rec.g1N, 다른 곳에서 ghq1로 들어올 때 1, 이 기능 이후부터 셈).
   시작: 개방 뒤 다른 이벤트가 없는 날 길드 1층에 정장 대머리(EP.0 정장대머리 그림 suit)가 서 있고, 말을 걸면 시작.
   ① 가입(500G, 500 미만이면 비활성) → 500 차감 Q.paid 1회 / ② 거절. 둘 다 정상 완료, 보상 없음, 이후 다시 안 나옴. */
const SQ51T='대머리 보험',SQ51G=500,SB51=(t,i=0)=>({n:'대머리',f:SF(i),t});
const S51={pan:null};
setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.roster||typeof T2==='undefined')return;const pan=SCREEN==='village'&&!D?T2.pan:null;
 if(pan!==S51.pan){if(pan==='ghq1'&&S51.pan&&S51.pan!=='ghq1'){S.rec=S.rec||{};S.rec.g1N=(S.rec.g1N|0)+1;save()}S51.pan=pan}}catch(e){}},300);
async function spotExit(id,spd=.1){const a=CUT.acts[id];if(!a)return;const P=T2P[T2.pan],e=P&&P.exit?P.exit:[.5,.97],q=cutSnap(P,e[0],Math.min(e[1],.95));T2.camX=T2.camY=null;await cutWalk(id,q[0],q[1],{spd});for(let i=1;i<=10;i++){a.alpha=1-i/10;await wait(45)}delete CUT.acts[id]}
const SQ51C=sqSpot({id:'SQ_051',act:'b51',sheet:()=>'suit',pan:'ghq1',pos:()=>cutSnap(T2P.ghq1,.33,.70),nm:'정장 대머리',
 open:()=>(S.day|0)>=7&&(S.rec&&S.rec.g1N|0)>=10,talk:()=>sq51a(),fix:Q=>{if(Q.st==='STARTED'&&!Q.pick){Q.st='AVAILABLE';save()}},
 resume:(Q,pan)=>Q.pick&&!Q.done&&pan==='ghq1'?(async()=>{await imgReady(EPA.suit.im,3000);spotCut(SQ51C);await spotGo(SQ51C);await sq51r(Q)}):null});
async function sq51a(){const Q=spotQ(SQ51C);spotCut(SQ51C);T2.goal=null;await imgReady(EPA.suit.im,3000);sqSet('SQ_051',{st:'STARTED'});await spotGo(SQ51C);
 cutAnim('b51','point');await epSay(SB51('님 혹시 보험 있으심?',0));
 await sqCard('SUB QUEST #51',SQ51T,'서브퀘스트 발생!');
 cutAnim('b51','idle');await epSay(ME('무슨 보험이요?'),SB51('탈모보험임.',0),SB51('머리카락 한가닥 빠질때마다 100골드씩 지급해드림.',3),ME('본인도 가입하셨어요?'),SB51('전 가입 거절당했음.',1),ME('왜요?'),SB51('이미 다 빠졌다고 안된다고함.',1));
 cutEmo('me','dots',1300);await wait(500);await epSay(ME('…….'));
 cutAnim('b51','point');await epSay(SB51('님은 아직 기회가 있음.',2),SB51('보험료 500골드임. 가입 ㄱㄱ?',3));cutAnim('b51','idle');
 const can=(S.gold|0)>=SQ51G,v=await sqAsk2('보험에 가입할까?',[{t:can?'가입한다. (500G)':'가입한다. (500G) — 골드 부족',off:!can},'가입하지 않는다.']);
 Q.pick=v;if(v===1&&!Q.paid){goldTake(SQ51G);Q.paid=SQ51G}Q.st='PICKED';save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_051&&sv.sq.SQ_051.pick);
 if(v===1)await sqPop(`-${numF(SQ51G)} G`,`보험료 ${numF(SQ51G)}G를 냈습니다.`,'#ff5a5a');
 await sq51r(Q)}
async function sq51r(Q){
 if(Q.pick===1){cutAnim('b51','nod');await epSay(SB51('가입완료임.',3),SB51('참고로 보험금 청구하려면 빠진 머리카락이 님꺼라는걸 증명해야됨.',0),ME('어떻게 증명하는데요?'),SB51('그건 님이 알아서 하셈.',2));
  cutEmo('me','dots',1300);await wait(500);await epSay(ME('…….'));
  await epSay(SB51('가입 감사함. 수고하셈.',4));
  await epSay(NAR('대머리는 유유히 모험가길드 밖으로 걸어 나간 뒤 사라진다.'));await spotExit('b51',.1)}
 else{await epSay(ME('가입 안 할게요.'),SB51('나중에 후회하지마셈.',0));
  await epSay(NAR('잠시 침묵이 흐른다.'));
  await epSay(SB51('저도 한때는 풍성했음.',1));
  await epSay(NAR('대머리는 슬픈 표정으로 모험가길드 밖으로 걸어 나간 뒤 사라진다.'));await spotExit('b51',.08);
  cutEmo('me','dots',1300);await wait(500);await epSay(ME('…….'))}
 await spotEnd(SQ51C,'51',SQ51T,Q.pick===1?`<span>결과</span><p>💸 보험료 ${numF(SQ51G)}골드</p><p>보험 혜택 없음</p>`:'<span>결과</span><p>골드 소모 없음</p>',Q.pick===1?'증명은 님이 알아서 하셈.':'저도 한때는 풍성했음.')}
QLOG.push({id:'SQ_051',no:'51',t:SQ51T,ic:SF(0),im:SF(3),fit:1,d:'길드 1층에서 정장 대머리가 탈모보험을 권했다. 머리카락 한 가닥이 빠질 때마다 100골드를 준다지만, 본인은 이미 다 빠져서 가입을 거절당했다고 한다.',r:()=>{const Q=sqQ('SQ_051');return[Q&&Q.done?(Q.pick===1?'보험료 500골드 (혜택 없음)':'골드 소모 없음'):'선택에 따라 500골드']}});
Object.assign(QLH,{SQ_051:[[],'7일이 지나고 길드 1층을 자주 드나들다 보면 누군가 말을 걸어올지도 몰라요']});

/* ===================== #52 「내일의 대머리」 (마을광장, 공용 대머리 중 무작위 한 명) =====================
   개방: 인게임 20일 이상. 시작: 다른 이벤트가 없는 날 광장의 대머리에게 말 걸기. 보상 없음, 시간여행 시스템 없음. */
const SQ52T='내일의 대머리',B52=(t,e=0)=>{const Q=sqQ('SQ_052');return PBF(Q&&Q.pb!=null?Q.pb:0,t,e)};
const SQ52C=sqSpot({id:'SQ_052',act:'b52',sheet:Q=>'pb'+pbPick(Q),pan:'plaza',pos:()=>cutSnap(T2P.plaza,.66,.78),nm:'대머리',
 open:()=>(S.day|0)>=20,talk:()=>sq52a(),fix:Q=>{if(Q.st==='STARTED'){Q.st='AVAILABLE';save()}}});
async function sq52a(){const Q=spotQ(SQ52C),k=pbPick(Q);spotCut(SQ52C);T2.goal=null;await imgReady(EPA['pb'+k].im,3000);sqSet('SQ_052',{st:'STARTED'});await spotGo(SQ52C);
 await epSay(B52('님 놀라지마셈.',0));
 await sqCard('SUB QUEST #52',SQ52T,'서브퀘스트 발생!');
 await epSay(B52('저 미래에서 왔음.',1),ME('얼마나 먼 미래에서요?'),B52('내일임.',0));
 cutEmo('me','dots',1300);await wait(500);await epSay(ME('…….'));
 await epSay(B52('님한테 중요한 사실 알려주러왔음.',0),ME('뭔데요?'),B52('내일도 대머리임.',0),ME('누가요?'),B52('저요.',1),ME('그걸 알려주려고 미래에서 왔다고요?'),B52('ㅇㅇ.',1));
 await epSay(B52('아 맞다. 내일의 제가 오늘의 저한테 500골드 빌렸는데 님이 대신 갚아주실?',0),ME('싫어요.'));
 cutEmo('b52','sweat',1400);await epSay(B52('미래가 바뀌었음;;;;',2));
 await epSay(NAR('대머리는 당황하며 광장을 떠난다.'));
 cutAnim('b52','run');await spotLeave('b52',.3,.13);
 await spotEnd(SQ52C,'52',SQ52T,'<span>획득 보상</span><p>없음</p>','대머리가 정말 미래에서 왔는지는 알 수 없다.')}
QLOG.push({id:'SQ_052',no:'52',t:SQ52T,ic:'assets/npc/pb/f2_0.png?v=1',im:'assets/npc/pb/f2_2.png?v=1',fit:1,d:'광장의 대머리가 내일에서 왔다며 중요한 사실을 알려 줬다. 내일도 대머리라고 한다. 500골드를 대신 갚아 달라는 부탁을 거절하자 미래가 바뀌었다며 달아났다.',r:()=>['없음']});
Object.assign(QLH,{SQ_052:[[],'20일이 지나면 마을광장의 대머리에게 말을 걸어 보세요']});
