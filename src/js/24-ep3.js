/* ===================== 메인 EP.03 「신에게 버림받은 자들」 ===================== */
const E3MS=t=>({n:'마법상점 주인',f:'assets/ui/mshop_face.png?v=1',t}),E3PR=t=>({n:'왕자',f:'assets/book/bboss_face.png?v=1',t});
QITEM.warn={n:'정상화 경고장',d:'머쉬라는 의문의 여자가 모험가길드에 전달한 경고장. 신에게 버림받은 종족을 보호하고 있다는 이유로 길드 전체에 유죄를 선고하고 있다.',img:'assets/ep3/cg_letter.jpg?v=1',view:1};
function ep3Ready(){return !!(S.ep2&&S.ep2.done&&S.sq&&S.sq.SQ_003&&S.sq.SQ_003.st==='COMPLETED'&&!S.ep3)}
const ep3=()=>S.ep3;
const EP3ROOK={ghq3:[.91,.31],ghq1:[.79,.30],ghq2:[.35,.715]}; // 2층 화살표는 신입 바로 오른쪽 (신입을 가리지 않게)
function ep3Obj(t,arw){const E=S.ep3;if(!E)return;E.obj=t||null;E.arw=arw||null;if(!epCur())CUT.arrow=arw||null;save();try{epHudUpd()}catch(e){}}
/* 던전 잠금: 동화 속 세계(책속세계) · 트럼프카드 궁전(궁성마녀의 성) — 예전에 완주한 세이브는 그대로 열려 있어요 */
function bookLocked(){return !S.bookLegacy&&!(S.ep3&&S.ep3.bookOpen)}
function castleLocked(){return !S.castleLegacy&&!(S.ep3&&S.ep3.castleOpen)}
{const _dl=dselList;dselList=()=>{const L=_dl();for(const [a,lk,nm] of [['book',bookLocked(),'동화 속 세계'],['castle',castleLocked(),'트럼프카드 궁전']]){const c=L.find(x=>x.a===a);if(!c)continue;if(lk){c.n='🔒 '+nm;c.d='아직 갈 수 없는 곳이에요.';c.b='잠김';c.a=a+'lock'}else{c.n=c.n.replace(/^[^·]+/,nm+' ');if(a==='book'&&S.ep3&&['08','09'].includes(S.ep3.st))c.hl=1}}return L}}
queueMicrotask(()=>{ACT.booklock=ACT.castlelock=()=>toast('🔒 아직 갈 수 없는 곳이에요');for(const [a,f] of [['book',bookLocked],['castle',castleLocked]]){const _o=ACT[a];ACT[a]=()=>{if(f())return toast('🔒 아직 갈 수 없는 곳이에요');return _o()}}});
/* 경고장 열람 */
function ep3Letter(){return new Promise(res=>{const d=cutOv('ep3let');try{SFX.play('open')}catch(e){}
 const R=t=>`<b class="r">${t}</b>`;
 d.innerHTML=`<div class="lt"><img src="assets/ep3/warn_bg.jpg?v=1" alt=""><div class="tx"><p class="to">수신: (주) 모험가길드</p><p>귀 길드가 ${R('신에게 버림받은 종족')}을 보호하고 은닉하며, 그들의 존속을 돕고 있다는 사실을 확인하였다.</p><p>이는 신의 뜻에 반하는 행위이며, 신성한 질서를 훼손하는 중대한 범죄에 해당한다.</p><div class="bx"><p>이에 귀 길드와 그 소속 구성원 전원에게 ${R('유죄')}를 선고한다.</p><p>귀 길드는 즉시 해당 종족에 대한 모든 보호 행위를 중단하고 신의 뜻에 따를 것을 명한다.</p></div><p>본 경고를 무시할 경우, 귀 길드는 ${R('정상화')}의 대상이 될 것이다.</p><p>신의 자비가 영원할 것이라 착각하지 말라.</p><p class="sg">신의 뜻을 받들어.<br><b>사도 머쉬</b></p></div></div><button>닫기</button>`;
 void d.offsetWidth;d.classList.add('on');const go=()=>{d.classList.remove('on');setTimeout(()=>{d.remove();res()},350)};d.querySelector('button').onclick=go;if(window.EP0AUTO)setTimeout(go,1500)})}
