/* ===================== SUB QUEST #09 「저도 강해지고싶음.」 (의사맨 ★3 → ★4) =====================
   - 개방: EP.04 완료 + 서브퀘 #02 완료. 자동 시작하지 않고, 수용소 안 주인공 숙소 구석의 의사맨(「!」)에게 말을 걸면 시작
   - S.sq.SQ_009 = {st, n(완주 횟수 0~5), lastRun(마지막으로 센 출정 번호), up(승급 적용), upSeen(승급 연출 봄), done}
   - 완주는 의사맨이 파티에 있는 채로 연세탈모의원에 들어가(D.sq9) 5층 원장까지 쓰러뜨렸을 때만 1회. 도야가 조건을 말하기 전 기록은 세지 않음
   - 승급은 용병 데이터에 m.gup='E' (EP.04 카일·리나와 같은 방식). 레벨·장비·초월은 그대로, 스킬 구성은 아직 그대로 */
const sq9=()=>sqQ('SQ_009'),SQ9N=5,SQ9POS=[.645,.775],D9GO=['VISIT_MASTER','DUNGEON_COMPLETED','RETURN_MASTER','POWERUP_MAGIC'];
SQIDS.push('SQ_009');
/* ★4 의사맨 컷신 배우. 다른 장면이 'doc'(★3 도트)을 부르면 승급 뒤에는 이 그림으로 바꿔 준다 */
{const r=(a,n)=>Array.from({length:n},(_,i)=>a+i);EPA.doc4={im:UQ4.doctor.ws,cw:120,ch:120,ref:102,foot:5,runR:1,F:{idle:r(0,4),hold:r(0,4),heart:r(0,4),eat:r(0,4),stand:r(0,4),nod:r(0,4),fw:r(4,8),run:r(12,7),bw:r(19,7),up:r(26,8),point:[26,27,28,29],back:[35],plain:[34],left:[36],right:[37],hit:r(38,4),deny:[36,34,37,34]}};WALKERS.doc4=1}
{const _a=cutAct;cutAct=function(id,k,...r){return _a(id,k==='doc'&&docUp()?'doc4':k,...r)}}
/* 선물받은 완드는 몸 뒤쪽 어깨에 멘 모습으로 그린다 — 몸보다 먼저 그려서 얼굴·팔을 가리지 않음 (★4 그림에는 이미 완드가 있음) */
{const _x=cutDrawX;cutDrawX=(x,a,E,im,fi,k,px,py,sz,chH,now)=>{const w=a.wand&&a.k!=='doc4'&&GIMG('assets/sq/wand_c.png?v=1');if(w&&w.complete&&w.naturalWidth){
 const s=chH*.56,side=a.anim==='run'||a.anim==='fw'&&String(E.F.fw)===String(E.F.run),d=side?(a.flip?1:-1):1,hy=a.hop?Math.abs(Math.sin(now/165+(a.ph||0)))*chH*.16:0;x.save();if(a.alpha!=null)x.globalAlpha=a.alpha;x.translate(px+d*chH*(side?.2:.27),py-chH*.4-hy);if(d<0)x.scale(-1,1);if(a.wand>1){x.shadowColor='#d8ff7a';x.shadowBlur=chH*.25*(1+.4*Math.sin(now/90));x.filter='brightness(1.25)'}x.rotate(.12);x.drawImage(w,-s*.5,-s*.5,s,s*w.naturalHeight/w.naturalWidth);x.restore()}
 _x(x,a,E,im,fi,k,px,py,sz,chH,now)}}
