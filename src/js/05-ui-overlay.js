/* ===== 오픈월드 마을: 바깥 5칸(광장·북·남·동·서)을 한 장(world.jpg)으로 이어 붙여요 =====
   좌표·건물·NPC 데이터는 칸별 그대로 쓰고, 칸 경계를 넘으면 자연스럽게 옆 칸 좌표로 바뀌어요. 단위: 칸 한 장의 너비/높이 */
const OW={on:false/* 오픈월드 끔: 원래대로 칸별 마을 (켜려면 true) */,img:'assets/town/world.jpg?v=2',x0:-.461,x1:1.472,y0:-.652,y1:1.40,
 pans:{plaza:{ox:0,oy:0},north:{ox:0,oy:-.63},west:{ox:-.461,oy:-.022},east:{ox:.472,oy:-.022},south:{ox:0,oy:.40}}};
function owOwner(wx,wy){if(wx>=0&&wx<1&&wy>=0&&wy<1)return'plaza';if(wx>=0&&wx<1&&wy<0&&wy>=-.63)return'north';if(wx>=0&&wx<1&&wy>=1&&wy<1.40)return'south';
 if(wx<0&&wx>=-.461&&wy>=-.022&&wy<.978)return'west';if(wx>=1&&wx<1.472&&wy>=-.022&&wy<.978)return'east';return null}
/* 칸 경계를 넘으면 옆 칸 좌표로 바꿔요 (화면은 그대로 이어져 보임) */
function owSwitch(){const o=OW.pans[T2.pan];if(!o)return;const wx=T2.x+o.ox,wy=T2.y+o.oy,k=owOwner(wx,wy);if(!k||k===T2.pan)return;const Q=OW.pans[k];
 T2.pan=k;T2.x=wx-Q.ox;T2.y=wy-Q.oy;if(T2.goal){T2.goal.x+=o.ox-Q.ox;T2.goal.y+=o.oy-Q.oy}const n=$('.t2nm');if(n)n.textContent=T2P[k].n;try{epHudUpd()}catch(e){}}
function owIn(pan,x,y){const o=OW.pans[pan];return !o||owOwner(x+o.ox,y+o.oy)===pan}
if(!OW.on)OW.pans={};for(const k in OW.pans){T2P[k]._ow=k;T2P[k]._ex0=T2P[k].ex;T2P[k].ex={}}
/* 이음새 길 넓히기: 서쪽 칸 오른쪽 길(가는 한 줄)과 광장 왼쪽 길이 겹치게 */
function owOpen(P,x0,x1,y0,y1){const M=P.mask.split('|'),H=M.length,W=M[0].length;for(let gy=Math.floor(y0*H);gy<Math.ceil(y1*H);gy++){const r=M[gy].split('');for(let gx=Math.floor(x0*W);gx<Math.ceil(x1*W);gx++)r[gx]='1';M[gy]=r.join('')}P.mask=M.join('|');P._m=null;P._main=null}
if(OW.on){owOpen(T2P.west,.40,.47,.50,.53);owOpen(T2P.plaza,0,.05,.486,.583)}
const CAMPSP=(()=>{const xs=[.085,.184,.266,.363],o=[];for(const y of [.313,.441,.253,.381])for(const x of xs)o.push([x,y]);return o})();
const T2IN={guild:{plaza:'ghq1',north:'ghq1',west:'ghq1'},clinic:{plaza:'cvs',south:'cvs',west:'cvs'},forge:{west:'smithy'},shop:{west:'wshop'},farm:{south:'pfarm'},kitchen:{east:'rest'},passage:{west:'lab'},tavern:{plaza:'camp',north:'camp',east:'camp'}};
function t2Enter(pan){const P=T2P[pan];T2.ret={pan:T2.pan,x:T2.x,y:T2.y};T2.pan=pan;T2.x=P.exit[0];T2.y=P.exit[1]-.04;T2.face=0;T2.goal=null;TKEY.u=TKEY.d=TKEY.l=TKEY.r=0;rTown2()}
function t2Leave(){const P=T2P[T2.pan],r=T2.ret&&T2.ret.pan!==T2.pan?T2.ret:P.out;T2.pan=r.pan;T2.x=r.x;T2.y=Math.min(.95,r.y+.03);T2.face=2;T2.goal=null;T2.ret=null;TKEY.u=TKEY.d=TKEY.l=TKEY.r=0;rTown2()}
function t2Inner(o){
 const m=T2IN[o.id];if(m&&m[T2.pan]){t2Enter(m[T2.pan]);return true}
 if(o.id==='cook')return openCook(),true;
 if(o.id==='cvcounter'||o.id==='cvshelf')return openCvs(),true;
 if(o.id==='cvatm')return toast('ATM 화면에 「점검 중」이라고 떠 있어요'),true;
 if(o.id==='cvstock')return toast('「직원 외 출입 금지」 팻말이 붙어 있어요'),true;
 if(o.id==='party')return openParty(),true;
 {const GF={gup2:['ghq2',.79,.30],gelev:['ghq3',.91,.31],gdown1:['ghq1',.79,.33],gup3:['ghq3',.91,.31],gdown2:['ghq2',.79,.29],gelev1:['ghq1',.91,.32]};if(GF[o.id]){const [pn,x,y]=GF[o.id];T2.pan=pn;T2.x=x;T2.y=y;T2.face=2;T2.goal=null;rTown2();return true}}
 if(o.id==='mclerk'){dlgShow([{n:'마법상인',f:'assets/ui/mshop_face.png?v=1',t:pick(['어서 오게. 별빛이 자네를 이곳으로 이끌었군.','물약이 필요한가? 내 물건은 효과 하나는 확실하다네.','흠… 약초 냄새가 나는군. 좋은 모험가의 냄새야.'])}]).then(()=>openMShop());return true}
 if(o.id==='mbrew')return P.alchemy(),true;
 if(o.id==='gcheck')return P.ginfo(),true;
 if(o.id==='gmaster'){if(doyaOut()){if(!doyaAway())toast('도야가 파티에 들어가 있어서 자리를 비웠어요 · 파티에서 빼면 마스터실로 돌아와요');return P.guild(),true}dlgShow([{n:'도야',f:'assets/g/doya_face.png?v=3',t:(typeof ep5Line==='function'&&ep5Line())||pick(['왔군. 길드마스터실까지 올라온 걸 보니 용건이 있는 모양이다.','…세금 얘기라면 서두르도록. 나는 바쁘다.','길드의 명예는 너희 손에 달려 있다. 잊지 말도록.'])}]).then(()=>P.guild());return true}
 if(o.id==='grecep')return P.guild(),true;
 if(o.id==='gboard')return P.quests(),true;
 if(o.id==='ghonor')return P.ginfo(),true;
 if(o.id==='gbuild')return P.build(),true;
 if(o.id==='groster')return openParty(),true;
 if(o.id==='gstash')return (P.stash?P.stash():P.bag('wpn')),true;
 if(o.id==='gmeet')return toast('조용한 접견실이에요. 중요한 손님이 오면 이곳에서 만나요'),true;
 if(o.id==='fcraft'){FG.tab='craft';openForge();return true}
 if(o.id==='fenh'){FG.tab='enh';openForge();return true}
 if(o.id==='fsmelt')return openSmelt2(),true;
 if(o.id==='wclerk'){dlgShow([{n:'상점 주인',f:'assets/town/wshop_face.png?v=2',t:pick(['어서 오세요! 오늘 막 들어온 장비가 있어요~','튼튼한 무기, 든든한 방어구! 골라 보세요!','모험 떠나기 전엔 장비 점검 필수예요!'])}]).then(()=>P.shop());return true}
 if(o.id==='wdisp'||o.id==='adisp')return P.shop(),true;
 if(o.id==='frack')return toast('반짝이는 무기들이 진열돼 있어요'),true;
 if(o.id==='farm'){dlgShow([{n:'감자 농부',f:'assets/npc/pfarmer_f.png?v=1',t:pick(['어서 와! 씨앗 심고 물 한 번만 주면 알아서 쑥쑥 자라~','다 자란 작물은 안 시드니까 천천히 와도 돼!','씨앗은 편의점에서 팔아! 비료를 주면 더 많이 나와~'])}]).then(()=>openFarm());return true}
 if(o.id==='fgreen')return toast('유리 온실 안에 새싹들이 자라고 있어요. 곧 열려요!'),true;
 /* 2027-01-01 사용자 「감자 가판대에서 장비 파는 버그」: 가판대가 무기·방어구 상점(장비 사고팔기)을 열고 있었음 → 장비 창은 열지 않고 작물 쓰는 곳 안내 */
 if(o.id==='fmarket'){dlgShow([{n:'감자 농부',f:'assets/npc/pfarmer_f.png?v=1',t:pick(['거둔 감자는 요리하고, 납품 의뢰에 내고, 연금 소환에도 써!','가판대엔 오늘 캔 감자를 쌓아 두는 거야. 장비는 마을 무기·방어구 상점에서 사고팔아~','작물은 보글보글 솥에서 요리해 보면 좋아!'])}]);return true}
 if(o.id==='fpot')return openPlace('kitchen'),true;
 if(o.id==='fshed')return toast('감자 포대가 가득 쌓여 있어요'),true;
 if(o.id==='ore')return mineDig(o.i),true;
 if(o.id==='shaft')return toast('어두운 갱도 안쪽에서 곡괭이 소리가 들려요… 탄광 던전은 곧 열려요!'),true;
 if(o.id==='mtent')return toast('광부들이 쉬어 가는 천막이에요. 따뜻한 감자 스프 냄새가 나요'),true;
 if(o.id==='mboard')return toast('“광석 채굴 의뢰 모집 중!” — 곧 받을 수 있어요'),true;
 if(o.id==='msmith')return openPlace('forge'),true;
 if(o.id==='mfurn')return toast('용광로가 이글이글 타오르고 있어요'),true;
 if(o.id==='mcrys')return toast('수정이 은은하게 빛나요. 언젠가 캘 수 있을지도?'),true;
 if(o.id==='sleep')return ACT.sleep(),true;
 if(o.id==='hsave'){save();return toast(`💾 ${S.day}일차 진행 상황을 저장했어요`),true}
 if(o.id==='drink')return toast('시원한 감자 라떼가 진열돼 있어요. 곧 판매 예정!'),true;
 if(o.id==='alc'){dlgShow([{n:'연금술사 대머리',f:'assets/sq/dmage_fp.png?v=2',t:'흐흐… 골드와 감자를 솥에 넣으면, 시간이 지나 용병이 빚어져 나오지.'},{n:'연금술사 대머리',f:'assets/sq/dmage_fp.png?v=2',t:'많이 넣을수록 귀한 녀석이 나올 확률이 올라가. 해 보겠나?'}]).then(()=>openAlc());return true}
 if(o.id==='raidst'){S.ckpt>=16||(S.best||0)>=15?ACT.raid():toast('계단 아래로 찬 바람이 불어요. 지하 15층에 도달하면 내려갈 수 있어요');return true}
 if(o.id==='tube')return toast('보랏빛 수조 안에서 무언가 꿈틀거려요…'),true;
 if(o.id==='cage')return toast('철창은 굳게 잠겨 있어요'),true;
 if(o.id==='fire')return toast('벽난로가 따뜻하게 타오르고 있어요'),true;
 return false}

