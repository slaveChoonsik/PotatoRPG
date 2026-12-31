/* ===== 2027-01-01 ★5 궁극기 장면 수 늘리기 (사용자 「프레임 끊겨 보이는 거 자연스럽게 못 이어?」) =====
   tools/tween.py(움직임 흐름으로 사이 장면 만들기)로
   - 16장 원(휴대용티슈·블화·삼도천춘식·코쿄·청월·블러프·라파엘·도야·뮤디) → 46장
   - 16장 명중(청월·블러프·도야) → 46장, 라파엘 8 → 22, 소넷 4 → 13
   - 21장(도트·카프네·저격·슈슈·석주·아이·소넷, 슈슈 명중) → 41장
   원은 궁극기 길이에 맞춰 퍼지므로 장면 수만 바꾸면 되고, 명중은 전체 길이가 같게 장면 시간(c[7])을 줄임.
   도야 원은 18-fx ultCirc의 시간표(16장 기준)를 (n-1)/15배로. */
{const ga=(k,n)=>{const im=new Image();im.src=n;GA_[k]=im},C='assets/fx/circ/';
 const c46=['tissue','noel','chunsik','kokyo','gumiho','bluff','raphael','doya','mudi'];
 c46.forEach(k=>{if(!CIRC[k])return;ga(C+k+'.png?v=5',C+k+'46.webp?v=1');CIRC[k]=[CIRC[k][0],CIRC[k][1],46,CIRC[k][3],CIRC[k][4]]});
 ga(C+'chunsik.png?v=6',C+'chunsik46.webp?v=1');
 const c41=['gungsung','kafne','jeogyeok','shushu','seokju','ai','sonnet'];
 c41.forEach(k=>{if(!CIRC[k]||CIRC[k][2]!==21)return;ga(C+k+'.png?v=5',C+k+'41.webp?v=1');CIRC[k]=[CIRC[k][0],CIRC[k][1],41,CIRC[k][3],CIRC[k][4]]});
 const hs=(k,file,n)=>{const h=HITFX[k];if(!h||typeof h[7]!=='number')return;ga(C+k+'_hit.png?v=2',C+file+'?v=1');const n0=h[2],o=h.slice();o[2]=n;o[7]=h[7]*n0/n;HITFX[k]=o};
 hs('gumiho','gumiho46_hit.webp',46);hs('bluff','bluff46_hit.webp',46);hs('doya','doya46_hit.webp',46);
 hs('raphael','raphael22_hit.webp',22);hs('shushu','shushu41_hit.webp',41);
 {const h=HITFX.sonnet;if(h){const o=h.slice();o[7]=h[7]*h[2]/13;o[2]=13;HITFX.sonnet=o;ga(C+'sonnet_hit.png?v=2',C+'sonnet13_hit.webp?v=1')}}
}
