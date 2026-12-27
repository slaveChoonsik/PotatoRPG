/* ===== 확장 ⑤ 스킬을 쓰게 만드는 장치: 적 특성 · 범위 미리보기 · 손맛 ===== */
const TRAIT={armor:{n:'단단한 적',d:'평타 피해가 절반만 들어가요. 스킬은 그대로 들어가요',c:'#c8d0dc'},ranged:{n:'원거리 적',d:'직선 4칸 안에서 쏴요. 원거리 스킬로 먼저 잡으세요',c:'#ffb85a'},swarm:{n:'무리 짓는 적',d:'약하지만 여럿이 뭉쳐 다녀요. 광역 스킬 한 방이 좋아요',c:'#c8a8ff'}};
const ETRAIT={bunC:'armor',bunS:'ranged',bat:'swarm',slime:'swarm',goblin:'ranged',skel:'armor',orc:'armor'};
function foeTrait(o){if(!o.boss&&ETRAIT[o.type]){o.tr=ETRAIT[o.type];if(o.tr==='swarm'){o.maxhp=o.hp=Math.round(o.hp*.55);o.atk=Math.round(o.atk*.8)}}return o}
function clearLine(u,t){const dx=Math.sign(t.x-u.x),dy=Math.sign(t.y-u.y);let x=u.x+dx,y=u.y+dy;const tl=[];while(x!==t.x||y!==t.y){if(!dWalk(x,y)||occAt(x,y))return null;tl.push([x,y]);x+=dx;y+=dy}tl.push([t.x,t.y]);return tl}
function rangedShot(u,t){if(u.tr!=='ranged'||!u.aware||man(u,t)<2||man(u,t)>4||!aligned4(u,t))return false;const tl=clearLine(u,t);if(!tl)return false;
 faceTo(u,t);lunge(u,u.face);{const [a1,b1]=C32(u),[a2,b2]=C32(t);fxAdd({t:'proj',x0:a1,y0:b1,x1:a2,y1:b2,shape:'arrow',c:'#ffb85a',c2:'#a87848',dur:150})}SFX.play('arrow');withB(u,5,0,2,()=>{log(`${u.name}의 원거리 공격 → ${t.name}`);hit(u,t,.75)});dflash(tl,'#ffb85a');return true}
function traitHint(){if(!D)return;S.trSeen=S.trSeen||{};for(const e of onMap('e'))if(e.tr&&!S.trSeen[e.tr]&&D.seen.has(e.x+','+e.y)&&cheb(e,D.lead)<=6){S.trSeen[e.tr]=1;const T_=TRAIT[e.tr];dlog(`💡 ${T_.n}: ${T_.d}`,'gold');toast(`${T_.n} — ${T_.d}`)}}
/* 범위 미리보기 */
function skTiles(L,k,p){const s=SK[k];if(p.t&&s.tg==='e'){if(SKRANGED.has(k)){const tl=[];const [dx,dy]=D4[L.face]||D4[2];let x=L.x,y=L.y;for(let i=0;i<5;i++){x+=dx;y+=dy;if(!dWalk(x,y))break;tl.push([x,y]);if(x===p.t.x&&y===p.t.y)break}return tl}return[[p.t.x,p.t.y]]}
 const R=p.er||p.ar||1,out=[];for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++)if(dWalk(L.x+a,L.y+b))out.push([L.x+a,L.y+b]);return out}
function setPv(i,from){if(!D||!D.lead)return;const L=D.lead,k=L.skills[i];if(!k)return;const p=plan(L,k),s=SK[k];
 D.pv={i,k,from,at:performance.now(),err:p.err,tiles:p.err?[]:skTiles(L,k,p),col:s.k==='heal'?'125,234,138':s.k==='buff'?'255,216,106':'255,140,80'};draw();pvBar()}
function clearPv(){if(D&&D.pv){D.pv=null;pvBar()}}
function pvBar(){let el=$('#pvb');const pv=D&&D.pv;if(!pv){if(el)el.remove();return}const h=$('#hud');if(!h)return;if(!el){el=document.createElement('div');el.id='pvb';el.className='tacb';h.appendChild(el)}
 el.innerHTML=pv.err?`<b>${SK[pv.k].n}</b> — 지금은 못 써요: ${esc(pv.err)}`:`<b>${SK[pv.k].n}</b> — ${pv.from==='key'?`${pv.i+1} 키를 한 번 더 누르면 사용`:'누르면 사용'} · 다른 행동을 하면 취소`}
function skKey(i){if(D&&D.pv&&D.pv.i===i&&D.pv.from==='key'&&!D.pv.err){D.pv=null;pvBar();return pSkill(i)}setPv(i,'key')}
function dBadges(x,T){if(!D)return;const now=performance.now();dyingDraw(x,T);
 const pv=D.pv;if(pv&&pv.tiles.length){const a=.28+.12*Math.sin(now/110);for(const [X,Y] of pv.tiles){x.fillStyle=`rgba(${pv.col},${a})`;x.fillRect(X*T+1,Y*T+1,T-2,T-2);x.strokeStyle=`rgba(${pv.col},.9)`;x.lineWidth=1.5;x.strokeRect(X*T+1.5,Y*T+1.5,T-3,T-3)}}
 for(const u of D.units){if(!u.on||u.side!=='e'||!u.tr||!D.seen.has(u.x+','+u.y))continue;const [vx,vy]=vpos(u),bx=vx*T+27,by=vy*T+3,c=TRAIT[u.tr].c;
  x.fillStyle='rgba(10,8,6,.85)';x.beginPath();x.arc(bx,by,6,0,7);x.fill();x.strokeStyle=c;x.lineWidth=1.5;x.stroke();x.fillStyle=c;x.strokeStyle=c;
  if(u.tr==='armor'){x.beginPath();x.moveTo(bx-3.5,by-3.5);x.lineTo(bx+3.5,by-3.5);x.lineTo(bx+3,by+1);x.lineTo(bx,by+4);x.lineTo(bx-3,by+1);x.closePath();x.fill()}
  else if(u.tr==='ranged'){x.lineWidth=1.5;x.beginPath();x.moveTo(bx-3.5,by+3.5);x.lineTo(bx+3,by-3);x.stroke();x.beginPath();x.moveTo(bx+3.5,by-3.5);x.lineTo(bx,by-3.5);x.lineTo(bx+3.5,by);x.closePath();x.fill()}
  else{for(const [a,b] of [[-2.5,1.5],[2.5,1.5],[0,-2.5]]){x.beginPath();x.arc(bx+a,by+b,1.6,0,7);x.fill()}}}
 fxDraw(x);
 if(D.hurtAt&&performance.now()-D.hurtAt<350){const k=(performance.now()-D.hurtAt)/350;x.save();x.setTransform(1,0,0,1,0,0);const W=x.canvas.width,H=x.canvas.height,g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'rgba(255,0,0,0)');g.addColorStop(1,`rgba(255,30,20,${.45*(1-k)})`);x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()}
 try{bBadge(x,T)}catch(e){}}
const skUseful=(L,k)=>{const s=SK[k];if(L.cd[k]>0||plan(L,k).err)return false;if(s.k==='atk')return true;if(s.k==='heal')return onMap('a').some(a=>a.hp/a.maxhp<.7)||(k==='revive'&&revivable().length>0);return onMap('e').some(e=>e.aware&&cheb(e,L)<=4)};
document.addEventListener('mouseover',e=>{const b=e.target.closest&&e.target.closest('[data-act="dsk"]');if(b&&SCREEN==='dungeon')setPv(+b.dataset.v,'mouse')});
document.addEventListener('mouseout',e=>{const b=e.target.closest&&e.target.closest('[data-act="dsk"]');if(b&&D&&D.pv&&D.pv.from==='mouse')clearPv()});

/* ===== 확장 ⑥ 모션 · 효과음 · 스킬 이펙트 ===== */
/* --- 효과음: Web Audio로 즉석 합성 (파일 없음) --- */
/* 2026-12-24 사용자 「효과음 소리가 크고 작고 제멋대로 → 통일」: 효과음마다 실제 크기(K-가중 100ms 최대 음량)를 재서 맞춘 배율.
   보통 효과음 −34, 버튼·발소리처럼 자주 나는 작은 소리 −41, 레벨업·대박 드랍·폭발 같은 큰 순간 −31 기준. 새 효과음을 만들면 한 줄 추가(없으면 1). */
