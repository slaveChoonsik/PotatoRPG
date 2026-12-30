/* ===================== 서브퀘 #18·#19·#20·#37·#56·#57·#58 공용 (2026-12-31) =====================
   ① 공용 대머리 16명(사용자 그림 한 장, 앞모습 1칸) assets/npc/pc/c0~15.png + 얼굴 f0~15.png — tools/npcpc/cut.py.
      배우 EPA.pc0~15(걷기 칸이 없어 걸을 땐 미끄러지듯 + 통통 튀기), 대사 PCF(k,t,이름). pcPick(Q,키,빼기)로 무작위 한 명을 골라 저장.
   ② sqAuto(c): 장소에 들어온 뒤 1.5초 동안 다른 장면이 없으면 자동으로 시작하는 퀘스트(#18·#20·#37).
      그날 그 장소에서 다른 퀘스트 장면이 먼저 돌았으면 그날은 건너뜀(S.sqBlk[id]) = 「다른 이벤트가 있으면 다음 날로」.
   ③ sqWpnGive: 퀘스트 보상 무기(대장간 무기와 같은 공식 mkWpn) + 획득 창. */
for(let k=0;k<16;k++){EPA['pc'+k]={im:'assets/npc/pc/c'+k+'.png?v=1',cw:200,ch:200,ref:186,foot:6,runR:1,F:{idle:[0],stand:[0],front:[0],back:[0],side:[0],run:[0],fw:[0],bw:[0]}};WALKERS['pc'+k]=1}
const PCF=(k,t,n='대머리')=>({n,f:'assets/npc/pc/f'+k+'.png?v=1',t});
const pcPick=(Q,key='pc',not=[])=>{if(!Q)return key==='pc2'?1:0;/* 아직 시작 전(지난 이야기 스크립트 화면 등) */if(Q[key]==null||not.includes(Q[key])){const L=[...Array(16).keys()].filter(i=>!not.includes(i));Q[key]=L[Math.floor(Math.random()*L.length)];save()}return Q[key]};
/* 걷기 칸이 없는 배우는 움직이는 동안 통통 튐 */
{const _c=cutDraw;cutDraw=function(x,r,t,layer){const sv=[];try{for(const id in CUT.acts){const a=CUT.acts[id];if(a&&typeof a.k==='string'&&/^pc\d+$/.test(a.k)&&CUT.mv&&CUT.mv.some(m=>m.who===id)){sv.push([a,a.y]);a.y-=Math.abs(Math.sin(t/90))*.006}}}catch(e){}
 try{return _c.apply(this,arguments)}finally{for(const[a,y]of sv)a.y=y}}}

const SQAUTO=[];
function sqAuto(c){SQAUTO.push(Object.assign({t:0,pan0:null},c));return c}
function sqAutoPoll(){try{if(typeof S==='undefined'||!S||!S.roster||typeof T2==='undefined')return;S.sq=S.sq||{};S.sqBlk=S.sqBlk||{};const pan=SCREEN==='village'&&!D?T2.pan:null,now=performance.now();
 for(const c of SQAUTO){if(pan!==c.pan0){c.pan0=pan;c.t=now}
  let Q=S.sq[c.id];if(!Q){if(!c.open())continue;Q=S.sq[c.id]={st:'AVAILABLE',openDay:S.day};save()}
  if(Q.done)continue;
  if(pan===c.pan&&(CUT.on||SQ.busy)&&Q.st==='AVAILABLE'&&!c.run&&S.sqBlk[c.id]!==S.day){S.sqBlk[c.id]=S.day;save()}
  if(!SQ.busy)c.run=0;
  if(pan!==c.pan||CUT.on||SQ.busy||!sqFree()||!sqVil()||now-c.t<1500)continue;
  const f=c.next(Q);if(!f)continue;
  if(Q.st==='AVAILABLE'&&S.sqBlk[c.id]===S.day)continue;
  c.run=1;sqRun(f);return}}catch(e){console.error('sqAutoPoll',e)}}
setInterval(sqAutoPoll,400);

/* 보상 무기: 레시피 rid, 별 st, 이름(임시), 그림 */
function sqWpnMake(rid,st,name,pic,tag){const it=mkWpn(RECIPE.find(r=>r.id===rid),st);Object.assign(it,{name,pic,[tag]:1});S.items.push(it);save();return it}
const sqWpnAcq=(st,img,it,desc)=>acqN(st,img,'★'.repeat(st)+' '+it.name+' × 1',desc+itTxt(it));
/* 영웅 키 → 첫 획득일(도감 기록) */
const uqDay=k=>{try{const d=dexSt().g;return d[k]==null?null:+d[k]}catch(e){return null}};
const hasUq=k=>S.roster.some(m=>m.uq===k)||uqDay(k)!=null;
const UQS=k=>(t)=>({n:UNIQ[k].name,f:UNIQ[k].face,t});
/* TEST 메뉴용: 영웅 한 명 받기(없을 때만) */
function giveUqT(k,lv=30){if(S.roster.some(m=>m.uq===k))return;const u=UNIQ[k],m=mk(u.base,lv);Object.assign(m,{name:u.name,job:u.job,uq:k,qk:[],gr:u.gr});m.hp=stats(m).hp;S.roster.push(m);try{dexSync()}catch(e){}save()}
