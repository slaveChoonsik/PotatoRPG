
/* ===================== 친구 =====================
   - 서버: supabase/005_friends.sql 의 friend_request / friend_answer / friend_cancel / friend_remove / get_friends / friend_inbox / borrow_merc.
     설치 전이면 화면에 "준비 중"만 나오고 게임은 그대로 돌아가요.
   - 친구는 닉네임으로 찾아요(코드는 화면에 안 보이는 내부 구분값). 서버가 준 글자는 모두 esc() 로 감싸요.
   - 테스트서버는 클라우드가 꺼져 있어 예시 친구(FR.demo)로 눌러 볼 수 있어요 (저장 안 됨). */
const FR={tab:'list',d:null,n:0,seq:0,busy:false,off:false,demo:null,ask:''};
const FRUI='assets/ui/friend/';
const friendBtn=()=>S.ep0&&!S.ep0.done?'':`<button class="rankb friendb gimg" data-act="friends" title="친구" aria-label="친구"><img src="${FRUI}btn.png?v=1" alt=""><i class="frbad" ${FR.n?'':'hidden'}>${FR.n>99?'99+':FR.n}</i></button>`;
function frBadge(n){FR.n=+n||0;const b=$('.friendb .frbad');if(b){b.hidden=!FR.n;b.textContent=FR.n>99?'99+':FR.n}const t=$('#frtin');if(t){t.hidden=!FR.n;t.textContent=FR.n>99?'99+':FR.n}}
const FRMSG={notfound:'그런 닉네임의 플레이어가 없어요. 다시 확인해 주세요.',self:'내 닉네임이에요. 친구의 닉네임을 입력해 주세요.',nonick:'내 닉네임을 먼저 정해 주세요.',used:'오늘은 이미 빌렸어요. 자정(한국 시간)이 지나면 다시 빌릴 수 있어요.',notfriend:'친구가 아니어서 빌릴 수 없어요.',nomerc:'이 친구는 빌려줄 용병 기록이 아직 없어요.',already:'이미 친구예요.',sent:'이미 신청을 보냈어요. 답을 기다려 주세요.',
 full:'내 친구 목록이 가득 찼어요.',full_other:'상대의 친구 목록이 가득 찼어요.',many:'보낸 신청이 너무 많아요. 보낸 신청을 취소한 뒤 다시 해 주세요.',gone:'이미 취소되었거나 사라진 신청이에요.'};
const frMsg=r=>FRMSG[r&&r.reason]||'처리하지 못했어요. 잠시 후 다시 시도해 주세요.';
const frSeen=h=>h==null?'':h<1?'1시간 안에 접속':h<24?`${+h}시간 전 접속`:h<24*30?`${Math.floor(h/24)}일 전 접속`:'오래 쉬는 중';

function frDemo(){ // 테스트서버용 예시
 const K=Object.keys(UNIQ),one=(nick,code,power,glv,seen_h,i,lv)=>({nick,code,power,glv,seen_h,top:[0,1,2,3].map(j=>{const uq=K[(i*7+j*3)%K.length],u=UNIQ[uq];return{p:Math.round(power*[.32,.26,.23,.19][j]),uq,base:u.base,job:u.job,gr:u.gr||'L',lv:Math.max(1,lv-j)}})});
 return{me:{code:'PTEST0001',nick_set:true},rent:{used:false},max:50,friends:[one('감자대장','P11111111',5230,6,0,1,18),one('새벽탐험가','P22222222',3180,4,5,2,12),one('열두글자닉네임테스트용','P33333333',1240,2,80,3,6),{nick:'쉬는친구',code:'P44444A4A',power:null,glv:1,seen_h:900,top:null}],
  in:[one('달빛길드','P55555555',2770,3,null,4,10),one('치즈감자','P66666666',990,2,null,5,5)],out:[{nick:'분수대지기',code:'P77777777'}]}}
