/* ===================== 궁성 6층 발레 듀오 「핑크 프리마 알파 & 블루 프리마 베타」 리마스터 (2026-12-30 사용자 기획서·그림) =====================
   17e 의 BPAT.pboss/bboss2(조명 밖으로 끌어내기·커튼콜·그랑 파 드 되)를 덮어씀. 둘은 처음부터 같이 나오고 체력을 나눠 씀(dzSync).
   진행표: 알파가 두 사람의 순서를 정함(DUORD). 한 명이 큰 기술을 하는 동안 다른 한 명은 포즈만 잡고, 기술이 끝나면 둘 다 쉼(D.dz.hold = 때릴 차례).
   1막 ① kick 프리마 하이킥(부채꼴, 맞으면 밀림) ③ toe 푸른 발끝(검기 셋) ② piro 폭주 피루엣(직선 돌진, 끝나면 어지러움) ④ light 그 자리는 내 무대야(리더가 서 있던 자리에 조명 셋)
   체력 75%: ⑥ clash 「주인공은 나야!」 실시간 SGG.clash — 알파와 리더 사이에 베타를 두면 알파가 베타를 들이받아 둘 다 3턴 무방비, 못 맞추면 베타의 부채꼴 피날레
   체력 50%: 2막 — ⑤ cross 엇갈린 파드되(①→②), 하이킥 두 번, 조명 뒤 바로 피루엣, 충돌 유도 반복
   그림 tools/duo/cut.py → assets/castle/{alpha,beta}.webp(405칸 30개)·assets/boss/dz_fx.webp(320칸 6개). 알파 하이킥(24~29)은 옛 시트를 키운 임시, 베타 푸른 발끝은 전용 시트가 없어 8·13칸으로 대신 */
const DUOF={pboss:'assets/castle/alpha_face.webp?v=1',bboss2:'assets/castle/beta_face.webp?v=1'},DUOI={pboss:'assets/boss/intro/alpha.webp?v=1',bboss2:'assets/boss/intro/beta.webp?v=1'};
Object.assign(BNAME,{pboss:'알파',bboss2:'베타'});Object.assign(BFACE,DUOF);
for(const k in DUOI)Object.assign(EN[k],{full:DUOI[k],src:DUOI[k]});
/* 캔버스가 화면보다 클 때가 있어(휴대폰) 실제로 보이는 부분에 맞춤 — 모든 보스 등장 화면에 적용 */
function binView(cv){const r=cv.getBoundingClientRect(),W=cv.width,H=cv.height;if(!r.width||!r.height)return[0,0,W,H];const kx=W/r.width,ky=H/r.height,l=Math.max(0,r.left),t=Math.max(0,r.top),R=Math.min(innerWidth,r.right),b=Math.min(innerHeight,r.bottom);return R-l>50&&b-t>50?[(l-r.left)*kx,(t-r.top)*ky,(R-l)*kx,(b-t)*ky]:[0,0,W,H]}
{const _b0=bIntro;bIntro=function(x,W,H,s,now){const [X,Y,w,h]=binView(x.canvas);x.save();x.translate(X,Y);try{return _b0.call(this,x,w,h,Math.min(w,h)/700,now)}finally{x.restore()}}}
/* 칸  공통: 0·1 서기 2 한 팔 3 두 팔 벌림 4·5 인사 6~11 걷기 (오른쪽을 봄)
   알파: 12 돌 준비 13 앞 14 오른쪽 15 뒤 16 왼쪽 17 앞 / 18 부딪힘 19 넘어짐 20 주저앉음 21 비틀 22 머리 고침 23 팔짱 / 24~29 하이킥(27·28 다리 든 채)
   베타: 12 위를 가리킴 13 호령 14 마무리 15 힘 모으기 16 들어 올림 17 터뜨림 / 18 웅크림 19 뛰어오름 20 다리 찢기 21 날아감 22 착지 23 마무리 / 24 놀람 25 허우적 26 엎드림 27 일어남 28 치마 털기 29 손가락질 */
const dzIm=()=>bpI('dz_fx'),dzAct=(u,L,dt=130)=>{u.dzA={at:performance.now(),L,dt}},dzAng=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0]),dzDz=()=>D.dz=D.dz||{i:0,hold:0,L:[],ln:0};
const dzDiff=(a,b)=>{let d=(a-b)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return Math.abs(d)};
const dzC=u=>[u.x+.5,u.y+.5];                                                    // 2×2 몸의 가운데(칸 좌표)
function duoPose(u,now){const A=u.type==='pboss',G=D.sgg&&D.sgg.k==='clash'?D.sgg:null;
 if(u.dzCr){const e=now-u.dzCr,o=A?18:24;if(e<190)return o;if(e<430)return o+1;if(u.down>0||e<900)return o+2;u.dzCr=0;u.dzUp=now}
 if(u.down>0){u.dzDn=1;return A?20:26}if(u.dzDn){u.dzDn=0;u.dzUp=now}
 if(u.dzUp){const e=now-u.dzUp;if(e<380)return A?21:27;if(e<1000)return A?22:28;if(e<1700)return A?23:29;u.dzUp=0}
 {const P=D.units.find(z=>z.type==='pboss'),e=P&&P.landAt?now-P.landAt:9e9;if(e>380&&e<2300)return e<620?3:e<860?4:e<1900?5:e<2100?4:3}/* 등장 인사 */
 if(u.dash){const e=now-u.dash.at,k=e/u.dash.dur;if(k<1)return A?13+Math.floor(now/62)%4:k<.2?19:k<.75?20:21}
 if(G){if(A)return G.st!=='run'||G.ph==='aim'?(now%900<450?12:1):13+Math.floor(now/70)%4;return G.st!=='run'?12:G.ph==='aim'?(G.t-G.pt<G.pd*.5?15:16):16}
 const z=u.dzA;if(z){const k=Math.floor((now-z.at)/z.dt);if(k<z.L.length)return z.L[k];u.dzA=null}
 const W=D.warn&&D.warn.dz?D.warn:null,Z=D.dz||{};
 if(W&&W.u===u.id){if(W.dz==='kick')return W.cd<=1?25:24;if(W.dz==='piro')return W.cd<=1?17:12;if(W.dz==='toe')return W.cd<=1?8:7;if(W.dz==='cross')return A?(W.cd<=1?17:12):18;if(W.dz==='fan')return 16}
 if(W&&W.dz==='cross')return A?3:18;
 if(!A&&(Z.ln>0||Z.L&&Z.L.length))return Z.ln>0?12:14;
 if(W||Z.L&&Z.L.length)return Math.floor(now/420)%2?2:1;/* 짝이 공연하는 동안 포즈 */
 if(u.st.dizzy)return A?21:27;
 if(Z.hold>=D.turn&&Z.pose)return Z.pose==='both'?(A?3:23):Z.pose===u.type?(A?(Z.pk==='kick'?28:3):14):0;
 if(u.lt&&now-u.lt<420)return A?(now-u.lt<160?26:27):13;
 if(u.ax!=null&&now-(u.at||0)<420)return 6+Math.floor(now/85)%6;
 return now%1800<1100?0:1}
