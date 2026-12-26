/* ===== 코드로 아이템 받기 (2026-12-27 사용자, supabase/015_codes.sql) =====
 - 유저: 우편함 창의 「코드 입력」 탭. 맞는 코드인지·이미 썼는지는 서버(redeem_code)만 알고, 모든 코드는 계정당 1번. 지급은 우편과 같은 mailGrant.
 - 운영자(mail_admins): 같은 창의 「코드 관리」 탭에서 만들기·멈추기. 아이템은 우편 보내기와 같은 MAILK·용병.
 - 이 저장소는 공개라서 실제 코드를 여기나 다른 파일에 적지 말 것(코드는 운영자 화면에서 만들어 서버에만 둠).
 - 테스트서버는 서버 대신 아래 codeDemo 로 동작(새로고침하면 사용 기록도 처음으로). */
const CDE={res:null,list:null};
const codeNorm=s=>String(s||'').normalize('NFC').replace(/[\s-]+/g,'').toUpperCase();
const CDERR={none:'없는 코드예요. 글자를 다시 확인해 주세요.',used:'이미 받은 코드예요. 코드는 계정마다 한 번만 쓸 수 있어요.',expired:'기간이 끝난 코드예요.',full:'준비한 수량이 모두 나갔어요.',stopped:'지금은 쓸 수 없는 코드예요.',slow:'틀린 코드를 너무 많이 넣었어요. 10분 뒤에 다시 해 주세요.',
 code:'코드는 한글·영어·숫자로 4~20자여야 해요.',title:'이름을 1~40자로 적어 주세요.',items:'아이템을 1~8줄 넣어 주세요.',item:'아이템 개수가 올바르지 않아요.',max:'인원은 1~1,000,000명 사이로 적어 주세요.',days:'기간이 올바르지 않아요.',dup:'이미 있는 코드예요. 다른 글자로 만들어 주세요.'};
const codeDemo={nid:3,used:{},bad:0,list:[{id:2,code:'선착순마감',title:'마감된 코드 예시',items:[{k:'gold',n:100}],max_uses:1,used:1,expires_at:null,stopped:false,created_at:new Date().toISOString()},{id:1,code:'TEST2027',title:'테스트 선물',items:[{k:'gold',n:1000},{k:'ticket',n:1}],max_uses:null,used:0,expires_at:null,stopped:false,created_at:new Date().toISOString()}]};
{const _r=mlRpc;mlRpc=function(n,a){if(!window.__TEST||!/^(redeem_code|code_)/.test(n))return _r.apply(this,arguments);const d=codeDemo,ok=x=>Promise.resolve(JSON.parse(JSON.stringify(x))),no=e=>ok({ok:false,err:e});
 if(n==='redeem_code'){if(d.bad>=10)return no('slow');const c=d.list.find(x=>x.code===codeNorm(a.p_code));if(!c){d.bad++;return no('none')}if(d.used[c.id])return no('used');if(c.stopped)return no('stopped');if(c.expires_at&&new Date(c.expires_at)<=new Date())return no('expired');if(c.max_uses&&c.used>=c.max_uses)return no('full');d.used[c.id]=1;c.used++;return ok({ok:true,title:c.title,items:c.items})}
 if(n==='code_list')return ok(d.list);
 if(n==='code_create'){const k=codeNorm(a.p_code);if(!/^[A-Z0-9가-힣]{4,20}$/.test(k))return no('code');if(d.list.some(x=>x.code===k))return no('dup');const c={id:d.nid++,code:k,title:a.p_title,items:a.p_items,max_uses:a.p_max,used:0,expires_at:a.p_days?new Date(Date.now()+a.p_days*864e5).toISOString():null,stopped:false,created_at:new Date().toISOString()};d.list.unshift(c);return ok({ok:true,id:c.id,code:k})}
 if(n==='code_stop'){const c=d.list.find(x=>x.id===a.p_id);if(c)c.stopped=a.p_stop;return ok({ok:!!c})}
 return ok(null)}}
const codeErr=x=>rkNoFn(x)?'코드 기능을 아직 준비하고 있어요.':'연결이 끊겼어요. 잠시 뒤 다시 해 주세요.';
/* 탭: 모두에게 「코드 입력」, 운영자에게 「코드 관리」 */
{const _d=mlDraw;mlDraw=function(){const o=$('#mlov');if(!o)return;const r=_d.apply(this,arguments),t=ML.tab;
 const T=[['in','받은 우편'],['code','코드 입력'],...(ML.adm?[['send','보내기'],['sent','보낸 우편'],['codes','코드 관리']]:[])];
 o.querySelector('.mltabs').innerHTML=T.map(([k,n])=>`<button data-ml="tab" data-t="${k}" class="${t===k?'on':''}">${n}</button>`).join('');
 const on=o.querySelector('.mltabs .on');if(on)on.scrollIntoView({block:'nearest',inline:'nearest'});
 if(t==='code')codeDraw();else if(t==='codes')codesDraw();return r}}
