/* ===== 도야 궁극기: 홍련 운석 (조준 → 낙하 → 착탄 폭발 → 불타는 크레이터) — 시트 그림 재생 ===== */
const DRG_IMP=1300,LOTUS_F=50;
const MIMG=k=>GIMG('assets/fx/'+k+'.png');
function mDraw(x,k,cx,by,w,a,anchorY=1){const im=MIMG(k);if(!im.complete||!im.naturalWidth)return;const h=w*im.naturalHeight/im.naturalWidth;x.save();x.globalAlpha=Math.max(0,Math.min(1,a));x.imageSmoothingEnabled=false;x.drawImage(im,cx-w/2,by-h*anchorY,w,h);x.restore()}
const EXSEQ=['met/imp0','met/imp1','met/ex2','met/ex3','met/ex4','met/ex5','met/ex6','met/ex7','met/ex0','met/ex1','met/ex8'];
setTimeout(()=>{['lotus',...EXSEQ,'met/sp0','met/cr4','fire/ring','fire/f1','fire/f2','fire/f3','fire/f6',...[1,2,3,4,5].map(n=>'met/fall'+n)].forEach(k=>MIMG(k))},300);
function drgFx(x,cv){if(!D||!D.drg)return;const g=D.drg,now=performance.now(),e=now-g.at,DUR=DRG_IMP+60+42*LOTUS_F+1500;if(e>DUR){D.drg=null;return}
 if(!g.sh){g.sh=1;for(const p of (D.pops||[]))if(p.at<=now&&now-p.at<400&&p.c!=='skill')p.at=g.at+DRG_IMP}
 {const cu=D.units.find(z=>z.id===g.uid);if(cu&&CIRC[cu.m&&cu.m.uq]){circOnly(x,cu,e,DUR);const M2=x.getTransform();x.save();x.setTransform(M2);hitGif(x,cu,g,e,DUR,e,32);x.restore();if(g.fla){const k=(performance.now()-g.fla)/380;if(k<1){x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=(1-k)*(1-k)*.55;x.fillStyle='#ff7a30';x.fillRect(0,0,x.canvas.width,x.canvas.height);x.restore()}}return}}
 const M=x.getTransform(),W=cv.width,H=cv.height,fade=e<250?e/250:e>DUR-500?(DUR-e)/500:1,T=32;
 if(!g.st){const iv=M.inverse(),p=iv.transformPoint(new DOMPoint(W*.8,H*.1));g.st={x:p.x,y:p.y}}
 x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=fade*.78;x.fillStyle='#0c0404';x.fillRect(0,0,W,H);x.restore();
 x.save();x.setTransform(M);pyreDraw(x,T);
 const tx=g.tx*T+16,ty=g.ty*T+26;
 // 1) 조준: 대상 바닥에 불꽃 고리
 if(e<DRG_IMP+150){const k=Math.min(1,(e-150)/400),pul=1+.06*Math.sin(e/80);if(k>0)mDraw(x,'fire/ring',tx,ty+T*.55,T*3.4*k*pul,fade*(e>DRG_IMP?1-(e-DRG_IMP)/150:.85),1)}
 // 2) 착탄 후 바닥: 용암 크레이터 + 주변 불길
 if(e>=DRG_IMP+120){const k=Math.min(1,(e-DRG_IMP-120)/250);mDraw(x,'met/cr4',tx,ty+T*.7,T*4.2*(.8+.2*k),fade*k,1);
  const fl=['fire/f1','fire/f3','fire/f6','fire/f2'];for(let i=0;i<7;i++){const an=i/7*Math.PI*2+.4,r=T*(1.3+(i%3)*.45),fx=tx+Math.cos(an)*r,fy=ty+Math.sin(an)*r*.5,fr=fl[(Math.floor(now/120)+i)%fl.length];mDraw(x,fr,fx,fy+T*.3,T*(.9+(i%2)*.4)*k,fade*k,1)}}
 const u=D.units.find(z=>z.id===g.uid&&z.on);if(u){x.globalAlpha=fade;drawUnit(x,u,T);x.globalAlpha=1}
 // 3) 낙하: 화면 오른쪽 위에서 대상으로
 if(e>=400&&e<DRG_IMP){const k=(e-400)/(DRG_IMP-400),q=k*k,hx=g.st.x+(tx-g.st.x)*q,hy=g.st.y+(ty-T*.3-g.st.y)*q,fr='met/fall'+Math.min(5,1+Math.floor(k*5)),w=T*(3+3*k);
  const im=MIMG(fr);if(im.complete&&im.naturalWidth){const h=w*im.naturalHeight/im.naturalWidth;x.save();x.globalCompositeOperation='lighter';const gl=x.createRadialGradient(hx,hy,0,hx,hy,w*.8);gl.addColorStop(0,`rgba(255,150,50,${.35*fade})`);gl.addColorStop(1,'rgba(200,30,0,0)');x.fillStyle=gl;x.beginPath();x.arc(hx,hy,w*.8,0,7);x.fill();x.restore();
   // 운석 머리(그림 왼쪽 아래)가 경로 위에 오도록
   x.save();x.globalAlpha=fade;x.imageSmoothingEnabled=false;x.drawImage(im,hx-w*.32,hy-h*.78,w,h);x.restore()}}
 // 4) 착탄 섬광 → 불꽃 연꽃 (42프레임 시트)
 if(e>=DRG_IMP){const k=e-DRG_IMP;
  if(k<200)mDraw(x,k<100?'met/imp0':'met/imp1',tx,ty+T*.6,T*4,fade,1);
  if(k<260)mDraw(x,'met/sp0',tx,ty+T*.5,T*3.6,fade*(1-k/260),1);
  const n=Math.floor((k-60)/LOTUS_F);if(n>=0&&n<42){const im=MIMG('lotus');if(im.complete&&im.naturalWidth){const cw=220,ch=190,w=T*5.4,h=w*ch/cw,sx=(n%7)*cw,sy=Math.floor(n/7)*ch,dx=tx-w/2,dy=ty+T*.75-h;
   x.save();x.imageSmoothingEnabled=true;x.globalAlpha=fade;x.drawImage(im,sx,sy,cw,ch,dx,dy,w,h);
   if(n>3&&n<34){x.globalCompositeOperation='lighter';x.globalAlpha=fade*.28;x.drawImage(im,sx,sy,cw,ch,dx,dy,w,h)}x.restore()}}}
 // 5) 마무리: 붉은 꽃잎 폭발 (도야 전용 이펙트)
 {const t0=DRG_IMP+60+30*LOTUS_F,k=(e-t0)/1500;if(k>=0&&k<1){const im=GIMG('assets/fx/doya_bloom.png?v=1');if(im.complete&&im.naturalWidth){const gr=k<.25?1-Math.pow(1-k/.25,3):1,a=k<.12?k/.12:k>.7?1-(k-.7)/.3:1,w=T*6.2*(.55+.45*gr)*(1+.04*Math.sin(now/90)),h=w*im.naturalHeight/im.naturalWidth;
  x.save();x.imageSmoothingEnabled=true;x.globalAlpha=fade*a;x.drawImage(im,tx-w/2,ty+T*.9-h*.92+(k>.7?-(k-.7)*T*1.2:0),w,h);x.globalCompositeOperation='lighter';x.globalAlpha=fade*a*.12*(1+.5*Math.sin(now/70));x.drawImage(im,tx-w/2,ty+T*.9-h*.92,w,h);x.restore();if(k<.03)uShake(4)}}}
 x.restore();
 x.save();x.setTransform(1,0,0,1,0,0);if(e>=DRG_IMP&&e<DRG_IMP+200){x.globalAlpha=(1-(e-DRG_IMP)/200)*.28;x.fillStyle='#ffb060';x.fillRect(0,0,W,H)}
 if(e>200){const k=Math.min(1,(e-200)/300);x.globalAlpha=fade*k;x.textAlign='center';const s=Math.min(W,H)/700;x.font=`900 ${Math.round(40*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.lineWidth=7*s;x.strokeStyle='#3a0400';x.strokeText('홍련 운석',W/2,H*.14);const tg=x.createLinearGradient(0,H*.14-40*s,0,H*.14);tg.addColorStop(0,'#ffe0a0');tg.addColorStop(1,'#ff4a20');x.fillStyle=tg;x.fillText('홍련 운석',W/2,H*.14)}
 x.restore()}
/* ===== 도야 궁극기: 바닥에 깔리는 화염 마법진 ===== */
function pyreMake(u){const rnd=Math.random;return{ph:1,x:u.x,y:u.y,uid:u.id,at:performance.now(),t:1,R:3.4,glyph:Array.from({length:44},()=>({a:rnd(),k:Math.floor(rnd()*6),s:.7+rnd()*.5})),gl2:Array.from({length:30},()=>({a:rnd(),k:Math.floor(rnd()*6),s:.6+rnd()*.4})),fl:Array.from({length:26},()=>({a:rnd(),p:rnd(),s:.6+rnd()*.6}))}}
function pyreGlyph(x,k,s){x.beginPath();const w=4*s,h=6*s;switch(k){case 0:x.moveTo(-w/2,h/2);x.lineTo(0,-h/2);x.lineTo(w/2,h/2);break;case 1:x.moveTo(-w/2,-h/2);x.lineTo(-w/2,h/2);x.lineTo(w/2,0);break;case 2:x.moveTo(0,-h/2);x.lineTo(0,h/2);x.moveTo(-w/2,-h/4);x.lineTo(w/2,h/4);break;case 3:x.moveTo(-w/2,h/2);x.lineTo(-w/2,-h/2);x.lineTo(w/2,-h/2);x.lineTo(w/2,h/2);break;case 4:x.moveTo(-w/2,-h/2);x.lineTo(w/2,h/2);x.moveTo(w/2,-h/2);x.lineTo(-w/2,h/2);break;default:x.moveTo(-w/2,0);x.lineTo(0,-h/2);x.lineTo(w/2,0);x.lineTo(0,h/2);x.closePath()}x.stroke()}
// 도야 화염 마법진 (시트 16칸: 0~6 금빛 생성, 7~9 붉게 물듦, 10~11 불타는 유지, 12~13 별빛 폭발, 14 흩어짐)
function fireCircleSpr(x,T,c,e,now){const im=GIMG('assets/fx/fire_circle.png');if(!im.complete||!im.naturalWidth)return;const cx=c.x*T+16,cy=c.y*T+18,Dm=c.R*T*2,end=c.end||2300;
 let n,a=1;if(c.noBurst&&e>=end){if(e>end+500){D.pyre=null;return}n=10+Math.floor(now/140)%2;a=1-(e-end)/500}else if(e<700)n=Math.min(9,Math.floor(e/70));else if(e<end)n=10+Math.floor(now/140)%2;else if(e<end+150)n=12;else if(e<end+350)n=13;else if(e<end+650){n=14;a=1-(e-end-350)/300}else{D.pyre=null;return}
 x.save();x.translate(cx,cy);x.scale(1,.55);x.rotate(e/5000);x.globalAlpha=a;x.drawImage(im,n*256,0,256,256,-Dm/2,-Dm/2,Dm,Dm);x.globalCompositeOperation='lighter';x.globalAlpha=a*.35;x.drawImage(im,n*256,0,256,256,-Dm/2,-Dm/2,Dm,Dm);x.restore()}
function pyreDraw(x,T){if(!D||!D.pyre)return;const c=D.pyre,now=performance.now(),e=now-c.at,live=c.t>0;if(c.spr)return fireCircleSpr(x,T,c,e,now);
 const cx=c.x*T+16,cy=c.y*T+18,R=c.R*T,sq=.55,grow=Math.min(1,e/550),inten=c.dur?(e<c.dur?Math.min(1,e/500):Math.max(0,1-(e-c.dur)/500)):e<1300?Math.min(1,e/500):(live?.55+.1*Math.sin(now/240):Math.max(0,1-(e-1300)/600));if(inten<=0){if(!live)D.pyre=null;return}
 const rr=R*(.35+.65*(1-Math.pow(1-grow,3))),rot=now/2600;
 x.save();x.translate(cx,cy);x.scale(1,sq);x.globalCompositeOperation='source-over';
 // 바닥 붉은 빛
 const bg=x.createRadialGradient(0,0,rr*.1,0,0,rr*1.05);bg.addColorStop(0,`rgba(220,110,10,${.65*inten})`);bg.addColorStop(.7,`rgba(170,50,0,${.45*inten})`);bg.addColorStop(1,'rgba(160,20,0,0)');x.fillStyle=bg;x.beginPath();x.arc(0,0,rr*1.05,0,7);x.fill();
 x.shadowColor='#ff9a00';x.shadowBlur=12;x.lineCap='round';
 const ring=(r,w,a)=>{x.globalAlpha=a*inten;x.strokeStyle='#ffb43a';x.lineWidth=w;x.beginPath();x.arc(0,0,r,0,7);x.stroke()};
 ring(rr,3,1);ring(rr*.93,1.5,.9);ring(rr*.7,2,.9);ring(rr*.63,1.2,.8);ring(rr*.36,2.5,1);
 // 룬 고리 두 겹 (서로 반대로 회전)
 x.strokeStyle='#ffdc8a';x.lineWidth=1.4;
 for(const [arr,r,dir] of [[c.glyph,rr*.815,1],[c.gl2,rr*.5,-1]])for(const g of arr){const a=(g.a+rot*dir)*Math.PI*2;x.save();x.globalAlpha=inten*(.7+.3*Math.sin(now/200+g.a*20));x.rotate(a);x.translate(r,0);x.rotate(Math.PI/2);pyreGlyph(x,g.k,g.s*(rr/90));x.restore()}
 // 가운데 꽃 문양 (회전하는 타원 3개)
 x.globalAlpha=inten;x.strokeStyle='#ffe8a8';x.lineWidth=2.2;for(let i=0;i<3;i++){x.save();x.rotate(-rot*2+i*Math.PI/3);x.beginPath();x.ellipse(0,0,rr*.36,rr*.17,0,0,7);x.stroke();x.restore()}
 const cg=x.createRadialGradient(0,0,0,0,0,rr*.33);cg.addColorStop(0,`rgba(255,210,90,${.9*inten})`);cg.addColorStop(1,'rgba(240,110,0,0)');x.fillStyle=cg;x.beginPath();x.arc(0,0,rr*.33,0,7);x.fill();
 x.restore();
 // 테두리를 따라 피어오르는 불꽃
 x.save();x.globalCompositeOperation='lighter';for(const f of c.fl){const a=(f.a+rot*.6)*Math.PI*2,t=((now/900)*f.s+f.p)%1,px=cx+Math.cos(a)*rr,py=cy+Math.sin(a)*rr*sq-t*22*f.s;const g=x.createRadialGradient(px,py,0,px,py,7*f.s*(1-t*.5));g.addColorStop(0,`rgba(255,230,140,${(1-t)*inten})`);g.addColorStop(.5,`rgba(255,110,30,${.7*(1-t)*inten})`);g.addColorStop(1,'rgba(200,30,0,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,7*f.s,0,7);x.fill()}
 // 폭발 순간: 기둥처럼 솟는 불길
 if(!c.dur&&e>550&&e<1300){const k=(e-550)/750,h=T*4*(1-k*.3);const pg=x.createLinearGradient(0,cy-h,0,cy);pg.addColorStop(0,'rgba(255,120,30,0)');pg.addColorStop(.6,`rgba(255,150,50,${.45*(1-k)})`);pg.addColorStop(1,`rgba(255,240,180,${.8*(1-k)})`);x.fillStyle=pg;x.beginPath();x.ellipse(cx,cy-h/2,rr*.55*(1-k*.4),h/2,0,0,7);x.fill()}
 x.restore();
 if(e>(c.dur||1300)&&!live&&inten<=0)D.pyre=null}
// 마법진에서 솟아오르는 불새 (유닛 위에 그림)
function pyreTop(x,T){const p=D&&D.phx;if(!p)return;const now=performance.now(),e=now-p.at;if(e<450)return;
 const o=D.units.find(u=>u.id===p.uid&&u.on);const [ox,oy]=o?vpos(o):[p.x,p.y];
 const lv=p.leave?Math.min(1,(now-p.leave)/800):0;if(lv>=1){D.phx=null;return}
 const k=Math.min(1,(e-450)/650),ease=1-Math.pow(1-k,3),mv=Math.min(1,Math.max(0,(e-1300)/600)); // 마법진 → 도야 곁으로
 const bx=(p.x+(ox-p.x)*mv)*T+16,by0=(p.y+(oy-p.y)*mv)*T+18,hit_=p.hitAt&&now-p.hitAt<500?1-(now-p.hitAt)/500:0;
 const size=T*(1.4+(e<1300?3.2*ease:3.2-1.0*mv))*(1+hit_*.25)*(1+lv*.2),y=by0+T*.6-T*1.2*ease+T*.65*mv-T*.12*Math.sin(now/300)-lv*T*5,a=Math.min(1,(e-450)/200)*(1-lv);
 const im=GIMG(Math.floor(now/(hit_?90:170))%2?'assets/fx/phoenix2.png':'assets/fx/phoenix1.png');if(!im.complete||!im.naturalWidth)return;
 x.save();x.globalCompositeOperation='lighter';
 const gl=x.createRadialGradient(bx,y-size*.35,0,bx,y-size*.35,size*.75);gl.addColorStop(0,`rgba(255,170,60,${(.4+hit_*.4)*a})`);gl.addColorStop(1,'rgba(255,60,0,0)');x.fillStyle=gl;x.beginPath();x.arc(bx,y-size*.35,size*.75,0,7);x.fill();
 // 공격하는 턴: 주변 3칸 불꽃 파동 + 맞은 적 위 불기둥
 if(hit_){const r=T*3.5*(1-hit_*.7);x.globalAlpha=hit_;x.strokeStyle='#ff8a3a';x.lineWidth=4;x.beginPath();x.ellipse(ox*T+16,oy*T+20,r,r*.55,0,0,7);x.stroke();
  for(const [tx,ty] of (p.tg||[])){const g=x.createRadialGradient(tx*T+16,ty*T+10,0,tx*T+16,ty*T+10,T*.9);g.addColorStop(0,`rgba(255,230,140,${hit_})`);g.addColorStop(1,'rgba(255,80,0,0)');x.fillStyle=g;x.beginPath();x.arc(tx*T+16,ty*T+10,T*.9,0,7);x.fill()}}
 x.globalCompositeOperation='source-over';x.globalAlpha=a;x.imageSmoothingEnabled=true;x.drawImage(im,bx-size/2,y-size,size,size);x.globalCompositeOperation='lighter';x.globalAlpha=a*.35;x.drawImage(im,bx-size/2,y-size,size,size);
 for(let i=0;i<14;i++){const t=((now/600)+i/14)%1,px=bx+Math.sin(i*2.3+now/200)*size*.25*(1-t),py=y-size*.2+t*T*2;x.globalAlpha=a*(1-t)*.8;x.fillStyle=i%3?'#ffb040':'#fff0a0';x.fillRect(px,py,2.5,2.5)}
 x.restore()}
function pyreTurn(){if(!D)return;if(D.pyre&&D.pyre.t>0){D.pyre.t--;if(D.pyre.t<=0)D.pyre.at=performance.now()-1300}
 const p=D.phx;if(!p||p.leave)return;const o=D.units.find(u=>u.id===p.uid&&u.on&&u.hp>0);if(!o){p.leave=performance.now();return}
 const hs=onMap('e').filter(e=>e.hp>0&&cheb(e,o)<=3);if(hs.length){const a0=o.atk;withB(o,9,0,2,()=>{log(`불새가 날개를 휘둘러요! (${p.t-1}턴 남음)`);hs.forEach(e=>{hit(o,e,.9);if(e.hp>0)e.st.burn={t:3,d:Math.round(a0*.5)}})});p.hitAt=performance.now();p.tg=hs.map(e=>[e.x,e.y]);try{SFX.play('pyre')}catch(e){}}
 p.t--;if(p.t<=0){p.leave=performance.now();dlog('불새가 하늘로 날아올랐어요')}}
// 한 장짜리 몬스터: 이동 중엔 통통 뛰는 걸음 + 착지할 때 찌그러짐, 서 있을 땐 숨쉬기
function enHop(u,now){const e=u.ax!=null?(now-(u.at||0))/STEP:2;if(e>=0&&e<1){const s=Math.sin(e*Math.PI);return{y:s*5,sx:1-s*.06+(e>.85?.08:0),sy:1+s*.08-(e>.85?.1:0)}}const b=Math.sin(now/420+(u.id||0));return{y:0,sx:1+b*.015,sy:1-b*.02}}
/* ===== 몬스터 걷기 시트 ===== */
for(const [t,f] of [['orc','orc'],['dmage','dmage'],['boss','boss']])Object.assign(EN[t],{ws:'assets/m/'+f+'_w.png',wf:t==='boss'?{d:[0],u:[0],l:[0]}:{d:[0,1],u:[0,1],l:[0,1]},src:'assets/m/'+(t==='orc'?'orc0':t==='dmage'?'dm0':'gd0')+'.png'});
EN.abyss={...EN.boss,n:'심연의 수호자',ws:'assets/m/abyss_w.png?v=500',wf:{d:[0,1],u:[0,1],l:[0,1]},src:'assets/m/ab0.png',hp:470,atk:23};
const ENWS={"slime":{"d":[0,1,2,3,4,5,6],"u":[1,2,3,4,5,6],"l":[1,2,3,4,5,6]},"goblin":{"d":[0,1],"u":[3,4],"l":[2,0]},"skel":{"d":[0,1],"u":[4,5],"l":[2,3,4,5]},"bat":{"d":[0,1],"u":[2,3],"l":[4,5,6,5]}};
for(const [t,wf] of Object.entries(ENWS))if(EN[t])Object.assign(EN[t],{ws:'assets/m/'+t+'_w.png',wf,src:'assets/m/'+t+'_face.png'});
/* ===== 세계수 (드루이드 궁극기) ===== */
function treeTurn(){if(!D)return;pyreTurn();if(!D)return;bossTick();if(!D)return;for(const a of onMap('a'))if(a.st.shield&&--a.st.shield.t<=0){delete a.st.shield;dlog(`${a.name}의 보호막이 사라졌어요`)}if(D.harp&&--D.harp.t<=0){D.harp=null;dlog('빛의 세계수가 별빛으로 흩어졌어요')}if(!D.trees||!D.trees.length)return;
 for(const z of D.trees){const o=D.units.find(u=>u.id===z.o)||onMap('a')[0];if(!o)continue;
  const hs=onMap('a').filter(a=>a.hp>0&&a.hp<a.maxhp&&cheb(a,z)<=2);
  if(hs.length)withB(o,4,4,2,()=>{log(`세계수의 축복 (${z.t}턴 남음)`);hs.forEach(a=>heal(a,z.v))});
  z.t--}
 D.trees=D.trees.filter(z=>z.t>0)}
function treeDraw(x,z,T){const im=GIMG('assets/f/tree1.png'),n=performance.now(),grow=Math.min(1,(n-z.at)/450),cx=z.x*T+16,by=z.y*T+T-2;
 x.save();x.globalAlpha=.18+.06*Math.sin(n/300);x.fillStyle='#7dea8a';x.beginPath();x.ellipse(cx,by-6,T*2.5,T*1.6,0,0,7);x.fill();
 x.globalAlpha=.55;x.strokeStyle='#b8ff9a';x.lineWidth=1.5;x.setLineDash([4,4]);x.lineDashOffset=-n/60;x.beginPath();x.ellipse(cx,by-6,T*2.5,T*1.6,0,0,7);x.stroke();x.setLineDash([]);
 x.globalAlpha=1;if(im.complete&&im.naturalWidth){const w=78*grow,h=w*im.naturalHeight/im.naturalWidth,sw=1+.02*Math.sin(n/500);x.imageSmoothingEnabled=true;x.shadowColor='#a8ff80';x.shadowBlur=14;x.drawImage(im,cx-w*sw/2,by-h,w*sw,h);x.shadowBlur=0}
 for(let i=0;i<4;i++){const p=((n/1400+i/4)%1),a=i*1.7+n/900;x.globalAlpha=1-p;x.fillStyle='#d8ffb0';x.fillRect(cx+Math.cos(a)*T*1.6*(.4+p*.6),by-10-p*48,3,3)}
 x.restore()}
/* ===== 궁극기 게이지 ===== */
const ULT_BOOST=1.6,ULT_DESIGNED=new Set(['crystalw','yinyang','rosebarr','chainx','icefort','pompom','ishtar','samdo','hwaryeon','kafheal','pyre','grove','juggle','starharp','genesis','vow','genesis2','starharp2','vow2']); // 원래 쿨타임 스킬이던 기술은 궁극기 위력 보정
const ultOf=m=>{if(m&&m.uq==='doya')return'pyre';if(m&&m.uq==='mudi')return m.job==='stargaze'?'starharp2':'starharp';const a=skillsOf(m);return a[a.length-1]};
const gMul=m=>1+(skLv(m)>=3?.15:0)+(skLv(m)>=5&&!['atk','heal'].includes(SK[ultOf(m)].k)?.25:0);
function gGain(u,n){if(!u||u.side!=='a'||!u.m)return;const b=u.gauge||0;u.gauge=Math.min(100,b+n*gMul(u.m));if(b<100&&u.gauge>=100){tut('ult');dpop(u.id,'궁극기 준비!','skill');SFX.play('buff')}}
function ultTurn(){if(!D)return;treeTurn();const fight=onMap('e').some(e=>e.aware&&onMap('a').some(a=>cheb(a,e)<=6));if(!fight)return;
 for(const a of onMap('a'))gGain(a,8);
 // 힐러 계열은 전투 중 매 턴 가장 다친 동료를 조금씩 치유 (치유 오라)
 for(const h of onMap('a').filter(a=>a.m&&a.m.base==='hea'&&a.hp>0)){const t=onMap('a').filter(a=>cheb(a,h)<=4&&a.hp<a.maxhp).sort((p,q)=>p.hp/p.maxhp-q.hp/q.maxhp)[0];if(t&&t.hp/t.maxhp<.85)withB(h,4,4,2,()=>{log(`${h.name}의 치유 오라 → ${t.name}`);heal(t,h.atk*.5)})}
 hud()}
function ultBar(L){if(!D)return'';const P=[L,...(D.party||[]).filter(u=>u!==L&&u.on&&u.hp>0)];
 return P.map((u,i)=>{const k=u.skills[0];if(!k)return'';const g=Math.floor(u.gauge||0),full=g>=100,pe=full?(u===L?plan(u,k).err:planAuto(u,k).p.err):'',sl=skLv(u.m,k);
  return`<button data-act="ult" data-v="${u.id}" class="ultb ${full?(pe?'na':'rdy'):''}" style="--g:${g}%" title="${esc(u.name)}의 궁극기 · ${esc(SK[k].n)}: ${esc(SK[k].d)} · Lv.${sl}${full?(pe?' — 지금은 쓸 수 없어요: '+esc(pe):' — 준비 완료!'):` — 게이지 ${g}%`}"><img class="px" src="${mercSpr(u.m).url}" alt="">${II('sk_'+k,'sk')}<span><b>${i+1}</b> ${SK[k].n}${sl>1?`<sup>${sl}</sup>`:''}<i>${full?'준비!':g+'%'}</i></span></button>`}).join('')}
function ultUse(uid){if(!D||!D.lead||D.dlgLock||$('#dlg'))return;const u=onMap('a').find(z=>z.id===uid);if(!u)return;if((u.gauge||0)<100){dlog(`${u.name}의 궁극기 게이지가 ${Math.floor(u.gauge||0)}%예요 · 때리거나 맞으면 차요`,'bad');return hud()}
 const cq=u.m&&CUTL[u.m.uq];if(cq&&!D.busy&&$('#modal').hidden){const k=u.skills[0],pe=u===D.lead?plan(u,k).err:(u.skipT||u.st.freeze||u.st.sleep)?'x':planAuto(u,k).p.err;
  if(!pe){D.busy=true;D.cut=Object.assign({who:u.m.uq,n:SK[k].n,at:performance.now(),uid:u.id},cq);document.body.classList.add('ulting');try{SFX.play('lvup')}catch(e){}
   const go=()=>{if(!D)return;D.busy=false;D.cut=null;setTimeout(()=>{if(!D||!D.ufx)document.body.classList.remove('ulting')},3200);if(u===D.lead)pSkill(0);else pAllySkill(uid,0)};setTimeout(go,UCUT);return}}
 if(u===D.lead)return pSkill(0);pAllySkill(uid,0)}
function ultKey(i){if(!D||!D.lead)return;const P=[D.lead,...(D.party||[]).filter(u=>u!==D.lead&&u.on&&u.hp>0)];if(P[i])ultUse(P[i].id)}
ACT.ult=v=>ultUse(v);
document.addEventListener('mouseover',e=>{const b=e.target.closest&&e.target.closest('[data-act="ult"]');if(!b||SCREEN!=='dungeon'||!D)return;const u=onMap('a').find(z=>z.id===b.dataset.v);if(!u||(u.gauge||0)<100)return;const k=u.skills[0],r=u===D.lead?{p:plan(u,k),face:u.face}:planAuto(u,k),s=SK[k],f0=u.face;u.face=r.face;
 D.pv={i:-1,k,from:'mouse',at:performance.now(),err:r.p.err,tiles:r.p.err?[]:skTiles(u,k,r.p),col:s.k==='heal'?'125,234,138':s.k==='buff'?'255,216,106':'255,140,80'};u.face=f0;draw();pvBar()});
document.addEventListener('mouseout',e=>{const b=e.target.closest&&e.target.closest('[data-act="ult"]');if(b)clearPv()});
/* ===== 일반 몬스터 예고 공격 ===== */
const TELE={bunA:'charge',goblin:'charge',orc:'charge',bunC:'slam',skel:'slam',slime:'slam',bunS:'thrust',dmage:'orb'};
const TELEN={charge:'돌진',slam:'내려찍기',thrust:'찌르기',orb:'어둠 구체'};
function lineTiles(u,dx,dy,n){const t=[];let x=u.x,y=u.y;for(let i=0;i<n;i++){x+=dx;y+=dy;if(!dWalk(x,y))break;const o=occAt(x,y);if(o&&o.side==='e')break;t.push([x,y])}return t}
function foeTele(u,t){
 if(u.tele){const T_=u.tele;u.tele=null;u.tcd=3+R(0,1);const inT=a=>T_.t.some(([x,y])=>x===a.x&&y===a.y),mult={charge:1.3,slam:1.35,thrust:1.5,orb:1.3}[T_.k];let n=0;
  withB(u,6,0,2,()=>{log(`${u.name}의 ${TELEN[T_.k]}!`);for(const a of onMap('a'))if(a.hp>0&&inT(a)){hit(u,a,mult);n++}});if(!D)return true;
  if(T_.k==='charge'){let end=null;for(const [x,y] of T_.t){const o=occAt(x,y);if(o&&o!==u)break;end=[x,y]}if(end)stepUnit(u,end[0],end[1])}
  else lunge(u,u.face);
  dflash(T_.t,T_.k==='orb'?'#c060ff':'#ff6a3a');SFX.play(T_.k==='orb'?'boom':'slash');if(!n)dlog(`${u.name}의 ${TELEN[T_.k]}을(를) 피했어요!`,'ok');return true}
 if(u.tcd>0){u.tcd--;return false}
 const k=TELE[u.type];if(!k||!u.aware||Math.random()>.55)return false;
 const ax=t.x-u.x,ay=t.y-u.y,al=ax===0||ay===0,d=man(u,t);let tl=null,dir=null;
 if(k==='charge'&&al&&d>=2&&d<=4){dir=[Math.sign(ax),Math.sign(ay)];tl=lineTiles(u,dir[0],dir[1],4)}
 else if(k==='thrust'&&al&&d<=2){dir=[Math.sign(ax),Math.sign(ay)];tl=lineTiles(u,dir[0],dir[1],2)}
 else if(k==='slam'&&cheb(u,t)<=1){tl=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if((a||b)&&dWalk(u.x+a,u.y+b))tl.push([u.x+a,u.y+b])}
 else if(k==='orb'&&d<=4){tl=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(dWalk(t.x+a,t.y+b))tl.push([t.x+a,t.y+b])}
 if(!tl||!tl.length)return false;
 if(dir){const fi=D4.findIndex(o=>o[0]===dir[0]&&o[1]===dir[1]);if(fi>=0)u.face=fi}
 u.tele={k,t:tl,at:performance.now()};dpop(u.id,'!','crit');SFX.play('warn');tut('tele');
 dlog(`${u.name}이(가) ${TELEN[k]}을(를) 준비해요! 붉은 칸에서 벗어나세요`,'bad');return true}
function teleDraw(x,T,now){for(const u of D.units){if(!u.on||!u.tele||u.hp<=0)continue;const k=u.tele.k,a=.22+.16*Math.sin(now/110);
 x.fillStyle=k==='orb'?`rgba(170,70,255,${a})`:`rgba(255,70,30,${a})`;for(const [X,Y] of u.tele.t){if(!D.seen.has(X+','+Y))continue;x.fillRect(X*T+2,Y*T+2,T-4,T-4)}
 x.strokeStyle=k==='orb'?'rgba(210,140,255,.7)':'rgba(255,150,90,.7)';x.lineWidth=1.5;for(const [X,Y] of u.tele.t){if(!D.seen.has(X+','+Y))continue;x.strokeRect(X*T+2.5,Y*T+2.5,T-5,T-5)}
 const [vx,vy]=vpos(u),b=Math.abs(Math.sin(now/150))*3;x.font='bold 15px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';x.lineWidth=3;x.strokeStyle='#000';x.strokeText('!',vx*T+16,vy*T-6-b);x.fillStyle='#ff5a3a';x.fillText('!',vx*T+16,vy*T-6-b)}}

// 동료는 예고 공격 칸에 서 있으면 피한다
function inTele(x,y){return D.units.some(e=>e.on&&e.hp>0&&e.tele&&e.tele.t.some(([a,b])=>a===x&&b===y))||(D.warn&&D.warn.t.some(([a,b])=>a===x&&b===y))}
function teleDodge(u){if(!inTele(u.x,u.y))return false;const L=D.lead,seen=new Set([u.x+','+u.y]);let q=[[u.x,u.y,null]],found=null;
 for(let d=0;d<5&&q.length&&!found;d++){const nq=[];for(const [x,y,f] of q)for(const [dx,dy] of D4){const X=x+dx,Y=y+dy,k=X+','+Y;if(seen.has(k)||!dWalk(X,Y)||occAt(X,Y))continue;seen.add(k);const first=f||[X,Y];if(!inTele(X,Y)){if(!found||Math.abs(X-L.x)+Math.abs(Y-L.y)<found.s)found={p:first,s:Math.abs(X-L.x)+Math.abs(Y-L.y)};}else nq.push([X,Y,first])}q=nq}
 if(!found)return false;stepUnit(u,found.p[0],found.p[1]);if(Math.random()<.5)dpop(u.id,'회피!','skill');return true}
function safeStep(u,s){if(!s||!inTele(s[0],s[1]))return s;const alt=D4.map(([dx,dy])=>[u.x+dx,u.y+dy]).filter(([x,y])=>dWalk(x,y)&&!occAt(x,y)&&!inTele(x,y));const L=D.lead;alt.sort((a,b)=>(Math.abs(a[0]-L.x)+Math.abs(a[1]-L.y))-(Math.abs(b[0]-L.x)+Math.abs(b[1]-L.y)));return alt[0]||null}
/* ===== 층 갈림길 ===== */
const PATHS={
 normal:{n:'평범한 길',ic:'🚪',d:'특별한 일 없이 내려가요'},
 danger:{n:'험한 길',ic:'⚔',d:'적 체력·공격 +20% · 무리 +1 / 골드·경험치 +50% · 열쇠 2배',fhp:1.2,fatk:1.2,grp:1,gold:1.5,xp:1.5,key:2},
 treasure:{n:'보물의 길',ic:'🗝',d:'보물상자 +2 · 대신 정예 몬스터 2배',chest:2,elite:2},
 herb:{n:'풀숲 길',ic:'🌿',d:'채집·탐험 이벤트 +3 · 적 무리 -1 / 경험치 -10%',ev:3,grp:-1,xp:.9},
 dark:{n:'어두운 길',ic:'🌑',d:'시야가 좁아져요 / 경험치 +30% · 보물상자 +1',vis:18,xp:1.3,chest:1},
 spring:{n:'샘이 있는 길',ic:'⛲',d:'내려가기 전에 파티 체력 35% 회복 / 대신 보물상자 없음',chest:-9,heal:.35},
 altar:{n:'피의 제단',ic:'🩸',d:'파티 체력 20%를 바치고 이번 탐험 동안 공격력 +15% (중복 가능)',altar:1}};
function pathMod(){return D&&D.pmod?PATHS[D.pmod]:null}
function mergeMod(m){const p=pathMod();if(!p)return m;const o={...m};for(const k of ['gold','xp','fatk','fhp','key','elite'])if(p[k])o[k]=(m[k]||1)*p[k];for(const k of ['chest','ev','grp'])if(p[k])o[k]=(m[k]||0)+p[k];if(p.vis)o.vis=Math.min(m.vis||42,p.vis);return o}
/* 마지막 층: 완주 처리 중에 포탈을 밟아도 없는 층으로 넘어가지 않게 */
const lastFl=()=>!!D&&(D.mart?D.floor>=MLF():D.novice?D.floor>=3:!!D.raid);
/* 포탈을 밟은 그 층에서 한 번만: 방향키가 겹쳐 두 번 예약돼도 층을 건너뛰지 않게 */
function pathSoon(){const W=D,f=D.floor;setTimeout(()=>{if(D===W&&D.floor===f)pathChoice()},160)}
function pathChoice(){if(!D||SCREEN!=='dungeon'||lastFl())return;return ACT.path('normal');const boss=(D.floor+1)%5===0;let opts;
 if(boss)opts=['normal','spring','altar'];else{const pool=shuffle(['danger','treasure','herb','dark','spring','altar']);opts=['normal',...pool.slice(0,2)]}
 SFX.play('event');tut('path');
 modal(`<div class="mhead"><h2>갈림길 · 지하 ${D.floor+1}층으로</h2></div><p class="dim">${boss?'아래층에서 수호자가 기다리고 있어요. 결전을 준비하세요.':'계단 아래로 길이 갈라져 있어요. 고른 길의 효과는 다음 층에만 적용돼요.'}</p><div class="cards">${opts.map(k=>{const p=PATHS[k];return`<div class="mc"><b>${p.ic} ${p.n}</b><small>${p.d}</small><button class="${k==='normal'?'':'pri'}" data-act="path" data-v="${k}">이 길로</button></div>`}).join('')}</div><div class="row"><button data-act="pathno">아직 내려가지 않기</button></div>`)}
ACT.path=k=>{if(!D||!PATHS[k]||lastFl())return;closeModal();const p=PATHS[k];
 if(p.heal)for(const a of D.party)if(a.hp>0)a.hp=Math.min(a.maxhp,a.hp+Math.round(a.maxhp*p.heal));
 if(p.altar){for(const a of D.party)if(a.hp>0){a.hp=Math.max(1,a.hp-Math.round(a.maxhp*.2));a.atk=Math.round(a.atk*1.15)}D.altar=(D.altar||0)+1}
 dSync();D.pmod=k;D.floor++;D.tq=null;SFX.play('stairs');D.party.forEach(u=>u.cd={});genFloor();
 {const fn=DT()&&DT().fl?DT().fl(D.floor).replace(/ \/ \d+층$/,'층'):D.floor+'층';dlog(D.mart?`${DT()?DT().n:'마트'} ${fn}에 올라왔어요`:`지하 ${D.floor}층에 도착했어요`,'gold');toast(D.mart?`${DT()?DT().n:'마트'} ${fn}`:`지하 ${D.floor}층`)};hud();draw()};
ACT.pathno=()=>{closeModal();dlog('계단 앞에서 잠시 숨을 골라요. 다시 계단에 올라서면 길을 고를 수 있어요.')};
/* ===== 볼륨 · 칭호 · 첫 경험 안내 ===== */
function sfxV(){return S&&S.opt&&S.opt.sfxv!=null?S.opt.sfxv:1}
document.addEventListener('input',e=>{const r=e.target.closest&&e.target.closest('[data-vol]');if(!r)return;S.opt[r.dataset.vol]=r.value/100;save();if(r.dataset.vol==='sfxv')SFX.play('coin')});
ACT.settitle=v=>{S.title=S.title===v?null:v;save();P.ginfo();render();toast(S.title?`대표 칭호 「${S.title}」`:'대표 칭호를 뗐어요')};
const TUT={
 ult:['궁극기 준비!','게이지가 꽉 찼어요. 아래 초상화 버튼(또는 숫자키 1~4)을 누르면 그 용병이 궁극기를 써요. 동료 궁극기는 리더 턴을 쓰지 않아요.'],
 gauge:['궁극기 게이지','용병은 때리거나 맞을 때, 전투 중엔 매 턴 게이지가 차요. 100%가 되면 궁극기를 쓸 수 있어요.'],
 boss:['수호자 전투','위쪽 큰 체력바 아래 노란 줄이 그로기 게이지예요. 다 깎으면 2턴 동안 쓰러져 받는 피해가 1.5배! 궁극기를 그때 쏟아부으세요.'],
 warn:['보스의 대기술','붉은 칸은 공격이 떨어지는 곳이에요. 노란 배지는 끊을 수 있고(보스를 3번 때리거나 궁극기 한 방), 빨간 배지는 피해야 해요.'],
 tele:['몬스터의 예고 공격','머리 위에 ! 가 뜬 몬스터는 다음 차례에 붉은 칸을 공격해요. 칸 밖으로 피하면 피해를 받지 않아요. 궁극기로 맞히면 공격을 끊을 수 있어요.'],
 path:['갈림길','계단에서 다음 층으로 갈 길을 골라요. 위험한 길일수록 보상이 커요.'],
 groggy:['그로기!','지금이 기회예요. 모아둔 궁극기를 전부 쓰세요.'],
 curse:['저주 표식','표식이 붙은 동료 주변 1칸이 곧 폭발해요. 다른 동료들은 그 동료에게서 떨어지세요.'],
 guard:['방어 태세','방패를 든 쪽(정면) 공격은 거의 막혀요. 옆이나 뒤로 돌아가서 때리세요.'],
 chest:['보물상자','열쇠가 있으면 열 수 있어요. 도적 중엔 자물쇠따기 특성을 가진 용병도 있어요.'],
 awaken:['각성 가능!','전설 용병이 Lv.25에 도달했어요. 숙소(여관)에서 각성하면 궁극기가 진화해요. (1000골드 · 수호자의 증표 1)'],
 adv:['전직 가능!','Lv.10 이상 용병은 숙소(여관)에서 전직할 수 있어요. 전직하면 궁극기가 바뀌고 능력치가 크게 올라요.']};
let TUTQ=[];
function tut(id){if(!S)return;S.tips=S.tips||[];if(S.tips.includes(id)||!TUT[id])return;S.tips.push(id);save();TUTQ.push(id);if(TUTQ.length===1)tutShow()}
function tutShow(){const id=TUTQ[0];if(!id)return;let el=document.querySelector('.tutor');if(el)el.remove();el=document.createElement('div');el.className='tutor';el.innerHTML=`<span style="font-size:20px">💡</span><span><b>${TUT[id][0]}</b><small>${TUT[id][1]}</small></span><button>알겠어요</button>`;document.body.appendChild(el);
 const next=()=>{el.remove();TUTQ.shift();if(TUTQ.length)setTimeout(tutShow,250)};el.querySelector('button').onclick=next;setTimeout(()=>{if(el.isConnected)next()},9000)}
ACT.raid=()=>raidModal();ACT.novice=()=>startNovice();ACT.mart=()=>startMart();ACT.cafe=()=>startCafe();ACT.book=()=>startBook();ACT.ice=()=>startIce();ACT.fox=()=>startFox();ACT.castle=()=>startCastle();
/* ===== 테스트 모드 (주소 뒤에 ?test) ===== */
const TESTMODE=/[?&]test/.test(location.search);
function testPanel(){const D3=[1,2,3],C5=[1,2,3,4,5],b=(a,v,t)=>`<button data-act="${a}" data-v="${v}">${t}</button>`;
 modal(`<div class="mhead"><h2>🧪 테스트 메뉴</h2><button data-act="close">닫기</button></div>
 <div class="mc"><b>자원</b><div class="row">${b('tst','gold','골드 +10만')}${b('tst','mats','재료·광석·감자 듬뿍')}${b('tst','lv','파티 Lv30')}${b('tst','all3','3성 전원 획득')}${b('tst','gear','방어구·무기 샘플')}${b('tst','pets','펫 전부 획득')}${b('tst','allc','캐릭터 모두 얻기')}${b('tst','allg','장비 모두 얻기')}${b('tst','trs','초월석 +5씩')}</div></div>
 <div class="mc"><b>전투</b><div class="row">${b('tst','god',window.TESTGOD?'무적 끄기':'무적 켜기')}${b('tst','kill','현재 층 적 전부 처치')}${b('tst','stairs','계단 앞으로 이동')}</div></div>
 <div class="mc"><b>디저트카페 바로가기</b><div class="row">${[1,2,3,4,5,6].map(f=>b('tstgo','cafe|'+f,f+'층'+(f===6?' (보스)':''))).join('')}</div></div>
 <div class="mc"><b>책속세계 바로가기</b><div class="row">${[1,2,3,4,5,6].map(f=>b('tstgo','book|'+f,f+'층'+(f===6?' (보스)':''))).join('')}</div></div>
 <div class="mc"><b>궁성마녀의 성 바로가기</b><div class="row">${[1,2,3,4,5,6].map(f=>b('tstgo','castle|'+f,f+'층'+(f===3?' (조커)':f===6?' (보스)':''))).join('')}</div></div>
 <div class="mc"><b>마트 바로가기</b><div class="row">${D3.map(f=>b('tstgo','mart|'+f,f+'층'+(f===3?' (보스)':''))).join('')}</div></div>
 <div class="mc"><b>마을 장소 바로가기</b><div class="row">${Object.keys(T2P).map(k=>b('tstpan',k,T2P[k].n||k)).join('')}</div></div>`,'wide')}
ACT.tstp=()=>testPanel();
ACT.tst=v=>{
 if(v==='gold')S.gold+=100000;
 if(v==='mats'){for(const k of Object.keys(S.res||{}))S.res[k]=(S.res[k]||0)+50;S.res.iore=(S.res.iore||0)+50;S.ore=(S.ore||0)+50;S.food.p+=50;S.food.s+=30;S.pots.heal+=10;S.keys=(S.keys||0)+5}
 if(v==='lv')S.roster.forEach(m=>{m.lv=Math.max(m.lv,30);m.hp=stats(m).hp});
 if(v==='all3'){for(const [k,u] of Object.entries(UNIQ)){if(u.gr!=='R'||u.drop||S.roster.some(m=>m.uq===k))continue;const m=mk(u.base,1);Object.assign(m,{name:u.name,job:u.job,uq:k,qk:(UQQK[k]||[]).slice(),gr:'R'});m.hp=stats(m).hp;S.roster.push(m)}}
 if(v==='gear'){for(const id of ['helm','heavy','light','robe','glove','boots','cape'])for(const r of [0,2,4]){const it=rollItem(RECIPE.find(x=>x.id===id),5);it.rar=r;S.items.push(it)}for(let i=0;i<4;i++)S.items.push(mkWpn2())}
 if(v==='allc'){for(const [k,u] of Object.entries(UNIQ)){if(u.starter||S.roster.some(m=>m.uq===k))continue;const m=mk(u.base,Math.max(1,u.lv||1));Object.assign(m,{name:u.name,job:u.job,uq:k,qk:(UQQK[k]||[]).slice(),gr:u.gr||'L'});m.hp=stats(m).hp;S.roster.push(m)}}
 if(v==='allg'){const T=RAR.length-1;for(const rc of RECIPE){const it=rollItem(rc,10),f=RAR[T].m/RAR[it.rar].m;for(const k of ['atk','def','hp','spd'])if(it[k])it[k]=Math.round(it[k]*f);it.rar=T;S.items.push(it)}}
 if(v==='trs'){S.trs=S.trs||{};for(const m of S.roster)if(trOK(m))S.trs[m.uq]=(S.trs[m.uq]||0)+5}
 if(v==='god')window.TESTGOD=!window.TESTGOD;
 if(v==='pets'){S.pets=Object.keys(PETS);S.petOn=S.petOn||'poodle'}
 if(D&&v==='kill'){D.units.filter(u=>u.side==='e'&&!u.boss).forEach(u=>{u.hp=0;u.on=false});D.units=D.units.filter(u=>u.side!=='e'||u.boss);if(SCREEN==='dungeon'){hud();draw()}}
 if(D&&v==='stairs'){const fr=freeNear(D.sx,D.sy+1,3)||freeNear(D.sx,D.sy,4);if(fr){place(D.lead,...fr);syncLead(false);hud();draw()}}
 save();closeModal();if(SCREEN!=='dungeon')render();toast('테스트: 적용했어요')};
ACT.tstgo=v=>{const [k,f]=v.split('|');window.TESTGOD=true;S.phase='morning';closeModal();({cafe:startCafe,book:startBook,castle:startCastle,fox:startFox,ice:startIce,mushw:startMushw,school:()=>startSchool()}[k]||startMart)();if(D&&+f>1){D.floor=+f;genFloor();hud();draw()}toast(`테스트: ${({cafe:'디저트카페',book:'책속세계',castle:'궁성마녀의 성'})[k]||'마트'} ${f}층 · 무적 켜짐`)};
ACT.tstpan=v=>{closeModal();if(SCREEN==='dungeon'){D=null}SCREEN='village';const P=T2P[v];T2.pan=v;const e=P.exit||[.5,.9];T2.x=e[0];T2.y=e[1]-.04;T2.goal=null;render()};
if(TESTMODE)setInterval(()=>{if(!document.getElementById('tstbtn')){const b=document.createElement('button');b.id='tstbtn';b.textContent='🧪 테스트';b.dataset.act='tstp';b.style.cssText='position:fixed;left:10px;bottom:120px;z-index:9000;padding:8px 12px;border-radius:12px;background:#5a2a7a;color:#fff;border:2px solid #d8a8ff;font-weight:bold;cursor:pointer';document.body.appendChild(b)}},1000);ACT.t2go=v=>t2Go(v);window.__t2={T2,T2P,rTown2,t2Rect,t2Draw,stop:()=>cancelAnimationFrame(TA)};ACT.oldtown=()=>{S.oldTown=!S.oldTown;save();closeModal();render()};
const MSH=(k,n)=>({ws:'assets/mart/'+k+'.png?v=1',S:120,wf:{d:Array.from({length:Math.min(4,n)},(_,i)=>i),u:Array.from({length:Math.min(4,n)},(_,i)=>i),l:Array.from({length:Math.min(4,n)},(_,i)=>i)},src:'assets/mart/'+k+'_full.png?v=3'});
EN.mcart={...EN.slime,n:'폭주 카트',hp:Math.round(EN.slime.hp*1.0*1.15),atk:Math.round(EN.slime.atk*1.0*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mcart',9)};
EN.mbox={...EN.slime,n:'택배 상자',hp:Math.round(EN.slime.hp*1.2*1.15),atk:Math.round(EN.slime.atk*0.9*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mbox',9)};
EN.mtp={...EN.slime,n:'휴지 왕자',hp:Math.round(EN.slime.hp*2.2*1.15),atk:Math.round(EN.slime.atk*1.3*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mtp',3)};
EN.mramen={...EN.slime,n:'끓는 컵라면',hp:Math.round(EN.slime.hp*1.0*1.15),atk:Math.round(EN.slime.atk*1.15*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mramen',9)};
EN.mbanana={...EN.slime,n:'바나나 껍질',hp:Math.round(EN.slime.hp*0.8*1.15),atk:Math.round(EN.slime.atk*0.9*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mbanana',6)};
EN.mslime={...EN.slime,n:'딸기우유 슬라임',hp:Math.round(EN.slime.hp*1.1*1.15),atk:Math.round(EN.slime.atk*1.0*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mslime',4)};
EN.mreg={...EN.slime,n:'성난 계산대',hp:Math.round(EN.slime.hp*1.3*1.15),atk:Math.round(EN.slime.atk*1.1*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mreg',9)};
EN.mfreeze={...EN.slime,n:'냉동고 미믹',hp:Math.round(EN.slime.hp*1.6*1.15),atk:Math.round(EN.slime.atk*1.0*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mfreeze',9)};
EN.mbag={...EN.slime,n:'쇼핑백 요정',hp:Math.round(EN.slime.hp*0.85*1.15),atk:Math.round(EN.slime.atk*0.95*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mbag',9)};
EN.mscale={...EN.slime,n:'저울 감시자',hp:Math.round(EN.slime.hp*1.2*1.15),atk:Math.round(EN.slime.atk*1.05*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mscale',9)};
EN.mice={...EN.slime,n:'아이스크림 망령',hp:Math.round(EN.slime.hp*1.0*1.15),atk:Math.round(EN.slime.atk*1.2*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mice',9)};
EN.mrec={...EN.slime,n:'영수증 두루마리',hp:Math.round(EN.slime.hp*0.9*1.15),atk:Math.round(EN.slime.atk*1.15*1.1),xp:Math.round(EN.slime.xp*1.3),gd:[4,8],grid:null,...MSH('mrec',9)};
EN.octo={...EN.slime,n:'문어',big:2,hp:EN.slime.hp*10,atk:Math.round(EN.slime.atk*2),def:EN.slime.def*3,xp:EN.slime.xp*9,gd:[70,100],boss:1,grid:null,ws:'assets/mart/octo_bw.png?v=2',S:120,wf:{d:[0,1,2,3],u:[4,5,6,7],l:[4,5,6,7]},rage:11,full:'assets/mart/octo_full.png?v=1',src:'assets/mart/octo_full.png?v=1'};

const FV={allr:'?v=9',labd:'?v=9',teddy:'?v=9',pack:'?v=9',crus:'?v=9',sprout:'?v=9',moon:'?v=9',crim:'?v=9',aqua:'?v=9',cheer:'?v=9',lazy:'?v=9',agent:'?v=9',shushu:'?v=9',beach:'?v=9',dancer:'?v=9',spear:'?v=9',miko:'?v=9',knight3:'?v=9',gumiho:'?v=9',butler:'?v=9',bear:'?v=9',fairy:'?v=9',assn:'?v=9',bluff:'?v=9',seokju:'?v=9',angel:'?v=9',jeogyeok:'?v=9',doctor:'?v=9',nerio:'?v=9',rina:'?v=9',kail:'?v=9',rina4:'?v=1',kail4:'?v=1',doyun:'?v=9',yong:'?v=9',bitdol:'?v=9',polly:'?v=9',rose:'?v=9',grok:'?v=9',gungsung:'?v=9',chunsik:'?v=9',pirate:'?v=9',chunsam:'?v=9',chunbae:'?v=9',minsik:'?v=9',banjjak:'?v=9',doya:'?v=9',noel:'?v=9',kafne:'?v=9',tissue:'?v=9',ber:'?v=9',kokyo:'?v=9',cutie:'?v=9'};
const BSHEET=n=>({ws:'assets/m/'+n+'_bw.png?v=3',S:120,wf:{d:[1,2],u:[3],l:[0]},full:'assets/m/'+n+'_full.png?v=2'});
EN.treant={...EN.bunK,n:'고목 정령',hp:Math.round(EN.bunK.hp*.85),atk:Math.round(EN.bunK.atk*.85),...BSHEET('treant')};
Object.assign(EN.boss,{n:'수정 골렘'},BSHEET('golem'));
EN.sknight={...EN.abyss,n:'그림자 기사',...BSHEET('sknight')};
EN.priest={...EN.abyss,n:'심연의 사제',hp:Math.round(EN.abyss.hp*1.15),atk:Math.round(EN.abyss.atk*1.08),...BSHEET('priest')};
EN.kslime={...EN.slime,n:'왕슬라임',big:2,hp:EN.slime.hp*12,atk:Math.round(EN.slime.atk*2.1),def:EN.slime.def*2,xp:EN.slime.xp*6,gd:[40,60],boss:1,...BSHEET('kslime'),wf:{d:[0,1,2],u:[3],l:[4]},rage:5};ACT.raidgo=()=>startRaid();
EN.lord={...EN.abyss,n:'심연의 군주',hp:Math.round(EN.abyss.hp*3.4),atk:Math.round(EN.abyss.atk*1.05),boss:1,...BSHEET('lord')};
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t||t.disabled)return;const f=ACT[t.dataset.act];if(f)f(t.dataset.v,t)});
const TKEY={};document.addEventListener('keyup',e=>{const k={ArrowUp:'u',w:'u',W:'u',ArrowDown:'d',s:'d',S:'d',ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r'}[e.key];if(k){delete HELD[k];delete TKEY[k];delete RKEY[k]}});
addEventListener('blur',()=>{Object.keys(HELD).forEach(k=>delete HELD[k]);Object.keys(TKEY).forEach(k=>delete TKEY[k]);Object.keys(RKEY).forEach(k=>delete RKEY[k])});
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-act=mv]');if(!b)return;e.preventDefault();const k=b.dataset.v;HELD[k]=1;LASTDIR=k;if(!pMoving())move(...DIRS[k])});
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-pad]');if(!b)return;e.preventDefault();const k=b.dataset.pad;
 if(SCREEN==='village'){TKEY[k]=1;TP.path=[];tKeyStep()}else if(SCREEN==='room'){RKEY[k]=1;rStep(...DIRS[k])}else if(SCREEN==='guild'){gStep(...DIRS[k]);clearInterval(PADI);PADI=setInterval(()=>{if(SCREEN==='guild'&&$('#modal').hidden)gStep(...DIRS[k])},170)}});
let PADI=0;const padUp=()=>{clearInterval(PADI);['u','d','l','r'].forEach(k=>{delete TKEY[k];delete RKEY[k]})};document.addEventListener('pointerup',padUp);document.addEventListener('pointercancel',padUp);
document.addEventListener('pointerup',()=>{['u','d','l','r'].forEach(k=>delete HELD[k])});document.addEventListener('pointercancel',()=>{['u','d','l','r'].forEach(k=>delete HELD[k])});
document.addEventListener('keydown',e=>{
 if((e.key==='m'||e.key==='M')&&!e.target.matches('input,textarea')){ACT.mute();return}
 if((e.key==='n'||e.key==='N')&&!e.target.matches('input,textarea')){ACT.bgm();return}
 if(BM&&SCREEN==='village'&&$('#modal').hidden&&bmKey(e.key)){e.preventDefault();return}
 if((e.key==='Enter'||e.key===' ')&&e.target.matches('.unit[data-act]')){e.preventDefault();e.target.click();return}
 const k={ArrowUp:'u',w:'u',W:'u',ArrowDown:'d',s:'d',S:'d',ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r'}[e.key];
 if(k&&SCREEN==='dungeon'&&!B&&$('#modal').hidden){e.preventDefault();if(!HELD[k]){HELD[k]=1;LASTDIR=k;if(!pMoving())move(...DIRS[k])}}
 if(SCREEN==='dungeon'&&D&&D.lead&&!B&&$('#modal').hidden&&!e.repeat&&!e.target.matches('input,select,textarea')){
  if(e.key==='z'||e.key==='Z'||e.key==='Enter'){e.preventDefault();pAttack()}
  else if(e.key===' '){e.preventDefault();pWait()}
  else if((e.key==='a'||e.key==='A')&&e.shiftKey&&tacNow()){e.preventDefault();ACT.dautoall()}
  else if(e.key==='q'||e.key==='Q'){if(tacNow()){e.preventDefault();ACT.dauto()}}
  else if(e.key==='Tab'){e.preventDefault();pSwitch()}
  else if(/^[1-4]$/.test(e.key)){e.preventDefault();ultKey(+e.key-1)}
  else if(e.key==='Escape'){clearPv()}}
 if(k&&SCREEN==='guild'&&$('#modal').hidden){e.preventDefault();gStep(...DIRS[k])}
 if(SCREEN==='room'&&RM&&$('#modal').hidden&&!e.target.matches('input,select,textarea')){if(k){e.preventDefault();RKEY[k]=1;rStep(...DIRS[k])}else if(!e.repeat&&(e.key==='z'||e.key==='Z'||e.key===' '||e.key==='Enter')&&!e.target.matches('button')){e.preventDefault();rTalk(rFacing())}}
 if(SCREEN==='village'&&$('#modal').hidden&&!B&&!CUT.on&&!e.target.matches('input,select,textarea')){if(k){e.preventDefault();TKEY[k]=1;TP.path=[];tKeyStep()}else if(!e.repeat&&(e.key==='z'||e.key==='Z'||e.key===' '||e.key==='Enter')&&!e.target.matches('button')){e.preventDefault();tTalk()}}
});
let RZ=0;addEventListener('resize',()=>{clearTimeout(RZ);RZ=setTimeout(()=>{if(SCREEN==='village'&&!B)rVillage();if(SCREEN==='guild')rGuild();if(SCREEN==='room')rRoom();if(SCREEN==='dungeon'&&D){$('#main').innerHTML='';rDungeon()}},200)});
const SUBOUT=[.158,.915,2]; // 던전 귀환 시 지하철 바로 앞
function subwayFx(){const d=cutOv('cutsub');d.innerHTML='<img src="assets/ep0/cg_subway.jpg?v=1" alt=""><b>2호선 · 던전 방면</b>';try{SFX.play('portal');SFX.play('ep0train')}catch(e){}setTimeout(()=>d.classList.add('out'),1500);setTimeout(()=>d.remove(),2300)}
function render(){const _ps=render._ps;render._ps=SCREEN;if(_ps==='village'&&SCREEN==='dungeon')setTimeout(subwayFx,0);if(_ps==='village'&&SCREEN==='dungeon'&&typeof T2!=='undefined')render._from={pan:T2.pan,x:T2.x,y:T2.y,face:T2.face};
 if(_ps==='dungeon'&&SCREEN==='village'&&typeof T2!=='undefined'){const f=render._from;render._from=null;/* 들어간 곳으로 돌아와요 (지하철로 간 던전만 지하철 앞) */
  if(f&&f.pan&&f.pan!=='plaza'&&f.pan!=='mine'&&T2P[f.pan]){T2.pan=f.pan;T2.x=f.x;T2.y=f.y;T2.face=f.face}else{T2.pan='plaza';T2.x=SUBOUT[0];T2.y=SUBOUT[1];T2.face=SUBOUT[2]}T2.goal=null;T2.camX=null;T2.camY=null}
 if(SCREEN==='village'&&typeof T2!=='undefined'&&T2P[T2.pan]&&T2P[T2.pan].mask&&!t2Walk(T2P[T2.pan],T2.x,T2.y)){const q=cutSnap(T2P[T2.pan],T2.x,T2.y);T2.x=q[0];T2.y=q[1]}/* 못 가는 칸에 서 있으면(갇힘) 가까운 바닥으로 */$('#main').classList.toggle('full',SCREEN==='village'||SCREEN==='guild'||SCREEN==='room'||SCREEN==='dungeon');rTop();if(SCREEN==='village')rVillage();else if(SCREEN==='farm')rFarm();else if(SCREEN==='dungeon')rDungeon();else if(SCREEN==='guild')rGuild();else if(SCREEN==='room')rRoom()}
