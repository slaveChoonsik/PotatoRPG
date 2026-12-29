/* ===================== 연세탈모의원 「원장」 패턴 기획서 반영 (2026-12-29 사용자 기획서) =====================
   27k 의 BPAT.hboss 를 다시 덮어씀. 턴제 칸 전투에 맞게 옮김(피할 시간은 넉넉하게: 2~3턴).
   1막 「자신만만한 명의」 (4턴 간격): 강제 두피 치료 → 발모 샴푸 과다 처방 → 부작용이 없는 주사입니다 → 두피 정밀 진단
     · 강제 두피 치료: 치료 의자(hdryer) 3개 소환, 3턴에 2번 한 칸씩 가까운 동료를 쫓음. 옆에 붙으면 헬멧 연속 피해 + 1턴 기절.
                      의자가 원장 옆에 닿으면 충돌 → 원장 2턴 그로기(받는 피해 1.5배).
     · 발모 샴푸 과다 처방: 2턴 예고 뒤 바닥에 샴푸(8턴). 리더가 샴푸를 밟으면 그 방향으로 막힐 때까지 미끄러짐. 뿌린 뒤 4턴 동안 원장이 쫓아옴.
     · 부작용이 없는 주사입니다: 주사 인턴(hbaby) 4마리, 동료를 쫓아 주사(피해 + 둔화). 원장 옆에 닿으면 원장에게 주사 → 머리카락 폭발, 2턴 그로기.
     · 두피 정밀 진단: 3턴 동안 동료 자리를 기록 → 기록된 자리마다 3턴 뒤 치료기가 떨어짐(지나온 자리로 돌아가면 맞음).
   전환(원장 체력 0 → 2막 hboss2, 23 의 컷신 ep2Phase): BGM 멈춤 → 가발 낙하 → 정적 → 「보지 마!!!…」 → 광폭화 BGM(16 SONG.rage)
   2막 「폭주하는 대머리 원장」 (3턴 간격): 내 가발 돌려줘! → 대머리 반사광 → 내 가발 돌려줘! → 모발 이식 수술
     · 떨어진 가발(hwigm)이 맵을 돌아다님. 동료가 때리면 맞은 반대쪽으로 2칸 밀려남(피해 없음).
     · 내 가발 돌려줘!: 가발 쪽으로 돌진 예고(2턴, 처음 3턴) → 그 방향으로 쭉 돌진(길 위 동료 피해). 가발에 닿으면 가발만 도망,
                        벽에 부딪히면 2턴 그로기(딜타임).
     · 대머리 반사광: 머리를 닦음 → 3턴 뒤 + 모양 빛줄기 → 2턴 뒤 × 모양. 벽·기구 뒤(못 가는 칸 뒤)는 안전.
     · 모발 이식 수술: 집게 예고(3칸 너비, 2턴) → 맞으면 거대 가발이 씌워짐. 리더면 시야가 좁아짐 → 선풍기 옆으로 가면 벗겨짐(동료는 4턴 뒤 저절로).
   소환물: u.clk = 'chair' | 'intern' | 'wig' (eAI 감쌈). 상태: D.ch2 = {soap, chase, diag, fan}. */
{
const CHC={mir:'255,110,230',soap:'200,140,255',dash:'255,64,110',ray:'255,90,210',graft:'255,150,60',diag:'80,225,255'};
const chB=()=>D&&D.units.find(u=>u.on&&u.hp>0&&(u.type==='hboss'||u.type==='hboss2'));
const chAl=()=>onMap('a').filter(a=>a.hp>0);
const chS=()=>D.ch2||(D.ch2={soap:new Map,chase:0,diag:null,fan:null,fx:[]});
function chFirst(u,k,line,hint){D.chSeen=D.chSeen||{};if(D.chSeen[k])return;D.chSeen[k]=1;if(hint)setTimeout(()=>{if(D)bHint('💡 '+hint)},line?1400:200);if(line)bSay(u,line,250)}
function chFx(o){chS().fx.push(Object.assign({at:performance.now(),dur:700},o))}
function chHit(b,tiles,m,nm){const L=bHitList(b,tiles);if(L.length)withB(b,9,0,2,()=>{log(`${b.name}: ${nm}!`);for(const a of L)hit(b,a,m)});else dlog(`${nm}을(를) 피했어요!`,'ok');return L}
/* 원장 그로기(딜타임) */
function chStun(b,why){if(!b||b.hp<=0)return;b.down=2;b.brk=0;if(D.warn&&D.warn.u===b.id)D.warn=null;b.lastW=D.turn;dpop(b.id,why,'crit');dlog(`${b.name}: ${why} · 2턴 동안 그로기 · 받는 피해 1.5배`,'gold');SFX.play('brk');D.shake={at:performance.now(),amp:7}}
/* 원장·동료와 떨어진 빈 칸 */
function chSpot(b,minB,minA,R=9){const [cx,cy]=bCen(b);for(let i=0;i<300;i++){const x=Math.round(cx+(Math.random()*2-1)*R),y=Math.round(cy+(Math.random()*2-1)*R);if(!dWalk(x,y)||occAt(x,y))continue;if(Math.hypot(x-cx,y-cy)<minB)continue;if(chAl().some(a=>Math.max(Math.abs(a.x-x),Math.abs(a.y-y))<minA))continue;return[x,y]}return null}
/* 2026-12-29 점검: 칸이 화면 UI(파티 카드·체력바·아래 단추)에 가리는지 — 마지막 그리기 때의 변환으로 */
/* 2026-12-29 다시 점검: 샴푸 뒤 추격이 한 칸씩 곧장만 다가가서 기둥·침대에 막히면 그 자리에 멈췄음 → 큰 몸 그대로 길 찾기(가까운 길의 첫 칸) */
function chChase(u,L){const B=u.big||2,K=(x,y)=>x+','+y,ok=(x,y)=>typeof bigFree==='function'?bigFree(x,y,B,u):dWalk(x,y),near=(x,y)=>{const dx=L.x<x?x-L.x:L.x>x+B-1?L.x-x-B+1:0,dy=L.y<y?y-L.y:L.y>y+B-1?L.y-y-B+1:0;return dx+dy};
 if(near(u.x,u.y)<=1)return;const seen=new Map([[K(u.x,u.y),null]]);let q=[[u.x,u.y]],best=null,bd=near(u.x,u.y);
 for(let d=0;d<24&&q.length&&seen.size<3000;d++){const nq=[];for(const [x,y] of q)for(const [dx,dy] of D4){const nx=x+dx,ny=y+dy,k=K(nx,ny);if(seen.has(k)||!ok(nx,ny))continue;seen.set(k,K(x,y));const n=near(nx,ny);if(n<bd){bd=n;best=k}if(n<=1){q=[];nq.length=0;break}nq.push([nx,ny])}if(bd<=1)break;q=nq}
 if(!best)return bigChase(u,L);let k=best,st=K(u.x,u.y);while(seen.get(k)&&seen.get(k)!==st)k=seen.get(k);const [nx,ny]=k.split(',').map(Number);stepUnit(u,nx,ny)}
function chUi(X,Y){try{const m=D&&D._m;if(!m||typeof bUiHit!=='function')return false;const x={canvas:D._cv,getTransform:()=>m};return bUiHit(x,X*32-16,Y*32-40,X*32+48,Y*32+32)}catch(e){return false}}
function chGone(u,msg){u.on=false;u.hp=0;chFx({k:'puff',x:u.x,y:u.y,dur:500});if(msg)dlog(msg)}
function chSum(b,t,n,o,minB,minA){let k=0;for(let i=0;i<n;i++){const p=chSpot(b,minB,minA);if(!p)continue;const f=bSpawn(t,p[0],p[1],Object.assign({},o));if(!f)continue;f.aware=true;if(o.hpk){f.maxhp=Math.max(1,Math.round(f.maxhp*o.hpk));f.hp=f.maxhp}k++}return k}
const chNear=u=>chAl().sort((a,b)=>man(a,u)-man(b,u))[0]||null;

const CHP={
 /* 01 강제 두피 치료 */
 chair(b){if(D.units.some(z=>z.on&&z.clk==='chair'))return false;const n=chSum(b,'hdryer',3,{clk:'chair',clEnd:D.turn+10,name:'강제 치료 의자',hpk:1.4},5,3);if(!n)return false;
  chFirst(b,'chair','두피는 기다려 주지 않음. 치료 의자 출동.','치료 의자가 쫓아와요 · 원장 쪽으로 끌고 가서 원장 옆에 닿게 하면 원장이 기절해요');
  dlog(`${b.name}이(가) 치료 의자 ${n}개를 불러냈어요! 붙잡히면 헬멧 연속 피해 · 원장과 부딪히게 하면 원장 그로기`,'red');SFX.play('warn');return true},
 /* 02 발모 샴푸 과다 처방 */
 soap(b){const A=chAl();if(!A.length)return false;const t=[],s=new Set;
  for(const a of A){const ox=a.x+R(-2,2),oy=a.y+R(-2,2);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){if(Math.abs(i)+Math.abs(j)>2||Math.random()<.15)continue;const X=ox+i,Y=oy+j,k=X+','+Y;if(!s.has(k)&&dWalk(X,Y)){s.add(k);t.push([X,Y])}}}
  if(!t.length)return false;
  chFirst(b,'soap','발모 샴푸 듬뿍 처방해 드림. 많이 바를수록 잘 남.','샴푸를 밟으면 그 방향으로 벽에 닿을 때까지 미끄러져요 · 뿌린 뒤 원장이 쫓아와요');
  dlog(`${b.name}이(가) 샴푸 통을 흔들어요! 2턴 뒤 보라 칸에 샴푸가 깔려요 (8턴 동안 미끄러움)`,'red');
  return bWarn(b,{k:'ch_soap',ch:'soap',nm:'발모 샴푸 과다 처방',stop:'no',cd:2,t,res(b,W){const S2=chS();for(const [x,y] of W.t)S2.soap.set(x+','+y,D.turn+8);S2.chase=D.turn+4;chFx({k:'splash',t:W.t,dur:800});SFX.play('boom');
   dlog('바닥이 샴푸로 미끌미끌해졌어요! 원장이 치료기를 휘두르며 쫓아와요','red')}})},
 /* 03 부작용이 없는 주사입니다 */
 intern(b){if(D.units.some(z=>z.on&&z.clk==='intern'))return false;const n=chSum(b,'hbaby',4,{clk:'intern',clEnd:D.turn+12,name:'주사 인턴',hpk:.6},5,2);if(!n)return false;
  chFirst(b,'intern','부작용 없는 주사임. 진짜임. 맞아 보면 앎.','인턴이 주사를 놓으러 와요 · 원장 옆으로 유도하면 원장이 대신 맞고 머리카락이 폭발해요');
  dlog(`대머리 인턴 ${n}마리가 주사기를 들고 나왔어요! 원장 옆으로 끌고 가면 원장에게 주사`,'red');SFX.play('warn');return true},
 /* 04 두피 정밀 진단 */
 diag(b){const S2=chS();if(S2.diag)return false;S2.diag={recEnd:D.turn+3,marks:[]};
  chFirst(b,'diag','움직이지 마셈. 두피 정밀 진단 들어감.','지나간 자리가 기록돼요 · 3턴 뒤 그 자리에 치료기가 떨어져요 · 왔던 길로 돌아가지 마세요');
  dlog(`${b.name}이(가) 진단 모니터를 켰어요! 3턴 동안 지나간 자리가 기록되고, 3턴 뒤 차례로 치료기가 떨어져요`,'red');SFX.play('warn');return true},
 /* 05 내 가발 돌려줘! */
 dash(b){const w=D.units.find(z=>z.on&&z.clk==='wig');if(!w)return false;const [cx,cy]=bCen(b),dx=w.x-cx,dy=w.y-cy,dir=Math.abs(dx)>=Math.abs(dy)?[Math.sign(dx)||1,0]:[0,Math.sign(dy)||1];
  const P=chDashPath(b,dir,w,true);if(!P.t.length)return false;const first=!(D.chSeen&&D.chSeen.dash);
  chFirst(b,'dash','내 가발!!! 거기 서!!!','가발을 때리면 밀려나요 · 원장이 가발을 놓치고 벽에 부딪히면 그로기(딜타임)!');
  dlog(`${b.name}이(가) 가발을 노려봐요! ${first?3:2}턴 뒤 붉은 길로 돌진 · 길 위에 있으면 치여요`,'red');
  return bWarn(b,{k:'ch_dash',ch:'dash',nm:'내 가발 돌려줘!',stop:'no',cd:first?3:2,t:P.t,dir,res:chDashGo})},
 /* 06 대머리 반사광 */
 ray(b){const P=chRays(b,[[1,0],[-1,0],[0,1],[0,-1]],10);if(!P.t.length)return false;
  chFirst(b,'ray','이 광택… 세상의 모든 빛을 반사함.','빛줄기는 벽·기구에 막혀요 · 줄 사이 빈칸이나 기구 뒤로 피하세요 · 다음엔 × 모양으로 돌아가요');
  dlog(`${b.name}이(가) 머리를 닦아요… 반짝! 3턴 뒤 + 모양 반사광 → 이어서 × 모양`,'red');
  const two=(b,W)=>{chHit(b,W.t,.9,'대머리 반사광');chFx({k:'beam',segs:W.segs,dur:650});SFX.play('boom');D.shake={at:performance.now(),amp:5};
   if(!W.second&&b.hp>0&&b.on){const Q=chRays(b,[[1,1],[-1,1],[1,-1],[-1,-1]],8);if(Q.t.length){dlog('머리가 돌아가요! 2턴 뒤 × 모양 반사광 · 방금 맞은 + 줄 위가 안전해요','red');bWarn(b,{k:'ch_ray',ch:'ray',nm:'× 반사광',stop:'no',cd:2,t:Q.t,segs:Q.segs,second:1,res:two})}}};
  return bWarn(b,{k:'ch_ray',ch:'ray',nm:'대머리 반사광',stop:'no',cd:3,t:P.t,segs:P.segs,res:two})},
 /* 07 모발 이식 수술 */
 graft(b){const a=chNear(b);if(!a)return false;const [cx,cy]=bCen(b),dx=a.x-cx,dy=a.y-cy,d=Math.abs(dx)>=Math.abs(dy)?[Math.sign(dx)||1,0]:[0,Math.sign(dy)||1],B=b.big||1,t=[];
  for(let s=1;s<=6;s++)for(let w=-1;w<=B;w++){const X=d[0]?(d[0]>0?b.x+B-1+s:b.x-s):b.x+w,Y=d[1]?(d[1]>0?b.y+B-1+s:b.y-s):b.y+w;if(dWalk(X,Y))t.push([X,Y])}
  if(!t.length)return false;
  chFirst(b,'graft','환자분! 모발이 부족하시군요!','집게에 잡히면 거대한 가발이 씌워져 앞이 잘 안 보여요 · 선풍기 옆으로 가면 바람에 날아가요');
  dlog(`${b.name}이(가) 거대한 집게를 꺼냈어요! 2턴 뒤 주황 칸을 집어요`,'red');
  return bWarn(b,{k:'ch_graft',ch:'graft',nm:'모발 이식 수술',stop:'no',cd:2,t,dir:d,res(b,W){const L=chHit(b,W.t,.55,'모발 이식 수술');chFx({k:'pinch',t:W.t,dir:W.dir,dur:700});SFX.play('boom');
   for(const a of L){a.clWh=a===D.lead?D.turn+99:D.turn+4;dpop(a.id,'가발 착용!','crit')}
   if(L.length){const S2=chS();if(!S2.fan){const p=chFanSpot();if(p){S2.fan={x:p[0],y:p[1]};dlog('구석에 선풍기가 돌아가요 · 선풍기 옆으로 가면 가발이 날아가요','gold')}}}}})}};

