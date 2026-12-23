
/* ===== 새 용병 6명 (2026-12-23 사용자 그림·설정) =====
 라파엘 raphael ★5 광역 마법사 · 간호사 대머리 nurse ★4 힐러 → 연세세브란스병원 전용 드랍(drop:'sev', 사용자 지정). 소환권에서는 안 나옴(SUMX).
 현장수리 대머리 fixer · 방긋 대머리 smile · 기계 대머리 mech(이름 임시) · 학자 대머리 scholar ★3 → 다른 ★3처럼 소환권.
 UNIQ·JOBS·UQQK 는 01-core, 아이콘은 atlas 174~179, 소리는 15-skills-traits 의 UT. 그림은 tools/hero6cut.py.
 설정 그림의 스킬 3개는 이 게임 구조(용병마다 궁극기 1개)에 맞춰 궁극기 하나로 합쳤음. */
const H6BAD=['charm','stun','freeze','sleep','dizzy','pump','expo','weak','armBreak','blind','burn','poison','bleed','slow','mark']; // 앞쪽(움직임을 막는 것)부터 해제
/* 광역 궁극기 사거리는 SK 의 r(칸 수). 안 적으면 plan()이 3칸으로 본다 */
const h6Al=u=>(D?onMap('a'):mates(u)).filter(a=>a.hp>0),h6Low=L=>L.slice().sort((p,q)=>p.hp/p.maxhp-q.hp/q.maxhp)[0];
const h6Sh=(a,v,src,t=4)=>{v=Math.round(v);a.st.shield={v:Math.max(v,(a.st.shield&&a.st.shield.v)||0),t,src,at:performance.now()+UCUT};if(D)dpop(a.id,'보호막 '+v,'heal')};
const h6Cl=a=>{const k=H6BAD.find(k=>a.st[k]);if(k){delete a.st[k];if(D)dpop(a.id,'해제','heal')}};
const h6Fo=(u,r)=>foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=r)),h6XY=L=>({foes:L.map(z=>[z.x,z.y])});
Object.assign(SK,{
 starfall:{n:'별빛 심판 · 아스트라',cd:4,tg:'ae',r:5,k:'atk',d:'천구의를 펼쳐 주변 5칸 적 전체에 별빛을 떨어뜨려요. 230% 피해(치명타 +15%). 아군 전체에 라파엘 공격력 100% 보호막(2턴)',f:u=>{const fs=h6Fo(u,5);if(D)ufxStart('starfall',u,fs[0],h6XY(fs));fs.forEach(t=>{hit(u,t,2.3,{crit:.15});t.aware=true});h6Al(u).forEach(a=>h6Sh(a,u.atk,'raphael',3));try{SFX.play('harp');setTimeout(()=>SFX.play('genesis'),900)}catch(e){}}},
 nursecare:{n:'수간호사의 돌봄',cd:4,tg:'aa',k:'heal',d:'아군 전체를 공격력 210%만큼 회복하고 3턴 지속 회복(공격력 45%) + 최대 체력 10% 보호막(3턴). 나쁜 상태를 하나씩 해제하고, 체력이 가장 낮은 아군은 공격력 80%를 더 회복',f:u=>{const L=h6Al(u),w=h6Low(L);if(D)ufxStart('nursecare',u,null,{});L.forEach(a=>{h6Cl(a);heal(a,u.atk*(a===w?2.9:2.1));a.st.regen={t:3,v:Math.round(u.atk*.45)};h6Sh(a,a.maxhp*.1,'nurse')});try{SFX.play('harp');setTimeout(()=>SFX.play('shield'),500)}catch(e){}}},
 barricade:{n:'바리케이드',cd:4,tg:'ae',r:4,k:'buff',d:'주변 물건으로 방벽을 세워 반경 4칸 적을 3턴 도발. 자신은 최대 체력 18% 회복 + 3턴간 받는 피해 40% 감소. 체력이 가장 낮은 아군에게 현장수리 대머리 최대 체력 18% 임시 방벽(3턴)',f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,3);u.defending=true;const fs=h6Fo(u,4);if(D)ufxStart('barricade',u,null,h6XY(fs));fs.forEach(t=>{t.aware=true;if(D)dpop(t.id,'도발','crit')});const pw=u.m?1+.12*(skLv(u.m)-1):1;heal(u,u.maxhp*.18*pw);const w=h6Low(h6Al(u))||u;h6Sh(w,u.maxhp*.18*pw,'fixer');try{SFX.play('heavy');setTimeout(()=>SFX.play('shield'),500)}catch(e){}}},
 warmcheer:{n:'따뜻한 응원',cd:4,tg:'aa',k:'heal',d:'방긋 웃으며 아군 전체를 공격력 200%만큼 회복하고 나쁜 상태를 하나씩 해제. 2턴간 아군 전체 받는 피해 40% 감소',f:u=>{if(D)ufxStart('warmcheer',u,null,{});h6Al(u).forEach(a=>{h6Cl(a);heal(a,u.atk*2);a.st.wall=Math.max(a.st.wall||0,2);if(D)dpop(a.id,'방긋!','heal')});try{SFX.play('harp')}catch(e){}}},
 photonslash:{n:'광자 참격 · 오버클럭',cd:4,tg:'ae',r:2,k:'atk',d:'출력을 끌어올려 주변 2칸 적 전체를 광자검으로 두 번 베어요(110%씩, 치명타 +10%). 이후 3턴간 자신 공격력 30% 증가 + 최대 체력 12% 방어막(3턴)',f:u=>{const fs=h6Fo(u,2);if(D)ufxStart('photonslash',u,fs[0],h6XY(fs));fs.forEach(t=>{for(let i=0;i<2&&t.hp>0;i++)hit(u,t,1.1,{crit:.1});t.aware=true});u.st.atkUp=Math.max(u.st.atkUp||0,3);h6Sh(u,u.maxhp*.12,'mech');try{SFX.play('slash');setTimeout(()=>SFX.play('slash'),350)}catch(e){}}},
 studylog:{n:'연구 기록',cd:4,tg:'ae',r:4,k:'atk',d:'마법서를 펼쳐 주변 4칸 적 전체에 130% 피해 + 2턴간 방어력 감소. 아군 전체 공격력 30% 증가(3턴). 체력이 가장 낮은 아군을 공격력 150%만큼 회복하고 나쁜 상태를 하나 해제',f:u=>{const fs=h6Fo(u,4);if(D)ufxStart('studylog',u,fs[0],h6XY(fs));fs.forEach(t=>{hit(u,t,1.3,{});if(t.hp>0){t.st.armBreak=Math.max(t.st.armBreak||0,2);if(D)dpop(t.id,'방어↓','crit')}t.aware=true});const L=h6Al(u);L.forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,3)});const w=h6Low(L);if(w){h6Cl(w);heal(w,u.atk*1.5)}try{SFX.play('buff');setTimeout(()=>SFX.play('harp'),400)}catch(e){}}}});
