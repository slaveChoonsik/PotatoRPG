/* ===== 새 용병 9명 (2026-12-27 사용자 그림·설정) =====
 롯데월드 전용 드랍(drop:'lotte'): 아이 ai ★5 힐러 · 퍼레이드 대머리 parade ★4 탱커 · 풍선든 대머리 balloon ★3 서포터 · 롯데월드 대머리 lotteb ★3 버퍼
 건대부고 전용 드랍(drop:'school'): 교복 대머리 uniform ★4 서포터 · 체육복 대머리 gym ★4 탱커
 최종 맵 드랍(drop:'final', 맵 미정 → 지금은 얻는 곳 없음): 천사 대머리 angel4 ★4 서포터
 어디서나(일반 영웅과 같이 소환권·연성): 래퍼 대머리 rapper ★4 딜러 · 한복 대머리 hanbok ★4 탱커
 UNIQ·JOBS·UQQK 는 01-core, 그림은 tools/hero9cut.py(도트·얼굴·전신·획득·마법진·보호막·명중), 소리는 15-skills-traits 의 UT.
 설정표의 스킬 3개는 이 게임 구조(용병마다 궁극기 1개)에 맞춰 궁극기 하나로 합쳤음. 아이 스킬은 사용자 지시로 Claude가 정함. 수치는 Claude 제안값(임시).
 궁극기 아이콘 그림은 없음 → 얼굴로 대신(다른 용병과 같은 방식). */
