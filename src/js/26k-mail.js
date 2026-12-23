/* ===== 우편함 (supabase/008_mail.sql) =====
 - 유저: 마을 오른쪽 위 편지 단추 → 받은 우편, 받기·모두 받기. 받기는 서버(claim_mail)가 한 번만 허락한 뒤에 지급.
 - 운영자(mail_admins 에 등록된 계정만): 같은 창의 「보내기」 탭에서 닉네임 한 명, 또는 「모두에게」(supabase/012_mail_all.sql `mail_send_all`, 보낸 시점에 있던 계정 전부·한 사람 한 번)·제목·내용·아이템·기간.
 - 보낼 수 있는 아이템은 MAILK. 서버 mail_item_ok() 와 같은 키·최대치로 맞출 것.
 - 테스트서버(window.__TEST)는 예시 우편과 운영자 탭으로 동작(서버 안 씀). */
const MAILK={gold:['골드','coin',1e7],potato:['감자','potato',1e5],sweet:['고구마','sweet',1e5],ore:['광석','ore',1e5],marks:['수호자의 증표','crystal',1e4],mongs:['메타몽','',1e3],
 ticket:['노예소환권','',1e3],wood:['목재','',1e5],stone:['석재','',1e5],iore:['철광석','',1e5],wheat:['밀','',1e5],carrot:['당근','',1e5]};
const ML={d:null,n:0,adm:null,tab:'in',busy:false,sent:null,demo:null};
const mailOn=()=>window.__TEST||rkOn();
function mlDemo(){const now=Date.now(),D=86400000;return{adm:true,mails:[
 {id:3,title:'이벤트 당첨 선물',body:'이벤트에 당첨되셨어요! 축하드려요.',items:[{k:'gold',n:5000},{k:'potato',n:30}],created_at:new Date(now-3600e3).toISOString(),expires_at:new Date(now+14*D).toISOString(),claimed_at:null},
 {id:2,title:'점검 보상',body:'점검 시간 동안 기다려 주셔서 감사해요.',items:[{k:'marks',n:5},{k:'ore',n:20},{k:'ticket',n:10}],created_at:new Date(now-2*D).toISOString(),expires_at:new Date(now+5*D).toISOString(),claimed_at:null},
 {id:4,title:'용병 선물',body:'새 동료를 보내드려요.',items:[{k:'merc',u:'ber',lv:20,n:1}],created_at:new Date(now-600e3).toISOString(),expires_at:new Date(now+7*D).toISOString(),claimed_at:null},
 {id:1,title:'버그 제보 감사 선물',body:'제보해 주신 내용 덕분에 고쳤어요.',items:[{k:'mongs',n:2}],created_at:new Date(now-5*D).toISOString(),expires_at:new Date(now+2*D).toISOString(),claimed_at:new Date(now-4*D).toISOString()}],sent:[],nid:5}}
function mlRpc(n,a){if(!window.__TEST)return rkRpc(n,a);const d=ML.demo||(ML.demo=mlDemo());
 if(n==='get_mail')return Promise.resolve(JSON.parse(JSON.stringify(d.mails)));
 if(n==='mail_is_admin')return Promise.resolve(d.adm);
 if(n==='claim_mail'){const m=d.mails.find(x=>x.id===a.p_id);if(!m)return Promise.resolve({ok:false,err:'none'});if(m.claimed_at)return Promise.resolve({ok:false,err:'claimed'});m.claimed_at=new Date().toISOString();return Promise.resolve({ok:true,id:m.id,items:m.items})}
 if(n==='mail_send'){const m={id:d.nid++,title:a.p_title,body:a.p_body,items:a.p_items,created_at:new Date().toISOString(),expires_at:new Date(Date.now()+a.p_days*864e5).toISOString(),claimed_at:null};
  if(!a.p_nick||(a.p_nick!==(S.nick||'')&&a.p_nick!=='테스트'))return Promise.resolve({ok:false,err:'nick'});d.mails.unshift(m);d.sent.unshift({id:m.id,title:m.title,items:m.items,created_at:m.created_at,expires_at:m.expires_at,deleted:false,to_nick:a.p_nick,claims:0});return Promise.resolve({ok:true,id:m.id})}
 if(n==='mail_send_all'){const m={id:d.nid++,title:a.p_title,body:a.p_body,items:a.p_items,to_all:true,created_at:new Date().toISOString(),expires_at:new Date(Date.now()+a.p_days*864e5).toISOString(),claimed_at:null};d.mails.unshift(m);d.sent.unshift({id:m.id,title:m.title,items:m.items,created_at:m.created_at,expires_at:m.expires_at,deleted:false,to_all:true,to_nick:null,claims:0,targets:3});return Promise.resolve({ok:true,id:m.id,users:3})}
 if(n==='mail_sent'){for(const s of d.sent){const m=d.mails.find(x=>x.id===s.id);s.claims=m&&m.claimed_at?1:0}return Promise.resolve(JSON.parse(JSON.stringify(d.sent)))}
 if(n==='mail_delete'){const s=d.sent.find(x=>x.id===a.p_id);if(s)s.deleted=true;d.mails=d.mails.filter(x=>x.id!==a.p_id||x.claimed_at);return Promise.resolve({ok:!!s})}
 return Promise.resolve(null)}
