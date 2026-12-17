/* ===================== SUB QUEST #08 「메타몽 마피아」 (수상한 비밀창고 = 지하 연구실) =====================
   - S.mfv = {d:마지막 방문일, n:연속 방문 일수} · 비밀창고에 들어온 것만으로 하루 1번 집계
   - 3일 연속이면 S.sq.SQ_008 이 만들어지고(개방은 유지), 그 자리에서 바로 시작. 도중에 끊기면 다음에 창고에 들어올 때 그 장면부터
   - 사망·부활·밤/아침은 전부 연출이고 실제 용병·날짜와 관계없음 */
for(const k in MFA){const a=MFA[k];EPA['mf_'+k]={im:'assets/sq/mf/'+k+'.png?v=1',cw:a.cw,ch:a.ch,ref:a.ref,foot:a.foot,runR:0,F:Object.assign({stand:a.F.side||a.F.idle,fw:a.F.run||a.F.idle,bw:a.F.run||a.F.idle},a.F)}}
EPA.mf_dtA.F.run=EPA.mf_dtB.F.run=[0,1];EPA.mf_doc8.F.run=[0,1];
const mfK=a=>a&&String(a.k).startsWith('mf_');
{const _f=cutFace;cutFace=(who,f)=>{const a=who!=='me'&&CUT.acts[who];if(mfK(a)){a.anim=f===0?'back':f===2?'idle':'stand';a.flip=f===1?1:0;return}return _f(who,f)}}
const mfF=k=>'assets/sq/mf/'+k+'.png?v=1';
const HOSTB=(t,i=0)=>({n:'사회자 대머리',f:mfF('host_f'+i),t}),DO8=(t,i=1)=>({n:'의사맨',f:mfF('doc_f'+i),t}),VICB=(t,i=0)=>({n:'지목당한 대머리',f:mfF('vic_f'+i),t}),BD=(t,f='vest_f0',n='대머리')=>({n,f:mfF(f),t}),BDS=(t,f='vest_f0')=>({n:'대머리들',f:mfF(f),t});
const sq8=()=>sqQ('SQ_008');
SQIDS.push('SQ_008');
/* 자리: [아이디, 배우, x, y, 뒤집기]. dtA·dtB = 대머리로 변신한 메타몽 */
const MFC=[['host','host',.50,.485,0],['badge','badge',.418,.505,0],['tank','tank',.582,.505,0],['hood','hood',.305,.635,0],['robe','robe',.368,.64,0],['doc8','doc8',.436,.65,0],['vic','vic',.566,.65,0],['dtA','dtA',.632,.64,0],['vest','vest',.695,.635,0],['fat','fat',.30,.76,0],['thin','thin',.70,.76,0],['dtB','dtB',.44,.775,0]];
const MFG=MFC.map(r=>r[0]),MFGONE=[.285,.86]; // 사망한 대머리를 치워 두는 구석
const PTL={tank:1,host:1}; // 삿대질 그림이 왼쪽을 향하는 배우
const mfAlive=()=>MFG.filter(id=>id!=='host'&&CUT.acts[id]&&CUT.acts[id].anim!=='dead'&&!CUT.acts[id].gone);
function mfP(id,anim,o={}){const a=CUT.acts[id];if(!a)return;const F=EPA[a.k].F;cutAnim(id,F[anim]?anim:'idle',Object.assign({ms:anim==='idle'?520:260},o))}
const mfAll=(an,o={},ex=[])=>mfAlive().forEach((id,i)=>{if(!ex.includes(id)){mfP(id,an,Object.assign({flip:0},o));const a=CUT.acts[id];if(a)a.ph=i*.37}});
const mfHop=(on,ex=[])=>mfAlive().forEach((id,i)=>{const a=CUT.acts[id];if(a){a.hop=on&&!ex.includes(id)?.55:0;a.ph=i*.8}});
function mfPoint(id,tx){const a=CUT.acts[id];if(!a)return;const right=tx>a.x;mfP(id,'point',{once:true,ms:200,flip:(right?0:1)^(PTL[id]?1:0)})}
/* 화면 확대 (지목·애원 장면) */
function mfZoom(x,y,s,ms=260){const c=$('#town2'),r=t2Rect();if(!c||!r)return;const dp=c.width/c.getBoundingClientRect().width*(c._mz||1);if(s>1){c.style.transformOrigin=`${(r.ox+x*r.w)/c.width*100}% ${(r.oy+y*r.h)/c.height*100}%`}void dp;c.style.transition=`transform ${ms}ms cubic-bezier(.2,.9,.3,1)`;c.style.transform=s>1?`scale(${s})`:''}
/* 이펙트: 배우 위에 그린다. strip = 8칸 그림, beam = 정수리 → 대상 광선 */
const mfx=(img,x,y,o={})=>{(CUT.mfx=CUT.mfx||[]).push(Object.assign({img,x,y,w:1.6,ay:1,ms:85,n:8,t0:performance.now()},o))};
{const _c=cutDraw;cutDraw=(x,r,t,layer)=>{const L=(CUT.mfx||[]),now=performance.now();if(layer!==1&&L.length)mfxDraw(x,r,now,1);_c(x,r,t,layer);if(layer===1){if(L.length)mfxDraw(x,r,now,0);
 const P=T2P[T2.pan],ch=r.h*(P.cs||.07)*1.36;for(const a of Object.values(CUT.acts)){if(!a.say||a.pan!==T2.pan)continue;const e=now-a.say.t0;if(e>a.say.ms){a.say=null;continue}const k=Math.min(1,e/140),fs=Math.max(12,ch*.2)*(.6+.4*k);x.save();x.globalAlpha=Math.min(1,(a.say.ms-e)/200);x.font=`900 ${fs}px GameKR,"Nanum Gothic","Malgun Gothic",sans-serif`;x.textAlign='center';x.lineJoin='round';x.lineWidth=fs*.28;x.strokeStyle='#3a1458';x.fillStyle='#f4dcff';const X=r.ox+a.x*r.w,Y=r.oy+a.y*r.h-ch*.62-e*.012;x.strokeText(a.say.t,X,Y);x.fillText(a.say.t,X,Y);x.restore()}}}}
