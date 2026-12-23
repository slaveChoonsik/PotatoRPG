/* ===== 보스 전용 패턴 3: 중간 보스 조커(궁성 3층) · 홍련 여우무녀(여우 신사 5층) ===== */
// 막 없이 원래 페이즈(70%·35%)를 그대로 쓰고, 전용 기술 2개 + 공용 기술 1개를 번갈아 씀
const BMIDT={joker:'궁성의 광대',fmid:'여우 신사의 무녀'};            // 중간 보스 등장 문구 (원래는 층 최종 보스 이름이 나왔음)
const BGRG={joker:'이건 반칙이야! 내 카드였는데!',fmid:'꼬리… 꼬리 밟았잖아…!'};
Object.assign(BNAME,{joker:'조커',fmid:'홍련 여우무녀'});
Object.assign(BFACE,{joker:'assets/castle/joker_face.png?v=1'});
Object.assign(BCAP,{joker:.6,fmid:.6});
const bMidCd=u=>u.phase>=3?4:5;
// 도발 중인 탱커가 있으면 그쪽, 없으면 가장 먼 동료
function bFar(u,n=1){const A=onMap('a').filter(a=>a.hp>0);if(!A.length)return[];const tk=A.filter(a=>a.st&&a.st.taunt>0).sort((a,b)=>cheb(a,u)-cheb(b,u))[0];
 const far=A.slice().sort((a,b)=>cheb(b,u)-cheb(a,u));const r=[];if(tk)r.push(tk);for(const a of far){if(r.length>=n)break;if(!r.includes(a))r.push(a)}return r.slice(0,n)}
// 그로기 대사
{const _d=bossDmg;bossDmg=function(u,t,v,cr){const was=t&&t.down;const r=_d.apply(this,arguments);if(t&&BGRG[t.type]&&!was&&t.down>0)bSay(t,BGRG[t.type],500);return r}}
{const _c=bClear;bClear=function(){_c.apply(this,arguments);if(!D)return;D.jcards=null;D.ftal=null;D.bfire=null}}

/* ----- 조커 ----- */
const JCARD={heart:'♥',spade:'♠',bomb:'꽝'};
function jCardCells(u){const L=D.lead;if(!L)return[];const c=[];for(let r=1;r<=3&&c.length<12;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const X=L.x+a,Y=L.y+b;if(dWalk(X,Y)&&!occAt(X,Y)&&!c.some(([x,y])=>x===X&&y===Y))c.push([X,Y])}
 const out=[];while(out.length<3&&c.length)out.push(c.splice(Math.floor(Math.random()*Math.min(c.length,8)),1)[0]);return out}
function jFlip(u,card){const W=D.warn;if(W&&W.u===u.id&&W.k==='cards')D.warn=null;D.jcards=null;u.lastW=D.turn;
 if(card.k==='heart'){{const hl=()=>{for(const a of onMap('a'))if(a.hp>0)heal(a,a.maxhp*.15)};if(typeof B!=='undefined'&&B)hl();else withB(u,99,99,2,hl)}dlog('♥ 하트 카드! 파티 체력이 15% 회복됐어요','ok');SFX.play('heal')}
 else if(card.k==='spade'){u.brk=Math.max(1,(u.brk||0)-40);dpop(u.id,'♠ 그로기 -40','crit');dlog(`♠ 스페이드 카드! ${u.name}의 그로기 게이지가 크게 줄었어요`,'gold')}
 else{const tl=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(dWalk(card.x+i,card.y+j))tl.push([card.x+i,card.y+j]);const L=bHitList(u,tl);if(L.length)withB(u,9,0,2,()=>{log(`${u.name}: 히히!`);for(const a of L)hit(u,a,1)});dflash(tl,'#d8a8ff');SFX.play('boom');dlog('꽝! 카드가 터졌어요','red');bSay(u,'히히! 꽝이라니까~',200)}}