Object.assign(UFX,{
 starfall:{n:'별빛 심판 · 아스트라',who:'raphael',gen:1,c:[148,149,150],dur:UCUT+3600,d0:UCUT+2300,dt:60,col:'#b48aff',c2:'#fff4d8'},
 nursecare:{n:'수간호사의 돌봄',who:'nurse',gen:1,ally:1,c:[136,137,138],dur:UCUT+3600,d0:UCUT+1500,dt:50,col:'#ff9ac0',c2:'#fff0f6'},
 barricade:{n:'바리케이드',who:'fixer',gen:1,c:[166,167,168],dur:UCUT+3600,d0:UCUT+1400,dt:50,col:'#ffd050',c2:'#fff4d0'},
 warmcheer:{n:'따뜻한 응원',who:'smile',gen:1,ally:1,c:[136,137,138],dur:UCUT+3600,d0:UCUT+1300,dt:50,col:'#ff9ad0',c2:'#fff4fa'},
 photonslash:{n:'광자 참격 · 오버클럭',who:'mech',gen:1,c:[151,152,153],dur:UCUT+3600,d0:UCUT+1700,dt:60,col:'#c060ff',c2:'#f6e8ff'},
 studylog:{n:'연구 기록',who:'scholar',gen:1,c:[148,149,150],dur:UCUT+3600,d0:UCUT+1700,dt:60,col:'#c090ff',c2:'#fff4d0'}});
