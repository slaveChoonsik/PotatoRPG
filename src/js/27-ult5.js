/* ===================== ★5 궁극기 연출 =====================
   ★5(특별 용병) : 전용 컷인 1.5초(어두운 화면 + 큰 일러스트가 가로질러 지나감 + 금색 별 5개 틀 + 기술 이름)
                   → 맞는 순간 0.1초 멈춤 · 화면 흔들림 · 흰 번쩍임 · 큰 피해 숫자(치명타는 붉게 튀어 오름)
                   → 캐릭터 고유 색·입자 (UNIQ[키].u5 = {col, c2, pt:[주 입자, 보조 입자]})
   ★4 이하      : 컷인 없이 기술 효과만 (UFX 의 컷인 구간을 건너뜀)
   궁극기가 펼쳐지는 동안에는 이동·행동을 막아요 (ultLock).
   새 ★5를 추가하면 01-core.js 의 UNIQ 항목에 u5 한 줄만 넣으면 돼요 (없으면 금색 별 기본값).
   입자 종류: fire ember feather mote cross spark star shadow petal snow heart paint foxfire card note */
const CUT5=1500,U5DEF={col:'#ffb040',c2:'#fff2c0',pt:['star','mote']};
const is5=u=>!!(u&&u.side==='a'&&u.m&&u.m.uq&&UNIQ[u.m.uq]&&(u.m.gr||'L')==='L');
const u5Of=m=>(m&&UNIQ[m.uq]&&((uqOf(m)||{}).u5||UNIQ[m.uq].u5))||U5DEF;
/* 이동·행동 잠금: 컷인 중 / 궁극기 효과가 펼쳐지는 동안 */
function ultLock(){if(!D)return false;const n=performance.now();if(D.c5)return true;
 if(D.ufx){const F=UFX[D.ufx.k];if(F&&n-D.ufx.at<F.dur-250)return true}
 if(D.drg&&n-D.drg.at<DRG_IMP+60+30*LOTUS_F)return true;return false}
{const _m=move;move=function(dx,dy){if(ultLock())return;return _m(dx,dy)}}
{const _a=pAct;pAct=function(fn){if(ultLock())return;return _a(fn)}}
{const _s=pAllySkill;pAllySkill=function(uid,i){if(ultLock())return;return _s(uid,i)}}

