/* ===== 새 ★3 대머리 8명 (2026-12-28 사용자 그림·설정) =====
 탐정 sherlock(딜러·빛, 루페) · 트로트 trot(딜러·매혹) · 게이머 gamer(딜러·번개) · 요리사 chefb(딜러·불) ·
 궁수 archb(딜러·바람) · 달빛 마법소녀 moonmg(힐러·빛) · 짝퉁 하트궁수 cupid(원거리 딜러·불) · 턱시도 총잡이 tuxgun(원거리 딜러).
 키는 이미 있는 이름(moon 등)과 겹치지 않게 지음. 전부 일반 영웅(소환권·연성).
 UNIQ·JOBS·UQQK 는 01-core, 소리 15 UT, 그림 tools/hero9cut.py (원본 /home/claude/h3_키/src, 이펙트 시트 1장을 마법진·명중에 같이 씀).
 설정 스킬 3개는 궁극기 하나로. ★3이라 ★4보다 배율을 낮춤. 수치·2초월·대사는 Claude 제안(임시). 설명의 피해 %는 코드 배율 × 1.6. */
{const bs=t=>!!(t.boss||(EN[t.type]&&EN[t.type].boss)),big=L=>L.filter(t=>t.hp>0).sort((a,b)=>(bs(b)-bs(a))||b.hp-a.hp)[0],
 snd=(a,b,c)=>{try{SFX.play(a);setTimeout(()=>SFX.play(b),350);if(c)setTimeout(()=>SFX.play(c),900)}catch(e){}},
 stn=(t,p)=>{if(t.hp>0&&!bs(t)&&Math.random()<p){t.st.stun=Math.max(t.st.stun||0,1);if(D)dpop(t.id,'기절','crit')}},
 go=(k,u,r)=>{const fs=h6Fo(u,r);if(D)ufxStart(k,u,fs[0],h6XY(fs));return fs};
Object.assign(SK,{
 culprit:{n:'범인 지목!',cd:4,tg:'ae',r:4,k:'atk',d:'단서 포착·추리 전개·범인 지목. 주변 4칸 적 전체의 방어력을 2턴 낮추고 48% 피해, 가장 강한 적 하나에게는 약점을 찔러 176% 추가 피해',
  f:u=>{const fs=go('culprit',u,4);fs.forEach(t=>{t.st.armBreak=Math.max(t.st.armBreak||0,2);if(t.hp>0)hit(u,t,.3,{});t.aware=true});const b=big(fs);if(b)hit(u,b,1.1,{crit:.2});snd('cut','slash','holy')}},
 trotfest:{n:'트로트 페스티벌!',cd:4,tg:'ae',r:4,k:'atk',d:'트로트 한 소절·앵콜·페스티벌. 주변 4칸 적 전체에 112% 피해, 일반 몹은 25% 확률로 1턴 혼란(행동 불가). 아군 전체 2턴간 공격력 증가',
  f:u=>{const fs=go('trotfest',u,4);fs.forEach(t=>{if(t.hp>0)hit(u,t,.7,{});stn(t,.25);t.aware=true});h6Al(u).forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,2)});snd('harp','star','genesis')}},
 gameover:{n:'게임 오버!',cd:4,tg:'ae',r:4,k:'atk',d:'집중 모드로 3턴간 자신의 공격력을 올린 뒤 필살기 발사. 주변 4칸 적 전체에 128% 피해, 일반 몹은 20% 확률로 1턴 기절',
  f:u=>{u.st.atkUp=Math.max(u.st.atkUp||0,3);const fs=go('gameover',u,4);fs.forEach(t=>{if(t.hp>0)hit(u,t,.8,{});stn(t,.2);t.aware=true});snd('bolt','slash','genesis')}},
 chefblast:{n:'특제 요리 폭발!',cd:4,tg:'ae',r:3,k:'atk',d:'불맛 볶음·셰프의 요리·특제 요리. 주변 3칸 적 전체에 120% 피해 + 2턴 화상(매 턴 공격력 30%). 아군 전체를 공격력 80%만큼 회복하고 2턴간 공격력 증가',
  f:u=>{const fs=go('chefblast',u,3);fs.forEach(t=>{if(t.hp>0)hit(u,t,.75,{});if(t.hp>0)t.st.burn={t:2,d:Math.round(u.atk*.3)};t.aware=true});h6Al(u).forEach(a=>{heal(a,u.atk*.8);a.st.atkUp=Math.max(a.st.atkUp||0,2)});snd('fire','slash','heavy')}},
 arrowrain:{n:'화살비!',cd:4,tg:'ae',r:5,k:'atk',d:'연속 사격·정밀 조준·화살비. 주변 5칸 적 전체에 72%씩 2번 피해, 가장 강한 적은 2턴 방어력 감소',
  f:u=>{const fs=go('arrowrain',u,5);fs.forEach(t=>{for(let i=0;i<2&&t.hp>0;i++)hit(u,t,.45,{});t.aware=true});const b=big(fs);if(b)b.st.armBreak=Math.max(b.st.armBreak||0,2);snd('slash','slash','cut')}},
 moonsong:{n:'반짝이는 응원',cd:4,tg:'aa',k:'heal',d:'달빛 치유·별빛 보호막·반짝이는 응원. 아군 전체를 공격력 160%만큼 회복하고 나쁜 상태를 하나씩 해제, 공격력 70% 보호막(3턴) + 2턴간 공격력 증가',
  f:u=>{if(D)ufxStart('moonsong',u,null,{});h6Al(u).forEach(a=>{h6Cl(a);heal(a,u.atk*1.6);h6Sh(a,u.atk*.7,'angel4',3);a.st.atkUp=Math.max(a.st.atkUp||0,2)});snd('harp','holy','genesis')}},
 fakeheart:{n:'짝퉁 하트 불꽃',cd:4,tg:'ae',r:4,k:'atk',d:'하트 화살·어설픈 연사·짝퉁 하트 불꽃. 주변 4칸 적 전체에 64%씩 2번 피해 + 2턴 화상(매 턴 공격력 25%)',
  f:u=>{const fs=go('fakeheart',u,4);fs.forEach(t=>{for(let i=0;i<2&&t.hp>0;i++)hit(u,t,.4,{});if(t.hp>0)t.st.burn={t:2,d:Math.round(u.atk*.25)};t.aware=true});snd('fire','slash','fire')}},
 tuxvolley:{n:'품격 있는 연사',cd:4,tg:'ae',r:4,k:'atk',d:'신사의 한 발·재빠른 사격·품격 있는 연사. 주변 4칸 적 전체에 56%씩 3번 피해',
  f:u=>{const fs=go('tuxvolley',u,4);fs.forEach(t=>{for(let i=0;i<3&&t.hp>0;i++)hit(u,t,.35,{});t.aware=true});snd('cut','cut','cut')}}});
