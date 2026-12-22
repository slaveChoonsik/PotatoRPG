/* ===================== SUB QUEST #17 「결혼선물」 (휴대용티슈 · 베르 → 길드 3층 마스터실) =====================
   개방: ★5 휴대용티슈(uq 'tissue')와 ★5 베르(uq 'ber')를 둘 다 보유 (획득 순서 무관, 다른 서브퀘 완료 여부 무관)
   시작: 두 사람이 같은 파티에 들어가는 순간 (마을에서, 컷신·메인 EP가 안 돌 때). 파티 창이 열려 있으면 닫고 시작. 최초 1회
   진행: 두 사람을 파티에 넣은 채 마스터실의 도야에게 말 걸기 → SCENE 02~04
   S.sq.SQ_017 = {st, got, swordId, done}. 보상 ★4 「홍염의 검」(대검 계열 w_gs, 능력치는 같은 종류 ★4 기본값·임시). 베르에게 자동 장착하지 않음
   그림 assets/sq/sq17/ (tools/sq17cut.py): sword(획득 창), sword_ic(아이콘), sword_fall(바닥에 꽂힌 모습) */
SQIDS.push('SQ_017');
const SQ17A='assets/sq/sq17/',SQ17T='결혼선물',SQ17SW='홍염의 검';
const sq17=()=>sqQ('SQ_017'),sq17St=st=>sqSet('SQ_017',{st});
const brM=()=>S.roster.find(m=>m.uq==='ber'),uqIn=k=>S.party.some(id=>{const m=byId(id);return m&&m.uq===k});
const sq17Own=()=>!!(tisM()&&brM()),sq17Pt=()=>uqIn('tissue')&&uqIn('ber');
const TS17=t=>({n:UNIQ.tissue.name,f:UNIQ.tissue.face,t}),BR17=t=>({n:UNIQ.ber.name,f:UNIQ.ber.face,t});
EPA.sw17={im:SQ17A+'sword_fall.png?v=1',cw:215,ch:852,ref:720,foot:70,F:{idle:[0]}};
function sq17Obj(){const Q=sq17();if(!Q||Q.done)return;let m=null;
 if(Q.st==='VISIT_MASTER')m=sq17Pt()?['휴대용티슈와 베르를 동시에 파티에 편성한 상태로 길드마스터 도야에게 대화하기 (길드 3층 마스터실)',SQARW.master]:['휴대용티슈와 베르를 동시에 파티에 편성하기 (0/1) · 길드마스터 도야에게 대화하기',null];
 sqObjOf('SQ_017',m&&m[0],m&&m[1])}

/* ---------- 우주멸망급 마법진 (화면 전체 캔버스 · 대화창보다 아래) ----------
   도야 궁극기 화염 마법진 시트(assets/fx/fire_circle.png, 256칸 16장)를 화면보다 크게 여러 겹으로 돌린다. 피해·전투 없음 */
const SQ17FX={on:0};
function sq17FxOn(cx,cy){const R=Math.random,n=performance.now();Object.assign(SQ17FX,{on:1,at:n,cx,cy,col:0,colAt:0,boom:0,
 st:Array.from({length:220},()=>({a:R()*Math.PI*2,d:.15+R()*1.2,s:.4+R()*1.6,p:R()})),
 em:Array.from({length:90},()=>({a:R()*Math.PI*2,p:R(),s:.5+R(),w:1+R()*3})),
 ck:Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2+R()*.3,pts=[[0,0]];let r=0,x=0,y=0;while(r<1.5){r+=.06+R()*.1;const aa=a+(R()-.5)*.5;x=Math.cos(aa)*r;y=Math.sin(aa)*r;pts.push([x,y])}return{pts,t:.15+R()*.75}}),
 gl:Array.from({length:3},(_,j)=>Array.from({length:40+j*16},()=>({a:R(),k:Math.floor(R()*6),s:.7+R()*.5})))});
 let cv=$('#sq17cv');if(!cv){cv=document.createElement('canvas');cv.id='sq17cv';cv.setAttribute('aria-hidden','true');cv.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:8670;pointer-events:none';document.body.appendChild(cv)}
 GIMG('assets/fx/fire_circle.png');requestAnimationFrame(sq17FxDraw)}
