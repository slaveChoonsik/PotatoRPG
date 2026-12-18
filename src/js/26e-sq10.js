/* ===================== SUB QUEST #10 「여우신의 숲」 =====================
   - 개방: 서브퀘 #09 완료 직후. 자동 시작하지 않고, 개방 뒤 편의점에 새로 들어가면 시작 (개방 전 방문은 세지 않음)
   - S.sq.SQ_010 = {st, openDay, pend(개방 뒤 편의점 입장), unlockDay, miko(무녀 대화 봄), midDone, met(여우신 첫 대면 봄), staffGot, staffId, rwd(완주 보상 지급), done, doneDay}
   - 실제 던전은 기존 여우 신사(9층): 5층 「홍련 여우무녀」에서 무녀 장면, 9층 「아홉 꼬리 신령」이 여우신
   - 여우신의 숲은 이 퀘스트로 영구 해금. 해금 전부터 여우 신사를 완주했던 저장은 S.foxLegacy=1로 계속 들어갈 수 있음
   - 여우신의 스태프는 ★4 지팡이(능력치는 일반 ★4 지팡이와 같음, 임시). 보관함이 가득 차도 넣는다 */
const sq10=()=>sqQ('SQ_010'),F10='assets/sq/fox10/';
SQIDS.push('SQ_010');if(typeof DTH!=='undefined'&&DTH.fox)DTH.fox.n='여우신의 숲';if(typeof EN!=='undefined'&&EN.kboss)EN.kboss.n='여우신';
const SQ10S=['AVAILABLE','STARTED','FOX_RUMOR','FOREST_UNLOCKED','FOREST_ENTERED','MID_BOSS_DIALOGUE','MID_BOSS_DEFEATED','FOX_ENCOUNTER','FOX_DEFEATED','HUMAN_TRANSFORMATION','CURSE_HISTORY','NORMALIZATION_REVEALED','FOX_ADVICE','STAFF_ACQUIRED','FORCED_RETURN','DUNGEON_CLEARED','COMPLETED'];
const s10at=(Q,s)=>!!Q&&SQ10S.indexOf(Q.st)>=SQ10S.indexOf(s);
const sq10St=st=>sqSet('SQ_010',{st});
const FXH=(t,f='n')=>({n:'여우신',f:F10+'f_'+f+'.png?v=1',t}),FXK=t=>({n:'여우신',f:'assets/fox/kboss_face.png?v=1',t}),MIKO=t=>({n:'홍련 여우무녀',f:F10+'miko_f.png?v=1',t});

/* ---------- 여우신의 숲 잠금 · 이름 ---------- */
function foxLocked(){const Q=sq10();return !S.foxLegacy&&!s10at(Q,'FOREST_UNLOCKED')}
{const _dl=dselList;dselList=()=>{const L=_dl(),c=L.find(x=>x.a==='fox');if(c){if(foxLocked()){Object.assign(c,{n:'🔒 ???',d:'아직 알려지지 않은 던전이에요. 마을 어딘가에서 소문을 들을 수 있을지도 몰라요.',b:'잠김',a:'foxlock',drops:0})}else{c.n='여우신의 숲 · 9층';c.d='지하철 30분 · '+c.d}}return L}}
queueMicrotask(()=>{ACT.foxlock=()=>toast('🔒 아직 가는 길을 모르는 던전이에요');const _f=ACT.fox;ACT.fox=()=>{if(foxLocked())return ACT.foxlock();return _f()}});