queueMicrotask(()=>{const _b=P.bag;P.bag=tab=>{_b(tab);if(BAGT!=='quest'||!(S.qitems&&S.qitems.warn>0))return;const c=$('#modal .cards');if(!c)return;for(const el of c.querySelectorAll('.mc'))if(el.textContent.includes('정상화 경고장')&&!el.querySelector('.ep3v')){el.insertAdjacentHTML('beforeend','<button class="ep3v">펼쳐 보기</button>');el.querySelector('.ep3v').onclick=()=>ep3Letter()}}});
/* 머리 위 「!」 표시용 빈 표식 (도야·마법상점 주인) */
function ep3Mark(id,pan,x,y,on){if(on&&T2.pan===pan){if(!CUT.acts[id])cutAct(id,'polish',x,y,'idle',{free:1,alpha:0,mark:1,noShadow:1})}else if(CUT.acts[id])delete CUT.acts[id]}
/* SCENE 01~02 */
async function ep3Start(){S.ep3={st:'01',d0:S.day};save();epClear();cutStart();
 const P=T2P.plaza,q=cutSnap(P,.52,.67);cutAct('mush','mush',q[0],q[1],'back');const me=cutSnap(P,q[0],q[1]+.08);if(Math.hypot((T2.x-me[0])*1.33,T2.y-me[1])>.05)await cutWalk('me',me[0],me[1],{spd:.2});cutFace('me',0);
 await cutBanner('신에게 버림받은 자들',false,'03');
 await wait(400);cutAnim('mush','stand');await wait(500);await cutAnim('mush','bow',{once:true,ms:230});await wait(250);
 await epSay(MU('안녕하세요. 모험가길드의 일원이시군요.'),ME('네, 그런데… 누구세요?'),MU('머쉬라고 합니다.'),MU('오늘은 전해 드릴 것이 있어 찾아왔습니다.',1));
 await cutAnim('mush','give',{once:true,ms:280});await wait(450);await cutCG('assets/ep3/cg_letter.jpg?v=1');await epSay(MU('귀하의 길드에 전달하는 공식 경고장입니다.'),ME('경고장이요?'),MU('길드마스터께서도 반드시 확인하시도록 부탁드리겠습니다.'));cutAnim('mush','idle',{ms:220});await cutCGHide(400);
 {const E=S.ep3;if(!E.got){S.qitems=S.qitems||{};S.qitems.warn=(S.qitems.warn||0)+1;E.got=1}E.st='02';await sqCommit()}
 await sqItemAcq({title:'「정상화 경고장」을 획득했습니다!',img:'assets/ep3/cg_letter.jpg?v=1',name:'정상화 경고장 × 1',desc:'스토리 전용 퀘스트 아이템',saved:1});
 await epSay(ME('잠깐만요. 정상화가 무슨…….'),MU('그럼, 다음에 뵙겠습니다.',3));
 /* 마법 소멸 */
 const a=CUT.acts.mush;CUT.fx=[{x:a.x,y:a.y,t0:performance.now()}];try{SFX.play('portal')}catch(e){}await cutAnim('mush','cast',{once:true,ms:200});await wait(150);
 a.aura=1;cutAnim('mush','vanish',{once:true,ms:190});try{SFX.play('genesis')}catch(e){}await wait(760);sqFlash(600,'#e8c8ff');await wait(570);a.alpha=.5;await wait(250);delete CUT.acts.mush;CUT.fx=[];
 S.ep3.mushGone=1;S.ep3.st='03';await sqCommit();
 await epSay(ME('…….'),IN('이 동네 사람들은 왜 하나같이 할 말만 하고 사라지는 거야?'));
 /* SCENE 02 */
 sqBgm('cave');await sqDark(1,900);await ep3Letter();S.ep3.read=1;save();await sqDark(0,500);
 await epSay(ME('……유죄?'),ME('뭐야. 우리 회사 불법이야?'),IN('신에게 버림받은 종족?'),IN('정상화는 또 무슨 소리고…….'));epWatchFx('shake');await epW('님앙.. 이거 뭔가 심상치않음..');epWatchFx(null);
 /* SCENE 03 */
 await epSay(IN('길드 전체에 유죄를 선고한다고?'),IN('이건 아무래도 마스터님한테 보고해야겠다.'));await epW('님앙!! 마스터님한테 보고하러 가셈!!','이건 저도 뭔지 모르겠음..');
 sqBgm(undefined);cutEnd();ep3Obj('길드마스터 도야에게 정상화 경고장 전달하기',SQARW.master)}