function frDemoRpc(n,a){const d=FR.demo||(FR.demo=frDemo()),c=a&&a.p_code,rm=k=>{const i=d[k].findIndex(x=>x.code===c);return i<0?null:d[k].splice(i,1)[0]};
 if(n==='get_friends')return JSON.parse(JSON.stringify(d));if(n==='friend_inbox')return d.in.length;
 if(n==='friend_remove'){rm('friends');return{ok:true}}if(n==='friend_cancel'){rm('out');return{ok:true}}
 if(n==='friend_answer'){const x=rm('in');if(x&&a.p_accept)d.friends.push(Object.assign({seen_h:0},x));return x?{ok:true}:{ok:false,reason:'gone'}}
 if(n==='borrow_merc'){const f=d.friends.find(x=>x.code===c);if(d.rent.used)return{ok:false,reason:'used'};if(!f||!f.top)return{ok:false,reason:'nomerc'};d.rent.used=true;const t=f.top[0];return{ok:true,day:frDay(),merc:{from:f.nick,name:UNIQ[t.uq].name,uq:t.uq,base:t.base,job:t.job,gr:t.gr,lv:t.lv,tr:1,ps:'calm',gt:'bal',items:[],forge:{w:2,a:2}}}}
 const v=a.p_nick.trim(),eq=x=>x.nick===v;if(v===S.nick)return{ok:false,reason:'self'};if(d.friends.some(eq))return{ok:false,reason:'already'};if(d.out.some(eq))return{ok:false,reason:'sent'};
 const i=d.in.findIndex(eq);if(i>=0){d.friends.push(Object.assign({seen_h:0},d.in[i]));return{ok:true,friend:true,nick:d.in.splice(i,1)[0].nick}}
 if(nickErr(v)||v==='없는사람')return{ok:false,reason:'notfound'};d.out.unshift({nick:v,code:'PD'+String(d.out.length+1).padStart(7,'0')});return{ok:true,friend:false,nick:v}}
const frRpc=(n,a)=>window.__TEST?Promise.resolve(frDemoRpc(n,a)):rkRpc(n,a);

async function frPoll(){if(FR.off||FR.busy||!S||(S.ep0&&!S.ep0.done)||!(window.__TEST||rkOn()))return;FR.busy=true;try{/* 근로계약서 닉네임이 이 기기에만 있고 서버에 안 올라간 계정(로그인 전 서명 등)은 친구 검색에 안 잡혀요: 접속 중이면 한 번 서버에 등록 */if(!window.__TEST&&!PRK.nickTry)await rkNick().catch(()=>{});frBadge(await frRpc('friend_inbox'))}catch(e){if(rkNoFn(e))FR.off=true}finally{FR.busy=false}}
setTimeout(frPoll,8000);setInterval(()=>{if(!document.hidden)frPoll()},180000);

/* ---------- 화면 ---------- */
/* 그림 창: #frov > .frst (assets/ui/friend, tools/friendui.py 로 만듦). 세로 화면은 win_p·card_p·tab_p 를 쓰고 자리는 05-friends.css 가 정해요 */
const frPw=r=>r.power==null?'전투력 기록 없음':`전투력 ${numF(r.power)}`;
const frBtn=(act,code,t,cls='')=>`<button data-act="${act}" data-v="${esc(code)}" ${cls?`class="${cls}"`:''}>${t}</button>`;
const frTop=r=>Array.isArray(r.top)&&r.top[0]&&typeof r.top[0]==='object'?r.top[0]:null;
const frMN=t=>rkHas(UNIQ,t.uq)?UNIQ[t.uq].name:rkHas(JOBS,t.job)?JOBS[t.job].n:'용병';
const frFace=t=>{const b=rkHas(CL,t.base)?t.base:'war';let f='';try{f=faceOf({base:b,job:rkHas(JOBS,t.job)?t.job:b,uq:rkHas(UNIQ,t.uq)?t.uq:null,gr:t.gr,lv:+t.lv||1})}catch(e){}return f?`<img src="${f}" alt="${esc(frMN(t))}">`:''};
const frCard=(r,l3,btn,on='')=>{const t=frTop(r);return`<li class="frc ${on}"><span class="frfa">${t?frFace(t):''}</span><span class="frtx"><b>${esc(r.nick)}</b><span>${t?`${esc(frMN(t))} Lv.${+t.lv||1} <em>전투력 ${numF(t.p)}</em>`:'용병 기록 없음'}</span><small>${l3}</small></span><span class="frbt">${btn}</span></li>`};
const frEmpty=(t,btn='')=>`<div class="fremp"><p>${t}</p>${btn}</div>`;
function frTopBar(d){const g=S.guest,nk=S.nick||(window.ACCT&&ACCT.profile&&ACCT.profile.nickname)||'';
 if(!d)return'';
 if(FR.tab==='in')return`<span><b>받은 신청 ${d.in.length}건</b><small>수락하면 바로 친구가 돼요</small></span>`;
 if(FR.tab==='find')return d.me&&d.me.nick_set?`<span><small>친구에게 알려 줄 내 닉네임</small><b>${esc(nk)}</b></span>`:'<span><b>내 닉네임이 필요해요</b><small>친구도 이 이름으로 나를 찾아요</small></span>';
 if(g)return`<i class="frgf">${frFace(g)}</i><span><b>${esc(g.from)}님의 ${esc(g.name)} Lv.${g.lv}</b><small>다음 던전에 함께 가요 · 파티가 4명이면 마지막 자리는 쉬어요</small></span>`;
 if(frLost(d))return'<span><b>오늘 빌린 용병을 아직 못 받았어요</b><small>빌렸던 친구의 「빌리기」를 다시 누르면 받을 수 있어요</small></span>';
 return d.rent&&d.rent.used?'<span><b>오늘은 이미 빌렸어요</b><small>자정(한국 시간)이 지나면 다시 빌릴 수 있어요</small></span>':'<span><b>하루 한 번, 친구의 최강 용병 빌리기</b><small>던전에 한 번 함께 가요 · 한국 시간 자정에 초기화</small></span>'}
