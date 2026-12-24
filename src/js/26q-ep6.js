/* ===================== 메인 EP.06 「신의 사도」 =====================
   - 시작 조건: EP.05 완료 + 완료한 날로부터 3게임일 + 지금 파티장 LV.50 이상 → 마스터실 도야에게 말 걸기 (26j ep6Ready)
     · 3일 전: "아직 수색 중이야…" / 3일 지났지만 LV 부족: "본거지는 찾았어…" (ep6Wait)
   - S.ep6 = {st, d0, unlock, unlockDay, house, room, met, kill, killDay, s9, rwd, recall, told, gold, done, doneDay, obj, arw}
     st: 01 면담 · 03 버섯숲 해금(마을 안내 전) · 04 던전으로 · 05 16층 보스전 · 09 토벌(보고 전) · 11 보고 중 · COMPLETE
   - 뒤틀린 버섯숲 = 26g-mushw.js 던전(16층, 15층 가정집 문 → 16층 방). EP.06 시작 때 영구 해금
   - 머쉬 본체 보스 EN.mushb (그림 assets/ep6/, tools/mushbcut.py). 3페이즈: 신의 은총 → 마력 불안정(≤70%) → 사라지는 은총(≤35%)
   - 스토리 장면은 처치 전 스토리 런(D.ep6)에서만. 반복 탐사는 보통 던전처럼 보스전·완주 보상만 */
const E6='assets/ep6/',ep6=()=>S.ep6,E6LV2=50;
const MB=(t)=>({n:'머쉬',f:E6+'face.png?v=1',t});
function ep6Obj(t,arw){const E=ep6();if(!E)return;E.obj=t||null;E.arw=arw||null;if(!epCur())CUT.arrow=arw||null;save();try{epHudUpd()}catch(e){}}
const EPNEXT='메인 스토리 · 다음 이야기는 준비 중이에요'; // 마지막 에피소드를 끝낸 뒤 할 일 칸이 비지 않게 (2026-12-24 QA)
function ep6Idle(){const E=ep6();if(!E)return'';return E.done?EPNEXT:(E.obj||'')}
function ep6Mark(){const E=ep6();return ep6Ready()||!!(E&&!E.done&&E.kill&&E.recall&&!E.told)}

