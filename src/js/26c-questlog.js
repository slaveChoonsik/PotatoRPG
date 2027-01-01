/* ===================== 퀘스트 창 (춘식이워치 → 퀘스트) =====================
   - 탭: 진행중 · 완료 · ??? (아직 시작하지 않은 퀘스트 — 제목·내용은 절대 보여 주지 않음)
   - 저장 데이터는 읽기만 해요. 새 퀘스트를 만들면 QLOG 한 줄 + QLH 힌트 한 줄 추가 (안 넣으면 창에 안 나옴)
   - 창 그림은 친구 창과 같은 assets/ui/friend, 자리는 05-friends.css + 07-questlog.css */
const QLOG=[
 {id:'ep0',no:'00',t:'신입사원 교육',ic:'assets/ep0/suit_f0.png?v=1',im:'assets/ep0/cg_contract.jpg?v=1',d:'면접을 보러 갔다가 질문 하나 없이 합격했다. 숙소는 「춘식이 수용소」, 복지는 풀리지 않는 춘식이워치. 출근길에 부딪힌 의사맨까지 얼떨결에 동료가 되었다.',r:()=>['의사맨 합류','춘식이워치']},
 {id:'ep1',no:'01',t:'500골드짜리 심부름',ic:'assets/ep1/mochi.png?v=1',im:'assets/ep1/cg_doc_mochi.jpg?v=1',d:'길드마스터 도야가 광진마트에서만 파는 초코크림찹쌀떡을 사 오라고 했다. 마트는 던전이었고, 빈손으로 돌아갈 뻔한 순간 의사맨이 챙겨 둔 찹쌀떡을 내밀었다.',r:()=>['1,000 골드','세금 납부 해금']},
 {id:'ep2',no:'02',t:'동료임.',ic:'assets/u/doctor_face.png?v=501',im:'assets/clinic/cg_flyer.jpg?v=1',d:'성공률 999%라는 탈모 치료 광고지를 주웠다. 의사맨이 실망할까 봐 혼자 먼저 확인하러 간 연세탈모의원은 역시 사기였고, 이 일은 의사맨에게 말하지 않기로 했다.',r:()=>['연세탈모의원 해금']},
 {id:'ep3',no:'03',t:'신에게 버림받은 자들',ic:'assets/mush/face0.png?v=10',im:'assets/ep3/cg_letter.jpg?v=1',d:'머쉬라는 여자가 길드 전체에 유죄를 선고하는 「정상화 경고장」을 건넸다. 300살이 넘은 마법상점 주인에게서, 신에게 버림받은 종족이 바로 대머리들이라는 이야기를 들었다.',r:()=>['동화 속 세계 해금','트럼프카드 궁전 해금']},
 {id:'ep4',no:'04',t:'파워업.',ic:'assets/g/doya_face.png?v=3',im:'assets/ep4/cg_doya_magic.jpg?v=1',d:'지하철로 2시간 30분을 달려 간 트럼프카드 궁전에서 머쉬와 다시 만나 싸웠지만, 쓰러뜨린 것은 분신이었다. 이야기를 들은 도야가 마법으로 힘을 끌어올려 주었다.',r:()=>['주인공 ★4 승급']},
 {id:'ep5',no:'05',t:'마녀의 호기심',ic:'assets/ep5/wf1.png?v=1',im:'assets/ep5/cg_throne.jpg?v=1',d:'여우신에게 들은 이야기를 전하자, 도야는 그 이야기를 함부로 꺼내면 말한 사람도 들은 사람도 저주받는다고 했다. 머쉬와 같은 스승 밑에서 배운 겨울마녀를 찾아가 싸워 이긴 끝에, 머쉬의 본명이 김순덕이고 남자이며 흥분하면 마력을 다스리지 못한다는 것을 알아냈다.',r:()=>['겨울궁전 해금','머쉬의 본명과 약점']},
 {id:'ep6',no:'06',t:'신의 사도',ic:'assets/ep6/face.png?v=1',im:'assets/ep6/cg_mush.jpg?v=1',d:'수색에 나갔던 춘식이들이 머쉬의 본거지 뒤틀린 버섯숲을 찾아냈다. 숲 가장 깊은 곳 가정집에 숨어 있던 머쉬의 본체 김순덕을 본명으로 불러 흔들어 놓고 쓰러뜨리자, 신에게 받은 힘이 사라지며 완전히 소멸했다. 도야는 신이 직접 그 힘을 회수했을 거라고 했다.',r:()=>['5,000골드','뒤틀린 버섯숲 해금']},
 {id:'SQ_001',no:'01',t:'유기몽',ic:'assets/pet/mong1_ic.png?v=1',im:'assets/pet/mong1_ic.png?v=1',fit:1,d:'의사맨이 메타몽에게 속아 밥값까지 내고 왔다. 길드마스터를 함께 찾아간 끝에, 사기꾼 메타몽은 새 가족이 되었다.',r:()=>['펫 유기몽','펫 시스템 해금']},
 {id:'SQ_002',no:'02',t:'새 완드가 가지고싶어요.',ic:'assets/sq/newwand.png?v=2',im:'assets/sq/cg_wand_new.jpg?v=1',d:'의사맨의 낡은 완드를 바꿔 주려고 광산에서 직접 광석을 캐고 대장간에서 완드를 만들었다. 의사맨은 평생 쓰겠다며 기뻐했고, 답례로 검을 건넸다.',r:()=>['★3 덩굴 대검']},
 {id:'SQ_003',no:'03',t:'어디가는대머리',ic:'assets/sq/rookie_fc.png?v=3',im:'assets/sq/rookie_big.png?v=2',fit:1,d:'첫 출근 날 지하철을 반대로 탄 신입사원이 디저트가게 던전에서 실종됐다. 최종 보스를 쓰러뜨리고 생크림 범벅이 된 신입을 길드까지 데려왔다.',r:()=>['디저트가게 해금']},
 {id:'SQ_004',no:'04',t:'종족의 비밀',ic:'assets/sq/clerk_f.png?v=1',im:'assets/sq/clerk_f.png?v=1',fit:1,d:'편의점 직원이 이 동네 대머리들에 얽힌 옛이야기를 들려주었다. 신을 거역해 저주를 받았다는 종족, 리선족의 전설이었다.',r:()=>['세계관 정보 「리선족의 전설」']},
 {id:'SQ_005',no:'05',t:'감자인간',ic:'assets/sq/dmage_fp.png?v=2',im:'assets/sq/dmage_fp.png?v=2',fit:1,d:'비밀창고의 흑마법사가 감자로 사람을 만드는 연금술을 가르쳐 주었다. 정말로 사람이 태어났지만, 체험은 유료였다.',r:Q=>[Q.mName?`동료 ${Q.mName}`:'',Q.paid>0?`체험비 -${(+Q.paid).toLocaleString()} 골드`:'']},
 {id:'SQ_006',no:'06',t:'의사면허가 가지고싶어요.',ic:'assets/u/doctor_face.png?v=501',im:'assets/u/doctor_full.png?v=2',fit:1,d:'아침부터 기다리던 의사맨이 무면허 의료행위를 하면 어떻게 되는지 물었다. 설마 면허가 없냐고 되묻자, 그대로 순간이동해 사라졌다.'},
 {id:'SQ_007',no:'07',t:'너임마번쩍',ic:'assets/sq/polish.png?v=2',im:'assets/sq/polish.png?v=2',fit:1,d:'식당에서 대머리들이 광택제를 두고 다투더니 한꺼번에 도망쳤다. 떨어뜨리고 간 광택제는 의사맨에게 500골드를 받고 넘겼다.',r:()=>['500 골드']},
 {id:'SQ_008',no:'08',t:'메타몽 마피아',ic:'assets/sq/mf/doc_f1.png?v=1',im:'assets/sq/mf/doc_f1.png?v=1',fit:1,d:'비밀창고에서 대머리로 변신한 메타몽을 찾는 마피아 게임이 열렸다. 무고한 대머리가 처형되는 사이 진짜 메타몽들은 지루해하며 나가 버렸고, 나도 집에 갔다.'},
 {id:'SQ_009',no:'09',t:'저도 강해지고싶음.',ic:'assets/sq/mf/doc_f0.png?v=1',im:'assets/u/doctor4_full.png?v=1',fit:1,d:'파워업한 모습을 부러워한 의사맨과 함께 도야를 찾아갔다. 연세탈모의원 5바퀴는 농담이었다지만 정말로 돌고 왔고, 도야는 약속대로 마법을 걸어 주었다. 반짝?번쩍이 무슨 뜻인지는 끝내 듣지 못했다.',r:()=>['의사맨 ★4 승급']},
 {id:'SQ_010',no:'10',t:'여우신의 숲',ic:'assets/sq/fox10/f_smug.png?v=1',im:'assets/sq/fox10/cg_human2.jpg?v=1',fit:1,d:'편의점 직원에게 숲속 여우신의 소문을 듣고 지하철로 30분 거리의 숲을 찾아갔다. 힘을 증명하자 여우신은 리선족이 정상화의 신에게 대머리가 되는 저주를 받았다는 옛이야기를 들려주고 스태프를 건넸다. 아직 물어볼 것이 남았는데 마을 광장으로 돌려보내졌다.',r:()=>['여우신의 숲 영구 해금','★4 여우신의 스태프']},
 {id:'SQ_011',no:'11',t:'롤렉스차고있지만 컵라면은 먹고싶어',ic:'assets/sq/rolex/f0.png?v=1',im:'assets/sq/rolex/big.png?v=1',fit:1,d:'금빛 롤렉스를 찬 정장 대머리가 컵라면이 먹고 싶다며 천 골드를 달라고 했다. 왜 시계를 팔지 않는지는 끝내 알 수 없었다.',r:Q=>Q.choice==='give'?['★4 핑크하이힐','후원금 -1,000 골드']:Q.choice?['후원하지 않음']:[]},
 {id:'SQ_012',no:'12',t:'구걸 시즌2',ic:'assets/sq/rolex/f1.png?v=1',im:'assets/sq/rolex/big.png?v=1',fit:1,d:'롤렉스 대머리가 다시 나타나 이번에는 이유도 말하지 않고 3천 골드를 달라고 했다. 몇 번을 물어도 돌아오는 대답은 「주셈.」뿐이었다.',r:Q=>Q.choice==='give'?['후원금 -3,000 골드']:Q.choice?['후원하지 않음']:[]},
 {id:'SQ_013',no:'13',t:'감자스프 먹고싶어.',ic:'assets/sq/sq1314/soup.png?v=1',im:'assets/sq/sq1314/beret.png?v=1',fit:1,d:'도야에게서 「감자스프 먹고싶어.」라는 문자가 왔다. 못 본 척하려 했지만 춘식이워치가 멋대로 퀘스트를 등록했고, 직접 만들어 가져가자 도야는 그냥 먹고 싶다고 한 거였다고 했다.',r:()=>['★4 '+SQ13HAT]},
 {id:'SQ_014',no:'14',t:'미아를 찾습니다',ic:'assets/u/tissue_face.png?v=12',im:'assets/sq/sq1314/staff.png?v=1',fit:1,d:'도야가 20년 전에 잃어버린 아들을 찾아 달라고 했다. 아들의 이름은 휴대용티슈였다. 20년 만에 만난 아들에게 도야가 건넨 말은 「오랜만이네.」가 전부였다.',r:()=>['★4 '+SQ14STAFF]},
 {id:'SQ_015',no:'15',t:'패면 안됩니다',ic:'assets/u/chunsik_face.png?v=12',im:'assets/sq/sq1314/dagger.png?v=1',fit:1,d:'식당의 대머리들이 삼도천춘식을 보자마자 비명을 질렀다. 비 오는 날 무언가를 봤다고 했지만 본인은 무엇이 문제인지 몰랐고, 대머리들이 떨어뜨리고 도망간 단검은 어제 잃어버린 것이라고 했다.',r:()=>['★4 '+SQ15DAGGER]},
 {id:'SQ_016',no:'16',t:'여동생이 있었던 것 같아',ic:'assets/u/monk_face.png?v=12',im:'assets/sq/sq16/mace.png?v=1',fit:1,d:'블화가 여동생이 있었던 것 같다며 찾아 달라고 했다. 이름도 생김새도 알려 주지 않았다. 슈슈를 데려가자 블화는 동생이 맞는 것 같다고 했지만, 끝까지 확신은 없어 보였다.',r:()=>['★4 '+SQ16MACE,'★4 '+SQ16BRUSH]},
 {id:'SQ_017',no:'17',t:'결혼선물',ic:'assets/u/ber_face.png?v=12',im:'assets/sq/sq17/sword.png?v=1',fit:1,d:'휴대용티슈와 베르는 이미 결혼한 사이였다. 휴대용티슈가 어머니 도야에게 뒤늦게 결혼을 알리자, 도야는 말없이 거대한 마법진을 펼쳤다. 마법진에서 떨어진 것은 결혼 선물인 검 한 자루였다.',r:()=>['★4 '+SQ17SW]}];
