/* ===== 확장 ③ 시설 · 본거지 건설 · 자원 · 상점 · 농장/식량 · 훈련장 · 연금 대기열 · 의뢰 · 일일 이벤트 ===== */
const RES={iore:'철광석',wood:'목재',stone:'석재',copper:'구리광석',cloth:'천',dust:'마법 가루',wheat:'밀',carrot:'당근',dried:'건조 약초',g_gold:'금광석',g_silver:'은광석',cbar:'구리괴',sbar:'은괴',gbar:'금괴',g_blue:'사파이어',g_purple:'자수정',g_red:'루비',g_green:'에메랄드'};
const RESD={g_gold:'탄광 금광맥. 대장간 제련소에서 금괴로',g_silver:'탄광 은광맥. 대장간 제련소에서 은괴로',cbar:'제련소에서 구리광석을 구운 것. 상위 시설 업그레이드 · 대장간 무기 제작(보조 금속)',sbar:'제련소에서 은광석을 구운 것. 대장간 무기 제작(보조 금속)',gbar:'제련소에서 금광석을 구운 것. 대장간 무기 제작(보조 금속)',g_blue:'탄광 사파이어 광맥',g_purple:'탄광 자수정 광맥',g_red:'탄광 루비 광맥',g_green:'탄광 에메랄드 광맥',wood:'숲 층 몬스터·보물상자·벌목 지점, 상점. 시설 건설·업그레이드',stone:'동굴 층 몬스터·광맥, 상점. 시설 건설·업그레이드',copper:'동굴 광맥. 대장간 제련소에서 구리괴로',cloth:'몬스터 드롭, 상점. 숙소·식당·상점 업그레이드',
 dust:'정수 부산물 분해·깊은 층. 마법·잡화점 가마솥 업그레이드',wheat:'농장. 식당 요리 재료',carrot:'농장. 식당 요리 재료',dried:'마법·잡화점 건조대. 정화제·강화 물약 재료'};
const fl=id=>(S.fac&&S.fac[id])||0;
/* 건물 기본 모양 · 위치 (core: 철거 불가) */
const BDEF={
 inn:{n:'숙소(여관)',core:1,...BLD.find(b=>b.id==='inn')},tavern:{n:'주점',core:1,...BLD.find(b=>b.id==='tavern')},forge:{n:'대장간',core:1,...BLD.find(b=>b.id==='forge')},
 clinic:{n:'편의점 24',core:1,...BLD.find(b=>b.id==='clinic')},farm:{n:'농장',core:1,fixed:1,...BLD.find(b=>b.id==='farm')},guild:{n:'길드 본부',core:1,...BLD.find(b=>b.id==='guild')},
 alchemy:{n:'마법·잡화점',core:1,...BLD.find(b=>b.id==='alchemy')},
 train:{n:'훈련장',id:'train',x:23,y:4,w:3,d:3,H:10,rh:7,wall:'#a8885a',wallD:'#7e6440',roof:'#8a3a2a',roofD:'#5e2618',mat:'wood',need:2},
 shop:{n:'상점',id:'shop',x:2,y:13,w:3,d:3,H:16,rh:10,wall:'#f0e0c0',wallD:'#c8b490',roof:'#2a8a6a',roofD:'#1c5e48',mat:'frame',need:1},
 kitchen:{n:'식당',id:'kitchen',x:22,y:9,w:3,d:3,H:16,rh:10,wall:'#e8d8b0',wallD:'#bfae86',roof:'#c0603a',roofD:'#8a3e22',mat:'frame',chim:1,need:2},
 store:{n:'창고',id:'store',x:12,y:22,w:3,d:3,H:14,rh:9,wall:'#8a6a4a',wallD:'#64482e',roof:'#5a6a3a',roofD:'#3e4a26',mat:'wood',need:4}};
const FAC={
 inn:{d:'밤 회복 · 농장 수확 시간 단축',eff:l=>`밤 회복 +${(l-1)*5}% · 수확 시간 -${(l-1)*6}%`},
 tavern:{d:'영웅 모집 (노예소환권 · 보스 영웅 드랍)',eff:l=>l<=1?'노예소환권 ★4 6% · ★5 1% · 보스 영웅 드랍 기본':`노예소환권 ★4 ${(6+.5*(l-1)).toFixed(1)}% · ★5 ${(1+.1*(l-1)).toFixed(1)}% · 보스 영웅 드랍 ×${(1+.1*(l-1)).toFixed(1)}`},
 forge:{d:'장비 제작',eff:l=>`제작 부위 ${[0,3,5,7,7,7][l]}종${l>=2?' · 상위 등급 확률 +'+(l-1)+'%':''}${l>=4?' · 전설 등급 제작 가능':''}`},
 clinic:{d:'물약 · 생활용품',eff:l=>'물약 · 생활용품 판매'},
 alchemy:{d:'약초 가공 · 물약 제작',eff:l=>`제작 대기열 ${l}칸 · 건조대 ${Math.ceil(l/2)+1}칸${l>=3?' · 제작 시간 1단계 단축':''}`},
 guild:{d:'길드 홀 · 시설 상한 · 부지',eff:l=>`다른 시설 최대 Lv.${Math.min(5,l+1)} · 부지 ${l}단계 · 경험치 +${(l-1)*3}%${l>=3?' · 특별 의뢰':''}`},
 farm:{d:'작물 재배',eff:l=>`밭 ${Math.min(9,5+Math.max(1,l))}칸 · 수확량 +${(l-1)*10}% · 황금 ${[0,1,3,5,7,7][Math.min(5,Math.max(1,l))]}%${l>=5?' · 왕감자·대왕감자':l>=3?' · 왕감자':''}`},
 train:{d:'용병 훈련',eff:l=>`훈련 ${l}명 · 밤마다 다음 레벨 경험치의 ${12+4*l}%${l>=3?' · 집중 훈련(능력치 특화)':''}`},
 shop:{d:'물건 사고팔기',eff:l=>`진열 ${4+l}종 · 할인 ${(l-1)*5}% · 3일마다 재고 갱신`},
 kitchen:{d:'요리 · 하루 버프 (춘식이 식당 요리실)',eff:l=>{const k=Math.max(1,l);return`요리 ${MEAL.filter(o=>o.lv<=k).length}종 · 요리 버프 +${(k-1)*10}%`}},
 store:{d:'장비 보관',eff:l=>`장비 보관 ${100+40*l}개 (기본 100)`}};
const facMax=id=>id==='guild'?5:Math.min(5,fl('guild')+1);
const guildNeed=t=>t*2-1; // 길드 본부 Lv.t 에 필요한 길드 레벨
function facCost(id,t){const core=BDEF[id].core,g=Math.round((core?70:90)*t*t*(t>=5?2.2:t>=4?1.6:1)),c={gold:g,wood:2+t*2,stone:t>=2?t*3:0};if(t>=3)c.cbar=(t-2)*2;if(t>=3&&['inn','kitchen','shop'].includes(id))c.cloth=(t-2)*3;if(t>=3&&id==='alchemy')c.dust=(t-2)*2;return c}
const costTxt=c=>Object.entries(c).filter(([k,v])=>v).map(([k,v])=>k==='gold'?`${v}골드`:`${RES[k]} ${v}`).join(' · ');
const haveRes=k=>k==='gold'?S.gold:(S.res[k]||0);
const canCost=c=>Object.entries(c).every(([k,v])=>haveRes(k)>=v);
const lackTxt=c=>Object.entries(c).filter(([k,v])=>haveRes(k)<v).map(([k,v])=>`${k==='gold'?'골드':RES[k]} ${v-haveRes(k)} 부족`).join(', ');
function payCost(c){for(const [k,v] of Object.entries(c)){if(k==='gold')S.gold-=v;else S.res[k]-=v}}
const stageOf=()=>Math.max(1,fl('guild'));const RAD=[0,9,10,11.5,13,15];
const STAGE=['','작은 농장','기본 용병 숙소','훈련장과 대장간','길드 본부','대규모 용병단 시설'];
/* 건물 목록(BLD) 동기화: 위치 · 회전 · 레벨 외형 */
function syncBLD(){setTimeout(syncTOBJ);BLD.length=0;for(const id of Object.keys(BDEF)){if(!fl(id))continue;const b={...BDEF[id],id},p=(S.pos||{})[id],lv=fl(id);
  if(p){b.x=p.x;b.y=p.y;if(p.r){const w=b.w;b.w=b.d;b.d=w}}
  b.lv=lv;b.H=BDEF[id].H+(lv-1)*3;if(lv>=3)b.two=1;if(lv>=4)b.flag=1;if(lv>=5)b.gold=1;BLD.push(b)}
 BUILD.length=0;for(const b of BUILD0)if(b.id==='cave'||fl(b.id))BUILD.push(b)}
function cellsOf(x,y,w,d){const c=[];for(let j=0;j<d;j++)for(let i=0;i<w;i++)c.push([x+i,y+j]);return c}
function canPlace(id,x,y,r){const B0=BDEF[id];let w=B0.w,d=B0.d;if(r){const t=w;w=d;d=t}const R_=RAD[stageOf()];
 for(const [cx,cy] of cellsOf(x,y,w,d)){if(cx<1||cy<1||cx>26||cy>26)return'마을 경계를 벗어나요';if(tileAt(cx,cy)!=='grass')return'길·광장·밭 위에는 지을 수 없어요';
  if(Math.max(Math.abs(cx+.5-14),Math.abs(cy+.5-14))>R_)return`아직 개척하지 않은 부지예요 (길드 본부를 올리면 넓어져요)`;
  if(BLD.some(b=>b.id!==id&&cx>=Math.floor(b.x)-1&&cx<b.x+b.w+1&&cy>=Math.floor(b.y)-1&&cy<b.y+b.d+1))return'다른 건물과 너무 붙어 있어요';
  if(TOBJ.some(o=>!['cave','farm','anvil','barrel','doya'].includes(o.id)&&o.p[0]===cx&&o.p[1]===cy))return'우물·게시판 자리예요'}
 const dx=Math.floor(x+w/2),dy=y+d;if(tileAt(dx,dy)==='forest'||tileAt(dx,dy)==='rock'||BLD.some(b=>b.id!==id&&dx>=b.x&&dx<b.x+b.w&&dy>=b.y&&dy<b.y+b.d))return'문 앞이 막혀요';
 return''}