for(const [k,f,pc,pc2,bc] of [['pboss','alpha','#5a1a3c','rgba(255,150,210,.3)',['#ff7fc0','#ffd0ea','#fff4fa','#ffd84a']],['bboss2','beta','#24285a','rgba(150,165,255,.3)',['#8f9bff','#d4daff','#f6f7ff','#ffd84a']]])
 Object.assign(EN[k],{ws:`assets/castle/${f}.webp?v=2`,S:405,hd:1,lf:1,wf:{d:[0,1],u:[0,1],l:[6,7,8,9,10,11]},rage:null,sty:3,pc,pc2,bc,pose:duoPose});
{const _s=bossScale;bossScale=function(u){const r=_s.apply(this,arguments);return u&&DUOI[u.type]?1.9:r}}
/* 기술 이름이 얼굴을 안 가리게 머리 위로 */
{const _m=bMid;bMid=function(b){const r=_m.apply(this,arguments);if(b&&DUOI[b.type]&&b.big)r[1]-=44;return r}}
/* 돌진: 정해진 시간 동안 미끄러지듯 이동 */
{const _v=vpos;vpos=function(o){const d=o&&o.dash;if(d){const t=(performance.now()-d.at)/d.dur;if(t<0)return[d.a[0],d.a[1]];if(t<1)return[d.a[0]+(d.b[0]-d.a[0])*t,d.a[1]+(d.b[1]-d.a[1])*t];o.dash=null}return _v.apply(this,arguments)}}
/* 보는 쪽: 돌진·걷기는 가는 쪽, 기술 중에는 기술 방향(고정), 가만히 있을 때는 리더 쪽. 그림은 오른쪽을 보고 bigDraw 는 face 1 일 때 뒤집음 */
{const _d=bigDraw;bigDraw=function(x,u,T,now){if(!u||!DUOI[u.type]||!D.lead)return _d.apply(this,arguments);const f=u.face,n=performance.now(),W=D.warn&&D.warn.u===u.id&&D.warn.dz?D.warn:null;let dx;
  if(u.dash&&n-u.dash.at<u.dash.dur)dx=u.dash.b[0]-u.dash.a[0];else if(u.ax!=null&&n-(u.at||0)<420)dx=u.x-u.ax;else if(W&&W.ang!=null)dx=Math.cos(W.ang);else if(u.dzA||D.dz&&D.dz.hold>=D.turn&&D.dz.pose)dx=0;else dx=D.lead.x-(u.x+.5);
  if(Math.abs(dx)>.3)u.dF=dx<0?1:3;if(u.dF)u.face=u.dF;
  if(u.type==='pboss'&&u.dash){const [vx,vy]=vpos(u);dzSpr(x,1,(vx+1)*T,(vy+1.1)*T,T*3.9,{r:Math.sin(n/90)*.12,a:.55})}
  dzRoses(x,u,T,n,0);
  try{return _d.apply(this,arguments)}finally{u.face=f;dzRoses(x,u,T,n,1)}}}
/* 돌 때 주변을 같이 도는 작은 장미(2026-12-30 사용자 그림): 알파 붉은·베타 푸른. 몸 뒤쪽 절반을 먼저, 앞쪽 절반을 나중에 그림
   칸 0~2 장미 3~7 꽃잎 8 별 9 회오리 10 터짐 (assets/boss/dz_rose.webp, tools/duo/rose.py) */
const DZR=[[0,0,1.12],[3,.55,.58],[6,1.05,.46],[2,1.6,.95],[4,2.2,.58],[8,2.7,.34],[1,3.15,1.05],[5,3.75,.58],[7,4.25,.46],[0,4.75,.92],[3,5.3,.54],[8,5.8,.32]];
function dzRose(x,row,k,cx,cy,w,r,a){const im=bpI('dz_rose');if(!im||a<=.01)return;x.save();x.globalAlpha*=Math.min(1,a);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.translate(cx,cy);if(r)x.rotate(r);x.drawImage(im,k*240,row*240,240,240,-w/2,-w/2,w,w);x.restore()}
/* 도는 세기: 돌진 중 1 · 돌기 직전 .75 · 준비 .4 */
function dzSpin(u,n){const W=D.warn&&D.warn.dz&&D.warn.u===u.id?D.warn:null,G=D.sgg&&D.sgg.k==='clash'?D.sgg:null,A=u.type==='pboss';if(u.dash&&n-u.dash.at<u.dash.dur)return 1;if(u.down>0||u.dzCr)return 0;if(A&&G&&G.st==='run')return G.ph==='aim'?.4:1;if(W&&(W.dz==='piro'||W.dz==='cross'))return A&&W.cd<=1?.75:A?.4:.3;return 0}
function dzRoses(x,u,T,n,front){const s=u.dzR=u.dzR||{L:0,a:0,t:n},g=dzSpin(u,n);if(!front){const dt=Math.min(80,Math.max(0,n-s.t));s.t=n;s.L+=(g-s.L)*(1-Math.exp(-dt/(g>s.L?110:260)));s.a+=dt*(.0022+.0095*s.L)}if(s.L<.03)return;
 const [vx,vy]=vpos(u),X=(vx+1)*T,Y=(vy+1.45)*T,row=u.type==='pboss'?0:1,R=1.25+.9*s.L,vis=Math.min(1,s.L*1.9);
 DZR.forEach(([k,o,w],i)=>{const hi=i%2,a=o+s.a*(hi?1.12:1),sn=Math.sin(a);if((sn>=0?1:0)!==front)return;const d=.8+.2*sn,rr=R*(hi?.88:1.08),cy=Y-(hi?1.05:.1)*T+Math.sin(n/260+i*1.7)*T*.12;
  /* 잔상 두 겹 */if(s.L>.6)for(const q of [2,1]){const b=a-q*.17;dzRose(x,row,k,X+Math.cos(b)*rr*T,cy+Math.sin(b)*rr*.36*T,w*T*d*(1-.12*q),k<3?Math.cos(b)*.25:b*1.6,vis*(.3-.1*q)*(s.L-.5)*2)}
  dzRose(x,row,k,X+Math.cos(a)*rr*T,cy+sn*rr*.36*T,w*T*d,k<3?Math.cos(a)*.25:a*1.6,vis)})}

/* ---------- 체력 나눠 쓰기: 누가 맞든 같은 체력에서 깎임 ---------- */
function dzSync(){if(!D||!D.units)return;const A=D.units.find(z=>z.type==='pboss'&&z.on),B=D.units.find(z=>z.type==='bboss2'&&z.on);if(!A||!B||!A.dzS||!B.dzS)return;const h=Math.max(0,Math.min(A.maxhp,A._dh+(A.hp-A._dh)+(B.hp-B._dh)));A.hp=B.hp=A._dh=B._dh=h}
{const _h=hit;hit=function(){const r=_h.apply(this,arguments);dzSync();return r}}
{const _h=heal;heal=function(){const r=_h.apply(this,arguments);dzSync();return r}}
{const _r=reap;reap=function(){try{dzSync();if(D&&D.units){const A=D.units.find(z=>z.type==='pboss'&&z.on&&z.dzS),B=D.units.find(z=>z.type==='bboss2'&&z.on);if(A&&B&&A.hp<=0){B.on=false;B.hp=0;(D.dead=D.dead||[]).push({u:{...B,ax:null,on:true,hp:B.maxhp,lt:0,hitAt:0},at:performance.now(),dir:-1});D.dz=null}}}catch(e){console.error('duo reap',e)}return _r.apply(this,arguments)}}
/* 위 체력바 이름은 둘 다 */
{const _s=bossScreen;bossScreen=function(x,cv){const b=D&&bossNow();if(!b||!b.dzS)return _s.apply(this,arguments);const n=b.name;b.name='핑크 프리마 알파 & 블루 프리마 베타';try{return _s.apply(this,arguments)}finally{b.name=n}}}

