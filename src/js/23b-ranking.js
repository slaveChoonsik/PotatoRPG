
/* ===================== 전투력 랭킹 (가장 강한 용병 4명의 합) =====================
   - 서버: supabase/004_ranking.sql 의 submit_power / get_ranking. 설치 전이면 화면에 "준비 중"만 나오고 게임은 그대로 돌아가요.
   - 요리 버프·펫 버프·피로·부상은 빼고 계산해요 (파티를 바꾸거나 쉬어도 순위가 흔들리지 않게).
   - 클라우드 저장이 끝난 상태에서만 올려요 (서버가 세이브에 그 용병이 있는지 확인하기 때문). */
const PRK={sent:'',busy:false,off:false,seq:0,nickTry:false};
function rkPow(m){const b=S.buff,p=S.petOn;S.buff=null;S.petOn=null;try{return mPow(Object.assign({},m,{hp:1,fat:0,inj:0,rest:null}))}finally{S.buff=b;S.petOn=p}}
const rkTop=()=>S.roster.map(m=>({m,p:rkPow(m)})).sort((a,b)=>b.p-a.p||a.m.id-b.m.id).slice(0,4);
const rkSum=t=>t.reduce((a,x)=>a+x.p,0);
const rkOn=()=>!window.__TEST&&!!(window.ACCT&&ACCT.sb&&ACCT.user&&window.CLOUD);
const rkNoFn=e=>/PGRST202|42883|schema cache|does not exist/i.test(((e&&e.code)||'')+' '+((e&&e.message)||''));
async function rkRpc(n,a){const {data,error}=await ACCT.sb.rpc(n,a||{});if(error)throw error;return data}
/* 예전에 서명했지만 서버에는 등록되지 않은 닉네임을 한 번만 등록해 봐요 */
async function rkNick(){if(PRK.nickTry||!S.nick||nickErr(S.nick))return false;PRK.nickTry=true;const r=await nickClaim(S.nick);return !!(r&&r.ok&&!r.local)}
async function rkSend(){ // 바뀐 게 있을 때만 올려요
 if(!rkOn()||PRK.off||PRK.busy||!S||!S.roster||!S.roster.length||(S.ep0&&!S.ep0.done))return;
 const i=CLOUD.info();if(i.dirty||!i.rev)return;
 const t=rkTop(),body=t.map(x=>({id:x.m.id,p:x.p})),key=ACCT.user.id+JSON.stringify(t.map(x=>[x.m.id,x.p,x.m.lv,x.m.job,x.m.gr]))+S.guild.lv;if(key===PRK.sent)return;
 PRK.busy=true;try{const r=await rkRpc('submit_power',{p_top:body});if(r&&(r.ok||r.reason!=='save_first'))PRK.sent=key;if(r&&!r.ok)console.warn('ranking',r.reason)}
 catch(e){if(rkNoFn(e))PRK.off=true;console.warn('ranking',e)}finally{PRK.busy=false}}
setInterval(()=>{try{rkSend()}catch(e){}},60000);

/* ---------- 화면 ---------- */
const RKICO=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 8H5.5c0 5 2 7.5 5.2 8M23 8h3.5c0 5-2 7.5-5.2 8" fill="none" stroke="#ffd77a" stroke-width="2.2" stroke-linecap="round"/><path d="M9 5h14v7.500c0 4.5-3 7.5-7 7.500s-7-3-7-7.500z" fill="#ffd77a" stroke="#8a5218" stroke-width="1.2"/><path d="M12 7.500v5c0 1.8.7 3.2 1.8 4.2" fill="none" stroke="#fff6d8" stroke-width="1.8" stroke-linecap="round"/><path d="M14.5 20h3v3.500h-3z" fill="#e0a848"/><path d="M10.5 23.500h11V27h-11z" fill="#ffd77a" stroke="#8a5218" stroke-width="1.2"/></svg>`;
const rankBtn=()=>S.ep0&&!S.ep0.done?'':`<button class="rankb" data-act="rank" title="전투력 랭킹" aria-label="전투력 랭킹">${RKICO}</button>`;
/* 서버가 준 값은 아는 이름일 때만 써요 (모르는 용병이면 기본 직업 얼굴) */
const rkHas=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k);
function rkMerc(t){const b=rkHas(CL,t.base)?t.base:'war',uq=rkHas(UNIQ,t.uq)?t.uq:null,job=rkHas(JOBS,t.job)?t.job:b,gr=rkHas(GRADE,t.gr)?t.gr:'N';
 const m={base:b,job,uq,gr,lv:+t.lv||1};let f='';try{f=faceOf(m)}catch(e){}
 return`<span class="rkm" style="border-color:${GRADE[gr].c};--g:${GRADE[gr].c}" title="${esc(uq?UNIQ[uq].name:JOBS[job].n)} Lv.${m.lv} · 전투력 ${numF(t.p)}"><img src="${f}" alt="${esc(uq?UNIQ[uq].name:JOBS[job].n)}" loading="lazy"></span>`}