/* 건설 모드 */
let BM=null;
function bmStart(id,mode){closeModal();const b=BLD.find(q=>q.id===id),p=(S.pos||{})[id];BM={id,mode,x:b?Math.floor(b.x):14,y:b?Math.floor(b.y):6,r:p&&p.r?1:0};if(!b){for(let y=2;y<26&&BM.x===14;y++)for(let x=2;x<26;x++)if(!canPlace(id,x,y,0)){BM.x=x;BM.y=y;break}}bmBar()}
function bmBar(){let el=$('#bmbar');if(!BM){if(el)el.remove();return}if(!el){el=document.createElement('div');el.id='bmbar';document.body.appendChild(el)}
 const why=canPlace(BM.id,BM.x,BM.y,BM.r),B0=BDEF[BM.id];
 el.innerHTML=`<b>${B0.n} ${BM.mode==='buy'?'짓기':'옮기기'}</b><small>${why?`<span style="color:#ff8a7a">${why}</span>`:'여기에 지을 수 있어요'} · 지도를 누르거나 방향키로 위치를 고르세요</small><div class="row"><button data-act="bmrot">회전</button><button class="pri" data-act="bmok" ${why?'disabled':''}>${BM.mode==='buy'?`짓기 · ${costTxt(facCost(BM.id,1))}`:'여기로 옮기기'}</button><button data-act="bmno">취소</button></div>`}
function bmDraw(c){if(!BM)return;const B0=BDEF[BM.id];let w=B0.w,d=B0.d;if(BM.r){const t=w;w=d;d=t}const ok=!canPlace(BM.id,BM.x,BM.y,BM.r),R_=RAD[stageOf()];
 for(let y=1;y<27;y++)for(let x=1;x<27;x++)if(Math.max(Math.abs(x+.5-14),Math.abs(y+.5-14))>R_){const [sx,sy]=iso(x,y);dia(c,sx,sy,'rgba(0,0,0,.28)')}
 for(const [x,y] of cellsOf(BM.x,BM.y,w,d)){const [sx,sy]=iso(x,y);dia(c,sx,sy,ok?'rgba(90,230,120,.55)':'rgba(255,80,70,.55)')}
 const [dx,dy]=iso(Math.floor(BM.x+w/2),BM.y+d);dia(c,dx,dy,'rgba(255,220,120,.45)')}
function bmKey(k){if(!BM)return false;const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[k];if(m){BM.x+=m[0];BM.y+=m[1];bmBar();return true}if(k==='r'||k==='R'){BM.r^=1;bmBar();return true}if(k==='Escape'){BM=null;bmBar();return true}return false}
/* 자원 획득 (던전) */
function dRes(k,n){D.runRes=D.runRes||{};D.runRes[k]=(D.runRes[k]||0)+n;return` · ${RES[k]} +${n}`}
function killRes(u){if(!D)return'';let t='';const fo=isForest(D.floor);if(Math.random()<(fo?.35:.22))t+=dRes('wood',1);if(Math.random()<(fo?.22:.3))t+=dRes('stone',1);if(Math.random()<.08)t+=dRes('cloth',1);/* 정수(마법 가루): 예전엔 8층 이상에서만 떨어져 6층까지인 던전(마트·테마)에선 사실상 안 나왔음 → 모든 던전에서. 보스 확정 */{const fin=u.boss&&(!DT()||D.floor>=DT().F)&&!D.raid,n=u.boss?(fin?2:1):Math.random()<(u.elite?.25:Math.min(.12,.05+D.floor*.008))?1:0;if(n)t+=dRes('dust',n)}if(u.elite||u.boss){t+=dRes('wood',2)+dRes('stone',2);if(Math.random()<.5)t+=dRes('copper',1)}return t}
/* 창고 용량 */
const storeCap=()=>100+40*fl('store');
/* 상점: 3일마다 재고 갱신 */
const SHOPPOOL=[{k:'res:wood',n:'목재 5개',p:40,f:()=>S.res.wood+=5},{k:'res:stone',n:'석재 5개',p:55,f:()=>S.res.stone+=5},{k:'res:cloth',n:'천 3개',p:60,f:()=>S.res.cloth+=3},{k:'res:copper',n:'구리광석 2개',p:90,f:()=>S.res.copper+=2,lv:2},
 {k:'pot:heal',n:'회복 물약',p:45,f:()=>S.pots.heal++},{k:'pot:rage',n:'투지의 영약',p:80,f:()=>S.pots.rage++,lv:2},{k:'food:p',n:'감자 5개',p:30,f:()=>S.food.p+=5},{k:'food:s',n:'고구마 3개',p:35,f:()=>S.food.s+=3},
 {k:'res:wheat',n:'밀 4묶음',p:30,f:()=>S.res.wheat+=4},{k:'herb:r',n:'붉은 약초 3개',p:45,f:()=>S.herbs.r+=3},{k:'herb:b',n:'푸른 약초 2개',p:60,f:()=>S.herbs.b+=2,lv:2},{k:'res:dust',n:'마법 가루 2개',p:110,f:()=>S.res.dust+=2,lv:3},
 {k:'eq',n:'방어구',p:0,eq:'a'},{k:'eq2',n:'방어구',p:0,eq:'a'},{k:'eqw',n:'무기',p:0,eq:'w'},{k:'eqw2',n:'무기',p:0,eq:'w'},{k:'eqx',n:'장신구',p:0,eq:'x'},{k:'key',n:'보물상자 열쇠',p:90,f:()=>S.keys=(S.keys||0)+1},{k:'deco:banner',n:'길드 깃발 장식 (명성 +5)',p:150,f:()=>addFame(5),lv:2,once:1}];
function shopStock(){const per=Math.floor((S.day-1)/3);if(S.shop&&S.shop.per===per&&S.shop.v===2)return S.shop;const FL=Math.max(1,fl('shop')),n=8+FL,pool=SHOPPOOL.filter(o=>(o.lv||1)<=FL),items=[];
 const sh=pool.slice().sort(()=>Math.random()-.5).sort((a,b)=>(b.eq?1:0)-(a.eq?1:0));for(const o of sh){if(items.length>=n)break;if(o.eq){if(o.eq==='w'){const it=mkWpn2();items.push({k:o.k,n:`★2 ${it.name} (무기)`,p:280,it,left:1});continue}const l=Math.max(1,Math.min(10,matLv(S.best||1))),pl=RECIPE.filter(r=>o.eq==='a'?r.slot==='a':['h','g','b','k'].includes(r.slot)),rc=pick(pl),it=rollItem(rc,l,0);it.rar=0;it.opt=[];items.push({k:o.k,n:`${it.name} (${SLOTN[it.slot]} Lv${it.lv})`,p:Math.round(itPrice(it)*2.2),it,left:1})}else items.push({k:o.k,n:o.n,p:o.p,left:o.once?1:3})}
 items.sort((a,b)=>(b.it?1:0)-(a.it?1:0));S.shop={per,items,until:per*3+4,v:2};return S.shop}
/* 농장 작물 */
const CROP={p:{n:'감자',c:'#b8874a'},s:{n:'고구마',c:'#b04a6a'},w:{n:'밀',c:'#e8c25a'},c:{n:'당근',c:'#f08a2a'},h:{n:'약초',c:'#5ac46a'}};
const farmT0=()=>{const cut=Math.min(.4,.06*(fl('inn')-1)+.015*Math.max(0,S.roster.length-4));return Math.max(24,Math.round(40*(1-cut)))};
function cropPick(){const r=Math.random(),h=fl('farm')>=2;return r<.36?'p':r<.56?'s':r<.74?'w':r<(h?.88:1)?'c':'h'}
/* 식량 · 식당 */
const MEAL=[
 {id:'bake',n:'버터 감자구이',need:{p:1},b:{hp:.06},d:'체력 +6%',lv:1},{id:'fries',n:'감자튀김',need:{p:1},b:{atk:.05},d:'공격 +5%',lv:1},{id:'mash',n:'매쉬드 포테이토',need:{p:2},b:{def:.06},d:'방어 +6%',lv:1},
 {id:'wedge',n:'웨지 감자',need:{p:2},b:{spd:.06},d:'속도 +6%',lv:2},{id:'gratin',n:'감자 그라탕',need:{p:2,wheat:1},b:{hp:.06,def:.04},d:'체력 +6% · 방어 +4%',lv:2},
 {id:'croq',n:'감자 크로켓',need:{p:2,wheat:1},b:{atk:.08},d:'공격 +8%',lv:2},{id:'hash',n:'해시브라운',need:{p:2,carrot:1},b:{spd:.08},d:'속도 +8%',lv:3},
 {id:'soup',n:'감자 수프',need:{p:2,carrot:1},b:{hp:.1},d:'체력 +10% · 피로 회복',lv:3,fat:1},{id:'salad',n:'감자 샐러드',need:{p:2,carrot:1,s:1},b:{hp:.04,atk:.04,def:.04},d:'체력·공격·방어 +4%',lv:3},
 {id:'chips',n:'감자칩',need:{p:3},b:{atk:.06,spd:.04},d:'공격 +6% · 속도 +4%',lv:4},{id:'jeon',n:'감자전',need:{p:3,wheat:1},b:{def:.1},d:'방어 +10%',lv:4},
 {id:'gnocchi',n:'감자 뇨끼',need:{p:3,wheat:2},b:{atk:.1},d:'공격 +10%',lv:4},{id:'stew',n:'감자 스튜',need:{p:3,carrot:2},b:{hp:.08,def:.08},d:'체력·방어 +8% · 피로 회복',lv:5,fat:1},
 {id:'cheese',n:'치즈 베이컨 감자',need:{p:3,s:2,wheat:1},b:{atk:.1,hp:.06},d:'공격 +10% · 체력 +6%',lv:5},{id:'tornado',n:'회오리 감자',need:{p:4,s:1,wheat:2,carrot:2},b:{hp:.08,atk:.08,def:.08,spd:.05},d:'모든 능력치 대폭 상승 · 피로 회복',lv:5,fat:1}];