function mfxDraw(x,r,now,under){const P=T2P[T2.pan],ch=r.h*(P.cs||.07)*1.36,sp=EP0.sp||1;if(!under)CUT.mfx=CUT.mfx.filter(f=>(now-f.t0)*sp<(f.dur||f.n*f.ms));
 for(const f of CUT.mfx){if(!!f.under!==!!under)continue;const e=(now-f.t0)*sp;if(e<0)continue;const im=GIMG('assets/sq/mf/'+f.img+'.png?v=1');if(!im.complete||!im.naturalWidth)continue;const fh=im.naturalHeight,du=f.dur||f.n*f.ms,al=Math.min(1,(du-e)/180);x.save();x.imageSmoothingEnabled=true;x.globalAlpha=Math.max(0,al);
  const fi=f.dur?Math.floor(e/f.ms)%f.n:Math.min(f.n-1,Math.floor(e/f.ms));
  if(f.beam){const x0=r.ox+f.x*r.w,y0=r.oy+f.y*r.h-ch*f.h0,x1=r.ox+f.x1*r.w,y1=r.oy+f.y1*r.h-ch*.3,len=Math.hypot(x1-x0,y1-y0),ang=Math.atan2(y1-y0,x1-x0)-Math.PI/2,g=Math.min(1,e/170),wd=ch*f.w*(e<170?.4+.6*g:1+.06*Math.sin(e/40)),th=wd*fh/192;x.translate(x0,y0);x.rotate(ang);x.beginPath();x.rect(-wd,0,wd*2,len*g);x.clip();for(let k=0;k<2;k++){x.globalCompositeOperation=k?'lighter':'source-over';x.globalAlpha=al*(k?.25:1);for(let y=-((e*.9)%th);y<len;y+=th)x.drawImage(im,fi*192,0,192,fh,-wd/2,y,wd,th+1)}}
  else{const wd=ch*f.w,h=wd*fh/192;x.translate(r.ox+f.x*r.w,r.oy+f.y*r.h-ch*(f.up||0));x.drawImage(im,fi*192,0,192,fh,-wd/2,-h*f.ay,wd,h);if(f.glow){x.globalCompositeOperation='lighter';x.globalAlpha*=.6;x.drawImage(im,fi*192,0,192,fh,-wd/2,-h*f.ay,wd,h)}}
  x.restore()}}