/* ===== 공용 UI 오버레이 ===== */
const PX=(x,y,w,h,W,H)=>`left:${x/W*100}%;top:${y/H*100}%;width:${w/W*100}%;height:${h/H*100}%`;
function uiOv(id,img,W,H){let d=$('#'+id);if(!d){d=document.createElement('div');d.id=id;d.className='uiov';d.innerHTML=`<div class="uist" style="aspect-ratio:${W}/${H};width:min(100vw,calc(100vh*${W/H}));background-image:url(${img})"></div>`;document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d&&id!=='cook'&&id!=='alc')d.remove()})}return d.querySelector('.uist')}
const fmtT=ms=>{const s=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),z=n=>String(n).padStart(2,'0');return`${z(h)}:${z(m)}:${z(s%60)}`};
const GST={C:1,N:2,R:3,E:4,L:5};
const faceOf=m=>m.uq&&UNIQ[m.uq]?(uqOf(m).face||uqOf(m).img):mercSpr(m).url;
const numF=n=>Number(n||0).toLocaleString('ko-KR');
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const c=$('#chefsel');if(c){c.remove();return}const a=$('#dsov')||$('#qbov')||$('#mdov')||$('#bgov')||$('#cook')||$('#alc')||$('#fgov')||$('#ptov')||$('#fmov')||$('#smov');if(a)a.remove()},true);

/* ===== 감자 요리실 ===== */
const DISHIMG='assets/food/dish.png?v=2';
const dishIc=(id,cls='')=>{const i=MEAL.findIndex(o=>o.id===id);return`<i class="dish ${cls}" style="background-image:url(${DISHIMG});background-position:${(i%5)*25}% ${Math.floor(i/5)*50}%"></i>`};
const ckS=()=>{S.cook=S.cook||{};const c=S.cook;c.ch=c.ch||[null,null,null];c.q=c.q||[null,null];c.st=c.st||{};c.ch=c.ch.map(id=>id&&S.roster.some(m=>m.id===id)?id:null);return c};
function chefSt(m){let h=0;for(const ch of String(m.id)+(m.name||''))h=(h*31+ch.charCodeAt(0))>>>0;const g=GST[m.gr||'N']||2;return{pw:8+m.lv*2+g*5+h%9,sp:3+g*3+(h>>4)%8,cr:2+g*2+(h>>8)%6}}
function ckTeam(){const c=ckS(),ms=c.ch.map(id=>S.roster.find(m=>m.id===id)).filter(Boolean);const t={n:ms.length,pw:0,sp:0,cr:0};for(const m of ms){const s=chefSt(m);t.pw+=s.pw;t.sp+=s.sp;t.cr+=s.cr}t.sp=Math.min(60,t.sp);t.cr=Math.min(50,t.cr);return t}
const kitLv=()=>Math.max(1,fl('kitchen')||0);
const ckDur=o=>Math.round((15+o.lv*12)*(1-ckTeam().sp/100))*1000;
const ndTxt=o=>Object.entries(mealNeed(o)).map(([k,v])=>`${k==='p'?'감자':k==='s'?'고구마':k.startsWith('i_')?ingNm(k):RES[k]} ${v}${foodHave(k)<v?'<b class="bad">(보유 '+foodHave(k)+')</b>':''}`).join(' · ');
const CK={tab:'r',off:0,sel:null};
function ckTick(){const c=ckS();let ch=false;c.q.forEach((q,i)=>{if(q&&Date.now()>=q.t0+q.dur){const o=MEAL.find(x=>x.id===q.id);const cr=Math.random()<q.cr/100,n=cr?2:1;(c.st[q.id]=c.st[q.id]||[]);for(let k=0;k<n;k++)c.st[q.id].push(q.mul);c.q[i]=null;ch=true;toast(cr?`대성공! ${o.n} 2개 완성!`:`${o.n} 완성! 요리 목록에서 먹을 수 있어요`)}});if(ch){save();if($('#cook'))cookR()}}
setInterval(()=>{if(typeof S!=='undefined'&&S&&S.cook)ckTick();if(typeof S!=='undefined'&&S&&S.alc)alTick()},1000);
function openCook(){CK.off=0;CK.sel=null;ckTick();cookR();clearInterval(openCook.iv);openCook.iv=setInterval(()=>{if(!$('#cook'))return clearInterval(openCook.iv);ckBars()},200)}
queueMicrotask(()=>{P.kitchen=openCook;P._forgeOld=P.forge;P.forge=openForge;P._farmOld=P.farm;P.farm=openFarm;ACT.farmgo=()=>{closeModal();openFarm()};ACT.farmquick=()=>{closeModal();openFarm()}});
function ckBars(){const c=ckS();c.q.forEach((q,i)=>{const b=$('#ckbar'+i),t=$('#cktm'+i);if(!b)return;if(!q){b.style.width='0';return}const f=Math.min(1,(Date.now()-q.t0)/q.dur);b.style.width=(f*100)+'%';if(t)t.textContent=fmtT(q.t0+q.dur-Date.now())})}
function cookR(){const W=1672,H=941,st=uiOv('cook','assets/ui/cook.jpg?v=1',W,H),c=ckS(),T=ckTeam(),kl=kitLv(),b=BUFF(),X=(x,y,w,h)=>PX(x,y,w,h,W,H);
 const slots=[428,745,1063].map((x0,i)=>{const m=S.roster.find(z=>z.id===c.ch[i]);return`<button class="ckslot ${m?'on':''}" style="${X(x0+16,192,152,146)}" data-ck="chef" data-v="${i}">${m?`<img src="${faceOf(m)}" class="${m.uq?'':'pxi'}" alt=""><em>Lv.${m.lv}</em>`:''}</button>${m?`<button class="ckun" style="${X(x0+146,182,34,34)}" data-ck="unchef" data-v="${i}" title="배치 해제">✕</button>`:''}<div class="cknm" style="${X(x0+14,360,156,36)}">${m?esc(m.name):'요리사 배치'}</div>`}).join('');
 let list;if(CK.tab==='r')list=MEAL.map(o=>({o,lock:o.lv>kl,cnt:0}));else list=MEAL.filter(o=>(c.st[o.id]||[]).length).map(o=>({o,cnt:c.st[o.id].length}));
 const rows=Math.max(1,Math.ceil(list.length/5));CK.off=Math.max(0,Math.min(CK.off,rows-2));
 const xs=[78,212,345,478,611],ys=[548,685];let cells='';for(let k=0;k<10;k++){const it=list[CK.off*5+k];if(!it)continue;const o=it.o;
  cells+=`<button class="ckcell ${it.lock?'lock':''} ${CK.sel===o.id?'sel':''} ${CK.tab==='r'&&!it.lock&&!mealOk(o)?'lack':''}" style="${X(xs[k%5],ys[k>>1>=0?Math.floor(k/5):0],120,120)}" data-ck="sel" data-v="${o.id}" title="${o.n} · ${o.d}">${dishIc(o.id)}<span>${it.lock?'🔒 Lv.'+o.lv:o.n}</span>${it.cnt?`<b class="ckcnt">×${it.cnt}</b>`:''}</button>`}
 if(!list.length)cells=`<div class="ckempty" style="${X(78,548,653,257)}">${CK.tab==='r'?'':'아직 완성된 요리가 없어요.<br>감자 요리 탭에서 요리를 시작해 보세요!'}</div>`;
 const so=CK.sel&&MEAL.find(o=>o.id===CK.sel);let info;
 if(so&&CK.tab==='r'){const lock=so.lv>kl,free=c.q.indexOf(null);info=`<span>${dishIc(so.id,'sm')}<b>${so.n}</b> · ${so.d} · ${ndTxt(so)} · ⏱ ${fmtT(ckDur(so))}</span><button class="ckgo" data-ck="cook" ${lock||!mealOk(so)||free<0||!T.n?'disabled':''}>${lock?`식당 Lv.${so.lv} 필요`:!T.n?'요리사 필요':free<0?'조리대 가득':'조리하기'}</button>`}
 else if(so){const n=(c.st[so.id]||[]).length,mx=Math.max(...(c.st[so.id]||[1]));info=`<span>${dishIc(so.id,'sm')}<b>${so.n}</b> ×${n} · ${so.d} · 품질 ×${mx.toFixed(2)}</span><button class="ckgo" data-ck="eat" ${b||!n?'disabled':''}>${b?'오늘은 이미 먹었어요':'다같이 먹기'}</button>`}
 else info=`<span class="dim">${b?`오늘의 식사: <b>${b.n}</b> · ${b.d}`:'요리를 고르면 재료와 효과가 보여요. 완성된 요리는 요리 목록에서 먹으면 하루 버프!'}</span>`;
 const q=c.q.map((x,i)=>{const y=[562,717][i],o=x&&MEAL.find(z=>z.id===x.id);return`<div class="ckqi" style="${X(905,y+2,105,102)}">${o?dishIc(o.id):''}</div><div class="ckql" style="${X(1045,y+8,412,44)}">${o?`<b>${o.n}</b> <span id="cktm${i}">${fmtT(x.t0+x.dur-Date.now())}</span>`:'<span class="dim">빈 조리대</span>'}</div><div class="ckbw" style="${X(1047,y+64,410,22)}"><i id="ckbar${i}"></i></div>${o?`<div class="ckpot" style="${X(1490,[557,713][i],100,120)};background-position-y:${i*100}%"></div>`:''}`}).join('');
 st.innerHTML=`<button class="uix" style="${X(1604,76,54,54)}" data-ck="close">✕</button>
 <div class="uival" style="${X(1205,20,135,40)}">${numF(S.gold)}</div><div class="uival" style="${X(1475,20,135,40)}">${numF(S.food.p)}</div>
 ${slots}<div class="ckteam" style="${X(428,402,820,30)}">요리력 ${T.pw} · 조리 속도 +${T.sp}% · 대성공 ${T.cr}%${T.n?'':' — 빈 칸(+)을 눌러 요리사를 배치하세요'}</div>
 <button class="cktab ${CK.tab==='r'?'on':''}" style="${X(112,452,312,62)}" data-ck="tab" data-v="r"></button><button class="cktab ${CK.tab==='s'?'on':''}" style="${X(437,466,336,48)}" data-ck="tab" data-v="s"></button>
 ${cells}<button class="ckar" style="${X(756,532,42,36)}" data-ck="up"></button><button class="ckar" style="${X(756,816,42,38)}" data-ck="dn"></button>
 <div class="ckinfo" style="${X(70,812,690,58)}">${info}</div>${q}`;
 ckBars();
 st.onclick=e=>{const t=e.target.closest('[data-ck]');if(!t)return;const a=t.dataset.ck,v=t.dataset.v;
  if(a==='close')return $('#cook').remove();if(a==='chef')return chefSel(+v);if(a==='unchef'){c.ch[+v]=null;save();return cookR()}
  if(a==='tab'){CK.tab=v;CK.off=0;CK.sel=null;return cookR()}if(a==='up'){CK.off--;return cookR()}if(a==='dn'){CK.off++;return cookR()}
  if(a==='sel'){CK.sel=v;return cookR()}
  if(a==='cook'){const o=MEAL.find(x=>x.id===CK.sel),i=c.q.indexOf(null),TT=ckTeam();if(!o||i<0||!TT.n||o.lv>kitLv()||!mealOk(o))return;for(const [k,n] of Object.entries(mealNeed(o)))foodTake(k,n);c.q[i]={id:o.id,t0:Date.now(),dur:ckDur(o),mul:+(1+TT.pw/300).toFixed(3),cr:TT.cr};save();render();cookR();return toast(`${o.n} 조리를 시작했어요`)}
  if(a==='eat'){const o=MEAL.find(x=>x.id===CK.sel),arr=c.st[CK.sel];if(!o||!arr||!arr.length||BUFF())return;const mx=Math.max(...arr);arr.splice(arr.indexOf(mx),1);if(!arr.length)delete c.st[o.id];
   const mul=mx*(1+.1*(kitLv()-1)),bb={};for(const [k,x] of Object.entries(o.b))bb[k]=+(x*mul).toFixed(3);S.buff={day:S.day,n:o.n,d:o.d+` (×${mul.toFixed(2)})`,b:bb};if(o.fat)S.roster.forEach(m=>{m.fat=Math.max(0,(m.fat||0)-1)});save();render();CK.sel=null;cookR();toast(`${o.n}! 오늘 하루 ${o.d} · 효과 ×${mul.toFixed(2)}`)}};
 st.onwheel=e=>{if(e.clientX<st.getBoundingClientRect().left+st.clientWidth*.5){CK.off+=e.deltaY>0?1:-1;cookR()}}}

