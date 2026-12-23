/* ===== 지하 도박장 대머리 직원들 (2026-12-23 사용자 그림: 「카지노(비밀통로)에 들어갈 대머리들」) =====
 그림 assets/npc/cas/staff.webp (360px 칸 12개, 발 352 · tools/cascut.py 원본.png) · 대사 얼굴 f0~4.png
 칸: 0 보라 조끼 카드 내밀기 · 1 빨간 조끼 카드 펼치기 · 2 흰 턱시도 칩 · 3 남색 카드 펼치기 · 4 보라 셔플 · 5 빨간 카드 돌리기
     6 흰 턱시도 칩 한 아름 · 7 남색 룰렛 공 · 8 보라 팔짱(한숨) · 9 보라 돈주머니 · 10 빨간 외알 안경 · 11 사장(손 흔들기)
 이름은 아직 없음(역할 이름으로 임시). 걷는 칸은 막지 않음(장식 + 말 걸기). */
const CSFA='assets/npc/cas/staff.webp?v=1',CSFF=i=>`assets/npc/cas/f${i}.png?v=1`;
/* x,y = 발 위치(방 그림 비율), fr = 평소 돌아가며 하는 포즈, hi = 가까이 오면, cut = 이 높이 아래는 가림(계산대 뒤) */
const CSTF=[
 {id:'cdl',n:'카드 딜러',f:0,x:.072,y:.352,fr:[0,4,0,8],hi:0,talk:'ccard',side:'l'},
 {id:'cdr',n:'카드 딜러',f:1,x:.927,y:.352,fr:[1,5,1,10],hi:1,talk:'ccard',side:'r'},
 {id:'cash',n:'환전원',f:2,x:.872,y:.612,cut:.585,fr:[2,2,6],hi:6,talk:'ccounter'},
 {id:'crou',n:'룰렛 딜러',f:3,x:.488,y:.585,fr:[3,7],hi:7,talk:'cdice'},
 {id:'boss',n:'도박장 사장',f:4,x:.385,y:.875,fr:[11],hi:11,big:1}];
const CSTS={};
const CSTL={
 cdl:[['어서 오세요~ 카드 테이블은 아직 준비 중이에요. 대신 셔플은 언제든 보여 드릴게요!',0],['패는 섞을수록 운도 섞이는 법이죠. 곧 테이블을 열 거예요!',0]],
 cdr:[['흠… 카드 게임은 곧 열립니다. 그때는 봐주는 거 없어요.',1],['이 외알 안경 앞에서 속임수는 안 통합니다. 기대하세요.',1]],
 boss:[['어서 오게! 지하 도박장에 온 걸 환영하네~ 감자만 있으면 누구든 손님이지!',4],['슬롯은 저쪽, 홀짝은 룰렛 테이블, 코인 바꾸는 건 카운터라네. 즐겁게 놀다 가게나!',4],['오늘의 경품은 매일 바뀐다네. 운 좋은 날엔 엄청난 게 나오지, 허허!',4],['너무 깊이 빠지진 말게나. 감자는 밭에서 자라도 시간은 안 자란다네~',4]]};
const CSTB={ccounter:['감자 1개에 코인 10개! 환전은 저한테 맡기세요.','오늘의 경품, 구경하고 가세요~','코인이 많으시네요! 부럽다~'],
 cdice:['자, 홀일까요 짝일까요?','더블이 나오면 5.5배!','공… 아니 주사위 굴러갑니다~'],cslot:['잭팟 터져라~!','슬롯은 사장님이 제일 좋아하시는 거예요!'],
 ccard:['카드 테이블은 곧 열려요~','오늘도 패가 잘 섞였네요.','흠, 손님 운이 좋아 보이는군요.'],boss:['어서 오게나~!','오늘은 감자 많이 가져왔나?','허허, 또 왔구먼!']};
const CSTG={cdl:'ccard',cdr:'ccard',cash:'ccounter',crou:'cdice',boss:'boss'};
const cstOn=()=>SCREEN==='village'&&!D&&typeof T2!=='undefined'&&T2.pan==='casino';
const cstById=id=>CSTF.find(o=>o.id===id);
/* 말풍선 (방 안 대사 없이 짧게) */
function cstSay(id,t,ms=2200){const s=CSTS[id]||(CSTS[id]={});s.say={t,until:performance.now()+ms};s.pose={f:cstById(id).hi,t:performance.now()+ms}}
function cstFrame(o,now){const s=CSTS[o.id]||(CSTS[o.id]={});
 if(s.pose&&now<s.pose.t)return s.pose.f;
 const near=Math.hypot(T2.x-o.x,(T2.y-o.y)*1.3)<(o.big?.1:.14);
 if(near&&!s.seen){s.seen=1;s.pose={f:o.hi,t:now+2200};if(!s.say||now>s.say.until)s.say={t:pick(CSTB[CSTG[o.id]]),until:now+2200};return o.hi}else if(!near&&Math.hypot(T2.x-o.x,T2.y-o.y)>.2)s.seen=0;
 if(!s.nx)s.nx=now+3500+Math.random()*4000;
 if(now>s.nx){s.nx=now+5000+Math.random()*5000;s.i=((s.i||0)+1)%o.fr.length;if(o.fr[s.i]!==o.fr[0])s.pose={f:o.fr[s.i],t:now+2200};s.i=0}
 return o.fr[0]}