const SFXN={ep0ping:2.4,ep0buzz:1.99,ep0sigh:3.09,ep0train:1.93,ep0tick:0.58,ep0alarm:1.27,ep0bonk:0.47,ep0love:1.37,step:1.46,hit:0.52,crit:0.6,critHurt:0.69,hurt:1.34,die:0.6,slash:0.52,arrow:0.87,magic:1.09,fire:1.12,ice:1.08,bolt:0.44,boom:0.9,genesis:0.9,pyre:0.75,roar:1.15,brk:0.43,harp:1.0,heal:1.1,buff:1.31,song:1.82,shield:0.92,shout:0.78,lvup:0.98,coin:1.05,warn:1.23,event:2.29,ui:2.02,pop:0.9,nu:0.94,nr:0.92,nd:0.95,nl:0.96,miss:1.22,drop3:1.48,drop4:1.6,drop5:0.83,door:1.14,portal:0.88,chest:0.88,eat:1.45,open:1.98,close:2.18,fanfare:1.29,stairs:2.05};
const SFX=(()=>{let ac=null,master=null,last={},nm=1;
 const on=()=>!(S&&S.opt&&S.opt.mute);
 function ctx(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.35;master.connect(ac.destination)}catch(e){return null}}if(ac.state==='suspended'&&!window.__sfxSleep)ac.resume();return ac}
 function tone(f,d,type='square',v=.3,slide=0,delay=0){const a=ctx();if(!a)return;const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);g.gain.setValueAtTime(v*nm*sfxV(),t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.start(t);o.stop(t+d+.02)}
 function noise(d,v=.3,hp=800,delay=0,lp=0){const a=ctx();if(!a)return;const t=a.currentTime+delay,n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=a.createGain();g.gain.value=v*nm*sfxV();s.connect(f);let last_=f;if(lp){const l=a.createBiquadFilter();l.type='lowpass';l.frequency.value=lp;f.connect(l);last_=l}last_.connect(g);g.connect(master);s.start(t)}
 const P={
  ep0ping:()=>{tone(1320,.07,'sine',.08,1,0);tone(1760,.1,'sine',.07,1,.09)},
  ep0buzz:()=>{tone(95,.1,'sawtooth',.09,1,0);tone(95,.1,'sawtooth',.09,1,.14);tone(1320,.07,'sine',.09,1,.3);tone(1760,.09,'sine',.08,1,.38)},
  ep0sigh:()=>{noise(.9,.08,300,0,1400);tone(330,.7,'sine',.03,.7,0)},
  ep0train:()=>{noise(1.2,.12,80,0,900);[0,.25,.5,.75].forEach(d=>tone(70,.12,'square',.06,1,d));tone(880,.5,'sine',.05,1,.1);tone(698,.6,'sine',.05,1,.45)},
  ep0tick:()=>{noise(.02,.22,3500);tone(2600,.015,'square',.04)},
  ep0alarm:()=>{[0,.1,.2].forEach(d=>tone(1760,.07,'square',.1,1,d));tone(85,.32,'sawtooth',.1,1,0)},
  ep0bonk:()=>{noise(.18,.45,150,0,2200);tone(260,.28,'square',.18,.35);tone(990,.35,'sine',.12,.45,.06);tone(1480,.25,'triangle',.06,.6,.12)},
  ep0love:()=>{[1568,1976,2349,2637,3136].forEach((f,i)=>tone(f,.5,'sine',.07,1,i*.09));tone(523,1.2,'triangle',.05,1,0);tone(659,1.2,'triangle',.04,1,.05)},
  step:()=>noise(.04,.06,2000),
  hit:()=>{noise(.08,.25,600);tone(140,.08,'square',.12,.5)},
  crit:()=>{noise(.025,.22,3500);tone(170,.22,'sine',.26,.22);tone(340,.09,'square',.08,.3);noise(.16,.2,140,0,2400);tone(1320,.32,'triangle',.035,.97,.025);tone(1975,.22,'sine',.025,.99,.035);noise(.3,.06,50,.06,450)},
  critHurt:()=>{noise(.03,.2,2500);tone(130,.26,'sine',.22,.3);noise(.18,.16,120,0,1600);tone(95,.2,'sawtooth',.07,.5,.02)},
  hurt:()=>{noise(.1,.22,300,0,2500);tone(110,.12,'triangle',.18,.6)},
  die:()=>{tone(330,.25,'square',.12,.3);noise(.2,.12,500)},
  slash:()=>{noise(.12,.22,2500);tone(900,.06,'sawtooth',.05,.4)},
  arrow:()=>{noise(.15,.12,3000);tone(1200,.1,'triangle',.06,.5)},
  magic:()=>{tone(500,.25,'sine',.15,2.2);tone(750,.2,'triangle',.08,1.8,.05)},
  fire:()=>{noise(.35,.28,200,0,1800);tone(90,.3,'sawtooth',.1,.5)},
  ice:()=>{tone(1800,.15,'triangle',.1,.6);tone(2400,.12,'sine',.08,.7,.05);noise(.1,.08,4000,.02)},
  bolt:()=>{noise(.18,.3,1500);tone(60,.25,'sawtooth',.18,.5)},
  boom:()=>{noise(.5,.4,60,0,900);tone(70,.4,'sine',.3,.4)},
  genesis:()=>{[262,330,392,523,659].forEach((f,i)=>{tone(f,1.6,'sine',.06,1,i*.03);tone(f*1.005,1.6,'triangle',.03,1,i*.03)});for(let i=0;i<7;i++){noise(.25,.12,900,.3+i*.09,6000);tone(180,.3,'sine',.14,.4,.32+i*.09)}tone(1568,1.2,'sine',.04,1,.2)},
  pyre:()=>{setTimeout(()=>{tone(1400,.5,'sawtooth',.035,.45);tone(1900,.35,'triangle',.03,.6,.05);noise(.6,.06,2500,0,8000)},500);tone(110,1.2,'sawtooth',.08,.6);[220,277,330,440].forEach((f,i)=>tone(f,.9,'triangle',.04,1,i*.08));noise(.5,.18,300,.5,3000);tone(70,.6,'sine',.3,.4,.55);noise(.9,.1,900,.6,5000)},
  roar:()=>{tone(90,.7,'sawtooth',.16,.5);tone(60,.8,'square',.08,.6,.05);noise(.6,.12,200,0,1200)},
  brk:()=>{noise(.35,.25,2500);[1760,1320,990,660].forEach((f,i)=>tone(f,.25,'triangle',.06,.6,i*.04));tone(110,.4,'sine',.2,.4)},
  harp:()=>{const sc=[392,440,523,587,659,784,880,1047,1175,1319,1568,1760];sc.forEach((f,i)=>{tone(f,.9,'triangle',.07,1,i*.045);tone(f*2,.5,'sine',.025,1,i*.045+.01)});[1047,1319,1568,2093].forEach((f,i)=>tone(f,1.4,'sine',.05,1,.7+i*.12));noise(1.2,.035,6000,.1)},
  heal:()=>{[523,659,784].forEach((f,i)=>tone(f,.25,'sine',.12,1,i*.07))},
  buff:()=>{[392,523,659,784].forEach((f,i)=>tone(f,.15,'square',.07,1,i*.05))},
  song:()=>{[659,784,880,1047].forEach((f,i)=>tone(f,.2,'triangle',.1,1,i*.09))},
  shield:()=>{tone(300,.35,'sine',.15,1.5);tone(450,.3,'sine',.08,1.5,.05)},
  shout:()=>{tone(180,.25,'sawtooth',.18,.7);noise(.15,.1,800)},
  lvup:()=>{[523,659,784,1047].forEach((f,i)=>{tone(f,.14,'square',.11,1,i*.08);tone(f*2,.1,'triangle',.05,1,i*.08)});[1047,1319,1568].forEach(f=>tone(f,.6,'triangle',.1,1,.34));tone(2093,.5,'sine',.06,1,.42)},
  coin:()=>{tone(988,.07,'square',.1);tone(1319,.15,'square',.1,1,.06)},
  warn:()=>{tone(80,.6,'sawtooth',.2,1.3);noise(.6,.15,80,0,400)},
  event:()=>{tone(660,.12,'triangle',.1);tone(880,.18,'triangle',.1,1,.1)},
  ui:()=>tone(1100,.04,'square',.05),
  pop:()=>tone(700,.08,'sine',.15,1.6),
  nu:()=>tone(784,.12,'triangle',.14),nr:()=>tone(880,.12,'triangle',.14),nd:()=>tone(659,.12,'triangle',.14),nl:()=>tone(587,.12,'triangle',.14),miss:()=>{tone(160,.18,'square',.12,.6)},
  drop3:()=>{tone(1047,.35,'sine',.08);tone(1568,.4,'sine',.05,1,.08)},
  drop4:()=>{[784,1047,1319].forEach((f,i)=>tone(f,.45,'sine',.08,1,i*.07));tone(2637,.6,'sine',.03,1,.22)},
  drop5:()=>{[523,659,784,1047,1319,1568,2093].forEach((f,i)=>{tone(f,.9,'triangle',.07,1,i*.06);tone(f*2,.6,'sine',.025,1,i*.06+.02)});noise(.8,.05,5000,.3);tone(130,.8,'sine',.2,.6)},
  door:()=>{noise(.12,.12,400,0,1800);tone(220,.1,'triangle',.08,.7);tone(330,.12,'triangle',.06,1,.08)},
  portal:()=>{tone(300,.6,'sine',.12,3);tone(450,.5,'triangle',.05,2.5,.05);noise(.5,.06,3000,.05)},
  chest:()=>{noise(.08,.15,900);[659,784,988,1319].forEach((f,i)=>tone(f,.22,'triangle',.08,1,.08+i*.06))},
  eat:()=>{noise(.05,.12,1500);noise(.05,.12,1500,.12);tone(520,.2,'sine',.1,1.3,.24)},
  open:()=>{tone(660,.06,'triangle',.06);tone(990,.08,'triangle',.05,1,.04)},
  close:()=>{tone(880,.06,'triangle',.05);tone(587,.08,'triangle',.05,1,.04)},
  fanfare:()=>{[[523,0],[659,.12],[784,.24],[1047,.36],[784,.6],[1047,.72]].forEach(([f,d])=>{tone(f,.3,'square',.06,1,d);tone(f/2,.3,'triangle',.05,1,d)});[1047,1319,1568,2093].forEach(f=>tone(f,1.2,'triangle',.05,1,.84));noise(1,.04,6000,.84)},
  stairs:()=>{[784,659,523,392].forEach((f,i)=>tone(f,.12,'triangle',.1,1,i*.06))}};

 const N=(m)=>440*Math.pow(2,(m-69)/12);
 const EL={
  fire:(a,b,c)=>{for(let t=a;t<c;t+=.11)noise(.09,.07+.08*(t-a)/(c-a+.01),400,t,2600);tone(70,c-a,'sawtooth',.06,.7,a);noise(.7,.4,50,c,1100);tone(60,.6,'sine',.32,.4,c);noise(.4,.12,2000,c+.05,7000)},
  ice:(a,b,c)=>{for(let t=a,i=0;t<c;t+=.09,i++)tone(1800+((i*373)%900),.18,'triangle',.05,1.01,t);tone(2600,.5,'sine',.04,.98,a);noise(.25,.25,3500,c);[2093,2637,3136,3520].forEach((f,i)=>tone(f,.4,'triangle',.06,.97,c+i*.03));tone(90,.3,'sine',.2,.5,c)},
  water:(a,b,c)=>{noise(c-a+.2,.14,250,a,1300);for(let t=a;t<c;t+=.13)tone(300+Math.random()*400,.12,'sine',.05,2.2,t);noise(.6,.3,400,c,3500);tone(120,.4,'sine',.22,.5,c)},
  wind:(a,b,c)=>{for(let t=a;t<c;t+=.24)noise(.3,.12,1600,t,5000);tone(400,c-a,'sine',.03,2,a);noise(.45,.3,1200,c,6000);tone(220,.3,'triangle',.08,2.5,c)},
  holy:(a,b,c)=>{b.forEach((m,i)=>{tone(N(m),c-a+.3,'sine',.05,1,a+i*.06);tone(N(m)*1.004,c-a+.3,'triangle',.025,1,a+i*.06)});[0,.08,.16].forEach(d=>tone(N(b[b.length-1]+12),.6,'sine',.05,1,c+d));noise(.6,.08,5000,c,12000);tone(110,.5,'sine',.2,.6,c)},
  dark:(a,b,c)=>{tone(55,c-a+.2,'sawtooth',.08,.9,a);tone(56.5,c-a+.2,'sawtooth',.06,.9,a);tone(900,c-a,'sine',.03,.25,a);noise(.6,.38,40,c,700);tone(48,.7,'sine',.35,.5,c);tone(N(b[0]),.5,'square',.05,.5,c)},
  gun:(a,b,c)=>{const n=7;for(let i=0;i<n;i++){const t=a+(c-a)*i/n;noise(.05,.22,1800,t,9000);tone(220,.07,'square',.08,.4,t)}noise(.35,.35,500,c,5000);tone(80,.35,'sine',.28,.4,c)},
  slash:(a,b,c)=>{for(let t=a;t<c;t+=.18){noise(.1,.2,3000,t);tone(1400,.06,'sawtooth',.03,.4,t)}noise(.12,.3,2500,c);tone(1250,.35,'square',.05,.98,c);tone(1870,.3,'triangle',.05,.99,c+.01);tone(100,.25,'sine',.25,.5,c)},
  earth:(a,b,c)=>{for(let t=a;t<c;t+=.28){tone(60,.2,'sine',.25,.6,t);noise(.15,.15,80,t,600)}noise(.8,.45,40,c,800);tone(45,.8,'sine',.4,.5,c);noise(.4,.15,1500,c+.1,4000)},
  heal:(a,b,c)=>{b.concat(b.map(m=>m+12)).forEach((m,i)=>tone(N(m),.5,'sine',.06,1,a+i*Math.min(.12,(c-a)/8)));[0,.05,.1].forEach((d,i)=>tone(N(b[i%b.length]+12),1,'triangle',.045,1,c+d));noise(.5,.05,6000,c,14000)},
  music:(a,b,c)=>{const ph=[0,2,4,7,4,7,9,12];ph.forEach((d,i)=>{const t=a+i*(c-a)/ph.length;tone(N(b[0]+d),.22,'square',.04,1,t);tone(N(b[0]+d-12),.22,'triangle',.05,1,t)});b.forEach(m=>{tone(N(m+12),.9,'triangle',.05,1,c);tone(N(m),.9,'sine',.05,1,c)})},
  cheer:(a,b,c)=>{for(let t=a;t<c;t+=.2){noise(.04,.25,1200,t,6000);noise(.04,.2,1200,t+.08,6000)}tone(1800,.25,'sine',.06,1.3,a+.1);[[0,0],[4,.1],[7,.2],[12,.3]].forEach(([d,t])=>{tone(N(b[0]+d),.3,'square',.05,1,c+t);tone(N(b[0]+d-12),.3,'triangle',.05,1,c+t)});noise(.8,.05,5000,c+.3,12000)},
  sleep:(a,b,c)=>{for(let t=a,i=0;t<c+.8;t+=.7,i++){noise(.45,.1,60,t,380);tone(i%2?140:110,.45,'sine',.06,.8,t)}[880,784,659].forEach((f,i)=>tone(f,.5,'sine',.04,.92,a+.15+i*.35));tone(520,.15,'sine',.05,1.6,c+.5)},
  petal:(a,b,c)=>{noise(c-a+.3,.06,1800,a,7000);for(let t=a,i=0;t<c;t+=.15,i++)tone(N(b[i%b.length]+12),.35,'sine',.035,1,t);b.forEach((m,i)=>tone(N(m+12),.8,'triangle',.05,1,c+i*.05));noise(.4,.1,3000,c,9000)},
  star:(a,b,c)=>{for(let t=a,i=0;t<c;t+=.08,i++)tone(N(b[i%b.length]+24),.15,'triangle',.035,1,t);tone(2400,.6,'sine',.05,.3,c-.5);noise(.5,.28,700,c,8000);[0,4,7,12].forEach((d,i)=>tone(N(b[0]+d+12),.7,'square',.03,1,c+i*.04));tone(90,.35,'sine',.25,.5,c)},
  shield:(a,b,c)=>{tone(90,c-a+.2,'sine',.12,1,a);tone(200,c-a,'triangle',.05,3,a);tone(N(b[0]),.9,'sine',.18,.98,c);tone(N(b[0]+7),.9,'sine',.1,.98,c+.02);noise(.3,.12,2500,c,8000);noise(.5,.15,60,c,600)}
 };
