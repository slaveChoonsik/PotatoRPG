/* ===================== 여우 신사 9층 「여우신」 리마스터 (2026-12-31 사용자 설계안 「백색 구미호 여우신」·이펙트 9장) =====================
   17e 의 BPAT.kboss(꼬리 자르기·도리이·유혹·그림자)를 덮어씀. 설계안의 초 단위 시간은 턴으로 옮김. 전부 끊기 불가(피하는 패턴), 외형은 바뀌지 않음.
   1막 신수의 경고(100~70%)   : 여우불 → 발톱 → 봉인부
   2막 황금 신륜의 개방(~35%) : 구미의 울음 → 여우불 → 천륜의 심판 → 발톱 → 봉인부
   3막 천호의 마지막 신탁     : 천년의 환영 → 여우불 → 봉인부 → 천륜의 심판 → 천호강림(→ 3턴 탈진). 천호강림은 3막 첫 바퀴 확정, 그 뒤 두 바퀴에 한 번.
   막이 바뀌는 건 하던 기술이 끝난 다음(진행 중 기술은 끊지 않음).
   ① 신령의 여우불: 1턴 모음(꼬리 끝 여우불 6개) → 두 개씩 세 번(0.3초 간격) 리더가 있던 쪽으로. 방향은 모을 때 정해짐 → 옆으로 비키면 됨.
   ② 신수의 발톱: 3칸 안에 동료가 있을 때만. 1턴 앞발에 빛 → 앞 부채꼴 3칸 베기 → 1턴 빈틈(받는 피해 ×1.3).
   ③ 신령의 봉인부: 리더·동료 자리(서로 3칸 넘게 떨어진 곳) 3곳에 부적 → 2턴 뒤 3×3 봉인 폭발.
   ④ 구미의 울음: 2턴 울부짖음 → 안쪽 고리(1.5~3.5칸) → 다음 턴 바깥 고리(3.5~5.5칸). 고리마다 끊긴 틈(80°)이 있고 둘째 틈은 조금 돌아감.
   ⑤ 천륜의 심판: 2턴 신륜 → 여섯 방향 황금 광선 → 30° 돌아간 둘째 광선 1턴 예고 → 발사.
   ⑥ 천년의 환영: 본체가 흐려지고 리더 둘레 세 곳에 반투명 환영 → 2턴 동안 눈이 차례로 빛남 → 리더가 있던 자리로 한 줄씩 0.5초 간격 돌진 → 다음 차례에 진짜가 발톱.
   ⑦ 천호강림: 5턴 의식(여우구슬 3개를 부수면 그 자리에 수호 결계) → 실시간 5초 하늘이 갈라지고 천호가 내려옴 → 결계 밖 전부 폭발 → 3턴 탈진(그로기, 받는 피해 ×1.5).
   수치·대사는 Claude 제안·임시. 그림 assets/boss/kb_fx01~09.webp (tools/kboss/fx.py), 본체 28zx-kboss.js. */
const KBF={1:8,2:4,3:8,4:4,5:6,6:6,7:4,8:6,9:6};
const KBM={fire:.8,claw:2,seal:1.4,howl:1.3,judge:1.5,illu:1.2,pillar:1.4,burst:2.6};
const KBORD={1:['fire','claw','seal'],2:['howl','fire','judge','claw','seal'],3:['illu','fire','seal','judge','descend']};
const KBCD={1:3,2:2,3:2},KBNM={1:'신수의 경고',2:'황금 신륜의 개방',3:'천호의 마지막 신탁'};
const kbIm=i=>{const im=GIMG('assets/boss/kb_fx0'+i+'.webp?v=2');return im.complete&&im.naturalWidth?im:null};
const kbAl=()=>onMap('a').filter(a=>a.hp>0);
const kbLead=()=>D.chief&&D.chief.on&&D.chief.hp>0?D.chief:D.lead;
const kbAct=(u,L,dt=120)=>{u.kbA={at:performance.now(),L,dt}};
const kbFx=f=>{(D.kbfx=D.kbfx||[]).push(f)};
/* 그림 한 칸 그리기: ay = 칸 안에서 (cx,cy)에 오는 높이 비율(바닥 그림은 원판 가운데) */
function kbS(x,i,fr,cx,cy,w,o={}){const im=kbIm(i);if(!im)return false;const fw=im.width/KBF[i],fh=im.height,h=w*fh/fw;x.save();if(o.a!=null)x.globalAlpha*=Math.max(0,Math.min(1,o.a));if(o.add)x.globalCompositeOperation='lighter';
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.translate(cx,cy);if(o.r)x.rotate(o.r);x.scale(o.sx||1,o.sy||1);x.drawImage(im,Math.max(0,Math.min(KBF[i]-1,fr|0))*fw,0,fw,fh,-w/2,-h*(o.ay==null?.5:o.ay),w,h);x.restore();return true}
function kbSeen(u,k,hint,line,f){D.kbSeen=D.kbSeen||{};if(D.kbSeen[k])return;D.kbSeen[k]=1;if(line)kbSay(u,line,f);if(hint)setTimeout(()=>{if(D)bHint('💡 '+hint)},line?1300:150)}
/* 대사 얼굴: 0 차분 · 1 윙크 · 2 화남 · 3 지침 */
function kbSay(u,t,f=0,ms=250){const o=BFACE.kboss;BFACE.kboss='assets/fox/kboss_f'+f+'.png?v=1';bSay(u,t,ms);setTimeout(()=>{BFACE.kboss=o},ms+80)}
function kbRay(cx,cy,a,r0,len){const t=[],S=new Set;for(let s=r0;s<=r0+len;s+=.45){const X=Math.round(cx+Math.cos(a)*s),Y=Math.round(cy+Math.sin(a)*s);if(!dWalk(X,Y))break;const k=X+','+Y;if(!S.has(k)){S.add(k);t.push([X,Y])}}return t}
const kbUniq=t=>{const S=new Set,o=[];for(const c of t){const k=c+'';if(!S.has(k)){S.add(k);o.push(c)}}return o};
const kbSq=(X,Y,r=1)=>{const t=[];for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)if(dWalk(X+i,Y+j))t.push([X+i,Y+j]);return t};

/* ===== ① 신령의 여우불 ===== */
const KBO={n:9,cs:42,gap:300,off:[[-9,24],[-24,9],[-9,24]]};
function kbFire(u){const L=kbLead();if(!L)return false;const [cx,cy]=bCen(u),a0=Math.atan2(L.y-cy,L.x-cx);bFaceTo(u,L);
 const R=KBO.off.map(w=>w.map(d=>a0+d*Math.PI/180)),t=kbUniq(R.flat().flatMap(a=>kbRay(cx,cy,a,1.4,KBO.n)));
 kbSeen(u,'fire','여우불 방향은 지금 정해졌어요 · 옆으로 한두 칸 비켜 서세요','신령의 불이여, 길을 밝혀라.');
 dlog(`${u.name}의 꼬리 끝에 여우불 6개가 피어나요! 다음 턴 두 개씩 세 번 날아와요`,'red');kbAct(u,[18,19],200);
 return bWarn(u,{k:'kb_fire',kb:'fire',nm:'신령의 여우불',stop:'no',cd:1,t,R,at:performance.now(),res(u,W){const [cx,cy]=bCen(u);kbAct(u,[19,20,20,19,19,18],160);
   W.R.forEach((wv,k)=>{const W0=D;setTimeout(()=>{if(D===W0)SFX.play('fire')},k*KBO.gap);for(const a of wv)kbOrb(u,cx+Math.cos(a)*1.4,cy+Math.sin(a)*1.4,a,k*KBO.gap)});u.lastW=D.turn}})}
function kbOrb(u,x0,y0,a,dl0){const o={x0,y0,dx:Math.cos(a),dy:Math.sin(a),t:performance.now()+dl0,a};const al=kbAl();let hitA=null,k=0;
 for(;k<=KBO.n;k++){const px=x0+o.dx*k,py=y0+o.dy*k;if(k>0&&!dWalk(Math.round(px),Math.round(py)))break;hitA=al.find(z=>Math.abs(z.x-px)<.6&&Math.abs(z.y-py)<.6);if(hitA)break}
 o.end=Math.min(k,KBO.n);(D.kbo=D.kbo||[]).push(o);const dl=dl0+o.end*KBO.cs;kbFx({k:'orbx',x:x0+o.dx*o.end,y:y0+o.dy*o.end,a,at:o.t+o.end*KBO.cs,dur:360});
 if(hitA){const W=D;sgHit(u,[[hitA.x,hitA.y]],KBM.fire,'신령의 여우불',()=>dl);setTimeout(()=>{if(D===W)SFX.play('boom')},dl)}}

