/* ===== 2026-12-31 ★3 궁극기 점검 반영 (사용자 「고칠 수 있는 거 고치고」) =====
   - 화면을 다 덮던 이펙트 크기 줄임: 검사대머리(knight3) 12칸→7칸 폭, 잉여대머리(lazy) 8.3칸→5.9칸, 3초월 잉여(lazy2) 7.1칸→5.3칸
   - 흐린 이펙트(화면에서 3배 넘게 늘어나던 것)는 Real-ESRGAN으로 2배 해상도(*_hd.webp, tools/bosshd.py) → 같은 주소 캐시(GA_)를 새 그림으로 바꿔 끼움
     집사·만능·잉여·잉여2·서핑 궁극기 원, 요원·창병 명중, 공통 타격 hit8(12-boss-big: 칸 크기를 그림 폭/6으로)
   - 그림 칸 끝에서 잘려 직선으로 끊기던 장면은 가장자리를 투명하게 흐림(tools/edgefade.py) → 주소 ?v 올림
   - 소리: 치어 빵빠레 → 별, ★3 6명의 제네시스(★5 소리) → 다른 소리 (각 파일 줄에서 직접 바꿈) */
{const ga=(k,n)=>{const im=new Image();im.src=n;GA_[k]=im};
 ['butler','allr','lazy','lazy2','beach'].forEach(k=>ga(`assets/fx/circ/${k}.png?v=5`,`assets/fx/circ/${k}_hd.webp?v=1`));
 ['agent','spear'].forEach(k=>ga(`assets/fx/circ/${k}_hit.png?v=2`,`assets/fx/circ/${k}_hit_hd.webp?v=1`));
 ga('assets/fx/hit8.png?v=1','assets/fx/hit8_hd.webp?v=1');
 ['assn','balloon','bfairy','duke','chefb','fixer','scholarb'].forEach(k=>ga(`assets/fx/circ/${k}.png?v=5`,`assets/fx/circ/${k}.png?v=6`));
 ['bfairy','scholarb'].forEach(k=>ga(`assets/fx/circ/${k}_hit.png?v=2`,`assets/fx/circ/${k}_hit.png?v=3`));
 ga('assets/fx/circ/butler_dome.png?v=3','assets/fx/circ/butler_dome.png?v=4');
 ['angel','knight3'].forEach(k=>{const u=UNIQ[k];if(u&&u.ws)u.ws=u.ws.replace(/\?v=(\d+)/,(m,n)=>'?v='+(+n+1))});
 if(CIRC.knight3)CIRC.knight3[4]=.7;if(CIRC.lazy)CIRC.lazy[4]=.85;if(CIRC.lazy2)CIRC.lazy2[4]=.95}