/* 정수리 반짝임 (모두) */
function mfShine(){for(const id of mfAlive()){const a=CUT.acts[id];a.shine=1.8;mfx('flash',a.x,a.y,{up:.93,w:1.15,ay:.5,ms:80})}setTimeout(()=>{for(const id of MFG){const a=CUT.acts[id];if(a)a.shine=0}},1500)}

/* ---------- 무대 세우기 (이어하기용: 단계에 맞춰 사망한 대머리·메타몽 처리) ---------- */
let MFON=0;
{const n=T2P.lab.npc,_h=n.hide;n.hide=()=>!!MFON||!!(_h&&_h())}
async function mfSet(stage){MFON=1;if(T2.pan!=='lab'){T2.ret=T2.ret||{pan:'west',x:.25,y:.8};await cutGo('lab',.5,.86,0)}epClear();CUT.mfx=[];cutStart();
 await Promise.race([Promise.all([...Object.keys(MFA).map(k=>imgReady(EPA['mf_'+k].im,4000)),...Object.keys(MFXH).map(k=>imgReady('assets/sq/mf/'+k+'.png?v=1',4000))]),wait(4200)]);
 const dead=stage>=3,gone=stage>=4;for(const [id,k,x,y] of MFC){if(gone&&(id==='dtA'||id==='dtB'))continue;const a=cutAct(id,'mf_'+k,x,y,'idle',{free:1,ms:520});a.t0-=Math.random()*1500;if(dead&&id==='vic')mfDead(a)}
 if(stage>0){T2.x=.5;T2.y=.86;T2.face=0}}
function mfDead(a){a.x=MFGONE[0];a.y=MFGONE[1];a.anim='dead';a.shake=0;a.flip=0}
const mfSt=st=>sqSet('SQ_008',{st});

/* ---------- SCENE 01~02 ---------- */
async function sq8a(){mfSt('STARTED');T2.goal=null;sqBgm('cave');await sqDark(.9,700);for(const id of MFG)cutFace(id,['fat','thin','dtB'].includes(id)?0:2);{const s={hood:1,robe:1,dtA:3,vest:3,badge:1,tank:3};for(const k in s)cutFace(k,s[k])}cutFace('doc8',1);
 await cutWalk('me',.5,.86,{spd:.12});cutFace('me',0);await wait(900);cutEmo('doc8','ex',1400);mfP('doc8','idle');await wait(800);mfP('doc8','wave',{ms:230});await sqZoom(mfF('doc_f0'),'mf');await epSay(DO8('반갑대머리!',0));await sqZoomHide();
 mfSt('MAFIA_MEETING');await epSay(ME('어… 반갑긴 한데 여기서들 뭐 해요?'));
 /* 일제히 주인공을 바라본다 */
 sqBgm('');for(const id of MFG)mfP(id,'idle',{flip:0});try{SFX.play('heavy')}catch(e){}cutShake(250);await wait(1300);mfP('doc8','arms');sqBgm('boss');await sqZoom(mfF('doc_f1'),'mf');await epSay(DO8('대머리 특수 메타몽 마피아임.',1));await sqZoomHide();await wait(1000);
 await epSay(ME('……?'),IN('단어 하나하나는 아는 단어인데 조합이 이상하다.'));
 mfZoom(.36,.60,1.55,1400);await wait(1600);mfZoom(.64,.60,1.55,1600);await wait(1800);mfZoom(.5,.5,1,700);await wait(700);await sqCard('SUB QUEST #08','메타몽 마피아','서브퀘스트 발생!');
 /* SCENE 02 */
 mfSt('RULE_EXPLANATION');sqBgm('cave');await epSay(ME('혹시 제가 아는 그 마피아 게임인가요?'));await mfNod();await epSay(BDS('맞음.'));
 await cutTween(500,e=>{const a=CUT.acts.doc8;if(a)a.y=.65+.035*e});mfP('doc8','rule',{ms:420});await epSay(DO8('우리 대머리들 사이에 메타몽이 숨어있음.'),ME('메타몽이요?'),DO8('ㅇㅇ. 대머리로 변신한 메타몽임.'),DO8('그 메타몽을 찾아서 잡는 게임임.'));
 /* 서로를 곁눈질 */
 mfAll('susp',{},['doc8']);{let k=0;const iv=setInterval(()=>{if(++k>9)return clearInterval(iv);const L=mfAlive(),id=L[(k*5)%L.length],a=CUT.acts[id];if(a&&CUT.on)a.flip=a.flip?0:1},260)}
 mfZoom(.335,.54,1.9,900);await wait(1300);mfZoom(.50,.42,1.9,900);await wait(1200);mfZoom(.665,.54,1.9,900);await wait(1300);mfZoom(.5,.5,1,600);
 await epSay(IN('대머리 사이에 숨은 메타몽이라….'),IN('난이도가 상당히 높아 보인다.'));mfP('doc8','susp',{ms:700});await wait(900);await sq8b()}