/* ---------- 칸 계산 ---------- */
const dzCone=(u,ang,R,half)=>{const [cx,cy]=dzC(u);return lCells((x,y)=>{if(x>=u.x&&x<u.x+2&&y>=u.y&&y<u.y+2)return false;const d=Math.hypot(x-cx,y-cy);return d<=R&&dzDiff(Math.atan2(y-cy,x-cx),ang)<=half+(d<1.7?.25:0)})};
/* 2×2 몸이 (cx,cy)에서 ang 쪽으로 벽까지 가는 길 */
function dzPath(c,ang,max){const s=[];let last='';for(let d=0;d<=max;d+=.25){const X=Math.round(c[0]+Math.cos(ang)*d-.5),Y=Math.round(c[1]+Math.sin(ang)*d-.5),k=X+','+Y;if(k===last)continue;if(![[0,0],[1,0],[0,1],[1,1]].every(([i,j])=>dWalk(X+i,Y+j)))break;last=k;s.push([X,Y,d])}return s}
function dzLane(c,ang,len){const cs=Math.cos(ang),sn=Math.sin(ang);return lCells((x,y)=>{const dx=x-c[0],dy=y-c[1],p=dx*cs+dy*sn;return p>=-1&&p<=len+1&&Math.abs(dy*cs-dx*sn)<=1.3})}
/* 돌진: 길 끝에서 가장 가까운 빈자리에 서고, 끝에 서 있던 아군은 옆으로 밀림 */
function dzDash(u,S,t,m,nm,dur){const c=dzC(u),sp=a=>dur*Math.min(1,Math.hypot(a.x-c[0],a.y-c[1])/Math.max(1,S[S.length-1][2]));sgHit(u,t,m,nm,sp);if(!D||!u.on)return;let q=null;
 for(let i=S.length-1;i>0&&!q;i--){const [X,Y]=S[i];for(const a of onMap('a'))if(a.x>=X&&a.x<X+2&&a.y>=Y&&a.y<Y+2){let f=null;for(let k=1;k<=4&&!f;k++)for(let i=-k;i<=k&&!f;i++)for(let j=-k;j<=k&&!f;j++){const x=a.x+i,y=a.y+j;if(Math.max(Math.abs(i),Math.abs(j))===k&&dWalk(x,y)&&!occAt(x,y)&&!(x>=X&&x<X+2&&y>=Y&&y<Y+2))f=[x,y]}if(f){stepUnit(a,f[0],f[1]);if(a===D.lead)syncLead(true)}}if(bigFree(X,Y,2,u))q=[X,Y]}
 if(q){u.dash={a:[u.x,u.y],b:q,at:performance.now(),dur};sgFx({k:'dz_petal',c:[u.x+.5,u.y+.5],a:[u.x,u.y],b:q,row:u.type==='pboss'?0:1,go:dur,dur:dur+1100});u.x=q[0];u.y=q[1];u.ax=null}SFX.play('slash');sgBoom(dur*.5,5)}
function dzGlide(u,q,dur=520){u.dash={a:[u.x,u.y],b:q,at:performance.now(),dur};u.x=q[0];u.y=q[1];u.ax=null}
/* 기술 끝: 둘 다 h턴 쉼 */
function dzDone(h,pose,pk){const Z=dzDz(),P=duoP();Z.hold=D.turn+h;Z.pose=pose||null;Z.pk=pk||null;if(P)P.lastW=D.turn+h-1}
const dzNear=u=>{const [cx,cy]=dzC(u);return sgAl().sort((a,b)=>Math.hypot(a.x-cx,a.y-cy)-Math.hypot(b.x-cx,b.y-cy))[0]};

