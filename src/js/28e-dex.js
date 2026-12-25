/* ===================== 캐릭터 도감 (춘식이워치 → 📖 도감, 2026-12-24 사용자) =====================
   - 포켓몬 도감처럼: 만난 동료는 도트·이름·등급·설명, 못 만난 동료는 번호 + 검정 실루엣 + 「???」.
   - 창 틀·탭·버튼은 친구·퀘스트 창 그림(assets/ui/friend) 그대로, 상세 화면 부품은 assets/ui/dex(시트 B, 사용자 그림 누끼).
   - 카드 칸은 시트 A 그림이 오기 전까지 CSS(18-dex.css .dxc)로 그린 임시 칸. 그림이 오면 .dxc 의 background 만 바꾸면 됨.
   - 실루엣은 따로 그리지 않고 지금 그림(assets/u/키.png, 키_full.png)에 filter:brightness(0).
   - 저장: S.dex = {g:{키:합류한 날}, nw:[아직 안 본 새 동료]}. 처음 열 때 지금 가진 동료·쓰러진 동료(S.uqDead)를 채움(NEW 없이).
     한 번 만난 동료는 내보내거나 쓰러져도 도감에 남음. 기존 저장 필드는 안 건드림.
   - 새 고유 용병을 UNIQ에 추가하면 DXN(번호 순서)·DXD(설명)에 한 줄씩 추가. 안 넣으면 DXN 끝에 자동으로 붙고 설명은 칭호로 대신함. */
const DXN=['kail','rina','doctor',
 'cutie','doyun','yong','nerio','butler','bear','allr','teddy','pack','crus','sprout','moon','crim','labd','aqua','cheer','lazy','agent','beach','spear','knight3','fairy','assn','angel','bitdol','polly','rose','grok','fixer','smile','mech','scholar',
 'pirate','chunsam','chunbae','minsik','banjjak','dancer','miko','nurse',
 'mudi','tissue','noel','gungsung','chunsik','ber','kafne','kokyo','jeogyeok','shushu','gumiho','bluff','seokju','raphael',
 'doya'];