/* ===== 요리사 선택 ===== */
const CS={slot:0,tab:'all',asc:false,off:0,sel:null};
const CSTAB=['all','sw','sh','wd','hl','bw','hat'];
function csList(){const c=ckS();let L=S.roster.slice();const jb=m=>JOBS[m.job]||{},bs=m=>jb(m).base||m.base,sh=m=>['knight','paladin'].includes(m.job)||/탱/.test(jb(m).role||'');
 const f={all:()=>1,sw:m=>(bs(m)==='war'||bs(m)==='rog')&&!sh(m),sh,wd:m=>bs(m)==='mag',hl:m=>bs(m)==='hea',bw:m=>bs(m)==='arc',hat:()=>1}[CS.tab];L=L.filter(f);
 const k=CS.tab==='hat'?m=>chefSt(m).pw:m=>(GST[m.gr||'N']||2)*1000+chefSt(m).pw;L.sort((a,b)=>CS.asc?k(a)-k(b):k(b)-k(a));return L}
function chefSel(slot){CS.slot=slot;CS.off=0;const c=ckS();CS.sel=c.ch[slot]||null;csR()}
function csR(){const W=1536,H=1024,st=uiOv('chefsel','assets/ui/chef.jpg?v=2',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),c=ckS(),L=csList();
 const rows=Math.max(1,Math.ceil(L.length/5));CS.off=Math.max(0,Math.min(CS.off,rows-3));
 const xs=[133,290,446,601,757],ys=[303,451,599];let cells='';for(let k=0;k<15;k++){const m=L[CS.off*5+k];if(!m)continue;const at=c.ch.indexOf(m.id);
  cells+=`<button class="cscell ${CS.sel===m.id?'sel':''}" style="${X(xs[k%5]+4,ys[Math.floor(k/5)]+4,132,122)};--gc:${GRADE[m.gr||'N'].c}" data-cs="pick" data-v="${m.id}" title="${esc(m.name)}"><img src="${faceOf(m)}" class="${m.uq?'':'pxi'}" alt=""><em>Lv.${m.lv}</em>${at>=0?`<b class="csat">${at+1}번</b>`:''}<span>${esc(m.name)}</span></button>`}
 const tr=[[133,200,117,62],[255,200,76,62],[338,200,78,62],[424,200,78,62],[510,200,78,62],[596,200,78,62],[682,200,86,62]];
 const tabs=CSTAB.map((t,i)=>`<button class="cstab ${CS.tab===t?'on':''}" style="${X(...tr[i])}" data-cs="tab" data-v="${t}" title="${['전체','전사·도적','방어(기사)','마법사','사제·음유시인','궁수','요리력 순'][i]}"></button>`).join('');
 const m=S.roster.find(z=>z.id===CS.sel),s=m&&chefSt(m),g=m?(GST[m.gr||'N']||2):0;
 st.innerHTML=`<button class="uix csx" style="${X(1358,97,82,78)}" data-cs="close"></button>${tabs}
 <button class="cssort" style="${X(813,207,145,51)}" data-cs="sort" title="정렬 방향 바꾸기">${CS.asc?'<i>▲</i>':''}</button>${cells}
 <button class="ckar" style="${X(920,295,44,50)}" data-cs="up"></button><button class="ckar" style="${X(920,710,44,44)}" data-cs="dn"></button>
 <div class="csport" style="${X(1024,247,158,158)}">${m?`<img src="${faceOf(m)}" class="${m.uq?'':'pxi'}" alt="">`:''}</div>
 <div class="csstar" style="${X(1198,280,152,46)}">${m?`<span class="ystar">${'★'.repeat(g)}</span>`:''}</div>
 <div class="csnm" style="${X(1207,335,200,42)}">${m?`${esc(m.name)} <small>Lv.${m.lv}</small>`:'용병을 골라요'}</div>
 ${[['pw',''],['sp','%'],['cr','%']].map(([k,u],i)=>`<div class="csv" style="${X(1279,[525,596,666][i],122,41)}">${s?(k==='sp'?'+':'')+s[k]+u:'-'}</div>`).join('')}
 <button class="csgo" style="${X(570,797,396,80)}" data-cs="go" ${m?'':'disabled'}></button>
`;
 st.onclick=e=>{const t=e.target.closest('[data-cs]');if(!t)return;const a=t.dataset.cs,v=t.dataset.v;
  if(a==='close')return $('#chefsel').remove();if(a==='tab'){CS.tab=v;CS.off=0;return csR()}if(a==='sort'){CS.asc=!CS.asc;return csR()}
  if(a==='up'){CS.off--;return csR()}if(a==='dn'){CS.off++;return csR()}if(a==='pick'){CS.sel=+v;return csR()}
  if(a==='go'){if(!CS.sel)return;const o=c.ch.indexOf(CS.sel);if(o>=0)c.ch[o]=null;c.ch[CS.slot]=CS.sel;save();$('#chefsel').remove();cookR();const mm=S.roster.find(z=>z.id===CS.sel);toast(`${mm.name}을(를) ${CS.slot+1}번 요리사로 배치했어요`)}};
 st.onwheel=e=>{CS.off+=e.deltaY>0?1:-1;csR()}}