BPAT.joker={cd:[5],cdf:bMidCd,
 init(u){u.act=0;u.mi=0},
 tick(b){if(b.jbuf&&D.turn>=b.jbuf.t){b.atk=b.jbuf.a;b.jbuf=null;dlog(`${b.name}의 공격력이 원래대로 돌아왔어요`,'ok')}
  const C=D.jcards;if(C&&C.u===b.id&&D.lead){const c=C.c.find(q=>q.x===D.lead.x&&q.y===D.lead.y);if(c)jFlip(b,c)}},
 start(u){const k=u.mi++%3;
  if(k===2)return bossStart(u,'slam');
  if(k===0){const cells=jCardCells(u);if(cells.length<3)return bossStart(u,'slam');const ks=['heart','spade','bomb'].sort(()=>Math.random()-.5);
   D.jcards={u:u.id,c:cells.map(([x,y],i)=>({x,y,k:ks[i]}))};
   if(!u.jtip){u.jtip=1;bHint('리더가 뒤집힌 카드 한 장을 밟으면 뒤집혀요 · 2턴 안에 안 밟으면 조커가 강해져요')}
   dlog(`${u.name}이(가) 카드 3장을 뿌렸어요! 2턴 안에 리더가 한 장을 밟아 보세요 (♥ 회복 · ♠ 그로기 · 꽝 폭발)`,'red');bSay(u,'카드를 뽑아 봐. 어느 쪽이든… 꽝이지만! 히히!',300);
   return bWarn(u,{k:'cards',nm:'카드 뽑기',stop:'step',res(u){D.jcards=null;if(u.jbuf)u.jbuf.t=D.turn+3;else{u.jbuf={t:D.turn+3,a:u.atk};u.atk=Math.round(u.atk*1.2)}dpop(u.id,'공격력 +20%','crit');dlog(`아무 카드도 안 뽑았어요… ${u.name}의 공격력이 3턴 동안 20% 올라요`,'red')}})}
  const t=bFar(u)[0];if(!t)return false;
  dlog(`${u.name}이(가) ${t.name}을(를) 가리켜요! 다음 턴 자리 바꾸기 · 3번 때리면(궁극기는 한 방) 끊어요`,'red');bSay(u,'자리 바꾸기~ 관객석은 위험해!',300);
  return bWarn(u,{k:'swap',cd:1,nm:'셔플',tg:t.id,t:[[t.x,t.y]],onCut(u){dlog('셔플을 막았어요!','gold')},res(u,W){const a=D.units.find(z=>z.id===W.tg&&z.on&&z.hp>0);if(!a)return;jSwap(u,a);withB(u,9,0,2,()=>{log(`${u.name}: 셔플!`);hit(u,a,1)});SFX.play('boom')}})}};
function jSwap(u,a){const B=u.big||1,ox=u.x,oy=u.y,ok=(o)=>!o||o===u||o===a;let P=null;
 for(let dx=0;dx<B&&!P;dx++)for(let dy=0;dy<B&&!P;dy++){const px=a.x-dx,py=a.y-dy;let g=true;for(let i=0;i<B&&g;i++)for(let j=0;j<B&&g;j++){if(!dWalk(px+i,py+j)||!ok(occAt(px+i,py+j)))g=false}if(g)P=[px,py]}
 if(P){a.on=false;stepUnit(u,P[0],P[1]);const q=freeNear(Math.round(ox+(B-1)/2),Math.round(oy+(B-1)/2),3);a.on=true;if(q){a.x=q[0];a.y=q[1];a.ax=null}dlog(`${u.name}과(와) ${a.name}의 자리가 바뀌었어요!`,'red')}
 else{const q=freeNear(u.x+B,u.y,2)||freeNear(u.x-1,u.y,2);if(q){a.x=q[0];a.y=q[1];a.ax=null;dlog(`${a.name}이(가) ${u.name} 앞으로 끌려왔어요!`,'red')}}
 if(a===D.lead)syncLead(false)}