/* ---------- 머쉬 본체 그림 ---------- */
const MBS={im:E6+'mushb.webp?v=1',cw:240,ch:170,F:{idle:[0,1,2,3],emo:[4,5,6,7],cast:[8,9,10,11],shoot:[12,13,14,15],petal:[16,17,18,19],rise:[20,21],kneel:[22,23],cast2:[24,25],rage:[26,27,28,29],weak:[30,31,32,33],fall:[34,35,36,37],walk:[38,39,40,41,42,43]}};
function mbDraw(x,m,T){if(m.vis===0)return;const im=GIMG(MBS.im),now=performance.now(),[vx,vy]=m.side?vpos(m):[m.x,m.y],px=(vx+1)*T,py=(vy+2)*T-4,k=T*2.75/150;
 x.save();x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(px,py-2,T*.9,T*.25,0,0,7);x.fill();
 /* 등 뒤 금빛 마법진 (3페이즈·균열 때 깜빡임) */
 const ca=m.circ!=null?m.circ:(m.side&&m.intro?.5:0);if(ca>0){const ci=GIMG(E6+'fx_circle.webp?v=1');if(ci.complete&&ci.naturalWidth){let a=ca;if(m.phase===3||m.crack)a*=Math.random()<.22?.12:(.75+.25*Math.sin(now/90));x.save();x.globalAlpha=Math.max(0,a);x.translate(px,py-T*1.75);x.rotate(now/4000);const R=T*1.7;x.drawImage(ci,-R,-R,R*2,R*2);x.restore()}
  if(m.crack){x.save();x.globalCompositeOperation='lighter';x.strokeStyle=`rgba(255,226,140,${.6+.4*Math.random()})`;x.lineWidth=1.6;for(let j=0;j<7;j++){const a0=j*.9+.3;x.beginPath();let qx=px,qy=py-T*1.75;x.moveTo(qx,qy);for(let s=0;s<4;s++){qx+=Math.cos(a0+(s%2?.35:-.35))*T*.42;qy+=Math.sin(a0+(s%2?.35:-.35))*T*.42;x.lineTo(qx,qy)}x.stroke()}x.restore()}}
 if(m.side||m.glow){const a=.22+.07*Math.sin(now/260),g=x.createRadialGradient(px,py-T*1.2,0,px,py-T*1.2,T*2);g.addColorStop(0,`rgba(170,80,255,${a*(m.phase===3?.5:1)})`);g.addColorStop(1,'rgba(90,20,180,0)');x.globalCompositeOperation='lighter';x.fillStyle=g;x.beginPath();x.arc(px,py-T*1.2,T*2,0,7);x.fill();x.globalCompositeOperation='source-over'}
 /* 프레임 */
 const at=m.atkAt&&now-m.atkAt<720?now-m.atkAt:-1;let fr,ms=m.ms||220;
 if(at>=0)fr=MBS.F[m.aan||'cast'];else if(m.an)fr=MBS.F[m.an]||MBS.F.idle;else fr=m.phase===3?[30,31]:m.phase===2?MBS.F.rage:MBS.F.idle;
 const n=fr.length;let i=at>=0?Math.min(n-1,Math.floor(at/150)):Math.floor((now-(m.t0||0))/ms);if(at<0)i=m.once?Math.min(i,n-1):i%n;
 if(im.complete&&im.naturalWidth){x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';if(m.alpha!=null)x.globalAlpha=Math.max(0,m.alpha);if(m.hitAt&&now-m.hitAt<240&&Math.floor(now/55)%2)x.globalAlpha*=.5;const sh=(m.hitAt&&now-m.hitAt<200?Math.sin(now/18)*1.6:0)+(m.shake?Math.sin(now/25)*m.shake:0);
  x.drawImage(im,fr[i]*MBS.cw,0,MBS.cw,MBS.ch,px-MBS.cw*k/2+sh,py-MBS.ch*k,MBS.cw*k,MBS.ch*k);x.restore()}
 /* 보호막 */
 if(m.st&&m.st.shield&&m.st.shield.v>0){const si=GIMG(E6+'fx_shield.webp?v=1');if(si.complete&&si.naturalWidth){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.42+.1*Math.sin(now/200)*(m.phase===3?2:1);const w=T*2.4,h=w*si.naturalHeight/si.naturalWidth;x.drawImage(si,px-w/2,py-h-2,w,h);x.restore()}}
 /* 마력 입자 (폭주·소멸) */
 const lk=m.leak||(m.phase===2?.5:0);if(lk)for(let j=0;j<Math.round(24*lk);j++){const ph=((now/1100)+j*.137)%1,a=j*2.39,qx=px+Math.cos(a)*T*(.25+ph*1.1),qy=py-T*2.2*(.15+((j*.29)%1)*.75)-ph*T*.9;x.save();x.globalCompositeOperation='lighter';x.fillStyle=`rgba(${j%3?205:255},${j%3?120:210},255,${(1-ph)*.9})`;x.beginPath();x.arc(qx,qy,2.4*(1-ph)+.6,0,7);x.fill();x.restore()}
 x.restore()}
{const _d=drawUnit;drawUnit=function(x,u,T){if(u.type==='mushb')return mbDraw(x,u,T);if(u.type==='mushcl'){u.alpha=.78;return mushDraw(x,u,T)}return _d.apply(this,arguments)}}

