/* ===== 2초월 고유 특성 (2026-12-23 사용자 확정) =====
 - 용병마다 2초월부터 고유 특성 하나. 2초월의 【선제의 기운】은 그대로 두고 그 위에 더함.
 - 세기 tr2k(m): 2초월 60% → 그 용병의 최대 초월(★3=3, ★4=4, ★5=5)에서 100%.
 - 표 TR2[영웅키] = {n:이름, d:k=>설명, 걸이…}. 걸이: atk(u,t,c) 공격 전 {m:배율,c:치명,p:방어무시}, post(u,t,v,c) 맞힌 뒤, kill(u,t,c),
   red(t,a,v,c) 받는 피해 감소 비율, hurt(t,a,v,c) 맞은 뒤, heal(u,t,amt,c) 회복량 배율, turn(u,c) 매 턴 끝, start(u,c) 층 시작, ult(u,c) 궁극기 뒤.
 - 던전 전투(D·SCREEN 'dungeon')에서만. 랭킹 전투력에는 넣지 않음(능력치만 계산).
 - 새 영웅을 만들면 TR2 에 한 줄 추가. 없으면 2초월은 【선제의 기운】만. */
const TR2={};
function tr2k(m){if(!m||!m.uq||!TR2[m.uq]||(m.tr||0)<2)return 0;const mx=trMax(m);return mx<=2?1:.6+.4*Math.min(1,(m.tr-2)/(mx-2))}
const tr2On=u=>!!(u&&u.side==='a'&&u.m&&u.hp>0&&tr2k(u.m)>0&&D&&SCREEN==='dungeon');
const tr2T=u=>TR2[u.m.uq],tr2A=()=>D?D.units.filter(z=>z.side==='a'&&z.on&&z.hp>0):[],tr2E=()=>D?D.units.filter(z=>z.side==='e'&&z.on&&z.hp>0):[];
const tr2S=u=>{const F=D.tr2||(D.tr2={fl:D.floor,u:{},n:0});return F.u[u.id]||(F.u[u.id]={})};
const tr2P=(n,k)=>Math.round(n*k*10)/10;
let TR2C=null,TR2N=0;
const tr2Hit=(u,t,m,o)=>{TR2N++;try{return hit(u,t,m,o||{})}finally{TR2N--}};
const tr2B=(u,fn)=>{if(typeof B!=='undefined'&&B)fn();else withB(u,99,99,2,fn)};
const tr2Pop=(u,t)=>{try{dpop(u.id,t,'crit')}catch(e){}};
const tr2Big=t=>!!(t&&(t.boss||t.big));
/* 시각 효과: 그림을 잠깐 띄움 (보스 그림 bpD 재사용) */
function tr2Fx(k,x,y,ms=700,w=1){(D.tr2fx||(D.tr2fx=[])).push({k,x,y,at:performance.now(),ms,w})}