let SQ9ON=0;{const n=T2P.ghq3.npc,_h=n.hide;n.hide=()=>!!SQ9ON||!!(_h&&_h())} // 장면 중에는 도야도 배우로 세운다
const d9K=()=>docUp()?'doc4':uqActor('doctor');
function d9P(anim,o={}){const a=CUT.acts.doc9;if(!a)return;if(docUp()){a.k='doc4';cutAnim('doc9',EPA.doc4.F[anim]?anim:'idle',Object.assign({ms:240,flip:0},o));return}a.k='mf_doc8';mfP('doc9',anim,Object.assign({flip:0},o))}
async function d9W(x,y,spd=.16,path){const a=CUT.acts.doc9;a.k=d9K();a.anim='run';a.t0=performance.now();await cutWalk('doc9',x,y,{spd,direct:!path});d9P('idle')}
const d9Look=tx=>{const a=CUT.acts.doc9;if(a)d9P('stand',{flip:tx>a.x?1:0})};
const sq9St=st=>sqSet('SQ_009',{st});
const hero9=()=>{const m=heroM()||epMe();return m&&m.name||'주인공'},josaW=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c<11172&&c%28?'과':'와'};
const sq9Say=(id,t,ms=1300)=>{const a=CUT.acts[id];if(a)a.say={t,t0:performance.now(),ms}};
function sq9Obj(){const Q=sq9();if(!Q)return;const m=Q.st==='DUNGEON_PROGRESS'?[`의사맨과 함께 연세탈모의원 완주하기 (${Math.min(SQ9N,Q.n||0)} / ${SQ9N})`,EP2ARW]:Q.st==='VISIT_MASTER'?['의사맨과 함께 마스터를 찾아가기 (길드 3층 마스터실)',SQARW.master]:D9GO.includes(Q.st)?['의사맨과 함께 마스터에게 돌아가기 (길드 3층 마스터실)',SQARW.master]:null;sqObjOf('SQ_009',m&&m[0],m&&m[1])}

/* 숙소는 화면 아래쪽이라 대화창에 가려진다 → 두 사람을 확대해서 위로 올려 보여 준다 */
function sq9Zoom(on){const c=$('#town2'),r=t2Rect();if(!c||!r)return;if(on){c.style.transformOrigin=`${(r.ox+.675*r.w)/c.width*100}% ${(r.oy+.74*r.h)/c.height*100}%`}c.style.transition=`transform ${600/(EP0.sp||1)}ms cubic-bezier(.3,.7,.3,1)`;c.style.transform=on?'translate(-12%,-30%) scale(1.9)':''}
/* ---------- SCENE 01~03 : 숙소 ---------- */
async function sq9a(){const Q=sq9();if(!Q||Q.st!=='AVAILABLE')return;sq9St('STARTED');e4Cut();T2.goal=null;
 cutAct('doc9','mf_doc8',SQ9POS[0],SQ9POS[1],'idle',{free:1,wand:1});await cutWalk('me',SQ9POS[0]+.06,SQ9POS[1]+.005,{spd:.16});cutFace('me',3);sq9Zoom(1);await wait(650);
 d9P('wave',{ms:200});cutEmo('doc9','e:shine',1500);try{SFX.play('event')}catch(e){}await epSay(DO8('반갑대머리!!!',0));
 await epSay(M4('왜 구석에서 그렇게 할 말 많은 얼굴로 쳐다보고 있어요?'));d9P('look',{ms:380});cutEmo('doc9','sweat',1600);await wait(1500);await epSay(I4('또 무슨 부탁을 하려고 저러는 거지.'));
 await sqCard('SUB QUEST #09','저도 강해지고싶음.','서브퀘스트 발생!');
 /* SCENE 02 : 위아래로 훑어본다 */
 sq9St('POWERUP_REQUEST');d9P('susp',{ms:450});await wait(1500);cutEmo('me','e:shine',1200);await wait(900);
 await epSay(DO8('님 옷도 새거같고 강해보임…',2));await wait(500);{const a=CUT.acts.doc9,x0=a.x;await cutTween(450,e=>{a.x=x0+.018*e})}d9P('plead',{ms:420});
 await epSay(DO8('저도 주셈.',0),M4('…뭘요?'),DO8('그거.',1));d9P('point',{once:true,ms:200});try{SFX.play('pop')}catch(e){}await epSay(DO8('파워업.',5),M4('그걸 저한테 달라고 하면 어떡해요….'),I4('무슨 옷이라도 나눠 입자는 것처럼 말하네.'));
 d9P('plead',{ms:420});cutEmo('doc9','e:shine',1800);await wait(1500);
 /* SCENE 03 */
 await epSay(M4('저도 마스터님이 해주신 거예요.'),DO8('그럼 마스터한테 가면 됨?',6),M4('해주실지는 모르겠는데… 한번 물어볼까요?'));d9P('idle');cutEmo('doc9','ex',1000);await wait(300);
 await epSay(DO8('님도 같이 가주셈.',0),M4('혼자 가면 되잖아요.'),DO8('님이 말하면 더 잘해줄 것 같음.',5));cutEmo('me','sigh',1300);await wait(600);await epSay(M4('…알겠어요. 같이 가요.'));
 {const a=CUT.acts.doc9;a.hop=1;a.wand=1}cutEmo('doc9','e:heart',1600);try{SFX.play('buff')}catch(e){}await epSay(DO8('ㄱㄱ!!!',0));CUT.acts.doc9.hop=0;
 sq9St('VISIT_MASTER');sq9Zoom(0);await wait(500);const p9=CUT.acts.doc9;cutEnd();sq9Follow(p9.x,p9.y);await sqCard('퀘스트 갱신','의사맨과 함께 마스터를 찾아가기','✔ 의사맨의 부탁 듣기');sq9Obj()}