/* ---------- 보스 데이터 ---------- */
EN.mushb={...EN.slime,n:'신의 사도 머쉬',big:2,hp:EN.slime.hp*34,atk:Math.round(EN.slime.atk*3.9),def:EN.slime.def*3.8,xp:EN.slime.xp*28,gd:[260,340],boss:1,grid:null,src:E6+'face.png?v=1',full:E6+'cg_mush.jpg?v=1',rage:12};
EN.mushcl={...EN.slime,n:'머쉬의 분신',hp:Math.round(EN.slime.hp*5),atk:Math.round(EN.slime.atk*2.4),def:Math.round(EN.slime.def*1.6),xp:0,gd:[0,0],grid:null,src:'assets/mush/face1.png?v=10'};
Object.assign(ENMAT,{mushb:'ess',mushcl:'ess'});
BINFO.mushw={t:'신의 사도',c:'#d8a0ff',min:[],pats:['slam']};
/* 페이즈별 기술 순서 · 쉬는 턴 */
const MBC={rest:{1:3,2:3,3:2},P:{1:['shield','bolt','petal','summon','circle'],2:['burst','petal','circle','summon','bolt','burst'],3:['circle','bolt','shield','burst','petal']}};
function mbStart(u,k,A){const now=performance.now(),[a0,b0]=C32(u);
 if(k==='shield'){const v=Math.round(u.maxhp*(u.phase>=3?.04:.08));u.st.shield={v,t:99};u.aan='cast2';u.atkAt=now;mfxAdd({t:'circ',x:a0+16,y:b0+20,r:T32*1.6,dur:1200});try{SFX.play('buff')}catch(e){}
  dlog(u.phase>=3?`머쉬가 보호막을 둘렀지만… 예전보다 얇아요 (${v})`:`머쉬가 보랏빛 보호막을 둘렀어요! 보호막(${v})이 먼저 깎여요`,'red');u.cdn=2;return}
 if(k==='summon'){const alive=onMap('e').filter(z=>z.type==='mushcl').length,mx=u.phase>=3?1:2;if(alive>=mx)return mbStart(u,'bolt',A);let c=0;
  for(const dx of [-2,3]){if(alive+c>=mx)break;const q=freeNear(u.x+dx,u.y+1,3);if(!q)continue;const f=mkFoe('mushcl',q[0],q[1],false);place(f,q[0],q[1]);f.aware=true;D.units.push(f);const [cx,cy]=C32(f);mfxAdd({t:'circ',x:cx,y:cy+4,r:T32*1.1,dur:900});mPet(cx,cy-20,cx,cy+8,10);c++}
  u.aan='cast';u.atkAt=now;try{SFX.play('portal')}catch(e){}dlog(u.phase>=3?'머쉬가 분신을 불러냈지만 하나밖에 나오지 않았어요':'머쉬가 여자 모습의 분신을 불러냈어요!','red');u.cdn=2;return}
 mushStart(u,k,A);if(D.warn&&D.warn.u===u.id){u.aan=k==='petal'?'petal':'cast';u.cdn=MBC.rest[u.phase||1]+1;if(u.phase===2){D.warn.need=2;dlog('흥분해서 마력이 흔들려요 · 이번에는 2번만 때려도 끊을 수 있어요','gold')}}}
function mbAI(u){if(u.fin||D.dlgLock)return;if(u.down>0){u.down--;dpop(u.id,'그로기','crit');if(!u.down){u.brk=u.brkMax;dlog('머쉬가 헤드셋을 고쳐 쓰고 다시 일어났어요','bad')}return}
 if(D.warn&&D.warn.u===u.id){u.aan=D.warn.pk==='petal'?'petal':'shoot';return mushFire(u)}
 const A=onMap('a').filter(a=>a.hp>0).sort((a,b)=>cheb(a,u)-cheb(b,u));if(!A.length)return;
 /* 2페이즈 약점: 흥분하면 마력이 제멋대로 터짐 */
 if(u.phase===2&&Math.random()<.22){const v=Math.round(u.maxhp*.02);u.hp=Math.max(1,u.hp-v);dpop(u.id,'-'+v,'dmg');const [a0,b0]=C32(u);mfxAdd({t:'burst',x:a0+16,y:b0,s:2.6,dur:520});try{SFX.play('boom')}catch(e){}dlog('흥분한 머쉬의 마력이 제멋대로 터졌어요! 스스로 다쳤어요','gold')}
 u.cdn=(u.cdn==null?1:u.cdn)-1;if(u.cdn<=0){const L=MBC.P[u.phase||1];return mbStart(u,L[(u.pi++)%L.length],A)}
 if(D.turn%2===0&&cheb(A[0],u)<=MUSHC.shot.r+1){const a=A[0],[x0,y0]=C32(u),[x1,y1]=C32(a);faceTo(u,a);u.aan='shoot';u.atkAt=performance.now();mfxAdd({t:'orb',x0:x0+16,y0:y0-20,x1,y1,s:.55,dur:260});try{SFX.play('bolt')}catch(e){}withB(u,30,0,2,()=>{log('머쉬 → '+a.name+' 마력탄');mushHit(u,a,MUSHC.shot.m)})}}
{const _e=eAI;eAI=function(u){if(u.type==='mushb'){try{const E=ep6();if(D&&D.ep6&&E&&!E.met)return}catch(e){}return mbAI(u)}return _e.apply(this,arguments)}}
/* 페이즈 전환 (기본 보스 규칙보다 먼저 처리해서 부하 소환·무너지는 바닥이 생기지 않게) */
function mbPhase(b){const r=b.hp/b.maxhp;
 if(b.phase===1&&r<=.7){b.phase=2;b.atk=Math.round(b.atk*1.25);b.def=Math.round(b.def*.7);if(D.warn&&D.warn.u===b.id)D.warn=null;phaseFx(b,'2페이즈 · 마력 불안정');b.shake=1.2;setTimeout(()=>{b.shake=0},1600);
  dlog('머쉬가 흥분해서 마력이 불안정해졌어요! 공격은 세졌지만 방어가 약해지고 그로기가 더 빨리 쌓여요','gold')}
 else if(b.phase===2&&r<=.35){b.phase=3;b.atk=Math.round(b.atk*.9);if(D.warn&&D.warn.u===b.id)D.warn=null;phaseFx(b,'3페이즈 · 사라지는 은총');dlog('금빛 마법진이 깜빡여요… 머쉬의 마력이 점점 약해지고 있어요','gold')}}
{const _t=bossTick;bossTick=function(){try{if(D&&D.ep6&&S.ep6&&!S.ep6.met)for(const u of D.units)if(u.type==='mushb'){u.aware=false;u.intro=0}const b=bossNow();if(b&&b.type==='mushb')mbPhase(b)}catch(e){console.error(e)}return _t.apply(this,arguments)}}
{const _b=bossDmg;bossDmg=function(u,t,v,cr){const b0=t&&t.type==='mushb'?t.brk:null,r=_b.apply(this,arguments);if(b0!=null&&t.phase>=2&&!t.down&&t.brk<b0)t.brk=Math.max(0,t.brk-(b0-t.brk)*.5);return r}}