/* ----- ★5 ----- */
Object.assign(TR2,{
 noel:{n:'불멸의 맹세',d:k=>`아군이 쓰러질 피해를 받으면 블화가 대신 받고, 그 층 동안 블화가 받는 피해 -${tr2P(40,k)}%. 층마다 ${k>=1?2:1}번`,
  red(t,a,v,c){return tr2S(t).vow?.4*c:0}},
 ber:{n:'수호자 처형',d:k=>`보스·대형 몹에게 피해 +${tr2P(40,k)}%. 궁극기로 체력 ${Math.round(18+12*k)}% 이하가 된 보스는 처형, 대형 몹은 궁극기 한 방에 처치`,
  atk(u,t,c){return tr2Big(t)?{m:1+.4*c}:null},
  post(u,t,v,c){if(!D.skillHit||t.hp<=0)return;if(t.boss){if(t.hp/t.maxhp<=.18+.12*c){t.hp=0;tr2Pop(t,'처형!');dlog(`${u.name}의 【수호자 처형】!`,'gold')}}else if(t.big){t.hp=0;tr2Pop(t,'처형!')}}},
 kokyo:{n:'절대 영도',d:k=>`맞을 때마다 주변 적 전원 둔화. 같은 적을 3번 둔화시키면 ${k>=1?2:1}턴 동결`,
  hurt(t,a,v,c){for(const e of tr2E()){if(cheb(e,t)>1)continue;e.st.slow=Math.max(e.st.slow||0,1);e.frz3=(e.frz3||0)+1;if(e.frz3>=3){e.frz3=0;e.st.stun=Math.max(e.st.stun||0,c>=1?2:1);tr2Pop(e,'동결!');tr2Fx('ice_spike',e.x,e.y,900)}}}},
 mudi:{n:'세계수의 노래',d:k=>`궁극기를 쓰면 아군 전원 체력 ${tr2P(100,k)}% 회복, 3턴 동안 받는 피해 -${tr2P(50,k)}%`,
  ult(u,c){tr2B(u,()=>{for(const a of tr2A())heal(a,a.maxhp*c)});D.tr2buf={t:D.turn+3,red:.5*c};dlog('【세계수의 노래】 아군 전원 회복 · 받는 피해 감소','gold')}},
 kafne:{n:'꽃은 다시 핀다',d:k=>`쓰러진 아군을 체력 ${tr2P(100,k)}%로 바로 부활, 층마다 ${k>=1?2:1}번. 부활한 아군은 2턴 동안 공격 +30%`},
 gungsung:{n:'열네 발의 폭풍',d:k=>`궁극기 뒤 화살 ${Math.round(6*k)}발이 무작위 적에게 더 날아가고(공격 40%), 맞은 적 옆으로 튀어 절반 피해`,
  ult(u,c){const n=Math.round(6*c);tr2B(u,()=>{for(let i=0;i<n;i++){const E=tr2E().filter(e=>cheb(e,u)<=8);if(!E.length)break;const e=pick(E);tr2Hit(u,e,.4);for(const f of tr2E())if(f!==e&&cheb(f,e)<=1)tr2Hit(u,f,.2)}})}},
 jeogyeok:{n:'하트 에이스 원샷',d:k=>`체력 50% 이하 적에게 확정 치명타, 치명타 피해 +${tr2P(50,k)}%. 처치하면 게이지 100% 회복`,
  atk(u,t,c){return t.hp/t.maxhp<=.5?{c:1,m:1+.5*c/1.6}:null},kill(u,t,c){u.gauge=100}},
 chunsik:{n:'저승길 안내',d:k=>`체력 30% 이하 적을 치면 강 건너로 보내 즉사(보스는 남은 체력의 ${tr2P(15,k)}% 추가 피해). 처치하면 바로 한 번 더 공격(턴마다 3번까지)`,
  post(u,t,v,c){if(t.hp<=0||t.hp/t.maxhp>.3)return;if(t.boss){const x=Math.round(t.hp*.15*c);t.hp=Math.max(1,t.hp-x);tr2Pop(t,'저승길 -'+x)}else{t.hp=0;tr2Pop(t,'저승길!');tr2Fx('book_slash',t.x,t.y,600)}},
  kill(u,t,c){const S=tr2S(u);if(S.tn!==D.turn){S.tn=D.turn;S.ch=0}if(S.ch>=3)return;const e=tr2E().filter(z=>cheb(z,u)<=3).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0];if(!e)return;S.ch++;tr2Pop(u,'한 번 더!');tr2Hit(u,e,1)}},
 bluff:{n:'올인',d:k=>`공격할 때마다 ${tr2P(25,k)}% 확률로 피해 3배, ${tr2P(5,k)}% 확률로 즉사(보스 제외). 층마다 처음 받는 공격 1번 무효`,
  atk(u,t,c){if(!t.boss&&Math.random()<.05*c)return{ko:1};return Math.random()<.25*c?{m:3,lb:'올인 ×3'}:null},
  red(t,a,v,c){const S=tr2S(t);if(!S.void){S.void=1;tr2Pop(t,'블러핑!');return 1}return 0}},
 doya:{n:'길드마스터의 명령',d:k=>`파티 전원 공격 +${tr2P(15,k)}%. 궁극기를 쓴 자리 주변에 3턴 동안 불바다(매 턴 공격 ${tr2P(30,k)}% 피해)`,
  ult(u,c,p,pre){const R=(p&&p.er)||8,C=new Set();const P=(pre||[]).filter(e=>cheb(e,u)<=R);if(!P.length)for(const e of tr2E())if(cheb(e,u)<=R)P.push(e);for(const e of P.slice(0,6))for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(dWalk(e.x+i,e.y+j))C.add((e.x+i)+','+(e.y+j));if(C.size)(D.tr2fire||(D.tr2fire=[])).push({u:u.id,t:D.turn+3,c:[...C].map(s=>s.split(',').map(Number)),m:.3*c})}},
 tissue:{n:'최후의 심판',d:k=>`궁극기가 적 방어를 100% 무시하고 피해 +${tr2P(30,k)}%`},
 shushu:{n:'걸작',d:k=>`궁극기 뒤 아군 전원 게이지 +${Math.round(30*k)}%, 아군에게 걸린 강화 효과 지속 +2턴`,
  ult(u,c){for(const a of tr2A()){if(a!==u)a.gauge=Math.min(100,(a.gauge||0)+Math.round(30*c));for(const s of ['atkUp','regen','shield','cheer','wall'])if(a.st[s]){if(typeof a.st[s]==='number')a.st[s]+=2;else if(a.st[s].t!=null)a.st[s].t+=2}}}},
 gumiho:{n:'아홉 꼬리 여우불',d:k=>`매 턴 여우불 3발(각 공격 ${tr2P(50,k)}%)이 무작위 적에게 날아가 화상`,
  turn(u,c){const E=tr2E().filter(e=>cheb(e,u)<=7);if(!E.length)return;tr2B(u,()=>{for(let i=0;i<3;i++){const L=tr2E().filter(e=>cheb(e,u)<=7);if(!L.length)break;const e=pick(L);tr2Hit(u,e,.5*c,{pierce:false});if(e.hp>0)e.st.burn={t:2,d:Math.round(u.atk*.2*c)};tr2Fx('card_foxfire',e.x,e.y,650,.8)}})}},
 seokju:{n:'독주회',d:k=>`궁극기 연주로 적 전원 공격 약화·방어 반감 ${k>=1?3:2}턴. 그사이 적이 쓰러지면 지속 +1턴`,
  ult(u,c){const n=c>=1?3:2;for(const e of tr2E()){e.st.weak=Math.max(e.st.weak||0,n);e.st.armBreak=Math.max(e.st.armBreak||0,n)}D.tr2solo={t:D.turn+n};tr2Fx('duo_notes',u.x,u.y,1200,1.4)}}
});
/* ----- ★3·★4 ----- */
Object.assign(TR2,{
 chunsam:{n:'대신 맞기',d:k=>`옆 칸 아군이 받는 피해 ${tr2P(20,k)}%를 대신 받아요`},
 kail:{n:'앞은 내가',d:k=>`파티장일 때 받는 피해 -${tr2P(15,k)}%`,red(t,a,v,c){return D.lead===t?.15*c:0}},
 rina:{n:'함께라면',d:k=>`카일과 같은 파티면 둘 다 공격 +${tr2P(8,k)}% · 받는 피해 -${tr2P(8,k)}%`,atk(u,t,c){return tr2A().some(a=>a.m&&a.m.uq==='kail')?{m:1+.08*c}:null},red(t,a,v,c){return tr2A().some(z=>z.m&&z.m.uq==='kail')?.08*c:0}},
 yong:{n:'아뵤!',d:k=>`기본 공격 ${tr2P(20,k)}% 확률로 한 번 더(60%)`,post(u,t,v,c){if(!D.skillHit&&t.hp>0&&Math.random()<.2*c){tr2Pop(u,'아뵤!');tr2Hit(u,t,.6)}}},
 nerio:{n:'밀물',d:k=>`매 턴 체력 ${tr2P(3,k)}% 회복`,turn(u,c){if(u.hp<u.maxhp)tr2B(u,()=>heal(u,u.maxhp*.03*c))}},
 butler:{n:'모시겠습니다',d:k=>`파티장이 받는 피해 -${tr2P(10,k)}%`},
 bear:{n:'포근 방패',d:k=>`층 시작 때 보호막(최대 체력 ${tr2P(10,k)}%)`,start(u,c){u.st.shield={v:Math.round(u.maxhp*.1*c),t:6}}},
 teddy:{n:'곰 인형',d:k=>`층마다 처음 체력 50% 아래로 떨어지면 ${tr2P(15,k)}% 회복`,hurt(t,a,v,c){const S=tr2S(t);if(!S.doll&&t.hp>0&&t.hp/t.maxhp<.5){S.doll=1;heal(t,t.maxhp*.15*c);tr2Pop(t,'곰 인형!')}}},
 pack:{n:'짐꾼',d:k=>`적을 쓰러뜨릴 때 ${tr2P(10,k)}% 확률로 재료 1개 더`},
 crus:{n:'돌격',d:k=>`층마다 첫 공격 피해 +${tr2P(40,k)}%`,atk(u,t,c){const S=tr2S(u);if(S.first)return null;S.first=1;return{m:1+.4*c,lb:'돌격!'}}},
 sprout:{n:'뿌리 내리기',d:k=>`그 턴에 움직이지 않았으면 받는 피해 -${tr2P(15,k)}%`,red(t,a,v,c){const S=tr2S(t);return S.px===t.x&&S.py===t.y?.15*c:0},turn(u,c){const S=tr2S(u);S.px=u.x;S.py=u.y}},
 moon:{n:'먼저 막기',d:k=>`층마다 처음 받는 공격 피해 -${tr2P(50,k)}%`,red(t,a,v,c){const S=tr2S(t);if(S.blk)return 0;S.blk=1;return .5*c}},
 crim:{n:'피의 맹세',d:k=>`잃은 체력 10%마다 공격 +${tr2P(3,k)}%`,atk(u,t,c){return{m:1+.03*c*Math.floor((1-u.hp/u.maxhp)*10)}}},
 aqua:{n:'물결 치유',d:k=>`공격할 때 가장 다친 아군 체력 ${tr2P(2,k)}% 회복`,post(u,t,v,c){const a=tr2A().sort((p,q)=>p.hp/p.maxhp-q.hp/q.maxhp)[0];if(a&&a.hp<a.maxhp)heal(a,a.maxhp*.02*c)}},
 spear:{n:'여우 창',d:k=>`공격이 뒤 칸 적에게도 ${tr2P(50,k)}% 피해`,post(u,t,v,c){const dx=Math.sign(t.x-u.x),dy=Math.sign(t.y-u.y),b=tr2E().find(e=>e!==t&&e.x===t.x+dx&&e.y===t.y+dy);if(b)tr2Hit(u,b,.5*c)}},
 knight3:{n:'백합의 검',d:k=>`치명타 피해 +${tr2P(20,k)}%`,post(u,t,v,c,cr){if(cr&&t.hp>0){const x=Math.round(v*.2*c/1.6);t.hp=Math.max(0,t.hp-x)}}},
 grok:{n:'그록 세다',d:k=>`${tr2P(15,k)}% 확률로 적 기절(1턴)`,post(u,t,v,c){if(t.hp>0&&!t.boss&&Math.random()<.15*c){t.st.stun=Math.max(t.st.stun||0,1);tr2Pop(t,'쾅! 기절')}}},
 banjjak:{n:'앵콜',d:k=>`궁극기 뒤 ${tr2P(25,k)}% 확률로 게이지 50% 회복`,ult(u,c){if(Math.random()<.25*c){u.gauge=Math.max(u.gauge||0,50);tr2Pop(u,'앵콜!')}}},
 miko:{n:'방울 가호',d:k=>`${k>=1?3:4}턴마다 아군 1명의 나쁜 상태 해제`,turn(u,c){const S=tr2S(u);S.n=(S.n||0)+1;if(S.n<(c>=1?3:4))return;const bad=['stun','slow','weak','armBreak','poison','burn','charm','pump','blind','mark'];const a=tr2A().find(z=>bad.some(k=>z.st[k]));if(!a)return;S.n=0;for(const k of bad)delete a.st[k];tr2Pop(a,'방울 가호')}},
 cutie:{n:'응원 솜',d:k=>`층 시작 때 아군 전원 게이지 +${Math.round(10*k)}%`,start(u,c){for(const a of tr2A())a.gauge=Math.min(100,(a.gauge||0)+Math.round(10*c))}},
 allr:{n:'만능 가방',d:k=>`3턴마다 가장 약한 아군에게 보호막(최대 체력 ${tr2P(8,k)}%)`,turn(u,c){const S=tr2S(u);S.n=(S.n||0)+1;if(S.n<3)return;S.n=0;const a=tr2A().sort((p,q)=>p.hp/p.maxhp-q.hp/q.maxhp)[0];if(a){a.st.shield={v:Math.max(Math.round(a.maxhp*.08*c),(a.st.shield&&a.st.shield.v)||0),t:4};tr2Pop(a,'만능 가방')}}},
 lazy:{n:'5분만 더',d:k=>`층마다 2턴이 지난 뒤부터 회복량 +${tr2P(40,k)}%`,heal(u,t,amt,c){return (D.tr2&&D.tr2.n>=2)?1+.4*c:1}},
 angel:{n:'따뜻한 빛',d:k=>`체력 30% 이하 아군 회복량 +${tr2P(30,k)}%`,heal(u,t,amt,c){return t.hp/t.maxhp<=.3?1+.3*c:1}},
 doctor:{n:'의사(?)',d:k=>`회복이 ${tr2P(10,k)}% 확률로 2배, 5% 확률로 절반`,heal(u,t,amt,c){const r=Math.random();return r<.1*c?2:r<.1*c+.05?.5:1}},
 polly:{n:'어리버리',d:k=>`회복이 ${tr2P(15,k)}% 확률로 1.5배`,heal(u,t,amt,c){return Math.random()<.15*c?1.5:1}},
 pirate:{n:'보물 냄새',d:k=>`출전한 던전 골드 +${tr2P(10,k)}%`},
 chunbae:{n:'순풍',d:k=>`층 시작 때 게이지 +${Math.round(15*k)}%`,start(u,c){u.gauge=Math.min(100,(u.gauge||0)+Math.round(15*c))}},
 agent:{n:'표적 고정',d:k=>`같은 적을 연달아 칠 때마다 피해 +${tr2P(8,k)}%(3번까지)`,atk(u,t,c){const S=tr2S(u);S.st=S.tg===t.id?Math.min(3,(S.st||0)+1):0;S.tg=t.id;return S.st?{m:1+.08*c*S.st}:null}},
 beach:{n:'끝나지 않는 여름',d:k=>`층을 내려갈 때마다 체력 ${tr2P(5,k)}% 회복`,start(u,c){if(D.floor>1&&u.hp<u.maxhp)u.hp=Math.min(u.maxhp,u.hp+Math.round(u.maxhp*.05*c))}},
 fairy:{n:'바람의 가호',d:k=>`3칸 이상 떨어진 적에게 피해 +${tr2P(12,k)}%`,atk(u,t,c){return cheb(u,t)>=3?{m:1+.12*c}:null}},
 bitdol:{n:'물풍선',d:k=>`기본 공격에 맞은 적 둔화(1턴)`,post(u,t,v,c){if(!D.skillHit&&t.hp>0)t.st.slow=Math.max(t.st.slow||0,1)}},
 minsik:{n:'흐르는 물',d:k=>`맞으면 ${tr2P(20,k)}% 확률로 반격(80%)`,hurt(t,a,v,c){if(a&&a.hp>0&&t.hp>0&&cheb(a,t)<=1&&Math.random()<.2*c){tr2Pop(t,'반격!');tr2Hit(t,a,.8)}}},
 dancer:{n:'꽃바람',d:k=>`치명타가 나면 아군 전원 게이지 +${Math.round(6*k)}%`,post(u,t,v,c,cr){if(cr)for(const a of tr2A())a.gauge=Math.min(100,(a.gauge||0)+Math.round(6*c))}},
 doyun:{n:'부채 바람',d:k=>`기본 공격이 옆 적에게도 ${tr2P(30,k)}% 피해`,post(u,t,v,c){if(D.skillHit)return;for(const e of tr2E())if(e!==t&&cheb(e,t)<=1)tr2Hit(u,e,.3*c)}},
 assn:{n:'그림자 습격',d:k=>`층마다 첫 공격 확정 치명타${k>=1?'':' (치명 피해 -20%)'}`,atk(u,t,c){const S=tr2S(u);if(S.first)return null;S.first=1;return{c:1,m:c>=1?1:.8,lb:'그림자 습격!'}}},
 labd:{n:'시제품 방벽',d:k=>`층 시작부터 3턴 동안 아군 전원 받는 피해 -${tr2P(10,k)}%`},
 cheer:{n:'파이팅!',d:k=>`파티 전원 치명타 +${tr2P(3,k)}%`},
 rose:{n:'장미 가시',d:k=>`근접 공격한 적에게 받은 피해 ${tr2P(15,k)}% 반사`,hurt(t,a,v,c){if(a&&a.hp>0&&cheb(a,t)<=1&&v>0){const r=Math.max(1,Math.round(v*.15*c));a.hp=Math.max(0,a.hp-r);tr2Pop(a,'가시 '+r)}}}
});
/* 파티 전체에 걸리는 것 (★5 도야·치어·집사·시제품) */
function tr2Aura(){const r={atk:0,crit:0,leadRed:0,allRed:0};for(const a of tr2A()){if(!tr2On(a))continue;const k=tr2k(a.m),q=a.m.uq;if(q==='doya')r.atk+=.15*k;if(q==='cheer')r.crit+=.03*k;if(q==='butler')r.leadRed=Math.max(r.leadRed,.1*k);if(q==='labd'&&D.tr2&&D.tr2.n<3)r.allRed=Math.max(r.allRed,.1*k)}return r}

