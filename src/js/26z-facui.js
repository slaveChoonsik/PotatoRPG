/* ===== 시설 강화 창 (2026-12-23 사용자 그림) =====
 - 그림 assets/ui/fac/: bg(1672×941, 왼쪽 목록 칸은 지우고 칸 한 줄은 slot 으로 따로), 시설 아이콘 11개, 별, 비활성 단추(btn_off).
 - 기존 「본거지 건설」 창(P.build)과 같은 시설·같은 기능(facup·bmbuy·bmmove·facdel)을 그림 화면으로 보여 줌. 세로 화면은 글자가 너무 작아져서 옛 창 그대로.
 - 목록은 시설이 칸(6개)보다 많아 스크롤, 한 칸씩 멈춤. 오른쪽: 큰 아이콘·지금/다음/조건 세 줄·재료 4칸·단추(골드는 단추에). */
const FUL=['guild','forge','alchemy','farm','train','shop','kitchen','store'];
const FUV=1,FUA=n=>`assets/ui/fac/${n}.webp?v=${FUV}`;
const FU={sel:'guild',sc:0};
const fuPortrait=()=>innerWidth<=innerHeight;
function fuInfo(id){const B0=BDEF[id],F=FAC[id],l=fl(id),st=stageOf();
 if(!l){const need=B0.need||1,c=facCost(id,1),ok=st>=need;return{id,B0,F,l,t:1,c,built:false,ok:ok&&canCost(c),
  why:!ok?`길드 본부 Lv.${need} 필요`:!canCost(c)?'재료가 부족해요':'',cond:ok?['ok','지을 수 있어요']:['bad',`길드 본부를 Lv.${need} 이상으로 올려야 지을 수 있어요`]}}
 const t=l+1,mx=facMax(id);if(t>5)return{id,B0,F,l,t,c:null,built:true,max:true,ok:false,why:'최고 레벨',cond:['ok','최고 레벨이에요']};
 const c=facCost(id,t),gl=id==='guild'&&S.guild.lv<guildNeed(t),hq=t>mx;
 const cond=hq?['bad',`길드 본부를 Lv.${t-1} 이상으로 올려야 해요`]:gl?['bad',`길드 레벨 ${guildNeed(t)} 필요 (지금 ${S.guild.lv}) · 명성을 모아 올려요`]:['ok','조건을 모두 채웠어요'];
 return{id,B0,F,l,t,c,built:true,ok:!hq&&!gl&&canCost(c),why:hq?`본부 Lv.${t-1} 필요`:gl?`길드 Lv.${guildNeed(t)} 필요`:!canCost(c)?'재료가 부족해요':'',cond}}
const fuStars=(l,cls)=>`<span class="fustars ${cls||''}">${[1,2,3,4,5].map(i=>`<img src="${FUA(i<=l?'star_on':'star_off')}" alt="">`).join('')}</span>`;
function fuRow(id){const o=fuInfo(id),tag=!o.built?'<em class="fut no">미건설</em>':o.max?'<em class="fut mx">MAX</em>':o.ok?'<em class="fut up"><img src="'+FUA('up')+'" alt="">강화 가능</em>':'';
 return`<button class="furow ${FU.sel===id?'on':''}" data-fu="sel" data-v="${id}"><img class="fuic" src="${FUA(id)}" alt=""><span class="fun"><b>${esc(o.B0.n)}</b>${o.built?`<span class="fulv">Lv.${o.l}</span>${fuStars(o.l)}`:''}<small>${esc(o.F.d)}</small></span>${tag}</button>`}
