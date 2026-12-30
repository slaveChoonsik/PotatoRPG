/* ===================== 궁성 6층 발레 듀오 「핑크 프리마 알파 & 블루 프리마 베타」 (2026-12-30 사용자 이름·그림) =====================
   지금은 이름·대사 얼굴·등장 화면만. 새 패턴(17e BPAT.pboss 덮어쓰기)은 도트가 오면 여기에.
   등장 화면: 둘이 양쪽에서 들어와 마주 섬 (28zf bIntro 를 감쌈). 그림은 tools/duo/cut.py */
const DUOF={pboss:'assets/castle/alpha_face.webp?v=1',bboss2:'assets/castle/beta_face.webp?v=1'},DUOI={pboss:'assets/boss/intro/alpha.webp?v=1',bboss2:'assets/boss/intro/beta.webp?v=1'};
Object.assign(BNAME,{pboss:'알파',bboss2:'베타'});Object.assign(BFACE,DUOF);
for(const k in DUOI)Object.assign(EN[k],{full:DUOI[k],src:DUOI[k]});
/* 캔버스가 화면보다 클 때가 있어(휴대폰) 실제로 보이는 부분에 맞춤 — 모든 보스 등장 화면에 적용 */
function binView(cv){const r=cv.getBoundingClientRect(),W=cv.width,H=cv.height;if(!r.width||!r.height)return[0,0,W,H];const kx=W/r.width,ky=H/r.height,l=Math.max(0,r.left),t=Math.max(0,r.top),R=Math.min(innerWidth,r.right),b=Math.min(innerHeight,r.bottom);return R-l>50&&b-t>50?[(l-r.left)*kx,(t-r.top)*ky,(R-l)*kx,(b-t)*ky]:[0,0,W,H]}
{const _b0=bIntro;bIntro=function(x,W,H,s,now){const [X,Y,w,h]=binView(x.canvas);x.save();x.translate(X,Y);try{return _b0.call(this,x,w,h,Math.min(w,h)/700,now)}finally{x.restore()}}}
{const _b=bIntro;bIntro=function(x,W,H,s,now){
 const B=D.bfx,u=B&&D.units.find(z=>z.id===B.uid);if(!u||!DUOI[u.type])return _b.apply(this,arguments);
 const e=now-B.at,END=2500;if(e>END){D.bfx=null;return true}
 if(!B.hud){B.hud=1;document.body.classList.add('bintro');clearTimeout(bIntro.tm);bIntro.tm=setTimeout(()=>document.body.classList.remove('bintro'),Math.max(0,END-300-e))}
 const ez=v=>1-Math.pow(1-Math.max(0,Math.min(1,v)),3),k=e<220?e/220:e>END-350?(END-e)/350:1,F='"Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif',C=['#ff7fc0','#8f9bff'];
 x.save();{const [X,Y,w,h]=binView(x.canvas);x.translate(X,Y);W=w;H=h;s=Math.min(w,h)/700}x.globalAlpha=k*.84;x.fillStyle='#07040c';x.fillRect(0,0,W,H);
 /* 무대 조명 둘 */for(const i of [0,1]){const X=W*(i?.76:.24),g=x.createRadialGradient(X,H*.45,0,X,H*.45,H*.7);g.addColorStop(0,C[i]);g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=k*.42*ez(e/500);x.fillStyle=g;x.fillRect(X-H*.7,-H*.25,H*1.4,H*1.4);
  x.globalAlpha=k*.16*ez(e/500);x.fillStyle='#fff';x.beginPath();x.moveTo(X-W*.03,0);x.lineTo(X+W*.03,0);x.lineTo(X+W*.17,H);x.lineTo(X-W*.17,H);x.closePath();x.fill()}
 /* 흩날리는 꽃잎 */for(let i=0;i<26;i++){const t=(i*.618+e/(5200+i%5*700))%1,px=W*((i*.377+Math.sin(e/900+i)*.012)%1),py=H*(t*1.1-.05);x.save();x.translate(px,py);x.rotate(i+e/500);x.globalAlpha=k*.7;x.fillStyle=C[i&1];x.beginPath();x.ellipse(0,0,5*s,2.6*s,0,0,7);x.fill();x.restore()}
 /* 둘: 알파는 왼쪽에서, 베타는 오른쪽에서 */
 [['bboss2',.757,1],['pboss',.243,-1]].forEach(([t,cx,d],i)=>{const im=GIMG(DUOI[t]);if(!im||!im.complete||!im.naturalWidth)return;let h=H*1.22,w=h*im.naturalWidth/im.naturalHeight;const mw=W*.46;if(w>mw){h*=mw/w;w=mw}
  const mv=(1-ez((e-(i?0:140))/520))*d*W*.4-d*e/END*W*.01;x.globalAlpha=k;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,W*cx-w/2+mv,H*.03,w,h)});
 /* 아래 이름띠 */{const y=H*.7,a=ez((e-260)/320),g=x.createLinearGradient(0,y-H*.05,0,H);g.addColorStop(0,'rgba(10,4,14,0)');g.addColorStop(.3,'rgba(10,4,14,.86)');g.addColorStop(1,'rgba(10,4,14,.96)');x.globalAlpha=k*a;x.fillStyle=g;x.fillRect(0,y-H*.05,W,H*.36)}
 x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
 const tx=(t,X,Y,fs,c,lw,mw)=>{x.font=`900 ${fs}px ${F}`;const q=x.measureText(t).width;if(mw&&q>mw){fs*=mw/q;x.font=`900 ${fs}px ${F}`}x.lineWidth=lw;x.strokeStyle='rgba(12,4,14,.95)';x.strokeText(t,X,Y);x.fillStyle=c;x.fillText(t,X,Y);return x.measureText(t).width};
 [['핑크 프리마','알파',.25,0],['블루 프리마','베타',.75,1]].forEach(([a,b,cx,i])=>{const v=ez((e-360-i*140)/420),X=W*cx+(1-v)*(i?1:-1)*W*.12;x.globalAlpha=k*v;tx(a,X,H*.8,21*s,C[i],5*s,W*.4);tx(b,X,H*.8+58*s,56*s,'#fff6ea',9*s,W*.4)});
 {const v=ez((e-620)/300);x.globalAlpha=k*v;tx('&',W/2,H*.8+50*s,44*s,'#ffe08a',8*s);const Y=H*.07,q=tx('수호자 출현',W/2,Y,18*s,'#ffe9d8',5*s)/2+14*s;x.fillStyle='#ffe08a';x.fillRect(W/2-q-60*s,Y-7*s,60*s,2*s);x.fillRect(W/2+q,Y-7*s,60*s,2*s)}
 if(e<160){x.globalAlpha=(1-e/160)*.5;x.fillStyle='#fff';x.fillRect(0,0,W,H)}
 x.restore();return true}}
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{if(D.units.some(u=>u.type==='pboss'))for(const k in DUOI)GIMG(DUOI[k])}catch(e){}return r}}