const sq17Ember=()=>{if(SQ17FX.es)return SQ17FX.es;const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,240,180,1)');g.addColorStop(.4,'rgba(255,140,40,.7)');g.addColorStop(1,'rgba(255,60,0,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return SQ17FX.es=c};
function sq17FxOff(){SQ17FX.on=0;const cv=$('#sq17cv');if(cv)cv.remove()}
function sq17FxDraw(){if(!SQ17FX.on)return;const cv=$('#sq17cv');if(!cv)return;requestAnimationFrame(sq17FxDraw);
 const F=SQ17FX,now=performance.now(),sp=EP0.sp||1,e=(now-F.at)*sp,dpr=.75,W=Math.round(innerWidth*dpr),H=Math.round(innerHeight*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 const x=cv.getContext('2d'),M=Math.hypot(W,H)/2,cx=F.cx*W,cy=F.cy*H,ease=k=>1-Math.pow(1-Math.max(0,Math.min(1,k)),3);
 /* 세기: 0~1로 커졌다가, 수축(col) 때 한 점으로 빨려 들어감 */
 const grow=ease(e/2600),ce=F.col?Math.min(1,(now-F.colAt)*sp/650):0,shrink=F.col?1-ease(ce):1,I=Math.min(1,e/900)*(F.col?Math.max(0,1-ce*.6):1);
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);
 const sh=(F.col?0:Math.min(1,e/1800))*14*dpr;x.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh);
 /* 하늘이 꺼지고 붉은 우주가 열린다 */
 const bg=x.createRadialGradient(cx,cy,0,cx,cy,M*1.2);bg.addColorStop(0,`rgba(120,10,0,${.55*I})`);bg.addColorStop(.45,`rgba(40,0,12,${.8*I})`);bg.addColorStop(1,`rgba(4,0,8,${.93*I})`);x.fillStyle=bg;x.fillRect(-50,-50,W+100,H+100);
 /* 별들이 마법진으로 빨려 들어감 */
 x.globalCompositeOperation='lighter';for(const s of F.st){const pull=(e/1000*.08*s.s+s.p)%1,d=s.d*(1-pull*(.4+.6*grow))*M*shrink,a=s.a+e/9000*s.s;const px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d*.8,tw=.5+.5*Math.sin(now/120+s.p*40);x.fillStyle=`rgba(255,${200+Math.round(55*tw)},${170+Math.round(80*tw)},${I*(.35+.65*tw)})`;x.fillRect(px,py,s.s*1.6*dpr,s.s*1.6*dpr)}
 /* 하늘이 갈라지는 금 */
 if(e>1400){const k=Math.min(1,(e-1400)/2200);x.lineCap='round';x.lineJoin='round';for(const c of F.ck){if(k<c.t)continue;const kk=Math.min(1,(k-c.t)/.35),n=Math.max(2,Math.round(c.pts.length*kk));x.beginPath();for(let i=0;i<n;i++){const [px,py]=c.pts[i];x[i?'lineTo':'moveTo'](cx+px*M*shrink,cy+py*M*.8*shrink)}
  x.strokeStyle=`rgba(255,80,20,${.55*I})`;x.lineWidth=9*dpr;x.stroke();x.strokeStyle=`rgba(255,240,200,${.9*I})`;x.lineWidth=2.5*dpr;x.stroke()}}
 /* 마법진 (화면보다 큰 바깥 고리 → 안쪽으로 반대 회전) */
 const im=GIMG('assets/fx/fire_circle.png'),R=M*(.12+1.55*grow)*shrink,fr=e<700?Math.min(9,Math.floor(e/70)):10+Math.floor(now/120)%2;
 if(im.complete&&im.naturalWidth){for(const [k,rot,al,sq] of [[1.65,-e/7000,.45,.62],[1,e/3800,1,.62],[.58,-e/1900,1,.62],[.3,e/900,1,1]]){const D2=R*2*k;x.save();x.translate(cx,cy);x.scale(1,sq);x.rotate(rot);x.globalCompositeOperation='source-over';x.globalAlpha=al*I;x.drawImage(im,fr*256,0,256,256,-D2/2,-D2/2,D2,D2);x.globalCompositeOperation='lighter';x.globalAlpha=al*I*.5;x.drawImage(im,fr*256,0,256,256,-D2/2,-D2/2,D2,D2);x.restore()}}
 /* 룬 고리 세 겹 */
 x.save();x.translate(cx,cy);x.scale(1,.62);x.globalCompositeOperation='lighter';x.strokeStyle='#ffe2a0';x.lineWidth=2*dpr;
 F.gl.forEach((arr,j)=>{const rr=R*[1.42,.82,.47][j],dir=j%2?-1:1;x.globalAlpha=I*.35;x.strokeStyle='#ff7a20';x.lineWidth=10*dpr;x.beginPath();x.arc(0,0,rr,0,7);x.stroke();x.strokeStyle='#ffe2a0';x.lineWidth=2*dpr;x.globalAlpha=I*.9;x.beginPath();x.arc(0,0,rr*1.04,0,7);x.stroke();x.beginPath();x.arc(0,0,rr*.96,0,7);x.stroke();
  for(const g of arr){const a=(g.a+e/(6000+j*2500)*dir)*Math.PI*2;x.save();x.globalAlpha=I*(.6+.4*Math.sin(now/150+g.a*30));x.rotate(a);x.translate(rr,0);x.rotate(Math.PI/2);pyreGlyph(x,g.k,g.s*rr/70);x.restore()}});x.restore();
 /* 하늘로 솟는 빛기둥 + 방사형 빛줄기 */
 x.globalCompositeOperation='lighter';{const k=Math.min(1,e/1600)*I,pw=R*.32*(1+.08*Math.sin(now/70));const pg=x.createLinearGradient(0,0,0,cy);pg.addColorStop(0,`rgba(255,90,20,${.15*k})`);pg.addColorStop(.7,`rgba(255,170,60,${.5*k})`);pg.addColorStop(1,`rgba(255,250,220,${.9*k})`);x.fillStyle=pg;x.beginPath();x.ellipse(cx,cy/2,pw/2,cy/2+20,0,0,7);x.fill();
  x.save();x.translate(cx,cy);x.rotate(e/2400);{const g=x.createLinearGradient(0,0,M*1.4,0);g.addColorStop(0,`rgba(255,220,140,${.32*k})`);g.addColorStop(1,'rgba(255,60,0,0)');x.fillStyle=g;x.beginPath();for(let i=0;i<18;i++){const a=i/18*Math.PI*2,c=Math.cos(a),s=Math.sin(a),w=.05;x.moveTo(0,0);x.lineTo(M*1.4*(c+s*w),M*1.4*(s-c*w));x.lineTo(M*1.4*(c-s*w),M*1.4*(s+c*w));x.closePath()}x.fill()}x.restore();
  const cg=x.createRadialGradient(cx,cy,0,cx,cy,R*.4+30*dpr);cg.addColorStop(0,`rgba(255,255,240,${k})`);cg.addColorStop(.35,`rgba(255,190,80,${.8*k})`);cg.addColorStop(1,'rgba(255,60,0,0)');x.fillStyle=cg;x.beginPath();x.arc(cx,cy,R*.4+30*dpr,0,7);x.fill()}
 /* 불티: 가장자리에서 가운데로 */
 const es=sq17Ember();for(const f of F.em){const t=((now/1000)*.35*f.s*sp+f.p)%1,d=(1-t)*M*1.1*shrink,a=f.a+t*1.2;const px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d*.75,r=f.w*dpr*(1+t*1.5)*3;x.globalAlpha=I*t;x.drawImage(es,px-r,py-r,r*2,r*2)}x.globalAlpha=1;
 /* 수축 끝 → 하얀 폭발 */
 if(F.boom){const b=(now-F.boom)*sp;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.fillStyle=`rgba(255,250,235,${Math.max(0,1-b/900)})`;x.fillRect(0,0,W,H)}
 x.globalCompositeOperation='source-over';x.globalAlpha=1}
