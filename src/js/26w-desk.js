/* ===== 모험가 길드 1층 안내 데스크 대머리 (2026-12-23 사용자 그림·지시: 길드 시설 강화를 도와줌) =====
 그림 assets/npc/desk.webp (256px 칸 28개, tools/deskcut.py) · 얼굴 desk_f0~4 (기본·활짝·놀람·생긋·곤란).
 칸: 0 앞 · 1 왼쪽 · 2 오른쪽 · 3 뒤 · 4~9 앞 걷기 · 10~15 뒤 걷기 · 16~21 옆 걷기(오른쪽) · 22 인사 · 23 손 흔들기 · 24 안내 · 25 서류 · 26 들썩 · 27 기뻐함.
 데스크(grecep) 뒤에 서 있고, 데스크를 누르면 대사 → 시설 강화(P.build) / 세금·길드 정보(P.guild, 원래 데스크 기능) 고르기.
 이름은 아직 없음(임시 「안내 데스크 대머리」). */
const DESKP={x:.481,y:.245,cut:.26},DESKA='assets/npc/desk.webp?v=1',DESKN='안내 데스크 대머리';
const DESKOCC='assets/npc/desk_occ.png?v=1',DESKF=i=>`assets/npc/desk_f${i}.png?v=1`,DK=(t,i=0)=>({n:DESKN,f:DESKF(i),t});
const DESKS={wave:0,clip:0,seen:0};
EPA.desk={im:DESKA,cw:256,ch:256,ref:205,foot:6,runR:1,F:{front:[0],stand:[0],idle:[0],back:[3],fw:[4,5,6,7,8,9],bw:[10,11,12,13,14,15],run:[16,17,18,19,20,21],bow:[22],wave:[23],point:[24],clip:[25],fidget:[26],happy:[27]}};
function deskOn(){return SCREEN==='village'&&!D&&typeof T2!=='undefined'&&T2.pan==='ghq1'}
function deskFrame(now){
 const near=Math.hypot(T2.x-DESKP.x,(T2.y-DESKP.y)*1.3)<.16;
 if(near&&!DESKS.seen){DESKS.seen=1;DESKS.wave=now+1400}else if(!near&&Math.hypot(T2.x-DESKP.x,T2.y-DESKP.y)>.26)DESKS.seen=0;
 if(now<DESKS.wave)return 23;
 if(DESKS.pose&&now<DESKS.pose.t)return DESKS.pose.f;
 if(!DESKS.clip)DESKS.clip=now+6000+Math.random()*5000;
 if(now>DESKS.clip){DESKS.clip=now+9000+Math.random()*6000;DESKS.pose={f:Math.random()<.7?25:26,t:now+1800}}
 return 0}
