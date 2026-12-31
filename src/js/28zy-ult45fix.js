/* ===== 2026-12-31 ★4·★5 궁극기 점검 반영 (사용자 「4,5성도 위에랑 똑같이」) =====
   - 부채킹(dancer) 원이 화면 밖으로 나가던 크기 8.3칸→5.9칸
   - 슈슈 원·명중은 사용자가 새로 뽑은 그림으로 교체(아래)
   - 칸 끝에서 잘려 직선으로 끊기던 장면 가장자리 흐림(tools/edgefade.py) → 주소 ?v 올림
   - 최신부(wbride) 원이 왼쪽으로 9% 쏠린 것은 18-fx.js CXO로 보정
   - ★4 6명(바나나·라면·신부·광대·빙결·A20)의 제네시스 소리 → 다른 소리 (각 파일에서 직접) */
{const ga=(k,n)=>{const im=new Image();im.src=n;GA_[k]=im};
 /* 2026-12-31 슈슈 새 그림(사용자가 새로 뽑음): 6장면 512칸. 원 shushu6.webp, 명중 shushu6_hit.webp(흰 체크무늬 바탕 → tools/unwhite.py 누끼) */
 ga('assets/fx/circ/shushu.png?v=5','assets/fx/circ/shushu6.webp?v=1');
 ga('assets/fx/circ/shushu_hit.png?v=2','assets/fx/circ/shushu6_hit.webp?v=1');
 CIRC.shushu=[512,512,6,.684,1.1];CGY.shushu=.684;   /* 바닥 원 가운데(칸 높이 68%)를 발밑에, 원 폭 약 3칸 */
 HITFX.shushu=[512,512,6,.74,1.1,'fox',1800,140];HGY.shushu=.74;   /* 6장면 × 0.14초 = 예전 길이 0.84초 */
 ['parade','angel4','shark','banana','ramen','ai','uniform','rapper','fight','wbride','pierrot','icemage','sonnet','gym','hanbok','reflect','windsw','a20','chunsik'].forEach(k=>ga(`assets/fx/circ/${k}.png?v=5`,`assets/fx/circ/${k}.png?v=6`));
 ['detect','rapper','cyber','wbride','pierrot','sonnet','windsw','a20'].forEach(k=>ga(`assets/fx/circ/${k}_hit.png?v=2`,`assets/fx/circ/${k}_hit.png?v=3`));
 if(CIRC.dancer)CIRC.dancer[4]=.85}