const mealNeed=(o)=>{const n=Math.max(1,Math.ceil(S.roster.length/3));const c={};for(const [k,v] of Object.entries(o.need))c[k]=v*n;return c};
const foodHave=k=>k==='p'||k==='s'?S.food[k]:(S.res[k]||0);
const foodTake=(k,v)=>{if(k==='p'||k==='s')S.food[k]-=v;else S.res[k]-=v};
const mealOk=o=>Object.entries(mealNeed(o)).every(([k,v])=>foodHave(k)>=v);
const BUFF=()=>S.buff&&S.buff.day===S.day?S.buff:null;
/* 하루 시간 눈금 (연금 대기열용) */
const PHI=['morning','forenoon','afternoon','evening','night'];
const tickNow=()=>S.day*5+Math.max(0,PHI.indexOf(S.phase));
/* 연금술 제작 대기열 · 건조대 */
const BREW={heal:{t:1},rage:{t:2},revive:{t:3},cleanse:{t:2},might:{t:3}};
Object.assign(POT,{cleanse:{n:'정화제',d:'파티 전원의 상태 이상(중독·화상·빙결·둔화)을 없애요',need:{dried:2},gold:30},might:{n:'강화 물약',d:'파티 전원 5턴 동안 공격력 30% 증가 + 체력 15% 회복',need:{dried:2,b:1},gold:70}});
const herbName=k=>HERB[k]||RES[k];
const qSlots=()=>Math.max(1,fl('alchemy')),dSlots=()=>Math.ceil(fl('alchemy')/2)+1;
/* 의뢰 */
const QT=[
 {t:'kill',n:k=>`몬스터 ${k.n}마리 처치`,mk:()=>{const n=R(8,14)+(S.best||1)*2;return{n,base:S.rec.kills,rw:40+n*6}},prog:q=>Math.min(q.n,S.rec.kills-q.base),need:q=>q.n},
 {t:'floor',n:k=>`지하 ${k.n}층 이상 도달 후 귀환`,mk:()=>{const n=Math.max(1,Math.min((S.best||0)+R(0,2),S.ckpt+3));return{n,rw:40+n*25}},prog:q=>q.got?1:0,need:()=>1},
 {t:'mat',n:k=>`${MAT[k.m]} Lv${k.l} 이상 ${k.n}개 납품`,mk:()=>{const m=pick(Object.keys(MAT)),l=Math.max(1,matLv(S.best||1)-1),n=R(2,4);return{m,l,n,rw:50+l*30+n*10}},prog:q=>Object.keys(S.mats).filter(k=>k.startsWith(q.m+':')&&+k.split(':')[1]>=q.l).reduce((a,k)=>a+S.mats[k],0),need:q=>q.n,deliver:1},
 {t:'crop',n:k=>`${k.c==='p'?'감자':k.c==='s'?'고구마':k.c==='wheat'?'밀':'당근'} ${k.n}개 납품`,mk:()=>{const c=pick(['p','p','s','wheat','carrot']),n=c==='p'?R(5,9):R(3,5);return{c,n,rw:20+n*9}},prog:q=>foodHave(q.c),need:q=>q.n,deliver:1},
 {t:'herb',n:k=>`${HERB[k.h]} ${k.n}개 납품`,mk:()=>{const h=Math.random()<.7?'r':'b',n=R(2,4);return{h,n,rw:30+n*(h==='r'?15:25)}},prog:q=>S.herbs[q.h]||0,need:q=>q.n,deliver:1},
 {t:'boss',sp:1,n:()=>`[특별] 수호자 1마리 처치`,mk:()=>({base:S.rec.bossKills,rw:300+(S.best||1)*20}),prog:q=>Math.min(1,S.rec.bossKills-q.base),need:()=>1},
 {t:'train',n:k=>`[훈련] 훈련장에서 용병 훈련시키기`,mk:()=>({rw:60}),prog:q=>(S.train||[]).length?1:0,need:()=>1,ok:()=>fl('train')>0},
 {t:'build',n:k=>`[시설] 아무 시설이나 1단계 발전시키기`,mk:()=>({base:Object.values(S.fac).reduce((a,b)=>a+b,0),rw:120}),prog:q=>Math.min(1,Object.values(S.fac).reduce((a,b)=>a+b,0)-q.base),need:()=>1}];
function genQuests(){const pool=QT.filter(q=>(!q.sp||fl('guild')>=3)&&(!q.ok||q.ok())),out=[];const sh=pool.slice().sort(()=>Math.random()-.5);for(const q of sh){if(out.length>=5)break;const k=q.mk();out.push({t:q.t,...k,acc:false,done:false,stars:k.rw>=250?3:k.rw>=120?2:1})}
 if(fl('guild')>=3&&!out.some(q=>q.t==='boss')){const q=QT.find(x=>x.t==='boss');out.push({t:'boss',...q.mk(),acc:false,done:false,stars:3})}
 return{day:S.day,list:out}}
const QOf=q=>QT.find(x=>x.t===q.t);
const CHAIN=[{n:'숲에서 붉은 약초 4개 모으기',ok:()=>S.herbs.r>=4,pay:()=>S.herbs.r-=4,d:'숲 던전에서 약초를 모아 오세요. 납품하면 다음 단계로 넘어가요.'},
 {n:'회복 물약 2개 만들어 납품하기',ok:()=>S.pots.heal>=2,pay:()=>S.pots.heal-=2,d:'마법·잡화점에서 회복 물약을 달여 오세요.'},
 {n:'지하 4층 이상에서 부상당한 탐험가 찾기',ok:()=>S.chainFound,pay:()=>{},d:'지하 4층 이상 어딘가에 쓰러진 탐험가가 있다는 소문이에요. 그 칸으로 가 보세요.'},
 {n:'탐험가를 마을로 데려와 돌보기 (120골드)',ok:()=>S.gold>=120,pay:()=>S.gold-=120,d:'탐험가가 쉬어 갈 숙소비와 약값을 대신 내 주세요.'},
 {n:'감사의 선물 받기',ok:()=>true,pay:()=>{},d:'회복한 탐험가가 귀한 장비를 건네줘요.'}];
/* 일일 이벤트 (데이터 기반) */
const EVT=[
 {id:'merchant',n:'떠돌이 상인',t:'낯선 상인이 수레를 끌고 광장에 왔어요. “특별히 싸게 드리죠!”',ch:[{t:'푸른 약초 3개 · 90골드',ok:()=>S.gold>=90,f:()=>{S.gold-=90;S.herbs.b+=3;return'푸른 약초 3개를 샀어요.'}},{t:'목재 8 · 석재 6 · 150골드',ok:()=>S.gold>=150,f:()=>{S.gold-=150;S.res.wood+=8;S.res.stone+=6;return'건축 자재를 샀어요.'}},{t:'그냥 보낸다',f:()=>'상인은 아쉬운 표정으로 떠났어요.'}]},
 {id:'traveler',n:'부상당한 여행자',t:'마을 어귀에 다친 여행자가 쓰러져 있어요.',ch:[{t:'회복 물약을 준다',ok:()=>S.pots.heal>0,f:()=>{S.pots.heal--;addFame(12);S.gold+=60;return'여행자가 고마워하며 60골드를 두고 갔어요. 소문이 나서 명성 +12'}},{t:'감자 3개를 나눠 준다',ok:()=>S.food.p>=3,f:()=>{S.food.p-=3;addFame(6);return'따뜻한 감자에 기운을 차렸어요. 명성 +6'}},{t:'모른 척한다',f:()=>'여행자는 힘겹게 다른 마을로 떠났어요.'}]},
 {id:'harvest',n:'풍작',t:'밤새 내린 단비 덕분에 밭이 무성해요!',ok:()=>S.phase==='morning'&&!S.farmed,ch:[{t:'좋아요!',f:()=>{S.bonus={day:S.day,farm:2};return'오늘 농장 수확량이 2배예요.'}}]},
 {id:'gather',n:'특별 채집 기회',t:'숲 가장자리에 약초 군락이 피었대요. 쉬는 용병 한 명을 보내 볼까요?',ok:()=>S.roster.some(m=>!S.party.includes(m.id)&&m.hp>0),ch:[{t:'쉬는 용병을 보낸다 (피로 +1)',f:()=>{const m=S.roster.find(m=>!S.party.includes(m.id)&&m.hp>0);m.fat=(m.fat||0)+1;const r=R(2,4),g=Math.random()<.3?1:0;S.herbs.r+=r;S.herbs.g+=g;return`${m.name}이(가) 붉은 약초 ${r}개${g?', 황금 약초 1개':''}를 캐 왔어요.`}},{t:'오늘은 쉰다',f:()=>'용병들은 푹 쉬었어요.'}]},
 {id:'anomaly',n:'던전 이상 현상',t:'던전 깊은 곳에서 기분 나쁜 울림이 들려요. 오늘 몬스터가 사나워지지만 전리품도 늘어날 거예요.',ch:[{t:'도전한다 (적 +20%, 골드·경험치 +50%)',f:()=>{S.bonus={day:S.day,anom:1};return'오늘 던전은 위험하지만 보상이 커요.'}},{t:'조심한다',f:()=>'오늘은 평소처럼 탐험해요.'}]},
 {id:'rare',n:'희귀 몬스터 출현',t:'황금빛 몬스터를 봤다는 목격담이 돌아요!',ch:[{t:'오늘 찾아본다',f:()=>{S.bonus={day:S.day,gold:1};return'오늘 처음 내려가는 층에 황금 몬스터가 나타나요.'}}]},
 {id:'aid',n:'이웃 마을의 부탁',t:'이웃 마을이 도적 때문에 곤란하대요. 지원금을 보내면 길드의 이름이 알려질 거예요.',ch:[{t:'120골드를 보낸다',ok:()=>S.gold>=120,f:()=>{S.gold-=120;addFame(20);return'명성 +20'}},{t:'사정이 어렵다고 답한다',f:()=>'이웃 마을은 다른 길드를 찾아갔어요.'}]},
 {id:'visitor',n:'희귀 용병 방문',t:'실력 좋은 떠돌이 용병이 길드 문을 두드렸어요. “계약금만 맞으면 함께하지.”',ok:()=>S.roster.length<capOf(),ch:[{t:'계약한다 (350골드)',ok:()=>S.gold>=350,f:()=>{S.gold-=350;const top=Math.max(...S.roster.map(m=>m.lv));const m=mk(pick(Object.keys(CL)),Math.max(1,top-1));m.gr=Math.random()<.35?'E':'R';S.roster.push(m);return`${m.name}(${GRADE[m.gr].n} ${JOBS[m.job].n})이(가) 합류했어요!`}},{t:'정중히 거절한다',f:()=>'용병은 다음을 기약하며 떠났어요.'}]},
 {id:'storm',n:'밤사이 폭풍',t:'폭풍에 마을 울타리가 부서졌어요.',ch:[{t:'목재 4개로 고친다',ok:()=>S.res.wood>=4,f:()=>{S.res.wood-=4;addFame(4);return'금세 고쳤어요. 이웃들이 고마워해요. 명성 +4'}},{t:'40골드로 일꾼을 부른다',ok:()=>S.gold>=40,f:()=>{S.gold-=40;return'일꾼들이 고쳐 줬어요.'}},{t:'나중에 고친다',f:()=>'조금 허전하지만 괜찮아요.'}]}];
