const SK={
 smash:{n:'강타',cd:2,tg:'e',k:'atk',d:'적 하나에게 256% 피해',f:(u,t)=>hit(u,t,1.6)},
 aim:{n:'조준 사격',cd:2,tg:'e',k:'atk',d:'240% 피해, 치명타 확률 +25%',f:(u,t)=>hit(u,t,1.5,{crit:.25})},
 ambush:{n:'기습',cd:2,tg:'e',k:'atk',d:'224% 피해, 첫 라운드엔 416%',f:(u,t)=>hit(u,t,B.round===1?2.6:1.4)},
 bolt:{n:'마력탄',cd:2,tg:'e',k:'atk',d:'적 하나에게 288% 피해',f:(u,t)=>hit(u,t,1.8)},
 heal:{n:'치유',cd:1,tg:'a',k:'heal',d:'체력이 가장 낮은 아군 회복',f:(u,t)=>heal(t,u.atk*2.2)},
 taunt:{n:'도발',cd:3,tg:'s',k:'buff',d:'3턴간 적의 공격을 모두 끌어오고 방어 태세 + 2턴간 받는 피해 40% 감소',f:u=>{u.st.taunt=3;u.defending=true;u.st.wall=Math.max(u.st.wall||0,2)}},
 whirl:{n:'회전베기',cd:2,tg:'ae',k:'atk',d:'적 전체 144% 피해',f:u=>foes(u).forEach(t=>hit(u,t,.9))},
 double:{n:'연속 베기',cd:2,tg:'e',k:'atk',d:'136% 피해 2회',f:(u,t)=>{hit(u,t,.85);hit(u,t.hp>0?t:pick(foes(u)),.85)}},
 pierce:{n:'관통 볼트',cd:2,tg:'e',k:'atk',d:'방어 무시 320% 피해',f:(u,t)=>hit(u,t,2,{pierce:1})},
 rapid:{n:'연속 사격',cd:2,tg:'e',k:'atk',d:'144% 피해 2회',f:(u,t)=>{hit(u,t,.9);hit(u,t.hp>0?t:pick(foes(u)),.9)}},
 slash3:{n:'난도질',cd:2,tg:'e',k:'atk',d:'104% 피해 3회',f:(u,t)=>{for(let i=0;i<3;i++)hit(u,t.hp>0?t:pick(foes(u)),.65)}},
 poison:{n:'독 바르기',cd:3,tg:'e',k:'atk',d:'160% 피해 + 3턴 중독',f:(u,t)=>{hit(u,t,1);if(t.hp>0)t.st.poison={t:3,d:Math.round(u.atk*.6)}}},
 chain:{n:'체인 라이트닝',cd:2,tg:'ae',k:'atk',d:'무작위 적에게 136% 피해 3회',f:u=>multi(u,3,.85)},
 freeze:{n:'빙결',cd:3,tg:'e',k:'atk',d:'224% 피해 + 1턴 행동 불가 (수호자는 둔화)',f:(u,t)=>{hit(u,t,1.4);if(t.hp>0){if(t.boss)t.st.slow=2;else t.st.freeze=1}}},
 firestorm:{n:'화염 폭풍',cd:3,tg:'ae',k:'atk',d:'적 전체 128% 피해 + 2턴 화상',f:u=>foes(u).forEach(t=>{hit(u,t,.8);if(t.hp>0)t.st.burn={t:2,d:Math.round(u.atk*.4)}})},
 purify:{n:'정화',cd:2,tg:'a',k:'heal',d:'큰 회복 + 해로운 효과 해제',f:(u,t)=>{heal(t,u.atk*2.6);['poison','burn','freeze','slow'].forEach(k=>delete t.st[k])}},
 finale:{n:'환희의 피날레',cd:4,tg:'aa',k:'buff',d:'아군 전체 회복(공격력 144%) + 3턴간 공격력 30% 증가 + 3턴 지속 회복',f:u=>mates(u).forEach(t=>{heal(t,u.atk*.9);t.st.atkUp=3;t.st.regen={t:3,v:Math.round(u.atk*.4)}})},
 dance:{n:'응원의 춤',cd:3,tg:'aa',k:'buff',d:'아군 전체 회복(공격력 96%) + 3턴간 공격력 30% 증가',f:u=>mates(u).forEach(t=>{heal(t,u.atk*.6);t.st.atkUp=3})},
 grove:{n:'세계수 소환',cd:4,tg:'aa',k:'heal',d:'거대한 나무를 소환해 주변 아군을 회복(공격력 80%)하고, 5턴 동안 나무 주변 2칸의 아군을 매 턴 회복(공격력 60%)',f:u=>{mates(u).forEach(t=>heal(t,u.atk*.8));if(D){D.trees=(D.trees||[]).filter(z=>z.o!==u.id);D.trees.push({x:u.x,y:u.y,t:5,v:Math.round(u.atk*.6),o:u.id,at:performance.now()})}}},
 juggle:{n:'저글링 난타',cd:3,tg:'ae',k:'atk',d:'공 4개를 던져 무작위 적에게 100% 피해씩 (같은 적에게 여러 번 맞을 수 있어요)',f:u=>multi(u,4,1)},
 starharp:{n:'별하늘 세계수의 노래',cd:4,tg:'aa',k:'heal',d:'빛의 세계수를 피워 그 위에 올라 연주해요. 아군 전체 공격력 150% 회복 + 해로운 효과 해제, 3턴간 공격력 30% 증가와 지속 회복(공격력 50%)',f:u=>{mates(u).forEach(t=>{heal(t,u.atk*1.5);for(const z of ['poison','burn','freeze','slow'])delete t.st[z];t.st.atkUp=3;t.st.regen={t:3,v:Math.round(u.atk*.5)}});if(D){D.harp={u:u.id,t:3,at:performance.now()};D.hfx=harpMake(u);try{SFX.play('harp')}catch(e){}}}},
 genesis:{n:'제네시스',cd:4,tg:'ae',k:'atk',d:'하늘에서 빛의 기둥을 내리꽂아 범위 안 모든 적에게 340% 피해, 수호자가 아닌 적은 1턴 기절',f:u=>{const ts=foes(u);if(D)D.gfx=genMake(u,ts);try{SFX.play('genesis')}catch(e){}ts.forEach(t=>{hit(u,t,3.4);if(t.hp>0&&!t.boss)t.st.stun=1})}},
 vow:{n:'성역의 맹세',cd:4,tg:'ae',k:'buff',d:'반경 4칸 안의 모든 적을 3턴간 도발하고, 그 적들의 방어력을 50% 깎아요 (3턴). 자신은 2턴간 받는 피해 40% 감소. 반경 4칸 안의 아군 전체에게 블화 최대 체력 20%만큼의 보호막 (3턴)',f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,2);u.defending=true;const sv=Math.round(u.maxhp*.2);(D?onMap(u.side):mates(u)).filter(a=>a.hp>0&&(!D||cheb(a,u)<=4)).forEach(a=>{a.st.shield={v:Math.max(sv,(a.st.shield&&a.st.shield.v)||0),t:4};if(D)dpop(a.id,'보호막 '+sv,'heal')});const ts=foes(u);if(D)ufxStart('vow',u,null,{n:'성역의 맹세',foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{t.aware=true;t.st.armBreak=3;if(D)dpop(t.id,'방어↓','crit')});log(`${ts.length}마리의 적이 ${u.name}에게 이끌려요`);try{SFX.play('shout');setTimeout(()=>SFX.play('shield'),120)}catch(e){}}},
 genesis2:{n:'제네시스 · 종언',cd:4,tg:'ae',k:'atk',d:'[각성] 하늘을 가르는 빛기둥이 쏟아져 반경 4칸 모든 적에게 430% 피해 + 2턴 기절(수호자 제외). 맞힌 적 1마리마다 아군 전체 최대 체력 6% 회복 (최대 30%)',f:u=>{const ts=foes(u);if(D)D.gfx=genMake(u,ts,1);try{SFX.play('genesis');setTimeout(()=>SFX.play('genesis'),350)}catch(e){}ts.forEach(t=>{hit(u,t,4.3);if(t.hp>0&&!t.boss)t.st.stun=2});const pct=Math.min(.3,.06*ts.length);if(D&&pct>0)onMap('a').forEach(a=>{if(a.hp>0)heal(a,a.maxhp*pct)})}},
 starharp2:{n:'은하수 세계수의 노래',cd:4,tg:'aa',k:'heal',d:'[각성] 은하수로 자라난 세계수 위에서 연주해요. 쓰러진 동료 1명 부활(50%) + 아군 전체 공격력 220% 회복 + 해로운 효과 해제, 3턴간 공격력 30% 증가·지속 회복(공격력 60%), 2턴간 받는 피해 40% 감소',f:u=>{if(D){const dn=revivable()[0],q=dn&&freeNear(u.x,u.y,2);if(dn&&q){place(dn,...q);dn.hp=Math.round(dn.maxhp*.5);dn.st={};dn.m.hp=dn.hp;dpop(dn.id,'부활','heal');dlog(`별빛이 ${dn.name}을(를) 일으켜 세웠어요!`,'gold')}}(D?onMap('a'):mates(u)).forEach(t=>{if(t.hp<=0)return;heal(t,u.atk*2.2);for(const z of ['poison','burn','freeze','slow'])delete t.st[z];t.st.atkUp=3;t.st.wall=Math.max(t.st.wall||0,2);t.st.regen={t:3,v:Math.round(u.atk*.6)}});if(D){D.harp={u:u.id,t:4,at:performance.now(),gal:1};D.hfx=harpMake(u,1);try{SFX.play('harp');setTimeout(()=>SFX.play('harp'),500)}catch(e){}}}},
 vow2:{n:'불멸의 맹세',cd:4,tg:'ae',k:'buff',d:'[각성] 반경 4칸 모든 적을 4턴간 도발 + 방어력 50% 감소(3턴). 자신은 3턴간 받는 피해 40% 감소·받은 피해 30% 반사. 아군 전체에 블화 최대 체력 35% 보호막(3턴) + 2턴간 받는 피해 40% 감소',f:u=>{u.st.taunt=4;u.st.wall=Math.max(u.st.wall||0,3);u.st.thorns=3;u.defending=true;const ts=foes(u);if(D)ufxStart('vow',u,null,{n:'불멸의 맹세',foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{t.aware=true;t.st.armBreak=3;if(D)dpop(t.id,'방어↓','crit')});const sv=Math.round(u.maxhp*.35);(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{a.st.shield={v:Math.max(sv,(a.st.shield&&a.st.shield.v)||0),t:4};if(a!==u)a.st.wall=Math.max(a.st.wall||0,2);if(D)dpop(a.id,'보호막 '+sv,'heal')});log(`${ts.length}마리의 적이 ${u.name}의 맹세에 묶여요`);try{SFX.play('shout');setTimeout(()=>SFX.play('shield'),120);setTimeout(()=>SFX.play('brk'),300)}catch(e){}}},
 pyre:{n:'홍련 운석',cd:4,tg:'ae',k:'atk',d:'발밑에 거대한 화염 마법진을 펼치고 반경 5칸 안 적이 가장 많이 모인 곳에 거대한 운석을 떨어뜨려요. 중심의 적 400% 피해, 주변 2칸의 적 200% 피해, 범위 안 모든 적 3턴 화상',f:u=>{const ts=foes(u);if(!ts.length)return;const t0=ts.slice().sort((a,b)=>ts.filter(z=>cheb(z,b)<=2).length-ts.filter(z=>cheb(z,a)<=2).length)[0];const np=(D&&D.pops||[]).length;ts.forEach(t=>{const c=cheb(t,t0);if(t===t0)hit(u,t,4);else if(c<=2)hit(u,t,2);if(t.hp>0)t.st.burn={t:3,d:Math.round(u.atk*.6)}});if(D){const now=performance.now();for(const p of (D.pops||[]).slice(np))p.at=now+DRG_IMP;D.pyre=pyreMake(u);D.pyre.R=2.4;D.pyre.spr=1;D.pyre.noBurst=1;D.drg={at:now,uid:u.id,ux:u.x,uy:u.y,tx:t0.x,ty:t0.y,foes:[t0,...ts.filter(z=>z!==t0&&cheb(z,t0)<=2)].map(z=>[z.x,z.y])};D.pyre.dur=3900;D.pyre.end=3500;D.pyre.t=0;setTimeout(()=>{try{SFX.play('pyre')}catch(e){}},400);setTimeout(()=>{if(D){D.shake={at:performance.now(),amp:9};try{SFX.play('boom')}catch(e){}}},DRG_IMP)}try{SFX.play('pyre')}catch(e){}}},
 song:{n:'치유의 노래',cd:2,tg:'aa',k:'heal',d:'아군 전체 회복',f:u=>mates(u).forEach(t=>heal(t,u.atk*1.6))},
 drum:{n:'전투의 북소리',cd:4,tg:'aa',k:'buff',d:'3턴간 아군 전체 공격력 30% 증가',f:u=>mates(u).forEach(t=>t.st.atkUp=3)},
 wall:{n:'수호의 벽',cd:4,tg:'aa',k:'buff',d:'2턴간 아군 전체 받는 피해 40% 감소',f:u=>mates(u).forEach(t=>t.st.wall=2)},
 rage:{n:'광폭화',cd:4,tg:'e',k:'atk',d:'240% 피해 + 3턴간 체력이 낮을수록 공격력 증가',f:(u,t)=>{u.st.rage=3;hit(u,t,1.5)}},
 issen:{n:'일섬',cd:3,tg:'e',k:'atk',d:'적 하나에게 512% 피해',f:(u,t)=>hit(u,t,3.2)},
 blast:{n:'폭발 볼트',cd:3,tg:'ae',k:'atk',d:'적 전체 208% 피해',f:u=>foes(u).forEach(t=>hit(u,t,1.3))},
 rain:{n:'화살비',cd:3,tg:'ae',k:'atk',d:'무작위 적에게 112% 피해 5회',f:u=>multi(u,5,.7)},
 storm:{n:'칼날 폭풍',cd:3,tg:'ae',k:'atk',d:'적 전체 96% 피해 2회',f:u=>{foes(u).forEach(t=>hit(u,t,.6));foes(u).forEach(t=>hit(u,t,.6))}},
 assassinate:{n:'암살',cd:3,tg:'e',k:'atk',d:'256% 피해, 체력 40% 미만이면 640%',f:(u,t)=>hit(u,t,t.hp/t.maxhp<.4?4:1.6,{crit:.3})},
 thunderfall:{n:'낙뢰',cd:5,tg:'s',k:'buff',d:'즉시 192% 낙뢰 + 3턴간 매 턴 자동 낙뢰',f:u=>{u.st.thunder=3;multi(u,1,1.2)}},
 blizzard:{n:'블리자드',cd:4,tg:'ae',k:'atk',d:'적 전체 160% 피해 + 2턴 둔화',f:u=>foes(u).forEach(t=>{hit(u,t,1);if(t.hp>0)t.st.slow=2})},
 meteor:{n:'메테오',cd:5,tg:'ae',k:'atk',d:'적 전체 224% 피해',f:u=>foes(u).forEach(t=>hit(u,t,1.4))},
 revive:{n:'부활',cd:5,tg:'da',k:'heal',d:'쓰러진 아군을 50% 체력으로 부활 (없으면 큰 회복)',f:(u,t)=>{if(t.hp<=0){t.hp=Math.round(t.maxhp*.5);t.st={};fx(t,'부활','heal');log(`${t.name} 부활!`)}else heal(t,u.atk*3)}},
 epic:{n:'생명의 서사시',cd:4,tg:'aa',k:'heal',d:'아군 전체 회복 + 3턴 지속 회복',f:u=>mates(u).forEach(t=>{heal(t,u.atk*1.2);t.st.regen={t:3,v:Math.round(u.atk*.4)}})},
 encore:{n:'앙코르',cd:4,tg:'a',k:'buff',d:'공격력이 가장 높은 다른 아군이 바로 한 번 더 행동',f:(u,t)=>{B.queue.unshift(t);log(`${t.name}이(가) 바로 다시 움직여요!`)}}};
