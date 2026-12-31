/* ===== 얼음마법사 대머리 icemage ★4 광역 딜러 (2026-12-27 사용자 그림·설정) =====
 일반 영웅(소환권·연성으로 얻음). UNIQ·JOBS(frostmage)·UQQK 는 01-core, 궁극기 소리는 15-skills-traits 의 UT.
 그림 tools/hero9cut.py icemage (원본 /home/claude/hero4ice/src: 도트 시트·획득·스킬 이펙트·궁극기 이펙트).
 설정표의 스킬 3개(빙결 파편·서리 감옥·극한의 눈보라)는 궁극기 하나로 합침. 수치는 Claude 제안값(임시). 궁극기 아이콘 그림은 없음 → 얼굴. */
Object.assign(SK,{
 frostblizzard:{n:'극한의 눈보라',cd:4,tg:'ae',r:4,k:'atk',d:'빙결 파편을 쏟아낸 뒤 거대한 눈보라를 일으켜요. 주변 4칸 적 전체에 빙결 파편 2번 80%씩 + 눈보라 160% 피해. 서리 감옥: 일반 몹은 1턴 빙결(행동 불가), 보스는 2턴 둔화',
  f:u=>{const fs=h6Fo(u,4);if(D)ufxStart('frostblizzard',u,fs[0],h6XY(fs));
   fs.forEach(t=>{for(let i=0;i<2&&t.hp>0;i++)hit(u,t,.5,{});if(t.hp>0)hit(u,t,1,{});
    if(t.hp>0){const B=t.boss||(EN[t.type]&&EN[t.type].boss);if(B)t.st.slow=Math.max(t.st.slow||0,2);else t.st.freeze=Math.max(t.st.freeze||0,1);if(D)dpop(t.id,B?'둔화':'빙결','crit')}t.aware=true});
   try{SFX.play('buff');setTimeout(()=>SFX.play('slash'),350);setTimeout(()=>SFX.play('ice'),900)/* 2026-12-31 ★5 느낌 제네시스 → 얼음 */}catch(e){}}}});
Object.assign(UFX,{frostblizzard:{n:'극한의 눈보라',who:'icemage',gen:1,c:[181,182,183],dur:UCUT+3600,d0:UCUT+1700,dt:60,col:'#7ac8ff',c2:'#eef8ff'}});
CIRK.frostblizzard=1;
/* 궁극기 마법진 16장 · 명중 4장 (tools/hero9cut.py 출력 크기, 28o-hero9 와 같은 틀) */
CIRC.icemage=[268,268,16,.84,.92];HITFX.icemage=[240,232,4,.86,.9,'fox',1300,130];
FV.icemage='?v=1';ACQIMG.icemage=1;SQ7UQ.push('icemage');
ACQL.icemage='…춥다고? 곧 익숙해질 거야. 오늘부터 이 길드의 전장은 내가 얼려 주지.';
/* 기본 공격: 얼음 구슬 → 눈송이 (기존 얼음 마법사 그림) */
BFXJ.frostmage={pr:'ob_ice',h:'snow',c:'burst_c'};
/* 2초월 고유 특성 (27b-tr2) */
TR2.icemage={n:'혹한의 극의',d:k=>`피해 +${tr2P(8,k)}%, 둔화·빙결된 적에게는 +${tr2P(25,k)}%`,atk(u,t,c){return{m:1+(t.st&&(t.st.slow||t.st.freeze)?.25:.08)*c}}};