for(const k of ['starfall','nursecare','barricade','warmcheer','photonslash','studylog'])CIRK[k]=1;
/* 궁극기 마법진·보호막 돔: [칸w,칸h,칸수,바닥y비율,그림폭비율] */
Object.assign(CIRC,{raphael:[268,268,16,.80,.95],raphael_dome:[240,200,4,.76,.88],nurse:[287,301,8,.75,.98],nurse_dome:[240,216,4,.95,.90],fixer:[275,243,8,.80,.92],fixer_dome:[224,216,4,.87,.90],smile:[267,232,8,.74,.92],mech:[268,215,8,.76,.86],mech_dome:[240,224,4,.89,.84],scholar:[268,267,8,.81,.92]});
Object.assign(HITFX,{raphael:[240,224,8,.79,.9,'fox',1500,130],mech:[268,215,4,.62,.9,'dash',1300,130],scholar:[284,206,4,.80,.95,'fox',1500,190]});
for(const k of ['raphael','nurse','fixer','smile','mech','scholar']){FV[k]='?v=1';ACQIMG[k]=1;if(k!=='raphael')SQ7UQ.push(k)}
Object.assign(ACQL,{
 raphael:'별이 이곳으로 저를 이끌었어요. …이제, 당신의 길을 밝혀 드릴게요.',
 nurse:'전문 간호사(자칭) 출근했습니다! 의사맨 선생님 파트너예요. 면허요? 에이~ 그런 걸 왜 물어봐요!',
 fixer:'어디서든 구할 수 있는 걸로 버티는 게 특기야! 장비가 허접해 보여도 엄청 단단하다고!',
 smile:'방긋~! 오늘부터 이 길드의 분위기 메이커는 저예요! 다친 데 있으면 바로 말해요!',
 mech:'…03호, 합류 완료. 이 웃는 화면은 내 기분이랑 상관없어.',
 scholar:'마법, 연금술, 생활지식까지 전부 섭렵할 몸이지. 아직 뭔가 부족하지만… 이 길드에서 더 공부해 보겠어.'});
/* 기본 공격: 날아가는 것·맞는 자리 그림 (assets/fx/b) */
Object.assign(BFXS,{raf_pr:[140,71],nur_pr:[130,86],fix_sl:[140,124],mec_sl:[140,108],sch_pr:[130,76]});
Object.assign(BFXM,{raf_hit:[218,177,4],nur_hit:[218,164,4],fix_hit:[225,172,2],smi_hit:[218,191,4],sch_hit:[231,168,4]});
Object.assign(BFXJ,{starseraph:{pr:'raf_pr',h:'raf_hit',c:'burst_p'},headnurse:{pr:'nur_pr',h:'nur_hit',c:'burst_star'},fieldfixer:{sl:'fix_sl',h:'fix_hit',c:'burst_f',big:1},smileheal:{pr:'cm_p',h:'smi_hit',c:'burst_star'},photonblade:{sl:'mec_sl',h:'slash_p',c:'burst_p',big:1},lorekeeper:{pr:'sch_pr',h:'sch_hit',c:'burst_p'}});
/* 세브란스 전용 드랍은 소환권에서 제외 */
SUMX.push('raphael','nurse');
/* 2초월 고유 특성 (27b-tr2) */
Object.assign(TR2,{
 raphael:{n:'별자리 공명',d:k=>`맞는 적 주변 2칸에 다른 적이 있으면 한 마리마다 피해 +${tr2P(8,k)}%(5마리까지)`,atk(u,t,c){const n=tr2E().filter(e=>e!==t&&cheb(e,t)<=2).length;return n?{m:1+Math.min(5,n)*.08*c}:null}},
 nurse:{n:'의사맨의 파트너',d:k=>`회복량 +${tr2P(15,k)}%, 의사맨과 함께 출전하면 +${tr2P(30,k)}%`,heal(u,t,amt,c){return 1+(tr2A().some(a=>a.m&&a.m.uq==='doctor')?.3:.15)*c}},
 fixer:{n:'붕대와 테이프',d:k=>`체력 40% 이하일 때 받는 피해 -${tr2P(30,k)}%`,red(t,a,v,c){return Math.max(0,t.hp)/t.maxhp<=.4?.3*c:0}},
 smile:{n:'작은 상처도 꼼꼼히',d:k=>`${k>=1?3:4}턴마다 가장 약한 아군을 공격력 60%만큼 회복`,turn(u,c){const S=tr2S(u);S.n=(S.n||0)+1;if(S.n<(c>=1?3:4))return;const a=h6Low(tr2A());if(!a||a.hp>=a.maxhp)return;S.n=0;tr2B(u,()=>heal(a,u.atk*.6));tr2Pop(a,'꼼꼼 치료')}},
 mech:{n:'점점 빨라지는 회로',d:k=>`층에서 턴이 지날 때마다 피해 +${tr2P(3,k)}%(8턴까지)`,turn(u){const S=tr2S(u);S.n=Math.min(8,(S.n||0)+1)},atk(u,t,c){const n=tr2S(u).n||0;return n?{m:1+.03*c*n}:null}},
 scholar:{n:'약점 노트',d:k=>`방어력 감소·둔화·화상 등 나쁜 상태인 적에게 피해 +${tr2P(20,k)}%`,atk(u,t,c){return H6BAD.some(k=>t.st&&t.st[k])?{m:1+.2*c}:null}}});