/* 08 두피 난반사(2026-12-29 사용자 그림·지시): 원장 둘레 네 모서리에 거울을 세움 → 3턴 뒤 원장 머리 빛이 거울 사이(네 변)와 원장을 지나는 대각선 두 줄로 반사.
   줄 위에 있으면 최대 체력 50% 피해(방어 무시). 줄이 없는 칸이 안전지대. 쏜 뒤 거울은 깨져 사라짐. 그림 assets/clinic/mirror.webp(4×4 칸 192×128: 1줄 대기 반짝임 · 2줄 빛 받아 번쩍 · 3줄 깨짐 · 4줄 떨어져 세워짐) */
function chLine(x0,y0,x1,y1){const t=[],dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx-dy,x=x0,y=y0;for(let i=0;i<99;i++){t.push([x,y]);if(x===x1&&y===y1)break;const e2=2*e;if(e2>-dy){e-=dy;x+=sx}if(e2<dx){e+=dx;y+=sy}}return t}
CHP.mirror=function(b){const [fx,fy]=bCen(b),cx=Math.round(fx),cy=Math.round(fy);let C=null;
 const near=(x,y)=>{for(let r=0;r<=2;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const X=x+i*Math.sign(cx-x||1),Y=y+j*Math.sign(cy-y||1);if(dWalk(X,Y))return[X,Y]}return null};
 const RS=[[6,4],[5,4],[6,3],[5,3],[4,3],[4,2],[3,2]],box=(rx,ry)=>[[cx-rx,cy-ry],[cx+rx,cy-ry],[cx+rx,cy+ry],[cx-rx,cy+ry]];
 for(const [rx,ry] of RS){const c=box(rx,ry);if(c.every(([x,y])=>dWalk(x,y)&&!chUi(x,y))){C=c;break}}
 if(!C)for(const [rx,ry] of RS){const c=box(rx,ry);if(c.every(([x,y])=>dWalk(x,y))){C=c;break}}
 if(!C)for(const [rx,ry] of RS){const c=box(rx,ry).map(([x,y])=>near(x,y));if(c.every(Boolean)){C=c;break}}
 if(!C)return false;const segs=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]].map(([i,j])=>[C[i][0],C[i][1],C[j][0],C[j][1]]);
 const B=b.big||1,t=[],k=new Set;for(const g of segs)for(const [x,y] of chLine(...g)){const q=x+','+y;if(k.has(q)||!dWalk(x,y))continue;if(x>=b.x&&x<b.x+B&&y>=b.y&&y<b.y+B)continue;k.add(q);t.push([x,y])}
 chS().mir={c:C,at:performance.now(),fire:0};
 chFirst(b,'mirror','거울 설치 완료. 내 두피의 광채를 사방으로 나눠 드림.','거울 사이 빛줄기(네 변·대각선) 위는 최대 체력 50% 피해 · 줄 없는 칸으로!');
 dlog(`${b.name}이(가) 네 모서리에 거울을 세웠어요! 3턴 뒤 두피 난반사 · 빛줄기 위에 있으면 최대 체력 50% 피해`,'red');SFX.play('warn');
 return bWarn(b,{k:'ch_mir',ch:'mir',nm:'두피 난반사',stop:'no',cd:3,t,segs,res(b,W){const L=bHitList(b,W.t);
   if(L.length){dlog(`${b.name}: 두피 난반사!`,'red');for(const a of L){const v=Math.max(1,Math.round(a.maxhp*.5));a.hp=Math.max(0,a.hp-v);dpop(a.id,'-'+v,'crit');if(a.hp<=0){a.st={};dlog(`${a.name}이(가) 두피 난반사에 쓰러졌어요`,'bad')}}try{reap()}catch(e){}}else dlog('두피 난반사를 모두 피했어요!','ok');
   chFx({k:'beam',segs:W.segs,dur:800});const M=chS().mir;if(M)M.fire=performance.now();SFX.play('boom');D.shake={at:performance.now(),amp:8};
   setTimeout(()=>{if(D&&D.ch2&&D.ch2.mir===M)D.ch2.mir=null},1700)}})};