/* 도야(마스터실)의 화면 위치 → 마법진 중심 */
function sq17Scr(px,py){const c=$('#town2'),r=t2Rect();if(!c||!r)return[.5,.45];const b=c.getBoundingClientRect();return[(b.left+(r.ox+px*r.w)/c.width*b.width)/innerWidth,(b.top+(r.oy+py*r.h)/c.height*b.height)/innerHeight]}

/* ---------- SCENE 01 : 깜빡한 이야기 (파티에 편성하는 순간, 그 자리에서) ---------- */
async function sq17a(){const Q=sq17();for(const id of ['ptov'])$('#'+id)&&$('#'+id).remove();if($('#modal')&&!$('#modal').hidden)closeModal();
 sq17St('TALK');e4Cut();T2.goal=null;await Promise.all([imgReady(UNIQ.tissue.ws,3000),imgReady(UNIQ.ber.ws,3000)]);try{render()}catch(e){}
 const P=T2P[T2.pan],a=cutSnap(P,T2.x-.075,T2.y+.01),b=cutSnap(P,T2.x+.075,T2.y+.01);cutAct('tis17',uqActor('tissue'),a[0],a[1],'idle',{free:1,ms:200,flip:1});cutAct('ber17',uqActor('ber'),b[0],b[1],'idle',{free:1,ms:200});
 cutFace('me',2);cutCam(T2.x,T2.y-.05,300);await wait(500);
 await epSay(TS17('그러고보니, 결혼했단 얘길 어머니한테 안 했어요.'));cutEmo('me','ex',1200);await wait(300);await epSay(M4('…뭐?'));
 for(const f of [3,1,3,1]){cutFace('me',f);await wait(380)}cutFace('me',2);cutEmo('me','sweat',1600);await wait(400);
 await epSay(I4('당신들 대체 몇 살인 거야….'));await wait(500);
 epWatchFx('shake');try{SFX.play('ep0ping')}catch(e){}await epW('님앙.. 그래도 어머니한테 말씀은 드리러 가야 하지 않겠음?');epWatchFx(null);
 await epSay(TS17('그것도 그렇네요.'));cutEmo('ber17','e:heart',1300);await epSay(BR17('같이 가요.'));
 Object.assign(Q,{st:'VISIT_MASTER',regDay:S.day});await sqCommit(sv=>sv.sq&&sv.sq.SQ_017&&sv.sq.SQ_017.st==='VISIT_MASTER');
 await sqCard('SUB QUEST #17',SQ17T,'서브퀘스트 발생! · 길드 3층 마스터실의 도야에게 가기');
 delete CUT.acts.tis17;delete CUT.acts.ber17;T2.camX=T2.camY=null;cutEnd();sq17Obj();try{render()}catch(e){}}

