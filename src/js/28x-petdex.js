/* ===== 🐾 펫 도감 (2026-12-31 사용자 그림) — 그림 assets/ui/pdex/ =====
   춘식이워치 → 🐾 펫(ACT.pets)을 이 그림 창으로 바꿈. 고르기 ACT.petsel·데려가기 ACT.petset 은 원래 것 그대로 부름.
   main.webp 1602×981: 탭 4개 · 수집 게이지(그림에 있던 표시점 4개는 지우고 보상 %자리에 mark.webp를 다시 올림) · 선물 단추 ·
   카드 4×3(쪽 넘김) · 오른쪽 둥근 무대(걷는 도트 4칸 대기 동작) · 이름판 · 별 5칸 · 버프 칸 · 기록 칸 · 분홍 단추.
   수집 보상 PDRW = [수집률 %, 골드, 노예소환권] — 수치는 Claude 제안·임시, 기록 S.pdex.rw. */
const PDRW=[[10,300,0],[30,1000,1],[50,2000,2],[70,4000,4]];
let PDT='all',PDPG=0,PDRWO=0;
const pdKeys=()=>Object.keys(PETS),pdHas=k=>(S.pets||[]).includes(k),pdG=k=>PETG[k]||1;
const pdSt=()=>{S.pdex=S.pdex||{};if(!Array.isArray(S.pdex.rw))S.pdex.rw=[];return S.pdex};
const pdNeed=p=>Math.ceil(pdKeys().length*p/100),pdGot=()=>pdKeys().filter(pdHas).length;
const pdRwGot=p=>pdSt().rw.includes(p),pdRwCan=p=>!pdRwGot(p)&&pdGot()>=pdNeed(p),pdRwN=()=>PDRW.filter(r=>pdRwCan(r[0])).length;
function pdClaim(p){const r=PDRW.find(x=>x[0]===+p);if(!r||!pdRwCan(r[0]))return;pdSt().rw.push(r[0]);S.gold=(S.gold||0)+r[1];S.tix=(S.tix||0)+r[2];save();try{hud()}catch(e){}
 try{SFX.play('coin')}catch(e){}toast(`펫 도감 ${r[0]}% 보상! 골드 ${numF(r[1])}${r[2]?` · 노예소환권 ${r[2]}장`:''}`)}