/* ---------- 마스터실 : 조건 미충족 대사 ---------- */
async function ep6Wait(){await e5Set();const n=ep6Left();
 if(n>0)await epSay(DY('아직 수색 중이야. 조금만 더 기다려.'));
 else await epSay(DY('본거지는 찾았어.'),DY('그런데 지금 네 실력으로 보내면 메타몽값 낼 춘식이가 하나 줄어들 것 같아서.'),DY('좀 더 강해지고 와.'));
 e5End()}
/* ---------- SCENE 01~02 : 수색 완료 → 사도 토벌 ---------- */
async function ep6Start(){if(!S.ep6){S.ep6={st:'01',d0:S.day};await sqCommit(sv=>sv.ep6)}return ep6Talk()}
async function ep6Talk(){const E=ep6();await e5Set();
 if(E.st==='01'){sqBgm('');await cutBanner('신의 사도',false,'06');await wait(300);sqBgm(undefined);cutEmo('dy5','e:shine',1400);await wait(500);
  await epSay(DY('왔구나.'),DY('마침 수색에 나갔던 춘식이들이 돌아왔어.'),DY('머쉬의 본거지를 찾았어.'),M4('어디인데요?'),DY('뒤틀린 버섯숲이라는 곳이야.'),DY('숲의 가장 깊은 곳에 숨어 있는 모양이더라고.'),M4('이번에도 분신인 거 아니에요?'),DY('아니. 이번에는 틀림없는 본체야.'),DY('겨울마녀에게 들었던 약점을 잘 이용하면 어렵지 않을 거야.'));
  sqBgm('');await wait(1200);await epSay(M4('……김순덕이요?'),DY('그렇지.'));sqBgm(undefined);E.st='02';save()}
 if(E.st==='02'){
  await epSay(DY('언제까지 저쪽에서 먼저 공격해 오기를 기다릴 수는 없잖아.'),DY('머쉬를 토벌하고 와.'),M4('마스터님은 같이 안 가세요?'),DY('유능한 춘식이가 있는데 내가 왜 가?'));
  sqBgm('');cutEmo('me','gloom',1500);await wait(1600);sqBgm(undefined);
  await epW('님앙!! 새로운 정규 임무 생김!!','신의 사도 머쉬 토벌임!!','김순덕 잡으러 ㄱㄱ');
  E.unlock=1;E.unlockDay=S.day;E.st='03';await sqCommit(sv=>sv.ep6&&sv.ep6.unlock);
  await sqDark(.92,500);await sqItemAcq({top:'신규 지역 발견',title:'뒤틀린 버섯숲',img:'assets/mushw/f2.webp?v=1',name:'“보라색 마력에 잠식된 버섯숲.”',desc:'이동 수단 지하철 · 던전 규모 16층 · 최종 보스 신의 사도 머쉬',saved:1});await sqDark(0,400);
  ep6Obj('신의 사도 머쉬 토벌',EP2ARW);await sqCard('메인 퀘스트 EP.06','신의 사도 머쉬 토벌','머쉬의 본거지 뒤틀린 버섯숲이 발견됐다. 숲 가장 깊은 곳에 있는 머쉬의 본체를 토벌하자.')}
 e5End()}
