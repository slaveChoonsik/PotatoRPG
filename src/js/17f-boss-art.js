/* ===== 보스 패턴 오브젝트 그림 (사용자 그림 2026-12-23, assets/boss/*.webp, 자르기 /home/claude/bp/cut.py) =====
 - bpD(x,키,가운데x,바닥y,너비,{c:가운데기준,a:투명도,r:회전}) : 그림이 불러와졌으면 그리고 true, 아니면 false(원래 도형으로 그림).
 - 소환 오브젝트(링거대 hdrip·얼음 거울 icrys·여우신 꼬리)는 drawUnit 을 감싸 그림으로, 부서지면 부서진 그림(_x)이 잠깐 남음.
 - 예고(D.warn.k)마다 바닥·머리 위에 그림: BPWC(칸마다), BPWH(보스 머리 위), BPWT(탱버 대상 머리 위). */
const BPV=2;
function bpI(k){const im=GIMG('assets/boss/'+k+'.webp?v='+BPV);return im.complete&&im.naturalWidth?im:null}
function bpD(x,k,cx,cy,w,o={}){const im=bpI(k);if(!im)return false;const h=w*im.naturalHeight/im.naturalWidth;x.save();if(o.a!=null)x.globalAlpha*=Math.max(0,Math.min(1,o.a));x.imageSmoothingEnabled=true;x.translate(cx,cy);if(o.r)x.rotate(o.r);x.drawImage(im,-w/2,o.c?-h/2:-h,w,h);x.restore();return true}
/* 소환 오브젝트 */
const bpUArt=u=>u&&u.bobj?(u.type==='hdrip'?'clinic_iv':u.lk==='mirror'?'ice_mirror':u.lk==='tail'?'ice_tail':null):null;
{const _d=drawUnit;drawUnit=function(x,u,T){const k=D&&bpUArt(u),im=k&&bpI(k);if(!im)return _d.apply(this,arguments);
 const now=performance.now(),[vx,vy]=vpos(u),cx=vx*T+16,by=vy*T+T,hit=u.hitAt&&now-u.hitAt<220,w=T*(k==='clinic_iv'?1.15:k==='ice_tail'?1.25:1.35);
 x.save();x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(cx,by-3,12,4,0,0,7);x.fill();if(hit&&Math.floor(now/55)%2)x.globalAlpha=.5;
 bpD(x,k,cx+(hit?Math.sin(now/12)*2:0),by-2+Math.sin(now/500+u.x)*1.5,w);x.restore();
 if(u.hp<u.maxhp){const W=24,r=u.hp/u.maxhp;x.fillStyle='#000b';x.fillRect(cx-W/2,by-w*1.6-6,W,4);x.fillStyle='#ff6a5a';x.fillRect(cx-W/2,by-w*1.6-6,W*r,4)}
 (D.bpSeen||(D.bpSeen={}))[u.id]={k,x:u.x,y:u.y}}}
/* 예고 그림 */
const BPWC={cream:'cafe_cream',icicle:'ice_icicle',mark:'ice_spike',garden:'book_thornring',rain:'ice_bolt'};
const BPWH={implant:'clinic_hair',glare:'clinic_bald',duel:'book_knight',page:'book_clock',seat:'duo_throne',piro:'duo_whirl',spin:'duo_ribbon',swap:'duo_ribbon',charm:'ice_heart',gate:'ice_torii',wipe:'ice_claw'};
const BPWT={rose:'book_slash',jete:'duo_notes',hammer:'ice_hammer',claw:'ice_claw'};
function bpBoss(){const W=D&&D.warn;return(W&&D.units.find(z=>z.id===W.u&&z.on))||(typeof lMainU==='function'&&lMainU())||(D&&D.bk&&D.units.find(z=>z.id===D.bk.u&&z.on))||null}
function bpFloor(x,T,now){if(!D)return;const W=D.warn;
 if(W&&W.t&&BPWC[W.k]){const k=BPWC[W.k],n=W.t.length,st=n>40?2:1;for(let i=0;i<n;i+=st){const [X,Y]=W.t[i];if(W.k==='icicle'){const f=(now/700+(X*3+Y)%5/5)%1;bpD(x,k,X*T+16,Y*T+T*.9-T*1.2*(1-f),T*.55,{a:.35+.6*f})}else if(W.k==='rain'){if((X+Y)%2===0)bpD(x,k,X*T+16,Y*T+T,T*.8,{a:.55+.35*Math.sin(now/90+X)})}else bpD(x,k,X*T+16,Y*T+T/2,T*(W.k==='garden'?1.1:.95),{c:1,a:W.k==='cream'?.8:.85})}}
 // 부서진 오브젝트
 const S=D.bpSeen;if(S)for(const id in S){const o=S[id],u=D.units.find(z=>z.id==id);if(u&&u.on&&u.hp>0)continue;if(!o.at)o.at=now;const e=now-o.at;if(e>3000){delete S[id];continue}const bk=o.k==='ice_tail'?null:o.k+'_x';if(bk)bpD(x,bk,o.x*T+16,o.y*T+T,T*1.3,{a:e<2200?1:(3000-e)/800})}}