<<<<<<< HEAD
 const UT={bigdeduce:['holy',[64,67,71,76]],dinofriends:['star',[72,76,79,84]],ironapprove:['shield',[55,60,64]],stagepeak:['cut',[57,60,64]],groundfist:['fire',[48,55,60]],curtaincall:['star',[69,72,76,81]],thundergrind:['bolt',[60,67,72]],starsword:['holy',[55,62,67,74]],lilyblade:['star',[64,69,74,79]],starlive:['star',[67,71,74,79]],paradefinale:['shield',[55,60,64]],balloonparty:['heal',[72,76,79]],dreamcastle:['star',[64,68,71]],campusfest:['heal',[67,71,74]],fulltackle:['shield',[48,53,55]],sanctuary:['heal',[69,72,76,81]],showtime:['slash',[62,66,69]],moonfeast:['star',[65,69,72]],starfall:['star',[64,68,71,76]],nursecare:['heal',[67,71,74,79]],barricade:['shield',[50,55,57]],warmcheer:['heal',[72,76,79]],photonslash:['slash',[69]],studylog:['star',[60,64,69]],song:['music',[67,71,74,79]],firestorm:['fire',[57,60,64]],vow:['holy',[60,64,67,72]],pompom:['cheer',[72,76,79]],ishtar:['star',[64,68,71]],samdo:['dark',[45,48,52]],hwaryeon:['fire',[62,65,69]],kafheal:['heal',[67,71,74]],icefort:['ice',[71,74,78]],broadside:['gun',[50]],holyguard:['holy',[62,66,69,74]],leafrain:['wind',[67,71,74]],whirlpool:['water',[60,63,67]],encorest:['music',[72,76,79]],lotusfan:['petal',[69,72,76]],dragonfist:['fire',[50,53,57]],tideguard:['water',[57,60,64]],rinacut:['slash',[69]],heartshot:['gun',[64]],gentleward:['shield',[55,59,62]],bearward:['shield',[52,55,59]],allbless:['heal',[67,72,76,79]],teddyhug:['shield',[50,54,57]],supplydrop:['shield',[55,58,62]],holysmash:['earth',[43]],sproutward:['heal',[62,66,69]],moonstrike:['star',[60,64,67,71]],crimsonwave:['earth',[43]],labinvent:['star',[67,71,74]],aquaspear:['water',[62,66,69]],specialcheer:['cheer',[74,78,81]],lazynap:['sleep',[60]],lazywake:['heal',[64,67,71,76]],shadowfinale:['dark',[46,49,53]],rainbowcanvas:['star',[67,71,74]],summerwave:['water',[62,66,69]],fandance:['petal',[67,70,74]],foxwind:['wind',[62,65,69]],sakurablessing:['petal',[72,76,79]],lilyoath:['holy',[67,71,74,79]],foxfan:['fire',[66,69,73]],rapidshot:['gun',[72]],shadowmark:['dark',[52,55,58]],angelbless:['holy',[72,76,79,84]],spadeace:['dark',[57,60,64]],goldmelody:['music',[67,71,74]],doccure:['heal',[60,64,67]],kailcut:['slash',[64]],raindrops:['water',[72,76,79]],pollyheal:['heal',[65,69,72]],rosebloom:['petal',[64,67,71]],groundpound:['earth',[45]]};
