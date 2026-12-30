/* ===== 퀘스트 창 「지난 이야기 스크립트」 (2026-12-24 사용자 「도감에서 지난 이야기 스크립트 볼 수 있게」) =====
   완료한 퀘스트를 열면(qlView) 「📜 스크립트 보기」 → #qlbody 안에 그 퀘스트 대사 전체(이름·얼굴·대사, 장면 사이 구분선).
   데이터 STORY·말하는 이 STSP 는 27y-storydata.js(tools/storyscr.js 자동 생성). 줄의 말하는 이 함수(DY·M4·I4·WA…)를 지금 불러서
   이름·얼굴·속마음 여부를 얻음 → 주인공 이름은 지금 고른 카일/리나로 나옴. 선택지가 있는 퀘스트는 모든 갈래 대사가 함께 나옴. */
/* 2026-12-31 점검: 퀘스트 안에서만 만드는 말하는 이(#42·#47 광장 대머리, #60 타임캡슐 대머리)는 스크립트 창에서 못 불러 대사가 빠졌음 → 이름·퀘스트 얼굴로 보여 줌 */
const STFB={P42:'대머리',P47:'대머리',B60:'대머리'};
function stLines(id){const R=[];for(const [k,t] of (STORY[id]||[])){let o=null;
 if(k==='-'){if(R.length&&!R[R.length-1].sep)R.push({sep:1});continue}
 if(k==='W'){const f=STSP.WA;o=(f&&f(t))||{n:'춘식이워치',t};o=Object.assign({},o,{w:1})}
 else if(k[0]==='@')o={n:k.slice(1),t};
 else{const f=STSP[k];try{o=f&&f(t)}catch(e){o=null}if((!o||typeof o!=='object'||typeof o.t!=='string')&&STFB[k]){const q=QLOG.find(x=>x.id===id);o={n:STFB[k],f:q&&q.ic||'',t}}if(!o||typeof o!=='object'||typeof o.t!=='string')continue}
 const L={n:o.n||'',f:o.f||'',t:String(o.t).replace(/<[^>]+>/g,''),inn:o.k==='in'||/속마음/.test(o.n||''),nar:o.k==='nar'||!o.n,w:o.w||o.k==='w'};
 const p=R[R.length-1];if(p&&!p.sep&&p.n===L.n&&p.t===L.t)continue;R.push(L)}
 while(R.length&&R[R.length-1].sep)R.pop();return R}