/* ---------- 마스터실 무대 ---------- */
async function sq9Set(walk){const f=CUT.acts.doc9,fx=f&&f.pan==='ghq3'&&!f._in?[f.x,f.y]:walk&&T2.pan==='ghq3'?[T2.x,T2.y]:null;sqfOff();e4Cut();SQ9ON=1;T2.goal=null;
 if(T2.pan!=='ghq3'){await cutGo('ghq3',.545,.475,0);walk=0}const N=T2P.ghq3.npc;cutAct('dy9',uqActor('doya'),N.x,N.y,'idle',{ms:240,free:1});
 cutAct('doc9',docUp()?'doc4':'mf_doc8',fx&&walk?fx[0]:.455,fx&&walk?fx[1]:.475,'idle',{free:1,wand:1,ms:500});
 if(walk){await Promise.all([cutWalk('me',.545,.475,{spd:.2}),(async()=>{if(CUT.acts.doc9)CUT.acts.doc9.vis=Math.hypot((fx[0]-T2.x)*1.33,fx[1]-T2.y)>.03?1:0;await wait(330);CUT.acts.doc9.vis=1;await d9W(.455,.475,.2,1)})()])}T2.x=.545;T2.y=.475;cutFace('me',0);d9P('back');T2.camX=.5;T2.camY=.40}
/* ---------- SCENE 04~05 : 모범납세대머리 → 조건 ---------- */
async function sq9b(){sq9St('MASTER_CONDITION');sqObjOf('SQ_009',null,null);await sq9Set(1);await wait(300);
 await epSay(DY('무슨 일이야?'));await d9W(.478,.435,.07);d9P('plead',{ms:420});await epSay(DO8('님앙.. 저도 강해지고싶음..',9));cutEmo('dy9','e:q',1500);await wait(500);await epSay(DY('?'));
 await epSay(DO8('저도 모범납세대머리임..',9));d9P('arms',{ms:500});cutEmo('doc9','e:shine',1300);await wait(1500);cutAnim('dy9','nod',{ms:240});await epSay(DY('그렇긴 해.'),I4('납세 실적은 확실한가 보다.'));
 d9P('clap',{ms:200});cutEmo('doc9','e:heart',1500);await wait(1300);d9P('plead',{ms:420});
 /* SCENE 05 */
 await wait(700);await epSay(DY('조건이 있어.'));d9P('sweat',{ms:300});await wait(1100);cutAnim('dy9','point',{once:true,ms:220});const h=hero9();await epSay(DY(`${h}${josaW(h)} 함께 연세탈모의원을 5바퀴 완주해.`));cutAnim('dy9','idle',{ms:240});
 d9P('idle');await epSay(DO8('오.',0),M4('…저도요?'),DY('응.'));d9Look(T2.x);cutFace('me',3);CUT.acts.doc9.hop=1;await epSay(DO8('님아 같이 ㄱㄱ!!!',4));cutEmo('me','gloom',1600);await epSay(I4('왜 또 내 일이 되는 거지.'));CUT.acts.doc9.hop=0;
 d9P('smug',{ms:400});CUT.acts.doc9.wand=2;try{SFX.play('buff')}catch(e){}await wait(1200);
 sqSet('SQ_009',{st:'DUNGEON_PROGRESS',n:0,lastRun:null,from:S.rec.runs});await sqCommit(sv=>sv.sq&&sv.sq.SQ_009&&sv.sq.SQ_009.st==='DUNGEON_PROGRESS');sq9End();
 await sqCard('퀘스트 갱신',`의사맨과 함께 연세탈모의원 완주하기 0 / ${SQ9N}`,'의사맨을 전투 파티에 편성한 상태로 연세탈모의원을 완주하세요.');sq9Obj()}
