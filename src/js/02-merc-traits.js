/* ===== 확장 ① 공통 설정 · 용병 성격/성장 성향/컨디션 ===== */
const MAX_LV=100,SAVE_VER=2;
Object.assign(QK,{
 lumber:{n:'나무꾼',g:1,d:'출전하면 벌목·갱목 이벤트에서 목재 +2'},
 miner:{n:'광부',g:1,d:'출전하면 광맥에서 석재 +2, 구리·철광석이 더 잘 나오고 낙석을 피해요'},
 herbal:{n:'약초 장인',g:1,d:'출전하면 약초 군락에서 약초 +2, 푸른 약초가 더 잘 나오고 독풀을 피해요'},
 scav:{n:'눈썰미',g:1,d:'출전하면 야영지·낡은 문·버려진 장비에서 보상이 늘고 함정·매복이 절반으로 줄어요'},
 porter:{n:'짐꾼',g:1,d:'출전하면 모든 채집 이벤트(약초·벌목·광맥)에서 자원 +1'},
 lockpick:{n:'자물쇠따기',g:1,sp:1,d:'열쇠 없이 보물상자 자물쇠를 딸 수 있어요 (등급이 높을수록 잘 따요: 일반 35% · 희귀 50% · 영웅 65% · 전설 80%)'},
 explorer:{n:'탐험가',g:1,d:'출전하면 보물상자 골드 +30%'},
 thrifty:{n:'절약가',g:1,d:'길드에 있으면 야식값 반값'},
 smith:{n:'대장장이 기질',g:1,d:'길드에 있으면 대장간 제작비 -20%'},
 veteran:{n:'노련한 전사',g:1,d:'전투 경험치 +15%'},
 focus:{n:'집중력',g:1,d:'치명타 +4%'}});
const PERS={brave:{n:'용감함',d:'공격 +3%'},calm:{n:'침착함',d:'방어 +3%'},cheer:{n:'쾌활함',d:'피로가 절반 확률로만 쌓여요'},kind:{n:'다정함',d:'밤 사이 회복량 +10%'},
 greedy:{n:'욕심쟁이',d:'출전하면 골드 +4%'},quiet:{n:'과묵함',d:'치명타 +2%'},proud:{n:'자존심',d:'경험치 +5%'},lazy:{n:'느긋함',d:'속도 -3% · 밤 사이 회복량 +20%'}};
const GTYPE={bal:{n:'균형형',d:'고르게 성장',g:[1,1,1,1]},hp:{n:'체력형',d:'체력이 잘 오름',g:[1.25,.95,1,.95]},atk:{n:'공격형',d:'공격이 잘 오름',g:[.95,1.2,.95,1]},
 def:{n:'수비형',d:'방어가 잘 오름',g:[1.1,.95,1.2,.9]},spd:{n:'속도형',d:'속도가 잘 오름',g:[.95,1.05,.9,1.25]}};
const rollPers=()=>pick(Object.keys(PERS)),rollGT=()=>pick(['bal','bal','hp','atk','def','spd']);
const COND={ok:{n:'정상',c:'#7ad67a',d:'문제없어요'},tired:{n:'피로',c:'#e8c25a',d:'공격·속도 -8% · 하루 쉬면 풀려요'},hurt:{n:'경미한 부상',c:'#ff9a5a',d:'공격·방어·속도 -10% · 하루 지나면 나아요'},
 severe:{n:'중상',c:'#ff5a5a',d:'출정 불가 · 하루 마치기에서 야식 먹고 자면 나아요'},rest:{n:'회복 중',c:'#7ab8ff',d:'치료 직후라 오늘은 공격·방어 -10%'}};
function condOf(m){if(m.hp<=0)return'severe';if(m.rest)return'rest';if((m.inj||0)>0)return'hurt';if((m.fat||0)>=2)return'tired';return'ok'}
const condHtml=m=>{const k=condOf(m),c=COND[k];return`<span class="cnd" data-tip="컨디션 ${c.n} — ${c.d}" style="color:${c.c};border-color:${c.c}88">${c.n}</span>`};
const canSortie=m=>condOf(m)!=='severe'&&!(m&&m.exped); /* 원정 중(28b-exped)이면 출전 불가 */
/* 장비 랜덤 옵션 */
const OPT={atk:{n:'공격',v:l=>R(1,2+l)},def:{n:'방어',v:l=>R(1,1+l)},hp:{n:'체력',v:l=>R(5,8+l*4)},spd:{n:'속도',v:l=>R(1,1+Math.ceil(l/3))},
 crit:{n:'치명타',p:1,v:()=>R(1,4)/100},xp:{n:'경험치',p:1,v:()=>R(3,8)/100},gold:{n:'골드 획득',p:1,v:()=>R(3,8)/100}};
const optTxt=([k,v])=>`${OPT[k].n} +${OPT[k].p?Math.round(v*100)+'%':v}`;
const eqOpt=(m,k)=>eqOf(m).reduce((a,it)=>a+(it.opt||[]).filter(o=>o[0]===k).reduce((b,o)=>b+o[1],0),0);
const xpMul=m=>1+(hasQ(m,'veteran')?.15:0)+.03*Math.max(0,fl('guild')-1)+(m.ps==='proud'?.05:0)+eqOpt(m,'xp');
function stats(m){if(m.gst)return{...m.gst}; /* 빌린 용병: 빌린 순간의 능력치 */
 const c=CL[m.base],L=m.lv-1,GG=(GTYPE[m.gt]||GTYPE.bal).g;
 let hp=c.hp+c.g[0]*L*GG[0],atk=c.atk+c.g[1]*L*GG[1],def=c.def+c.g[2]*L*GG[2],spd=c.spd+c.g[3]*L*GG[3],crit=c.crit;
 for(const j of chain(m.job)){const b=JOBS[j].b;hp*=b.hp||1;atk*=b.atk||1;def*=b.def||1;spd*=b.spd||1;crit+=b.crit||0}
 if(m.uq&&(m.gr||'L')==='L'){hp*=1.15;atk*=1.15;def*=1.15;spd*=1.1;crit+=.03}
 for(const it of (m.eq&&S.items?eqOf(m):[])){const en=1+.08*(it.en||0);atk+=(it.atk||0)*(it.wt!=null?1:en);def+=(it.def||0)*en;hp+=(it.hp||0)*en;spd+=(it.spd||0)*en;crit+=it.crit||0;for(const [k,v] of it.opt||[]){if(k==='atk')atk+=v;if(k==='def')def+=v;if(k==='hp')hp+=v;if(k==='spd')spd+=v;if(k==='crit')crit+=v}}
 atk*=1+.08*S.forge.w;def*=1+.08*S.forge.a;hp*=1+.05*S.forge.a;
 if(m.elix){const e=1+.04*m.elix;hp*=e;atk*=e;def*=e}
 if(m.gr&&GRADE[m.gr]){const e=GRADE[m.gr].m;hp*=e;atk*=e;def*=e}
 if(m.uq==='lazy'){const k=(m.tr||0)>=3?1.3:.7;hp*=k;atk*=k;def*=k}
 if(m.tr){const e=1+.1*m.tr;hp*=e;atk*=e;def*=e;if(m.tr>=4)crit+=.08}
 if(m.qk){if(hasQ(m,'tough'))def*=1.15;if(hasQ(m,'swift'))spd*=1.15;if(hasQ(m,'brute'))atk*=1.12;if(hasQ(m,'lucky'))crit+=.06;
  if(hasQ(m,'glass'))hp*=.88;if(hasQ(m,'clumsy')){atk*=.95;crit-=.04}if(hasQ(m,'sloth'))spd*=.85;if(hasQ(m,'stubborn'))hp*=1.08;if(hasQ(m,'jinx'))crit-=.05;if(hasQ(m,'hothead')){atk*=1.15;def*=.85}}
 if(hasQ(m,'focus'))crit+=.04;
 if(m.tb){hp*=1+(m.tb.hp||0)/100;atk*=1+(m.tb.atk||0)/100;def*=1+(m.tb.def||0)/100}
 {const pb=S&&S.petOn&&typeof PETB!=='undefined'&&PETB[S.petOn];if(pb&&S.party&&S.party.includes(m.id)){const [k,v]=pb;if(k==='all'){hp*=1+v;atk*=1+v;def*=1+v;spd*=1+v}else if(k==='crit')crit+=v;else if(k==='hp')hp*=1+v;else if(k==='atk')atk*=1+v;else if(k==='def')def*=1+v;else if(k==='spd')spd*=1+v}}
 {const bf=typeof BUFF==='function'&&S&&BUFF();if(bf){const gm=m.qk&&hasQ(m,'glutton')?1.5:1;hp*=1+(bf.b.hp||0)*gm;atk*=1+(bf.b.atk||0)*gm;def*=1+(bf.b.def||0)*gm;spd*=1+(bf.b.spd||0)*gm}}
 if(m.ps==='brave')atk*=1.03;if(m.ps==='calm')def*=1.03;if(m.ps==='quiet')crit+=.02;if(m.ps==='lazy')spd*=.97;
 {const k=condOf(m);if(k==='tired'){atk*=.92;spd*=.92}if(k==='hurt'){atk*=.9;def*=.9;spd*=.9}if(k==='rest'){atk*=.9;def*=.9}}
 crit=Math.max(0,crit);
 return{hp:Math.round(hp),atk:Math.round(atk),def:Math.round(def),spd:Math.round(spd),crit};
}
const xpNeed=lv=>Math.round(12*lv+4*lv*lv);