const DXD={
 kail:'말수 적은 신입 검사. 언제나 맨 앞에 서서 동료가 지나갈 길을 연다.',
 rina:'카일과 같은 날 들어온 신입 검사. 넓게 베는 검술로 앞줄의 적을 한꺼번에 정리한다.',
 doctor:'출근길에 부딪혀 얼떨결에 동료가 된 자칭 의사. 면허는 확인된 적 없지만 회복은 확실하다.',
 cutie:'고양이 가방에 응원 솜을 가득 넣고 다니는 응원단장. 가방에서 꺼낸 응원으로 동료의 힘을 끌어올린다.',
 doyun:'멍해 보여도 부채 하나로 적을 베는 무사. 늘 헤헤 웃지만 부채 바람은 매섭다.',
 yong:'전설의 무술가를 꿈꾸는 권법가. 「아뵤!」 소리가 들리면 이미 주먹이 닿은 뒤다.',
 nerio:'느긋한 성격의 바다 수호자. 파도처럼 밀려오는 적을 바다의 힘으로 막아 낸다.',
 butler:'예의 바른 신사 수호자. 길드원을 모시듯 지키며 어떤 공격에도 자세가 흐트러지지 않는다.',
 bear:'곰돌이 방패를 든 포근한 수호병. 위험할 땐 동료를 품으로 끌어당겨 지킨다.',
 allr:'회복, 버프, 보호막까지 혼자 해내는 만능 서포터. 어느 파티에 넣어도 쓸모가 있다.',
 teddy:'곰돌이와 늘 함께 다니는 과묵한 수호자. 곰도 지키고 동료도 지킨다.',
 pack:'물, 붕대, 방패까지 배낭에 다 넣고 다니는 수호자. 짐이 많아 느려도 끝까지 버틴다.',
 crus:'대검 한 자루로 길드의 최전선을 맡은 돌격 검사. 크게 웃으며 가장 먼저 적진에 뛰어든다.',
 sprout:'불러도 한 박자 늦게 대답하는 수호자. 자신 없어 보여도 동료 앞을 비키지 않는다.',
 moon:'달빛을 빌려 싸우는 수호병. 위험한 순간이면 누구보다 먼저 앞을 막는다.',
 crim:'붉은 기운을 두른 방패병. 자기 방패 뒤는 안전지대라고 큰소리친다.',
 labd:'세상 모든 걸 연구하는 천재(자칭) 발명가. 직접 만든 발명품으로 동료를 지킨다.',
 aqua:'물결처럼 부드럽고 창끝처럼 곧은 기사. 앞에서 막으면서 다친 동료도 챙긴다.',
 cheer:'목이 쉴 때까지 파이팅을 외치는 응원단원. 응원이 커질수록 파티가 강해진다.',
 lazy:'늘 5분만 더 자겠다는 잉여맨. 초월 3단계가 되어야 진짜 실력이 깨어난다.',
 agent:'길드를 노리는 적을 조준경 너머로 지켜보는 요원. 표식을 남긴 적은 놓치지 않는다.',
 beach:'여름이 끝나지 않는다고 믿는 비치 히어로. 비치볼 한 방으로 적을 한꺼번에 날린다.',
 spear:'여우님이 알려 준 길을 따라 길드에 온 창술사. 바람보다 빠른 창으로 앞을 연다.',
 knight3:'검 끝에 백합을 건 기사. 입단 첫날부터 앞장서겠다고 자원했다.',
 fairy:'바람을 따라 숲에서 온 궁수. 바람이 실어 주는 화살은 좀처럼 빗나가지 않는다.',
 assn:'명랑한 말투의 그림자 암살자. 그림자 속에서 슥 나타나 순식간에 끝낸다.',
 angel:'따뜻한 빛으로 상처를 낫게 하는 천사 힐러. 다친 동료를 보면 먼저 달려온다.',
 bitdol:'비 오는 날을 제일 좋아하는 장난꾸러기. 물풍선 화살로 적을 첨벙첨벙 적신다.',
 polly:'붕대를 자주 잃어버리는 치유사. 넘어지지만 않으면 누구보다 빨리 달려간다.',
 rose:'장미 마법을 쓰는 마도사. 장미는 동료에게, 가시는 적에게 준다.',
 grok:'힘 하나는 자신 있는 돌격병. 생각보다 몽둥이가 먼저 나간다.',
 fixer:'붕대와 테이프로 무엇이든 고쳐 쓰는 현장 수리공. 즉석에서 만든 방패로 동료 앞을 막는다.',
 smile:'언제나 방긋 웃는 힐러. 작은 상처 하나도 그냥 지나치지 못한다.',
 mech:'얼굴 화면에 표정이 뜨는 03호 기계 검사. 전투 모드가 켜지면 광자 검으로 적을 벤다.',
 scholar:'아는 것은 많은데 어디서 읽었는지는 늘 헷갈리는 학자. 잡학 지식으로 적의 약점을 찌른다.',
 pirate:'보물 냄새를 따라 길드에 온 해적 선장. 보물보다 쏠 대상을 더 좋아한다.',
 chunsam:'황금 십자 검을 든 기사. 이 검이 부러지기 전엔 누구도 동료에게 손대지 못한다.',
 chunbae:'바람이 부는 쪽으로 쏘는 숲의 사수. 바람을 기다리다가도 결국 그냥 쏜다.',
 minsik:'흐르는 물 같은 검을 쓰는 검객. 말은 짧고 베는 범위는 넓다.',
 banjjak:'보랏빛 무대의 아이돌. 앵콜 무대로 동료를 회복시키고 힘을 북돋는다.',
 dancer:'벚꽃 흩날리는 무대를 찾아다니는 무희. 부채춤 한 바퀴에 주변 적이 모두 베인다.',
 miko:'신령님의 뜻으로 길드에 온 무녀. 방울 소리로 동료의 힘을 끌어올린다.',
 nurse:'면허가 있다고(아마도) 주장하는 자칭 전문 간호사. 다친 사람은 일단 자기 앞에 줄을 세운다.',
 mudi:'하프를 연주하는 천사. 누가 다치는 걸 싫어해서, 연주가 울리는 동안 파티 전체를 회복시킨다.',
 tissue:'기도는 짧게, 빛은 크게 내리는 심판의 성직자. 성스러운 빛으로 적을 심판한다.',
 noel:'아무도 쓰러지게 두지 않겠다고 맹세한 수도사. 동료 앞에 서서 공격을 받아 낸다.',
 gungsung:'한 발이면 끝날 적에게도 열네 발을 쏘는 궁성마녀. 못 믿겠으면 세어 보라고 한다.',
 chunsik:'강 건너에서 온 그림자. 마지막 남은 적 하나는 반드시 자기 몫으로 남겨 두라고 한다.',
 ber:'잔챙이에는 관심 없는 화염 검사. 들어서자마자 제일 큰 적부터 찾는다.',
 kafne:'새벽꽃을 피우는 치유사. 꽃이 피어 있는 동안에는 아무도 쓰러지지 않는다.',
 kokyo:'얼음 수정으로 벽을 세우는 수호자. 춥다고 해도 얼음 안이 제일 안전하다고 한다.',
 jeogyeok:'하트 카드 한 장이면 충분하다는 천사 궁수. 「조준… 끝.」 소리와 함께 적이 쓰러진다.',
 shushu:'무지개 물감으로 꿈을 그리는 화가. 한 붓 칠하면 동료들이 두 배는 강해진다고 한다.',
 gumiho:'등나무 꽃 피는 신사의 주인인 아홉 꼬리 여우. 신사까지 찾아온 손님에게만 길을 내어 준다.',
 bluff:'가면 뒤에 속내를 숨긴 스페이드의 도적. 패를 다 깔아 둔 뒤 상대가 속기를 기다린다.',
 seokju:'황금빛 선율로 싸우는 음유시인. 이 무대의 주인공은 언제나 적들이다.',
 raphael:'별빛을 두른 대천사. 두려워하는 동료 위로 언제나 별을 띄워 준다.',
 doya:'용병 길드의 길드마스터이자 화염술사. 직접 출전할 때는 감사히 여기라고 한다.'};