function sq9End(){SQ9ON=0;T2.camX=T2.camY=null;delete CUT.acts.doc9;delete CUT.acts.dy9;CUT.fx=[];CUT.mfx=[];sqBgm(undefined);cutEnd();try{render()}catch(e){}}

/* ---------- 연세탈모의원 완주 집계 ---------- */
const sq9Doc=()=>S.party.some(id=>{const m=byId(id);return m&&m.uq==='doctor'});
{const _s=startClinic;startClinic=function(){const d0=D,r=_s.apply(this,arguments);if(D&&D!==d0&&D.th==='clinic'&&sq9Doc())D.sq9=1;return r}}
let SQ9LN=null;
{const _c=clinicClear;clinicClear=function(u){try{const Q=sq9(),rid=S.rec.runs;if(Q&&Q.st==='DUNGEON_PROGRESS'&&Q.lastRun!==rid&&(Q.n||0)<SQ9N){if(D.sq9&&sq9Doc()){Q.lastRun=rid;Q.n=(Q.n||0)+1;if(Q.n>=SQ9N)Q.st='DUNGEON_COMPLETED';save();SQ9LN=`서브퀘 「저도 강해지고싶음.」 완주 ${Q.n} / ${SQ9N}`;toast(`의사맨과 함께 완주! ${Q.n} / ${SQ9N}`);try{SFX.play(Q.n>=SQ9N?'fanfare':'event')}catch(e){}}else SQ9LN='서브퀘 #09: 의사맨이 파티에 없어서 완주 횟수에 들어가지 않았어요'}}catch(e){console.error('sq9',e)}return _c.apply(this,arguments)}}
{const _w=clearRw;clearRw=function(t,f,l){if(SQ9LN){l=(l||[]).concat(SQ9LN);SQ9LN=null}return _w(t,f,l)}}

/* ---------- SCENE 06 : 약속은 약속이니까 ---------- */
async function sq9c(){sqSet('SQ_009',{st:'RETURN_MASTER'});sqObjOf('SQ_009',null,null);await sq9Set(1);await wait(200);
 await d9W(.478,.435,.14);{const a=CUT.acts.doc9;d9P('clap',{ms:170});a.hop=1}await epSay(DO8('님앙!!! 다섯바퀴 다 돌고 왔음!!!',0));CUT.acts.doc9.hop=0;d9P('idle');await wait(700);
 cutEmo('dy9','ex',1200);await epSay(DY('그걸 진짜 했어?'),DY('농담이었는데….'));sqBgm('');d9P('shock');await wait(1700);sq9Say('doc9','?????',2200);cutEmo('doc9','e:q',1800);cutEmo('me','e:q',1500);await epSay(DO8('?????',6));await epSay(M4('…….'),I4('다섯 번이나 탈모의원 원장을 죽이고 왔는데.'));
 await wait(500);{const a=CUT.acts.dy9,y0=a.y;await cutTween(600,e=>{a.y=y0+.02*e})}await epSay(DY('약속은 약속이니까.'));await sq9Magic()}
async function sq9Magic(){sq9St('POWERUP_MAGIC');const a=CUT.acts.doc9;d9P('idle');sqBgm('boss');cutAnim('dy9','point',{once:true,ms:220});try{SFX.play('buff')}catch(e){}await cutWalk('me',.60,.50,{spd:.12});cutFace('me',3);
 await d9W(.49,.46,.12);await cutCam(.49,.42,400);
 CUT.fx=[{x:a.x,y:a.y,t0:performance.now()}];for(const [w,d] of [[4.4,6500],[2.9,6500]])mfx('circ',a.x,a.y,{under:1,w,ay:.74,dur:d,ms:110});try{SFX.play('portal')}catch(e){}await wait(1100);a.wand=2;d9P('shine',{ms:200});try{SFX.play('fire')}catch(e){}
 for(let i=0;i<5;i++)mfx('spark',a.x+(i%2?.02:-.02),a.y,{up:.3+i*.2,w:2,ay:.5,ms:110,t0:performance.now()+i*260/(EP0.sp||1)});cutShake(900);a.shake=.5;await wait(1300);mfx('start',a.x,a.y,{up:.5,w:2.4,ay:.6,ms:170});try{SFX.play('genesis')}catch(e){}await wait(700);sqFlash(900,'#fff8dc');
 /* 실제 승급 → 저장 → 연출 */
 sq9Up();await sqCommit(sv=>sv.sq&&sv.sq.SQ_009&&sv.sq.SQ_009.up);a.shake=0;CUT.fx=[];CUT.mfx=[];d9P('idle');await sq9Fx();await sq9d()}