/* ---------- SCENE 02 : 사후보고 · SCENE 03 : 결혼 선물 ---------- */
function sq17Grant(){const Q=sq17();if(Q.got)return;const it=mkWpn(RECIPE.find(r=>r.id==='w_gs'),4);Object.assign(it,{name:SQ17SW,pic:SQ17A+'sword_ic.png?v=1',sq17:1});S.items.push(it);Object.assign(Q,{got:1,swordId:it.id,st:'REWARD_ACQUIRED'});save()}
async function sq17Set(){await dySet('dy17');await Promise.all([imgReady(UNIQ.tissue.ws,3000),imgReady(UNIQ.ber.ws,3000)]);
 cutAct('tis17',uqActor('tissue'),.44,.5,'idle',{free:1,ms:200});cutAct('ber17',uqActor('ber'),.56,.5,'idle',{free:1,ms:200})}
async function sq17b(){const Q=sq17();if(!sq17Pt()){sq17Obj();return}sqObjOf('SQ_017',null,null);CUT.arrow=null;sq17St('REPORT');await sq17Set();sqBgm('ep0calm');const N=dyN();
 await wait(500);cutEmo('dy17','e:heart',1400);await epSay(DY('아들~ 무슨일이야?'));
 await epSay(TS17('어무니. 저.. 결혼했어요.'),TS17('운이 끝내주게없고.. 전자제품을 펫으로 삼는 여자지만.. 좋은사람이에요.'));
 cutEmo('ber17','dots',1800);await wait(1600);
 await epSay(DY('혼인신고 다 하고 사후보고라니 아들…'));
 /* 정적: 음악이 끊기고 방이 싸늘해진다 */
 sqBgm('');try{SFX.play('ep0tick')}catch(e){}await cutFade(.42,900);cutEmo('tis17','sweat',2200);cutEmo('ber17','sweat',2200);await wait(1600);
 await epSay(I4('…나 여기 있어도 되는 건가?'));await wait(500);
 /* SCENE 03 : 도야가 손을 든다 → 우주멸망급 마법진 */
 cutAnim('dy17','point',{once:true,ms:260});try{SFX.play('warn')}catch(e){}await wait(700);sqBgm('boss');
 const [fx,fy]=sq17Scr(.5,.47);sq17FxOn(fx,fy);try{SFX.play('genesis')}catch(e){}cutShake(500);
 const rum=setInterval(()=>{try{SFX.play(Math.random()<.5?'boom':'roar')}catch(e){}cutShake(420)},650);
 await wait(500);for(const id of ['me','tis17','ber17'])cutEmo(id,'ex',1300);
 /* 셋이 놀라 뒤로 물러남 */
 await Promise.all([cutWalk('me',.5,.6,{spd:.07}),cutWalk('tis17',.42,.62,{spd:.07,direct:true}),cutWalk('ber17',.58,.62,{spd:.07,direct:true})]);cutFace('me',0);cutAnim('tis17','idle',{ms:200});cutAnim('ber17','idle',{ms:200});
 for(const id of ['me','tis17','ber17'])cutEmo(id,'sweat',2600);await wait(1400);
 await epSay(I4('고작 이런 걸로 아들을 죽여버릴 생각인가????'));await wait(400);
 /* 한 점으로 빨려 들어갔다가 하얗게 터짐 */
 Object.assign(SQ17FX,{col:1,colAt:performance.now()});try{SFX.play('portal')}catch(e){}await wait(650);clearInterval(rum);
 SQ17FX.boom=performance.now();try{SFX.play('boom');SFX.play('genesis')}catch(e){}cutShake(700);sqBgm('');await cutFade(0,10);await wait(900);sq17FxOff();
 /* 마법진이 있던 자리에 검이 떨어져 꽂힌다 */
 const sy=.47;await imgReady(EPA.sw17.im,3000);const sw=cutAct('sw17','sw17',.5,sy-.5,'idle',{free:1});sw.alpha=0;try{SFX.play('arrow')}catch(e){}
 await cutTween(420,k=>{const a=CUT.acts.sw17;if(a){a.y=sy-.5+.5*k*k;a.alpha=Math.min(1,k*3)}});try{SFX.play('heavy');SFX.play('drop')}catch(e){}cutShake(260);await wait(500);cutEmo('sw17','e:shine',1500);await wait(900);
 for(const id of ['me','tis17','ber17'])cutEmo(id,'e:q',1500);await wait(1200);cutFace('me',0);
 sqBgm('ep0silly');cutAnim('dy17','idle',{ms:240});await epSay(DY('결혼 선물.'));cutEmo('dy17','e:shine',1500);await wait(1200);
 /* 휴대용티슈가 검을 주워 베르에게 */
 await cutWalk('tis17',.47,sy+.02,{spd:.09,direct:true});cutAnim('tis17','idle',{ms:200});await wait(300);delete CUT.acts.sw17;try{SFX.play('open')}catch(e){}await wait(500);
 await cutWalk('tis17',.655,.62,{spd:.09,direct:true});cutAnim('tis17','idle',{ms:200});cutFace('tis17',3);cutFace('ber17',1);await wait(300);cutEmo('ber17','e:heart',1500);try{SFX.play('buff')}catch(e){}await wait(1200);
 if(!sq17Pt()&&!Q.got){/* 장면 도중 파티가 바뀌는 일은 없지만, 혹시라도 */}
 sq17Grant();await sqCommit(sv=>sv.sq&&sv.sq.SQ_017&&sv.sq.SQ_017.got);toast('자동 저장 완료 ✔');await sq17c(true)}