const DXDROP={fox:'여우 신사',castle:'궁성마녀의 성',sev:'세브란스 병원'};
/* 못 만난 동료의 만나는 곳 힌트 */
function dxHint(k){const u=UNIQ[k]||{};if(k==='doctor')return'EP.00 「신입사원 교육」';if(k==='doya')return'이야기를 따라가다 보면 만날 수 있어요';
 const sum=typeof SUMX==='undefined'||!SUMX.includes(k);
 if(u.drop)return`${DXDROP[u.drop]||'테마 던전'} 최종 보스${sum?' · 노예소환권':''}`;
 if(u.starter)return'처음 고르는 주인공 · 노예소환권';return'노예소환권 · 연금술사 소환'}
const DX={tab:'all',id:'',y:0};
const dxKeys=()=>{const L=DXN.filter(k=>UNIQ[k]);for(const k of Object.keys(UNIQ))if(!L.includes(k))L.push(k);return L};
const dxGr=k=>(UNIQ[k]&&UNIQ[k].gr)||'L';
function dexSt(){if(!S.dex||typeof S.dex!=='object'){S.dex={g:{},nw:[]};const d=S.dex.g,day=S.day||1;
  for(const m of S.roster||[])if(m&&m.uq&&UNIQ[m.uq]&&d[m.uq]==null)d[m.uq]=day;
  for(const k of S.uqDead||[])if(UNIQ[k]&&d[k]==null)d[k]=day}
 if(!S.dex.g)S.dex.g={};if(!Array.isArray(S.dex.nw))S.dex.nw=[];return S.dex}
/* 새로 들어온 동료를 도감에 등록 (획득 경로가 여러 곳이라 몇 초마다 명단을 봄) */
function dexSync(){try{if(typeof S==='undefined'||!S||!Array.isArray(S.roster))return;const had=!!(S.dex&&S.dex.g),d=dexSt();let ch=!had;
 for(const m of S.roster)if(m&&m.uq&&UNIQ[m.uq]&&d.g[m.uq]==null){d.g[m.uq]=S.day||1;if(had&&!d.nw.includes(m.uq))d.nw.push(m.uq);ch=true}
 if(ch&&had)save()}catch(e){}}
