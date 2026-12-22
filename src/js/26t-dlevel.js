/* ===================== 던전 레벨 디자인 (2026-12-22 사용자: "너무 약해", "열리는 순서대로 디자인해줘") =====================
   - 테마 던전(D.th) 적의 체력·공격·방어에 던전마다 배율을 곱해요. 몹 종류 사이의 차이와 층이 오를수록 세지는 흐름은 그대로 둬요.
   - 열리는 순서 (그 시점 예상 파티 · tools/dlevel/ 계산 기준 · 광진마트·견습 숲길·지하 미궁은 그대로):
       연세탈모의원(EP.02 · Lv12) → 디저트카페(#03 · Lv15) → 책속세계(EP.03 · Lv20) → 궁성마녀의 성(EP.03 끝 · Lv25)
       → 미르스타디움(#25 · Lv28) → 여우신의 숲(#10 · Lv33) → 얼음 궁전(EP.05 · Lv40) → 뒤틀린 버섯숲(EP.06 · Lv40 좋은 장비)
       → 건대부고(해금 시점 미정 · EP.06 뒤로 가정)
   - 기준: 그 시점 파티로 1층 일반 몹 = 딜러 평타 약 2.5~3.6대, 한 대에 후열 체력 5~8.5% / 보스 = 파티 평타 35~80대, 한 대에 후열 13~18%
   - s: 층 배율 기울기 (층 수와 상관없이 마지막 층 배율이 1층의 약 1.35배, 방어는 그 절반만 오름) · h·a·d 일반 몹 · bh·ba·bd 보스 · mh·ma·md 중간 보스
   - 경험치·골드·재료는 그대로 (fmul 그대로 씀) */
const DLV={
 clinic:{s:0.35,h:1.55,a:2.33,d:7.65,bh:1.69,ba:2.11,bd:2.33},
 cafe:{s:0.28,h:1.92,a:3.09,d:8.75,bh:3.04,ba:2.63,bd:2.62},
 book:{s:0.28,h:2.47,a:4.03,d:15.2,bh:4.96,ba:3.83,bd:4.55},
 castle:{s:0.28,h:2.63,a:4.45,d:17.4,bh:5.37,ba:4.45,bd:5.21,mh:4.85,ma:5.2,md:4.71},
 mir:{s:0.5,h:2.38,a:4.05,d:9.55,bh:3.96,ba:3.59,bd:4.55},
 fox:{s:0.35,h:3.1,a:5.79,d:22,bh:4.29,ba:3.84,bd:5.15,mh:6.17,ma:5.44,md:6.64},
 ice:{s:0.28,h:4.17,a:5.99,d:12.58,bh:6.93,ba:6.1,bd:6.69},
 mushw:{s:0.2,h:4.26,a:7.64,d:27.13,bh:6.5,ba:5.53,bd:6.98},
 school:{s:0.21,h:5.5,a:7.11,d:17.32,bh:10.08,ba:7.79,bd:8.88}};
function dlvFl(f){const t=D&&D.th&&DLV[D.th];return t?1+(fmul(f)-1)*t.s:fmul(f)}
{const _m=mkFoe0;mkFoe0=function(t,x,y,boss){const e=_m.apply(this,arguments);try{const T=D&&D.th&&DLV[D.th],d=EN[t];if(!T||!d)return e;
 const dt=DT(),mid=d.boss&&dt&&dt.mid&&D.floor===dt.mid&&T.mh,k=d.boss?(mid?[T.mh,T.ma,T.md]:[T.bh,T.ba,T.bd]):[T.h,T.a,T.d],fa=dlvFl(D.floor),n=fa/fmul(D.floor),nd=(1+(fa-1)*.5)/fmul(D.floor);
 e.maxhp=e.hp=Math.max(1,Math.round(e.maxhp*n*k[0]));e.atk=Math.max(1,Math.round(e.atk*n*k[1]));e.def=Math.max(0,Math.round(e.def*nd*k[2]))}catch(_){}return e}}