/* 돌진 길: 원장 2×2 몸이 dir 쪽으로 벽에 막힐 때까지 (동료는 지나감, 가발에 닿으면 멈춤) */
function chDashPath(b,dir,w,pre){const B=b.big||1,t=[],s=new Set;let x=b.x,y=b.y,n=0,end='wall';
 for(;n<16;n++){const nx=x+dir[0],ny=y+dir[1];let ok=true,wig=false;for(let i=0;i<B;i++)for(let j=0;j<B;j++){const X=nx+i,Y=ny+j;if(!dWalk(X,Y)){ok=false;continue}const o=occAt(X,Y);if(o&&o!==b&&o.side!=='a'){if(o===w)wig=true;else ok=false}}
  if(wig){end='wig';break}if(!ok)break;x=nx;y=ny;for(let i=0;i<B;i++)for(let j=0;j<B;j++){const k=(x+i)+','+(y+j);if(!s.has(k)){s.add(k);t.push([x+i,y+j])}}}
 return{t,x,y,end}}
function chDashGo(b,W){const w=D.units.find(z=>z.on&&z.clk==='wig'),P=chDashPath(b,W.dir,w),B=b.big||1,now=performance.now();
 if(P.x!==b.x||P.y!==b.y){b.ax=b.x;b.ay=b.y;b.at=now;b.x=P.x;b.y=P.y;b.face=D4.findIndex(o=>o[0]===W.dir[0]&&o[1]===W.dir[1])}
 const hitA=chAl().filter(a=>P.t.some(([x,y])=>x===a.x&&y===a.y));
 if(hitA.length)withB(b,9,0,2,()=>{log(`${b.name}: 내 가발 돌려줘!`);for(const a of hitA){hit(b,a,1);const q=freeNear(a.x+W.dir[1],a.y+W.dir[0],3);if(q){a.ax=a.x;a.ay=a.y;a.at=now;place(a,q[0],q[1])}}});
 chFx({k:'dust',t:P.t,dur:700});SFX.play('boom');D.shake={at:now,amp:6};
 if(P.end==='wig'&&w){const q=chSpot(b,5,2,8);dlog('원장이 가발을 잡기 직전, 가발이 폴짝 도망갔어요!','red');if(q){w.ax=w.x;w.ay=w.y;w.at=now;place(w,q[0],q[1])}}
 else setTimeout(()=>{if(D&&b.on&&b.hp>0)chStun(b,'쾅! 벽에 부딪혀 기절')},260)}
