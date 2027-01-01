/* ===== 농장 개편: 밭을 걸어 다니며 작물 앞에서 방향키 커맨드로 수확 ===== */
const FW=9,FH=6;
const CSEQ={p:4,s:5,w:3,c:4,h:6};const SPGOLD=80;function spVar(k){if(k!=='s')return null;const r=Math.random();return r<.07?'g':r<.2?'t':null}
const ARW={u:'▲',d:'▼',l:'◀',r:'▶'},AKEY={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'},ANOTE={u:784,r:880,d:659,l:587};
function startFarm2(){closeModal();const t0=farmT0();
 F={v2:1,spG:0,spT:0,t:t0,t0,end:performance.now()+t0*1000,px:4,py:5,face:0,plots:[],got:{p:0,s:0,w:0,c:0,h:0},cmd:null,combo:0,best:0,perf:0,pops:[],last:performance.now(),ax:null,at:0};
 for(let y=0;y<FH-1;y++)for(let x=0;x<FW;x++)F.plots.push({x,y,s:0});
 for(let i=0;i<5;i++)fSpawn(true);
 SCREEN='farm';render();cancelAnimationFrame(F.raf);const loop=()=>{if(!F||!F.v2||SCREEN!=='farm')return;F.raf=requestAnimationFrame(loop);fTick();fDraw()};F.raf=requestAnimationFrame(loop)}
function fSpawn(ripe){const e=F.plots.filter(p=>!p.s&&!(p.x===F.px&&p.y===F.py));if(!e.length)return;const p=pick(e),now=performance.now();p.k=cropPick();p.v=spVar(p.k);if(ripe){p.s='ripe';p.until=now+R(9000,13000)}else{p.s='grow';p.at=now+R(1500,3000)}}
function fTick(){const now=performance.now();
 for(const p of F.plots){if(p.s==='grow'&&now>p.at){p.s='ripe';p.until=now+R(8000,12000)}else if(p.s==='ripe'&&now>p.until&&!(F.cmd&&F.cmd.p===p)){p.s='wilt';p.wt=now+900}else if(p.s==='wilt'&&now>p.wt)p.s=0}
 const active=F.plots.filter(p=>p.s==='grow'||p.s==='ripe').length;if(active<6&&now-F.last>450){F.last=now;fSpawn(false)}
 if(F.cmd&&now>F.cmd.until){fMiss('시간 초과!');F.cmd=null}
 if(now>=F.end)fFinish();else{const t=$('#ft');if(t)t.textContent=`남은 시간 ${Math.ceil((F.end-now)/1000)}초`}}
function fFront(){const [dx,dy]=[[0,-1],[1,0],[0,1],[-1,0]][F.face];return F.plots.find(p=>p.x===F.px+dx&&p.y===F.py+dy)}
function fMove(dx,dy){F.face=[[0,-1],[1,0],[0,1],[-1,0]].findIndex(o=>o[0]===dx&&o[1]===dy);const nx=F.px+dx,ny=F.py+dy;if(nx<0||ny<0||nx>=FW||ny>=FH)return;const p=F.plots.find(q=>q.x===nx&&q.y===ny);if(p&&p.s&&p.s!=='wilt')return;F.ax=F.px;F.ay=F.py;F.at=performance.now();F.px=nx;F.py=ny;SFX.play('step')}
function fStart(){const p=fFront();if(!p||p.s!=='ripe'){SFX.play('ui');return}const n=CSEQ[p.k],seq=Array.from({length:n},()=>pick(['u','d','l','r']));const now=performance.now();F.cmd={p,seq,i:0,err:0,t0:now,until:now+1000+650*n};SFX.play('event')}
function fInput(d){const c=F.cmd;if(!c)return;if(c.seq[c.i]===d){SFX.play('n'+d);c.i++;c.flash=performance.now();if(c.i>=c.seq.length)fDone()}else{c.err++;c.i=0;c.bad=performance.now();SFX.play('miss');F.combo=0}}
function fDone(){const c=F.cmd,p=c.p,el=(performance.now()-c.t0)/1000,perfect=!c.err&&el<=.45*c.seq.length+.5;let n=1+(perfect?1:0);if(perfect){F.combo++;F.perf++;F.best=Math.max(F.best,F.combo);if(F.combo%5===0){n++;fPop(p,'콤보 보너스!','#ffd86a')}}else F.combo=0;
 let nm=CROP[p.k].n,pc=perfect?'#ffe07a':'#bfefff';if(p.k==='s'&&p.v==='t'){n*=2;F.spT=(F.spT||0)+1;nm='쌍둥이고구마';pc='#ffb0d8'}else if(p.k==='s'&&p.v==='g'){F.spG=(F.spG||0)+1;nm='황금고구마';pc='#ffd040';try{SFX.play('coin')}catch(e){}}F.got[p.k]+=n;fPop(p,`${perfect?'Perfect! ':'Good '}${nm} +${n}${p.v==='g'&&p.k==='s'?' · 골드 +'+SPGOLD:''}`,pc);p.v=null;SFX.play(perfect?'coin':'pop');p.s=0;F.cmd=null}
function fMiss(t){F.combo=0;SFX.play('hurt');const c=F.cmd;if(c)fPop(c.p,t,'#ff8a7a')}
function fPop(p,t,c){F.pops.push({x:p.x,y:p.y,t,c,at:performance.now()})}
function fFinish(){cancelAnimationFrame(F.raf);const g=F.got,perf=F.perf,best=F.best,mul=(S.bonus&&S.bonus.day===S.day&&S.bonus.farm?2:1),ex=k=>{let n=g[k]*mul;for(let i=0;i<g[k];i++)if(Math.random()<.1*(fl('farm')-1))n++;return n};const got={p:ex('p'),s:ex('s'),w:ex('w'),c:ex('c'),h:ex('h')};
 const spG=F.spG||0,spT=F.spT||0;if(spG)S.gold+=spG*SPGOLD;S.spRec=S.spRec||{g:0,t:0};S.spRec.g+=spG;S.spRec.t+=spT;S.food.p+=got.p;S.food.s+=got.s;S.res.wheat+=got.w;S.res.carrot+=got.c;let hr=0,hb=0;for(let i=0;i<got.h;i++)Math.random()<.7?hr++:hb++;S.herbs.r+=hr;S.herbs.b+=hb;S.rec.harvest=(S.rec.harvest||0)+got.p+got.s+got.w+got.c+got.h;
 S.farmed=true;S.phase='forenoon';F=null;SCREEN='village';save();render();
 modal(`<div class="mhead"><h2>수확 끝</h2><button data-act="close">닫기</button></div><p>감자 ${got.p} · 고구마 ${got.s} · 밀 ${got.w} · 당근 ${got.c}${got.h?` · 약초 ${got.h} (붉은 ${hr}, 푸른 ${hb})`:''}를 거뒀어요.${mul>1?' 풍작이라 두 배예요!':''}</p>${spG||spT?`<div class="sprow">${spG?`<span><img src="assets/farm/sp_gold.png?v=2" alt="">황금고구마 ×${spG} <b>+${spG*SPGOLD}G</b></span>`:''}${spT?`<span><img src="assets/farm/sp_twin.png?v=2" alt="">쌍둥이고구마 ×${spT} <b>고구마 2배</b></span>`:''}</div>`:''}<p class="dim">Perfect ${perf}번 · 최고 콤보 ${best}</p><p>이제 오전이에요. 용병단을 준비해 던전으로 떠나세요.</p>`)}
function fQuick(){// 대충 수확: 미니게임 없이 평소의 60% 정도
 const n=Math.round(14*(1+.1*(fl('farm')-1))*.6);F={v2:1,got:{p:0,s:0,w:0,c:0,h:0},perf:0,best:0,raf:0};for(let i=0;i<n;i++)F.got[cropPick()]++;fFinish()}
function rFarm2(){const W=Math.min(innerWidth-20,760);
 $('#main').innerHTML=`<section class="gate fgate"><div class="mhead"><h2>아침 농장</h2><b id="ft"></b></div><canvas id="fcv" width="${FW*48}" height="${FH*48+20}" style="width:${W}px;max-width:100%;image-rendering:pixelated" aria-label="농장 밭"></canvas>
 <p class="dim" id="fg"></p><p class="dim">방향키로 걷다가 다 자란 작물(반짝이는 것) 앞에서 <b>스페이스</b>${ZK('(또는 Z)')} → 위에 뜨는 화살표를 순서대로 누르면 수확! 틀리면 처음부터예요. 빠르고 실수 없이 하면 Perfect(2개), 5콤보마다 보너스.</p>
 <div class="fpad"><span></span><button data-fp="u">▲</button><span></span><button data-fp="l">◀</button><button data-fp="z">Z</button><button data-fp="r">▶</button><span></span><button data-fp="d">▼</button><span></span></div></section>`}
function fDraw(){const cv=$('#fcv');if(!cv||!F)return;const x=cv.getContext('2d'),T=48,now=performance.now();x.imageSmoothingEnabled=false;
 x.fillStyle='#3e7a2e';x.fillRect(0,0,cv.width,cv.height);
 for(let y=0;y<FH;y++)for(let X=0;X<FW;X++){const p=F.plots.find(q=>q.x===X&&q.y===y);const px=X*T,py=y*T+20;
  if(p){x.fillStyle=(X+y)%2?'#6a4428':'#5c3a22';x.fillRect(px+1,py+1,T-2,T-2);x.fillStyle='#4a2c18';for(let r=0;r<3;r++)x.fillRect(px+6,py+10+r*13,T-12,2)}else{x.fillStyle='#b89a6a';x.fillRect(px,py,T,T)}
  if(!p||!p.s)continue;const cx=px+T/2,cy=py+T/2+4,col=CROP[p.k].c;
  if(p.s==='grow'){x.fillStyle='#5cc46a';x.fillRect(cx-2,cy-6,4,10);x.fillRect(cx-6,cy-4,4,3);x.fillRect(cx+2,cy-6,4,3)}
  else if(p.s==='wilt'){x.globalAlpha=.6;x.fillStyle='#8a7a4a';x.fillRect(cx-8,cy-2,16,6);x.globalAlpha=1}
  else{const b=Math.sin(now/200+X*1.7)*2;if(p.until-now<2500&&Math.floor(now/150)%2)x.globalAlpha=.55;
   x.fillStyle='rgba(255,240,150,.25)';x.beginPath();x.arc(cx,cy,18,0,7);x.fill();
   x.fillStyle='#4aa83a';x.fillRect(cx-7,cy-16+b,4,9);x.fillRect(cx+3,cy-17+b,4,10);x.fillRect(cx-2,cy-19+b,4,11);
   if(p.k==='s'){const im=GIMG(p.v==='g'?'assets/farm/sp_gold.png?v=2':p.v==='t'?'assets/farm/sp_twin.png?v=2':'assets/farm/sp.png?v=2');if(p.v==='g'){x.fillStyle='rgba(255,220,80,.45)';x.beginPath();x.arc(cx,cy,22+Math.sin(now/150)*2,0,7);x.fill()}if(im&&im.complete&&im.naturalWidth){const w=p.v?38:34,h=w*im.naturalHeight/im.naturalWidth;x.imageSmoothingEnabled=true;x.drawImage(im,cx-w/2,cy+8+b-h,w,h);x.imageSmoothingEnabled=false}x.globalAlpha=1;continue}x.fillStyle=col;if(p.k==='w'){for(const dx of [-8,-2,4])x.fillRect(cx+dx,cy-20+b,4,22)}else if(p.k==='c'){x.beginPath();x.moveTo(cx-7,cy-6+b);x.lineTo(cx+7,cy-6+b);x.lineTo(cx,cy+14+b);x.fill()}else if(p.k==='h'){x.beginPath();x.arc(cx,cy-4+b,8,0,7);x.fill();x.fillStyle='#e0504a';x.beginPath();x.arc(cx,cy-10+b,3,0,7);x.fill()}else{x.beginPath();x.ellipse(cx,cy+2+b,p.k==='s'?12:10,p.k==='s'?7:9,0,0,7);x.fill();x.fillStyle='rgba(0,0,0,.18)';x.fillRect(cx-3,cy+b,2,2);x.fillRect(cx+4,cy+4+b,2,2)}
   x.globalAlpha=1}}
 // 농부
 const k=F.ax!=null?Math.min(1,(now-F.at)/120):1,vx=F.ax!=null?F.ax+(F.px-F.ax)*k:F.px,vy=F.ax!=null?F.ay+(F.py-F.ay)*k:F.py,hop=k<1?Math.sin(k*Math.PI)*4:Math.sin(now/400)*1;
 const L=S.roster[0];if(L){const im=mercSpr(L).im;if(im&&im.complete)x.drawImage(im,vx*T+4,vy*T+20+2-hop,40,40)}
 const fr=fFront();if(fr&&fr.s==='ripe'&&!F.cmd){x.strokeStyle='#ffe07a';x.lineWidth=3;x.setLineDash([6,4]);x.strokeRect(fr.x*T+3,fr.y*T+23,T-6,T-6);x.setLineDash([]);x.fillStyle='#ffe07a';x.font='bold 12px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';x.fillText('SPACE',fr.x*T+T/2,fr.y*T+20+T-6)}
 // 커맨드
 const c=F.cmd;if(c){const n=c.seq.length,bw=30,tot=n*bw+(n-1)*4,sx=Math.max(4,Math.min(cv.width-tot-4,c.p.x*T+T/2-tot/2)),sy=Math.max(2,c.p.y*T+20-40),bad=c.bad&&now-c.bad<250;
  x.fillStyle='rgba(10,8,6,.85)';x.fillRect(sx-6,sy-4,tot+12,44);
  c.seq.forEach((d,i)=>{const bx=sx+i*(bw+4);x.fillStyle=bad?'#7a2a24':i<c.i?'#3a7a3a':i===c.i?'#5a4a1a':'#2a2420';x.fillRect(bx,sy,bw,bw);x.strokeStyle=i===c.i?'#ffe07a':'#ffffff33';x.lineWidth=2;x.strokeRect(bx+1,sy+1,bw-2,bw-2);
   x.fillStyle=i<c.i?'#aef0ae':'#fff';x.font='bold 18px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(ARW[d],bx+bw/2,sy+bw/2+1)});
  const left=Math.max(0,(c.until-now)/(c.until-c.t0));x.fillStyle='#ffffff22';x.fillRect(sx,sy+bw+4,tot,4);x.fillStyle=left<.3?'#ff6a5a':'#ffd86a';x.fillRect(sx,sy+bw+4,tot*left,4);x.textBaseline='alphabetic'}
 // 팝업
 F.pops=F.pops.filter(p=>now-p.at<900);for(const p of F.pops){const k2=(now-p.at)/900;x.globalAlpha=1-k2;x.font='bold 14px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';x.lineWidth=3;x.strokeStyle='#000a';x.strokeText(p.t,p.x*T+T/2,p.y*T+10-k2*18);x.fillStyle=p.c;x.fillText(p.t,p.x*T+T/2,p.y*T+10-k2*18);x.globalAlpha=1}
 x.fillStyle='#fff';x.font='bold 13px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='left';x.fillText(`콤보 ${F.combo}  ·  Perfect ${F.perf}`,6,15);
 const g=$('#fg');if(g)g.textContent=Object.keys(CROP).filter(k2=>k2!=='h'||fl('farm')>=2).map(k2=>`${CROP[k2].n} ${F.got[k2]}`).join(' · ')}
document.addEventListener('keydown',e=>{if(SCREEN!=='farm'||!F||!F.v2||!$('#modal').hidden)return;const d=AKEY[e.key]||{w:'u',a:'l',s:'d',d:'r',W:'u',A:'l',S:'d',D:'r'}[e.key];
 if(d){e.preventDefault();e.stopImmediatePropagation();if(F.cmd)fInput(d);else{const m={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[d];fMove(...m)}return}
 if(e.key===' '||e.key==='z'||e.key==='Z'||e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();if(!F.cmd)fStart()}},true);
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('[data-fp]');if(!b||!F||!F.v2)return;e.preventDefault();const d=b.dataset.fp;if(d==='z'){if(!F.cmd)fStart();return}if(F.cmd)fInput(d);else fMove(...{u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[d])});

/* 갈 수 있는 곳 / 없는 곳을 눈으로 구분: 막힌 칸은 어둡게, 경계선, 걸을 수 있는 칸은 옅은 격자 */
function walkOverlay(x,T,x0,x1,y0,y1){if(D&&D.mart)return;const g=D.g,sn=(X,y)=>D.seen.has(X+','+y),wk=(X,y)=>g[y]&&g[y][X]===0;x.save();
 for(let y=y0;y<y1;y++)for(let X=x0;X<x1;X++){if(!sn(X,y))continue;const px=X*T,py=y*T;
  if(!wk(X,y)){if(g[y][X]===1){x.fillStyle=D.forest?'rgba(0,10,0,.42)':'rgba(0,0,0,.25)';x.fillRect(px,py,T,T)}continue}
  x.strokeStyle='rgba(255,255,255,.045)';x.lineWidth=1;x.strokeRect(px+.5,py+.5,T-1,T-1);
  // 막힌 쪽 가장자리: 검은 선 대신 부드러운 그늘(안쪽으로 번지는 그림자)
  const sh=D.forest?'12,28,10':'18,12,8',A=D.forest?.42:.5,E=10;
  if(!wk(X,y-1)){const g2=x.createLinearGradient(0,py,0,py+E);g2.addColorStop(0,`rgba(${sh},${A})`);g2.addColorStop(1,`rgba(${sh},0)`);x.fillStyle=g2;x.fillRect(px,py,T,E)}
  if(!wk(X,y+1)){const g2=x.createLinearGradient(0,py+T,0,py+T-E*.7);g2.addColorStop(0,`rgba(${sh},${A*.8})`);g2.addColorStop(1,`rgba(${sh},0)`);x.fillStyle=g2;x.fillRect(px,py+T-E*.7,T,E*.7)}
  if(!wk(X-1,y)){const g2=x.createLinearGradient(px,0,px+E,0);g2.addColorStop(0,`rgba(${sh},${A})`);g2.addColorStop(1,`rgba(${sh},0)`);x.fillStyle=g2;x.fillRect(px,py,E,T)}
  if(!wk(X+1,y)){const g2=x.createLinearGradient(px+T,0,px+T-E,0);g2.addColorStop(0,`rgba(${sh},${A})`);g2.addColorStop(1,`rgba(${sh},0)`);x.fillStyle=g2;x.fillRect(px+T-E,py,E,T)}}
 const b=D.bump;if(b&&performance.now()-b.at<380){const k=(performance.now()-b.at)/380;x.globalAlpha=1-k;x.strokeStyle='#ff5a4a';x.lineWidth=3;const cx=b.x*T+16,cy=b.y*T+16,r=7;x.beginPath();x.moveTo(cx-r,cy-r);x.lineTo(cx+r,cy+r);x.moveTo(cx+r,cy-r);x.lineTo(cx-r,cy+r);x.stroke();x.fillStyle='rgba(255,60,40,.18)';x.fillRect(b.x*T,b.y*T,T,T)}
 x.restore()}
/* ===== 파티 스킬바 + 위협도 ===== */
// 위협도: 적은 '가까움 - 위협도'가 가장 작은 아군을 노린다 (거리가 비슷하면 탱커를 노림)
function thrOf(p){const j=p.m?p.m.job:'';let t={war:1.5,rog:.4,arc:0,mag:0,hea:0}[p.m?p.m.base:'war']||0;if(['knight','paladin'].includes(j))t+=1.2;if(p.defending)t+=.5;if(p.st&&p.st.wall)t+=.5;return t}
// 동료 스킬: 방향이 필요한 스킬은 알아서 적 쪽을 겨눈다
function planAuto(u,k){const s=SK[k];if(s.tg!=='e')return{p:plan(u,k),face:u.face};const f0=u.face;let best=null;
 for(let f=0;f<4;f++){u.face=f;const p=plan(u,k);if(!p.err){const d=cheb(u,p.t);if(!best||d<best.d)best={p,face:f,d}}}u.face=f0;
 return best?{p:best.p,face:best.face}:{p:plan(u,k),face:f0}}
function partySkHtml(L){if(!D)return'';const P=onMap('a').filter(u=>u!==L);if(!P.length)return'';
 return P.map(u=>`<span class="dskg"><img class="px" src="${mercSpr(u.m).url}" alt="${esc(u.name)}" title="${esc(u.name)}">${u.skills.map((k,i)=>{const pe=u.cd[k]>0?'':planAuto(u,k).p.err,sl=skLv(u.m,k);const rdy=!pe&&!(u.cd[k]>0)&&!u.skipT&&skUsefulA(u,k);
  return`<button data-act="dska" data-v="${u.id}|${i}" class="${pe?'na':rdy?'rdy':''}" ${u.cd[k]>0?'disabled':''} title="${esc(u.name)}: ${esc(SK[k].d)} · Lv.${sl}${pe?' — 지금은 쓸 수 없어요: '+esc(pe):' — 누르면 '+esc(u.name)+'이(가) 그 자리에서 바로 시전해요. 리더 턴은 그대로 남아요'}">${SK[k].n}${sl>1?`<sup>${sl}</sup>`:''}${u.cd[k]>0?` <i>${u.cd[k]}</i>`:''}</button>`}).join('')}</span>`).join('')}
function skUsefulA(u,k){const s=SK[k];if(u.cd[k]>0)return false;if(s.k==='atk')return true;if(s.k==='heal')return onMap('a').some(a=>a.hp/a.maxhp<.7)||(k==='revive'&&revivable().length>0);return onMap('e').some(e=>e.aware&&cheb(e,u)<=4)}
function pAllySkill(uid,i){if(!D||!D.lead||D.dlgLock||$('#dlg'))return;const u=onMap('a').find(z=>z.id===uid);if(!u||u===D.lead)return;const k=u.skills[i];if(!k)return;
 if(u.st.freeze||u.st.sleep){dlog(`${u.name}은(는) 지금 움직일 수 없어요 (턴 소비 없음)`,'bad');return hud()}
 const {p,face}=planAuto(u,k);if(p.err){dlog(`${u.name}: ${p.err} (턴 소비 없음)`,'bad');return hud()}
 if(u.skipT){dlog(`${u.name}은(는) 이번 턴에 이미 행동했어요`,'bad');return hud()}
 if(!$('#modal').hidden||D.busy)return;u.face=face;u.skipT=true;if(D.pv){D.pv=null;pvBar()}doSkill(u,k,p);reap();if(!D)return;dlog(`(${u.name}의 이번 턴 행동 · 리더는 아직 움직일 수 있어요)`);hud();draw()}
ACT.dska=v=>{const [id,i]=v.split('|');pAllySkill(id,+i)};
document.addEventListener('mouseover',e=>{const b=e.target.closest&&e.target.closest('[data-act="dska"]');if(!b||SCREEN!=='dungeon'||!D)return;const [id,i]=b.dataset.v.split('|'),u=onMap('a').find(z=>z.id===id);if(!u)return;const k=u.skills[+i],{p}=planAuto(u,k),s=SK[k];
 const f0=u.face;const r=planAuto(u,k);u.face=r.face;D.pv={i:-1,k,from:'mouse',at:performance.now(),err:p.err,tiles:p.err?[]:skTiles(u,k,p),col:s.k==='heal'?'125,234,138':s.k==='buff'?'255,216,106':'255,140,80'};u.face=f0;draw();pvBar()});
document.addEventListener('mouseout',e=>{const b=e.target.closest&&e.target.closest('[data-act="dska"]');if(b)clearPv()});
/* 특성·등급·컨디션 칩을 누르면 설명 말풍선 */
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');let box=$('#tipbox');
 if(!t){if(box)box.remove();return}e.stopPropagation();e.preventDefault();if(!box){box=document.createElement('div');box.id='tipbox';document.body.appendChild(box)}
 box.textContent=t.dataset.tip;const r=t.getBoundingClientRect();box.style.left=Math.max(8,Math.min(innerWidth-288,r.left))+'px';box.style.top=(r.bottom+6+120>innerHeight?r.top-6-box.offsetHeight:r.bottom+6)+'px';
 requestAnimationFrame(()=>{if(r.bottom+6+box.offsetHeight>innerHeight)box.style.top=(r.top-6-box.offsetHeight)+'px'})},true);
/* ===== 오늘의 던전 특성 (날마다 바뀜) ===== */
const DMOD=[
 {id:'calm',n:'평범한 날',ic:'☀',d:'특별한 일이 없어요',w:2},
 {id:'fog',n:'안개 낀 날',ic:'🌫',d:'시야가 좁아지지만 숨은 보물상자와 이벤트가 하나씩 늘어요',vis:18,chest:1,ev:1,w:1},
 {id:'rich',n:'풍요로운 날',ic:'🌿',d:'채집·탐험 이벤트가 3개 더 생겨요 (경험치 -10%)',ev:3,xp:.9,w:1},
 {id:'gold',n:'황금빛 날',ic:'✦',d:'골드 +40% · 적 공격 +10%',gold:1.4,fatk:1.1,w:1},
 {id:'blood',n:'붉은 달',ic:'☾',d:'적 공격 +25% · 체력 +10% · 대신 경험치 +50%',fatk:1.25,fhp:1.1,xp:1.5,w:1},
 {id:'elite',n:'정예들의 날',ic:'⚔',d:'정예 몬스터 3배 · 골드 +20% · 열쇠 드롭 2배',elite:3,gold:1.2,key:2,w:1},
 {id:'quiet',n:'고요한 날',ic:'☁',d:'몬스터 무리가 1마리씩 줄어요 (경험치 -15%, 골드 -10%)',grp:-1,xp:.85,gold:.9,w:1},
 {id:'hunt',n:'보물 사냥의 날',ic:'🗝',d:'보물상자 +1 · 열쇠 드롭 2.5배',chest:1,key:2.5,w:1}];
DMOD.forEach(m=>m.ic=II('dm_'+m.id));
function rollDmod(){const tot=DMOD.reduce((a,m)=>a+m.w,0);let r=Math.random()*tot;for(const m of DMOD){r-=m.w;if(r<=0)return m.id}return'calm'}
/* 2026-12-26 사용자 「오늘의 사건 삭제」: 날마다 바뀌는 특성은 끄고 늘 평범한 날. 고른 길(mergeMod) 효과는 그대로. 되살리려면 rollDmod 를 다시 쓰면 됨 */
function DM(){return typeof S==='undefined'||!S?DMOD[0]:mergeMod(DMOD[0])}
const visR=()=>(D&&D.visOv)||(D&&DM().vis)||42;
const dmodHtml=()=>{const m=DM();return`<span class="dmod" data-tip="오늘의 던전 · ${m.n} — ${m.d}">${m.ic} ${m.n}</span>`};
/* ===== 배경음악: Web Audio로 즉석 연주 (장면마다 다른 곡) ===== */
const BGM=(()=>{let cur=null,step=0,nextT=0,timer=0,bus=null;
 const SONG={
  village:{bpm:92,root:60,sc:[0,2,4,5,7,9,11],prog:[0,5,3,4],lead:'triangle',arp:[0,2,4,2,0,4,2,4],v:.07},
  farm:{bpm:118,root:62,sc:[0,2,4,5,7,9,11],prog:[0,3,4,0],lead:'square',arp:[0,2,4,7,4,2,0,4],v:.05},
  forest:{bpm:100,root:57,sc:[0,2,3,5,7,8,10],prog:[0,5,6,4],lead:'triangle',arp:[0,2,4,2,4,6,4,2],v:.06},
  cave:{bpm:80,root:50,sc:[0,1,3,5,7,8,10],prog:[0,1,5,4],lead:'sine',arp:[0,4,2,4,0,4,6,4],v:.07},
  cafe:{bpm:104,root:65,sc:[0,2,4,5,7,9,11],prog:[0,3,1,4],lead:'triangle',arp:[0,4,7,4,2,4,7,9],v:.055,bell:1},
  book:{bpm:84,root:72,sc:[0,2,4,5,7,9,11],prog:[0,4,5,3],lead:'sine',arp:[0,2,4,7,4,2,4,6],v:.06,bell:1},
  castle:{bpm:120,root:62,sc:[0,2,3,5,7,8,11],prog:[0,3,4,0],lead:'square',arp:[0,2,4,2,0,4,2,6],v:.04,drum:1},
  fox:{bpm:86,root:62,sc:[0,1,5,7,8,10,12],prog:[0,3,4,0],lead:'triangle',arp:[0,2,1,3,2,4,3,1],v:.065,pluck:1},
  mart:{bpm:128,root:67,sc:[0,2,4,5,7,9,11],prog:[0,5,3,4],lead:'square',arp:[0,2,4,2,5,4,2,0],v:.04,drum:1},
  ep0calm:{bpm:66,root:57,sc:[0,2,3,5,7,8,10],prog:[0,5,3,4],lead:'sine',arp:[0,2,4,2,0,4,2,4],v:.05,bell:1},
  ep0silly:{bpm:132,root:65,sc:[0,2,4,5,7,9,11],prog:[0,3,4,0],lead:'square',arp:[0,4,2,4,7,4,2,0],v:.032,drum:1},
  ep0love:{bpm:84,root:69,sc:[0,2,4,5,7,9,11],prog:[0,5,3,4],lead:'triangle',arp:[0,2,4,7,4,2,4,6],v:.055,bell:1},
  boss:{bpm:148,root:52,sc:[0,1,3,5,7,8,10],prog:[0,0,5,6],lead:'sawtooth',arp:[0,2,4,2,0,4,6,7],v:.04},
  /* 연세탈모의원 2막 광폭화 (2026-12-29 원장 기획서) */rage:{bpm:176,root:50,sc:[0,1,3,5,6,8,10],prog:[0,1,0,6],lead:'sawtooth',arp:[0,4,7,4,1,4,7,9],v:.045,drum:1}};
 const on=()=>!(S&&S.opt&&S.opt.bgm===false);
 function scene(){if(SCREEN==='farm')return'farm';if(SCREEN==='dungeon'&&D){const b=D.units.find(u=>u.boss&&u.on&&u.aware);if(b)return b.type==='hboss2'?'rage':'boss';if(D.th&&SONG[D.th])return D.th;if(D.mart&&!D.th)return'mart';return isForest(D.floor)?'forest':'cave'}if(typeof T2!=='undefined'&&T2&&T2.pan==='mine'&&SCREEN==='village')return'cave';return'village'}
 const hz=n=>440*Math.pow(2,(n-69)/12);
 function note(ac,t,f,d,type,v){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.05)}
 function hat(ac,t,v){const n=Math.floor(ac.sampleRate*.04),b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='highpass';f.frequency.value=6000;g.gain.value=v;s.connect(f);f.connect(g);g.connect(bus);s.start(t)}
 function kick(ac,t,v){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.2)}
 function tick(){const C=SFX.audio();if(!C)return;const ac=C.ac;if(!bus){bus=ac.createGain();bus.connect(C.master)}bus.gain.value=.9*(S&&S.opt&&S.opt.bgmv!=null?S.opt.bgmv:1);
  if(!on()){cur=null;bgmFile(null);return}const sc_=window.__bgmForce!==undefined?window.__bgmForce:scene();/* 사용자 음악 파일이 있으면 그걸로(28zs-bgm.js) */if(bgmFile(sc_)){cur=null;return}if(!sc_||!SONG[sc_]){cur=null;return}if(sc_!==cur){cur=sc_;step=0;nextT=ac.currentTime+.1}
  const s=SONG[cur],dt=60/s.bpm/2;
  while(nextT<ac.currentTime+.25){const bar=Math.floor(step/8)%s.prog.length,i=step%8,deg=s.prog[bar],chord=[0,2,4].map(k=>s.sc[(deg+k)%7]+12*Math.floor((deg+k)/7));
   const deg2=s.arp[i],n=s.root+s.sc[(deg+deg2)%7]+12*Math.floor((deg+deg2)/7)+12;
   if(!(cur==='cave'&&i%2))note(ac,nextT,hz(n),dt*(cur==='boss'||cur==='rage'?.9:s.pluck?.7:1.6),s.lead,s.v);if(s.bell&&i%4===2)note(ac,nextT,hz(n+12),dt*2.4,'sine',s.v*.45);if(s.pluck&&i===0&&bar%2===1)note(ac,nextT,hz(s.root+24),dt*6,'sine',s.v*.5);
   if(i%4===0)note(ac,nextT,hz(s.root+chord[0]-12),dt*3.5,'triangle',s.v*1.4);
   if(cur==='boss'||cur==='farm'||s.drum){if(i%4===0)kick(ac,nextT,.25);hat(ac,nextT,cur==='boss'||cur==='rage'?.05:.03)}else if(cur!=='cave'&&i%2===0)hat(ac,nextT,.015);
   if(cur==='village'&&i===0&&bar%2===0)note(ac,nextT,hz(s.root+chord[2]),dt*7,'sine',s.v*.6);
   nextT+=dt;step++}}
 return{start(){if(!timer)timer=setInterval(tick,60)},on}})();