function rollEvent(){if(Math.random()>.5)return null;const ok=EVT.filter(e=>!e.ok||e.ok());return ok.length?{id:pick(ok).id,day:S.day}:null}
function showEvent(){const e=S.evt&&S.evt.day===S.day&&!S.evt.done&&EVT.find(x=>x.id===S.evt.id);if(!e)return false;
 modal(`<div class="mhead"><h2>오늘의 사건 · ${e.n}</h2></div><p>${e.t}</p><div class="cards">${e.ch.map((c,i)=>`<button ${c.ok&&!c.ok()?'disabled':''} data-act="evch" data-v="${i}">${c.t}</button>`).join('')}</div>`);return true}
Object.assign(P,{
 build(){const st=stageOf();
  const rowB=id=>{const B0=BDEF[id],l=fl(id),F=FAC[id];if(!l){const need=B0.need,ok=st>=need,c=facCost(id,1);return`<div class="mc">${II('fac_'+id,'big')}<b>${B0.n} <span class="tag">미건설</span></b><small>${F.d} · ${F.eff(1)}</small><small>${ok?costTxt(c):`길드 본부 Lv.${need} 필요`}</small>${ok&&!canCost(c)?`<small class="bad">${lackTxt(c)}</small>`:''}<button class="pri" data-act="bmbuy" data-v="${id}" ${ok&&canCost(c)?'':'disabled'}>자리 골라 짓기</button></div>`}
   const mx=facMax(id),t=l+1,c=t<=5?facCost(id,t):null,gl=id==='guild'&&t<=5&&S.guild.lv<guildNeed(t);
   return`<div class="mc">${II('fac_'+id,'big')}<b>${B0.n} <span class="tag">Lv.${l}</span></b><small>${F.eff(l)}</small>${t<=5?`<small class="dim">Lv.${t}: ${F.eff(t)}</small><small>${costTxt(c)}</small>${!canCost(c)?`<small class="bad">${lackTxt(c)}</small>`:''}`:'<small>최고 레벨</small>'}
    <div class="row">${t<=5?`<button class="pri" data-act="facup" data-v="${id}" ${t>mx||gl||!canCost(c)?'disabled':''} title="${t>mx?`길드 본부를 Lv.${t-1} 이상으로 올려야 해요`:gl?`길드 레벨 ${guildNeed(t)} 필요 (명성)`:''}">${t>mx?`본부 Lv.${t-1} 필요`:gl?`길드 Lv.${guildNeed(t)} 필요`:'업그레이드'}</button>`:''}${B0.fixed?'':`<button data-act="bmmove" data-v="${id}">이동·회전</button>`}${B0.core?'':`<button data-act="facdel" data-v="${id}">철거</button>`}</div></div>`};
  modal(`<div class="mhead"><h2>본거지 건설 <small class="dim">${st}단계 · ${STAGE[st]}</small></h2><button data-act="close">닫기</button></div>
  <div class="row">${Object.keys(RES).filter(k=>!['wheat','carrot','dried'].includes(k)).map(k=>`<span class="tag" title="${RESD[k]}">${RES[k]} ${S.res[k]||0}</span>`).join('')}<span class="tag">골드 ${S.gold}</span></div>
  <p class="dim">길드 본부 레벨이 곧 본거지 단계예요. 단계가 오르면 부지가 넓어지고, 다른 시설을 더 높이 올릴 수 있고, 새 시설을 지을 수 있어요. 시설 레벨이 오르면 건물이 커지고 2층·깃발·금빛 장식이 생겨요.</p>
  <h2>시설</h2><div class="cards">${['guild','forge','alchemy','farm'].map(rowB).join('')}</div><h2>새 시설</h2><div class="cards">${['train','shop','kitchen','store'].map(rowB).join('')}</div>`,'wide')},
 shop(){const sh=shopStock(),dc=1-.05*(Math.max(1,fl('shop'))-1),pr=o=>Math.round(o.p*dc);
  modal(`<div class="mhead"><h2>상점 <small class="dim">골드 ${S.gold}</small></h2><button data-act="close">닫기</button></div><p class="dim">재고는 3일마다 바뀌어요 (다음 갱신: ${sh.until}일차). 상점 레벨이 오르면 진열이 늘고 값이 싸져요. 파는 건 가방에서 할 수 있어요.</p>
  <div class="cards">${sh.items.map((o,i)=>`<div class="mc"><b>${esc(o.n)}</b>${o.it?`<small>${itStat(o.it)}</small>`:''}<small>남은 수량 ${o.left}</small><button class="pri" data-act="shopbuy" data-v="${i}" ${o.left<1||S.gold<pr(o)||(o.it&&S.items.length>=storeCap())?'disabled':''}>${pr(o)}골드</button></div>`).join('')}</div>`)},
 train(){const sl=fl('train'),T=S.train||[];
  modal(`<div class="mhead"><h2>훈련장 <small class="dim">Lv.${sl} · ${T.length}/${sl}명</small></h2><button data-act="close">닫기</button></div><p class="dim">출전하지 않는 용병을 맡기면 밤마다 다음 레벨 경험치의 ${12+4*sl}%를 얻어요. 출전 편성에 넣으면 훈련에서 빠져요.${sl>=3?' 집중 훈련을 고르면 그 능력치가 조금씩 영구히 올라요.':''}</p>
  <div class="cards">${S.roster.map(m=>{const on=T.includes(m.id),inP=S.party.includes(m.id);return`<div class="mc ${on?'on':''}"><b>${esc(m.name)}</b> <small>Lv.${m.lv} · ${JOBS[m.job].n} ${condHtml(m)}</small>${on&&sl>=3?`<div class="row">${[['hp','체력'],['atk','공격'],['def','방어']].map(([k,n])=>`<button data-act="trfoc" data-v="${m.id}|${k}" ${m.tf===k?'class="pri"':''}>${n} 집중</button>`).join('')}</div>`:''}${m.tb?`<small class="dim">집중 훈련 누적: ${Object.entries(m.tb).map(([k,v])=>({hp:'체력',atk:'공격',def:'방어'})[k]+' +'+v+'%').join(' · ')}</small>`:''}
   <button ${on?'':'class="pri"'} data-act="trtog" data-v="${m.id}" ${!on&&(inP||T.length>=sl||m.hp<=0)?'disabled':''}>${on?'훈련 끝내기':inP?'출전 중':'훈련 맡기기'}</button></div>`}).join('')}</div>`)},
 kitchen(){const l=fl('kitchen'),menu=MEAL.filter(o=>o.lv<=Math.min(5,l+1)-1||o.lv<=l),b=BUFF();
  modal(`<div class="mhead"><h2>식당 <small class="dim">Lv.${l}</small></h2><button data-act="close">닫기</button></div>
  <p class="dim">용병단 전체에 식사를 차려 오늘 하루 버프를 줘요. 양은 용병 수에 따라 늘어요 (3명당 1인분). 버프 효과 +${(l-1)*10}%.</p>${b?`<p>오늘의 식사: <b>${b.n}</b> · ${b.d}</p>`:''}
  <div class="row">${['p','s','wheat','carrot'].map(k=>`<span class="tag">${k==='p'?'감자':k==='s'?'고구마':RES[k]} ${foodHave(k)}</span>`).join('')}</div>
  <div class="cards">${MEAL.map(o=>{const lock=o.lv>l,c=mealNeed(o);return`<div class="mc">${II('m_'+o.id,'big')}<b>${o.n}</b><small>${o.d}</small><small>${Object.entries(c).map(([k,v])=>`${k==='p'?'감자':k==='s'?'고구마':RES[k]} ${v}${foodHave(k)<v?' <span class="bad">(부족)</span>':''}`).join(' · ')}</small><button class="pri" data-act="meal" data-v="${o.id}" ${lock||b||!mealOk(o)?'disabled':''}>${lock?`식당 Lv.${o.lv} 필요`:b?'오늘은 이미 먹었어요':'차리기'}</button></div>`}).join('')}</div>`)},
 store(){P.bag('wpn')}
});
Object.assign(ACT,{
 bmbuy:v=>bmStart(v,'buy'),bmmove:v=>bmStart(v,'move'),
 bmrot:()=>{if(BM){BM.r^=1;bmBar()}},bmno:()=>{BM=null;bmBar();frame(performance.now())},
 bmok:()=>{if(!BM||canPlace(BM.id,BM.x,BM.y,BM.r))return;const id=BM.id;if(BM.mode==='buy'){const c=facCost(id,1);if(!canCost(c))return toast(lackTxt(c));payCost(c);S.fac[id]=1;toast(`${BDEF[id].n}을(를) 지었어요!`)}
  S.pos[id]={x:BM.x,y:BM.y,r:BM.r};BM=null;bmBar();syncBLD();save();render()},
 facup:v=>{const t=fl(v)+1,c=facCost(v,t);if(t>facMax(v)||!canCost(c)||(v==='guild'&&S.guild.lv<guildNeed(t)))return;payCost(c);S.fac[v]=t;syncBLD();save();render();P.build();toast(`${BDEF[v].n} Lv.${t}! ${FAC[v].eff(t)}`)},
 facdel:v=>{if(BDEF[v].core)return;modal(`<div class="mhead"><h2>${BDEF[v].n} 철거</h2><button data-act="open" data-v="build">취소</button></div><p>정말 철거할까요? 건설·업그레이드 비용의 절반(골드)을 돌려받아요.${v==='train'?' 훈련 중인 용병은 훈련이 끝나요.':''}${v==='store'&&S.items.length>30?' 장비가 보관 한도를 넘으면 새 장비를 만들 수 없어요.':''}</p><button class="pri" data-act="facdel2" data-v="${v}">철거하기</button>`)},
 facdel2:v=>{let g=0;for(let t=1;t<=fl(v);t++)g+=facCost(v,t).gold;S.gold+=Math.round(g/2);delete S.fac[v];delete S.pos[v];if(v==='train')S.train=[];syncBLD();save();render();P.build();toast(`철거했어요. ${Math.round(g/2)}골드를 돌려받았어요`)},
 shopbuy:v=>{const sh=shopStock(),o=sh.items[+v],pr=Math.round(o.p*(1-.05*(Math.max(1,fl('shop'))-1)));if(!o||o.left<1||S.gold<pr)return;if(o.it&&S.items.length>=storeCap())return toast('창고가 가득 찼어요');S.gold-=pr;o.left--;if(o.it){const it={...o.it,id:++S.uid};S.items.push(it)}else SHOPPOOL.find(x=>x.k===o.k).f();save();render();P.shop();toast(`${o.n} 구입!`)},
 trtog:v=>{const id=+v;S.train=S.train||[];const i=S.train.indexOf(id);if(i>=0)S.train.splice(i,1);else if(S.train.length<fl('train')&&!S.party.includes(id))S.train.push(id);save();P.train()},
 trfoc:v=>{const [id,k]=v.split('|'),m=byId(+id);if(m){m.tf=m.tf===k?null:k;save();P.train()}},
 meal:v=>{const o=MEAL.find(x=>x.id===v);if(!o||BUFF()||!mealOk(o)||o.lv>fl('kitchen'))return;for(const [k,n] of Object.entries(mealNeed(o)))foodTake(k,n);const mul=1+.1*(fl('kitchen')-1),b={};for(const [k,x] of Object.entries(o.b))b[k]=+(x*mul).toFixed(3);S.buff={day:S.day,n:o.n,d:o.d,b};S.roster.forEach(m=>{if(o.id==='bread'||o.id==='feast')m.fat=Math.max(0,(m.fat||0)-1)});save();render();P.kitchen();toast(`${o.n}! 오늘 하루 ${o.d}`)},
 evch:v=>{const e=EVT.find(x=>x.id===S.evt.id),c=e&&e.ch[+v];if(!c||(c.ok&&!c.ok()))return;const msg=c.f();S.evt.done=1;save();render();modal(`<div class="mhead"><h2>${e.n}</h2><button data-act="close">닫기</button></div><p>${msg}</p>`)},
 qacc:v=>{const q=S.qb.list[+v];if(q){q.acc=true;save();P.quests()}},
 qdone:v=>{const q=S.qb.list[+v],T=q&&QOf(q);if(!q||q.done||!q.acc||T.prog(q)<T.need(q))return;
  if(T.deliver){if(q.t==='mat'){let n=q.n;for(const k of Object.keys(S.mats).filter(k=>k.startsWith(q.m+':')&&+k.split(':')[1]>=q.l).sort()){const u=Math.min(n,S.mats[k]);S.mats[k]-=u;n-=u;if(!n)break}}if(q.t==='crop')foodTake(q.c,q.n);if(q.t==='herb')S.herbs[q.h]-=q.n}
  q.done=true;S.gold+=q.rw;addFame(5*q.stars);S.rec.quests=(S.rec.quests||0)+1;save();render();P.quests();toast(`의뢰 완료! ${q.rw}골드 · 명성 +${5*q.stars}`)},
 chainnext:()=>{const c=S.chain||0,st=CHAIN[c];if(!st||!st.ok())return;st.pay();S.chain=c+1;if(S.chain===CHAIN.length){const rc=pick(RECIPE),it=rollItem(rc,Math.max(2,matLv(S.best||1)+1),2);itMinR(it,2);it.id=++S.uid;S.items.push(it);addFame(30);S.chainDone=1;toast(`연속 의뢰 완료! ${it.name}을(를) 받았어요`)}save();render();P.quests()}
});
P.quests=function(){if(!S.qb||S.qb.day!==S.day)S.qb=genQuests();const L=S.qb.list;const c=S.chain||0;
 const qc=(q,i)=>{const T=QOf(q),pr=T.prog(q),nd=T.need(q),ok=pr>=nd;return`<div class="mc ${q.done?'on':''}"><b>${'★'.repeat(q.stars)} ${T.n(q)}</b><small>보상: ${q.rw}골드 · 명성 ${5*q.stars}</small>${q.acc&&!q.done?`<div class="bar xp"><i style="width:${Math.min(100,pr/nd*100)}%"></i></div><small>${T.deliver?'보유':'진행'} ${Math.min(pr,nd)}/${nd}</small>`:''}
  ${q.done?'<small>완료!</small>':q.acc?`<button class="pri" data-act="qdone" data-v="${i}" ${ok?'':'disabled'}>${T.deliver?'납품하고 보상 받기':'보상 받기'}</button>`:`<button data-act="qacc" data-v="${i}">수주하기</button>`}</div>`};
 modal(`<div class="mhead"><h2>의뢰 게시판 <small class="dim">${S.day}일차</small></h2><button data-act="close">닫기</button></div><p class="dim">의뢰는 매일 바뀌어요. 별이 많을수록 어렵고 보상이 커요.${fl('guild')>=3?' 길드 본부 Lv.3부터 특별 의뢰가 붙어요.':''}</p><div class="cards">${L.map(qc).join('')}</div>
 <h2>연속 의뢰 · 길 잃은 탐험가 <small class="dim">${Math.min(c,CHAIN.length)}/${CHAIN.length}</small></h2>${c>=CHAIN.length?'<p class="dim">완료했어요. 탐험가는 무사히 고향으로 돌아갔어요.</p>':`<div class="mc"><b>${c+1}단계 · ${CHAIN[c].n}</b><small>${CHAIN[c].d}</small><button class="pri" data-act="chainnext" ${CHAIN[c].ok()?'':'disabled'}>${c===CHAIN.length-1?'선물 받기':'다음 단계로'}</button></div>`}`,'wide')};
