/* ===== 비밀상인 대머리 (2026-12-29 사용자 그림·지시) =====
   던전 층에 들어갈 때마다 5% 확률(SMP)로 나타남. 한 번 나타난 탐험에서는 다시 안 나옴(D.smer.seen). 다음 층으로 가면 사라짐.
   레이드·견습 숲길·보스 층·마지막 층엔 안 나옴. 자리는 보물상자와 같은 규칙(tcSpot): 시작점에서 걸어갈 수 있고 넓은 곳.
   그 칸은 막힘(D.g 값 4 = 못 걷지만 바닥 그림은 그대로). 부딪히거나 옆 칸에 서면 상점 창이 열림(멀어졌다 다시 오면 또 열림).
   물건은 골드로 삼. 그림 = tools/smercut.py(도트·얼굴·큰 그림) + tools/smitemcut.py(물건 24개).
   물건 이름·효과·값은 Claude 제안(임시, 사용자 확인 대기): 표 SMI 한 줄씩. t = 0 보통 · 1 귀함.
   효과는 산 순간 바로: 「이번 탐험」은 D.party 유닛 능력치를 바로 바꿈(탐험이 끝나면 원래대로), 「이번 층」은 지금 층 몹만. */
const SMP=.05;
const SMA='assets/npc/smer/';
const SMIM={win:SMA+'win.webp?v=1',sh:SMA+'smer.webp?v=1',full:SMA+'full.webp?v=1',f:i=>SMA+`f${i}.webp?v=1`,it:i=>SMA+`it${String(i).padStart(2,'0')}.webp?v=1`};
/* 도트 칸: 0 정면A 1 옆 2 뒤 3 정면B 4~9 정면 걷기 10~15 뒤 걷기 16 인사 17 동전 18 두 팔 */
const SMC={cw:210,ch:180,ft:176,vis:156};
const smOk=()=>!!D&&!D.raid&&!D.novice&&SCREEN==='dungeon';
const smHere=()=>D&&D.smer&&D.smer.flo===D.floor&&D.smer.c?D.smer:null;
const smAlly=()=>(D.party||[]).filter(u=>u.on&&u.hp>0);
const smFoes=()=>onMap('e').filter(u=>u.hp>0&&!u.boss&&!(EN[u.type]||{}).boss);
const smBuffU=(f)=>{for(const u of (D.party||[]))f(u)};
const smRun=(k,v)=>{D.smer.buf=D.smer.buf||{};D.smer.buf[k]=(D.smer.buf[k]||0)+v};
/* [번호, 이름, 설명, 값, 귀함, 줄 수 있나(이유 글자 or ''), 주기] */
const SMI=[
 [1,'초록 거품 물약','파티 전원 HP 40% 회복',150,0,()=>'',()=>{for(const u of smAlly())heal(u,u.maxhp*.4)}],
 [2,'은하수 물약','파티 전원 궁극기 게이지 +50',300,0,()=>'',()=>{for(const u of smAlly())u.gauge=Math.min(100,(u.gauge||0)+50)}],
 [3,'금 간 하트 물약','쓰러진 동료를 모두 HP 40%로 일으킴',400,0,()=>revivable().length?'':'쓰러진 동료가 없어요',()=>{for(const dn of revivable()){const q=freeNear(D.lead.x,D.lead.y,3);if(!q)break;place(dn,...q);dn.hp=Math.round(dn.maxhp*.4);dn.st={};dn.m.hp=dn.hp;dpop(dn.id,'부활','heal')}}],
 [4,'해골 연기 물약','이번 탐험 동안 공격력 +15%',500,0,()=>'',()=>{smBuffU(u=>u.atk=Math.round(u.atk*1.15));smRun('atk',15)}],
 [5,'리본 하트 묘약','이번 탐험 동안 최대 HP +15%',400,0,()=>'',()=>{smBuffU(u=>{const g=Math.round(u.maxhp*.15);u.maxhp+=g;if(u.hp>0)u.hp+=g});smRun('hp',15)}],
 [6,'영혼의 등불','이번 탐험 동안 치명타 확률 +8%',450,0,()=>'',()=>{smBuffU(u=>u.crit=(u.crit||0)+.08);smRun('crit',8)}],
 [7,'봉인된 마도서','파티 전원 궁극기 게이지 가득',900,1,()=>'',()=>{for(const u of smAlly())u.gauge=100}],
 [8,'왕실 소환장','노예소환권 1장',3000,1,()=>'',()=>{S.tix=(S.tix||0)+1}],
 [9,'해골 열쇠','이 층 보물상자 열쇠를 바로 얻음',350,0,()=>{const t=typeof tcHere==='function'&&tcHere();return !t||t.c.open?'이 층엔 보물상자가 없어요':t.key?'열쇠를 이미 갖고 있어요':''},()=>{const t=tcHere();t.key=1;t.dr=null;t.shown=performance.now();try{SFX.play('coin')}catch(e){}}],
 [10,'계약의 도장','★3 초월석 (내 ★3 용병 중 하나에게)',2500,1,()=>casTrL(3).length?'':'초월할 ★3 용병이 없어요',()=>casTr(3)],
 [11,'금 간 회중시계','이번 탐험 동안 속도 +3',500,0,()=>'',()=>{smBuffU(u=>u.spd=(u.spd||0)+3);smRun('spd',3)}],
 [12,'수정 보따리','금괴 3개',600,0,()=>'',()=>{S.res.gbar=(S.res.gbar||0)+3}],
 [13,'황금 앰플','파티 전원 HP 가득 회복',500,0,()=>'',()=>{for(const u of smAlly())heal(u,u.maxhp)}],
 [14,'눈알 병','이번 층 일반 몹 방어력 −25%',350,0,()=>smFoes().length?'':'이 층에 남은 몹이 없어요',()=>{for(const u of smFoes())u.def=Math.round(u.def*.75)}],
 [15,'유령의 병','이번 탐험 동안 방어력 +20%',450,0,()=>'',()=>{smBuffU(u=>u.def=Math.round(u.def*1.2));smRun('def',20)}],
 [16,'산성 슬라임 병','이번 층 일반 몹 체력 −20%',400,0,()=>smFoes().length?'':'이 층에 남은 몹이 없어요',()=>{for(const u of smFoes())u.hp=Math.max(1,Math.round(u.hp-u.maxhp*.2))}],
 [17,'보라 독버섯','이번 층 일반 몹 공격력 −20%',400,0,()=>smFoes().length?'':'이 층에 남은 몹이 없어요',()=>{for(const u of smFoes())u.atk=Math.round(u.atk*.8)}],
 [18,'별가루 주머니','은괴 5개',500,0,()=>'',()=>{S.res.sbar=(S.res.sbar||0)+5}],
 [19,'가시 고리','이번 탐험 동안 공격력 +25% · 최대 HP −10%',700,1,()=>'',()=>{smBuffU(u=>{u.atk=Math.round(u.atk*1.25);const g=Math.round(u.maxhp*.1);u.maxhp-=g;u.hp=Math.min(u.hp,u.maxhp)});smRun('atk',25)}],
 [20,'무도회 가면','이번 탐험 동안 치명타 +5% · 속도 +2',550,0,()=>'',()=>{smBuffU(u=>{u.crit=(u.crit||0)+.05;u.spd=(u.spd||0)+2});smRun('crit',5)}],
 [21,'운명의 동전','반반 확률: 낸 값의 2배를 돌려받거나 꽝',500,0,()=>'',(p)=>{const w=Math.random()<.5;if(w){S.gold+=p*2;return'앞면! 골드 '+numF(p*2)+' 돌려받음'}return'뒷면… 꽝'}],
 [22,'수상한 보물상자','무기·회복약·철괴·노예소환권 중 하나 + 골드',800,1,()=>'',()=>{let w=Math.random()*TCL.reduce((s,l)=>s+l[0],0);const l=TCL.find(l=>(w-=l[0])<0)||TCL[1];const g=R(80,160);D.runGold+=g;return(l[1]()||TCL[1][1]())+` · 골드 ${g}`}],
 [23,'궤도의 수정','★4 초월석 (내 ★4 용병 중 하나에게)',12000,1,()=>casTrL(4).length?'':'초월할 ★4 용병이 없어요',()=>casTr(4)],
 [24,'수호 부적','파티 전원 보호막 (최대 HP 30%)',450,0,()=>'',()=>{for(const u of smAlly()){const sv=Math.round(u.maxhp*.3);u.st.shield={v:Math.max(sv,(u.st.shield&&u.st.shield.v)||0),t:4}}}]];