/* ===== 연금 소환 ===== */
const AL={g:0,p:0},ALMAX={g:3000,p:100};
const alCap=k=>Math.max(0,Math.min(k==='g'?S.gold:S.food.p,ALMAX[k])); // 넣을 수 있는 최대치 (보유량과 1회 한도 중 작은 쪽)
const alS=()=>{S.alc=S.alc||{sl:[null,null]};return S.alc};
const alDur=(g,p)=>Math.round(30+g*.3+p*6)*1000;
function alOdds(g,p){const v=g+p*20;return{L:Math.min(.04,v/60000),E:Math.min(.3,v/8000),R:Math.min(.6,v/3000)}}
/* 연성 시간: 용병마다 고유한 시간 (등급 범위 안에서 이름으로 정해진 랜덤) — ★3 1~20분 · ★4 21~40분 · ★5 41~60분 */
const UQT={seokju:58};
function uqTime(m){const k=m&&m.uq,gr=(m&&m.gr)||'R';if(k&&UQT[k])return UQT[k]*60000;const [lo,hi]=gr==='L'?[41,60]:gr==='E'?[21,40]:[1,20];let h=2166136261;for(const c of (k||m.name||'x'))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const sec=lo*60+h%((hi-lo)*60+1);return sec*1000}
function alRoll(g,p){const o=alOdds(g,p),r=Math.random(),gr=r<o.L?'L':r<o.L+o.E?'E':r<o.L+o.E+o.R?'R':(Math.random()<.3?'C':'N');
 const top=Math.max(1,...S.roster.map(m=>m.lv)),busy=(alS().sl||[]).filter(Boolean).map(x=>x.m&&x.m.uq);
 /* 2026-12-24 사용자: 처음 연성(서브퀘 #05 체험 포함)에는 카일·리나·의사맨이나 이미 데리고 있는 용병(중복 → 초월석)이 안 나오게 */const first=!(S.alN>0);S.alN=(S.alN||0)+1;
 const free=gg=>Object.keys(UNIQ).filter(k=>!UNIQ[k].starter&&!UNIQ[k].drop&&(UNIQ[k].gr||'L')===gg&&!(first&&(['kail','rina','doctor'].includes(k)||S.roster.some(r=>r.uq===k)))&&(!S.roster.some(r=>r.uq===k)||trRoom(k))&&!busy.includes(k)&&!(S.uqDead||[]).includes(k));
 /* 획득 연출(전용 그림)이 있는 고유 용병만 나와요 — 일반 용병은 더 이상 연성되지 않아요 */
 const fa=gg=>free(gg).filter(k=>ACQIMG[k]);const ord={L:['L','E','R'],E:['E','R','L'],R:['R','E','L'],N:['R','E','L'],C:['R','E','L']}[gr]||['R','E','L'];
 let uq=null;for(const g2 of ord){uq=pick(fa(g2))||null;if(uq)break}
 /* 2026-12-24 사용자: 소환권·연성으로 나오는 용병은 항상 Lv.1 */
 let m;if(uq){const u=UNIQ[uq];m=mk(u.base,1);Object.assign(m,{name:u.name,job:u.job,uq,qk:UQQK[uq]||[],gr:u.gr||gr})}
 else{m=mk(pick(Object.keys(CL)),1);m.gr=gr==='L'?'E':gr}
 m.hp=stats(m).hp;return m}
