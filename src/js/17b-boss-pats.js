/* ===== 보스 공통 개선: 끊기 배지 · 카운트다운 · 공격 가능 칸 표시 (테스트 서버) ===== */
// 예고 종류: stop 'hit'(때려서 끊기) / 'no'(피하기) / 'groggy' / 'obj' / 'taunt'
const bStop=W=>!W?'':W.tb?'no':(W.stop||(W.noStop?'no':'hit'));
const bNeed=W=>(W&&W.need)||3;
const BFONT='"Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';
function bUltReady(){if(!D)return null;return onMap('a').find(u=>u.hp>0&&(u.gauge||0)>=100&&u.skills&&u.skills[0])||null}
// 큰 보스 칸 가운데 (월드 좌표, 32px 칸)
function bMid(b){const [vx,vy]=vpos(b),B=b.big||1;return[(vx+B/2)*32,vy*32]}
function bPill(x,cx,cy,txt,bg,fg){x.font=`bold 12px ${BFONT}`;const w=x.measureText(txt).width+14,h=18;x.fillStyle=bg;x.beginPath();if(x.roundRect)x.roundRect(cx-w/2,cy-h/2,w,h,9);else x.rect(cx-w/2,cy-h/2,w,h);x.fill();x.strokeStyle='#000a';x.lineWidth=1.5;x.stroke();x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,cx,cy+1);return w}
// 보스 머리 위 배지 (dBadges 안에서 그려짐)
function bBadge(x,T){if(D&&D.wave&&D.wave.cd>0){const o=D.units.find(z=>z.id===D.wave.u);if(o&&o.on){const [cx,top]=bMid(o);x.save();bPill(x,cx,top-22,'피하세요!','rgba(230,40,30,.95)','#fff');x.restore();x.textAlign='start';x.textBaseline='alphabetic'}}const W=D&&D.warn;if(!W)return;const b=D.units.find(z=>z.id===W.u);if(!b||!b.on)return;const now=performance.now(),[cx,top]=bMid(b),st=bStop(W);
 x.save();let y=top-22;
 if(W.cd>1){x.font=`900 26px ${BFONT}`;x.textAlign='center';x.textBaseline='alphabetic';x.lineWidth=5;x.strokeStyle='#000';const s=`${W.nm||''}${W.nm?' ':''}${W.cd}`;x.strokeText(s,cx,y-14);x.fillStyle=st==='no'?'#ffb0a0':'#ffe9a0';x.fillText(s,cx,y-14)}
 if(W.tb){bPill(x,cx,y,'탱커가 받아요!','#ff9a30','#2a1200')}
 else if(st==='hit'){const r=bUltReady(),need=bNeed(W),n=Math.min(need,W.hits||0),w=bPill(x,cx,y,`끊기 ${n}/${need}`,'#ffd84a','#2a2000');
  x.font=`bold 10px ${BFONT}`;x.textAlign='center';x.lineWidth=3;x.strokeStyle='#000';const s2=r?'궁극기 OK':'궁극기 없음 · 때려서 끊기';x.strokeText(s2,cx,y+16);x.fillStyle=r?'#a8ff9a':'#ffe0b0';x.fillText(s2,cx,y+16)}
 else if(st==='no')bPill(x,cx,y,'피하세요!',`rgba(230,40,30,${.85+.15*Math.sin(now/120)})`,'#fff');
 else if(st==='groggy')bPill(x,cx,y,'그로기로 취소','#a46aff','#fff');
 else if(st==='obj'){bPill(x,cx,y,`${W.objN||'오브젝트'} 부수기`,'#7ad4ff','#002030');for(const o of D.units.filter(z=>z.on&&z.hp>0&&z.bobj===W.u)){const [ox,oy]=vpos(o),b2=Math.sin(now/150)*3;x.fillStyle='#7ad4ff';x.beginPath();x.moveTo(ox*32+16,oy*32-4+b2);x.lineTo(ox*32+9,oy*32-14+b2);x.lineTo(ox*32+23,oy*32-14+b2);x.fill()}}
 else if(st==='taunt')bPill(x,cx,y,'도발로 떼어 내기','#ff9a30','#2a1200');
 x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
// 바닥: 큰 보스 실제 칸 테두리 · 붙은 면 「공격 가능」 · 그로기 깜빡임 (dOverlay = 유닛 아래 층)
function bCells(x,T,now){if(!D)return;for(const b of D.units){if(!b.boss||!b.on||b.hp<=0||!b.intro||b.surf)continue;const B=b.big||1;if(B<2&&!b.down)continue;const [vx,vy]=vpos(b),X=vx*T,Y=vy*T;
  x.save();const gl=b.down?.55+.45*Math.sin(now/110):.55;x.strokeStyle=b.down?`rgba(255,214,80,${gl})`:'rgba(255,214,110,.55)';x.lineWidth=b.down?3:1.5;x.setLineDash(b.down?[]:[6,4]);x.strokeRect(X+1.5,Y+1.5,B*T-3,B*T-3);x.setLineDash([]);
  if(b.down){x.fillStyle=`rgba(255,214,80,${.10+.08*Math.sin(now/110)})`;x.fillRect(X,Y,B*T,B*T);x.font=`bold 12px ${BFONT}`;x.textAlign='center';x.lineWidth=3;x.strokeStyle='#000';x.strokeText('지금 때리세요',X+B*T/2,Y+B*T+12);x.fillStyle='#ffe07a';x.fillText('지금 때리세요',X+B*T/2,Y+B*T+12)}
  const L=D.lead;if(L&&L.hp>0){const s=bSide(L,b);if(s>=0){const [dx,dy]=D4[s],lx=L.x*T+16,ly=L.y*T+16,ax=lx+dx*13,ay=ly+dy*13,k=.6+.4*Math.sin(now/160);x.fillStyle=`rgba(255,230,120,${.18*k})`;x.fillRect(L.x*T+1,L.y*T+1,T-2,T-2);x.fillStyle=`rgba(255,220,90,${.9*k})`;x.beginPath();x.moveTo(ax+dx*7,ay+dy*7);x.lineTo(ax-dy*6,ay+dx*6);x.lineTo(ax+dy*6,ay-dx*6);x.fill()}}
  x.restore()}}
// u가 보스 b 칸에 붙어 있으면 b 쪽 방향(D4 인덱스), 아니면 -1
function bSide(u,b){const B=b.big||1;for(let i=0;i<4;i++){const [dx,dy]=D4[i],X=u.x+dx,Y=u.y+dy;if(X>=b.x&&X<b.x+B&&Y>=b.y&&Y<b.y+B)return i}return -1}
// 리더 옆 적: 보스 우선
function bAdjFoe(L){let best=null;for(const e of D.units){if(!e.on||e.hp<=0||e.side===L.side)continue;const s=bSide(L,e);if(s<0)continue;if(!best||(e.boss&&!best.e.boss))best={e,s}}return best}
{const _d=dOverlay;dOverlay=function(x,T,now){try{bCells(x,T,now)}catch(e){}return _d.apply(this,arguments)}}
// 공격: 앞이 비었고 옆에 적(보스 우선)이 붙어 있으면 그쪽을 보고 바로 공격
{const _a=pAttack;pAttack=function(){if(D&&D.lead&&!frontFoe(D.lead)){const q=bAdjFoe(D.lead);if(q){D.lead.face=q.s;syncLead&&syncLead(false)}}return _a.apply(this,arguments)}}
// 궁극기: '앞 1칸'류가 앞에 적이 없다며 막히면, 옆에 붙은 보스 쪽으로 돌려 다시 계획
{const _p=pSkill;pSkill=function(i){const L=D&&D.lead;if(L){const k=L.skills[i];if(k){const p=plan(L,k);if(p.err){const q=bAdjFoe(L);if(q){const f0=L.face;L.face=q.s;if(plan(L,k).err)L.face=f0}}}}return _p.apply(this,arguments)}}
{const _s=setPv;setPv=function(i,from){const L=D&&D.lead;if(L){const k=L.skills[i];if(k&&plan(L,k).err){const q=bAdjFoe(L);if(q){const f0=L.face;L.face=q.s;if(plan(L,k).err)L.face=f0}}}const r=_s.apply(this,arguments);try{const pv=D&&D.pv;if(pv&&L){const b=D.units.find(z=>z.boss&&z.on&&z.hp>0&&z.intro);if(b){const B=b.big||1,on=(pv.tiles||[]).some(([X,Y])=>X>=b.x&&X<b.x+B&&Y>=b.y&&Y<b.y+B);if(on)pv.col='120,230,120';else if(pv.err&&/앞/.test(pv.err)){const ax=b.x+(B-1)/2-L.x,ay=b.y+(B-1)/2-L.y;const d=Math.abs(ax)>=Math.abs(ay)?(ax>0?'오른쪽':'왼쪽'):(ay>0?'아래':'위');pv.err=`앞 칸이 비었어요 · 보스는 ${d}쪽`;pvBar()}}}}catch(e){}return r}}
// 끊기 가능할 때 궁극기 준비된 용병 스킬바에 노란 테두리
{const _u=ultBar;ultBar=function(L){let s=_u.apply(this,arguments);if(D&&D.warn&&bStop(D.warn)==='hit')s=s.replace(/class="ultb rdy"/g,'class="ultb rdy bcut"');return s}}
// 예고가 뜰 때 끊을 수 없으면 로그
{const _b=bossStart;bossStart=function(u,k){const r=_b.apply(this,arguments);if(r&&D.warn&&D.warn.u===u.id&&bStop(D.warn)==='no'&&!D.warn.tb)dlog('이 기술은 끊을 수 없어요 · 붉은 칸 밖으로 피하세요','red');return r}}
// 카운트다운 로그 (박치기는 원래 문구 그대로)
function bCdLog(u){const W=D.warn;if(W.k==='headbutt'){dpop(u.id,`박치기 ${W.cd}`,'crit');dlog(`${u.name}이(가) 머리를 들이밀어요… ${W.cd}턴 뒤 박치기!`,'red');return}dpop(u.id,`${W.nm||'대기술'} ${W.cd}`,'crit');dlog(`${u.name}의 ${W.nm||'대기술'}까지 ${W.cd}턴!${bStop(W)==='hit'?` · 끊기 ${W.hits||0}/${bNeed(W)}`:''}`,'red')}
// 끊었을 때 보스별 반응 (뒤에서 채움)
function bCut(u,W){if(W&&W.onCut)W.onCut(u)}
