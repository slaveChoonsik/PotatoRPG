/* ===================== 연금술사 대머리 · 감자 10연성 (2026-12-24 사용자) =====================
   - 수상한 비밀창고 연금술사 대머리에게 말 걸기 → 대사 뒤 고르는 창: 「가마솥 연성」(원래 창 그대로) / 「감자 10연성」.
   - 감자 10연성 조건: 수용소 용병 고용(옛 스카우트, 시설 키 tavern) Lv.3 이상. 아래면 잠금 표시.
   - 비용 AL10P 감자(임시 100개). 바로 10명이 나옴(기다리는 시간 없음).
   - 확률·대상은 노예소환권과 같음: sumR()(★3 93%·★4 6%·★5 1% + 용병 고용 Lv당 ★4 +0.5%p·★5 +0.1%p), sumPool(던전 전용 드랍·도야 제외). Lv.1로 나옴.
   - 연출은 사용자 프레임 시트 AL10O(assets/ui/alc10.webp, 24프레임·카드 자리·8프레임/초). 노예소환권 10연속도 이 연출(파일 끝에서 sum10Fx 기본값으로 감쌈). 중복은 dupFold()(초월석). 기록 S.alcLog(최근 50). 결과는 연출 전에 저장.
   - 연금술 체험(서브퀘 #05) 진행 중엔 고르는 창 없이 원래 가마솥 창. */
const AL10P=100,AL10LV=3,AL10S='assets/ui/alc10.webp?v=1';
/* 연출 시트: 사용자 프레임 24장(tools/alc10cut.py) — 마지막 프레임의 카드 자리(1024px 그림의 가운데 ÷4 = 256 단위), 카드 크기 % */
const AL10O={sheet:AL10S,pos:[44,86,128,170,212].map(x=>[x,92.6]).concat([44,86,128,170,212].map(x=>[x,156.4])),cw:13.7,ch:20.4,fps:8,end:'assets/ui/alc10_end.webp?v=1',back:'assets/ui/cardback.webp?v=1'};
let AL10IMG=null;const al10Pre=()=>{if(!AL10IMG){AL10IMG=new Image();AL10IMG.src=AL10S}return AL10IMG};
const al10Lv=()=>{try{return fl('tavern')||0}catch(e){return 0}};
/* 2026-12-25 사용자: 넣을 감자 수를 직접 고름 → 많이 넣을수록 ★4·★5 확률이 오름.
   최소 AL10P(100)·최대 AL10MAX(1000)·50개 단위. 100개를 더 넣을 때마다 ★4 +0.5%p·★5 +0.1%p(수치 임시). 시설(tavern) 보너스 위에 더함. */