=======
 const UT={frostblizzard:['star',[62,67,71,74]],starsword:['holy',[55,62,67,74]],lilyblade:['star',[64,69,74,79]],starlive:['star',[67,71,74,79]],paradefinale:['shield',[55,60,64]],balloonparty:['heal',[72,76,79]],dreamcastle:['star',[64,68,71]],campusfest:['heal',[67,71,74]],fulltackle:['shield',[48,53,55]],sanctuary:['heal',[69,72,76,81]],showtime:['slash',[62,66,69]],moonfeast:['star',[65,69,72]],starfall:['star',[64,68,71,76]],nursecare:['heal',[67,71,74,79]],barricade:['shield',[50,55,57]],warmcheer:['heal',[72,76,79]],photonslash:['slash',[69]],studylog:['star',[60,64,69]],song:['music',[67,71,74,79]],firestorm:['fire',[57,60,64]],vow:['holy',[60,64,67,72]],pompom:['cheer',[72,76,79]],ishtar:['star',[64,68,71]],samdo:['dark',[45,48,52]],hwaryeon:['fire',[62,65,69]],kafheal:['heal',[67,71,74]],icefort:['ice',[71,74,78]],broadside:['gun',[50]],holyguard:['holy',[62,66,69,74]],leafrain:['wind',[67,71,74]],whirlpool:['water',[60,63,67]],encorest:['music',[72,76,79]],lotusfan:['petal',[69,72,76]],dragonfist:['fire',[50,53,57]],tideguard:['water',[57,60,64]],rinacut:['slash',[69]],heartshot:['gun',[64]],gentleward:['shield',[55,59,62]],bearward:['shield',[52,55,59]],allbless:['heal',[67,72,76,79]],teddyhug:['shield',[50,54,57]],supplydrop:['shield',[55,58,62]],holysmash:['earth',[43]],sproutward:['heal',[62,66,69]],moonstrike:['star',[60,64,67,71]],crimsonwave:['earth',[43]],labinvent:['star',[67,71,74]],aquaspear:['water',[62,66,69]],specialcheer:['cheer',[74,78,81]],lazynap:['sleep',[60]],lazywake:['heal',[64,67,71,76]],shadowfinale:['dark',[46,49,53]],rainbowcanvas:['star',[67,71,74]],summerwave:['water',[62,66,69]],fandance:['petal',[67,70,74]],foxwind:['wind',[62,65,69]],sakurablessing:['petal',[72,76,79]],lilyoath:['holy',[67,71,74,79]],foxfan:['fire',[66,69,73]],rapidshot:['gun',[72]],shadowmark:['dark',[52,55,58]],angelbless:['holy',[72,76,79,84]],spadeace:['dark',[57,60,64]],goldmelody:['music',[67,71,74]],doccure:['heal',[60,64,67]],kailcut:['slash',[64]],raindrops:['water',[72,76,79]],pollyheal:['heal',[65,69,72]],rosebloom:['petal',[64,67,71]],groundpound:['earth',[45]]};
>>>>>>> 6d6211d2a3c7b313013c4f21a1776e15d45df7d8
 function ult(k){if(!on())return;const T=UT[k];if(!T)return;const a=ctx();if(!a)return;const F=(typeof UFX!=='undefined'&&UFX[k])||{},b=T[1],t0=window.__noCut?0:(typeof UCUT!=='undefined'?UCUT:760)/1000,ti=Math.max(t0+.5,((F.d0||1600)-(window.__noCut?(typeof UCUT!=='undefined'?UCUT:760):0))/1000);
  // cut-in sting: whoosh + rising arpeggio in the hero's key
  noise(.45,.16,900,0,7000);tone(300,.4,'sine',.05,3,0);b.forEach((m,i)=>{tone(N(m+12),.35,'triangle',.06,1,.05+i*.07);tone(N(m),.35,'square',.025,1,.05+i*.07)});tone(N(b[0]+24),.5,'sine',.04,1,.05+b.length*.07);
  try{EL[T[0]](t0,b,ti)}catch(e){}}
 return{audio(){const a=ctx();return a?{ac:a,master}:null},ult,play(k){if(!on()||!P[k])return;const n=performance.now();if(last[k]&&n-last[k]<45)return;last[k]=n;nm=SFXN[k]||1;try{P[k]()}catch(e){}nm=1},unlock(){ctx()}}})();
document.addEventListener('pointerdown',()=>SFX.unlock(),{once:true});
document.addEventListener('keydown',()=>SFX.unlock(),{once:true});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button'))SFX.play('ui')},true);
/* --- 스킬 이펙트 --- */
const SKFX={vow:['ring','shout'],vow2:['ring','shout'],grove:['rise','note'],juggle:['zig','lightning'],smash:['slash','heavy'],double:['slash','double'],slash3:['slash','triple'],ambush:['slash','dark'],assassinate:['slash','dark'],issen:['slash','line'],rage:['slash','heavy'],
 whirl:['ring','blade'],storm:['ring','blade'],aim:['proj','arrow'],rapid:['proj','arrows'],pierce:['proj','bolt'],rain:['fall','arrow'],
 bolt:['proj','arcane'],blast:['proj','blast'],chain:['zig','lightning'],thunderfall:['fall','lightning'],freeze:['proj','ice'],blizzard:['fall','snow'],firestorm:['area','fire'],meteor:['fall','meteor'],poison:['proj','poison'],
 heal:['rise','heal'],purify:['pillar','holy'],song:['rise','note'],revive:['pillar','holy'],taunt:['ring','shout'],dance:['rise','star'],finale:['rise','star'],drum:['ring','gold'],wall:['shield','blue']};