/* 아이템 */
/* 용병 한 줄: {k:'merc',u:영웅 키,lv:1~MAX_LV,n:1} (서버 009_mail_merc.sql) */
const mlMercOk=it=>it&&it.k==='merc'&&typeof it.u==='string'&&Object.prototype.hasOwnProperty.call(UNIQ,it.u)&&Number.isInteger(it.lv)&&it.lv>=1&&it.lv<=MAX_LV&&it.n===1;
const mlOk=it=>it&&(it.k==='merc'?mlMercOk(it):MAILK[it.k]&&Number.isInteger(it.n)&&it.n>=1&&it.n<=MAILK[it.k][2]);
const mlStar=k=>GSTAR[UNIQ[k].gr||'L']||3;
const mlName=it=>it.k==='merc'?`★${mlStar(it.u)} ${UNIQ[it.u].name} Lv.${it.lv}`:`${MAILK[it.k][0]} ${numF(it.n)}`;
function mlIco(k){const c=MAILK[k];if(!c)return'';if(k==='ticket')return'<img src="assets/ui/ticket.png?v=1" alt="">';return c[1]?`<img src="assets/ui2/top/${c[1]}.png?v=1" alt="">`:k==='mongs'?ic('spirit',''):''}
const mlChip=it=>!mlOk(it)?'':it.k==='merc'?`<span class="mlchip merc">${UNIQ[it.u].face||UNIQ[it.u].img?`<img src="${UNIQ[it.u].face||UNIQ[it.u].img}" alt="">`:''}★${mlStar(it.u)} ${esc(UNIQ[it.u].name)} <b>Lv.${it.lv}</b></span>`:`<span class="mlchip">${mlIco(it.k)}${MAILK[it.k][0]} <b>×${numF(it.n)}</b></span>`;
function mailGrant(items){const got=[];for(const it of items||[]){if(!mlOk(it))continue;const n=it.n;
 if(it.k==='merc'){const q=UNIQ[it.u],m=mk(q.base,it.lv);Object.assign(m,{name:q.name,job:q.job,uq:it.u,qk:(UQQK[it.u]||[]).slice(),gr:q.gr});m.hp=stats(m).hp;S.roster.push(m);(S.acqQ=S.acqQ||[]).push({id:m.id,uq:it.u});got.push(it);continue}
 if(it.k==='gold')S.gold=(S.gold||0)+n;else if(it.k==='potato')S.food.p=(S.food.p||0)+n;else if(it.k==='sweet')S.food.s=(S.food.s||0)+n;else if(it.k==='ore')S.ore=(S.ore||0)+n;else if(it.k==='marks')S.marks=(S.marks||0)+n;else if(it.k==='mongs')S.mongs=(S.mongs||0)+n;else if(it.k==='ticket')S.tix=(S.tix||0)+n;else{S.res=S.res||{};S.res[it.k]=(S.res[it.k]||0)+n}got.push(it)}
 save();return got}