setInterval(dexSync,3000);
const dxGot=k=>{const d=S.dex&&S.dex.g;return!!(d&&d[k]!=null)};
const dxM=k=>(S.roster||[]).find(m=>m&&m.uq===k);
/* 그림: ★4로 승급한 카일·리나·의사맨은 승급 그림 */
const dxU=k=>{const m=dxM(k);return m&&typeof uqOf==='function'?uqOf(m)||UNIQ[k]:UNIQ[k]};
const dxFull=k=>{const m=dxM(k),f=m&&typeof uqK==='function'?uqK(m):k;return`assets/u/${f}_full.png${(typeof FV!=='undefined'&&FV[f])||''}`};
const dxNo=k=>'No.'+String(dxKeys().indexOf(k)+1).padStart(3,'0');
const dxStar=k=>{const m=dxM(k),g=(m&&(m.gup||m.gr))||dxGr(k);return{g,n:{C:1,N:2,R:3,E:4,L:5}[g]||3}};
function dxList(){const K=dxKeys();return /^[LER]$/.test(DX.tab)?K.filter(k=>dxGr(k)===DX.tab):K}
function dxCard(k){const got=dxGot(k),u=dxU(k)||{},s=dxStar(k),nw=got&&S.dex.nw.includes(k);
 return`<li><button class="dxc g${got?s.g:''} ${got?'got':'lock'}" data-act="dxsee" data-v="${k}" aria-label="${got?esc(u.name):'아직 만나지 못한 동료'} ${dxNo(k)}"><span class="dxno">${dxNo(k)}</span><i class="dxgem"></i>${got?`<span class="dxst">${'★'.repeat(s.n)}</span>`:''}<img class="dxsp" src="${u.img}" alt="" loading="lazy"><span class="dxnm">${got?esc(u.name):'???'}</span>${nw?'<em class="dxnew">NEW</em>':''}</button></li>`}
function dxView(k){const got=dxGot(k),u=dxU(k)||{},s=dxStar(k),j=(typeof JOBS!=='undefined'&&JOBS[u.job])||{},day=got?S.dex.g[k]:null;
 const fr=`<div class="dxfr"><img class="dxbg" src="assets/ui/dex/frame_bg.webp?v=1" alt=""><img class="dxful ${got?'':'sil'}" src="${dxFull(k)}" alt="" onerror="this.onerror=null;this.src='${u.img}';this.classList.add('px')"><img class="dxfrm" src="assets/ui/dex/frame.png?v=1" alt=""></div>`;
 const nav=`<div class="dxbt"><button class="dxar" data-act="dxnav" data-v="-1" aria-label="이전 동료"></button><button data-act="dxsee" data-v="">목록으로</button><button class="dxar nx" data-act="dxnav" data-v="1" aria-label="다음 동료"></button></div>`;
 if(!got)return`<div class="dxv">${fr}<div class="dxtx"><small>${dxNo(k)}</small><h3>???</h3><p class="dxd">아직 만나지 못한 동료예요.</p><p class="dxh"><b>만나는 곳</b>${esc(dxHint(k))}</p>${nav}</div></div>`;
 const up=dxM(k)&&typeof uq4==='function'&&uq4(dxM(k));
 return`<div class="dxv">${fr}<div class="dxtx"><small>${dxNo(k)} · <span class="dxs g${s.g}">${'★'.repeat(s.n)}</span>${day!=null?` · ${day}일차 합류`:''}</small><h3>${esc(u.name)}</h3>${u.title&&u.title!==j.n?`<p class="dxti">${esc(u.title)}</p>`:''}<ul>${j.n?`<li>${esc(j.n)}</li>`:''}${j.role?`<li>${esc(j.role)}</li>`:''}${up?'<li class="up">★4 승급</li>':''}</ul><p class="dxd">${esc(DXD[k]||u.title||'')}</p><div class="dxrw">${u.line?`<div class="dxq"><span>${esc(u.line)}</span></div>`:''}${nav}${dxUb(k)}</div></div></div>`}