function stView(q){const L=stLines(q.id);
 return`<div class="qlscr"><div class="qlsh"><button data-act="qlscrbk">← 이전</button><b>${esc(q.no?`${qlMain(q)?'EP.':'#'}${q.no} `:'')}${esc(q.t)}</b><small>대사 ${L.filter(x=>!x.sep).length}줄</small></div>
 <ol class="qlsl">${L.map(x=>x.sep?'<li class="sep"><i></i></li>':`<li class="${x.nar?'nar':''} ${x.inn?'inn':''} ${x.w?'wch':''}">${x.nar?'':`<span class="fc">${x.f?`<img src="${esc(x.f)}" alt="" loading="lazy">`:''}</span>`}<div>${x.nar?'':`<b>${esc(x.n)}</b>`}<p>${esc(x.t)}</p></div></li>`).join('')}</ol>
 <div class="qlsf"><button data-act="qlscrbk">← 이전</button></div></div>`}
{const _v=qlView;qlView=function(q){let h=_v.apply(this,arguments);if(STORY[q.id]&&qlSt(q)==='done')h=h.replace('<button data-act="qlsee" data-v="">목록으로</button>',`<span class="qlbtns"><button class="qlsb" data-act="qlscr" data-v="${esc(q.id)}">📜 스크립트 보기</button><button data-act="qlsee" data-v="">목록으로</button></span>`);return h}}
const QLS={id:'',ls:0};/* ls=1: 완료 목록 카드의 「📜 대사」로 바로 들어옴 → 「이전」은 목록으로 */
function qlScrBack(){const l=QLS.ls;QLS.id='';QLS.ls=0;if(l)return ACT.qlsee('');try{SFX.play('ui')}catch(e){}qlDraw()}
{const _d=qlDraw;qlDraw=function(){_d.apply(this,arguments);if(!QLS.id||QL.tab!=='done'||QL.id!==QLS.id)return;const q=QLOG.find(x=>x.id===QLS.id),b=$('#qlbody');if(q&&b){b.innerHTML=stView(q);b.scrollTop=0}}}
queueMicrotask(()=>{ACT.qlscrbk=qlScrBack;ACT.qlscr=v=>{QLS.id=v||'';QLS.ls=0;try{SFX.play('ui')}catch(e){}qlDraw()};const _s=ACT.qlsee;ACT.qlsee=v=>{if(QLS.id&&!v)return qlScrBack();QLS.id='';QLS.ls=0;_s(v)};const _t=ACT.qltab;ACT.qltab=v=>{QLS.id='';_t(v)}});
/* Esc 도 「← 이전」과 같음(퀘스트 창의 Esc가 qlsee('')를 부르면 위에서 들어온 화면으로 돌림) */
{const st=document.createElement('style');st.textContent=`
.qlbtns{display:flex;gap:calc(14*var(--u));flex-wrap:wrap}.qltx .qlsb{background:linear-gradient(#ffe7a8,#e0a84a)!important;color:#4a1838!important;white-space:nowrap;width:auto!important;min-width:0!important;padding-left:calc(22*var(--u))!important;padding-right:calc(22*var(--u))!important}
.qlscr{padding:calc(16*var(--u)) calc(30*var(--u)) calc(24*var(--u));box-sizing:border-box}
.qlsh{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:calc(18*var(--u));padding:calc(12*var(--u)) 0;background:linear-gradient(#3a1c46f2 70%,#3a1c4600)}
.qlsh b{font-size:calc(32*var(--u));color:#fff}.qlsh small{margin-left:auto;font-size:calc(22*var(--u));color:#ffd98a}
.qlsl{list-style:none;margin:calc(6*var(--u)) 0 0;padding:0;display:flex;flex-direction:column;gap:calc(8*var(--u))}
.qlsl li{display:flex;gap:calc(16*var(--u));align-items:flex-start}
.qlsl .fc{flex:0 0 calc(54*var(--u));height:calc(54*var(--u));border-radius:50%;overflow:hidden;background:#ffffff1a;box-shadow:inset 0 0 0 calc(3*var(--u)) #c9a35a}
.qlsl .fc img{width:100%;height:100%;object-fit:cover;object-position:50% 20%}
.qlsl li>div{flex:1;min-width:0;background:#ffffff12;border-radius:calc(14*var(--u));padding:calc(6*var(--u)) calc(16*var(--u))}
.qlsl b{display:block;font-size:calc(19*var(--u));color:#ffd98a;margin-bottom:calc(1*var(--u))}
.qlscr,.qlscr button{font-family:'GameKR','Nanum Gothic','Malgun Gothic','Apple SD Gothic Neo',sans-serif!important}
.qlsl p{margin:0;font-size:calc(25*var(--u));line-height:1.55;letter-spacing:-.01em;color:#fff3e6;word-break:keep-all}
.qlsl li.inn p{color:#d9c8ff}.qlsl li.inn p::before{content:'('}.qlsl li.inn p::after{content:')'}
.qlsl li.wch>div{background:#6ad0ff22}.qlsl li.wch b{color:#8fe0ff}
.qlsl li.nar{justify-content:center}.qlsl li.nar>div{flex:0 1 88%;background:none;text-align:center}.qlsl li.nar p{color:#e8d6ff;font-size:calc(24*var(--u))}
.qlsl li.sep{justify-content:center;padding:calc(8*var(--u)) 0}.qlsl li.sep i{display:block;width:40%;height:calc(2*var(--u));background:linear-gradient(90deg,transparent,#c9a35a,transparent)}
.qlsf{display:flex;justify-content:center;margin-top:calc(24*var(--u))}
@media (orientation:portrait){.qlsh b{font-size:calc(44*var(--u))}.qlsl p{font-size:calc(36*var(--u))}.qlsl b{font-size:calc(30*var(--u))}.qlsl .fc{flex-basis:calc(90*var(--u));height:calc(90*var(--u))}.qlsl li.nar p{font-size:calc(34*var(--u))}}`;document.head.appendChild(st)}