const BUILD0=[...BUILD,{id:'train',n:'훈련장',d:'용병 훈련'},{id:'shop',n:'상점',d:'물건 사고팔기'},{id:'kitchen',n:'식당',d:'식사 · 하루 버프'},{id:'store',n:'창고',d:'장비 보관'}];
Object.assign(TNAME,{train:'훈련장',shop:'상점',kitchen:'식당',store:'창고'});
Object.assign(ICG,{
 train:["","....kkkk....","..kkrrrrkk..",".krrwwwwrrk.",".krwrrrrwrk.","krwrrkkrrwrk","krwrrkkrrwrk",".krwrrrrwrk.",".krrwwwwrrk.","..kkrrrrkk..","....kkkk....",""],
 shop:["","...kkkkkk...","..k.....k...","..k.....k...","kkkkkkkkkkk.","kgggggggggk.","kgwgggggggk.","kgggggyyggk.","kggggyyyygk.","kggggggggggk","kkkkkkkkkkk.",""],
 kitchen:["....w..w....",".....w..w...","....w..w....","kkkkkkkkkkkk","kwwwwwwwwwwk",".kwwwwwwwwk.",".kllllllllk.","..kllllllk..","...kkkkkk...","","",""],
 store:["","kkkkkkkkkkk.","kbbbbbbbbbk.","kbdbbbbbdbk.","kbbdbbbdbbk.","kbbbdbdbbbk.","kbbbbdbbbbk.","kbbbdbdbbbk.","kbbdbbbdbbk.","kbdbbbbbdbk.","kkkkkkkkkkk.",""]});
const anvilPos=()=>{const b=BLD.find(q=>q.id==='forge');return b?[b.x+2,b.y+b.d+.7]:[20,8.7]};
const barrelPos=()=>{const b=BLD.find(q=>q.id==='tavern');return b?[[b.x+.7,b.y+b.d+.8],[b.x+1.5,b.y+b.d+1.1],[b.x+3.4,b.y+b.d+.9]]:[]};
function syncTOBJ(){const f=BLD.find(q=>q.id==='forge'),t=BLD.find(q=>q.id==='tavern'),g=BLD.find(q=>q.id==='guild');let bi=0;
 for(const o of TOBJ){if(o.id==='anvil'&&f)o.p=[Math.floor(f.x+2),f.y+f.d];if(o.id==='barrel'&&t){o.p=[Math.floor(t.x+1+2*bi),t.y+t.d+1];bi++}if(o.id==='doya'&&g)o.p=[Math.floor(g.x+2),g.y+g.d]}}