function pdList(){const L=pdKeys();if(PDT==='all')return L;if(PDT==='4')return L.filter(k=>pdG(k)>=4);if(PDT==='3')return L.filter(k=>pdG(k)===3);return L.filter(k=>pdG(k)<=2)}
const pdStars=(n,cls)=>Array.from({length:5},(_,i)=>`<i class="${cls}${i<n?' on':''}"></i>`).join('');
function pdOpen(){S.pets=S.pets||[];if(S.petNew){S.petNew=0;save()}closeModal();
 const P_=AWP(1602,981),st=AW('pdov','assets/ui/pdex/main.webp?v=1',1602,981);
 const all=pdKeys(),got=pdGot(),pct=got/all.length,L=pdList(),pages=Math.max(1,Math.ceil(L.length/12));PDPG=Math.min(PDPG,pages-1);
 let k=PETSEL.k&&pdHas(PETSEL.k)?PETSEL.k:(S.petOn&&pdHas(S.petOn)?S.petOn:null);
 let h=`<div class="awt" style="${P_(578,48,450,70)}"><b>🐾 펫 도감</b></div><button class="awx" data-pd="x" style="${P_(1432,92,72,72)}" aria-label="닫기">✕</button>`;
 [['all','전체'],['4','★4'],['3','★3'],['12','★1·2']].forEach(([t,n],i)=>{const x=[124,266,404,543][i],on=PDT===t;
  h+=`<img class="pdtabbg" src="assets/ui/pdex/${on?'tab_on':'tab'}.webp?v=1" alt="" style="${P_(x-6,176,on?140:136,77)}"><button class="pdtab${on?' on':''}" data-pd="t" data-v="${t}" style="${P_(x,182,[128,124,124,124][i],65)}">${n}</button>`});
 /* 수집 게이지: 홈 안쪽 x840~1382 · y202~246 꽉 차게 */
 h+=`<div class="pdg" style="${P_(840,202,542,44)}"><i style="width:${(pct*100).toFixed(1)}%"></i><b>${got} / ${all.length} · ${Math.floor(pct*100)}%</b></div>`;
 PDRW.forEach(([p])=>{const x=840+542*p/100;h+=`<img class="pdmk${pdRwGot(p)?' done':pdRwCan(p)?' can':''}" src="assets/ui/pdex/mark.webp?v=1" alt="" style="${P_(x-16,188,33,38)}"><small class="pdmkt" style="${P_(x-30,250,60,24)}">${p}%</small>`});
 h+=`<button class="pdgift${pdRwN()?' can':''}" data-pd="rw" style="${P_(1410,181,84,84)}" aria-label="수집 보상">${pdRwN()?`<em>${pdRwN()}</em>`:''}</button>`;
 /* 카드 4×3 */
 const cx=[120,342,562,782],cy=[294,490,687];
 L.slice(PDPG*12,PDPG*12+12).forEach((p,i)=>{const c=i%4,r=(i/4)|0,x=cx[c],y=cy[r],has=pdHas(p),sel=k===p,on=S.petOn===p;
  h+=`<button class="pdc${has?'':' lock'}" data-pd="sel" data-v="${p}" style="${P_(x,y,190,165)}" ${has?'':'aria-disabled="true"'}>
   ${!has?`<img class="pdov" src="assets/ui/pdex/card_lock.webp?v=1" alt="">`:sel?`<img class="pdov sel" src="assets/ui/pdex/card_on.webp?v=1" alt="">`:''}
   ${has?`<img class="pdic" src="assets/pet/${p}_ic.png?v=2" alt="">`:''}
   ${has?`<span class="pdstar">${pdStars(pdG(p),'s')}</span><img class="pdheart" src="assets/ui/pdex/${on?'heart':'heart0'}.webp?v=1" alt="">`:''}
   <b class="pdnm">${has?esc(PETS[p]):'???'}</b></button>`});
 if(pages>1)h+=`<button class="pdpg" data-pd="pg" data-v="-1" style="${P_(1015,285,50,50)}" ${PDPG?'':'disabled'} aria-label="위로"></button><button class="pdpg" data-pd="pg" data-v="1" style="${P_(1015,818,50,50)}" ${PDPG<pages-1?'':'disabled'} aria-label="아래로"></button>
  <i class="pdthumb" style="${P_(1028,345+PDPG*(462/pages),24,462/pages)}"></i>`;
 /* 오른쪽 자세히 */
 if(k){const b=PETB[k],cl=(S.petClr||{})[k]||0;
  h+=`<span class="pdspr" style="${P_(1215,330,190,190)};background-image:url(assets/pet/${k}.png?v=2)"></span>
  <div class="pdname" style="${P_(1142,538,338,48)}">${esc(PETS[k])}${S.petOn===k?' <small>동행 중</small>':''}</div>
  <span class="pdbig" style="${P_(1228,598,170,30)}">${pdStars(pdG(k),'b')}</span>
  <div class="pdbox" style="${P_(1132,644,354,84)}"><small>동행 버프</small><b>${b?`${b[2]} +${Math.round(b[1]*100)}%`:'특별한 버프 없음'}</b></div>
  <div class="pdbox sm" style="${P_(1132,750,354,46)}"><small>함께 끝낸 던전</small><b>${cl}번</b></div>
  <button class="pdgo" data-pd="${S.petOn===k?'rest':'go'}" style="${P_(1186,818,246,70)}">${S.petOn===k?'쉬게 하기':'데리고 가기'}</button>`}
 else h+=`<div class="pdbox" style="${P_(1132,644,354,84)}"><small>펫을 누르면 여기에 자세히 나와요</small><b>${got?'':'아직 펫이 없어요'}</b></div><div class="pdbox sm" style="${P_(1132,750,354,46)}"><small>펫은 보스를 쓰러뜨리면 가끔 떨어뜨려요</small></div><button class="pdgo" disabled style="${P_(1186,818,246,70)}">데리고 가기</button>`;
 if(PDRWO)h+=pdRwHtml();
 st.innerHTML=h;
 st.onclick=e=>{const b=e.target.closest('[data-pd]');if(!b||b.disabled)return;e.stopPropagation();const a=b.dataset.pd,v=b.dataset.v;
  if(a==='x'){PDRWO=0;return $('#pdov').remove()}
  if(a==='t'){PDT=v;PDPG=0;return pdOpen()}if(a==='pg'){PDPG+=+v;return pdOpen()}
  if(a==='sel'){if(!pdHas(v))return toast('아직 못 만난 펫이에요');PETSEL.k=v;try{SFX.play('ui')}catch(_){}return pdOpen()}
  if(a==='go'&&k){S.petOn=k;T2.pet=null;save();toast(`${PETS[k]}와(과) 함께 다녀요!`);return pdOpen()}
  if(a==='rest'){S.petOn=null;T2.pet=null;save();return pdOpen()}
  if(a==='rw'){PDRWO=1;return pdOpen()}if(a==='rwx'){PDRWO=0;return pdOpen()}if(a==='claim'){pdClaim(v);return pdOpen()}};
 st.onwheel=e=>{if(PDRWO||pages<2)return;e.preventDefault();const n=Math.max(0,Math.min(pages-1,PDPG+(e.deltaY>0?1:-1)));if(n!==PDPG){PDPG=n;pdOpen()}}}
/* 수집 보상 창 (reward.webp 1572×1001) — 펫 도감 위에 겹침 */
function pdRwHtml(){const P_=AWP(1572,1001),ry=[226,400,575,748];
 return `<div class="pdrwbg" data-pd="rwx"></div><div class="pdrw" style="background-image:url(assets/ui/pdex/reward.webp?v=1)"><div class="awt" style="${P_(520,58,530,86)}"><b>🎁 펫 도감 보상</b></div>
 <button class="awx" data-pd="rwx" style="${P_(1292,73,100,100)}" aria-label="닫기">✕</button>
 ${PDRW.map(([p,G,T],i)=>{const y=ry[i],ok=pdRwGot(p),can=pdRwCan(p),n=pdNeed(p);return`<span class="pdrp" style="${P_(256,y+20,114,114)}">${p}%</span>
  <span class="pdri" style="${P_(404,y+16,132,124)}"><img src="assets/casino/coins.webp?v=1" alt=""></span>
  <div class="pdrt" style="${P_(560,y+14,510,128)}"><b>펫 ${n}마리 모으기</b><small>골드 ${numF(G)}${T?` · 노예소환권 ${T}장`:''} · 지금 ${Math.min(pdGot(),n)} / ${n}</small></div>
  <button class="pdrb${ok?' done':''}" data-pd="claim" data-v="${p}" style="${P_(1090,y+36,226,86)}" ${can?'':'disabled'}>${ok?'받았어요':can?'받기':'아직'}</button>`}).join('')}</div>`}
queueMicrotask(()=>{ACT.pets=()=>{pdOpen()};const _ps=ACT.petsel;ACT.petsel=v=>{PETSEL.k=v;pdOpen()};const _pt=ACT.petset;ACT.petset=v=>{S.petOn=v||null;T2.pet=null;save();if(v)toast(`${PETS[v]}와(과) 함께 다녀요!`);pdOpen()}});