/* 반사광: 원장 몸에서 뻗는 빛줄기, 못 가는 칸(벽·기구)에서 멈춤 */
function chRays(b,dirs,n){const B=b.big||1,t=[],s=new Set,segs=[];for(const [dx,dy] of dirs){const st=[];
  if(dx&&dy)st.push([dx>0?b.x+B-1:b.x,dy>0?b.y+B-1:b.y]);else if(dx){for(let i=0;i<B;i++)st.push([dx>0?b.x+B-1:b.x,b.y+i])}else{for(let i=0;i<B;i++)st.push([b.x+i,dy>0?b.y+B-1:b.y])}
  for(const [sx,sy] of st){let X=sx,Y=sy,last=null;for(let i=0;i<n;i++){X+=dx;Y+=dy;if(!dWalk(X,Y))break;const k=X+','+Y;if(!s.has(k)){s.add(k);t.push([X,Y])}last=[X,Y]}if(last)segs.push([sx+dx*.5,sy+dy*.5,last[0],last[1]])}}
 return{t,segs}}
function chFanSpot(){const L=D.lead;if(!L)return null;const b=chB()||L;for(let i=0;i<300;i++){const [cx,cy]=bCen(b),x=Math.round(cx+(Math.random()*2-1)*9),y=Math.round(cy+(Math.random()*2-1)*9);if(!dWalk(x,y)||occAt(x,y))continue;const d=Math.max(Math.abs(x-L.x),Math.abs(y-L.y));if(d<5||d>9)continue;if(i<250&&chUi(x,y))continue;return[x,y]}return null}

const CHORD={1:['chair','soap','intern','diag'],2:['dash','ray','dash','mirror','graft']};
BPAT.hboss={cd:[4,3],
 init(u){u.marks=[];u.chI=0;D.ch2=null},
 tick(b){const S2=chS();
  /* 2막 시작: 1막 소환물·샴푸·진단 치우고 가발을 떨어뜨림 */
  if(b.type==='hboss2'&&b.act!==2){b.act=2;b.lastW=D.turn-2;/* 2026-12-29 점검: 1막 그로기가 이어지지 않게, 2막 체력은 1막과 같게(0.8×1.25), 첫 패턴은 다음 턴 */b.down=0;b.brk=b.brkMax||100;b.st={};b.maxhp=Math.round(b.maxhp*1.25);b.hp=b.maxhp;b.chI=0;for(const z of D.units)if(z.clk==='chair'||z.clk==='intern')chGone(z);S2.soap.clear();S2.diag=null;S2.chase=0;D.visOv=0;
   const f=bSpawn('hwigm',b.x-1,b.y+(b.big||1),{clk:'wig',name:'살아 움직이는 가발'});if(f){f.maxhp=f.hp=99999;f.atk=0;f.aware=true}
   dlog('2막 「폭주하는 대머리 원장」 · 떨어진 가발이 살아서 도망다녀요! 가발을 때리면 밀려나요','red')}
  /* 샴푸 마르기 */for(const [k,e] of S2.soap)if(D.turn>=e)S2.soap.delete(k);
  /* 진단: 기록 → 3턴 뒤 치료기 낙하 */
  const G=S2.diag;if(G){if(D.turn<G.recEnd){const s=new Set(G.marks.filter(m=>m.at===D.turn+3).map(m=>m.x+','+m.y));for(const a of chAl()){const k=a.x+','+a.y;if(!s.has(k)){s.add(k);G.marks.push({x:a.x,y:a.y,at:D.turn+3})}}}
   const now=G.marks.filter(m=>m.at<=D.turn);if(now.length){G.marks=G.marks.filter(m=>m.at>D.turn);chHit(b,now.map(m=>[m.x,m.y]),.7,'치료기 낙하');chFx({k:'drop',t:now.map(m=>[m.x,m.y]),dur:650});SFX.play('boom');D.shake={at:performance.now(),amp:3}}
   if(D.turn>=G.recEnd&&!G.marks.length)S2.diag=null}
  /* 거대 가발: 리더면 시야 좁아짐, 선풍기 옆에서 벗겨짐 */
  let any=false;for(const a of D.units)if(a.side==='a'&&a.clWh){if(!a.on||a.hp<=0||D.turn>=a.clWh||(S2.fan&&Math.max(Math.abs(a.x-S2.fan.x),Math.abs(a.y-S2.fan.y))<=1)){if(a.on&&a.hp>0){dpop(a.id,'가발 날아감!','skill');if(S2.fan&&Math.max(Math.abs(a.x-S2.fan.x),Math.abs(a.y-S2.fan.y))<=1)dlog(`선풍기 바람에 ${a.name}의 가발이 날아갔어요!`,'ok')}a.clWh=0}else any=true}
  D.visOv=D.lead&&D.lead.clWh?5:0;if(!any)S2.fan=null},
 start(u){const act=u.type==='hboss2'?2:1,L=CHORD[act];for(let i=0;i<L.length;i++){const k=L[(u.chI||0)%L.length];u.chI=(u.chI||0)+1;let ok=false;try{ok=CHP[k](u)}catch(e){console.error('clinic2',k,e)}if(ok)return true}return false}};