/* ---------- 획득 창 · SCENE 04 : 알 수 없는 집안 (보상 뒤 끊겼으면 여기부터 다시) ---------- */
async function sq17c(live){const Q=sq17(),it=S.items.find(x=>x.id===Q.swordId);
 if(!live){await sq17Set();cutAct('tis17',uqActor('tissue'),.655,.62,'idle',{free:1,ms:200});cutAct('ber17',uqActor('ber'),.58,.62,'idle',{free:1,ms:200,flip:1});T2.x=.5;T2.y=.6;cutFace('me',0);sqBgm('ep0silly')}
 await cutFade(.85,500);await acq4(SQ17A+'sword.png?v=1','★★★★ '+SQ17SW+' × 1','도야가 결혼 선물로 건넨 검. 무기(대검)'+itTxt(it));await cutFade(0,400);
 sqBgm('ep0calm');await wait(400);await epSay(DY('자녀계획은?'));await epSay(TS17('만들었던거같긴 한데 기억이 안나요..'));await epSay(DY('그렇구나.'));cutAnim('dy17','nod',{ms:240});
 sqBgm('');await wait(2200);cutEmo('me','sweat',1600);await epSay(I4('이건 대체 어찌 된 집안인가….'));await sq17Fin()}
async function sq17Fin(){await cutFade(1,1200);const Q=sq17();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});CUT.arrow=null;await sqCommit(sv=>sv.sq&&sv.sq.SQ_017&&sv.sq.SQ_017.done);epClear();dyEnd();
 await sqDone('17',SQ17T,`<span>획득 보상</span><p><img src="${SQ17A}sword.png?v=1" alt="">${SQ17SW} ×1</p>`);toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ---------- 마스터실 도야에게 말 걸기 (#14 재회가 남아 있으면 그쪽 먼저) ---------- */
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='gmaster'&&!doyaOut()&&sqFree()&&!SQ.busy){const Q=sq17(),A=sq14();
 const r14=A&&!A.done&&(['MESSAGE_READ','VISIT_MASTER'].includes(A.st)||(SQ14HUNT.includes(A.st)||A.st==='REUNION')&&tisM()&&tisIn());
 if(!r14&&Q&&!Q.done&&Q.st==='VISIT_MASTER'&&sq17Pt()){sqRun(sq17b);return true}}return _i(o)}}