const rkRow=r=>`<li class="rkr ${r.me?'me':''} ${r.rank<=3?'t'+r.rank:''}"><b class="rkn">${+r.rank}</b><span class="rkw"><b>${esc(r.nick)}${r.me?'<i>나</i>':''}</b><small>길드 Lv.${+r.glv||1}</small></span><span class="rkf">${(r.top||[]).slice(0,4).map(rkMerc).join('')}</span><b class="rkp">${numF(r.power)}</b></li>`;
const rkMine=t=>t.map(x=>({p:x.p,uq:x.m.uq,base:x.m.base,job:x.m.job,gr:x.m.gr,lv:x.m.lv}));
function rkDemo(){ // 테스트서버: 클라우드가 꺼져 있어 예시 순위를 보여 줘요
 const K=Object.keys(UNIQ),N=['감자대장','달빛길드','고구마맛탕','메타몽집사','새벽탐험가','분수대지기','편의점단골','던전청소부','별냥이','치즈감자','모험가 #7K3Q','열두글자닉네임테스트용'];
 const my=rkTop(),sum=rkSum(my),L=N.map((nick,i)=>{const pw=Math.max(200,Math.round(sum*(2.6-i*.21)));return{nick,power:pw,glv:Math.max(1,9-i%8),top:[0,1,2,3].map(j=>{const uq=K[(i*5+j*3)%K.length],u=UNIQ[uq];return{p:Math.round(pw*[.31,.27,.23,.19][j]),uq,base:u.base,job:u.job,gr:u.gr||'L',lv:Math.max(1,30-i*2-j)}})}});
 L.push({nick:S.nick||'나',power:sum,glv:S.guild.lv,top:rkMine(my),me:true});L.sort((a,b)=>b.power-a.power);L.forEach((r,i)=>r.rank=i+1);
 return{total:L.length,list:L,rank:L.find(r=>r.me).rank,power:sum,nick_set:true,demo:1}}
function rkFrame(body,note=''){const t=rkTop();
 return`<div class="mhead"><h2>전투력 랭킹</h2><button data-act="close">닫기</button></div>
 <div class="rkme" id="rkme"><span class="rkw"><small>내 전투력</small><b class="rkp">${numF(rkSum(t))}</b></span><span class="rkf">${rkMine(t).map(rkMerc).join('')}</span><span class="rkw r"><small>내 순위</small><b id="rkmy">-</b></span></div>
 <p class="dim rknote">가장 강한 용병 4명의 전투력을 더해요. 요리·펫 버프와 피로·부상은 빼고 계산해요.${note}</p><div id="rkbody">${body}</div>`}
const rkMsg=(t,btn='')=>`<div class="rkmsg"><p>${t}</p>${btn}</div>`;
function rkFill(d){const b=$('#rkbody'),my=$('#rkmy');if(!b)return;if(my)my.textContent=d.rank?`${numF(d.rank)}위`:'-';
 const inList=(d.list||[]).some(r=>r.me);
 b.innerHTML=(d.nick_set?'':rkNickForm('랭킹에 보일 닉네임을 정해 주세요. 정하기 전에는 ‘모험가 #번호’로 보여요.'))
 +((d.list||[]).length?`<ol class="rkl">${d.list.map(rkRow).join('')}</ol>${d.total>d.list.length?`<p class="dim rknote">전체 ${numF(d.total)}명 중 ${d.list.length}위까지 보여요.${d.rank&&!inList?` 내 순위는 ${numF(d.rank)}위예요.`:''}</p>`:''}`:rkMsg('아직 랭킹에 오른 플레이어가 없어요.'));
 rkNickBind(openRank)}