/* ----- 홍련 여우무녀 ----- */
const box3=(x,y)=>{const t=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(dWalk(x+i,y+j))t.push([x+i,y+j]);return t};
BPAT.fmid={cd:[5],cdf:bMidCd,
 init(u){u.act=0;u.mi=0},
 tick(b){const F=D.bfire;if(F){if(D.turn>=F.end)D.bfire=null;else for(const a of onMap('a')){if(a.hp<=0||!F.t.some(([x,y])=>x===a.x&&y===a.y))continue;const v=Math.max(1,Math.round(a.maxhp*.06));a.hp=Math.max(1,a.hp-v);dpop(a.id,'-'+v,'dmg');dlog(`${a.name}이(가) 여우불에 데었어요!`,'red')}}},
 start(u){const k=u.mi++%3;
  if(k===2)return bossStart(u,'charge');
  if(k===0){const T=bFar(u,2);if(!T.length)return false;D.ftal={u:u.id,ids:T.map(a=>a.id)};
   if(!u.ftip){u.ftip=1;bHint('부적이 붙은 동료 주변 1칸이 터져요 · 붙은 동료는 다른 동료에게서 떨어지세요')}
   dlog(`${u.name}이(가) ${T.map(a=>a.name).join('·')}에게 홍련 부적을 붙였어요! 2턴 뒤 주변 1칸 폭발 · 3번 때리면(궁극기는 한 방) 끊어요`,'red');
   return bWarn(u,{k:'tal',nm:'홍련 부적',onCut(u){D.ftal=null;dlog('부적이 타 버렸어요! 홍련 부적을 막았어요','gold')},res(u){const S=D.ftal;D.ftal=null;if(!S)return;const tl=[];for(const id of S.ids){const a=D.units.find(z=>z.id===id&&z.on&&z.hp>0);if(a)for(const c of box3(a.x,a.y))if(!tl.some(q=>q[0]===c[0]&&q[1]===c[1]))tl.push(c)}
    const L=bHitList(u,tl);if(L.length)withB(u,9,0,2,()=>{log(`${u.name}: 홍련 부적!`);for(const a of L)hit(u,a,1.3)});dflash(tl,'#ff7aa8');SFX.play('boom');D.shake={at:performance.now(),amp:5};if(!L.length)dlog('부적 폭발을 피했어요!','ok')}})}
  const a=bNearA(u);if(!a)return false;const fi=bFaceTo(u,a),t=bFan(u,fi,4,0);if(!t.length)return bossStart(u,'charge');
  dlog(`${u.name}의 꼬리에 여우불이 모여요! 다음 턴 앞쪽 줄에 여우불 · 3번 때리면(궁극기는 한 방) 끊어요`,'red');bSay(u,'타올라라, 홍련!',200);
  return bWarn(u,{k:'ffire',cd:1,t,nm:'여우불 줄',res(u,W){const L=bHitList(u,W.t);if(L.length)withB(u,9,0,2,()=>{log(`${u.name}: 여우불!`);for(const z of L)hit(u,z,1.2)});dflash(W.t,'#ff9a5a');SFX.play('boom');D.bfire={t:W.t.slice(),end:D.turn+2};dlog('여우불이 바닥에 2턴 동안 남아요','red')}})}};
// 동료가 피하는 칸: 여우불 · 꽝 카드는 모름
{const _i=inTele;inTele=function(x,y){return _i.apply(this,arguments)||!!(D&&D.bfire&&D.bfire.t.some(([a,b])=>a===x&&b===y))}}