function alTick(){const a=S.alc;if(!a||!a.sl)return;let ch=false;a.sl.forEach(x=>{if(x&&!x.ok&&Date.now()>=x.t0+x.dur){x.ok=1;ch=true}});if(ch){save();toast('🔮 춘식이 제작이 끝났어요! 수상한 비밀창고에서 수령하세요 · 자동 저장됨')}}
function openAlc(){AL.g=Math.min(S.gold,AL.g||0);AL.p=Math.min(S.food.p,AL.p||0);alR();clearInterval(openAlc.iv);openAlc.iv=setInterval(()=>{if(!$('#alc'))return clearInterval(openAlc.iv);alUpd()},250)}
function alUpd(){const a=alS();let re=false;a.sl.forEach((x,i)=>{if(!x)return;const el=$('#alslot'+i);if(!el)return;const done=Date.now()>=x.t0+x.dur;if(done!==(el.dataset.st==='done')){re=true;return}if(!done){$('#altm'+i).textContent=fmtT(x.t0+x.dur-Date.now());$('#albar'+i).style.width=Math.min(100,(Date.now()-x.t0)/x.dur*100)+'%'}});if(re&&!document.activeElement?.matches?.('.alin'))alR()}
function alR(){const W=1670,H=941,st=uiOv('alc','assets/alc/base.jpg?v=1',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),a=alS();
 const slot=(x,i)=>{const x0=[330,1015][i],sd='LR'[i];const done=x&&Date.now()>=x.t0+x.dur,stt=!x?'emp':done?'done':'run';
  return`<div class="alslot" id="alslot${i}" data-st="${stt}" style="${X(x0,140,330,385)};background-image:url(assets/alc/${stt}${sd}.png?v=1)">${stt==='run'?`<div class="altm" id="altm${i}">${fmtT(x.t0+x.dur-Date.now())}</div><div class="albw"><i id="albar${i}" style="width:${Math.min(100,(Date.now()-x.t0)/x.dur*100)}%"></i></div>`:''}${stt==='done'?`<button class="algo" data-al="claim" data-v="${i}"></button>`:''}${stt==='emp'?`<button class="alemp" data-al="focus"></button>`:''}</div>`};
 const qm=sq5Free(),pc=v=>(v*100).toFixed(v<.01?1:0)+'%';
 const calc=()=>{const gOk=AL.g>=100||qm,fill=gOk&&AL.p>=5,o=alOdds(AL.g,AL.p);return{ok:fill&&a.sl.includes(null)&&S.gold>=AL.g&&S.food.p>=AL.p,tm:fill?(o.L>0?'1~60분':o.E>0?'1~40분':'1~20분'):'--:--:--',od:fill?`★3 ${pc(o.R)} · ★4 ${pc(o.E)} · ★5 ${pc(o.L)}`:'골드 100 · 감자 5 이상 넣어야 해요'}},C=calc();
 st.innerHTML=`<button class="uix" style="${X(1606,78,52,52)}" data-al="close">✕</button>
 <div class="uival" style="${X(1168,20,135,40)}">${numF(S.gold)}</div><div class="uival" style="${X(1458,20,135,40)}">${numF(S.food.p)}</div>
 ${a.sl.map(slot).join('')}
 <button class="alpm" style="${X(343,712,58,58)}" data-al="g-"></button><button class="alpm" style="${X(572,712,58,58)}" data-al="g+"></button>
 <button class="alpm" style="${X(343,787,58,58)}" data-al="p-"></button><button class="alpm" style="${X(572,787,58,58)}" data-al="p+"></button>
 <input class="alv alin" data-in="g" aria-label="골드 직접 입력" title="눌러서 직접 입력" type="text" inputmode="numeric" autocomplete="off" style="${X(410,716,155,50)}" value="${numF(AL.g)}"><input class="alv alin" data-in="p" aria-label="감자 직접 입력" title="눌러서 직접 입력" type="text" inputmode="numeric" autocomplete="off" style="${X(410,790,155,50)}" value="${numF(AL.p)}">
 <div class="alv big" style="${X(865,746,262,54)}">${C.tm}</div>
 <div class="alodd" style="${X(770,806,400,26)}">${C.od}</div>
 <button class="algo2 ${C.ok?'':'off'}" style="${X(1232,680,332,155)}" data-al="start"></button>`;
 /* 숫자 칸을 눌러 직접 입력: 숫자만 받고, 넣을 수 있는 최대치를 넘으면 바로 최대치로 고쳐요 (입력 중엔 화면을 다시 그리지 않음) */
 const sync=()=>{const c=calc();st.querySelector('.alv.big').textContent=c.tm;st.querySelector('.alodd').textContent=c.od;st.querySelector('.algo2').classList.toggle('off',!c.ok)};
 st.querySelectorAll('.alin').forEach(el=>{const k=el.dataset.in;
  el.onfocus=()=>{el.value=AL[k]||'';el.select()};
  el.oninput=()=>{const t=el.value.replace(/[^0-9]/g,''),n=Math.min(alCap(k),+t||0);AL[k]=n;const v=t===''?'':String(n);if(el.value!==v)el.value=v;sync()};
  el.onblur=()=>{el.value=numF(AL[k]);sync()};
  el.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'||e.key==='Escape')el.blur()};el.onkeyup=e=>e.stopPropagation()});
 st.onclick=e=>{const t=e.target.closest('[data-al]');if(!t)return;const k=t.dataset.al,v=t.dataset.v,mul=e.shiftKey?10:1;
  if(k==='close')return $('#alc').remove();
  if(k==='g+'){AL.g=Math.min(alCap('g'),AL.g+(AL.g<100?100:50)*mul);return alR()}if(k==='g-'){AL.g=Math.max(0,AL.g-50*mul);if(AL.g<100)AL.g=0;return alR()}
  if(k==='p+'){AL.p=Math.min(alCap('p'),AL.p+5*mul);return alR()}if(k==='p-'){AL.p=Math.max(0,AL.p-5*mul);return alR()}
  if(k==='focus')return toast('아래에서 골드와 감자를 정하고 소환 시작을 눌러요');
  if(k==='start'){if(!calc().ok)return toast(!a.sl.includes(null)?'솥이 모두 사용 중이에요':S.gold<AL.g||S.food.p<AL.p?'재화가 부족해요':'골드 100 · 감자 5 이상 넣어야 해요');const i=a.sl.indexOf(null);S.gold-=AL.g;S.food.p-=AL.p;a.sl[i]=(()=>{const m=alRoll(AL.g,AL.p);return{t0:Date.now(),dur:uqTime(m),g:AL.g,p:AL.p,m}})();if(qm)sq5Started(a.sl[i]);AL.g=Math.min(AL.g,S.gold);AL.p=Math.min(AL.p,S.food.p);save();render();alR();return toast('솥이 보글보글 끓기 시작했어요!')}
  if(k==='claim'){const x=a.sl[+v];if(!x||Date.now()<x.t0+x.dur)return;if(S.roster.length>=capOf())return toast('길드 정원이 가득 찼어요. 용병을 내보낸 뒤 수령하세요');const m=x.m;a.sl[+v]=null;m.id=++S.uid;delete m.ok;S.roster.push(m);if(S.party.length<4)S.party.push(m.id);save();render();alR();setTimeout(()=>toast('💾 소환 결과를 자동 저장했어요'),400);
   if(m.uq)showAcquire(m);else toast(`${GRADE[m.gr||'N'].n} ${JOBS[m.job].n} ${m.name}이(가) 솥에서 나왔어요!`);if(x.sq===5){const al=$('#alc');if(al)al.remove();sq5Claimed(m)}}}}

/* ===== 파티 편성 (춘식이 수용소) ===== */
const PT={tab:'all',asc:false,off:0,sel:null};
const mPow=m=>{const s=stats(m);return Math.round(s.hp/2+s.atk*3+s.def*2+s.spd*2)};
function ptList(){const jb=m=>JOBS[m.job]||{},bs=m=>jb(m).base||m.base,sh=m=>['knight','paladin'].includes(m.job)||/탱/.test(jb(m).role||'')||(m.uq&&/탱/.test((UNIQ[m.uq]||{}).role||''));
 const f={all:()=>1,sw:m=>bs(m)==='war'&&!sh(m),sh,rg:m=>bs(m)==='rog',hl:m=>bs(m)==='hea',bw:m=>bs(m)==='arc',mg:m=>bs(m)==='mag'}[PT.tab];
 const k=m=>(GST[m.gr||'N']||2)*1e5+mPow(m);return S.roster.filter(f).sort((a,b)=>PT.asc?k(a)-k(b):k(b)-k(a))}
queueMicrotask(()=>{P.inn=()=>openParty();P.tavern=()=>toast('춘식이(용병)는 수상한 비밀창고의 가마솥에서 제작할 수 있어요')});

/* ===== 인벤토리 UI (assets/ui/bag.jpg 1448x1086) ===== */
const BG={tab:'wpn',sel:0},BGT=[['wpn','무기'],['arm','방어구'],['acc','장신구'],['use','소비'],['mat','재료'],['farm','농장'],['etc','기타']];
function bgItems(t){const L=[],eq=sl=>S.items.filter(i=>sl.includes(i.slot)).sort(itSort).forEach(it=>{ofiOk(it);const o=ownerOf(it);L.push({ic:it.wt!=null?wIcon(it):ASL[it.slot]!=null?aIcon(it):II(it.rc),n:it.name,g:RAR[it.rar].n,c:RAR[it.rar].c,st:'★'+(it.wt!=null?(it.wst||1):Math.min(5,(it.rar||0)+1)),en:it.en||0,l2:`${SLOTN[it.slot]}${it.wt!=null?(it.en?' · +'+it.en:''):' · Lv'+it.lv} · ${itStat(it)}`,d:`${o?esc(o.name)+' 착용 중':'용병 상세에서 장착할 수 있어요'}<br>착용: ${it.cls.length>2?'모든 직업':it.cls.map(c=>CL[c].n).join('/')}<br>판매가 ${itPrice(it)}골드`,lock:!!it.lock,
  b1:o?null:{t:it.lock?'잠금 해제':'잠그기',a:'lock',v:it.id},b2:o?null:{t:`판매 · ${itPrice(it)}골드`,a:'sell',v:it.id,off:it.lock}})});
 if(t==='wpn')eq(['w']);if(t==='arm')eq(['h','a','g','b','k']);if(t==='acc')eq(['n','c']);
 if(t==='use'){const c=ckS(),bf=BUFF();Object.entries(c.st).forEach(([id,arr])=>{const o=MEAL.find(x=>x.id===id);if(!o||!arr||!arr.length)return;const mx=Math.max(...arr);L.push({ic:dishIc(id),n:o.n,q:arr.length,l2:`보유 ${arr.length}개 · 품질 ×${mx.toFixed(2)}`,d:`${o.d} (오늘 하루, 파티 전원)<br>마을에서 먹어 두면 오늘 던전 전투 내내 효과가 유지돼요.<br>하루에 한 가지만 먹을 수 있어요.${bf?`<br><b style="color:#ffd77a">지금 효과: ${esc(bf.n)} · ${esc(bf.d)}</b>`:''}`,b1:{t:bf?'오늘은 이미 먹었어요':'먹기 (오늘 하루 버프)',a:'bgeat',v:id,off:!!bf}})});}
 if(t==='use')Object.entries(POT).forEach(([k,o])=>{const q=S.pots[k]||0;if(q)L.push({ic:II('p_'+k),n:o.n,q,l2:`보유 ${q}개`,d:`${o.d}<br>사용: 던전에서 물약 버튼 (턴 소비)<br>획득: 마법·잡화점`})});
 if(t==='use')CVS.forEach(o=>{const q=(S.cvi||{})[o.id]||0;if(q&&o.pot)L.push({ic:cvsIc(o.id),n:o.n,q,l2:`보유 ${q}개 · ${POT[o.pot].n}과 같은 효과`,d:`${POT[o.pot].d}<br>사용: 던전에서 아래 칸 (턴 소비)<br>획득: 편의점 24`})});
 if(t==='mat'){Object.keys(S.mats).filter(k=>S.mats[k]>0).sort().forEach(k=>{const p=k.split(':')[1]*4;L.push({ic:II(k.split(':')[0]),n:matName(k),q:S.mats[k],l2:`보유 ${S.mats[k]}개`,d:'몬스터 부산물. 레벨이 높을수록 좋은 장비가 나와요.<br>사용: 대장간 장비 제작',b2:{t:`1개 판매 · ${p}골드`,a:'sellm',v:k}})});
  Object.keys(HERB).forEach(k=>{if(S.herbs[k])L.push({ic:II('h_'+k),n:HERB[k],q:S.herbs[k],l2:`보유 ${S.herbs[k]}개`,d:'던전에서 주운 약초<br>사용: 마법·잡화점에서 물약·비약'})});
  if(S.res.iore)L.push({ic:II('ironore'),n:'철광석',q:S.res.iore,l2:`보유 ${S.res.iore}개`,d:'탄광에서 캔 철광석<br>사용: 대장간 제련소에서 철괴로'});
  if(S.ore)L.push({ic:II('ironore'),n:'철괴',q:S.ore,l2:`보유 ${S.ore}개`,d:'제련한 철괴<br>사용: 대장간 제작·강화',b2:{t:'1개 판매 · 15골드',a:'sello'}});
  Object.keys(RES).filter(k=>!['wheat','carrot','iore'].includes(k)&&S.res[k]>0).forEach(k=>L.push({ic:II(k),n:RES[k],q:S.res[k],l2:`보유 ${S.res[k]}개`,d:(RESD[k]||'').replace('. ','<br>')}))}
 if(t==='farm'){if(S.food.p)L.push({ic:II('potato'),n:'감자',q:S.food.p,l2:`보유 ${S.food.p}개`,d:'농장에서 거둔 감자<br>사용: 요리 · 연금술사 소환 · 의뢰 납품'});if(S.food.s)L.push({ic:II('sweet'),n:'고구마',q:S.food.s,l2:`보유 ${S.food.s}개`,d:'달콤한 고구마<br>사용: 요리 · 던전 식량 · 의뢰 납품'});
  if(S.res.carrot)L.push({ic:II('carrot'),n:'당근',q:S.res.carrot,l2:`보유 ${S.res.carrot}개`,d:'농장에서 거둔 당근<br>사용: 요리(해시브라운·수프·샐러드·스튜) · 의뢰 납품'});if(S.res.wheat)L.push({ic:II('wheat'),n:'밀',q:S.res.wheat,l2:`보유 ${S.res.wheat}개`,d:'농장에서 거둔 밀<br>사용: 요리(그라탕·크로켓·감자전·뇨끼) · 의뢰 납품'});
  {const f=frS();FRK.forEach(k=>{if(f.sd[k])L.push({ic:frSeedIc(k,'bgsd'),n:FRC[k].n+' 씨앗',q:f.sd[k],l2:`보유 ${f.sd[k]}개 · ${frTm(FRC[k].m)}`,d:`서울 감자농장 밭에 심고 물을 한 번 주면 ${frTm(FRC[k].m)} 뒤에 ${FRC[k].n} ${FRC[k].y}개<br>살 곳: 편의점 「기타」`})});if(f.ft)L.push({ic:'<img class="frsd bgsd" src="assets/farm/fert.png?v=1" alt="">',n:'비료',q:f.ft,l2:`보유 ${f.ft}개`,d:'자라는 작물에 주면 수확량 +2<br>살 곳: 편의점 「기타」'})}}
 if(t==='etc'){if(S.coin)L.push({ic:'<img src="assets/casino/coin.webp?v=1" alt="" style="width:100%;height:100%;object-fit:contain">',n:'도박장 코인',q:S.coin,l2:`보유 ${S.coin}개`,d:'비밀통로 지하 도박장 코인. 감자 1개 = 코인 10개<br>사용: 슬롯머신·홀짝 주사위·경품 교환소, 코인 10개 = 감자 1개로 되바꾸기'});if(S.keys)L.push({ic:II('key'),n:'황금 상자 열쇠',q:S.keys,l2:`보유 ${S.keys}개`,d:'광진마트 3층 황금 보물상자를 여는 열쇠. 한 번 쓰면 사라져요'});if(S.marks)L.push({ic:II('mark'),n:'수호자의 증표',q:S.marks,l2:`보유 ${S.marks}개`,d:'층을 지키는 수호자를 쓰러뜨린 증거'});
  if(S.ep1&&S.ep1.mochi)L.push({ic:'<img src="assets/ep1/mochi.png?v=1" alt="" style="width:100%;height:100%;object-fit:contain">',n:'초코크림찹쌀떡',q:1,l2:'퀘스트 아이템 · 판매·사용·버리기 불가',d:'광진마트에서만 판매하는 초코크림찹쌀떡. 의사맨이 언제 챙겼는지는 아무도 모른다. 길드마스터가 몹시 먹고 싶어 한다.'});
  const Q=(S.qb&&S.qb.day===S.day?S.qb.list:[]).filter(q=>q.acc);Q.forEach(q=>L.push({ic:'📜',n:'의뢰서',q:1,l2:QOf(q).n(q),d:`보상 ${q.rw}골드 · 명성 ${5*q.stars}<br>${q.done?'완료! 게시판에서 보고':'진행 중'}`}))}
 return L}

/* ===== 편의점 ===== */
const CVS=[{id:'ramen',n:'불닭 컵라면',cat:'food',t:'heal',pot:'heal',q:1,g:30,gr:'일반',d:'얼큰한 국물로 기운 회복! 회복 물약 1개로 보관돼요 (가장 다친 동료 체력 50% 회복).'},
 {id:'ramen2',n:'토끼 컵라면',cat:'food',t:'heal',pot:'heal',q:1,g:28,gr:'일반',d:'순한 맛 컵라면. 회복 물약 1개로 보관돼요.'},
 {id:'ramen3',n:'치즈 컵라면',cat:'food',t:'heal',pot:'heal',q:2,g:55,gr:'고급',d:'치즈가 듬뿍! 회복 물약 2개로 보관돼요.'},
 {id:'chicken',n:'순살 치킨',cat:'food',t:'buff',pot:'rage',q:1,g:45,gr:'고급',d:'든든하게 먹고 힘내기! 투지의 영약 1개로 보관돼요 (파티 전원 3턴 공격력 30% 증가).'},
 {id:'hotdog',n:'핫도그',cat:'snack',t:'heal',pot:'heal',q:1,g:22,gr:'일반',d:'간편한 한 끼. 회복 물약 1개로 보관돼요.'},
 {id:'icecream',n:'소프트 아이스크림',cat:'snack',t:'buff',pot:'rage',q:1,g:40,gr:'일반',d:'달콤한 기분 전환! 투지의 영약 1개로 보관돼요.'},
 {id:'choco',n:'초콜릿',cat:'snack',t:'buff',pot:'rage',q:2,g:75,gr:'고급',d:'당 충전 완료! 투지의 영약 2개로 보관돼요.'},
 {id:'cola',n:'콜라',cat:'drink',t:'heal',pot:'heal',q:1,g:20,gr:'일반',d:'시원한 탄산! 회복 물약 1개로 보관돼요.'}];
const CV={cat:'food',tab:'all',sel:0,n:1};
function cvsList(){return CVS.filter(o=>!(o.hide&&o.hide())&&(CV.cat==='all'||o.cat===CV.cat)&&(CV.tab==='all'||o.t===CV.tab))}
function openCvs(){const W=1672,H=941,st=uiOv('cvov','assets/ui/cvs.jpg?v=4',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),L=cvsList();if(CV.sel>=L.length)CV.sel=0;S.pots=S.pots||{};
 let h=`<button class="cvb" style="${X(1535,108,88,82)}" data-cv="close" aria-label="닫기"></button><div class="cvgold" style="${X(1310,142,150,44)}">${numF(S.gold)}</div>`;
 [['food',332],['drink',430],['snack',522],['etc',614],['etc2',706]].forEach(([k,y])=>h+=`<button class="cvcat ${CV.cat===k?'on':''}" style="${X(384,y-42,148,84)}" data-cv="cat" data-v="${k}"></button>`);
 [['all',559,679],['heal',683,798],['buff',806,921],['sp',929,1045]].forEach(([k,a,b])=>h+=`<button class="cvtab ${CV.tab===k?'on':''}" style="${X(a,250,b-a,42)}" data-cv="tab" data-v="${k}"></button>`);
 const CX=[557,681,805,929],CY=[336,497,660];
 for(let j=0;j<12;j++){const o=L[j];if(!o)continue;const i=CVS.indexOf(o);h+=`<button class="cvsl ${j===CV.sel?'on':''}" style="${X(CX[j%4],CY[Math.floor(j/4)],114,142)}" data-cv="s" data-v="${j}">${o.img?`<img class="cvim" src="${o.img}" alt="">`:`<i style="background-position:${i*100/7}% 0"></i>`}<small>${numF(o.g)}G</small></button>`}
 if(!L.length)h+=`<div class="cvemp" style="${X(557,520,486,60)}">준비 중인 상품이에요</div>`;
 const o=L[CV.sel];if(o){const i=CVS.indexOf(o),mx=Math.max(1,Math.min(99,Math.floor(S.gold/o.g)));CV.n=Math.max(1,Math.min(CV.n,mx));
  h+=`<div class="cvic" style="${X(1166,306,112,120)}">${o.img?`<img class="cvim" src="${o.img}" alt="">`:`<i style="background-position:${i*100/7}% 0"></i>`}</div><div class="cvv" style="${X(1450,300,110,34)}">${o.gr}</div><div class="cvv" style="${X(1450,348,110,34)}">${o.have?(o.ty||o.gr):o.t==='heal'?'회복':'버프'}</div><div class="cvv" style="${X(1450,397,110,34)}">${o.have?o.have():(S.cvi||{})[o.id]||0}</div>
  <div class="cvnm" style="${X(1270,440,300,30)}">${esc(o.n)}</div><div class="cvd" style="${X(1118,480,460,82)}">${o.d}</div>
  <button class="cvb" style="${X(1286,586,50,46)}" data-cv="n" data-v="-1"></button><div class="cvn" style="${X(1340,586,76,46)}">${CV.n}</div><button class="cvb" style="${X(1420,586,50,46)}" data-cv="n" data-v="1"></button><button class="cvb" style="${X(1484,586,98,46)}" data-cv="max"></button>
  <div class="cvtot" style="${X(1390,650,190,42)}">${numF(o.g*CV.n)}</div><button class="cvbuy ${S.gold<o.g*CV.n?'off':''}" style="${X(1132,718,432,94)}" data-cv="buy"></button>`}
 st.innerHTML=h}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cv]');if(!b)return;const a=b.dataset.cv,v=b.dataset.v,L=cvsList();
 if(a==='close'){$('#cvov')&&$('#cvov').remove();return}
 if(a==='cat'){CV.cat=v;CV.sel=0;CV.n=1}else if(a==='tab'){CV.tab=v;CV.sel=0;CV.n=1}else if(a==='s'){CV.sel=+v;CV.n=1}
 else if(a==='n')CV.n=Math.max(1,CV.n+(+v));else if(a==='max'){const o=L[CV.sel];if(o)CV.n=Math.max(1,Math.min(99,Math.floor(S.gold/o.g)))}
 else if(a==='buy'){const o=L[CV.sel];if(!o)return;const c=o.g*CV.n;if(S.gold<c)return toast('골드가 부족해요');S.gold-=c;S.rec=S.rec||{};S.rec.cvsN=(S.rec.cvsN|0)+1;if(o.buy){o.buy(CV.n);save();try{SFX.play('buy')}catch(_){}toast(`${o.n} ×${CV.n} 구매! 보유 ${o.have()}개`)}else{S.cvi=S.cvi||{};S.cvi[o.id]=(S.cvi[o.id]||0)+o.q*CV.n;save();try{SFX.play('buy')}catch(_){}toast(`${o.n} ×${CV.n} 구매! 던전에서 ${o.pot==='heal'?'회복 물약':'투지의 영약'}처럼 쓸 수 있어요 (보유 ${S.cvi[o.id]})`)};CV.n=1;if(typeof render==='function'&&!$('#town2'))render()}
 openCvs()});