/* ===== ② 신수의 발톱 ===== */
function kbNear(u,r=3){return kbAl().filter(a=>cheb(a,u)<=r)}
function kbClaw(u,nm){const N=kbNear(u);if(!N.length)return false;const a=N.sort((p,q)=>cheb(p,u)-cheb(q,u))[0],fi=bFaceTo(u,a),t=bFan(u,fi,3,1);if(!t.length)return false;
 kbSeen(u,'claw','앞발이 빛나는 동안 정면에서 옆으로 비키세요 · 벤 뒤 1턴 빈틈','가까이 온 용기는 칭찬하마.');
 dlog(`${u.name}이(가) 앞발에 분홍빛을 모아요! 다음 턴 앞쪽 부채꼴을 할퀴어요`,'red');kbAct(u,[12,13],220);
 return bWarn(u,{k:'kb_claw',kb:'claw',nm:nm||'신수의 발톱',stop:'no',cd:1,t,fi,res(u,W){kbAct(u,[14,15,15,16,17],90);kbFx({k:'slash',u:u.id,fi:W.fi,at:performance.now()+70,dur:480});SFX.play('slash');{const W0=D;setTimeout(()=>{if(D===W0)SFX.play('heavy')},150)}
   sgHit(u,W.t,KBM.claw,'신수의 발톱',()=>150);if(!D)return;kbRest(u,1)}})}
function kbRest(u,n){u.kbRest=D.turn+n+1;u.lastW=D.turn+n;dpop(u.id,'빈틈!','crit');dlog(`${u.name}이(가) 자세를 가다듬어요 · ${n}턴 동안 받는 피해가 늘어요`,'gold')}

/* ===== ③ 신령의 봉인부 ===== */
function kbSeal(u){const L=kbLead();if(!L)return false;const C=[[L.x,L.y]],far=(X,Y)=>C.every(([x,y])=>Math.max(Math.abs(x-X),Math.abs(y-Y))>=3);
 for(const a of kbAl().filter(a=>a!==L).sort(()=>Math.random()-.5)){if(C.length>=3)break;if(far(a.x,a.y))C.push([a.x,a.y])}
 for(let tr=0;tr<40&&C.length<3;tr++){const r=3+Math.random()*2,b=Math.random()*7,X=Math.round(L.x+Math.cos(b)*r),Y=Math.round(L.y+Math.sin(b)*r);if(dWalk(X,Y)&&far(X,Y))C.push([X,Y])}
 const t=kbUniq(C.flatMap(([x,y])=>kbSq(x,y)));
 kbSeen(u,'seal','부적이 꽂힌 원(3×3) 밖으로 걸어 나가면 돼요','봉인의 부적이여, 내려앉아라.');
 dlog(`${u.name}의 신륜 둘레 부적 ${C.length}장이 빛나요! 2턴 뒤 봉인 원이 터져요`,'red');kbAct(u,[18,19,19],200);SFX.play('warn');
 return bWarn(u,{k:'kb_seal',kb:'seal',nm:'신령의 봉인부',stop:'no',cd:2,t,C,at:performance.now(),res(u,W){const now=performance.now();kbAct(u,[20,19,18],160);for(const [x,y] of W.C)kbFx({k:'sealx',x,y,at:now,dur:900});
   sgHit(u,W.t,KBM.seal,'신령의 봉인부',()=>160);if(!D)return;SFX.play('boom');D.shake={at:now,amp:6};u.lastW=D.turn}})}