/* ----- 그리기 ----- */
function bMidFloor(x,T,now){if(!D)return;
 if(D.bfire){/* 바닥 여우불: 주황 네모 대신 은은한 불빛 + 흔들리는 불꽃 */for(const [X,Y] of D.bfire.t){const cx=X*T+T/2,cy=Y*T+T*.62,g=x.createRadialGradient(cx,cy,2,cx,cy,T*.62);g.addColorStop(0,`rgba(255,150,60,${.42+.12*Math.sin(now/150+Y)})`);g.addColorStop(1,'rgba(255,90,40,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,T*.62,0,7);x.fill()}for(const [X,Y] of D.bfire.t){const cx=X*T+T/2,cy=Y*T+T*.62;if(typeof lFlame==='function')lFlame(x,cx,cy,T*.28*(1+.08*Math.sin(now/130+X*3)),now+X*97+Y*53);else{x.fillStyle='#ff9a2a';x.beginPath();x.arc(cx,cy-4,6,0,7);x.fill()}}}
 if(D.ftal){for(const id of D.ftal.ids){const a=D.units.find(z=>z.id===id&&z.on&&z.hp>0);if(!a)continue;const t=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)t.push([a.x+i,a.y+j]);bWarnDraw(x,T,now,{k:'ftalx',t});bpD(x,'card_lotus',a.x*T+T/2,a.y*T+T/2+4,T*2.3,{c:1,a:.3+.12*Math.sin(now/150)})}}
 if(D.jcards)for(const c of D.jcards.c){if(bpD(x,'card_back',c.x*T+T/2,c.y*T+T*.92+2*Math.sin(now/240+c.x),T*.8))continue;const X=c.x*T+T*.2,Y=c.y*T+T*.1+2*Math.sin(now/240+c.x),w=T*.6,h=T*.78;x.fillStyle='#4a2a7a';x.strokeStyle='#ffd76a';x.lineWidth=2;x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,4):x.rect(X,Y,w,h);x.fill();x.stroke();
  x.strokeStyle='rgba(255,215,106,.5)';x.lineWidth=1;x.strokeRect(X+3,Y+3,w-6,h-6);/* 카드 뒷면 무늬: 마름모 격자 + 가운데 금색 마름모 */x.save();x.beginPath();x.rect(X+3,Y+3,w-6,h-6);x.clip();x.strokeStyle='rgba(255,215,106,.22)';for(let d=-h;d<w+h;d+=6){x.beginPath();x.moveTo(X+d,Y);x.lineTo(X+d+h,Y+h);x.moveTo(X+d,Y+h);x.lineTo(X+d+h,Y);x.stroke()}x.restore();const ccx=X+w/2,ccy=Y+h/2,r=w*.26;x.fillStyle='#ffd76a';x.strokeStyle='#7a3a10';x.lineWidth=1.2;x.beginPath();x.moveTo(ccx,ccy-r*1.35);x.lineTo(ccx+r,ccy);x.lineTo(ccx,ccy+r*1.35);x.lineTo(ccx-r,ccy);x.closePath();x.fill();x.stroke();x.fillStyle='#4a2a7a';x.beginPath();x.arc(ccx,ccy,r*.32,0,7);x.fill()}}
function bMidTop(x,T,now){if(!D||!D.ftal)return;for(const id of D.ftal.ids){const a=D.units.find(z=>z.id===id&&z.on&&z.hp>0);if(!a)continue;const X=a.x*T+T/2,Y=a.y*T-T*.55+2*Math.sin(now/200);x.save();x.translate(X,Y);x.rotate(.12*Math.sin(now/300));if(bpD(x,'card_charm',0,0,T*.72,{c:1})){x.restore();continue}x.fillStyle='#ffe9c8';x.strokeStyle='#c8102e';x.lineWidth=2;x.fillRect(-6,-10,12,20);x.strokeRect(-6,-10,12,20);/* 부적 붉은 문양 (글자 대신) */x.strokeStyle='#c8102e';x.lineWidth=1.4;x.beginPath();x.moveTo(-3,-7);x.lineTo(3,-7);x.moveTo(0,-7);x.lineTo(0,-3);x.moveTo(-3,-1);x.quadraticCurveTo(3,-3,-2,2);x.quadraticCurveTo(4,3,0,7);x.stroke();x.fillStyle='#c8102e';x.beginPath();x.arc(0,-4.6,1,0,7);x.fill();x.restore()}}
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{bMidFloor(x,T,now)}catch(e){}return r}}
{const _w=bossWorld;bossWorld=function(x,T){const r=_w.apply(this,arguments);try{bMidTop(x,T,performance.now())}catch(e){}return r}}