BPAT.hboss2=BPAT.hboss;

/* ----- 소환물 AI ----- */
function chairAI(u,b){if(D.turn>=u.clEnd)return chGone(u,'치료 의자가 멈춰 섰어요');
 if((D.turn+u.id)%3!==0){const t=chNear(u);if(t){const s=stepToward(u,t.x,t.y);if(s)stepUnit(u,...s)}}
 if(b&&man(u,b)===1&&!(b.down>0)){chGone(u);chFx({k:'crash',x:u.x,y:u.y,dur:700});chStun(b,'치료 의자에 부딪혀 기절');return}
 const a=chAl().find(a=>man(a,u)===1);if(a&&b){lunge(u,u.face);a.st.stun=Math.max(a.st.stun||0,1);withB(b,9,0,2,()=>{log(`강제 두피 치료! ${a.name}에게 헬멧이 내려와요`);for(let i=0;i<3;i++)hit(b,a,.22)});dpop(a.id,'기절','crit');chFx({k:'helmet',x:a.x,y:a.y,dur:900});chGone(u)}}
function internAI(u,b){if(D.turn>=u.clEnd)return chGone(u,'주사 인턴이 퇴근했어요');
 if(b&&man(u,b)===1&&!(b.down>0)){chGone(u);b.chHair=performance.now();chStun(b,'주사 맞고 머리카락 폭발');bSay(b,'으악! 머리카락이… 머리카락이 자람!!',200);return}
 const a=chAl().find(a=>man(a,u)===1);if(a&&b){lunge(u,u.face);withB(b,9,0,2,()=>{log(`${u.name}: 부작용 없는 주사!`);hit(b,a,.45)});a.st.slow=Math.max(a.st.slow||0,2);dpop(a.id,'둔화','crit');chGone(u);return}
 const t=chNear(u);if(t){const s=stepToward(u,t.x,t.y);if(s)stepUnit(u,...s)}
 if(b&&man(u,b)===1&&!(b.down>0)){chGone(u);b.chHair=performance.now();chStun(b,'주사 맞고 머리카락 폭발');bSay(b,'으악! 머리카락이… 머리카락이 자람!!',200)}}
function wigAI(u,b){if(Math.random()<.5)return;const ds=D4.slice().sort(()=>Math.random()-.5);if(b){const [cx,cy]=bCen(b);ds.sort((p,q)=>Math.hypot(u.x+q[0]-cx,u.y+q[1]-cy)-Math.hypot(u.x+p[0]-cx,u.y+p[1]-cy))}
 for(const [dx,dy] of ds.slice(0,3)){if(dWalk(u.x+dx,u.y+dy)&&!occAt(u.x+dx,u.y+dy)){stepUnit(u,u.x+dx,u.y+dy);break}}}
{const _e=eAI;eAI=function(u){if(u&&u.clk&&D){const b=chB();try{if(u.clk==='chair')chairAI(u,b);else if(u.clk==='intern')internAI(u,b);else if(u.clk==='wig')wigAI(u,b)}catch(e){console.error(e)}return}
 /* 샴푸 뒤 4턴: 원장이 치료기를 휘두르며 쫓아옴(멀어도) */
 if(u&&(u.type==='hboss')&&D&&D.ch2&&D.ch2.chase>=D.turn&&!(D.warn&&D.warn.u===u.id)&&!(u.down>0)&&D.lead&&man(u,D.lead)!==1&&!(u.binv&&D.turn<=u.binv)){/* 2026-12-29 점검: 옆 동료를 때리느라 제자리에 서 있지 않게 리더 쪽으로 먼저 움직임 */const x0=u.x,y0=u.y;chChase(u,D.lead);if(u.x===x0&&u.y===y0&&bossTurn(u))return;return}
 return _e.apply(this,arguments)}}
/* 가발은 맞으면 밀려남(피해 없음) */
{const _h=hit;hit=function(u,t,m,o){if(t&&t.clk==='wig'&&u&&u.side==='a'){const dx=Math.sign(t.x-u.x),dy=Math.sign(t.y-u.y);let n=0;if(t._pT!==D.turn||!t._pN){for(let i=0;i<2;i++){const X=t.x+dx,Y=t.y+dy;if(!(dx||dy)||!dWalk(X,Y)||occAt(X,Y))break;t.ax=t.x;t.ay=t.y;t.at=performance.now();t.x=X;t.y=Y;n++}t._pT=D.turn;t._pN=1}if(n)dpop(t.id,'튕겨남!','skill');return 0}return _h.apply(this,arguments)}}
/* 샴푸 위로 걸으면 막힐 때까지 미끄러짐 (리더만) */
{const _m=move;move=function(dx,dy){const L=D&&D.lead,ox=L&&L.x,oy=L&&L.y;const r=_m.apply(this,arguments);try{
 if(D&&D.ch2&&D.ch2.soap.size&&L&&D.lead===L&&L.hp>0&&(L.x!==ox||L.y!==oy)&&D.ch2.soap.has(L.x+','+L.y)){const sx=L.ax!=null?L.ax:ox,sy=L.ay!=null?L.ay:oy;let n=0;
  while(n<14&&dWalk(L.x+dx,L.y+dy)&&!occAt(L.x+dx,L.y+dy)){L.x+=dx;L.y+=dy;n++}
  if(n){L.ax=sx;L.ay=sy;L.at=performance.now();syncLead(true);dpop(L.id,'미끄덩!','skill');dlog(`${L.name}이(가) 샴푸에 미끄러졌어요!`,'bad');D.bump={x:L.x+dx,y:L.y+dy,at:performance.now()+180}}}}catch(e){console.error(e)}return r}}
/* 보스가 쓰러지면 남은 것 치우기 */
{const _c=bClear;bClear=function(){try{if(D){for(const z of D.units)if(z.clk&&z.on)chGone(z);for(const a of D.units)if(a.clWh)a.clWh=0;D.ch2=null}}catch(e){}return _c.apply(this,arguments)}}

