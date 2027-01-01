function nekoDraw(x,g,t,fade,T,ux,uy){const P=g.P;
 glow(x,ux,uy-T*.7,T*2.8,'rgba(150,190,255,A)',fade*.55);
 // 파티 둘레 수정 방벽
 const R=T*3.4*uEase(t/500);x.save();x.translate(ux,uy-4);x.scale(1,.5);x.globalCompositeOperation='lighter';x.globalAlpha=fade*.7;x.strokeStyle='#cfe2ff';x.lineWidth=2.5;x.beginPath();x.arc(0,0,R,0,7);x.stroke();x.lineWidth=1.2;x.setLineDash([6,8]);x.lineDashOffset=-t/30;x.beginPath();x.arc(0,0,R*.9,0,7);x.stroke();x.setLineDash([]);x.restore();
 for(let i=0;i<16;i++){const st=150+i*25,p=(t-st)/320;if(p<0)continue;const an=i/16*6.283,px=ux+Math.cos(an)*R,py=uy-4+Math.sin(an)*R*.5,h=T*(.9+(i%3)*.25)*uEase(p),w=T*.22,a=fade*(t>2050?Math.max(0,1-(t-2050)/400):1);
  x.save();x.globalAlpha=a*.85;x.beginPath();x.moveTo(px-w,py);x.lineTo(px-w*.6,py-h*.75);x.lineTo(px,py-h);x.lineTo(px+w*.6,py-h*.75);x.lineTo(px+w,py);x.closePath();const lg=x.createLinearGradient(px,py-h,px,py);lg.addColorStop(0,'rgba(255,255,255,.95)');lg.addColorStop(1,'rgba(130,170,255,.45)');x.fillStyle=lg;x.fill();x.strokeStyle='#eef6ff';x.lineWidth=1;x.stroke();x.restore()}
 // 아군 수정 방패
 g.allies.forEach(([ax,ay],i)=>{const st=700+i*70,p=(t-st)/380;if(p<=0)return;const cx=ax*T+16,cy=ay*T+10,s=uEase(p);x.save();x.globalAlpha=fade*Math.min(1,p);x.translate(cx,cy);x.scale(s,s);x.beginPath();x.moveTo(0,-T*.62);x.lineTo(T*.48,-T*.32);x.lineTo(T*.4,T*.3);x.lineTo(0,T*.62);x.lineTo(-T*.4,T*.3);x.lineTo(-T*.48,-T*.32);x.closePath();
  const hg=x.createLinearGradient(0,-T*.6,0,T*.6);hg.addColorStop(0,'rgba(230,240,255,.55)');hg.addColorStop(1,'rgba(140,180,255,.3)');x.fillStyle=hg;x.fill();x.strokeStyle='#ffffff';x.lineWidth=1.6;x.stroke();x.beginPath();x.moveTo(0,-T*.5);x.lineTo(0,T*.5);x.moveTo(-T*.3,-T*.05);x.lineTo(T*.3,-T*.05);x.strokeStyle='rgba(255,255,255,.7)';x.stroke();x.restore()});
 // 도발 표시
 (g.foes||[]).forEach(([fx,fy],i)=>{const st=600+i*50;if(t<st)return;const b=Math.max(0,1-(t-st)/250),a=fade*(t>2100?Math.max(0,1-(t-2100)/300):1);x.save();x.globalAlpha=a;x.textAlign='center';x.font='900 16px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.lineWidth=4;x.strokeStyle='#14203a';x.strokeText('!',fx*T+16,fy*T-6-b*8);x.fillStyle='#9ac0ff';x.fillText('!',fx*T+16,fy*T-6-b*8);x.restore()});
 if(t>550&&!g.fb){g.fb=1;uShake(3.5)}
 const pose=t<450?'nk_s1':t<1000?'nk_s2':t<1700?'nk_s3':'nk_s4';uPose(x,pose,ux,uy+3,{nk_s1:.6,nk_s2:.7,nk_s3:.5,nk_s4:.65}[pose],fade)}
function talisDraw(x,g,t,fade,T,ux,uy){const P=g.P;
 // 음양 진
 const R=T*2.2*uEase(t/400);x.save();x.translate(ux,uy-4);x.scale(1,.5);x.rotate(t/700);x.globalAlpha=fade*.85;
 x.fillStyle='rgba(235,230,255,.35)';x.beginPath();x.arc(0,0,R*.55,-Math.PI/2,Math.PI/2);x.arc(0,R*.275,R*.275,Math.PI/2,-Math.PI/2,true);x.arc(0,-R*.275,R*.275,Math.PI/2,-Math.PI/2);x.fill();
 x.fillStyle='rgba(40,20,70,.45)';x.beginPath();x.arc(0,0,R*.55,Math.PI/2,Math.PI*1.5);x.arc(0,-R*.275,R*.275,-Math.PI/2,Math.PI/2,true);x.arc(0,R*.275,R*.275,-Math.PI/2,Math.PI/2);x.fill();
 x.globalCompositeOperation='lighter';x.strokeStyle='#c8b0ff';x.lineWidth=2;x.beginPath();x.arc(0,0,R,0,7);x.stroke();x.beginPath();x.arc(0,0,R*.55,0,7);x.stroke();
 for(let i=0;i<8;i++){x.save();x.rotate(i/8*6.283);x.fillStyle='rgba(255,230,160,.8)';x.fillRect(R*.68,-3,R*.22,6);x.restore()}x.restore();
 glow(x,ux,uy-T*.8,T*2.6,'rgba(160,120,255,A)',fade*.5);
 // 보랏빛 연기
 for(let i=0;i<10;i++){const p=P[i],k=((t/1500)+p.a)%1;glow(x,ux+(p.b-.5)*T*3,uy-T*.3-k*T*2,T*(.5+p.c*.4),'rgba(120,90,200,A)',fade*(1-k)*.5)}
 // 부적 투척
 const tali=(cx,cy,an,a,s)=>{x.save();x.globalAlpha=a;x.translate(cx,cy);x.rotate(an);x.scale(s,s);x.fillStyle='#f2e6b8';x.fillRect(-5,-11,10,22);x.strokeStyle='#8a6a20';x.lineWidth=1;x.strokeRect(-5,-11,10,22);x.fillStyle='#b02020';x.fillRect(-2,-8,4,3);x.fillRect(-3,-3,6,1.5);x.fillRect(-1,0,2,7);x.fillRect(-3,4,6,1.5);x.restore()};
 (g.foes||[]).forEach(([fx,fy],i)=>{for(let j=0;j<2;j++){const st=420+i*60+j*130,p=(t-st)/380;if(p<0)continue;const ex=fx*T+16+(j?6:-6),ey=fy*T+10,sx=ux,sy=uy-T*1.1,q=Math.min(1,uEase(p)),hx=sx+(ex-sx)*q,hy=sy+(ey-sy)*q-Math.sin(q*Math.PI)*T*1.2;
  if(p<1){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*.5;x.fillStyle='#b898ff';x.beginPath();x.arc(hx,hy,7,0,7);x.fill();x.restore();tali(hx,hy,p*12+i,fade,1)}
  else{const z=(t-st-380)/900;if(z<1){tali(ex,ey,(P[i].a-.5)*.6+(j?.3:-.3),fade*(z<.6?1:(1-z)/.4),1);if(z>.35){const z2=(z-.35)/.65;glow(x,ex,ey,T*(.6+z2*.9),'rgba(150,100,255,A)',fade*(1-z2));x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*(1-z2);x.strokeStyle='#d8c8ff';x.lineWidth=2;x.beginPath();x.arc(ex,ey,T*(.3+z2*.7),0,7);x.stroke();x.restore()}}}}});
 if(t>1100&&!g.fb){g.fb=1;uShake(3)}
 // 아군 회복
 g.allies.forEach(([ax,ay],i)=>{const st=1150+i*60,p=(t-st)/700;if(p<0||p>1)return;for(let j=0;j<5;j++){const q=P[(i*5+j)%60];x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*(1-p);x.fillStyle=j%2?'#e8fff0':'#c8b0ff';x.beginPath();x.arc(ax*T+16+(q.a-.5)*T*.8,ay*T+20-p*T*1.2-q.b*T*.4,2.2,0,7);x.fill();x.restore()}});
 const pose=t<400?'tl_t1':t<1100?'tl_t3':'tl_t4';uPose(x,pose,ux,uy+3,{tl_t1:.75,tl_t3:.6,tl_t4:.6}[pose],fade,{flip:pose==='tl_t3'&&g.tx<g.ux})}
function brideDraw(x,g,t,fade,T,ux,uy,tx,ty){const P=g.P,dir=tx>=ux?1:-1,bx=tx-dir*T*.85,by=ty;
 // 돌진 잔상
 const dash=Math.min(1,uEase(t/220)),cx=ux+(bx-ux)*dash,cy=uy+(by-uy)*dash;
 if(t<260)for(let j=1;j<4;j++){const d=Math.max(0,dash-j*.12);uPose(x,'br_p1',ux+(bx-ux)*d,uy+(by-uy)*d+3,.75,fade*.25,{flip:dir<0})}
 glow(x,tx,ty-T*.5,T*(2.2+.3*Math.sin(t/70)),'rgba(120,240,120,A)',fade*.45);
 // 연타
 const seq=['br_p2','br_p4','br_p2','br_p3','br_p4','br_p2','br_p4','br_p2','br_p4','br_p3'];
 let pose='br_p1';if(t>=220&&t<1320){const i=Math.min(9,Math.floor((t-220)/110));pose=seq[i]}else if(t>=1320&&t<1900)pose='br_p3';
 for(let i=0;i<10;i++){const st=240+i*110,p=(t-st)/260;if(p<0||p>1)continue;const an=P[i].a*6.283,ox=Math.cos(an)*T*.35,oy=Math.sin(an)*T*.25;
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*(1-p);x.strokeStyle='#ffffff';x.lineWidth=3*(1-p)+1;for(let k=0;k<6;k++){const a2=k/6*6.283+an,r1=T*.15,r2=T*(.35+p*.45);x.beginPath();x.moveTo(tx+ox+Math.cos(a2)*r1,ty-T*.5+oy+Math.sin(a2)*r1);x.lineTo(tx+ox+Math.cos(a2)*r2,ty-T*.5+oy+Math.sin(a2)*r2);x.stroke()}
  x.strokeStyle='#7aff7a';x.lineWidth=5*(1-p)+1;x.beginPath();x.arc(tx,ty-T*.5,T*(.7+p*.4),an,an+2*uEase(p*2));x.stroke();x.restore();if(p<.1&&!P[i].sh){P[i].sh=1;if(i%2)uShake(1.8)}}
 // 가시 덩굴 휘감기
 if(t>1300){const z=(t-1300)/800;if(z<1){x.save();x.globalAlpha=fade*(z<.7?1:(1-z)/.3);x.lineCap='round';for(let k=0;k<5;k++){const a0=k/5*6.283,L=uEase(z*2.2)*6.2;x.strokeStyle=k%2?'#3a8a3a':'#5ab84a';x.lineWidth=4;x.beginPath();for(let s=0;s<=L;s+=.15){const r=T*(.25+s*.11),px=tx+Math.cos(a0+s)*r,py=ty-T*.45+Math.sin(a0+s)*r*.75;s?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
     for(let s=.5;s<=L;s+=.6){const r=T*(.25+s*.11),px=tx+Math.cos(a0+s)*r,py=ty-T*.45+Math.sin(a0+s)*r*.75;x.fillStyle='#ffffff';x.beginPath();x.arc(px,py,2.6,0,7);x.fill();x.fillStyle='#e8f8e8';x.beginPath();x.arc(px+1.5,py-1,1.6,0,7);x.fill()}}x.restore();
    if(!g.fb){g.fb=1;uShake(4.5)}glow(x,tx,ty-T*.5,T*2.6*uEase(z*2),'rgba(160,255,140,A)',fade*(1-z)*.8)}}
 // 장미 꽃잎
 for(let i=0;i<12;i++){const p=P[i+20],k=((t/1300)+p.a)%1;x.save();x.globalAlpha=fade*(1-k)*.9;x.translate(tx+(p.b-.5)*T*3.2,ty-T*2+k*T*2.6);x.rotate(k*5+p.c*6);x.fillStyle=i%3?'#ffffff':'#d8f0d0';x.beginPath();x.ellipse(0,0,3.5,2,0,0,7);x.fill();x.restore()}
 const back=t>1900?Math.min(1,uEase((t-1900)/250)):0;uPose(x,pose,cx+(ux-cx)*back,cy+(uy-cy)*back+3,{br_p1:.75,br_p2:.7,br_p3:.55,br_p4:.65}[pose],fade,{flip:dir<0})}

function genUlt(x,g,F,t,fade,T,ux,uy,tx,ty){const im=GIMG('assets/fx/atk2.png?v=30');if(!im.complete||!im.naturalWidth)return;const C=128,c=F.c;
 const sp=(i,cx,cy,w,a,rot)=>{x.save();x.globalAlpha=Math.max(0,Math.min(1,a))*fade;x.translate(cx,cy);if(rot)x.rotate(rot);x.drawImage(im,i*C,0,C,C,-w/2,-w/2,w,w);x.restore()};
 glow(x,ux,uy-T*.5,T*2.2,F.col.length===7?'rgba('+parseInt(F.col.slice(1,3),16)+','+parseInt(F.col.slice(3,5),16)+','+parseInt(F.col.slice(5,7),16)+',A)':'rgba(255,255,255,A)',fade*.5);
 sp(c[2],ux,uy-T*.4,T*(1.6+.3*Math.sin(t/160)),.75,t/500);
 const pts=F.ally?(g.allies&&g.allies.length?g.allies:[[g.ux,g.uy]]):(g.foes&&g.foes.length?g.foes:[[g.tx,g.ty]]);
 x.save();x.globalCompositeOperation='lighter';
 pts.forEach(([px,py],j)=>{const cx=px*T+16,cy=py*T+20,e=t-300-(F.ally?0:j*110);if(e<0)return;
  for(let r=0;r<3;r++){const e2=e-r*380;if(e2<0||e2>700)continue;const k=e2/700;sp(c[0],cx,cy-6,T*(1+k*.9),k<.3?k/.3:1-(k-.3)/.7,r*1.1)}
  if(e>200)sp(c[1],cx,cy-4,T*1.5*Math.min(1,(e-200)/250),e<1300?1:1-(e-1300)/300,(e/700))});
 x.restore();if(t>300&&t<340)uShake(3)}
const SHEETGH={angelbless:1,encorest:1,kailcut:1,groundpound:1,rosebloom:1,pollyheal:1,raindrops:1,doccure:1,tideguard:1};
const SHEETNR={raindrops:1,groundpound:1,kailcut:1};
const SHEETSC={encorest:1.3,broadside:1.3};
const SHEETU={angelbless:'angel',encorest:'banjjak',kailcut:'kail',groundpound:'grok',rosebloom:'rose',pollyheal:'polly',raindrops:'bitdol',doccure:'doctor',pompom:'cutie',rinacut:'rina',dragonfist:'yong',lotusfan:'doyun',tideguard:'nerio'};
/* 2026-12-31 사용자 「타격 후 너무 갑자기 사라진다」: 각 단계 끝 사라짐을 0.1~0.25초 직선 → 0.35~0.6초 부드러운 곡선(uSS)으로 */
/* 시트의 바닥 원 가운데가 칸 높이 87% → 그 자리를 발밑에 맞춤(2026-12-28, 예전엔 칸 맨 아래를 맞춰 떠 보였음) */
function sheetUlt(x,g,F,t,fade,T,ux,uy){const im=GIMG('assets/ufx/'+SHEETU[g.k]+'.png?v=4');if(!im.complete||!im.naturalWidth)return;const C=256,Z=SHEETSC[g.k]||1;
 const sp=(row,fr,cx,cy,w,a,rot,anc,flip)=>{if(a<=0)return;x.save();x.globalAlpha=Math.min(1,a)*fade;x.translate(cx,cy);if(rot)x.rotate(rot);if(flip)x.scale(-1,1);x.imageSmoothingEnabled=true;x.drawImage(im,fr*C,row*C,C,C,-w/2,anc?-w*.87:-w/2,w,w);x.restore()};
 const ph=(t0,dur)=>{const k=(t-t0)/dur;return k<0?-1:k},fi=k=>Math.min(3,Math.floor(k*4));
 const pts=F.ally?(g.allies&&g.allies.length?g.allies:[[g.ux,g.uy]]):(g.foes&&g.foes.length?g.foes:[[g.tx,g.ty]]);
 {const k=ph(0,640);if(k>=0&&k<1.6)sp(0,fi(Math.min(.99,k)),ux,uy+4,T*4*Z,k>1?1-uSS((k-1)/.6):1,0,1)}
 pts.forEach(([px,py],j)=>{const cx=px*T+16,cy=py*T+28,d=F.ally?0:j*90;
  {const k=ph(420+d,480);if(k>=0&&k<1){const sx=ux,sy=uy-T*.7,ex=cx,ey=cy-T*.6,q=k*k*(3-2*k),mx=sx+(ex-sx)*q,my=sy+(ey-sy)*q-Math.sin(k*Math.PI)*T*.6,same=Math.hypot(ex-sx,ey-sy)<T*.5;if(!same){const ang=Math.atan2(ey-sy,ex-sx),fl=Math.abs(ang)>Math.PI/2;if(SHEETNR[g.k])sp(1,fi(k),mx,my,T*2.8*Z,1,0,0,ex<sx);else sp(1,fi(k),mx,my,T*2.8*Z,1,fl?ang+Math.PI:ang,0,fl)}}}
  {const k=ph(860+d,520);if(k>=0&&k<1.75)sp(2,fi(Math.min(.99,k)),cx,SHEETGH[g.k]?cy+4:cy+T*.9-T*.416*Z,T*3.2*Z,k>1?1-uSS((k-1)/.75):1,0,1);if(k>=0&&k<.08)uShake(2)}
  {const k=ph(1280+d,640);if(k>=0&&k<1.9)sp(3,fi(Math.min(.99,k)),cx,cy+4,T*4.2*Z,k>1?1-uSS((k-1)/.9):1,0,1)}
 })}
function pirateUlt(x,g,F,t,fade,T,ux,uy,part){const im=GIMG('assets/ufx/pirate.png?v=1');if(!im.complete||!im.naturalWidth)return;const C=256,Z=1.3;
 const sp=(row,fr,cx,cy,w,a,mode)=>{if(a<=0)return;x.save();x.globalAlpha=Math.min(1,a)*fade;x.imageSmoothingEnabled=true;x.drawImage(im,fr*C,row*C,C,C,cx-w/2,mode==='c'?cy-w/2:cy-w,w,w);x.restore()};
 const pts=g.foes&&g.foes.length?g.foes:[[g.tx,g.ty]];
 if(part==='cast'){if(t<1300){const k=Math.min(.999,t/650);sp(0,Math.floor(k*4),ux,uy+6,T*3.6*Z,t>1050?1-(t-1050)/250:1)}
  // 신호탄: 위로 솟는 빛줄기
  if(t>250&&t<900){const k=(t-250)/650;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*(1-k);const gr=x.createLinearGradient(0,uy-T*.8,0,uy-T*6);gr.addColorStop(0,'#ffb060');gr.addColorStop(1,'rgba(255,60,40,0)');x.fillStyle=gr;x.fillRect(ux-3,uy-T*(0.8+5*k),6,T*5*k);x.fillStyle='#fff3c0';x.beginPath();x.arc(ux,uy-T*(0.8+5*k),5,0,7);x.fill();x.restore()}
  return}
 pts.forEach(([px,py],j)=>{const cx=px*T+16,fy=py*T+30,d=j*110;
  if(part==='lock'){const e=t-650-d;if(e<0||t>1850+d)return;const a=Math.min(1,e/150)*fade,r=T*(.9-Math.min(1,e/250)*.35);x.save();x.globalAlpha=a;x.strokeStyle='#ff3a2a';x.lineWidth=2.5;x.beginPath();x.arc(cx,fy-T*.45,r,0,7);x.stroke();
   for(let i=0;i<4;i++){const an=i*Math.PI/2+e/400;x.beginPath();x.moveTo(cx+Math.cos(an)*r*.6,fy-T*.45+Math.sin(an)*r*.6);x.lineTo(cx+Math.cos(an)*r*1.25,fy-T*.45+Math.sin(an)*r*1.25);x.stroke()}
   x.fillStyle='#ff3a2a';x.beginPath();x.arc(cx,fy-T*.45,2.5,0,7);x.fill();x.restore()}
  if(part==='fall'){const k=(t-1200-d)/650;if(k>=0&&k<1){const e=k*k*k,y=fy-T*.6-T*8*(1-e),fr=Math.min(3,Math.floor(k*4));
   // 떨어지는 그림자 + 불꼬리 잔상
   x.save();x.globalAlpha=fade*.35*k;x.fillStyle='#000';x.beginPath();x.ellipse(cx,fy,T*(.25+.45*k),T*(.08+.14*k),0,0,7);x.fill();x.restore();
   for(let g2=3;g2>=1;g2--){const k2=Math.max(0,k-g2*.05),e2=k2*k2*k2;sp(1,fr,cx,fy-T*.6-T*8*(1-e2),T*(1.6+.9*k)*Z,.18*(4-g2),'c')}
   sp(1,fr,cx,y,T*(1.6+.9*k)*Z,1,'c')}}
  if(part==='boom'){const t0=1850+d,k=(t-t0)/1100;
   if(k>=0&&k<.07){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*(1-k/.07);x.fillStyle='#fff2c0';x.beginPath();x.arc(cx,fy-T*.3,T*2.2,0,7);x.fill();x.restore()}
   if(k>=0&&k<.04){uShake(6);if(!g['bm'+j]){g['bm'+j]=1;try{SFX.play('heavy')}catch(e){}}}
   if(k>=0){const rk=Math.min(1,k/.35);x.save();x.globalAlpha=fade*(1-rk);x.strokeStyle='#ffb050';x.lineWidth=4*(1-rk)+1;x.beginPath();x.ellipse(cx,fy,T*(.4+2.4*rk),T*(.15+.8*rk),0,0,7);x.stroke();x.restore()}
   if(k>=0&&k<1.2){const fr=k<.12?0:k<.3?1:k<.6?2:3;sp(2,fr,cx,fy+4,T*(2.6+.8*Math.min(1,k*2))*Z,k>.95?1-(k-.95)/.25:1)}
   const q=(t-t0-900)/1100;if(q>=0&&q<1.3)sp(3,Math.min(3,Math.floor(q*4)),cx,fy+4,T*3.2*Z,q>1?1-(q-1)/.3:1)}})}
function stageUlt(x,g,F,t,fade,T,ux,uy,part){const im=GIMG('assets/ufx/'+SHEETU[g.k]+'.png?v=4');if(!im.complete||!im.naturalWidth)return;const C=256,Z=SHEETSC[g.k]||1;
 const sp=(row,fr,cx,cy,w,a)=>{if(a<=0)return;x.save();x.globalAlpha=Math.min(1,a)*fade;x.imageSmoothingEnabled=true;x.drawImage(im,fr*C,row*C,C,C,cx-w/2,cy-w,w,w);x.restore()};
 if(part==='stage'){const w=T*5.8*Z;
  if(t<1300){const k=Math.min(.999,t/700);sp(0,Math.floor(k*4),ux,uy+6,w,t>1150?1-(t-1150)/150:1)}
  if(t>=1150){sp(3,3,ux,uy+6,w,t<1300?(t-1150)/150:1)}}
 else{const all=g.allies&&g.allies.length?g.allies:[[g.ux,g.uy]],pts=all.filter(([ax,ay])=>!(ax===g.ux&&ay===g.uy));if(part==='hit'){pts.forEach(([px,py],j)=>{const k=(t-700)/600;if(k<0||k>1.2)return;sp(2,Math.min(3,Math.floor(k*4)),px*T+16,py*T+34,T*2.3*Z,(k>1?1-(k-1)/.2:1)*.9)});return}
  if(part==='fw'){const L=[[-1.5,700],[1.4,900],[0,1100],[-.7,1350],[.8,1550]];L.forEach(([dx,t0],i)=>{const sx=ux+dx*T*.6,sy=uy-T*1.0*Z,ex=ux+dx*T*1.3,ey=uy-T*(3.6+(i%2)*.5)*Z,k=(t-t0)/450;
   if(k>=0&&k<1){const q=1-(1-k)*(1-k),px=sx+(ex-sx)*q,py=sy+(ey-sy)*q,ang=Math.atan2(ey-sy,ex-sx);x.save();x.globalAlpha=fade;x.translate(px,py);x.rotate(ang);x.imageSmoothingEnabled=true;const w=T*2.7*Z;x.drawImage(im,Math.min(3,Math.floor(k*4))*C,C,C,C,-w*.75,-w/2,w,w);x.globalCompositeOperation='lighter';x.globalAlpha=fade*.5;x.drawImage(im,Math.min(3,Math.floor(k*4))*C,C,C,C,-w*.75,-w/2,w,w);x.restore()}
   const b=(t-t0-450)/600;if(b>=0&&b<1.2){x.save();const al=fade*(b>1?1-(b-1)/.2:1);x.globalAlpha=al;x.imageSmoothingEnabled=true;const w=T*(2.4+b*1.8)*Z,fr=Math.min(3,Math.floor(b*4));x.drawImage(im,fr*C,2*C,C,C,ex-w/2,ey-w/2,w,w);x.globalCompositeOperation='lighter';x.globalAlpha=al*.3;x.drawImage(im,fr*C,2*C,C,C,ex-w/2,ey-w/2,w,w);x.restore();if(b<.06)uShake(1)}});return}
  if(part==='banner'){const e=t-1000;if(e<0||t>2250)return;const a=Math.min(1,e/200)*(t>2050?1-(t-2050)/200:1)*fade,by=g.uy*T-T*3.4*Z-Math.min(1,e/300)*6;x.save();x.globalAlpha=a;x.font='900 15px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';const tx2='앵콜! 아군 전체 공격↑ 속도↑ 회복';const w2=x.measureText(tx2).width+24;x.fillStyle='rgba(60,15,90,.88)';x.beginPath();x.roundRect(ux-w2/2,by-14,w2,26,13);x.fill();x.strokeStyle='#ffd86a';x.lineWidth=2;x.stroke();x.fillStyle='#fff3b0';x.fillText(tx2,ux,by+5);x.restore();return}
  // 버프 표시: 아군 발밑 오라 링 + 솟아오르는 화살표 + 버프 글자
  all.forEach(([px,py],j)=>{const e=t-1000;if(e<0)return;const cx=px*T+16,fy=py*T+30,self=px===g.ux&&py===g.uy,a=Math.min(1,e/200)*(t>2050?Math.max(0,1-(t-2050)/250):1)*fade;if(a<=0)return;
   x.save();x.globalCompositeOperation='lighter';
   const rr=T*(.55+.08*Math.sin(e/120));x.globalAlpha=a*.85;x.strokeStyle='#ffd86a';x.lineWidth=2.5;x.beginPath();x.ellipse(cx,fy,rr,rr*.38,0,0,7);x.stroke();x.strokeStyle='#d8a0ff';x.lineWidth=1.5;x.beginPath();x.ellipse(cx,fy,rr*1.25,rr*.47,0,0,7);x.stroke();
   const gr=x.createLinearGradient(0,fy,0,fy-T*1.6);gr.addColorStop(0,'rgba(220,150,255,.45)');gr.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=gr;x.globalAlpha=a*.7;x.fillRect(cx-rr,fy-T*1.6,rr*2,T*1.6);
   for(let i=0;i<4;i++){const q=((e/700)+i/4)%1,ax2=cx+(i-1.5)*T*.28,ay=fy-q*T*1.7;x.globalAlpha=a*(1-q);x.fillStyle=i%2?'#ffe27a':'#e8b8ff';x.beginPath();x.moveTo(ax2,ay-7);x.lineTo(ax2+5,ay);x.lineTo(ax2+2,ay);x.lineTo(ax2+2,ay+6);x.lineTo(ax2-2,ay+6);x.lineTo(ax2-2,ay);x.lineTo(ax2-5,ay);x.closePath();x.fill()}
   x.restore();
})}}
function ultMove(x,u,g,F,t,T){if(!u)return;const now=performance.now(),uq=u.m&&u.m.uq&&uqOf(u.m),AF=uq&&uq.wf&&uq.wf.a,AL=AF?AF.length*ATKF:400;
 const ally=!!F.ally,tx=g.tx*T+16,ux=g.ux*T+16,dir=Math.sign(tx-ux)||((u.face===3)?-1:1);
 let ox=0,oy=0,sc=1;const E=k=>k<0?0:k>1?1:k*k*(3-2*k);
 if(g.k==='broadside'){oy=t<250?0:t<600?-Math.sin((t-250)/350*Math.PI)*4:0;if(t<1100){u.atkAt=now-(t%AL);u.atkL=dir<0}}
 else if(g.k==='encorest'){const up=t<700?E(t/700):t<2050?1:1-E((t-2050)/250);oy=-up*T*1.3*(SHEETSC[g.k]||1);sc=1+.12*up+Math.sin(t/180)*.02*up;if(t<2200){u.poseAt=now;u.poseFr=t<600?21:t<1700?(Math.floor((t-600)/280)%2?23:22):24}}
 else if(ally){// 지원형: 제자리에서 떠올라 빙글 → 착지
  const up=t<300?E(t/300):t<1500?1:1-E((t-1500)/350);oy=-up*T*.55-Math.sin(t/120)*T*.06*up;sc=1+.18*up;
  if(t>=0&&t<1600)u.atkAt=now-(t%AL);u.atkL=dir<0}
 else{// 공격형: 웅크림 → 대상에게 돌진 → 타격 → 복귀
  const dist=Math.min(Math.abs(tx-ux),T*2.4);
  if(t<380){const k=t/380;ox=-dir*T*.25*E(k);oy=0;sc=1+.08*Math.sin(k*Math.PI)}
  else if(t<860){const k=E((t-380)/480);ox=-dir*T*.25*(1-k)+dir*dist*.75*k;oy=-Math.sin(k*Math.PI)*T*.5;sc=1.15}
  else if(t<1500){ox=dir*dist*.75+Math.sin((t-860)/40)*2;oy=0;sc=1.15}
  else if(t<1900){const k=E((t-1500)/400);ox=dir*dist*.75*(1-k);oy=-Math.sin(k*Math.PI)*T*.35;sc=1.15-.15*k}
  if(t>=380&&t<1500)u.atkAt=now-((t-380)%AL);u.atkL=dir<0}
 const by=g.uy*T+T;x.save();x.translate(ux+ox,by+oy);x.scale(sc,sc);x.translate(-ux,-by);
 if(oy<-2){x.save();x.globalAlpha=.3;x.fillStyle='#000';x.beginPath();x.ellipse(ux+ox,by-3-oy,11,3.5,0,0,7);x.restore()}
 window.__um=1;drawUnit(x,u,T);window.__um=0;x.restore()}
/* 2026-12-25 사용자 「궁극기 쓸 때 더 부드럽게」: 화면 어두워짐을 매끄러운 곡선(uSS)으로, 컷인 어두움(.55)에서 궁극기 어두움으로 끊기지 않게 이어 받음(g.cont), 끝날 때 0.6초에 걸쳐 밝아짐 */
const uSS=v=>v<=0?0:v>=1?1:v*v*(3-2*v);
function ufxFx(x,cv){if(!D||!D.ufx)return;const g=D.ufx,F=UFX[g.k],now=performance.now(),e=now-g.at;if(e>F.dur){D.ufx=null;document.body.classList.remove('ulting');return}
 const M=x.getTransform(),W=cv.width,H=cv.height,fade=e-(g.sk||0)<180?(e-(g.sk||0))/180:e>F.dur-900?uSS((F.dur-e)/900):1,dimA=e>F.dur-900?uSS((F.dur-e)/900):g.cont?1:uSS((e-(g.sk||0))/320),T=32,ux=g.ux*T+16,uy=g.uy*T+28,tx=g.tx*T+16,ty=g.ty*T+28,t=e-(F.nocut?0:UCUT),P=g.P;
 x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=dimA*(g.k==='samdo'?.78:g.k==='heartshot'?.25:.66);x.fillStyle=g.k==='samdo'?'#12040a':'#090712';x.fillRect(0,0,W,H);
 if(g.k==='samdo'&&t>1080&&t<1240){x.globalAlpha=(1-(t-1080)/160)*.55;x.fillStyle='#ff2030';x.fillRect(0,0,W,H)}
 x.restore();
 x.save();x.setTransform(M);try{ufx5Sc(x,g,ux,uy,tx,ty)}catch(_){}
 const u=D.units.find(z=>z.id===g.uid&&z.on);
 const drawMe=a=>{if(u){x.globalAlpha=a;drawUnit(x,u,T);x.globalAlpha=1}};
 if(t>=0){let cx0=ux,cy0=uy;if(g.k==='ishtar'){/* 2027-01-01 사용자 「활이니까 도트 앞에서」: 별비 원을 도트 발밑이 아니라 바라보는 쪽 바로 앞 1칸에(2칸은 너무 멀다 — 2027-01-01 사용자; 대상이 위아래면 반 칸만 따라감) */const dx=g.tx-g.ux,dy=(g.ty-g.uy)*T,sd=dx?Math.sign(dx):(u&&u.lf?-1:1);cx0=ux+sd*T*1.05;cy0=uy+Math.max(-T,Math.min(T,dy))*.15}ultCirc(x,u,t,e,F.dur,T,cx0,cy0,g.tx<g.ux);if(CIRK[g.k]);else
 if(g.k==='broadside'){pirateUlt(x,g,F,t,fade,T,ux,uy,'cast');pirateUlt(x,g,F,t,fade,T,ux,uy,'lock');pirateUlt(x,g,F,t,fade,T,ux,uy,'boom');ultMove(x,u,g,F,t,T);pirateUlt(x,g,F,t,fade,T,ux,uy,'fall')}else if(g.k==='encorest'){stageUlt(x,g,F,t,fade,T,ux,uy,'stage');stageUlt(x,g,F,t,fade,T,ux,uy,'hit');D.units.filter(z=>z.side==='a'&&z.on&&z.hp>0&&z.id!==g.uid&&(g.allies||[]).some(([ax,ay])=>ax===z.x&&ay===z.y)).sort((p,q)=>p.y-q.y).forEach(z=>drawUnit(x,z,T));stageUlt(x,g,F,t,fade,T,ux,uy,'buff');stageUlt(x,g,F,t,fade,T,ux,uy,'fw');ultMove(x,u,g,F,t,T);stageUlt(x,g,F,t,fade,T,ux,uy,'banner')}else if(SHEETU[g.k]){if(!F.ally)sheetUlt(x,g,F,t,fade,T,ux,uy);ultMove(x,u,g,F,t,T);if(F.ally)sheetUlt(x,g,F,t,fade,T,ux,uy)}else if(F.gen){const RING={};if(RING[g.k]){const im=GIMG('assets/fx/'+RING[g.k]+'.png?v=1');if(im.complete&&im.naturalWidth){const gr=Math.min(1,t/450),a=fade*(t>2200?Math.max(0,1-(t-2200)/400):1),w=T*5.2*(.5+.5*(1-Math.pow(1-gr,3))),h=w*im.naturalHeight/im.naturalWidth;x.save();x.imageSmoothingEnabled=true;x.globalAlpha=a;x.drawImage(im,ux-w/2,uy+8-h*(g.k==='spadeace'?.5:.85),w,h);x.globalCompositeOperation='lighter';x.globalAlpha=a*.2*(1+Math.sin(t/90));x.drawImage(im,ux-w/2,uy+8-h*(g.k==='spadeace'?.5:.85),w,h);x.restore();(g.foes||[]).forEach(([px,py],j)=>{const k=(t-900-j*80)/700;if(k<0||k>1.2)return;const w2=T*2.4*(.6+.4*Math.min(1,k*3)),h2=w2*im.naturalHeight/im.naturalWidth;x.save();x.globalAlpha=fade*(k>1?1-(k-1)/.2:1);x.drawImage(im,px*T+16-w2/2,py*T+30-h2*(g.k==='spadeace'?.5:.85),w2,h2);x.restore();if(k<.05)uShake(2)})}}genUlt(x,g,F,t,fade,T,ux,uy,tx,ty)}else if(g.k==='pompom'){
  glow(x,ux,uy-T*.6,T*2.6,'rgba(255,150,210,A)',fade*.6);
  uPose(x,'cutie_c',ux,uy+3-Math.abs(Math.sin(t/140))*3,.95,fade);
  for(let i=0;i<10;i++){const p=P[i],k=(t/900+p.a)%1,an=p.b*6.28;x.fillStyle=i%2?'#fff4b0':'#ffc0e4';x.globalAlpha=fade*(1-k);x.beginPath();x.arc(ux+Math.cos(an)*T*(1+k*1.6),uy-T*1.2-k*T*1.5+Math.sin(an)*T*.5,2.5,0,7);x.fill()}
  g.allies.forEach(([ax,ay],i)=>{const st=280+i*120,q=(t-st)/650;const ex=ax*T+16,ey=ay*T+12,sx=ux+T*.6,sy=uy-T*1.6;
   if(q>0&&q<1){const qq=uEase(q),px=sx+(ex-sx)*qq,py=sy+(ey-sy)*qq-Math.sin(q*Math.PI)*T*2.2;
    for(let j=1;j<6;j++){const qq2=uEase(Math.max(0,q-j*.04)),tx2=sx+(ex-sx)*qq2,ty2=sy+(ey-sy)*qq2-Math.sin(Math.max(0,q-j*.04)*Math.PI)*T*2.2;x.globalAlpha=fade*(.5-j*.08);x.fillStyle=j%2?'#ffd0ea':'#fff2a8';x.beginPath();x.arc(tx2,ty2,4-j*.5,0,7);x.fill()}
    uImg(x,'cutie_plush',px,py+T*.4,T*.7,fade,{rot:q*6.28*1.5,ay:.5})}
   if(q>=1){const z=(t-st-650)/700;if(z<1){for(let j=0;j<16;j++){const p=P[(j+i*16)%60],an=p.a*6.28,v=T*(1+p.b*1.6)*uEase(z),gy=z*z*T*1.4;x.globalAlpha=fade*(1-z);x.fillStyle=['#ff8ac8','#fff2a8','#a8e0ff','#c8ffb0'][j%4];x.save();x.translate(ex+Math.cos(an)*v,ey+Math.sin(an)*v*.7+gy);x.rotate(z*8+j);x.fillRect(-3,-1.5,6,3);x.restore()}
     x.globalAlpha=fade*(1-z);x.strokeStyle='#ff9ad2';x.lineWidth=3;x.beginPath();x.ellipse(ex,ey+16,8+z*22,3+z*8,0,0,7);x.stroke()}
    glow(x,ex,ey+6,T*.9,'rgba(255,140,200,A)',fade*(.35+.15*Math.sin(t/90)))}})}
 if(!CIRK[g.k]&&g.k==='ishtar'){
  // 발밑 마법진
  const cr=T*1.6*uEase(t/300);x.save();x.translate(ux,uy-2);x.scale(1,.45);x.rotate(t/900);x.globalCompositeOperation='lighter';x.globalAlpha=fade*.8;x.strokeStyle='#b89aff';x.lineWidth=2.5;x.beginPath();x.arc(0,0,cr,0,7);x.stroke();x.lineWidth=1.5;x.beginPath();x.arc(0,0,cr*.78,0,7);x.stroke();
  x.beginPath();for(let i=0;i<=5;i++){const a=i*Math.PI*.8;x.lineTo(Math.cos(a)*cr*.78,Math.sin(a)*cr*.78)}x.stroke();x.restore();
  glow(x,ux,uy-T*.8,T*2.4,'rgba(170,140,255,A)',fade*.55);
  for(let i=0;i<8;i++){const p=P[i],k=((t/1400)+p.a)%1;uImg(x,'gs_feather',ux+(p.b-.5)*T*4,uy-T*3+k*T*3.5,T*.7,fade*(1-k)*.9,{rot:p.c*6+k*3,ay:.5})}
  const shooting=t>480;uPose(x,shooting?'gs_shot':'gs_ch',ux,uy+3,shooting?.8:.6,fade,{flip:g.tx<g.ux});
  const dx=tx-ux,dy=ty-T*.5-(uy-T*.75),L=Math.hypot(dx,dy)||1,ang=Math.atan2(dy,dx),nx=-dy/L,ny=dx/L,bx0=ux+dx/L*T*.75,by0=uy-T*.75+dy/L*T*.75;
  const rs=(k,cx,cy,w,a,an,ax=.5,fl)=>{const im=UFXI(k);if(!im.complete||!im.naturalWidth||a<=0)return;const h=w*im.naturalHeight/im.naturalWidth;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=Math.min(1,a);x.imageSmoothingEnabled=true;x.translate(cx,cy);x.rotate(an);if(fl)x.scale(-1,1);x.drawImage(im,-w*ax,-h/2,w,h);x.restore()};
  // 빛의 활
  {let k,a=fade;if(t<480)k='is_bw'+Math.min(5,Math.floor(t/80));else if(t<1780){const ph=(t-500)%90;k=ph<45&&t<1760?'is_bw6':'is_bw5'}else k='is_bwr';if(t>2050)a*=Math.max(0,1-(t-2050)/300);
   const im=UFXI(k);if(im.complete&&im.naturalWidth){const h=T*2.8,w=h*im.naturalWidth/im.naturalHeight;rs(k,bx0+dx/L*T*.35,by0+dy/L*T*.35,w,a*.85*(t<120?t/120:1),ang,.62,1)}}
  // 연사 화살
  for(let i=0;i<14;i++){const st=500+i*90,p=(t-st)/150,sp=(P[i].a-.5)*T*.9;if(p<0||p>2.2)continue;const q=Math.min(1,p),ex=tx+nx*sp*.3,ey=ty-T*.5+ny*sp*.3,mx=(bx0+ex)/2+nx*sp,my=(by0+ey)/2+ny*sp;
   const bx=(1-q)*(1-q)*bx0+2*(1-q)*q*mx+q*q*ex,by=(1-q)*(1-q)*by0+2*(1-q)*q*my+q*q*ey,tdx=2*(1-q)*(mx-bx0)+2*q*(ex-mx),tdy=2*(1-q)*(my-by0)+2*q*(ey-my);
   if(p<1)rs(['is_ar0','is_ar1','is_ar2','is_ar3'][i%4],bx,by,T*1.7,fade,Math.atan2(tdy,tdx),.92);
   else{const z=(p-1)/1.2;if(z<.15&&!P[i].sh){P[i].sh=1;uShake(1.6)}rs('is_hit',ex+(P[i].b-.5)*T*.5,ey,T*(.9+z*.6),fade*(1-z)*.9,P[i].c*6)}}
  // 마지막 관통 일격
  if(t>1800){const z=(t-1800)/600;if(z<1){const gw=Math.min(1,(t-1800)/140),bl=L*1.15*gw;
    if(z<.7)rs('is_beam',bx0,by0,bl,fade*(z<.45?1:(.7-z)/.25),ang,0);
    if(t>1900){const z2=(t-1900)/500;glow(x,tx,ty-T*.5,T*2.8,'rgba(210,200,255,A)',fade*(1-z2));rs('is_hit',tx,ty-T*.5,T*(2+z2*1.4),fade*(1-z2),ang);if(!g.fb){g.fb=1;uShake(4)}}}}}
 if(!CIRK[g.k]&&g.k==='samdo'){
  const seq=['cs_a1','cs_a2','cs_a3','cs_a4','cs_a2','cs_a3'];
  if(t<300)for(let i=0;i<8;i++){const p=P[i],k=t/300;glow(x,ux+(p.a-.5)*T*1.6,uy-T*.4-k*T*(.5+p.b),T*(.5+p.c*.5),'rgba(120,20,40,A)',fade*(1-k))}
  for(let i=0;i<6;i++){const st=150+i*150,p=(t-st)/300;if(p<0||p>1)continue;const an=i*2.35+.5,ox=Math.cos(an)*T*1.1,oy=Math.sin(an)*T*.5,fl=ox>0;
   for(let j=3;j>=0;j--){uPose(x,seq[i],tx+ox+(fl?1:-1)*j*T*.3*(1-p),ty+oy+3,.75,fade*(j?(.22-j*.05):1)*(1-p*.6),{flip:fl})}
   x.save();x.globalCompositeOperation='lighter';x.lineCap='round';const a0=an+Math.PI*.6,sw=2.6*uEase(p*2.2),R=T*(1.2+p*.6);
   x.globalAlpha=fade*(1-p);x.strokeStyle='#ff2a3a';x.lineWidth=10*(1-p)+2;x.beginPath();x.arc(tx,ty-T*.5,R,a0,a0+sw);x.stroke();x.strokeStyle='#ffd0d4';x.lineWidth=3*(1-p)+.5;x.stroke();x.restore();
   if(p<.12&&!P[i].sh){P[i].sh=1;uShake(2.4)}}
  if(t>1060){const z=(t-1060)/700;if(z<1){uImg(x,'cs_end',tx,ty+T*.5,T*2.6*(.75+.25*uEase(z*3)),fade*(z<.7?1:(1-z)/.3));
    x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*(1-z);x.strokeStyle='#ff4050';for(let i=0;i<9;i++){const an=i/9*6.28+.3,r1=T*.6,r2=T*(1.6+P[i].a*1.6)*uEase(z*2);x.lineWidth=3*(1-z)+.5;x.beginPath();x.moveTo(tx+Math.cos(an)*r1,ty-T*.5+Math.sin(an)*r1*.6);x.lineTo(tx+Math.cos(an)*r2,ty-T*.5+Math.sin(an)*r2*.6);x.stroke()}x.restore();if(!g.fb){g.fb=1;uShake(5)}}}}
 if(!CIRK[g.k]&&g.k==='hwaryeon'){
  for(let i=0;i<14;i++){const p=P[i],k=((t/900)+p.a)%1;x.globalAlpha=fade*(1-k);x.fillStyle=i%3?'#ffb040':'#fff0a0';x.beginPath();x.arc(ux+(p.b-.5)*T*1.4,uy-k*T*2.2,1.8+p.c*1.6,0,7);x.fill()}
  glow(x,tx,ty-T*.5,T*(2.6+.3*Math.sin(t/60)),'rgba(255,120,30,A)',fade*.55);
  for(let i=0;i<16;i++){const st=200+i*90,p=(t-st)/230;if(p<0||p>1)continue;const fl=i%2,sc=1+.15*Math.sin(i*1.7);uPose(x,fl?'ber_f2':'ber_f1',tx+(fl?1:-1)*T*.3,ty+T*.45,.5/sc,fade*(p<.7?1:(1-p)/.3),{flip:i%4>1});
   if(p<.1&&!P[i].sh){P[i].sh=1;if(i%2)uShake(2)}
   for(let j=0;j<5;j++){const q=P[(i*5+j)%60],an=q.a*6.28,v=T*(.6+q.b*1.8)*p;x.globalAlpha=fade*(1-p);x.fillStyle=j%2?'#ffd070':'#ff7020';x.fillRect(tx+Math.cos(an)*v,ty-T*.5+Math.sin(an)*v*.6-p*T*.6,3,3)}}
  if(t>1700){const z=(t-1700)/600;if(z<1){glow(x,tx,ty-T*.5,T*4*uEase(z*2),'rgba(255,170,60,A)',fade*(1-z));uImg(x,'ber_f2',tx,ty+T*.8,T*3*(.8+.3*z),fade*(1-z)*.8,{add:1});if(!g.fb){g.fb=1;uShake(4.5)}}}}
 if(!CIRK[g.k]&&g.k==='vow')vowDraw(x,g,t,fade,T,ux,uy);
 if(g.k==='chainx')chainDraw(x,g,t,fade,T,ux,uy);
 if(g.k==='crystalw')nekoDraw(x,g,t,fade,T,ux,uy);
 if(g.k==='yinyang')talisDraw(x,g,t,fade,T,ux,uy);
 if(g.k==='rosebarr')brideDraw(x,g,t,fade,T,ux,uy,tx,ty);
 if(!CIRK[g.k]&&g.k==='icefort')iceDraw(x,g,t,fade,T,ux,uy);
 if(!CIRK[g.k]&&g.k==='kafheal'){
  const rr=T*2.3*uEase(t/400);for(let i=0;i<8;i++){const an=i/8*6.28+t/1400;uImg(x,'kaf_lily',ux+Math.cos(an)*rr,uy-4+Math.sin(an)*rr*.42+T*.35,T*.95,fade*uEase(t/400)*.95,{rot:an})}
  x.save();x.translate(ux,uy-4);x.scale(1,.42);x.globalCompositeOperation='lighter';x.globalAlpha=fade*.7*uEase(t/400);x.strokeStyle='#c8ffe8';x.lineWidth=2;x.beginPath();x.arc(0,0,rr*.9,0,7);x.stroke();x.beginPath();x.arc(0,0,rr*1.15,0,7);x.stroke();x.restore();
  glow(x,ux,uy-T*.8,T*3,'rgba(190,255,225,A)',fade*.5);
  uPose(x,'kaf_c',ux,uy+3,.8,fade);
  for(let i=0;i<16;i++){const p=P[i],k=((t-200)/1600+p.a)%1;if(t<200)continue;uImg(x,'kaf_lily',ux+(p.b-.5)*T*8,uy-T*4+k*T*6,T*(.35+p.c*.3),fade*Math.min(1,(1-k)*2)*.85,{rot:k*4+p.d*6,ay:.5})}
  g.allies.forEach(([ax,ay],i)=>{const st=450+i*70,p=(t-st)/500;if(p<=0)return;const cx=ax*T+16,cy=ay*T+12,r=T*.8*uEase(p)*(1+.03*Math.sin(t/120+i));
   if(p<1.2){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade*Math.max(0,1-p/1.2)*.8;const lg=x.createLinearGradient(0,cy-T*3,0,cy+T*.6);lg.addColorStop(0,'rgba(200,255,230,0)');lg.addColorStop(1,'rgba(200,255,230,.9)');x.fillStyle=lg;x.fillRect(cx-T*.45,cy-T*3,T*.9,T*3.6);x.restore()}
   x.save();x.globalAlpha=fade*Math.min(1,p);const gr=x.createRadialGradient(cx-r*.3,cy-r*.35,r*.08,cx,cy,r);gr.addColorStop(0,'rgba(255,255,255,.65)');gr.addColorStop(.5,'rgba(190,245,225,.12)');gr.addColorStop(.82,'rgba(170,220,255,.28)');gr.addColorStop(1,'rgba(230,200,255,.7)');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.strokeStyle='rgba(240,255,250,.85)';x.lineWidth=1.4;x.stroke();
   x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.ellipse(cx-r*.38,cy-r*.42,r*.18,r*.09,-.6,0,7);x.fill();x.restore()})}
 }
 if(CIRK[g.k]){window.__um=1;drawMe(fade);window.__um=0;hitGif(x,u,g,t,F.dur,e,T);jeoArrow(x,u,g,t,F.dur,e,T)}else if(!['vow','pompom','ishtar','kafheal','chainx','icefort','crystalw','yinyang','rosebarr'].includes(g.k))drawMe(fade);
 x.restore();
 x.save();x.setTransform(1,0,0,1,0,0);
 if(t>0){const k=Math.min(1,t/300);x.globalAlpha=fade*k;x.textAlign='center';const s=Math.min(W,H)/700;x.font=`900 ${Math.round(34*s)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.lineWidth=6*s;x.strokeStyle='#0a0610';const nm=typeof g.n==='string'&&g.n||F.n; /* g.n(숫자)은 맞은 횟수라 이름으로 쓰지 않음 */x.strokeText(nm,W/2,H*.13);x.fillStyle=F.col;x.fillText(nm,W/2,H*.13)}

 if(!F.nocut)ufxCut(x,W,H,F,e,g.uid);x.restore()}
const CIRK={allbless:1,crimsonwave:1,labinvent:1,aquaspear:1,teddyhug:1,supplydrop:1,holysmash:1,sproutward:1,moonstrike:1,specialcheer:1,lazynap:1,lazywake:1,shadowfinale:1,rainbowcanvas:1,summerwave:1,fandance:1,foxwind:1,sakurablessing:1,lilyoath:1,foxfan:1,gentleward:1,bearward:1,rapidshot:1,hwaryeon:1,samdo:1,ishtar:1,vow:1,kafheal:1,heartshot:1,shadowmark:1,goldmelody:1,spadeace:1,icefort:1};
for(const k in CIRK){const F=UFX[k];if(F)F.dur=(F.nocut?0:UCUT)+3600}
const CIRC={"allr":[138,169,12,0.97,1.0],"allr_dome":[168,199,13,0.985,1.0],"teddy":[303,224,6,0.97,0.95],"teddy_dome":[282,234,6,0.97,0.95],"pack":[236,174,7,0.97,1.0],"pack_dome":[268,120,8,0.97,1.0],"crus":[252,174,8,0.97,0.95],"crus_dome":[330,154,7,0.97,1.0],"sprout":[296,154,7,0.97,1.0],"sprout_dome":[303,149,7,0.97,1.0],"moon":[235,144,8,0.97,0.95],"moon_dome":[285,164,8,0.97,1.0],"crim":[370,204,7,0.97,0.95],"labd":[246,148,8,0.97,1.0],"labd_dome":[291,166,8,0.97,1.0],"crim_dome":[335,159,7,0.97,1.0],"aqua":[297,151,7,0.97,1.0],"aqua_dome":[296,167,8,0.97,1.0],"cheer":[428,255,12,0.996,0.8],"lazy":[200,138,5,0.964,0.6],"lazy2":[234,167,10,0.97,0.7],"lazy_dome":[234,167,9,0.97,0.957],"agent":[217,145,15,0.993,0.75],"shushu":[125,125,24,0.992,0.6],"beach":[190,155,16,0.994,0.8],"dancer":[196,195,16,0.995,0.6],"spear":[249,162,18,0.994,1.164],"miko":[385,270,16,0.985,0.55],"knight3":[452,256,8,0.9,0.418],"gumiho":[364,263,16,0.93,0.838],"ber":[207,192,16,0.881,0.961],"bluff":[265,164,16,0.83,0.925],"noel":[232,176,16,0.828,0.991],"chunsik":[255,167,16,0.833,0.961],"seokju":[213,197,16,0.884,0.934],"gungsung":[258,168,16,0.834,0.95],"mudi":[266,164,16,0.83,0.921],"assn":[255,159,16,0.826,0.949],"jeogyeok":[211,202,16,0.887,0.943],"kafne":[260,158,16,0.823,0.942],"kokyo":[232,160,16,0.835,0.996],"tissue":[256,152,16,0.817,0.953],"doya":[258,187,16,0.844,0.992],"kokyo_dome":[269,179,16,0.818,0.829],"kafne_dome":[269,179,16,0.792,0.978],"butler_dome":[150,97,7,0.83,0.94],"butler":[153,157,7,0.841,0.948],"bear_dome":[226,162,16,0.818,0.942],"fairy":[255,177,16,0.824,0.898],"bear":[226,162,16,0.818,0.942]};
const CFLIP={gungsung:1};
/* 적 피격 GIF: [프레임w,h,n,발밑y비율,폭비율] — 시전자→대상 방향(오른쪽 기준) */
const HITFX={teddy:[261,144,6,0.95,0.9,'dash',1400,80],crus:[263,154,7,0.95,0.85,'place',1300,85],moon:[279,164,7,0.95,0.85,'place',1300,85],crim:[274,149,7,0.95,0.85,'place',1300,85],labd:[279,142,7,0.95,0.9,'place',1400,85],aqua:[384,235,7,0.95,0.9,'place',1500,85],cheer:[201,153,7,.6,.9,'place',1300,75],agent:[116,95,13,.989,.9,'fox',1300,70],shushu:[125,117,12,.983,.9,'fox',1800,70],beach:[125,90,12,.989,.9,'fox',3000,70],dancer:[208,142,8,.979,.9,'fox',1300,90],spear:[125,82,12,.939,.9,'dash',1900,60],knight3:[426,256,4,.95,.512,'fox',1300,110],gumiho:[253,161,16,.94,.704,'fox',1500,80],bluff:[290,193,16,.846,.99,'throw',420,110],doya:[181,118,16,.808,.994,'place',880,130]};
/* 저격: 하트 화살 발사 → 대상 명중 폭발 */
/* 하트 에이스 저격: 스코프로 락온한 대상에게 화살이 날아가 맞는 순간 피해 (11-combat-core heartshot → heartLock) */
function heartLock(u,t){const atk=u.atk,u5=D.u5on||0;ufxStart('heartshot',u,t,{tgt:t.id});let done=0;
 const go=()=>{if(done||!D)return;done=1;let tg=D.units.find(z=>z.id===t.id&&z.on&&z.hp>0);if(!tg)tg=onMap('e').filter(z=>z.hp>0&&cheb(z,u)<=12).sort((a,b)=>cheb(a,u)-cheb(b,u))[0];if(!tg||!u.on||u.hp<=0)return;
  const a0=u.atk;u.atk=atk;D.skillHit=u.side==='a';D.u5on=u5;try{withB(u,12,0,2,()=>{hit(u,tg,2.8,{crit:.3});if(tg.hp<=0){u.gauge=Math.min(100,(u.gauge||0)+50);log('하트 에이스 저격 처치! 게이지 50% 회복')}})}finally{u.atk=a0;D.skillHit=false;D.u5on=0}
  try{SFX.play('hit')}catch(e){}reap();hud();draw()};
 if(D.ufx)D.ufx.hitFn=go;setTimeout(go,(window.__noCut?0:UCUT)+2300)}
function jeoArrow(x,u,g,t,dur,e,T){if(!(u&&u.m&&u.m.uq==='jeogyeok'))return;
 if(g.tgt&&!g.jhit){const z=D.units.find(q=>q.id===g.tgt&&q.on&&q.hp>0);if(z){g.tx=z.x;g.ty=z.y}}const A=GIMG('assets/fx/circ/jeo_arrow.png?v=1'),Hm=GIMG('assets/fx/circ/jeo_hit.png?v=1');if(!A.complete||!A.naturalWidth||!Hm.complete||!Hm.naturalWidth)return;
 const SH=1500,FL=320,dir=g.tx>=g.ux?1:-1,bx=g.ux*T+16+dir*T*.34,by=g.uy*T+30-T*.62,ex=g.tx*T+16,ey=g.ty*T+30-T*.55,ang=Math.atan2(ey-by,ex-bx),out=Math.min(1,Math.max(0,(dur-e)/400)),afw=A.naturalWidth/8,afh=A.naturalHeight,aw=T*2.4,ah=aw*afh/afw;
 // 장전: 활에 화살이 걸리고 당겨짐
 if(t>=250&&t<SH){const k=Math.min(1,(t-250)/700),pull=T*.35*uEase(k);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=out*(.35+.45*k*(.7+.3*Math.sin(t/50)));const r=T*(.3+.4*k);const gr=x.createRadialGradient(bx,by,0,bx,by,r);gr.addColorStop(0,'rgba(255,235,245,1)');gr.addColorStop(1,'rgba(255,60,120,0)');x.fillStyle=gr;x.beginPath();x.arc(bx,by,r,0,7);x.fill();x.restore();
  x.save();x.imageSmoothingEnabled=true;x.globalAlpha=out*Math.min(1,(t-250)/150);x.translate(bx,by);x.rotate(ang);x.drawImage(A,(Math.floor(t/70)%8)*afw,0,afw,afh,-aw*.955+T*.55-pull,-ah*.41,aw,ah);x.restore()}
 // 발사
 const q=t-SH;if(q>=0&&q<FL){const p=q/FL,pp=p*p,cx=bx+(ex-bx)*pp,cy=by+(ey-by)*pp;
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=out*.55;x.strokeStyle='#ff6a9a';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(bx,by);x.lineTo(cx,cy);x.stroke();x.globalAlpha=out;x.strokeStyle='#fff0f4';x.lineWidth=2;x.beginPath();x.moveTo(bx+(cx-bx)*.5,by+(cy-by)*.5);x.lineTo(cx,cy);x.stroke();x.restore();
  x.save();x.imageSmoothingEnabled=true;x.globalAlpha=out;x.translate(cx,cy);x.rotate(ang);x.drawImage(A,(Math.floor(q/45)%8)*afw,0,afw,afh,-aw*1.25*.955,-ah*1.25*.41,aw*1.25,ah*1.25);x.restore()}
 const hq=q-FL;if(hq>=0){if(!g.jhit){g.jhit=1;try{D.shake={at:performance.now(),amp:13}}catch(_){}if(g.hitFn)setTimeout(g.hitFn,0)}
  const fw=Hm.naturalWidth/8,fh=Hm.naturalHeight,fi=Math.floor(hq/120);if(fi<8){const w=T*4.4,h=w*fh/fw;x.save();x.imageSmoothingEnabled=true;x.globalAlpha=out;fxMix(x,Hm,8,fi,Math.min(7,fi+1),hq/120-fi,ex-w/2,ey-h*.52,w,h);x.globalCompositeOperation='lighter';x.globalAlpha=out*.35;fxMix(x,Hm,8,fi,Math.min(7,fi+1),hq/120-fi,ex-w/2,ey-h*.52,w,h);x.restore()}}
 // 스코프 (닐 스나이핑 오마주)
 const M=x.getTransform(),W=x.canvas.width,H=x.canvas.height,sp=(wx,wy)=>{const p=M.transformPoint(new DOMPoint(wx,wy));return[p.x,p.y]},[ux2,uy2]=sp(g.ux*T+16,g.uy*T+14),[tx2,ty2]=sp(ex,ey);
 const sIn=uEase(Math.min(1,t/300)),sOut=q<0?0:uEase(Math.min(1,q/220)),vis=sIn*(1-sOut);
 if(vis>0){const pan=uEase(Math.min(1,Math.max(0,(t-300)/800))),cx=ux2+(tx2-ux2)*pan+Math.sin(t/170)*(1-pan)*6,cy=uy2+(ty2-uy2)*pan+Math.cos(t/210)*(1-pan)*6,R=Math.min(W,H)*.34*(.85+.15*sIn),lock=Math.max(0,Math.min(1,(t-1100)/350));
  x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=vis*out;
  x.fillStyle='rgba(0,0,0,.93)';x.beginPath();x.rect(0,0,W,H);x.moveTo(cx+R,cy);x.arc(cx,cy,R,0,Math.PI*2,true);x.fill('evenodd');
  const vg=x.createRadialGradient(cx,cy,R*.6,cx,cy,R);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=vg;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
  const bz=x.createLinearGradient(cx-R,cy-R,cx+R,cy+R);bz.addColorStop(0,'#f4f4f4');bz.addColorStop(.5,'#8a8a90');bz.addColorStop(1,'#e8e8ec');x.strokeStyle=bz;x.lineWidth=R*.07;x.beginPath();x.arc(cx,cy,R+R*.03,0,7);x.stroke();x.strokeStyle='#2a2a2e';x.lineWidth=2;x.beginPath();x.arc(cx,cy,R-1,0,7);x.stroke();
  x.strokeStyle='rgba(10,10,10,.85)';x.lineWidth=2;x.beginPath();x.moveTo(cx,cy-R);x.lineTo(cx,cy+R);x.moveTo(cx-R,cy);x.lineTo(cx+R,cy);x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(cx,cy+R*.55);x.lineTo(cx,cy+R);x.stroke();
  const rr=R*(.42-.12*uEase(lock)),col=lock>=1?(Math.floor(t/60)%2?'#ff3a3a':'#ffd23a'):'#ffb020';x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=9;x.beginPath();x.arc(cx,cy,rr,0,7);x.stroke();x.strokeStyle=col;x.lineWidth=5;x.beginPath();x.arc(cx,cy,rr,0,7);x.stroke();
  x.lineWidth=6;for(const [a,b] of [[0,-1],[0,1],[-1,0],[1,0]]){x.beginPath();x.moveTo(cx+a*rr*.72,cy+b*rr*.72);x.lineTo(cx+a*rr*1.28,cy+b*rr*1.28);x.stroke()}
  if(lock>0){x.globalAlpha=vis*out*lock;x.fillStyle=col;x.font=`900 ${Math.round(R*.09)}px "Nanum Gothic",sans-serif`;x.textAlign='center';x.fillText('LOCK ON',cx,cy-rr-R*.1)}
  x.restore()}
 if(q>=0&&q<320){x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=(q<60?uSS(q/60):1-uSS((q-60)/260))*.6;x.fillStyle='#fff';x.fillRect(0,0,W,H);x.restore()}/* 2027-01-01 저격 명중 번쩍임: 한 번에 하얘지지 않게 0.06초에 올라 0.26초에 빠짐 */
 if(hq>=0&&hq<380){const k=hq/380;x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=(1-k)*(1-k)*.45;x.fillStyle='#ff5a8a';x.fillRect(0,0,W,H);x.restore()}}
/* 이펙트 그림 장면 사이를 이어 그리기: i번째 → j번째 그림을 k(0~1)만큼 섞어요. 그냥 겹치면 중간에 어두워지므로 작은 캔버스에서 더해(lighter) 만든 뒤 한 번에 그려요.
   gy = 바닥(발밑) 세로 비율. 주면 두 그림의 폭 차이만큼 바닥을 기준으로 크기도 이어져요(커지는 마법진이 툭 커지지 않게) */
const FXMB={c:null,m:new Map()},FXMP=.22;
function fxMixW(im,n){const K=im.src;let a=FXMB.m.get(K);if(a)return a;a=null;try{const s=Math.min(1,64*n/im.naturalWidth),fw=Math.max(8,Math.round(im.naturalWidth/n*s)),fh=Math.max(8,Math.round(im.naturalHeight*s)),c=document.createElement('canvas');c.width=fw*n;c.height=fh;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,fw*n,fh);const d=g.getImageData(0,0,fw*n,fh).data;
  a=Array.from({length:n},(_,f)=>{let l=fw,r=-1;for(let X=0;X<fw;X++){let q=0;for(let y=0;y<fh;y++)if(d[(y*fw*n+f*fw+X)*4+3]>70)q++;if(q>1){if(X<l)l=X;r=X}}return r<l?0:(r-l+1)/fw})}catch(e){}
 if(!a)a=Array(n).fill(0);FXMB.m.set(K,a);return a}
function fxMix(x,im,n,i,j,k,dx,dy,dw,dh,gy){const sw=im.naturalWidth/n,sh=im.naturalHeight;k=Math.max(0,Math.min(1,k));k=k*k*(3-2*k);
 if(i===j||k<.004){x.drawImage(im,i*sw,0,sw,sh,dx,dy,dw,dh);return}
 if(k>.996){x.drawImage(im,j*sw,0,sw,sh,dx,dy,dw,dh);return}
 let ra=1,rb=1;if(gy!=null){const w=fxMixW(im,n),a=w[i],b=w[j];if(a>.1&&b>.1){const q=Math.max(.72,Math.min(1.38,b/a));ra=1+(q-1)*k;rb=ra/q}}
 const c=FXMB.c||(FXMB.c=document.createElement('canvas')),px=Math.ceil(sw*FXMP),py=Math.ceil(sh*FXMP),W=Math.ceil(sw)+px*2,H=sh+py*2;if(c.width<W||c.height<H){c.width=Math.max(c.width,W);c.height=Math.max(c.height,H)}
 const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,c.width,c.height);g.imageSmoothingEnabled=true;g.globalCompositeOperation='lighter';
 const put=(f,s,a)=>{const G=gy==null?.5:gy;g.globalAlpha=a;g.drawImage(im,f*sw,0,sw,sh,px+sw/2-sw*s/2,py+sh*G-sh*G*s,sw*s,sh*s)};put(i,ra,1-k);put(j,rb,k);
 x.drawImage(c,0,0,W,H,dx-px*dw/sw,dy-py*dh/sh,W*dw/sw,H*dh/sh)}
/* 바닥에 깔리는 이펙트의 '땅' 높이(칸 높이 비율) — 바닥 원의 가운데가 발밑에 오게. 여기 없으면 CIRC·HITFX 의 원래 값.
   2026-12-28 사용자 「배경으로 깔리는 스킬 위치가 너무 높다」: 원의 아래 끝이 발에 맞춰져 있어 통째로 떠 보였음 */
const CGY={cyber:0.64,allr:0.79,teddy:0.84,pack:0.85,crus:0.82,sprout:0.74,moon:0.85,crim:0.83,labd:0.84,aqua:0.74,cheer:0.82,lazy:0.87,lazy2:0.82,agent:0.76,shushu:0.845,beach:0.89,dancer:0.86,spear:0.83,miko:0.81,knight3:0.68,gumiho:0.84,ber:0.82,bluff:0.78,noel:0.75,chunsik:0.8,seokju:0.8,gungsung:0.76,mudi:0.76,kafne:0.8,kokyo:0.8,tissue:0.78,doya:0.8,butler:0.79,fairy:0.776,bear:0.78,raphael:0.79,ai:0.715,parade:0.715,balloon:0.74,lotteb:0.74,uniform:0.735,gym:0.695,angel4:0.72,rapper:0.645,hanbok:0.69,kail5:0.79,rina5:0.82,icemage:0.66,detect:0.68,dino:0.71,brief:0.675,san:0.72,fight:0.63,ballet:0.7,skate:0.67,windsw:0.705,banana:0.62,ramen:0.7,reflect:0.7,shark:0.685,wbride:0.72,sherlock:0.72,trot:0.585,gamer:0.73,chefb:0.72,archb:0.68,moonmg:0.62,cupid:0.64,tuxgun:0.64,pierrot:0.715,a20:0.6};
const HGY={bluff:0.775,raphael:0.72,scholar:0.69,rapper:0.7,hanbok:0.75,kail5:0.74,rina5:0.74,icemage:0.74,detect:0.68,dino:0.7,san:0.74,ballet:0.74,skate:0.74,windsw:0.755,banana:0.64,ramen:0.73,reflect:0.755,shark:0.755,wbride:0.7,pierrot:0.72,a20:0.56,gumiho:0.84,agent:0.75,shushu:0.86,beach:0.9,dancer:0.85,crus:0.87,moon:0.86,crim:0.86,labd:0.89,aqua:0.87};
/* 2026-12-31 베르 「천화난무」 사용자 「멋진 칼 떨어지고 화면 흔들리는 연출」:
   0~0.48초 대상 위 하늘에 붉은·금빛 마법진이 열리고 칼(받은 칼 그림, 칼끝 아래)이 빛나며 나타나 떠 있음 + 바닥 붉은 표식 좁혀짐 →
   0.48~0.6초 칼이 꽂히듯 내리꽂힘(빛 꼬리 = 27번 선) → 0.6초 꽂힘: 0.12초 멈칫 + 큰 흔들림 + 흰 번쩍임 + 바닥 폭발 그림(33번: 빛기둥·갈라짐·파편·꽃잎) → 칼은 꽂힌 채 숨 쉬듯 빛나다 위로 흩어짐. 데미지 숫자는 꽂히는 순간 한꺼번에.
   c=[-,-,-,-,-,'drop',시작ms] */
function swingFx(x,g,t,dur,e,T,c){const s0=c[6],q=t-s0,out=uSS((dur-e)/600);if(q<0)return;
 const sim=GIMG('assets/fx/circ/ber_sword.webp?v=2'),lim=GIMG('assets/fx/circ/ber_iai16.webp?v=1'),cim=GIMG('assets/fx/circ/ber_cut21.webp?v=1'),pim=GIMG('assets/fx/circ/ber_petal29.webp?v=1');
 const cv=x.canvas,W=cv.width,H=cv.height,tx=g.tx*T+16,ty=g.ty*T+26,APP=480,HIT=600,LN=16,now=performance.now();
 const SL=T*4.4,SH=sim.naturalWidth?SL*sim.naturalHeight/sim.naturalWidth:SL*.3,topW=x.getTransform().inverse().transformPoint(new DOMPoint(0,H*.07)).y,hovY=Math.max(ty-T*4.6,topW+SL);   // 칼 4.4칸, 화면 안에 보이게 떠 있음   // 칼 4.4칸, 대상 4.6칸 위에 떠 있음
 if(!g.dpS){g.dpS=1;let s=11;g.cr=Array.from({length:8},(_,i)=>{s=(s*9301+49297)%233280;const r=s/233280;return{a:i/8*6.283+r*.5,l:.9+r*.9}})}
 // 어두워짐
 {const a=q<300?q/300:q<1000?1:Math.max(0,1-(q-1000)/500);if(a>0){x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=out*a*.45;x.fillStyle='#07020a';x.fillRect(0,0,W,H);x.restore()}}
 // 바닥 표식
 if(q<HIT+150){const k=Math.min(1,q/HIT),r=T*(1.7-0.8*k);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=out*(q<HIT?.3+.6*k:Math.max(0,1-(q-HIT)/150));x.strokeStyle='#ff2a3a';x.lineWidth=2+2.5*k;x.beginPath();x.ellipse(tx,ty,r,r*.38,0,0,7);x.stroke();x.globalAlpha*=.5;x.beginPath();x.ellipse(tx,ty,r*.55,r*.21,0,0,7);x.stroke();x.restore()}
 // 하늘 마법진(칼이 나오는 자리)
 if(q<HIT+250){const k=Math.min(1,q/260),fa=q<HIT?1:Math.max(0,1-(q-HIT)/250),R=T*1.5*(.4+.6*uEase(k)),cy=hovY-SL*.95;x.save();x.globalCompositeOperation='lighter';x.translate(tx,cy);x.scale(1,.42);x.rotate(q/500);
  x.globalAlpha=out*fa*.85;x.strokeStyle='#ffcf70';x.lineWidth=3;x.beginPath();x.arc(0,0,R,0,7);x.stroke();x.strokeStyle='#ff4050';x.lineWidth=2;x.beginPath();x.arc(0,0,R*.74,0,7);x.stroke();
  for(let i=0;i<8;i++){const a=i/8*6.283;x.beginPath();x.moveTo(Math.cos(a)*R*.74,Math.sin(a)*R*.74);x.lineTo(Math.cos(a)*R*1.12,Math.sin(a)*R*1.12);x.stroke()}
  const gl=x.createRadialGradient(0,0,0,0,0,R*1.2);gl.addColorStop(0,'rgba(255,200,140,.55)');gl.addColorStop(1,'rgba(255,40,60,0)');x.globalAlpha=out*fa*.7;x.fillStyle=gl;x.beginPath();x.arc(0,0,R*1.2,0,7);x.fill();x.restore()}
 // 칼 위치
 let tipY,sc=1,al=1;if(q<APP){const k=q/APP;tipY=hovY+Math.sin(q/90)*T*.04;al=Math.min(1,q/220);sc=.85+.15*uEase(k)}else if(q<HIT){const k=(q-APP)/(HIT-APP);tipY=hovY+(ty+T*.3-hovY)*k*k*k}else tipY=ty+T*.3;
 if(sim.complete&&sim.naturalWidth){
  if(lim.complete&&lim.naturalWidth&&q>=APP&&q<HIT+220){const fa=q<HIT?1:1-(q-HIT)/220,len=Math.max(T,tipY-(hovY-SL)),lw=lim.naturalWidth/LN,lh=lim.naturalHeight;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=out*fa;x.translate(tx,tipY-SL*.3);x.rotate(Math.PI/2);x.drawImage(lim,6*lw,0,lw,lh,-len,-T*.7,len,T*1.4);x.restore()}
  const fade=q<1350?1:Math.max(0,1-(q-1350)/350),lift=q<1350?0:(q-1350)/350*T*1.2,SLs=SL*sc,SHs=SH*sc;
  x.save();x.globalAlpha=out*fade*al;x.translate(tx,tipY-lift);x.rotate(Math.PI/2);x.imageSmoothingEnabled=true;x.drawImage(sim,-SLs*.98,-SHs/2,SLs,SHs);
  const glow=q<APP?.35+.25*Math.sin(q/60):q<HIT?.6:q<HIT+500?.9*(1-(q-HIT)/500)+.15:.15+.12*Math.sin(q/120);x.globalCompositeOperation='lighter';x.globalAlpha=out*fade*al*glow;x.drawImage(sim,-SLs*.98,-SHs/2,SLs,SHs);x.restore()}
 // 꽂힘
 const k=q-HIT;if(k>=0){if(!g.dpH){g.dpH=1;try{D.shake={at:now,amp:16};D.hs=now+120;D.wf=now+120;(D.hsp=D.hsp||[]).push({x:tx,y:ty-T*.2,at:now,row:2,s:2.2,r:0});fxBurst(tx,ty-T*.2,['#ffd070','#ff5030','#ffffff'],14,T*2,600,0,90,3);SFX.play('boom');setTimeout(()=>{try{SFX.play('heavy')}catch(_){}},90)}catch(_){}}
  // 바닥에 꽂힐 때 터지는 그림(33번 ber_imp21: 장면마다 원 가운데=칼끝 자리를 칸 (50%,73%)에 맞춤)
  const iim=GIMG('assets/fx/circ/ber_imp21.webp?v=2');if(iim.complete&&iim.naturalWidth){const IN=21,f=k/42;if(f<IN){const fi=Math.floor(f),cw=T*4.4;x.save();x.globalAlpha=out*(f>IN-4?(IN-f)/4:1);fxMix(x,iim,IN,fi,Math.min(IN-1,fi+1),f-fi,tx-cw*.5,ty-cw*.734,cw,cw);x.globalCompositeOperation='lighter';x.globalAlpha*=k<200?.5*(1-k/200):0;if(k<200)fxMix(x,iim,IN,fi,Math.min(IN-1,fi+1),f-fi,tx-cw*.5,ty-cw*.734,cw,cw);x.restore()}}}}
/* 2026-12-31 요원대머리 「섀도우 피날레」 = 데드아이: 발밑 조준원(CIRC) + 적마다 해골 표식이 차오름(22번) → 차례로 총구 섬광(24번)·탄선 → 해골 깨짐 */
function deadFx(x,g,t,dur,e,T,c){const SHOT=c[6],GAP=c[7]||90,q=t,out=uSS((dur-e)/600);if(q<0)return;
 const sk=GIMG('assets/fx/circ/agent_skull21.webp?v=1'),mz=GIMG('assets/fx/circ/agent_muz21.webp?v=1'),N=21,now=performance.now();
 const L=g.foes&&g.foes.length?g.foes:[[g.tx,g.ty]],sx=(g.ux!=null?g.ux:L[0][0])*T+16,sy=(g.uy!=null?g.uy:L[0][1])*T+24-T*.55;
 L.forEach(([px,py],i)=>{const tx=px*T+16,ty=py*T+24,hy=ty-T*1.25,st=SHOT+i*GAP,d=q-st;
  // 해골: 200ms부터 차오름(0→16장면), 쏘기 전까지 깜빡이며 유지, 맞으면 16→20 깨짐
  if(sk.complete&&sk.naturalWidth&&q>=150){let f,a=out;if(d<0){f=Math.min(16,(q-150)/(SHOT-350)*16);a*=Math.min(1,(q-150)/200);if(f>=16)a*=.85+.15*Math.sin(q/45)}else{f=16+d/60;if(f>=N-1){const z=(d-4*60)/300;if(z>=1)return;a*=1-uSS(z);f=N-1}}
   const fi=Math.floor(f),w=T*1.5;x.save();x.globalAlpha=a;fxMix(x,sk,N,fi,Math.min(N-1,fi+1),f-fi,tx-w/2,hy-w/2,w,w);if(d<0&&f>=16){x.globalCompositeOperation='lighter';x.globalAlpha=a*.35;fxMix(x,sk,N,16,16,0,tx-w/2,hy-w/2,w,w)}x.restore()}
  if(d<0)return;
  // 총구 섬광: 요원 손 앞에서 대상 쪽으로
  if(mz.complete&&mz.naturalWidth&&d<N*28){const f=d/28,fi=Math.floor(f),an=Math.atan2(ty-T*.4-sy,tx-sx),mw=T*2.6,mh=mw*mz.naturalHeight/(mz.naturalWidth/N);x.save();x.globalAlpha=out*(f>N-5?(N-f)/5:1);x.translate(sx+Math.cos(an)*T*.35,sy+Math.sin(an)*T*.35);if(Math.abs(an)>Math.PI/2){x.scale(-1,1);x.rotate(Math.PI-an)}else x.rotate(an);fxMix(x,mz,N,fi,Math.min(N-1,fi+1),f-fi,-mw*.234,-mh*.5,mw,mh);x.restore()}
  // 탄선
  if(d<110){const k=d/110;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=out*(1-k);x.strokeStyle='#f4d8ff';x.lineWidth=3*(1-k)+1;x.shadowColor='#c060ff';x.shadowBlur=12;x.beginPath();x.moveTo(sx,sy);x.lineTo(tx,ty-T*.4);x.stroke();x.restore()}
  if(!g['de'+i]){g['de'+i]=1;try{(D.hsp=D.hsp||[]).push({x:tx,y:ty-T*.4,at:now,row:6,s:1.5,r:0});fxBurst(tx,hy,['#d070ff','#f4e0ff','#ffffff'],8,T*1.1,420);uShake(i?2:3.2);SFX.play(i%2?'hit':'crit')}catch(_){}}})}
function hitGif(x,u,g,t,dur,e,T){const k=u&&u.m&&(uq5(u.m)?uqK(u.m):u.m.uq),c=k&&HITFX[k];if(!c)return;const im=GIMG('assets/fx/circ/'+k+'_hit.png?v=2');if(!im.complete||!im.naturalWidth)return;if(c[5]==='drop'){try{swingFx(x,g,t,dur,e,T,c)}catch(_){}return}if(c[5]==='deadeye'){try{deadFx(x,g,t,dur,e,T,c)}catch(_){}return}const [fw,fh,n,cy0,cf]=c,cy=HGY[k]||cy0,sw=im.naturalWidth/n,L=g.foes&&g.foes.length?g.foes:[[g.tx,g.ty]],out0=uSS((dur-e)/600);
 const md=c[5],s0=c[6],ft=c[7],RP=md==='rapid',LL=RP?Array.from({length:c[8]||8},()=>L[0]):L;/* 2026-12-31 'rapid': 대상 하나에 검격을 c[8]번 연달아(베르) */LL.forEach(([px,py],i)=>{const st=s0+i*(md==='place'||md==='fox'?0:md==='dash'?140:RP?170:160),q=t-st;if(q<0)return;let fi=Math.floor(q/ft),tl=1;if(fi>=n){const z=(q-n*ft)/420;if(z>=1)return;tl=1-uSS(z);fi=n-1}const fj=Math.min(n-1,fi+1),fk=tl<1?0:q/ft-fi,out=out0*tl;const dw=(md==='place'?T*2.6:T*3.4)/cf,dh=dw*fh/fw;x.save();x.imageSmoothingEnabled=true;x.globalAlpha=out*Math.min(1,q/120);if(md==='dash'||RP){if(RP){const pim=GIMG('assets/fx/circ/ber_petal29.webp?v=1'),qh=q-n*ft*.62,PN=29,PF=18;if(qh>=0&&qh<PN*PF&&pim.complete&&pim.naturalWidth){const pf=Math.floor(qh/PF),pw=T*2.2;x.save();x.globalAlpha=out0*.9;fxMix(x,pim,PN,pf,Math.min(PN-1,pf+1),qh/PF-pf,px*T+16+(i%2?-1:1)*T*.15-pw/2,py*T+10+(i%3-1)*T*.2-pw/2,pw,pw);x.restore()}}/* 베르 검격이 대상에 닿을 때마다 장미 꽃잎 터짐 */const DU=n*ft,k=Math.min(1,q/DU),sx=(g.ux!=null?g.ux:px)*T+16,sy=(g.uy!=null?g.uy:py)*T+24-(RP?T*1.1:0),tx=px*T+16,ty=py*T+24+(RP?(i%3-1)*T*.22:0),dx=tx-sx,dy=ty-sy,L=Math.hypot(dx,dy)||1,ox=sx-dx/L*T*.6,oy=sy-dy/L*T*.6,ex=tx+dx/L*T*(RP?(L/T+.6)*.61:1.8),ey=ty+dy/L*T*(RP?(L/T+.6)*.61:1.8),cx=ox+(ex-ox)*k,cy=oy+(ey-oy)*k,W2=dw*1.25,H2=dh*1.25;x.globalAlpha=out*Math.min(1,q/100)*(k>.85?(1-k)/.15:1);x.translate(cx,cy);if(dx<0)x.scale(-1,1);if(RP)x.rotate(Math.atan2(dy,Math.abs(dx)));fxMix(x,im,n,fi,fj,fk,-W2*.7,-H2*.75,W2,H2);x.globalCompositeOperation='lighter';x.globalAlpha*=.35;fxMix(x,im,n,fi,fj,fk,-W2*.7,-H2*.75,W2,H2);if(!g['dk'+i]&&Math.abs(k-.5)<.08){g['dk'+i]=1;try{fxBurst(tx,ty-T*.3,['#90ffb0','#e8fff0','#ffc0e0'],10,T*1.4,500);uShake(1.6)}catch(_){}}x.restore();return}if(md==='fox'){x.translate(px*T+16,py*T+30);fxMix(x,im,n,fi,fj,fk,-dw*1.1/2,-dh*1.1*cy,dw*1.1,dh*1.1);x.globalCompositeOperation='lighter';x.globalAlpha*=.3;fxMix(x,im,n,fi,fj,fk,-dw*1.1/2,-dh*1.1*cy,dw*1.1,dh*1.1);x.restore();return}if(md==='place'){const big=i===0?1.75:1.2,W2=dw*big,H2=dh*big,cx=px*T+16,fy=py*T+30;x.translate(cx,fy);
 const imp=q-500;if(imp>-60&&imp<900){const k=Math.max(0,imp)/900,R=T*(1.2+3.2*Math.sqrt(k))*big;const gr=x.createRadialGradient(0,-T*.4,0,0,-T*.4,R);gr.addColorStop(0,'rgba(255,240,180,.95)');gr.addColorStop(.35,'rgba(255,120,40,.6)');gr.addColorStop(1,'rgba(160,10,10,0)');x.globalCompositeOperation='lighter';x.globalAlpha=out*(1-k)*.9*uSS((imp+60)/160);x.fillStyle=gr;x.beginPath();x.ellipse(0,-T*.4,R,R*.75,0,0,7);x.fill();
  x.globalAlpha=out*(1-k);x.strokeStyle='rgba(255,170,80,.9)';x.lineWidth=4*(1-k)+1;x.beginPath();x.ellipse(0,0,R*1.1,R*.38,0,0,7);x.stroke();
  for(let j=0;j<18;j++){const an=j/18*6.283+i,v=T*(1+3.5*k)*big*(.6+.4*((j*37%10)/10));x.fillStyle=j%2?'#ffd070':'#ff5a20';x.fillRect(Math.cos(an)*v-2,-T*.5+Math.sin(an)*v*.55-k*k*T*1.5-2,4,4)}
  x.globalCompositeOperation='source-over'}
 if(imp>=0&&!g['hb'+i]){g['hb'+i]=1;try{if(i===0){D.shake={at:performance.now(),amp:14};g.fla=performance.now()}else uShake(3)}catch(_){}}
 x.globalAlpha=out*Math.min(1,q/120);fxMix(x,im,n,fi,fj,fk,-W2/2,-H2*cy,W2,H2);x.globalCompositeOperation='lighter';x.globalAlpha=out*.35;fxMix(x,im,n,fi,fj,fk,-W2/2,-H2*cy,W2,H2);x.restore();return}const p=Math.min(1,q/560),dr=1-p*p;if(p>=1&&!g['hk'+i]){g['hk'+i]=1;try{uShake(2.4)}catch(_){}}x.translate(px*T+16-T*2.6*dr,py*T+30-T*3*dr);x.scale(-1,1);fxMix(x,im,n,fi,fj,fk,-dw/2,-dh*cy,dw,dh);x.restore()})}
/* 2026-12-31 그림 속 원이 칸 가운데서 옆으로 쏠린 시트 보정(칸 폭 비율, 시트 기준 오른쪽 +) */
const CXO={wbride:.09};
function ultCirc(x,u,t,e,dur,T,ux,uy,fl){const k=u&&u.m&&(u.m.uq==='lazy'&&(u.m.tr||0)>=3?'lazy2':uq5(u.m)?uqK(u.m):u.m.uq),c=k&&CIRC[k];if(!c)return;const im=GIMG('assets/fx/circ/'+k+'.png?v='+(k==='dancer'?4:k==='detect'?6:5));if(!im.complete||!im.naturalWidth)return;const [fw,fh,n,cy0,cf]=c,cy=CGY[k]||cy0;
 const a=Math.min(1,t/250)*uSS((dur-e)/900),span=dur-(e-t),ff=Math.min(n-1,Math.max(0,k==='doya'?(t<1260?t/105:12+(t-1260)/380)*(n-1)/15:t/Math.max(90,(span-520)/n)*(n-1)/n)),fi=Math.floor(ff),dw=T*5/cf,dh=dw*fh/fw,sw=im.naturalWidth/n;
 x.save();x.imageSmoothingEnabled=true;x.globalAlpha=a;x.translate(ux,uy+4);if(!!CFLIP[k]!==!!fl)x.scale(-1,1);if(CXO[k])x.translate(CXO[k]*dw,0);fxMix(x,im,n,fi,Math.min(n-1,fi+1),ff-fi,-dw/2,-dh*cy,dw,dh,cy);if(k==='dancer'){x.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const ph=((t/1700)+i/14)%1,px=Math.sin(i*2.3)*dw*.36+Math.sin(t/400+i)*T*.25,py=-ph*dh*1.25,r=T*(.09+.05*((i*7)%3));x.globalAlpha=a*(ph<.15?ph/.15:1-ph)*.9;x.fillStyle=i%2?'#ffc8e0':'#fff0f6';x.save();x.translate(px,py);x.rotate(t/300+i);x.beginPath();x.ellipse(0,0,r,r*.55,0,0,7);x.fill();x.restore()}}x.restore()}
function circOnly(x,u,e,DUR){if(!u)return;const M=x.getTransform(),W=x.canvas.width,H=x.canvas.height,fade=e<200?e/200:e>DUR-800?uSS((DUR-e)/800):1;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=fade*.66;x.fillStyle='#090712';x.fillRect(0,0,W,H);x.restore();x.save();x.setTransform(M);const [vx,vy]=vpos(u);ultCirc(x,u,e,e,DUR,32,vx*32+16,vy*32+28);drawUnit(x,u,32);x.restore()}
/* 코쿄 보호막: 아군 몸에 방패 돔(png 시트) — 0~7 생성, 8~11 유지 반복 */
function domeDraw(x,u,cx,fy,T){const dk=(u.st.shield.src||'kokyo')+'_dome',im=GIMG('assets/fx/circ/'+dk+'.png?v=3');if(!im.complete||!im.naturalWidth)return;if(performance.now()<(u.st.shield.at||0))return;/* 2026-12-31 보호막이 실제로 생기기 전(컷인·소넷 나무 자라는 중)에는 첫 장면을 미리 그리지 않음 */const [fw,fh,n,cy,cf]=CIRC[dk],sw=im.naturalWidth/n,el=Math.max(0,performance.now()-(u.st.shield.at||0)),DP={sonnet_dome:[3,3,1],bfairy_dome:[3,3,1],scholarb_dome:[3,3,1],duke_dome:[3,3,1],techw_dome:[3,3,1],a20_dome:[3,3,1],butler_dome:[4,4,3],lazy_dome:[7,6,3],teddy_dome:[4,3,3],pack_dome:[5,5,3],crus_dome:[4,4,3],sprout_dome:[4,4,3],moon_dome:[5,5,3],crim_dome:[4,4,3],aqua_dome:[5,5,3],labd_dome:[4,4,4],raphael_dome:[3,3,1],nurse_dome:[3,3,1],fixer_dome:[3,3,1],mech_dome:[3,3,1],ai_dome:[3,3,1],parade_dome:[3,3,1],balloon_dome:[3,3,1],angel4_dome:[3,3,1],hanbok_dome:[3,3,1],brief_dome:[3,3,1],cyber_dome:[3,3,1],bubblem_dome:[3,3,1],reflect_dome:[3,3,1]}[dk]||[8,8,4],ev=el-DP[0]*90,fi=ev<0?Math.floor(el/90):DP[1]+Math.floor(ev/140)%DP[2],fj=ev<0?(fi+1<DP[0]?fi+1:DP[1]):DP[1]+(Math.floor(ev/140)+1)%DP[2],fk=ev<0?el/90-fi:(ev/140)%1,dw=T*1.7/cf,dh=dw*fh/fw;
 x.save();x.imageSmoothingEnabled=true;x.globalAlpha=.6;fxMix(x,im,n,fi,fj,fk,cx-dw/2,fy-dh*cy,dw,dh);x.restore()}
/* 전설 용병 컷인: 궁극기 발동 전에 컷인을 보여준 뒤 실제 기술을 실행 */
const CUTL={doya:{col:'#ff5a30',c2:'#ffd8a0'},tissue:{col:'#ffd040',c2:'#fff4c0'},mudi:{col:'#b8a8ff',c2:'#f0eaff'},noel:{col:'#7a9aff',c2:'#dce6ff'}};
['doya','tissue','mudi','noel'].forEach(n=>setTimeout(()=>GIMG('assets/u/'+n+'_full.png'+(FV[n]||'')),600));
function cutFx(x,cv){if(!D||!D.cut)return;const c=D.cut,e=performance.now()-c.at;if(e>UCUT+60)return;const W=cv.width,H=cv.height;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=uSS(e/220)*.55;D._cutAt=performance.now();x.fillStyle='#090712';x.fillRect(0,0,W,H);x.globalAlpha=1;ufxCut(x,W,H,c,e,c.uid);x.restore()}