/* ---------- 입자 그림 (그림 파일 없이 직접 그려서 누끼 문제 없음) ---------- */
const hexA=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
function p5Star(x,r,k=5,inn=.45){x.beginPath();for(let i=0;i<k*2;i++){const a=-Math.PI/2+i*Math.PI/k,q=i%2?r*inn:r;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath()}
const P5={
 fire:(x,s,c,t,blue)=>{const f=1+.18*Math.sin(t*20+s);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(0,0,0,0,0,s*f);g.addColorStop(0,blue?'rgba(230,245,255,.95)':'rgba(255,240,180,.95)');g.addColorStop(.45,blue?'rgba(110,150,255,.75)':'rgba(255,120,30,.75)');g.addColorStop(1,blue?'rgba(60,60,255,0)':'rgba(200,20,0,0)');x.fillStyle=g;x.beginPath();x.ellipse(0,-s*.25,s*.7*f,s*f*1.15,0,0,7);x.fill()},
 foxfire:(x,s,c,t)=>P5.fire(x,s,c,t,1),
 ember:(x,s,c)=>{x.globalCompositeOperation='lighter';x.strokeStyle=c.col;x.lineWidth=s*.22;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(s*1.6,s*.9);x.stroke();x.strokeStyle=c.c2;x.lineWidth=s*.1;x.stroke()},
 mote:(x,s,c)=>{x.globalCompositeOperation='lighter';const g=x.createRadialGradient(0,0,0,0,0,s*.7);g.addColorStop(0,hexA(c.c2,.95));g.addColorStop(1,hexA(c.col,0));x.fillStyle=g;x.beginPath();x.arc(0,0,s*.7,0,7);x.fill()},
 feather:(x,s)=>{x.fillStyle='#fffaf0';x.strokeStyle='#c8c0e0';x.lineWidth=s*.06;x.beginPath();x.moveTo(0,-s);x.bezierCurveTo(s*.55,-s*.5,s*.45,s*.55,0,s);x.bezierCurveTo(-s*.45,s*.55,-s*.55,-s*.5,0,-s);x.fill();x.stroke();x.beginPath();x.moveTo(0,-s*.85);x.lineTo(0,s*1.25);x.stroke();for(let i=-2;i<3;i++){x.beginPath();x.moveTo(0,i*s*.3);x.lineTo(s*.35,i*s*.3-s*.18);x.moveTo(0,i*s*.3);x.lineTo(-s*.35,i*s*.3-s*.18);x.stroke()}},
 cross:(x,s,c)=>{x.globalCompositeOperation='lighter';x.fillStyle=c.c2;x.shadowColor=c.col;x.shadowBlur=s*.8;x.fillRect(-s*.12,-s*.7,s*.24,s*1.4);x.fillRect(-s*.45,-s*.35,s*.9,s*.22)},
 spark:(x,s,c)=>{x.globalCompositeOperation='lighter';x.fillStyle=c.c2;x.shadowColor=c.col;x.shadowBlur=s*.7;p5Star(x,s*.7,4,.22);x.fill()},
 star:(x,s,c)=>{x.fillStyle=c.c2;x.strokeStyle=c.col;x.lineWidth=s*.12;x.shadowColor=c.col;x.shadowBlur=s*.6;p5Star(x,s*.6);x.fill();x.stroke()},
 shadow:(x,s,c)=>{const g=x.createRadialGradient(0,0,0,0,0,s);g.addColorStop(0,'rgba(10,0,6,.85)');g.addColorStop(.7,hexA(c.col,.35));g.addColorStop(1,hexA(c.col,0));x.fillStyle=g;x.beginPath();x.ellipse(0,0,s*1.3,s*.8,0,0,7);x.fill()},
 petal:(x,s,c)=>{x.fillStyle='#fffdf6';x.strokeStyle=c.col;x.lineWidth=s*.08;x.beginPath();x.moveTo(0,-s*.8);x.quadraticCurveTo(s*.55,0,0,s*.8);x.quadraticCurveTo(-s*.55,0,0,-s*.8);x.fill();x.stroke()},
 snow:(x,s,c)=>{x.strokeStyle=c.c2;x.lineWidth=s*.12;x.lineCap='round';x.shadowColor=c.col;x.shadowBlur=s*.6;for(let i=0;i<3;i++){x.save();x.rotate(i*Math.PI/3);x.beginPath();x.moveTo(-s*.7,0);x.lineTo(s*.7,0);x.moveTo(s*.4,0);x.lineTo(s*.55,-s*.15);x.moveTo(s*.4,0);x.lineTo(s*.55,s*.15);x.moveTo(-s*.4,0);x.lineTo(-s*.55,-s*.15);x.moveTo(-s*.4,0);x.lineTo(-s*.55,s*.15);x.stroke();x.restore()}},
 heart:(x,s,c)=>{x.fillStyle=c.col;x.strokeStyle='#fff';x.lineWidth=s*.1;x.shadowColor=c.col;x.shadowBlur=s*.5;x.beginPath();x.moveTo(0,s*.6);x.bezierCurveTo(-s*.9,0,-s*.5,-s*.75,0,-s*.25);x.bezierCurveTo(s*.5,-s*.75,s*.9,0,0,s*.6);x.fill();x.stroke()},
 paint:(x,s,c,t,i)=>{const L=['#ff7ab8','#7ac8ff','#ffd860','#a8f07a','#c8a0ff'];x.fillStyle=L[i%5];x.globalAlpha*=.9;x.beginPath();x.arc(0,0,s*.5,0,7);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.arc(-s*.15,-s*.15,s*.14,0,7);x.fill()},
 card:(x,s,c)=>{x.fillStyle='#fffaf4';x.strokeStyle=c.col;x.lineWidth=s*.08;x.beginPath();x.roundRect(-s*.45,-s*.62,s*.9,s*1.24,s*.1);x.fill();x.stroke();x.fillStyle='#24204a';x.beginPath();x.moveTo(0,-s*.3);x.bezierCurveTo(s*.38,0,s*.2,s*.25,0,s*.1);x.bezierCurveTo(-s*.2,s*.25,-s*.38,0,0,-s*.3);x.fill();x.fillRect(-s*.04,s*.05,s*.08,s*.2)},
 note:(x,s,c)=>{x.fillStyle=c.c2;x.strokeStyle=c.c2;x.shadowColor=c.col;x.shadowBlur=s*.6;x.beginPath();x.ellipse(-s*.2,s*.35,s*.28,s*.2,-.4,0,7);x.fill();x.lineWidth=s*.11;x.beginPath();x.moveTo(s*.05,s*.32);x.lineTo(s*.05,-s*.6);x.quadraticCurveTo(s*.45,-s*.45,s*.4,-s*.1);x.stroke()}};
const P5MODE={fire:'rise',foxfire:'rise',ember:'rise',mote:'rise',heart:'rise',note:'rise',feather:'fall',petal:'fall',snow:'fall',card:'fall',cross:'drift',spark:'drift',star:'drift',shadow:'drift',paint:'drift'};
/* 입자 한 무리 그리기. W·H 는 그릴 영역, t 는 초 */
function p5Field(x,cfg,P,X0,Y0,W,H,t,s,al){
 P.forEach((q,i)=>{const ty=cfg.pt[i%3===2?1:0]||'mote',f=P5[ty]||P5.mote,mo=P5MODE[ty]||'drift';let px,py,sz=(7+q.d*13)*s*(ty==='mote'?1.2:1),rot=0;
  if(mo==='rise'){const k=(t*(.28+.4*q.b)+q.c)%1;px=X0+q.a*W+Math.sin(t*3+q.d*9)*10*s;py=Y0+H*(1.08-k*1.2)}
  else if(mo==='fall'){const k=(t*(.2+.28*q.b)+q.c)%1;px=X0+q.a*W+Math.sin(t*2.2+q.d*7)*26*s;py=Y0+H*(-.1+k*1.2);rot=Math.sin(t*2+q.c*9)*.9}
  else{const k=(t*(.32+.5*q.b)+q.c)%1;px=X0+W*(1.08-k*1.2);py=Y0+q.a*H+Math.sin(t*2+q.d*6)*12*s;rot=t*(q.b-.5)*4}
  x.save();x.globalAlpha=al*(.55+.45*Math.sin(t*5+i));x.translate(px,py);x.rotate(rot);f(x,sz,cfg,t,i);x.restore()})}
const p5Seeds=n=>Array.from({length:n},()=>({a:Math.random(),b:Math.random(),c:Math.random(),d:Math.random()}));

/* ---------- 컷인 시작 · 건너뛰기 · 끝 ---------- */
function c5Start(u,k){const m=u.m,q=uqOf(m)||UNIQ[m.uq]||{},n=performance.now();D.busy=true;
 D.c5={uid:u.id,wk:uqK(m),name:m.name||q.name,title:q.title||'',sk:SK[k].n,cfg:u5Of(m),at:n,P:p5Seeds(54),lead:u===D.lead};
 if(D.pv){D.pv=null;try{pvBar()}catch(e){}}
 document.body.classList.add('ulting','c5on');try{SFX.play('lvup')}catch(e){}setTimeout(()=>{if(D&&D.c5)try{SFX.play('boom')}catch(e){}},420);
 D.c5.T=setTimeout(c5Go,CUT5)}
function c5Skip(){const c=D&&D.c5;if(!c||c.out)return;c.out=performance.now();clearTimeout(c.T);c.T=setTimeout(c5Go,170)}
function c5Go(){if(!D||!D.c5)return;const c=D.c5,n=performance.now();clearTimeout(c.T);D.c5=null;D._cutAt=n;{const cv=document.getElementById('c5cv');if(cv){cv.id='c5cvOut';cv.style.transition='opacity .45s cubic-bezier(.4,0,.2,1)';requestAnimationFrame(()=>{cv.style.opacity='0'});setTimeout(()=>cv.remove(),500)}}/* 2026-12-25: 컷인 그림이 한 번에 사라지지 않고 흐려짐. 2027-01-01: 이름을 c5cvOut으로 바꾸면 #c5cv 화면 고정 CSS가 빠져 그 자리에서 바로 사라지던 것 → CSS에 c5cvOut도 넣음, 0.45초 */c5Paint();D.busy=false;document.body.classList.remove('c5on');C5CLICK=n;
 D.u5={uid:c.uid,cfg:c.cfg,at:n,P:p5Seeds(26)};setTimeout(()=>{if(!D||!D.ufx)document.body.classList.remove('ulting')},3200);
 D.u5run=c.uid;try{if(c.lead&&D.lead&&D.lead.id===c.uid)pSkill(0);else pAllySkill(c.uid,0)}finally{if(D)D.u5run=0}}
let C5CLICK=0;
addEventListener('keydown',e=>{if(!D||!D.c5||SCREEN!=='dungeon')return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(e.code==='KeyZ'||/^(z|Z|ㅋ|Enter| |Escape)$/.test(e.key))c5Skip()},true);
addEventListener('pointerdown',e=>{if(!D||!D.c5||SCREEN!=='dungeon')return;e.preventDefault();e.stopImmediatePropagation();c5Skip()},true);
addEventListener('click',e=>{if(D&&SCREEN==='dungeon'&&(D.c5||performance.now()-C5CLICK<350)){e.preventDefault();e.stopImmediatePropagation()}},true);

/* ---------- 궁극기 버튼 ---------- */
ultUse=function(uid){if(!D||!D.lead||D.dlgLock||$('#dlg')||ultLock())return;const u=onMap('a').find(z=>z.id===uid);if(!u)return;
 if((u.gauge||0)<100){dlog(`${u.name}의 궁극기 게이지가 ${Math.floor(u.gauge||0)}%예요 · 때리거나 맞으면 차요`,'bad');return hud()}
 if(is5(u)&&!D.busy&&$('#modal').hidden){const k=u.skills[0],pe=u===D.lead?plan(u,k).err:(u.skipT||u.st.freeze||u.st.sleep)?'x':planAuto(u,k).p.err;if(!pe)return c5Start(u,k)}
 if(u===D.lead)return pSkill(0);pAllySkill(uid,0)};

/* ---------- UFX 컷인 구간 건너뛰기 (★5는 이미 전용 컷인을 봤고, ★4 이하는 컷인 없음) ---------- */
{const _u=ufxStart;ufxStart=function(k,u,t,ex){const F=UFX[k],skip=!!(F&&!F.nocut);window.__noCut=skip?1:0;try{_u(k,u,t,ex)}finally{window.__noCut=0}if(skip&&D&&D.ufx&&D.ufx.k===k){D.ufx.at-=UCUT;D.ufx.sk=UCUT}}}

/* ---------- ★5 궁극기의 피해 숫자 표시 ---------- */
{const _ds=doSkill;doSkill=function(u,k,p){const on=!!(D&&u&&D.u5run&&D.u5run===u.id);if(on)D.u5on=u.id;try{return _ds(u,k,p)}finally{if(D&&on)D.u5on=0}}}
{const _p=dpop;dpop=function(id,t,c){_p(id,t,c);if(!D||!D.u5on||(c!=='dmg'&&c!=='crit'))return;const p=D.pops&&D.pops[D.pops.length-1];if(!p||p.sd!=='e'||!/\d/.test(String(t)))return;const cr=c==='crit'||/^치명/.test(String(t));p.big=1;p.row=cr?'r':'y';p.cr=cr;p.cfg=u5Of(D.units.find(z=>z.id===D.u5on)?.m)}}
{const _n=numPop;numPop=function(x,p,k,T){if(!p.big)return _n(x,p,k,T);const ax=p.x*T+16,ay=p.y*T-4;let dy=0,sc=p.cr?2.15:1.7;
  if(p.cr){const b=k<.55?Math.abs(Math.sin(k/.55*Math.PI*2))*(1-k/.55):0;dy=-b*18;sc*=1+(k<.1?.4*(1-k/.1):0)}
  if(k<.5){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=(1-k/.5)*.55;const g=x.createRadialGradient(ax,ay-14+dy,0,ax,ay-14+dy,T*(p.cr?1.6:1.2));g.addColorStop(0,hexA(p.cr?'#ff6040':p.cfg.c2,.9));g.addColorStop(1,hexA(p.cfg.col,0));x.fillStyle=g;x.beginPath();x.arc(ax,ay-14+dy,T*(p.cr?1.6:1.2),0,7);x.fill();x.restore()}
  x.save();x.translate(ax,ay+dy);x.scale(sc,sc);x.translate(-ax,-ay);const r=_n(x,p,k,T);x.restore();return r}}

/* ---------- 타격감: 0.1초 멈춤 · 흔들림 · 흰 번쩍임 ---------- */
{const _d=draw;draw=function(){if(!D)return _d();const n=performance.now();if(D.hs&&n<D.hs)return;
 for(const p of D.pops||[])if(p.big&&!p.hit&&p.at<=n){p.hit=1;const BS=D.ufx&&D.ufx.k==='hwaryeon';/* 2026-12-31 베르 베기 중엔 흰 번쩍임·입자 폭발 빼서 베기 그림이 보이게 */if(!BS)(D.u5b=D.u5b||[]).push({x:p.x,y:p.y,at:n,cfg:p.cfg,P:p5Seeds(14),cr:p.cr});
  if(!D.hsLast||n-D.hsLast>190){D.hsLast=n;D.hs=n+(BS?50:100);if(!BS)D.wf=n+100;/* 2027-01-01 번쩍임은 멈춤(0.1초)이 끝난 뒤에 올라옴 — 멈춘 동안 다 밝아져 있다가 한 번에 튀던 것 */D.shake={at:n+100,amp:p.cr?9:6};try{SFX.play(p.cr?'boom':'hit')}catch(e){}}}
 _d();
 if(D.wf){const e=n-D.wf,a=e<60?.42*uSS(e/60):e<110?.42:.42*(1-uSS((e-110)/200));/* 2027-01-01 흰 번쩍임 부드럽게 */if(e>=310)D.wf=0;else if(a>0){const cv=$('#map');if(cv){const x=cv.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=a;x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.restore()}}}}}

/* ---------- 컷인 그리기 + 지도 위 입자 ---------- */
{const _c=cutFx;cutFx=function(x,cv){_c(x,cv);if(!D)return;const n=performance.now();
 // 지도 좌표: 시전자 주변 오라, 맞은 자리 입자 폭발
 if(D.u5){const e=n-D.u5.at;if(e>1700)D.u5=null;else{const u=D.units.find(z=>z.id===D.u5.uid&&z.on);if(u){const [vx,vy]=vpos(u),T=32,a=e<200?e/200:e>1300?1-(e-1300)/400:1;x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(vx*T+16,vy*T+22,0,vx*T+16,vy*T+22,T*1.6);g.addColorStop(0,hexA(D.u5.cfg.c2,.5*a));g.addColorStop(1,hexA(D.u5.cfg.col,0));x.fillStyle=g;x.beginPath();x.ellipse(vx*T+16,vy*T+24,T*1.6,T*.9,0,0,7);x.fill();x.restore();p5Field(x,D.u5.cfg,D.u5.P,vx*T-T*.9,vy*T-T*1.6,T*3.8,T*2.8,e/1000,.45,a)}}}
 D.u5b=(D.u5b||[]).filter(b=>n-b.at<650);for(const b of D.u5b){const e=(n-b.at)/650,T=32,cx=b.x*T+16,cy=b.y*T+12;b.P.forEach((q,i)=>{const ty=b.cfg.pt[i%3===2?1:0]||'mote',an=q.a*7+i,r=T*(.3+1.7*(1-Math.pow(1-e,2)))*(.6+q.b*.6);x.save();x.globalAlpha=(1-e)*.95;x.translate(cx+Math.cos(an)*r,cy+Math.sin(an)*r*.7-e*T*.4);x.rotate(an);(P5[ty]||P5.mote)(x,(6+q.d*8)*.55*(b.cr?1.3:1),b.cfg,e,i);x.restore()})}
 c5Paint(n)}}
/* 컷인은 화면 전체(파티 창·조이스틱 위)에 따로 그려요 */
function c5Paint(n){let cv=document.getElementById('c5cv');if(!D||!D.c5||SCREEN!=='dungeon'){if(cv)cv.remove();return}
 if(!cv){cv=document.createElement('canvas');cv.id='c5cv';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv)}
 const dp=Math.min(2,devicePixelRatio||1),W=Math.round(innerWidth*dp),H=Math.round(innerHeight*dp);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);try{c5Draw(x,W,H,D.c5,n||performance.now())}catch(err){console.error(err)}}