async function mfNod(){for(let i=0;i<2;i++){await cutTween(170,e=>{for(const id of mfAlive())CUT.acts[id].dy=.012*e});await cutTween(170,e=>{for(const id of mfAlive())CUT.acts[id].dy=.012*(1-e)})}for(const id of MFG)if(CUT.acts[id])CUT.acts[id].dy=0}
/* ---------- SCENE 03 : 선동의 시작 ---------- */
async function sq8b(){mfSt('FIRST_ACCUSATION');sqBgm('cave');const V=CUT.acts.vic,D8=CUT.acts.doc8;mfP('doc8','glare',{ms:800});for(const x of [.33,.40,.60,.69]){D8.flip=x<.45?1:0;try{SFX.play('ui')}catch(e){}await wait(480)}D8.flip=0;mfP('doc8','glare',{ms:300});cutEmo('doc8','ex',900);await wait(600);
 await epSay(DO8('내 눈을 속일 순 없지.',3));sqBgm('boss');mfPoint('doc8',V.x);mfZoom(.52,.58,1.9,180);cutShake(600);try{SFX.play('shout');SFX.play('brk')}catch(e){}await epSay(Object.assign(DO8('저녀석 메타몽임!!!!!',4),{shk:1}));
 cutEmo('vic','ex',1500);mfP('vic','shock');await wait(500);await epSay(VICB('?????',1));mfZoom(.5,.5,1,500);
 for(const id of ['badge','tank','hood','robe','dtA','vest','fat','thin','dtB']){mfP(id,'ang');try{SFX.play('pop')}catch(e){}await wait(110)}await mfNod();
 await mfChant(['vic']);mfP('vic','look',{ms:420});cutEmo('vic','sweat',2200);await epSay(IN('아니, 추리 과정은?'),IN('이거 그냥 선동 아닌가….'));mfHop(0);mfP('doc8','smug',{ms:600});await wait(900);await sq8c()}