const DUP={
 /* ① 프리마 하이킥 */
 kick(act){const u=duoP(),a=dzNear(u);if(!u||!a)return false;const c=dzC(u),g=dzAng(c,[a.x,a.y]);if(Math.hypot(a.x-c[0],a.y-c[1])>5)return false;
  const mk=(g,n)=>dzCone(u,g,4.7,.82),g2=g+(Math.random()<.5?1:-1)*Math.PI/2,two=act>=2&&mk(g2).length>=6,t=mk(g);if(t.length<4)return false;
  sgFirst(u,'dz_kick','무대 앞자리는 위험해! 프리마 하이킥~!','알파가 다리를 들면 바라보는 방향이 고정돼요 · 옆이나 뒤로 돌아가세요');
  dlog(two?'알파가 두 번 차려고 해요! 2턴 뒤 ① 곧바로 ② · 끊을 수 없어요':'알파가 다리를 들어 올려요! 2턴 뒤 앞쪽 부채꼴 · 끊을 수 없어요','red');
  const boom=(u,W,ang)=>{dzAct(u,[26,27,27,28],110);sgHit(u,W.t,.95,'프리마 하이킥',()=>130,z=>{const dx=Math.round(Math.cos(ang)),dy=Math.round(Math.sin(ang));for(let i=0;i<2;i++){const X=z.x+dx,Y=z.y+dy;if(!dWalk(X,Y)||occAt(X,Y))break;stepUnit(z,X,Y)}if(z===D.lead)syncLead(true)});if(!D)return;sgFx({k:'dz_kick',c:dzC(u),ang,dur:420});SFX.play('slash');sgBoom(130,6)};
  return bWarn(u,{k:'dz_kick',dz:'kick',nm:two?'더블 하이킥':'프리마 하이킥',stop:'no',cd:2,t,t2:two?mk(g2):null,ang:g,ang2:g2,c,res(u,W){boom(u,W,g);if(!D||u.hp<=0||!u.on)return;
   if(two)return void bWarn(u,{k:'dz_kick',dz:'kick',nm:'한 번 더!',stop:'no',cd:1,n:2,t:W.t2,ang:g2,c,res(u,W){boom(u,W,g2);dzDone(1,'pboss','kick')}});dzDone(1,'pboss','kick')}})},
 /* ② 폭주 피루엣 */
 piro(act){const u=duoP();if(!u||!D.lead)return false;const c=dzC(u);let g=0,S=null;for(const L of [D.lead,...sgAl().filter(z=>z!==D.lead)]){g=dzAng(c,[L.x,L.y]);S=dzPath(c,g,11);if(S.length>=4&&S[S.length-1][2]>=3.5)break;S=null}if(!S)return false;const len=S[S.length-1][2],t=dzLane(c,g,len);
  sgFirst(u,'dz_piro','아무도 날 못 멈춰~ 빙글빙글~♪','방향이 정해진 뒤에는 안 바뀌어요 · 길 옆으로 빠지면 끝에서 알파가 어지러워해요');dlog('알파가 돌 준비를 해요! 2턴 뒤 직선으로 돌진 · 끊을 수 없어요','red');
  return bWarn(u,{k:'dz_piro',dz:'piro',nm:'폭주 피루엣',stop:'no',cd:2,t,ang:g,c,len,res(u,W){dzDash(u,S,W.t,1,'폭주 피루엣',560);if(!D||u.hp<=0||!u.on)return;u.st.dizzy=2;dlog('알파가 너무 돌아서 어지러워해요! 받는 피해 +30%','gold');dzDone(1,null)}})},
 /* ③ 푸른 발끝: 검기 셋, 사이는 안전 */
 toe(act){const u=duoB(),L=D.lead;if(!u||!L)return false;const c=dzC(u),g=dzAng(c,[L.x,L.y]),A=[g-.61,g,g+.61],t=lCells((x,y)=>{if(x>=u.x&&x<u.x+2&&y>=u.y&&y<u.y+2)return false;const dx=x-c[0],dy=y-c[1],d=Math.hypot(dx,dy);return d<=9.5&&A.some(a=>{const p=dx*Math.cos(a)+dy*Math.sin(a);return p>.6&&Math.abs(dy*Math.cos(a)-dx*Math.sin(a))<=.72})});if(t.length<8)return false;
  sgFirst(u,'dz_toe','내 발끝을 똑똑히 봐 둬.','검기 세 줄 사이의 빈틈은 안전해요');dlog('베타의 발끝에 푸른빛이 모여요! 2턴 뒤 검기 세 줄 · 끊을 수 없어요','red');
  return bWarn(u,{k:'dz_toe',dz:'toe',nm:'푸른 발끝',stop:'no',cd:2,t,ang:g,A,c,res(u,W){dzAct(u,[13,13,13,14],150);sgHit(u,W.t,.95,'푸른 발끝',a=>80+52*Math.hypot(a.x-c[0],a.y-c[1]));if(!D)return;sgFx({k:'dz_cres',c,A,dur:640});SFX.play('slash');sgBoom(160,4);dzDone(1,'bboss2')}})},
 /* ④ 그 자리는 내 무대야: 턴마다 리더가 서 있던 자리에 조명, 3턴 뒤 같은 순서로 폭발 (tick 에서 진행) */
 light(act){const u=duoB(),Z=dzDz();if(!u||!D.lead)return false;sgFirst(u,'dz_light','그 자리는 내 무대야. 비켜.','조명은 서 있던 자리에 순서대로 세 번 생기고, 생긴 순서대로 터져요 · 계속 옮겨 다니세요');dlog('베타가 조명을 불러요! 턴마다 리더 발밑에 하나씩, 3턴 뒤 순서대로 터져요','red');Z.L=[];Z.ln=3;Z.next=act>=2?'piro':null;dzLightAdd(Z);return true},
 /* ⑤ 엇갈린 파드되 */
 cross(act){const P=duoP(),B=duoB(),L=D.lead;if(!P||!B||!L)return false;const free=(X,Y)=>!onMap('a').some(z=>z.x>=X&&z.x<X+2&&z.y>=Y&&z.y<Y+2);let bst=null;
  for(let ox=-3;ox<=2;ox++)for(let oy=-3;oy<=2;oy++){const c=[L.x+ox+.5,L.y+oy+.5],R=[];
   for(const g of [0,Math.PI/2,Math.PI/4,-Math.PI/4])for(const s of [0,Math.PI]){const a=g+s,bk=dzPath(c,a+Math.PI,6);let st=null;for(let i=bk.length-1;i>0;i--)if(free(bk[i][0],bk[i][1])){st=bk[i];break}if(!st||st[2]<2.4)continue;const c0=[st[0]+.5,st[1]+.5],S=dzPath(c0,a,13);if(!S.length||S[S.length-1][2]<st[2]+2)continue;R.push({ax:g,a,st,c0,S,len:S[S.length-1][2]})}
   const far=(p,q)=>Math.max(Math.abs(p[0]-q[0]),Math.abs(p[1]-q[1]))>=2;for(const p of R)for(const q of R){if(q.ax===p.ax||!far(q.st,p.st)||!far(q.st,p.S[p.S.length-1]))continue;const s=p.len+q.len-(Math.abs(ox+.5)+Math.abs(oy+.5))*.8+Math.random()*2;if(!bst||s>bst.s)bst={p,q,s}}}
  if(!bst)return false;const {p,q}=bst;
  dzGlide(P,[p.st[0],p.st[1]]);dzGlide(B,[q.st[0],q.st[1]]);sgFirst(P,'dz_cross','베타, 호흡 맞춰! 하나, 둘~','①번 길이 먼저, ②번 길이 다음이에요 · 두 길이 안 지나는 빈 곳에 서세요');dlog('엇갈린 파드되! 3턴 뒤 알파가 ①, 이어서 베타가 ② 길로 지나가요 · 끊을 수 없어요','red');
  const t1=dzLane(p.c0,p.a,p.len),t2=dzLane(q.c0,q.a,q.len);
  return bWarn(P,{k:'dz_cross',dz:'cross',nm:'엇갈린 파드되',stop:'no',cd:3,t:t1,t2,ang:p.a,ang2:q.a,c:p.c0,c2:q.c0,len:p.len,len2:q.len,res(u,W){dzDash(u,p.S,W.t,1,'엇갈린 파드되 ①',560);if(!D||u.hp<=0||!B.on)return;
   bWarn(B,{k:'dz_cross',dz:'cross',nm:'이어서 ②',stop:'no',cd:1,n:2,at:D.turn,t:t2,ang:q.a,c:q.c0,len:q.len,res(b,W){dzDash(b,q.S,W.t,1,'엇갈린 파드되 ②',560);if(!D||b.hp<=0)return;dlog('둘이 함께 마무리 포즈를 잡아요 · 지금이 때릴 차례예요!','gold');dzDone(2,'both')}})}})},
 clash:()=>SGG.clash(duoB())};
function dzLightAdd(Z){const L=D.lead;if(!L||Z.ln<=0)return;Z.L.push({x:L.x,y:L.y,t:3,n:4-Z.ln,at:performance.now()});Z.ln--;SFX.play('coin')}
const dzLC=z=>lCells((x,y)=>Math.hypot(x-z.x,y-z.y)<=1.5);
const DUORD={1:['kick','toe','piro','light'],2:['cross','kick','light','clash','toe']};