const c5Ease=t=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3),c5In=t=>Math.pow(Math.max(0,Math.min(1,t)),3);
function c5Draw(x,W,H,c,n){const e=n-c.at,cf=c.cfg,s=Math.min(W,H)/700,out=c.out?Math.min(1,(n-c.out)/170):0,ex=c5In((e-1260)/240),A=1-out,t=e/1000;
 // 1) 화면 어둡게
 x.globalAlpha=A*Math.min(1,e/160)*.86*(1-ex*.25);x.fillStyle='#07040e';x.fillRect(0,0,W,H);
 // 2) 뒤쪽 빛줄기 (캐릭터 색)
 const ox=W*.6,oy=H*.5;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=A*Math.min(1,e/250)*.55*(1-ex);x.translate(ox,oy);x.rotate(t*.35);for(let i=0;i<18;i++){x.rotate(Math.PI*2/18);const g=x.createLinearGradient(0,0,Math.max(W,H),0);g.addColorStop(0,hexA(cf.c2,.6));g.addColorStop(1,hexA(cf.col,0));x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(Math.max(W,H),-Math.max(W,H)*.06);x.lineTo(Math.max(W,H),Math.max(W,H)*.06);x.fill()}x.restore();
 // 3) 대각선 띠
 const inn=c5Ease(e/220),bh=H*.42,cy=H*.52,off=(1-inn)*W*1.2-ex*W*1.3;x.save();x.globalAlpha=A;x.translate(off,0);const bg=x.createLinearGradient(0,cy-bh/2,0,cy+bh/2);bg.addColorStop(0,hexA(cf.col,0));bg.addColorStop(.14,hexA(cf.col,.85));bg.addColorStop(.5,'rgba(14,8,24,.92)');bg.addColorStop(.86,hexA(cf.col,.85));bg.addColorStop(1,hexA(cf.col,0));x.fillStyle=bg;x.beginPath();x.moveTo(-W*.2,cy-bh/2+H*.07);x.lineTo(W*1.2,cy-bh/2-H*.07);x.lineTo(W*1.2,cy+bh/2-H*.07);x.lineTo(-W*.2,cy+bh/2+H*.07);x.fill();
 x.strokeStyle='#fff';for(let i=0;i<26;i++){const yy=cy-bh*.45+((i*37)%100)/100*bh*.9,len=W*(.08+((i*13)%7)/28),xx=W-((e*2.2*(1+(i%5)/4)+i*173)%(W*1.5));x.globalAlpha=A*.32;x.lineWidth=(1+(i%3))*s;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+len,yy-len*.1);x.stroke()}x.restore();
 // 4) 입자 (뒤)
 p5Field(x,cf,c.P.slice(0,27),0,0,W,H,t,s*1.6,A*Math.min(1,e/200)*(1-ex*.6));
 // 5) 큰 일러스트가 오른쪽에서 들어와 천천히 흐르다 왼쪽으로 빠져나감
 const im=GIMG('assets/u/'+c.wk+'_full.png'+(FV[c.wk]||''));if(im.complete&&im.naturalWidth){const h=Math.min(H*1.02,W*1.55),w=h*im.naturalWidth/im.naturalHeight,k1=c5Ease(e/280);
  const px=W*1.3+(W*.64-W*1.3)*k1-(e>280?(e-280)/980*W*.2:0)-ex*W*1.1,py=H-h*.97;
  for(const [d,a] of [[.16,.22],[.08,.35]]){if(e>320)continue;x.save();x.globalAlpha=A*a*(1-e/320);x.filter='brightness(2.4)';x.drawImage(im,px-w/2+w*d*3,py,w,h);x.restore()}
  x.save();x.globalAlpha=A*.55;x.filter='brightness(0) blur(3px)';x.drawImage(im,px-w/2+14*s,py+10*s,w,h);x.restore();
  x.save();x.globalAlpha=A;x.shadowColor=cf.col;x.shadowBlur=28*s;x.imageSmoothingEnabled=true;x.drawImage(im,px-w/2,py,w,h);x.restore()}
 // 6) 입자 (앞)
 p5Field(x,cf,c.P.slice(27),0,0,W,H,t+.37,s*2.1,A*Math.min(1,e/200)*(1-ex*.6));
 // 7) 금색 별 5개 틀 + 기술 이름
 const pk=c5Ease((e-250)/260),pw=Math.min(W*.9,Math.max(W*.5,560*s)),ph=Math.max(118*s,H*.17),pxl=W*.05-(1-pk)*(pw+W*.1)-ex*W*.2,pyt=H*.78-ph*.55;
 if(pk>0){x.save();x.globalAlpha=A*Math.min(1,pk*1.4)*(1-ex);
  const gg=x.createLinearGradient(pxl,pyt,pxl,pyt+ph);gg.addColorStop(0,'rgba(40,14,50,.93)');gg.addColorStop(1,'rgba(18,6,26,.93)');x.fillStyle=gg;x.beginPath();x.roundRect(pxl,pyt,pw,ph,10*s);x.fill();
  const gl=x.createLinearGradient(pxl,pyt,pxl,pyt+ph);gl.addColorStop(0,'#fff0b0');gl.addColorStop(.45,'#ffc840');gl.addColorStop(1,'#b86a10');x.strokeStyle=gl;x.lineWidth=5*s;x.stroke();x.strokeStyle='rgba(255,240,190,.55)';x.lineWidth=1.5*s;x.beginPath();x.roundRect(pxl+7*s,pyt+7*s,pw-14*s,ph-14*s,6*s);x.stroke();
  for(const [qx,qy] of [[pxl,pyt],[pxl+pw,pyt],[pxl,pyt+ph],[pxl+pw,pyt+ph]]){x.save();x.translate(qx,qy);x.rotate(Math.PI/4);x.fillStyle='#ff6ac8';x.strokeStyle='#ffe08a';x.lineWidth=2*s;x.fillRect(-6*s,-6*s,12*s,12*s);x.strokeRect(-6*s,-6*s,12*s,12*s);x.restore()}
  const FN='"Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif',L=pxl+22*s,Rw=pw-44*s;
  // 별 5개 (하나씩 튀어나옴)
  const sr=Math.min(15*s,ph*.13),sy=pyt+ph*.26;for(let i=0;i<5;i++){const k=c5Ease((e-380-i*60)/180);if(k<=0)continue;const b=k<1?1+.5*Math.sin(k*Math.PI):1;x.save();x.translate(L+sr+i*sr*2.35,sy);x.scale(b,b);p5Star(x,sr);const sg=x.createLinearGradient(0,-sr,0,sr);sg.addColorStop(0,'#fff6c8');sg.addColorStop(.5,'#ffcc30');sg.addColorStop(1,'#d07a08');x.fillStyle=sg;x.shadowColor='#ffb020';x.shadowBlur=10*s;x.fill();x.shadowBlur=0;x.strokeStyle='#6a3200';x.lineWidth=1.8*s;x.stroke();x.restore()}
  // 이름 · 칭호
  x.textBaseline='middle';x.textAlign='left';let fs=Math.round(Math.min(19*s,ph*.17));x.font=`800 ${fs}px ${FN}`;const nm=`${c.name}${c.title?' · '+c.title:''}`,sx0=L+sr*2.35*5+8*s;while(fs>9&&x.measureText(nm).width>pxl+pw-22*s-sx0){fs--;x.font=`800 ${fs}px ${FN}`}x.fillStyle='#ffe8c0';x.fillText(nm,sx0,sy);
  // 기술 이름 (크게)
  const nk=c5Ease((e-480)/220);if(nk>0){let f2=Math.round(Math.min(56*s,ph*.44));x.font=`900 ${f2}px ${FN}`;while(f2>12&&x.measureText(c.sk).width>Rw){f2--;x.font=`900 ${f2}px ${FN}`}
   const ny=pyt+ph*.66,sc=1+.25*(1-nk);x.save();x.translate(L,ny);x.scale(sc,sc);x.globalAlpha*=nk;x.lineJoin='round';x.lineWidth=7*s;x.strokeStyle='#2a0818';x.strokeText(c.sk,0,0);const tg=x.createLinearGradient(0,-f2/2,0,f2/2);tg.addColorStop(0,'#ffffff');tg.addColorStop(.5,cf.c2);tg.addColorStop(1,cf.col);x.fillStyle=tg;x.shadowColor=cf.col;x.shadowBlur=16*s;x.fillText(c.sk,0,0);x.restore()}
  x.restore()}
 // 8) 건너뛰기 안내
 if(e>350&&!c.out){x.save();x.globalAlpha=A*Math.min(1,(e-350)/200)*.75*(1-ex);x.font=`700 ${Math.round(Math.max(11,13*s))}px "Nanum Gothic","Malgun Gothic",sans-serif`;x.textAlign='right';x.textBaseline='bottom';x.fillStyle='#fff';x.fillText(MOBQ()?'화면을 누르면 건너뛰기':'Z · 클릭으로 건너뛰기',W-14*s,H-10*s);x.restore()}
 // 9) 빠져나갈 때 흰 번쩍임
 const wf=e<1220?0:e<1300?uSS((e-1220)/80)*.8:Math.max(0,1-uSS((e-1300)/300))*.8,/* 2027-01-01 끝 번쩍임: 한 번에 하얘지지 않고 0.08초에 올라 0.3초에 걸쳐 빠짐 */of=out?Math.max(0,1-out):0;if(wf||c.out){x.globalAlpha=Math.max(wf*.75,c.out?of*.45:0);x.fillStyle='#fff';x.fillRect(0,0,W,H)}
 x.globalAlpha=1}
