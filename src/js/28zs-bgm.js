/* ===== 배경음악 파일(2026-12-30 사용자 음악 18곡 + 12-31 4곡) =====
   16-farm2 BGM.tick 이 장면마다 bgmFile(장면)을 먼저 부른다. 곡이 있으면 파일로 틀고 true, 없으면 false → 예전 합성 음악.
   assets/bgm/키.mp3 는 tools/bgm/loop.py 가 만듦(끝이 사라지는 원곡을 이음매 없이 돌게 다듬고 음량 통일). 표의 두 수 = 도는 구간(초), 도구가 찍어 주는 값 그대로. */
const BGMF={chrome:[5.230113,43.627075],neon:[12.463265,49.659456],hope:[13.266349,50.203628],spark:[5.955215,50.958617],veil:[4.233537,52.242789],dreamr:[7.758186,55.768118],banner:[16.105873,48.839478],valor:[12.233311,36.233356],kings:[10.860000,39.640771],qquest:[8.253265,22.646780],qpath:[3.420930,24.292268],morning:[6.102517,50.538027],meadow:[10.783016,58.762880],village1:[15.937029,50.380794],village2:[7.032608,55.604535],farm:[4.800975,37.173220],guild:[14.921542,54.923265],deep:[15.432585,50.567868],mart:[11.395556,43.397007],cafe:[4.374739,57.716281],boss:[3.961905,48.109161],clinic:[14.871565,53.206621],book:[16.256531,51.254717],castle:[5.446735,53.440068],ice:[8.965782,41.889365],forest:[10.050272,54.884512],fox:[16.282948,51.841814],mir:[14.415488,48.196893],memory:[9.032154,41.027891],sterile:[5.791859,53.714082],still:[13.892585,55.895578],sky:[6.366553,46.365556],god:[13.506054,56.354898],iron:[6.371814,33.039478],hex:[5.374875,30.830476]},BGMFV=1;
/* 던전 → 곡. tmp 는 전용 곡이 없어 분위기가 비슷한 곡을 빌려 쓰는 곳(새 곡이 오면 여기만 바꿈) */
const BGMTH={clinic:'clinic',cafe:'cafe',book:'book',castle:'castle',mir:'mir',fox:'fox',ice:'ice',mushw:'forest',school:'hope',sev:'sterile',dream:'sky',
 /* 2026-12-31 사용자 남은 곡으로 채움 */cau:'memory',lotte:'spark',rose:'veil',incheon:'chrome',sea:'dreamr'};
const BGMPAN={casino:'neon',mshop:'qquest',lab:'still',camp:'qpath',mine:'deep',pfarm:'farm',cvs:'mart',rest:'cafe',ghq1:'guild',ghq2:'guild',ghq3:'guild',br1:'hex',br2:'hex',br3:'hex',br4:'hex',br5:'hex'};
/* 컷신이 정하는 곡(__bgmForce). 전용 곡이 없는 자리는 있는 곡으로 채움(2026-12-30 사용자): 웃긴 장면 = 카페 곡, 설레는 장면 = 달밤 곡 */
const BGMFORCE={ep0silly:()=>'cafe'/* spark 는 의사맨 등장 곡(사용자 지정)이라 의사맨이 없을 땐 카페 곡 */,ep0love:()=>'meadow',rage:()=>'valor',book:()=>'book',castle:()=>'castle',village:()=>bgmTown(),ep0calm:()=>'morning',boss:()=>'boss',farm:()=>'farm',forest:()=>'forest',cave:()=>'deep'};
const bgmTown=()=>'village'+(((S&&S.day)||1)%2?1:2);/* 광장 곡 두 개는 하루씩 번갈아 */
const bgmFoe=()=>D&&D.units&&D.units.find(u=>u.boss&&u.on);
/* 의사맨 등장 곡(2026-12-31 사용자 지정: Playful Spark = spark): 이야기 장면에 의사맨이 서 있는 동안. 가벼운 곡 자리에서만 바꾸고, 슬픈·무서운·설레는 장면처럼 장면이 정한 분위기 곡과 일부러 조용한 곳은 그대로 */
const BGMDOC={undefined:1,ep0silly:1,village:1};
const bgmDoc=()=>SCREEN==='village'&&CUT.on&&BGMDOC[window.__bgmForce]&&Object.values(CUT.acts||{}).some(a=>a&&/^doc\d?$/.test(a.k)&&(!a.pan||a.pan===T2.pan)&&a.vis!==0);
function bgmPick(sc){if(bgmDoc())return'spark';if(window.__bgmForce!==undefined)return BGMFORCE[sc]?BGMFORCE[sc]():null;
 if(SCREEN==='farm')return'farm';
 if(SCREEN==='dungeon'&&D){if(sc==='rage')return'valor';if(sc==='boss'||D.sgg)return bgmBoss();if(D.th)return BGMTH[D.th]||'deep';if(D.mart)return'mart';return sc==='forest'?'forest':'deep'}
 return(typeof T2!=='undefined'&&T2&&BGMPAN[T2.pan])||bgmTown()}