/* ----- 공격 걸이 ----- */
{const _h=hit;hit=function(u,t,m,o={}){
 if(!D||SCREEN!=='dungeon'||TR2N>2||!u||!t)return _h.apply(this,arguments);
 const A=tr2On(u)?tr2T(u):null,c=A?tr2k(u.m):0,au=u.side==='a'?tr2Aura():null;let mm=1,cc=0,lb=null,ko=false;o=Object.assign({},o);
 if(A&&A.atk&&TR2N===0){const r=A.atk(u,t,c);if(r){mm*=r.m||1;cc+=r.c||0;if(r.p)o.pierce=true;if(r.lb)lb=r.lb;if(r.ko)ko=true}}
 if(D.tr2ult===u.id&&u.m&&u.m.uq==='tissue'&&tr2On(u)){o.pierce=true;mm*=1+.3*c}
 if(au){mm*=1+au.atk;cc+=au.crit}
 const h0=t.hp,a0=u.atk,c0=u.crit,fx0=(typeof B!=='undefined'&&B)?B.fx.length:0;let v;
 u.atk=a0*mm;u.crit=(c0||0)+cc;try{v=_h.call(this,u,t,m,o)}finally{u.atk=a0;u.crit=c0}
 const cr=!!(typeof B!=='undefined'&&B&&B.fx.slice(fx0).some(f=>f[0]===t.id&&String(f[1]).startsWith('치명')));
 if(lb)tr2Pop(u,lb);
 if(ko&&t.hp>0&&!t.boss){t.hp=0;tr2Pop(t,'올인 즉사!')}
 // 받는 쪽 피해 감소 (되돌려 줌)
 if(t.side==='a'&&v>0){let red=0;const T=tr2On({...t,hp:1})?tr2T(t):null,tc=T?tr2k(t.m):0;if(T&&T.red&&TR2N===0)red=Math.max(red,T.red(t,u,v,tc));
  if(au===null){const aa=tr2Aura();if(D.lead===t)red=Math.max(red,aa.leadRed);red=Math.max(red,aa.allRed)}
  if(D.tr2buf&&D.turn<D.tr2buf.t)red=Math.max(red,D.tr2buf.red);
  if(red>0){const back=Math.round(v*Math.min(1,red));t.hp=Math.min(t.maxhp,t.hp+back);v-=back}
  // 춘삼이: 옆 칸 아군 피해 20% 대신
  const cs=tr2A().find(z=>z!==t&&z.m&&z.m.uq==='chunsam'&&tr2On(z)&&cheb(z,t)<=1);if(cs&&v>0&&t.hp>0){const sh=Math.round(v*.2*tr2k(cs.m));t.hp=Math.min(t.maxhp,t.hp+sh);cs.hp=Math.max(1,cs.hp-sh)}
  // 쓰러질 때: 블화 맹세 → 카프네 부활
  if(t.hp<=0&&h0>0){const nv=tr2A().find(z=>z!==t&&z.m&&z.m.uq==='noel'&&tr2On(z));if(nv){const S=tr2S(nv),mx=tr2k(nv.m)>=1?2:1;if((S.vn||0)<mx&&nv.hp>v*.5){S.vn=(S.vn||0)+1;S.vow=1;t.hp=h0;nv.hp=Math.max(1,nv.hp-Math.round(v*(1-.4*tr2k(nv.m))));tr2Pop(nv,'불멸의 맹세!');dlog(`${nv.name}이(가) ${t.name} 대신 공격을 받았어요!`,'gold')}}}
  if(t.hp<=0){const kf=tr2A().find(z=>z!==t&&z.m&&z.m.uq==='kafne'&&tr2On(z));if(kf){const S=tr2S(kf),mx=tr2k(kf.m)>=1?2:1;if((S.rv||0)<mx){S.rv=(S.rv||0)+1;t.hp=Math.max(1,Math.round(t.maxhp*tr2k(kf.m)));t.st={atkUp:2};tr2Pop(t,'꽃은 다시 핀다!');tr2Fx('card_lotus',t.x,t.y,1100,1.4);dlog(`${kf.name}의 꽃으로 ${t.name}이(가) 다시 일어났어요!`,'gold')}}}
  if(T&&T.hurt&&t.hp>0&&TR2N===0)T.hurt(t,u,v,tc)}
 if(A&&TR2N===0){if(A.post)A.post(u,t,v,c,cr);if(t.hp<=0&&h0>0&&A.kill)A.kill(u,t,c)}
 if(t.side==='e'&&t.hp<=0&&h0>0){const pk=tr2A().find(z=>z.m&&z.m.uq==='pack'&&tr2On(z));if(pk&&Math.random()<.1*tr2k(pk.m)&&typeof enMat==='function'){try{const mt=enMat(t.type);if(mt){D.runMats=D.runMats||{};D.runMats[mt]=(D.runMats[mt]||0)+1;tr2Pop(pk,'짐꾼 +1')}}catch(e){}}
  if(D.tr2solo&&D.turn<D.tr2solo.t)D.tr2solo.t++}
 return v}}