function openBag(tab){if(tab&&BG.tab!==tab){BG.tab=tab;BG.sel=0}const W=1448,H=1086,st=uiOv('bgov','assets/ui/bag.jpg?v=1',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),L=bgItems(BG.tab),BP=637.5/5,rows=Math.max(5,Math.ceil(L.length/6)),old=st.querySelector('.bggrid'),keep=old&&old.dataset.t===BG.tab?old.scrollTop:0;if(BG.sel>=L.length)BG.sel=0;
 const TX=[[127,280],[308,453],[481,622],[651,793],[821,967],[994,1137],[1166,1320]];let h=`<button class="uix bgx" style="${X(1352,140,64,60)}" data-bg="close">✕</button><div class="bggold" style="${X(70,150,300,44)}">💰 ${numF(S.gold)}</div>`;
 if(['wpn','arm','acc'].includes(BG.tab))h+=`<div class="bggold bgcap ${S.items.length>=storeCap()?'full':''}" style="${X(1040,138,284,40)}">장비 ${S.items.length} / ${storeCap()}</div>`;
 BGT.forEach(([k,n],i)=>h+=`<button class="bgtab ${BG.tab===k?'on':''}" style="${X(TX[i][0],216,TX[i][1]-TX[i][0],74)}" data-bg="t" data-v="${k}">${n}</button>`);
 const CX=[0,134,267,400,532,664]; // 칸 그림은 배경에 그려져 있어서 한 줄씩 딱 맞게 멈춰요(스크롤 스냅)
 h+=`<div class="bggrid" data-t="${BG.tab}" style="${X(113,357,786,637.5)}"><div style="height:${rows/5*100}%">`;
 for(let idx=0;idx<L.length;idx++){const o=L[idx];h+=`<button class="bgsl ${idx===BG.sel?'on':''}" style="${PX(CX[idx%6],Math.floor(idx/6)*BP,122,116,786,rows*BP)};--gc:${o.c||'#f0c890'}" data-bg="s" data-v="${idx}">${o.ic}${o.q!=null&&!o.st?`<b>${numF(o.q)}</b>`:''}${o.st?`<em>${o.st}</em><b class="bgen">+${o.en}</b>`:''}${o.lock?'<u>🔒</u>':''}</button>`}
 h+='</div></div>';if(rows>5)h+=`<div class="bgbar" style="${X(903,357,8,626)}"><i style="height:${5/rows*100}%"></i></div>`;
 if(!L.length)h+=`<div class="bgemp" style="${X(113,560,786,80)}"><span class="awpill">비어 있어요</span></div>`;
 const o=L[BG.sel];if(!o){h+=`<div class="bgnm bgnone" style="${X(966,360,358,112)}"><small>아이템을 고르면 여기에 자세히 나와요.</small></div>`;for(const y of [806,898])h+=`<div class="bgbtn off bgdim" style="${X(957,y,378,74)}"></div>`}if(o){h+=`<div class="bgic" style="${X(966,360,112,112)}">${o.ic}</div><div class="bgnm" style="${X(1090,360,236,112)}"><b style="color:${o.c||'#fff3e6'}">${esc(o.n)}</b>${o.g?`<small style="color:${o.c}">${o.g}${o.st?' · '+o.st+' · +'+o.en:''}</small>`:''}</div><div class="bgl2" style="${X(966,505,358,68)}">${o.l2}</div><div class="bgd" style="${X(966,600,358,165)}">${o.d}</div>`;
  for(const [k,y] of [['b1',806],['b2',898]]){const b=o[k];h+=b?`<button class="bgbtn ${b.off?'off':''}" style="${X(957,y,378,74)}" data-bg="a" data-a="${b.a}" data-v="${b.v==null?'':b.v}">${b.t}</button>`:`<div class="bgbtn off" style="${X(957,y,378,74)}"></div>`}}
 st.innerHTML=h;
 {const g=st.querySelector('.bggrid'),b=st.querySelector('.bgbar'),th=b&&b.firstElementChild,mv=()=>{if(th)th.style.top=g.scrollTop/g.scrollHeight*100+'%'};g.scrollTop=keep;g.onscroll=mv;mv();
  if(b)b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);const go=q=>{const r=b.getBoundingClientRect();g.scrollTop=((q.clientY-r.top)/r.height-2.5/rows)*g.scrollHeight};go(e);b.onpointermove=go;b.onpointerup=b.onpointercancel=()=>{b.onpointermove=null}}}
 st.onclick=e=>{const t=e.target.closest('[data-bg]');if(!t)return;const a=t.dataset.bg,v=t.dataset.v;
  if(a==='close')return $('#bgov').remove();if(a==='t')return openBag(v);if(a==='s'){BG.sel=+v;return openBag()}
  if(a==='a'){if(t.classList.contains('off'))return toast(t.dataset.a==='bgeat'?'오늘은 이미 요리를 먹었어요':'잠긴 장비는 팔 수 없어요');const f=ACT[t.dataset.a];if(f)f(v);if($('#bgov'))openBag()}}}
