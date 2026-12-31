/* ===== 새 용병 5명 (2026-12-29 사용자 그림·설정) =====
 소넷 sonnet ★5 힐러(꽃·자연, 장미 지팡이) · 나비 요정 대머리 bfairy ★3 마법 딜러(빛) · 학자 대머리 scholarb ★3 마법 딜러(어둠, 금테 안경 —
 이미 있는 ★3 「학자 대머리」 scholar 와 이름이 같음, 사용자 확인 대기) · 북부대공 대머리 duke ★3 근접 딜러(빛) · 테크웨어 대머리 techw ★3 민첩 딜러(번개).
 전부 일반 영웅(소환권·연성). UNIQ·JOBS·UQQK 는 01-core, 소리 15 UT, 돔 18-fx DP, 그림 tools/hero9cut.py (원본 /home/claude/h5_sonnet·h3_키/src).
 설정 스킬 3개는 궁극기 하나로. 소넷 칭호·대사, 모든 수치·2초월·획득 대사는 Claude 제안(임시). 설명의 피해 %는 코드 배율 × 1.6(회복은 그대로). */
{const bs=t=>!!(t.boss||(EN[t.type]&&EN[t.type].boss)),big=L=>L.filter(t=>t.hp>0).sort((a,b)=>(bs(b)-bs(a))||b.hp-a.hp)[0],
 snd=(a,b,c)=>{try{SFX.play(a);setTimeout(()=>SFX.play(b),350);if(c)setTimeout(()=>SFX.play(c),900)}catch(e){}},
 stn=(t,p)=>{if(t.hp>0&&!bs(t)&&Math.random()<p){t.st.stun=Math.max(t.st.stun||0,1);if(D)dpop(t.id,'매혹','crit')}},
 go=(k,u,r)=>{const fs=h6Fo(u,r);if(D)ufxStart(k,u,fs[0],h6XY(fs));return fs};
Object.assign(SK,{
 lifebloom:{n:'만개하는 생명의 나무',cd:4,tg:'aa',k:'heal',d:'씨앗·덩굴·생명의 나무. 아군 전체를 공격력 220%만큼 회복하고 나쁜 상태를 모두 해제, 공격력 100% 꽃잎 보호막(3턴) + 3턴간 공격력 증가',
  f:u=>{if(D)ufxStart('lifebloom',u,null,{});h6Al(u).forEach(a=>{h6Cl(a);h6Cl(a);heal(a,u.atk*2.2);h6Sh(a,u.atk*1,'sonnet',3);if(a.st.shield&&a.st.shield.src==='sonnet')a.st.shield.at=performance.now()+LBHIT-UCUT;a.st.atkUp=Math.max(a.st.atkUp||0,3)});try{SFX.play('harp');setTimeout(()=>SFX.play('holy'),1300);setTimeout(()=>SFX.play('genesis'),LBHIT-UCUT)}catch(e){}}/* 2026-12-31 사용자 「나무가 다 자란 뒤 타격」: 회복 숫자·보호막·명중 그림·큰 소리를 나무가 다 자란 때(LBHIT)로 */},
 fairyfest:{n:'나비의 향연!',cd:4,tg:'ae',r:4,k:'atk',d:'나비 날개·요정의 가호·나비의 향연. 주변 4칸 적 전체에 112% 피해, 일반 몹은 25% 확률로 1턴 매혹(행동 불가). 체력이 가장 낮은 아군을 공격력 90%만큼 회복하고 2턴간 공격력 증가',
  f:u=>{const fs=go('fairyfest',u,4);fs.forEach(t=>{if(t.hp>0)hit(u,t,.7,{});stn(t,.25);t.aware=true});const lo=h6Al(u).filter(a=>a.hp>0).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0];if(lo){heal(lo,u.atk*.9);lo.st.atkUp=Math.max(lo.st.atkUp||0,2)}snd('star','harp','buff')}},
 grandtheory:{n:'완성된 이론!',cd:4,tg:'ae',r:4,k:'atk',d:'지식의 탄환·연구 노트·완성된 이론. 주변 4칸 적 전체에 120% 피해, 50% 확률로 2턴 방어력 감소. 아군 전체 2턴간 공격력 증가',
  f:u=>{const fs=go('grandtheory',u,4);fs.forEach(t=>{if(t.hp>0)hit(u,t,.75,{});if(Math.random()<.5)t.st.armBreak=Math.max(t.st.armBreak||0,2);t.aware=true});h6Al(u).forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,2)});snd('holy','bolt','heavy')}},
 dukedance:{n:'대공의 검무!',cd:4,tg:'ae',r:3,k:'atk',d:'대공의 참격·북부의 위엄·대공의 검무. 주변 3칸 적 전체에 56%씩 3번 피해, 30% 확률로 2턴 방어력 감소. 아군 전체 2턴간 공격력 증가',
  f:u=>{const fs=go('dukedance',u,3);fs.forEach(t=>{for(let i=0;i<3&&t.hp>0;i++)hit(u,t,.35,{});if(Math.random()<.3)t.st.armBreak=Math.max(t.st.armBreak||0,2);t.aware=true});h6Al(u).forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,2)});snd('slash','slash','holy')}},
 lockon:{n:'타겟 락온!',cd:4,tg:'ae',r:4,k:'atk',d:'고속 절단·오버클럭·타겟 락온. 3턴간 자신의 공격력을 올리고, 주변 4칸 적 전체를 표식(3턴 방어력 감소)한 뒤 64%씩 2번 피해. 가장 강한 적에게 96% 추가 피해',
  f:u=>{u.st.atkUp=Math.max(u.st.atkUp||0,3);const fs=go('lockon',u,4);fs.forEach(t=>{t.st.armBreak=Math.max(t.st.armBreak||0,3);for(let i=0;i<2&&t.hp>0;i++)hit(u,t,.4,{});t.aware=true});const b=big(fs);if(b&&b.hp>0)hit(u,b,.6,{crit:.15});snd('bolt','cut','slash')}}});