/* SCENE 04~05 */
async function dyMeet(){if(T2.pan==='ghq3'){if(Math.hypot(T2.x-.5,T2.y-.46)>.01)await cutWalk('me',.5,.46,{spd:.2})}else await cutGo('ghq3',.5,.46,0);T2.camX=.5;T2.camY=.36;cutFace('me',0)}
async function ep3Doya(){const E=S.ep3;epClear();cutStart();await dyMeet();
 await epSay(ME('마스터님, 아까 마을에 처음 보는 사람이 찾아왔는데요.'),ME('길드에 전달하라면서 이런 걸 주고 갔습니다.'));
 if(!E.given){S.qitems=S.qitems||{};if(S.qitems.warn>0)S.qitems.warn--;E.given=1;E.st='04';save()}
 sqBgm('cave');await cutCG('assets/ep3/cg_doya_read.jpg?v=1');await wait(1600);try{SFX.play('brk')}catch(e){}await cutCG('assets/ep3/cg_trash.jpg?v=1',{ms:400});sqBgm('');await wait(700);
 await epSay(ME('……?'),DY('춘식이가 세금만 잘 내면 됐지'),ME('아니, 저희 길드가 유죄라는데요?'),ME('신에게 버림받은 종족을 보호하고 있다잖아요.'),IN('저 사람한테는 신의 경고보다 메타몽값이 중요한 건가?'));
 await epW('님앙.. 일단 보고는 완료함..');await epSay(IN('이렇게 끝내도 되는 거 맞아?'));await cutCGHide(400);
 E.st='05';E.reported=1;save();sqBgm(undefined);
 await epSay(IN('아무리 생각해도 그냥 넘어갈 일은 아닌 것 같은데.'),IN('길드 전체가 유죄라잖아.'),IN('마스터님은 세금 말고는 관심도 없어 보이고…….'));cutEmo('me','sigh',1400);await epSay(IN('누구하고 좀 의논해 봐야겠다.'));
 E.st='06';cutEnd();ep3Obj('길드 2층 신입사원 대머리와 대화하기',EP3ROOK)}
