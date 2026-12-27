/* ===== 새 ★4 대머리 7명 (2026-12-27 사용자 그림·설정) =====
 탐정 detect(단일 마법 딜러) · 다이노 dino(광역 딜러) · 서류가방 brief(탱커) · 산 san(근접 딜러) · 격투가 fight(탱커·딜러) · 발레리나 ballet(근접 광역) · 스케이트보드 skate(근접 광역)
 모두 어디서나(소환권·연성)에서 나옴 — 전용 드랍 지시가 없어서. 탐정은 설정 그림이 없어 직업·칭호·스킬 전부 Claude 제안.
 UNIQ·JOBS·UQQK 는 01-core, 아이콘 180~186 은 02, 소리는 15 UT, 그림은 tools/hero7cut.py. 설정표의 스킬 3개는 궁극기 하나로 합침. 수치는 임시.
 설명의 피해 %는 코드 배율 × 1.6 (다른 영웅과 같은 규칙). */
const h7Big=L=>L.slice().sort((a,b)=>((EN[b.type]&&EN[b.type].boss?1:0)-(EN[a.type]&&EN[a.type].boss?1:0))||b.hp-a.hp)[0];
const h7Boss=t=>!!(t.boss||(EN[t.type]&&EN[t.type].boss)),h7Stun=(t,p)=>{if(t.hp>0&&!h7Boss(t)&&Math.random()<p){t.st.stun=Math.max(t.st.stun||0,1);if(D)dpop(t.id,'기절','crit')}};
const h7Snd=(a,b,ms=450)=>{try{SFX.play(a);setTimeout(()=>SFX.play(b),ms)}catch(e){}};
Object.assign(SK,{
 bigdeduce:{n:'범인은 바로 너!',cd:4,tg:'ae',r:5,k:'atk',d:'돋보기로 5칸 안 가장 강한 적을 지목! 448% 피해(치명타 +25%) + 3턴간 방어력 감소. 그 둘레 2칸 적에게도 128% 피해. 단서를 잡아 자신 공격력 증가(3턴)',f:u=>{const fs=h6Fo(u,5),t=h7Big(fs);if(D)ufxStart('bigdeduce',u,t,h6XY(t?[t]:[]));if(t){const near=fs.filter(z=>z!==t&&cheb(z,t)<=2);t.st.armBreak=Math.max(t.st.armBreak||0,3);if(D)dpop(t.id,'범인 지목!','crit');hit(u,t,2.8,{crit:.25});t.aware=true;near.forEach(z=>{hit(u,z,.8,{});z.aware=true})}u.st.atkUp=Math.max(u.st.atkUp||0,3);h7Snd('buff','slash')}},
 dinofriends:{n:'친구들 소환!',cd:4,tg:'ae',r:4,k:'atk',d:'몬스터 인형 친구들이 우르르! 주변 4칸 적 전체에 2번 연속 112%씩 피해. 체력이 가장 많은 적에게 인형을 던져 192% 추가 피해. "우리, 친구지?" 자신 공격력 증가(3턴)',f:u=>{const fs=h6Fo(u,4);if(D)ufxStart('dinofriends',u,fs[0],h6XY(fs));fs.forEach(t=>{for(let i=0;i<2&&t.hp>0;i++)hit(u,t,.7,{});t.aware=true});const t=h7Big(fs.filter(z=>z.hp>0));if(t)hit(u,t,1.2,{});u.st.atkUp=Math.max(u.st.atkUp||0,3);h7Snd('harp','heavy')}},
 ironapprove:{n:'철벽 결재!',cd:4,tg:'ae',r:4,k:'buff',d:'서류가방을 내려찍어 주변 4칸 적을 3턴 도발하고 2턴간 공격력 감소, 2칸 안 적에게는 128% 피해. 아군 전체에 서류가방 대머리 최대 체력 12% 보호막(3턴), 자신은 3턴간 받는 피해 40% 감소',f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,3);u.defending=true;const fs=h6Fo(u,4);if(D)ufxStart('ironapprove',u,fs[0],h6XY(fs));fs.forEach(t=>{if(!D||cheb(t,u)<=2)hit(u,t,.8,{});if(t.hp>0){t.st.weak=Math.max(t.st.weak||0,2);if(D)dpop(t.id,'도발','crit')}t.aware=true});h6Al(u).forEach(a=>h6Sh(a,u.maxhp*.12,'brief',3));h7Snd('heavy','shield')}},
 stagepeak:{n:'무대의 절정',cd:4,tg:'ae',r:3,k:'atk',d:'맹수의 포효와 함께 주변 3칸 적 전체를 128% 피해로 베고, 가장 강한 적 하나에게 두 번 연속 160%씩 추가 피해(치명타 +20%). 자신 공격력 증가(3턴)',f:u=>{const fs=h6Fo(u,3);if(D)ufxStart('stagepeak',u,fs[0],h6XY(fs));fs.forEach(t=>{hit(u,t,.8,{crit:.1});t.aware=true});const t=h7Big(fs.filter(z=>z.hp>0));if(t)for(let i=0;i<2&&t.hp>0;i++)hit(u,t,1,{crit:.2});u.st.atkUp=Math.max(u.st.atkUp||0,3);h7Snd('slash','heavy',380)}},
 groundfist:{n:'지면 강타',cd:4,tg:'ae',r:3,k:'atk',d:'불꽃 주먹으로 땅을 내려쳐 주변 3칸 적에게 192% 피해 + 3턴 도발, 35% 확률로 1턴 기절(보스 제외). 투지의 불꽃으로 최대 체력 12% 회복, 2턴간 받는 피해 40% 감소, 3턴간 공격력 증가',f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,2);u.defending=true;const fs=h6Fo(u,3);if(D)ufxStart('groundfist',u,fs[0],h6XY(fs));fs.forEach(t=>{hit(u,t,1.2,{});if(t.hp>0&&D)dpop(t.id,'도발','crit');h7Stun(t,.35);t.aware=true});heal(u,u.maxhp*.12);u.st.atkUp=Math.max(u.st.atkUp||0,3);h7Snd('heavy','heavy',300)}},
 curtaincall:{n:'커튼콜',cd:4,tg:'ae',r:3,k:'atk',d:'리본을 두르고 빙글빙글! 주변 3칸 적 전체에 4번 연속 72%씩 피해 + 2턴 둔화. 우아한 춤으로 자신은 2턴간 받는 피해 40% 감소, 3턴간 공격력 증가',f:u=>{const fs=h6Fo(u,3);if(D)ufxStart('curtaincall',u,fs[0],h6XY(fs));fs.forEach(t=>{for(let i=0;i<4&&t.hp>0;i++)hit(u,t,.45,{});if(t.hp>0){t.st.slow=Math.max(t.st.slow||0,2);if(D)dpop(t.id,'둔화','crit')}t.aware=true});u.st.wall=Math.max(u.st.wall||0,2);u.st.atkUp=Math.max(u.st.atkUp||0,3);h7Snd('harp','slash')}},
 thundergrind:{n:'썬더 그라인드',cd:4,tg:'ae',r:4,k:'atk',d:'보드로 질주하며 주변 4칸 적 전체에 2번 연속 72%씩 피해를 주고, 마지막에 번개를 터뜨려 144% 피해 + 25% 확률로 1턴 기절(보스 제외). 자신 공격력 증가(3턴)',f:u=>{const fs=h6Fo(u,4);if(D)ufxStart('thundergrind',u,fs[0],h6XY(fs));fs.forEach(t=>{for(let i=0;i<2&&t.hp>0;i++)hit(u,t,.45,{});if(t.hp>0)hit(u,t,.9,{});h7Stun(t,.25);t.aware=true});u.st.atkUp=Math.max(u.st.atkUp||0,3);h7Snd('slash','heavy',500)}}});
{const C=(n,who,c,col,c2,d0=1700,dt=60)=>({n,who,gen:1,c,dur:UCUT+3600,d0:UCUT+d0,dt,col,c2});
Object.assign(UFX,{bigdeduce:C('범인은 바로 너!','detect',[151,152,153],'#a080ff','#fff4c0',2200,80),dinofriends:C('친구들 소환!','dino',[136,137,138],'#8aa8ff','#fff4d0',1900,70),ironapprove:C('철벽 결재!','brief',[166,167,168],'#a070ff','#fff0c0',1900,50),
 stagepeak:C('무대의 절정','san',[151,152,153],'#ff3a68','#ffe0e8',1900,80),groundfist:C('지면 강타','fight',[166,167,168],'#ff6a28','#fff0c8',1700,50),curtaincall:C('커튼콜','ballet',[148,149,150],'#ff8ac0','#fff0f6',1700,60),thundergrind:C('썬더 그라인드','skate',[151,152,153],'#3a90ff','#fff4a0',1900,60)})}