const C=(n,who,c,col,c2)=>({n,who,gen:1,c,dur:UCUT+3600,d0:UCUT+1700,dt:60,col,c2});
Object.assign(UFX,{culprit:C('범인 지목!','sherlock',[175,171,162],'#ffcf4a','#fff6d8'),trotfest:C('트로트 페스티벌!','trot',[184,185,186],'#ff7ad8','#fff0fb'),
 gameover:C('게임 오버!','gamer',[184,185,186],'#b46cff','#f4eaff'),chefblast:C('특제 요리 폭발!','chefb',[178,180,177],'#ff7a28','#fff0d0'),
 arrowrain:C('화살비!','archb',[146,173,148],'#6ee04a','#f0ffe8'),moonsong:C('반짝이는 응원','moonmg',[174,175,170],'#c8a8ff','#fff8e8'),
 fakeheart:C('짝퉁 하트 불꽃','cupid',[178,180,177],'#ff5a5a','#fff0e8'),tuxvolley:C('품격 있는 연사','tuxgun',[160,167,169],'#ffd36a','#fff8e0')});
const KS=['sherlock','trot','gamer','chefb','archb','moonmg','cupid','tuxgun'];
for(const k of ['culprit','trotfest','gameover','chefblast','arrowrain','moonsong','fakeheart','tuxvolley'])CIRK[k]=1;
for(const k of KS){CIRC[k]=[268,268,12,.84,.92];HITFX[k]=[240,232,4,.86,.9,'fox',1300,130];FV[k]='?v=1';ACQIMG[k]=1;SQ7UQ.push(k)}
Object.assign(ACQL,{sherlock:'흠흠, 이 길드에서 사건의 냄새가 나는군요. 범인은… 아니, 아직은 비밀입니다!',
 trot:'자~ 오늘도 한 곡 뽑아 볼까요! 이 길드, 제가 흥으로 꽉 채워 드리겠습니다!',
 gamer:'오, 새 맵이다! 여기 보스는 몇 판이면 깨요? 저 게임 진짜 잘해요!',
 chefb:'배고프죠? 걱정 마세요! 오늘부터 이 길드 밥은 제가 책임집니다!',
 archb:'숲에서 왔어요! 과녁이 어디든, 한 발에 맞혀 드릴게요!',
 moonmg:'달빛의 이름으로~ 다친 사람은 전부 제가 고쳐 줄게요!',
 cupid:'봐라, 이 완벽한 하트 대천사의 모습을! …뭐? 날개가 좀 작다고?',
 tuxgun:'후… 첫 의뢰부터 품격 있게 가 보도록 하지.'});
