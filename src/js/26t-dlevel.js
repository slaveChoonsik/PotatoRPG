/* ===================== 던전 레벨 디자인 (2026-12-22 사용자: "너무 약해", "열리는 순서대로 디자인해줘") =====================
   - 테마 던전(D.th) 적의 체력·공격·방어에 던전마다 배율을 곱해요. 몹 종류 사이의 차이와 층이 오를수록 세지는 흐름은 그대로 둬요.
   - 열리는 순서 (그 시점 예상 파티 · tools/dlevel/ 계산 기준 · 광진마트·견습 숲길·지하 미궁은 그대로):
       연세탈모의원(EP.02 · Lv12) → 디저트카페(#03 · Lv15) → 책속세계(EP.03 · Lv20) → 궁성마녀의 성(EP.03 끝 · Lv25)
       → 미르스타디움(#25 · Lv28) → 여우신의 숲(#10 · Lv33) → 얼음 궁전(EP.05 · Lv40) → 뒤틀린 버섯숲(EP.06 · Lv50 좋은 장비)
       → 건대부고(해금 시점 미정 · EP.06 뒤로 가정 · Lv55 좋은 장비)
   - 기준(평타 계산 뒤 테스트 서버 실전으로 보정): 1층 일반 몹 = 딜러 평타 약 3~4.5대, 한 대에 후열 체력 8~13% / 보스 = 파티 평타 50~140대, 한 대에 후열 18~25%
     (궁극기가 피해의 절반 가까이를 내서 평타 기준만으로는 보스가 28턴에 쓰러짐 → 보스 체력 ×1.8·공격 ×1.3, 일반 몹 체력 ×1.3·공격 ×1.35.
      책속세계 Lv20 파티 실전: 기사가 도발로 다 받아 파티 최저 체력 70% → 보스 공격 ×1.25 더, 중간 보스 ×1.15 더)
   - s: 층 배율 기울기 (층 수와 상관없이 마지막 층 배율이 1층의 약 1.35배, 방어는 그 절반만 오름) · h·a·d 일반 몹 · bh·ba·bd 보스 · mh·ma·md 중간 보스
   - 만렙 100(2026-12-22 사용자). x: 처치 경험치 배율 — Lv40 넘어서 가는 얼음 궁전 ×2.5·버섯숲·건대부고 ×3 (Lv40→50은 얼음 궁전 약 7판).
     그 앞 던전은 경험치 그대로(일찍 레벨이 너무 오르지 않게). 골드·재료는 그대로 (fmul 그대로 씀) */
const DLV={
 clinic:{s:0.35,h:2.02,a:3.15,d:7.65,bh:2.37,ba:3.43,bd:2.33},
 cafe:{s:0.28,h:2.5,a:4.17,d:8.75,bh:7.38,ba:6.63,bd:2.62},  // 보스 QA(12-22): 슈가가 Lv15 파티에 체력 75~81% 남기고 21~26턴 → 체력 ×1.35·공격 ×1.55
 book:{s:0.28,h:3.21,a:5.44,d:15.2,bh:8.93,ba:6.23,bd:4.55},
 castle:{s:0.28,h:3.42,a:6.01,d:17.4,bh:9.67,ba:7.24,bd:5.21,mh:8.73,ma:7.77,md:4.71},
 mir:{s:0.5,h:3.09,a:5.47,d:9.55,bh:7.13,ba:5.84,bd:4.55},
 fox:{s:0.35,h:4.03,a:7.82,d:22,bh:7.72,ba:6.24,bd:5.15,mh:11.11,ma:8.13,md:6.64},
 ice:{s:0.28,h:5.42,a:8.09,d:12.58,bh:12.47,ba:9.91,bd:6.69,x:2.5},
 mushw:{s:0.2,h:6.07,a:10.69,d:29.72,bh:13.24,ba:9.37,bd:7.65,x:3},
 school:{s:0.21,h:8.06,a:10.37,d:19.18,bh:19.85,ba:13.34,bd:9.83,x:3}};
/* 2026-12-24 사용자: "난이도가 전체적으로 높아, 초반 던전은 비교적 쉽게 클리어할 수 있게" → 위 표에 낮춤 배율을 곱해요.
   [h,a,d, bh,ba,bd] = 일반 몹 체력·공격·방어, 보스(중간 보스 포함) 체력·공격·방어. 초반일수록 많이 낮춤.
   목표(★3·초반 장비(low) 기준 파티, tools/dlevel/verify.js): 초반(의원·카페·책·궁성) 1층 몹 평타 2~3대·한 대에 후열 5~8%, 보스 40~60대·후열 14~17%
   / 중반(미르·여우·얼음) 1층 3~4대·후열 9~12%, 보스 70~100대·후열 19~24% / 후반(버섯숲·건대부고)은 조금만 낮춤 */