queueMicrotask(()=>{ACT.bgeat=id=>{const c=ckS(),o=MEAL.find(x=>x.id===id),arr=c.st[id];if(!o||!arr||!arr.length||BUFF())return;const mx=Math.max(...arr);arr.splice(arr.indexOf(mx),1);if(!arr.length)delete c.st[id];const mul=mx*(1+.1*(kitLv()-1)),bb={};for(const [k,x] of Object.entries(o.b))bb[k]=+(x*mul).toFixed(3);S.buff={day:S.day,n:o.n,d:o.d+` (×${mul.toFixed(2)})`,b:bb};save();render();try{SFX.play('heal')}catch(_){}toast(`${o.n}을(를) 먹었어요! 오늘 던전에서 ${o.d}`)};P.bag=t=>{closeModal();openBag(t&&{wpn:'wpn',arm:'arm',acc:'acc',use:'use',mat:'mat',farm:'farm',relic:'etc',quest:'etc'}[t])}});

/* ===== 용병 상세 UI (assets/ui/mdet.jpg 1448x1086) ===== */
function openMdet(id){const m=byId(id);if(!m)return;closeModal();const W=1448,H=1086,st=uiOv('mdov','assets/ui/mdet.jpg?v=1',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),q=m.uq&&UNIQ[m.uq],j=JOBS[m.job]||{},sx=stats(m),idx=S.party.indexOf(m.id);
 const MINI={kail:1,rina:1},art=q?(MINI[m.uq]?'assets/u/'+uqK(m)+'_mini.png?v=1':'assets/u/'+uqK(m)+'_full.png'+(FV[uqK(m)]||'')):mercSpr(m).url,gs=GST[m.gr||'N']||2;
 let h=`<button class="uix mdx" style="${X(1360,28,62,58)}" data-md="close">✕</button>`;
 h+=`<div class="mdtt" style="${X(360,48,728,80)}"><b>${esc(m.name)}</b><small>${'★'.repeat(gs)} · ${esc(q&&q.title||j.n||'')}</small></div>`;
 h+=`<div class="mdart" style="${X(104,250,328,440)}"><img src="${art}" alt=""></div><div class="mdlv" style="${X(218,180,104,44)}">Lv.${m.lv}</div>`;
 const hpM=sx.hp,hp=Math.min(hpM,m.hp??hpM),xpN=xpNeed(m.lv);
 h+=`<div class="mdbar" style="${X(80,766,378,39)}"><i style="width:${hp/hpM*100}%;background:linear-gradient(#7ef08a,#2fb04a)"></i><span>체력 ${numF(hp)} / ${numF(hpM)}</span></div>`;
 h+=`<div class="mdbar" style="${X(80,841,378,37)}"><i style="width:${Math.min(100,(m.xp||0)/xpN*100)}%;background:linear-gradient(#ffe27a,#e0a020)"></i><span>경험치 ${numF(m.xp||0)} / ${numF(xpN)}</span></div>`;
 const SL=[['h',512,237],['a',512,398],['g',512,572],['b',515,728],['w',810,237],['k',812,398],['n',810,572],['c',808,728]];
 for(const [sl,x,y] of SL){const it=m.eq&&itemById(m.eq[sl]);h+=`<button class="mdsl ${it?'on':''}" style="${X(x,y,110,110)};--gc:${it?RAR[it.rar].c:'transparent'}" data-md="eq" title="${SLOTN[sl]}">${it?(it.wt!=null?wIcon(it):ASL[it.slot]!=null?aIcon(it):II(it.rc))+`<em>★${it.wt!=null?(it.wst||1):Math.min(5,(it.rar||0)+1)}</em><b>+${it.en||0}</b>`:`<small>${SLOTN[sl]}</small>`}</button>`}
 const R=[['최대 체력',sx.hp],['공격력',sx.atk],['방어력',sx.def],['치명타',Math.round((sx.crit||0)*100)+'%'],['속도',sx.spd],['직업',j.n||'-']];
 R.forEach(([k,v],i)=>h+=`<div class="mdst" style="${X(995,222+i*60,364,42)}"><span>${k}</span><b>${typeof v==='number'?numF(Math.round(v)):v}</b></div>`);
 if(trOK(m)){const t=m.tr||0,mx=trMax(m),hv=(S.trs||{})[m.uq]||0;h+=`<button class="mdtrn ${hv>0&&t<mx?'go':''}" style="${X(96,680,346,62)}" data-act="trm" data-v="${m.id}"><span>${trStars(t,mx)}</span><b>초월 ${t}/${mx}</b><small>초월석 ${hv}</small></button>`}
 const uk=ultOf(m),ul=skLv(m,uk);
 h+=`<button class="mdbox" style="${X(992,638,168,214)}" data-md="ult">${II('sk_'+uk,'big')}<b>${SK[uk].n}</b><small>궁극기 Lv.${ul}</small>${spLeft(m)>0&&ul<5?'<em>강화 가능</em>':''}</button>`;
 const ck=condOf(m),cd=COND[ck],fat=m.fat||0;h+=`<div class="mdbox" style="${X(1192,638,168,214)}"><b>컨디션</b><button class="mdtr" data-md="tip" data-tip="컨디션 ${cd.n}: ${cd.d}" style="color:${cd.c}!important;border-color:${cd.c}!important;background:rgba(40,16,56,.75)!important">${cd.n}</button><b style="margin-top:.4cqw">피로</b><div class="mdfat">${[0,1,2,3].map(i=>`<i class="${i<fat?'on':''}"></i>`).join('')}</div><small>${fat>=2?'쉬는 날이 필요해요':fat?'조금 지쳤어요':'쌩쌩해요'}</small><button class="mdtr" data-md="tip" data-tip="피로 ${fat}: 연속으로 출전하면 1씩 쌓이고, 출전하지 않은 날 풀려요. 2 이상이면 공격·속도 -8%">?</button></div>`;
 h+=`<button class="mdbtn" style="${X(336,942,360,76)}" data-md="party" ${idx<0&&!canSortie(m)?'disabled':''}>${idx>=0?`출전 ${idx+1}번 · 빼기`:'출전시키기'}</button><button class="mdbtn" style="${X(758,942,360,76)}" data-md="eq">장비 바꾸기</button>`;
 st.innerHTML=h;
 st.onclick=e=>{const t=e.target.closest('[data-md]');if(!t)return;const a=t.dataset.md;
  if(a==='close'){$('#mdov').remove();if(window.__mdPT){window.__mdPT=0;openParty2()}return}
  if(a==='tip')return toast(t.dataset.tip);
  if(a==='eq'){$('#mdov').remove();return P.eq(m.id)}
  if(a==='party'){ACT.tp2(m.id);closeModal();return openMdet(m.id)}
  if(a==='ult'){const k=uk,l=ul;modal(`<div class="mhead"><h2>${SK[k].n} Lv.${l}</h2><button data-act="close">닫기</button></div><p>${SK[k].d}</p><p class="dim">${skInfo(m,k)}${l<5?` · Lv.5: ${skL5(k)}`:''}</p><p>남은 포인트 ${spLeft(m)}</p><button class="pri" data-act="skup" data-v="${m.id}|${k}" ${spLeft(m)<1||l>=5?'disabled':''}>${l>=5?'최대':'강화'}</button>`);const z=$('#modal');if(z)z.style.zIndex=70 /* 상세 창(#mdov 60)에 가리지 않게. closeModal·openMdet 에서 되돌림 */}}}