/* 서버에는 오늘 빌린 기록이 있는데 이 세이브는 못 받은 경우(연결 끊김 등): 빌렸던 친구에게서 다시 받을 수 있어요. 판단은 서버가 해요(again) */
const frDay=()=>new Date(Date.now()+324e5).toISOString().slice(0,10),frLost=d=>!!(d.rent&&d.rent.used&&!S.guest&&S.rentDay!==frDay());
function frList(d){if(!d.friends.length)return frEmpty('아직 친구가 없어요.<br>친구의 닉네임으로 신청해 보세요.','<button class="pri" data-act="frtab" data-v="find">친구 찾기</button>');
 const can=!S.guest&&(!(d.rent&&d.rent.used)||frLost(d));
 return`<ul class="frl">${d.friends.map(r=>frCard(r,`길드 Lv.${+r.glv||1}${r.seen_h==null?'':` · ${frSeen(r.seen_h)}`}`,FR.ask===r.code?`${frBtn('frdel',r.code,'친구 끊기','frno')}${frBtn('frask','','취소')}`:`<button data-act="frborrow" data-v="${esc(r.code)}" class="pri" ${can&&frTop(r)?'':'disabled'}>빌리기</button>${frBtn('frask',r.code,'끊기')}`,S.guest&&S.guest.from===r.nick?'on':'')).join('')}</ul>`}
function frIn(d){return d.in.length?`<ul class="frl">${d.in.map(r=>frCard(r,`길드 Lv.${+r.glv||1} · ${frPw(r)}`,frBtn('frok',r.code,'수락','pri')+frBtn('frrej',r.code,'거절'))).join('')}</ul>`:frEmpty('받은 신청이 없어요.')}
function frFind(d){const nk=d.me&&d.me.nick_set;
 return`<div class="frfd">${nk?`<form class="rknick" id="frform"><label for="frinp">친구의 닉네임을 입력해 주세요</label><div class="row"><input id="frinp" maxlength="12" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="닉네임"><button class="pri">신청</button></div><small id="frerr" role="status"></small></form>`:rkNickForm('사용할 닉네임을 정해 주세요')}
 <h3>보낸 신청 ${d.out.length}</h3>${d.out.length?`<ul class="fro">${d.out.map(r=>`<li><b>${esc(r.nick)}</b><small>답을 기다리는 중</small>${frBtn('frcan',r.code,'취소')}</li>`).join('')}</ul>`:'<p class="frno0">보낸 신청이 없어요.</p>'}</div>`}