/* 「맞음! 맞음!」 → 「처형 고고!!!!」 */
async function mfChant(ex){mfAll('chant',{ms:170},ex);mfHop(1,ex);const iv=setInterval(()=>{try{SFX.play('hit')}catch(e){}},300);try{SFX.play('shout')}catch(e){}await epSay(BDS('맞음! 맞음!','vest_f'));cutShake(400);try{SFX.play('shout')}catch(e){}await epSay(Object.assign(BDS('처형 고고!!!!','vest_f'),{shk:1}));clearInterval(iv)}
/* ---------- SCENE 04 : 무고한 대머리 ---------- */
async function sq8c(){mfSt('VOTING');sqBgm('boss');const H=CUT.acts.host,V=CUT.acts.vic;mfAll('idle',{ms:520},['vic']);mfP('vic','look',{ms:420});await cutTween(600,e=>{H.y=.485+.05*e});mfP('host','hand');await epSay(HOSTB('저놈 처형할 대머리 거수!',1));
 mfAll('vote',{},['vic']);try{SFX.play('slash');SFX.play('event')}catch(e){}cutShake(200);await wait(900);mfP('vic','look',{ms:300});cutEmo('vic','sweat',2200);await wait(1100);mfP('vic','trem',{ms:120});V.shake=1;await sqZoom(mfF('vic_f2'),'mf');await epSay(VICB('저 진짜 죽음????',2));await sqZoomHide();await epSay(IN('설마 진짜로 죽이겠어.'));
 /* 파멸의 빛 : 정수리에서 발사 */
 mfSt('EXECUTION');mfP('host','point',{flip:1});await wait(700);sqBgm('');await sqDark(1,500);mfP('host','charge',{flip:0});mfx('circ',H.x,H.y,{under:1,w:2.7,ay:.74,dur:4600,ms:110});for(let i=0;i<3;i++){mfx('spark',H.x,H.y,{up:1.02,w:1.7,ay:.5,ms:100,t0:performance.now()+i*650/(EP0.sp||1)})}
 try{SFX.play('buff')}catch(e){}mfZoom(.5,.42,1.6,900);mfx('start',H.x,H.y,{up:.96,w:1.35,ay:.72,ms:260});await wait(1100);try{SFX.play('genesis')}catch(e){}await wait(900);mfx('flash',H.x,H.y,{up:.98,w:1.7,ay:.5,ms:80});sqBgm('boss');cutShake(400);await epSay(HOSTB('파멸의 빛.',4));
 mfZoom(.5,.5,1,160);sqDark(.3,200);mfP('host','fire');await sqBigFx('파멸의 빛');sqFlash(260,'#fffbe0');try{SFX.play('roar');SFX.play('boom')}catch(e){}cutShake(1300);
 mfx('beam',H.x,H.y,{beam:1,x1:V.x,y1:V.y,h0:.95,w:1.15,dur:1500,ms:70});await wait(160);mfx('hit',V.x,V.y+.02,{w:3,ay:.94,dur:1300,ms:80,n:6,glow:1});V.filter='brightness(6) sepia(.35)';V.shake=2;sqBoom();await wait(420);try{SFX.play('boom')}catch(e){}await wait(650);try{SFX.play('brk')}catch(e){}sqFlash(700,'#fff6c8');
 V.filter=null;V.shake=0;mfx('shard',V.x,V.y+.03,{w:2.8,ay:.95,ms:120});mfx('ring',V.x,V.y+.03,{w:4,ay:.55,ms:95,under:1});mfP('vic','fall',{once:true,ms:170});await wait(500);mfP('host','done');sqBgm('');mfx('fade',V.x,V.y+.02,{w:2.6,ay:.92,ms:170});await wait(300);try{SFX.play('die');SFX.play('heavy')}catch(e){}V.anim='dead';await sqDark(.9,900);mfAll('idle',{ms:520},['vic']);await wait(1000);
 cutEmo('me','exq',1500);await epSay(ME('…….'));await wait(700);mfP('host','talk',{flip:0});await wait(1500);mfP('host','say');await epSay(HOSTB('까비. 무고한 대머리였음',5));mfSt('INNOCENT_CONFIRMED');await wait(1200);await sq8d(1)}