Object.assign(SK,{
 starlive:{n:'스타라이트 라이브',cd:4,tg:'aa',k:'heal',d:'무대 마법진을 펼쳐 아군 전체를 공격력 260%만큼 회복하고 나쁜 상태를 하나씩 해제. 3턴 지속 회복(공격력 50%) + 아이 공격력 130% 보호막(3턴), 아군 전체 공격력 증가(3턴)',f:u=>{const L=h6Al(u);if(D)ufxStart('starlive',u,null,{});L.forEach(a=>{h6Cl(a);heal(a,u.atk*2.6);a.st.regen={t:3,v:Math.round(u.atk*.5)};h6Sh(a,u.atk*1.3,'ai',3);a.st.atkUp=Math.max(a.st.atkUp||0,3)});try{SFX.play('harp');setTimeout(()=>SFX.play('genesis'),700)}catch(e){}}},
 paradefinale:{n:'축제의 피날레',cd:4,tg:'ae',r:4,k:'buff',d:'퍼레이드 개막! 주변 4칸 적을 3턴 도발하고 자신은 3턴간 받는 피해 40% 감소. 아군 전체 최대 체력 12% 회복 + 나쁜 상태 하나 해제 + 2턴간 받는 피해 감소',f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,3);u.defending=true;const fs=h6Fo(u,4);if(D)ufxStart('paradefinale',u,null,h6XY(fs));fs.forEach(t=>{t.aware=true;if(D)dpop(t.id,'도발','crit')});h6Al(u).forEach(a=>{h6Cl(a);heal(a,a.maxhp*.12);if(a!==u)a.st.wall=Math.max(a.st.wall||0,2)});try{SFX.play('heavy');setTimeout(()=>SFX.play('shield'),500)}catch(e){}}},
 balloonparty:{n:'풍선 대작전',cd:4,tg:'ae',r:4,k:'buff',d:'아군 전체 공격력 증가(3턴). 체력이 가장 낮은 아군에게 공격력 160% 풍선 방벽(3턴). 가장 가까운 적(4칸 안) 하나를 풍선에 매달아 1턴 기절시키고 128% 피해',f:u=>{const L=h6Al(u),fs=h6Fo(u,4).sort((p,q)=>cheb(p,u)-cheb(q,u)),t=fs[0];if(D)ufxStart('balloonparty',u,t,h6XY(t?[t]:[]));L.forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,3)});const w=h6Low(L);if(w)h6Sh(w,u.atk,'balloon',3);if(t){hit(u,t,.8,{});if(t.hp>0&&!(EN[t.type]&&EN[t.type].boss)){t.st.stun=Math.max(t.st.stun||0,1);if(D)dpop(t.id,'둥실~','crit')}t.aware=true}try{SFX.play('buff');setTimeout(()=>SFX.play('harp'),400)}catch(e){}}},
 dreamcastle:{n:'드림 캐슬 퍼레이드',cd:4,tg:'ae',r:3,k:'buff',d:'아군 전체 공격력 증가(3턴) + 3턴 지속 회복(공격력 64%). 주변 3칸 적에게 축포 128% 피해 + 2턴간 공격력 감소',f:u=>{const fs=h6Fo(u,3);if(D)ufxStart('dreamcastle',u,fs[0],h6XY(fs));h6Al(u).forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,3);a.st.regen={t:3,v:Math.round(u.atk*.4)}});fs.forEach(t=>{hit(u,t,.8,{});if(t.hp>0){t.st.weak=Math.max(t.st.weak||0,2);if(D)dpop(t.id,'공격↓','crit')}t.aware=true});try{SFX.play('buff');setTimeout(()=>SFX.play('genesis'),500)}catch(e){}}},
 campusfest:{n:'캠퍼스 페스티벌',cd:4,tg:'aa',k:'heal',d:'열공 버프! 아군 전체 공격력 증가(3턴), 공격력 150%만큼 회복하고 나쁜 상태를 하나씩 해제. 카페인 충전으로 아군 전체 궁극기 게이지 +20%',f:u=>{if(D)ufxStart('campusfest',u,null,{});h6Al(u).forEach(a=>{h6Cl(a);heal(a,u.atk*1.5);a.st.atkUp=Math.max(a.st.atkUp||0,3);if(a!==u)a.gauge=Math.min(100,(a.gauge||0)+20)});try{SFX.play('buff');setTimeout(()=>SFX.play('harp'),400)}catch(e){}}},
 fulltackle:{n:'전력 태클',cd:4,tg:'ae',r:3,k:'atk',d:'"한 번 더!" 주변 3칸 적에게 192% 피해 + 3턴 도발 + 2턴간 방어력 감소. 자신은 최대 체력 18% 회복하고 2턴간 받는 피해 40% 감소',f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,2);u.defending=true;const fs=h6Fo(u,3);if(D)ufxStart('fulltackle',u,fs[0],h6XY(fs));fs.forEach(t=>{hit(u,t,1.2,{});if(t.hp>0){t.st.armBreak=Math.max(t.st.armBreak||0,2);if(D)dpop(t.id,'도발','crit')}t.aware=true});heal(u,u.maxhp*.18);try{SFX.play('heavy');setTimeout(()=>SFX.play('slash'),350)}catch(e){}}},
 sanctuary:{n:'성역의 빛',cd:4,tg:'aa',k:'heal',d:'아군 전체를 공격력 190%만큼 회복하고 나쁜 상태를 하나씩 해제. 공격력 120% 수호의 보호막(3턴) + 2턴간 받는 피해 40% 감소 + 3턴 지속 회복(공격력 30%)',f:u=>{if(D)ufxStart('sanctuary',u,null,{});h6Al(u).forEach(a=>{h6Cl(a);heal(a,u.atk*1.9);h6Sh(a,u.atk*1.2,'angel4',3);a.st.wall=Math.max(a.st.wall||0,2);a.st.regen={t:3,v:Math.round(u.atk*.3)}});try{SFX.play('harp');setTimeout(()=>SFX.play('shield'),500)}catch(e){}}},
 showtime:{n:'쇼타임!',cd:4,tg:'ae',r:4,k:'atk',d:'비트 폭격! 주변 4칸 적 전체에 3번 연속 112%씩 피해(치명타 +15%) + 2턴간 방어력 감소. 플로우 업으로 자신 공격력 증가(3턴)',f:u=>{const fs=h6Fo(u,4);if(D)ufxStart('showtime',u,fs[0],h6XY(fs));fs.forEach(t=>{for(let i=0;i<3&&t.hp>0;i++)hit(u,t,.7,{crit:.15});if(t.hp>0){t.st.armBreak=Math.max(t.st.armBreak||0,2);if(D)dpop(t.id,'방어↓','crit')}t.aware=true});u.st.atkUp=Math.max(u.st.atkUp||0,3);try{SFX.play('buff');setTimeout(()=>SFX.play('slash'),300);setTimeout(()=>SFX.play('slash'),600)}catch(e){}}},
 moonfeast:{n:'달빛 연회',cd:4,tg:'ae',r:3,k:'atk',d:'만개하는 춤! 주변 3칸 적을 3턴 도발하고 160% 피해 + 2턴간 공격력 감소. 꽃비의 수호로 아군 전체에 한복 대머리 최대 체력 12% 보호막(3턴), 체력이 가장 낮은 아군은 나쁜 상태 하나 해제',f:u=>{u.st.taunt=3;u.defending=true;const fs=h6Fo(u,3);if(D)ufxStart('moonfeast',u,fs[0],h6XY(fs));fs.forEach(t=>{hit(u,t,1,{});if(t.hp>0){t.st.weak=Math.max(t.st.weak||0,2);if(D)dpop(t.id,'도발','crit')}t.aware=true});const L=h6Al(u);L.forEach(a=>h6Sh(a,u.maxhp*.12,'hanbok',3));const w=h6Low(L);if(w)h6Cl(w);try{SFX.play('harp');setTimeout(()=>SFX.play('shield'),500)}catch(e){}}}});