/* ---------- 적 ---------- */
const EN={
 slime:{n:'슬라임',hp:40,atk:8,def:2,spd:6,xp:8,gd:[3,6],grid:SLIME,pal:{k:'#173a20',g:'#4fc06a',l:'#bff0c8',e:'#1a1210'}},
 bat:{n:'동굴 박쥐',hp:30,atk:9,def:1,spd:14,xp:8,gd:[3,6],grid:BAT,pal:{k:'#1a1020',b:'#5a3a6a',e:'#ff4040'}},
 goblin:{n:'고블린',hp:55,atk:11,def:4,spd:10,xp:11,gd:[5,9],ov:['dagger'],pal:{s:'#7fb04a',h:'#3d5a22',c:'#6b4a2a',d:'#4a321c',w:'#9a9a9a',g:'#555',e:'#ffdd33'}},
 skel:{n:'해골 병사',hp:70,atk:13,def:6,spd:8,xp:13,gd:[6,10],ov:['sword'],pal:{s:'#e8e4d8',h:'#e8e4d8',c:'#c8c4b8',d:'#98948a',e:'#111',w:'#8a7a5a',g:'#5a4a3a'}},
 orc:{n:'오크 전사',hp:115,atk:16,def:8,spd:7,xp:18,gd:[8,14],ov:['great'],pal:{s:'#5a7a3a',h:'#222',c:'#5a3a2a',d:'#3a2418',w:'#bbb',g:'#6a4a2a',e:'#e33'}},
 dmage:{n:'어둠 술사',hp:60,atk:17,def:3,spd:11,xp:16,gd:[8,12],aoe:.4,ov:['hat','staff'],pal:{s:'#c8b8d8',h:'#2a1838',c:'#3a1f4a',d:'#24122e',w:'#6a4a2a',g:'#c060ff',e:'#f4f'}},
 doya:{n:'도야',src:'assets/g/doya_full.png?v=503'},
 bun:{n:'숲토끼',hp:38,atk:8,def:2,spd:12,xp:8,gd:[3,6],img:'r1'},
 bunA:{n:'성난 토끼',hp:50,atk:11,def:3,spd:11,xp:10,gd:[4,7],img:'r3'},
 bunC:{n:'당근 토끼',hp:62,atk:9,def:5,spd:9,xp:11,gd:[4,8],img:'r4'},
 bunS:{n:'창잡이 토끼',hp:54,atk:13,def:3,spd:10,xp:12,gd:[5,9],img:'r5'},
 bunK:{n:'숲의 수호 토끼',hp:380,atk:19,def:8,spd:10,xp:110,gd:[70,110],boss:1,img:'rboss'},
 boss:{n:'던전 수호자',hp:420,atk:21,def:10,spd:9,xp:120,gd:[80,120],boss:1,ov:['great','shield'],pal:{s:'#8a2a2a',h:'#1a0a0a',c:'#4a1414',d:'#2a0a0a',w:'#e0e0e0',g:'#ff5a3a',e:'#ffcc00'}}};
const FA={};const FIMG=n=>{if(!FA[n]){const im=new Image();im.onload=()=>{if(SCREEN==='dungeon')draw()};im.src='assets/f/'+n+'.png';FA[n]=im}return FA[n]};
const isForest=f=>f<=5;
const enSpr=t=>{const d=EN[t];if(d.src)return{url:d.src,im:GIMG(d.src),art:1};if(d.img)return{url:'assets/f/'+d.img+'.png',im:FIMG(d.img),art:1};if(t==='slime')return slime24();if(t==='bat')return bat24();const eb=ENB[t];if(eb){const p=d.pal;return hum24('e24:'+t,eb[0],{s:p.s,h:p.h,c:p.c,a:p.g,g:p.g,e:p.e==='#111'?'#111':p.e},(d.ov||[]).filter(w=>w!=='hat'&&w!=='hood'),eb[1])}return spr('e:'+t,d.grid||HUM,{...BP,...d.pal},(d.ov||[]).flatMap(w=>OV[w]))};
/* 꿈결 정원(28r)은 50층이라 골드가 너무 불지 않게 천천히 */const fmul=f=>typeof D!=='undefined'&&D&&D.th==='dream'?1+.06*(f-1):f<=6?1+.25*(f-1):2.25+.2*(f-6);
function group(f){const a=group0(f),sw=a.find(t=>ETRAIT[t]==='swarm');if(sw&&Math.random()<.6)return Array.from({length:Math.max(2,R(3,5)+dif().grp)},()=>sw);return a}
function group0(f){
 if(D&&D.mart){const pool=(DT()?DT().P():MARTP)[f]||MARTP[1];return Array.from({length:Math.max(1,(f===MLF()?R(1,2):R(1,Math.min(4,1+f)))+dif().grp)},()=>pick(pool))}
 if(isForest(f)){const pool=f<=2?['bun','bunA']:['bun','bunA','bunC','bunS'];return Array.from({length:Math.max(1,R(1,Math.min(4,1+Math.ceil(f/2)))+dif().grp+(DM().grp||0))},()=>pick(pool))}
 const pool=['slime','bat'];if(f>=3)pool.push('goblin');if(f>=5)pool.push('skel');if(f>=7)pool.push('orc','dmage');
 if(f>=10)pool.splice(0,2);
 return Array.from({length:Math.max(1,R(1,Math.min(4,1+Math.ceil(f/2)))+dif().grp+(DM().grp||0))},()=>pick(pool));
}

/* ---------- 상태 / 저장 ---------- */
let KEY='guild-rpg-v1';const NAMES=['레온','미라','카엘','세라','브람','이안','루나','테오','리아','하겐','엘라','로웬','시안','네라','오린','페이','가론','유나','다엘','실비'];
let S,D=null,B=null,F=null,SCREEN='village';const SET={auto:false,fast:false};
function mk(base,lv){
 const used=new Set(S.roster.map(r=>r.name).concat(S.tavern?S.tavern.map(r=>r.name):[]).concat(S.scout?[S.scout.name]:[]));
 const m={id:++S.uid,name:pick(NAMES.filter(n=>!used.has(n)))||'용병'+S.uid,base,job:base,lv,xp:0,hp:1,eq:{},qk:lpRoll(base,rollQuirks()),gr:rollGrade('basic'),ps:rollPers(),gt:rollGT(),fat:0,inj:0};
 m.hp=stats(m).hp;return m;
}
/* 주점 스카우트: 감자 + 골드를 내고 용병을 데려온다 */
const SCOUT={
 basic:{n:'동네 수소문',pot:1,gold:60,d:'아무 직업 · 낮은 레벨이 많아요 · 희귀 22% · 영웅 4%'},
 elite:{n:'정예 수소문',pot:3,gold:220,d:'직업을 고를 수 있어요 · 길드 최고 레벨 근처 · 희귀 45% · 영웅 18% · 전설 용병(뮤디·도야·휴대용티슈·블화)이 1% 확률로 찾아와요'}};
const UQ_CHANCE=.01;
function doScout(kind,base){
 const o=SCOUT[kind];if(!o||S.scout||S.roster.length>=capOf()||S.food.p<o.pot||S.gold<o.gold)return null;
 S.food.p-=o.pot;S.gold-=o.gold;
 const top=Math.max(1,...S.roster.map(m=>m.lv));let m;
 const free=g=>Object.keys(UNIQ).filter(k=>!UNIQ[k].starter&&!UNIQ[k].drop&&(UNIQ[k].gr||'L')===g&&(!S.roster.some(r=>r.uq===k)||trRoom(k))&&!(S.uqDead||[]).includes(k));
 let uq=kind==='elite'?free('L').filter(()=>Math.random()<UQ_CHANCE)[0]:null; // 전설(뮤디·도야·휴대용티슈·블화)은 정예 수소문 1%
 if(!uq){const rg=rollGrade(kind);if(Math.random()<({E:.35,R:.15,N:.08}[rg]||0))uq=pick(free(rg))||null} // 영웅 등급이 뜨면 가끔 이름 있는 영웅(라파·티티)
 if(uq){const u=UNIQ[uq];m=mk(u.base,Math.max(u.lv,kind==='elite'?top:1));Object.assign(m,{name:u.name,job:u.job,uq,qk:UQQK[uq]||[],gr:u.gr||'L'})}
 else if(kind==='basic'){m=mk(pick(Object.keys(CL)),R(1,Math.max(1,Math.min(top-2,S.ckpt+2))))}
 else{const b=CL[base]?base:pick(Object.keys(CL));m=mk(b,R(Math.max(1,top-2),top+1));m.gr=rollGrade('elite')}
 m.hp=stats(m).hp;S.scout=m;save();return m}
