/* ===== 보스 공통 개선: 끊기 배지 · 카운트다운 · 공격 가능 칸 표시 (테스트 서버) ===== */
// 예고 종류: stop 'hit'(때려서 끊기) / 'no'(피하기) / 'groggy' / 'obj' / 'taunt'
const bStop=W=>!W?'':W.tb?'no':(W.stop||(W.noStop?'no':'hit'));
const bNeed=W=>(W&&W.need)||3;
const BFONT='"Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';
function bUltReady(){if(!D)return null;return onMap('a').find(u=>u.hp>0&&(u.gauge||0)>=100&&u.skills&&u.skills[0])||null}
// 큰 보스 칸 가운데 (월드 좌표, 32px 칸)
function bMid(b){const [vx,vy]=vpos(b),B=b.big||1;return[(vx+B/2)*32,vy*32]}
function bPill(x,cx,cy,txt,bg,fg){x.font=`bold 12px ${BFONT}`;const w=x.measureText(txt).width+14,h=18;x.fillStyle=bg;x.beginPath();if(x.roundRect)x.roundRect(cx-w/2,cy-h/2,w,h,9);else x.rect(cx-w/2,cy-h/2,w,h);x.fill();x.strokeStyle='#000a';x.lineWidth=1.5;x.stroke();x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,cx,cy+1);return w}
// 월드 좌표 네모가 화면 위 UI(대장 카드·파티 카드·미니맵·층 표시)에 가리는지
function bUiHit(x,l,t,r,b){try{const c=x.canvas,cr=c.getBoundingClientRect();if(!cr.width||!cr.height)return false;const m=x.getTransform(),kx=cr.width/c.width,ky=cr.height/c.height,P=(X,Y)=>[cr.left+(m.a*X+m.c*Y+m.e)*kx,cr.top+(m.b*X+m.d*Y+m.f)*ky],[L,Tp]=P(l,t),[R,B]=P(r,b);if(L<cr.left||R>cr.right||Tp<cr.top||B>cr.bottom)return true;/* 화면 밖도 가린 것으로 */
 /* 2026-12-29 점검: 위쪽 보스 체력바(캔버스에 그림, D.bbR)와 아래 단추줄·기록창·기술 단추도 가린 것으로 */
 if(D&&D.bbR&&performance.now()-D.bbR[4]<600){const [bx,by,bw,bh]=D.bbR,ql=cr.left+bx*kx,qt=cr.top+by*ky,qr=ql+bw*kx,qb=qt+bh*ky;if(ql<R&&qr>L&&qt<B&&qb>Tp)return true}
 for(const el of document.querySelectorAll('.dlead,.pcards,.dmmw,.dfl,.dgn .dbot,.dgn .dlogw,.dgn .u2act,.dgn .u2pad')){for(const z of [el,...el.children]){const q=z.getBoundingClientRect();if(q.width&&q.height&&q.left<R&&q.right>L&&q.top<B&&q.bottom>Tp)return true}}}catch(e){}return false}
