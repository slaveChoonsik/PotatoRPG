/* 보스 등장 화면 (2026-12-30 사용자 「등장할 때 나오는 그림들 배경이 있어서 짜침」)
   배경을 지운 전신 그림 assets/boss/intro/*.webp 를 왼쪽 아래에 크게 세우고, 이름은 오른쪽에. 17-boss-octo bossScreen 이 부른다.
   BIN[보스]=[그림, 화면 높이 대비 크기, 아래로 내리는 정도(크기 비율), 가로 가운데] — 새 보스는 한 줄 추가(없으면 옛 화면) */
const BINP='assets/boss/intro/',BINV='.webp?v=1';
const BIN={cboss:['cafe',1.32,.24],bboss:['book',1.4,.32],iboss:['ice',1.1,.03],kboss:['kboss',.86,-.02,.3],fmid:['fmid',.98,.04],joker:['joker2',1.42,.3],pboss:['pboss',1.05,.1],octo:['octo',1.2,.22],
 hboss:['hb',1.05,.0,.3],hboss2:['hb2',.98,0,.3],mr_golem:['golem',1.02,.04,.28],mushb:['mush',1.25,.24],sc_teach:['teach',1.2,.22],cau_boss:['teach',1.2,.22],sev_boss:['teach',1.2,.22],ros:['ros',1.25,.22],
 dr_mb1:['mb1',1.25,.2],dr_mb2:['mb2',1.25,.2],dr_god:['god',1.12,.1,.28],lover:['rose',1.45,.34]};
const binImg=t=>BIN[t]&&GIMG(BINP+BIN[t][0]+BINV);
function bIntro(x,W,H,s,now){
 const B=D.bfx,e=now-B.at,u=D.units.find(z=>z.id===B.uid);if(!u||!BIN[u.type])return false;if(e>2200){D.bfx=null;return true}
 if(!B.hud){B.hud=1;document.body.classList.add('bintro');clearTimeout(bIntro.tm);bIntro.tm=setTimeout(()=>document.body.classList.remove('bintro'),Math.max(0,1900-e))}
 const im=binImg(u.type),inf=BINFO[u.bz]||{c:'#ff8a6a',t:''},c=inf.c||'#ff8a6a',[,sz,dn,cx=.25]=BIN[u.type],ez=v=>1-Math.pow(1-Math.max(0,Math.min(1,v)),3),k=e<220?e/220:e>1850?(2200-e)/350:1,F='"Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';
 x.save();
 x.globalAlpha=k*.8;x.fillStyle='#07040c';x.fillRect(0,0,W,H);
 /* 보스 색 비스듬한 띠 */{const t=ez(e/420),y=H*.5,h=H*.2;x.save();x.translate(W/2,y);x.rotate(-.07);x.globalAlpha=k*.5;const g=x.createLinearGradient(-W*.6,0,W*.6,0);g.addColorStop(0,c);g.addColorStop(.55,'rgba(40,14,30,.95)');g.addColorStop(1,'rgba(10,4,14,0)');x.fillStyle=g;x.fillRect(-W*.6,-h*t,W*1.2,h*2*t);x.globalAlpha=k*.9;x.fillStyle=c;x.fillRect(-W*.6,-h*t,W*1.2*t,2.5*s);x.fillRect(W*.6-W*1.2*t,h*t-2.5*s,W*1.2*t,2.5*s);
  /* 흐르는 빛줄기 */x.beginPath();x.rect(-W*.6,-h*t,W*1.2,h*2*t);x.clip();for(let i=0;i<12;i++){const L=W*(.1+.06*(i%4)),px=((i*.37+e/(900+i%3*260))%1.3-.15)*W*1.2-W*.6,py=(-.9+(i*.618%1)*1.8)*h;x.globalAlpha=k*.22;x.fillStyle='#fff';x.fillRect(px,py,L,1.6*s)}x.restore()}
 const X=W*cx,mv=(1-ez(e/480))*-W*.35+e/2200*W*.012;
 /* 그림 뒤 빛 */{const r=H*.62,g=x.createRadialGradient(X+mv,H*.48,0,X+mv,H*.48,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=k*.38;x.fillStyle=g;x.fillRect(X+mv-r,H*.48-r,r*2,r*2)}
 if(im&&im.complete&&im.naturalWidth){let h=H*sz,w=h*im.naturalWidth/im.naturalHeight;const mw=W*(u.type==='hboss'?.78:.56);if(w>mw){h*=mw/w;w=mw}x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.globalAlpha=k;
  /* 왼쪽이 잘린 그림(원장)은 화면 왼쪽 끝에 붙임 */const lx=u.type==='hboss'?mv-W*.03:X-w/2+mv;x.drawImage(im,lx,H-h+h*dn,w,h)}
 /* 이름 */{const tx=(1-ez((e-160)/460))*W*.25,cxn=W*.7,mw=W*.5,nm=u.name,y=H*.5;x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';x.globalAlpha=k*ez((e-160)/300);
  let fs=58*s;x.font=`900 ${fs}px ${F}`;const tw=x.measureText(nm).width;if(tw>mw){fs*=mw/tw;x.font=`900 ${fs}px ${F}`}
  x.lineWidth=9*s;x.strokeStyle='rgba(12,4,14,.95)';x.strokeText(nm,cxn+tx,y+fs*.34);x.fillStyle='#fff6ea';x.fillText(nm,cxn+tx,y+fs*.34);
  const st=u.one?'':((typeof BMIDT!=='undefined'&&BMIDT[u.type])||(inf.t!==nm?inf.t:''))||'';x.lineWidth=5*s;
  if(st){x.font=`bold ${22*s}px ${F}`;x.strokeText(st,cxn+tx*.6,y+fs*.34+38*s);x.fillStyle=c;x.fillText(st,cxn+tx*.6,y+fs*.34+38*s)}
  if(!u.one){x.font=`bold ${17*s}px ${F}`;const a=y-fs*.62-12*s,q=x.measureText('수호자 출현').width/2+14*s;x.strokeText('수호자 출현',cxn+tx*.6,a);x.fillStyle='#ffd9c8';x.fillText('수호자 출현',cxn+tx*.6,a);x.fillStyle=c;x.fillRect(cxn+tx*.6-q-60*s,a-7*s,60*s,2*s);x.fillRect(cxn+tx*.6+q,a-7*s,60*s,2*s)}}
 /* 처음 번쩍 */if(e<160){x.globalAlpha=(1-e/160)*.5;x.fillStyle='#fff';x.fillRect(0,0,W,H)}
 x.restore();return true}
/* 층에 들어올 때 그림을 미리 받아 둠 */
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{for(const u of D.units)if(u.side==='e'&&BIN[u.type])binImg(u.type)}catch(e){}return r}}