Object.assign(SK,{
 pompom:{n:'응원 솜 대방출',cd:4,tg:'aa',k:'buff',d:'고양이 가방에서 치어리더 솜을 꺼내 흔들어요. 아군 전체 4턴간 공격력 30% 증가 + 치명타 확률 15% 증가 (수치는 테스트하며 조정 예정)',f:u=>{mates(u).forEach(t=>{t.st.atkUp=Math.max(t.st.atkUp||0,4);t.st.cheer=4;if(D)dpop(t.id,'공격↑','heal')});if(D)ufxStart('pompom',u);try{SFX.play('song')}catch(e){}}},
 ishtar:{n:'이슈타르의 별비',cd:4,tg:'e',k:'atk',d:'별빛 화살 14발을 빠르게 연사해 40%씩 피해 (대상이 쓰러지면 가장 가까운 적에게 이어서)',f:(u,t)=>{if(D)ufxStart('ishtar',u,t);for(let i=0;i<14;i++){const tt=t.hp>0?t:foes(u).sort((a,b)=>(D?cheb(a,u)-cheb(b,u):0))[0];if(!tt)break;hit(u,tt,.4)}try{SFX.play('arrow')}catch(e){}}},
 samdo:{n:'삼도천 · 그림자 나룻배',cd:4,tg:'e',k:'atk',d:'그림자로 대상을 6번 베고(60%씩) 마지막에 240% 일격. 마지막 일격 때 대상 체력이 35% 미만이면 2배. 주변 적이 대상 하나뿐이면 모든 피해 +20%',f:(u,t)=>{if(D)ufxStart('samdo',u,t);const solo=foes(u).length<=1?1.2:1;for(let i=0;i<6&&t.hp>0;i++)hit(u,t,.6*solo,{crit:.15});if(t.hp>0)hit(u,t,2.4*solo*(t.hp/t.maxhp<.35?2:1),{crit:.2});try{SFX.play('slash')}catch(e){}}},
 hwaryeon:{n:'천화난무',cd:4,tg:'e',k:'atk',d:'화염검으로 대상을 16번 베어 38%씩 피해 + 3턴 화상. [고유] 베르의 모든 공격은 수호자에게 피해 +40%',f:(u,t)=>{if(D)ufxStart('hwaryeon',u,t);for(let i=0;i<16&&t.hp>0;i++)hit(u,t,.38);if(t.hp>0)t.st.burn={t:3,d:Math.round(u.atk*.5)};try{SFX.play('fire')}catch(e){}}},
 broadside:{n:'검은 깃털 포격',cd:4,tg:'ae',r:5,k:'atk',d:'하늘로 신호탄을 쏘아 주변 5칸 안의 모든 적을 조준하고 포탄을 퍼붓는다. 적마다 포탄 3발(56%씩) + 대형 포탄 160%, 1턴 화상',f:u=>{const ts=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=5));if(!ts.length)return;if(D)ufxStart('broadside',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{for(let i=0;i<3&&t.hp>0;i++)hit(u,t,.35,{crit:.1});if(t.hp>0)hit(u,t,1);if(t.hp>0)t.st.burn={t:1,d:Math.round(u.atk*.3)};t.aware=true});try{SFX.play('arrow');setTimeout(()=>SFX.play('heavy'),900)}catch(e){}}},
 holyguard:{n:'황금 십자 성검',cd:4,tg:'ae',k:'atk',d:'성검을 내려쳐 범위 안 모든 적에게 256% 피해, 2턴 도발. 아군 전체에 최대 체력 15% 보호막 (3턴)',f:u=>{const ts=foes(u);if(D)ufxStart('holyguard',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});u.st.taunt=2;ts.forEach(t=>{hit(u,t,1.6);t.aware=true});(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{const sv=Math.round(a.maxhp*.15);a.st.shield={v:Math.max(sv,(a.st.shield&&a.st.shield.v)||0),t:4};if(D)dpop(a.id,'보호막 '+sv,'heal')});try{SFX.play('heavy');setTimeout(()=>SFX.play('shield'),500)}catch(e){}}},
 leafrain:{n:'숲바람 화살비',cd:4,tg:'ae',k:'atk',d:'바람을 실은 화살비로 모든 적에게 144% 피해 2회, 맞은 적 2턴 둔화',f:u=>{const ts=foes(u);if(D)ufxStart('leafrain',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{hit(u,t,.9);if(t.hp>0)hit(u,t,.9);if(t.hp>0)t.st.slow=2});try{SFX.play('arrow');setTimeout(()=>SFX.play('arrow'),400)}catch(e){}}},
 whirlpool:{n:'소용돌이 물결베기',cd:4,tg:'ae',k:'atk',d:'물결을 휘감아 범위 안 모든 적을 3번 베어요(96%씩). 마지막에 물기둥으로 1턴 기절 (수호자 제외)',f:u=>{const ts=foes(u);if(D)ufxStart('whirlpool',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{for(let i=0;i<3&&t.hp>0;i++)hit(u,t,.6,{crit:.08});if(t.hp>0&&!t.boss)t.st.stun=1});try{SFX.play('slash');setTimeout(()=>SFX.play('ice'),600)}catch(e){}}},
 encorest:{n:'앵콜 스테이지',cd:4,tg:'aa',k:'heal',d:'무대를 열어 아군 전체를 공격력 220%만큼 회복하고 3턴간 공격력 20%·속도 증가',f:u=>{mates(u).forEach(t=>{heal(t,u.atk*2.2);t.st.atkUp=Math.max(t.st.atkUp||0,3);t.st.cheer=Math.max(t.st.cheer||0,3);if(D)dpop(t.id,'앵콜!','heal')});if(D)ufxStart('encorest',u);try{SFX.play('song')}catch(e){}}},
 lotusfan:{n:'백화난무',cd:3,tg:'ae',k:'atk',d:'꽃잎을 흩뿌리며 부채를 휘둘러 주변 1칸 적 모두를 4번 베어요(64%씩). 마지막 일격은 치명타 확률 +30%',f:u=>{const ts=foes(u).filter(t=>!D||cheb(t,u)<=1);if(D)ufxStart('lotusfan',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{for(let i=0;i<3&&t.hp>0;i++)hit(u,t,.4);if(t.hp>0)hit(u,t,.4,{crit:.3})});try{SFX.play('slash');setTimeout(()=>SFX.play('slash'),300)}catch(e){}}},
 tideguard:{n:'물결의 수호',cd:4,tg:'ae',r:4,k:'buff',d:'물의 장벽을 펼쳐요. 반경 4칸 적 2턴 도발, 아군 전체에 네리오 최대 체력 15% 보호막(3턴) + 2턴간 받는 피해 감소',f:u=>{u.st.taunt=2;u.defending=true;const ts=foes(u);if(D)ufxStart('tideguard',u,ts[0]||null,{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{t.aware=true;if(D)dpop(t.id,'도발','crit')});const sv=Math.round(u.maxhp*.15);(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{a.st.shield={v:Math.max(sv,(a.st.shield&&a.st.shield.v)||0),t:4};a.st.wall=Math.max(a.st.wall||0,2);if(D)dpop(a.id,'보호막 '+sv,'heal')});try{SFX.play('shield')}catch(e){}}},
 rinacut:{n:'가르기',cd:3,tg:'e',k:'atk',d:'전방을 넓게 베어요. 대상에게 368% 피해, 대상 주변 적에게 176% 피해',f:(u,t)=>{if(D)ufxStart('rinacut',u,t);const near=(D?onMap('e'):foes(u)).filter(e=>e!==t&&e.hp>0&&cheb(e,t)<=1);hit(u,t,2.3);near.forEach(e=>{hit(u,e,1.1);e.aware=true});try{SFX.play('slash')}catch(e){}}},
 gentleward:{n:'신사의 방호',cd:4,tg:'ae',r:4,k:'buff',d:'정중히 방패를 세워 반경 4칸 적을 3턴 도발하고, 자신은 3턴간 받는 피해 40% 감소. 아군 전체에 집사 최대 체력 14% 보호막(3턴)',f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,3);u.defending=true;const ts=foes(u).filter(t=>t.hp>0&&(!D||cheb(t,u)<=4));if(D)ufxStart('gentleward',u,null,{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{t.aware=true;if(D)dpop(t.id,'도발','crit')});const sv=Math.round(u.maxhp*.14);(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{a.st.shield={v:Math.max(sv,(a.st.shield&&a.st.shield.v)||0),t:4,src:'butler',at:performance.now()+UCUT};if(D)dpop(a.id,'보호막 '+sv,'heal')});try{SFX.play('shield')}catch(e){}}},
 bearward:{n:'곰돌이 수호막',cd:4,tg:'ae',k:'buff',d:'곰돌이 수호막을 펼쳐 아군 전체에 곰돌이 최대 체력 16% 보호막과 2턴간 받는 피해 40% 감소. 자신은 2턴 도발',f:u=>{u.st.taunt=2;u.defending=true;if(D)ufxStart('bearward',u,null,{});const sv=Math.round(u.maxhp*.16);(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{a.st.shield={v:Math.max(sv,(a.st.shield&&a.st.shield.v)||0),t:4,src:'bear',at:performance.now()+UCUT};a.st.wall=Math.max(a.st.wall||0,2);if(D)dpop(a.id,'보호막 '+sv,'heal')});try{SFX.play('shield')}catch(e){}}},
 allbless:{n:'만능의 축복',cd:4,tg:'aa',k:'heal',d:'아군 전체를 공격력 150%만큼 회복하고 공격력 증가(2턴). 아군 전체에 만능대머리 최대 체력 10% 보호막(2턴)',f:u=>{if(D)ufxStart('allbless',u,null,{});const sv=Math.round(u.maxhp*.1);(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{heal(a,u.atk*1.5);a.st.atkUp=Math.max(a.st.atkUp||0,2);a.st.shield={v:Math.max(sv,(a.st.shield&&a.st.shield.v)||0),t:3,src:'allr',at:performance.now()+UCUT};if(D)dpop(a.id,'축복!','heal')});try{SFX.play('harp');setTimeout(()=>SFX.play('shield'),400)}catch(e){}}},
 teddyhug:{n:'곰돌이 수호령',cd:4,tg:'e',k:'atk',d:'곰돌이처럼 돌진해 적 1명에게 256% 피해 + 기절(1턴). 거대한 곰돌이 인형이 아군 전체에 곰돌이탱커 최대 체력 12% 보호막(2턴). 자신은 2턴 도발',f:(u,t)=>{u.st.taunt=2;u.defending=true;if(D)ufxStart('teddyhug',u,t,{foes:t?[[t.x,t.y]]:[]});if(t){hit(u,t,1.6,{});if(t.hp>0)t.st.stun=Math.max(t.st.stun||0,1);t.aware=true}const sv=Math.round(u.maxhp*.12);(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{a.st.shield={v:Math.max(sv,(a.st.shield&&a.st.shield.v)||0),t:3,src:'teddy',at:performance.now()+UCUT};if(D)dpop(a.id,'보호막 '+sv,'heal')});try{SFX.play('shield')}catch(e){}}},
 supplydrop:{n:'비상 보급',cd:4,tg:'aa',k:'buff',d:'배낭을 활짝 열어 자신에게 최대 체력 22% 보호막 + 2턴 도발 + 받는 피해 40% 감소(2턴). 체력이 가장 낮은 아군은 배낭대머리 최대 체력 12% 회복 + 10% 보호막',f:u=>{u.st.taunt=2;u.defending=true;if(D)ufxStart('supplydrop',u,null,{});const al=(D?onMap('a'):mates(u)).filter(a=>a.hp>0);u.st.shield={v:Math.max(Math.round(u.maxhp*.22),(u.st.shield&&u.st.shield.v)||0),t:3,src:'pack',at:performance.now()+UCUT};u.st.wall=Math.max(u.st.wall||0,2);if(D)dpop(u.id,'든든!','heal');const w=al.filter(a=>a!==u).sort((p,q)=>p.hp/p.maxhp-q.hp/q.maxhp)[0];if(w){heal(w,u.maxhp*.12);w.st.shield={v:Math.max(Math.round(u.maxhp*.1),(w.st.shield&&w.st.shield.v)||0),t:3,src:'pack',at:performance.now()+UCUT};if(D)dpop(w.id,'보급!','heal')}try{SFX.play('shield')}catch(e){}}},
 holysmash:{n:'진 · 지면 강타',cd:4,tg:'ae',r:2,k:'atk',d:'대검으로 땅을 내리쳐 주변 2칸 적 전체에 272% 피해 + 공격력 감소(2턴). 자신은 2턴 도발 + 받는 피해 감소(2턴)',f:u=>{u.st.taunt=2;u.st.wall=Math.max(u.st.wall||0,2);u.defending=true;const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=2));if(D)ufxStart('holysmash',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,1.7,{});if(t.hp>0)t.st.weak=Math.max(t.st.weak||0,2);t.aware=true;if(D)dpop(t.id,'공격↓','crit')});try{SFX.play('slash')}catch(e){}}},
 sproutward:{n:'새싹의 수호',cd:4,tg:'aa',k:'buff',d:'체력이 가장 낮은 아군에게 새싹탱커 최대 체력 22% 보호막(3턴). 자신은 받는 피해 40% 감소(3턴) + 3턴 광합성 회복(매 턴 최대 체력 3%) + 2턴 도발',f:u=>{u.st.taunt=2;u.st.wall=Math.max(u.st.wall||0,3);u.defending=true;u.st.regen={t:3,v:Math.round(u.maxhp*.03)};if(D)ufxStart('sproutward',u,null,{});const al=(D?onMap('a'):mates(u)).filter(a=>a.hp>0),w=al.slice().sort((p,q)=>p.hp/p.maxhp-q.hp/q.maxhp)[0]||u,sv=Math.round(u.maxhp*.22);w.st.shield={v:Math.max(sv,(w.st.shield&&w.st.shield.v)||0),t:4,src:'sprout',at:performance.now()+UCUT};if(D){dpop(w.id,'보호막 '+sv,'heal');dpop(u.id,'광합성','heal')}try{SFX.play('shield')}catch(e){}}},
 moonstrike:{n:'천벌의 달격',cd:4,tg:'ae',k:'atk',d:'달빛 망치로 내리쳐 주변 3칸 적 전체에 208% 피해 + 3턴 도발. 자신은 받는 피해 감소(3턴). 체력이 가장 낮은 아군에게 월광수호병 최대 체력 18% 보호막(3턴)',f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,3);u.defending=true;const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=3));if(D)ufxStart('moonstrike',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,1.3,{});t.aware=true;if(D)dpop(t.id,'도발','crit')});const al=(D?onMap('a'):mates(u)).filter(a=>a.hp>0),w=al.slice().sort((p,q)=>p.hp/p.maxhp-q.hp/q.maxhp)[0]||u,sv=Math.round(u.maxhp*.18);w.st.shield={v:Math.max(sv,(w.st.shield&&w.st.shield.v)||0),t:4,src:'moon',at:performance.now()+UCUT};if(D)dpop(w.id,'보호막 '+sv,'heal');try{SFX.play('shield')}catch(e){}}},
 crimsonwave:{n:'진홍 충격파',cd:4,tg:'ae',r:2,k:'atk',d:'방패로 땅을 내리찍어 주변 2칸 적 전체에 224% 피해 + 1턴 기절 + 3턴 도발. 자신은 받는 피해 감소(3턴). 체력이 가장 낮은 아군에게 홍염 방패병 최대 체력 20% 보호막(3턴)',f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,3);u.defending=true;const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=2));if(D)ufxStart('crimsonwave',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,1.4,{});t.aware=true;if(t.hp>0)t.st.stun=Math.max(t.st.stun||0,1);if(D)dpop(t.id,'기절','crit')});const al=(D?onMap('a'):mates(u)).filter(a=>a.hp>0),w=al.slice().sort((p,q)=>p.hp/p.maxhp-q.hp/q.maxhp)[0]||u,sv=Math.round(u.maxhp*.2);w.st.shield={v:Math.max(sv,(w.st.shield&&w.st.shield.v)||0),t:4,src:'crim',at:performance.now()+UCUT};if(D)dpop(w.id,'보호막 '+sv,'heal');try{SFX.play('shield')}catch(e){}}},
 labinvent:{n:'발명품 투척 · 긴급 수리',cd:4,tg:'ae',r:2,k:'atk',d:'특제 발명품을 던져 주변 2칸 적 전체에 192% 피해 + 3턴 도발 + 2턴 방어력 감소. 아군 전체를 연구소장 최대 체력 12%만큼 회복하고, 체력이 가장 낮은 아군에게 최대 체력 20% 임시 방벽(3턴). 자신은 받는 피해 감소(3턴)',f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,3);u.defending=true;const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=2));if(D)ufxStart('labinvent',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,1.2,{});t.aware=true;if(t.hp>0)t.st.armBreak=Math.max(t.st.armBreak||0,2)});const al=(D?onMap('a'):mates(u)).filter(a=>a.hp>0);al.forEach(a=>heal(a,u.maxhp*.12));const w=al.slice().sort((p,q)=>p.hp/p.maxhp-q.hp/q.maxhp)[0]||u,sv=Math.round(u.maxhp*.2);w.st.shield={v:Math.max(sv,(w.st.shield&&w.st.shield.v)||0),t:4,src:'labd',at:performance.now()+UCUT};if(D)dpop(w.id,'임시 방벽 '+sv,'heal');try{SFX.play('shield')}catch(e){}}},
 aquaspear:{n:'청류 성창',cd:4,tg:'ae',k:'atk',d:'물결 창으로 주변 3칸 적 전체에 192% 피해. 아군 전체 최대 체력 15% 회복. 체력이 가장 낮은 아군에게 청류 창기사 최대 체력 15% 보호막(3턴)',f:u=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=3));if(D)ufxStart('aquaspear',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,1.2,{});t.aware=true});const al=(D?onMap('a'):mates(u)).filter(a=>a.hp>0);al.forEach(a=>{heal(a,a.maxhp*.15);if(D)dpop(a.id,'물결 치유','heal')});const w=al.slice().sort((p,q)=>p.hp/p.maxhp-q.hp/q.maxhp)[0]||u,sv=Math.round(u.maxhp*.15);w.st.shield={v:Math.max(sv,(w.st.shield&&w.st.shield.v)||0),t:4,src:'aqua',at:performance.now()+UCUT};try{SFX.play('shield')}catch(e){}}},
 specialcheer:{n:'스페셜 응원!',cd:4,tg:'ae',k:'atk',d:'반짝이는 응원 폭발로 주변 3칸 적 전체에 224% 피해. 아군 전체 공격력 +30%(3턴) · 치명타 +15%(3턴) · 다른 아군의 궁극기 게이지 +35',f:u=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=3));if(D)ufxStart('specialcheer',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,1.4,{});t.aware=true});(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,3);a.st.cheer=3;if(a!==u)a.gauge=Math.min(100,(a.gauge||0)+35);if(D)dpop(a.id,'파이팅!','heal')});try{SFX.play('star')/* 2026-12-31 빵빠레 → 별 소리 */}catch(e){}}},
 lazynap:{n:'낮잠 시간',cd:4,tg:'aa',k:'buff',d:'【미각성】 …그냥 잠들어요. 자기 체력 10%만 회복. ✦초월 3 각성 시 「아… 나중에…(진심)」: 아군 전체 체력 40% 회복 + 디버프 전부 해제 + 보호막(잉여대머리 최대 체력 25%, 3턴) + 공격력 +30%(3턴) + 3턴 지속 회복 + 다른 아군 궁극기 게이지 +25',f:u=>{const aw=u.m&&(u.m.tr||0)>=3;if(D)ufxStart(aw?'lazywake':'lazynap',u,null,{});if(!aw){heal(u,u.maxhp*.1);if(D)dpop(u.id,'쿨쿨…','heal');try{SFX.play('heal')}catch(e){}return}const sv=Math.round(u.maxhp*.25);(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{heal(a,a.maxhp*.4);['burn','poison','freeze','stun','slow','weak','bleed','mark','silence','sleep','fear'].forEach(k=>{delete a.st[k]});a.st.atkUp=Math.max(a.st.atkUp||0,3);a.st.regen={t:3,v:Math.round(a.maxhp*.06)};a.st.shield={v:Math.max(sv,(a.st.shield&&a.st.shield.v)||0),t:4,src:'lazy',at:performance.now()+UCUT};if(a!==u)a.gauge=Math.min(100,(a.gauge||0)+25);if(D)dpop(a.id,'보호막 '+sv,'heal')});try{SFX.play('heal');setTimeout(()=>SFX.play('shield'),500)}catch(e){}}},
 shadowfinale:{n:'섀도우 피날레',cd:4,tg:'ae',r:4,k:'atk',d:'그림자 사슬로 주변 4칸 적을 묶고 일제 사격. 적 전체에 288% 피해(치명타 +15%) + 표식(2턴간 받는 피해 25% 증가)',f:u=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=4));if(D)ufxStart('shadowfinale',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,1.8,{crit:.15});if(t.hp>0)t.st.mark=Math.max(t.st.mark||0,2);t.aware=true});try{SFX.play('arrow');setTimeout(()=>SFX.play('boom'),700)}catch(e){}}},
 rainbowcanvas:{n:'무지개 캔버스',cd:4,tg:'ae',r:4,k:'atk',d:'무지개 물감 파도로 주변 4칸 적 전체에 320% 피해. 아군 전체 공격력 +100% (2턴) · 다른 아군의 궁극기 게이지 100% 충전',f:u=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=4));if(D)ufxStart('rainbowcanvas',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,2,{});t.aware=true});(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{a.st.shu=Math.max(a.st.shu||0,2);if(a!==u){a.gauge=100}if(D)dpop(a.id,a!==u?'공격력×2 · 궁극기 충전!':'공격력×2','heal')});try{SFX.play('harp');setTimeout(()=>SFX.play('buff'),600)}catch(e){}}},
 summerwave:{n:'썸머 웨이브',cd:4,tg:'ae',r:4,k:'atk',d:'거대한 파도를 일으켜 주변 4칸 적 전체에 304% 피해, 1턴 둔화. 자신 공격력↑ 2턴',f:u=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=4));if(D)ufxStart('summerwave',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,1.9,{});if(t.hp>0)t.st.slow=Math.max(t.st.slow||0,1);t.aware=true});u.st.atkUp=Math.max(u.st.atkUp||0,2);try{SFX.play('boom')}catch(e){}}},
 fandance:{n:'화풍 부채 연무',cd:4,tg:'ae',k:'atk',d:'부채를 휘둘러 주변 3칸 적 전체에 320% 피해, 1턴 둔화. 아군 전체 공격력↑ 2턴',f:u=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=3));if(D)ufxStart('fandance',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,2,{});if(t.hp>0)t.st.slow=Math.max(t.st.slow||0,1);t.aware=true});(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,2)});try{SFX.play('slash');setTimeout(()=>SFX.play('buff'),500)}catch(e){}}},
 foxwind:{n:'여우풍신의 진',cd:4,tg:'ae',r:2,k:'atk',d:'바람 여우를 불러 주변 2칸 적 전체에 창 연격 4회(각 112%), 자신 공격력↑ 2턴',f:u=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=2));if(D)ufxStart('foxwind',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{for(let i=0;i<4&&t.hp>0;i++)hit(u,t,.7,{crit:.08});t.aware=true});u.st.atkUp=Math.max(u.st.atkUp||0,2);try{SFX.play('slash');setTimeout(()=>SFX.play('arrow'),400)}catch(e){}}},
 sakurablessing:{n:'벚꽃 신령의 가호',cd:4,tg:'aa',k:'buff',d:'벚꽃 도리이를 세워 아군 전체 공격력 30% 증가(3턴) + 치명타 확률 15% 증가(3턴)',f:u=>{if(D)ufxStart('sakurablessing',u,null,{});(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,3);a.st.cheer=Math.max(a.st.cheer||0,3);if(D)dpop(a.id,'공격력↑','heal')});try{SFX.play('buff');setTimeout(()=>SFX.play('harp'),300)}catch(e){}}},
 lilyoath:{n:'백합 검의 맹세',cd:4,tg:'ae',r:2,k:'atk',d:'백합 깃발을 세우고 주변 2칸 적 전체에 연속 베기 3회(각 144%), 이후 2턴간 자신의 공격력↑',f:u=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=2));if(D)ufxStart('lilyoath',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{for(let i=0;i<3&&t.hp>0;i++)hit(u,t,.9,{crit:.1});t.aware=true});u.st.atkUp=Math.max(u.st.atkUp||0,2);try{SFX.play('slash');setTimeout(()=>SFX.play('heavy'),500)}catch(e){}}},
 foxfan:{n:'청월 · 여우불 부채',cd:4,tg:'ae',r:6,k:'atk',d:'아홉 꼬리 여우를 불러내 주변 적 전체(6칸)에 288% 피해, 30% 확률로 매혹(1턴 행동 불가). 아군 전체 공격력↑ 2턴',f:u=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=6));if(D)ufxStart('foxfan',u,fs[0],{foes:fs.map(z=>[z.x,z.y])});fs.forEach(t=>{hit(u,t,1.8,{});if(t.hp>0&&!t.boss&&Math.random()<.3)t.st.stun=1});mates(u).forEach(t=>{t.st.atkUp=Math.max(t.st.atkUp||0,2)});try{SFX.play('harp')}catch(e){}}},
 rapidshot:{n:'연속 사격',cd:4,tg:'e',k:'atk',d:'바람을 실은 화살을 연달아 쏴요. 체력이 가장 낮은 적 1명에게 88% 피해 5연타(치명타 +15%), 맞은 적 1턴 둔화',f:(u,t)=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=8));if(!fs.length)return;t=fs.sort((p,q)=>p.hp-q.hp)[0];if(D)ufxStart('rapidshot',u,t);for(let i=0;i<5&&t.hp>0;i++)hit(u,t,.55,{crit:.15});if(t.hp>0)t.st.slow=Math.max(t.st.slow||0,1)}},
 shadowmark:{n:'암살의 표식',cd:4,tg:'e',k:'atk',d:'그림자 속으로 순간 이동해 체력이 가장 낮은 적의 뒤를 X자로 벤다. 368% 피해(치명타 +25%), 대상에 표식을 남겨 2턴간 받는 피해 25% 증가',f:(u,t)=>{const fs=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=5));if(!fs.length)return;t=fs.sort((p,q)=>p.hp-q.hp)[0];if(D)ufxStart('shadowmark',u,t);t.st.mark=2;hit(u,t,2.3,{crit:.25});if(D&&t.hp>0)dpop(t.id,'표식','crit')}},
 heartshot:{n:'하트 에이스 저격',cd:4,tg:'e',k:'atk',d:'하트 카드를 실은 화살로 대상을 꿰뚫는다. 대상에게 448% 피해(치명타 확률 +30%), 처치하면 게이지 50% 회복',f:(u,t)=>{if(!t||!t.hp){const fs=foes(u).filter(z=>z.hp>0);if(!fs.length)return;t=fs.sort((p,q)=>(D?cheb(p,u)-cheb(q,u):0))[0]}if(D&&SCREEN==='dungeon'&&u.side==='a'){heartLock(u,t);return}hit(u,t,2.8,{crit:.3});if(t.hp<=0)u.gauge=Math.min(100,(u.gauge||0)+50);try{SFX.play('arrow')}catch(e){}}},
 angelbless:{n:'천사의 축복',cd:4,tg:'aa',k:'heal',d:'아군 전체를 공격력 180%만큼 회복하고 최대 체력 6% 보호막(2턴). 3턴간 지속 회복(공격력 15%)',f:u=>{mates(u).forEach(t=>{heal(t,u.atk*1.8);const sv=Math.round((t.maxhp||100)*.06);t.st.shield={v:Math.max(sv,(t.st.shield&&t.st.shield.v)||0),t:2};t.st.regen={t:3,v:Math.round(u.atk*.15)};if(D)dpop(t.id,'축복','heal')});if(D)ufxStart('angelbless',u);try{SFX.play('harp')}catch(e){}}},
 spadeace:{n:'스페이드 에이스',cd:4,tg:'ae',r:4,k:'atk',d:'스페이드 마법진 위로 카드를 흩뿌려 반경 4칸 안 적 최대 3명에게 카드 세례. 적마다 320% 피해(치명타 +25%), 체력이 가장 낮은 적은 1회 추가 타격(192%)',f:u=>{const ts=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=4)).sort((a,b)=>a.hp-b.hp).slice(0,3);if(!ts.length)return;if(D)ufxStart('spadeace',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{hit(u,t,2,{crit:.25});t.aware=true});if(ts[0].hp>0)hit(u,ts[0],1.2,{crit:.25})}},
 goldmelody:{n:'황금 선율 협주곡',cd:4,tg:'ae',r:4,k:'atk',d:'황금 악보 마법진을 펼쳐 반경 4칸 안 모든 적에게 선율을 쏟아부어요. 적마다 304% 피해(치명타 +15%), 맞은 적 2턴 둔화',f:u=>{const ts=foes(u).filter(z=>z.hp>0&&(!D||cheb(z,u)<=4));if(!ts.length)return;if(D)ufxStart('goldmelody',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{hit(u,t,1.9,{crit:.15});if(t.hp>0)t.st.slow=2;t.aware=true});try{SFX.play('harp')}catch(e){}}},
 doccure:{n:'전체 치료',cd:4,tg:'aa',k:'heal',d:'아군 전체를 공격력 220%만큼 회복하고 약한 상태이상(독·화상·둔화)을 하나씩 해제. 2턴간 지속 회복',f:u=>{mates(u).forEach(t=>{for(const k of ['poison','burn','slow','bleed'])if(t.st[k]){delete t.st[k];break}heal(t,u.atk*2.2);t.st.regen={t:2,v:Math.round(u.atk*.4)};if(D)dpop(t.id,'치료','heal')});if(D)ufxStart('doccure',u);try{SFX.play('harp')}catch(e){}}},
 kailcut:{n:'참격',cd:3,tg:'e',k:'atk',d:'전방의 적을 강하게 베어 480% 피해. 이후 2턴간 받는 피해 감소·공격력 증가',f:(u,t)=>{if(D)ufxStart('kailcut',u,t);hit(u,t,3);u.st.atkUp=Math.max(u.st.atkUp||0,2);u.st.wall=Math.max(u.st.wall||0,2);try{SFX.play('heavy')}catch(e){}}},
 dragonfist:{n:'용의 기세',cd:3,tg:'e',k:'atk',d:'연타권 3번(80%씩)에 비상각 일격 176%. 이후 3턴간 자신 공격력 증가',f:(u,t)=>{if(D)ufxStart('dragonfist',u,t);for(let i=0;i<3&&t.hp>0;i++)hit(u,t,.5);if(t.hp>0)hit(u,t,1.1);u.st.atkUp=Math.max(u.st.atkUp||0,3);try{SFX.play('heavy')}catch(e){}}},
 raindrops:{n:'빗방울 세례',cd:3,tg:'ae',k:'atk',d:'물방울 화살을 비처럼 쏟아 범위 안 모든 적에게 104% 피해 3회, 맞은 적 2턴 둔화. 이후 2턴간 자신 회피 상승(우비 파워!)',f:u=>{const ts=foes(u);if(D)ufxStart('raindrops',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{for(let i=0;i<3&&t.hp>0;i++)hit(u,t,.65);if(t.hp>0)t.st.slow=2});u.st.wall=Math.max(u.st.wall||0,2);try{SFX.play('arrow');setTimeout(()=>SFX.play('ice'),400)}catch(e){}}},
 pollyheal:{n:'위로의 꽃밭',cd:4,tg:'aa',k:'heal',d:'아군 전체를 공격력 200%만큼 회복하고, 3턴간 받는 피해 15% 감소 + 매 턴 지속 회복(공격력 25%)',f:u=>{mates(u).forEach(t=>{heal(t,u.atk*2);t.st.pguard=Math.max(t.st.pguard||0,3);t.st.regen={t:3,v:Math.round(u.atk*.25)};if(D)dpop(t.id,'회복','heal')});if(D)ufxStart('pollyheal',u);try{SFX.play('harp')}catch(e){}}},
 rosebloom:{n:'만개하는 장미 정원',cd:3,tg:'ae',k:'atk',d:'전장에 장미를 피워 범위 안 모든 적에게 184% 피해 + 2턴 화상',f:u=>{const ts=foes(u);if(D)ufxStart('rosebloom',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{hit(u,t,1.15);if(t.hp>0)t.st.burn={t:2,d:Math.round(u.atk*.35)}});try{SFX.play('fire')}catch(e){}}},
 groundpound:{n:'바닥 내려찍기',cd:3,tg:'ae',k:'atk',d:'몽둥이로 바닥을 내려쳐 주변 1칸 적 모두에게 336% 피해, 30% 확률로 1턴 기절 (수호자 제외). 이후 2턴간 자신 공격력 증가 (힘! 힘!)',f:u=>{const ts=foes(u).filter(t=>!D||cheb(t,u)<=1);if(D)ufxStart('groundpound',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{hit(u,t,2.1);if(t.hp>0&&!t.boss&&Math.random()<.3)t.st.stun=1});u.st.atkUp=Math.max(u.st.atkUp||0,2);try{SFX.play('heavy')}catch(e){}}},
 chainx:{n:'사슬 처형진',cd:4,tg:'ae',k:'atk',d:'사슬을 뻗어 범위 안 모든 적을 묶고 베어요. 170% 피해 + 수호자가 아닌 적은 1턴 기절, 모두 2턴 둔화',f:u=>{const ts=foes(u);if(D)ufxStart('chainx',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{hit(u,t,1.7);if(t.hp>0){if(!t.boss)t.st.stun=1;t.st.slow=2}});try{SFX.play('slash');setTimeout(()=>SFX.play('heavy'),700)}catch(e){}}},
 icefort:{n:'빙정 요새',cd:4,tg:'ae',r:4,k:'buff',d:'얼음 수정 요새를 세워요. 반경 4칸 모든 적 3턴 도발, 수호자가 아닌 적은 1턴 빙결. 자신은 3턴간 받는 피해 40% 감소·피해 반사, 아군 전체에 코쿄 최대 체력 15% 보호막(3턴)',f:u=>{u.st.taunt=3;u.st.wall=Math.max(u.st.wall||0,3);u.st.thorns=3;u.defending=true;const ts=foes(u);if(D)ufxStart('icefort',u,null,{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{t.aware=true;if(!t.boss)t.st.freeze=1;if(D)dpop(t.id,t.boss?'도발':'빙결','crit')});const sv=Math.round(u.maxhp*.15);(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{a.st.shield={v:Math.max(sv,(a.st.shield&&a.st.shield.v)||0),t:4,src:'kokyo',at:performance.now()+UCUT};if(D)dpop(a.id,'보호막 '+sv,'heal')});try{SFX.play('ice');setTimeout(()=>SFX.play('shield'),500)}catch(e){}}},
 crystalw:{n:'수정 방벽',cd:4,tg:'ae',k:'buff',d:'파티 둘레에 수정 방벽을 세워요. 반경 4칸 적 2턴 도발, 아군 전체 3턴간 받는 피해 30% 감소 + 최대 체력 10% 보호막',f:u=>{u.st.taunt=2;const ts=foes(u);if(D)ufxStart('crystalw',u,null,{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{t.aware=true});(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>{a.st.wall=Math.max(a.st.wall||0,3);const sv=Math.round(a.maxhp*.1);a.st.shield={v:Math.max(sv,(a.st.shield&&a.st.shield.v)||0),t:4};if(D)dpop(a.id,'방벽','heal')});try{SFX.play('ice');setTimeout(()=>SFX.play('shield'),600)}catch(e){}}},
 yinyang:{n:'음양 부적진',cd:4,tg:'ae',k:'atk',d:'모든 적에게 부적을 붙여 130% 피해 + 2턴 방어력 감소·둔화. 아군 전체는 최대 체력 10% 회복',f:u=>{const ts=foes(u);if(D)ufxStart('yinyang',u,ts[0],{foes:ts.map(t=>[t.x,t.y])});ts.forEach(t=>{hit(u,t,1.3);if(t.hp>0){t.st.armBreak=Math.max(t.st.armBreak||0,2);t.st.slow=2}});(D?onMap('a'):mates(u)).filter(a=>a.hp>0).forEach(a=>heal(a,a.maxhp*.1));try{SFX.play('harp');setTimeout(()=>SFX.play('poison'),900)}catch(e){}}},
 rosebarr:{n:'가시 장미 난타',cd:4,tg:'e',k:'atk',d:'대상에게 돌진해 10연타(45%씩) 후 가시 덩굴로 휘감아 150% 피해. 수호자가 아닌 적은 1턴 기절, 자신은 2턴 가시(피해 반사)',f:(u,t)=>{if(D)ufxStart('rosebarr',u,t);for(let i=0;i<10&&t.hp>0;i++)hit(u,t,.45);if(t.hp>0){hit(u,t,1.5);if(t.hp>0&&!t.boss)t.st.stun=1}u.st.thorns=2;try{SFX.play('slash')}catch(e){}}},
 kafheal:{n:'새벽꽃 성역',cd:4,tg:'aa',k:'heal',d:'아군 전체를 공격력 300%만큼 회복하고 해로운 효과 해제, 공격력 250%만큼 보호막 (3턴)',f:u=>{const sv=Math.round(u.atk*2.5);mates(u).forEach(t=>{heal(t,u.atk*3);for(const z of ['poison','burn','freeze','slow'])delete t.st[z];t.st.shield={v:Math.max(sv,(t.st.shield&&t.st.shield.v)||0),t:4,src:'kafne',at:performance.now()+UCUT};if(D)dpop(t.id,'보호막 '+sv,'heal')});if(D)ufxStart('kafheal',u);try{SFX.play('harp');setTimeout(()=>SFX.play('shield'),500)}catch(e){}}}});