/* 상세 오른쪽 아래 궁극기 아이콘 → 누르면 어떤 스킬인지 보여 줌 (2026-12-25 사용자). 내보낸 동료는 기본 직업의 궁극기 */
const dxUlt=k=>{const u=UNIQ[k]||{};let q='';try{q=ultOf(dxM(k)||{uq:k,job:u.job,base:u.base,gr:u.gr,tr:0})}catch(e){}return SK[q]?q:''};
/* 아이콘 그림이 아직 없는 궁극기는 전투 화면처럼 얼굴로 */
const dxUi=(k,q)=>{const n='sk_'+(q==='starharp2'?'starharp':q);return ICI[n]!=null?II(n,'big'):`<img src="${(dxU(k)||{}).face||UNIQ[k].img}" alt="">`};
const dxUb=k=>{const q=dxUlt(k);return q?`<button class="dxult" data-act="dxult" data-v="${k}" aria-label="궁극기 ${esc(SK[q].n)} 설명 보기">${dxUi(k,q)}<span>궁극기</span></button>`:''};
function dxUClose(){const o=$('#dxov .dxup');if(o)o.remove();return!!o}
function dxUOpen(k){const o=$('#dxov'),q=dxUlt(k);if(!o||!q)return;dxUClose();const s=SK[q],m=dxM(k),d=document.createElement('div');d.className='dxup';
 d.innerHTML=`<div class="dxuc" role="dialog" aria-label="궁극기 설명"><div class="dxuh">${dxUi(k,q)}<div><small>${esc((dxU(k)||{}).name||'')}의 궁극기${m?` · Lv.${skLv(m,q)}`:''}</small><h4>${esc(s.n)}</h4></div></div><p>${esc(s.d)}</p><button data-act="dxuclose">닫기</button></div>`;
 d.onclick=e=>{if(e.target===d){e.stopPropagation();dxUClose()}};o.querySelector('.frst').appendChild(d);try{SFX.play('open')}catch(e){}}
/* 수집 보상 (2026-12-25 사용자 「10/30/50/70에 도감 보상」): 수집률 % 달성마다 한 번씩. [%, 골드, 노예소환권] — 내용은 임시, 이 표만 고치면 됨.
   받은 기록 S.dex.rw=[받은 %]. 받는 순간 바로 저장해서 두 번 못 받음 */
const DXRW=[[10,500,1],[30,1000,3],[50,2000,5],[70,5000,10]];
const dxCnt=()=>{const K=dxKeys();return[K.filter(dxGot).length,K.length]};
const dxNeed=p=>Math.ceil(dxKeys().length*p/100);
const dxRwGot=p=>!!(S.dex&&Array.isArray(S.dex.rw)&&S.dex.rw.includes(p));
const dxRwCan=p=>!dxRwGot(p)&&dxCnt()[0]>=dxNeed(p);
const dxRwN=()=>DXRW.filter(r=>dxRwCan(r[0])).length;
function dxClaim(v){const r=DXRW.find(x=>x[0]===+v);if(!r||!dxRwCan(r[0]))return;const d=dexSt();if(!Array.isArray(d.rw))d.rw=[];d.rw.push(r[0]);S.gold=(S.gold||0)+r[1];S.tix=(S.tix||0)+r[2];save();try{hud()}catch(e){}
 try{SFX.play('coin')}catch(e){}dxDraw();dxRwOpen(1)}
function dxRwOpen(q){const o=$('#dxov');if(!o)return;dxUClose();const g=dxCnt()[0],d=document.createElement('div');d.className='dxup';
 d.innerHTML=`<div class="dxuc dxrc" role="dialog" aria-label="도감 보상"><h4>도감 보상</h4><ul>${DXRW.map(([p,G,T])=>{const n=dxNeed(p),ok=dxRwGot(p),can=dxRwCan(p);return`<li class="${ok?'done':can?'can':''}"><b>${p}%<small>${Math.min(g,n)} / ${n}명</small></b><span><i><img src="assets/casino/coins.webp?v=1" alt="골드">${G.toLocaleString()}</i><i><img src="assets/ui/ticket.png?v=1" alt="노예소환권">×${T}</i></span>${ok?'<em>받음 ✓</em>':can?`<button data-act="dxclaim" data-v="${p}">받기</button>`:'<em>미달성</em>'}</li>`}).join('')}</ul><button data-act="dxuclose">닫기</button></div>`;
 d.onclick=e=>{if(e.target===d){e.stopPropagation();dxUClose()}};o.querySelector('.frst').appendChild(d);if(!q)try{SFX.play('open')}catch(e){}}