/* 안 읽은 수 */
const mlLive=m=>!m.claimed_at&&new Date(m.expires_at)>new Date();
function mlCount(){ML.n=(ML.d||[]).filter(mlLive).length;document.querySelectorAll('.mailb .frbad').forEach(b=>{b.hidden=!ML.n;b.textContent=ML.n>99?'99+':ML.n})}
async function mailPoll(){if(ML.busy||!S||(S.ep0&&!S.ep0.done)||!mailOn())return;ML.busy=true;try{ML.d=await mlRpc('get_mail')||[];mlCount()}catch(e){}finally{ML.busy=false}}
setTimeout(mailPoll,9000);setInterval(()=>{if(!document.hidden)mailPoll()},300000);
const mailBtn=()=>S.ep0&&!S.ep0.done?'':`<button class="rankb mailb gimg" data-act="mail" title="우편함" aria-label="우편함"><img src="assets/ui/btn_mail.png?v=1" alt=""><i class="frbad" ${ML.n?'':'hidden'}>${ML.n>99?'99+':ML.n}</i></button>`;
/* 창 */
const mlDate=s=>{const d=new Date(s);return`${d.getMonth()+1}/${d.getDate()}`};
const mlLeft=s=>{const h=(new Date(s)-Date.now())/36e5;return h<=0?'기간 끝':h<24?`${Math.max(1,Math.floor(h))}시간 남음`:`${Math.floor(h/24)}일 남음`};
function mlClose(){const o=$('#mlov');if(o)o.remove()}
async function openMail(){mlClose();const o=document.createElement('div');o.id='mlov';o.innerHTML=`<div class="mlwin" role="dialog" aria-label="우편함"><div class="mlhead"><h2>우편함</h2><div class="mltabs"></div><button class="mlx" data-ml="close" aria-label="닫기">✕</button></div><div class="mlbody"><p class="mlmsg">불러오는 중…</p></div></div>`;document.body.appendChild(o);
 o.addEventListener('click',mlClick);o.addEventListener('pointerdown',e=>{if(e.target===o)mlClose()});
 if(!mailOn()){o.querySelector('.mlbody').innerHTML='<p class="mlmsg">로그인하면 우편을 받을 수 있어요.</p>';return}
 try{const [d,a]=await Promise.all([mlRpc('get_mail'),ML.adm==null?mlRpc('mail_is_admin').catch(()=>false):ML.adm]);ML.d=d||[];ML.adm=!!a;mlCount()}catch(e){o.querySelector('.mlbody').innerHTML='<p class="mlmsg">우편을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.</p>';return}
 ML.tab='in';mlDraw()}
function mlDraw(){const o=$('#mlov');if(!o)return;o.querySelector('.mltabs').innerHTML=ML.adm?`<button data-ml="tab" data-t="in" class="${ML.tab==='in'?'on':''}">받은 우편</button><button data-ml="tab" data-t="send" class="${ML.tab==='send'?'on':''}">보내기</button><button data-ml="tab" data-t="sent" class="${ML.tab==='sent'?'on':''}">보낸 우편</button>`:'';
 const B=o.querySelector('.mlbody');
 if(ML.tab==='send'){B.innerHTML=mlForm();return}
 if(ML.tab==='sent'){B.innerHTML='<p class="mlmsg">불러오는 중…</p>';mlRpc('mail_sent').then(L=>{if(ML.tab!=='sent')return;B.innerHTML=(L&&L.length)?`<div class="mllist">${L.map(s=>`<div class="mlrow${s.deleted?' off':''}"><div class="mlt"><b>${esc(s.title)}</b><small>${s.to_all?`<em class="mlall">모두에게</em> · ${mlDate(s.created_at)} 보냄 · 받은 사람 ${numF(s.claims||0)} / ${numF(s.targets||0)}명`:`${esc(s.to_nick||'(탈퇴한 유저)')}에게 · ${mlDate(s.created_at)} 보냄 · ${s.claims?'받음':'안 받음'}`}${s.deleted?' · 회수함':' · '+mlLeft(s.expires_at)}</small><div class="mlitems">${(s.items||[]).map(mlChip).join('')}</div></div>${s.deleted?'':`<button class="mlbtn sub" data-ml="del" data-id="${s.id}">회수</button>`}</div>`).join('')}</div>`:'<p class="mlmsg">보낸 우편이 없어요.</p>'}).catch(()=>{B.innerHTML='<p class="mlmsg">불러오지 못했어요.</p>'});return}
 const L=ML.d||[],live=L.filter(mlLive);
 B.innerHTML=L.length?`<div class="mllist">${L.map(m=>{const ok=mlLive(m);return`<div class="mlrow${ok?'':' off'}"><div class="mlt"><b>${esc(m.title)}</b><small>${m.to_all?'<em class="mlall">모두에게</em> · ':''}${mlDate(m.created_at)} · ${m.claimed_at?'받음':mlLeft(m.expires_at)}</small>${m.body?`<p>${esc(m.body)}</p>`:''}<div class="mlitems">${(m.items||[]).map(mlChip).join('')}</div></div>${ok?`<button class="mlbtn" data-ml="get" data-id="${m.id}">받기</button>`:'<span class="mldone">받음</span>'}</div>`}).join('')}</div>${live.length>1?`<div class="mlfoot"><button class="mlbtn" data-ml="all">모두 받기 (${live.length})</button></div>`:''}`:'<p class="mlmsg">받은 우편이 없어요.</p>'}