/* ===== ④ 구미의 울음 ===== */
function kbRing(u,r0,r1,g){const gw=40*Math.PI/180;return sgCells(u,(d,a)=>{if(d<r0||d>r1)return false;let df=Math.abs(((a-g)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI);return df>gw})}
function kbHowl(u){const L=kbLead();if(!L)return false;const [cx,cy]=bCen(u),g=Math.atan2(L.y-cy,L.x-cx)+(Math.random()<.5?1:-1)*(.6+Math.random()*.8),t=kbRing(u,1.5,3.5,g);if(!t.length)return false;
 kbSeen(u,'howl','고리의 끊긴 틈(분홍 칸이 없는 쪽)으로 들어가 서세요 · 둘째 고리는 틈이 조금 돌아가요','들어라, 아홉 꼬리의 울음을.');
 dlog(`${u.name}이(가) 하늘을 향해 울부짖어요! 2턴 뒤 끊긴 고리 모양 충격파가 두 번 퍼져요`,'red');SFX.play('warn');
 return bWarn(u,{k:'kb_howl',kb:'howl',nm:'구미의 울음',stop:'no',cd:2,t,g,r:[1.5,3.5],at:performance.now(),res(u,W){kbHowlGo(u,W,1)}})}
function kbHowlGo(u,W,n){const [cx,cy]=bCen(u),now=performance.now();kbAct(u,[20,20,19],180);kbFx({k:'ring',x:cx,y:cy,g:W.g,r:W.r[1],at:now,dur:700});SFX.play('roar');D.shake={at:now,amp:5};
 sgHit(u,W.t,KBM.howl,'구미의 울음',()=>200);if(!D)return;
 if(n===1){const g2=W.g+(Math.random()<.5?1:-1)*.75,t=kbRing(u,3.5,5.5,g2);if(t.length){bWarn(u,{k:'kb_howl2',kb:'howl',nm:'구미의 울음 · 둘째',stop:'no',cd:1,t,g:g2,r:[3.5,5.5],at:now,res(u,W){kbHowlGo(u,W,2)}});return}}
 u.lastW=D.turn}

/* ===== ⑤ 천륜의 심판 ===== */
function kbBeams(u,a0){const [cx,cy]=bCen(u),R=[0,1,2,3,4,5].map(i=>a0+i*Math.PI/3);return{R,t:kbUniq(R.flatMap(a=>kbRay(cx,cy,a,1.3,11)))}}
function kbJudge(u){const L=kbLead();if(!L)return false;const [cx,cy]=bCen(u),a0=Math.atan2(L.y-cy,L.x-cx)+Math.PI/6,B=kbBeams(u,a0);
 kbSeen(u,'judge','바닥의 금빛 선 위를 피해 광선 사이에 서세요 · 둘째 광선은 30° 돌아가요','천륜이 너희를 심판하리라.',2);
 dlog(`${u.name}의 황금 신륜이 커지며 회전해요! 2턴 뒤 여섯 방향으로 광선이 나가요`,'red');SFX.play('warn');
 return bWarn(u,{k:'kb_judge',kb:'judge',nm:'천륜의 심판',stop:'no',cd:2,t:B.t,R:B.R,at:performance.now(),res(u,W){kbJudgeGo(u,W,1)}})}
function kbJudgeGo(u,W,n){const now=performance.now();kbAct(u,[20,20,20,19],180);kbFx({k:'beam',u:u.id,R:W.R,at:now,dur:650});SFX.play('boom');D.shake={at:now,amp:4};
 sgHit(u,W.t,KBM.judge,'천륜의 심판',()=>120);if(!D)return;
 if(n===1){const B=kbBeams(u,W.R[0]+Math.PI/6);bWarn(u,{k:'kb_judge2',kb:'judge',nm:'천륜의 심판 · 둘째',stop:'no',cd:1,t:B.t,R:B.R,at:now,res(u,W){kbJudgeGo(u,W,2)}});return}
 u.lastW=D.turn}

/* ===== ⑥ 천년의 환영 ===== */
function kbIllu(u){const L=kbLead();if(!L)return false;const b0=Math.random()*7,G=[];
 for(let i=0;i<3;i++){let p=null;for(let tr=0;tr<12&&!p;tr++){const a=b0+i*2.094+(tr?(Math.random()-.5)*.8:0),r=4.5-tr*.15,X=Math.round(L.x+Math.cos(a)*r),Y=Math.round(L.y+Math.sin(a)*r);if(dWalk(X,Y))p=[X,Y]}if(p)G.push(p)}
 if(!G.length)return false;const tx=L.x,ty=L.y,D3=G.map(([gx,gy])=>{const a=Math.atan2(ty-gy,tx-gx);return{x:gx,y:gy,a,t:kbRay(gx,gy,a,0,Math.hypot(tx-gx,ty-gy)+3)}});
 kbSeen(u,'illu','금빛 눈이 빛나는 순서대로 환영이 지금 리더 자리로 돌진해요 · 선 밖으로 비키세요','천 년의 그림자가 너희를 쫓는다.',1);
 dlog(`${u.name}이(가) 분홍 연기 속으로 흐려지고 환영 ${G.length}개가 나타났어요! 2턴 뒤 차례로 돌진해요`,'red');SFX.play('warn');u.kbGhost=1;
 return bWarn(u,{k:'kb_illu',kb:'illu',nm:'천년의 환영',stop:'no',cd:2,t:kbUniq(D3.flatMap(g=>g.t)),G:D3,at:performance.now(),res(u,W){const now=performance.now();
   W.G.forEach((g,i)=>{kbFx({k:'dash',g,at:now+i*500,dur:300});sgHit(u,g.t,KBM.illu,'천년의 환영',()=>i*500+150);const W0=D;setTimeout(()=>{if(D===W0)SFX.play('slash')},i*500+60)});
   if(!D)return;const W0=D;setTimeout(()=>{if(D===W0){u.kbGhost=0;for(const g of W.G)kbFx({k:'puff',x:g.x+Math.cos(g.a)*(g.t.length-1),y:g.y+Math.sin(g.a)*(g.t.length-1),at:performance.now(),dur:600})}},W.G.length*500+200);
   u.kbNext='claw';u.lastW=D.turn-KBCD[3]+1}})}

/* ===== ⑦ 천호강림 (2026-12-31 사용자 「무적 공간은 여우구슬을 부수는 사전 작업」·「떨어지는 건 웅장하게」, 그림 4장) =====
   ① 의식(턴제, KBRT턴): 여우신이 의식에 들어가 무적·행동 없음. 투기장에 여우구슬 KBON개. **조종하는 리더가 직접 KBOHIT번 때려야** 부서짐(2026-12-31 사용자 「유저가 공격해서 부수는 느낌」 — 동료·다른 공격은 안 통함, 때릴 때마다 금·흔들림·파편).
      부순 자리에 빛기둥이 솟은 뒤 수호 결계(3×3)가 생김.
   ② 강림(실시간 KBDS ms, 28z-cafegame sggBegin 틀): 하늘이 갈라지고 거대한 천호가 내려옴 → 결계 안으로 → 맵 전체 폭발, 결계 안만 무사. 결계 둘레 1칸 동료는 마지막에 뛰어듦.
   ③ 3턴 탈진. 그림 assets/boss/kb_{orb,dome,desc,sky}.webp (tools/kboss/fx2.py) */
const KBDS=7000,KBIMP=2400,KBRT=16,KBON=3,KBOHIT=3,KBPULL=1;
const kbIm2=k=>{const im=GIMG('assets/boss/kb_'+k+'.webp?v=2');return im.complete&&im.naturalWidth?im:null};
const KB2N={orb:12,dome:12,desc:6};
function kbS2(x,k,fr,cx,cy,w,o={}){const im=kbIm2(k);if(!im)return false;const n=KB2N[k]||1,fw=im.width/n,fh=im.height,h=w*fh/fw;x.save();if(o.a!=null)x.globalAlpha*=Math.max(0,Math.min(1,o.a));if(o.add)x.globalCompositeOperation='lighter';
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.translate(cx,cy);x.drawImage(im,Math.max(0,Math.min(n-1,fr|0))*fw,0,fw,fh,-w/2,-h*(o.ay==null?.5:o.ay),w,h);x.restore();return true}
const kbZoneCells=(cx,cy)=>{const t=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)t.push([cx+i,cy+j]);return t};
EN.kb_orb={...EN.slime,n:'여우구슬',hp:100,atk:0,def:0,xp:0,gd:[0,0],grid:null};if(typeof ENMAT!=='undefined')ENMAT.kb_orb='ess';
function kbOrbSpots(u){const L=kbLead();if(!L)return[];const [bx,by]=bCen(u),C=[];
 for(let X=Math.floor(bx-9);X<=bx+9;X++)for(let Y=Math.floor(by-8);Y<=by+8;Y++){const d=Math.hypot(X-bx-.5,Y-by-.5);if(d<3.2||d>8.5)continue;if(Y>L.y+2||Y<L.y-8||Math.abs(X-L.x)>9||Y>D.g.length-8||Y<4)continue;/* 화면 아래 UI(아이템 칸·전투 기록)에 가려지지 않게 리더보다 위쪽·맵 아래 가장자리 8칸은 빼고 */if(occAt(X,Y)||!dWalk(X,Y)||kbZoneCells(X,Y).some(([x,y])=>{const o=occAt(x,y);return o&&o.side==='e'})||kbZoneCells(X,Y).filter(([x,y])=>dWalk(x,y)).length<6)continue;/* 결계 3×3 중 걷는 칸 6개 이상(좁은 신사 맵) */const w=sggDist([L.x,L.y],[X,Y],new Set);if(w==null||w>10)continue;C.push([X,Y,w])}
 const P=[];for(let n=0;n<200&&P.length<KBON;n++){const c=C[Math.floor(Math.random()*C.length)];if(c&&P.every(p=>Math.max(Math.abs(p[0]-c[0]),Math.abs(p[1]-c[1]))>=4))P.push(c)}return P}
/* 여우신상(2026-12-31 사용자 「여우신상 앞에서 나오는 연출」): 여우 신사 9층 그림 속 신상 3개 — s 신상 가슴(빛이 나오는 곳), c 구슬이 내려앉는 앞 칸 */
const KBST=[{s:[27.85,8.9],c:[29,14],n:'가운데 여우신상'},{s:[4.85,15.6],c:[10,16],n:'왼쪽 여우신상'},{s:[45.65,12.7],c:[45,17],n:'오른쪽 여우신상'}],KBRT2=24,KBFLY=1500;
function kbStatues(){if(!D||D.th!=='fox'||D.floor!==9||D.dream)return null;const R=[];
 for(const t of KBST){let best=null,bd=9;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const X=t.c[0]+i,Y=t.c[1]+j;if(!dWalk(X,Y)||occAt(X,Y))continue;const d=Math.abs(i)+Math.abs(j);if(d<bd){bd=d;best=[X,Y]}}if(best)R.push({...t,c:best})}return R.length?R:null}
function kbDescend(u){if(D.warn&&D.warn.u===u.id)D.warn=null;u.kbGh=null;const P=kbOrbSpots(u);if(!P.length&&!kbStatues())return false;D.kbSeen=D.kbSeen||{};D.kbSeen.desc=1;u.kbDesc=(u.kbDesc||0)+1;
 const ST=kbStatues(),RT=ST?KBRT2:KBRT,now0=performance.now();if(ST)P.splice(0,P.length,...ST.map(t=>t.c));
 const hp=KBOHIT*100;D.kbZ=[];D.kbOrbs=[];D.kbRite={b:u.id,end:D.turn+RT,at:now0,rt:RT};u.inv=1;u.kbRiteOn=1;
 P.forEach(([X,Y],i)=>{const f=bSpawn('kb_orb',X,Y,{bobj:u.id,still:1,kbOrb:1});if(!f)return;f.hp=f.maxhp=hp;f.atk=0;f.name='여우구슬';const at=now0+700+i*550;
  if(ST){const t=ST[i];f.kbFrom={x:t.s[0],y:t.s[1],at};f.kbBorn=at+KBFLY;kbFx({k:'statue',x:t.s[0],y:t.s[1],at:at-600,dur:KBFLY+1800});{const W0=D;setTimeout(()=>{if(D===W0)SFX.play(i?'warn':'boom')},at-now0)}}else f.kbBorn=now0;D.kbOrbs.push(f)});
 kbAct(u,[18,19,20],300);SFX.play('warn');kbSay(u,'천호강림. 하늘의 뜻을 받아라.',2,200);
 setTimeout(()=>{if(!D)return;kbCap(ST?'여우신상이 깨어났다!':'여우구슬을 부숴라!','#ffe27a',ST?`신상 앞 여우구슬을 직접 ${KBOHIT}번 때려 부수면 수호 결계가 생겨요`:`직접 ${KBOHIT}번 때려 부수면 그 자리에 수호 결계가 생겨요`);bHint(`💡 리더로 여우구슬에 부딪혀 ${KBOHIT}번 때리면 부서져요 · 부순 자리에 수호 결계 · ${RT}턴 뒤 천호가 내려와요`)},ST?2200:1400);
 dlog(`${u.name}이(가) 천호강림 의식을 시작했어요! ${ST?'여우신상 앞에 ':''}여우구슬 ${P.length}개 — 직접 때려 부수면 수호 결계가 생겨요 · ${RT}턴 뒤 강림`,'red');return true}