function dxDraw(){dxUClose();const b=$('#dxbody');if(!b)return;const K=dxKeys(),tot=K.length,got=K.filter(dxGot).length,p=tot?got/tot:0;
 const C={all:K,L:K.filter(k=>dxGr(k)==='L'),E:K.filter(k=>dxGr(k)==='E'),R:K.filter(k=>dxGr(k)==='R')};
 document.querySelectorAll('#dxov .frtabs button').forEach(x=>{const t=x.dataset.v,A=C[t]||K;x.setAttribute('aria-selected',t===DX.tab);x.firstElementChild.textContent=`${{all:'전체',L:'★5',E:'★4',R:'★3'}[t]} ${A.filter(dxGot).length}/${A.length}`});
 $('#dxbar').innerHTML=`<span><b>모은 동료 ${got} / ${tot}</b><small>${got>=tot?'모든 동료를 만났어요!':'못 만난 동료는 검은 실루엣으로 보여요'}</small></span><span class="dxgr"><span class="dxg" style="--p:${p}" role="img" aria-label="수집률 ${Math.floor(p*100)}%"><i></i><em>${Math.floor(p*100)}%</em>${DXRW.map(r=>`<u class="${dxRwGot(r[0])?'done':dxRwCan(r[0])?'can':''}" style="--m:${r[0]/100}"></u>`).join('')}</span><button class="dxrb" data-act="dxrw">보상${dxRwN()?`<i>${dxRwN()}</i>`:''}</button></span>`;
 b.innerHTML=DX.id?dxView(DX.id):`<ul class="dxl">${dxList().map(dxCard).join('')}</ul>`;b.scrollTop=DX.id?0:DX.y}
function closeDex(){const o=$('#dxov');if(!o)return;o.remove();try{SFX.play('close')}catch(e){}}
function openDex(){if(typeof S==='undefined'||!S)return;dexSync();DX.id='';DX.y=0;if(!$('#modal').hidden)closeModal();
 let o=$('#dxov');if(!o){o=document.createElement('div');o.id='dxov';o.className='uiov';o.onclick=e=>{if(e.target===o)closeDex()};document.body.appendChild(o);try{SFX.play('open')}catch(e){}}
 const T=k=>`<button role="tab" data-act="dxtab" data-v="${k}"><span></span></button>`;
 o.innerHTML=`<div class="frst" role="dialog" aria-label="도감"><h2>도감</h2><button class="frx" data-act="dxclose" aria-label="닫기"></button><div class="frtabs" role="tablist">${T('all')}${T('L')}${T('E')}${T('R')}</div><div id="dxbar"></div><div id="dxbody"></div></div>`;dxDraw()}
queueMicrotask(()=>{ACT.dex=openDex;ACT.dxult=dxUOpen;ACT.dxrw=()=>dxRwOpen();ACT.dxclaim=dxClaim;ACT.dxuclose=()=>{if(dxUClose())try{SFX.play('close')}catch(e){}};ACT.dxclose=closeDex;ACT.dxtab=v=>{DX.tab=v;DX.id='';DX.y=0;try{SFX.play('ui')}catch(e){}dxDraw()};
 ACT.dxsee=v=>{const b=$('#dxbody');if(v&&b&&!DX.id)DX.y=b.scrollTop;DX.id=v||'';if(v&&S.dex){const i=S.dex.nw.indexOf(v);if(i>=0){S.dex.nw.splice(i,1);save()}}try{SFX.play('ui')}catch(e){}dxDraw()};
 ACT.dxnav=v=>{const L=dxList();if(!L.length)return;const i=L.indexOf(DX.id),n=L[((i<0?0:i)+(+v)+L.length)%L.length];ACT.dxsee(n);const b=$('#dxbody');if(b)b.scrollTop=0}});
addEventListener('keydown',e=>{if(!$('#dxov'))return;if($('#dxov .dxup')){if(e.key==='Escape'){e.stopImmediatePropagation();dxUClose()}return}if(e.key==='Escape'){e.stopImmediatePropagation();if(DX.id)ACT.dxsee('');else closeDex()}else if(DX.id&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.stopImmediatePropagation();e.preventDefault();ACT.dxnav(e.key==='ArrowLeft'?-1:1)}},true);
/* 춘식이워치 메뉴에 「도감」 (가방 다음) */
{const _w=wmenuOpen;wmenuOpen=function(){const r=_w.apply(this,arguments);const d=$('#wmenu');if(d&&!d.querySelector('[data-w="dex"]')){dexSync();const bag=d.querySelector('[data-w="bag"]'),b=document.createElement('button');b.dataset.w='dex';
  b.innerHTML=`<img class="dxwi" src="assets/ui/dex/icon.png?v=1" alt="">도감${dxRwN()?'<i>보상</i>':S.dex&&S.dex.nw.length?'<i>NEW</i>':''}`;if(bag)bag.after(b);else d.querySelector('.wm').appendChild(b);b.addEventListener('click',()=>setTimeout(openDex,0))}return r}}