const SMIBY=n=>SMI.find(r=>r[0]===n);
const SMSALE=.7,SMTIER=.12;
/* 물건 6칸: 보통 5 + 귀한 것 1(60%, 없으면 보통 하나 더). 하나는 특가 −30%. 값은 던전 순서마다 +12% */
function smStock(){const i=D.th||D.mart?Math.max(0,DSORD.indexOf(D.th||'mart')):Math.floor(D.floor/5),k=1+SMTIER*i;
 const N=SMI.filter(r=>!r[4]).map(r=>r[0]),Rr=SMI.filter(r=>r[4]).map(r=>r[0]),out=[],tk=L=>{const a=L.filter(n=>!out.includes(n));out.push(a[Math.floor(Math.random()*a.length)])};
 for(let j=0;j<5;j++)tk(N);tk(Math.random()<.6?Rr:N);const sale=Math.floor(Math.random()*6);
 return out.map((n,j)=>{const b=Math.round(SMIBY(n)[3]*k/10)*10;return{n,p:j===sale?Math.round(b*SMSALE/10)*10:b,o:b,sale:j===sale,left:1}})}
function smPut(force,at){if(!D.smer)D.smer={};const m=D.smer;if(m.seen&&!force)return false;
 const p=at||tcSpot();if(!p)return false;const c={x:p[0],y:p[1],open:true,mer:1};D.ch.push(c);
 m.seen=1;m.flo=D.floor;m.c=c;m.stock=smStock();m.g0=D.g[p[1]][p[0]];D.g[p[1]][p[0]]=4;m.near=0;m.at=performance.now();m.talk=0;GIMG(SMIM.sh);GIMG(SMIM.full);
 dlog('어디선가 수상한 대머리 상인이 나타났어요… (이 층에서만 만날 수 있어요)','gold');save();return true}
{const _x=dExtra;dExtra=function(){const r=_x.apply(this,arguments);try{if(smOk()&&!(D.smer&&D.smer.seen)&&!D.bossFloor&&!lastFl()&&!(DT()&&D.floor>=DT().F)&&Math.random()<SMP)smPut()}catch(e){console.error('smer',e)}return r}}
/* 부딪히면 / 옆에 서면 열기 */
const smAdj=m=>D.lead&&Math.max(Math.abs(D.lead.x-m.c.x),Math.abs(D.lead.y-m.c.y))<=1;
{const _m=move;move=function(dx,dy){const m=smHere();if(m&&D.lead&&!D.busy&&!$('#dlg')&&D.lead.x+dx===m.c.x&&D.lead.y+dy===m.c.y){const f=D4.findIndex(o=>o[0]===dx&&o[1]===dy);if(f>=0)D.lead.face=f;smOpen();return}
 const r=_m.apply(this,arguments);try{const q=smHere();if(q){if(smAdj(q)){if(!q.near){q.near=1;setTimeout(()=>{const z=smHere();if(z&&smAdj(z)&&!$('#smov')&&!$('#dlg')&&!D.busy&&!(inCombat&&inCombat()))smOpen()},260)}}else q.near=0}}catch(e){}return r}}
