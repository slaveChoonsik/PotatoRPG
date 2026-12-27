/* ===== 새 ★4 대머리 3명 (2026-12-27 사용자 그림·설정) =====
 바람검사 windsw(근접 딜러·바람) · 바나나 banana(딜러·빛) · 라면 ramen(딜러·불). 셋 다 일반 영웅(소환권·연성).
 UNIQ·JOBS(windblade·bananaking·ramenchef)·UQQK 는 01-core, 궁극기 소리는 15 UT, 그림 tools/hero9cut.py (원본 /home/claude/hero4wind·hero4ban·hero4ram/src).
 설정표의 스킬 3개는 궁극기 하나로 합침. 수치는 Claude 제안값(임시). 궁극기 아이콘 그림은 없음 → 얼굴.
 설명의 피해 %는 코드 배율 × 1.6 (ULT_BOOST, 다른 영웅과 같은 규칙). */
{const bs=t=>!!(t.boss||(EN[t.type]&&EN[t.type].boss)),big=L=>L.slice().sort((a,b)=>(bs(b)-bs(a))||b.hp-a.hp)[0],
 snd=(a,b,c)=>{try{SFX.play(a);setTimeout(()=>SFX.play(b),350);if(c)setTimeout(()=>SFX.play(c),900)}catch(e){}};
Object.assign(SK,{
 stormflash:{n:'폭풍의 일섬',cd:4,tg:'ae',r:3,k:'atk',d:'질풍 베기 → 회오리 검격 → 폭풍의 일섬. 주변 3칸 적 전체에 64%씩 2번 + 회오리 64% 피해(일반 몹 1턴 둔화), 가장 강한 적 하나에게는 돌진 일섬 208% 추가 피해',
  f:u=>{const fs=h6Fo(u,3);if(D)ufxStart('stormflash',u,fs[0],h6XY(fs));
   fs.forEach(t=>{for(let i=0;i<3&&t.hp>0;i++)hit(u,t,.4,{});if(t.hp>0&&!bs(t))t.st.slow=Math.max(t.st.slow||0,1);t.aware=true});
   const b=big(fs.filter(t=>t.hp>0));if(b)hit(u,b,1.3,{crit:.15});snd('slash','slash','heavy')}},
 bananatime:{n:'바나나 타임!',cd:4,tg:'ae',r:5,k:'atk',d:'바나나 부메랑으로 주변 5칸 적 전체에 112% 피해 + 바나나 선물(3턴간 매 턴 공격력 40% 지속 피해). 바나나 타임으로 자신은 3턴간 공격력 증가',
  f:u=>{const fs=h6Fo(u,5);if(D)ufxStart('bananatime',u,fs[0],h6XY(fs));
   fs.forEach(t=>{if(t.hp>0)hit(u,t,.7,{});if(t.hp>0)t.st.burn={t:3,d:Math.round(u.atk*.4)};t.aware=true});
   u.st.atkUp=Math.max(u.st.atkUp||0,3);snd('buff','slash','genesis')}},
 ramenpower:{n:'라면 한 그릇의 힘!',cd:4,tg:'ae',r:4,k:'atk',d:'라면 투척! 주변 4칸 적 전체에 152% 화염 피해 + 끓는 국물(2턴 방어력 감소·3턴간 매 턴 공격력 40% 화상). 라면 한 그릇으로 아군 전체 3턴간 공격력 증가',
  f:u=>{const fs=h6Fo(u,4);if(D)ufxStart('ramenpower',u,fs[0],h6XY(fs));
   fs.forEach(t=>{if(t.hp>0)hit(u,t,.95,{});if(t.hp>0){t.st.armBreak=Math.max(t.st.armBreak||0,2);t.st.burn={t:3,d:Math.round(u.atk*.4)}}t.aware=true});
   h6Al(u).forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,3)});snd('buff','heavy','genesis')}}});
const C=(n,who,c,col,c2)=>({n,who,gen:1,c,dur:UCUT+3600,d0:UCUT+1700,dt:60,col,c2});
Object.assign(UFX,{stormflash:C('폭풍의 일섬','windsw',[146,173,148],'#3ee8a8','#eafff6'),bananatime:C('바나나 타임!','banana',[175,171,162],'#ffd23a','#fff8d8'),ramenpower:C('라면 한 그릇의 힘!','ramen',[178,180,177],'#ff5a28','#fff0d0')});
CIRK.stormflash=1;CIRK.bananatime=1;CIRK.ramenpower=1;
for(const k of ['windsw','banana','ramen']){CIRC[k]=[268,268,16,.84,.92];HITFX[k]=[240,232,4,.86,.9,'fox',1300,130];FV[k]='?v=1';ACQIMG[k]=1;SQ7UQ.push(k)}
Object.assign(ACQL,{windsw:'바람이 부는 쪽으로 왔을 뿐이에요. …앞으로는 이 길드를 위해 검을 뽑죠.',
 banana:'짐이 바로 바나나의 왕이다! 오늘부터 이 길드도 바나나로 접수한다!',
 ramen:'라면 물 올려놨어! 한 그릇 먹고 힘내서 다 같이 쓸어버리자고!'});
Object.assign(BFXJ,{windblade:{sl:'sl_g',h:'thorn_g',c:'burst_gr'},bananaking:{pr:'ob_gold',h:'star_g',c:'burst_g'},ramenchef:{pr:'cm_f',h:'fire',c:'burst_f'}});
Object.assign(TR2,{
 windsw:{n:'순풍의 검',d:k=>`주는 피해 +${tr2P(10,k)}%, 둔화된 적에게는 +${tr2P(25,k)}%`,atk(u,t,c){return{m:1+(t.st&&t.st.slow?.25:.1)*c}}},
 banana:{n:'바나나 왕의 위엄',d:k=>`공격력이 오른 동안 주는 피해 +${tr2P(22,k)}%`,atk(u,t,c){return u.st&&u.st.atkUp?{m:1+.22*c}:null}},
 ramen:{n:'펄펄 끓는 국물',d:k=>`화상·방어력 감소인 적에게 주는 피해 +${tr2P(22,k)}%`,atk(u,t,c){return t.st&&(t.st.burn||t.st.armBreak)?{m:1+.22*c}:null}}})}