function fuR(){if(!S)return;const W=1672,H=941,X=(x,y,w,h)=>PX(x,y,w,h,W,H),st=stageOf(),d=uiOv('fuov',FUA('bg'),W,H),L=d.querySelector('.fulist'),sc=L?L.scrollTop:FU.sc;
 if(!FUL.includes(FU.sel))FU.sel=FUL[0];const o=fuInfo(FU.sel),c=o.c||{},mats=Object.entries(c).filter(([k,v])=>k!=='gold'&&v),gold=c.gold||0;
 const have=k=>haveRes(k),cell=(i)=>{const m=mats[i];if(!m)return`<div class="fubox off" style="${X(808+198*i,652,124,122)}"></div>`;const [k,v]=m,h=have(k);
  return`<div class="fubox ${h<v?'lack':''}" style="${X(808+198*i,652,124,122)}" title="${esc(RES[k]||k)}"><img src="assets/i/${k}.png" alt=""><b>${numF(v)}</b><small>${esc(RES[k]||k)} · 보유 ${numF(h)}</small></div>`};
 const lbl=!o.built?`짓기 · 자리 고르기${gold?` · ${numF(gold)}골드`:''}`:o.max?'최고 레벨이에요':`Lv.${o.t}로 강화${gold?` · ${numF(gold)}골드`:''}`;
 d.innerHTML=`<div class="futt" style="${X(430,62,340,72)}">시설 강화</div><div class="futt r" style="${X(900,62,350,72)}">본거지 ${st}단계 · ${esc(STAGE[st]||'')}</div>
  <button class="fux" data-fu="close" style="${X(1491,58,80,80)}" aria-label="닫기"></button>
  <div class="fulist" style="${X(56,180,616,716)}">${FUL.map(fuRow).join('')}</div>
  <div class="fubig" style="${X(1048,190,236,218)}"><img src="${FUA(o.id)}" alt=""></div>
  <div class="funame" style="${X(716,186,318,60)}">${esc(o.B0.n)}</div>
  <div class="fulvl" style="${X(716,246,318,44)}">${!o.built?'아직 짓지 않았어요':o.max?`Lv.${o.l} · 최고 레벨`:`Lv.${o.l} <i>→</i> Lv.${o.t}`}</div>
  <div style="${X(716,292,318,44)}">${fuStars(o.l,'big')}</div>
  <div class="fudesc" style="${X(716,338,318,74)}">${esc(o.F.d)}</div>
  <div class="fuside" style="${X(1300,190,316,222)}"><span class="fugold">보유 골드 <b class="${gold>have('gold')?'bad':''}">${numF(have('gold'))}</b></span>${o.built&&!o.B0.fixed?`<button class="fus" data-fu="move">이동·회전</button>`:''}${o.built&&!o.B0.core?`<button class="fus" data-fu="del">철거</button>`:''}</div>
  <div class="furl" style="${X(752,437,836,48)}"><em>지금</em><span>${o.built?esc(o.F.eff(o.l)):'—'}</span></div>
  <div class="furl" style="${X(752,508,836,48)}"><em>${o.max?'다음':'Lv.'+o.t}</em><span>${o.max?'더 올릴 수 없어요':esc(o.F.eff(o.t))}</span></div>
  <div class="furl ${o.cond[0]}" style="${X(752,578,836,48)}"><em>조건</em><span>${o.cond[0]==='ok'?'✔ ':''}${esc(o.cond[1])}</span></div>
  ${o.max?'':[0,1,2,3].map(cell).join('')}
  ${o.ok?'':`<img class="fuoff" src="${FUA('btn_off')}" alt="" style="${X(844,795,643,98)}">`}
  <button class="fugo ${o.ok?'':'off'}" data-fu="go" style="${X(848,798,636,92)}" ${o.ok?'':'aria-disabled="true"'}><b>${lbl}</b>${o.ok||o.max?'':`<small>${esc(o.why)}</small>`}</button>`;
 const L2=d.querySelector('.fulist');L2.scrollTop=sc;FU.sc=sc;fuFit(d)}
function fuFit(d){for(const e of d.querySelectorAll('.furl span,.fun small,.funame,.fudesc,.fubox small')){e.style.fontSize='';let n=0;while(n++<12&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1)){const f=parseFloat(getComputedStyle(e).fontSize);e.style.fontSize=(f*.92)+'px'}}}
function fuOpen(id){if(id&&FUL.includes(id))FU.sel=id;fuR();const d=$('#fuov');if(d&&!d.dataset.on){d.dataset.on=1;d.addEventListener('click',fuClick)}
 const L=d&&d.querySelector('.fulist'),r=L&&L.querySelector('.furow.on');if(r&&id)r.scrollIntoView({block:'nearest'})}
function fuClose(){const d=$('#fuov');if(d)d.remove()}
function fuClick(e){const b=e.target.closest('[data-fu]');if(!b)return;const a=b.dataset.fu,o=fuInfo(FU.sel);
 if(a==='close')return fuClose();
 if(a==='sel'){const L=$('#fuov .fulist');FU.sc=L?L.scrollTop:0;FU.sel=b.dataset.v;try{SFX.play('click')}catch(x){}return fuR()}
 if(a==='go'){if(!o.ok)return toast(o.why||'지금은 할 수 없어요');if(!o.built){fuClose();return ACT.bmbuy(o.id)}const t=o.t;ACT.facup(o.id);if(fl(o.id)===t){try{SFX.play('lvup')}catch(x){}const big=$('#fuov .fubig');if(big){big.classList.remove('pop');void big.offsetWidth;big.classList.add('pop')}}return}
 if(a==='move'){fuClose();return ACT.bmmove(o.id)}
 if(a==='del'){fuClose();return ACT.facdel(o.id)}}
/* 기존 P.build 를 감쌈: 가로 화면이면 그림 창, 세로 화면이면 옛 창. facup 이 끝나면 P.build()를 다시 부르므로 그대로 새로 그려짐 */
{const old=P.build;P.build=function(){if(fuPortrait()||!S)return old.apply(this,arguments);try{closeModal()}catch(e){}fuOpen()};P.build0=old}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#fuov')){e.stopPropagation();fuClose()}},true);
addEventListener('resize',()=>{if($('#fuov')&&fuPortrait()){fuClose();P.build0()}});