function sq9Up(){const Q=sq9(),m=docM();if(!Q||Q.up)return m;if(m&&(m.gr||'R')==='R'){const h0=stats(m).hp;m.gup='E';m.gr='E';if(m.hp>0)m.hp=Math.min(stats(m).hp,m.hp+Math.max(0,stats(m).hp-h0))}Q.up=1;Q.st='DOCTOR_UPGRADED';save();return m}
async function sq9Fx(){const m=docM();await imgReady('assets/u/doctor4_full.png',4000);if(m)await ep4UpFx(m,{top:'CHARACTER POWER UP',t1:'4성 승급 성공!'});sqSet('SQ_009',{upSeen:1,st:'FINAL_DIALOGUE'});try{render()}catch(e){}await wait(60)}
/* ---------- SCENE 07 : 반짝?번쩍! ---------- */
async function sq9d(){const a=CUT.acts.doc9;sqBgm('village');cutAnim('dy9','idle',{ms:240});/* 이어하기일 때만 제자리로 옮기고, 장면이 이어지면 걸어서 */const far=(x,y,X,Y)=>Math.hypot((x-X)*1.33,y-Y)>.12;if(far(a.x,a.y,.49,.46)){a.x=.49;a.y=.46}else if(far(a.x,a.y,.49,.46)===false&&Math.hypot(a.x-.49,a.y-.46)>.005)await d9W(.49,.46,.12);if(far(T2.x,T2.y,.585,.475)){T2.x=.585;T2.y=.475}else await cutWalk('me',.585,.475,{spd:.1});cutFace('me',3);d9P('left',{ms:300});await wait(600);d9P('right',{ms:300});await wait(600);d9P('idle');await wait(400);
 d9P('up',{ms:130});a.hop=1;const iv=setInterval(()=>{try{SFX.play('pop')}catch(e){}},520);const fl=()=>{a.shine=2;mfx('flash',a.x,a.y,{up:.95,w:1.5,ay:.5,ms:85});try{SFX.play('buff')}catch(e){}};setTimeout(fl,500);await epSay(DO('님아 저 강함! 반짝?번쩍!'));fl();sqFlash(350,'rgba(255,244,190,.7)');await wait(1100);
 await epSay(M4('축하하긴 하는데 그….'));clearInterval(iv);a.hop=0;a.shine=0;d9P('plain');sqBgm('');await epSay(M4('반짝?번쩍은 무슨 뜻이에요?'));await wait(1300);d9P('right');await wait(700);
 d9P('deny',{ms:260});cutEmo('doc9','sigh',1500);await epSay(DO('님 그것도 모름? 에바에바…'));await wait(900);cutEmo('me','gloom',1500);await epSay(M4('…….'));await sq9Fin()}
async function sq9Fin(){await cutFade(1,900);const Q=sq9();sq9Up();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});CUT.arrow=null;await sqCommit(sv=>sv.sq&&sv.sq.SQ_009&&sv.sq.SQ_009.done);epClear();sq9End();
 await sqDone('09','저도 강해지고싶음.',`<span>완료 보상</span><p><img src="${UQ4.doctor.face}" alt="">의사맨 4성</p><p>⭐ 영구 승급</p>`,'님아 저 강함!');toast('자동 저장 완료 ✔');try{epHudUpd();render()}catch(e){}await cutFade(0,600)}