document.addEventListener('pointerdown',()=>BGM.start(),{once:true});document.addEventListener('keydown',()=>BGM.start(),{once:true});

window.__u={UNIQ,UQQK,II,showAcquire:(...a)=>showAcquire(...a),dlgShow:(...a)=>dlgShow(...a)};
/* ===== 걷기 모션 (전용 스프라이트 시트) ===== */
const ATKF=62;
function walkDraw(x,u,q,vx,vy,T,now){if(q.rage!=null&&u.phase>=3)q={...q,wf:{d:[q.rage],u:[q.rage],l:[q.rage]}};const im=GIMG(q.ws);if(!im.complete||!im.naturalWidth)return false;
 const mv=u===D.lead?pMoving():(u.ax!=null&&(now-(u.at||0))/STEP>=0&&(now-(u.at||0))/STEP<1);
 if(mv)u.wEnd=now+120;const walking=mv||(u.wEnd&&now<u.wEnd);
 const f=u.face==null?2:u.face,dir=f===0?'u':f===2?'d':'l',fw=walking&&dir==='d'&&q.wf.i&&!q.fwk,L=fw?q.wf.i:(q.wf[dir]||q.wf.d);let flip=(f===1)!==!!(q.lf&&dir==='l');
 const AF=q.wf.a,ae=AF&&u.atkAt?now-u.atkAt:-1;let fr;if(u.poseFr!=null&&u.poseAt&&now-u.poseAt<200){fr=u.poseFr;flip=false}else if(ae>=0&&ae<AF.length*ATKF){fr=AF[Math.floor(ae/ATKF)];flip=!!u.atkL}else fr=walking?L[Math.floor(now/(fw?160:L.length>=5?115:dir==='l'?110:150))%L.length]:(q.wf.i&&dir==='d'?q.wf.i[Math.floor(now/240)%q.wf.i.length]:L[0]);
 const S=q.S||72,w=(u.type==='lord'?66:u.boss?50:u.side==='e'?32:30)*(D&&D.mart?1.6:1),h=w,dx=vx*T+16-w/2,dy=vy*T+T+1-h,bob=walking&&L.length<5&&Math.floor(now/110)%2?1:0;
 x.save();x.imageSmoothingEnabled=true;if(fw&&!(ae>=0&&ae<AF.length*ATKF)){const ph=now/150,cx=dx+w/2,cy=dy+h;x.translate(cx,cy-Math.abs(Math.sin(ph))*h*.06);x.rotate(Math.sin(ph)*.07);x.translate(-cx,-cy)}if(flip){x.translate(dx+w,0);x.scale(-1,1);x.drawImage(im,fr*S,0,S,S,0,dy-bob,w,h)}else x.drawImage(im,fr*S,0,S,S,dx,dy-bob,w,h);x.restore();return true}
