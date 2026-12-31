/* ===== 2026-12-31 ★4·★5 궁극기 점검 반영 (사용자 「4,5성도 위에랑 똑같이」) =====
   - 화면 밖으로 나가던 크기 줄임: 슈슈(shushu) 원 8.3칸→5.6칸, 부채킹(dancer) 8.3칸→5.9칸
   - 많이 흐리던 슈슈 원(화면에서 7.6배)·명중(3.8배)은 2배 해상도(*_hd.webp)로
   - 칸 끝에서 잘려 직선으로 끊기던 장면 가장자리 흐림(tools/edgefade.py) → 주소 ?v 올림
   - 최신부(wbride) 원이 왼쪽으로 9% 쏠린 것은 18-fx.js CXO로 보정
   - ★4 6명(바나나·라면·신부·광대·빙결·A20)의 제네시스 소리 → 다른 소리 (각 파일에서 직접) */
{const ga=(k,n)=>{const im=new Image();im.src=n;GA_[k]=im};
 ga('assets/fx/circ/shushu.png?v=5','assets/fx/circ/shushu_hd.webp?v=2');/* 옆 칸 조각 지움(tools/unfrag2.py) + 양옆 흐림 */
 ga('assets/fx/circ/shushu_hit.png?v=2','assets/fx/circ/shushu_hit_hd.webp?v=1');
 ['parade','angel4','shark','banana','ramen','ai','uniform','rapper','fight','wbride','pierrot','icemage','sonnet','gym','hanbok','reflect','windsw','a20','chunsik'].forEach(k=>ga(`assets/fx/circ/${k}.png?v=5`,`assets/fx/circ/${k}.png?v=6`));
 ['detect','rapper','cyber','wbride','pierrot','sonnet','windsw','a20'].forEach(k=>ga(`assets/fx/circ/${k}_hit.png?v=2`,`assets/fx/circ/${k}_hit.png?v=3`));
 if(CIRC.shushu)CIRC.shushu[4]=.9;if(CIRC.dancer)CIRC.dancer[4]=.85}