/* 소넷 나무가 다 자라는 때: 원 그림 21장면 중 16번째(새 그림 5번째 장면). ultCirc는 (길이-0.52초)를 장면 수로 나눠 넘기므로 길이 4.2초 → 약 2.94초 */
var LBHIT=UCUT+2950;
const C=(n,who,c,col,c2,o={})=>Object.assign({n,who,gen:1,c,dur:UCUT+3600,d0:UCUT+1700,dt:60,col,c2},o);
Object.assign(UFX,{lifebloom:C('만개하는 생명의 나무','sonnet',[174,175,170],'#ff8ac8','#f4ffe8',{ally:1,dur:UCUT+4200,d0:LBHIT,dt:50}),
 fairyfest:C('나비의 향연!','bfairy',[174,175,170],'#c8a0ff','#fff4ff'),grandtheory:C('완성된 이론!','scholarb',[184,185,186],'#a070ff','#f4eaff'),
 dukedance:C('대공의 검무!','duke',[160,167,169],'#6aa0ff','#eef4ff'),lockon:C('타겟 락온!','techw',[184,185,186],'#c070ff','#f8eaff')});
for(const k of ['lifebloom','fairyfest','grandtheory','dukedance','lockon'])CIRK[k]=1;
CIRC.sonnet=[268,268,16,.84,.92];CIRC.sonnet_dome=[240,232,4,.86,.9];HITFX.sonnet=[240,232,4,.86,.9,'fox',2950,130];FV.sonnet='?v=1';ACQIMG.sonnet=1;
for(const k of ['bfairy','scholarb','duke','techw']){CIRC[k]=[268,268,12,.84,.92];CIRC[k+'_dome']=[240,232,4,.86,.9];HITFX[k]=[240,232,4,.86,.9,'fox',1300,130];FV[k]='?v=1';ACQIMG[k]=1;SQ7UQ.push(k)}
Object.assign(ACQL,{sonnet:'정원이 조금 쓸쓸했거든요. …이제부터 여기에도 꽃을 피워 볼게요.',
 bfairy:'안녕하세요! 나비 친구들이 여기가 좋은 곳이래요! 저도 같이 날아다녀도 돼요?',
 scholarb:'오오, 연구할 거리가 잔뜩 있는 길드로군요! 제 이론을 증명할 기회입니다!',
 duke:'북부의 대공이 직접 왔다. 이 길드의 검이 되어 주지.',
 techw:'접속 완료. 최신 장비로 무장한 테크웨어 리더, 지금부터 합류합니다.'});
Object.assign(BFXJ,{bloomsage:{pr:'cm_p',h:'smi_hit',c:'burst_star'},butterfae:{pr:'cm_p',h:'smi_hit',c:'burst_star'},theorist:{pr:'cm_p',h:'slash_p',c:'burst_p'},
 northduke:{sl:'sl_b',h:'star_g',c:'burst_g'},techblade:{sl:'sl_p',h:'slash_p',c:'burst_p'}});
Object.assign(TR2,{
 sonnet:{n:'다시 피는 꽃',d:k=>`주는 회복량 +${tr2P(15,k)}%, 체력 30% 아래 아군에게는 +${tr2P(35,k)}%`,heal(u,t,amt,c){return 1+(t.hp/t.maxhp<.3?.35:.15)*c}},
 bfairy:{n:'나비의 춤',d:k=>`매혹(기절)된 적에게 주는 피해 +${tr2P(25,k)}%`,atk(u,t,c){return t.st&&t.st.stun?{m:1+.25*c}:null}},
 scholarb:{n:'검증된 가설',d:k=>`방어력 감소인 적에게 주는 피해 +${tr2P(20,k)}%`,atk(u,t,c){return t.st&&t.st.armBreak?{m:1+.2*c}:null}},
 duke:{n:'대공의 품격',d:k=>`주는 피해 +${tr2P(10,k)}%, 공격력이 오른 동안 치명타 확률 +${tr2P(10,k)}%`,atk(u,t,c){return{m:1+.1*c,c:u.st&&u.st.atkUp?.1*c:0}}},
 techw:{n:'오버클럭',d:k=>`공격력이 오른 동안 주는 피해 +${tr2P(18,k)}%`,atk(u,t,c){return u.st&&u.st.atkUp?{m:1+.18*c}:null}}})}