function cstDraw(x,r){if(!cstOn())return;const im=GIMG(CSFA);if(!im.complete||!im.naturalWidth)return;
 const now=performance.now(),P=T2P.casino,sz=r.h*(P.cs||.07),chH=sz*1.6*102/120;
 /* 주인공보다 위(뒤)에 선 직원부터 그려서 겹칠 때 자연스럽게 */
 for(const o of CSTF.slice().sort((a,b)=>a.y-b.y)){const f=cstFrame(o,now),H=chH*(o.big?1.08:.95),k=H/300;
  const px=r.ox+o.x*r.w,py=r.oy+o.y*r.h,bob=Math.sin(now/560+o.x*9)*H*.008,flip=o.side==='r'&&f!==1&&f!==5&&f!==10?0:0;
  x.save();if(o.cut!=null){const cy=r.oy+o.cut*r.h;x.beginPath();x.rect(px-200*k,py-400*k,400*k,cy-(py-400*k));x.clip()}
  x.fillStyle='rgba(20,8,20,.28)';if(o.cut==null){x.beginPath();x.ellipse(px,py-2,H*.2,H*.05,0,0,7);x.fill()}
  x.imageSmoothingEnabled=false;x.drawImage(im,f*360,0,360,360,px-180*k,py-352*k+bob,360*k,360*k);x.restore();
  const s=CSTS[o.id];if(s&&s.say&&now<s.say.until){const t=s.say.t,fs=Math.max(11,r.h*.019);x.save();x.font=`700 ${fs}px sans-serif`;const tw=Math.min(x.measureText(t).width,r.w*.3),bw=tw+fs*1.2,bh=fs*1.9,bx=Math.min(r.ox+r.w-bw-6,Math.max(r.ox+6,px-bw/2)),by=py-H*1.12-bh;
   x.fillStyle='rgba(255,250,244,.96)';x.strokeStyle='#6a3a5a';x.lineWidth=2;x.beginPath();x.roundRect(bx,by,bw,bh,bh/2.4);x.fill();x.stroke();x.beginPath();x.moveTo(px-6,by+bh-1);x.lineTo(px,by+bh+8);x.lineTo(px+6,by+bh-1);x.fill();
   x.fillStyle='#3a1a2e';x.textAlign='center';x.textBaseline='middle';x.fillText(t,bx+bw/2,by+bh/2,tw);x.restore()}}}
{const _c=cutDraw;cutDraw=function(x,r,t,layer){if(layer!==1)try{cstDraw(x,r)}catch(e){}return _c.apply(this,arguments)}}
/* 사장에게 말 걸기 자리 */
{const _h=t2H;t2H=P=>{const L=_h(P);if(P!==T2P.casino)return L;return L.concat([{id:'cboss',n:'도박장 사장 · 말 걸기',r:[.35,.74,.42,.9],door:[.425,.84]}])}}
const CSK=(id,t,i)=>({n:cstById(id).n,f:CSFF(i),t});
{const _i=t2Inner;t2Inner=function(o){if(o&&cstOn()&&!CUT.on){
  if(o.id==='cboss'){const l=pick(CSTL.boss);CSTS.boss=CSTS.boss||{};CSTS.boss.pose={f:11,t:performance.now()+2500};dlgShow([CSK('boss',l[0],l[1])]);return true}
  if(o.id==='ccard'){const id=T2.x<.5?'cdl':'cdr',l=pick(CSTL[id]);CSTS[id]=CSTS[id]||{};CSTS[id].pose={f:id==='cdl'?4:5,t:performance.now()+2500};dlgShow([CSK(id,l[0],l[1])]);return true}
  if(o.id==='ccounter')cstSay('cash',pick(CSTB.ccounter));
  if(o.id==='cdice')cstSay('crou',pick(CSTB.cdice));
  if(o.id==='cslot')cstSay('boss',pick(CSTB.cslot),1800)}
 return _i.apply(this,arguments)}}