/* ---------- 인간 모습 여우신 도트 (던전 안) ---------- */
const FXA={im:F10+'foxh.webp?v=1',cw:191,ch:178,ref:156,foot:4};
const FXP={idle:[0,0,0,0,0,0,0,0,0,0,1],talk:[4,0,4,0],cross:[3],crossC:[2],hand:[5],handS:[6],handC:[7],make:[8,9,10,11,12,13,14,15],hold:[16,16,16,16,16,16,16,19],give:[20,21,22],smug:[23],cast:[24,25,26,27],vortex:[28],pillar:[29],stand:[30]};
function foxhDraw(x,m,T){const im=GIMG(FXA.im);if(!im.complete||!im.naturalWidth||m.vis===0)return;const now=performance.now(),px=m.x*T+16,py=m.y*T+T-3,H_=T*1.62,k=H_/FXA.ref,fr=FXP[m.an]||FXP.idle,n=fr.length;
 let i=Math.floor((now-(m.t0||0))/(m.ms||220));i=m.once?Math.min(i,n-1):i%n;
 x.save();x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(px,py,T*.38,T*.12,0,0,7);x.fill();
 x.globalCompositeOperation='lighter';{const a=.22+.07*Math.sin(now/320),g=x.createRadialGradient(px,py-H_*.5,0,px,py-H_*.5,H_*.9);g.addColorStop(0,`rgba(210,225,255,${a})`);g.addColorStop(1,'rgba(150,170,255,0)');x.fillStyle=g;x.beginPath();x.arc(px,py-H_*.5,H_*.9,0,7);x.fill()}x.globalCompositeOperation='source-over';
 x.imageSmoothingEnabled=true;if(m.alpha!=null)x.globalAlpha=m.alpha;x.translate(px,py+Math.sin(now/600)*.8);if(m.flip)x.scale(-1,1);x.drawImage(im,fr[i]*FXA.cw,0,FXA.cw,FXA.ch,-FXA.cw*k/2,-(FXA.ch-FXA.foot)*k,FXA.cw*k,FXA.ch*k);x.restore()}

/* ---------- 편의점 지도 (휴대폰) ---------- */
function sq10Phone(on){let d=$('#sq10ph');if(!on){if(d){d.classList.remove('on');setTimeout(()=>d.remove(),500)}return wait(450)}
 d=cutOv('sq10ph');d.innerHTML=`<div class="ph"><div class="mp"><i class="a">🏪</i><i class="b">📍</i></div><div class="tx"><b>여우신의 숲</b>🚇 지하철 약 30분</div></div>`;void d.offsetWidth;d.classList.add('on');try{SFX.play('pop')}catch(e){}return wait(500)}