function mlForm(){const hs=Object.keys(UNIQ).sort((a,b)=>mlStar(b)-mlStar(a)||UNIQ[a].name.localeCompare(UNIQ[b].name,'ko'));const opt=`<optgroup label="재화·자원">${Object.entries(MAILK).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</optgroup><optgroup label="용병 (숫자 칸 = 레벨 1~${MAX_LV})">${hs.map(k=>`<option value="merc:${k}">★${mlStar(k)} ${esc(UNIQ[k].name)}</option>`).join('')}</optgroup>`;const row=`<div class="mlirow"><select>${opt}</select><input type="number" min="1" step="1" inputmode="numeric" placeholder="개수"><button data-ml="rmrow" class="mlbtn sub" aria-label="줄 빼기">−</button></div>`;
 return`<div class="mlform"><label>받는 사람<input id="mlTo" maxlength="20" placeholder="받는 사람 닉네임"></label><label class="mlchk"><input type="checkbox" id="mlAll"> 모두에게 보내기 <small>(지금 있는 모든 계정 · 한 사람 한 번)</small></label><label>제목<input id="mlTitle" maxlength="40" placeholder="예: 점검 보상"></label><label>내용<textarea id="mlBody" maxlength="500" rows="3" placeholder="선택"></textarea></label>
 <div class="mlilab">아이템 (최대 8줄)</div><div id="mlItems">${row}</div><button class="mlbtn sub" data-ml="addrow">+ 아이템 줄</button>
 <label>받을 수 있는 기간<select id="mlDays"><option value="3">3일</option><option value="7" selected>7일</option><option value="14">14일</option><option value="30">30일</option></select></label>
 <p class="mlerr" id="mlErr"></p><div class="mlfoot"><button class="mlbtn" data-ml="send">보내기</button></div></div>`}
const MLERR={title:'제목을 1~40자로 적어 주세요.',body:'내용은 500자까지예요.',days:'기간이 올바르지 않아요.',items:'아이템은 8줄까지예요.',item:'아이템 개수가 올바르지 않아요.',nick:'그 닉네임의 유저를 찾지 못했어요.',none:'없는 우편이에요.',expired:'받을 수 있는 기간이 끝났어요.',claimed:'이미 받은 우편이에요.'};
async function mlClaim(ids){const got=[];let err=null;for(const id of ids){try{const r=await mlRpc('claim_mail',{p_id:id});if(r&&r.ok){got.push(...mailGrant(r.items));const m=(ML.d||[]).find(x=>x.id===id);if(m)m.claimed_at=new Date().toISOString()}else err=r&&r.err}catch(e){err='net'}}
 mlCount();mlDraw();try{if(SCREEN==='village')render()}catch(e){}
 const sum={};for(const it of got)if(it.k!=='merc')sum[it.k]=(sum[it.k]||0)+it.n;const txt=[...got.filter(x=>x.k==='merc').map(mlName),...Object.entries(sum).map(([k,n])=>`${MAILK[k][0]} ${numF(n)}`)].join(' · ');
 if(got.some(x=>x.k==='merc'))mlClose();
 toast(got.length?`받았어요: ${txt}`:err==='net'?'연결이 끊겼어요. 잠시 뒤 다시 받아 주세요.':(MLERR[err]||'받지 못했어요.'))}