/* ===== 뮤디 궁극기: 별하늘 세계수의 노래 ===== */
function harpMake(u,gal){const seg=[],rnd=Math.random;
 const br=(x,y,a,l,d,t)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;
  const n=3;let px=x,py=y;for(let i=1;i<=n;i++){const k=i/n,jx=i<n?(rnd()-.5)*l*.22:0,jy=i<n?(rnd()-.5)*l*.22:0,qx=x+(x2-x)*k+jx,qy=y+(y2-y)*k+jy;seg.push({x1:px,y1:py,x2:qx,y2:qy,t:t+(i-1)*l*1400/n,w:Math.max(.6,d*.9)});px=qx;py=qy}
  if(d<=0)return;const t2=t+l*1400,m=d>2?3:2;for(let i=0;i<m;i++)br(x2,y2,a+(rnd()-.5)*1.3+(i-(m-1)/2)*.55,l*(.62+rnd()*.15),d-1,t2)};
 br(0,0,-Math.PI/2,.24,5,60);
 for(const s_ of [-1,1])for(let j=0;j<2;j++)br(s_*.03,.02,(s_<0?Math.PI:0)+(rnd()-.5)*.5+s_*(.15+j*.25),.14,3,120+j*80);
 const stars=Array.from({length:140},()=>({x:rnd(),y:rnd(),r:rnd()*1.6+.4,p:rnd()*6,b:rnd()<.12}));
 const notes=Array.from({length:10},(_,i)=>({x:(rnd()-.5)*.7,d:400+i*120+rnd()*200,c:['♪','♫','♬'][i%3]}));
 return{gal,at:performance.now(),uid:u.id,seg,stars:gal?stars.concat(Array.from({length:120},()=>({x:rnd(),y:rnd(),r:rnd()*1.4+.3,p:rnd()*6,b:rnd()<.08}))):stars,notes,top:-.24}}