function codeDraw(){const B=$('#mlov .mlbody');if(!B)return;const R=CDE.res;
 B.innerHTML=`<div class="cdbox"><label for="cdIn">받은 코드를 적어 주세요</label><div class="cdrow"><input id="cdIn" maxlength="40" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="done" placeholder="코드"><button class="mlbtn" data-ml="cduse">받기</button></div>
 <p class="cdmsg${R&&R.err?' bad':''}" role="status">${R&&R.err?esc(R.err):''}</p>${R&&R.items?`<div class="cdgot"><b>「${esc(R.title)}」 받았어요!</b><div class="mlitems">${R.items.map(mlChip).join('')}</div></div>`:''}
 <small>코드 하나는 계정마다 한 번만 쓸 수 있어요. 띄어쓰기와 대소문자는 상관없어요.${window.__TEST?'<br>테스트서버 예시 코드: <b>TEST2027</b>':''}</small></div>`}
async function codeUse(b){const i=$('#cdIn');if(!i||CDE.busy)return;const v=i.value.trim();if(!v){CDE.res={err:'코드를 적어 주세요.'};codeDraw();$('#cdIn').focus();return}
 CDE.busy=true;if(b)b.disabled=true;try{const r=await mlRpc('redeem_code',{p_code:v});
  if(r&&r.ok){const got=mailGrant(r.items);CDE.res={title:r.title,items:got};try{SFX.play('coin')}catch(e){}try{if(SCREEN==='village')render()}catch(e){}
   if(got.some(x=>x.k==='merc')){CDE.res=null;mlClose();toast(`「${r.title}」 받았어요: ${got.map(mlName).join(' · ')}`);return}}
  else CDE.res={err:CDERR[r&&r.err]||'받지 못했어요.',v}}catch(e){CDE.res={err:codeErr(e),v}}finally{CDE.busy=false}
 if($('#mlov')&&ML.tab==='code'){const keep=CDE.res&&CDE.res.v;codeDraw();if(keep)$('#cdIn').value=keep}}
/* 운영자: 만들기 + 목록 */
const codeRand=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',u=new Uint32Array(10);crypto.getRandomValues(u);return[...u].map(x=>A[x%A.length]).join('')};
function codesDraw(){const B=$('#mlov .mlbody');if(!B)return;const row=mlForm().match(/<div class="mlirow">[\s\S]*?<\/button><\/div>/)[0];
 B.innerHTML=`<div class="mlform"><label>코드 <span class="cdrow"><input id="cdNew" maxlength="24" autocomplete="off" spellcheck="false" placeholder="한글·영어·숫자 4~20자"><button class="mlbtn sub" data-ml="cdrand" type="button">무작위</button></span></label><label>이름 (받는 사람에게 보여요)<input id="cdTitle" maxlength="40" placeholder="예: 새해 선물"></label>
 <div class="mlilab">아이템 (최대 8줄)</div><div id="mlItems">${row}</div><button class="mlbtn sub" data-ml="addrow">+ 아이템 줄</button>
 <div class="cd2"><label>선착순 인원<input id="cdMax" type="number" min="1" step="1" inputmode="numeric" placeholder="비우면 제한 없음"></label><label>쓸 수 있는 기간<select id="cdDays"><option value="">제한 없음</option><option value="3">3일</option><option value="7">7일</option><option value="14">14일</option><option value="30">30일</option><option value="90">90일</option></select></label></div>
 <small class="cdnote">모든 코드는 계정마다 한 번만 쓸 수 있어요.</small><p class="mlerr" id="mlErr"></p><div class="mlfoot"><button class="mlbtn" data-ml="cdmake">코드 만들기</button></div></div><div class="cdlist"><p class="mlmsg">불러오는 중…</p></div>`;codesList()}