/* 그리기: 보물상자 목록(D.ch)에 끼워 넣어 앞뒤 순서대로 */
{const _d=chestDraw;chestDraw=function(x,c,T){if(!c.mer)return _d.apply(this,arguments);const m=smHere(),im=GIMG(SMIM.sh);if(!m||!im.complete||!im.naturalWidth)return;
 const t=performance.now(),s=26/SMC.vis*(T/32)*(D.mart?1.6:1),w=SMC.cw*s,h=SMC.ch*s,cx=c.x*T+T/2,by=c.y*T+T+1,el=t-(m.emo?m.emo.at:0);
 let fr=Math.floor(t/2600)%5===4?3:0;if(m.emo&&el<m.emo.d)fr=m.emo.f;else if(Math.floor(t/9000)%3===2&&(t/9000)%1<.16)fr=17;
 const a=Math.min(1,(t-m.at)/600);x.save();x.globalAlpha=a;x.fillStyle='rgba(20,8,24,.34)';x.beginPath();x.ellipse(cx,by-2,w*.17,w*.05,0,0,7);x.fill();
 if(t-m.at<900){x.globalCompositeOperation='lighter';const k=(t-m.at)/900,G=x.createRadialGradient(cx,by-h*.4,0,cx,by-h*.4,w*.5);G.addColorStop(0,`rgba(200,150,255,${.6*(1-k)})`);G.addColorStop(1,'rgba(160,90,255,0)');x.fillStyle=G;x.fillRect(cx-w*.5,by-h*.9,w,h);x.globalCompositeOperation='source-over'}
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';const bob=fr===0||fr===3?Math.sin(t/520)*.6*s*4:0;
 x.drawImage(im,fr*SMC.cw,0,SMC.cw,SMC.ch,cx-w/2,by-SMC.ft*s+bob,w,h);
 /* 머리 위: 말 걸기 전엔 반짝이는 ! , 이름표 */
 const hy=by-SMC.vis*s-4;x.textAlign='center';x.lineJoin='round';
 if(!m.talk){const p=1+.08*Math.sin(t/260);x.font=`900 ${Math.round(13*p*(T/32)*(D.mart?1.4:1))}px GameKR,"Nanum Gothic",sans-serif`;x.lineWidth=3;x.strokeStyle='#3a1a4a';x.fillStyle='#ffd84a';x.strokeText('!',cx,hy-2);x.fillText('!',cx,hy-2)}
 x.font=`800 ${Math.round(7.5*(T/32)*(D.mart?1.4:1))}px GameKR,"Nanum Gothic",sans-serif`;x.lineWidth=2.4;x.strokeStyle='#2a0f33';x.fillStyle='#f1d8ff';const ny=by+9*(T/32)*(D.mart?1.4:1);x.strokeText('비밀상인 대머리',cx,ny);x.fillText('비밀상인 대머리',cx,ny);
 x.restore()}}