/* 보스 곡(2026-12-31 사용자): 신 결전 = Crown of Thunder, 신의 던전의 10·20·30·40층 보스 = Ironfall, 나머지는 Arcade Boss Rush */
const BGMB={boss:1,god:1,iron:1,banner:1,kings:1,valor:1};
/* 보스 곡 나눔(2026-12-31): 초반 던전 = Arcade Boss Rush, 중반(궁성·미르·여우) = Banner of the Realm, 후반 = Banner of Kings, 원장 2막(rage) = Realm of Valor */
const BGMBT={castle:'banner',mir:'banner',fox:'banner',ice:'kings',mushw:'kings',school:'kings',cau:'kings',sev:'kings',lotte:'kings',rose:'kings'};
const bgmBoss=()=>{if(!D||D.th!=='dream')return(D&&BGMBT[D.th])||'boss';const l=(D.units||[]).filter(u=>u.boss&&u.side==='e');return l.some(u=>u.type==='dr_god')?'god':'iron'};
const BGMP={cur:null,node:null,want:null,since:0,pos:{},buf:new Map(),load:{},bad:{},bus:null};
function bgmLoad(k,ac){if(BGMP.buf.has(k)){const b=BGMP.buf.get(k);BGMP.buf.delete(k);BGMP.buf.set(k,b);return b}
 if(!BGMP.load[k])BGMP.load[k]=fetch('assets/bgm/'+k+'.mp3?v='+BGMFV).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((ok,no)=>ac.decodeAudioData(a,ok,no))).then(b=>{BGMP.buf.set(k,b);/* 풀어 놓은 곡은 하나에 20MB 쯤이라 3곡까지만 */for(const o of [...BGMP.buf.keys()]){if(BGMP.buf.size<=3)break;if(o!==k&&o!==BGMP.cur)BGMP.buf.delete(o)}delete BGMP.load[k]}).catch(()=>{delete BGMP.load[k];BGMP.bad[k]=Date.now()});
 return null}
function bgmStop(ac,sec){const n=BGMP.node;if(!n)return;BGMP.node=null;const t=ac.currentTime,[a,b]=BGMF[n.k];let p=n.off+(t-n.t0);if(p>b)p=a+(p-a)%(b-a);if(!BGMB[n.k])BGMP.pos[n.k]=p;/* 돌아오면 듣던 데부터 */
 n.g.gain.cancelScheduledValues(t);n.g.gain.setValueAtTime(n.g.gain.value,t);n.g.gain.linearRampToValueAtTime(0,t+sec);n.s.stop(t+sec+.05);BGMP.cur=null}
function bgmStart(ac,k,b){const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime,[x,y]=BGMF[k];s.buffer=b;s.loop=true;s.loopStart=x;s.loopEnd=Math.min(y,b.duration);const off=BGMP.pos[k]||0,f=BGMB[k]?.15:off?.9:.35;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+f);s.connect(g);g.connect(BGMP.bus);s.start(t,off);BGMP.node={k,s,g,t0:t,off};BGMP.cur=k}
function bgmFile(sc){const C=SFX.audio();if(!C)return false;const ac=C.ac,now=performance.now();if(!BGMP.bus){BGMP.bus=ac.createGain();BGMP.bus.connect(C.master)}
 BGMP.bus.gain.value=BGMVOL*(S&&S.opt&&S.opt.bgmv!=null?S.opt.bgmv:1);
 let k=null;if(sc)try{k=bgmPick(sc)}catch(e){}
 if(k&&BGMP.bad[k]){if(Date.now()-BGMP.bad[k]<30000)k=null;else delete BGMP.bad[k]}
 if(!k){if(BGMP.node)bgmStop(ac,.35);BGMP.want=null;return false}
 /* 원장 2막(rage): 같은 보스 곡을 조금 빠르고 높게 */if(BGMP.node&&BGMP.node.k==='boss'){const v=1,p=BGMP.node.s.playbackRate;if(p.value!==v&&BGMP.node.rt!==v){BGMP.node.rt=v;p.setTargetAtTime(v,ac.currentTime,.25)}}
 if(k===BGMP.cur){BGMP.want=null;if(!BGMB[k]&&SCREEN==='dungeon'&&bgmFoe())bgmLoad(bgmBoss(),ac);return true}
 if(BGMP.want!==k){BGMP.want=k;BGMP.since=now}
 const b=bgmLoad(k,ac),w=now-BGMP.since;
 if(!b&&k==='boss'&&window.__bgmForce!==undefined)return false;/* 컷신의 짧은 보스 음악(1초 남짓)은 아직 안 불러졌으면 합성 음악으로 */
 if(b&&w>(BGMP.node&&!BGMB[k]?300:0)){bgmStop(ac,BGMB[k]?.3:.9);bgmStart(ac,k,b);BGMP.want=null}else if(!b&&w>1200&&BGMP.node)bgmStop(ac,.8);
 return true}
/* 예전 합성 음악보다 살짝(약 3dB) 크게 — 실제 화면에서 재서 맞춤 */const BGMVOL=.35;
window.__bgm=()=>({cur:BGMP.cur,want:BGMP.want,buf:[...BGMP.buf.keys()],bad:{...BGMP.bad},ctx:SFX.audio()});