/* ---------- 막 틀 ---------- */
Object.assign(LMAIN,{pboss:{tier:1,need:5,cd:[3,3,3]}});LMAIN.bboss2=LMAIN.pboss;delete BTANK.pboss;Object.assign(BMUL,{pboss:[1.5,1],bboss2:[1.5,1]});
BPAT.pboss={cd:[2,2],
 init(u){u.marks=[.75,.5];u.lastW=D.turn-1;D.lb=D.lb||{};D.dz={i:S.castleClear?Math.floor(Math.random()*4):0,hold:0,L:[],ln:0};
  /* 몸 반쪽이 벽에 걸쳐 있으면 옆 빈자리로 */if(!bigFree(u.x,u.y,2,u)){const q=bigNear(u.x,u.y,2,u,6);if(q){u.x=q[0];u.y=q[1];u.ax=null}}
  const b=D.units.find(z=>z.type==='bboss2'&&z.on)||bSpawn('bboss2',u.x-4,u.y);if(!b)return;Object.assign(b,{boss:true,big:2,intro:1,landed:1,landAt:0,aware:true,still:true,one:1});bInit(b);b.bact=1;b.act=1;b.atk=u.atk;b.def=u.def;b.maxhp=u.maxhp;b.hp=u.hp;b.marks=u.marks;u.dzS=b.dzS=1;u._dh=b._dh=u.hp;
  /* 무대: 둘레가 가장 넓게 트인 자리. 좁은 복도로 끌려가 쓸 기술이 없으면 여기로 돌아옴 */{let h=null;for(const [x,y] of lCells(()=>true)){if((x+y)%2||!bigFree(x,y,2,u)&&!bigFree(x,y,2,b))continue;let n=0;for(let i=-7;i<=7;i++)for(let j=-6;j<=6;j++)if(dWalk(x+i,y+j))n++;const s=n-Math.hypot(x-u.x,y-u.y)*.3;if(!h||s>h.s)h={x,y,s}}if(h)D.dz.home=[h.x,h.y]}
  const RS=new Set(jkFlood(u.x,u.y,(x,y)=>Math.abs(x-u.x)<=10&&Math.abs(y-u.y)<=7).map(String));
  /* 시작할 때 둘이 겹쳐 서지 않게 5칸쯤 떨어뜨림 */if(Math.max(Math.abs(b.x-u.x),Math.abs(b.y-u.y))<4||!bigFree(b.x,b.y,2,b)||!RS.has(b.x+','+b.y)){let best=null;for(let y=u.y-4;y<=u.y+4;y++)for(let x=u.x-8;x<=u.x+8;x++){const d=Math.abs(x-u.x);if(d<4||!RS.has(x+','+y)||!bigFree(x,y,2,b))continue;const s=Math.abs(d-5)+Math.abs(y-u.y)*1.5+(x>u.x?3:0);if(!best||s<best.s)best={x,y,s}}const q=best?[best.x,best.y]:bigNear(b.x,b.y,2,b,8);if(q){b.x=q[0];b.y=q[1];b.ax=null}}},
 tick(){dzSync();if(D.sgg)return;const P=duoP(),B=duoB();if(!P||!B)return;const Z=dzDz(),r=P.hp/P.maxhp;if(B.binv&&D.turn>B.binv){B.inv=0;B.binv=0}
  /* 조명: 만들기 → 3턴 뒤 순서대로 */
  if(Z.L.length||Z.ln>0){for(const z of Z.L)z.t--;for(const z of Z.L.filter(z=>z.t<=0)){const t=dzLC(z);sgHit(B,t,.85,'무대 조명',()=>120);if(!D)return;sgFx({k:'dz_blast',c:[z.x,z.y],dur:620});sgBoom(120,5)}Z.L=Z.L.filter(z=>z.t>0);if(Z.ln>0)dzLightAdd(Z);
   if(!Z.L.length&&Z.ln<=0){if(Z.next&&!(P.down>0)&&!D.warn){Z.next=null;dzDone(0);P.lastW=D.turn;try{if(DUP.piro(2))return}catch(e){console.error(e)}}Z.next=null;dzDone(1,'bboss2')}return}
  if(D.warn||D.busy||P.down>0||B.down>0)return;
  if(P.act===1&&r<=.5){bActGo(P,2,'합동 공연',null);B.act=2;B.inv=1;B.binv=D.turn+1;Z.i=0;Z.hold=D.turn;lSay([LBL('pboss','이제부터가 진짜 공연이야! 주인공은 당연히 나고!'),LBL('bboss2','…가운데 자리는 내 거라고 몇 번을 말해.')],900);return}
  if(!Z.c1&&r<=.75&&!P.binv){Z.c1=1;if(SGG.clash(B))return}},
 start(u){const Z=dzDz();if(u.type!=='pboss'||D.warn||Z.L.length||Z.ln>0||D.turn<=Z.hold||!duoB())return false;const act=u.act===2?2:1,L=DUORD[act];
  for(let i=0;i<L.length;i++){const k=L[Z.i++%L.length];let ok=false;try{ok=DUP[k](act)}catch(e){console.error('duo',k,e)}if(ok)return true}
  const P=duoP(),B=duoB(),h=Z.home;if(h&&Math.hypot(P.x-h[0],P.y-h[1])>6){const q=bigNear(h[0]+2,h[1],2,P,6),r=q&&bigNear(h[0]-3,h[1],2,B,6);if(q&&r&&!(Math.abs(q[0]-r[0])<2&&Math.abs(q[1]-r[1])<2)){dzGlide(P,q,700);dzGlide(B,r,700);SFX.play('step');dlog('둘이 넓은 무대로 돌아갔어요 · 좁은 곳에서는 공연을 안 해요','red');dzDone(1,null);return true}}return false},
 danger(x,y){const Z=D.dz,W=D.warn;if(Z&&Z.L)for(const z of Z.L)if(Math.hypot(x-z.x,y-z.y)<=1.5)return true;return !!(W&&W.dz&&(W.t2&&W.t2.some(c=>c[0]===x&&c[1]===y)||W.t.some(c=>c[0]===x&&c[1]===y)))},
 info(){return ''}};
BPAT.bboss2=Object.assign({},BPAT.pboss,{init(){},tick:BPAT.pboss.tick,start:()=>false});
/* ①이 끝난 그 턴에 베타 차례가 이어서 와도 ②는 다음 턴에 터지게(같은 턴에 겹쳐 나가면 피할 틈이 없음) */
{const _t=bossTurn;bossTurn=function(u){if(D&&D.warn&&D.warn.at===D.turn&&u&&D.warn.u===u.id)return true;return _t.apply(this,arguments)}}
/* 짝이 공연하거나 둘이 쉬는 동안에는 때리지도 따라가지도 않음 */
{const _e=eAI;eAI=function(u){if(D&&u&&u.dzS){if(D.sgg)return;const Z=dzDz(),own=D.warn&&D.warn.u===u.id;if(!own&&!(u.down>0)&&!(u.binv&&D.turn<=u.binv)&&(D.warn||Z.L.length||Z.ln>0||D.turn<=Z.hold))return}return _e.apply(this,arguments)}}