Object.assign(UFX,{
 starlive:{n:'스타라이트 라이브',who:'ai',gen:1,ally:1,c:[148,149,150],dur:UCUT+3600,d0:UCUT+1700,dt:60,col:'#b48aff',c2:'#fff0fa'},
 paradefinale:{n:'축제의 피날레',who:'parade',gen:1,c:[166,167,168],dur:UCUT+3600,d0:UCUT+1500,dt:50,col:'#ff9ad0',c2:'#fff4d0'},
 balloonparty:{n:'풍선 대작전',who:'balloon',gen:1,c:[136,137,138],dur:UCUT+3200,d0:UCUT+1500,dt:50,col:'#70c0ff',c2:'#fff4d0'},
 dreamcastle:{n:'드림 캐슬 퍼레이드',who:'lotteb',gen:1,c:[148,149,150],dur:UCUT+3200,d0:UCUT+1500,dt:50,col:'#ffd060',c2:'#fff0f4'},
 campusfest:{n:'캠퍼스 페스티벌',who:'uniform',gen:1,ally:1,c:[136,137,138],dur:UCUT+3600,d0:UCUT+1500,dt:50,col:'#c090ff',c2:'#fff4d0'},
 fulltackle:{n:'전력 태클',who:'gym',gen:1,c:[166,167,168],dur:UCUT+3600,d0:UCUT+1500,dt:50,col:'#70a0ff',c2:'#fff4d0'},
 sanctuary:{n:'성역의 빛',who:'angel4',gen:1,ally:1,c:[136,137,138],dur:UCUT+3600,d0:UCUT+1500,dt:50,col:'#ffe27a',c2:'#fffaf0'},
 showtime:{n:'쇼타임!',who:'rapper',gen:1,c:[151,152,153],dur:UCUT+3600,d0:UCUT+1700,dt:60,col:'#d060ff',c2:'#f6e8ff'},
 moonfeast:{n:'달빛 연회',who:'hanbok',gen:1,c:[148,149,150],dur:UCUT+3600,d0:UCUT+1600,dt:60,col:'#ffb0d0',c2:'#fff4fa'}});
for(const k of ['starlive','paradefinale','balloonparty','dreamcastle','campusfest','fulltackle','sanctuary','showtime','moonfeast'])CIRK[k]=1;
/* 마법진(16장, ★3은 12장)·보호막 돔·명중: [칸w,칸h,칸수,바닥y비율,그림폭비율] (tools/hero9cut.py 출력 크기) */
{const C16=[268,268,16,.84,.92],C12=[268,268,12,.84,.92],DM=[240,232,4,.86,.9];
 Object.assign(CIRC,{ai:C16,parade:C16,balloon:C12,lotteb:C12,uniform:C16,gym:C16,angel4:C16,rapper:C16,hanbok:C16,ai_dome:DM,parade_dome:DM,balloon_dome:DM,angel4_dome:DM,hanbok_dome:DM});
 Object.assign(HITFX,{gym:[240,232,4,.86,.9,'dash',1300,130],rapper:[240,232,4,.86,.9,'fox',1300,130],hanbok:[240,232,4,.86,.9,'fox',1300,130]})}
const H9K=['ai','parade','balloon','lotteb','uniform','gym','angel4','rapper','hanbok'];
for(const k of H9K){FV[k]='?v=1';ACQIMG[k]=1;if(k!=='ai')SQ7UQ.push(k)}
Object.assign(ACQL,{
 ai:'무대 조명이 켜졌네요. …오늘부터 여러분 곁에서 노래할게요. 끝까지, 같이 가요.',
 parade:'퍼레이드 대머리 등장~! 축제가 있는 곳이라면 어디든! 오늘부터 이 길드가 내 무대야!',
 balloon:'풍선 하나 받아요! 터뜨리면 안 돼요~ 오늘부터 같이 놀아요!',
 lotteb:'꿈과 환상의 나라에서 왔어요! 이 길드에도 퍼레이드를 열어 드릴게요!',
 uniform:'중앙대 재학생…일걸요? 과제랑 축제 사이에서 시간 내서 왔어요! 열공 버프 필요하면 말해요!',
 gym:'체육부 주장 합류! 체력은 거짓말 안 해! 자, 한 번 더!',
 angel4:'하늘에서 내려왔어요. …진짜예요! 다치지 않게 제가 지켜 줄게요.',
 rapper:'비트 깔아 줘. 이 길드 무대, 오늘부터 내가 접수한다.',
 hanbok:'설빔 곱게 차려입고 왔어요. 꽃비가 내리면 제 춤도 시작이에요.'});