function deskDraw(x,r){if(!deskOn())return;const im=GIMG(DESKA);if(!im.complete||!im.naturalWidth)return;
 const now=performance.now(),P=T2P.ghq1,sz=r.h*(P.cs||.07),chH=sz*1.6*102/120,H=chH*.95,f=deskFrame(now),k=H/205;
 const px=r.ox+DESKP.x*r.w,py=r.oy+DESKP.y*r.h,cut=r.oy+DESKP.cut*r.h,bob=f===0?Math.sin(now/520)*H*.008:0;
 const F=DESKS.fx||{},jx=F.sh?(Math.random()-.5)*H*.035*F.sh:0,jy=F.sh?(Math.random()-.5)*H*.02*F.sh:0;
 x.save();x.beginPath();x.rect(px-256*k,py-256*k-10,512*k,cut-(py-256*k-10));x.clip();x.imageSmoothingEnabled=false;
 x.drawImage(im,f*256,0,256,256,px-128*k+jx,py-250*k+bob+jy,256*k,256*k);
 if(F.red){const c=DESKS.rc||(DESKS.rc=document.createElement('canvas'));c.width=c.height=256;const g=c.getContext('2d');g.clearRect(0,0,256,256);g.globalCompositeOperation='source-over';g.drawImage(im,f*256,0,256,256,0,0,256,256);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(230,30,40,${Math.min(.5,F.red*.5)})`;g.fillRect(0,0,256,256);x.drawImage(c,0,0,256,256,px-128*k+jx,py-250*k+bob+jy,256*k,256*k)}x.restore();
 /* 정수리 빛 (#26 너임마번쩍): F.glow 0~1+ */
 /* 계산대·모니터를 바탕 그림에서 다시 덮어 그림 → 데스크 뒤·모니터 뒤에 선 것처럼 (assets/npc/desk_occ.png, 바탕 ghq1 1448×1086 의 622,204 부터 159×80) */
 {const oc=GIMG(DESKOCC);if(oc.complete&&oc.naturalWidth)x.drawImage(oc,r.ox+622/1448*r.w,r.oy+204/1086*r.h,159/1448*r.w,80/1086*r.h)}
 if(F.glow){const hx=px+jx,hy=py-250*k+56*k+jy,R=H*(.5+F.glow*1.6);x.save();x.globalCompositeOperation='lighter';
  const g=x.createRadialGradient(hx,hy,0,hx,hy,R);g.addColorStop(0,`rgba(255,255,235,${Math.min(1,.55*F.glow)})`);g.addColorStop(.35,`rgba(255,240,170,${Math.min(.8,.35*F.glow)})`);g.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=g;x.beginPath();x.arc(hx,hy,R,0,7);x.fill();
  x.translate(hx,hy);x.rotate(now/900);x.fillStyle=`rgba(255,250,210,${Math.min(.7,.3*F.glow)})`;for(let i=0;i<12;i++){x.rotate(Math.PI/6);x.beginPath();x.moveTo(0,0);x.lineTo(R*1.25,-R*.06);x.lineTo(R*1.25,R*.06);x.fill()}x.restore()}}
{const _c=cutDraw;cutDraw=function(x,r,t,layer){if(layer!==1)try{deskDraw(x,r)}catch(e){}return _c.apply(this,arguments)}}
/* 데스크 이름표에 시설 강화 추가 (원래 글자는 그대로 두고 앞에 더함). */
{const _h=t2H;t2H=P=>{const L=_h(P);if(P!==T2P.ghq1)return L;return L.map(o=>o.id==='grecep'?{...o,n:'안내 데스크 · 시설 강화 · '+o.n.replace(/^길드 안내 데스크 · /,'')}:o)}}
const DESKL=[['어서 오세요! 모험가 길드 안내 데스크예요. 오늘은 어떤 일로 오셨나요?',0],['길드 시설 강화라면 저한테 맡겨 주세요! 서류는 제가 다 챙겨 둘게요.',3],['반짝반짝 닦아 둔 머리만큼 길드도 반짝반짝하게 만들어 봐요!',1],['세금이나 길드 기록이 궁금하시면 그것도 여기서 볼 수 있어요.',0]];
function deskMenu(){const st=typeof stageOf==='function'?stageOf():null;
 modal(`<div class="mhead"><h2>안내 데스크</h2><div class="row"><button data-act="close">닫기</button></div></div>
 <div class="mc"><div class="hd"><img src="${DESKF(0)}" alt="" style="object-fit:contain;border-radius:8px;background:#f6e9ef"><div><b>${DESKN} <span class="tag">길드 안내원</span></b><br><small>“시설을 강화하면 길드가 훨씬 든든해져요. 필요한 재료랑 골드는 제가 옆에서 같이 확인해 드릴게요!”</small></div></div></div>
 <div class="mc"><b>🏗️ 길드 시설 강화</b><small>건설·시설 강화를 도와드려요.</small><button class="pri" data-act="deskgo" data-v="build">시설 강화하러 가기</button></div>
 <div class="mc"><b>📜 세금 · 길드 정보</b><small>이번 주 세금, 길드 기록을 볼 수 있어요.</small><button data-act="deskgo" data-v="guild">길드 정보 보기</button></div>`)}
ACT.deskgo=v=>{DESKS.pose={f:v==='build'?24:22,t:performance.now()+1500};P[v]()};
{const _i=t2Inner;t2Inner=o=>{if(o&&o.id==='grecep'&&deskOn()&&!CUT.on){const l=pick(DESKL);DESKS.pose={f:22,t:performance.now()+1200};dlgShow([DK(l[0],l[1])]).then(deskMenu);return true}return _i(o)}}
/* 「Z · …」 안내는 주인공 머리 위에 뜨는데, 데스크 바로 앞에서는 안내원 얼굴을 가려서 이때만 주인공 발 아래로 */
{const _d=t2Draw;t2Draw=function(){const r0=_d.apply(this,arguments);try{if(deskOn()){const tp=$('#tprompt'),nr=t2Near();if(tp&&!tp.hidden&&nr&&nr.id==='grecep'){const cv=$('#town2'),r=t2Rect(),dp=cv.width/cv.getBoundingClientRect().width;tp.style.top=(r.oy+T2.y*r.h+r.h*.035)/dp+'px'}}}catch(e){}return r0}}