const PAL={fire:['#ff5a1a','#ffb02a','#ffe07a'],ice:['#bfefff','#7ad0ff','#ffffff'],lightning:['#fff6a0','#ffe23a','#8ad8ff'],arcane:['#c08aff','#e0c0ff','#7a4aff'],holy:['#fff4c0','#ffe07a','#ffffff'],
 heal:['#7dea8a','#c8ffc8','#ffffff'],poison:['#8ae04a','#5aa82a','#c0ff7a'],blade:['#ffffff','#d8e0f0','#a8b8d8'],dark:['#b06ad8','#5a2a7a','#ffffff'],gold:['#ffd86a','#ffb02a','#fff4c0'],blue:['#7ab8ff','#bfe0ff','#ffffff'],
 shout:['#ff6a5a','#ffb0a0','#ffffff'],star:['#ff9ad8','#ffd86a','#c8a8ff'],note:['#7dea8a','#ffd86a','#9ae0ff'],meteor:['#ff5a1a','#ffb02a','#5a3a2a'],snow:['#ffffff','#bfefff','#7ad0ff'],arrow:['#e8d8b0','#a87848','#ffffff'],
 arrows:['#e8d8b0','#a87848','#ffffff'],bolt:['#c8e8ff','#7ab8ff','#ffffff'],blast:['#ffb02a','#ff5a1a','#fff4c0'],heavy:['#ffffff','#ffd86a','#ff9a5a'],double:['#ffffff','#d8e0f0','#ffd86a'],triple:['#ffffff','#ff9a9a','#ffd86a'],line:['#ffffff','#9ae0ff','#ffffff']};
const sr=(a,b)=>a+Math.random()*(b-a);
function atkFx(u,t){const k=u.m&&u.m.uq,q=k&&uqOf(u.m);if(!q||!q.wf||!q.wf.a)return;u.atkAt=performance.now();u.atkL=t.x<u.x||(t.x===u.x&&u.face===3);
 const [a1,b1]=C32(u),[a2,b2]=C32(t),dx=a2>a1?8:a2<a1?-8:0;
 if(k==='gungsung'){fxAdd({t:'aspr',i:0,x0:a1+dx,y0:b1-10,x1:a2,y1:b2-8,w:38,dur:120,delay:250});fxAdd({t:'aspr',i:1,x:a2,y:b2-6,w:46,dur:380,delay:350,pop:1});fxAdd({t:'aspr',i:2,x:a2,y:b2-8,w:34,dur:300,delay:340,pop:1,spin:1});fxAdd({t:'aspr',i:3,x:a2+8,y:b2-18,w:16,dur:500,delay:380,pop:1})}
 else if(k==='noel'){fxAdd({t:'aspr',i:8,x:a2-dx,y:b2-10,w:40,dur:260,delay:220,pop:1});fxAdd({t:'aspr',i:9,x:a2,y:b2+8,w:46,dur:420,delay:320,pop:1,ay:1});fxAdd({t:'aspr',i:10,x:a2,y:b2+10,w:34,dur:600,delay:320,pop:1,ay:1});fxAdd({t:'aspr',i:11,x:a2,y:b2+10,w:36,dur:600,delay:360,pop:1,ay:1});setTimeout(()=>{if(D)D.shake={at:performance.now(),amp:3}},320)}
 else if(k==='kafne'){fxAdd({t:'aspr',i:12,x:a2,y:b2-6,w:44,dur:460,delay:330,pop:1,spin:1});fxAdd({t:'aspr',i:14,x:a2,y:b2-10,w:30,dur:340,delay:330,pop:1});fxAdd({t:'aspr',i:13,x:a2+6,y:b2-20,w:18,dur:520,delay:380,pop:1})}
 else if(k==='tissue'){fxAdd({t:'aspr',i:17,x:a2,y:b2+10,w:46,dur:560,delay:200,pop:1,ay:1});fxAdd({t:'aspr',i:16,x:a2,y:b2-10,w:40,dur:380,delay:290,pop:1,spin:1});fxAdd({t:'aspr',i:18,x:a2,y:b2-6,w:38,dur:420,delay:300,pop:1})}
 else if(k==='ber'){fxAdd({t:'aspr',i:20,x:a2-dx*.5,y:b2-10,w:46,dur:300,delay:280,pop:1});fxAdd({t:'aspr',i:21,x:a2,y:b2+8,w:40,dur:460,delay:350,pop:1,ay:1});fxAdd({t:'aspr',i:23,x:a2,y:b2+10,w:42,dur:560,delay:360,pop:1,ay:1})}
 else if(k==='kokyo'){fxAdd({t:'aspr',i:24,x:a2-dx*.5,y:b2-10,w:44,dur:280,delay:180,pop:1});fxAdd({t:'aspr',i:27,x:a2,y:b2+12,w:40,dur:520,delay:250,pop:1});fxAdd({t:'aspr',i:25,x:a2,y:b2+8,w:40,dur:520,delay:260,pop:1,ay:1});fxAdd({t:'aspr',i:26,x:a2,y:b2-12,w:24,dur:420,delay:300,pop:1,spin:1})}
 else if(k==='cutie'){fxAdd({t:'aspr',i:30,x0:a1+dx,y0:b1-16,x1:a2,y1:b2-10,w:20,dur:160,delay:230,nr:1});fxAdd({t:'aspr',i:30,x:a2,y:b2-8,w:24,dur:380,delay:390,pop:1});fxAdd({t:'aspr',i:28,x:a2,y:b2-6,w:32,dur:360,delay:390,pop:1})}
 else if(k==='chunsik'){fxAdd({t:'aspr',i:33,x:a2-dx*.4,y:b2-10,w:44,dur:260,delay:260,pop:1});fxAdd({t:'aspr',i:32,x:a2,y:b2-10,w:30,dur:320,delay:330,pop:1,spin:1});fxAdd({t:'aspr',i:35,x:a2,y:b2+10,w:36,dur:420,delay:340,pop:1,ay:1})}
 else if(k==='pirate'){fxAdd({t:'aspr',i:36,x:a1+dx*1.6,y:b1-12,w:26,dur:140,delay:180,pop:1});fxAdd({t:'aspr',i:37,x:a2,y:b2-8,w:34,dur:320,delay:260,pop:1});fxAdd({t:'aspr',i:38,x:a2,y:b2-8,w:30,dur:420,delay:220,pop:1})}
 else if(k==='chunsam'){fxAdd({t:'aspr',i:42,x:a2-dx*.5,y:b2-10,w:46,dur:280,delay:240,pop:1});fxAdd({t:'aspr',i:43,x:a2,y:b2+10,w:40,dur:420,delay:330,pop:1,ay:1});setTimeout(()=>{if(D)D.shake={at:performance.now(),amp:2}},330)}
 else if(k==='chunbae'){fxAdd({t:'aspr',i:45,x0:a1+dx,y0:b1-12,x1:a2,y1:b2-10,w:30,dur:140,delay:200});fxAdd({t:'aspr',i:47,x:a2,y:b2+8,w:36,dur:420,delay:330,pop:1,ay:1});fxAdd({t:'aspr',i:44,x:a2,y:b2-8,w:26,dur:300,delay:330,pop:1})}
 else if(k==='minsik'){fxAdd({t:'aspr',i:48,x:a2-dx*.5,y:b2-10,w:44,dur:300,delay:220,pop:1});fxAdd({t:'aspr',i:50,x:a2,y:b2+8,w:36,dur:420,delay:320,pop:1,ay:1});fxAdd({t:'aspr',i:51,x:a2,y:b2-14,w:20,dur:400,delay:360,pop:1})}
 else if(k==='banjjak'){fxAdd({t:'aspr',i:53,x0:a1+dx,y0:b1-12,x1:a2,y1:b2-10,w:28,dur:180,delay:200});fxAdd({t:'aspr',i:52,x:a2,y:b2-8,w:38,dur:380,delay:380,pop:1});fxAdd({t:'aspr',i:55,x:a2+8,y:b2-20,w:16,dur:480,delay:400,pop:1})}
 else if(k==='doyun'){fxAdd({t:'aspr',i:72,x:a2-dx*.4,y:b2-10,w:42,dur:280,delay:260,pop:1});fxAdd({t:'aspr',i:74,x:a2,y:b2-8,w:30,dur:340,delay:330,pop:1,spin:1})}
 else if(k==='nerio'){fxAdd({t:'aspr',i:81,x:a2-dx*.4,y:b2-10,w:40,dur:280,delay:260,pop:1});fxAdd({t:'aspr',i:82,x:a2,y:b2+8,w:36,dur:400,delay:340,pop:1,ay:1})}
 else if(k==='rina'){fxAdd({t:'aspr',i:84,x:a2-dx*.4,y:b2-10,w:42,dur:260,delay:260,pop:1});fxAdd({t:'aspr',i:86,x:a2,y:b2+8,w:34,dur:360,delay:340,pop:1,ay:1})}
 else if(k==='kail'){fxAdd({t:'aspr',i:88,x:a2-dx*.4,y:b2-10,w:42,dur:260,delay:260,pop:1});fxAdd({t:'aspr',i:91,x:a2,y:b2+6,w:36,dur:360,delay:340,pop:1,ay:1})}
 else if(k==='yong'){fxAdd({t:'aspr',i:76,x:a2-dx*.4,y:b2-10,w:40,dur:240,delay:240,pop:1});fxAdd({t:'aspr',i:78,x:a2,y:b2+8,w:34,dur:360,delay:320,pop:1,ay:1});setTimeout(()=>{if(D)D.shake={at:performance.now(),amp:2}},320)}
 else if(k==='bitdol'){fxAdd({t:'aspr',i:68,x0:a1+dx,y0:b1-12,x1:a2,y1:b2-10,w:30,dur:150,delay:230});fxAdd({t:'aspr',i:69,x:a2,y:b2+8,w:36,dur:400,delay:360,pop:1,ay:1})}
 else if(k==='polly'){fxAdd({t:'aspr',i:65,x:a2-dx*.4,y:b2-10,w:38,dur:280,delay:300,pop:1});fxAdd({t:'aspr',i:64,x:a2,y:b2-10,w:30,dur:380,delay:380,pop:1})}
 else if(k==='rose'){fxAdd({t:'aspr',i:60,x:a2-dx*.4,y:b2-10,w:40,dur:280,delay:300,pop:1});fxAdd({t:'aspr',i:61,x:a2,y:b2+10,w:40,dur:520,delay:360,pop:1,ay:1});fxAdd({t:'aspr',i:62,x:a2,y:b2-12,w:26,dur:460,delay:420,pop:1})}
 else if(k==='grok'){fxAdd({t:'aspr',i:56,x:a2-dx*.5,y:b2-10,w:42,dur:260,delay:260,pop:1});fxAdd({t:'aspr',i:57,x:a2,y:b2+10,w:40,dur:420,delay:340,pop:1,ay:1});fxAdd({t:'aspr',i:58,x:a2,y:b2-14,w:24,dur:420,delay:360,pop:1});setTimeout(()=>{if(D)D.shake={at:performance.now(),amp:2}},340)}
 else if(k==='doya'){fxAdd({t:'aspr',i:4,x0:a1+dx,y0:b1-16,x1:a2,y1:b2-8,w:34,dur:160,delay:200});fxAdd({t:'aspr',i:5,x:a2,y:b2+6,w:46,dur:420,delay:350,pop:1,ay:1});fxAdd({t:'aspr',i:7,x:a2,y:b2+8,w:40,dur:500,delay:350,pop:1,ay:1})}}