/* ===== 상점 창 ===== 그림 창이 오기 전까지 CSS 창(#smov, 16:9, 글자는 창 폭 기준 cqw) */
const SML={hi:[['반갑대머리. 저 물건팜. 귀한 물건임. 님 삼? 님 삼?',0]],
 buy:[['거래 성립~! 좋은 눈을 가졌군.',1],['흐흐, 단골 해도 돼. 만날 수 있다면 말이지.',5],['잘 골랐어. 그건 나도 아끼던 거야.',1]],
 poor:[['골드가 모자라잖아. 외상은 안 받아.',4]],why:[['지금은 쓸모가 없을걸? 다음에 사.',2]],out:[['그건 이미 팔렸어.',2]],
 bye:[['다음에 또 만날 수 있을지는… 운에 맡기라고.',0]]};
function smSay(k,txt){const m=smHere(),L=SML[k],q=L[Math.floor(Math.random()*L.length)];if(m)m.say=[txt||q[0],q[1]];return q}
function smOpen(){const m=smHere();if(!m)return;if(inCombat&&inCombat()){toast('싸우는 중엔 거래할 수 없어요');return}
 m.emo={f:16,at:performance.now(),d:1100};if(!m.talk){m.talk=1;smSay('hi');}else smSay('hi');try{SFX.play('open')}catch(e){}smDraw()}