async function mlSend(){const e=$('#mlErr'),items=[...document.querySelectorAll('#mlItems .mlirow')].map(r=>{const v=r.querySelector('select').value,n=+r.querySelector('input').value;return v.startsWith('merc:')?(n?{k:'merc',u:v.slice(5),lv:n,n:1}:null):(n?{k:v,n}:null)}).filter(Boolean);
 const bad=items.find(x=>!mlOk(x));if(bad){e.textContent=bad.k==='merc'?`${UNIQ[bad.u]?UNIQ[bad.u].name:'용병'} 레벨은 1~${MAX_LV} 사이 정수로 적어 주세요.`:`${MAILK[bad.k][0]}은(는) 1~${numF(MAILK[bad.k][2])}개, 정수로 적어 주세요.`;return}
 const all=!!($('#mlAll')&&$('#mlAll').checked),to=$('#mlTo').value.trim(),title=$('#mlTitle').value.trim(),body=$('#mlBody').value,days=+$('#mlDays').value;if(!all&&!to){e.textContent='받는 사람 닉네임을 적어 주세요.';return}if(!title){e.textContent=MLERR.title;return}
 const sum=`제목: ${title}\n아이템: ${items.length?items.map(mlName).join(', '):'없음'}\n기간: ${days}일`;
 if(all?!(confirm(`⚠ 모든 유저에게 우편을 보낼까요?\n\n${sum}\n\n지금 있는 모든 계정이 한 번씩 받을 수 있어요.`)&&confirm('정말 모두에게 보낼까요? 보낸 뒤에는 「회수」로만 멈출 수 있고, 이미 받은 아이템은 돌아오지 않아요.')):!confirm(`「${to}」에게 우편을 보낼까요?\n\n${sum}`))return;
 e.textContent='';try{const r=all?await mlRpc('mail_send_all',{p_title:title,p_body:body,p_items:items,p_days:days}):await mlRpc('mail_send',{p_nick:to,p_title:title,p_body:body,p_items:items,p_days:days});if(r&&r.ok){toast(all?`모두에게 보냈어요${r.users?` (계정 ${numF(r.users)}개)`:''}.`:`${to}에게 보냈어요.`);ML.tab='sent';mailPoll();mlDraw()}else e.textContent=MLERR[r&&r.err]||'보내지 못했어요.'}catch(x){e.textContent='보내지 못했어요. 운영자 계정인지, 연결이 되어 있는지 확인해 주세요.'}}
function mlClick(ev){const b=ev.target.closest('[data-ml]');if(!b)return;const a=b.dataset.ml;
 if(a==='close')return mlClose();if(a==='tab'){ML.tab=b.dataset.t;return mlDraw()}
 if(a==='get'){b.disabled=true;return mlClaim([+b.dataset.id])}
 if(a==='all'){b.disabled=true;return mlClaim((ML.d||[]).filter(mlLive).map(m=>m.id))}
 if(a==='addrow'){const w=$('#mlItems');if(w.children.length>=8)return;w.insertAdjacentHTML('beforeend',mlForm().match(/<div class="mlirow">[\s\S]*?<\/button><\/div>/)[0]);return}
 if(a==='rmrow'){const r=b.closest('.mlirow');if($('#mlItems').children.length>1)r.remove();else{r.querySelector('input').value=''}return}
 if(a==='send'){b.disabled=true;return mlSend().finally(()=>b.disabled=false)}
 if(a==='del'){if(!confirm('이 우편을 회수할까요? 아직 안 받았다면 더 이상 받을 수 없어요. 이미 받았다면 아이템은 그대로예요.'))return;b.disabled=true;mlRpc('mail_delete',{p_id:+b.dataset.id}).then(()=>{mailPoll();mlDraw()}).catch(()=>{toast('회수하지 못했어요.');b.disabled=false})}}
ACT.mail=()=>openMail();
document.addEventListener('change',e=>{const s=e.target;if(s&&s.id==='mlAll'){const t=$('#mlTo');if(t){t.disabled=s.checked;t.placeholder=s.checked?'모두에게 보내요':'받는 사람 닉네임'}return}if(!s.matches||!s.matches('#mlItems select'))return;const i=s.parentNode.querySelector('input');i.placeholder=s.value.startsWith('merc:')?`레벨 1~${MAX_LV}`:'개수';if(s.value.startsWith('merc:')&&!i.value)i.value=1});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#mlov')){e.stopPropagation();mlClose()}},true);
