/* ===== 던전 선택 목록 정리 (2026-12-24 QA 사용자 선택: 「던전 선택·마을 화면 다듬기」) =====
   - 순서: 열리는 순서대로 (탄광·광진마트 → 의원 → 카페 → 책 → 궁성 → 미르 → 여우 → 얼음 → 버섯숲 → 건대부고 → 그 뒤 새 던전 → 지하 미궁)
     DSORD에 없는 새 던전은 원래 순서를 지키며 지하 미궁 바로 앞에 붙는다. 새 던전을 만들면 DSORD에 키 한 줄 추가.
   - 잠긴 던전 표기 통일: 이름 「🔒 ???」 + 표지 어둡게. 설명 글(어디서 열리는지 힌트)은 각 던전 것을 그대로 둔다.
     탄광·광진마트는 마을에서 이미 보이는 장소라 이름을 그대로 둔다(어느 퀘스트에서 열리는지 적혀 있음). */
const DSORD=['mine','mart','clinic','cafe','book','castle','mir','fox','ice','mushw','school','cau','sev'],DSNAMED=['mine','mart'];
const dsKey=a=>{a=String(a||'').replace(/lock$/,'');return a==='tomine'?'mine':a==='clin'?'clinic':a};
{const _dl=dselList;dselList=function(){const L=_dl.apply(this,arguments);try{
 for(const o of L){const k=dsKey(o.a);if(/lock$/.test(o.a||'')&&!DSNAMED.includes(k)){o.n='🔒 ???';o.dark=1;o.lk=1;o.hl=0}}
 const rk=o=>{const k=dsKey(o.a);if(k==='cave')return 1e4;const i=DSORD.indexOf(k);return i<0?5e3:i};
 return L.map((o,i)=>[o,i]).sort((p,q)=>rk(p[0])-rk(q[0])||p[1]-q[1]).map(p=>p[0])}catch(e){return L}}}