function sqBigFx(t){sqBig(t);return wait(650)}
function sqBoom(){const d=cutOv('sq8boom');d.textContent='콰아아아아앙!!!!!';void d.offsetWidth;d.classList.add('in');setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),300)},1150/(EP0.sp||1))}
/* ---------- SCENE 05~06 : 밤 → 재미없는 게임 ---------- */
async function sq8d(carry){const H=CUT.acts.host,V=CUT.acts.vic;if(carry){/* 두 대머리가 시신을 구석으로 */
  const cs=['robe','thin'],P0=cs.map(id=>[CUT.acts[id].x,CUT.acts[id].y]);await Promise.all([cutWalk('robe',V.x-.045,V.y+.02,{spd:.2,direct:true}),cutWalk('thin',V.x+.05,V.y+.02,{spd:.2,direct:true})]);for(const id of cs)CUT.acts[id].vis=0;V.vis=0;
  const c=cutAct('carry','mf_carry',V.x,V.y+.02,'lift',{free:1});await cutAnim('carry','lift',{once:true,ms:190});cutAnim('carry','walk',{ms:230});const st=setInterval(()=>{try{SFX.play('step')}catch(e){}},300);
  for(const [x,y] of [[.5,.745],[.40,.85],[MFGONE[0]+.01,MFGONE[1]+.005]])await cutTween(Math.hypot((x-c.x)*1.6,y-c.y)/.16*1000,((x0,y0)=>e=>{c.x=x0+(x-x0)*e;c.y=y0+(y-y0)*e})(c.x,c.y));clearInterval(st);await cutAnim('carry','put',{once:true,ms:260});delete CUT.acts.carry;try{SFX.play('die')}catch(e){}
  V.vis=1;mfDead(V);cs.forEach((id,i)=>{const a=CUT.acts[id];a.vis=1;a.x=MFGONE[0]+(i?.07:-.045);a.y=MFGONE[1]-(i?.0:.03)});await Promise.all(cs.map((id,i)=>cutWalk(id,P0[i][0],P0[i][1],{spd:.24,direct:true})));for(const id of cs){cutFace(id,2);mfP(id,'idle')}await wait(500)}
 mfSt('NIGHT_PHASE');H.y=.535;sqBgm('cave');mfP('host','night');await epSay(HOSTB('님들아 밤임. 고개 숙이셈. 메타몽 둘은 죽일 대머리 고르셈',1));mfAll('bow',{},[]);try{SFX.play('heavy')}catch(e){}sqNight(.42,1100);await wait(1300);mfP('host','arms');
 cutFace('me',3);await wait(700);mfZoom(MFGONE[0]+.05,MFGONE[1]-.06,1.7,700);await wait(1500);mfZoom(.5,.5,1,500);await wait(400);
 await cutWalk('me',.515,.665,{spd:.1});cutFace('me',0);await epSay(ME('저 대머린 진짜 죽은건가요?'));mfP('host','talk');await epSay(HOSTB('괜찮. 게임끝나면 마스터가 부활시켜줌',4));
 /* SCENE 06 : 대화하는 동안 뒤에서 조용히 변신 해제 */
 mfSt('DITTO_ESCAPE');const A=CUT.acts.dtA,B=CUT.acts.dtB;sqBgm('');mfP('dtA','up',{ms:420});mfP('dtB','up',{ms:420});await wait(700);const say=(a,t)=>{if(a)a.say={t,t0:performance.now(),ms:1100}};
 const tr=Promise.all([cutAnim('dtA','change',{once:true,ms:190}),wait(350).then(()=>cutAnim('dtB','change',{once:true,ms:190}))]);setTimeout(()=>{say(A,'뽀용.');try{SFX.play('pop')}catch(e){}},1150/(EP0.sp||1));setTimeout(()=>{say(B,'뽀용.');try{SFX.play('pop')}catch(e){}},1550/(EP0.sp||1));await epSay(ME('아….'));cutFace('me',3);await epSay(IN('괜찮은 거 맞나….'));await tr;
 for(const a of [A,B])a.k='mf_bored';cutAnim('dtA','idle');cutAnim('dtB','b_idle');await wait(1300);
 cutAnim('dtA','run',{ms:330});cutAnim('dtB','b_run',{ms:330});const ss=setInterval(()=>{say(Math.random()<.5?A:B,'슥슥.');try{SFX.play('nd')}catch(e){}},1250/(EP0.sp||1)),go=(a,L)=>(async()=>{for(const [x,y] of L){const x0=a.x,y0=a.y;await cutTween(Math.hypot((x-x0)*1.7,y-y0)/.055*1000,e=>{const k=e;a.x=x0+(x-x0)*k+Math.sin(performance.now()/210)*.0012;a.y=y0+(y-y0)*k})}})();say(A,'슥슥.');say(B,'슥슥.');
 const ex=T2P.lab.exit,w1=go(A,[[.60,.745],[.535,.83]]),w2=go(B,[[.455,.845]]);await wait(1500);cutFace('me',2);cutEmo('me','e:q',1500);await epSay(ME('……?'));await Promise.all([w1,w2]);await sqZoom(mfF('bored_big'),'mfb');await wait(1700);await sqZoomHide();
 const w3=go(A,[[ex[0]+.022,ex[1]+.035]]),w4=go(B,[[ex[0]-.026,ex[1]+.035]]);await Promise.all([w3,w4]);try{SFX.play('door')}catch(e){}await cutTween(500,e=>{A.alpha=B.alpha=1-e});clearInterval(ss);delete CUT.acts.dtA;delete CUT.acts.dtB;await wait(900);
 await epSay(IN('졸라 재미없어하는 얼굴이었다.'));await wait(700);await sq8e()}
