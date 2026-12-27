/* ===== 카일·리나 ★5 (2026-12-27 사용자 그림 10장) =====
 - 그림: tools/hero5krcut.py → assets/u/{kail5,rina5}*, assets/acq, assets/fx/circ(궁극기 16장·명중 4장), assets/fx/b(기본 공격 k5_*·r5_*)
 - 용병 데이터는 그대로(uq 'kail'·'rina', 직업·레벨·장비·초월 유지), 등급만 m.gup='L'·m.gr='L'. 그림·얼굴·칭호·색은 01-core UQ5(uqOf·uqK), 궁극기는 SK5.
 - 승급: hero5Up(m) → hero5Fx(m)(별 다섯 연출 → 새 획득 그림). 메인 EP.09 SCENE 14(28n-ep9.js ep9Promote)에서 부를 것.
 - 스킬 수치는 Claude 제안값(임시). 설명의 %는 코드 배율 × 1.6(ULT_BOOST). 랭킹 직업표는 안 바뀜(직업이 그대로라 SQL 필요 없음). */
Object.assign(SK,{
 starsword:{n:'성검 강림 · 새벽별',cd:4,tg:'e',k:'atk',d:'하늘에서 거대한 성검을 내리꽂아 대상에게 640% 피해, 대상 주변 2칸 적에게 272% 피해 + 2턴간 방어력 감소. 이후 자신은 3턴간 공격력 증가·받는 피해 40% 감소, 아군 전체에 최대 체력 10% 보호막(2턴)',f:(u,t)=>{const near=(D?onMap('e'):foes(u)).filter(e=>e!==t&&e.hp>0&&(!D||cheb(e,t)<=2));if(D)ufxStart('starsword',u,t,h6XY([t,...near]));
  hit(u,t,4);if(t.hp>0)t.st.armBreak=Math.max(t.st.armBreak||0,2);near.forEach(e=>{hit(u,e,1.7);if(e.hp>0)e.st.armBreak=Math.max(e.st.armBreak||0,2);e.aware=true});
  u.st.atkUp=Math.max(u.st.atkUp||0,3);u.st.wall=Math.max(u.st.wall||0,3);h6Al(u).forEach(a=>h6Sh(a,a.maxhp*.1,'raphael',2));try{SFX.play('genesis');setTimeout(()=>SFX.play('heavy'),700)}catch(e){}}},
 lilyblade:{n:'백합성검 · 만개',cd:4,tg:'ae',r:4,k:'atk',d:'백합 칼날이 피어나 주변 4칸 적 전체를 세 번 베어요(136%씩, 치명타 +15%). 가장 가까운 적은 192% 피해를 한 번 더 받아요. 이후 3턴간 아군 전체 공격력 증가, 자신은 최대 체력 15% 회복',f:u=>{const fs=h6Fo(u,4).sort((p,q)=>cheb(p,u)-cheb(q,u));if(D)ufxStart('lilyblade',u,fs[0],h6XY(fs));
  fs.forEach((t,i)=>{for(let j=0;j<3&&t.hp>0;j++)hit(u,t,.85,{crit:.15});if(!i&&t.hp>0)hit(u,t,1.2,{crit:.15});t.aware=true});h6Al(u).forEach(a=>{a.st.atkUp=Math.max(a.st.atkUp||0,3)});heal(u,u.maxhp*.15);try{SFX.play('harp');setTimeout(()=>SFX.play('slash'),350);setTimeout(()=>SFX.play('slash'),650)}catch(e){}}}});
Object.assign(UFX,{
 starsword:{n:'성검 강림 · 새벽별',who:'kail',gen:1,c:[148,149,150],dur:UCUT+3600,d0:UCUT+1700,dt:50,col:'#4a7aff',c2:'#ffe9a8'},
 lilyblade:{n:'백합성검 · 만개',who:'rina',gen:1,c:[148,149,150],dur:UCUT+3600,d0:UCUT+1700,dt:60,col:'#a060ff',c2:'#fff0ff'}});
CIRK.starsword=CIRK.lilyblade=1;
Object.assign(CIRC,{kail5:[272,270,16,.95,.92],rina5:[272,270,16,.95,.92]});
Object.assign(HITFX,{kail5:[250,237,4,.9,.9,'fox',1500,140],rina5:[250,237,4,.9,.9,'fox',1500,140]});
for(const k of ['kail5','rina5']){FV[k]='?v=1';ACQIMG[k]=1}
Object.assign(BFXS,{k5_sl:[140,103],r5_sl:[140,116]});Object.assign(BFXM,{k5_hit:[160,152,4],r5_hit:[160,152,4]});
Object.assign(BFXJ,{kail5:{sl:'k5_sl',h:'k5_hit',c:'burst_star',big:1},rina5:{sl:'r5_sl',h:'r5_hit',c:'burst_p',big:1}});
/* 승급: 등급만 올리고 늘어난 최대 체력만큼 지금 체력도 올려 줌 */
function hero5Up(m){if(!m||!UQ5[m.uq]||uq5(m))return m;const h0=stats(m).hp;m.gup='L';m.gr='L';if(m.hp>0)m.hp=Math.min(stats(m).hp,m.hp+Math.max(0,stats(m).hp-h0));save();return m}
async function hero5Fx(m){if(!m||!UQ5[m.uq])return;await Promise.all([imgReady(`assets/u/${m.uq}5_full.png${FV[m.uq+'5']}`,4000),imgReady(`assets/acq/${m.uq}5.jpg?v=2`,4000)]);await ep4UpFx(m,{five:1,top:'CHARACTER POWER UP',t1:'5성 승급 성공!'});
 await new Promise(res=>{const d=document.createElement('div');d.id='acq5';d.innerHTML=`<img src="assets/acq/${m.uq}5.jpg?v=2" alt="${esc(UNIQ[m.uq].name)} ★5"><i>화면을 누르면 계속</i>`;let gone=0;const go=()=>{if(gone)return;gone=1;d.classList.add('out');setTimeout(()=>{d.remove();res()},300)};d.onclick=go;document.body.append(d);if(window.EP0AUTO)setTimeout(go,900)})}