/* SCENE 06~08 */
async function ep3Rookie(){const E=S.ep3;epClear();cutStart();sqBgm('ep0calm');
 const q=cutSnap(T2P.ghq2,.30,.64);cutAct('rk','rookie',q[0],q[1],'idle');await cutWalk('me',q[0]+.065,q[1],{spd:.2});cutFace('me',3);
 await epSay(SRK('님앙!! 안녕하심!!',2),SRK('무슨일임?',1),ME('혹시 정상화라는 말 들어본 적 있어요?'),ME('아까 처음 보는 사람이 찾아와서는 우리 길드가 신에게 버림받은 종족을 보호하고 있어서 유죄라고 하던데요.'),ME('마스터님한테 보고했더니 그냥 버리시더라고요.'),ME('대체 무슨 이야기인지 아는 거 있어요?'));
 sqBgm('');cutEmo('rk','ex',900);await wait(900);cutEmo('rk','sweat',1600);const a=CUT.acts.rk;for(let i=0;i<4;i++){a.flip=i%2;cutFace('rk',i%2?1:3);await wait(330)}cutFace('rk',2);
 await epSay(SRK('님앙.. 그 얘기 어디서 들음?',3),ME('아까 말씀드린 경고장에 그렇게 적혀 있었어요.'),ME('혹시 신에게 버림받은 종족이 뭔지 알아요?'));await wait(1100);
 await epSay(SRK('모름.. 저도 잘 모름..',3),SRK('근데 님앙 그런 위험한 얘기는 다른사람한테 안하는게 좋음..',3),ME('위험한 이야기라고요?'),ME('뭔가 알고 있는 거 아니에요?'));a.shake=1;cutEmo('rk','sweat',1600);
 await epSay(SRK('아님!! 진짜 모름!!',4),SRK('저 신입이라 아는거 별로없음!!',4),IN('누가 봐도 뭔가 알고 있는 표정인데.'));a.shake=0;await wait(1200);
 cutAnim('rk','take',{once:true});try{SFX.play('pop')}catch(e){}await epSay(SRK('아 맞다 님앙!!',2),SRK('새로운 던전 발견된거 알고있음?',2),SRK('저 그 얘기 하려고 했음!!',2),ME('…갑자기 던전이요?'),IN('화제를 돌리는 게 너무 노골적이잖아.'));
 sqBgm('ep0silly');await epSay(SRK('님앙!! 이번에 새로운 던전 발견됨!!',2),SRK('이상한 책이 하나 발견됐는데 사람들 책속으로 빨려들어가는거 관찰됨!!',2));
 await cutCG('assets/ep3/cg_book.jpg?v=1');await epSay(ME('…사람이 책 속으로 빨려 들어갔다고요?'),SRK('분명 던전임!!',2),SRK('동화책이니까 안에 왕자님도 있고 공주님도 있을거아님?',2),SRK('왕관이라도 훔쳐내면 대박임!!',2));await cutCGHide(400);
 await epSay(ME('아니, 사람이 빨려 들어갔다면서요.'),ME('그게 더 중요한 문제 아닌가요?'),SRK('님앙 빨리 가보셈!!',2),SRK('다른사람이 왕관 먼저 가져가면 어떡함!!',2),SRK('빨리 ㄱㄱ!!',2));
 cutPush('me',.03,300);await epSay(ME('아니, 잠깐만요. 아까 정상화 이야기는…….'),SRK('님앙 화이팅임!!',2),SRK('왕관 가져오셈!!',2),IN('이 자식, 어떻게든 나를 내보내려는 것 같은데.'),IN('……그런데 왕관은 얼마에 팔리지?'));
 /* SCENE 08 : 동화 속 세계 해금 */
 E.bookOpen=1;E.st='08';E.rookTalk=1;await sqCommit(sv=>sv.ep3&&sv.ep3.bookOpen);
 epWatchFx('shake');await sqItemAcq({top:'NEW DUNGEON',title:'신규 지역 발견',img:'assets/book/f1.png?v=1',name:'동화 속 세계',desc:'총 6층 · 지하철 → 던전 선택에서 입장',saved:1});epWatchFx(null);
 await epW('님앙!! 새로운 던전 발견됨!!','동화 속 세계 갈수있음!!','왕관 얻으면 부자되는거임?','님앙 부자되면 메타몽값 많이 내셈 ㅎㅎ');await epSay(IN('얘는 무슨 이야기든 세금으로 끝나는구나.'));
 delete CUT.acts.rk;sqBgm(undefined);cutEnd();E.st='09';ep3Obj('동화 속 세계 방문 및 클리어 (지하철 → 던전 선택)',EP2ARW)}
/* SCENE 09 : 왕자의 원망 (EP.03 진행 중 최초 1회) */
{const _c=bookClear;bookClear=u=>{const E=S.ep3;if(!(E&&E.st==='09'&&!E.prince&&D&&D.th==='book'))return _c(u);
 const W=D;D.dlgLock=true;E.prince=1;E.st='10';save();
 (async()=>{sqBgm('');await cutCG('assets/ep3/cg_prince.jpg?v=1');await wait(900);
  await epSay(E3PR('넌 대체 어디서 온 거냐?'),ME('…저요?'),ME('서대문구에서 왔는데요.'));await wait(900);
  await epSay(E3PR('그 여자가 다녀간 뒤로 모든 게 이상해졌어.'),E3PR('이곳은 원래 이런 곳이 아니었다.'),E3PR('대체 우리에게 무슨 짓을 한 거냐…….'),ME('잠깐만요. 그 여자라니, 누구를 말하는 거예요?'));
  await cutCGHide(500);await wait(1200);await epSay(IN('그 여자……?'),IN('설마 아까 마을에서 만났던 사람인가?'));
  await cutCG('assets/mush/cg_fountain.jpg?v=1',{cls:'fb',ms:300});await wait(900);await cutCGHide(300);
  await epW('님앙.. 던전 클리어함..','근데 뭔가 이상함..');sqBgm(undefined);
  if(D===W){D.dlgLock=false;E.bookDone=1;save();_c(u)}})()}}