/* 의식 진행: 구슬이 부서지면 결계 · 턴이 다 되면 강림 */
function kbRiteTick(b){const R=D.kbRite;if(!R||R.b!==b.id||D.sgg)return;const now=performance.now();
 for(const z of D.kbOrbs||[]){if(z.kbGone)continue;if(z.hp<=0||!z.on||!D.units.includes(z)){z.kbGone=1;D.kbZ.push({x:z.x,y:z.y,at:now+750});kbFx({k:'orbx2',x:z.x,y:z.y,at:now,dur:1600});kbFx({k:'orbsh',x:z.x,y:z.y,at:now,dur:900,big:1});SFX.play('boom');D.shake={at:now,amp:9};{const n=(D.kbOrbs||[]).filter(o=>!o.kbGone).length,W0=D;setTimeout(()=>{if(D===W0){SFX.play('heal');kbCap('수호 결계 생성!','#bff3ff',n?`남은 구슬 ${n}개`:'구슬을 모두 부쉈어요!')}},750)}dlog('여우구슬이 부서지고 수호 결계가 생겼어요!','ok')}}
 if(D.turn>=R.end&&!(D.warn&&D.warn.u===b.id)){for(const z of D.kbOrbs||[])if(!z.kbGone&&z.on&&z.hp>0){z.on=false;z.hp=0;z.kbGone=1;kbFx({k:'orbfade',x:z.x,y:z.y,at:now,dur:700})}D.kbRite=null;b.kbRiteOn=0;b.kbFallT=D.turn;kbFall(b)}}
function kbFall(u){D.kbCap=null;const safe=D.kbZ.flatMap(z=>kbZoneCells(z.x,z.y));
 dlog(D.kbZ.length?`하늘이 갈라져요! ${KBDS/1000}초 안에 수호 결계 안으로 들어가세요`:'수호 결계가 하나도 없어요! 버티는 수밖에 없어요','red');
 return sggBegin(u,{k:'kbdesc',ext:1,safe,tip:D.kbZ.length?'수호 결계 안으로!':'결계가 없다…! 버텨라!',
  tick(G){const left=KBDS-G.t,s=Math.ceil(left/1000);if(s!==G.sec&&s>0){G.sec=s;SFX.play(s<=2?'warn':'ui')}if(left<=0)kbDescBoom(G)}},'하늘이여, 열려라.')}
function kbDescBoom(G){const b=G.b,S=G.safe,inS=(x,y)=>S.some(([a,c])=>a===x&&c===y);
 for(const a of onMap('a')){if(inS(a.x,a.y)||a===D.lead)continue;const z=D.kbZ.find(z=>Math.max(Math.abs(a.x-z.x),Math.abs(a.y-z.y))<=1+KBPULL);if(!z)continue;const q=kbZoneCells(z.x,z.y).find(([x,y])=>!occAt(x,y));if(q){const fc=a.face;stepUnit(a,q[0],q[1]);a.face=fc}}
 const V=onMap('a').filter(a=>!inS(a.x,a.y)),[cx,cy]=bCen(b),now=performance.now();sggEnd(G);if(!D)return;
 /* 1) 천호가 땅에 내려앉음 — 천천히 */
 D.kbImp=now;D.busy=true;SFX.play('boom');D.shake={at:now,amp:8};kbCap('천호강림!!','#ffe27a','');
 const W0=D,T1=900;
 /* 2) 빛이 터짐 · 결계 밖 피해 */
 setTimeout(()=>{if(D!==W0)return;const t=performance.now();kbFx({k:'burst',x:cx,y:cy,at:t,dur:2200,big:1});D.kbFlash=t;for(const z of D.kbZ)z.hitAt=t;SFX.play('boom');SFX.play('boom');D.shake={at:t,amp:16};
  if(V.length){sgHit(b,V.map(a=>[a.x,a.y]),KBM.burst*(D.kbZ.length?1:.75),'천호강림',()=>200);dlog(`${V.length}명이 천호강림에 휩쓸렸어요!`,'red');kbCap(`${V.length}명이 휩쓸렸다!`,'#ff8a9a','수호 결계 밖에 있었어요')}
  else{dlog('모두 수호 결계 안에서 버텼어요!','ok');SFX.play('heal');kbCap('결계가 막아냈다!','#bff3ff','모두 무사해요')}hud();draw()},T1);
 /* 3) 여우신 탈진 */
 setTimeout(()=>{if(D!==W0)return;b.inv=0;b.down=3;b.brk=0;b.lastW=D.turn+3;dpop(b.id,'탈진!','crit');dlog(`${b.name}이(가) 힘을 다 써서 쓰러졌어요! 3턴 동안 공격 기회 · 받는 피해 ×1.5`,'gold');kbCap('여우신 탈진!','#ffd36a','3턴 동안 받는 피해 ×1.5 — 지금 공격!');D.busy=false;hud();draw()},T1+KBIMP);
 setTimeout(()=>{if(D===W0){D.kbZ=[];kbSay(b,'…이 정도는 인정해 주마.',3,100)}},T1+KBIMP+2400);
 hud();draw()}
/* 화면 밖에 있는 구슬은 화면 가장자리 화살표로 */
function kbOffArrows(x,cv){if(!D.kbRite||!D._kbTf||D.sgg)return;const tf=D._kbTf,T=D._kbT,now=performance.now(),r=cv.getBoundingClientRect(),kx=cv.width/Math.max(1,r.width),ky=cv.height/Math.max(1,r.height),X0=Math.max(0,-r.left)*kx,Y0=Math.max(0,-r.top)*ky,W1=(Math.min(innerWidth,r.right)-r.left)*kx,H1=(Math.min(innerHeight,r.bottom)-r.top)*ky,m=34;/* 캔버스가 화면보다 크면 보이는 부분 기준 */
 for(const o of D.kbOrbs||[]){if(o.kbGone||!o.on||(o.kbBorn&&now<o.kbBorn))continue;const p=tf.transformPoint(new DOMPoint((o.x+.5)*T,(o.y+.2)*T));if(p.x>X0+m&&p.x<W1-m&&p.y>Y0+m&&p.y<Y0+(H1-Y0)*.78)continue;
  const VW=W1-X0,VH=H1-Y0,cx=X0+VW/2,cy=Y0+VH*.45,dx=p.x-cx,dy=p.y-cy,k=Math.min((VW/2-m)/Math.max(1,Math.abs(dx)),(VH*.33-m*.3)/Math.max(1,Math.abs(dy))),ax=cx+dx*k,ay=cy+dy*k,an=Math.atan2(dy,dx),s=Math.min(VW,VH)/720,b=1+.12*Math.sin(now/160);
  x.save();x.setTransform(1,0,0,1,0,0);x.translate(ax,ay);x.rotate(an);x.scale(b*s,b*s);x.fillStyle='#ffe27a';x.strokeStyle='#4a0c28';x.lineWidth=4;x.beginPath();x.moveTo(22,0);x.lineTo(-10,-15);x.lineTo(-4,0);x.lineTo(-10,15);x.closePath();x.stroke();x.fill();x.restore();
  x.save();x.setTransform(1,0,0,1,0,0);x.font=`900 ${Math.round(15*s)}px ${BFONT}`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=4*s;x.strokeStyle='#4a0c28';const tw=x.measureText('여우구슬').width;let lx=ax-Math.cos(an)*44*s,ly=ay-Math.sin(an)*30*s;lx=Math.max(X0+tw/2+8,Math.min(W1-tw/2-8,lx));ly=Math.max(Y0+14*s,Math.min(H1-14*s,ly));x.strokeText('여우구슬',lx,ly);x.fillStyle='#fff';x.fillText('여우구슬',lx,ly);x.restore()}}