// 배지 글자 줄 높이: 위(보스 머리 위)에 두되 UI에 가리면 보스 발밑으로
function bBadgeY(x,b,cx,top,w){const B=b.big||1,[vx,vy]=vpos(b),foot=(vy+B)*32,up=top-22,ok=(X,Y)=>!bUiHit(x,X-w/2,Y-40,X+w/2,Y+24);if(ok(cx,up))return [cx,up];/* 위가 가리면 보스 옆(오른쪽 → 왼쪽) → 발밑 순 */const my=(vy+B*.4)*32,R=(vx+B)*32+w/2+6,L=vx*32-w/2-6;if(ok(R,my))return [R,my];if(ok(L,my))return [L,my];const dn=foot+44;return ok(cx,dn)?[cx,dn]:[cx,up]}
// 보스 머리 위 배지 (dBadges 안에서 그려짐)
function bBadge(x,T){if(D&&D.wave&&D.wave.cd>0){const o=D.units.find(z=>z.id===D.wave.u);if(o&&o.on){const [cx,top]=bMid(o);x.save();{const [px,py]=bBadgeY(x,o,cx,top,120);bPill(x,px,py,'피하세요!','rgba(230,40,30,.95)','#fff')}x.restore();x.textAlign='start';x.textBaseline='alphabetic'}}const W=D&&D.warn;if(!W)return;const b=D.units.find(z=>z.id===W.u);if(!b||!b.on)return;const now=performance.now(),[cx0,top]=bMid(b),st=bStop(W);
 x.save();x.font=`900 26px ${BFONT}`;let [cx,y]=bBadgeY(x,b,cx0,top,Math.max(170,x.measureText(`${W.nm||''} ${W.cd}`).width+16));
 if(W.cd>1){x.font=`900 26px ${BFONT}`;x.textAlign='center';x.textBaseline='alphabetic';x.lineWidth=5;x.strokeStyle='#000';const s=`${W.nm||''}${W.nm?' ':''}${W.cd}`;x.strokeText(s,cx,y-14);x.fillStyle=st==='no'?'#ffb0a0':'#ffe9a0';x.fillText(s,cx,y-14)}
 if(W.tb){bPill(x,cx,y,'탱커가 받아요!','#ff9a30','#2a1200')}
 else if(st==='hit'){const r=bUltReady(),need=bNeed(W),n=Math.min(need,W.hits||0),w=bPill(x,cx,y,`끊기 ${n}/${need}`,'#ffd84a','#2a2000');
  x.font=`bold 10px ${BFONT}`;x.textAlign='center';x.lineWidth=3;x.strokeStyle='#000';const s2=r?'궁극기 OK':'궁극기 없음 · 때려서 끊기';x.strokeText(s2,cx,y+16);x.fillStyle=r?'#a8ff9a':'#ffe0b0';x.fillText(s2,cx,y+16)}
 else if(st==='no')bPill(x,cx,y,'피하세요!',`rgba(230,40,30,${.85+.15*Math.sin(now/120)})`,'#fff');
 else if(st==='step')bPill(x,cx,y,'리더가 카드를 밟으세요',`rgba(255,215,106,${.85+.15*Math.sin(now/160)})`,'#3a1a5a');
 else if(st==='groggy')bPill(x,cx,y,'그로기로 취소','#a46aff','#fff');
 else if(st==='obj'){bPill(x,cx,y,`${W.objN||'오브젝트'} 부수기`,'#7ad4ff','#002030');for(const o of D.units.filter(z=>z.on&&z.hp>0&&z.bobj===W.u)){const [ox,oy]=vpos(o),b2=Math.sin(now/150)*3;x.fillStyle='#7ad4ff';x.beginPath();x.moveTo(ox*32+16,oy*32-4+b2);x.lineTo(ox*32+9,oy*32-14+b2);x.lineTo(ox*32+23,oy*32-14+b2);x.fill()}}
 else if(st==='taunt')bPill(x,cx,y,'도발로 떼어 내기','#ff9a30','#2a1200');
 x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
// 바닥: 큰 보스 실제 칸 테두리 · 붙은 면 「공격 가능」 · 그로기 깜빡임 (dOverlay = 유닛 아래 층)
function bCells(x,T,now){if(!D)return;for(const b of D.units){if(!b.boss||!b.on||b.hp<=0||!b.intro||b.surf)continue;const B=b.big||1;if(B<2&&!b.down)continue;const [vx,vy]=vpos(b),X=vx*T,Y=vy*T;
  x.save();const gl=b.down?.55+.45*Math.sin(now/110):.55;x.strokeStyle=b.down?`rgba(255,214,80,${gl})`:'rgba(255,214,110,.55)';x.lineWidth=b.down?3:1.5;x.setLineDash(b.down?[]:[6,4]);x.strokeRect(X+1.5,Y+1.5,B*T-3,B*T-3);x.setLineDash([]);
  if(b.down){x.fillStyle=`rgba(255,214,80,${.10+.08*Math.sin(now/110)})`;x.fillRect(X,Y,B*T,B*T);x.font=`bold 12px ${BFONT}`;x.textAlign='center';x.lineWidth=3;x.strokeStyle='#000';/* 2026-12-29 점검: 발밑 동료와 겹치지 않게 보스 칸 안쪽 아래에 */x.strokeText('지금 때리세요',X+B*T/2,Y+B*T-7);x.fillStyle='#ffe07a';x.fillText('지금 때리세요',X+B*T/2,Y+B*T-7)}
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
function bCdLog(u){const W=D.warn;if(W.k==='headbutt'){dpop(u.id,`박치기 ${W.cd}`,'crit');dlog(`${u.name}이(가) 머리를 들이밀어요… ${W.cd}턴 뒤 박치기!`,'red');return}/* 2026-12-29 다시 점검: 머리 위 큰 이름표(기술 이름+남은 턴)와 같은 글자가 한 번 더 떠서 겹쳐 보였음 → 이름표가 있으면 떠오르는 글자는 안 띄움 */if(!(W.cd>1))dpop(u.id,`${W.nm||'대기술'} ${W.cd}`,'crit');dlog(`${u.name}의 ${W.nm||'대기술'}까지 ${W.cd}턴!${bStop(W)==='hit'?` · 끊기 ${W.hits||0}/${bNeed(W)}`:''}`,'red')}
// 끊었을 때 보스별 반응 (뒤에서 채움)
function bCut(u,W){if(W&&W.onCut)W.onCut(u)}
/* ===== 예고 칸 그리기: 칸마다 빨간 네모 대신 한 덩어리 구역 + 패턴별 무늬 (돌진=화살표, 내려찍기=퍼지는 원, 낙하=그림자, 그 밖=움직이는 사선) ===== */
const WST={_:['255,55,40','stripe'],charge:['255,105,40','arrow'],headbutt:['255,70,40','arrow'],slam:['255,55,40','ring'],rock:['190,130,80','drop'],icicle:['225,245,255','drop','255,90,110',.24],rain:['255,225,80','drop'],cream:['255,250,240','drop','235,70,120',.32],ffire:['255,140,50','stripe'],laser:['150,235,255','stripe','255,90,110',.2],glare:['255,248,180','stripe','255,160,40',.26],mark:['150,215,255','ring','255,90,110',.2],garden:['255,140,190','stripe'],piro:['255,120,220','ring'],sccirc:['255,80,120','ring'],sbomb:['255,120,180','ring','255,90,160',.12],ftalx:['255,70,120','ring','255,60,110',.13]};
function bWarnDraw(x,T,now,W){const t=W.t||[];if(!t.length)return;const [rgb,mo,edge,fa]=WST[W.k]||WST._,ec=edge||rgb,S=new Set(t.map(([a,b])=>a+','+b)),big=t.length>40,pul=.5+.5*Math.sin(now/140);
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,mx=0,my=0;for(const [X,Y] of t){x0=Math.min(x0,X);y0=Math.min(y0,Y);x1=Math.max(x1,X);y1=Math.max(y1,Y);mx+=X;my+=Y}mx=mx/t.length*T+T/2;my=my/t.length*T+T/2;
 /* 2026-12-30 알폰소 점검: 맵 절반 같은 넓은 구역은 가운데 숫자가 화면 밖·스킬 단추 밑에 떴음 → 리더에게 가장 가까운 구역 칸에 */
 if(big&&D.lead){let bd=1e9;for(const [X,Y] of t){const d=Math.abs(X-D.lead.x)+Math.abs(Y-D.lead.y);if(d<bd){bd=d;mx=X*T+T/2;my=Y*T+T/2}}}
 x.save();x.beginPath();for(const [X,Y] of t)x.rect(X*T,Y*T,T,T);x.fillStyle=`rgba(${rgb},${(fa||(big?.1:.17))+(big?.05:.1)*pul})`;x.fill();
 x.save();x.clip();
 if(mo==='stripe'){const h=(y1-y0+1)*T,g=T*.75,o=(now/45)%g;x.strokeStyle=`rgba(${rgb},${big?.16:.3})`;x.lineWidth=T*.2;x.beginPath();for(let d=x0*T-h-g+o;d<(x1+1)*T;d+=g){x.moveTo(d,(y1+1)*T);x.lineTo(d+h,y0*T)}x.stroke()}
 else if(mo==='arrow'){let dx=0,dy=0;if(W.dir){[dx,dy]=W.dir}else{const b=D.units.find(z=>z.id===W.u);if(b){const B=b.big||1,ex=mx-(b.x+B/2)*T,ey=my-(b.y+B/2)*T;if(Math.abs(ex)>=Math.abs(ey))dx=Math.sign(ex)||1;else dy=Math.sign(ey)||1}else dx=1}
  const a=Math.atan2(dy,dx),ph=(now/9)%T;x.strokeStyle=`rgba(${rgb},.75)`;x.lineWidth=3;x.lineCap='round';x.lineJoin='round';for(const [X,Y] of t){x.save();x.translate(X*T+T/2,Y*T+T/2);x.rotate(a);const p=ph-T/2;x.beginPath();x.moveTo(p-5,-7);x.lineTo(p+2,0);x.lineTo(p-5,7);x.stroke();x.restore()}}
 else if(mo==='ring'){const R=Math.hypot((x1-x0+1)*T,(y1-y0+1)*T)/2+T;x.lineWidth=3;for(let i=0;i<3;i++){const r=(now/16+i*R/3)%R;x.strokeStyle=`rgba(${rgb},${.6*(1-r/R)})`;x.beginPath();x.arc(mx,my,r,0,7);x.stroke()}}
 else if(mo==='drop'){for(const [X,Y] of t){const k=(now/800+((X*7+Y*13)%10)/10)%1,cx=X*T+T/2,cy=Y*T+T*.6;x.fillStyle=`rgba(20,10,20,${.18+.22*k})`;x.beginPath();x.ellipse(cx,cy,T*(.12+.26*k),T*(.06+.12*k),0,0,7);x.fill();x.strokeStyle=`rgba(${ec},${.85*(1-k)})`;x.lineWidth=2;x.beginPath();x.ellipse(cx,cy,T*(.44-.3*k),T*(.22-.15*k),0,0,7);x.stroke()}}
 x.restore();
 // 바깥 테두리만 (칸 사이 선 없이)
 x.beginPath();for(const [X,Y] of t){const L=X*T,Tp=Y*T;if(!S.has((X-1)+','+Y)){x.moveTo(L,Tp);x.lineTo(L,Tp+T)}if(!S.has((X+1)+','+Y)){x.moveTo(L+T,Tp);x.lineTo(L+T,Tp+T)}if(!S.has(X+','+(Y-1))){x.moveTo(L,Tp);x.lineTo(L+T,Tp)}if(!S.has(X+','+(Y+1))){x.moveTo(L,Tp+T);x.lineTo(L+T,Tp+T)}}
 x.lineCap='round';x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=4.5;x.stroke();x.strokeStyle=`rgba(${ec},${.75+.25*pul})`;x.lineWidth=2.5;x.stroke();
 if(W.cd){x.fillStyle='rgba(20,8,12,.78)';x.beginPath();x.arc(mx,my,12,0,7);x.fill();x.strokeStyle=`rgb(${ec})`;x.lineWidth=2;x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`900 16px ${BFONT}`;x.fillText(W.cd,mx,my+1)}
 x.restore()}
/* ===== 이모지·글자 대신 쓰는 작은 그림 아이콘 (캔버스 도형) ===== */
function bStar(x,cx,cy,r,fill){x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}x.closePath();x.fillStyle=fill;x.fill();x.strokeStyle='rgba(40,20,0,.85)';x.lineWidth=1.2;x.stroke()}
function bSkull(x,cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#ecdcff';x.strokeStyle='#2a1040';x.lineWidth=1.4;x.beginPath();x.arc(0,-1,6,Math.PI*.85,Math.PI*2.15);x.lineTo(3.5,6);x.lineTo(-3.5,6);x.closePath();x.fill();x.stroke();x.fillStyle='#2a1040';x.beginPath();x.arc(-2.3,-.5,1.7,0,7);x.arc(2.3,-.5,1.7,0,7);x.fill();x.fillRect(-.6,2,1.2,1.6);x.restore()}
function bBombIco(x,cx,cy,s,now){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle='#7a5a3a';x.lineWidth=1.6;x.beginPath();x.moveTo(3,-5);x.quadraticCurveTo(6,-10,9,-8);x.stroke();const f=.7+.3*Math.sin(now/60);bStar(x,9.5,-8.5,3.2*f,'#ffb030');x.fillStyle='#2a2238';x.strokeStyle='#000';x.lineWidth=1.2;x.beginPath();x.arc(0,1,6.5,0,7);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(-2.2,-1.3,1.6,0,7);x.fill();x.fillStyle='#ff7ab0';x.fillRect(-6.5,.2,13,1.6);x.restore()}
function bWaveIco(x,cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#3a9cff';x.strokeStyle='#0a2a5a';x.lineWidth=1.4;x.beginPath();x.moveTo(-9,6);x.quadraticCurveTo(-8,-6,1,-7);x.quadraticCurveTo(8,-7,9,-1);x.quadraticCurveTo(4,-4,2,0);x.quadraticCurveTo(1,4,4,6);x.closePath();x.fill();x.stroke();x.strokeStyle='#e8f6ff';x.lineWidth=1.6;x.beginPath();x.moveTo(-5,-3);x.quadraticCurveTo(0,-6.5,6,-4);x.stroke();x.restore()}
function bIcoNum(x,ico,cx,cy,n,col){x.save();x.font=`900 16px ${BFONT}`;x.textAlign='left';x.textBaseline='middle';const w=x.measureText(String(n)).width,L=cx-(18+w)/2;ico(L+8,cy);x.lineWidth=4;x.strokeStyle='#000';x.strokeText(n,L+18,cy+1);x.fillStyle=col||'#fff';x.fillText(n,L+18,cy+1);x.restore()}