/* SCENE 10 : 지식인을 찾아서 */
async function ep3Town(){const E=S.ep3;epClear();cutStart();E.st='11';save();
 await epSay(IN('신에게 버림받은 종족.'),IN('정상화 경고장.'),IN('그리고 그 여자가 다녀간 뒤로 이상해졌다는 동화 속 세계…….'),IN('아무래도 서로 관련이 있는 것 같은데.'));cutFace('me',2);await wait(700);
 await epSay(ME('혹시 이 마을에서 제일 많이 배운 대머리가 누구야?'));await epW('…','…');
 await epW('음.. 마법상점 주인 대머리 아니겠음?','그 대머리 300살 넘었음!!');await epSay(ME('……300살?'));await epW('ㅇㅇ 엄청 오래산 대머리임!','아는거 많을거임!!');
 await epSay(IN('대머리들은 수명도 이상하구나.'),IN('하긴, 300년이나 살았으면 뭔가 알고 있겠지.'),ME('일단 그 사람한테 가 봐야겠다.'));await epW('님앙 마법상점 ㄱㄱ');
 E.st='12';cutEnd();ep3Obj('마법상점 주인과 대화하기 (서쪽 상점가 · 마법·잡화점)',{plaza:[.03,.52],west:[.17,.42],mshop:[.5,.47],ghq1:[.5,.95],camp:[.5,.88],north:[.5,.98],south:[.5,.03],east:[.04,.5],cvs:[.52,.92],rest:[.5,.92]})}
