/* ===== 사이버 탱커 대머리 cyber ★4 탱커·번개 (2026-12-30 사용자 그림 · 서브퀘 #55 「인천에 사는 친구」 보상 동료) =====
 이름·칭호·역할은 사용자 설정 카드(「사이버 요새(?)」 사이버 탱커 대머리, 탱커(방어), 속성 번개, 무기 에너지 실드).
 서브퀘 #55 에서만 얻음 → 노예소환권·연성 제외(SUMX). 도감 힌트는 서브퀘 이름.
 설정 스킬(배리어 전개!·어그로 필드!·오버드라이브 실드!)은 궁극기 「오버드라이브 실드!」 하나로. 수치·2초월·대사는 Claude 제안(임시). 설명의 피해 %는 코드 배율 × 1.6.
 UNIQ·JOBS(cybertank)·UQQK 는 01-core, 소리 15 UT, 보호막 돔 cyber_dome(18-fx DP), 그림 tools/hero9cut.py cyber (원본 /home/claude/h4_cyber/src). */
{const snd=(a,b,c)=>{try{SFX.play(a);setTimeout(()=>SFX.play(b),350);if(c)setTimeout(()=>SFX.play(c),900)}catch(e){}};
SK.overdrive={n:'오버드라이브 실드!',cd:4,tg:'ae',r:3,k:'buff',d:'배리어 전개·어그로 필드·오버드라이브 실드. 주변 3칸 적을 3턴 도발하고 전기 충격으로 96% 피해. 아군 전체에 사이버 탱커 대머리 최대 체력 12% 보호막(3턴), 자신은 2턴간 받는 피해 40% 감소 + 3턴간 맞으면 받은 피해 30%를 전기로 되돌림',
 f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,2);u.st.thorns=Math.max(u.st.thorns||0,3);u.defending=true;const fs=h6Fo(u,3);if(D)ufxStart('overdrive',u,fs[0],h6XY(fs));
  fs.forEach(t=>{if(t.hp>0)hit(u,t,.6,{});if(t.hp>0&&D)dpop(t.id,'도발','crit');t.aware=true});h6Al(u).forEach(a=>h6Sh(a,u.maxhp*.12,'cyber',3));snd('shield','bolt','heavy')}};
UFX.overdrive={n:'오버드라이브 실드!',who:'cyber',gen:1,c:[184,185,186],dur:UCUT+3600,d0:UCUT+1700,dt:60,col:'#c070ff',c2:'#ffe0ff'};
CIRK.overdrive=1;CIRC.cyber=[268,268,16,.84,.92];CIRC.cyber_dome=[240,232,4,.86,.9];HITFX.cyber=[240,232,4,.86,.9,'fox',1300,130];FV.cyber='?v=1';ACQIMG.cyber=1;SQ7UQ.push('cyber');
SUMX.push('cyber');
ACQL.cyber='잘부탁대머리. 인천에서 왔음. 앞은 내가 다 막을테니 님들은 뒤에서 패셈.';
BFXJ.cybertank={sl:'fix_sl',h:'slash_p',c:'burst_p',big:1};
TR2.cyber={n:'과부하 방벽',d:k=>`도발 중일 때 받는 피해 -${tr2P(15,k)}%`,red(t,a,v,c){return t.st&&t.st.taunt?.15*c:0}};
{const _h=dxHint;dxHint=function(k){return k==='cyber'?'서브퀘스트 #55 「인천에 사는 친구」':_h.apply(this,arguments)}}}
