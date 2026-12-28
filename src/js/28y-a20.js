/* ===== 곽덕구(A20 대머리) a20 ★4 서포터·버퍼·빛 (2026-12-28 사용자 그림·이름) =====
 이름 곽덕구 · 칭호 a20오타쿠(사용자 지정). 일반 영웅(소환권·연성).
 설정 스킬(A20 부스트·오버실드·리코드 힐)은 궁극기 「A20 풀 부스트」 하나로. 수치·2초월·대사는 Claude 제안(임시). 회복 궁극기라 설명 %는 코드 배율 그대로.
 UNIQ·JOBS(a20porter)·UQQK 는 01-core, 소리 15 UT, 보호막 돔 a20_dome(18-fx DP), 그림 tools/hero9cut.py a20 (원본 /home/claude/hero4a20/src; 돔 = 이펙트 시트 3줄 DOMEROW, 명중 = 1줄 HITROW). */
{const snd=(a,b,c)=>{try{SFX.play(a);setTimeout(()=>SFX.play(b),350);if(c)setTimeout(()=>SFX.play(c),900)}catch(e){}};
SK.a20boost={n:'A20 풀 부스트',cd:4,tg:'aa',k:'heal',d:'A20 부스트·오버실드·리코드 힐. 아군 전체를 공격력 160%만큼 회복하고 나쁜 상태를 하나씩 해제, 3턴간 공격력 증가. 체력이 가장 낮은 아군에게 공격력 180% 보호막(3턴)',
 f:u=>{if(D)ufxStart('a20boost',u,null,{});const al=h6Al(u);al.forEach(a=>{h6Cl(a);heal(a,u.atk*1.6);a.st.atkUp=Math.max(a.st.atkUp||0,3)});
  const lo=al.filter(a=>a.hp>0).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0];if(lo)h6Sh(lo,u.atk*1.8,'a20',3);snd('buff','holy','genesis')}};
UFX.a20boost={n:'A20 풀 부스트',who:'a20',gen:1,ally:1,c:[136,137,138],dur:UCUT+3600,d0:UCUT+1500,dt:50,col:'#4ab8ff',c2:'#e8f8ff'};
CIRK.a20boost=1;CIRC.a20=[268,268,16,.84,.92];CIRC.a20_dome=[240,232,4,.86,.9];HITFX.a20=[240,232,4,.86,.9,'fox',1300,130];FV.a20='?v=1';ACQIMG.a20=1;SQ7UQ.push('a20');
ACQL.a20='A20 라이트 장비 착용 완료! 오늘도 최신형으로 파티를 서포트합니다! …이 장비 얘기 좀 더 들어 볼래요?';
BFXJ.a20porter={pr:'cm_p',h:'smi_hit',c:'burst_star'};
TR2.a20={n:'풀 충전 모드',d:k=>`보호막이 있는 아군에게 주는 회복량 +${tr2P(20,k)}%`,heal(u,t,amt,c){return t.st&&t.st.shield&&t.st.shield.v>0?1+.2*c:1}}}