/* ----- 회복 걸이 (누가 회복시키는지는 withB 로 앎) ----- */
{const _w=withB;withB=function(u){const p=TR2C;TR2C=u;try{return _w.apply(this,arguments)}finally{TR2C=p}}}
{const _hl=heal;heal=function(t,amt){const u=TR2C;if(D&&SCREEN==='dungeon'&&u&&tr2On(u)){const A=tr2T(u),c=tr2k(u.m);if(A.heal)amt*=A.heal(u,t,amt,c);
  if(u.m.uq==='mudi'&&t&&t.hp>0){const over=t.hp+amt-t.maxhp;if(over>0){const sv=Math.round(over*.5*c);t.st.shield={v:Math.max(sv,(t.st.shield&&t.st.shield.v)||0),t:4}}}}
 return _hl.call(this,t,amt)}}
/* ----- 궁극기 걸이 ----- */
{const _ds=doSkill;doSkill=function(u,k,p){const on=tr2On(u),pre=on?tr2E().map(e=>({x:e.x,y:e.y})):null;if(on)D.tr2ult=u.id;let r;try{r=_ds.apply(this,arguments)}finally{if(D&&D.tr2ult===u.id)D.tr2ult=null}
 if(on&&D){const A=tr2T(u);if(A.ult)try{A.ult(u,tr2k(u.m),p,pre)}catch(e){console.error(e)}}return r}}