const AL10MAX=1000,AL10STEP=50;let AL10B=null;
const al10Bon=a=>{const k=Math.max(0,(a-AL10P)/100);return{E:.005*k,L:.001*k}};
const al10R=a=>{const r=sumR(),b=al10Bon(a);let E=r.find(x=>x[0]==='E')[1]+b.E,L=r.find(x=>x[0]==='L')[1]+b.L;return{R:1-E-L,E,L}};
{const _r=sumR;sumR=function(){const r=_r.apply(this,arguments);if(!AL10B)return r;let E=r.find(x=>x[0]==='E')[1]+AL10B.E,L=r.find(x=>x[0]==='L')[1]+AL10B.L;return[['R',1-E-L],['E',E],['L',L]]}}
let AL10A=AL10P;
function alc10Pick(){const p=S.food.p||0,mx=Math.max(AL10P,Math.min(AL10MAX,Math.floor(p/AL10STEP)*AL10STEP));AL10A=Math.min(Math.max(AL10A,AL10P),mx);
 const pc=v=>(v*100).toFixed(1)+'%',row=()=>{const r=al10R(AL10A);return`<em class="g3">★3 ${pc(r.R)}</em><em class="g4">★4 ${pc(r.E)}</em><em class="g5">★5 ${pc(r.L)}</em>`};
 const ao=$('#alov');if(ao)ao.remove();
 modal(`<div class="mhead"><h2>🥔 감자 10연성</h2><button data-act="close" aria-label="닫기">✕</button></div>
 <div class="al10p"><p>넣을 감자 수를 고르세요. 많이 넣을수록 ★4·★5가 잘 나와요.</p>
  <div class="al10n"><button class="btn" data-a10="-">−</button><b id="a10v">${numF(AL10A)}</b><span>개</span><button class="btn" data-a10="+">＋</button></div>
  <input id="a10r" type="range" min="${AL10P}" max="${mx}" step="${AL10STEP}" value="${AL10A}" ${mx<=AL10P?'disabled':''}>
  <div class="al10q"><button class="btn" data-a10="min">최소 ${AL10P}</button><button class="btn" data-a10="max">최대 ${numF(mx)}</button></div>
  <div class="al10pr" id="a10pr">${row()}</div>
  <small>보유 감자 ${numF(p)}개 · 최대 ${numF(AL10MAX)}개까지 넣을 수 있어요</small>
  <div class="al10go"><button class="btn" data-act="close">취소</button><button class="btn gold" data-a10="go">🧪 연성하기</button></div></div>`,'al10pw');
 const set=v=>{AL10A=Math.min(mx,Math.max(AL10P,Math.round(v/AL10STEP)*AL10STEP));const R=$('#a10r');if(R)R.value=AL10A;const V=$('#a10v');if(V)V.textContent=numF(AL10A);const P=$('#a10pr');if(P)P.innerHTML=row()};
 const R=$('#a10r');if(R)R.oninput=()=>set(+R.value);
 document.querySelectorAll('[data-a10]').forEach(b=>b.onclick=()=>{const a=b.dataset.a10;if(a==='-')set(AL10A-AL10STEP);else if(a==='+')set(AL10A+AL10STEP);else if(a==='min')set(AL10P);else if(a==='max')set(mx);else if(a==='go')alc10(AL10A)})}
{const st=document.createElement('style');st.textContent=`.al10pw .al10p{display:flex;flex-direction:column;gap:10px;padding:6px 4px 2px;text-align:center}
.al10pw .al10p p{margin:0;opacity:.9}.al10pw .al10n{display:flex;align-items:center;justify-content:center;gap:12px}
.al10pw .al10n b{font-size:30px;min-width:3.5em;color:#ffd84a}.al10pw .al10n .btn{min-width:46px;font-size:20px}
.al10pw input[type=range]{width:100%;accent-color:#ffb347}.al10pw .al10q,.al10pw .al10go{display:flex;gap:8px;justify-content:center}
.al10pw .al10go .btn{flex:1}.al10pw .al10pr{display:flex;gap:14px;justify-content:center;font-weight:800;font-size:15px}
.al10pw .al10pr em{font-style:normal}.al10pw .g3{color:#9fd0ff}.al10pw .g4{color:#d59bff}.al10pw .g5{color:#ffd84a}`;document.head.appendChild(st)}
function alc10(amt){if(typeof SUM!=='undefined'&&SUM.on)return;if(D||SCREEN!=='village')return toast('마을에서 쓸 수 있어요');
 if(al10Lv()<AL10LV)return toast(`수용소 용병 고용 Lv.${AL10LV}부터 할 수 있어요 (지금 Lv.${al10Lv()})`);
 if((S.food.p||0)<AL10P)return toast(`감자가 최소 ${AL10P}개 필요해요 (보유 ${S.food.p||0}개)`);
 if(amt==null)return alc10Pick();amt=Math.min(AL10MAX,Math.max(AL10P,Math.round(amt/AL10STEP)*AL10STEP));if((S.food.p||0)<amt)return toast(`감자가 ${numF(amt)}개 필요해요 (보유 ${S.food.p||0}개)`);
 const had=new Set(S.roster.filter(m=>m.uq).map(m=>m.uq)),res=[];S.food.p-=amt;AL10B=al10Bon(amt);
 /* 2026-12-24 사용자: 처음 감자 10연성에는 카일·리나·의사맨과 이미 데리고 있는 용병이 안 나오고, 10명 안에서도 겹치지 않게 */const first=!(S.alc10N>0);S.alc10N=(S.alc10N||0)+1;const ex=first?['kail','rina','doctor',...S.roster.map(r=>r.uq).filter(Boolean)]:null;
 for(let i=0;i<10;i++){const k=sumRoll(ex);if(ex)ex.push(k);const q=UNIQ[k],m=mk(q.base,1);Object.assign(m,{name:q.name,job:q.job,uq:k,qk:(UQQK[k]||[]).slice(),gr:q.gr});m.hp=stats(m).hp;
  const nw=!had.has(k);had.add(k);S.roster.push(m);res.push({k,g:q.gr||'L',m,nw});(S.alcLog=S.alcLog||[]).push([S.day||0,k])}
 AL10B=null;if(S.alcLog.length>50)S.alcLog.splice(0,S.alcLog.length-50);dupFold();save();closeModal();try{render()}catch(e){}
sum10Fx(res)}
function alcMenu(){al10Pre();const lv=al10Lv(),ok=lv>=AL10LV,p=S.food.p||0,r=sumR(),pc=v=>(v*100).toFixed(1)+'%',E=r.find(x=>x[0]==='E')[1],L=r.find(x=>x[0]==='L')[1];
 modal(`<div class="mhead"><h2>🧪 연금술사 대머리</h2><button data-act="close" aria-label="닫기">✕</button></div>
 <div class="almenu">
  <button class="btn" data-act="alcPot"><b>가마솥 연성</b><small>골드·감자를 넣고 시간이 지나면 1명</small></button>
  <button class="btn ${ok?'':'off'}" data-act="alc10" ${ok&&p>=AL10P?'':'aria-disabled="true"'}><b>감자 10연성 ${ok?'':'🔒'}</b>
   <small>${ok?`감자 ${AL10P}~${numF(AL10MAX)}개 직접 고르기 → 바로 10명 · 보유 ${numF(p)}개`:`수용소 용병 고용 Lv.${AL10LV}부터 (지금 Lv.${lv})`}</small>
   <small>★3 ${pc(1-E-L)} · ★4 ${pc(E)} · ★5 ${pc(L)} (${AL10P}개 기준, 많이 넣을수록 ★4·★5↑)</small></button>
 </div>`,'almenuw')}