queueMicrotask(()=>{P._mdetOld=P.mdet;P.mdet=id=>openMdet(id)});

/* ===== 던전 선택 UI (assets/ui/dsel.jpg 1672x941) ===== */
const DS={pg:0};
function dselList(){const L=[];
 if(SCREEN==='village'&&!S.oldTown&&T2.pan!=='mine')L.push({n:'탄광 (지하철)',img:'assets/town/mine.jpg?v=5',d:'지하철을 타고 보랏빛 수정이 빛나는 탄광으로 가요. 광석을 캘 수 있어요.',b:'출발',a:'tomine'});
 L.push({hl:S.ep1&&(S.ep1.st==='11'||S.ep1.st==='12'),n:'광진마트 · 3층',img:'assets/mart/f1.png?v=5',d:`폭주 카트와 컵라면이 날뛰는 동네 마트. 3층에 「문어」${S.martClear?` · 완주 ${S.martClear}회`:' · 첫 완주 보상'}`,b:'입장',a:'mart'});
 L.push({n:'디저트카페 · 6층',img:'assets/cafe/f1.png?v=1',d:`케이크·마카롱 몬스터의 달콤한 미궁. 6층에 「슈가」${S.cafeClear?` · 완주 ${S.cafeClear}회`:' · 첫 완주 보상'}`,b:'입장',a:'cafe'});
 L.push({n:'여우신의 숲 · 9층',drops:1,img:'assets/fox/icon.jpg?v=1',d:`등나무와 여우 석상이 지키는 신비한 숲. 5층 중간보스 · 9층 「여우신」 · 전용 영웅 드랍${S.foxClear?` · 완주 ${S.foxClear}회`:' · 첫 완주 보상'}`,b:'입장',a:'fox'});
 L.push({n:'얼음 궁전 · 6층',img:'assets/ice/icon.jpg?v=1',d:`눈꽃이 흩날리는 수정 궁전. 6층 왕좌에 「얼음 궁전의 마녀」${S.iceClear?` · 완주 ${S.iceClear}회`:' · 첫 완주 보상'}`,b:'입장',a:'ice'});
 L.push({n:'책속세계 · 6층',img:'assets/book/f1.png?v=1',d:`마법서 속 동화 미궁. 6층 왕좌에 「백장미 왕자 알폰소」${S.bookClear?` · 완주 ${S.bookClear}회`:' · 첫 완주 보상'}`,b:'입장',a:'book'});
 L.push({n:'궁성마녀의 성 · 6층',drops:1,img:'assets/castle/f1.png?v=1',d:`트럼프 병사의 성. 3층 「조커」, 6층 「발레 듀오」${S.castleClear?` · 완주 ${S.castleClear}회`:' · 첫 완주 보상'}`,b:'입장',a:'castle'});
 L.push({n:'지하 미궁',img:'assets/town/mine.jpg?v=5',dark:1,d:`끝없이 내려가는 미궁. 최고 ${S.best||0}층 · 난이도 ${dif().n}`,b:'자세히',a:'cave'});
 return L}
function openDsel(){closeModal();const W=1672,H=941,st=uiOv('dsov','assets/ui/dsel.jpg?v=1',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),L=dselList(),np=Math.ceil(L.length/4);DS.pg=Math.min(DS.pg,np-1);
 let h=`<button class="dsx" style="${X(1432,100,104,100)}" data-ds="close"></button><div class="dstt" style="${X(585,138,500,62)}">던전 선택</div>`;
 if(np>1){h+=`<button class="dsar ${DS.pg>0?'':'off'}" style="${X(118,420,90,125)}" data-ds="pg" data-v="-1"></button><button class="dsar ${DS.pg<np-1?'':'off'}" style="${X(1465,420,90,125)}" data-ds="pg" data-v="1"></button><div class="dspg" style="${X(760,760,150,40)}">${DS.pg+1} / ${np}</div>`}
 const CX=[246,553,860,1166];
 L.slice(DS.pg*4,DS.pg*4+4).forEach((o,i)=>{const x=CX[i];
  if(o.hl)h+=`<div class="dshl" style="${X(x-6,290,272,452)}"><span>메인 퀘스트</span></div>`;h+=`<div class="dsim" style="${X(x+4,308,252,196)}"><img src="${o.img}" alt="" ${o.lk?'style="filter:brightness(.42) grayscale(.75)"':o.dark?'style="filter:brightness(.55) hue-rotate(200deg)"':''}><b>${o.n}</b></div>`;
  h+=`<div class="dsd" style="${X(x+10,532,240,108)}">${o.d}</div>`;
  h+=`<button class="dsbtn" style="${X(x+16,666,228,62)}" data-ds="go" data-a="${o.a}">${o.b}</button>`});
 for(let i=L.length-DS.pg*4;i<4;i++){if(i<0)continue;const x=CX[i];h+=`<div class="dsd" style="${X(x+10,532,240,108)};opacity:.5">새 던전 준비 중</div>`}
 st.innerHTML=h;dsFitAll(st);
 st.onclick=e=>{const t=e.target.closest('[data-ds]');if(!t)return;const a=t.dataset.ds;
  if(a==='close')return $('#dsov').remove();
  if(a==='pg'){if(t.classList.contains('off'))return;DS.pg+=+t.dataset.v;return openDsel()}
  if(a==='go'){const k=t.dataset.a;$('#dsov').remove();if(k==='cave')return caveModalOld();ACT[k]&&ACT[k]()}}}
/* 던전 카드 설명이 칸을 넘치면 글자를 줄여 칸 안에 맞춤 (설명 + 탱커 경고가 같이 들어가는 카드) */
function dsFitAll(st){const go=()=>st.querySelectorAll('.dsd').forEach(el=>{if(!el.clientHeight)return;let f=1.05;el.style.fontSize='';el.style.lineHeight='';while((el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1)&&f>.62){f-=.04;el.style.fontSize=f.toFixed(2)+'cqw';if(f<.9)el.style.lineHeight='1.3'}});go();requestAnimationFrame(go)}
/* ===== 하루 마치기 UI (assets/ui/sleep.jpg 1670x941) ===== */
function openSleep(){closeModal();const W=1670,H=941,st=uiOv('slpov','assets/ui/sleep.jpg?v=1',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),ok=S.gold>=snackCost(),down=S.roster.filter(m=>m.hp<=0).length;
 st.innerHTML=`<button class="uix slx" style="${X(1536,40,74,70)}" data-sl="close">✕</button>
 
 <button class="slop a ${ok?'':'off'}" style="${X(272,532,526,236)}" data-sl="rest"><span>🍜</span><b>야식 먹고 자기</b><em>💰 ${snackCost()}골드${snackCost()<20?' (절약가 할인)':''} <i>(보유 ${numF(S.gold)})</i></em><small>따끈한 감자 야식을 먹고 푹 자요.<br>모두 완전 회복 · 피로·부상 회복${down?`<br>쓰러진 용병 ${down}명도 30%로 깨어나요`:''}</small></button>
 <button class="slop b" style="${X(872,532,526,236)}" data-sl="sleep2"><span>💤</span><b>그냥 잠들기</b><em>무료</em><small>쓰러지지 않은 용병만 체력 ${sleepPct()}% 회복.<br>출전하지 않은 용병은 피로가 풀려요.</small></button>`;
 st.onclick=e=>{const t=e.target.closest('[data-sl]');if(!t)return;const a=t.dataset.sl;if(a==='close')return $('#slpov').remove();
  if(a==='rest'){if(!ok)return toast(`야식값 ${snackCost()}골드가 부족해요`);try{SFX.play('eat')}catch(e){}return ACT.rest()}
  if(a==='sleep2'){try{SFX.play('ui')}catch(e){}return ACT.sleep2()}}}