function harpFx(x,cv){if(!D||!D.hfx)return;const f=D.hfx,now=performance.now(),e=now-f.at,DUR=(()=>{const z=D.units.find(q=>q.id===f.uid);return z&&CIRC[z.m&&z.m.uq]?3600:2600})();if(e>DUR){D.hfx=null;return}
 const u=D.units.find(z=>z.id===f.uid);if(!u)return;if(CIRC[u.m&&u.m.uq]){circOnly(x,u,e,DUR);return}
 const W=cv.width,H=cv.height,S=Math.min(W,H)*1.15,p={x:W/2,y:H*.86},fade=e<250?e/250:e>DUR-500?(DUR-e)/500:1;
 x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=fade;
 const bg=x.createRadialGradient(p.x,p.y-S*.2,S*.05,p.x,p.y-S*.2,S*.9);bg.addColorStop(0,f.gal?'rgba(150,60,170,.85)':'rgba(60,40,150,.82)');bg.addColorStop(.5,f.gal?'rgba(40,14,80,.92)':'rgba(18,16,70,.9)');bg.addColorStop(1,'rgba(4,4,20,.95)');x.fillStyle=bg;x.fillRect(0,0,W,H);

 x.globalCompositeOperation='lighter';
 for(const s_ of f.stars){const tw=.5+.5*Math.sin(now/240+s_.p);x.globalAlpha=fade*tw*(s_.b?1:.7);x.fillStyle=s_.b?'#fff':'#bcd0ff';const sx=s_.x*W,sy=s_.y*H;if(s_.b){x.fillRect(sx-s_.r*3,sy-.5,s_.r*6,1);x.fillRect(sx-.5,sy-s_.r*3,1,s_.r*6)}x.fillRect(sx-s_.r/2,sy-s_.r/2,s_.r,s_.r)}
 if(f.gal){x.save();x.translate(W/2,H*.35);x.rotate(-.35);const mw=x.createLinearGradient(0,-H*.12,0,H*.12);mw.addColorStop(0,'rgba(255,200,255,0)');mw.addColorStop(.5,`rgba(255,220,250,${.35*fade})`);mw.addColorStop(1,'rgba(255,200,255,0)');x.fillStyle=mw;x.fillRect(-W,-H*.12,W*2,H*.24);x.restore()}
 const grow=e;for(const g of f.seg){const k=Math.max(0,Math.min(1,(grow-g.t)/90));if(k<=0)continue;const ax=p.x+g.x1*S,ay=p.y+g.y1*S,bx=ax+(g.x2-g.x1)*S*k,by=ay+(g.y2-g.y1)*S*k,fl=.75+.25*Math.sin(now/70+g.t);
  x.globalAlpha=fade*.55*fl;x.strokeStyle=f.gal?(g.t%3<1?'#ffb0f0':'#ffd870'):'#5a7cff';x.lineWidth=g.w*4;x.lineCap='round';x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();
  x.globalAlpha=fade*fl;x.strokeStyle='#e8f0ff';x.lineWidth=g.w*1.2;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke()}
 for(let i=0;i<f.seg.length;i+=5){const g=f.seg[i];if(grow<g.t+90)continue;const sx=p.x+g.x2*S,sy=p.y+g.y2*S,tw=.5+.5*Math.sin(now/150+i);x.globalAlpha=fade*tw;x.fillStyle='#fff';const r=2+tw*3;x.fillRect(sx-r*2,sy-.6,r*4,1.2);x.fillRect(sx-.6,sy-r*2,1.2,r*4);x.fillStyle='#ffd0ff';x.beginPath();x.arc(sx,sy,r*.6,0,7);x.fill()}
 x.font=`bold ${Math.round(S*.035)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.textAlign='center';for(const n of f.notes){const t=(e-n.d)/1400;if(t<0||t>1)continue;x.globalAlpha=fade*(1-t)*.9;x.fillStyle='#ffd8ff';x.fillText(n.c,p.x+n.x*S+Math.sin(t*6)*S*.02,p.y+f.top*S-t*S*.3)}
 x.globalCompositeOperation='source-over';
 const ap=Math.max(0,Math.min(1,(e-500)/400));if(ap>0){const cx_=p.x,cy_=p.y+f.top*S+Math.sin(now/300)*S*.006,sz=S*.2*(.85+.15*ap);
  const dI=(k,cx,by,w,a,add,ay=1)=>{const im=UFXI(k);if(!im.complete||!im.naturalWidth||a<=0)return;const h=w*im.naturalHeight/im.naturalWidth;x.save();x.globalAlpha=Math.min(1,a);if(add)x.globalCompositeOperation='lighter';x.imageSmoothingEnabled=true;x.drawImage(im,cx-w/2,by-h*ay,w,h);x.restore()};
  // 나무 밑동 빛기둥
  dI('md_pillar',p.x,p.y+S*.05,S*.42,fade*Math.min(1,e/500)*.9,1);
  // 날개 (뒤)
  const wf=1+.03*Math.sin(now/260);dI('md_wing',cx_,cy_-sz*.15,sz*2.4*wf,fade*ap*.85,1,.85);
  // 높은음자리표 고리 (발밑)
  dI('md_ring',cx_,cy_+sz*.42,sz*1.9,fade*ap*.9,1);
  // 연주 포즈
  {const k=['md_p0','md_p1','md_p2','md_p1'][Math.floor(now/180)%4];x.save();x.shadowColor='#c8b8ff';x.shadowBlur=20;dI(k,cx_,cy_+sz*.15,sz*1.05,fade*ap,0);x.restore()}
  // 음표 리본 (좌우로 흐름)
  for(let i=0;i<3;i++){const t=((e/2200)+i/3)%1,side=i%2?1:-1;dI('md_ribbon',cx_+side*S*(.12+t*.18),cy_-sz*(.2+t*.9),sz*(.9+t*.3),fade*ap*Math.sin(t*Math.PI)*.85,1,.5)}
  x.globalAlpha=fade*ap;
  x.font=`bold ${Math.round(S*.04)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.lineWidth=4;x.strokeStyle='#1a1050';const tt=f.gal?'은하수 세계수의 노래':'별하늘 세계수의 노래';x.strokeText(tt,W/2,H*.1);x.fillStyle='#f0e8ff';x.fillText(tt,W/2,H*.1)}
 x.restore()}