function frDraw(){const d=FR.d,b=$('#frbody');if(!b||!d)return;frBadge(d.in.length);const c=$('#frcnt');if(c)c.textContent=` ${d.friends.length}/${d.max}`;
 document.querySelectorAll('.frtabs button').forEach(x=>x.setAttribute('aria-selected',x.dataset.v===FR.tab));$('#frbar').innerHTML=frTopBar(d);
 const y=FR.last===FR.tab?b.scrollTop:0;FR.last=FR.tab;b.innerHTML=FR.tab==='in'?frIn(d):FR.tab==='find'?frFind(d):frList(d);b.scrollTop=y;
 const f=$('#frform');if(f){const i=$('#frinp');i.onkeydown=i.onkeyup=e=>{if(e.key!=='Escape')e.stopPropagation()};f.onsubmit=frSubmit}rkNickBind(()=>openFriends('find'));frFit()}
/* 칸보다 긴 글자는 잘리지 않게 글자 크기를 줄여요 */
function frFit(){const st=$('#frov .frst');if(!st)return;const W=st.clientWidth;st.querySelectorAll('.frtx>*,#frbar b,#frbar small').forEach(e=>{e.style.fontSize='';const box=e.closest('.frtx')||$('#frbar'),r=document.createRange();r.selectNodeContents(e);const a=r.getBoundingClientRect(),b=box.getBoundingClientRect(),room=b.right-a.left;if(a.right>b.right+.5&&room>20)e.style.fontSize=Math.max(.6,room/a.width*.98)*parseFloat(getComputedStyle(e).fontSize)/W*100+'cqw'})}
addEventListener('resize',()=>{if($('#frov'))frFit()});
async function frLoad(){const my=++FR.seq,live=()=>my===FR.seq&&!!$('#frbody');
 try{let d=await frRpc('get_friends');if(d&&d.me&&!d.me.nick_set&&!window.__TEST&&await rkNick())d=await frRpc('get_friends');FR.off=false;if(live()){FR.d=d;frDraw()}}
 catch(e){if(live()){FR.d=null;$('#frbody').innerHTML=rkNoFn(e)?frEmpty('친구 서버를 준비하고 있어요. 조금만 기다려 주세요.'):frEmpty(esc(ACCT.korErr(e)),'<button data-act="friends">다시 시도</button>')}}}
function closeFriends(){const o=$('#frov');if(!o)return;o.remove();FR.seq++;try{SFX.play('close')}catch(e){}}
function openFriends(tab){FR.tab=tab||(FR.n?'in':'list');FR.ask='';FR.d=null;FR.last='';const on=window.__TEST||rkOn();
 const T=(k,t)=>`<button role="tab" data-act="frtab" data-v="${k}" aria-selected="${k===FR.tab}"><span>${t}</span></button>`;
 if(!$('#modal').hidden)closeModal();let o=$('#frov');if(!o){o=document.createElement('div');o.id='frov';o.className='uiov';o.onclick=e=>{if(e.target===o)closeFriends()};document.body.appendChild(o);try{SFX.play('open')}catch(e){}}
 o.innerHTML=`<div class="frst" role="dialog" aria-label="친구"><h2>친구</h2><button class="frx" data-act="frclose" aria-label="닫기"></button>
 <div class="frtabs" role="tablist">${T('list','내 친구<span id="frcnt"></span>')}${T('in','받은 신청')}${T('find','친구 찾기')}</div><i class="frdot" id="frtin" ${FR.n?'':'hidden'}>${FR.n}</i>
 <div id="frbar"></div><div id="frbody">${frEmpty(on?'불러오는 중…':'로그인하면 친구를 사귈 수 있어요.')}</div>${window.__TEST?'<p class="frtest">예시 친구 · 저장 안 됨</p>':''}</div>`;
 if(on)frLoad()}
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#frov')){e.stopPropagation();closeFriends()}},true);
/* 버튼 하나 처리: 처리 중에는 중복으로 못 누르게 */
async function frAct(n,a,done){if(FR.acting)return;FR.acting=true;const m=$('.frst');if(m)m.classList.add('busy');
 try{const r=await frRpc(n,a);toast(r&&r.ok?done:frMsg(r))}catch(e){toast(window.ACCT&&ACCT.korErr?ACCT.korErr(e):'서버에 연결할 수 없어요.')}
 finally{FR.acting=false;FR.ask='';const k=$('.frst');if(k)k.classList.remove('busy');if($('#frbody'))await frLoad()}}