function bpTop(x,T,now){if(!D)return;const W=D.warn,b=bpBoss();
 if(W&&b&&BPWH[W.k]){const [cx,top]=bMid(b),k=BPWH[W.k],s=bossScale?bossScale(b):1;
  if(W.k==='wipe'){x.save();x.setTransform(1,0,0,1,0,0);const cw=x.canvas.width,ch=x.canvas.height;bpD(x,k,cw/2,ch/2,Math.min(cw,ch)*.7,{c:1,a:.25+.15*Math.sin(now/160)});x.restore()}
  else if(W.k==='duel')bpD(x,k,cx+T*2.2,top+T*(b.big||1)+T*.4,T*2.2,{a:.75+.15*Math.sin(now/300)});
  /* 2026-12-30 알폰소 점검: 페이지 넘기기 시계가 머리 위 기술 이름(「페이지 넘기기 3」)을 가렸음 → 기술 이름 오른쪽으로 */
  else if(W.k==='page'&&W.cd>1)bpD(x,k,cx+T*3.4,top-T*.2+Math.sin(now/220)*3,T*1.1,{c:1});
  else bpD(x,k,cx,top-T*1.1*s+Math.sin(now/220)*3,T*(W.k==='glare'?1.2:1.1),{c:1,a:W.k==='glare'?.7+.3*Math.sin(now/90):1})}
 if(W&&W.tb&&BPWT[W.k]){const t=D.units.find(z=>z.id===W.tid&&z.on);if(t){const [vx,vy]=vpos(t);bpD(x,BPWT[W.k],vx*T+16,vy*T-T*1.55+Math.sin(now/200)*2,T*1.1,{c:1,r:Math.sin(now/300)*.15})}}
 if(D.jrev){const e=now-D.jrev.at;if(e>1200)D.jrev=null;else{const k='card_'+(D.jrev.k==='heart'?'heart':D.jrev.k==='spade'?'spade':'q'),s=e<200?e/200:1;bpD(x,k,D.jrev.x*T+16,D.jrev.y*T+T/2-e/40,T*1.3*s,{c:1,a:e>900?(1200-e)/300:1})}}
 if(b&&b.type==='bboss'&&D.lb&&D.lb.clock!=null&&b.act>=2){const [cx,top]=bMid(b);bpD(x,'book_clock',cx-T*2.3,top+T*.6,T*1.1,{c:1});lText(x,String(D.lb.clock),cx-T*2.3,top+T*.62,12,D.lb.clock<=1?'#ff8a8a':'#fff')}}
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{bpFloor(x,T,now||performance.now())}catch(e){}return r}}
{const _w=bossWorld;bossWorld=function(x,T){const r=_w.apply(this,arguments);try{bpTop(x,T,performance.now())}catch(e){}return r}}
{const _j=jFlip;jFlip=function(u,card){if(D&&card)D.jrev={k:card.k,x:card.x,y:card.y,at:performance.now()};return _j.apply(this,arguments)}}

/* 2026-12-23 다른 세션이 그리기를 도우미 함수로 바꿔서, 그림이 있으면 도우미를 대신함 (그림 없으면 원래 그림) */
{const _s=bStation;bStation=function(x,cx,cy,nm,now,big){const k=nm==='믹서'?'cafe_mixer':nm==='오븐'?(big?'cafe_oven_x':'cafe_oven'):null;if(k&&bpD(x,k,cx,cy+18,big?32*1.3:32*1.5)){if(!big){x.save();x.font=`bold 10px ${typeof BFONT!=='undefined'?BFONT:'sans-serif'}`;x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=3;x.strokeText(nm,cx,cy-28);x.fillText(nm,cx,cy-28);x.restore()}return}return _s.apply(this,arguments)}}
{const _b=bBombIco;bBombIco=function(x,cx,cy,s,now){if(bpD(x,'cafe_gift',cx,cy+14*(s||1)+Math.sin((now||0)/150)*2,26*(s||1),{}))return;return _b.apply(this,arguments)}}
{const _h=lHeart;lHeart=function(x,cx,cy,s,col){if(bpD(x,'ice_heart',cx,cy,s*3.2,{c:1}))return;return _h.apply(this,arguments)}}
{const _p=lPumpkin;lPumpkin=function(x,cx,cy,s){if(bpD(x,'book_pumpkin',cx,cy,s*2.6,{c:1}))return;return _p.apply(this,arguments)}}
{const _sl=lSlipper;lSlipper=function(x,cx,cy,s,now){if(bpD(x,'book_shoe',cx,cy,s*2.4,{c:1}))return;return _sl.apply(this,arguments)}}
{const _f=lFlame;lFlame=function(x,cx,cy,s,now){const k=(D&&D.bfire)?'card_fireline':'ice_fire';if(bpD(x,k,cx,cy+s*1.4,k==='ice_fire'?35:34,{a:k==='card_fireline'?.9:1}))return;return _f.apply(this,arguments)}}