queueMicrotask(()=>{ACT.alcPot=()=>{closeModal();_openAlc0()};ACT.alc10=()=>alc10()});
const _openAlc0=openAlc;
openAlc=function(){try{if(typeof sq5Free==='function'&&sq5Free())return _openAlc0.apply(this,arguments)}catch(e){}return alcMenu()};
{const st=document.createElement('style');st.textContent=`.almenuw .almenu{display:flex;flex-direction:column;gap:10px;padding:6px 2px 4px}
.almenuw .almenu .btn{display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:12px 14px;text-align:left;min-height:64px}
.almenuw .almenu .btn b{font-size:1.05em}.almenuw .almenu .btn small{opacity:.85;font-size:.82em;line-height:1.35}
.almenuw .almenu .btn.off{filter:grayscale(.7);opacity:.7}`;document.head.appendChild(st)}
/* 노예소환권 10연속도 같은 연출(2026-12-24 사용자 「이 연출로 다 바꾸고」): sum10Fx 기본값 = AL10O, 그림이 다 불러질 때까지 기다렸다 시작(최대 4초). 천천히 = 8프레임/초 */
{const _s10=sum10Fx;sum10Fx=function(res,opt){const o=opt||AL10O,im=al10Pre(),go=()=>_s10(res,o);if(o!==AL10O||(im.complete&&im.naturalWidth))return go();
 if(typeof SUM!=='undefined')SUM.on=true;let ok=0;const f=()=>{if(ok)return;ok=1;go()};im.addEventListener('load',f,{once:true});im.addEventListener('error',f,{once:true});setTimeout(f,4000)}}
setTimeout(()=>{try{al10Pre()}catch(e){}},6000);