const QL={tab:'on',id:'',y:0},qlMain=q=>q.id[0]==='e';
/* ??? 탭 힌트: [먼저 끝내야 하는 퀘스트들, 힌트]. 실제 시작 조건과 같아야 하고, 이야기 내용은 적지 않아요 (서브퀘는 sqFree()라 EP.01이 끝나야 시작돼요) */
const QLH={ep0:[[],'길드에 첫발을 들이면 시작돼요'],ep1:[['ep0'],'교육을 마친 다음 날 아침을 맞이해 보세요'],ep2:[['ep1'],'며칠 지낸 뒤 중앙 광장을 걸어 보세요'],ep3:[['ep2','SQ_003'],'광장 분수대 앞의 낯선 사람에게 말을 걸어 보세요'],ep4:[['ep3'],'곧 이야기가 이어질 거예요'],ep5:[['ep4','SQ_010'],'파티장을 더 강하게 키운 뒤 길드마스터를 찾아가 보세요'],ep6:[['ep5'],'며칠 기다리며 파티장을 더 강하게 키운 뒤 길드마스터를 찾아가 보세요'],
 SQ_001:[['ep1'],'하룻밤 자고 나면 누군가 찾아올지도 몰라요'],SQ_002:[['ep1'],'며칠 뒤 수용소에서 의사맨에게 말을 걸어 보세요'],SQ_003:[['SQ_002'],'다음 날 아침을 맞이해 보세요'],SQ_004:[['ep1'],'이틀 연속으로 편의점에 들러 보세요'],SQ_005:[['ep1'],'수상한 비밀창고의 가마솥에 다가가 보세요'],SQ_006:[['ep1'],'의사맨과 던전을 세 번 완주하고, 다음 날 수용소를 나서 보세요'],SQ_007:[['ep1'],'춘식이 식당에 들러 보세요'],SQ_008:[['ep1'],'사흘 연속으로 비밀창고에 들러 보세요'],SQ_009:[['ep4','SQ_002'],'수용소 안 주인공 숙소를 둘러보세요'],SQ_010:[['SQ_009'],'편의점에 들러 보세요'],SQ_011:[['ep1'],'던전을 다섯 번 완주한 뒤 모험가 길드에 들러 보세요'],SQ_012:[['ep5'],'메인 에피소드 05를 마친 다음 날 중앙 광장에 들러 보세요'],SQ_013:[['ep5'],'메인 에피소드 05를 마치고 이틀 뒤 아침을 맞이해 보세요'],SQ_014:[[],'책속세계를 세 번 완주해 보세요'],SQ_015:[[],'어떤 전설 용병과 함께 춘식이 식당에 들러 보세요'],SQ_016:[[],'어떤 전설 용병을 길드에 들인 다음 날, 마을 광장에 가 보세요'],SQ_017:[[],'인연이 있는 전설 용병 두 명을 같은 파티에 넣어 보세요']};