const STN={weak:'공격↓',shu:'무지개 가호(공격력×2)',cheer:'응원',defending:'방어',thorns:'반사',shield:'보호막',stun:'기절',armBreak:'방어↓',taunt:'도발',freeze:'빙결',poison:'중독',burn:'화상',slow:'둔화',atkUp:'공격↑',wall:'수호',pguard:'꽃밭(피해↓)',regen:'재생',thunder:'낙뢰',rage:'광폭'};
function later(f,ms){const tk=B&&B.tok;setTimeout(()=>{if(B&&B.tok===tk&&!B.res)f()},SET.fast?ms*.4:ms)}
function log(t){B.log.unshift(t);B.log.length=Math.min(B.log.length,6)}
function fx(u,t,c){B.fx.push([u.id,t,c])}
const DOYA_PW=1.85; // 도야: 길드마스터의 화력 (모든 피해 배율)
function hit(u,t,m,o={}){
 if(!t||t.hp<=0)return 0;
 let a=u.atk*(u.st.weak?.75:1)*(u.st.atkUp?1.3:1)*(u.st.shu?2:1)*(u.st.rage?2-u.hp/u.maxhp:1)*(u.m&&hasQ(u.m,'coward')&&u.hp/u.maxhp<=.3?.7:1),d=o.pierce?0:t.def*(t.st.armBreak?.5:1);
 let v=Math.max(1,a*m-d*.6*Math.min(1,m))*(.9+Math.random()*.2);if(t.boss&&u.m&&u.m.uq==='ber')v*=1.4;if(D&&D.skillHit&&u.m&&u.m.tr>=3)v*=1.25;if(u.m&&u.m.uq==='doya')v*=DOYA_PW;const cr=Math.random()<u.crit+(o.crit||0)+(u.st.cheer?.15:0);if(cr)v*=1.6;
 if(t.defending)v*=.5;if(t.st.mark)v*=1.25;if(t.st.wall)v*=.6;if(t.st.pguard)v*=.85;if(t.tr==='armor'){if(!(D&&D.skillHit))v*=.5;else if(o.pierce)v*=1.2}if(D&&SCREEN==='dungeon'&&t.boss)v=bossDmg(u,t,v,cr);if(D&&t.tele&&D.skillHit&&u.side==='a'){t.tele=null;t.tcd=2;dpop(t.id,'저지!','crit')}v=Math.round(v);{const cp=u.boss&&t.side==='a'&&typeof BCAP!=='undefined'&&BCAP[u.type];if(cp)v=Math.min(v,Math.round(t.maxhp*cp))}if(t.st.thorns&&u.side!==t.side&&u.hp>0&&v>0&&D){const rf=Math.max(1,Math.round(v*.3));u.hp=Math.max(0,u.hp-rf);dpop(u.id,'반사 '+rf,'dmg')}if(t.st.shield&&t.st.shield.v>0){const ab=Math.min(t.st.shield.v,v);t.st.shield.v-=ab;v-=ab;if(t.st.shield.v<=0){delete t.st.shield;log(`${t.name}의 보호막이 깨졌어요`)}}if(window.TESTGOD&&t.side==='a')v=0;t.hp=Math.max(0,t.hp-v);fx(t,(cr?'치명! ':'')+(v||'막힘'),cr?'crit':'dmg');if(D&&SCREEN==='dungeon'){fxHit(t,cr,u);if(u.side==='a'&&!D.skillHit)gGain(u,cr?30:22);if(t.side==='a')gGain(t,8)}
 if(t.hp<=0){t.st={};t.defending=false;log(`${t.name} 쓰러짐`)}return v;
}
function heal(t,amt){if(!t||t.hp<=0)return;const v=Math.round(amt);if(D&&SCREEN==='dungeon'){SFX.play('heal');const [hx,hy]=C32(t);fxAdd({t:'rise',x:hx,y:hy,glyph:'+',pal:PAL.heal,n:3,dur:600})}t.hp=Math.min(t.maxhp,t.hp+v);fx(t,'+'+v,'heal')}
function hurt(u,v,lb){u.hp=Math.max(0,u.hp-v);fx(u,v,'dmg');if(u.hp<=0){u.st={};log(`${u.name} ${lb}(으)로 쓰러짐`)}}
function startBattle(types,boss,cb){
 const m=fmul(D.floor),cnt={};$('#battle').classList.toggle('forest',!!D.forest);
 const a=partyM().filter(r=>r.hp>0).map((r,i)=>{const s=stats(r);return{id:'a'+i,side:'a',m:r,name:r.name,img:mercSpr(r).url,maxhp:s.hp,hp:Math.min(r.hp,s.hp),atk:s.atk,def:s.def,spd:s.spd,crit:s.crit,skills:skillsOf(r),cd:{},st:{}}});
 types.forEach(t=>cnt[t]=(cnt[t]||0)+1);const seen={};
 const e=types.map((t,i)=>{const d=EN[t];seen[t]=(seen[t]||0)+1;return{id:'e'+i,side:'e',type:t,boss:d.boss,name:d.n+(cnt[t]>1?' '+'ABCD'[seen[t]-1]:''),img:enSpr(t).url,art:!!d.img,maxhp:Math.round(d.hp*m),hp:Math.round(d.hp*m),atk:Math.round(d.atk*m),def:Math.round(d.def*m),spd:d.spd+Math.floor(D.floor/4),crit:.05,cd:{},st:{}}});
 B={a,e,queue:[],round:0,log:[],fx:[],cur:null,waiting:null,sel:null,boss,cb,tok:Math.random(),res:null};
 log(boss?'던전 수호자가 계단 앞을 막아섰어요!':'적과 마주쳤어요!');rBattle();later(nextTurn,500);
}
function checkEnd(){if(B.res)return true;if(!B.e.some(x=>x.hp>0)){win();return true}if(!B.a.some(x=>x.hp>0)){lose();return true}return false}
function nextTurn(){
 if(checkEnd())return;
 if(!B.queue.length){B.round++;B.queue=[...B.a,...B.e].filter(x=>x.hp>0).map(x=>[x,x.spd*(x.st.slow?.6:1)+Math.random()*4]).sort((p,q)=>q[1]-p[1]).map(p=>p[0])}
 const u=B.queue.shift();if(!u||u.hp<=0)return nextTurn();
 B.cur=u;u.defending=false;const skip=tick(u);
 for(const k in u.cd)if(u.cd[k]>0)u.cd[k]--;
 rBattle();if(checkEnd())return;
 if(u.hp<=0||skip)return later(nextTurn,550);
 if(u.side==='a'&&!SET.auto){B.waiting=u;B.sel='atk';rBattle();return}
 later(()=>u.side==='a'?allyAI(u):enemyAI(u),420);
}
function tick(u){
 const s=u.st;let skip=false;
 if(s.poison){hurt(u,s.poison.d,'중독');if(s.poison&&--s.poison.t<=0)delete s.poison}
 if(s.burn&&u.hp>0){hurt(u,s.burn.d,'화상');if(s.burn&&--s.burn.t<=0)delete s.burn}
 if(s.regen&&u.hp>0){heal(u,s.regen.v);if(--s.regen.t<=0)delete s.regen}
 if(s.thunder&&u.hp>0){log(`${u.name}의 낙뢰가 떨어져요`);multi(u,1,1);if(--s.thunder<=0)delete s.thunder}
 for(const k of ['shu','taunt','atkUp','wall','pguard','slow','rage','armBreak','thorns','cheer','mark','weak'])if(s[k]&&--s[k]<=0)delete s[k];
 if(s.stun&&u.hp>0){skip=true;log(`${u.name}은(는) 성광에 눈이 멀어 움직이지 못해요`);if(--s.stun<=0)delete s.stun}
 if(s.freeze&&u.hp>0){skip=true;log(`${u.name}은(는) 얼어붙어 움직이지 못해요`);if(--s.freeze<=0)delete s.freeze}
 return skip;
}
function endAct(){B.waiting=null;B.sel=null;rBattle();later(nextTurn,650)}
function basic(u,t){log(`${u.name} → ${t.name} 공격`);hit(u,t,1);endAct()}
function useSkill(u,k,t){
 const s=SK[k],m=mates(u);
 if(s.tg==='a')t=k==='encore'?m.filter(x=>x!==u).sort((p,q)=>q.atk-p.atk)[0]:lowest(m);
 if(s.tg==='da')t=(u.side==='a'?B.a:B.e).find(x=>x.hp<=0)||lowest(m);
 if(s.tg==='e'&&(!t||t.hp<=0))t=lowest(foes(u));
 if(!t&&(s.tg==='a'||s.tg==='e'))return basic(u,lowest(foes(u)));
 log(`${u.name}: ${s.n}!`);s.f(u,t);u.cd[k]=s.cd;endAct();
}
function aimAt(u){
 const f=foes(u),tt=f.filter(x=>x.st.taunt);if(tt.length)return tt[0];
 const w=f.map((x,i)=>Math.max(1,4-i));let r=Math.random()*w.reduce((a,b)=>a+b,0);
 for(let i=0;i<f.length;i++){r-=w[i];if(r<=0)return f[i]}return f[0];
}
function allyAI(u){
 const ready=u.skills.filter(k=>!(u.cd[k]>0)),m=mates(u),hurtA=m.some(x=>x.hp/x.maxhp<.6),dead=B.a.some(x=>x.hp<=0),tgt=lowest(foes(u));
 let ch=ready.find(k=>SK[k].k==='heal'&&(k==='revive'?dead||hurtA:hurtA));
 if(!ch)ch=ready.find(k=>SK[k].k==='buff'&&!(k==='encore'&&m.length<2));
 if(!ch)ch=ready.filter(k=>SK[k].k==='atk').sort((a,b)=>SK[b].cd-SK[a].cd)[0];
 ch?useSkill(u,ch,tgt):basic(u,tgt);
}
function enemyAI(u){
 const d=EN[u.type],t=aimAt(u);
 if(d.boss&&B.round%3===0){log(`${u.name}: 대지 강타!`);foes(u).forEach(x=>hit(u,x,.8))}
 else if(d.aoe&&Math.random()<d.aoe){log(`${u.name}: 저주의 파동`);foes(u).forEach(x=>hit(u,x,.55))}
 else{log(`${u.name} → ${t.name} 공격`);hit(u,t,1)}
 endAct();
}
function win(){
 const m=fmul(D.floor);let xp=0,gold=0;
 for(const e of B.e){const d=EN[e.type];xp+=d.xp*m*1.5;gold+=R(d.gd[0],d.gd[1])*m}
 xp=Math.round(xp);gold=Math.round(gold);const ore=(Math.random()<.4?1:0)+(B.boss?3:0),ups=[];
 for(const u of B.a){const r=u.m;r.hp=u.hp;if(u.hp<=0)continue;r.xp+=xp;let up=false;
  while(r.lv<MAX_LV&&r.xp>=xpNeed(r.lv)){r.xp-=xpNeed(r.lv);r.lv++;up=true}
  if(r.lv>=MAX_LV)r.xp=0;if(up){r.hp=stats(r).hp;ups.push(`${r.name} Lv.${r.lv}`)}}
 D.runGold+=gold;D.runOre+=ore;
 const ml=matLv(D.floor),got={};
 for(const e of B.e){if(EN[e.type].boss){for(const k of ['metal','hide','ess'])got[mkey(k,Math.min(10,ml+1))]=(got[mkey(k,Math.min(10,ml+1))]||0)+2}else if(Math.random()<.55){const k=mkey(enMat(e.type),ml);got[k]=(got[k]||0)+1}}
 for(const k in got)D.runMats[k]=(D.runMats[k]||0)+got[k];
 const dead=rollDeaths();
 B.res={win:true,html:`<h2 style="margin:0">승리!</h2><div>경험치 +${xp} · 골드 +${gold}${ore?` · 광석 +${ore}`:''}${B.boss?' · 수호자의 증표 +1':''}</div>${Object.keys(got).length?`<div>부산물: ${Object.entries(got).map(([k,n])=>`${matName(k)} ×${n}`).join(', ')}</div>`:''}${deathHtml(dead)}${ups.length?`<div style="color:var(--gold)">레벨 업! ${ups.map(esc).join(', ')}</div>`:''}<small class="dim">쓰러진 용병은 경험치를 받지 못해요.</small>`};
 rBattle();
}
function rollDeaths(){return[]}
function deathHtml(d){return d.length?`<div style="color:#ff7a68;font-weight:700">${d.map(esc).join(', ')}이(가) 끝내 숨을 거뒀어요… 장비는 길드 창고로 돌아왔어요.</div>`:''}
function lose(){for(const u of B.a)u.m.hp=0;const d=rollDeaths();B.res={win:false,html:`<h2 style="margin:0">패배…</h2><div>파티가 모두 쓰러졌어요.</div>${deathHtml(d)}`};rBattle()}
function rBattle(){
 const el=$('#battle');if(!B){el.hidden=true;el.innerHTML='';return}el.hidden=false;
 const tg=u=>B.waiting&&!B.res&&u.side==='e'&&u.hp>0&&(B.sel==='atk'||SK[B.sel].tg==='e');
 const chips=u=>(u.defending?'<i>방어</i>':'')+Object.keys(u.st).map(k=>STN[k]?`<i>${STN[k]}</i>`:'').join('');
 const card=u=>`<div class="unit ${u.hp<=0?'dead':''} ${B.cur===u?'cur':''} ${tg(u)?'tg':''} ${u.boss?'boss':''}" data-uid="${u.id}" ${tg(u)?`data-act="tgt" data-v="${u.id}" role="button" tabindex="0"`:''}><img class="${u.art?'art':'px'}" src="${u.img}" alt=""><b>${esc(u.name)}</b><div class="bar"><i style="width:${u.hp/u.maxhp*100}%"></i></div><small>${u.hp}/${u.maxhp}</small><div class="chips">${chips(u)}</div></div>`;
 const ord=[B.cur,...B.queue].filter(x=>x&&x.hp>0).slice(0,8);
 const w=B.waiting;let cmd='';
 if(B.res)cmd=`<div class="res">${B.res.html}<button class="pri" data-act="bdone">계속하기</button></div>`;
 else if(w)cmd=`<div class="cmd"><div class="mhead"><b>${esc(w.name)}의 차례</b><span class="dim">${B.sel==='atk'||SK[B.sel].tg==='e'?'공격할 적을 누르세요':''}</span></div>
  <div class="row"><button class="sb ${B.sel==='atk'?'sel':''}" data-act="cmd" data-v="atk">공격<small>100% 피해</small></button>
  ${w.skills.map(k=>`<button class="sb ${B.sel===k?'sel':''}" data-act="cmd" data-v="${k}" ${w.cd[k]>0?'disabled':''}>${SK[k].n}${w.cd[k]>0?` (${w.cd[k]}턴)`:''}<small>${SK[k].d}</small></button>`).join('')}
  <button class="sb" data-act="cmd" data-v="def">방어<small>이번 턴 받는 피해 절반</small></button></div></div>`;
 else cmd=`<div class="cmd"><span class="dim">${B.cur?esc(B.cur.name)+' 행동 중…':'준비 중…'}</span></div>`;
 el.innerHTML=`<div class="bt"><div class="mhead"><b>${B.boss?'수호자 전투':'전투'} · ${B.round}라운드 · 지하 ${D?D.floor:''}층</b><div class="row"><button data-act="auto" ${SET.auto?'class="pri"':''}>자동 ${SET.auto?'켜짐':'꺼짐'}</button><button data-act="fast" ${SET.fast?'class="pri"':''}>2배속 ${SET.fast?'켜짐':'꺼짐'}</button></div></div>
 <div class="order"><span class="dim">행동 순서</span>${ord.map(u=>`<span class="${u.side}">${esc(u.name)}</span>`).join('')}</div>
 <div class="field"><div class="side al">${B.a.map(card).join('')}</div><div class="side en">${B.e.map(card).join('')}</div></div>
 ${cmd}<div class="log">${B.log.map(l=>`<div>${esc(l)}</div>`).join('')}</div></div>`;
 for(const [id,t,c] of B.fx){const n=el.querySelector(`[data-uid="${id}"]`);if(!n)continue;const s=document.createElement('span');s.className='fx '+c;s.textContent=t;s.style.marginLeft=(Math.random()*30-15)+'px';n.appendChild(s);setTimeout(()=>s.remove(),950)}
 B.fx=[];
}