for(const k of ['bigdeduce','dinofriends','ironapprove','stagepeak','groundfist','curtaincall','thundergrind'])CIRK[k]=1;
/* 마법진·보호막·명중 [칸w,칸h,칸수,바닥y비율,그림폭비율] */
{const C=n=>[268,268,n,.852,.80],H=(n,m='fox')=>[240,232,n,.853,.82,m,1300,130];
 Object.assign(CIRC,{detect:C(12),dino:C(12),brief:C(16),san:C(16),fight:C(16),ballet:C(16),skate:C(16),brief_dome:[240,232,4,.86,.9]});
 Object.assign(HITFX,{detect:H(4),dino:H(4),brief:H(4,'dash'),san:H(4),fight:H(4,'dash'),ballet:H(3),skate:H(3)})}
const H7K=['detect','dino','brief','san','fight','ballet','skate'];
for(const k of H7K){FV[k]='?v=1';ACQIMG[k]=1;SQ7UQ.push(k)}
Object.assign(ACQL,{
 detect:'이 길드에 수상한 냄새가 난다! …감자 냄새였군. 명탐정 대머리, 사건 접수하러 왔다!',
 dino:'안녕~! 여기도 귀여운 몬스터 많아? 다 내 친구 할 거야! 우리, 친구지?',
 brief:'오늘부로 발령받았습니다. 서류는 제가 지키고… 동료도 제가 지키겠습니다.',
 san:'조명, 음악, 관객… 다 준비됐지? 그럼 무대를 시작할게.',
 fight:'주먹 하나로 여기까지 왔다! 이 길드에서 제일 튼튼한 건 이제 나야!',
 ballet:'안녕하세요~ 발끝부터 머리끝까지 우아하게! 오늘부터 이 길드가 제 무대예요!',
 skate:'요! 바람보다 빠른 대머리 등장! 이 마을 언덕, 내가 다 접수한다!'});
