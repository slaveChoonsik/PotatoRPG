/* ===== 배경음악 파일(2026-12-30 사용자 음악 18곡) =====
   16-farm2 BGM.tick 이 장면마다 bgmFile(장면)을 먼저 부른다. 곡이 있으면 파일로 틀고 true, 없으면 false → 예전 합성 음악.
   assets/bgm/키.mp3 는 tools/bgm/loop.py 가 만듦(끝이 사라지는 원곡을 이음매 없이 돌게 다듬고 음량 통일). 표의 두 수 = 도는 구간(초), 도구가 찍어 주는 값 그대로. */
const BGMF={village1:[15.920,50.364],village2:[7.096,55.668],farm:[4.681,37.054],guild:[15.038,55.039],deep:[15.456,50.591],mart:[11.276,43.277],cafe:[4.310,57.651],boss:[4.031,48.178],clinic:[14.852,53.187],book:[16.152,51.150],castle:[5.564,53.557],ice:[9.093,42.017],forest:[10.115,54.949],fox:[16.152,51.711],mir:[14.434,48.215],memory:[8.908,40.903],sterile:[5.657,53.579],still:[13.877,55.880]},BGMFV=1;
/* 던전 → 곡. tmp 는 전용 곡이 없어 분위기가 비슷한 곡을 빌려 쓰는 곳(새 곡이 오면 여기만 바꿈) */
const BGMTH={clinic:'clinic',cafe:'cafe',book:'book',castle:'castle',mir:'mir',fox:'fox',ice:'ice',mushw:'forest',school:'memory',sev:'sterile',
 /* tmp */cau:'memory',lotte:'book',dream:'ice',rose:'castle',incheon:'sterile',sea:'fox'};
const BGMPAN={mine:'deep',pfarm:'farm',cvs:'mart',rest:'cafe',ghq1:'guild',ghq2:'guild',ghq3:'guild',br1:'still',br2:'still',br3:'still',br4:'still',br5:'still'};
/* 컷신이 정하는 곡(__bgmForce). ep0silly·ep0love·rage 는 곡이 없어 합성 음악 그대로 */
const BGMFORCE={village:()=>bgmTown(),ep0calm:()=>'memory',boss:()=>'boss',farm:()=>'farm',forest:()=>'forest',cave:()=>'deep'};
const bgmTown=()=>'village'+(((S&&S.day)||1)%2?1:2);/* 광장 곡 두 개는 하루씩 번갈아 */
const bgmFoe=()=>D&&D.units&&D.units.find(u=>u.boss&&u.on);
function bgmPick(sc){if(window.__bgmForce!==undefined)return BGMFORCE[sc]?BGMFORCE[sc]():null;
 if(SCREEN==='farm')return'farm';
 if(SCREEN==='dungeon'&&D){if(sc==='rage')return null;if(sc==='boss'||D.sgg)return'boss';if(D.th)return BGMTH[D.th]||'deep';if(D.mart)return'mart';return sc==='forest'?'forest':'deep'}
 return(typeof T2!=='undefined'&&T2&&BGMPAN[T2.pan])||bgmTown()}
const BGMP={cur:null,node:null,want:null,since:0,pos:{},buf:new Map(),load:{},bad:{},bus:null};
function bgmLoad(k,ac){if(BGMP.buf.has(k)){const b=BGMP.buf.get(k);BGMP.buf.delete(k);BGMP.buf.set(k,b);return b}
 if(!BGMP.load[k])BGMP.load[k]=fetch('assets/bgm/'+k+'.mp3?v='+BGMFV).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((ok,no)=>ac.decodeAudioData(a,ok,no))).then(b=>{BGMP.buf.set(k,b);/* 풀어 놓은 곡은 하나에 20MB 쯤이라 3곡까지만 */for(const o of [...BGMP.buf.keys()]){if(BGMP.buf.size<=3)break;if(o!==k&&o!==BGMP.cur)BGMP.buf.delete(o)}delete BGMP.load[k]}).catch(()=>{delete BGMP.load[k];BGMP.bad[k]=Date.now()});
 return null}
function bgmStop(ac,sec){const n=BGMP.node;if(!n)return;BGMP.node=null;const t=ac.currentTime,[a,b]=BGMF[n.k];let p=n.off+(t-n.t0);if(p>b)p=a+(p-a)%(b-a);if(n.k!=='boss')BGMP.pos[n.k]=p;/* 돌아오면 듣던 데부터 */
 n.g.gain.cancelScheduledValues(t);n.g.gain.setValueAtTime(n.g.gain.value,t);n.g.gain.linearRampToValueAtTime(0,t+sec);n.s.stop(t+sec+.05);BGMP.cur=null}
function bgmStart(ac,k,b){const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime,[x,y]=BGMF[k];s.buffer=b;s.loop=true;s.loopStart=x;s.loopEnd=Math.min(y,b.duration);const off=BGMP.pos[k]||0,f=k==='boss'?.15:off?.9:.35;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+f);s.connect(g);g.connect(BGMP.bus);s.start(t,off);BGMP.node={k,s,g,t0:t,off};BGMP.cur=k}
function bgmFile(sc){const C=SFX.audio();if(!C)return false;const ac=C.ac,now=performance.now();if(!BGMP.bus){BGMP.bus=ac.createGain();BGMP.bus.connect(C.master)}
 BGMP.bus.gain.value=BGMVOL*(S&&S.opt&&S.opt.bgmv!=null?S.opt.bgmv:1);
 let k=null;if(sc)try{k=bgmPick(sc)}catch(e){}
 if(k&&BGMP.bad[k]){if(Date.now()-BGMP.bad[k]<30000)k=null;else delete BGMP.bad[k]}
 if(!k){if(BGMP.node)bgmStop(ac,.35);BGMP.want=null;return false}
 if(k===BGMP.cur){BGMP.want=null;if(k!=='boss'&&SCREEN==='dungeon'&&bgmFoe())bgmLoad('boss',ac);return true}
 if(BGMP.want!==k){BGMP.want=k;BGMP.since=now}
 const b=bgmLoad(k,ac),w=now-BGMP.since;
 if(!b&&k==='boss'&&window.__bgmForce!==undefined)return false;/* 컷신의 짧은 보스 음악(1초 남짓)은 아직 안 불러졌으면 합성 음악으로 */
 if(b&&w>(BGMP.node&&k!=='boss'?300:0)){bgmStop(ac,k==='boss'?.3:.9);bgmStart(ac,k,b);BGMP.want=null}else if(!b&&w>1200&&BGMP.node)bgmStop(ac,.8);
 return true}
/* 예전 합성 음악보다 살짝(약 3dB) 크게 — 실제 화면에서 재서 맞춤 */const BGMVOL=.35;
window.__bgm=()=>({cur:BGMP.cur,want:BGMP.want,buf:[...BGMP.buf.keys()],bad:{...BGMP.bad},ctx:SFX.audio()});
