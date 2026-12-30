/* ===== 거품 마법사 대머리 ★3 서포터(물, 버블 완드) (2026-12-30 사용자 그림·설정) =====
 일반 영웅(소환권·연성). UNIQ·JOBS(bubblesage)·UQQK 는 01-core, 소리 15 UT, 돔 18-fx DP, 그림 tools/hero9cut.py bubblem (원본 /home/claude/h3_bubble/src).
 설정 스킬 3개(버블 샷·버블 배리어·버블 버스트)는 궁극기 하나로. 수치·2초월·획득 대사는 Claude 제안(임시). 설명의 피해 %는 코드 배율 × 1.6. */
{const bs=t=>!!(t.boss||(EN[t.type]&&EN[t.type].boss)),big=L=>L.filter(t=>t.hp>0).sort((a,b)=>(bs(b)-bs(a))||b.hp-a.hp)[0];
Object.assign(SK,{
 bubbleburst:{n:'버블 버스트!',cd:4,tg:'ae',r:4,k:'atk',d:'버블 샷·버블 배리어·버블 버스트. 주변 4칸 적 전체에 터지는 거품으로 96% 피해, 40% 확률로 2턴 둔화. 가장 강한 적에게 버블 샷 64% 추가 피해. 체력이 가장 낮은 아군에게 공격력 120% 거품 보호막(3턴)',
  f:u=>{const fs=h6Fo(u,4);if(D)ufxStart('bubbleburst',u,fs[0],h6XY(fs));fs.forEach(t=>{if(t.hp>0)hit(u,t,.6,{});if(t.hp>0&&Math.random()<.4)t.st.slow=Math.max(t.st.slow||0,2);t.aware=true});
   const b=big(fs);if(b&&b.hp>0)hit(u,b,.4,{});const lo=h6Al(u).filter(a=>a.hp>0).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0];if(lo)h6Sh(lo,u.atk*1.2,'bubblem',3);
   try{SFX.play('harp');setTimeout(()=>SFX.play('star'),350);setTimeout(()=>SFX.play('genesis'),900)}catch(e){}}}});
UFX.bubbleburst=Object.assign({n:'버블 버스트!',who:'bubblem',gen:1,c:[174,175,170],dur:UCUT+3600,d0:UCUT+1700,dt:60,col:'#9ad8ff',c2:'#f4eaff'});CIRK.bubbleburst=1;
CIRC.bubblem=[268,268,12,.84,.92];CIRC.bubblem_dome=[240,232,4,.86,.9];HITFX.bubblem=[240,232,4,.86,.9,'fox',1300,130];FV.bubblem='?v=1';ACQIMG.bubblem=1;SQ7UQ.push('bubblem');
ACQL.bubblem='뽀글뽀글~ 반짝이는 거품 좋아해요? 제가 다치지 않게 지켜 줄게요!';
BFXJ.bubblesage={pr:'cm_p',h:'smi_hit',c:'burst_star'};
TR2.bubblem={n:'끈적한 거품',d:k=>`둔화된 적에게 주는 피해 +${tr2P(25,k)}%`,atk(u,t,c){return t.st&&t.st.slow?{m:1+.25*c}:null}}}