/* 연금술 대기열 화면 */
P.alchemy=function(){const now=tickNow();S.brew=S.brew||[];S.dry=S.dry||[];const L=fl('alchemy'),cut=L>=3?1:0;
 const hb=`<div class="row">${Object.keys(HERB).map(k=>`<span class="herb">${II('h_'+k)}${HERB[k]} <b>${S.herbs[k]||0}</b></span>`).join('')}<span class="herb"><i style="background:#8a7a4a"></i>건조 약초 <b>${S.res.dried||0}</b></span></div>`;
 const bad=S.roster.filter(m=>(m.qk||[]).some(q=>QK[q].g===0)),left=d=>d-now;
 const qrow=(o,i,kind)=>{const l=left(o.done);return`<div class="mc ${l<=0?'on':''}"><b>${kind==='b'?POT[o.k].n:'건조 약초'}</b><small>${l<=0?'완성! 수령하세요':`남은 시간 ${l} 시간대`}</small><div class="row">${l<=0?`<button class="pri" data-act="${kind}claim" data-v="${i}">수령</button>`:`<button data-act="${kind}cancel" data-v="${i}">취소 · 재료 환불</button>`}</div></div>`};
 const why=(o,k)=>S.brew.length>=qSlots()?'대기열이 가득 찼어요':!canPay(o)?'재료 부족: '+Object.entries(o.need).filter(([h,n])=>hHave(h)<n).map(([h,n])=>`${herbName(h)} ${n-hHave(h)}`).join(', ')+(S.gold<o.gold?` · 골드 ${o.gold-S.gold}`:''):'';
 modal(`<div class="mhead"><h2>마법·잡화점 <small class="dim">Lv.${L}</small></h2><button data-act="close">닫기</button></div>
 <p class="dim">약초를 말리고 물약을 달여요. 제작에는 시간이 걸려요 (아침→오전→오후→저녁→밤이 한 칸씩). 완성되면 수령하세요.</p>${hb}
 <h2>제작 대기열 <small class="dim">${S.brew.length}/${qSlots()}</small></h2><div class="cards">${S.brew.map((o,i)=>qrow(o,i,'b')).join('')||'<p class="dim">비어 있어요.</p>'}</div>
 <h2>물약 <small class="dim">던전 아래 버튼으로 사용 (턴 소비)</small></h2><div class="cards">${Object.entries(POT).map(([k,o])=>{const w=why(o,k),t=Math.max(1,BREW[k].t-cut);return`<div class="mc">${II('p_'+k,'big')}<b>${o.n}</b> <span class="tag">보유 ${S.pots[k]||0}</span><small>${o.d}</small><small>${needTxt(o)} · ${t} 시간대</small>${w?`<small class="bad">${w}</small>`:''}<button class="pri" data-act="brew" data-v="${k}" ${w?'disabled':''}>달이기</button></div>`}).join('')}</div>
 <h2>약초 건조대 <small class="dim">${S.dry.length}/${dSlots()}</small></h2><div class="cards">${S.dry.map((o,i)=>qrow(o,i,'d')).join('')}
  <div class="mc"><b>건조 약초 만들기</b><small>붉은 약초 2개 → 건조 약초 1개, 또는 푸른 약초 1개 → 건조 약초 1개 · 2 시간대</small><div class="row"><button data-act="dry" data-v="r" ${S.dry.length>=dSlots()||S.herbs.r<2?'disabled':''}>붉은 약초 2개 말리기</button><button data-act="dry" data-v="b" ${S.dry.length>=dSlots()||S.herbs.b<1?'disabled':''}>푸른 약초 1개 말리기</button></div></div></div>
 <h2>${ELIX.n} <small class="dim">${ELIX.d} · ${needTxt(ELIX)} · 즉시</small></h2><div class="row">${S.roster.map(m=>`<button data-act="elix" data-v="${m.id}" ${canPay(ELIX)&&(m.elix||0)<5?'':'disabled'}>${esc(m.name)} ${m.elix||0}/5</button>`).join('')}</div>
 <h2>${CURE.n} <small class="dim">${CURE.d} · ${needTxt(CURE)} · 즉시</small></h2>${bad.length?`<div class="row">${bad.map(m=>`<button data-act="cureq" data-v="${m.id}" ${canPay(CURE)?'':'disabled'}>${esc(m.name)} · ${QK[m.qk.find(q=>QK[q].g===0)].n}</button>`).join('')}</div>`:'<p class="dim">나쁜 기벽을 가진 용병이 없어요.</p>'}`,'wide')};
Object.assign(ACT,{
 brew:v=>{const o=POT[v];if(!o||!canPay(o)||S.brew.length>=qSlots())return;pay(o);S.brew.push({k:v,done:tickNow()+Math.max(1,BREW[v].t-(fl('alchemy')>=3?1:0))});save();render();P.alchemy();toast(`${o.n} 제작을 시작했어요`)},
 bclaim:v=>{const o=S.brew[+v];if(!o||o.done>tickNow())return;S.brew.splice(+v,1);S.pots[o.k]=(S.pots[o.k]||0)+1;save();render();P.alchemy();toast(`${POT[o.k].n}을(를) 받았어요`)},
 bcancel:v=>{const o=S.brew[+v];if(!o)return;S.brew.splice(+v,1);const p=POT[o.k];S.gold+=p.gold;for(const [k,n] of Object.entries(p.need))hAdd(k,n);save();render();P.alchemy();toast('제작을 취소하고 재료를 돌려받았어요')},
 dry:v=>{if(S.dry.length>=dSlots())return;if(v==='r'){if(S.herbs.r<2)return;S.herbs.r-=2}else{if(S.herbs.b<1)return;S.herbs.b--}S.dry.push({k:v,done:tickNow()+2});save();P.alchemy()},
 dclaim:v=>{const o=S.dry[+v];if(!o||o.done>tickNow())return;S.dry.splice(+v,1);S.res.dried=(S.res.dried||0)+1;save();render();P.alchemy();toast('건조 약초 +1')},
 dcancel:v=>{const o=S.dry[+v];if(!o)return;S.dry.splice(+v,1);if(o.k==='r')S.herbs.r+=2;else S.herbs.b++;save();P.alchemy()},
 build:()=>P.build(),
 lock:v=>{const it=itemById(+v);if(it){it.lock=!it.lock;save();P.bag()}},
 dauto:()=>{if(D&&D.lead)pAct(()=>{aAI(D.lead)})},
 dautoall:()=>{if(!D)return;const r=D.turn;for(let i=0;i<6&&D&&D.lead&&D.turn===r;i++){const L=D.lead;pAct(()=>{aAI(L)});if(D&&D.lead===L)break}},
 bgm:()=>{S.opt.bgm=S.opt.bgm===false;save();toast(S.opt.bgm===false?'배경음악을 껐어요':'배경음악을 켰어요');if(!$('#modal').hidden&&$('#modal').innerText.includes('저장 · 설정'))P.record()},
 mute:()=>{S.opt.mute=!S.opt.mute;save();toast(S.opt.mute?'효과음을 껐어요':'효과음을 켰어요');if(!$('#modal').hidden&&$('#modal').innerText.includes('저장 · 설정'))P.record()},
 diff:v=>{return toast('난이도는 어려움(적 체력 100%)으로 고정이에요');if(!$('#modal').hidden&&$('#modal').innerText.includes('던전 입구'))caveModal();else P.record()},
 skup:v=>{const [id,k]=v.split('|'),m=byId(+id);if(!m||spLeft(m)<1||skLv(m)>=5)return;m.ulv=skLv(m)+1;save();P.mdet(m.id);toast(`궁극기 Lv.${m.ulv}!`)}
});
const hHave=k=>HERB[k]?(S.herbs[k]||0):(S.res[k]||0);
const hAdd=(k,n)=>{if(HERB[k])S.herbs[k]=(S.herbs[k]||0)+n;else S.res[k]=(S.res[k]||0)+n};
ACH.push(
 {id:'forge3',n:'장인의 대장간',d:'대장간 Lv.3 달성',ok:()=>fl('forge')>=3,fame:20,gold:150},
 {id:'allfac',n:'모든 기본 시설',d:'훈련장·상점·식당·창고를 모두 건설',ok:()=>['train','shop','kitchen','store'].every(fl),fame:50,gold:300},
 {id:'harv100',n:'부지런한 농부',d:'작물 100개 수확',ok:()=>(S.rec.harvest||0)>=100,fame:20,gold:100},
 {id:'q10',n:'믿음직한 길드',d:'의뢰 10건 완료',ok:()=>(S.rec.quests||0)>=10,fame:30,gold:200},
 {id:'fame500',n:'이름난 용병단',d:'길드 명성 500 달성',ok:()=>S.guild.fame>=500,fame:0,gold:500},
 {id:'legeq',n:'전설의 장비',d:'전설 등급 장비 획득',ok:()=>S.items.some(i=>i.rar>=4),fame:40,gold:0},
 {id:'stage5',n:'용병단의 본거지',d:'길드 본부 Lv.5 (본거지 5단계)',ok:()=>fl('guild')>=5,fame:100,gold:1000});

