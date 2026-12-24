/* ===================== 맵 잠금: 퀘스트로 열기 전엔 막기 =====================
   - S.mapLk=1 인 세이브만 해당 (이 패치 뒤 newGame으로 새로 시작한 게임). 그 전부터 있던 세이브는 지금처럼 다 열려 있음 → 이미 가던 곳을 잃는 사람이 없게
   - 튜토리얼(EP.0) 중 마을 건물 잠금은 20-ep0.js의 TUTLK (모든 세이브, 교육 끝나면 풀림)
   - 이미 다녀온 기록(완주 횟수 등)이 있으면 늘 열림
   - 잠긴 곳 안내에는 아직 시작 안 한 퀘스트의 제목을 쓰지 않음(퀘스트 창 ??? 규칙): 번호만
   - 다른 퀘스트가 원래 잠그던 곳(디저트카페·연세탈모의원·동화 속 세계·트럼프카드 궁전·여우신의 숲)은 각 퀘스트 파일 그대로 */
const MAPLK={
 alchemy:{n:'마법·잡화점',q:'메인 퀘스트 EP.03',ok:()=>!!(S.ep3&&(S.ep3.done||+S.ep3.st>=12))},
 /* 광진마트는 신입사원 교육(EP.0) 9단계 「지하철 · 던전 입구」부터 열림 (사용자 요청 2026-12-19: 첫 출근 던전) */
 mart:{n:'광진마트',q:'신입사원 교육',ok:()=>!!(S.martClear||S.ep0&&(S.ep0.done||(S.ep0.tut||0)>=9)||S.ep1&&(S.ep1.done||+S.ep1.st>=11))},
 mine:{n:'탄광',q:'서브퀘스트 #02',ok:()=>{const Q=S.sq&&S.sq.SQ_002;return !!(Q&&['TRAVEL_MINE','MINING','RETURN_TOWN','SMELT','CRAFT_WAND','GIVE_WAND','COMPLETE','COMPLETED'].includes(Q.st))}}};
function mapLk(k){if(typeof S==='undefined'||!S||!S.mapLk)return null;const m=MAPLK[k];try{return m&&!m.ok()?m:null}catch(e){return null}}
const mapLkMsg=m=>`🔒 ${m.n}은(는) 아직 열리지 않았어요 · ${m.q} 진행 중에 열려요`;
{const f=t2Open;t2Open=o=>{if(o&&!CUT.on&&T2.pan==='plaza'){const m=mapLk(o.id);if(m)return void toast(mapLkMsg(m))}return f(o)}}
{const _dl=dselList;dselList=()=>{const L=_dl();for(const [a,k] of [['mart','mart'],['tomine','mine']]){const c=L.find(x=>x.a===a),m=mapLk(k);if(c&&m)Object.assign(c,{n:'🔒 '+m.n,d:`아직 갈 수 없는 곳이에요. ${m.q} 진행 중에 열려요.`,b:'잠김',a:k+'lock',hl:0,drops:0})}
 {const c=L.find(x=>x.a==='mart');if(c&&S.ep0&&!S.ep0.done&&S.ep0.tut===9)c.hl=1}/* 교육 9단계: 첫 출근은 광진마트 */return L}}
queueMicrotask(()=>{for(const [a,k] of [['mart','mart'],['tomine','mine']]){ACT[k+'lock']=()=>toast(mapLkMsg(MAPLK[k]));const _o=ACT[a];if(!_o)continue;ACT[a]=(...v)=>{if(mapLk(k))return ACT[k+'lock']();return _o(...v)}}});