async function codesList(){const L=$('#mlov .cdlist');if(!L)return;try{const A=await mlRpc('code_list')||[];if(!L.isConnected)return;
  L.innerHTML=`<div class="mlilab">만든 코드 (최근 50개)</div>`+(A.length?`<div class="mllist">${A.map(c=>{const end=c.expires_at&&new Date(c.expires_at)<=new Date(),full=c.max_uses&&c.used>=c.max_uses,st=c.stopped?'멈춤':end?'기간 끝':full?'모두 나감':'쓸 수 있음';
   return`<div class="mlrow${c.stopped||end||full?' off':''}"><div class="mlt"><b class="cdcode">${esc(c.code)}</b><small>${esc(c.title)} · ${st} · 받은 사람 ${numF(c.used)}${c.max_uses?` / ${numF(c.max_uses)}`:''}명 · ${c.expires_at?(end?mlDate(c.expires_at)+' 끝남':mlLeft(c.expires_at)):'기간 제한 없음'}</small><div class="mlitems">${(c.items||[]).map(mlChip).join('')}</div></div><button class="mlbtn sub" data-ml="cdstop" data-id="${c.id}" data-on="${c.stopped?0:1}">${c.stopped?'다시 열기':'멈추기'}</button></div>`}).join('')}</div>`:'<p class="mlmsg">만든 코드가 없어요.</p>')}
 catch(e){if(L.isConnected)L.innerHTML=`<p class="mlmsg">${rkNoFn(e)?'서버에 supabase/015_codes.sql 을 먼저 실행해 주세요.':'불러오지 못했어요.'}</p>`}}
async function codeMake(){const e=$('#mlErr'),items=[...document.querySelectorAll('#mlItems .mlirow')].map(r=>{const v=r.querySelector('select').value,n=+r.querySelector('input').value;return n?(v.startsWith('merc:')?{k:'merc',u:v.slice(5),lv:n,n:1}:{k:v,n}):null}).filter(Boolean),k=codeNorm($('#cdNew').value),t=$('#cdTitle').value.trim(),m=$('#cdMax').value.trim(),dy=$('#cdDays').value;
 if(!/^[A-Z0-9가-힣]{4,20}$/.test(k)){e.textContent=CDERR.code;return}if(!t){e.textContent=CDERR.title;return}if(!items.length){e.textContent=CDERR.items;return}
 const bad=items.find(x=>!mlOk(x));if(bad){e.textContent=bad.k==='merc'?`${UNIQ[bad.u]?UNIQ[bad.u].name:'용병'} 레벨은 1~${MAX_LV} 사이 정수로 적어 주세요.`:`${MAILK[bad.k][0]}은(는) 1~${numF(MAILK[bad.k][2])}개, 정수로 적어 주세요.`;return}
 if(m&&!(Number.isInteger(+m)&&+m>=1&&+m<=1e6)){e.textContent=CDERR.max;return}
 if(!confirm(`이 코드를 만들까요?\n\n코드: ${k}\n이름: ${t}\n아이템: ${items.map(mlName).join(', ')}\n인원: ${m?`선착순 ${numF(+m)}명`:'제한 없음'}\n기간: ${dy?dy+'일':'제한 없음'}\n\n계정마다 한 번만 쓸 수 있어요.`))return;
 e.textContent='';try{const r=await mlRpc('code_create',{p_code:k,p_title:t,p_items:items,p_max:m?+m:null,p_days:dy?+dy:null});if(r&&r.ok){toast(`코드 ${r.code} 를 만들었어요.`);codesDraw()}else e.textContent=CDERR[r&&r.err]||'만들지 못했어요.'}catch(x){e.textContent=rkNoFn(x)?'서버에 supabase/015_codes.sql 을 먼저 실행해 주세요.':'만들지 못했어요. 운영자 계정인지, 연결이 되어 있는지 확인해 주세요.'}}
{const _c=mlClick;mlClick=function(ev){const b=ev.target.closest('[data-ml]'),a=b&&b.dataset.ml;
 if(a==='tab'&&b.dataset.t!=='code')CDE.res=null;
 if(a==='cduse')return codeUse(b);if(a==='cdrand'){ev.preventDefault();$('#cdNew').value=codeRand();return}
 if(a==='cdmake'){b.disabled=true;return codeMake().finally(()=>{b.disabled=false})}
 if(a==='cdstop'){const stop=b.dataset.on==='1';if(stop&&!confirm('이 코드를 멈출까요? 아직 안 받은 사람은 쓸 수 없게 돼요. 이미 받은 아이템은 그대로예요.'))return;b.disabled=true;return mlRpc('code_stop',{p_id:+b.dataset.id,p_stop:stop}).then(codesList).catch(()=>{toast('바꾸지 못했어요.');b.disabled=false})}
 return _c.apply(this,arguments)}}
{const _o=openMail;openMail=function(){CDE.res=null;return _o.apply(this,arguments)}}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='cdIn'&&!e.isComposing){e.preventDefault();e.stopPropagation();codeUse($('#mlov [data-ml="cduse"]'))}},true);