/* ---------- SCENE 07 : 평화로운 아침 ---------- */
async function sq8e(){mfSt('MORNING_PHASE');const H=CUT.acts.host;H.y=.535;mfAll('bow',{});mfP('host','arms');cutFace('me',2);await wait(600);mfP('host','morn');sqNight(0,1400);sqDark(.35,1400);try{SFX.play('harp');SFX.play('lvup')}catch(e){}sqBgm('village');await epSay(HOSTB('님들아 아침해 뜸! 어젠 아무도 안 죽음!',6));
 mfAll('idle',{ms:520});try{SFX.play('event')}catch(e){}await wait(900);mfAll('cheer',{ms:240});mfHop(1);mfP('doc8','clap',{ms:170});mfShine();try{SFX.play('buff');SFX.play('shout')}catch(e){}let n=0;const iv=setInterval(()=>{try{SFX.play(n%2?'pop':'hit')}catch(e){}if(++n%5===0)mfShine()},260);await epSay(BDS('반짝??번쩍!!!','vest_f'));await wait(1300);clearInterval(iv);
 cutFace('me',2);await epSay(IN('그야 아무도 안 죽었겠지….'));mfZoom(MFGONE[0]+.05,MFGONE[1]-.06,1.7,600);await wait(1300);mfZoom(.5,.5,1,500);mfHop(0);await sq8f()}
/* ---------- SCENE 08 : 다음 처형 대상 ---------- */
async function sq8f(){mfSt('DOCTOR_ACCUSATION');const D8=CUT.acts.doc8,T=CUT.acts.tank;D8.x=.436;D8.y=.65;CUT.acts.host.y=.535;mfP('host','arms');mfAll('idle',{ms:520});sqBgm('cave');await wait(500);mfPoint('tank',D8.x);try{SFX.play('warn')}catch(e){}await epSay(BD('근데 어제 무고한 대머리 죽인 거 저놈 아님?'));cutEmo('doc8','ex',1400);mfP('doc8','shock');await wait(400);await epSay(DO8('?',6));
 await epSay(BD('일부러 무고한 대머리 죽인 거 아님??'),BD('어? 맞네?','badge_f','다른 대머리'));sqBgm('boss');mfPoint('tank',D8.x);mfZoom(.5,.58,1.9,180);cutShake(600);try{SFX.play('shout');SFX.play('brk')}catch(e){}await epSay(Object.assign(BD('저놈 메타몽임!!!!!','vest_f0'),{shk:1}));mfZoom(.5,.5,1,500);
 for(const id of ['badge','hood','robe','vest','fat','thin']){mfP(id,'ang');try{SFX.play('pop')}catch(e){}await wait(120)}await mfNod();mfP('doc8','deny',{ms:200});cutEmo('doc8','sweat',2600);await mfChant(['doc8']);for(const id of mfAlive())if(id!=='doc8')mfPoint(id,D8.x);
 await epSay(DO8('아니 님들아;;;;',7));mfP('doc8','look',{ms:360});await wait(1300);sqBgm('');mfHop(0);mfP('doc8','plead',{ms:420});D8.shake=.5;cutFace('me',0);mfZoom(D8.x,D8.y-.07,2.5,1100);await wait(1300);await sqZoom(mfF('doc_f9'),'mf');await wait(2200);await sqZoomHide();mfZoom(.5,.5,1,400);await wait(1100);
 await epSay(IN('집에 가야겠다.'));mfSt('PLAYER_EXIT');D8.shake=0;const ex=T2P.lab.exit;await cutWalk('me',ex[0],ex[1],{spd:.13});cutFace('me',2);await cutTween(350,e=>{T2.y=ex[1]+.03*e});CUT.hideMe=1;try{SFX.play('door')}catch(e){}await wait(250);try{SFX.play('clack')}catch(e){}await cutFade(1,700);await sq8Fin()}