/* SCENE 11~14 */
async function ep3Shop(){const E=S.ep3;epClear();cutStart();E.st='13';save();
 await cutCG('assets/ep3/cg_mshop.jpg?v=1');await epSay(E3MS('뭐냐. 필요한 물건이라도 있느냐?'),ME('……어?'),E3MS('왜 그렇게 쳐다보는 거지?'),ME('아니, 대머리인데 말투가 정상적이시네요.'));
 try{SFX.play('close')}catch(e){}await epSay(E3MS('당연하지. 내가 그 저주를 풀기 위해 얼마나 오랜 세월을 보냈는데.'),ME('저주요?'),E3MS('나는 오랫동안 마법을 연구해 왔다.'),E3MS('그 덕분에 내게 걸린 저주의 일부를 스스로 풀어낼 수 있었지.'),E3MS('적어도 그 멍청한 말투에서는 벗어날 수 있었다.'));
 await epSay(E3MS('하지만…….'),E3MS('머리카락만큼은 되찾지 못했다.'));cutShake(500);try{SFX.play('heavy')}catch(e){}
 await epSay(E3MS('300년 넘게 살아온 내가!'),E3MS('온갖 마법의 이치를 깨우친 내가!'),E3MS('고작 머리카락 한 올을 되찾지 못하다니!'));sqFlash(400,'#9ad8ff');
 await epSay(IN('생각보다 많이 분하신 모양인데.'));await cutCG('assets/clinic/cg_head.jpg?v=1',{cls:'fb',ms:300});await epSay(IN('…거기도 소용없겠지.'));await cutCG('assets/ep3/cg_mshop.jpg?v=1',{ms:300});
 E.st='14';save();
 await epSay(ME('그런데 방금 저주라고 하셨잖아요.'),ME('대머리가 되는 게 저주 때문이라고요?'),E3MS('그래. 우리 종족 전체에 내려진 저주다.'),ME('얼마 전에 신에게 버림받은 종족을 보호하고 있다는 이유로 길드에 경고장이 왔어요.'),ME('설마 그 종족이라는 게…….'));await wait(1200);
 sqBgm('ep0calm');await epSay(E3MS('우리 이야기겠군.'),ME('…….'));await wait(1300);
 /* SCENE 13 */
 E.st='15';save();
 await epSay(ME('그럼 대체 무슨 죄를 지었길래 종족 전체가 저주를 받은 건가요?'),E3MS('나도 모른다.'),E3MS('내가 아주 어렸을 때 우리 종족 전체에 저주가 내려졌으니까.'),E3MS('당시에는 무슨 일이 벌어지고 있는지조차 이해하지 못했지.'),ME('300년 넘게 사셨는데도 모르시는 건가요?'),E3MS('그래. 나 역시 그저 저주를 받은 자들 중 하나일 뿐이다.'),E3MS('우리가 정말로 무슨 죄를 지었는지, 그 죄가 종족 전체를 저주할 만큼 중대한 것이었는지는 알지 못한다.'));
 await epSay(E3MS('빌어먹을. 대체 무슨 죄를 지어야 머리카락까지 빼앗아 간단 말이냐.'));await wait(1200);
 await epSay(E3MS('나도 오랜만에 우리 종족의 기록을 열어봐야겠군.'),E3MS('다만 기록이라는 것은 언제나 온전하게 남아 있는 법이 아니지.'),E3MS('진실이 궁금하다면 나보다 더 오래된 존재들을 찾아가 보거라.'),ME('그런 존재들이 또 있나요?'),E3MS('세상은 네가 생각하는 것보다 훨씬 넓고 오래되었다.'));
 try{SFX.play('buff')}catch(e){}await epSay(E3MS('트럼프카드 궁전으로 가 보거라.'),E3MS('그곳이라면 무언가 단서를 얻을 수 있을지도 모르지.'),E3MS('나도 그동안 기록을 살펴보겠다.'));await cutCGHide(500);
 /* SCENE 14 */
 E.castleOpen=1;E.st='16';E.obj=null;E.arw=null;CUT.arrow=null;await sqCommit(sv=>sv.ep3&&sv.ep3.castleOpen);
 epWatchFx('shake');await sqItemAcq({top:'NEW DUNGEON',title:'신규 던전 해금',img:'assets/castle/f1.png?v=1',name:'트럼프카드 궁전',desc:'지하철 → 던전 선택에서 입장',saved:1});epWatchFx(null);
 await epW('님앙!! 새로운 목적지 생김!!','트럼프카드 궁전 갈수있음!!','근데 300살보다 더 오래산 사람이 있음?','엄청난 할배들 아님?');await epSay(ME('…그게 중요한 게 아니잖아.'));
 await epSay(IN('신에게 버림받은 종족이 대머리들이었다니.'),IN('그 사람들은 대체 무슨 잘못을 한 걸까.'));
 for(const [src,cls] of [['assets/u/doctor_full.png?v=2','fb pet'],['assets/ep1/cg_doc_mochi.jpg?v=1','fb'],['assets/sq/rookie_big.png?v=2','fb pet']]){await cutCG(src,{cls,ms:500});await wait(1300);await cutCGHide(400)}
 await epSay(IN('아무리 생각해도 그렇게 나쁜 사람들 같지는 않은데.'),IN('…조금 더 알아봐야겠다.'));await cutFade(1,1400);
 E.done=1;E.st='COMPLETE';E.doneDay=S.day;await sqCommit(sv=>sv.ep3&&sv.ep3.done);sqBgm(undefined);
 await cutBanner('신에게 버림받은 자들',true,'03');cutEnd();try{epHudUpd();render()}catch(e){}await cutFade(0,700)}
/* 상호작용 */
{const _h=t2H;t2H=P=>{const L=_h(P);const a=CUT.acts.mush;if(a&&P===T2P[T2.pan]&&a.pan===T2.pan&&ep3Ready())return L.concat([{id:'ep3mush',n:'머쉬 · 대화',r:[a.x-.03,a.y-.1,a.x+.03,a.y],door:[a.x,a.y+.03]}]);return L}}
{const _i=t2Inner;t2Inner=o=>{const E=S.ep3;
 if(o&&o.id==='ep3mush'&&ep3Ready()){sqRun(ep3Start);return true}
 if(o&&o.id==='gmaster'&&!doyaOut()&&E&&E.st==='03'&&!E.given){sqRun(ep3Doya);return true}
 if(o&&o.id==='sqrook'&&E&&E.st==='06'&&!E.rookTalk){sqRun(ep3Rookie);return true}
 if(o&&o.id==='mclerk'&&E&&E.st==='12'){sqRun(ep3Shop);return true}
 return _i(o)}}