/* ---------- SCENE 01~02 : 편의점 소문 → 던전 해금 ---------- */
async function sq10a(){const Q=sq10();if(!Q||s10at(Q,'FOREST_UNLOCKED'))return;e4Cut();T2.goal=null;if(T2.pan!=='cvs')await cutGo('cvs',.52,.9,0);sqSet('SQ_010',{st:'STARTED',pend:0});await wait(300);try{await cutWalk('me',.44,.62,{spd:.16})}catch(e){}cutFace('me',3);await wait(300);
 await epSay(SCLK('혹시 그 얘기 들어보셨어요?'),M4('무슨 얘기요?'),SCLK('숲속에 여우신이 살고 있대요.'));try{SFX.play('harp')}catch(e){}await cutCG(F10+'cg_fox_sleep.jpg?v=1',{cls:'dawn',ms:600});await epSay(M4('여우신이요?'),SCLK('네. 아주 오래전부터 그 숲에 살고 있었다는데, 얼마나 오래 살았는지는 아무도 모른대요.'));await cutCGHide(500);
 sq10St('FOX_RUMOR');await wait(500);await epSay(I4('여우신이라면 상당히 오랜 세월을 살아왔겠지.'));
 try{SFX.play('harp')}catch(e){}await cutCG('assets/ep3/cg_mshop.jpg?v=1',{cls:'fb',ms:600});await epSay(Object.assign(E3MS('진실이 궁금하다면 나보다 더 오래된 존재들을 찾아가 보거라.'),{n:'마법상점 주인 (회상)'}));await cutCGHide(500);
 await epSay(I4('리선족의 저주에 대해서도 뭔가 알고 있지 않을까?'),M4('그 숲이 어디에 있는데요?'));
 await sqCard('SUB QUEST #10','여우신의 숲','서브퀘스트 발생!');
 /* SCENE 02 */
 await epSay(SCLK('여기서 지하철 타고 30분 정도면 갈 수 있어요.'),M4('…30분이요?'),SCLK('네. 생각보다 가까워요. 위치 알려드릴게요.'));
 await sq10Phone(1);await wait(1500);await epSay(M4('아… 감사합니다.'));await sq10Phone(0);await wait(900);
 await epSay(I4('서대문구는 대체 뭐 하는 동네인 걸까.'));await wait(400);
 await epW('님앙 새로운 던전 열렸음!','지하철 타고 갈 수 있음. 궁금하면 가보셈!');
 sqSet('SQ_010',{st:'FOREST_UNLOCKED',unlockDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_010&&sv.sq.SQ_010.st==='FOREST_UNLOCKED');
 await sqDark(.92,500);await sqItemAcq({top:'NEW DUNGEON UNLOCKED',title:'여우신의 숲',img:'assets/fox/icon.jpg?v=1',name:'“아주 오랜 세월을 살아온 신비로운 존재가 머무는 숲.”',desc:'이동 수단 지하철 · 이동시간 30분 · 던전 규모 9층',saved:1});await sqDark(0,400);
 cutEnd();sqObjOf('SQ_010','여우신의 숲을 방문하기 (던전 선택 · 지하철)',EP2ARW);await sqCard('퀘스트 갱신','여우신의 숲을 방문하기','던전 목록에서 여우신의 숲을 골라 지하철로 가 보세요.')}

/* ---------- 던전 입장 : 지하철 30분 ---------- */
{const _s=startFox;startFox=function(){const d0=D,r=_s.apply(this,arguments);try{const Q=sq10();if(D&&D!==d0&&D.th==='fox'&&Q&&!Q.done&&s10at(Q,'FOREST_UNLOCKED')&&!s10at(Q,'FOX_DEFEATED')){D.sq10=1;if(Q.st==='FOREST_UNLOCKED'){D.dlgLock=true;const W=D;setTimeout(()=>{if(D===W)W._sq10a=1},50)}}}catch(e){console.error(e)}return r}}
async function sq10Arrive(W){W._sq10a=0;const ok=()=>D===W;cutBars(1);sqBgm('');{const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1}
 await wait(1600);const cap=cutOv('cutcap');cap.textContent='30분 후……';await wait(2000);cap.remove();sqBgm(undefined);
 sq10St('FOREST_ENTERED');sqObjOf('SQ_010','여우신의 숲 가장 깊은 곳(9층)에서 여우신 만나기',null);ep4Clean();if(ok()){W.dlgLock=false;hud()}}

/* ---------- SCENE 03 : 5층 무녀 ---------- */
async function sq10Miko(W,b){const ok=()=>D===W;W.dlgLock=true;sqSet('SQ_010',{miko:1});e4Cine(1);sqBgm('');await wait(400);
 await epSay(M4('저기, 여우신을 만나러 왔는데요.'));await wait(1100);if(!ok())return ep4Clean();
 const bx=(b.x+((b.big||1)-1)/2)*32+16,by=(b.y+(b.big||1))*32-6;mfxAdd({t:'circ',x:bx,y:by,r:32*1.9,dur:6000});for(let i=0;i<16;i++){const a=i*.8;mfxAdd({t:'petal',x0:bx+Math.cos(a)*90,y0:by-20+Math.sin(a)*60,x1:bx,y1:by-30,p:a,c:i%2?'#ffb0d8':'#ff6aa8',dur:700+i*40})}try{SFX.play('buff')}catch(e){}await wait(1000);
 await cutCG('assets/fox/fmid_full.jpg?v=1',{ms:450});sqBgm('cave');
 await epSay(MIKO('이상한 여자가 다녀간 뒤로 다 달라졌어.'),M4('…이상한 여자요?'));await cutCGHide(250);
 W.shake={at:performance.now(),amp:9};try{SFX.play('roar')}catch(e){}await epSay(M4('잠깐만요!'));
 sq10St('MID_BOSS_DIALOGUE');if(!ok())return ep4Clean();b.aware=true;e4Cine(0);sqBgm(undefined);await sqPop('BOSS BATTLE','홍련 여우무녀');if(ok()){W.dlgLock=false;hud()}}
/* 중간보스 처치: 바로 다음 층으로 가지 않고 짧은 장면 뒤에 이동 */
{const _b=bossWin;bossWin=function(u){const Q=sq10(),T=D&&DT();if(D&&D.th==='fox'&&D.sq10&&T&&D.floor===T.mid&&D.floor<T.F&&Q&&!Q.midDone){Q.midDone=1;if(!s10at(Q,'MID_BOSS_DEFEATED'))Q.st='MID_BOSS_DEFEATED';save();dlog(`${u.name}을(를) 쓰러뜨렸어요!`,'gold');D.dlgLock=true;const W=D;setTimeout(()=>{if(D===W)W._sq10m=1},1400);return}return _b.apply(this,arguments)}}
async function sq10Mid(W){W._sq10m=0;const ok=()=>D===W;e4Cine(1);try{SFX.play('harp')}catch(e){}
 await cutCG('assets/fox/fmid_full.jpg?v=1',{cls:'fb',ms:500});await epSay(Object.assign(MIKO('이상한 여자가 다녀간 뒤로 다 달라졌어.'),{n:'홍련 여우무녀 (회상)'}));await cutCGHide(400);
 await epSay(I4('이상한 여자라….'),I4('대체 여기서 무슨 일이 있었던 거지?'));e4Cine(0);
 sqObjOf('SQ_010','여우신의 숲 가장 깊은 곳(9층)에서 여우신 만나기',null);if(!ok())return;W.dlgLock=false;toast('중간 보스 격파! 다음 층으로 이동해요');try{SFX.play('portal')}catch(e){}ACT.path('normal')}

/* 장면 전에는 무녀·여우신이 먼저 알아채지 않게 (장면이 끝나면 aware=true) */
{const _e=eAI;eAI=function(u){try{const Q=sq10(),T=D&&D.th==='fox'&&D.sq10&&DT();if(T&&Q&&!u.aware&&((D.floor===T.mid&&u.type===T.midBoss&&!Q.miko)||(D.floor===T.F&&u.type===T.boss&&!Q.met)))return}catch(e){}return _e.apply(this,arguments)}}
/* ---------- SCENE 04~05 : 9층 여우신 ---------- */
async function sq10Meet(W,b){const ok=()=>D===W;W.dlgLock=true;sqSet('SQ_010',{st:'FOX_ENCOUNTER',met:1});e4Cine(1);sqBgm('');await wait(600);
 try{SFX.play('harp')}catch(e){}await cutCG(F10+'cg_fox_sleep.jpg?v=1',{cls:'sq10eye sq10wake',ms:900,html:`<img class="wk" src="${F10}cg_fox_stand.jpg?v=1" alt="">`});await imgReady(F10+'cg_fox_stand.jpg?v=1',2500);await wait(1400);try{SFX.play('genesis')}catch(e){}await wait(1700);sqBgm('cave');
 await epSay(I4('저게… 여우신?'));await wait(300);
 await epSay(M4('잠깐. 싸우러 온 게 아니에요.'),M4('물어보고 싶은 게 있어요.'),FXK('미물과는 대화할 필요가 없지.'),FXK('힘을 증명해라.'));
 if(!ok())return ep4Clean();const bx=(b.x+((b.big||1)-1)/2)*32+16,by=(b.y+(b.big||1))*32-6;mfxAdd({t:'circ',x:bx,y:by,r:32*3,dur:3000});W.shake={at:performance.now(),amp:10};try{SFX.play('genesis');SFX.play('heavy')}catch(e){}sqFlash(300,'#e8d8ff');await wait(1100);
 await epSay(I4('질문 하나 하는 게 이렇게 힘들 일인가….'));await cutCGHide(350);
 if(!ok())return ep4Clean();b.aware=true;e4Cine(0);sqBgm(undefined);await sqPop('BOSS BATTLE','여우신');if(ok()){W.dlgLock=false;hud()}}

/* ---------- 여우신 격파 → 이야기 ---------- */
let SQ10U=null,SQ10FC=null,SQ10RW=null;
{const _f=foxClear;SQ10FC=_f;foxClear=function(u){const Q=sq10();if(!(D&&D.th==='fox'&&D.sq10&&Q&&!Q.done&&!Q.rwd))return _f(u);D.dlgLock=true;SQ10U={x:u&&u.x,y:u&&u.y,big:u&&u.big||1};const W=D;setTimeout(()=>{if(D===W)W._sq10p=1},900)}}
/* 완주 화면은 마을에 돌아온 뒤에 띄운다 (제목·문구·스태프 줄을 이 퀘스트 것으로) */
{const _w=clearRw;clearRw=function(t,f,l){if(SQ10RW&&SQ10RW.hold){try{closeModal()}catch(e){}SQ10RW.args=['여우신의 숲 완주!','“여우는 변덕스러운 존재이기 때문일지도.”',(l||[]).concat('전리품: 여우신의 스태프')];return}return _w(t,f,l)}}
function sq10Grant(){const Q=sq10();if(Q.staffGot)return;const rc=RECIPE.find(r=>r.id==='w_staff'),it=mkWpn(rc,4);Object.assign(it,{name:'여우신의 스태프',pic:F10+'staff_ic.png?v=1',sq10:1});S.items.push(it);Object.assign(Q,{staffGot:1,staffId:it.id,st:'STAFF_ACQUIRED'});save()}
/* 마을에서 이어할 때(던전 중간에 끊긴 경우) 쓰는 완주 보상: 여우 신사 완주 보상과 같음 */
function sq10VilRw(){const first=!S.foxClear;S.foxClear=(S.foxClear||0)+1;const L=[];let g;
 if(first){g=900;L.push('첫 완주 보상: 골드 +900');S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+3;L.push('회복약 3개');if(S.items.length<storeCap()){const it=mkWpn2();S.items.push(it);L.push(`전리품: ${it.name}`)}}else{g=220;L.push('완주 보상: 골드 +220')}
 S.gold+=g;window.LASTRUN={gold:g,pets:[],floor:9};sqSet('SQ_010',{rwd:1});return['여우신의 숲 완주!','“여우는 변덕스러운 존재이기 때문일지도.”',L.concat('전리품: 여우신의 스태프')]}

/* SCENE 06~09. W: 던전(도트로 연출) / null: 마을에서 이어하기(그림으로 연출) */
async function sq10Story(W){const Q=sq10(),V=!W,now=()=>performance.now(),hu=()=>V?cutCG(F10+'cg_human2.jpg?v=1',{cls:'sq10hu',ms:500}):0;
 const P=(an,o={})=>{if(W&&W.foxh)Object.assign(W.foxh,{an,once:0,ms:220,t0:now()},o)};
 if(V){await hu()}
 /* SCENE 06 : 변신 */
 if(!s10at(Q,'CURSE_HISTORY')){
  if(!V&&!s10at(Q,'HUMAN_TRANSFORMATION')){const u=SQ10U||{},L=W.lead;let fx=u.x!=null?u.x+((u.big||1)-1)/2:L.x+2,fy=u.y!=null?u.y+(u.big||1)-1:L.y;
   /* 보스가 쓰러진 자리가 파티에서 멀면(원거리로 잡았을 때) 리더 앞 2칸 쪽 빈 칸에 나타나게 */
   if(L&&Math.max(Math.abs(Math.round(fx)-L.x),Math.abs(Math.round(fy)-L.y))>2){const dx=Math.sign(Math.round(fx)-L.x),dy=Math.sign(Math.round(fy)-L.y);let p0=null;for(const [a,b] of [[dx*2,dy*2],[dx*2,0],[0,dy*2],[dx*2,dy],[dx,dy*2],[dx,dy]]){const X=L.x+a,Y=L.y+b;if((a||b)&&dWalk(X,Y)&&!occAt(X,Y)){p0=[X,Y];break}}p0=p0||freeNear(L.x+dx*2,L.y+dy*2,2);if(p0){fx=p0[0];fy=p0[1]}}
   await cutCG(F10+'cg_fox_stand.jpg?v=1',{ms:500});await wait(900);
   for(let i=0;i<3;i++){sqFlash(260,'#eef4ff');try{SFX.play('harp')}catch(e){}await wait(340)}await cutCG(F10+'cg_fox_change.jpg?v=1',{cls:'sq10ch',ms:400});await wait(1500);await cutCGHide(200);
   const cx=fx*32+16,cy=fy*32+26;mfxAdd({t:'circ',x:cx,y:cy,r:32*2,dur:4600});for(let i=0;i<26;i++){const a=i*.62;mfxAdd({t:'petal',x0:cx+Math.cos(a)*100,y0:cy-30+Math.sin(a)*70,x1:cx,y1:cy-28,p:a,c:i%2?'#ffffff':'#d8e4ff',dur:700+i*36})}
   W.foxh={x:fx,y:fy,an:'pillar',t0:now(),ms:220,flip:L&&L.x<fx?1:0};if(L){const f=D4.findIndex(o=>o[0]===(Math.sign(fx-L.x)||1)&&o[1]===0);if(f>=0)L.face=f}try{SFX.play('genesis')}catch(e){}await wait(1200);
   P('vortex');try{SFX.play('portal')}catch(e){}await wait(900);sqFlash(800,'#ffffff');P('idle');await wait(700);
   sq10St('HUMAN_TRANSFORMATION');sqBgm('ep0calm');await cutCG(F10+'cg_human2.jpg?v=1',{cls:'sq10hu',ms:700});await wait(600)}
  else sq10St('HUMAN_TRANSFORMATION');
  await epSay(FXH('제법이군.','smug'),FXH('미물이라 생각했건만, 나를 이길 정도의 힘을 지니고 있을 줄이야.','calm'));if(!V)await cutCGHide(400);
  P('crossC');await epSay(FXH('좋다. 네게 내어줄 시간 정도는 있겠지.','close'));P('talk',{ms:260});await epSay(FXH('너는 무엇을 묻고자 이곳까지 도달하였느냐?','n'));P('idle');
  await epSay(M4('저주받은 종족에 대해 알고 싶어요.'),M4('리선족이라는 종족을 아시나요?'),M4('아주 오래전에 신의 저주를 받았다는 이야기를 들었어요.'),M4('오랜 세월을 살아오셨다면 무언가 알고 계시지 않을까 해서요.'))}
 /* SCENE 07 : 리선족의 역사 */
 if(!s10at(Q,'FOX_ADVICE')){sq10St('CURSE_HISTORY');P('crossC');await wait(500);
  await epSay(FXH('리선족이라… 오랜만에 듣는 이름이군.','think'));P('cross');await epSay(FXH('먼 옛날, 리선족이라 불리는 종족이 존재했다.','calm'),FXH('그들은 신을 믿지 않는 종족이었지.','n'));
  sqBgm('cave');await sq4Legend(0);try{SFX.play('harp')}catch(e){}
  await epSay(FXH('신을 따르는 자들과 신을 믿지 않는 자들. 두 세력의 갈등은 점차 깊어졌고, 결국 전쟁으로 이어졌다.','calm'));
  await sq4Legend(1);try{SFX.play('buff')}catch(e){}await epSay(FXH('전쟁이 계속되자 신은 직접 자신의 권능을 행사하였다.','n'),M4('신이 직접이요?'),FXH('그렇다.','close'),FXH('그 권능의 이름은….','think'));
  sqBgm('');await wait(1400);sq10St('NORMALIZATION_REVEALED');await epSay(FXH('정상화.','n'));sqFlash(900,'#fff8d8');try{SFX.play('genesis')}catch(e){}await sq4Legend(2);await sqBig('정상화');sqBgm('cave');
  await epSay(FXH('신은 그 권능을 통해 리선족을 대머리로 만들었다.','calm'));await sq4Legend(-1);sqBgm('ep0calm');P('idle');
  await epSay(M4('…….'));await wait(500);await epSay(M4('대머리로요?'),FXH('그렇다.','n'),I4('이렇게 장엄하게 설명할 일이었나….'))}
 /* SCENE 08 : 경고장 → 스태프 */
 if(!s10at(Q,'STAFF_ACQUIRED')){sq10St('FOX_ADVICE');try{SFX.play('harp')}catch(e){}
  await cutCG('assets/ep3/cg_letter.jpg?v=1',{cls:'fb',ms:600});await epSay(M4('얼마 전에 저희 길드도 경고장을 받았어요.'));if(V)await hu();else await cutCGHide(400);
  await epSay(FXH('경고장?','think'),M4('저주받은 종족을 감싸고 있다는 이유로요.'),M4('대머리들을 보호하는 게 신의 뜻에 어긋나는 행동이라고 하더라고요.'));
  P('handS');await epSay(FXH('하하… 여전하군.','smile'),FXH('정상화의 신은 지극히 이기적인 존재이니, 어쩔 수 없겠지.','calm'));P('idle');
  await epSay(M4('그럼 신의 뜻을 따르는 것 말고는 방법이 없는 건가요?'),FXH('어째서 그렇게 생각하지?','smug'));P('talk',{ms:260});await epSay(FXH('신을 따르고 싶지 않다면, 신을 쓰러뜨릴 수 있는 존재가 되면 그만이다.','n'));P('idle');
  sqBgm('');await wait(1500);await epSay(M4('…….'));sqBgm('ep0calm');P('hand');await epSay(FXH('네게 그럴 만한 가능성이 없지는 않아 보이는군.','smile'));
  /* 스태프 생성 */
  P('make',{once:1,ms:300});try{SFX.play('buff')}catch(e){}if(W&&W.foxh){const cx=W.foxh.x*32+16,cy=W.foxh.y*32-6;for(let i=0;i<18;i++){const a=i*.7;mfxAdd({t:'petal',x0:cx+Math.cos(a)*70,y0:cy-20+Math.sin(a)*50,x1:cx+12,y1:cy-22,p:a,c:i%2?'#ffffff':'#bfd4ff',dur:900+i*60})}}
  await wait(V?600:8*300+200);P('hold');try{SFX.play('genesis')}catch(e){}sqFlash(400,'#eef4ff');await wait(700);
  await cutCG(F10+'cg_give.jpg?v=1',{ms:500});await epSay(FXH('가져가거라.','close'));P('give',{once:1,ms:320});await wait(900);await epSay(FXH('네가 앞으로 걸어갈 길에 조금이나마 도움이 되겠지.','smile'));if(V)await hu();else await cutCGHide(400);
  /* 실제 지급 → 저장 → 획득 연출 */
  sq10Grant();await sqCommit(sv=>sv.sq&&sv.sq.SQ_010&&sv.sq.SQ_010.staffGot);P('smug');
  await sqItemAcq({top:'SPECIAL ITEM ACQUIRED',title:'여우신의 스태프',img:F10+'staff.png?v=1',name:'★★★★ 여우신의 스태프',desc:'“신을 따르고 싶지 않다면, 신을 쓰러뜨릴 수 있는 존재가 되거라.”',saved:1});P('idle')}
 /* SCENE 09 : 강제 귀환 */
 await epSay(M4('그런데 이걸 왜 저한테 주시는 거예요?'),M4('저를 도와주실 이유는 없잖아요.'));P('crossC');await epSay(FXH('글쎄다.','think'));P('smug');await epSay(FXH('여우는 변덕스러운 존재이기 때문일지도.','smug'));
 P('cast',{ms:200});if(W&&W.lead){const L=W.lead;mfxAdd({t:'circ',x:L.x*32+16,y:L.y*32+26,r:32*1.7,dur:7000});W.shake={at:now(),amp:4}}try{SFX.play('portal')}catch(e){}await wait(500);await cutCG(F10+'cg_vortex.jpg?v=1',{cls:'sq10vx',ms:500});await wait(500);
 await epSay(M4('…어?'),M4('잠깐만요, 아직 물어볼 게…!'));sqFlash(900,'#ffffff');try{SFX.play('genesis')}catch(e){}await cutFade(1,250);await cutCGHide(10);
 sq10St('FORCED_RETURN');await sqCommit(sv=>sv.sq&&sv.sq.SQ_010&&sv.sq.SQ_010.st==='FORCED_RETURN')}

/* 광장 도착 → 던전 클리어 → 퀘스트 완료 */
async function sq10Home(args){if(!CUT.on)e4Cut();{const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1}sqBgm(undefined);
 const P2=T2P.plaza,q=cutSnap(P2,.5,.62);await cutGo('plaza',q[0],q[1],0);await wait(300);await cutFade(0,800);cutEmo('me','sweat',1600);await wait(900);await epSay(M4('…….'));await wait(400);
 const f=$('#cutfade');if(f)f.remove();cutEnd();
 if(args){clearRw(...args);await wait(300);for(let i=0;i<600&&modalOpen();i++)await wait(200)}
 const Q=sq10();Q.st='DUNGEON_CLEARED';Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_010&&sv.sq.SQ_010.done);try{epHudUpd()}catch(e){}
 await sqDone('10','여우신의 숲',`<span>완료 보상</span><p>🗺️ 여우신의 숲 영구 해금</p><p>✔ 최초 완주</p><p>📜 리선족의 역사 공개</p><p><img src="${F10}staff_ic.png?v=1" alt="">여우신의 스태프</p>`)}

