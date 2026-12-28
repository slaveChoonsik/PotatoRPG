/* ===== 한건실(마술 삐에로 대머리) pierrot ★4 원거리 딜러·어둠 (2026-12-28 사용자 그림·이름) =====
 이름 한건실 · 칭호 건실한삐청년(사용자 지정). 일반 영웅(소환권·연성).
 설정 스킬(카드 트릭·환영의 재주·광대의 피날레)은 궁극기 「광대의 피날레」 하나로. 수치·2초월·대사는 Claude 제안(임시). 설명의 피해 %는 코드 배율 × 1.6.
 UNIQ·JOBS(magicpierrot)·UQQK 는 01-core, 소리 15 UT, 그림 tools/hero9cut.py pierrot (원본 /home/claude/hero4pierrot/src, 명중 = 이펙트 시트 1줄 HITROW). */
{const bs=t=>!!(t.boss||(EN[t.type]&&EN[t.type].boss)),
 snd=(a,b,c)=>{try{SFX.play(a);setTimeout(()=>SFX.play(b),350);if(c)setTimeout(()=>SFX.play(c),900)}catch(e){}};
SK.clownfinale={n:'광대의 피날레',cd:4,tg:'ae',r:5,k:'atk',d:'카드 트릭·환영의 재주·광대의 피날레. 주변 5칸 적 전체에 카드 쇼로 120% 피해, 일반 몹은 30% 확률로 환영에 속아 1턴 행동 불가. 환영 둘이 가장 강한 적에게 64%씩 두 번 추가 피해',
 f:u=>{const fs=h6Fo(u,5);if(D)ufxStart('clownfinale',u,fs[0],h6XY(fs));
  fs.forEach(t=>{if(t.hp>0)hit(u,t,.75,{});if(t.hp>0&&!bs(t)&&Math.random()<.3){t.st.stun=Math.max(t.st.stun||0,1);if(D)dpop(t.id,'속음','crit')}t.aware=true});
  const b=fs.filter(t=>t.hp>0).sort((a,b)=>(bs(b)-bs(a))||b.hp-a.hp)[0];if(b){hit(u,b,.4,{});if(b.hp>0)hit(u,b,.4,{})}snd('star','cut','genesis')}};
UFX.clownfinale={n:'광대의 피날레',who:'pierrot',gen:1,c:[184,185,186],dur:UCUT+3600,d0:UCUT+1700,dt:60,col:'#b06bff',c2:'#ffe08a'};
CIRK.clownfinale=1;CIRC.pierrot=[268,268,16,.84,.92];HITFX.pierrot=[240,232,4,.86,.9,'fox',1300,130];FV.pierrot='?v=1';ACQIMG.pierrot=1;SQ7UQ.push('pierrot');
ACQL.pierrot='짜잔~! 이 카드 중에 하나 골라 보세요. …정답! 오늘부터 이 길드의 무대는 제가 맡겠습니다~';
BFXJ.magicpierrot={pr:'cm_p',h:'smi_hit',c:'burst_star'};
TR2.pierrot={n:'반전의 쇼맨십',d:k=>`행동 불가인 적에게 주는 피해 +${tr2P(25,k)}%`,atk(u,t,c){return t.st&&t.st.stun?{m:1+.25*c}:null}}}