/* ---------- 던전 턴제 전투 (시간의 탐험대 규칙: 맵 위에서 바로 싸움) ---------- */
// 내가 한 번 행동하면 동료와 적이 모두 한 번 움직인다. 따로 뜨던 전투 화면 대신 던전 맵에서 바로 싸운다.
const D4=[[0,-1],[1,0],[0,1],[-1,0]],DNAME=['위','오른쪽','아래','왼쪽'];
const SKRANGED=new Set(['heartshot','broadside','aim','bolt','pierce','rapid','freeze','ishtar']);   // 'e' 스킬 중 직선 5칸
const SKAROUND=new Set(['lotusfan','groundpound','whirl','storm']);                          // 'ae' 스킬 중 주변 1칸
const cheb=(a,b)=>{if(!a.big&&!b.big)return Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));const [dx,dy]=bigD(a,b);return Math.max(dx,dy)};
const bigD=(a,b)=>{const aw=(a.big||1)-1,bw=(b.big||1)-1;return[Math.max(0,a.x-(b.x+bw),b.x-(a.x+aw)),Math.max(0,a.y-(b.y+bw),b.y-(a.y+aw))]};
const man=(a,b)=>{if(!a.big&&!b.big)return Math.abs(a.x-b.x)+Math.abs(a.y-b.y);const [dx,dy]=bigD(a,b);return dx+dy};
const dWalk=(x,y)=>!!(D.g[y]&&D.g[y][x]===0);
const occAt=(x,y)=>D.units.find(u=>u.on&&(u.big?x>=u.x&&x<u.x+u.big&&y>=u.y&&y<u.y+u.big:u.x===x&&u.y===y));
const onMap=side=>D.units.filter(u=>u.on&&u.hp>0&&(!side||u.side===side));
const skRange=k=>SKRANGED.has(k)?'직선 5칸':SK[k].tg==='e'?'앞 1칸':SK[k].tg==='ae'?(SK[k].r?`반경 ${SK[k].r}칸`:SKAROUND.has(k)?'주변 1칸':'반경 3칸'):SK[k].tg==='s'?'자신':'반경 3칸 아군';
/* 약초·물약 (마법·잡화점) */
const HERB={r:'붉은 약초',b:'푸른 약초',g:'황금 약초'},HCOL={r:'#e0504a',b:'#4a8ae0',g:'#f2c94c'};
const POT={heal:{n:'회복 물약',d:'가장 다친 동료 1명의 체력 50% 회복',need:{r:2},gold:20},
 rage:{n:'투지의 영약',d:'파티 전원 3턴 동안 공격력 30% 증가',need:{r:1,b:2},gold:40},
 revive:{n:'소생의 물약',d:'던전에서 쓰러진 동료 1명을 체력 50%로 일으킴',need:{r:2,g:1},gold:80}};