/* 화면 가운데 큰 자막 — 무슨 일이 일어났는지 */
function kbCap(t,c,sub){if(D)D.kbCap={t,c,sub,at:performance.now()}}
function kbCapDraw(x,cv){const C=D.kbCap;if(!C)return;const e=performance.now()-C.at,L=2200;if(e>L){D.kbCap=null;return}const W=cv.width,H=cv.height,s=Math.min(W,H)/720,a=e<200?e/200:e>L-400?(L-e)/400:1,sc=e<200?1.25-.25*e/200:1;
 x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=a;x.textAlign='center';x.textBaseline='middle';const y=H*.28;x.fillStyle='rgba(30,8,30,.55)';x.fillRect(0,y-46*s,W,(C.sub?100:76)*s);
 const tx=(t,Y,px,col)=>{x.font=`900 ${Math.round(px)}px ${BFONT}`;x.lineJoin='round';x.lineWidth=px*.26;x.strokeStyle='#3a0820';x.strokeText(t,W/2,Y);x.fillStyle=col;x.fillText(t,W/2,Y)};
 tx(C.t,y-8*s,44*s*sc,C.c);if(C.sub)tx(C.sub,y+34*s,20*s,'#fff');x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
{const _r=reap;reap=function(){const r=_r.apply(this,arguments);try{if(D&&D.kbRite){const b=D.units.find(z=>z.id===D.kbRite.b);if(b)kbRiteTick(b)}}catch(e){console.error(e)}return r}}
/* 여우구슬은 리더가 직접 때려야 부서짐: 한 번 = 한 칸(피해량과 상관없음), 동료·다른 공격은 막힘 */
{const _h=hit;hit=function(u,t,m,o){if(!t||!t.kbOrb)return _h.apply(this,arguments);if(t.hp<=0||t.kbGone)return 0;const now=performance.now();if(t.kbBorn&&now<t.kbBorn)return 0;
 if(!u||u!==D.lead){if(!t._kbNo||now-t._kbNo>700){t._kbNo=now;dpop(t.id,'리더가 직접!','miss')}return 0}
 if(t._kbHT&&now-t._kbHT<120)return 0;t._kbHT=now;t.kbHit=(t.kbHit||0)+1;const left=Math.max(0,KBOHIT-t.kbHit);t.hp=left?Math.round(t.maxhp*left/KBOHIT):0;t.kbHitAt=now;
 kbFx({k:'orbsh',x:t.x,y:t.y,at:now,dur:600});SFX.play(left?'heavy':'boom');D.shake={at:now,amp:left?4:7};dpop(t.id,left?`금이 갔다! (${left})`:'와장창!','crit');return 1}}
/* 구슬은 작은 체력 막대 대신 머리 위 점(남은 횟수)으로 보여 줌 */
{const _d=drawUnit;drawUnit=function(x,u,T){if(!u||u.type!=='kb_orb')return _d.apply(this,arguments);const w=window.__um;window.__um=1;try{return _d.apply(this,arguments)}finally{window.__um=w}}}
/* 의식 동안 여우신은 행동 안 함 */
{const _t=bossTurn;bossTurn=function(u){if(u&&u.type==='kboss'&&D&&(D.sgg||u.kbFallT===D.turn))return true;if(u&&u.type==='kboss'&&D&&u.kbRiteOn){kbRiteTick(u);if(u.kbRiteOn){dpop(u.id,'의식 중','skill');return true}return true}return _t.apply(this,arguments)}}
{const _a=aAI;aAI=function(u){const O=D&&D.kbRite?D.units.filter(z=>z.on&&z.side==='e'&&(z.kbOrb&&!z.kbGone||z.kbRiteOn)):[];if(!O.length)return _a.apply(this,arguments);for(const z of O)z.on=false;const x0=u.x,y0=u.y;try{return _a.apply(this,arguments)}finally{for(const z of O)z.on=true;const L=D.lead;/* 의식 동안 동료는 리더 곁으로(멀리 떨어져 강림에 휩쓸리지 않게) */if(L&&u!==L&&u.hp>0&&u.x===x0&&u.y===y0&&Math.max(Math.abs(u.x-L.x),Math.abs(u.y-L.y))>2)try{stepToward(u,L.x,L.y)}catch(e){}}}}
{const _w=bossWin;bossWin=function(u){if(u&&u.type==='kboss'&&D){D.kbRite=null;D.kbZ=[];for(const z of D.units)if(z.kbOrb){z.on=false;z.hp=0}}return _w.apply(this,arguments)}}
/* 구슬 그리기 */
{const _w=walkDraw;walkDraw=function(x,u,q,vx,vy,T,now){if(!u||u.type!=='kb_orb')return _w.apply(this,arguments);
 if(u.kbFrom&&now<u.kbBorn){const F=u.kbFrom;if(now<F.at)return true;const k=Math.min(1,(now-F.at)/KBFLY),e=k<.25?0:(k-.25)/.75,ee=e*e*(3-2*e),ox=vx-u.x,oy=vy-u.y,
   sx=(F.x+ox+.5)*T,sy=(F.y+oy+.5)*T,tx=(vx+.5)*T,ty=(vy+.5)*T-T*.35,px=sx+(tx-sx)*ee,py=sy+(ty-sy)*ee-Math.sin(ee*Math.PI)*T*2.2-(k<.25?(k/.25)*T*.6:T*.6*(1-ee)),sc=k<.25?k/.25:1;
  x.save();x.globalCompositeOperation='lighter';for(let j=1;j<=6;j++){const e2=Math.max(0,ee-j*.05),qx=sx+(tx-sx)*e2,qy=sy+(ty-sy)*e2-Math.sin(e2*Math.PI)*T*2.2-T*.6*(1-e2);x.globalAlpha=(1-j/7)*.5*(e>0?1:0);x.fillStyle='#ffe6a8';x.beginPath();x.arc(qx,qy,T*(.32-j*.035),0,7);x.fill()}x.restore();
  kbS2(x,'orb',Math.floor(now/120)%4,px,py,T*2.7*sc,{a:sc});kbS2(x,'orb',Math.floor(now/120)%4,px,py,T*2.7*sc,{a:.5*sc,add:1});return true}const h=u.kbHit||0,born=Math.min(1,(now-(u.kbBorn||0))/500),he=now-(u.kbHitAt||-1e9),hk=he<260?1-he/260:0,
  fr=h<=0?Math.floor(now/180)%4:h===1?4+Math.floor(now/200)%2:6+Math.floor(now/120)%2,sh=(hk?Math.sin(now/18)*6*hk:0)+(h>=2?Math.sin(now/30)*1.6:0),sc=1+.18*hk,cx=(vx+.5)*T+sh,cy=(vy+.5)*T-T*.35+Math.sin(now/300)*3;
 x.save();x.globalAlpha=.35+.2*Math.sin(now/160);x.fillStyle='rgba(255,226,140,.5)';x.beginPath();x.ellipse((vx+.5)*T,(vy+.82)*T,T*.62,T*.24,0,0,7);x.fill();x.restore();
 {const g=x.createRadialGradient(cx,cy,0,cx,cy,T*1.3);g.addColorStop(0,`rgba(255,236,170,${.45*born})`);g.addColorStop(1,'rgba(255,180,220,0)');x.save();x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(cx-T*1.4,cy-T*1.4,T*2.8,T*2.8);x.restore()}kbS2(x,'orb',fr,cx,cy,T*2.7*born*sc,{a:born});if(hk)kbS2(x,'orb',fr,cx,cy,T*2.7*sc,{a:hk*.85,add:1});
 const R=D.kbRite;if(R&&!u.kbGone){const by=(vy+.5)*T-T*1.75+Math.sin(now/220)*3;x.save();x.textAlign='center';x.textBaseline='middle';x.font=`900 ${Math.round(T*.36)}px ${BFONT}`;x.lineWidth=T*.09;x.strokeStyle='#4a0c28';x.lineJoin='round';
  const tx='⚔ 공격!';x.strokeText(tx,(vx+.5)*T,by);x.fillStyle='#ffe27a';x.fillText(tx,(vx+.5)*T,by);
  for(let k=0;k<KBOHIT;k++){const px=(vx+.5)*T+(k-(KBOHIT-1)/2)*T*.3,py=by+T*.34;x.beginPath();x.arc(px,py,T*.09,0,7);x.fillStyle=k<KBOHIT-h?'#ffd36a':'rgba(60,20,40,.7)';x.fill();x.lineWidth=T*.03;x.stroke()}
  x.restore();alBadge(x,(vx+.5)*T+T*.75,(vy+.5)*T-T*1.25,Math.max(0,R.end-D.turn))}return true}}
/* 바닥: 결계 자리 · 위험 */
function kbZoneDraw(x,T,now){for(const z of D.kbZ||[]){const e=now-z.at;if(e<0)continue;const cx=(z.x+.5)*T,cy=(z.y+.5)*T,w=T*3.9;let fr,a=1;
  if(z.hitAt){const k=(now-z.hitAt)/2800;if(k>=1){a=Math.max(0,1-(k-1)*1.5);fr=7}else fr=8+Math.min(3,Math.floor(k*4))}else fr=e<1000?Math.floor(e/250):4+Math.floor(now/240)%4;
  if(a>0)kbS2(x,'dome',fr,cx,cy+T*.35,w,{ay:.72,a:a*.92})}}
function kbDescFloor(x,T,now,G){const p=G.st==='run'?Math.min(1,G.t/KBDS):0,L=D.lead,inS=(X,Y)=>G.safe.some(([a,c])=>a===X&&c===Y);
 if(!G.dz||G.dzAt!==L.x+','+L.y){G.dzAt=L.x+','+L.y;G.dz=[];for(let X=L.x-16;X<=L.x+16;X++)for(let Y=L.y-10;Y<=L.y+10;Y++)if(dWalk(X,Y)&&!inS(X,Y))G.dz.push([X,Y])}
 alBase(x,T,G.dz,now,.14+.18*p,p>.6)}
/* 위: 내려오는 천호(바닥 = 여우신 발밑, 장면 0→4가 점점 가까워짐) */
function kbDescTop(x,T,now,G){const b=G.b;if(!b)return;const p=G.st==='run'?Math.min(1,G.t/KBDS):0,[cx,cy]=bCen(b),X=kbCx(cx)*T,Y=(cy+1.6)*T,w=T*(6+3*p),q=Math.min(3.999,p*4),i=Math.floor(q),k=q-i;
 x.save();x.globalAlpha=Math.min(1,.4+p);kbS2(x,'desc',i,X,Y,w,{ay:1,a:1-k*.5});if(k>.05)kbS2(x,'desc',i+1,X,Y,w,{ay:1,a:k});x.restore()}
function kbImpTop(x,T,now){const e=now-(D.kbImp||0),L=900+KBIMP;if(!D.kbImp||e<0||e>L)return;const b=D.units.find(z=>z.type==='kboss');if(!b)return;const [cx,cy]=bCen(b),fall=Math.min(1,e/900),ease=1-Math.pow(1-fall,3);kbS2(x,'desc',e<900?4:5,kbCx(cx)*T,(cy+1.6)*T-(1-ease)*T*2,T*(9+ease*1.5),{ay:1,a:e<L-700?1:(L-e)/700})}
/* 화면: 하늘이 갈라짐 · 남은 시간 */
function kbSkyDraw(x,cv,a){const im=kbIm2('sky');if(!im)return;const W=cv.width,h=W*im.height/im.width;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=a;x.imageSmoothingEnabled=true;x.drawImage(im,0,-h*.08,W,h);x.restore()}
function kbDescHud(x,cv,G){const now=performance.now(),W=cv.width,H=cv.height,s=Math.min(W,H)/720,p=G.st==='run'?G.t/KBDS:0;
 x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle=`rgba(40,10,40,${.1+.2*p})`;x.fillRect(0,0,W,H);x.restore();kbSkyDraw(x,cv,Math.min(1,.25+G.t/1600));
 x.save();x.setTransform(1,0,0,1,0,0);x.textAlign='center';x.textBaseline='middle';const txt=(t,X,Y,px,c)=>{x.font=`900 ${Math.round(px)}px ${BFONT}`;x.lineJoin='round';x.lineWidth=px*.28;x.strokeStyle='#4a0c28';x.strokeText(t,X,Y);x.fillStyle=c;x.fillText(t,X,Y)};
 if(G.st!=='intro'){txt(G.tip,W/2,H*.36,28*s*(1+.04*Math.sin(now/90)),'#fff2a8');if(G.st==='run'){const left=Math.max(0,(KBDS-G.t)/1000),hot=left<=2;txt(left.toFixed(1),W/2,H*.44,(hot?58:46)*s*(hot?1+.1*Math.sin(now/60):1),hot?'#ff6a7a':'#ffffff')}}
 x.restore();x.textAlign='start';x.textBaseline='alphabetic'}
{const _s=bossScreen;bossScreen=function(x,cv){_s.apply(this,arguments);if(!D)return;try{kbCapDraw(x,cv);kbOffArrows(x,cv);const G=D.sgg;if(G&&G.k==='kbdesc')kbDescHud(x,cv,G);else if(D.kbRite)kbSkyDraw(x,cv,.22+.08*Math.sin(performance.now()/300));
  if(D.kbFlash){const e=(performance.now()-D.kbFlash)/800;if(e>=1)D.kbFlash=0;else{x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle=`rgba(255,250,235,${.55*(1-e)})`;x.fillRect(0,0,cv.width,cv.height);x.restore()}}}catch(e){console.error(e)}}}

/* ===== 막·순서 ===== */
function kbActChk(u){if(D.warn&&D.warn.u===u.id)return;const r=u.hp/u.maxhp,n=r<=.35?3:r<=.7?2:1;if(n<=(u.act||1))return;u.act=n;u.kbI=0;u.kbCyc=0;
 D.kbPh={n,at:performance.now()};dlog(`${n}막 「${KBNM[n]}」`,'gold');
 if(n===2)kbSay(u,'황금 신륜이여, 열려라.',0,200);else kbSay(u,'이것이 천호의 마지막 신탁이다.',2,200)}
function kbGo(u,k){try{return k==='fire'?kbFire(u):k==='claw'?kbClaw(u):k==='seal'?kbSeal(u):k==='howl'?kbHowl(u):k==='judge'?kbJudge(u):k==='illu'?kbIllu(u):k==='descend'?kbDescend(u):false}catch(e){console.error('kboss',k,e);if(D&&D.warn&&D.warn.u===u.id)D.warn=null;return false}}
BPAT.kboss={cd:[3,2,2],cdf:u=>KBCD[u.act||1],
 init(u){u.marks=[.7,.35];u.kbI=0;u.kbCyc=0;u.lastW=D.turn-1;D.kbo=[];D.kbfx=[];D.lb=D.lb||{};setTimeout(()=>{if(D)kbSay(u,'천 년을 지켜 온 신사다. 함부로 발을 들이지 마라.',0,100)},2600)},
 tick(b){kbRiteTick(b);kbActChk(b);if(D.kbo&&D.kbo.length){const now=performance.now();D.kbo=D.kbo.filter(o=>now<o.t+o.end*KBO.cs+80)}},
 start(u){if(u.kbRest>D.turn)return false;kbActChk(u);
  if(u.kbNext){const k=u.kbNext;u.kbNext=null;if(kbClaw(u,'환영 · 진짜의 발톱'))return true}
  const L=KBORD[u.act||1];for(let i=0;i<L.length;i++){const k=L[(u.kbI||0)%L.length];u.kbI=(u.kbI||0)+1;if((u.kbI-1)%L.length===L.length-1)u.kbCyc=(u.kbCyc||0)+1;
   if(k==='descend'&&u.kbDesc&&!(u.kbCyc%2))continue;if(kbGo(u,k))return true}
  return false},
 info(b){return b.down>0?'탈진! 받는 피해 ×1.5':''}};
/* 빈틈 동안 쉼 · 피해 ×1.3 · 환영 중 본체는 반투명 */
{const _t=bossTurn;bossTurn=function(u){if(u&&u.type==='kboss'&&D&&u.kbRest>D.turn&&!(D.warn&&D.warn.u===u.id)&&!(u.down>0)){dpop(u.id,'후…','skill');return true}return _t.apply(this,arguments)}}
{const _d=bossDmg;bossDmg=function(u,t,v,cr){v=_d.apply(this,arguments);if(t&&t.type==='kboss'&&D&&t.kbRest>D.turn&&v>0)v*=1.3;return v}}
{const _w=bossWin;bossWin=function(u){if(u&&u.type==='kboss'&&D){D.kbo=[];D.kbfx=[]}return _w.apply(this,arguments)}}
{const _bd=bigDraw;bigDraw=function(x,u,T,now){if(!u||u.type!=='kboss'||!u.kbGhost)return _bd.apply(this,arguments);x.save();x.globalAlpha=.28+.06*Math.sin(now/160);try{return _bd.apply(this,arguments)}finally{x.restore()}}}
/* 예고 중 동작 */
{const P0=EN.kboss.pose;EN.kboss.pose=function(u,now){const z=u.kbA;if(z){const k=Math.floor((now-z.at)/z.dt);if(k<z.L.length)return z.L[k];u.kbA=null}
 if(u.kbRiteOn)return 18+Math.floor(now/260)%3;
 if(D&&D.sgg&&D.sgg.k==='kbdesc'&&D.sgg.b===u)return 18+Math.min(2,Math.floor((D.sgg.t||0)/400))%3;
 if(u.down>0)return 22+Math.floor(now/400)%2;if(u.kbRest>D.turn)return now%1000<500?17:0;
 const W=D&&D.warn&&D.warn.u===u.id?D.warn:null;if(W&&W.kb){if(W.kb==='claw')return 12+Math.floor(now/260)%2;if(W.kb==='fire')return 18+Math.floor(now/240)%2;return 18+Math.min(2,Math.floor((now-(W.at||now))/300))}
 return P0.call(this,u,now)}}

/* ===================== 그리기 ===================== */
const kbCx=c=>(c+.5);
/* 바닥(유닛 아래): 위험 칸 · 봉인 원 · 기둥 원 · 고리 · 광선 길 · 돌진 길 */
function kbFloor(x,T,now){if(D.sgg&&D.sgg.k==='kbdesc')kbDescFloor(x,T,now,D.sgg);const W=D.warn;if(W&&W.kb){const b=D.units.find(z=>z.id===W.u),urg=W.cd<=1;
  if(W.kb==='seal'){alBase(x,T,W.t,now,.22,urg);const e=now-W.at;for(const [X,Y] of W.C){const fr=W.cd>=2?(e<500?4:5):6+Math.floor(now/160)%2;kbS(x,3,fr,(X+.5)*T,(Y+.5)*T,T*3.4,{ay:.5})}}
  else if(W.kb==='pillar'){alBase(x,T,W.t,now,.24,true);for(const [X,Y] of W.C)kbS(x,8,0,(X+.5)*T,(Y+.5)*T,T*4.07,{ay:.84,a:.75+.25*Math.sin(now/90)})}
  else if(W.kb==='burst'||W.kb==='howl'||W.kb==='claw'){alBase(x,T,W.t,now,W.kb==='burst'?.3:.24,urg)}
  else if(W.kb==='judge'||W.kb==='fire'||W.kb==='illu'){alBase(x,T,W.t,now,.14,urg,W.kb==='judge'?'255,200,60':'255,60,150');
   if(b&&W.R&&W.kb!=='illu'){const [cx,cy]=bCen(b),ox=kbCx(cx)*T,oy=kbCx(cy)*T;x.save();x.setLineDash([T*.32,T*.2]);x.lineDashOffset=-now/40;x.lineWidth=T*.18;x.lineCap='round';
    for(const a of (W.kb==='fire'?W.R.flat():W.R)){const r0=1.3,r1=W.kb==='fire'?KBO.n+1.4:12,g=x.createLinearGradient(ox,oy,ox+Math.cos(a)*T*r1,oy+Math.sin(a)*T*r1);const c=W.kb==='judge'?'255,214,90':'220,120,255';g.addColorStop(0,`rgba(${c},.9)`);g.addColorStop(1,`rgba(${c},0)`);x.strokeStyle=g;x.beginPath();x.moveTo(ox+Math.cos(a)*T*r0,oy+Math.sin(a)*T*r0);x.lineTo(ox+Math.cos(a)*T*r1,oy+Math.sin(a)*T*r1);x.stroke()}x.restore()}}
  if(W.kb==='howl'&&b){const [cx,cy]=bCen(b),R=W.r[1];x.save();x.translate(kbCx(cx)*T,kbCx(cy)*T);x.rotate(W.g);const im=kbIm(5);if(im){const fw=im.width/6,fh=im.height,w=2*R*T*1.25;kbS(x,5,3,0,0,w,{sy:fw/fh*.92,a:.35+.25*Math.sin(now/(urg?80:180))})}x.restore()}}
 /* 바닥에 남는 터짐 */
 for(const f of D.kbfx||[]){const e=(now-f.at)/f.dur;if(e<0||e>=1)continue;
  if(f.k==='ring'){x.save();x.translate(kbCx(f.x)*T,kbCx(f.y)*T);x.rotate(f.g);const im=kbIm(5);if(im){const fw=im.width/6,fh=im.height,w=2*f.r*T*1.25*(.55+.5*e);kbS(x,5,2+Math.floor(e*4),0,0,w,{sy:fw/fh*.92})}x.restore()}}}
{const _o=dOverlay;dOverlay=function(x,T,now){const r=_o.apply(this,arguments);try{if(D&&D.units&&D.units.some(u=>u.type==='kboss'))kbFloor(x,T,now)}catch(e){console.error(e)}return r}}
{const _w=bWarnDraw;bWarnDraw=function(x,T,now,W){if(!W||!W.kb)return _w.apply(this,arguments)}}
/* 위(유닛 위): 날아가는 여우불 · 신륜 · 광선 · 환영 · 기둥 · 폭발 · 예고 숫자 */
function kbTop(x,T,now){try{D._kbTf=x.getTransform();D._kbT=T}catch(e){}const W=D.warn,b=D.units.find(z=>z.type==='kboss'&&z.on&&z.hp>0);if(D.sgg&&D.sgg.k==='kbdesc')kbDescTop(x,T,now,D.sgg);kbImpTop(x,T,now);kbZoneDraw(x,T,now);
 if(W&&W.kb&&b){const [cx,cy]=bCen(b),X=kbCx(cx)*T,Y=kbCx(cy)*T,e=now-(W.at||now);
  if(W.kb==='fire'){for(let i=0;i<6;i++){const a=Math.PI*(.15+i*.14)+(b.face===1?Math.PI:0)*0,ox=X+(b.face===1?-1:1)*T*(.9+.35*Math.sin(i*1.7))*1.2,oy=Y-T*(1.2+i*.18)+Math.sin(now/200+i)*3;kbS(x,1,Math.min(3,Math.floor(e/160)),ox,oy,T*1.1)}}
  if(W.kb==='seal'){for(const [sx,sy] of W.C){const fr=Math.min(3,Math.floor(e/170));kbS(x,3,fr,(sx+.5)*T,(sy+.5)*T,T*2.4,{ay:.75})}}
  if(W.kb==='judge'||W.kb==='rite'){const s=W.kb==='rite'?1.5:1,fr=W.cd>=2?Math.min(2,Math.floor(e/350)):3;kbS(x,6,fr,X,Y-T*2.6*s,T*3.4*s,{a:.95})}
  if(W.kb==='illu'){W.G.forEach((g,i)=>{const lit=e>i*450+200;kbGhostDraw(x,T,b,g.x,g.y,g.a,now,lit?1:0);alBadge(x,(g.x+.5)*T,(g.y+.5)*T-T*2.3,i+1)})}
  alBadge(x,X,Y+T*1.7,W.cd);
  if(W.kb==='rite'||W.kb==='burst'){x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=.12+.08*Math.sin(now/170);x.fillStyle='#ffcf5a';x.fillRect(0,0,x.canvas.width,x.canvas.height);x.restore()}}
 for(const o of D.kbo||[]){const k=(now-o.t)/KBO.cs;if(k<0||k>o.end)continue;const px=o.x0+o.dx*k,py=o.y0+o.dy*k;kbS(x,1,4+Math.floor(now/110)%2,kbCx(px)*T,kbCx(py)*T,T*2,{r:o.a-Math.PI})}
 D.kbfx=(D.kbfx||[]).filter(f=>now-f.at<f.dur);for(const f of D.kbfx){const t=now-f.at,e=t/f.dur;if(t<0)continue;
  if(f.k==='orbx')kbS(x,1,6+Math.min(1,Math.floor(e*2)),kbCx(f.x)*T,kbCx(f.y)*T,T*2,{r:f.a-Math.PI,a:1-e*.3});
  else if(f.k==='slash'){const u=D.units.find(z=>z.id===f.u);if(!u)continue;const [cx,cy]=bCen(u),[dx,dy]=D4[f.fi];const r=f.fi===1?0:f.fi===3?0:f.fi===0?Math.PI/2:-Math.PI/2;kbS(x,2,Math.min(3,Math.floor(e*4)),kbCx(cx+dx*2.2)*T,kbCx(cy+dy*2.2)*T,T*4.2,{r,sx:f.fi===1||f.fi===0?-1:1})}
  else if(f.k==='sealx')kbS(x,4,Math.min(3,Math.floor(e*4)),(f.x+.5)*T,(f.y+.5)*T,T*4.03,{ay:.80});
  else if(f.k==='orbsh'){const n=f.big?14:7,cx=(f.x+.5)*T,cy=(f.y+.5)*T-T*.35;x.save();x.globalCompositeOperation='lighter';for(let k=0;k<n;k++){const a=k/n*6.283+(f.x*7+f.y*3+k*1.7),r=T*(.3+e*(f.big?2.2:1.3)),s2=T*(.13*(1-e)+.03);x.globalAlpha=(1-e)*.9;x.fillStyle=k%2?'#fff4c8':'#ffb0d8';x.beginPath();const px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r*.75+e*e*T*.6;x.moveTo(px,py-s2);x.lineTo(px+s2*.7,py);x.lineTo(px,py+s2);x.lineTo(px-s2*.7,py);x.fill()}x.restore()}
  else if(f.k==='statue'){const cx=(f.x+.5)*T,cy=(f.y+.5)*T,a=e<.15?e/.15:e>.75?(1-e)/.25:1,pu=1+.12*Math.sin(now/90);x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(cx,cy,0,cx,cy,T*2.6*pu);g.addColorStop(0,`rgba(255,240,200,${.85*a})`);g.addColorStop(.35,`rgba(255,170,220,${.45*a})`);g.addColorStop(1,'rgba(255,150,220,0)');x.fillStyle=g;x.fillRect(cx-T*3,cy-T*3,T*6,T*6);
   for(let k=0;k<8;k++){const an=k/8*6.283+now/700;x.globalAlpha=a*.35;x.strokeStyle='#fff2c8';x.lineWidth=T*.12;x.beginPath();x.moveTo(cx+Math.cos(an)*T*.5,cy+Math.sin(an)*T*.5);x.lineTo(cx+Math.cos(an)*T*(1.8+.4*Math.sin(now/120+k)),cy+Math.sin(an)*T*(1.8+.4*Math.sin(now/120+k)));x.stroke()}
   x.globalAlpha=a*.6;x.fillStyle='#fffbe8';x.fillRect(cx-T*.18,cy-T*4.5,T*.36,T*4.5*Math.min(1,e*3));x.restore()}
  else if(f.k==='orbx2')kbS2(x,'orb',e<.35?6+Math.floor(e/.175):8+Math.min(3,Math.floor((e-.35)/.65*4)),(f.x+.5)*T,(f.y+.5)*T-T*.35,T*2.3);
  else if(f.k==='orbfade')kbS2(x,'orb',0,(f.x+.5)*T,(f.y+.5)*T-T*.35,T*2.1,{a:1-e});
  else if(f.k==='rain')kbS(x,8,e<.45?1:e<.7?2:3,(f.x+.5)*T,(f.y+.5)*T,T*2.8,{ay:.84,a:e>.8?(1-e)*5:1});
  else if(f.k==='pillarx')kbS(x,8,1+Math.min(4,Math.floor(e*5)),(f.x+.5)*T,(f.y+.5)*T,T*4.07,{ay:.84});
  else if(f.k==='burst')kbS(x,9,f.big?2+Math.min(3,Math.floor(e*4)):Math.min(5,Math.floor(e*6)),kbCx(f.x)*T,kbCx(f.y)*T,T*(f.big?20:11.6),{a:e>.8?(1-e)*5:1});
  else if(f.k==='beam'){const u=D.units.find(z=>z.id===f.u);if(!u)continue;const [cx,cy]=bCen(u),X=kbCx(cx)*T,Y=kbCx(cy)*T,fr=Math.min(3,Math.floor(e*4));kbS(x,6,e<.5?3:4,X,Y-T*2.6,T*3.6);
   for(const a of f.R){const im=kbIm(7);if(!im)continue;const fw=im.width/4,fh=im.height,seg=T*2.4;x.save();x.translate(X,Y);x.rotate(a);for(let s=0;s<5;s++){x.drawImage(im,fr*fw,0,fw,fh,T*1.2+s*seg,-seg*fh/fw/2,seg+1,seg*fh/fw)}x.restore()}}
  else if(f.k==='dash'){const g=f.g,len=g.t.length-1,k=Math.min(1,e*1.2),px=g.x+Math.cos(g.a)*len*k,py=g.y+Math.sin(g.a)*len*k;kbGhostDraw(x,T,b,px,py,g.a,now,1,1)}
  else if(f.k==='puff')kbS(x,1,6+Math.min(1,Math.floor(e*2)),(f.x+.5)*T,(f.y+.5)*T,T*2.4,{a:1-e});}
 if(b&&b.kbRest>D.turn){const [vx,vy]=vpos(b);bPill(x,(vx+1)*T,(vy+2)*T+T*.42,'빈틈! 피해 ×1.3','rgba(200,60,90,.95)','#fff');x.textAlign='start';x.textBaseline='alphabetic'}
 if(D.kbPh&&now-D.kbPh.at<2200){const e=(now-D.kbPh.at)/2200;x.save();x.setTransform(1,0,0,1,0,0);const cw=x.canvas.width,ch=x.canvas.height,a=e<.15?e/.15:e>.8?(1-e)/.2:1;
  x.globalAlpha=a*.55;x.fillStyle='#1a0820';x.fillRect(0,ch*.36,cw,ch*.2);x.globalAlpha=a;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffe28a';x.font=`bold ${Math.round(ch*.05)}px ${BFONT}`;x.fillText(`${D.kbPh.n}막 · ${KBNM[D.kbPh.n]}`,cw/2,ch*.46);x.restore()}}
/* 환영: 본체 도트를 반투명 연보라로 */
function kbGhostDraw(x,T,b,gx,gy,a,now,lit,run){const q=EN.kboss,im=GIMG(q.ws);if(!im.complete||!im.naturalWidth)return;const S=q.S,w=T*2.7*bossScale(b||{type:'kboss'}),fr=run?6+Math.floor(now/70)%6:Math.floor(now/200)%6;
 x.save();x.globalAlpha*=run?.7:.6+.08*Math.sin(now/150);x.translate((gx+.5)*T,(gy+1)*T);if(Math.cos(a)>0)x.scale(-1,1);x.filter='hue-rotate(25deg) saturate(.7) brightness(1.15)';x.imageSmoothingEnabled=true;x.drawImage(im,fr*S,0,S,S,-w/2,-w+4,w,w);x.restore();
 if(lit){const ex=(gx+.5)*T+(Math.cos(a)>0?1:-1)*w*.2,ey=(gy+1)*T-w*.62;x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(ex,ey,1,ex,ey,T*.6);g.addColorStop(0,'rgba(255,230,120,1)');g.addColorStop(1,'rgba(255,200,60,0)');x.fillStyle=g;x.beginPath();x.arc(ex,ey,T*.6,0,7);x.fill();x.restore()}}
{const _b=bossWorld;bossWorld=function(x,T){_b.apply(this,arguments);if(!D||!D.units||!D.units.some(u=>u.type==='kboss'))return;try{kbTop(x,T,performance.now())}catch(e){console.error(e)}}}
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{if(D){D.kbo=[];D.kbfx=[];if(D.units.some(u=>u.type==='kboss'))for(let i=1;i<=9;i++)kbIm(i)}}catch(e){}return r}}
/* 여우신은 신사 한가운데(9층 연꽃 원판)에서 기다림(2026-12-31 사용자 「보스 나오는 위치를 신사 가운데로」) — 예전엔 왼쪽 위 출구 계단 자리였음 */
const KBHOME=[28,16];/* 2×2 왼쪽 위 칸 = 연꽃 원판 가운데(그리드 29,17) */
{const _g=genFloor;genFloor=function(){const r=_g.apply(this,arguments);try{if(D&&D.th==='fox'&&!D.dream&&DT()&&D.floor===DT().F){const b=D.units.find(u=>u.type==='kboss');if(b){
 const ok=(X,Y)=>[[0,0],[1,0],[0,1],[1,1]].every(([i,j])=>{const o=occAt(X+i,Y+j);return dWalk(X+i,Y+j)&&(!o||o===b)});let P=null;
 for(let d=0;d<4&&!P;d++)for(let i=-d;i<=d&&!P;i++)for(let j=-d;j<=d&&!P;j++)if(Math.max(Math.abs(i),Math.abs(j))===d&&ok(KBHOME[0]+i,KBHOME[1]+j))P=[KBHOME[0]+i,KBHOME[1]+j];
 if(P){b.x=P[0];b.y=P[1];b.ax=null;b.ay=null}}}}catch(e){console.error(e)}return r}}