/* ---------- SCENE 03 : 뒤틀린 버섯숲 (마을에 나오면) ---------- */
async function ep6s03(){const E=ep6();e4Cut();await wait(300);
 await epW('님앙!! 뒤틀린 버섯숲은 총 16층임!!','제일 깊은 곳에 김순덕 있음!!');cutEmo('me','gloom',1500);await epSay(I4('퇴사하고 싶다.'));
 E.st='04';cutEnd();ep6Obj('지하철역에서 뒤틀린 버섯숲으로 이동하기',EP2ARW)}

/* ---------- 던전 : 스토리 런 표시 ---------- */
const ep6Run=()=>{const E=ep6();return !!(E&&!E.done&&E.unlock&&!E.kill)};
{const _s=startMushw;startMushw=function(){const d0=D,r=_s.apply(this,arguments);try{if(D&&D!==d0&&D.th==='mushw'&&ep6Run()){D.ep6=1;const E=ep6();if(E.st==='03'||E.st==='04'){E.st='05';ep6Obj('뒤틀린 버섯숲 가장 깊은 곳(16층)에서 머쉬 토벌하기',EP2ARW)}}}catch(e){console.error(e)}return r}}
/* SCENE 05 : 숲속의 가정집 (15층 최초) */
async function ep6House(W){const E=ep6(),ok=()=>D===W;W.dlgLock=true;await wait(500);
 await epSay(I4('이런곳에 가정집이라니..'));await epW('님앙!! 수색대가 발견한 장소가 여기임!!','저 안에 김순덕 있는듯함!!');
 E.house=1;save();if(ok()){W.dlgLock=false;hud()}}