/* 던전 안에서 여우신을 이긴 직후 */
async function sq10Fox(W){W._sq10p=0;const Q=sq10();if(!s10at(Q,'FOX_DEFEATED'))sq10St('FOX_DEFEATED');
 for(const u of W.units)if(u.side==='e')u.on=false;W.units=W.units.filter(u=>u.side==='a');W.warn=null;W.curse=null;W.hz=[];e4Cine(1);sqBgm('');
 await sq10Story(W);
 /* 보상은 원래 여우 신사 완주 처리로, 화면은 마을 도착 뒤에 */
 W.foxh=null;W.mfx=[];e4Cine(0);for(const s of ['#cutcap','#cutcg'])$(s)&&$(s).remove();
 SQ10RW={hold:1};sqSet('SQ_010',{rwd:1});W.dlgLock=false;SQ10FC(SQ10U||{});
 for(let i=0;i<60&&!(SCREEN==='village'&&SQ10RW.args);i++)await wait(150);const a=SQ10RW&&SQ10RW.args;SQ10RW=null;
 await sq10Home(a)}

/* 마을에서 이어하기 (여우신을 이긴 뒤 장면 도중에 끊겼을 때) */
async function sq10Resume(){const Q=sq10();e4Cut();{const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1}
 let a=null;if(!Q.rwd){if(!s10at(Q,'FORCED_RETURN')){await cutFade(0,10);await sq10Story(null)}a=sq10VilRw()}
 else for(const s of ['#cutcg'])$(s)&&$(s).remove();
 await sq10Home(a)}