/* ===== 확장 ④ 스킬 레벨 · 아군 직접 조작 · 던전 이벤트 · 정예/황금 몬스터 · 보스 패턴 ===== */
const skLv=(m,k)=>(m&&(m.ulv||Math.max(1,...Object.values(m.skl||{}))))||1;
const spUsed=m=>skLv(m)-1,spLeft=m=>Math.floor(m.lv/2)-spUsed(m);
const skCd=(m,k)=>{const l=skLv(m,k),K=SK[k].k;return Math.max(1,SK[k].cd-(l>=3?1:0)-(l>=5&&K!=='atk'&&K!=='heal'?1:0))};
const skL5=k=>({atk:'궁극기로 적을 쓰러뜨리면 게이지 40% 환급',heal:'회복한 아군의 중독·화상·빙결·둔화 해제'})[SK[k].k]||'게이지가 25% 더 빨리 차요';
const skInfo=(m,k)=>{const l=skLv(m,k);return`위력 ×${(1+.12*(l-1)).toFixed(2)} · 게이지 충전 ×${gMul(m).toFixed(2)}${l>=5?' · '+skL5(k):''}`};
const tacOn=()=>false; // 동료 직접 조작은 삭제: 동료는 항상 알아서 싸운다
function inCombat(){return!!D&&onMap('e').some(e=>e.aware&&onMap('a').some(a=>cheb(a,e)<=6))}
const tacNow=()=>tacOn()&&D&&(D.tq||inCombat());
/** 행동 뒤: 전투 중이면 다음 아군 차례로, 모두 움직였으면 적 차례 */
function afterAct(L){
 if(!D)return;
 if(!tacNow())return worldTurn();
 reap();if(!D)return;if(!onMap('a').length){dSync();return wipe()}
 if(!D.tq)D.tq=(D.party||[]).filter(u=>u.on&&u.hp>0&&u!==L);
 while(D.tq.length){const n=D.tq.shift();if(!n.on||n.hp<=0)continue;
  if(startAct(n)){reap();if(!D)return;if(n.hp>0)dlog(`${n.name}은(는) 이번 차례에 움직이지 못해요`);continue}
  n._pre=true;D.lead=n;syncLead(false);hud();draw();return}
 D.tq=null;worldTurn(true);if(!D)return;
 const c=D.chief&&D.chief.on&&D.chief.hp>0?D.chief:onMap('a')[0];if(c&&D.lead!==c){D.lead=c;syncLead(false)}hud();draw();
}
/* 던전 이벤트 칸 */
const DEV={
 herb:{n:'약초 군락',g:'✿',c:'#5ac46a',t:'향긋한 약초가 무리 지어 자라요.',ch:[['조심스럽게 캔다',()=>{D.runHerbs=D.runHerbs||{r:0,b:0,g:0};const bn=2*qn('herbal')+qn('forager')+qn('porter'),n=R(1,3)+bn;D.runHerbs.r+=n;let t=`붉은 약초 +${n}${bn?` (특성 보너스 +${bn})`:''}`;if(Math.random()<.35*(qn('herbal')?2:1)){D.runHerbs.b++;t+=', 푸른 약초 +1'}if(!qn('herbal')&&Math.random()<.15){D.lead.st.poison={d:Math.round(D.lead.maxhp*.05),t:3};t+=` · 독풀에 쓸려 ${D.lead.name}이(가) 중독됐어요`}return t}],['지나간다',()=>'']]},
 wood:{n:'쓰러진 고목',g:'♣',c:'#a8794a',t:'커다란 고목이 길을 막고 쓰러져 있어요.',ch:[['벌목한다',()=>{const bn=2*qn('lumber')+qn('porter'),n=R(2,4)+bn;return'목재'+dRes('wood',n).replace(' · 목재','')+(bn?` (특성 보너스 +${bn})`:'')}],['지나간다',()=>'']]},
 timber:{n:'무너진 갱목 더미',g:'♣',c:'#a8794a',t:'옛 광부들이 쓰던 나무 버팀목이 무너져 쌓여 있어요.',ch:[['쓸 만한 나무를 고른다',()=>{const bn=2*qn('lumber')+qn('porter');return'목재'+dRes('wood',R(2,4)+bn).replace(' · 목재','')+(bn?` (특성 보너스 +${bn})`:'')}],['지나간다',()=>'']]},
 ore:{n:'광맥',g:'◆',c:'#9ab0c8',t:'벽에 반짝이는 광맥이 드러나 있어요.',ch:[['곡괭이질한다',()=>{const mi=qn('miner'),bn=2*mi+qn('porter');let t='돌을 캐냈어요'+dRes('stone',R(2,3)+bn)+(bn?` (특성 보너스 +${bn})`:'');if(Math.random()<(mi?.9:.45))t+=dRes('copper',mi?2:1);if(Math.random()<(mi?.6:.35)){D.runOre++;t+=' · 철광석 +1'}if(!mi&&Math.random()<.2){for(const u of onMap('a'))u.hp=Math.max(1,u.hp-Math.round(u.maxhp*.08));t+=' · 낙석! 파티가 조금 다쳤어요'}return t}],['지나간다',()=>'']]},
 camp:{n:'버려진 야영지',g:'▲',c:'#e8a85a',t:'불 꺼진 모닥불과 찢어진 천막이 남아 있어요.',ch:[['뒤져 본다',()=>{const sc=qn('scav'),r=Math.random()*(sc?.85:1);if(r<.4){S.food.p+=2+sc;return`남은 식량을 찾았어요. 감자 +${2+sc}`+dRes('cloth',1+sc)}if(r<.7){D.runGold+=Math.round(R(20,50)*Math.ceil(D.floor/3)*(sc?1.5:1));if(Math.random()<.4){S.keys=(S.keys||0)+1;return'숨겨 둔 돈주머니와 녹슨 열쇠를 찾았어요! (열쇠 +1)'}return'숨겨 둔 돈주머니를 찾았어요!'}const L=D.lead;for(const t of group(D.floor)){const p=freeNear(L.x+2,L.y+2,3);if(p){const f=mkFoe(t,...p,false);f.aware=true;D.units.push(f)}}return'매복이에요! 몬스터가 튀어나왔어요!'}],['지나간다',()=>'']]},
 door:{n:'낡은 문',g:'▮',c:'#c8a86a',t:'이끼 낀 나무문이 반쯤 닫혀 있어요.',ch:[['힘껏 연다',()=>{const sc=qn('scav');if(Math.random()<(sc?.8:.6)){const g=Math.round(R(30,70)*Math.ceil(D.floor/3)*(sc?1.5:1));D.runGold+=g;const kk=mkey(pick(Object.keys(MAT)),matLv(D.floor));D.runMats[kk]=(D.runMats[kk]||0)+1;return`작은 보물 창고! 골드 +${g} · ${matName(kk)}`}const L=D.lead;L.hp=Math.max(1,L.hp-Math.round(L.maxhp*.2));return`함정이에요! ${L.name}이(가) 다쳤어요`}],['살살 두드려 본다',()=>Math.random()<.4?(D.runGold+=15,'문틈에서 동전이 굴러 나왔어요. 골드 +15'):'아무 일도 없었어요'],['지나간다',()=>'']]},
 gear:{n:'버려진 장비',g:'†',c:'#c8c8d8',t:'누군가 떨어뜨린 장비가 흙에 묻혀 있어요.',ch:[['줍는다',()=>{if(S.items.length>=storeCap())return'창고가 가득 차서 가져갈 수 없어요';const sc=qn('scav'),it=rollItem(pick(RECIPE),Math.max(1,matLv(D.floor)-1+(sc?1:0)),sc?1:0);if(sc)itMinR(it,1);it.id=++S.uid;S.items.push(it);return`${it.name}을(를) 주웠어요 (마을 창고로)${sc?' · 눈썰미 덕분에 좋은 물건을 골랐어요':''}`}],['지나간다',()=>'']]},
 spring:{n:'맑은 샘',g:'≈',c:'#6ac8f0',t:'차가운 샘물이 솟아요. 잠시 쉬어 갈 수 있을 것 같아요.',ch:[['쉬어 간다',()=>{for(const u of onMap('a')){u.hp=Math.min(u.maxhp,u.hp+Math.round(u.maxhp*.3));for(const k of ['poison','burn','slow','freeze'])delete u.st[k]}dSync();return'파티 체력 30% 회복 · 상태 이상 해제'}]]},
 shrine:{n:'미지의 존재',g:'?',c:'#c08aff',t:'어둠 속에서 무언가가 속삭여요… “대가를 치르면 힘을 주지.”',ch:[['골드 50을 바친다 (이번 탐험 골드에서)',()=>{D.runGold-=50;if(Math.random()<.65){for(const u of onMap('a'))u.st.atkUp=6;return'몸에 힘이 넘쳐요! 6턴 동안 공격력 증가'}return'…아무 대답이 없어요'},()=>D.runGold>=50],['말을 건다',()=>{if(Math.random()<.5){for(const u of onMap('a'))u.st.regen={v:Math.round(u.maxhp*.06),t:4};return'따뜻한 기운이 감싸요. 4턴 동안 재생'}D.lead.st.poison={d:Math.round(D.lead.maxhp*.06),t:3};return`차가운 손길! ${D.lead.name}이(가) 중독됐어요`}],['물러난다',()=>'']]},
 hidden:{n:'수상한 벽',g:'░',c:'#8a8a9a',t:'벽 한쪽에서 바람이 새어 나와요.',ch:[['밀어 본다',()=>{for(let y=0;y<D.H;y++)for(let x=0;x<D.W;x++)if(D.g[y][x]===0)D.seen.add(x+','+y);const p=freeNear(R(4,D.W-5),R(4,D.H-5),6);if(p)D.ch.push({x:p[0],y:p[1]});return'숨겨진 통로! 이 층의 지도가 모두 드러나고 보물상자가 하나 생겼어요'}],['지나간다',()=>'']]},
 mhurt:{n:'다친 용병',g:'☺',c:'#7ad6ff',t:'벽에 기대 앉은 용병이 피를 흘리고 있어요. “도와주면… 은혜는 갚지.”',ch:[['회복 물약을 준다',()=>dRecruit('회복 물약으로 상처를 돌봐 줬어요.'),()=>S.pots.heal>0&&roomFor(),()=>S.pots.heal--],['감자 3개를 나눠 준다',()=>dRecruit('감자를 나눠 먹으며 기운을 차렸어요.'),()=>S.food.p>=3&&roomFor(),()=>S.food.p-=3],['그냥 지나간다',()=>'']]},
 mfree:{n:'떠돌이 용병',g:'☺',c:'#7ad6ff',t:'무기를 손질하던 용병이 고개를 들어요. “계약금만 맞으면 함께하지.”',ch:[['계약한다 (이번 탐험 골드 120)',()=>dRecruit('계약서에 서명했어요.'),()=>D.runGold>=120&&roomFor(),()=>D.runGold-=120],['정중히 거절한다',()=>'']]},
 mcage:{n:'갇힌 용병',g:'☺',c:'#7ad6ff',t:'몬스터가 만든 나무 우리 안에 누군가 갇혀 있어요!',ch:[['우리를 부순다',()=>{let t=dRecruit('우리에서 풀어 줬어요.');if(Math.random()<.3){const L=D.lead;for(const k of group(D.floor)){const p=freeNear(L.x+2,L.y+1,3);if(p){const f=mkFoe(k,...p,false);f.aware=true;D.units.push(f)}}t+=' 그런데 우리를 지키던 몬스터들이 몰려와요!'}return t},()=>roomFor()],['지나간다',()=>'']]},
 lost:{n:'쓰러진 탐험가',g:'!',c:'#ff6a5a',t:'다친 탐험가가 벽에 기대 신음하고 있어요. 의뢰 게시판의 그 사람이에요!',ch:[['부축해서 데려간다',()=>{S.chainFound=1;return'탐험가를 구했어요! 마을의 의뢰 게시판에서 다음 단계를 진행하세요'}]]}};