function harpPerch(x,u,T){const [vx,vy]=vpos(u),cx=vx*T+16,by=vy*T+T,n=performance.now();
 x.save();x.globalCompositeOperation='lighter';const fl=.7+.3*Math.sin(n/90);
 const L=[[0,0,0,-15],[0,-8,-7,-14],[0,-8,7,-15],[0,-12,-4,-19],[0,-12,5,-19],[-2,0,-10,3],[2,0,11,2]];
 for(const [a,b,c,d] of L){x.globalAlpha=.5*fl;x.strokeStyle='#6a8cff';x.lineWidth=3;x.beginPath();x.moveTo(cx+a,by+b-2);x.lineTo(cx+c,by+d-2);x.stroke();x.globalAlpha=fl;x.strokeStyle='#eef4ff';x.lineWidth=1;x.beginPath();x.moveTo(cx+a,by+b-2);x.lineTo(cx+c,by+d-2);x.stroke()}
 for(let i=0;i<3;i++){const t=((n/1600+i/3)%1);x.globalAlpha=1-t;x.fillStyle='#ffd8ff';x.font='9px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';x.fillText('♪',cx+10*Math.sin(i*2+t*4),by-24-t*20)}
 x.restore()}
/* ===== 휴대용티슈 궁극기: 제네시스 ===== */
function genMake(u,ts,big){const rnd=Math.random,P=ts.map(t=>({x:t.x,y:t.y,main:1}));
 for(let i=0;i<(big?18:8);i++){const a=rnd()*6.28,r=1.5+rnd()*3.5;P.push({x:u.x+Math.cos(a)*r,y:u.y+Math.sin(a)*r*.8,main:0})}
 P.forEach((p,i)=>p.d=300+i*(big?45:70)+rnd()*120);
 return{big,at:performance.now(),uid:u.id,P,fe:Array.from({length:40},()=>({a:rnd()*6.28,s:.3+rnd()*.7,p:rnd()}))}}