const SMW=[1672,941],smP=(x,y,w,h)=>`left:${(x/16.72).toFixed(3)}%;top:${(y/9.41).toFixed(3)}%;width:${(w/16.72).toFixed(3)}%;height:${(h/9.41).toFixed(3)}%`;
/* 그림 창 assets/npc/smer/win.webp(1672×941) 칸 자리: 카드 3열 x 0·337·675 / 2줄 y 0·246 — 아이콘 칸 709,366 104×100 · 이름 칸 626,468 273×50 · 단추 630,524 260×48 */
function smDraw(){const m=smHere();if(!m)return smClose();let ov=$('#smov');if(!ov){ov=document.createElement('div');ov.id='smov';document.body.appendChild(ov);
  ov.addEventListener('click',e=>{const b=e.target.closest('[data-sm]');if(e.target===ov)return smClose();if(b){const v=b.dataset.sm;if(v==='x')return smClose();return smBuy(+v)}
   const c=e.target.closest('[data-smi]');if(c){smInfo(+c.dataset.smi)}});
  ov.addEventListener('pointerover',e=>{const c=e.target.closest('[data-smi]');if(c&&e.pointerType==='mouse')smInfo(+c.dataset.smi,1)})}
 const say=m.say||['흐흐…',0];
 const cards=m.stock.map((s,j)=>{const r=SMIBY(s.n),why=s.left?r[5]():'',poor=S.gold<s.p,st=!s.left?'out':why?'why':poor?'poor':'ok';
  const cx=[0,337,675][j%3],cy=[0,246][j/3|0];
  return`<div class="smhit" data-smi="${j}" style="${smP(600+cx,356+cy,312,222)}"></div>
  <div class="smic ${st}" style="${smP(709+cx,366+cy,104,100)}"><img src="${SMIM.it(s.n)}" alt=""></div>
  ${r[4]?`<i class="smrar" style="${smP(612+cx,372+cy,88,30)}">귀한 물건</i>`:''}${s.sale?`<i class="smsale" style="${smP(822+cx,372+cy,84,30)}">−30%</i><s class="smold" style="${smP(822+cx,408+cy,84,26)}">${numF(s.o)}</s>`:''}
  <b class="smnm ${st}" style="${smP(634+cx,472+cy,258,42)}"><span>${r[1]}</span></b>
  <button class="smbuy ${st}" data-sm="${j}" style="${smP(638+cx,527+cy,244,42)}" ${st==='ok'?'':'disabled'}>${st==='ok'?`<img src="assets/casino/coin.webp" alt=""><span>${numF(s.p)}</span><em>사기</em>`:`<span>${st==='out'?'팔림':st==='why'?esc(why):'골드 부족 · '+numF(s.p)}</span>`}</button>`}).join('');
 ov.innerHTML=`<div class="smwin"><img class="smbg" src="${SMIM.win}" alt="">
 <div class="smpic" style="${smP(125,100,372,650)}"><img class="smfull" src="${SMIM.full}" alt=""></div>
 <div class="smname" style="${smP(100,778,416,58)}"><span>비밀상인 대머리</span></div>
 <h3 class="smttl" style="${smP(695,30,386,56)}"><span>수상한 보따리</span></h3>
 <div class="smgold" style="${smP(1268,64,250,50)}"><img src="assets/casino/coin.webp" alt=""><b>${numF(S.gold)}</b><small>골드</small></div>
 <button class="smx" data-sm="x" aria-label="닫기" style="${smP(1545,49,76,76)}"></button>
 <img class="smface" src="${SMIM.f(say[1])}" alt="" style="${smP(600,160,140,140)}">
 <div class="smsay" style="${smP(806,176,756,108)}"><p>${esc(say[0])}</p></div>
 ${cards}</div>`}
function smInfo(j,hov){const m=smHere();if(!m)return;const s=m.stock[j];if(!s)return;const r=SMIBY(s.n);const t=`${r[1]} — ${r[2]}`;if(m.say&&m.say[0]===t)return;m.say=[t,2];const p=$('#smov .smsay p'),f=$('#smov .smface');if(p&&f){p.textContent=t;f.src=SMIM.f(2)}else smDraw()}
function smBuy(j){const m=smHere();if(!m)return;const s=m.stock[j];if(!s)return;const r=SMIBY(s.n);
 if(!s.left){smSay('out');return smDraw()}const why=r[5]();if(why){smSay('why',why+'.');return smDraw()}
 if(S.gold<s.p){smSay('poor');try{SFX.play('miss')}catch(e){}return smDraw()}
 smBuy1(s,r,m)}
function smBuy1(s,r,m){S.gold-=s.p;s.left=0;let res='';try{res=r[6](s.p)||''}catch(e){console.error('smer buy',e)}
 const q=smSay('buy');if(res)m.say=[res+(r[0]===21?'':' — '+q[0]),r[0]===21&&/꽝/.test(res)?4:1];
 m.emo={f:18,at:performance.now(),d:1300};try{SFX.play('coin')}catch(e){}
 dlog(`비밀상인: ${r[1]} 구입 (골드 −${numF(s.p)})${res?' · '+res:''}`,'gold');save();hud();draw();smDraw()}
function smClose(){const ov=$('#smov');if(!ov)return;const m=smHere();if(m)smSay('bye');ov.remove();try{SFX.play('close')}catch(e){}if(D)hud()}
/* 층이 바뀌면 창 닫기 */
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{if($('#smov')&&(!D||SCREEN!=='dungeon'||!smHere()))$('#smov').remove()}catch(e){}return r}}
/* Z(키보드)로 옆에 있을 때 열기 */
addEventListener('keydown',e=>{if((e.key==='z'||e.key==='Z')&&D&&SCREEN==='dungeon'&&!$('#smov')&&!$('#dlg')){const m=smHere();if(m&&smAdj(m))smOpen()}if(e.key==='Escape'&&$('#smov'))smClose()});