/* ---------- 배치 · 발동 · 이어하기 ---------- */
function sq9Follow(x,y){sqfOn([['doc9',d9K(),x,y]]);if(CUT.acts.doc9)CUT.acts.doc9.wand=1}
/* 지금 의사맨을 이 퀘스트가 데리고 있는지 (수용소의 평소 의사맨은 잠시 숨김) */
function sq9Has(){const Q=S&&S.sq&&S.sq.SQ_009,Q5=S&&S.sq&&S.sq.SQ_025;if(Q5&&!Q5.mir&&!Q5.done&&Q&&Q.st==='AVAILABLE')return false; // 서브퀘 #25가 수용소 의사맨과 먼저 이야기해야 하면 양보
 return !!Q&&!mainOn()&&!SQC.on&&!SQF.ids.includes('docF')&&(['AVAILABLE','STARTED','POWERUP_REQUEST','MASTER_CONDITION'].includes(Q.st)||D9GO.includes(Q.st))}
{const _h=t2H;t2H=P=>{const L=_h(P),a=CUT.acts.doc9N;return a&&!CUT.on&&P===T2P.camp&&T2.pan==='camp'?[{id:'sq9doc',n:'의사맨 · 대화',r:[a.x-.035,a.y-.13,a.x+.035,a.y+.01],door:[a.x+.05,a.y+.01]}].concat(L):L}}
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='sq9doc'){if(sq9()&&sq9().st==='AVAILABLE'&&sqFree()){delete CUT.acts.doc9N;sqRun(sq9a)}return true}return _i(o)}}
function sq9Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;S.sq=S.sq||{};const pan=SCREEN==='village'?T2.pan:null;let Q=S.sq.SQ_009;
 if(!Q){if(S.ep4&&S.ep4.done&&S.sq.SQ_002&&S.sq.SQ_002.st==='COMPLETED'&&docM()&&!docUp()){Q=S.sq.SQ_009={st:'AVAILABLE',openDay:S.day};save()}else return}
 /* 구석에 서서 주인공을 계속 바라보는 의사맨 */
 const here=pan==='camp'&&Q.st==='AVAILABLE'&&!CUT.on&&sq9Has();if(here){let a=CUT.acts.doc9N;if(!a){a=cutAct('doc9N','mf_doc8',SQ9POS[0],SQ9POS[1],'idle',{free:1,mark:1,wand:1,ms:600})}const dx=(T2.x-a.x)*1.6,dy=T2.y-a.y,an=Math.abs(dx)>Math.abs(dy)*1.2?'stand':'idle';if(a.anim!==an){a.anim=an;a.t0=performance.now()}a.flip=an==='stand'&&dx>0?1:0}else if(CUT.acts.doc9N)delete CUT.acts.doc9N;
 if(Q.st==='COMPLETED'||!sqFree())return;
 if(Q.st==='STARTED'||Q.st==='POWERUP_REQUEST'){Q.st='AVAILABLE';sq9Zoom(0);save()}
 if(Q.st==='MASTER_CONDITION'){Q.st='VISIT_MASTER';save()}
 if(Q.st==='DUNGEON_PROGRESS'&&(Q.n||0)>=SQ9N){Q.st='DUNGEON_COMPLETED';save()}
 if(Q.up&&D9GO.includes(Q.st)){Q.st=Q.upSeen?'FINAL_DIALOGUE':'DOCTOR_UPGRADED';save()}
 const key=Q.st+(Q.n||0);if(sq9Poll.o!==key||!Q.obj&&(Q.st==='DUNGEON_PROGRESS'||D9GO.includes(Q.st))){sq9Poll.o=key;if(Q.st!=='AVAILABLE')sq9Obj()}
 if(!pan)return;const vil=sqVil(),go=D9GO.includes(Q.st);
 if(go&&!SQC.on&&!CUT.acts.doc9&&(!SQF.ids.length||SQF.ids.includes('doc9')))sq9Follow();if(!go&&SQF.ids.includes('doc9'))sqfOff();
 if(!vil)return;
 if(go&&pan==='ghq3')return sqRun(Q.st==='VISIT_MASTER'?sq9b:sq9c);
 if(Q.st==='DOCTOR_UPGRADED')return sqRun(async()=>{await sq9Set(0);await sq9Fx();await sq9d()});
 if(Q.st==='FINAL_DIALOGUE')return sqRun(async()=>{await sq9Set(0);await sq9d()})
 }catch(e){console.error('sq9Poll',e)}}
setInterval(sq9Poll,300);