/* ----- 그리기 ----- */
const chIm=k=>GIMG('assets/clinic/m/'+k+'.png?v=1');
function chSpr(x,k,fr,cx,by,w,o={}){const im=chIm(k);if(!im.complete||!im.naturalWidth)return false;x.save();if(o.a!=null)x.globalAlpha*=o.a;x.translate(cx,by);if(o.r)x.rotate(o.r);x.drawImage(im,fr*120,0,120,120,-w/2,-w*.97,w,w);x.restore();return true}
/* 사용자 그림(2026-12-29): props.webp(샴푸 웅덩이·떨어지는 치료기·선풍기·집게) · fx.webp(머리 반짝임·반사광·주사 머리카락·진단 표시), 둘 다 4×4 칸 192×128 */
function chPF(x,k,row,c,cx,cy,w,o={}){const im=GIMG('assets/clinic/'+k+'.webp?v=1');if(!im.complete||!im.naturalWidth)return false;const h=w*128/192;x.save();if(o.a!=null)x.globalAlpha*=o.a;if(o.add)x.globalCompositeOperation='lighter';x.translate(cx,cy);if(o.r)x.rotate(o.r);x.drawImage(im,c*192,row*128,192,128,-w/2,-h/2,w,h);x.restore();return true}
function chBase(x,T,t,rgb,now,a0){const S=new Set(t.map(([a,b])=>a+','+b)),pul=.5+.5*Math.sin(now/150);x.beginPath();for(const [X,Y] of t)x.rect(X*T,Y*T,T,T);x.fillStyle=`rgba(${rgb},${a0+.07*pul})`;x.fill();
 x.beginPath();for(const [X,Y] of t){const L=X*T,Q=Y*T;if(!S.has((X-1)+','+Y)){x.moveTo(L,Q);x.lineTo(L,Q+T)}if(!S.has((X+1)+','+Y)){x.moveTo(L+T,Q);x.lineTo(L+T,Q+T)}if(!S.has(X+','+(Y-1))){x.moveTo(L,Q);x.lineTo(L+T,Q)}if(!S.has(X+','+(Y+1))){x.moveTo(L,Q+T);x.lineTo(L+T,Q+T)}}
 x.lineCap='round';x.strokeStyle=`rgba(${rgb},${.5+.3*pul})`;x.lineWidth=2;x.stroke()}
function chBadge(x,cx,cy,n,rgb){x.save();x.fillStyle='rgba(18,6,18,.85)';x.beginPath();x.arc(cx,cy,11,0,7);x.fill();x.strokeStyle=`rgb(${rgb})`;x.lineWidth=2;x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`900 14px ${BFONT}`;x.fillText(n,cx,cy+1);x.restore()}
function chBeam(x,T,s,rgb,now,w,warn){const [a,b,c,d]=s,X0=a*T+T/2,Y0=b*T+T/2,X1=c*T+T/2,Y1=d*T+T/2;x.save();x.globalCompositeOperation='lighter';x.lineCap='round';
 if(warn){const fl=.55+.45*Math.sin(now/45+a*3+b);x.strokeStyle=`rgba(${rgb},${.3*fl})`;x.lineWidth=T*.8;x.beginPath();x.moveTo(X0,Y0);x.lineTo(X1,Y1);x.stroke();x.strokeStyle=`rgba(255,235,250,${.7+.3*fl})`;x.lineWidth=2.2;x.setLineDash([T*.35,T*.22]);x.lineDashOffset=-now/22;x.beginPath();x.moveTo(X0,Y0);x.lineTo(X1,Y1);x.stroke();x.setLineDash([])}
 else{x.strokeStyle=`rgba(${rgb},${.5*w})`;x.lineWidth=T*(.4+.9*w);x.beginPath();x.moveTo(X0,Y0);x.lineTo(X1,Y1);x.stroke();x.strokeStyle=`rgba(255,250,255,${.95*w})`;x.lineWidth=T*.22*w+1;x.beginPath();x.moveTo(X0,Y0);x.lineTo(X1,Y1);x.stroke()}x.restore()}