function qlHint(q){const H=QLH[q.id];if(!H)return'아직 만나지 못한 이야기예요';if(H[0].some(id=>!QLOG.find(x=>x.id===id)))return'다음 이야기는 준비 중이에요'; /* 2027-01-01: 앞 이야기(EP.07 등)가 아직 없으면 갈 수 있는 것처럼 보이지 않게 */const w=H[0].map(id=>QLOG.find(x=>x.id===id)).find(x=>x&&qlSt(x)!=='done');return w?`먼저 ${qlTag(w)}${/[136780]$/.test(w.no)?'을':'를'} 마쳐 주세요`:H[1]}
/* 이 상태들은 아직 퀘스트를 만나기 전 (날짜 세는 중·발동 대기) */
const QLPRE=['LOCKED','WAITING','COUNTING','AVAILABLE','VISIT_RECORDED','UNLOCKED'];
const qlQ=q=>qlMain(q)?S[q.id]:S.sq&&S.sq[q.id];
function qlSt(q){const Q=qlQ(q);if(!Q)return'no';if(qlMain(q))return Q.done?'done':'on';return Q.st==='COMPLETED'?'done':!Q.st||QLPRE.includes(Q.st)?'no':'on'}
const qlTag=q=>qlMain(q)?`EP.${q.no}`:`SUB #${q.no}`;
const qlDay=Q=>{const d=Q.doneDay!=null?Q.doneDay:Q.endDay;return d==null?'':`${d}일차 완료`};
function qlCard(q,st){const Q=qlQ(q)||{},hid=st==='no'||st==='on'&&Q.wait; // 다음 날 시작을 기다리는 에피소드는 제목을 아직 가려요
 const sub=st==='no'?qlHint(q):st==='done'?qlDay(Q)||'완료':!qlMain(q)&&mainOn()?'메인 퀘스트가 끝나면 이어져요':Q.wait?'하룻밤 자고 나면 이야기가 시작돼요':Q.obj||'이야기가 진행되고 있어요';
 return`<li class="frc qlc ${st==='on'?'on':''} ${st==='no'?'no':''}"><span class="frfa">${hid?'<b class="qlq">?</b>':`<img src="${q.ic}" alt="">`}</span><div class="frtx"><p><small>${qlTag(q)}</small><b>${hid?'???':esc(q.t)}</b></p><span>${esc(sub)}</span></div>${st==='done'?`<span class="frbt"><button data-act="qlsee" data-v="${q.id}" aria-label="${esc(q.t)} 다시 보기">보기</button></span>`:''}</li>`}