Object.assign(BFXJ,{cluesleuth:{pr:'ob_gold',h:'star_g',c:'burst_g'},trotstar:{pr:'cm_p',h:'smi_hit',c:'burst_star'},gamerpro:{pr:'cm_p',h:'slash_p',c:'burst_p'},
 chefcook:{sl:'sl_o',h:'fire',c:'burst_f'},forestarcher:{pr:'ar_g',h:'leaf',c:'burst_gr'},moonheal:{pr:'cm_p',h:'smi_hit',c:'burst_star'},
 cupidfake:{pr:'cm_f',h:'fire',c:'burst_f'},tuxshot:{pr:'ob_gold',h:'star_g',c:'burst_g'}});
Object.assign(TR2,{
 sherlock:{n:'날카로운 관찰',d:k=>`방어력 감소인 적에게 주는 피해 +${tr2P(20,k)}%`,atk(u,t,c){return t.st&&t.st.armBreak?{m:1+.2*c}:null}},
 trot:{n:'꺾이는 가락',d:k=>`주는 피해 +${tr2P(10,k)}%, 기절한 적에게는 +${tr2P(25,k)}%`,atk(u,t,c){return{m:1+(t.st&&t.st.stun?.25:.1)*c}}},
 gamer:{n:'풀콤보',d:k=>`공격력이 오른 동안 주는 피해 +${tr2P(18,k)}%`,atk(u,t,c){return u.st&&u.st.atkUp?{m:1+.18*c}:null}},
 chefb:{n:'불맛의 비결',d:k=>`화상인 적에게 주는 피해 +${tr2P(20,k)}%`,atk(u,t,c){return t.st&&t.st.burn?{m:1+.2*c}:null}},
 archb:{n:'숲의 눈',d:k=>`치명타 확률 +${tr2P(10,k)}%`,atk(u,t,c){return{c:.1*c}}},
 moonmg:{n:'만월의 축복',d:k=>`주는 회복량 +${tr2P(12,k)}%`,heal(u,t,amt,c){return 1+.12*c}},
 cupid:{n:'근자감',d:k=>`주는 피해 +${tr2P(12,k)}%`,atk(u,t,c){return{m:1+.12*c}}},
 tuxgun:{n:'흐트러지지 않는 품격',d:k=>`체력이 가득한 적에게 주는 피해 +${tr2P(30,k)}%`,atk(u,t,c){return t.hp>=t.maxhp?{m:1+.3*c}:null}}})}