/* ===================== ⑥ 「주인공은 나야!」 (실시간) ===================== */
const DUCL={aim:[8000,6800],lock:1200,dash:430,r:1.25};
const dzRay=(p,g,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1];return[dx*Math.cos(g)+dy*Math.sin(g),Math.abs(dy*Math.cos(g)-dx*Math.sin(g))]};
SGG.clash=function(b){const P=duoP(),B=duoB(),L=jkLead();if(!P||!B||!L)return false;let best=null;const sv=[P.x,P.y,B.x,B.y];P.x=P.y=-9;B.x=B.y=-9;
 try{for(let X=L.x-8;X<=L.x+7;X++)for(let Y=L.y-6;Y<=L.y+6;Y++){if(!bigFree(X,Y,2,B))continue;const c=[X+.5,Y+.5],n=lCells((x,y)=>Math.hypot(x-c[0],y-c[1])<=4.3).length;if(n<44)continue;
   for(const [g,pen] of [[0,0],[Math.PI,0],[.5,1],[-.5,1],[Math.PI-.5,1],[Math.PI+.5,1],[Math.PI/2,3],[-Math.PI/2,3]]){/* 알파는 g 반대쪽 6.5칸, 리더가 설 곳은 g 쪽 */const A=dzPath(c,g+Math.PI,7);let q=null;for(let i=1;i<A.length;i++)if(A[i][2]>=5.1&&bigFree(A[i][0],A[i][1],2,P)){q=A[i];break}if(!q)continue;const bk=dzPath(c,g,5);if(bk[bk.length-1][2]<3)continue;
    const w=[1,-1].map(s=>[Math.round(c[0]-Math.cos(g)*1.2+Math.cos(g+s*Math.PI/2)*3.4),Math.round(c[1]-Math.sin(g)*1.2+Math.sin(g+s*Math.PI/2)*3.4)]).filter(p=>dWalk(p[0],p[1])&&(!occAt(p[0],p[1])||occAt(p[0],p[1]).side==='a'));if(!w.length)continue;/* 처음 서는 자리까지도 알파가 막힘없이 닿아야 함(돌진 표시가 벽에 안 걸리게) */const A0=[q[0]+.5,q[1]+.5],ok=w.filter(p=>{const d=Math.hypot(p[0]-A0[0],p[1]-A0[1]),S=dzPath(A0,dzAng(A0,p),d+2);return S.length&&S[S.length-1][2]>=d+.8});if(!ok.length)continue;w.splice(0,w.length,...ok);w.sort((p,q)=>q[1]-p[1]);const s=Math.hypot(c[0]-L.x,c[1]-L.y)+pen*2-n*.05;if(!best||s<best.s)best={X,Y,c,q,g,w:w[0],s}}}}
 finally{[P.x,P.y,B.x,B.y]=sv}
 if(!best)return false;const {c,q,w}=best,act=P.act===2?2:1;dzDz().L=[];dzDz().ln=0;
 const G={k:'clash',ext:1,ph:'aim',pt:0,pd:DUCL.aim[act-1],c,A:P,B,a0:[q[0]+.5,q[1]+.5],ang:0,good:0,tip:'알파와 나 사이에 베타를 두세요!',
  block:(x,y)=>Math.hypot(x-c[0],y-c[1])>9.5,
  tick(G){const e=G.t-G.pt,l=D.lead;if(!l)return;const aim=()=>{G.ang=dzAng(G.a0,[l.x,l.y]);const r=dzRay(G.a0,G.ang,G.c);G.good=r[0]>0&&r[1]<=DUCL.r;G.gd=r[0]};
   if(G.ph==='aim'){const g0=G.good;aim();if(G.good&&!g0)SFX.play('coin');const s=Math.ceil((G.pd-e)/1000);if(s<=3&&s>0&&s!==G.sec){G.sec=s;SFX.play('ui')}if(e>=G.pd){G.ph='lock';G.pt=G.t;SFX.play('warn');D.shake={at:performance.now(),amp:3}}}
   else if(G.ph==='lock'&&e>=DUCL.lock){G.ph='dash';G.pt=G.t;SFX.play('slash');const S=dzPath(G.a0,G.ang,12);let end=S[S.length-1];if(G.good){const d=Math.max(0,G.gd-1.9);end=S.filter(z=>z[2]<=d).pop()||S[0]}else{let i=S.length-1;while(i>0&&!bigFree(S[i][0],S[i][1],2,P))i--;end=S[i]}G.end=end;G.dd=Math.max(180,DUCL.dash*end[2]/6);P.dash={a:[P.x,P.y],b:[end[0],end[1]],at:performance.now(),dur:G.dd};
     if(!G.good){const r=dzRay(G.a0,G.ang,[l.x,l.y]);G.hit=r[0]>0&&r[0]<=S[S.length-1][2]+2.8&&r[1]<=1.25}}
   else if(G.ph==='dash'&&e>=G.dd+(G.good?0:120))dzClashEnd(G)}};
 stepUnit(B,best.X,best.Y);B.dash=null;dzGlide(P,[q[0],q[1]]);
 dlog('「주인공은 나야!」 알파의 돌진 길이 리더를 따라와요 · 알파와 나 사이에 베타를 두고, 방향이 고정되면 비키세요 · 그동안 둘은 무적이에요','red');
 const r=sggBegin(B,G,'피날레는 내가 맡을게.');G.hid=G.hid.filter(z=>z!==P);P.on=true;P.inv=1;lSay([LBL('pboss','잠깐, 내 차례잖아!')],500);
 const F=[[0,0],[-1,0],[1,0],[0,1],[0,-1],[1,1],[-1,1]],used=new Set;[D.lead,...sggParty()].forEach(u=>{const f=F.map(([i,j])=>[w[0]+i,w[1]+j]).find(p=>dWalk(p[0],p[1])&&!used.has(p+'')&&!(p[0]>=B.x&&p[0]<B.x+2&&p[1]>=B.y&&p[1]<B.y+2))||w;used.add(f+'');stepUnit(u,f[0],f[1])});syncLead(true);return r};
function dzClashEnd(G){const P=G.A,B=G.B,l=D.lead,now=performance.now();P.x=G.end[0];P.y=G.end[1];P.ax=null;P.dash=null;P.inv=0;sggEnd(G);if(!D)return;B.inv=0;
 if(G.good){for(const u of [P,B]){u.down=3;u.brk=0;u.dzCr=now;u.st.dizzy=0;delete u.st.dizzy}const m=[(G.c[0]+P.x+.5)/2,(G.c[1]+P.y+.5)/2];sgFx({k:'dz_clash',c:m,dur:900});D.dzcap={t:'충돌! 둘 다 넘어졌어요',at:now};SFX.play('boom');SFX.play('lvup');D.shake={at:now,amp:12};fxBurst(m[0]*32+16,m[1]*32,['#ff7fc0','#8f9bff','#ffd84a','#fff'],30,150,900);
  dlog('알파가 베타를 들이받았어요! 피날레 취소 · 둘 다 3턴 동안 무방비 · 받는 피해 1.5배','gold');lSay([LBL('bboss2','동선 좀 지켜!'),LBL('pboss','네가 거기 서 있었잖아!')],1300);dzDone(3,null);hud();draw();return}
 if(G.hit&&l){sgHit(P,[[l.x,l.y]],1.15,'주인공의 돌진',()=>0);if(!D)return;sgBoom(0,8)}else dlog('돌진은 피했지만 베타의 피날레가 남았어요!','red');
 if(l&&B.hp>0){const g=dzAng(dzC(B),[l.x,l.y]),t=dzCone(B,g,8.2,.75);D.lb=D.lb||{};dlog('베타의 피날레! 2턴 뒤 넓은 부채꼴 · 베타 옆이나 뒤로 가세요','red');bWarn(B,{k:'dz_fan',dz:'fan',nm:'푸른 피날레',stop:'no',cd:2,t,ang:g,c:dzC(B),res(b,W){dzAct(b,[17,17,17,14],170);sgHit(b,W.t,1.1,'푸른 피날레',a=>90+45*Math.hypot(a.x-W.c[0],a.y-W.c[1]));if(!D)return;sgFx({k:'dz_wave',c:W.c,ang:g,dur:760});SFX.play('roar');sgBoom(200,8);dzDone(1,'bboss2')}})}
 sggSettle(500)}