function qlView(q){const Q=qlQ(q)||{},r=(q.r?q.r(Q):[]).filter(Boolean);
 return`<div class="qlv"><div class="qlim ${q.fit?'fit':''}"><img src="${q.im}" alt=""></div><div class="qltx"><small>${qlTag(q)}${qlDay(Q)?' · '+qlDay(Q):''}</small><h3>${esc(q.t)}</h3><p>${esc(q.d)}</p>${r.length?`<ul>${r.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}<button data-act="qlsee" data-v="">목록으로</button></div></div>`}
/* 2026-12-31 점검: 퀘스트가 파일마다 따로 붙어서 #27이 #36 뒤, #47이 #41 앞, #63이 #62 앞에 나왔음 → 메인 먼저, 그다음 번호 순 */
const qlOrd=()=>QLOG.slice().sort((a,b)=>((a.id[0]==='e'?0:1)-(b.id[0]==='e'?0:1))||((parseInt(a.no,10)||0)-(parseInt(b.no,10)||0)));
function qlDraw(){const b=$('#qlbody');if(!b)return;const G={on:[],done:[],no:[]};for(const q of qlOrd())G[qlSt(q)].push(q);const L=G[QL.tab],v=QL.tab==='done'&&L.find(q=>q.id===QL.id);
 document.querySelectorAll('#qlov .frtabs button').forEach(x=>{const k=x.dataset.v;x.setAttribute('aria-selected',k===QL.tab);x.firstElementChild.textContent=`${{on:'진행중',done:'완료',no:'???'}[k]} ${G[k].length}`});
 const ob=epObjT();$('#qlbar').innerHTML=QL.tab==='on'?`<span><b>${ob?'지금 할 일':'지금은 따로 할 일이 없어요'}</b><small>${ob?esc(ob.replace(/^\[서브\] /,'')):'마을을 돌아다니면 새로운 이야기를 만날 수 있어요'}</small></span>`
  :QL.tab==='done'?`<span><b>완료한 퀘스트 ${L.length} / ${QLOG.length}</b><small>지나온 이야기를 다시 볼 수 있어요</small></span>`:`<span><b>아직 만나지 못한 퀘스트 ${L.length}개</b><small>${!L.length?'모든 이야기를 만났어요':mainOn()?'메인 퀘스트 중에는 서브 퀘스트가 시작되지 않아요':'힌트를 따라 새로운 이야기를 찾아보세요'}</small></span>`;
 const sec=(t,A)=>A.length?`<h3 class="qlh">${t}</h3><ul class="frl">${A.map(q=>qlCard(q,QL.tab)).join('')}</ul>`:'';
 b.innerHTML=v?qlView(v):L.length?sec('메인 퀘스트',L.filter(qlMain))+sec('서브 퀘스트',L.filter(q=>!qlMain(q))):`<div class="fremp"><p>${{on:'진행 중인 퀘스트가 없어요.',done:'아직 완료한 퀘스트가 없어요.',no:'모든 퀘스트를 만났어요!'}[QL.tab]}</p></div>`;
 b.scrollTop=v?0:QL.y;qlFit()}
/* 칸보다 긴 글자는 잘리지 않게 줄여요 (두 줄까지는 그대로) */
function qlFit(){const st=$('#qlov .frst');if(!st)return;const W=st.clientWidth;st.querySelectorAll('.frtx,#qlbar>span').forEach(b=>{const E=[...b.querySelectorAll('b,small,span')];E.forEach(e=>e.style.fontSize='');for(let i=0;i<10&&(b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1);i++)E.forEach(e=>e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*.94/W*100+'cqw')})}
addEventListener('resize',()=>{if($('#qlov'))qlFit()});
function closeQlog(){const o=$('#qlov');if(!o)return;o.remove();try{SFX.play('close')}catch(e){}}
function openQlog(tab){QL.tab=tab||(QLOG.some(q=>qlSt(q)==='on')||epObjT()?'on':'done');QL.id='';QL.y=0;if(!$('#modal').hidden)closeModal();
 let o=$('#qlov');if(!o){o=document.createElement('div');o.id='qlov';o.className='uiov';o.onclick=e=>{if(e.target===o)closeQlog()};document.body.appendChild(o);try{SFX.play('open')}catch(e){}}
 const T=k=>`<button role="tab" data-act="qltab" data-v="${k}"><span></span></button>`;
 o.innerHTML=`<div class="frst" role="dialog" aria-label="퀘스트"><h2>퀘스트</h2><button class="frx" data-act="qlclose" aria-label="닫기"></button><div class="frtabs" role="tablist">${T('on')}${T('done')}${T('no')}</div><div id="qlbar"></div><div id="qlbody"></div></div>`;qlDraw()}
queueMicrotask(()=>{ACT.qlog=()=>openQlog();ACT.qlclose=closeQlog;ACT.qltab=v=>{QL.tab=v;QL.id='';QL.y=0;try{SFX.play('ui')}catch(e){}qlDraw()};
 ACT.qlsee=v=>{if(v)QL.y=$('#qlbody').scrollTop;QL.id=v||'';try{SFX.play('ui')}catch(e){}qlDraw()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#qlov')){e.stopImmediatePropagation();if(QL.id)ACT.qlsee('');else closeQlog()}},true);
