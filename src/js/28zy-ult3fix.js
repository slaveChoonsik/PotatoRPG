/* ===== 2026-12-31 ★3 궁극기 점검 반영 (사용자 「고칠 수 있는 거 고치고」) =====
   - 화면을 다 덮던 이펙트 크기 줄임: 검사대머리(knight3) 12칸→7칸 폭, 잉여대머리(lazy) 8.3칸→5.9칸, 3초월 잉여(lazy2) 7.1칸→5.3칸
   - 흐린 이펙트(화면에서 3배 넘게 늘어나던 것)는 Real-ESRGAN으로 2배 해상도(*_hd.webp, tools/bosshd.py) → 같은 주소 캐시(GA_)를 새 그림으로 바꿔 끼움
     집사·만능·잉여·잉여2·서핑 궁극기 원, 요원·창병 명중, 공통 타격 hit8(12-boss-big: 칸 크기를 그림 폭/6으로)
   - 그림 칸 끝에서 잘려 직선으로 끊기던 장면은 가장자리를 투명하게 흐림(tools/edgefade.py) → 주소 ?v 올림
   - 소리: 치어 빵빠레 → 별, ★3 6명의 제네시스(★5 소리) → 다른 소리 (각 파일 줄에서 직접 바꿈) */
{const ga=(k,n)=>{const im=new Image();im.src=n;GA_[k]=im};
 ['lazy','lazy2'].forEach(k=>ga(`assets/fx/circ/${k}.png?v=5`,`assets/fx/circ/${k}_hd.webp?v=1`));
 ga('assets/fx/circ/agent_hit.png?v=2','assets/fx/circ/agent21_hit.webp?v=1');   /* 요원 명중: 조준선→총알→폭발 새 그림, 아랫줄은 조준선 가운데를 윗줄에 맞춰 36px 내림 */
 HITFX.agent=[384,384,21,.663,1.13,'fox',1300,43];HGY.agent=.663;
 /* 2026-12-31 요원 궁극기를 데드아이식으로: 조준원(23번)이 발밑에서 차오르고, 4칸 안 적 머리 위 해골(22번)이 다 차면 차례로 쏨(24번 총구 섬광).
    맞고 체력 35% 이하로 남은 일반 적은 해골이 깨지며 처치 — 보스·정예는 처치 대신 피해만 */
 ga('assets/fx/circ/agent.png?v=5','assets/fx/circ/agent_aim21.webp?v=1');CIRC.agent=[384,384,21,.646,1.35];CGY.agent=.646;
 HITFX.agent=[1,1,1,.5,1,'deadeye',1900,110];
 if(UFX.shadowfinale){UFX.shadowfinale.dur=UCUT+3000;UFX.shadowfinale.d0=UCUT+1900;UFX.shadowfinale.dt=110}
 if(SK.shadowfinale){SK.shadowfinale.d='조준원을 펼치고 주변 4칸 적 머리 위에 해골 표식이 다 차면 한 명씩 차례로 쏨. 적마다 288% 피해(치명타 +15%) + 표식(2턴간 받는 피해 25% 증가). 맞고 체력 35% 이하로 남은 일반 적은 그대로 처치(보스·정예 제외)';
  SK.shadowfinale.f=u=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=4));if(D)ufxStart('shadowfinale',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,1.8,{crit:.15});if(t.hp>0&&!t.boss&&!t.elite&&t.hp<=t.maxhp*.35){hit(u,t,99,{pierce:1});if(D&&t.hp<=0)try{dpop(t.id,'처치','crit')}catch(_){}}if(t.hp>0)t.st.mark=Math.max(t.st.mark||0,2);t.aware=true});try{SFX.play('arrow');fs.slice(0,6).forEach((_,i)=>setTimeout(()=>{try{SFX.play(i?'arrow':'boom')}catch(_){}},(D?UCUT+1900:0)+i*110))}catch(e){}}}          /* 조준선 가운데가 몸통(발밑 0.5칸 위)에 오게, 6장면 × 0.15초 */
 /* 2026-12-31 사용자가 새로 뽑은 그림(6장면 512칸)으로 교체. 사용자 「프레임이 이어지는 느낌이 없다」 → tools/tween.py로 장면 사이 3장씩 만들어 21장면(384칸)으로. 원본 6장면은 *6.webp로 남겨 둠 */
 ga('assets/fx/circ/butler.png?v=5','assets/fx/circ/butler21.webp?v=1');   /* 집사 「신사의 방호」 원: 검은 바탕 → tools/unblack.py 누끼 */
 CIRC.butler=[384,384,21,.71,1.3];CGY.butler=.71;                          /* 바닥 원 가운데(칸 높이 71%)를 발밑에, 원 폭 약 2.8칸 */
 ga('assets/fx/circ/spear_hit.png?v=2','assets/fx/circ/spear21_hit.webp?v=1');  /* 창병 돌진: 장면마다 세로 가운데를 맞춰 512×256 띠로 자름 */
 HITFX.spear=[384,192,21,.5,.9,'dash',1900,34];
 ga('assets/fx/circ/allr.png?v=5','assets/fx/circ/allr21.webp?v=1');      /* 만능 「만능의 축복」: 윗줄 3장면은 바닥 원 높이를 아랫줄에 맞춰 33px 내림 */
 CIRC.allr=[384,384,21,.746,1.3];CGY.allr=.746;
 ga('assets/fx/circ/beach.png?v=5','assets/fx/circ/beach21.webp?v=1');     /* 서핑 「썸머 웨이브」: 윗줄 바닥 원을 16px 내려 아랫줄과 맞춤 */
 CIRC.beach=[384,384,21,.684,1.15];CGY.beach=.684;                           /* 6장면 × 0.12초 = 예전 돌진 길이 0.72초 */
 ga('assets/fx/hit8.png?v=1','assets/fx/hit8t.webp?v=1');   /* 공통 타격 불꽃: 사용자가 새로 뽑은 금색 6장면 → 256칸으로 줄이고 색 8줄(흰·빨·금·초·하늘·파·보라·분홍)은 색만 바꿔 만듦 */
 ['assn','balloon','bfairy','duke','chefb','fixer','scholarb'].forEach(k=>ga(`assets/fx/circ/${k}.png?v=5`,`assets/fx/circ/${k}.png?v=6`));
 ['bfairy','scholarb'].forEach(k=>ga(`assets/fx/circ/${k}_hit.png?v=2`,`assets/fx/circ/${k}_hit.png?v=3`));
 ga('assets/fx/circ/butler_dome.png?v=3','assets/fx/circ/butler_dome.png?v=4');
 ['angel','knight3'].forEach(k=>{const u=UNIQ[k];if(u&&u.ws)u.ws=u.ws.replace(/\?v=(\d+)/,(m,n)=>'?v='+(+n+1))});
 if(CIRC.knight3)CIRC.knight3[4]=.7;
 /* 2026-12-31 잉여대머리 새 그림(낮잠 구름) · 3초월 잉여(보호막 돔) — 21장면 */
 ga('assets/fx/circ/lazy.png?v=5','assets/fx/circ/lazy21.webp?v=1');ga('assets/fx/circ/lazy2.png?v=5','assets/fx/circ/lazy2_21.webp?v=1');
 CIRC.lazy=[384,384,21,.739,1.3];CGY.lazy=.739;CIRC.lazy2=[384,384,21,.723,1.2];CGY.lazy2=.723;}