function ep3Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const pan=SCREEN==='village'?T2.pan:null;
 if(S.bookLegacy==null){S.bookLegacy=(S.bookClear>0)?1:0;save()}if(S.castleLegacy==null){S.castleLegacy=(S.castleClear>0)?1:0;save()}
 const E=S.ep3;if(!E||E.done){for(const k of ['m3doya','m3rook','m3shop'])if(CUT.acts[k])delete CUT.acts[k];return}
 if(!CUT.on&&pan){ep3Mark('m3doya','ghq3',.5,.345,E.st==='03');ep3Mark('m3shop','mshop',.5,.40,E.st==='12');if(E.st==='06'&&CUT.acts.rookN)CUT.acts.rookN.mark=1;else if(CUT.acts.rookN)CUT.acts.rookN.mark=0}
 if(!sqFreeB())return;const vil=sqVil();if(E.obj&&!epCur()&&!CUT.arrow&&E.arw)CUT.arrow=E.arw;
 if(['01','02'].includes(E.st)&&pan==='plaza'&&vil){const g=E.got;delete S.ep3;if(g){S.ep3={st:'03',got:1,mushGone:1,d0:S.day};save();ep3Obj('길드마스터 도야에게 정상화 경고장 전달하기',SQARW.master);return}return}
 if(E.st==='06'&&E.obj&&(!E.arw||!E.arw.ghq2||E.arw.ghq2[0]!==EP3ROOK.ghq2[0]))ep3Obj(E.obj,EP3ROOK); // 예전 세이브의 화살표 위치 갱신
 if(E.st==='03'&&!E.obj&&pan)ep3Obj('길드마스터 도야에게 정상화 경고장 전달하기',SQARW.master);
 if(['04','05'].includes(E.st)&&pan){E.st='06';ep3Obj('길드 2층 신입사원 대머리와 대화하기',EP3ROOK)}
 if(['07','08'].includes(E.st)&&pan){E.st='09';E.bookOpen=1;ep3Obj('동화 속 세계 방문 및 클리어 (지하철 → 던전 선택)',EP2ARW)}
 if(E.st==='10'&&pan&&vil){if(!E.bookDone){E.st='09';E.prince=0;save();return}return sqRun(ep3Town)}
 if(E.st==='11'&&pan&&vil)return sqRun(ep3Town);
 if(['13','14','15'].includes(E.st)&&pan){E.st='12';ep3Obj('마법상점 주인과 대화하기 (서쪽 상점가 · 마법·잡화점)',null)}
 if(E.st==='16'&&pan&&vil){E.done=1;E.st='COMPLETE';E.doneDay=S.day;save()}
 }catch(e){console.error('ep3Poll',e)}}
setInterval(ep3Poll,600);

window.GAME={get S(){return S},get KEY(){return KEY},set KEY(v){KEY=v},load:()=>load(),render:()=>render(),validSave:x=>validSave(x),toast:t=>toast(t),closeModal:()=>closeModal(),resetScreen:()=>{D=null;SCREEN='village'},hookSave:f=>{const _s=save;save=function(){const r=_s.apply(this,arguments);try{f()}catch(e){}return r}},get P(){return P},get ACT(){return ACT}};
window.__gameReady=1;if(window.ACCT)ACCT.boot(); /* 로그인 → 클라우드 세이브 → load() → render() 는 auth.js · cloud.js 가 진행 */
window.__g={get D(){return D},get S(){return S},get B(){return B},move,pAttack,pSkill,pWait,RECIPE,itStat,P,ACT,BLD,canPlace,get BM(){return BM},bmBar,fl,get F(){return F},tacNow,inCombat,DEV,EVT,SK};
window.__x={rngTarget:u=>rngTarget(u),clearLine:(a,b)=>clearLine(a,b),JOBS,advReq,canAdv,advOpts,mk:(b,l)=>mk(b,l),facCost,canCost,facMax,guildNeed,capOf,canWear,itemById,ownerOf,mkey,matLv,MAT,storeCap,MEAL,mealOk,POT,canPay,QOf,CHAIN,clinicCost,taxOf,SCOUT,dWalk:(x,y)=>dWalk(x,y),occAt:(x,y)=>occAt(x,y),onMap:s=>onMap(s),skLv,spLeft,skillsOf,stats,condOf,canSortie,GLV,BDEF,rcLock,craftCost,itPrice,get BM(){return BM},bmBar,canPlace,shopStock,CROP,HERB};
}