/* ---------- 개방 · 발동 · 이어하기 ---------- */
function sq17Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined'||!S.roster)return;S.sq=S.sq||{};let Q=S.sq.SQ_017;
 if(!Q&&sq17Own()){Q=S.sq.SQ_017={st:'AVAILABLE',openDay:S.day};save()}if(!Q||Q.done)return;
 if(Q.st==='TALK'&&!CUT.on&&!SQ.busy){Q.st='AVAILABLE';save()}
 if(Q.st==='REPORT'&&!Q.got&&!CUT.on&&!SQ.busy){Q.st='VISIT_MASTER';save()}
 if(Q.st==='VISIT_MASTER'){const k=sq17Pt()?1:0;if(sq17Poll.k!==k){sq17Poll.k=k;sq17Obj()}}
 {const O=sqActObj();if(O===Q&&O.arw&&!epCur()&&!CUT.on&&!CUT.arrow)CUT.arrow=O.arw}
 if(SCREEN!=='village'||D||!sqFree())return;
 if(Q.got)return sqVil()&&sqRun(()=>sq17c(false));
 /* 같은 파티에 들어간 순간 시작: 파티 창·숙소 창은 닫고, 다른 창(획득 연출 등)은 닫힐 때까지 기다림 */
 if(Q.st==='AVAILABLE'&&sq17Pt()){const busy=document.querySelector('#wmenu,#petacq,#sqdone,#acq,#dlg,#heropick,#cutsub')||[...document.querySelectorAll('.uiov')].some(d=>d.id!=='ptov');if(!busy)sqRun(sq17a)}
 }catch(e){console.error('sq17Poll',e)}}
setInterval(sq17Poll,300);