const rkNickForm=t=>`<form class="rknick" id="rknick"><label for="rkni">${t}</label><div class="row"><input id="rkni" maxlength="12" autocomplete="off" spellcheck="false" placeholder="닉네임 (2~12자)" value="${esc(S.nick||'')}"><button class="pri">정하기</button></div><small id="rkne" role="status"></small></form>`;
function rkNickBind(done){const f=$('#rknick');if(f){const inp=$('#rkni'),er=$('#rkne');inp.onkeydown=inp.onkeyup=e=>e.stopPropagation();
  f.onsubmit=async e=>{e.preventDefault();const v=inp.value.trim(),x=nickErr(v);if(x){er.textContent=x;return}const bt=f.querySelector('button');bt.disabled=true;er.textContent='등록하는 중…';
   const r=await nickClaim(v);if(!document.body.contains(f))return;bt.disabled=false;if(!r.ok){er.textContent=r.msg;return}if(r.local){er.textContent='닉네임 기능이 아직 준비되지 않았어요.';return}nickApply(v);toast(`닉네임을 「${v}」(으)로 정했어요`);done()}}}
/* 가로 화면은 그림 화면(assets/ui/rank.jpg 1672x941), 세로로 긴 화면은 글자가 너무 작아져서 기존 창을 써요 */
const rkWide=()=>innerWidth>innerHeight;
function rkShow(body,note=''){
 if(!rkWide()){const o=$('#rkov');if(o)o.remove();modal(rkFrame(body,note),'rkmod');return}
 closeModal();const W=1672,H=941,st=uiOv('rkov','assets/ui/rank.jpg?v=1',W,H),X=(x,y,w,h)=>PX(x,y,w,h,W,H),t=rkTop();
 st.innerHTML=`<h2 class="rkt" style="${X(610,111,452,56)}">전투력 랭킹</h2><button class="rkx" data-rkx style="${X(1540,32,102,102)}" aria-label="닫기"><img src="assets/ui/rank/x.webp?v=1" alt=""></button>
 <div class="rkme" id="rkme" style="${X(376,242,920,78)}"><img class="rksw" src="assets/ui/rank/sword.webp?v=1" alt=""><span class="rkw"><small>내 전투력</small><b class="rkp">${numF(rkSum(t))}</b></span><span class="rkf">${rkMine(t).map(rkMerc).join('')}</span><span class="rkw r"><small>내 순위</small><b id="rkmy">-</b></span></div>
 <div class="rkscr" style="${X(312,368,1048,454)}" tabindex="0"><p class="rknote">가장 강한 용병 4명의 전투력을 더해요. 요리·펫 버프와 피로·부상은 빼고 계산해요.${note}</p><div id="rkbody">${body}</div></div>`;
 st.onclick=e=>{if(e.target.closest('[data-rkx]'))rkClose()}}
function rkClose(){const o=$('#rkov');if(!o)return;try{SFX.play('close')}catch(e){}o.remove()}
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#rkov')&&$('#modal').hidden){e.stopImmediatePropagation();rkClose()}},true);
/* 화면을 돌리면 알맞은 모양으로 다시 열어요 (닉네임을 쓰는 중이면 그대로 둬요) */
addEventListener('resize',()=>{const img=!!$('#rkov'),old=!$('#modal').hidden&&!!$('#rkbody')&&!img;if((img&&!rkWide()||old&&rkWide())&&!(document.activeElement&&document.activeElement.id==='rkni'))openRank()});
async function openRank(){const my=++PRK.seq,live=()=>my===PRK.seq&&!!$('#rkbody');
 if(window.__TEST){rkShow('',' <b>테스트서버라서 예시 순위예요.</b>');return rkFill(rkDemo())}
 if(!rkOn()){rkShow(rkMsg('로그인하면 다른 플레이어의 순위를 볼 수 있어요.'));return}
 rkShow(rkMsg('순위를 불러오는 중…'));
 try{PRK.off=false;try{if(CLOUD.info().dirty)await CLOUD.flush()}catch(e){}await rkSend();let d=await rkRpc('get_ranking',{p_limit:100});
  if(d&&!d.nick_set&&await rkNick())d=await rkRpc('get_ranking',{p_limit:100});
  if(live())rkFill(d||{list:[]})}
 catch(e){if(live())$('#rkbody').innerHTML=rkNoFn(e)?rkMsg('랭킹 서버를 준비하고 있어요. 조금만 기다려 주세요.'):rkMsg(esc(ACCT.korErr(e)),'<button data-act="rank">다시 시도</button>')}}
ACT.rank=()=>openRank();