function chWarnDraw(x,T,now,W){const rgb=CHC[W.ch]||'255,80,120',b=D.units.find(z=>z.id===W.u);x.save();
 if(W.ch==='soap'){chBase(x,T,W.t,rgb,now,.22);for(const [X,Y] of W.t)if((X*7+Y*3)%3===0){x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(X*T+T*.5+Math.sin(now/300+X)*3,Y*T+T*.5-((now/30+X*9)%T)*.3,3,0,7);x.fill()}
  const m=W.t[0];chBadge(x,m[0]*T+T/2,m[1]*T-T*.4,W.cd,rgb)}
 else if(W.ch==='dash'){chBase(x,T,W.t,rgb,now,.2);x.strokeStyle='rgba(255,240,245,.85)';x.lineWidth=4;x.lineJoin=x.lineCap='round';const [dx,dy]=W.dir,off=(now/12)%(T*1.6);
  for(const [X,Y] of W.t)if(((X+Y)&1)===0){const cx=X*T+T/2+dx*(off-T*.8)*.4,cy=Y*T+T/2+dy*(off-T*.8)*.4;x.beginPath();x.moveTo(cx-dx*7-dy*8,cy-dy*7-dx*8);x.lineTo(cx+dx*5,cy+dy*5);x.lineTo(cx-dx*7+dy*8,cy-dy*7+dx*8);x.stroke()}
  if(b){const [vx,vy]=vpos(b),B=b.big||1;chBadge(x,(vx+B/2)*T,vy*T-T*.9,W.cd,rgb)}}
 else if(W.ch==='ray'){chBase(x,T,W.t,rgb,now,.14);for(const s of W.segs)chBeam(x,T,s,rgb,now,1,true);if(b){const [vx,vy]=vpos(b),B=b.big||1,cx=(vx+B/2)*T,cy=vy*T+T*.25,r=T*(1.1+.25*Math.sin(now/80));if(GIMG('assets/clinic/fx.webp?v=1').naturalWidth){chBadge(x,cx,vy*T-T*.9,W.cd,rgb)}else{x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(.4,`rgba(${rgb},.35)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
   /* 반짝이는 별 */for(let i=0;i<4;i++){const a=now/400+i*Math.PI/2,s=T*.35*(.6+.4*Math.sin(now/120+i));x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.beginPath();x.moveTo(cx+Math.cos(a)*r*.7-s,cy+Math.sin(a)*r*.5);x.lineTo(cx+Math.cos(a)*r*.7+s,cy+Math.sin(a)*r*.5);x.moveTo(cx+Math.cos(a)*r*.7,cy+Math.sin(a)*r*.5-s);x.lineTo(cx+Math.cos(a)*r*.7,cy+Math.sin(a)*r*.5+s);x.stroke()}x.restore();chBadge(x,cx,vy*T-T*.9,W.cd,rgb)}}}
 else if(W.ch==='mir'){chBase(x,T,W.t,rgb,now,.16);for(const s of W.segs)chBeam(x,T,s,rgb,now,1,true);if(b){const [vx,vy]=vpos(b);chBadge(x,(vx+1)*T,vy*T-T*.9,W.cd,rgb)}}
 else if(W.ch==='graft'){chBase(x,T,W.t,rgb,now,.2);const e=W.t[W.t.length-1],[dx,dy]=W.dir,k=.5+.5*Math.sin(now/110),cx=e[0]*T+T/2,cy=e[1]*T+T/2;x.strokeStyle='rgba(255,236,200,.95)';x.lineWidth=4;x.lineCap='round';
  /* 벌어졌다 오므라드는 집게 */if(chPF(x,'props',3,k<.33?2:k<.66?1:0,cx,cy-dy*T*.2,T*3,{r:Math.atan2(dy,dx)-Math.PI/2})){}else for(const sg of [-1,1]){x.beginPath();x.moveTo(cx-dx*T*1.2,cy-dy*T*1.2);x.lineTo(cx+(dy?sg*T*(.3+.5*k):0),cy+(dx?sg*T*(.3+.5*k):0));x.lineTo(cx+dx*T*.6+(dy?sg*T*.15:0),cy+dy*T*.6+(dx?sg*T*.15:0));x.stroke()}
  chBadge(x,cx,cy-T*.9,W.cd,rgb)}
 x.restore()}
{const _w=bWarnDraw;bWarnDraw=function(x,T,now,W){if(!W||!W.ch)return _w.apply(this,arguments);try{chWarnDraw(x,T,now,W)}catch(e){console.error(e);return _w.apply(this,arguments)}}}
/* 바닥층: 샴푸 웅덩이·진단 기록·선풍기·터지는 연출 */
function chFloor(x,T,now){const S2=D&&D.ch2;if(!S2)return;x.save();
 if(S2.soap.size){for(const [k,e] of S2.soap){const [X,Y]=k.split(',').map(Number),left=e-D.turn,a=left<=2?.35+.2*Math.sin(now/120):.6;if(!chPF(x,'props',0,(X*7+Y*3)%4,X*T+T/2,Y*T+T/2,T*1.45,{a:Math.min(1,a*1.5)})){x.fillStyle=`rgba(196,150,255,${a})`;x.beginPath();x.ellipse(X*T+T/2,Y*T+T/2,T*.58,T*.5,0,0,7);x.fill()}
   if((X+Y*3)%2===0){const r=2+2*((now/400+X)%1);x.strokeStyle=`rgba(255,255,255,${.6*(1-(now/400+X)%1)})`;x.lineWidth=1.5;x.beginPath();x.arc(X*T+T*.65,Y*T+T*.6-r,r,0,7);x.stroke()}}}
 const G=S2.diag;if(G){for(const m of G.marks){const n=m.at-D.turn,cx=m.x*T+T/2,cy=m.y*T+T/2,pul=.5+.5*Math.sin(now/(n<=1?70:160));if(!chPF(x,'fx',3,n<=1?1+Math.floor(now/120)%2:(n>=3?3:0),cx,cy,T*1.7)){x.fillStyle=`rgba(${CHC.diag},${.16+.14*pul})`;x.fillRect(m.x*T+2,m.y*T+2,T-4,T-4)}
   /* 떨어질 치료기 그림자 */x.fillStyle=`rgba(10,20,40,${.15+.2*(3-n)/3})`;x.beginPath();x.ellipse(cx,cy+T*.12,T*(.18+.1*(3-n)),T*(.08+.05*(3-n)),0,0,7);x.fill();x.fillStyle='#e8fbff';x.font=`900 ${Math.round(T*.42)}px ${BFONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(n,cx,cy-T*.05)}}
 x.restore()}
function chTop(x,T,now){if(!D)return;const S2=D.ch2,b=chB();x.save();
 /* 가발 쓴 리더 → 선풍기 길잡이(어둠 위에 그림) */if(S2&&S2.fan&&D.lead&&D.lead.clWh){const [lx,ly]=vpos(D.lead),ax=lx*T+T/2,ay=ly*T+T/2,bx=S2.fan.x*T+T/2,by=S2.fan.y*T+T/2;x.strokeStyle='rgba(180,230,255,.8)';x.lineWidth=3;x.setLineDash([8,8]);x.lineDashOffset=-now/25;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();x.setLineDash([])}
 if(S2&&S2.fan){const cx=S2.fan.x*T+T/2,cy=S2.fan.y*T+T/2,a=now/90;x.fillStyle='rgba(120,200,255,.18)';x.beginPath();x.arc(cx,cy,T*1.5,0,7);x.fill();x.strokeStyle='rgba(160,220,255,.5)';x.setLineDash([5,6]);x.lineDashOffset=-now/30;x.lineWidth=2;x.beginPath();x.arc(cx,cy,T*1.45,0,7);x.stroke();x.setLineDash([]);
  if(!chPF(x,'props',2,1+Math.floor(now/90)%3,cx,cy-T*.15,T*1.9)){x.fillStyle='#5a6a8a';x.fillRect(cx-3,cy-T*.1,6,T*.5);}
  if(false){x.save();x.translate(cx,cy-T*.25);x.strokeStyle='#8aa0c0';x.lineWidth=2;x.beginPath();x.arc(0,0,T*.42,0,7);x.stroke();for(let i=0;i<3;i++){x.rotate(a+i*2.094);x.fillStyle='rgba(200,235,255,.9)';x.beginPath();x.ellipse(T*.18,0,T*.2,T*.09,0,0,7);x.fill();x.rotate(-(a+i*2.094))}x.fillStyle='#ff7ab8';x.beginPath();x.arc(0,0,T*.08,0,7);x.fill();x.restore()}
  /* 바람 줄 */x.strokeStyle='rgba(220,245,255,.7)';x.lineWidth=1.6;for(let i=0;i<3;i++){const p=((now/700+i/3)%1),yy=cy-T*.5+i*T*.25;x.beginPath();x.moveTo(cx+T*(.5+p),yy);x.quadraticCurveTo(cx+T*(.8+p),yy-6,cx+T*(1.1+p),yy);x.stroke()}}
 /* 반사광 예고: 원장 머리 반짝임(원장 그림 위) */{const W=D.warn;if(W&&(W.ch==='ray'||W.ch==='mir')&&b){const [vx,vy]=vpos(b);chPF(x,'fx',0,W.second||W.cd<=1?2:[0,1,3][Math.floor(now/160)%3],(vx+1)*T,(vy+2)*T-T*4.5,T*3.4)}}
 /* 두피 난반사 거울 */if(S2&&S2.mir){const M=S2.mir,e=now-M.at,W=D.warn,hot=W&&W.ch==='mir'&&W.cd<=1;for(const [i,[X,Y]] of M.c.entries()){let r=0,c=0;
   if(M.fire){const f=now-M.fire;r=f<350?1:2;c=f<350?2:f<700?0:f<1050?1:f<1400?2:3}else if(e<700){r=3;c=Math.min(3,Math.floor(e/175))}else if(hot){r=1;c=[0,1,2,1][Math.floor(now/140)%4]}else c=Math.floor(now/260)%4;
   const im=GIMG('assets/clinic/mirror.webp?v=1');if(!im.complete||!im.naturalWidth)continue;const w=T*2.4,h=w*128/192;x.save();x.translate(X*T+T/2,Y*T+T*.85);if(i===1||i===2)x.scale(-1,1);x.drawImage(im,c*192,r*128,192,128,-w*.52,-h*.86,w,h);x.restore()}}
 /* 가발 쓴 동료 */for(const a of D.units)if(a.side==='a'&&a.on&&a.clWh){const [vx,vy]=vpos(a);chSpr(x,'hwigm',Math.floor(now/180)%4,vx*T+T/2,vy*T+T*.32+Math.sin(now/200)*1.5,T*1.25)}
 /* 진단 중: 원장 옆 모니터 */if(S2&&S2.diag&&b&&D.turn<S2.diag.recEnd){const [vx,vy]=vpos(b);chSpr(x,'hmon',Math.floor(now/200)%4,(vx-.4)*T,(vy+.2)*T,T*1.3);if(Math.floor(now/400)%2){x.fillStyle='#ff4a6a';x.beginPath();x.arc((vx-.75)*T,(vy-.95)*T,5,0,7);x.fill();x.fillStyle='#fff';x.font=`900 11px ${BFONT}`;x.fillText('REC',(vx-.55)*T,(vy-.92)*T)}}
 /* 주사 맞은 원장: 머리카락 폭발 */if(b&&b.chHair&&b.down>0){const [vx,vy]=vpos(b),B=b.big||1,cx=(vx+B/2)*T,cy=vy*T+T*.1,e=Math.min(1,(now-b.chHair)/600);if(chPF(x,'fx',2,Math.min(3,Math.floor(e*4)),cx,(vy+2)*T-T*3.4,T*2.6)){}else{x.strokeStyle='#7a3aa8';x.lineWidth=3;x.lineCap='round';for(let i=0;i<16;i++){const an=-Math.PI+i*Math.PI/15,L=T*(.6+1.3*e)*(.7+.3*Math.sin(i*3.1+now/150));x.beginPath();x.moveTo(cx+Math.cos(an)*T*.35,cy+Math.sin(an)*T*.25);x.quadraticCurveTo(cx+Math.cos(an+.3)*L*.7,cy+Math.sin(an+.3)*L*.7,cx+Math.cos(an)*L,cy+Math.sin(an)*L*.8);x.stroke()}}}
 /* 터지는 연출 */if(S2){S2.fx=S2.fx.filter(f=>now-f.at<f.dur);for(const f of S2.fx){const e=(now-f.at)/f.dur,w=1-e;
  if(f.k==='beam')for(const s of f.segs){const [a1,b1,c1,d1]=s,L=Math.hypot(c1-a1,d1-b1)*T+T*1.2;const fr=e<.2?0:e<.5?1:e<.75?2:3;x.save();x.globalCompositeOperation='lighter';x.translate((a1+c1)/2*T+T/2,(b1+d1)/2*T+T/2);x.rotate(Math.atan2(d1-b1,c1-a1));const im=GIMG('assets/clinic/fx.webp?v=1');if(im.complete&&im.naturalWidth){x.drawImage(im,fr*192,128,192,128,-L/2,-T*1.1,L,T*2.2);x.restore()}else{x.restore();chBeam(x,T,s,CHC.ray,now,w,false)}}
  else if(f.k==='drop'){for(const [X,Y] of f.t){const cx=X*T+T/2,cy=Y*T+T/2,d=Math.min(1,e*2.5);if(!chPF(x,'props',1,d<1?0:e<.55?1:e<.75?2:3,cx,cy-T*.45-(1-d)*T*3,T*2.5,{a:d<1?1:Math.min(1,w*2)}))chSpr(x,'hdryer',0,cx,cy+T*.4-(1-d)*T*3,T*1.1,{a:w});if(d>=1&&false){x.strokeStyle=`rgba(${CHC.diag},${w})`;x.lineWidth=3;x.beginPath();x.arc(cx,cy,T*(.3+1.2*(e-.4)),0,7);x.stroke()}}}
  else if(f.k==='splash'){x.fillStyle=`rgba(230,200,255,${.8*w})`;for(const [X,Y] of f.t)if((X+Y)%2===0){x.beginPath();x.arc(X*T+T/2,Y*T+T/2-Math.sin(e*Math.PI)*T*.6,3+3*w,0,7);x.fill()}}
  else if(f.k==='dust'){x.fillStyle=`rgba(230,210,220,${.55*w})`;for(const [X,Y] of f.t)if((X*3+Y)%2===0){x.beginPath();x.arc(X*T+T/2,Y*T+T*.7,T*.3*(.5+e),0,7);x.fill()}}
  else if(f.k==='pinch'){x.fillStyle=`rgba(${CHC.graft},${.4*w})`;for(const [X,Y] of f.t)x.fillRect(X*T+2,Y*T+2,T-4,T-4);const E=f.t[f.t.length-1],dr=f.dir||[0,1];if(E)chPF(x,'props',3,3,E[0]*T+T/2,E[1]*T+T/2,T*3,{a:Math.min(1,w*2),r:Math.atan2(dr[1],dr[0])-Math.PI/2})}
  else if(f.k==='puff'||f.k==='crash'||f.k==='helmet'){const cx=f.x*T+T/2,cy=f.y*T+T/2;if(f.k==='helmet')chSpr(x,'hdryer',6,cx,cy+T*.5,T*1.2,{a:w});x.fillStyle=f.k==='crash'?`rgba(255,220,120,${w})`:`rgba(255,255,255,${.7*w})`;for(let i=0;i<8;i++){const an=i*Math.PI/4,r=T*(.2+.8*e);x.beginPath();x.arc(cx+Math.cos(an)*r,cy+Math.sin(an)*r*.7,3*w+1,0,7);x.fill()}}}}
 x.restore()}
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{if(D){D._m=x.getTransform();D._cv=x.canvas}chFloor(x,T,now)}catch(e){console.error(e)}return r}}
/* 2026-12-29 점검: 진단 기록 칸(치료기가 떨어질 칸)을 동료 AI도 피하게 */
{const _i=inTele;inTele=function(x,y){if(_i.apply(this,arguments))return true;const G=D&&D.ch2&&D.ch2.diag;return !!(G&&G.marks.some(m=>m.x===x&&m.y===y&&m.at>D.turn))}}
{const _b=bossWorld;bossWorld=function(x,T){_b.apply(this,arguments);try{chTop(x,T,performance.now())}catch(e){console.error(e)}}}
}
