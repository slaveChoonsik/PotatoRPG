/* ===== 새 ★4 대머리 3명 둘째 묶음 (2026-12-28 사용자 그림) =====
 리플렉트 reflect(탱커·빛, 반사 실드) · 샤크 shark(탱커·물, 상어 인형) · 신부 wbride(힐러·빛 — 설정 그림이 없어 역할·이름·스킬 전부 Claude 제안).
 키 'bride'는 예전에 지운 영웅(UQDEL)이라 쓰면 불러올 때 지워짐 → wbride. 셋 다 일반 영웅(소환권·연성).
 UNIQ·JOBS(mirrorguard·sharkguard·bridesong)·UQQK 는 01-core, 소리 15 UT, 그림 tools/hero9cut.py (원본 /home/claude/hero4ref·hero4shark·hero4bride/src).
 수치·칭호·2초월·대사는 Claude 제안(임시). 설명의 피해 %는 코드 배율 × 1.6. */
{const bs=t=>!!(t.boss||(EN[t.type]&&EN[t.type].boss)),
 snd=(a,b,c)=>{try{SFX.play(a);setTimeout(()=>SFX.play(b),350);if(c)setTimeout(()=>SFX.play(c),900)}catch(e){}};
Object.assign(SK,{
 fullreflect:{n:'완전 반사!',cd:4,tg:'ae',r:3,k:'buff',d:'반사 장벽·미러 가드·완전 반사. 주변 3칸 적을 3턴 도발하고 반사 광선으로 112% 피해. 아군 전체에 리플렉트 대머리 최대 체력 15% 보호막(3턴), 자신은 3턴간 받는 피해 40% 감소',
  f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,3);u.defending=true;const fs=h6Fo(u,3);if(D)ufxStart('fullreflect',u,fs[0],h6XY(fs));
   fs.forEach(t=>{if(t.hp>0)hit(u,t,.7,{});if(t.hp>0&&D)dpop(t.id,'도발','crit');t.aware=true});h6Al(u).forEach(a=>h6Sh(a,u.maxhp*.15,'reflect',3));snd('shield','slash','heavy')}},
 sharkrush:{n:'상어 돌진!',cd:4,tg:'ae',r:3,k:'buff',d:'상어의 물기·상어 방벽·상어 돌진. 주변 3칸 적을 3턴 도발하고 128% 피해 + 2턴 방어력 감소, 가장 강한 적 하나는 한 번 더 물어 144% 추가 피해. 아군 전체에 샤크 대머리 최대 체력 12% 보호막(3턴), 자신은 2턴간 받는 피해 40% 감소',
  f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,2);u.defending=true;const fs=h6Fo(u,3);if(D)ufxStart('sharkrush',u,fs[0],h6XY(fs));
   fs.forEach(t=>{if(t.hp>0)hit(u,t,.8,{});if(t.hp>0){t.st.armBreak=Math.max(t.st.armBreak||0,2);if(D)dpop(t.id,'도발','crit')}t.aware=true});
   const b=fs.filter(t=>t.hp>0).sort((a,b)=>(bs(b)-bs(a))||b.hp-a.hp)[0];if(b)hit(u,b,.9,{});h6Al(u).forEach(a=>h6Sh(a,u.maxhp*.12,'aqua',3));snd('heavy','slash','shield')}},
 eternalvow:{n:'영원의 서약',cd:4,tg:'aa',k:'heal',d:'반지의 서약과 꽃다발 축복. 아군 전체를 공격력 220%만큼 회복하고 나쁜 상태를 하나씩 해제, 3턴 지속 회복(공격력 40%) + 공격력 100% 보호막(3턴)',
  f:u=>{if(D)ufxStart('eternalvow',u,null,{});h6Al(u).forEach(a=>{h6Cl(a);heal(a,u.atk*2.2);a.st.regen={t:3,v:Math.round(u.atk*.4)};h6Sh(a,u.atk,'angel4',3)});snd('harp','buff','genesis')}}});
const C=(n,who,c,col,c2)=>({n,who,gen:1,c,dur:UCUT+3600,d0:UCUT+1700,dt:60,col,c2});
Object.assign(UFX,{fullreflect:C('완전 반사!','reflect',[184,185,186],'#b89cff','#f4eeff'),sharkrush:C('상어 돌진!','shark',[181,182,183],'#4aa8ff','#e8f6ff'),eternalvow:C('영원의 서약','wbride',[174,175,170],'#ff9ad0','#fff0f8')});
CIRK.fullreflect=1;CIRK.sharkrush=1;CIRK.eternalvow=1;
for(const k of ['reflect','shark','wbride']){CIRC[k]=[268,268,16,.84,.92];HITFX[k]=[240,232,4,.86,.9,'fox',1300,130];FV[k]='?v=1';ACQIMG[k]=1;SQ7UQ.push(k)}
CIRC.reflect_dome=[240,232,4,.86,.9];
Object.assign(ACQL,{reflect:'…공격해 봐. 전부 돌려줄 테니까. 이 길드 사람들한테 닿는 건 하나도 없을 거야.',
 shark:'상어 최고! 오늘부터 이 길드는 내가 지킨다! 아, 얘(인형)도 같이 왔어!',
 wbride:'오늘이 제일 행복한 날이에요! 다 같이 축복해 드릴게요~'});
Object.assign(BFXJ,{mirrorguard:{sl:'fix_sl',h:'slash_p',c:'burst_p',big:1},sharkguard:{sl:'mec_sl',h:'snow',c:'burst_c',big:1},bridesong:{pr:'cm_p',h:'smi_hit',c:'burst_star'}});
Object.assign(TR2,{
 reflect:{n:'거울의 역습',d:k=>`보호막이 있는 동안 받는 피해 -${tr2P(15,k)}%`,red(t,a,v,c){return t.st&&t.st.shield&&t.st.shield.v>0?.15*c:0}},
 shark:{n:'상어의 이빨',d:k=>`방어력 감소인 적에게 주는 피해 +${tr2P(25,k)}%`,atk(u,t,c){return t.st&&t.st.armBreak?{m:1+.25*c}:null}},
 wbride:{n:'축복의 부케',d:k=>`주는 회복량 +${tr2P(15,k)}%`,heal(u,t,amt,c){return 1+.15*c}}})}