// 휴대용티슈 궁극기 바닥 마법진 (시트 12칸: 0~4 생성, 5~7 별빛 폭발, 8~9 흩어짐, 10 유지)
function holyCircle(x,M,u,e,fade,big){const im=GIMG('assets/fx/holy_circle.png');if(!im.complete||!im.naturalWidth)return;const T=32,[vx,vy]=vpos(u),cx=vx*T+16,cy=vy*T+22,D_=T*(big?9:7);
 const fr=(n,w,h,a,rot,lighter)=>{x.save();x.translate(cx,cy);x.scale(1,h/w);if(rot)x.rotate(rot);x.globalAlpha=a*.7;x.globalCompositeOperation='multiply';x.drawImage(im,n*256,0,256,256,-w/2,-w/2,w,w);x.globalAlpha=a;x.globalCompositeOperation='source-over';x.drawImage(im,n*256,0,256,256,-w/2,-w/2,w,w);if(lighter){x.globalCompositeOperation='lighter';x.globalAlpha=a*.5;x.drawImage(im,n*256,0,256,256,-w/2,-w/2,w,w)}x.restore()};
 x.save();x.setTransform(M);const rot=e/4000;
 if(e<500)fr(Math.min(4,Math.floor(e/100)),D_*(.4+.6*Math.min(1,e/400)),D_*.55*(.4+.6*Math.min(1,e/400)),fade,rot,1);
 else if(e<2000)fr(Math.sin(e/160)>0?10:3,D_,D_*.55,fade,rot,1);
 else fr(e<2250?8:9,D_*1.1,D_*.6,fade*Math.max(0,1-(e-2000)/500),0,1);
 // 별빛 폭발: 시전자 위로 곧게 선 큰 별
 if(e>=380&&e<1000){const k=(e-380)/620,n=5+Math.min(2,Math.floor(k*3));const w=D_*(.5+.4*k);x.save();x.translate(cx,cy-T*1.2);x.globalAlpha=fade*(1-Math.max(0,k-.6)/.4);x.drawImage(im,n*256,0,256,256,-w/2,-w/2,w,w);x.globalCompositeOperation='lighter';x.globalAlpha*=.6;x.drawImage(im,n*256,0,256,256,-w/2,-w/2,w,w);x.restore()}
 x.restore()}