/* SCENE 06~07 : 수상한 냄새 → 김순덕 (16층 최초) */
async function ep6Room(W){const E=ep6(),ok=()=>D===W,now=()=>performance.now();W.dlgLock=true;e4Cine(1);sqBgm('');
 const b=W.units.find(u=>u.type==='mushb'&&u.on&&u.hp>0);const P=(an,o={})=>{if(b)Object.assign(b,{an,once:0,ms:230,t0:now()},o)};
 if(!E.room){await wait(700);await epSay(I4('냄새..'),I4('일주일은 안씻은듯한 냄새가 난다.'));E.room=1;save()}
 if(!b){e4Cine(0);if(ok()){W.dlgLock=false;hud()}return}
 {const q=freeNear(b.x,b.y+5,3);if(q&&cheb(W.lead,b)>6){await cutFade(1,400);place(W.lead,q[0],q[1]);try{syncLead(false)}catch(e){}hud();draw();await cutFade(0,400)}}if(!ok())return ep4Clean();
 P('cast2',{ms:420});for(let i=0;i<3;i++){try{SFX.play('tick')}catch(e){}await wait(260)}dlog('컴퓨터 앞에서 누군가 마우스를 클릭하는 소리가 들려요');await wait(500);
 await epSay(MB('메소값 떨어져서 예민한데 ㅅㅂ..'));P('emo',{ms:260});await wait(900);P('idle');
 await epSay(MB('누구세요?'));
 try{SFX.play('harp')}catch(e){}await cutCG('assets/ep4/cg_mush.jpg?v=1',{cls:'fb',ms:500});await wait(900);await cutCGHide(400);
 await epSay(I4('겨울마녀의 말이 사실이었구나.'),M4('다 알고 왔어. 머쉬.'));sqBgm('');await wait(1500);await epSay(M4('아니지.. 김순덕.'));
 P('weak',{ms:110});b.shake=1;await wait(1300);await epSay(MB('……뭐라고?'));
 b.leak=1;W.shake={at:now(),amp:4};try{SFX.play('poison')}catch(e){}await wait(900);
 try{SFX.play('harp')}catch(e){}await cutCG(E5+'cg_after.jpg?v=1',{cls:'fb',ms:500});await epSay(Object.assign(WM('조금만 흥분해도 마력의 흐름이 엉망이 되곤 했지.',4),{n:'겨울마녀 (회상)'}));await cutCGHide(400);
 await epSay(I4('오. 효과가 있는데?'));if(!ok())return ep4Clean();
 /* 폭발 : 꽃잎과 금빛 마법진 */
 P('rage',{ms:150});b.shake=0;b.leak=0;b.circ=.9;const [cx,cy]=C32(b);mfxAdd({t:'circ',x:cx+16,y:cy+22,r:32*3.4,dur:6000});W.shake={at:now(),amp:8};try{SFX.play('genesis');SFX.play('roar')}catch(e){}
 for(let i=0;i<30;i++){const a=i*.6;mfxAdd({t:'petal',x0:cx+16,y0:cy-10,x1:cx+16+Math.cos(a)*150,y1:cy-10+Math.sin(a)*100,p:a,c:['#e8b8ff','#cf86ff','#ffd0f4'][i%3],dur:900+i*30})}
 await epSay(MB('그 이름으로 부르지 마!!!!'));await cutCG(E6+'cg_mush.jpg?v=1',{ms:400});await wait(1100);await cutCGHide(350);if(!ok())return ep4Clean();
 /* 보스전 */
 E.met=1;save();sqFlash(300,'#e8c8ff');Object.assign(b,{an:null,circ:null});bInit(b);b.aware=true;b.intro=1;b.landAt=now()-3000;b.landed=1;W.bfx={at:now(),uid:b.id};W.bst={t0:W.turn,falls:0};
 sqBgm('boss');e4Cine(0);await sqPop('BOSS BATTLE','신의 사도 머쉬');sqBgm(undefined);if(ok()){W.dlgLock=false;hud()}}

/* ---------- 처치 : 스토리 런 첫 처치는 소멸 장면 → 완주 보상 ---------- */
let E6U=null,MWCLR=null;
{const _r=reap;reap=function(){let b=null;try{if(D&&D.ep6&&S.ep6&&!S.ep6.kill)b=D.units.find(u=>u.type==='mushb'&&u.on&&u.hp<=0)||null;if(b)D.e6at={x:b.x,y:b.y}}catch(e){}
 const r=_r.apply(this,arguments);if(b&&D&&D.dead)D.dead=D.dead.filter(d=>d.u.id!==b.id);return r}}
{const _c=mushwClear;MWCLR=_c;mushwClear=function(u,q){const E=ep6();if(!(D&&D.th==='mushw'&&D.ep6&&E&&!E.done&&!E.rwd))return _c(u,q);
 D.dlgLock=true;E6U=u;const W=D,p=D.e6at||{x:u&&u.x,y:u&&u.y};if(!E.kill){E.kill=1;E.killDay=S.day;E.st='09';sqCommit(sv=>sv.ep6&&sv.ep6.kill)}
 W.mbx={x:p.x,y:p.y,an:'kneel',once:1,ms:500,t0:performance.now(),circ:.9,glow:1};setTimeout(()=>{if(D===W)W._e6w=1},700)}}