async function frSubmit(e){e.preventDefault();const i=$('#frinp'),er=$('#frerr'),v=i.value.trim(),bt=e.target.querySelector('button');if(!v){er.textContent='닉네임을 입력해 주세요.';return}if(bt.disabled)return;
 bt.disabled=true;er.textContent='신청하는 중…';let r,err='';try{r=await frRpc('friend_request',{p_nick:v})}catch(x){err=rkNoFn(x)?'친구 서버를 준비하고 있어요.':ACCT.korErr(x)}
 if(!document.body.contains(er)){if(r&&r.ok)toast(r.friend?`${r.nick}님과 친구가 되었어요`:`${r.nick}님에게 친구 신청을 보냈어요`);return}
 bt.disabled=false;if(err||!r||!r.ok){er.textContent=err||frMsg(r);return}
 toast(r.friend?`${r.nick}님과 친구가 되었어요`:`${r.nick}님에게 친구 신청을 보냈어요`);if(r.friend)FR.tab='list';await frLoad()}
ACT.friends=()=>openFriends();
ACT.frclose=()=>closeFriends();
ACT.frtab=v=>{FR.tab=v;FR.ask='';frDraw()};
ACT.frask=v=>{FR.ask=v||'';frDraw()};
ACT.frdel=v=>frAct('friend_remove',{p_code:v},'친구를 끊었어요');
ACT.frok=v=>frAct('friend_answer',{p_code:v,p_accept:true},'친구가 되었어요');
ACT.frrej=v=>frAct('friend_answer',{p_code:v,p_accept:false},'신청을 거절했어요');
ACT.frcan=v=>frAct('friend_cancel',{p_code:v},'신청을 취소했어요');

/* ===== 용병 대여: 현실 하루 1번(날짜는 서버가 정함) · 던전 한 번 동행 =====
   S.guest = 빌린 용병. S.roster/S.party 에는 절대 넣지 않아요 → 판매·장비 벗기기·합성·랭킹에 끼지 않아요.
   gst = 빌린 순간의 능력치(얼림). 남의 세이브에서 온 값이라 아는 이름·정해진 범위만 받아들여요. */