function genTavern(){return[]}
function newGame(){
 S={starterGone:1,herbs:{r:1,b:1,g:0},pots:{heal:1,rage:0,revive:0},items:[],mats:{},graves:[],day:1,phase:'morning',farmed:false,gold:300,ore:0,marks:0,food:{p:2,s:0},forge:{w:0,a:0},roster:[],party:[],tavern:null,uid:0,ckpt:1,best:0,guild:{lv:1,fame:0},rec:{runs:0,kills:0,bossKills:0,deep:0,zones:[]},ach:[],ver:2};
 {const u=UNIQ.kail,m=mk(u.base,1);Object.assign(m,{name:u.name,job:u.job,uq:'kail',qk:(UQQK.kail||[]).slice(),gr:'R'});m.hp=stats(m).hp;S.roster.push(m);S.party.push(m.id);S.pickHero=1}
 S.ep0={st:'01'};S.mapLk=1; /* 퀘스트로 열기 전엔 맵 잠금 (26f-maplock.js) */
 S.tavern=genTavern();
}
function save(){try{S.ver=SAVE_VER;(S.items||[]).forEach(wpnFix);(S.fcraft||[]).forEach(x=>{if(x&&x.it)wpnFix(x.it)});achCheck();const prev=localStorage.getItem(KEY);if(prev&&S._bd!==S.day){try{if(validSave(JSON.parse(prev)))localStorage.setItem(KEY+'_bak',prev)}catch(e){}S._bd=S.day}localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const UQDEL=['chain','neko','talis','bride','ember','sylvi','rafa','tete'];
function oldWpnPurge(){const OLD=['sword','bow','dagger','staff','relic'];const gone=new Set((S.items||[]).filter(it=>OLD.includes(it.rc)).map(it=>it.id));if(!gone.size)return;S.items=S.items.filter(it=>!gone.has(it.id));(S.roster||[]).forEach(m=>{if(m.eq)for(const k of Object.keys(m.eq))if(gone.has(m.eq[k]))delete m.eq[k];m.hp=Math.min(m.hp,stats(m).hp)})}
function starterPurge(){if(S.starterGone)return;S.starterGone=1;const OLD=['레온','미라','카엘','세라'];const gone=S.roster.filter(m=>!m.uq&&OLD.includes(m.name));if(!gone.length)return;
 for(const m of gone){if(m.eq)for(const k of Object.keys(m.eq))delete m.eq[k]}const ids=new Set(gone.map(m=>m.id));S.roster=S.roster.filter(m=>!ids.has(m.id));S.party=S.party.filter(id=>!ids.has(id));(S.chefs||[]);
 if(S.cook&&S.cook.ch)S.cook.ch=S.cook.ch.map(id=>ids.has(id)?null:id);
 if(!S.roster.length){const u=UNIQ.kail,m=mk(u.base,1);Object.assign(m,{name:u.name,job:u.job,uq:'kail',qk:(UQQK.kail||[]).slice(),gr:'R'});m.hp=stats(m).hp;S.roster.push(m);S.pickHero=1}
 if(!S.party.length)S.party=[S.roster[0].id]}
function docGrant(){if(S.docGot||S.pickHero||(S.ep0&&!S.ep0.done))return;S.docGot=1;if(S.roster.some(m=>m.uq==='doctor'))return;const u=UNIQ.doctor,m=mk(u.base,1);Object.assign(m,{name:u.name,job:u.job,uq:'doctor',qk:(UQQK.doctor||[]).slice(),gr:'R'});m.hp=stats(m).hp;S.roster.push(m);if(S.party.length<4)S.party.push(m.id);return m}
function uqPurge(){{const gone=(S.roster||[]).filter(m=>m.uq&&!UNIQ[m.uq]).map(m=>m.id);if(gone.length){S.roster=S.roster.filter(m=>!gone.includes(m.id));S.party=(S.party||[]).filter(id=>!gone.includes(id));if(!S.party.length&&S.roster.length)S.party=[S.roster[0].id]}}(S.roster||[]).forEach(m=>{m.qk=[]});(S.items||[]).forEach(it=>{if(it.slot==='a'&&(it.rar||0)>=1&&it.ofi==null){it.ofi=ofiRoll(it.rar);it.name=OUTN[it.ofi]}});(S.roster||[]).forEach(m=>{if(m.uq&&UNIQ[m.uq]&&m.gr!==(m.gup||UNIQ[m.uq].gr)&&['L','E','R'].includes(UNIQ[m.uq].gr))m.gr=m.gup||UNIQ[m.uq].gr});oldWpnPurge();starterPurge();docGrant();const fix=m=>{if(m&&m.uq&&!UNIQ[m.uq]){delete m.uq;if(JOBS[m.job]&&JOBS[m.job].uq)m.job=m.base;if(m.gr==='E'||m.gr==='L')m.gr='R'}};(S.roster||[]).forEach(fix);if(S.scout)fix(S.scout);if(S.tavern)S.tavern=S.tavern.filter(m=>!m.uq||UNIQ[m.uq])}
function load(){let got=null,src='';for(const k of [KEY,KEY+'_bak']){try{const v=JSON.parse(localStorage.getItem(k));if(validSave(v)){got=v;src=k;break}}catch(e){}}
 if(!got){newGame();S=migrate(S);syncBLD();save();return}S=migrate(got);if(!S.ep0)S.ep0={done:1};if(S.ep0.done&&S.ep0.endDay==null)S.ep0.endDay=S.day;uqPurge();(S.roster||[]).forEach(m=>{if(m.uq==='doya')m.gr='L'});if(S.scout&&S.scout.uq==='doya')S.scout.gr='L';syncBLD();if(src!==KEY)setTimeout(()=>toast('저장 데이터가 손상돼 백업에서 복구했어요'),600)}
const byId=id=>S.roster.find(r=>r.id===id);
const partyM=()=>S.party.map(byId).filter(Boolean);
const inRun=m=>!!m&&(S.roster.includes(m)||!!m.gst); /* 던전에 함께 있는 용병(빌린 용병 포함) */
/* 조사 맞추기: 「카드이(가)」→「카드가」. 앞 글자가 한글일 때만 받침을 보고 고름 (전투 기록·알림) */
function jfix(t){return typeof t!=='string'?t:t.replace(/([가-힣])(이\(가\)|을\(를\)|은\(는\)|와\(과\)|\(으\)로|\(이\)라)/g,(m,c,j)=>{const b=(c.charCodeAt(0)-0xAC00)%28;return c+({'이(가)':b?'이':'가','을(를)':b?'을':'를','은(는)':b?'은':'는','와(과)':b?'과':'와','(으)로':b&&b!==8?'으로':'로','(이)라':b?'이라':'라'})[j]})}
function toast(t){t=jfix(t);const box=$('#toast');if(!box)return;const same=[...box.children].find(c=>c.dataset.t===t);if(same){same.dataset.n=(+same.dataset.n||1)+1;same.textContent=t+' ×'+same.dataset.n;clearTimeout(same._tm);same._tm=setTimeout(()=>same.remove(),2700);return}
 const d=document.createElement('div');d.dataset.t=t;d.textContent=t;box.appendChild(d);d._tm=setTimeout(()=>d.remove(),2700);while(box.children.length>3)box.firstChild.remove()}
function modal(html,cls=''){const m=$('#modal');if(m.hidden)try{SFX.play('open')}catch(e){}m.innerHTML=`<div class="modal ${cls}" role="dialog">${html}</div>`;m.hidden=false}
function closeModal(){if(!$('#modal').hidden)try{SFX.play('close')}catch(e){}$('#modal').hidden=true;$('#modal').innerHTML='';$('#modal').style.zIndex=''}


/* ---------- 부산물 / 장비 ---------- */
const DEATH=0; /* 영구 사망 삭제 */
const DIFF={easy:{n:'쉬움',hp:.5,atk:.55,grp:-1,death:0,d:'적 체력 50% · 공격 55% · 무리 1마리 적게 · 영구 사망 없음'},normal:{n:'보통',hp:.8,atk:.82,grp:0,death:.1,d:'적 체력 80% · 공격 82% · 영구 사망 10%'},hard:{n:'어려움',hp:1,atk:1,grp:0,death:0,d:'적 체력·공격 100% 고정'}};
const dif=()=>DIFF.hard; /* 난이도는 어려움으로 고정, 영구 사망 없음 */
const MAT={metal:'쇳조각',hide:'가죽',ess:'마력 결정'};
const ENMAT={bun:'hide',bunA:'hide',bunC:'ess',bunS:'metal',slime:'ess',bat:'hide',goblin:'metal',skel:'metal',orc:'hide',dmage:'ess'};
const matLv=f=>Math.min(10,Math.ceil(f/3));
const mkey=(k,l)=>k+':'+l;
/* 던전 몬스터별 부산물. 새 몬스터를 여기 안 넣어도 마력 결정으로 나와요 */
for(const [k,v] of Object.entries({metal:'cookie soldier igob ispike igolem icrys clockrab sheart sspade sdia sclub knight rook mcart mreg mfreeze mscale',hide:'cake roll brownie bunroll macaron marsh pancake donut gift wolf pumpkin frog shroom ibunny ifox isnow ibat hound mbox mtp mbanana mbag mrec',ess:'cupcake jelly crown icecream sundae pudding parfait cotton apple grim fairy islime ifairy iwisp ibud card teacup cgrim ghost bboss2 mramen mslime mice'}))for(const t of v.split(' '))ENMAT[t]=k;
const enMat=t=>MAT[ENMAT[t]]?ENMAT[t]:'ess';
const matName=key=>{const [k,l]=key.split(':');return`${MAT[k]} Lv${l}`};
const TIER=['','청동','철','강철','은빛','미스릴','아다만','용린','성은','심연','천공'];
const RAR=[{n:'일반',m:1,c:'#cfc6b8',p:.6},{n:'고급',m:1.25,c:'#6be37a',p:.28},{n:'희귀',m:1.5,c:'#6ab0ff',p:.1},{n:'영웅',m:2,c:'#c98aff',p:.02},{n:'전설',m:2.6,c:'#ffb040',p:.005}];
const RECIPE=[
 {id:'w_gs',n:'대검',slot:'w',cls:['war'],need:{metal:3},wt:3,am:1.15},
 {id:'w_shield',n:'방패',slot:'w',cls:['war'],need:{metal:2,hide:1},wt:2,am:.5},
 {id:'w_dagger',n:'단검',slot:'w',cls:['rog'],need:{metal:3},wt:1,am:.9},
 {id:'w_fan',n:'부채',slot:'w',cls:['rog'],need:{hide:2,ess:1},wt:5,am:.9},
 {id:'w_bow',n:'활',slot:'w',cls:['arc'],need:{metal:1,hide:2},wt:0,am:1},
 {id:'w_wand',n:'완드',slot:'w',cls:['mag','hea'],need:{metal:1,ess:2},wt:6,am:1.1},
 {id:'w_staff',n:'지팡이',slot:'w',cls:['hea'],need:{metal:1,ess:2},wt:4,am:1.1},
 {id:'w_harp',n:'하프',slot:'w',cls:['hea'],need:{metal:1,hide:1,ess:1},wt:7,am:1.1},
 {id:'heavy',n:'중갑',slot:'a',cls:['war'],need:{metal:3,hide:1}},
 {id:'light',n:'경갑',slot:'a',cls:['arc','rog'],need:{hide:3}},
 {id:'robe',n:'로브',slot:'a',cls:['mag','hea'],need:{hide:1,ess:2}},
 {id:'ring',n:'반지',slot:'c',cls:['war','arc','rog','mag','hea'],need:{metal:1,ess:2}},
 {id:'helm',n:'투구',slot:'h',cls:['war','arc','rog','mag','hea'],need:{metal:2}},
 {id:'glove',n:'장갑',slot:'g',cls:['war','arc','rog','mag','hea'],need:{hide:2}},
 {id:'boots',n:'신발',slot:'b',cls:['war','arc','rog','mag','hea'],need:{hide:1,metal:1}},
 {id:'cape',n:'망토',slot:'k',cls:['war','arc','rog','mag','hea'],need:{hide:2,ess:1}},
 {id:'neck',n:'목걸이',slot:'n',cls:['war','arc','rog','mag','hea'],need:{ess:2}}];
const SLOTN={w:'무기',h:'투구',a:'갑옷',g:'장갑',b:'신발',k:'망토',n:'목걸이',c:'반지'};
const reqLv=lv=>(lv-1)*4+1;
/* 무기에는 레벨이 없어요. 별(wst)과 강화(en)로만 공격력이 정해져요 (2026-12-18 무기 밸런스)
   공격력 = (기본[별] + 강화당[별] × 강화) × 종류 배율(am), 반올림
   배율 1.0 기준: ★1 3~11 · ★2 12~26 · ★3 28~46 · ★4 48~70 · ★5 72~98 (+0 ~ +10)
   같은 종류라면 아래 별 +10이 위 별 +0보다 항상 약해요. 강화 배율(×1.08)은 무기 공격력에 다시 곱하지 않아요 */
const WB={1:3,2:12,3:28,4:48,5:72},WE={1:.8,2:1.4,3:1.8,4:2.2,5:2.6},WSV={1:1,2:3,3:5,4:7,5:9};
const wSt=it=>Math.max(1,Math.min(5,(it&&it.wst)||2)),wSV=it=>WSV[wSt(it)],wRar=st=>st<=2?0:st===3?1:st===4?2:4;
/* 무기 Lv를 쓰던 곳(강화 비용·판매가·분해)은 별 값으로 */
const itLv=it=>it.wt!=null?wSV(it):(it.lv||1);
const itSort=(x,y)=>x.wt!=null&&y.wt!=null?(wSt(y)-wSt(x)||(y.en||0)-(x.en||0)||x.wt-y.wt):(itLv(y)-itLv(x)||y.rar-x.rar);
const WPRE=(st,set)=>st<=1?'낡은':st===2?'나무':st===3?'덩굴':(st>=5?'찬란한 ':'')+({lily:'백합의',rose:'장미의',wing:'날개의'}[set]||'빛나는');
function wpnAtk(am,st,en){const s=Math.max(1,Math.min(5,st||2));return Math.round((WB[s]+WE[s]*(en||0))*am)}
/* 이미 가진 무기에도 같은 규칙 적용 (저장·불러오기 때마다): 레벨·착용 Lv 삭제, 희귀도는 별에 맞추고 공격력·부가 능력 다시 계산 */
function wpnFix(it){if(it&&it.slot==='w'&&it.wt!=null){const rc=RECIPE.find(r=>r.wt===it.wt);if(rc){const st=wSt(it),b=WB[st];it.wst=st;it.rar=wRar(st);if(st>=4&&!it.wset)it.wset=['lily','rose','wing'][(it.id||0)%3];delete it.lv;delete it.req;it.cls=rc.cls;it.atk=wpnAtk(rc.am,st,it.en);
  for(const k of ['def','hp','spd','crit'])delete it[k];
  if(rc.id==='w_shield'){it.def=Math.round(b*1.4);it.hp=Math.round(b*4.5)}if(rc.id==='w_dagger')it.crit=+(.01+.012*st).toFixed(3);if(rc.id==='w_fan'||rc.id==='w_harp')it.spd=st+1;if(rc.id==='w_staff')it.hp=Math.round(b*3);
  /* 옛 무기 옵션은 장비 Lv(최대 10) 기준이라 더 클 수 있어요: 서버 랭킹(007)처럼 별 값(WSV) 기준 최대치로 줄여요 */
  const l=WSV[st],OM={atk:2+l,def:1+l,hp:8+l*4,spd:1+Math.ceil(l/3)};if(Array.isArray(it.opt))it.opt=it.opt.filter(Array.isArray).map(o=>OM[o[0]]!=null?[o[0],Math.min(OM[o[0]],o[1])]:o)}}return it}
/* 무기 별 상한: 던전 안에서는 그 던전, 마을에서는 대장간 시설 Lv (★1·★5 그림이 생기기 전까지 ★2~★4) */
const WCAP_TH={cafe:3,clinic:3,book:4,castle:4,ice:4,fox:4};
/* 대장간 제작 상한 (2026-12-23 사용자): Lv1 ★3 · Lv2 ★4 · Lv3 이상 ★5. ★5 무기는 대장간 제작으로만 나와요(던전·상점은 그대로 ★4까지) */
const fgCap=()=>{const l=(S.fac&&S.fac.forge)||1;return l>=3?5:l>=2?4:3};
const wCap=()=>typeof D!=='undefined'&&D?(D.th?(WCAP_TH[D.th]||3):D.mart?2:3):fgCap();
/* 지금 파티 용병이 쓸 수 있는 무기 종류 (파티가 비면 전부) */
const wTypes=()=>{const W=RECIPE.filter(r=>r.wt!=null),pm=(S.party||[]).map(byId).filter(Boolean),L=W.filter(r=>pm.some(m=>r.cls.includes(m.base)));return L.length?L:W};
/* 무기 만들기: 별을 먼저 정하고 희귀도는 별에 맞춤 */
function mkWpn(rc,st){st=Math.max(2,Math.min(5,st||2));const set=st>=4?pick(['lily','rose','wing']):null,it={id:++S.uid,rc:rc.id,slot:'w',cls:rc.cls,rar:wRar(st),wt:rc.wt,wst:st,wset:set,name:`${WPRE(st,set)} ${rc.n}`,opt:[]};
 const ks=Object.keys(OPT);for(let i=0;i<[0,0,0,1,2,3][st];i++){const k=pick(ks.filter(k=>!it.opt.some(o=>o[0]===k)));it.opt.push([k,OPT[k].v(WSV[st])])}return wpnFix(it)}
/* 희귀도 하한: 무기는 희귀도 대신 별을 올려요 (희귀 1 → ★3, 2 이상 → ★4, 상한 안에서) */
function itMinR(it,r){if(it.wt!=null){const st=Math.min(wCap(),r>=2?4:r>=1?3:2);if(st>wSt(it)){const rc=RECIPE.find(x=>x.wt===it.wt),n=mkWpn(rc,st);n.id=it.id;for(const k of Object.keys(it))delete it[k];Object.assign(it,n)}}else it.rar=Math.max(it.rar,r);return it}
function rollItem(rc,ml,minR){
 const r=Math.random(),lv=Math.max(1,Math.min(10,ml+(r<.15?1:r<.3?-1:0)));
 const FL=(S.fac&&S.fac.forge)||1;let q=Math.random()-.01*(FL-1),ri=0;for(let i=RAR.length-1;i>=0;i--){const cum=RAR.slice(i).reduce((a,x)=>a+x.p,0);if(q<cum){ri=i;break}}if(ri===4&&FL<4)ri=3;
 if(rc.wt!=null){const st=Math.min(wCap(),Math.max(ri,minR||0)<=0?2:Math.max(ri,minR||0)===1?3:4);return mkWpn(rc,st)}
 const m=RAR[ri].m,it={id:++S.uid,rc:rc.id,slot:rc.slot,cls:rc.cls,lv,rar:ri,req:reqLv(lv),name:`${TIER[lv]} ${rc.n}`};
 const R2=x=>Math.round(x*m);
 /* 무기는 위 mkWpn에서 만들어요 */
 if(rc.id==='heavy'){it.def=R2(2+lv*3);it.hp=R2(10+lv*14)}
 if(rc.id==='light'){it.def=R2(1+lv*2);it.hp=R2(6+lv*9);it.spd=R2(lv*.6)}
 if(rc.id==='robe'){it.def=R2(1+lv*1.5);it.hp=R2(5+lv*8);it.atk=R2(lv*1.5)}
 if(rc.id==='ring'){it.spd=R2(1+lv*.8);it.hp=R2(lv*5);it.crit=+(lv*.01*m).toFixed(3)}
 if(rc.id==='helm'){it.def=R2(1+lv*1.5);it.hp=R2(4+lv*6)}
 if(rc.id==='glove'){it.atk=R2(1+lv*1.5);it.crit=+(lv*.005*m).toFixed(3)}
 if(rc.id==='boots'){it.spd=R2(1+lv*.5);it.def=R2(lv)}
 if(rc.id==='neck'){it.hp=R2(5+lv*7);it.atk=R2(lv)}
 if(rc.id==='cape'){it.def=R2(1+lv);it.hp=R2(4+lv*5);it.spd=R2(lv*.3)}
 if(ASL[rc.slot]!=null)it.aset=aSetOf(it);
 if(rc.slot==='a'&&ri>=1){it.ofi=ofiRoll(ri);it.name=OUTN[it.ofi]}
 it.opt=[];const ks=Object.keys(OPT);for(let i=0;i<[0,1,1,2,3][ri];i++){const k=pick(ks.filter(k=>!it.opt.some(o=>o[0]===k)));it.opt.push([k,OPT[k].v(lv)])}
 return wpnFix(it);
}
const itemById=id=>S.items.find(i=>i.id===id);
const eqOf=m=>Object.values(m.eq||{}).map(itemById).filter(Boolean);
const ownerOf=it=>S.roster.find(m=>m.eq&&Object.values(m.eq).includes(it.id));
const itStat=it=>[it.atk&&`공격 +${it.atk}`,it.def&&`방어 +${it.def}`,it.hp&&`체력 +${it.hp}`,it.spd&&`속도 +${it.spd}`,it.crit&&`치명 +${Math.round(it.crit*100)}%`].filter(Boolean).join(' · ')+((it.opt||[]).length?` <span class="opt">✦ ${it.opt.map(optTxt).join(' · ')}</span>`:'');
const WROW=it=>it.wst===2?0:it.wst===3?1:{lily:2,rose:3,wing:4}[it.wset]||2;
const wIcon=(it,c='')=>it.pic?`<i class="wic ${c}" style="background:url(${it.pic}) center/contain no-repeat"></i>`:`<i class="wic ${c}" style="background-position:${it.wt/7*100}% ${WROW(it)/4*100}%"></i>`;
const OUTN=["여행자 코트", "세일러 교복", "숲지기 망토", "견습 무도복", "찻집 원피스", "해적 후드", "우편배달부 제복", "허수아비 밀짚옷", "무녀복", "노란 우비", "기사단 정장", "라일락 드레스", "사냥꾼 모피코트", "의사 가운", "마녀 로브", "그림자 망토", "백합 기모노", "메이드복", "홍매 치파오", "악사 예복", "진홍 왕실 망토", "서리 깃털 드레스", "보랏빛 귀족 드레스", "암살자 외투", "벚꽃 기모노", "제독 군복", "보라 날개 드레스", "숲의 요정 드레스", "성가대 예복", "핏빛 귀족 코트", "하트 여왕 드레스", "천사 날개 예복", "달빛 마도 로브", "카드 여왕 드레스", "벚꽃 공주 드레스", "빙정 드레스", "천사 고리 망토", "꽃의 정령 드레스", "태양신 예복", "까마귀 군주 코트", "붉은 깃털 여왕 드레스", "요정왕 날개옷", "순백 신부 드레스", "흑장미 고딕 드레스", "토끼 공주 후드", "황금 성녀 망토", "겨울 왕실 코트", "보랏빛 무희 드레스", "얼음 요정 드레스", "초승달 마녀 망토"];
const ofiOk=it=>{if(!it||it.slot!=='a')return it;const r=it.rar||0;if(r<1)return it;const row=it.ofi==null?-1:Math.floor(it.ofi/10),want=r>=4?[3,4]:[r-1];if(!want.includes(row)){it.ofi=ofiRoll(r);it.name=OUTN[it.ofi]}return it};
const ofiRoll=ri=>{const row=ri>=4?(Math.random()<.5?3:4):ri-1;return row*10+Math.floor(Math.random()*10)};
const ASL={h:0,a:1,g:2,b:3,k:4},aSetOf=it=>it.aset!=null?it.aset:it.rc==='heavy'?1:it.rc==='light'?0:it.rc==='robe'?2:(it.id||0)%3;
const aIcon=(it,c='')=>it.pic?`<i class="wic ${c}" style="background:url(${it.pic}) center/contain no-repeat"></i>`:it.ofi!=null?`<i class="wic oic ${c}" style="background-position:${(it.ofi%10)/9*100}% ${Math.floor(it.ofi/10)/4*100}%"></i>`:`<i class="wic aic ${c}" style="background-position:${(aSetOf(it)*5+ASL[it.slot])/14*100}% ${Math.min(4,it.rar||0)/4*100}%"></i>`;
const itName=it=>`${ofiOk(it)&&''}${it.wt!=null?wIcon(it):ASL[it.slot]!=null?aIcon(it):II(it.rc)}<b style="color:${RAR[it.rar].c}">${it.wst?`<span class="wst">${'★'.repeat(it.wst)}</span> `:`[${RAR[it.rar].n}] `}${esc(it.name)}${it.en?' +'+it.en:''}</b>`;
/* 2026-12-24 사용자: 장비 착용 레벨 제한 삭제 — 직업만 맞으면 누구나 착용(방어구·장신구의 it.req는 남아 있지만 안 씀) */
const canWear=(m,it)=>it.sq2?'선물할 물건':!it.cls.includes(m.base)?'직업 제한':'';
const reqTx=it=>'';
function killMerc(m){if(m.uq)(S.uqDead=S.uqDead||[]).push(m.uq);S.roster=S.roster.filter(r=>r.id!==m.id);S.party=S.party.filter(x=>x!==m.id);(S.graves=S.graves||[]).push({name:m.name,job:JOBS[m.job].n,lv:m.lv,day:S.day})}
function ensureRoster(){if(!S.roster.length){const m=mk(pick(Object.keys(CL)),1);S.roster.push(m);S.party=[m.id];return m}}

/* ---------- 상단 바 ---------- */
function rTop(){$('#top').hidden=true}

/* ---------- 마을 (아이소메트릭 도트) ---------- */
const ICG={
 alchemy:["....kkkk....","....kwwk....","....kbbk....","...kbbbbk...","..kbwbbbbk..",".kblllllllk.",".klllllllllk",".kllwllllllk",".kllllllllk.","..kllllllk..","...kkkkkk...",""],
 coin:["....kkkk....","..kkyyyykk..",".kyywwyyyok.",".kywyyyyyok.","kyyyyooyyyok","kyyyoyyoyyok","kyyyoyyoyyok","kyyyyooyyyok",".kyyyyyyyok.",".kooyyyyook.","..kkooookk..","....kkkk...."],
 potato:["","....kkkk....","..kkbbbbkk..",".kbblbbbbbk.",".kblbbdbbbk.","kbbbbbbbdbbk","kbbdbbbbbbbk",".kbbbbbdbbk.",".kdbbbbbbdk.","..kkddddkk..","....kkkk....",""],
 sweet:["........gg..",".......gg...","....kkkkk...","..kkpppppk..",".kpplppppdk.","kppppppdppk.","kpppdpppppk.",".kpppppppdk.","..kdppppdk..","...kkkkkk...","",""],
 ore:["","....kkk.....","...kbbbk....","..kbwbbbkk..",".kkbbbbbsk..","ksssbbbsssk.","kssssbssssk.","kssdsssdssk.",".kssssssdk..","..kkkkkkk...","",""],
 mark:["....kkkk....","...kyyyyk...","..kyrrrryk..","..kyrwrryk..","..kyrrrryk..","..kyrrrryk..","...kyrryk...","....kyyk....","...kr..rk...","..kr....rk..","..kk....kk..",""],
 sun:[".....y......","..y..y..y...","...yyyyy....","..yyoooyy...","yyyoooooyyy.","..yyoooyy...","...yyyyy....","..y..y..y...",".....y......","","",""],
 gear:[".....kk.....","..kk.kk.kk..","..kkkkkkkk..","...kk..kk...",".kkk....kkk.",".kkk....kkk.","...kk..kk...","..kkkkkkkk..","..kk.kk.kk..",".....kk.....","",""],
 inn:["","","k...........","kww.........","kwwrrrrrrrr.","krrrrrrrrrrk","kddddddddddk","k..........k","","","",""],
 tavern:["","..wwwwww....",".wwwwwwww...",".kyyyyyyk...",".kyyyyyykkk.",".kyyyyyyk.k.",".kyyyyyyk.k.",".kyyyyyykkk.",".kyyyyyyk...",".kkkkkkkk...","",""],
 clinic:["....kkkk....","....krrk....","....krrk....","kkkkkrrkkkkk","krrrrrrrrrrk","krrrrrrrrrrk","kkkkkrrkkkkk","....krrk....","....krrk....","....kkkk....","",""],
 forge:["..kkkkkk....",".kssssssk...",".kwsssssk...","..kkkbkk....","....kbk.....","....kbk.....","....kbk.....","....kbk.....","....kbk.....","....kkk.....","",""],
 farm:["",".gg......gg.","gllg....gllg","glllg..glllg",".gllgggllg..","..ggg.gg....",".....gg.....",".....gg.....","..dddddddd..",".dddddddddd.","",""],
 guild:["kkkkkkkkkk..","kbbbbbbbbk..","kbbbybbbbk..","kbbyyybbbk..","kbbbybbbbk..","kbbbybbbbk..","kbbbbbbbbk..","kbbkbbkbbk..","kbk.kk.kbk..","kk......kk..","",""],
 spirit:[".....ll.....","....lgl.....","...kkgkkk...","..kmmmmmmk..",".kmlmmmmmmk.",".kmkwmmkwmk.",".kmkkmmkkmk.",".kpmmmmmmpk.",".kmmmmmmmmk.","..kmmmmmmk..","..kdk..kdk..",""],
 door:["..kkkkkkk...",".kdddddddk..",".kdbbbbbdk..",".kdbbbbbdk..",".kdbbbbbdk..",".kdbbbbydk..",".kdbbbbbdk..",".kdbbbbbdk..",".kdbbbbbdk..",".kkkkkkkkk..","",""],
 cave:["...kkkkkk...","..kwwwwwwk..",".kwwwwwwwwk.",".kwkkwwkkwk.",".kwkkwwkkwk.",".kwwwkkwwwk.","..kwwwwwwk..","..kwkwkwk...","...kkkkk....","","",""]};
const ICP={t:'#5ad0d0',k:'#1a1210',y:'#f2c94c',o:'#b8862a',w:'#fff6d0',b:'#b8874a',d:'#7a5530',l:'#d8b07a',p:'#b04a6a',g:'#5cc46a',s:'#8e8a83',r:'#d93b3b'};
const ICX={alchemy:{b:'#5a3a8a',l:'#7dea8a',w:'#ffffff'},ore:{b:'#5ab0f0',w:'#d0f0ff'},inn:{w:'#f4f0e8'},forge:{b:'#8a5a2b',w:'#d8dde3'},farm:{l:'#9be07a',d:'#6a4428'},gear:{k:'#d8cfc2'},sunset:{y:'#ffb04a',o:'#e8743a'},cave:{w:'#e8e4d8'},guild:{b:'#2a4a8a',y:'#e8c25a'},spirit:{m:'#8ec86a',l:'#c8f0a0',g:'#4a8a3a',k:'#1e3a1a',w:'#ffffff',p:'#f0a0a0',d:'#3a2a1a'}};
const ICB='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',ICI={"boots":0,"bow":1,"carrot":2,"cloth":3,"copper":4,"dagger":5,"dm_blood":6,"dm_calm":7,"dm_elite":8,"dm_fog":9,"dm_gold":10,"dm_hunt":11,"dm_quiet":12,"dm_rich":13,"dried":14,"dust":15,"ess":16,"ev_camp":17,"ev_door":18,"ev_gear":19,"ev_herb":20,"ev_hidden":21,"ev_lost":22,"ev_mcage":23,"ev_mfree":24,"ev_mhurt":25,"ev_ore":26,"ev_shrine":27,"ev_spring":28,"ev_timber":29,"ev_wood":30,"fac_alchemy":31,"fac_clinic":32,"fac_farm":33,"fac_forge":34,"fac_guild":35,"fac_inn":36,"fac_kitchen":37,"fac_shop":38,"fac_store":39,"fac_tavern":40,"fac_train":41,"glove":42,"gold":43,"h_b":44,"h_g":45,"h_r":46,"heavy":47,"helm":48,"hide":49,"ironore":50,"key":51,"light":52,"m_bread":53,"m_feast":54,"m_pie":55,"m_soup":56,"m_stew":57,"metal":58,"neck":59,"p_cleanse":60,"p_cure":61,"p_elix":62,"p_heal":63,"p_might":64,"p_rage":65,"p_revive":66,"potato":67,"relic":68,"ring":69,"robe":70,"sk_aim":71,"sk_ambush":72,"sk_assassinate":73,"sk_blast":74,"sk_blizzard":75,"sk_bolt":76,"sk_broadside":77,"sk_chain":78,"sk_chainx":79,"sk_crystalw":80,"sk_dance":81,"sk_double":82,"sk_dragonfist":83,"sk_drum":84,"sk_encore":85,"sk_encorest":86,"sk_epic":87,"sk_finale":88,"sk_firestorm":89,"sk_freeze":90,"sk_genesis":91,"sk_groundpound":92,"sk_grove":93,"sk_heal":94,"sk_holyguard":95,"sk_hwaryeon":96,"sk_icefort":97,"sk_ishtar":98,"sk_issen":99,"sk_juggle":100,"sk_kafheal":101,"sk_leafrain":102,"sk_lotusfan":103,"sk_meteor":104,"sk_pierce":105,"sk_poison":106,"sk_pollyheal":107,"sk_pompom":108,"sk_purify":109,"sk_pyre":110,"sk_rage":111,"sk_rain":112,"sk_raindrops":113,"sk_rapid":114,"sk_revive":115,"sk_rosebarr":116,"sk_rosebloom":117,"sk_samdo":118,"sk_slash3":119,"sk_smash":120,"sk_song":121,"sk_starharp":122,"sk_storm":123,"sk_taunt":124,"sk_thunderfall":125,"sk_vow":126,"sk_wall":127,"sk_whirl":128,"sk_whirlpool":129,"sk_yinyang":130,"st_armBreak":131,"st_atkUp":132,"st_burn":133,"st_cheer":134,"st_defending":135,"st_freeze":136,"st_poison":137,"st_rage":138,"st_regen":139,"st_shield":140,"st_slow":141,"st_stun":142,"st_taunt":143,"st_thorns":144,"st_thunder":145,"st_wall":146,"staff":147,"stone":148,"sweet":149,"sword":150,"wheat":151,"wood":152,"sk_tideguard":153,"sk_rinacut":154,"sk_kailcut":155,"sk_heartshot":162,"sk_angelbless":163,"sk_doccure":164,"sk_goldmelody":165,"sk_spadeace":166,"sk_shadowmark":167,"sk_gentleward":168,"sk_bearward":169,"sk_rapidshot":170,"sk_foxfan":103,"sk_lilyoath":99,"sk_sakurablessing":109,"sk_fandance":103,"sk_summerwave":113,"sk_rainbowcanvas":98,"sk_shadowfinale":167,"sk_specialcheer":108,"sk_lazynap":94,"sk_foxwind":105,"g_gold":156,"g_silver":157,"g_blue":158,"g_purple":159,"g_red":160,"g_green":161,"cbar":171,"gbar":172,"sbar":173,"sk_starfall":174,"sk_nursecare":175,"sk_barricade":176,"sk_warmcheer":177,"sk_photonslash":178,"sk_studylog":179,"sk_dinofriends":180,"sk_ironapprove":181,"sk_stagepeak":182,"sk_groundfist":183,"sk_curtaincall":184,"sk_thundergrind":185,"sk_bigdeduce":186};function icoDraw(x,n,dx,dy,w,h){const i=ICI[n],im=GIMG('assets/i/atlas_v15.png?v=4');if(i==null||!im.complete||!im.naturalWidth)return false;x.drawImage(im,(i%16)*64,Math.floor(i/16)*64,64,64,dx,dy,w,h);return true}
const IIMAP={coin:'gold',potato:'potato',sweet:'sweet',ore:'ironore'};for(const k of ['inn','tavern','forge','clinic','alchemy','guild','farm','train','shop','kitchen','store'])IIMAP[k]='fac_'+k;
const icon=n=>IIMAP[n]?'assets/i/'+IIMAP[n]+'.png':n==='spirit'?mong24().url:spr('i:'+n,ICG[n==='sunset'?'sun':n],{...ICP,...(ICX[n]||{})}).url;
const ic=(n,alt)=>`<img class="px ic" src="${icon(n)}" alt="${alt||''}">`;
const II=(k,c='')=>{const i=ICI[k];return i==null?`<img class="ii ${c}" src="${ICB}" alt="">`:`<img class="ii ${c}" src="${ICB}" alt="" style="background:url(assets/i/atlas_v15.png?v=4) ${(i%16)/15*100}% ${Math.floor(i/16)/11*100}%/1600% 1200%">`};

const BUILD=[
 {id:'inn',n:'여관',d:'파티 편성 · 휴식'},{id:'tavern',n:'주점',d:'용병 고용'},{id:'clinic',n:'편의점 24',d:'물약 · 생활용품'},
 {id:'forge',n:'대장간',d:'장비 강화'},{id:'farm',n:'농장',d:'아침 수확'},{id:'guild',n:'길드 본부',d:'길드마스터 도야 · 주간 세금'},{id:'alchemy',n:'마법·잡화점',d:'약초로 물약 달이기'},{id:'cave',n:'던전 입구',d:'지하 미궁'}];
let TW=400,TH=256,OX=200,OY=48,TS=1;
function sizeTown(){TS=Math.min(6,Math.max(1,Math.ceil(innerWidth*(window.devicePixelRatio||1)/400)));const W=innerWidth,H=Math.max(240,innerHeight),ar=W/H;if(ar>=400/256){TH=256;TW=Math.round(256*ar);OX=Math.round(TW/2);OY=48}else{TW=400;TH=Math.round(400/ar);OX=200;OY=48+Math.round((TH-256)/2)}return[W,H]}
const iso=(x,y,z=0)=>[Math.round(OX+(x-y)*8),Math.round(OY+(x+y)*4-z)];
let seed=7;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const BLD=[
 {id:'inn',x:3,y:8,w:4,d:4,H:26,rh:14,wall:'#dcc79c',wallD:'#b39d72',roof:'#b0472f',roofD:'#7e2f1e',mat:'wood',sign:'bed',two:1},
 {id:'tavern',x:8,y:3,w:4,d:3,H:18,rh:12,wall:'#a07450',wallD:'#7a5434',roof:'#6e3c80',roofD:'#4a2658',mat:'wood',sign:'mug'},
 {id:'forge',x:18,y:4,w:4,d:4,H:16,rh:10,wall:'#8e8a83',wallD:'#6c6862',roof:'#4a4a54',roofD:'#2f2f37',mat:'stone',chim:1,furn:1},
 {id:'clinic',x:4,y:18,w:4,d:4,H:18,rh:12,wall:'#f0e9db',wallD:'#cfc6b4',roof:'#3a7aa8',roofD:'#285878',mat:'frame',sign:'cross'},
 {id:'farm',x:23,y:14.6,w:3,d:2,H:12,rh:9,wall:'#b07a48',wallD:'#8a5a32',roof:'#c9a13b',roofD:'#9a7a24',mat:'wood'},
 {id:'guild',x:18,y:9,w:4,d:4,H:24,rh:12,wall:'#c8c0b0',wallD:'#9a9284',roof:'#2a4a8a',roofD:'#1a3060',mat:'stone',two:1,flag:1},
 {id:'alchemy',x:8,y:22,w:3,d:3,H:16,rh:11,wall:'#cfc0dc',wallD:'#a898b8',roof:'#5a3a8a',roofD:'#3a2460',mat:'frame',chim:1}];
let ST=null,HULL={},DYN={},WALK=[],HOV=null,TA=0,TT=0,PH=[],DH=[];
const TNAME={inn:'여관',tavern:'주점',clinic:'편의점 24',forge:'대장간',farm:'농장',cave:'던전 입구',guild:'길드 본부',house1:'주민의 집',alchemy:'마법·잡화점'};
function pr(id,n,x,y,w,h){const [sx,sy]=iso(x,y);PH.push({id,n,r:[sx-w/2,sy-h,w,h+2]})}
function tileAt(x,y){
 if(x<0||y<0||x>27||y>27)return'forest';
 if(x<=4&&y<=4)return'rock';
 if(x>=10&&x<=17&&y>=10&&y<=17)return'plaza';
 if(x>=16&&x<=25&&y>=17&&y<=25)return x%2?'soil2':'soil';
 if(x===13||x===14||y===13||y===14)return'road';
 if(Math.abs(x-y)<=1&&x>=4&&x<=12)return'road';
 return'grass';
}
function dia(c,sx,sy,col){c.fillStyle=col;for(let i=0;i<8;i++){const hw=i<4?2*(i+1):2*(8-i);c.fillRect(sx-hw,sy+i,hw*2,1)}}
function poly(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
function blob(c,cx,cy,r,col){c.fillStyle=col;for(let y=-r;y<=r;y++){const hw=Math.round(Math.sqrt(r*r-y*y));c.fillRect(Math.round(cx-hw),Math.round(cy+y),hw*2,1)}}
function hull(pts){pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];
 for(const p of pts){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}
 for(const p of pts.reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}
 return lo.slice(0,-1).concat(up.slice(0,-1))}
function inPoly(p,h){let ins=false;for(let i=0,j=h.length-1;i<h.length;j=i++){const [xi,yi]=h[i],[xj,yj]=h[j];if((yi>p[1])!==(yj>p[1])&&p[0]<(xj-xi)*(p[1]-yi)/(yj-yi)+xi)ins=!ins}return ins}
/* 세로 벽면: a,b는 바닥선 두 점(화면 좌표) */
function wall(c,a,b,H,col,mat,dk){
 const pts=[a,b,[b[0],b[1]-H],[a[0],a[1]-H]];poly(c,pts,col);
 c.save();c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();
 c.fillStyle=dk;
 if(mat==='wood')for(let z=3;z<H;z+=3){const n=Math.max(Math.abs(b[0]-a[0]),1);for(let i=0;i<=n;i++){c.fillRect(Math.round(a[0]+(b[0]-a[0])*i/n),Math.round(a[1]+(b[1]-a[1])*i/n-z),1,1)}}
 if(mat==='stone'){for(let i=0;i<70;i++){const t=rnd(),z=rnd()*H;c.fillRect(Math.round(a[0]+(b[0]-a[0])*t),Math.round(a[1]+(b[1]-a[1])*t-z),2,1)}}
 if(mat==='frame'){c.fillStyle='#6a4a2e';for(const t of [0,.5,1]){const x=Math.round(a[0]+(b[0]-a[0])*t),y=Math.round(a[1]+(b[1]-a[1])*t);c.fillRect(x-1,y-H,2,H)}
  const n=Math.abs(b[0]-a[0]);for(let i=0;i<=n;i++){c.fillRect(Math.round(a[0]+(b[0]-a[0])*i/n),Math.round(a[1]+(b[1]-a[1])*i/n-H+1),1,2)}}
 c.restore();
 c.fillStyle='#00000040';const n=Math.abs(b[0]-a[0]);for(let i=0;i<=n;i++)c.fillRect(Math.round(a[0]+(b[0]-a[0])*i/n),Math.round(a[1]+(b[1]-a[1])*i/n)-2,1,2);
}
/* 벽면 위 사각형(창문·문): 앞왼쪽 면(y+d)에서 t=x 위치 */
function onL(c,b,t0,t1,z0,z1,col){poly(c,[iso(b.x+t0,b.y+b.d,z0),iso(b.x+t1,b.y+b.d,z0),iso(b.x+t1,b.y+b.d,z1),iso(b.x+t0,b.y+b.d,z1)],col)}
function onR(c,b,t0,t1,z0,z1,col){poly(c,[iso(b.x+b.w,b.y+t0,z0),iso(b.x+b.w,b.y+t1,z0),iso(b.x+b.w,b.y+t1,z1),iso(b.x+b.w,b.y+t0,z1)],col)}
function windowL(c,b,t,z){onL(c,b,t-.05,t+.75,z-1,z+7,'#3a2a1c');onL(c,b,t,t+.7,z,z+6,'#f6d67e');onL(c,b,t+.32,t+.38,z,z+6,'#3a2a1c')}
function windowR(c,b,t,z){onR(c,b,t-.05,t+.75,z-1,z+7,'#3a2a1c');onR(c,b,t,t+.7,z,z+6,'#e8c46a');onR(c,b,t+.32,t+.38,z,z+6,'#3a2a1c')}
// 마을 건물 그림 (없는 건물은 기존 도형 그대로)
const BSPR={inn:'b_house',tavern:'b_timber',forge:'b_forge',clinic:'b_church',alchemy:'b_magic',guild:'b_castle',farm:'b_mill',train:'b_fort',shop:'b_market'};
const BIA={};function BIMG(n){if(!BIA[n]){const im=new Image();im.onload=()=>{if(SCREEN==='village'&&typeof buildTown==='function'){try{buildTown()}catch(e){}}};im.src='assets/b/'+n+'.png';BIA[n]=im}return BIA[n]}
function bSprite(c,b){const n=BSPR[b.id];if(!n)return false;const im=BIMG(n);if(!im.complete||!im.naturalWidth)return false;
 const {x,y,w,d}=b,L=iso(x,y+d),Rr=iso(x+w,y),Bt=iso(x+w,y+d),cx=(L[0]+Rr[0])/2,fw=Rr[0]-L[0],sw0=fw*(b.id==='guild'?1.2:1.08),sh0=sw0*im.naturalHeight/im.naturalWidth,kk=Math.min(1,fw*1.05/sh0),sw=sw0*kk,sh=sh0*kk,by=Bt[1]+3;
 c.save();c.fillStyle='#00000030';c.beginPath();c.ellipse(cx+3,by-fw*.22,fw*.52,fw*.26,0,0,7);c.fill();c.imageSmoothingEnabled=true;c.drawImage(im,cx-sw/2,by-sh,sw,sh);c.restore();
 if(b.lv>=2){c.fillStyle=['','#7ab8ff','#7ad67a','#c07ae8','#ffb040'][b.lv-1];c.fillRect(cx+sw*.38,by-sh*.95,4,3);c.fillStyle='#3a2a1c';c.fillRect(cx+sw*.38-1,by-sh*.95,1,10)}
 if(b.chim||b.id==='forge')(DYN.smoke=DYN.smoke||[]).push([cx+sw*.12,by-sh*.95]);
 if(b.id)HULL[b.id]=hull([[cx-sw/2,by],[cx+sw/2,by],[cx+sw/2,by-sh],[cx-sw/2,by-sh]]);return true}
function building(c,b){if(bSprite(c,b))return;building0(c,b);const {x,y,w,d,H,rh}=b,ry=y+d/2;
 if(b.lv>=5){c.strokeStyle='#ffd34a';c.lineWidth=1;c.beginPath();const p1=iso(x-.35,ry,H+rh),p2=iso(x+w+.35,ry,H+rh);c.moveTo(p1[0]+.5,p1[1]+.5);c.lineTo(p2[0]+.5,p2[1]+.5);c.stroke()}
 if(b.lv>=2){const [px,py]=iso(x+.2,y+d,0);c.fillStyle='#5a3a22';c.fillRect(px-1,py-14,1,14);c.fillStyle=['','#7ab8ff','#7ad67a','#c07ae8','#ffb040'][b.lv-1];c.fillRect(px,py-14,4,3)}}
function building0(c,b){
 const {x,y,w,d,H,rh}=b,o=.35,ry=y+d/2;
 poly(c,[iso(x,y+d),iso(x+w,y+d),iso(x+w,y),iso(x+w+1.3,y+.3),iso(x+w+1.3,y+d+.3),iso(x+1.3,y+d+.3)],'#00000030');
 wall(c,iso(x,y+d),iso(x+w,y+d),H,b.wall,b.mat,b.wallD);
 wall(c,iso(x+w,y+d),iso(x+w,y),H,b.wallD,b.mat,'#00000033');
 onL(c,b,w/2-.4,w/2+.4,0,11,'#4a2e1a');onL(c,b,w/2-.32,w/2+.32,0,10,'#6e4528');c.fillStyle='#e8c25a';const kn=iso(x+w/2+.2,y+d,5);c.fillRect(kn[0],kn[1],1,1);
 for(const t of [.5,w-1.2])windowL(c,b,t,H-12);if(b.two)for(const t of [.5,w-1.2])windowL(c,b,t,4);
 windowR(c,b,d/2-.35,H-12);if(b.two)windowR(c,b,d/2-.35,4);
 if(b.furn){onR(c,b,.4,1.6,0,9,'#1a0f0a');DYN.furn=[iso(x+w,y+.4,0),iso(x+w,y+1.6,0)]}
 const back=[iso(x-o,y-o,H),iso(x+w+o,y-o,H),iso(x+w+o,ry,H+rh),iso(x-o,ry,H+rh)];
 const front=[iso(x-o,ry,H+rh),iso(x+w+o,ry,H+rh),iso(x+w+o,y+d+o,H-1),iso(x-o,y+d+o,H-1)];
 poly(c,back,b.roofD);
 poly(c,[iso(x+w,y,H),iso(x+w,y+d,H),iso(x+w,ry,H+rh)],b.wallD);
 poly(c,front,b.roof);
 c.fillStyle=b.roofD;for(let k=1;k<5;k++){const t=k/5,L=[front[0][0]+(front[3][0]-front[0][0])*t,front[0][1]+(front[3][1]-front[0][1])*t],Rr=[front[1][0]+(front[2][0]-front[1][0])*t,front[1][1]+(front[2][1]-front[1][1])*t];const n=Math.abs(Rr[0]-L[0]);for(let i=0;i<=n;i++)c.fillRect(Math.round(L[0]+(Rr[0]-L[0])*i/n),Math.round(L[1]+(Rr[1]-L[1])*i/n),1,1)}
 c.fillStyle='#ffffff30';{const n=Math.abs(front[1][0]-front[0][0]);for(let i=0;i<=n;i++)c.fillRect(Math.round(front[0][0]+(front[1][0]-front[0][0])*i/n),Math.round(front[0][1]+(front[1][1]-front[0][1])*i/n),1,1)}
 if(b.chim){const cx=x+w*.72,cy=y+d*.3,z0=H+rh*.45,h=12;poly(c,[iso(cx,cy+.6,z0),iso(cx+.6,cy+.6,z0),iso(cx+.6,cy+.6,z0+h),iso(cx,cy+.6,z0+h)],'#7a6a5a');poly(c,[iso(cx+.6,cy+.6,z0),iso(cx+.6,cy,z0),iso(cx+.6,cy,z0+h),iso(cx+.6,cy+.6,z0+h)],'#5a4c40');poly(c,[iso(cx,cy,z0+h),iso(cx+.6,cy,z0+h),iso(cx+.6,cy+.6,z0+h),iso(cx,cy+.6,z0+h)],'#2a201a');(DYN.smoke=DYN.smoke||[]).push(iso(cx+.3,cy+.3,z0+h+2))}
 if(b.flag){const [px,py]=iso(x+w/2,ry,H+rh);c.fillStyle='#3a2a1c';c.fillRect(px,py-22,1,22);DYN.flag=[px+1,py-22];
  const [gx,gy]=iso(x+w/2,y+d,H-6);c.fillStyle='#1a3060';c.fillRect(gx-4,gy-2,9,14);c.fillStyle='#2a4a8a';c.fillRect(gx-3,gy-1,7,12);c.fillStyle='#e8c25a';c.fillRect(gx,gy+2,1,6);c.fillRect(gx-2,gy+4,5,1);c.fillStyle='#1a3060';c.fillRect(gx-3,gy+11,2,2);c.fillRect(gx+2,gy+11,2,2)}
 if(b.sign){const [sx,sy]=iso(x+w-.6,y+d+.5,H-4);c.fillStyle='#3a2a1c';c.fillRect(sx-1,sy-3,8,1);c.fillRect(sx,sy-3,1,3);c.fillStyle='#8a5a2b';c.fillRect(sx-4,sy,10,8);c.fillStyle='#5a3a1c';c.fillRect(sx-4,sy+7,10,1);
  if(b.sign==='bed'){c.fillStyle='#f0ece0';c.fillRect(sx-2,sy+3,6,2);c.fillStyle='#c94a3a';c.fillRect(sx-2,sy+2,2,1);c.fillRect(sx-2,sy+5,1,1);c.fillRect(sx+3,sy+5,1,1)}
  if(b.sign==='mug'){c.fillStyle='#e8c25a';c.fillRect(sx-1,sy+2,4,5);c.fillStyle='#fff';c.fillRect(sx-1,sy+1,4,1);c.fillStyle='#e8c25a';c.fillRect(sx+3,sy+3,1,2)}
  if(b.sign==='cross'){c.fillStyle='#f4f0e8';c.fillRect(sx-4,sy,10,8);c.fillStyle='#d93b3b';c.fillRect(sx,sy+1,2,6);c.fillRect(sx-2,sy+3,6,2)}}
 if(b.id)HULL[b.id]=hull([iso(x,y),iso(x+w,y),iso(x+w,y+d),iso(x,y+d),...back,...front]);
}
function tree(c,x,y,dk){const [sx,sy]=iso(x+.5,y+.5);
 c.fillStyle='#00000035';c.fillRect(sx-5,sy,10,2);c.fillRect(sx-3,sy+2,6,1);
 if(rnd()<.35){const g=dk?['#183a1e','#22502a']:['#24582a','#357a34'];c.fillStyle='#4a3020';c.fillRect(sx-1,sy-4,2,5);
  for(let k=0;k<3;k++){const yy=sy-6-k*5,hw=7-k*2;for(let i=0;i<7;i++){c.fillStyle=i<2?g[1]:g[0];const ww=Math.round(hw*(i+1)/7);c.fillRect(sx-ww,yy-6+i,ww*2,1)}}return}
 const g=dk?['#1d4422','#285a2a','#36702f']:['#2f6b2a','#3f8a35','#5aa848'];
 c.fillStyle='#5a3a22';c.fillRect(sx-1,sy-6,2,7);blob(c,sx,sy-11,7,g[0]);blob(c,sx-1,sy-13,5,g[1]);blob(c,sx-3,sy-15,2,g[2]);
 if(!dk&&rnd()<.3){c.fillStyle='#d94a4a';c.fillRect(sx+2,sy-10,1,1);c.fillRect(sx-3,sy-8,1,1)}
}
function buildTown(){
 seed=7;HULL={};PH=[];DYN={smoke:[],torch:[],lamp:[]};
 ST=document.createElement('canvas');ST.width=TW*TS;ST.height=TH*TS;const c=ST.getContext('2d');c.scale(TS,TS);
 c.fillStyle='#1d3a20';c.fillRect(0,0,TW,TH);
 const ripe=S.phase==='morning'&&!S.farmed;
 for(let s=-80;s<=140;s++)for(let x=-50;x<=80;x++){const y=s-x;if(y<-50||y>80)continue;const [sx,sy]=iso(x,y);if(sx<-10||sx>TW+10||sy<-10||sy>TH+4)continue;
  const t=tileAt(x,y),r=rnd();
  const col={forest:r<.5?'#24442a':'#284a2c',grass:r<.4?'#5f9a3e':r<.8?'#66a243':'#5a9238',road:r<.5?'#b89a6a':'#ae9060',plaza:(x+y)%2?'#a4a198':'#97948b',soil:'#6a4428',soil2:'#5c3a22',rock:'#6a6660'}[t];
  dia(c,sx,sy,col);
  if(t==='grass'&&r<.5){c.fillStyle=r<.25?'#7ab84e':'#4f8632';c.fillRect(sx-4+(r*80|0)%8,sy+2+(r*50|0)%4,1,2)}
  if(t==='grass'&&r>.94){c.fillStyle=['#f4e06a','#f0f0f0','#e86a8a','#a88af0'][(r*1000|0)%4];c.fillRect(sx-2,sy+3,1,1);c.fillRect(sx+3,sy+5,1,1)}
  if(t==='plaza'){c.fillStyle='#7d7a72';c.fillRect(sx,sy+1,1,6)}
  if(t==='road'&&r<.2){c.fillStyle='#8f7650';c.fillRect(sx-3,sy+4,2,1)}
  if(t==='soil'||t==='soil2'){c.fillStyle='#3e7a2e';for(const dx of [-4,0,4]){c.fillRect(sx+dx,sy+2,1,3);c.fillRect(sx+dx-1,sy+3,3,1)}if(ripe){c.fillStyle='#b8874a';for(const dx of [-4,0,4])c.fillRect(sx+dx-1,sy+5,2,1)}}
 }
 const occ=new Set();const mark=(x0,y0,w,d,m)=>{for(let y=Math.floor(y0)-m;y<y0+d+m;y++)for(let x=Math.floor(x0)-m;x<x0+w+m;x++)occ.add(x+','+y)};
 BLD.forEach(b=>mark(b.x,b.y,b.w,b.d,1));mark(0,0,5,5,1);mark(16,17,10,9,2);
 const obj=[];
 for(const b of BLD)obj.push({k:b.x+b.y+(b.w+b.d)/2,f:()=>building(c,b)});
 obj.push({k:4,f:()=>cliff(c)});
 for(let y=-50;y<80;y++)for(let x=-50;x<80;x++){const t=tileAt(x,y);
  if(t==='forest'){const [sx,sy]=iso(x,y);if(sx>-16&&sx<TW+16&&sy>-30&&sy<TH+10&&((x*7+y*13)%5<3))obj.push({k:x+y+1,f:()=>tree(c,x,y,1)})}
  else if(t==='grass'&&!occ.has(x+','+y)){const edge=x<=1||y<=1||x>=26||y>=26;const h=((x*31+y*17)%11);if(edge?h<6:h===0&&(x+y)%3===0)obj.push({k:x+y+1,f:()=>tree(c,x,y,0)})}}
 for(let x=16;x<=26;x++){obj.push({k:x+16.6,f:()=>post(c,x,16.8,x<26?[x+1,16.8]:null)});obj.push({k:x+26.4,f:()=>post(c,x,26.2,x<26?[x+1,26.2]:null)})}
 for(let y=17;y<=26;y++){if(y===21||y===22){continue}obj.push({k:y+15.8,f:()=>post(c,15.8,y,y<26?[15.8,y+1]:null)});obj.push({k:y+26.2,f:()=>post(c,26.2,y,y<26?[26.2,y+1]:null)})}
 obj.push({k:42,f:()=>scarecrow(c,20.5,21.5)});
 obj.push({k:27,f:()=>well(c,13.5,13.5)});
 for(const [x,y] of [[10.3,10.3],[17.7,10.3],[10.3,17.7],[17.7,17.7]])obj.push({k:x+y,f:()=>lamp(c,x,y)});
 obj.push({k:27.5,f:()=>board(c,11.2,16.3)});
 for(const [x,y] of barrelPos())obj.push({k:x+y,f:()=>barrel(c,x,y)});
 {const [ax,ay]=anvilPos();obj.push({k:ax+ay,f:()=>anvil(c,ax,ay)})}
 obj.sort((a,b)=>a.k-b.k).forEach(o=>o.f());
 pr('scare','허수아비',20.5,21.5,12,20);pr('well','우물',13.5,13.5,20,23);pr('board','의뢰 게시판',11.2,16.3,15,18);pr('anvil','모루',...anvilPos(),10,9);
 for(const [x,y] of barrelPos())pr('barrel','술통',x,y,8,10);
 pr('doya','길드마스터 도야 · 화염술사',20.2,13.7,14,15);
 for(const [x,y] of [[10.3,10.3],[17.7,10.3],[10.3,17.7],[17.7,17.7]])pr('lamp','가로등',x,y,6,18);
 HULL.farm=hull([...HULL.farm,iso(16,17),iso(26,17),iso(26,26),iso(16,26)]);
 WALK=[{a:[13.5,0],b:[13.5,27],t:0,v:.006,col:'#3a5aa8'},{a:[0,13.6],b:[27,13.6],t:.4,v:.005,col:'#a83a3a'},{a:[12,12],b:[5,5],t:.2,v:.008,col:'#6a8a3a'},{a:[14.2,2],b:[14.2,24],t:.7,v:.004,col:'#8a5aa8'}];
}
function cliff(c){
 const x=0,y=0,w=4.6,d=4.6,H=46;
 poly(c,[iso(x,y+d),iso(x+w,y+d),iso(x+w,y+d,H),iso(x,y+d,H)],'#6e6a64');
 poly(c,[iso(x+w,y+d),iso(x+w,y),iso(x+w,y,H),iso(x+w,y+d,H)],'#56524c');
 poly(c,[iso(x,y,H),iso(x+w,y,H),iso(x+w,y+d,H),iso(x,y+d,H)],'#4f7a3a');
 for(let i=0;i<60;i++){const t=rnd(),z=rnd()*H;const L=rnd()<.5;const p=L?iso(x+w*t,y+d,z):iso(x+w,y+d*t,z);c.fillStyle=rnd()<.5?'#00000030':'#ffffff18';c.fillRect(p[0],p[1],3,1)}
 for(let i=0;i<10;i++){const p=iso(x+w*rnd(),y+d,H);blob(c,p[0],p[1],2,'#3f6a30')}
 const C=iso(x+w,y+d);c.save();c.beginPath();c.rect(0,0,TW,C[1]+1);c.clip();
 blob(c,C[0],C[1]-10,13,'#4a4640');blob(c,C[0],C[1]-9,10,'#16110e');blob(c,C[0],C[1]-4,8,'#0a0706');c.restore();
 c.fillStyle='#2a221c';c.fillRect(C[0]-6,C[1]-2,12,2);
 for(const p of [iso(x+w,y+d-1.9),iso(x+w-1.9,y+d)]){c.fillStyle='#3a2a1c';c.fillRect(p[0],p[1]-10,1,10);DYN.torch.push([p[0],p[1]-12])}
 HULL.cave=hull([iso(x,y+d),iso(x+w,y+d),iso(x+w,y),iso(x,y,H),iso(x+w,y,H),iso(x+w,y+d,H),iso(x,y+d,H),[C[0],C[1]+2]]);
}
function post(c,x,y,nx){const [sx,sy]=iso(x,y);c.fillStyle='#6a4a2a';c.fillRect(sx,sy-6,1,6);if(nx){const [ex,ey]=iso(...nx);c.fillStyle='#8a6a3a';const n=Math.abs(ex-sx);for(let i=0;i<=n;i++){c.fillRect(Math.round(sx+(ex-sx)*i/n),Math.round(sy-5+(ey-sy)*i/n),1,1);c.fillRect(Math.round(sx+(ex-sx)*i/n),Math.round(sy-2+(ey-sy)*i/n),1,1)}}}
function scarecrow(c,x,y){const [sx,sy]=iso(x,y);c.fillStyle='#6a4a2a';c.fillRect(sx,sy-14,1,14);c.fillRect(sx-5,sy-11,11,1);c.fillStyle='#c9a13b';c.fillRect(sx-2,sy-18,5,4);c.fillStyle='#8a3a2a';c.fillRect(sx-3,sy-19,7,1);c.fillStyle='#4a6aa8';c.fillRect(sx-2,sy-11,5,5)}
function well(c,x,y){const [sx,sy]=iso(x,y);{const im=BIMG('b_fount');if(im.complete&&im.naturalWidth){const w=40,h=w*im.naturalHeight/im.naturalWidth;c.imageSmoothingEnabled=true;c.drawImage(im,sx-w/2,sy+6-h,w,h);return}}blob(c,sx,sy,7,'#7a766e');blob(c,sx,sy-1,6,'#8e8a82');blob(c,sx,sy-1,4,'#2a4a6a');c.fillStyle='#5a3a22';c.fillRect(sx-6,sy-16,1,14);c.fillRect(sx+5,sy-16,1,14);poly(c,[[sx-9,sy-15],[sx,sy-21],[sx+9,sy-15]],'#8a3a2a');c.fillStyle='#3a2a1c';c.fillRect(sx-5,sy-13,10,1);c.fillRect(sx,sy-12,1,5)}
function lamp(c,x,y){const [sx,sy]=iso(x,y);c.fillStyle='#2a221c';c.fillRect(sx,sy-14,1,14);c.fillRect(sx-1,sy-17,3,3);DYN.lamp.push([sx,sy-16])}
function board(c,x,y){const [sx,sy]=iso(x,y);c.fillStyle='#5a3a22';c.fillRect(sx-5,sy-12,1,12);c.fillRect(sx+5,sy-12,1,12);c.fillStyle='#8a5a2b';c.fillRect(sx-6,sy-16,13,8);c.fillStyle='#f0e6c8';c.fillRect(sx-4,sy-15,3,4);c.fillRect(sx,sy-14,4,3);c.fillStyle='#d9483b';c.fillRect(sx-3,sy-15,1,1)}