/* SCENE 09 : 버림받은 사도. W: 던전(도트) / null: 마을에서 이어하기(그림) */
async function ep6s09(W){const E=ep6(),now=()=>performance.now(),m=W&&W.mbx,P=(an,o={})=>{if(m)Object.assign(m,{an,once:0,ms:240,t0:now()},o)};sqBgm('');
 if(!W){await cutCG(E6+'cg_mush.jpg?v=1',{cls:'fb',ms:700});await wait(600)}
 else{await wait(900);m.crack=1;try{SFX.play('brk')}catch(e){}W.shake={at:now(),amp:3};await wait(1300);
  const [cx,cy]=[(m.x+1)*32,(m.y+1)*32];for(let i=0;i<14;i++)mfxAdd({t:'petal',x0:cx+Math.cos(i)*60,y0:cy-20+Math.sin(i)*30,x1:cx+Math.cos(i)*90,y1:cy-70,p:i,c:i%2?'#e8b8ff':'#cf86ff',dur:900+i*60});await wait(1200);P('weak',{ms:420})}
 await epSay(MB('아니야.. 아니라고..!!!'),MB('신께서 나에게 하사하신 힘이.. 사라지고 있어?'));
 if(m){P('emo',{ms:180});m.leak=1.6;m.shake=1}await epSay(MB('안돼!!!!!!!'));
 if(m){try{SFX.play('genesis')}catch(e){}for(let i=0;i<=24;i++){m.alpha=1-i/24;m.circ=Math.max(0,.9-i/16);m.leak=1.6+i*.05;if(i===12)sqFlash(500,'#e8c8ff');await wait(110)}W.mbx=null}
 else{sqFlash(600,'#e8c8ff');await cutCGHide(900)}
 await wait(1800);await epW('님앙.. 마력반응 완전히 사라짐..','이번엔 분신 아님.','머쉬 토벌 완료임.');
 E.s9=1;ep6Obj('길드마스터 도야에게 토벌 완료 보고하기',SQARW.master);await sqCommit(sv=>sv.ep6&&sv.ep6.s9)}
async function ep6Win(W){W._e6w=0;const E=ep6();for(const u of W.units)if(u.side==='e')u.on=false;W.units=W.units.filter(u=>u.side==='a');W.warn=null;W.curse=null;W.hz=[];e4Cine(1);
 for(let i=0;i<40&&$('#dlg');i++)await wait(100);await ep6s09(W);e4Cine(0);for(const s of ['#cutcap','#cutcg'])$(s)&&$(s).remove();sqBgm(undefined);
 if(D!==W)return;E.rwd=1;save();W.dlgLock=false;MWCLR(E6U||{},true)}
/* 마을에서 이어하기 : 장면 도중에 끊겼을 때 (원래 완주 보상과 같게) */
async function ep6Resume(){const E=ep6();e4Cut();{const d=cutOv('cutfade');d.style.transition='none';d.style.opacity=1}await cutFade(0,10);
 if(!E.s9)await ep6s09(null);let a=null;if(!E.rwd){a=mushwRw();E.rwd=1;save()}cutEnd();if(a){clearRw(...a);await wait(300);for(let i=0;i<600&&modalOpen();i++)await wait(200)}}
/* ---------- SCENE 10 : 사도의 마지막 말 (마을 귀환) ---------- */
async function ep6s10(){const E=ep6();e4Cut();await wait(500);
 try{SFX.play('harp')}catch(e){}await cutCG(E6+'cg_mush.jpg?v=1',{cls:'fb',ms:600});await wait(500);
 await epSay(Object.assign(MB('신께서 나에게 하사하신 힘이.. 사라지고 있어?'),{n:'머쉬 (회상)'}),Object.assign(MB('안돼!!!!!!!'),{n:'머쉬 (회상)'}));await cutCGHide(500);
 await epSay(I4('단순히 전투에서 패배해서 힘을 잃은 것 같지는 않았는데.'),I4('마치 누군가가 힘을 빼앗아 간 것처럼…….'));
 await epW('님앙!! 마스터한테 토벌 완료 보고해야함!!');E.recall=1;cutEnd();ep6Obj('길드마스터 도야에게 토벌 완료 보고하기',SQARW.master)}