/* 기본 공격: 날아가는 것·맞는 자리 (기존 그림을 같이 씀) */
Object.assign(BFXJ,{idolheal:{pr:'raf_pr',h:'raf_hit',c:'burst_p'},paradeguard:{sl:'fix_sl',h:'fix_hit',c:'burst_f',big:1},balloonsup:{pr:'cm_p',h:'smi_hit',c:'burst_star'},dreamparade:{pr:'cm_p',h:'smi_hit',c:'burst_star'},
 studybuff:{pr:'sch_pr',h:'sch_hit',c:'burst_p'},gymguard:{sl:'fix_sl',h:'fix_hit',c:'burst_f',big:1},angelguard:{pr:'nur_pr',h:'nur_hit',c:'burst_star'},beatrapper:{pr:'raf_pr',h:'raf_hit',c:'burst_p'},hanbokguard:{sl:'mec_sl',h:'slash_p',c:'burst_p',big:1}});
/* 전용 드랍·아직 얻는 곳 없는 용병은 소환권에서 제외 */
SUMX.push('ai','parade','balloon','lotteb','uniform','gym','angel4');
Object.assign(DXDROP,{lotte:'롯데월드',school:'건대부고',final:'최종 맵(미정)'});
/* 2초월 고유 특성 (27b-tr2) */
Object.assign(TR2,{
 ai:{n:'앙코르',d:k=>`회복량 +${tr2P(20,k)}%`,heal(u,t,amt,c){return 1+.2*c}},
 parade:{n:'행진의 리듬',d:k=>`도발 중 받는 피해 -${tr2P(20,k)}%`,red(t,a,v,c){return t.st&&t.st.taunt?.2*c:0}},
 balloon:{n:'풍선 쿠션',d:k=>`${k>=1?3:4}턴마다 가장 약한 아군에게 공격력 60% 보호막`,turn(u,c){const S=tr2S(u);S.n=(S.n||0)+1;if(S.n<(c>=1?3:4))return;const a=h6Low(tr2A());if(!a)return;S.n=0;h6Sh(a,u.atk*.6,'balloon',2);tr2Pop(a,'풍선 쿠션')}},
 lotteb:{n:'퍼레이드 스타',d:k=>`층 시작 때 아군 전체 공격력 증가 ${k>=1?3:2}턴`,start(u,c){tr2A().forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,c>=1?3:2)})}},
 uniform:{n:'벼락치기',d:k=>`궁극기 뒤 자신 회복량·피해 +${tr2P(25,k)}%(2턴)`,ult(u,c){tr2S(u).t=2},turn(u){const S=tr2S(u);if(S.t)S.t--},atk(u,t,c){return tr2S(u).t?{m:1+.25*c}:null},heal(u,t,amt,c){return tr2S(u).t?1+.25*c:1}},
 gym:{n:'체력 단련',d:k=>`턴이 끝날 때마다 최대 체력 ${(2*k).toFixed(1)}% 회복`,turn(u,c){if(u.hp>0&&u.hp<u.maxhp)u.hp=Math.min(u.maxhp,u.hp+Math.round(u.maxhp*.02*c))}},
 angel4:{n:'수호의 가호',d:k=>`보호막을 가진 아군이 받는 피해 -${tr2P(15,k)}%`,red(t,a,v,c){return t.st&&t.st.shield&&t.st.shield.v>0?.15*c:0}},
 rapper:{n:'플로우 업',d:k=>`피해 +${tr2P(10,k)}%, 방어력이 감소한 적에게는 +${tr2P(25,k)}%`,atk(u,t,c){return{m:1+(t.st&&t.st.armBreak?.25:.1)*c}}},
 hanbok:{n:'꽃비의 수호',d:k=>`체력 50% 이하일 때 받는 피해 -${tr2P(25,k)}%`,red(t,a,v,c){return Math.max(0,t.hp)/t.maxhp<=.5?.25*c:0}}});