function genFx(x,cv){if(!D||!D.gfx)return;const f=D.gfx,now=performance.now(),e=now-f.at,DUR=(()=>{const z=D.units.find(q=>q.id===f.uid);return z&&CIRC[z.m&&z.m.uq]?3600:2500})();if(e>DUR){D.gfx=null;return}
 const u=D.units.find(z=>z.id===f.uid),M=x.getTransform(),W=cv.width,H=cv.height,sc=M.a,fade=e<200?e/200:e>DUR-450?(DUR-e)/450:1;
 if(u&&CIRC[u.m&&u.m.uq]){circOnly(x,u,e,DUR);return}
 const scr=(wx,wy)=>M.transformPoint(new DOMPoint(wx*32+16,wy*32+24));
 x.save();x.setTransform(1,0,0,1,0,0);
 // 화면 전체 성광
 x.globalAlpha=fade*.42;x.fillStyle='#fff4d8';x.fillRect(0,0,W,H);
 if(e<180){x.globalAlpha=(1-e/180)*.9;x.fillStyle='#fff';x.fillRect(0,0,W,H)}
 x.globalCompositeOperation='lighter';
 // 날개 달린 시전자
 if(u){const c=scr(...vpos(u)),wa=Math.min(1,e/450);x.globalAlpha=fade*.8;
  for(const s_ of [-1,1])for(let i=0;i<9;i++){const ang=(s_<0?Math.PI:0)+s_*(-.95+i*.2)*wa,L=(70+i*9)*sc*.5*wa;x.save();x.translate(c.x,c.y-10*sc);x.rotate(ang);const g=x.createLinearGradient(0,0,L,0);g.addColorStop(0,'rgba(255,240,190,.9)');g.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=g;x.beginPath();x.ellipse(L/2,0,L/2,6*sc*.5,0,0,7);x.fill();x.restore()}
  const hg=x.createRadialGradient(c.x,c.y-10*sc,0,c.x,c.y-10*sc,40*sc);hg.addColorStop(0,'rgba(255,230,150,.95)');hg.addColorStop(1,'rgba(255,180,80,0)');x.globalAlpha=fade;x.fillStyle=hg;x.beginPath();x.arc(c.x,c.y-10*sc,40*sc,0,7);x.fill();
  for(const q of f.fe){const t=((e/1600)+q.p)%1,r=(20+t*90)*sc;x.globalAlpha=fade*(1-t)*.8;x.fillStyle='#fff8e0';x.save();x.translate(c.x+Math.cos(q.a)*r,c.y-10*sc+Math.sin(q.a)*r*.6+t*20*sc);x.rotate(q.a+t*3);x.beginPath();x.ellipse(0,0,3*sc*q.s,1.2*sc*q.s,0,0,7);x.fill();x.restore()}}
 // 빛의 기둥
 for(const p of f.P){const t=e-p.d;if(t<0)continue;const g=scr(p.x,p.y),bw=(p.main?15:10)*sc*(f.big?1.35:1),drop=Math.min(1,t/140),life=Math.max(0,1-Math.max(0,t-900)/500),tip=g.y-(1-drop)*H;
  if(life<=0)continue;x.globalAlpha=fade*life;
  const lg=x.createLinearGradient(g.x-bw,0,g.x+bw,0);lg.addColorStop(0,'rgba(255,160,40,0)');lg.addColorStop(.3,'rgba(255,200,90,.75)');lg.addColorStop(.5,'rgba(255,255,235,1)');lg.addColorStop(.7,'rgba(255,200,90,.75)');lg.addColorStop(1,'rgba(255,160,40,0)');
  x.fillStyle=lg;x.fillRect(g.x-bw,-10,bw*2,tip+10);
  x.globalAlpha=fade*life*.9;x.fillStyle='#ff9a2a';x.beginPath();x.ellipse(g.x,-4,bw*.9,bw*.6,0,0,7);x.fill();
  if(drop>=1){const k=Math.min(1,(t-140)/400),R=(18+k*14)*sc*(p.main?1:.75);x.globalAlpha=fade*life*(1-k*.4);x.strokeStyle='#ffd27a';x.lineWidth=2*sc*.6;x.beginPath();x.ellipse(g.x,g.y,R,R*.45,0,0,7);x.stroke();x.beginPath();x.ellipse(g.x,g.y,R*.7,R*.32,0,0,7);x.stroke();
   for(let r=0;r<6;r++){const a=r/6*6.28+t/300;x.beginPath();x.moveTo(g.x+Math.cos(a)*R*.7,g.y+Math.sin(a)*R*.32);x.lineTo(g.x+Math.cos(a)*R,g.y+Math.sin(a)*R*.45);x.stroke()}
   const ig=x.createRadialGradient(g.x,g.y,0,g.x,g.y,R*1.2);ig.addColorStop(0,'rgba(255,250,220,.9)');ig.addColorStop(1,'rgba(255,170,60,0)');x.fillStyle=ig;x.beginPath();x.arc(g.x,g.y,R*1.2,0,7);x.fill()}}
 x.globalCompositeOperation='source-over';if(u)holyCircle(x,M,u,e,fade,f.big);x.setTransform(1,0,0,1,0,0);
 if(e>250){const k=Math.min(1,(e-250)/300);x.globalAlpha=fade*k;x.font=`900 ${Math.round(Math.min(W,H)*.075)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.textAlign='center';x.lineWidth=6;x.strokeStyle='#a04a00';const tx=W/2,ty=H*.14;x.strokeText(f.big?'제네시스 · 종언':'제네시스',tx,ty);const tg=x.createLinearGradient(0,ty-40,0,ty);tg.addColorStop(0,'#fff6c0');tg.addColorStop(1,'#ffb020');x.fillStyle=tg;x.fillText(f.big?'제네시스 · 종언':'제네시스',tx,ty)}
 x.restore()}
/* ===== 보스전 개편: 등장 연출 · 보스 체력바 · 그로기 · 페이즈 · 구역별 패턴 · 등급 보상 ===== */
const BZONE=f=>D&&D.raid?'raid':D&&DT()?DT().bz:D&&D.mart?'mart':D&&D.novice?'novice':f<=5?'forest':f<=10?'cave':'abyss';
const BINFO={forest:{t:'푸른 숲의 주인',c:'#7dea8a',min:['bunA'],pats:['slam','charge','thorn']},
 cave:{t:'이끼 동굴의 문지기',c:'#9ab0c8',min:['skel','skel'],pats:['slam','rock','guard']},
 abyss:{t:'끝없는 어둠의 파수꾼',c:'#c8a8ff',min:['dmage','skel'],pats:['slam','curse','rock']},
 castle:{t:'궁성의 발레 듀오',c:'#ffb0e0',min:['sheart','sspade'],pats:['slam','charge','curse','charge']},  fox:{t:'여우신의 숲의 주인',c:'#ffb8e8',min:['grim','fairy'],pats:['slam','charge','curse','charge']},  ice:{t:'얼음 궁전의 마녀',c:'#b8d0ff',min:['icrys','iwisp'],pats:['slam','charge','curse','charge']},  book:{t:'동화 속 왕좌의 주인',c:'#ffe9a8',min:['soldier','fairy'],pats:['slam','charge','curse','slam']},  cafe:{t:'디저트카페의 파티시에',c:'#ffb0d8',min:['cupcake','macaron'],pats:['slam','charge','rock','slam']},  mart:{t:'마트 서핑 챔피언',c:'#ff9ad0',min:['mcart','mbag'],pats:['headbutt','charge','wave','headbutt']},
 novice:{t:'견습 숲길의 골목대장',c:'#8ae88a',min:['slime','slime'],pats:['slam','thorn']},
 raid:{t:'주간 레이드 · 심연의 왕좌',c:'#d08aff',min:[],pats:['slam','curse','rock','charge']}};
const BTITLE={mart:'마트의 지배자',novice:'견습 모험가',raid:'심연을 넘어선 자',forest:'숲의 정복자',cave:'동굴의 정복자',abyss:'심연을 걷는 자'};
function bInit(u){if(u.bz)return;u.bz=BZONE(D.floor);u.brkMax=100;u.brk=100;u.down=0;u.phase=1;u.guard=0;u.pcd=0;u.pi=0}
const bossNow=()=>D&&D.units.find(u=>u.boss&&u.on&&u.hp>0&&u.intro);
// 매 턴 끝: 등장 체크 · 장판 · 저주 · 페이즈
function bossTick(){if(!D)return;
 for(const u of D.units)if(u.boss&&u.on&&u.hp>0&&u.aware&&!u.intro){bInit(u);u.intro=1;if(u.type==='treant')u.lastW=D.turn-4;if(u.big)u.landAt=performance.now()+2300;D.bfx={at:performance.now(),uid:u.id};D.bst={t0:D.turn,falls:0};if(u.type==='joker'||u.type==='pboss'){D.busy=true;D.dlgLock=true;const W0=D,L=u.type==='joker'?[{n:'조커',f:'assets/castle/jk_face.webp?v=1',t:'어서 와~ 여왕님의 성에 온 걸 환영해!'},{n:'조커',f:'assets/castle/jk_face.webp?v=1',t:'카드를 뽑아 봐. 어느 쪽이든… 꽝이지만! 히히!'}]:[{n:'알파',f:'assets/castle/alpha_face.webp?v=1',t:'우리 듀오의 무대에 난입하다니… 용서 못 해!'},{n:'베타',f:'assets/castle/beta_face.webp?v=1',t:'관객은 객석에 앉아 있어야지. 우리가 앉혀 주마!'}];setTimeout(()=>{if(D!==W0)return;dlgShow(L).then(()=>{if(D===W0){D.busy=false;D.dlgLock=false;hud()}})},2500)}if(u.type==='bboss'){D.busy=true;D.dlgLock=true;const W0=D;setTimeout(()=>{if(D!==W0)return;dlgShow([{n:'알폰소',f:'assets/book/bboss_face.png?v=2',t:'이 이야기의 결말은 이미 정해져 있다.'},{n:'알폰소',f:'assets/book/bboss_face.png?v=2',t:'침입자는… 마지막 페이지에서 사라지는 법이지.'}]).then(()=>{if(D===W0){D.busy=false;D.dlgLock=false;hud()}})},2500)}if(u.type==='cboss'){D.busy=true;D.dlgLock=true;const W0=D;setTimeout(()=>{if(D!==W0)return;dlgShow([{n:'슈가',f:'assets/cafe/cboss_face.png?v=2',t:'어머, 손님이네? 마침 새 케이크 재료가 필요했는데♪'},{n:'슈가',f:'assets/cafe/cboss_face.png?v=2',t:'오늘의 디저트는… 너희들이야!'}]).then(()=>{if(D===W0){D.busy=false;D.dlgLock=false;hud()}})},2500)}if(u.type==='octo'){D.busy=true;D.dlgLock=true;const W0=D;setTimeout(()=>{if(D!==W0)return;dlgShow([{n:'문어',f:'assets/mart/octo_face.png?v=2',t:'님아 저 대머리라고 문어 생각함?'},{n:'문어',f:'assets/mart/octo_face.png?v=2',t:'그거 대머리 혐오임'}]).then(()=>{if(D===W0){D.busy=false;D.dlgLock=false;hud()}})},2500)}SFX.play('roar');setTimeout(()=>tut('boss'),2300);dlog(`${u.name} — ${(typeof BMIDT!=='undefined'&&BMIDT[u.type])||BINFO[u.bz].t}이(가) 모습을 드러냈어요!`,'red')}
 // 장판
 if(D.hz&&D.hz.length){for(const z of D.hz){const a=onMap('a').find(a=>a.x===z.x&&a.y===z.y&&a.hp>0);if(a){if(z.k==='thorn'){a.st.slow=Math.max(a.st.slow||0,2);withB(a,0,0,2,()=>{log(`${a.name}이(가) 가시덩굴에 찔렸어요`);a.hp=Math.max(1,a.hp-Math.round(a.maxhp*.04))})}else if(z.k==='pit'){withB(a,0,0,2,()=>{log(`${a.name}이(가) 무너지는 바닥에 휩쓸렸어요`);a.hp=Math.max(1,a.hp-Math.round(a.maxhp*.07))});dpop(a.id,'-'+Math.round(a.maxhp*.07),'dmg')}}z.t--}D.hz=D.hz.filter(z=>z.t>0)}
 // 저주 표식
 if(D.curse){const c=D.curse,a=D.units.find(u=>u.id===c.uid&&u.on&&u.hp>0),b=D.units.find(u=>u.id===c.b&&u.on&&u.hp>0);c.t--;
  if(!a||!b){D.curse=null}else if(c.t<=0){D.curse=null;const tl=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)tl.push([a.x+i,a.y+j]);let n=0;withB(b,9,0,2,()=>{log(`저주가 폭발해요!`);for(const z of onMap('a'))if(cheb(z,a)<=1){hit(b,z,1.1);n++}});dflash(tl,'#b06aff');SFX.play('boom');D.shake={at:performance.now(),amp:6};if(n<=1)dlog('잘 떨어져 있었어요! 피해가 한 명에게만 들어갔어요','ok')}else dpop(a.id,`저주 ${c.t}`,'crit')}
 const b=bossNow();if(b){if(b.guard>0)b.guard--;if(b.bz==='raid')return raidTick(b);
  // 페이즈 전환
  const r=b.act?1:b.hp/b.maxhp;/* 막(幕) 보스는 17c의 막 규칙이 대신 처리 */
  if(b.phase===1&&r<=.7&&b.type==='octo'){b.phase=2;b.atk=Math.round(b.atk*1.1);phaseFx(b,'2페이즈 · 파도타기');if(D.warn&&D.warn.u===b.id)D.warn=null;waveStart(b);b.lastW=D.turn}
  else if(b.phase===1&&r<=.7){b.phase=2;b.atk=Math.round(b.atk*1.1);phaseFx(b,'2페이즈 · 부하 소환');const mt=BINFO[b.bz].min;let k=0;for(const t of mt){const q=freeNear(b.x+(k?2:-2),b.y,3);if(!q)continue;const f=mkFoe(t,q[0],q[1],false);place(f,q[0],q[1]);f.aware=true;D.units.push(f);k++}dlog(`${b.name}이(가) 부하를 불러냈어요!`,'red')}
  else if(b.phase===2&&r<=.35){b.phase=3;b.atk=Math.round(b.atk*1.15);phaseFx(b,'3페이즈 · 무너지는 전장');if(b.bz==='novice'){let k=0;for(const dx of [-2,3]){const q=freeNear(b.x+dx,b.y+1,3);if(!q)continue;const f=mkFoe('slime',q[0],q[1],false);place(f,q[0],q[1]);f.aware=true;D.units.push(f);k++}if(k)dlog(`${b.name}이(가) 분노하며 슬라임을 뱉어냈어요!`,'red')}D.hz=(D.hz||[]).filter(z=>z.k!=='pit');for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){const d=Math.max(Math.abs(i),Math.abs(j));if((d===4||d===5)&&dWalk(b.x+i,b.y+j)&&Math.random()<.75)D.hz.push({x:b.x+i,y:b.y+j,k:'pit',t:99})}dlog(`전장 가장자리가 무너져요! 붉게 갈라진 바닥에 서 있으면 매 턴 피해를 받아요`,'red')}}
}
function phaseFx(b,txt){D.pfx={at:performance.now(),txt,c:BINFO[b.bz].c};SFX.play('roar');D.shake={at:performance.now(),amp:8};dpop(b.id,'포효','crit')}
// 피해 보정 (hit 안에서 호출): 그로기 1.5배, 방어 태세 정면 75% 감소
function bossDmg(u,t,v,cr){if(!t.boss||!t.bz||u.side!=='a')return v;if(t.inv){dpop(t.id,'무적','skill');return 0}
 let front=false;if(t.guard>0){const [fx,fy]=D4[t.face]||[0,1];front=(u.x-t.x)*fx+(u.y-t.y)*fy>0}
 if(t.down>0)v*=1.5;else if(front)v*=.25;
 if(!t.down){const g=(D.skillHit?25:(cr?12:8))*(t.guard>0&&!front?2:1)*(t.guard>0&&front?.3:1);t.brk=Math.max(0,t.brk-g);
  if(t.brk<=0){t.down=2;t.guard=0;if(D.warn&&D.warn.u===t.id&&['hit','groggy','taunt'].includes(bStop(D.warn))){D.warn=null;t.lastW=D.turn;dlog(`그로기로 ${t.name}의 기술이 취소됐어요!`,'gold')}dpop(t.id,'그로기!','crit');tut('groggy');dlog(`${t.name}이(가) 무너졌어요! 2턴 동안 그로기 · 받는 피해 1.5배`,'gold');SFX.play('brk');D.shake={at:performance.now(),amp:6}}}
 // 저지: 경고 중에 3번 맞히면(궁극기는 한 방) 끊긴다
 if(D.warn&&D.warn.u===t.id&&bStop(D.warn)==='hit'){const nd=bNeed(D.warn);D.warn.hits=(D.warn.hits||0)+(D.skillHit?3:1);if(D.warn.hits>=nd){const W0=D.warn;D.warn=null;t.lastW=D.turn;dpop(t.id,'저지!','crit');dlog(`${t.name}의 기술을 끊었어요!`,'gold');try{bCut(t,W0)}catch(e){}}else dpop(t.id,`저지 ${D.warn.hits}/${nd}`,'skill')}
 return v}
// 보스 차례
function bossTurn(u){bInit(u);
 if(D.wave&&D.wave.u===u.id){waveStep(u);return true}
 if(D.warn&&D.warn.u===u.id&&D.warn.k==='headbutt'){if(D.warn.cd>1){D.warn.cd--;bCdLog(u);return true}bossResolve(u);return true}
 if(u.down>0){u.down--;dpop(u.id,'그로기','crit');dlog(`${u.name}은(는) 그로기 상태예요`);if(!u.down){u.brk=u.brkMax;dlog(`${u.name}이(가) 다시 일어났어요`,'bad')}return true}
 if(D.warn&&D.warn.u===u.id){if(D.warn.cd>1){D.warn.cd--;bCdLog(u);return true}bossResolve(u);return true}
 if(u.bz==='raid'&&raidTurn(u))return true;
 const cd=u.type==='octo'?10:u.phase>=3?4:u.phase===2?5:6;
 if(u.aware&&D.turn-(u.lastW||0)>=cd&&onMap('a').some(a=>cheb(a,u)<=6)){const P=BINFO[u.bz].pats,k=(u.type==='octo'&&u.phase===1)?'headbutt':P[u.pi++%P.length];u.lastW=D.turn;if(bossStart(u,k))return true}
 return false}
function bossStart(u,k){if(k==='wave'){waveStart(u);return true}const A=onMap('a').filter(a=>a.hp>0);if(!A.length)return false;const near=A.slice().sort((a,b)=>cheb(a,u)-cheb(b,u))[0];
 if(k==='headbutt'){const B=u.big||1,ax=near.x-(u.x+(B-1)/2),ay=near.y-(u.y+(B-1)/2);const dirs=[[1,0],[-1,0],[0,1],[0,-1]].sort((p,q)=>(q[0]*ax+q[1]*ay)-(p[0]*ax+p[1]*ay));let ex=0,ey=0,t=[];
  for(const [dx,dy] of dirs){const tt=[];for(let i=0;i<B;i++){const X=dx>0?u.x+B:dx<0?u.x-1:u.x+i,Y=dy>0?u.y+B:dy<0?u.y-1:u.y+i;if(dWalk(X,Y))tt.push([X,Y])}if(tt.length){ex=dx;ey=dy;t=tt;break}}
  if(!t.length)return false;u.face=D4.findIndex(o=>o[0]===ex&&o[1]===ey);D.warn={u:u.id,k,t,cd:3,dir:[ex,ey],noStop:1};SFX.play('warn');tut('warn');dlog(`${u.name}이(가) 고개를 숙이고 노려봐요! 3턴 뒤 앞쪽 붉은 칸으로 박치기 — 맞으면 3칸 밀려나고 기절해요`,'red');return true}
 if(k==='slam'){const t=[],r=u.phase>=2?3:2,e=u.big?u.big-1:0;for(let a=-r;a<=r+e;a++)for(let b=-r;b<=r+e;b++)if((u.big?man({x:u.x+a,y:u.y+b},u)<=r:(Math.abs(a)+Math.abs(b)<=r+1))&&dWalk(u.x+a,u.y+b))t.push([u.x+a,u.y+b]);D.warn={u:u.id,k,t};SFX.play('warn');tut('warn');dlog(`${u.name}이(가) 땅을 움켜쥐어요! 다음 차례에 붉은 칸이 무너져요 · 3번 때리면(궁극기는 한 방) 끊을 수 있어요`,'red');return true}
 if(k==='charge'){const dx=Math.sign(near.x-u.x),dy=Math.sign(near.y-u.y),[ex,ey]=Math.abs(near.x-u.x)>=Math.abs(near.y-u.y)?[dx||1,0]:[0,dy||1];const t=[];let x=u.x,y=u.y;for(let i=0;i<6;i++){x+=ex;y+=ey;if(!dWalk(x,y))break;t.push([x,y])}if(t.length<2)return bossStart(u,'slam');u.face=D4.findIndex(o=>o[0]===ex&&o[1]===ey);D.warn={u:u.id,k,t};SFX.play('warn');dlog(`${u.name}이(가) 뒷발을 구르며 노려봐요! 다음 차례에 붉은 줄로 돌진해요`,'red');return true}
 if(k==='rock'){const t=[],picks=A.slice(0,3);for(const a of picks){const ox=a.x+R(-1,1),oy=a.y+R(-1,1);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(dWalk(ox+i,oy+j)&&!t.some(([p,q])=>p===ox+i&&q===oy+j))t.push([ox+i,oy+j])}D.warn={u:u.id,k,t};SFX.play('warn');dlog(`천장이 흔들려요! 다음 차례에 붉은 칸으로 바위가 떨어져요`,'red');return true}
 if(k==='thorn'){const tg=A.slice().sort(()=>Math.random()-.5).slice(0,2);D.hz=D.hz||[];for(const a of tg)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(dWalk(a.x+i,a.y+j))D.hz.push({x:a.x+i,y:a.y+j,k:'thorn',t:4});withB(u,9,0,2,()=>log(`${u.name}: 가시덩굴!`));SFX.play('slash');dlog('발밑에 가시덩굴이 돋았어요! 초록 칸에 서 있으면 매 턴 피해 + 둔화','red');return true}
 if(k==='guard'){u.guard=3;u.face=D4.findIndex(o=>o[0]===Math.sign(near.x-u.x)&&o[1]===0)>=0&&near.x!==u.x?D4.findIndex(o=>o[0]===Math.sign(near.x-u.x)&&o[1]===0):D4.findIndex(o=>o[0]===0&&o[1]===Math.sign(near.y-u.y||1));SFX.play('shield');dpop(u.id,'방어 태세','skill');tut('guard');dlog(`${u.name}이(가) ${DNAME[u.face]}을 향해 방패를 세웠어요! 정면 공격은 거의 막혀요 · 옆이나 뒤로 돌아가 때리세요`,'red');return true}
 if(k==='curse'){const a=A[Math.floor(Math.random()*A.length)];D.curse={uid:a.id,b:u.id,t:3};SFX.play('warn');dpop(a.id,'저주 3','crit');tut('curse');dlog(`${a.name}에게 저주 표식! 3턴 뒤 주변 1칸이 폭발해요 · 다른 동료는 떨어지세요`,'red');return true}
 return false}