const DEASE={
 clinic:[.7,.6,.7, .75,.62,.8], cafe:[.68,.6,.7, .36,.4,.8], book:[.5,.48,.6, .3,.45,.7], castle:[.52,.48,.6, .34,.45,.7],
 mir:[.55,.55,.7, .4,.5,.8], fox:[.58,.58,.7, .42,.52,.8], ice:[.65,.63,.8, .52,.58,.85], mushw:[.72,.75,.85, .6,.72,.9], school:[.72,.75,.85, .6,.72,.9]};
for(const k in DEASE){const T=DLV[k],E=DEASE[k];if(!T)continue;T.h*=E[0];T.a*=E[1];T.d*=E[2];T.bh*=E[3];T.ba*=E[4];T.bd*=E[5];if(T.mh){T.mh*=E[3];T.ma*=E[4];T.md*=E[5]}}
/* 2026-12-25 사용자 「트럼프성 5층 난이도가 너무 높아」: 5층은 몹 풀이 가장 센 놈들(나이트·룩·마법서·유령·스페이드)에 수도 10마리라 4층에서 급하게 뛰었음
   → 몹 수 10→7(09 DTH.castle.n0) + 5층 일반 몹 체력·공격 ×0.8 
   + 같은 날 「5층부터 잡몹이 너무 강해」: 6층 보스 방 일반 몹도 한 마리 체력이 4층의 1.5배라 체력·공격 ×0.7 (보스 듀오는 그대로) */
const DFLE={castle:{5:[.8,.8],6:[.7,.7]}};
{const _m=mkFoe0;mkFoe0=function(t,x,y,boss){const e=_m.apply(this,arguments);try{const k=D&&D.th&&DFLE[D.th]&&DFLE[D.th][D.floor],d=EN[t];if(k&&d&&!d.boss&&!((DT()&&DT().duo)||[]).includes(t)){e.maxhp=e.hp=Math.max(1,Math.round(e.maxhp*k[0]));e.atk=Math.max(1,Math.round(e.atk*k[1]))}}catch(_){}return e}}
function dlvXp(){const t=typeof D!=='undefined'&&D&&D.th&&DLV[D.th];return t&&t.x||1}
function dlvFl(f){const t=D&&D.th&&DLV[D.th];return t?1+(fmul(f)-1)*t.s:fmul(f)}
{const _m=mkFoe0;mkFoe0=function(t,x,y,boss){const e=_m.apply(this,arguments);try{const T=D&&D.th&&DLV[D.th],d=EN[t];if(!T||!d)return e;
 const dt=DT(),mid=d.boss&&dt&&dt.mid&&D.floor===dt.mid&&T.mh,k=d.boss?(mid?[T.mh,T.ma,T.md]:[T.bh,T.ba,T.bd]):[T.h,T.a,T.d],fa=dlvFl(D.floor),n=fa/fmul(D.floor),nd=(1+(fa-1)*.5)/fmul(D.floor);
 e.maxhp=e.hp=Math.max(1,Math.round(e.maxhp*n*k[0]));e.atk=Math.max(1,Math.round(e.atk*n*k[1]));e.def=Math.max(0,Math.round(e.def*nd*k[2]))}catch(_){}return e}}
/* 초반 던전 (2026-12-22 사용자 "초반 던전 난이도라던가 다시 체크해줘"): 테마가 없는 광진마트·지하 미궁.
   테스트 서버 실전: 마트 1층 Lv2(무기만) 2명 체력 97% 유지, 문어 Lv4 2명 14턴·최저 체력 88% → 거의 안 아픔(방어에 막혀 1~2 피해).
   mart f: 층별 [체력, 공격] 배율(1층은 튜토리얼 첫 전투라 덜 올림), b: 문어 [체력, 공격] · cave: 지하 미궁 [체력, 공격] */
/* 2026-12-24 사용자 "전체적으로 높아": 첫 던전이라 크게 낮춤 (옛 값 f [[1.15,1.5],[1.3,1.9],[1.4,2]] · b [2.2,2.2]) */
const DLV0={mart:{f:[[1,1.1],[1.1,1.35],[1.2,1.5]],b:[1.5,1.5]},cave:null};
{const _m=mkFoe0;mkFoe0=function(t,x,y,boss){const e=_m.apply(this,arguments);try{if(!D||D.th||D.cafe||D.novice||D.raid||D.ep4||D.octoRaid)return e;const d=EN[t];if(!d)return e;
 let k=null;if(D.mart){const T=DLV0.mart;k=d.boss?T.b:T.f[Math.max(0,Math.min(T.f.length,D.floor|0)-1)]}else if(DLV0.cave)k=d.boss&&DLV0.cave.b?DLV0.cave.b:DLV0.cave.f;
 if(!k)return e;e.maxhp=e.hp=Math.max(1,Math.round(e.maxhp*k[0]));e.atk=Math.max(1,Math.round(e.atk*k[1]))}catch(_){}return e}}