/* ===================== 그리기 ===================== */
function dzSpr(x,k,cx,cy,w,o={}){const im=dzIm();if(!im)return;x.save();if(o.a!=null)x.globalAlpha*=Math.max(0,Math.min(1,o.a));if(o.add)x.globalCompositeOperation='lighter';x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.translate(cx,cy);if(o.r)x.rotate(o.r);if(o.sy)x.scale(1,o.sy);x.drawImage(im,k*320,0,320,320,-w/2,-w*(o.oy==null?.5:o.oy),w,w);x.restore()}
const DUPK='255,80,165',DUBL='88,120,255';
/* 가는 길 화살표 */
function dzArrow(x,T,c,g,len,rgb,now,o={}){const X=c[0]*T+T/2,Y=c[1]*T+T/2;x.save();x.translate(X,Y);x.rotate(g);let e2=0;while(e2<len+.6&&dWalk(Math.round(c[0]+Math.cos(g)*(e2+.5)),Math.round(c[1]+Math.sin(g)*(e2+.5))))e2+=.5;if(!o.free)len=Math.min(len,Math.max(1.6,e2-.4));const p=.5+.5*Math.sin(now/(o.urg?70:160));x.fillStyle=`rgba(255,255,255,${.35+.35*p})`;x.strokeStyle=`rgba(${rgb},.95)`;x.lineWidth=2;for(let d=1.6;d<len+.6;d+=1.5){const k=(d+now/420%1.5)*T;if(k>(len+.8)*T)continue;x.beginPath();x.moveTo(k-7,-11);x.lineTo(k+7,0);x.lineTo(k-7,11);x.lineTo(k-1,0);x.closePath();x.fill();x.stroke()}x.restore()}
function dzArc(x,T,c,g,R,half,rgb,now){const X=c[0]*T+T/2,Y=c[1]*T+T/2;x.save();x.strokeStyle=`rgba(255,255,255,${.6+.3*Math.sin(now/130)})`;x.lineWidth=2.6;x.setLineDash([10,7]);x.lineDashOffset=-now/30;x.beginPath();x.moveTo(X+Math.cos(g-half)*T*1.4,Y+Math.sin(g-half)*T*1.4);x.lineTo(X+Math.cos(g-half)*T*R,Y+Math.sin(g-half)*T*R);x.arc(X,Y,T*R,g-half,g+half);x.lineTo(X+Math.cos(g+half)*T*1.4,Y+Math.sin(g+half)*T*1.4);x.stroke();x.restore()}
const dzNum=(x,cx,cy,n,rgb)=>{x.save();x.fillStyle=`rgb(${rgb})`;x.beginPath();x.arc(cx,cy,13,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2.6;x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`900 17px ${BFONT}`;x.fillText(n,cx,cy+1);x.restore()};
function dzWarn(x,T,now,W){const urg=W.cd<=1,B=W.u===(duoB()||{}).id,rgb=B?DUBL:DUPK,mid=(c,g,d)=>[(c[0]+Math.cos(g)*d)*T+T/2,(c[1]+Math.sin(g)*d)*T+T/2];
 if(W.t2){const r2=W.dz==='cross'?DUBL:DUPK;alBase(x,T,W.t2,now,.16,false,r2)}
 alBase(x,T,W.t,now,.36,urg,rgb);
 if(W.dz==='kick'){dzArc(x,T,W.c,W.ang,4.7,.82,rgb,now);if(W.t2||W.n){dzNum(x,...mid(W.c,W.ang,3.1),W.n||1,rgb);if(W.t2)dzNum(x,...mid(W.c,W.ang2,3.1),2,'150,50,110')}}
 else if(W.dz==='fan')dzArc(x,T,W.c,W.ang,8.2,.75,rgb,now);
 else if(W.dz==='toe')for(const a of W.A)dzArrow(x,T,W.c,a,8.6,rgb,now,{urg});
 else if(W.dz==='piro')dzArrow(x,T,W.c,W.ang,W.len,rgb,now,{urg});
 else if(W.dz==='cross'){dzArrow(x,T,W.c,W.ang,W.len,rgb,now,{urg});if(W.t2)dzArrow(x,T,W.c2,W.ang2,W.len2,DUBL,now);dzNum(x,...mid(W.c,W.ang,2.1),W.n||1,rgb);if(W.t2)dzNum(x,...mid(W.c2,W.ang2,2.1),2,DUBL)}}
{const _w=bWarnDraw;bWarnDraw=function(x,T,now,W){if(!W||!W.dz)return _w.apply(this,arguments);try{dzWarn(x,T,now,W)}catch(e){console.error(e);return _w.apply(this,arguments)}}}
/* 바닥: 조명 · 충돌 유도 길 */
function dzFloor(x,T,now){const Z=D.dz,G=D.sgg&&D.sgg.k==='clash'?D.sgg:null;
 if(Z&&Z.L)for(const z of Z.L){const urg=z.t<=1,k=Math.min(1,(now-z.at)/260);alBase(x,T,dzLC(z),now,urg?.3:.14,urg,DUBL);dzSpr(x,2,z.x*T+T/2,z.y*T+T/2,T*3.95*(.7+.3*k),{oy:.615,a:k*(urg?.8+.2*Math.sin(now/60):.9)})}
 if(G&&G.st!=='intro'){const run=G.st==='run',a=G.a0,X=a[0]*T+T/2,Y=a[1]*T+T/2,g=run?G.ang:dzAng(a,[D.lead.x,D.lead.y]),lock=G.ph==='lock',dash=G.ph==='dash',len=(G.good?Math.max(2,G.gd):11)*T,col=G.good?'255,214,80':DUPK,p=.5+.5*Math.sin(now/(lock?45:150));
  if(!dash){x.save();x.translate(X,Y);x.rotate(g);const w=T*(lock?1.25:.95);const gr=x.createLinearGradient(0,0,len,0);gr.addColorStop(0,`rgba(${col},${lock?.75:.45})`);gr.addColorStop(.85,`rgba(${col},${lock?.6:.3})`);gr.addColorStop(1,`rgba(${col},${G.good?.5:0})`);x.fillStyle=gr;x.fillRect(T*.8,-w,len-T*.8,w*2);x.strokeStyle=lock?`rgba(255,255,255,${.55+.45*p})`:`rgba(255,255,255,.7)`;x.lineWidth=lock?5:2.4;if(!lock){x.setLineDash([12,8]);x.lineDashOffset=-now/22}x.beginPath();x.moveTo(T*.8,-w);x.lineTo(len,-w);x.moveTo(T*.8,w);x.lineTo(len,w);x.stroke();x.restore();dzArrow(x,T,a,g,len/T-.6,col,now,{urg:lock,free:1});
   /* 베타 발밑: 기 모으는 원 */const cx=G.c[0]*T+T/2,cy=G.c[1]*T+T;x.save();x.strokeStyle=G.good?'#ffe07a':'#a8b4ff';x.lineWidth=3;for(let i=0;i<2;i++){x.globalAlpha=.8-.35*i;x.beginPath();x.ellipse(cx,cy,T*(1.5+.35*i+.12*Math.sin(now/140+i)),T*(.62+.14*i),0,0,7);x.stroke()}x.restore()}
  /* 표식: 리더 발밑 */const l=D.lead;if(l&&!dash){const [vx,vy]=vpos(l),r=T*(.62+.07*Math.sin(now/110));x.save();x.strokeStyle=lock?'#ff5a6a':'#ff7fc0';x.lineWidth=3.4;x.beginPath();x.ellipse(vx*T+T/2,vy*T+T*.86,r,r*.46,0,0,7);x.stroke();x.restore()}}
 for(const f of D.sgfx||[]){const t=now-f.at,e=t/f.dur;if(e<0||e>=1)continue;if(f.k==='dz_kick'){const X=f.c[0]*T+T/2,Y=f.c[1]*T+T/2,k=Math.min(1,e*1.7),a0=f.ang-.82,a1=a0+1.64*k;x.save();x.globalAlpha=e<.55?1:1-(e-.55)/.45;x.globalCompositeOperation='lighter';for(const [r,w,c] of [[4.2,26,'rgba(255,90,170,.5)'],[4.35,12,'rgba(255,190,225,.85)'],[4.5,4,'#fff']]){x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.beginPath();x.arc(X,Y,T*r,a0,a1);x.stroke()}x.restore()}}}
{const _o=dOverlay;dOverlay=function(x,T,now){try{if(D&&(D.dz||D.sgg))dzFloor(x,T,now||performance.now())}catch(e){console.error(e)}return _o.apply(this,arguments)}}
/* 캐릭터 위: 이펙트 · 숫자 */
function dzTop(x,T,now){const Z=D.dz,G=D.sgg&&D.sgg.k==='clash'?D.sgg:null;
 if(Z&&Z.L)for(const z of Z.L.slice().reverse()){dzNum(x,z.x*T+T/2-T*1.62,z.y*T+T/2-T*.5,z.n,DUBL);alBadge(x,z.x*T+T/2+T*1.62,z.y*T+T/2-T*.5,z.t)}
 if(Z&&!G&&!D.warn&&Z.hold>=D.turn&&Z.pose)for(const u of [duoP(),duoB()]){if(!u||Z.pose!=='both'&&Z.pose!==u.type)continue;const [vx,vy]=vpos(u);x.save();bPill(x,(vx+1)*T,(vy+2)*T+T*.42,'때릴 차례!','rgba(210,120,30,.95)','#fff');x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
 if(G)for(const u of [G.A,G.B]){const [vx,vy]=vpos(u);x.save();bPill(x,(vx+1)*T,(vy+2)*T+T*.42,'무적','rgba(120,80,200,.95)','#fff');x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
 for(const f of D.sgfx||[]){const t=now-f.at,e=t/f.dur;if(e<0||e>=1)continue;const X=f.c&&f.c[0]*T+T/2,Y=f.c&&f.c[1]*T+T/2;
  if(f.k==='dz_cres')for(const a of f.A){const d=1+8.6*Math.min(1,e*1.15);dzSpr(x,0,X+Math.cos(a)*d*T,Y+Math.sin(a)*d*T,T*2.5,{r:a,a:e<.75?1:1-(e-.75)/.25})}
  else if(f.k==='dz_petal'){const N=Math.max(6,Math.round(Math.hypot(f.b[0]-f.a[0],f.b[1]-f.a[1])*2.2));for(let i=0;i<N;i++){const p=(i+.5)/N,q=(t-f.go*p)/950;if(q<0||q>=1)continue;const h=i*2.399,sd=(i%2?1:-1)*(.35+.5*((i*.618)%1)),dx=f.b[0]-f.a[0],dy=f.b[1]-f.a[1],l=Math.hypot(dx,dy)||1,px=f.a[0]+dx*p+1-dy/l*sd*(1+q),py=f.a[1]+dy*p+1.1+dx/l*sd*(1+q)*.8-.9*Math.sin(Math.min(1,q*1.4)*Math.PI)*.6+q*.35;dzRose(x,f.row,[3,6,4,8,7,5][i%6],px*T,py*T,T*(.42+.18*((i*.37)%1)),h+q*3.2,q<.12?q/.12:1-Math.max(0,(q-.45)/.55))}
   const z=(t-f.go)/520;if(z>=0&&z<1)dzRose(x,f.row,10,(f.b[0]+1)*T,(f.b[1]+1.45)*T,T*(1.5+1.7*(1-(1-z)*(1-z))),0,z<.25?.85:.85*(1-(z-.25)/.75))}
  else if(f.k==='dz_blast'){const k=Math.min(1,e*3);dzSpr(x,3,X,Y,T*4.1*(.75+.3*k),{oy:.65,a:e<.5?1:1-(e-.5)/.5})}
  else if(f.k==='dz_clash'){const k=Math.min(1,e*5);dzSpr(x,4,X,Y-T*.7,T*6*(.4+.65*k-.05*Math.max(0,e-.2)),{a:e<.6?1:1-(e-.6)/.4,r:.05*Math.sin(now/40)*(1-e)})}
  else if(f.k==='dz_wave')for(const o of [-.5,0,.5]){const d=1.6+5.2*(1-(1-e)*(1-e)),a=f.ang+o;dzSpr(x,5,X+Math.cos(a)*d*T,Y+Math.sin(a)*d*T,T*4.6,{r:a+.6,a:e<.55?1:1-(e-.55)/.45})}}}
{const _b=bossWorld;bossWorld=function(x,T){_b.apply(this,arguments);if(!D)return;try{if(D.dz||D.sgg||D.sgfx)dzTop(x,T,performance.now())}catch(e){console.error(e)}}}
/* 화면 고정: 안내 글 */
function dzHud(x,cv){const G=D.sgg&&D.sgg.k==='clash'&&D.sgg.st!=='intro'?D.sgg:null,now=performance.now(),cap=D.dzcap?now-D.dzcap.at:9e9;if(!G&&cap>2400)return;const [VX,VY,W,H]=binView(cv),s=Math.min(W,H)/720;x.save();x.setTransform(1,0,0,1,VX,VY);x.textAlign='center';x.textBaseline='middle';
 const txt=(t,X,Y,px,c,o='#2a0a24')=>{x.font=`900 ${Math.round(px)}px ${BFONT}`;const q=x.measureText(t).width;if(q>W*.9){px*=W*.9/q;x.font=`900 ${Math.round(px)}px ${BFONT}`}x.lineJoin='round';x.lineWidth=px*.28;x.strokeStyle=o;x.strokeText(t,X,Y);x.fillStyle=c;x.fillText(t,X,Y)},Y0=H*.84;
 if(!G){const k=Math.min(1,cap/160);x.globalAlpha=cap>1900?(2400-cap)/500:1;txt(D.dzcap.t,W/2,H*.62,44*s*(1.6-.6*k),'#ffe07a')}
 else if(G.st!=='run')txt(G.tip,W/2,Y0,32*s*(1+.04*Math.sin(now/90)),'#fff2a8');
 else if(G.ph==='aim'){const k=1-(G.t-G.pt)/G.pd,w=360*s,h=15*s,Y=Y0+30*s;txt(G.good?'좋아요! 이 자리에서 기다리세요':'베타 뒤로 돌아가 알파의 길을 막으세요!',W/2,Y0,35*s,G.good?'#ffe07a':'#ffd0ea');x.fillStyle='#2a0a24';x.fillRect(W/2-w/2-4*s,Y-4*s,w+8*s,h+8*s);x.fillStyle='rgba(255,244,224,.25)';x.fillRect(W/2-w/2,Y,w,h);x.fillStyle=k<.35?'#ff5a7a':G.good?'#ffd84a':'#ff9ad0';x.fillRect(W/2-w/2,Y,w*Math.max(0,k),h)}
 else if(G.ph==='lock')txt(G.good?'방향 고정! 알파가 베타에게 돌진해요':'방향 고정! 옆으로 피하세요!',W/2,Y0,42*s*(1+.05*Math.sin(now/50)),G.good?'#ffe07a':'#ff8a9a');
 x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
{const _s=bossScreen;bossScreen=function(x,cv){_s.apply(this,arguments);if(!D||!D.sgg&&!D.dzcap)return;try{dzHud(x,cv)}catch(e){console.error(e)}}}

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
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{if(D.units.some(u=>u.type==='pboss')){for(const k in DUOI){GIMG(DUOI[k]);GIMG(EN[k].ws)}dzIm()}}catch(e){}return r}}