/* 창고 밖으로 나온 순간 완료 → 즉시 저장. 무대·조명은 모두 원래대로 */
async function sq8Fin(){const r=T2.ret&&T2.ret.pan!=='lab'?T2.ret:T2P.lab.out;epClear();CUT.mfx=[];CUT.hideMe=0;MFON=0;mfZoom(.5,.5,1,0);sqNight(0,1);{const d=$('#sqdark');if(d)d.remove()}{const f=cutOv('cutfade');f.style.transition='none';f.style.opacity=1}
 await cutGo(r.pan,r.x,Math.min(.95,r.y+.03),2);T2.ret=null;sqSet('SQ_008',{st:'COMPLETED',done:1,doneDay:S.day,outPan:r.pan});await sqCommit(sv=>sv.sq&&sv.sq.SQ_008&&sv.sq.SQ_008.done);await sqDone('08','메타몽 마피아','');toast('자동 저장 완료 ✔');cutEnd();sqBgm(undefined);await cutFade(0,600)}
function sqNight(o,ms=900){const d=cutOv('sqnight');d.style.cssText=`position:fixed;inset:0;z-index:41;pointer-events:none;background:radial-gradient(ellipse at 50% 55%,rgba(10,12,60,.55),rgba(2,2,22,.95));transition:opacity ${ms/(EP0.sp||1)}ms;opacity:${d.style.opacity||0}`;void d.offsetWidth;d.style.opacity=o;if(!o)setTimeout(()=>{if(d.style.opacity==='0')d.remove()},ms+60)}
/* 배우 세로 흔들기(고개 끄덕임)용 */
{const _x=cutDrawX;cutDrawX=(x,a,E,im,fi,k,px,py,sz,chH,now)=>_x(x,a,E,im,fi,k,px,a.dy?py+a.dy*chH*8:py,sz,chH,now)}
/* ---------- 방문 기록 · 발동 ---------- */
const SQ8STEP={STARTED:0,MAFIA_MEETING:0,RULE_EXPLANATION:0,FIRST_ACCUSATION:1,VOTING:2,EXECUTION:2,INNOCENT_CONFIRMED:3,NIGHT_PHASE:3,DITTO_ESCAPE:3,MORNING_PHASE:4,DOCTOR_ACCUSATION:5,PLAYER_EXIT:6};
async function sq8Run(){const Q=sq8(),n=SQ8STEP[Q.st]||0;try{if(n===6){cutStart();return await sq8Fin()}if(n)await cutFade(1,200);await mfSet(n);if(n){await sqDark(n>=4?.35:.9,10);await cutFade(0,600)}return await [sq8a,sq8b,sq8c,()=>sq8d(0),sq8e,sq8f][n]()}catch(e){MFON=0;mfZoom(.5,.5,1,0);sqNight(0,1);sqDark(0,10);sqBgm(undefined);epClear();throw e}}
function sq8Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined'||!S.day)return;if(SCREEN!=='village'||T2.pan!=='lab')return;S.sq=S.sq||{};
 const V=S.mfv||(S.mfv={d:-9,n:0}),Q=S.sq.SQ_008;if(V.d!==S.day){V.n=V.d===S.day-1?V.n+1:1;V.d=S.day;if(!Q&&V.n>=3)S.sq.SQ_008={st:'UNLOCKED',openDay:S.day};save()}
 const q=S.sq.SQ_008;if(q&&q.st!=='COMPLETED'&&sqFree()&&sqVil()&&!$('#alc'))sqRun(sq8Run)}catch(e){console.error('sq8Poll',e)}}
setInterval(sq8Poll,300);