const GCAP=20000; // SQL 의 rank_merc_cap() 과 같은 상한
function guestMake(r){
 const num=(v,lo,hi,d=lo)=>typeof v==='number'&&isFinite(v)?Math.min(hi,Math.max(lo,v)):d,int=(v,lo,hi)=>Math.round(num(v,lo,hi));
 if(!r||!rkHas(CL,r.base))return null;const uq=rkHas(UNIQ,r.uq)?r.uq:null,job=rkHas(JOBS,r.job)?r.job:r.base,txt=(v,d)=>(typeof v==='string'&&v.replace(/[^가-힣A-Za-z0-9 #·]/g,'').slice(0,12).trim())||d;
 const m={id:'guest',name:uq?UNIQ[uq].name:txt(r.name,'용병'),from:txt(r.from,'친구'),base:r.base,job,gr:rkHas(GRADE,r.gr)?r.gr:'N',lv:int(r.lv,1,MAX_LV),xp:0,hp:1,eq:{},qk:[],ps:rkHas(PERS,r.ps)?r.ps:'calm',gt:rkHas(GTYPE,r.gt)?r.gt:'bal',fat:0,inj:0,tr:int(r.tr,0,5),elix:int(r.elix,0,5)};
 if(uq)m.uq=uq;if(UQ4[uq]&&m.gr==='E')m.gup='E';if(UQ5[uq]&&m.gr==='L')m.gup='L';let sk=int(r.ulv,0,5);if(r.skl&&typeof r.skl==='object')for(const v of Object.values(r.skl))sk=Math.max(sk,int(v,0,5));if(sk)m.ulv=sk;
 if(r.tb&&typeof r.tb==='object')m.tb={hp:num(r.tb.hp,0,15),atk:num(r.tb.atk,0,15),def:num(r.tb.def,0,15)};
 const its=(Array.isArray(r.items)?r.items:[]).slice(0,8).map((it,i)=>{const o={id:'g'+i,en:int(it&&it.en,0,10),opt:(Array.isArray(it&&it.opt)?it.opt:[]).filter(x=>Array.isArray(x)&&rkHas(OPT,x[0])).slice(0,6).map(x=>[x[0],num(x[1],0,x[0]==='crit'?.5:500)])};for(const k of['atk','def','hp','spd'])o[k]=num(it&&it[k],0,3000);o.crit=num(it&&it.crit,0,.5);if(it&&typeof it.wt==='number')o.wt=it.wt;/* 무기는 강화 배율을 공격력에 다시 곱하지 않음 */m.eq['s'+i]=o.id;return o});
 const K=['items','forge','petOn','buff'],sv=K.map(k=>S[k]);let st;
 try{S.items=its;S.forge={w:int(r.forge&&r.forge.w,0,10),a:int(r.forge&&r.forge.a,0,10)};S.petOn=null;S.buff=null;st=stats(m)}finally{K.forEach((k,i)=>S[k]=sv[i])}
 m.eq={};delete m.tb;const pw=st.hp/2+st.atk*3+st.def*2+st.spd*2;if(!(pw>0))return null;if(pw>GCAP)for(const k of['hp','atk','def','spd'])st[k]=Math.max(1,Math.round(st[k]*GCAP/pw));
 st.crit=Math.min(1,st.crit);m.gst=st;m.hp=st.hp;return m}
/* 던전 시작: 살아 있는 파티 뒤에 합류 (최대 4명). 4명이면 마지막 자리가 쉬어요 */
function guestJoin(L){const g=S.guest;if(!g||!g.gst||!L.length)return L;
 if(g.uq==='doctor'&&D&&D.th==='clinic'&&clinicState()==='temp'){setTimeout(()=>{if(D)toast(`${g.name}은(는) 이번 던전에 함께 갈 수 없어 길드에서 기다려요`)},900);return L} // EP.02: 의사맨 없이 가는 이야기
 let bi=3;if(mainOn())while(bi>1&&L[bi]&&['doctor','kail','rina'].includes(L[bi].uq))bi--; // 메인 EP 중에는 이야기에 나오는 동료를 쉬게 하지 않아요
 g.on=1;g.hp=g.gst.hp;g.bench=L.length>=4?L[bi].id:null;
 setTimeout(()=>{if(D){toast(`${g.from}님의 ${g.name} 합류!`);if(g.bench!=null&&byId(g.bench))toast(`${byId(g.bench).name} 휴식 (파티 4명)`)}},900);return[...(L.length>=4?L.filter((_,i)=>i!==bi).slice(0,3):L),g]}
/* 던전 끝: 돌려보내고, 쉬었던 용병 번호를 알려 줘요 (피로가 쌓이지 않게) */
function guestLeave(){const g=S.guest;if(!g||!g.on)return null;S.guest=null;setTimeout(()=>toast(`${g.name}, ${g.from}님에게 복귀`),1200);return g.bench==null?null:g.bench}
ACT.frborrow=async code=>{if(FR.acting)return;if(D)return toast('던전에서는 빌릴 수 없어요');if(S.guest)return toast('이미 빌린 용병이 있어요');
 FR.acting=true;const k=$('.frst');if(k)k.classList.add('busy');
 try{const r=await frRpc('borrow_merc',{p_code:code});if(!r||!r.ok)toast(frMsg(r));
  else if(r.again&&S.rentDay===r.day)toast(FRMSG.used); // 오늘 이미 받아서 쓴 용병
  else{const g=guestMake(r.merc);if(!g)toast(FRMSG.nomerc);else{S.guest=g;S.rentDay=r.day;save();try{SFX.play('fanfare')}catch(e){}toast(`${g.from}님의 ${g.name} 대여 완료!`)}}}
 catch(e){toast(window.ACCT&&ACCT.korErr?(rkNoFn(e)?'친구 서버를 준비하고 있어요.':ACCT.korErr(e)):'서버에 연결할 수 없어요.')}
 finally{FR.acting=false;const z=$('.frst');if(z)z.classList.remove('busy');if($('#frbody'))await frLoad()}};