function fxAdd(o){if(!D)return;o.at=performance.now()+(o.delay||0);(D.fx2=D.fx2||[]).push(o)}
function fxBurst(cx,cy,pal,n=14,sp=60,dur=500,delay=0,g=60,size=3.5){const ps=[];for(let i=0;i<n;i++){const a=Math.random()*6.283,v=sr(sp*.3,sp);ps.push({vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.3,c:pal[i%pal.length],s:sr(size*.6,size*1.4)})}fxAdd({t:'burst',x:cx,y:cy,ps,dur,delay,g})}
const C32=(u)=>[u.x*32+16,u.y*32+14];
const HIT8=['#ffffff','#ff4a5a','#ffb020','#5ad84a','#3ad0f0','#4a70f0','#a050f0','#ff60b0'];
function hueRow(c){const h=(c||'').replace('#','');if(h.length<6)return 0;const r=parseInt(h.slice(0,2),16)/255,g=parseInt(h.slice(2,4),16)/255,b=parseInt(h.slice(4,6),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(mx===0||d/mx<.28)return 0;let H=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;H=(H*60+360)%360;return H<15||H>=345?1:H<62?2:H<160?3:H<200?4:H<252?5:H<290?6:7}
function hitCol(u){if(!u||u.side!=='a')return 1;const j=u.m&&JOBS[u.m.job],p=(j&&j.p)||{};return hueRow(p.g)||hueRow(p.c)||0}
function fxHit(t,cr,u){if(!D||!t)return;const [x,y]=C32(t);const bf=u&&u.side==='a'&&bfxOf(u);if(bf){const [sx,sy]=C32(u);(D.bfx2=D.bfx2||[]).push({sx,sy,x,y,f:bf,cr,at:performance.now(),r:Math.random()})}else (D.hsp=D.hsp||[]).push({x,y,at:performance.now(),row:cr?2:hitCol(u),s:cr?1.35:1,r:Math.random()*6.28});fxBurst(x,y,cr?['#ffe07a','#ffffff','#ff9a5a']:['#ffffff','#ffd8a0'],cr?12:6,cr?70:40,cr?420:300,0,80,cr?3.8:3);t.hitAt=performance.now();SFX.play(t.side==='a'?(cr?'critHurt':'hurt'):cr?'crit':'hit');if(cr&&(!D.shake||performance.now()-D.shake.at>150||D.shake.amp<4))D.shake={at:performance.now(),amp:t.side==='a'?4:5}}
function skillFx(u,k,p,t,R){const m=SKFX[k];if(!m)return;const [kind,el]=m,pal=PAL[el]||PAL.blade,[sx,sy]=C32(u);
 const foes_=onMap(u.side==='a'?'e':'a').filter(e=>cheb(u,e)<=Math.max(R,1)),mates_=onMap(u.side).filter(e=>cheb(u,e)<=Math.max(R,3));
 const tgt=t&&t.side!==u.side?t:null;
 if(kind==='slash'){const tg=tgt||foes_[0];if(!tg)return;const [x,y]=C32(tg),ang=Math.atan2(y-sy,x-sx),n=el==='triple'?3:el==='double'?2:1;
  for(let i=0;i<n;i++)fxAdd({t:'slash',x,y,ang:ang+(i%2?-.6:.6)*(i?1:0),r:el==='heavy'?22:18,w:el==='heavy'?6:4,c:pal[0],c2:pal[1],dur:220,delay:i*90});
  if(el==='line')fxAdd({t:'line',x0:sx,y0:sy,x1:x,y1:y,c:pal[1],w:4,dur:260});
  fxBurst(x,y,pal,el==='heavy'?16:8,el==='heavy'?80:50,400,60);SFX.play('slash');if(el==='heavy')D.shake={at:performance.now(),amp:5}}
 else if(kind==='proj'){const tg=tgt||foes_[0];if(!tg)return;const [x,y]=C32(tg),n=el==='arrows'?3:1,dur=el==='arrow'||el==='arrows'||el==='bolt'?160:260;
  for(let i=0;i<n;i++){fxAdd({t:'proj',x0:sx,y0:sy,x1:x+sr(-4,4)*(n>1),y1:y+sr(-4,4)*(n>1),shape:el==='arrow'||el==='arrows'?'arrow':el==='bolt'?'bolt':'orb',c:pal[0],c2:pal[1],dur,delay:i*80});fxBurst(x,y,pal,el==='blast'?22:9,el==='blast'?90:45,el==='blast'?600:380,dur+i*80)}
  if(el==='blast')fxAdd({t:'ring',x,y,r0:4,r1:44,c:pal[0],w:4,dur:380,delay:dur});
  SFX.play(el==='arrow'||el==='arrows'?'arrow':el==='ice'?'ice':el==='poison'?'magic':el==='blast'?'boom':'magic')}
 else if(kind==='ring'){fxAdd({t:'ring',x:sx,y:sy,r0:6,r1:(R||1)*32+20,c:pal[0],w:el==='blade'?5:3,dur:360});if(el==='blade'){for(let i=0;i<6;i++)fxAdd({t:'slash',x:sx+Math.cos(i)*26,y:sy+Math.sin(i)*26,ang:i+1.6,r:12,w:3,c:pal[0],c2:pal[1],dur:200,delay:i*35});SFX.play('slash')}
  else{fxBurst(sx,sy,pal,16,70,500);SFX.play(el==='shout'?'shout':'buff')}for(const a of el==='shout'?[]:mates_)if(el!=='blade'){const [x,y]=C32(a);fxAdd({t:'rise',x,y,glyph:'▲',pal,n:4,dur:600,delay:120})}}
 else if(kind==='zig'){let prev=[sx,sy];foes_.slice(0,5).forEach((e,i)=>{const p=C32(e);fxAdd({t:'zig',x0:prev[0],y0:prev[1],x1:p[0],y1:p[1],c:pal[0],c2:pal[2],dur:260,delay:i*70});fxBurst(p[0],p[1],pal,8,50,350,i*70);prev=p});SFX.play('bolt');D.shake={at:performance.now(),amp:3}}
 else if(kind==='fall'){const tl=foes_.length?foes_.map(C32):[[sx+sr(-40,40),sy+sr(-40,40)]];
  if(el==='meteor'){const c=foes_.length?C32(foes_[0]):[sx,sy-40];fxAdd({t:'meteor',x:c[0],y:c[1],dur:420});fxBurst(c[0],c[1],pal,40,140,800,420,90,3.5);fxAdd({t:'ring',x:c[0],y:c[1],r0:8,r1:90,c:'#ffb02a',w:6,dur:500,delay:420});setTimeout(()=>{SFX.play('boom');if(D)D.shake={at:performance.now(),amp:8}},420);SFX.play('fire')}
  else{const n=el==='snow'?28:el==='lightning'?3:14;for(let i=0;i<n;i++){const b=tl[i%tl.length];fxAdd({t:el==='lightning'?'strike':'drop',x:b[0]+sr(-14,14),y:b[1]+sr(-10,10),c:pal[0],c2:pal[1],shape:el,dur:el==='snow'?700:260,delay:i*(el==='snow'?25:45)})}
   if(el==='lightning'){SFX.play('bolt');D.shake={at:performance.now(),amp:4}}else SFX.play(el==='snow'?'ice':'arrow');for(const b of tl)fxBurst(b[0],b[1],pal,8,40,400,250)}}
 else if(kind==='area'){for(const b of (foes_.length?foes_:[u]).map(C32)){fxBurst(b[0],b[1],pal,26,90,700,0,-40,3);fxAdd({t:'ring',x:b[0],y:b[1],r0:4,r1:30,c:pal[0],w:4,dur:420})}fxAdd({t:'ring',x:sx,y:sy,r0:8,r1:(R||3)*32,c:pal[1],w:3,dur:500});SFX.play('fire');D.shake={at:performance.now(),amp:4}}
 else if(kind==='rise'){for(const a of mates_){const [x,y]=C32(a);fxAdd({t:'rise',x,y,glyph:el==='note'?'♪':el==='star'?'✦':'+',pal,n:6,dur:800})}SFX.play(el==='note'?'song':el==='star'?'buff':'heal')}
 else if(kind==='pillar'){for(const a of (k==='revive'?onMap(u.side).filter(z=>z.id!==u.id).slice(-1):mates_)){const [x,y]=C32(a);fxAdd({t:'pillar',x,y,c:pal[0],dur:650});fxAdd({t:'rise',x,y,glyph:'✦',pal,n:6,dur:800,delay:150})}SFX.play('heal')}
 else if(kind==='shield'){for(const a of mates_){const [x,y]=C32(a);fxAdd({t:'dome',x,y,c:pal[0],dur:700})}SFX.play('shield')}}
function fxDraw(x){if(!D||!D.fx2||!D.fx2.length)return;const now=performance.now();D.fx2=D.fx2.filter(f=>now-f.at<f.dur);
 for(const f of D.fx2){const k=(now-f.at)/f.dur;if(k<0)continue;x.save();
  if(f.t==='burst'){const tt=(now-f.at)/1000;for(const p of f.ps){x.globalAlpha=1-k;x.fillStyle=p.c;const px=f.x+p.vx*tt,py=f.y+p.vy*tt+f.g*tt*tt;x.fillRect(px-p.s/2,py-p.s/2,p.s,p.s)}}
  else if(f.t==='slash'){x.globalAlpha=1-k*k;x.strokeStyle=f.c;x.lineWidth=f.w*(1-k*.5);x.lineCap='round';const a0=f.ang-1.2+k*.6,a1=f.ang-1.2+Math.min(1,k*2.2)*2.4;x.beginPath();x.arc(f.x,f.y,f.r,a0,a1);x.stroke();x.strokeStyle=f.c2;x.lineWidth=1;x.beginPath();x.arc(f.x,f.y,f.r+3,a0,a1);x.stroke()}
  else if(f.t==='line'){x.globalAlpha=1-k;x.strokeStyle=f.c;x.lineWidth=f.w*(1-k);x.beginPath();x.moveTo(f.x0,f.y0);x.lineTo(f.x1,f.y1);x.stroke()}
  else if(f.t==='aspr'){const im=GIMG('assets/fx/atk2.png?v=30');if(im.complete&&im.naturalWidth){x.globalCompositeOperation='lighter';x.imageSmoothingEnabled=true;const C=128;
   if(f.x0!=null){const px=f.x0+(f.x1-f.x0)*k,py=f.y0+(f.y1-f.y0)*k,ang=Math.atan2(f.y1-f.y0,f.x1-f.x0);if(f.nr)x.globalCompositeOperation='source-over';x.translate(px,py);if(!f.nr)x.rotate(ang);if(f.i===4)x.scale(-1,1);x.globalAlpha=1;x.drawImage(im,f.i*C,0,C,C,-f.w/2,-f.w/2,f.w,f.w)}
   else{x.globalCompositeOperation='source-over';const sc=.6+.5*Math.min(1,k*3);x.translate(f.x,f.y);if(f.spin)x.rotate(k*1.2);x.globalAlpha=k<.5?1:1-(k-.5)/.5;const w=f.w*sc;x.drawImage(im,f.i*C,0,C,C,-w/2,f.ay?-w:-w/2,w,w)}}}
  else if(f.t==='proj'){const e=Math.min(1,k),px=f.x0+(f.x1-f.x0)*e,py=f.y0+(f.y1-f.y0)*e-Math.sin(e*Math.PI)*(f.shape==='orb'?6:2),ang=Math.atan2(f.y1-f.y0,f.x1-f.x0);x.translate(px,py);x.rotate(ang);
   if(f.shape==='arrow'){x.strokeStyle=f.c2;x.lineWidth=2;x.beginPath();x.moveTo(-9,0);x.lineTo(5,0);x.stroke();x.fillStyle=f.c;x.beginPath();x.moveTo(8,0);x.lineTo(3,-3);x.lineTo(3,3);x.fill()}
   else if(f.shape==='bolt'){x.fillStyle=f.c;x.fillRect(-10,-1.5,20,3);x.globalAlpha=.4;x.fillStyle=f.c2;x.fillRect(-16,-3,24,6)}
   else{x.globalAlpha=.35;x.fillStyle=f.c2;x.beginPath();x.arc(0,0,8,0,7);x.fill();x.globalAlpha=1;x.fillStyle=f.c;x.beginPath();x.arc(0,0,4.5,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-1,-1,1.6,0,7);x.fill()}}
  else if(f.t==='ring'){x.globalAlpha=1-k;x.strokeStyle=f.c;x.lineWidth=f.w*(1-k)+.5;x.beginPath();x.ellipse(f.x,f.y+6,f.r0+(f.r1-f.r0)*k,(f.r0+(f.r1-f.r0)*k)*.55,0,0,7);x.stroke()}
  else if(f.t==='zig'){x.globalAlpha=1-k;x.strokeStyle=f.c;x.lineWidth=3;x.beginPath();x.moveTo(f.x0,f.y0);const n=6;for(let i=1;i<n;i++){const t=i/n;x.lineTo(f.x0+(f.x1-f.x0)*t+sr(-6,6),f.y0+(f.y1-f.y0)*t+sr(-6,6))}x.lineTo(f.x1,f.y1);x.stroke();x.strokeStyle=f.c2;x.lineWidth=1;x.stroke()}
  else if(f.t==='strike'){x.globalAlpha=1-k;x.strokeStyle=f.c;x.lineWidth=3;x.beginPath();let px=f.x,py=f.y-90;x.moveTo(px,py);while(py<f.y){py+=14;px+=sr(-7,7);x.lineTo(px,py)}x.stroke();x.fillStyle=f.c;x.globalAlpha=(1-k)*.4;x.beginPath();x.arc(f.x,f.y,14,0,7);x.fill()}
  else if(f.t==='drop'){const y0=f.y-80;if(f.shape==='snow'){x.globalAlpha=1-k*.5;x.fillStyle=f.c;x.fillRect(f.x+Math.sin(k*8)*4,y0+80*k,2.5,2.5)}else{x.globalAlpha=1;x.strokeStyle=f.c;x.lineWidth=2;const yy=y0+80*Math.min(1,k*1.2);x.beginPath();x.moveTo(f.x,yy-10);x.lineTo(f.x,yy);x.stroke()}}
  else if(f.t==='meteor'){const e=Math.min(1,k),px=f.x-60+60*e,py=f.y-120+120*e;x.globalAlpha=.4;x.fillStyle='#ff5a1a';x.beginPath();x.arc(px-8,py-14,10,0,7);x.fill();x.globalAlpha=1;x.fillStyle='#ffb02a';x.beginPath();x.arc(px,py,8,0,7);x.fill();x.fillStyle='#5a3a2a';x.beginPath();x.arc(px+1,py+1,4,0,7);x.fill()}
  else if(f.t==='rise'){x.font='bold 11px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';for(let i=0;i<f.n;i++){const kk=Math.max(0,Math.min(1,k*1.2-i*.06));x.globalAlpha=1-kk;x.fillStyle=f.pal[i%f.pal.length];x.fillText(f.glyph,f.x+Math.sin(i*2.1)*11,f.y+8-kk*26-(i%3)*4)}}
  else if(f.t==='pillar'){const a=k<.3?k/.3:1-(k-.3)/.7;x.globalAlpha=a*.55;const g=x.createLinearGradient(f.x,f.y-90,f.x,f.y+14);g.addColorStop(0,'rgba(255,244,192,0)');g.addColorStop(1,f.c);x.fillStyle=g;x.fillRect(f.x-10,f.y-90,20,104);x.globalAlpha=a;x.fillStyle='#fff';x.fillRect(f.x-2,f.y-90,4,104)}
  else if(f.t==='dome'){const a=k<.2?k/.2:1-(k-.2)/.8;x.globalAlpha=a*.5;x.strokeStyle=f.c;x.lineWidth=2;x.beginPath();x.ellipse(f.x,f.y+2,15,17,0,0,7);x.stroke();x.globalAlpha=a*.18;x.fillStyle=f.c;x.fill()}
  x.restore()}}
/* --- 쓰러지는 모션 --- */
function dyingDraw(x,T){if(!D||!D.dead||!D.dead.length)return;const now=performance.now();D.dead=D.dead.filter(d=>now-d.at<480);
 for(const d of D.dead){const k=(now-d.at)/480;x.save();x.globalAlpha=Math.max(0,1-k);x.translate(0,-k*6);if(d.u.side==='e'){x.translate(d.u.x*T+16,d.u.y*T+T);x.rotate(k*.5*(d.dir||1));x.translate(-(d.u.x*T+16),-(d.u.y*T+T))}drawUnit(x,d.u,T);x.restore()}}

/* ===== 보물상자: 맵당 0~2개 · 열쇠 또는 자물쇠따기 ===== */
function chestDraw(x,c,T){const im=TIMG(c.open?'chestg':'chest');if(!im.complete||!im.naturalWidth)return;const w=26*(D.mart?1.6:1),h=w*im.naturalHeight/im.naturalWidth,cx=c.x*T+16,by=c.y*T+T-3;
 x.save();x.imageSmoothingEnabled=true;if(c.open)x.globalAlpha=.85;if(c.gold&&!c.open)x.filter='sepia(1) saturate(3.2) hue-rotate(-8deg) brightness(1.25)';x.drawImage(im,cx-w/2,by-h,w,h);x.filter='none';if(c.gold&&!c.open){const t=performance.now();x.globalAlpha=.6+.4*Math.sin(t/200);x.fillStyle='#fff6b0';x.font=`bold ${Math.round(w*.45)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.textAlign='center';x.fillText('✦',cx+w*.45,by-h);x.textAlign='start';x.globalAlpha=1}
 if(!c.open){const t=performance.now();x.globalAlpha=.25+.2*Math.sin(t/300+c.x);x.fillStyle='#ffe07a';x.beginPath();x.ellipse(cx,by-2,14,5,0,0,7);x.fill()}
 if(c.jam&&!c.open){x.globalAlpha=1;x.fillStyle='#ff6a5a';x.font='bold 10px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';x.fillText('✕',cx+10,by-h+4);x.textAlign='start'}x.restore()}
const lockpickers=()=>onMap('a').filter(u=>hasQ(u.m,'lockpick'));
function chestAt(x,y){if(!D||SCREEN!=='dungeon')return;const i=D.ch.findIndex(c=>c.x===x&&c.y===y&&!c.open);if(i<0)return;const c=D.ch[i],lp=c.gold?[]:lockpickers();if(c.mart&&!c.gold)return ACT.chopen(i+'|free');SFX.play('event');tut('chest');
 modal(`<div class="mhead"><h2>${c.gold?'✨ 황금 보물상자':'보물상자'}</h2></div><p>${c.gold?'황금 자물쇠가 걸려 있어요. 열쇠로만 열 수 있어요.':'단단한 자물쇠가 걸려 있어요.'} ${c.jam?'<span class="bad">자물쇠가 망가져서 이제 열쇠로만 열 수 있어요.</span>':''}</p><p class="dim"><img src="assets/t/key.png" alt="" style="height:18px;vertical-align:middle"> 보유 열쇠 ${S.keys||0}개</p>
 <div class="cards"><button class="pri" data-act="chopen" data-v="${i}|key" ${(S.keys||0)>0?'':'disabled'}>열쇠로 연다 (열쇠 -1)</button>
 ${lp.map(u=>`<button data-act="chopen" data-v="${i}|pick|${u.id}" ${c.jam?'disabled':''}>${esc(u.name)}의 자물쇠따기 · 성공률 ${Math.round(LPR[u.m.gr||'N']*100)}% <small>(${GRADE[u.m.gr||'N'].n})</small></button>`).join('')}
 <button data-act="close">그냥 둔다</button></div>${!lp.length&&!(S.keys>0)?'<p class="dim">열쇠는 몬스터(드물게)·정예 몬스터·수호자·상점에서 얻어요. 도적 중 일부는 자물쇠를 딸 줄 알아요.</p>':''}`)}
function chestLoot(c){if(c&&c.mart){const out=[];if(S.items.length<storeCap()){const it=mkWpn2();S.items.push(it);out.push(`★★ ${it.name}`)}else out.push('장비 보관함이 가득 차서 무기를 못 챙겼어요');const g=c.gold?R(80,140):R(20,50);D.runGold+=g;out.push(`골드 +${g}`);return out.join(', ')}const m=fmul(D.floor)*(onMap('a').some(x=>hasQ(x.m,'explorer'))?1.3:1),g=Math.round(R(40,80)*m);D.runGold+=g;const out=[`골드 +${g}`];
 if(Math.random()<.5){const n=R(1,2);D.runOre+=n;out.push(`광석 +${n}`)}
 if(Math.random()<.5){const kk=mkey(pick(Object.keys(MAT)),Math.min(10,matLv(D.floor)+1));D.runMats[kk]=(D.runMats[kk]||0)+R(1,2);out.push(matName(kk))}
 const h=dHerb(.7,false);if(h)out.push(h.replace(' · ',''));out.push(dRes(isForest(D.floor)?'wood':'stone',R(2,3)).replace(' · ',''));
 if(Math.random()<.35&&S.items.length<storeCap()){const it=rollItem(pick(RECIPE.filter(r=>!rcLock(r))),Math.min(10,matLv(D.floor)+1),1);itMinR(it,1);S.items.push(it);out.push(`장비 ${it.name}`)}
 return out.join(', ')}
ACT.chopen=v=>{const [i,how,uid]=v.split('|'),c=D&&D.ch[+i];if(!c||c.open)return closeModal();
 if(how==='free'){if(c.gold)return}
 else if(how==='key'){if(!(S.keys>0))return;S.keys--}
 else{const u=onMap('a').find(z=>z.id===uid);if(!u||c.jam)return;const p=LPR[u.m.gr||'N'];
  if(Math.random()>=p){c.jam=true;closeModal();SFX.play('hurt');dlog(`${u.name}이(가) 자물쇠를 따다가 망가뜨렸어요… 이제 열쇠로만 열 수 있어요`,'bad');hud();draw();return}
  dlog(`${u.name}이(가) 능숙하게 자물쇠를 땄어요!`,'ok')}
 c.open=true;closeModal();SFX.play('coin');const [cx,cy]=C32(c);fxBurst(cx,cy,PAL.gold,22,80,700);fxAdd({t:'pillar',x:cx,y:cy,c:'#ffe07a',dur:500});
 {const n0=S.items.length,lt=chestLoot(c),nw=S.items.slice(n0),g=nw.reduce((a,b)=>Math.max(a,itGrade(b)),0);if(g>=3)dropFx(cx,cy+14,g);dlog(`보물상자: ${lt}`,'gold')}save();hud();draw()};