const ELIX={n:'단련의 비약',d:'용병 1명의 체력·공격·방어 영구 +4% (한 명당 최대 5회)',need:{b:3,g:1},gold:150};
const CURE={n:'기벽 교정약',d:'용병 1명의 나쁜 기벽 하나를 없애요',need:{b:1,g:2},gold:250};
const needTxt=o=>Object.entries(o.need).map(([k,n])=>`${HERB[k]||RES[k]} ${n}`).join(' + ')+` + ${o.gold}골드`;
const canPay=o=>S.gold>=o.gold&&Object.entries(o.need).every(([k,n])=>(HERB[k]?(S.herbs[k]||0):(S.res[k]||0))>=n);
const pay=o=>{S.gold-=o.gold;for(const [k,n] of Object.entries(o.need)){if(HERB[k])S.herbs[k]-=n;else S.res[k]-=n}};
function dHerb(chance,boss){// 던전에서 약초 줍기
 if(!D.runHerbs)D.runHerbs={r:0,b:0,g:0};const fg=onMap('a').some(u=>hasQ(u.m,'forager'));
 if(boss){D.runHerbs.g++;D.runHerbs.r++;D.runHerbs.b++;return' · 약초 3종'}
 if(Math.random()>=chance+(fg?.15:0))return'';const r=Math.random(),k=r<.1+D.floor*.01?'g':r<.45?'b':'r';D.runHerbs[k]++;return' · '+HERB[k]}