/* 기본 공격 그림 (tools/hero7cut.py atk7) */
Object.assign(BFXS,{detect_sl:[140,103],dino_pr:[140,83],brief_pr:[140,88],san_sl:[140,108],fight_pr:[140,81],ballet_sl:[140,74],skate_sl:[140,92]});
Object.assign(BFXM,{detect_h:[200,192,4],dino_h:[200,162,4],brief_h:[200,144,4],san_h:[200,150,4],fight_h:[200,194,4],ballet_h:[200,143,3],skate_h:[200,164,3]});
Object.assign(BFXJ,{baldtective:{sl:'detect_sl',h:'detect_h',c:'burst_star'},dinofriend:{pr:'dino_pr',h:'dino_h',c:'burst_star'},officeguard:{pr:'brief_pr',h:'ring_b',c:'burst_p',big:1},stagedagger:{sl:'san_sl',h:'slash_p',c:'burst_f',big:1},
 fistguard:{pr:'fight_pr',h:'fight_h',c:'burst_f',big:1},ribbondance:{sl:'ballet_sl',h:'ballet_h',c:'burst_p',big:1},thunderboard:{sl:'skate_sl',h:'skate_h',c:'burst_star',big:1}});
/* 2초월 고유 특성 (27b-tr2) */
Object.assign(TR2,{
 detect:{n:'예리한 관찰',d:k=>`보스와 방어력이 감소한 적에게 주는 피해 +${tr2P(22,k)}%`,atk(u,t,c){return h7Boss(t)||t.st&&t.st.armBreak?{m:1+.22*c}:null}},
 dino:{n:'인형은 내 친구',d:k=>`체력 50% 이상일 때 주는 피해 +${tr2P(18,k)}%`,atk(u,t,c){return u.hp/u.maxhp>=.5?{m:1+.18*c}:null}},
 brief:{n:'야근 수당',d:k=>`도발 중 받는 피해 -${tr2P(20,k)}%`,red(t,a,v,c){return t.st&&t.st.taunt?.2*c:0}},
 san:{n:'앙코르 무대',d:k=>`궁극기 뒤 2턴간 주는 피해 +${tr2P(28,k)}%`,ult(u,c){tr2S(u).t=2},turn(u){const S=tr2S(u);if(S.t)S.t--},atk(u,t,c){return tr2S(u).t?{m:1+.28*c}:null}},
 fight:{n:'끈기와 체력',d:k=>`체력 50% 이하일 때 받는 피해 -${tr2P(18,k)}%, 주는 피해 +${tr2P(20,k)}%`,red(t,a,v,c){return Math.max(0,t.hp)/t.maxhp<=.5?.18*c:0},atk(u,t,c){return u.hp/u.maxhp<=.5?{m:1+.2*c}:null}},
 ballet:{n:'우아한 스텝',d:k=>`둔화된 적에게 주는 피해 +${tr2P(18,k)}%, 받는 피해 -${tr2P(8,k)}%`,atk(u,t,c){return t.st&&t.st.slow?{m:1+.18*c}:null},red(t,a,v,c){return .08*c}},
 skate:{n:'가속도',d:k=>`층에서 첫 행동 뒤 턴마다 피해 +${tr2P(4,k)}% (최대 5번)`,start(u){tr2S(u).n=0},turn(u){const S=tr2S(u);S.n=Math.min(5,(S.n||0)+1)},atk(u,t,c){return{m:1+.04*c*(tr2S(u).n||0)}}}});