const roomFor=()=>S.roster.length<capOf();
function dRecruit(pre){const P=(D.party||[]).filter(u=>S.roster.includes(u.m)),av=P.length?P.reduce((a,u)=>a+u.m.lv,0)/P.length:1;
 const m=mk(pick(Object.keys(CL)),Math.max(1,Math.round(av)+R(-2,1)));m.gr=rollGrade('elite');S.roster.push(m);let where='마을 여관에서 기다려요';
 if(S.party.length<4){S.party.push(m.id);const u=mkAlly(m);u.hp=Math.round(u.maxhp*.7);m.hp=u.hp;const q=freeNear(D.lead.x,D.lead.y,2);if(q){D.party.push(u);place(u,...q);D.units.push(u);where='바로 파티에 합류했어요'}}
 toast(`${m.name}(${GRADE[m.gr].n} ${JOBS[m.job].n} Lv.${m.lv})이(가) 동료가 됐어요!`);save();return`${pre} ${m.name}(${GRADE[m.gr].n} ${JOBS[m.job].n} Lv.${m.lv})이(가) 동료가 됐어요 · ${where}`}
function dEvents(){D.ev=[];const fr=isForest(D.floor),pool=fr?['herb','herb','wood','wood','camp','spring','shrine','gear','ore']:['ore','ore','herb','door','door','gear','spring','shrine','hidden','camp','timber'];
 const n=R(3,5)+(DM().ev||0),ok=(x,y)=>D.g[y][x]===0&&Math.abs(x-D.stx)+Math.abs(y-D.sty)>6&&!(x===D.sx&&y===D.sy)&&!D.ch.some(c=>c.x===x&&c.y===y)&&!D.ev.some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<6)&&!occAt(x,y);
 const put=k=>{for(let i=0;i<80;i++){const x=R(2,D.W-3),y=R(2,D.H-3);if(ok(x,y)){D.ev.push({x,y,k});return}}};
 for(let i=0;i<n;i++)put(pick(pool));if(roomFor()&&Math.random()<.15)put(pick(['mhurt','mfree','mcage']));if(S.chain===2&&!S.chainFound&&D.floor>=4)put('lost')}
const qn=q=>Math.min(2,onMap('a').filter(u=>hasQ(u.m,q)).length);
const EVQ={herb:['herbal','forager','porter'],wood:['lumber','porter'],timber:['lumber','porter'],ore:['miner','porter'],camp:['scav'],door:['scav'],gear:['scav']};
function dEventAt(x,y){if(!D||SCREEN!=='dungeon')return;const i=(D.ev||[]).findIndex(e=>e.x===x&&e.y===y);if(i<0)return;SFX.play('event');const e=D.ev[i],d=DEV[e.k];
 modal(`<div class="mhead"><h2><span style="color:${d.c}">${d.g}</span> ${d.n}</h2></div><p>${d.t}</p>${(()=>{const hs=(EVQ[e.k]||[]).flatMap(q=>onMap('a').filter(u=>hasQ(u.m,q)).map(u=>`${esc(u.name)}(${QK[q].n})`));return hs.length?`<p class="ok" style="color:#7dea8a">도움되는 특성: ${hs.join(', ')}</p>`:''})()}<div class="cards">${d.ch.map((c,j)=>`<button ${j===0?'class="pri"':''} ${c[2]&&!c[2]()?'disabled':''} data-act="devch" data-v="${i}|${j}">${c[0]}</button>`).join('')}</div>`)}
ACT.devch=v=>{const [i,j]=v.split('|').map(Number),e=D&&D.ev[i];if(!e)return closeModal();const d=DEV[e.k];if(d.ch[j][2]&&!d.ch[j][2]())return;if(d.ch[j][3])d.ch[j][3]();const msg=d.ch[j][1]();if(j<d.ch.length-1||d.ch.length===1)D.ev.splice(i,1);closeModal();if(msg)dlog(`${d.n}: ${msg}`,'gold');hud();draw()};
/* 정예 · 황금 몬스터 · 그 밖의 층 시작 처리 */
const NOMAPX=1;
const MARTCH={3:[[4,5,1]]};
/* 드랍·상점 무기: 종류는 지금 파티가 쓰는 것 중 무작위. 상점(마을)은 ★2 고정, 던전 상자·보스·첫 완주 보상은 ★2 80% / 그 던전 상한 별 20% */
function mkWpn2(){const inD=typeof D!=='undefined'&&D,st=inD&&Math.random()<.2?wCap():2;return mkWpn(pick(wTypes()),st)}
function dExtra(){if(D.mart)D.ch=((DT()?(DT().CH||{}):MARTCH)[D.floor]||[]).map(([x,y,gd])=>({x:x+3,y:y+3,gold:!!gd,mart:1}));D.chief=D.lead;D.tq=null;D.warn=null;
 const foes=onMap('e').filter(u=>!u.boss&&!((DT()&&DT().duo)||[]).includes(u.type));if(D.floor>=3)for(const f of foes)if(Math.random()<(.08+D.floor*.005)*(DM().elite||1)){Object.assign(f,{elite:1,name:'정예 '+f.name,maxhp:Math.round(f.maxhp*1.8),hp:Math.round(f.hp*1.8),atk:Math.round(f.atk*1.3),def:Math.round(f.def*1.2)})}
 if(S.bonus&&S.bonus.day===S.day&&S.bonus.gold&&!S.bonus.used&&foes.length){const f=pick(foes);S.bonus.used=1;Object.assign(f,{golden:1,name:'황금 '+f.name.replace('정예 ',''),maxhp:Math.round(f.maxhp*1.5),hp:Math.round(f.hp*1.5)});dlog('어딘가에서 황금빛이 반짝여요…','gold')}
 if(!NOMAPX)dEvents();else D.ev=[]}
/* 보스 패턴: 힘을 모은 뒤 넓은 범위 공격(붉은 칸) · 체력 절반 이하에서 2단계 */
function bossTurnOld(u){
 const ph2=u.hp<u.maxhp*.5;if(ph2&&!u.ph2){u.ph2=1;u.atk=Math.round(u.atk*1.2);dlog(`${u.name}이(가) 포효해요! 분노 상태 (공격력 증가, 패턴 가속)`,'red');dpop(u.id,'분노','crit')}
 if(D.warn&&D.warn.u===u.id){const W=D.warn;D.warn=null;let n=0;withB(u,9,0,2,()=>{log(`${u.name}: 대지 붕괴!`);for(const a of foes(u))if(W.t.some(([x,y])=>x===a.x&&y===a.y)){hit(u,a,1.35);n++}});dflash(W.t,'#ff3a2a');SFX.play('boom');D.shake={at:performance.now(),amp:7};for(const [X,Y] of W.t.filter((_,i)=>i%2===0))fxBurst(X*32+16,Y*32+16,['#8a7a6a','#5a4a3a','#ff7a3a'],5,45,450);if(!n)dlog('모두 피했어요!','ok');return true}
 if(!D.warn&&u.aware&&D.turn-(u.lastW||0)>=(ph2?4:6)&&onMap('a').some(a=>cheb(a,u)<=4)){u.lastW=D.turn;const t=[];const r=ph2?3:2;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if((Math.abs(a)+Math.abs(b)<=r+1)&&dWalk(u.x+a,u.y+b))t.push([u.x+a,u.y+b]);D.warn={u:u.id,t};SFX.play('warn');dlog(`${u.name}이(가) 땅을 움켜쥐고 힘을 모아요! 다음 차례에 붉은 칸이 무너져요! 공격 스킬을 맞히면 끊을 수 있어요`,'red');return true}
 return false}
function dOverlay(x,T,now){
 teleDraw(x,T,now);
 if(D.warn&&typeof bWarnDraw==='function'){try{bWarnDraw(x,T,now,D.warn)}catch(e){}}else if(D.warn){const a=.25+.2*Math.sin(now/120);x.fillStyle=`rgba(255,40,30,${a})`;for(const [X,Y] of D.warn.t)x.fillRect(X*T+1,Y*T+1,T-2,T-2);if(D.warn.cd){x.strokeStyle='rgba(255,80,60,.95)';x.lineWidth=2;for(const [X,Y] of D.warn.t)x.strokeRect(X*T+2,Y*T+2,T-4,T-4);let mx=0,my=0;for(const [X,Y] of D.warn.t){mx+=X;my+=Y}mx=mx/D.warn.t.length*T+16;my=my/D.warn.t.length*T+16;x.save();x.textAlign='center';x.textBaseline='middle';x.font='bold 22px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.lineWidth=4;x.strokeStyle='#000';x.strokeText(D.warn.cd,mx,my);x.fillStyle='#ffe0d0';x.fillText(D.warn.cd,mx,my);x.restore()}}
 x.textAlign='center';x.textBaseline='middle';x.font='bold 16px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';
 for(const e of D.ev||[]){if(!D.seen.has(e.x+','+e.y))continue;const d=DEV[e.k],px=e.x*T+16,py=e.y*T+16,b=Math.sin(now/300+e.x)*1.5;x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.arc(px,py+b,11,0,7);x.fill();x.strokeStyle=d.c;x.lineWidth=2;x.stroke();{x.imageSmoothingEnabled=true;if(!icoDraw(x,'ev_'+e.k,px-10,py+b-10,20,20)){x.fillStyle=d.c;x.fillText(d.g,px,py+b+1)}}}
 for(const u of D.units)if(u.on&&(u.elite||u.golden)&&D.seen.has(u.x+','+u.y)){x.strokeStyle=u.golden?'#ffd84a':'#ff7a5a';x.lineWidth=2;x.beginPath();x.ellipse(u.x*T+16,u.y*T+28,13,5,0,0,7);x.stroke()}
 if(tacNow()&&D.lead){const L=D.lead;x.strokeStyle='#ffe07a';x.lineWidth=2;x.setLineDash([4,3]);x.strokeRect(L.x*T+1,L.y*T+1,T-2,T-2);x.setLineDash([])}
 x.textAlign='start';x.textBaseline='alphabetic'}