/* ---------- 감시 ---------- */
let SQ10PAN=null;
function sq10Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;S.sq=S.sq||{};
 if(S.foxLegacy==null){S.foxLegacy=S.foxClear>0?1:0;save()}
 const pan=SCREEN==='village'?T2.pan:null,prev=SQ10PAN;SQ10PAN=pan;
 let Q=sq10();const Q9=S.sq.SQ_009;
 if(!Q&&Q9&&(Q9.done||Q9.st==='COMPLETED')){Q=S.sq.SQ_010={st:'AVAILABLE',openDay:S.day};save()}
 if(!Q||Q.done)return;
 if(['AVAILABLE','STARTED','FOX_RUMOR'].includes(Q.st)&&!Q.pend&&pan==='cvs'&&prev!=='cvs'&&prev!=null){Q.pend=1;save()}
 /* 던전 안 */
 if(SCREEN==='dungeon'&&D&&D.th==='fox'&&D.sq10){if(SQ.busy||CUT.on)return;
  if(D._sq10a)return sqRun(()=>sq10Arrive(D));
  if(D._sq10p&&!modalOpen())return sqRun(()=>sq10Fox(D));
  if(D._sq10m&&!modalOpen()&&!$('#dlg'))return sqRun(()=>sq10Mid(D));
  if(D.busy||D.tq||D.dlgLock||$('#dlg')||modalOpen())return;const T=DT();if(!T||!D.lead)return;
  if(D.floor===T.mid&&!Q.miko){const b=D.units.find(u=>u.type===T.midBoss&&u.hp>0);if(b&&cheb(D.lead,b)<=4)return sqRun(()=>sq10Miko(D,b))}
  if(D.floor===T.F&&!Q.met){const b=D.units.find(u=>u.type===T.boss&&u.hp>0);if(b&&cheb(D.lead,b)<=5)return sqRun(()=>sq10Meet(D,b))}
  return}
 if(!sqFree())return;const vil=sqVil();
 if(Q.pend&&!s10at(Q,'FOREST_UNLOCKED')&&pan==='cvs'&&vil)return sqRun(sq10a);
 if(Q.st==='FOREST_UNLOCKED'&&!Q.obj&&pan)sqObjOf('SQ_010','여우신의 숲을 방문하기 (던전 선택 · 지하철)',EP2ARW);
 if(s10at(Q,'FOX_DEFEATED')&&pan&&vil)return sqRun(sq10Resume);
 }catch(e){console.error('sq10Poll',e)}}
setInterval(sq10Poll,600);