/* ----- 턴 끝·층 시작 걸이 ----- */
function tr2Floor(){if(!D)return;if(!D.tr2||D.tr2.fl!==D.floor){D.tr2={fl:D.floor,u:{},n:0};D.tr2fire=null;D.tr2buf=null;for(const a of tr2A())if(tr2On(a)){const A=tr2T(a);if(A.start)try{A.start(a,tr2k(a.m))}catch(e){}}}}
{const _t=turnEnd;turnEnd=function(){const r=_t.apply(this,arguments);try{if(!D||SCREEN!=='dungeon')return r;tr2Floor();D.tr2.n++;
 for(const a of tr2A())if(tr2On(a)){const A=tr2T(a);if(A.turn)A.turn(a,tr2k(a.m))}
 if(D.tr2fire){D.tr2fire=D.tr2fire.filter(f=>D.turn<f.t);for(const f of D.tr2fire){const u=D.units.find(z=>z.id===f.u);if(!u)continue;tr2B(u,()=>{for(const e of tr2E())if(f.c.some(([x,y])=>x===e.x&&y===e.y))tr2Hit(u,e,f.m,{pierce:true})})}try{reap()}catch(e){}}
 if(D.tr2gold==null)D.tr2gold=D.runGold||0;const dg=(D.runGold||0)-D.tr2gold;if(dg>0){const pr=tr2A().find(z=>z.m&&z.m.uq==='pirate'&&tr2On(z));if(pr)D.runGold+=Math.round(dg*.1*tr2k(pr.m))}D.tr2gold=D.runGold||0;
 try{reap();hud()}catch(e){}}catch(e){console.error(e)}return r}}
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{if(D&&SCREEN==='dungeon')setTimeout(tr2Floor,50)}catch(e){}return r}}
/* ----- 그리기: 불바다·잠깐 뜨는 그림 ----- */
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{if(D&&D.tr2fire)for(const f of D.tr2fire)for(const [X,Y] of f.c){x.fillStyle=`rgba(255,90,30,${.22+.1*Math.sin((now||performance.now())/120+X)})`;x.fillRect(X*T+1,Y*T+1,T-2,T-2);bpD(x,'card_fireline',X*T+T/2,Y*T+T-1,T*1.05,{a:.85})}}catch(e){}return r}}
{const _w=bossWorld;bossWorld=function(x,T){const r=_w.apply(this,arguments);try{if(D&&D.tr2fx){const now=performance.now();D.tr2fx=D.tr2fx.filter(f=>now-f.at<f.ms);for(const f of D.tr2fx){const e=(now-f.at)/f.ms;bpD(x,f.k,f.x*T+16,f.y*T+12-e*10,T*f.w*(e<.2?.6+e*2:1),{c:1,a:e>.6?(1-e)/.4:1})}}}catch(e){}return r}}