/* ---------- SCENE 11~12 : 신의 실리 → 다가올 싸움 ---------- */
async function ep6Report(){const E=ep6();await e5Set();
 if(!E.told){sqBgm('ep0calm');
  await epSay(DY('다녀왔어?'),DY('머쉬는 처리했고?'),M4('네. 완전히 소멸했어요.'),M4('그런데 이상한 말을 하더라고요.'),M4('신에게 받은 힘이 사라지고 있다고 했어요.'),M4('그게 무슨 뜻일까요?'));
  sqBgm('');await epSay(DY('그야 간단하지.'),DY('신은 철저한 실리주의자거든.'),DY('리선족에게 저주를 내린 이유도 별거 아니야.'),DY('신을 믿지 않는 종족이 신을 따르는 종족보다 번성하면 어떻게 되겠어?'),M4('……신을 따르는 쪽에서 불만을 가지겠죠.'),
   DY('그래.'),DY('자기를 따르는 종족이 박탈감을 느끼는 걸 막으려고 리선족에게 저주를 내린 거야.'),M4('겨우 그런 이유로 종족 전체를 저주했다고요?'),DY('신의 입장에서는 그게 이득이었으니까.'),DY('머쉬도 마찬가지겠지.'),
   DY('자신에게 이득이 되는 동안은 힘을 빌려주고, 더 이상 쓸모가 없다고 판단하면 거두는 거야.'),DY('내 생각에는 머쉬가 힘을 잃은 게 아니라, 신이 직접 그 힘을 회수한 것 같아.'),M4('……자신을 섬기던 사도였는데도요?'),DY('그런 존재니까.'));
  await wait(600);await epSay(I4('그렇게까지 신을 따랐는데 결국 버림받은 건가.'));E.told=1;E.st='11';save()}
 /* SCENE 12 */
 sqBgm('ep0calm');cutEmo('dy5','e:shine',1400);await wait(500);
 await epSay(DY('아무튼, 고생했어.'),DY('신의 사도를 쓰러뜨리다니. 이제 제법 든든한 춘식이가 됐네.'));
 if(!E.gold){E.gold=1;S.gold+=5000;await sqCommit(sv=>sv.ep6&&sv.ep6.gold);try{SFX.play('coin');render()}catch(e){}await sqPop('5,000골드를 획득했습니다!','','#ffd84a')}
 sqBgm('');await epSay(DY('하지만 이제부터가 시작이야.'),DY('자신의 수족이 사라진 이상, 신은 그 원망을 우리에게 돌리겠지.'),DY('머쉬를 상대하는 것보다 훨씬 큰 싸움이 될 거야.'));await wait(1600);
 await epSay(DY('한동안은 푹 쉬어.'),DY('앞으로 바빠질 테니까.'));
 await cutFade(1,1800);E.done=1;E.st='COMPLETE';E.doneDay=S.day;E.obj=null;E.arw=null;CUT.arrow=null;await sqCommit(sv=>sv.ep6&&sv.ep6.done);sqBgm(undefined);
 await cutBanner('신의 사도',true,'06');e5End();try{epHudUpd();render()}catch(e){}await cutFade(0,700);const f=$('#cutfade');if(f)f.remove()}

/* ---------- 마스터실 도야 (25-ep4.js t2Inner → ep5Door) ---------- */
{const _d=ep5Door;ep5Door=function(){const E=S.ep6,E5=S.ep5;
 if(E&&!E.done){if(E.st==='01'||E.st==='02')return ep6Talk;if(E.kill&&E.s9&&E.rwd&&E.recall)return ep6Report;return null}
 if(E5&&E5.done&&!E){if(ep6Ready())return ep6Start;return ep6Wait}
 if(E)return null;return _d()}}

/* ---------- 감시 ---------- */
function ep6Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const E=S.ep6;if(!E||E.done)return;
 if(SCREEN==='dungeon'&&D&&D.th==='mushw'&&D.ep6){if(SQ.busy||CUT.on)return;
  if(D._e6w&&!modalOpen())return sqRun(()=>ep6Win(D));
  if(D.busy||D.tq||D.dlgLock||$('#dlg')||modalOpen()||!D.lead)return;
  if(D.floor===15&&!E.house)return sqRun(()=>ep6House(D));
  if(D.floor===16&&!E.kill&&(!E.room||!E.met)){const b=D.units.find(u=>u.type==='mushb'&&u.hp>0&&u.on);if(!E.room||(b&&cheb(D.lead,b)<=6))return sqRun(()=>ep6Room(D))}
  return}
 const pan=SCREEN==='village'?T2.pan:null;if(!pan||!sqFreeB())return;const vil=sqVil();
 if(E.st==='05'&&E.obj&&!E.arw)E.arw=EP2ARW; /* 버섯숲 토벌 중 마을로 돌아오면 지하철 화살표 (예전 세이브 포함) */
 if(E.obj&&!epCur()&&!CUT.arrow&&E.arw)CUT.arrow=E.arw;
 if(E.st==='03'&&pan==='plaza'&&vil)return sqRun(ep6s03);
 if(E.kill&&(!E.s9||!E.rwd)&&vil)return sqRun(ep6Resume);
 if(E.kill&&E.s9&&E.rwd&&!E.recall&&vil)return sqRun(ep6s10);
 }catch(e){console.error('ep6Poll',e)}}
setInterval(ep6Poll,600);
