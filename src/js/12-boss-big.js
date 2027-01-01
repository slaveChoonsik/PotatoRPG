function pPot(k,cv){const L=D&&D.lead,cn=cv&&cvsN(cv);if(!L||!(cv?((S.cvi||{})[cv]>0):S.pots[k]>0))return;
 if(k==='revive'&&!revivable().length){dlog('일으켜 세울 쓰러진 동료가 없어요 (턴 소비 없음)','bad');return hud()}
 pAct(()=>{if(cv)S.cvi[cv]--;else S.pots[k]--;
  if(k==='heal'){const t=onMap('a').sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0];withB(t,0,0,2,()=>heal(t,t.maxhp*.5));dlog(`${t.name}에게 ${cn||'회복 물약'}을(를) 먹였어요`,'ok')}
  else if(k==='rage'){for(const u of onMap('a')){u.st.atkUp=3;dpop(u.id,'투지!','crit')}dlog(`${cn||'투지의 영약'}! 파티의 공격력이 올랐어요`,'ok')}
  else{const dn=revivable()[0],q=freeNear(L.x,L.y,2);if(dn&&q){place(dn,...q);dn.hp=Math.round(dn.maxhp*.5);dn.st={};dn.m.hp=dn.hp;dpop(dn.id,'소생','heal');dlog(`소생의 물약! ${dn.name}이(가) 다시 일어났어요`,'gold')}}
 })}
function turnStart(){if(!D)return;D.snap={hp:new Map((D.party||[]).map(u=>[u.id,u.hp])),aw:new Set(D.units.filter(u=>u.side==='e'&&u.on&&u.aware).map(u=>u.id)),ek:D.units.filter(u=>u.side==='e'&&u.on).length,mark:(D.log||[]).length,fl:D.floor}}
function turnEnd(){if(!D||!D.snap||D.snap.fl!==D.floor){if(D)D.snap=null;return}const sn=D.snap,ch=[];let hurt=false;
 for(const u of D.party||[]){const h0=sn.hp.get(u.id);if(h0==null)continue;const d=u.hp-h0;if(d<0){ch.push(`<i class="tdm">${esc(u.name)} ${d}${u.hp<=0?' 쓰러짐!':''}</i>`);hurt=true}else if(d>0)ch.push(`<i class="thl">${esc(u.name)} +${d}</i>`)}
 const na=D.units.filter(u=>u.side==='e'&&u.on&&u.aware&&!sn.aw.has(u.id)).length,kl=sn.ek-D.units.filter(u=>u.side==='e'&&u.on).length;
 if(kl>0)ch.push(`<i class="tkl">처치 ${kl}</i>`);if(na>0)ch.push(`<i class="taw">적 ${na}마리가 알아챘어요!</i>`);
 D.tsum=ch;D.newFrom=sn.mark;D.snap=null;ultTurn();
 if(hurt||na>0){for(const k in HELD)delete HELD[k];if(hurt)D.hurtAt=performance.now()}  // 무슨 일이 생기면 연속 이동을 멈춘다
 hud()}
function dlog(t,c){(D.log=D.log||[]).push({t:jfix(t),c});if(D.log.length>40)D.log.shift()}
function dpop(id,t,c){const u=D.units.find(x=>x.id===id),now=performance.now();if(u)(D.pops=D.pops||[]).push({x:u.x,y:u.y,t,c,sd:u.side,at:D.drg&&now-D.drg.at<80&&c!=='skill'?D.drg.at+DRG_IMP:D.ufx&&now-D.ufx.at-(D.ufx.sk||0)<80&&c!=='skill'?D.ufx.at+UFX[D.ufx.k].d0+(D.ufx.n++)*UFX[D.ufx.k].dt:now})}
function dflash(tiles,col){const at=performance.now();for(const [x,y] of tiles)(D.fl=D.fl||[]).push({x,y,col,at})}
function mkAlly(r){const s=stats(r);return{id:'a'+r.id,side:'a',m:r,name:r.name,maxhp:s.hp,hp:Math.min(Math.max(0,r.hp),s.hp),atk:s.atk,def:s.def,spd:s.spd,crit:s.crit,skills:[ultOf(r)],gauge:(r.tr>=2?20:0),cd:{},st:{},x:0,y:0,face:2,on:false,lv:r.lv}}
// 맵 전투에서는 파티 4명이 한 마리를 둘러싸므로 적을 더 튼튼하고 세게 (보스는 조금 덜)
const FOE_HP=2.15,FOE_ATK=1.7,FOE_DEF=1.3,BOSS_HP=1.45,BOSS_ATK=1.3;
function mkFoe(t,x,y,boss){return foeTrait(mkFoe0(t,x,y,boss))}
/* 적 체력에도 m(층·마트·초보·파티 인원·이상 현상)과 hm(체력 배율·난이도·오늘의 던전/길의 fhp)을 붙인다 (2026-12-18 QA #2) */
function mkFoe0(t,x,y,boss){const d=EN[t],ps=D.mart?[.7,.7,.82,.92,1][Math.min(4,partyM().filter(z=>z.hp>0).length+(S.guest&&S.guest.on?1:0))]:1,m=fmul(D.floor)*(D.novice?.8:D.mart?.9:1)*ps*(S.bonus&&S.bonus.day===S.day&&S.bonus.anom?1.2:1),hm=(d.boss?BOSS_HP:FOE_HP)*dif().hp*(DM().fhp||1),am=(d.boss?BOSS_ATK:FOE_ATK)*dif().atk*(DM().fatk||1);return{id:'e'+(++D.uid),side:'e',type:t,boss:!!d.boss,name:d.n,maxhp:Math.round(d.hp*m*hm),hp:Math.round(d.hp*m*hm),atk:Math.round(d.atk*m*am),def:Math.round(d.def*m*FOE_DEF),spd:d.spd+Math.floor(D.floor/4),crit:.05,cd:{},st:{},x,y,face:2,on:true,aware:false,home:[x,y],still:!!boss}}
function freeNear(x,y,r=3){if(dWalk(x,y)&&!occAt(x,y))return[x,y];for(let k=1;k<=r;k++)for(let a=-k;a<=k;a++)for(let b=-k;b<=k;b++){if(Math.max(Math.abs(a),Math.abs(b))!==k)continue;const X=x+a,Y=y+b;if(dWalk(X,Y)&&!occAt(X,Y)&&!(X===D.sx&&Y===D.sy))return[X,Y]}return null}
function place(u,x,y){u.x=x;u.y=y;u.ax=null;u.on=true}
function syncLead(anim){const L=D.lead;if(!L)return;if(anim){D.pax=L.ax;D.pay=L.ay;D.pat=L.at}else{D.pax=null;D.pat=0}D.px=L.x;D.py=L.y;reveal()}
/** 층이 만들어질 때: 파티 배치 + 적 그룹을 개별 유닛으로 펼친다 */
function dSetup(){
 D.uid=D.uid||0;D.turn=D.turn||0;
 if(!D.party)D.party=guestJoin(partyM().filter(r=>r.hp>0)).map(mkAlly);
 D.units=D.party.filter(u=>u.hp>0&&inRun(u.m));D.units.forEach(u=>{u.on=false;u.st={};u.defending=false});
 /* 층이 바뀌어도 사용자가 바꿔 둔 리더(D.chief)를 그대로 앞에 세움. 쓰러졌으면 파티 순서대로 */const L=D.units.includes(D.chief)?D.chief:D.units[0];if(!L)return;D.lead=L;place(L,D.px,D.py);let pv=L;for(const u of D.units.filter(z=>z!==L)){const p=D4.map(([a,b])=>[pv.x+a,pv.y+b]).find(([x,y])=>dWalk(x,y)&&!occAt(x,y)&&!(x===D.sx&&y===D.sy))||freeNear(pv.x,pv.y,2);if(p){place(u,...p);pv=u}}
 for(const e of D.en){for(const t of e.types){const p=freeNear(e.x,e.y,2);if(!p)continue;const f=mkFoe(t,...p,e.boss&&EN[t].boss);if(e.boss)f.aware=false;if(EN[t].big){f.big=EN[t].big;f.x=e.x;f.y=e.y}D.units.push(f)}}
 D.en=[];D.pops=[];D.fl=[];syncLead(false);dExtra();
}
/** 전투 함수(hit·heal·SK)를 그대로 쓰기 위한 임시 전투 문맥: 범위 안의 유닛만 대상으로 넘긴다 */
function withB(u,er,ar,round,fn){
 const prev=B,near=(x,r)=>x.on&&x.hp>0&&cheb(u,x)<=r;
 const sideA=D.units.filter(x=>x.side==='a'&&near(x,u.side==='a'?ar:er)),sideE=D.units.filter(x=>x.side==='e'&&near(x,u.side==='e'?ar:er));
 B={a:sideA,e:sideE,queue:[],round,log:[],fx:[],tok:0,res:null};let q=[];
 try{fn()}finally{for(const l of B.log.slice().reverse())dlog(l);for(const [id,t,c] of B.fx)dpop(id,t,c);q=B.queue;B=prev}
 return q;
}
function faceTo(u,t){const dx=Math.sign(t.x-u.x),dy=Math.sign(t.y-u.y);const i=D4.findIndex(o=>o[0]===dx&&o[1]===dy);if(i>=0)u.face=i;else if(dx)u.face=dx>0?1:3}
function lunge(u,d){u.lt=performance.now();u.ld=d}
function frontFoe(u){const [dx,dy]=D4[u.face]||D4[2],o=occAt(u.x+dx,u.y+dy);return o&&o.side!==u.side&&o.hp>0?o:null}
function lineFoe(u,r=5){const [dx,dy]=D4[u.face]||D4[2];let x=u.x,y=u.y;for(let i=0;i<r;i++){x+=dx;y+=dy;if(!dWalk(x,y))return null;const o=occAt(x,y);if(o)return o.side!==u.side&&o.hp>0?o:null}return null}
function aligned4(u,t){return(u.x===t.x||u.y===t.y)&&man(u,t)<=5}
/** 스킬을 지금 쓸 수 있는가 → 실행 계획 (대상·범위). 못 쓰면 null + 이유 */
function snipeT(u){const fs=onMap(u.side==='a'?'e':'a').filter(z=>z.hp>0&&cheb(z,u)<=12);if(!fs.length)return null;return fs.sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp||(b.aware?1:0)-(a.aware?1:0)||cheb(a,u)-cheb(b,u))[0]} /* QA #9: 체력 비율이 같으면 이미 알아챈 적 → 가까운 적 순 */
function plan(u,k){
 const s=SK[k];if(u.cd[k]>0)return{err:`${s.n}은(는) ${u.cd[k]}턴 뒤에 쓸 수 있어요`};
 if(u.side==='a'&&D&&(u.gauge||0)<100)return{err:`궁극기 게이지가 부족해요 (${Math.floor(u.gauge||0)}%) · 때리거나 맞으면 차요`};
 if((s.k==='heal'&&k!=='revive'||k==='dance'||k==='finale')&&D&&!onMap(u.side==='a'?'e':'a').some(e=>e.aware&&cheb(e,u)<=6))return{err:'전투 중(주변에 적이 있을 때)에만 쓸 수 있어요'};
 if(s.tg==='e'){const t=(k==='heartshot'||k==='rapidshot')?snipeT(u):SKRANGED.has(k)?lineFoe(u,5):frontFoe(u);return t?{t,er:Math.max(1,cheb(u,t)),ar:0}:{err:`${(DNAME[u.face]||"앞")} ${SKRANGED.has(k)?'직선 위에':'바로 앞에'} 적이 없어요`}}
 if(s.tg==='ae'){const r=s.r||(SKAROUND.has(k)?1:k==='pyre'?5:['vow','vow2','genesis2'].includes(k)?4:3);return onMap(u.side==='a'?'e':'a').some(x=>cheb(u,x)<=r)?{er:r,ar:0}:{err:`${r===1?'주변':`반경 ${r}칸 안에`} 적이 없어요`}}
 if(k==='encore'){return onMap(u.side).some(x=>x!==u&&cheb(u,x)<=3)?{er:0,ar:3}:{err:'곁에 다른 동료가 없어요'}}
 if(s.tg==='s')return{er:k==='thunderfall'?4:1,ar:0};
 return{er:0,ar:3}; // a / aa / da
}
function revivable(){return(D.party||[]).filter(u=>!u.on&&u.hp<=0&&inRun(u.m))}
function doSkill(u,k,p){
 const s=SK[k];let t=p.t;
 if(t&&t.side!==u.side){faceTo(u,t);lunge(u,u.face)}
 if(u.face===3)u.atkL=true;else if(u.face===1)u.atkL=false;
 if(k==='revive'){const dn=revivable()[0];if(dn){const q=freeNear(u.x,u.y,2);if(q){place(dn,...q);dn.hp=Math.round(dn.maxhp*.5);dn.st={};dn.m.hp=dn.hp;dlog(`${u.name}: 부활! ${dn.name}이(가) 다시 일어났어요`,'gold');dpop(dn.id,'부활','heal');u.cd[k]=s.cd;return}}}
 const sl=u.side==='a'?skLv(u.m,k):1,a0=u.atk;u.atk=Math.round(a0*(1+.12*(sl-1))*(u.side==='a'&&!ULT_DESIGNED.has(k)&&SK[k].k!=='heal'?ULT_BOOST:1));
 const wb=D.warn&&D.units.find(z=>z.id===D.warn.u),wbh=wb?wb.hp:0,ek=onMap('e').length;D.pv=null;
 let q;try{D.skillHit=u.side==='a';q=withB(u,p.er,p.ar,t&&!t.aware?1:2,()=>{
  if(s.tg==='a'||s.tg==='da')t=k==='encore'?mates(u).filter(x=>x!==u).sort((a,b)=>b.atk-a.atk)[0]:lowest(mates(u));
  log(`${u.name}: ${s.n}${sl>1?' Lv.'+sl:''}!`);s.f(u,t)})}finally{u.atk=a0;D.skillHit=false}
 if(u.side==='a'){D.shake={at:performance.now(),amp:s.k==='atk'?3:1.5};dpop(u.id,s.n,'skill');if(false&&wb){D.warn=null;wb.lastW=D.turn;dpop(wb.id,'저지!','crit');dlog(`${s.n}(으)로 ${wb.name}의 기를 끊었어요!`,'gold')}if(s.k==='atk'&&D.units.some(x=>x.side==='e'&&x.on&&x.hp<=0))dlog('스킬 마무리!','gold')}
 u.cd[k]=u.side==='a'?skCd(u.m,k):s.cd;
 if(u.side==='a'){u.cd[k]=0;u.gauge=u.m&&u.m.tr>=5?30:0;if(sl>=5&&s.k==='atk'&&D.units.some(x=>x.side==='e'&&x.on&&x.hp<=0)){u.gauge=40;dlog(`결정타! 게이지 40% 환급`,'gold')}}
 if(sl>=5&&s.k==='heal')for(const a of onMap('a'))if(cheb(a,u)<=Math.max(p.ar||0,3))for(const z of ['poison','burn','freeze','slow'])delete a.st[z];
 const R=p.er||p.ar||1,tl=[];if(t&&s.tg==='e')tl.push([t.x,t.y]);else for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++)if(dWalk(u.x+a,u.y+b))tl.push([u.x+a,u.y+b]);
 dflash(tl,SK[k].k==='heal'?'#7dea8a':SK[k].k==='buff'?'#ffd86a':u.side==='a'?'#ff9a5a':'#c060ff');
 try{skillFx(u,k,p,t,R)}catch(e){}
 for(const x of D.units)if(x.side==='e'&&x.on&&cheb(u,x)<=Math.max(R,2))x.aware=true;
 for(const a of q)if(a&&a.on&&a.hp>0&&a!==u&&a.side==='a'){dlog(`${a.name}이(가) 바로 다시 움직여요!`);if(tacNow()){D.tq=D.tq||(D.party||[]).filter(x=>x.on&&x.hp>0&&x!==D.lead);if(!D.tq.includes(a))D.tq.unshift(a)}else if(a!==D.lead)aAI(a)}
}
const ARNG={war:1,rog:1,mag:5,arc:7,hea:4};
function aRng(u){if(!u||u.side!=='a'||!u.m)return 1;const j=JOBS[u.m.job];return ARNG[(j&&j.base)||u.m.base]||1}
function rngTarget(u){const r=aRng(u);if(r<2)return null;const c=onMap('e').filter(e=>(e.x===u.x||e.y===u.y)&&man(u,e)>=2&&man(u,e)<=r&&clearLine(u,e));if(!c.length)return null;const [fx,fy]=D4[u.face]||[0,1];return c.sort((a,b)=>{const fa=Math.sign(a.x-u.x)===fx&&Math.sign(a.y-u.y)===fy?0:1,fb=Math.sign(b.x-u.x)===fx&&Math.sign(b.y-u.y)===fy?0:1;return fa-fb||man(u,a)-man(u,b)})[0]}
function basicHit(u,t){faceTo(u,t);lunge(u,u.face);const d=man(u,t);let fx=false;try{const k=u.m&&u.m.uq,q=k&&UNIQ[k];fx=!!(q&&q.wf&&q.wf.a);atkFx(u,t)}catch(e){}
 if(d>1){if(!fx){const b=u.m?((JOBS[u.m.job]||{}).base||u.m.base):'arc',[a1,b1]=C32(u),[a2,b2]=C32(t),P={arc:['arrow','#ffd98a','#a87848'],mag:['orb','#b88aff','#f0e0ff'],hea:['orb','#fff4b0','#ffffff']}[b]||['arrow','#ffd98a','#a87848'];fxAdd({t:'proj',x0:a1,y0:b1,x1:a2,y1:b2,shape:P[0],c:P[1],c2:P[2],dur:90+d*25})}try{SFX.play(u.m&&((JOBS[u.m.job]||{}).base==='arc')?'arrow':'bolt')}catch(e){}}
 withB(u,Math.max(1,d),0,t.aware?2:1,()=>{log(`${u.name} → ${t.name} ${d>1?'원거리 ':''}공격`);hit(u,t,1)});t.aware=true}
/** 행동 시작 시: 재사용 대기 감소 + 상태 이상 진행. 행동 불가면 true */
function startAct(u){
 u.defending=false;for(const k in u.cd)if(u.cd[k]>0)u.cd[k]--;
 let skip=false;withB(u,4,0,2,()=>{skip=tick(u)});
 if(u.hp>0&&u.st.slow&&D.turn%2)skip=true;
 return skip||u.hp<=0;
}
/** BFS로 목표 쪽 첫 걸음 (막힌 칸·유닛은 피함) */
function stepToward(u,tx,ty,lim=400,pass=false){
 const k=(x,y)=>x+','+y,st=k(u.x,u.y),prev=new Map([[st,null]]),q=[[u.x,u.y]];let found=null,n=0;
 while(q.length&&n++<lim){const [x,y]=q.shift();if(Math.abs(x-tx)+Math.abs(y-ty)<=1&&!(x===u.x&&y===u.y)){found=[x,y];break}
  for(const [dx,dy] of D4){const X=x+dx,Y=y+dy,kk=k(X,Y);if(prev.has(kk)||!dWalk(X,Y))continue;const o=occAt(X,Y);if(o&&!(X===tx&&Y===ty)&&!(pass&&o.side===u.side&&o!==D.lead)&&man(o,u)<=2)continue;prev.set(kk,k(x,y));q.push([X,Y])}}
 if(!found)return null;let c=k(...found);while(prev.get(c)!==st&&prev.get(c)!=null)c=prev.get(c);const [x,y]=c.split(',').map(Number);
 const o=occAt(x,y);if(o&&pass&&o.side===u.side&&o!==D.lead&&o!==u&&o.swT!==D.turn&&D.party.indexOf(o)>D.party.indexOf(u)){/* 뒷사람하고만 자리를 바꾼다 */o.ax=o.x;o.ay=o.y;o.at=performance.now();o.x=u.x;o.y=u.y;o.swT=D.turn;return[x,y]} // 동료끼리는 자리를 바꿔 지나간다
 return o?null:[x,y];
}
function stepUnit(u,x,y){const dx=x-u.x,dy=y-u.y,fi=D4.findIndex(o=>o[0]===dx&&o[1]===dy);if(fi>=0)u.face=fi;else if(dx||dy)u.face=Math.abs(dx)>=Math.abs(dy)?(dx>0?1:3):(dy>0?2:0);u.ax=u.x;u.ay=u.y;u.at=performance.now();u.x=x;u.y=y}
/** 적 AI: 발견 → 추적 → 공격. 도발 중인 아군을 우선 노린다. 수호자는 계단 근처를 지킨다. */
function bigChase(u,L){const B=u.big||2,cx=u.x+(B-1)/2,cy=u.y+(B-1)/2;let best=null,bd=Math.hypot(L.x-cx,L.y-cy)-.01;
 for(const [dx,dy] of D4){const nx=u.x+dx,ny=u.y+dy;if(typeof bigFree==='function'?!bigFree(nx,ny,B,u):false)continue;const d=Math.hypot(L.x-(nx+(B-1)/2),L.y-(ny+(B-1)/2));if(d<bd){bd=d;best=[nx,ny]}}
 if(best)stepUnit(u,best[0],best[1])}
function eAI(u){
 const P=onMap('a');if(!P.length)return;let t=null,bd=99,bs=99;for(const p of P){const d=cheb(u,p);if(d<bd)bd=d;const sc=d-thrOf(p);if(sc<bs){bs=sc;t=p}}
 const tt=P.find(p=>p.st.taunt&&cheb(u,p)<=(u.st.armBreak?6:4));if(tt)t=tt;
 if(!u.aware&&bd<=(u.boss?5:6)&&D.seen.has(u.x+','+u.y)){u.aware=true;dlog(`${u.name}이(가) 이쪽을 알아챘어요!`);for(const o of onMap('e'))if(cheb(o,u)<=4)o.aware=true}
 if(!u.aware){if(!u.still&&Math.random()<.3){const [dx,dy]=pick(D4);if(dWalk(u.x+dx,u.y+dy)&&!occAt(u.x+dx,u.y+dy))stepUnit(u,u.x+dx,u.y+dy)}return}
 if(u.boss&&bossTurn(u))return;
 if(!u.boss&&foeTele(u,t))return;
 /* 2026-12-24 사용자: 큰 보스는 붙어 있을 때만 때리고 제자리에 있었음 → 리더가 멀어지면(3칸 넘게) 한 칸씩 따라옴.
    예고 중인 기술이 있거나(D.warn) 서핑·무적·그로기 중이면 안 움직임(예고 칸이 어긋나지 않게) */
 if(u.big&&man(u,t)!==1){const L=D.lead&&D.lead.hp>0&&D.lead.on!==false?D.lead:t;if(L&&cheb(u,L)>3&&!(D.warn&&D.warn.u===u.id)&&!u.surf&&!u.inv&&!u.down&&!D.wave)bigChase(u,L);return}
 if(rangedShot(u,t))return;
 if(man(u,t)===1){faceTo(u,t);lunge(u,u.face);const d=EN[u.type];
  if(d.boss&&D.turn%3===0){withB(u,1,0,2,()=>{log(`${u.name}: 대지 강타!`);foes(u).forEach(x=>hit(u,x,.8))});dflash([[u.x-1,u.y],[u.x+1,u.y],[u.x,u.y-1],[u.x,u.y+1],[u.x-1,u.y-1],[u.x+1,u.y+1],[u.x-1,u.y+1],[u.x+1,u.y-1]],'#ff5a3a')}
  else if(false&&d.aoe&&Math.random()<d.aoe){withB(u,2,0,2,()=>{log(`${u.name}: 저주의 파동`);foes(u).forEach(x=>hit(u,x,.55))});const tl=[];for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)tl.push([u.x+a,u.y+b]);dflash(tl,'#c060ff')}
  else withB(u,1,0,2,()=>{log(`${u.name} → ${t.name} 공격`);hit(u,t,1)});return}
 if(u.still&&Math.abs(u.x-u.home[0])+Math.abs(u.y-u.home[1])>=4)return;
 const s=stepToward(u,t.x,t.y);if(s)stepUnit(u,...s);
}
/** 동료 AI: 회복 → 강화 → 붙은 적 공격(스킬 섞어) → 원거리 → 리더 근처 적 추격 → 리더 따라가기 */
function aAI(u){
 if(teleDodge(u))return;
 const L=D.lead,ready=[],E=onMap('e'),nearE=E.filter(e=>cheb(u,e)<=3);
 const mates3=onMap('a').filter(x=>cheb(u,x)<=3),hurtA=mates3.some(x=>x.hp/x.maxhp<.6);
 for(const k of ready){const s=SK[k];if(s.k==='heal'&&(hurtA||(k==='revive'&&revivable().length))){const p=plan(u,k);if(!p.err){doSkill(u,k,p);return}}}
 if(nearE.length)for(const k of ready){const s=SK[k];if(s.k==='buff'&&!(k==='encore'&&mates3.length<2)){const p=plan(u,k);if(!p.err){doSkill(u,k,p);return}}}
 /* 리더가 후퇴 중이면 싸움을 끊고 리더 쪽으로 빠진다 (적에게 붙지 않는 칸 우선) */
 if(D.retreat&&(cheb(u,L)>1||E.some(e=>e.hp>0&&cheb(e,u)<=1))){u.eng=null;const adjN=(x,y)=>E.filter(e=>e.hp>0&&Math.max(Math.abs(e.x-x),Math.abs(e.y-y))<=1).length;let best=null,bs=1e9;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=u.x+dx,y=u.y+dy;if(!dWalk(x,y)||occAt(x,y)||inTele(x,y))continue;const sc=Math.max(Math.abs(L.x-x),Math.abs(L.y-y))*10+adjN(x,y)*4;if(sc<bs){bs=sc;best=[x,y]}}
  const cur=Math.max(Math.abs(L.x-u.x),Math.abs(L.y-u.y))*10+adjN(u.x,u.y)*4;
  if(best&&bs<cur){stepUnit(u,...best);return}
  const s2=safeStep(u,stepToward(u,L.x,L.y,400,true));if(s2){stepUnit(u,...s2);return}}
 const adj=E.filter(e=>man(u,e)===1).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0];
 if(adj){faceTo(u,adj);for(const k of ready.filter(k=>SK[k].k==='atk').sort((a,b)=>SK[b].cd-SK[a].cd)){const p=plan(u,k);if(!p.err){doSkill(u,k,p);return}}basicHit(u,adj);return}
 {const rt=rngTarget(u);if(rt){basicHit(u,rt);return}}
 for(const e of nearE.concat(E.filter(e=>aligned4(u,e)))){if(!aligned4(u,e))continue;const old=u.face;faceTo(u,e);for(const k of ready.filter(k=>SK[k].k==='atk')){const p=plan(u,k);if(!p.err&&(SKRANGED.has(k)||SK[k].tg==='ae')){doSkill(u,k,p);return}}u.face=old}
 for(const k of ready.filter(k=>SK[k].tg==='ae'&&SK[k].k==='atk')){const p=plan(u,k);if(!p.err&&Math.random()<.5){doSkill(u,k,p);return}}
 // 한 번 노린 적은 쓰러지거나 멀어질 때까지 계속 노린다 (왔다 갔다 방지)
 if(u.eng&&(!u.eng.on||u.eng.hp<=0||cheb(u.eng,L)>6))u.eng=null;
 if(!u.eng)u.eng=E.filter(e=>e.aware&&cheb(e,L)<=3&&cheb(u,L)<=4).sort((a,b)=>cheb(u,a)-cheb(u,b))[0]||null;
 if(u.eng&&!D.retreat){const s=safeStep(u,stepToward(u,u.eng.x,u.eng.y,400,true));if(s){stepUnit(u,...s);return}}
 const F=[L,...(D.party||[]).filter(x=>x.on&&x.hp>0&&x!==L)],i=F.indexOf(u),ahead=i>0?F[i-1]:L;
 if(cheb(u,ahead)>1){const s=safeStep(u,stepToward(u,ahead.x,ahead.y,400,true));if(s)stepUnit(u,...s)} // 바로 옆(대각선 포함)이면 가만히 기다린다
}
/** 쓰러진 유닛 정리: 적 → 보상, 아군 → 25% 확률로 영영 떠남 */
function reap(){
 for(const u of D.units){if(!u.on||u.hp>0)continue;(D.dead=D.dead||[]).push({u:{...u,ax:null,on:true,hp:u.maxhp,lt:0,hitAt:0},at:performance.now(),dir:Math.random()<.5?-1:1});SFX.play('die');u.on=false;if(u.side==='a'&&D.bst)D.bst.falls++;
  if(u.side==='e'){const d=EN[u.type],em=(u.elite?2:1)*(u.golden?5:1)*(S.bonus&&S.bonus.day===S.day&&S.bonus.anom?1.5:1),m=fmul(D.floor)*em,xp=Math.round(d.xp*m*(u.boss?1.5:2)*(DM().xp||1)*dlvXp()),gm=onMap('a').reduce((a,x)=>a+(x.m.ps==='greedy'?.04:0)+eqOpt(x.m,'gold'),1),gold=Math.round(R(d.gd[0],d.gd[1])*m*(u.boss?1:1.7)*gm*(DM().gold||1));D.runGold+=gold;S.rec.kills++;if(D&&D.th)foxUqDrop(u);if(u.boss){S.rec.bossKills++;addFame(25)}
   let txt=`${u.name} 처치! 골드 +${gold}`;const ml=matLv(D.floor);
   if(u.boss){for(const k of ['metal','hide','ess']){const kk=mkey(k,Math.min(10,ml+1));D.runMats[kk]=(D.runMats[kk]||0)+2}D.runOre+=3;D.bossDead=true;S.ckpt=Math.max(S.ckpt,D.floor+1);D.runMark++;txt+=' · 수호자의 증표 +1';bossWin(u);petDrop(u.name);if(S.items.length<storeCap()){const it=rollItem(pick(RECIPE.filter(r=>!rcLock(r))),Math.min(10,matLv(D.floor)+1),1);itMinR(it,1);S.items.push(it);txt+=` · 수호자의 보물: ${it.name}`;{const [bx,by]=C32(u);dropFx(bx,by+14,Math.max(3,itGrade(it)))}}toast('수호자를 쓰러뜨렸어요! 계단이 열렸어요')}
   else if(Math.random()<.55){const kk=mkey(enMat(u.type),ml);D.runMats[kk]=(D.runMats[kk]||0)+1;txt+=` · ${matName(kk)}`}
   txt+=dHerb(.3,u.boss)+killRes(u);/* 옛 열쇠(S.keys)는 광진마트 황금 상자에만 씀 → 마트에서만 드랍. 층마다 나오는 보물상자 열쇠는 28k */if(D.mart&&!D.th&&Math.random()<(u.boss?1:Math.min(.9,(u.elite?.3:.035)*(DM().key||1)))){S.keys=(S.keys||0)+1;txt+=' · 황금 상자 열쇠 +1'}
   if(Math.random()<.12){D.runOre++;txt+=' · 광석'}
   dlog(txt,'gold');
   if(!dreamKill(u))for(const a of onMap('a')){const r=a.m;if(r.gst)continue;const b4=stats(r);r.xp+=Math.round(xp*xpMul(r));let up=false;while(r.lv<MAX_LV&&r.xp>=xpNeed(r.lv)){r.xp-=xpNeed(r.lv);r.lv++;up=true}if(r.lv>=MAX_LV)r.xp=0;
    if(up){const s=stats(r);Object.assign(a,{maxhp:s.hp,hp:s.hp,atk:Math.round(s.atk*Math.pow(1.15,D.altar||0)),def:s.def,spd:s.spd,crit:s.crit,lv:r.lv,skills:[ultOf(r)]});dlog(`${r.name} 레벨 업! Lv.${r.lv} (체력 +${s.hp-b4.hp} · 공격 +${s.atk-b4.atk} · 방어 +${s.def-b4.def} · 속도 +${s.spd-b4.spd})`,'gold');dpop(a.id,'LEVEL UP','crit');SFX.play('lvup');{const [lx,ly]=C32(a);fxAdd({t:'pillar',x:lx,y:ly,c:'#ffe07a',dur:700});fxAdd({t:'rise',x:lx,y:ly,glyph:'✦',pal:PAL.gold,n:6,dur:900})}if(advOpts(r).length&&canAdv(r)){toast(`${r.name}이(가) ${advOpts(r).some(([,j])=>j.aw)?'각성':'전직'}할 수 있어요! (여관)`);tut(advOpts(r).some(([,j])=>j.aw)?'awaken':'adv')}}}}
  else{u.m.hp=0;if(false){dlog(`${u.name}이(가) 끝내 숨을 거뒀어요… 장비는 길드 창고로 돌아왔어요.`,'red');killMerc(u.m);toast(`${u.name}이(가) 세상을 떠났어요`)}else dlog(`${u.name}이(가) 쓰러졌어요. 마을로 옮겨져 치료가 필요해요.`,'bad');
   if(u===D.lead){const n=onMap('a')[0];if(n){D.lead=n;syncLead(false);dlog(`${n.name}이(가) 앞장서요.`)}}}}
 D.units=D.units.filter(u=>u.on||u.side==='a');
}
function dSync(){if(!D||!D.party)return;for(const u of D.party)if(S.roster.includes(u.m))u.m.hp=Math.max(0,u.hp)}
/** 한 턴: 리더 행동이 끝난 뒤 동료 → 적 (속도 순) */
function worldTurn(eo){
 D.turn++;reap();
 const order=D.units.filter(u=>u.on&&u.hp>0&&u!==D.lead&&(!eo||u.side==='e')).sort((a,b)=>b.spd-a.spd);
 for(const u of order){if(u.boss&&u.on&&u.hp>0&&D.warn&&D.warn.u===u.id&&D.warn.k==='headbutt'){u.skipT=false;startAct(u);if(u.hp>0)bossTurn(u);reap();continue}if(u.skipT){u.skipT=false;if(u.on&&u.hp>0){startAct(u);reap()}continue}if(!u.on||u.hp<=0||!onMap('a').length)continue;if(startAct(u)){reap();continue}if(D.chained&&D.chained.has(u))continue;if(u.side==='a'&&u.swT===D.turn&&!inTele(u.x,u.y)&&!onMap('e').some(e=>man(e,u)===1))continue;u.side==='a'?aAI(u):eAI(u);reap()}
 D.chained=null;
 if(!onMap('a').length){dSync();return wipe()}
 dSync();
 const L=D.lead;
 /* 몬스터 리젠(40턴마다 새 무리) 삭제 — 2026-12-24 사용자 */if(false&&D.turn%40===0&&onMap('e').length<14){for(let i=0;i<40;i++){const x=R(2,D.W-3),y=R(2,D.H-3);if(!dWalk(x,y)||occAt(x,y)||Math.abs(x-L.x)+Math.abs(y-L.y)<10)continue;for(const t of group(D.floor)){const p=freeNear(x,y,2);if(p)D.units.push(mkFoe(t,...p,false))}dlog('어디선가 몬스터 무리가 나타난 것 같아요…');break}}
 hud();
}
/** 한 줄 이동: 싸울 상대가 근처에 없으면 동료가 앞사람이 있던 칸으로 줄지어 따라온다 */
function chainFollow(ox,oy,swapped){
 D.chained=new Set();const L=D.lead;
 const F=(D.party||[]).filter(u=>u.on&&u.hp>0&&u!==L&&!u.st.freeze);let px=ox,py=oy;
 for(const u of F){
  if(!D.retreat&&(u.eng&&u.eng.on||onMap('e').some(e=>e.aware&&cheb(e,u)<=3)))break; // 싸우는 중인 동료부터는 각자 판단
  if(u===swapped){px=u.x;py=u.y;continue}
   if(inTele(px,py))break;           // 자리를 바꾼 동료는 이미 앞사람 자리에 있다
  if(Math.max(Math.abs(u.x-px),Math.abs(u.y-py))!==1||occAt(px,py))break; // 줄이 끊기면 나머지는 AI가 따라온다
  const qx=u.x,qy=u.y;stepUnit(u,px,py);D.chained.add(u);px=qx;py=qy}
}
/** 리더 행동 공통: 상태 이상 처리 후 행동 → 턴 진행 */
function pAct(fn){
 if(!D||!D.lead||D.busy||D.dlgLock||$('#dlg')||SCREEN!=='dungeon'||!$('#modal').hidden)return;
 const L=D.lead;
 const pre=L._pre;L._pre=false;if(D.pv){D.pv=null;pvBar()}
 turnStart();
 const wasStun=!!L.st.stun;
 if(!pre&&startAct(L)){reap();if(D&&D.lead===L&&L.hp>0)dlog(wasStun?`${L.name}은(는) 기절해서 움직이지 못해요`:L.st.freeze?`${L.name}은(는) 얼어붙어 움직이지 못해요`:`${L.name}은(는) 몸이 무거워 한 턴 쉬어요`);if(D)afterAct(L);turnEnd();return}
 D.retreat=0;if(fn()===false){if(D)D.snap=null;draw();return}
 if(D)afterAct(L);
 if(D)traitHint();
 turnEnd();
}
/* 모서리 미끄러짐: 막힌 방향이면 1~2칸 옆이 뚫린 쪽으로 비켜 지나감 */
function slideDir(L,dx,dy){const ok=(x,y)=>{const o=occAt(x,y);return dWalk(x,y)&&!(o&&o.side==='e')};const P=dx?[[0,1],[0,-1]]:[[1,0],[-1,0]];
 for(const r of [1,2])for(const [px,py] of P){let fine=true;for(let i=1;i<=r;i++)if(!ok(L.x+px*i,L.y+py*i)){fine=false;break}if(fine&&ok(L.x+px*r+dx,L.y+py*r+dy))return[px,py]}return null}
function move(dx,dy){
 if(!D||!D.lead||D.busy||D.dlgLock||$('#dlg'))return;const L=D.lead,f=D4.findIndex(o=>o[0]===dx&&o[1]===dy);L.face=f;
 const nx=L.x+dx,ny=L.y+dy;if(!dWalk(nx,ny)){const sl=slideDir(L,dx,dy);if(sl)return move(sl[0],sl[1]);D.bump={x:nx,y:ny,at:performance.now()};lunge(L,f<0?L.face:f);SFX.play('miss');for(const k in HELD)delete HELD[k];draw();return}
 const o=occAt(nx,ny);if(o&&o.side==='e')return pAct(()=>{basicHit(L,o)}); // 적에게 부딪히면 공격
 pAct(()=>{
  const ox=L.x,oy=L.y,dE=(x,y)=>{let m=99;for(const e of onMap('e'))if(e.aware&&e.hp>0)m=Math.min(m,Math.max(Math.abs(e.x-x),Math.abs(e.y-y)));return m},d0=dE(ox,oy);
  if(d0<=7&&dE(nx,ny)>d0)D.retreat=1; // 적에게서 멀어지는 이동 = 후퇴 → 동료도 전투를 끊고 따라온다
  if(o&&o.side==='a'){o.ax=o.x;o.ay=o.y;o.at=performance.now();o.x=L.x;o.y=L.y;o.face=(f+2)%4} // 동료와 자리 바꾸기
  stepUnit(L,nx,ny);L.face=f;syncLead(true);SFX.play('step');
  if(!tacNow())chainFollow(ox,oy,o&&o.side==='a'?o:null);
  if(D.ch.some(c=>c.x===nx&&c.y===ny&&!c.open))setTimeout(()=>chestAt(nx,ny),180);
  if((D.ev||[]).some(e=>e.x===nx&&e.y===ny))setTimeout(()=>dEventAt(nx,ny),180);
  /* 포탈: 마법진 아무 곳이나 밟으면 바로 다음 층으로 이동 (수호자가 살아 있으면 안내는 한 번만) */
  if(!onPortal(nx,ny))D.pzHold=0;else if(!D.pzHold||nx===D.sx&&ny===D.sy){if(D.bossFloor&&!D.bossDead){if(D.pzHold!==2)dlog('수호자가 아직 버티고 있어요!','bad');D.pzHold=2;return}
   D.pzHold=1;pathSoon();return false}else if(D.pzHold===2&&D.bossDead){D.pzHold=1;pathSoon();return false}
 });
}
function pAttack(){if(!D||!D.lead)return;const t=frontFoe(D.lead);if(!t){lunge(D.lead,D.lead.face);dlog('앞에 적이 없어요 (턴 소비 없음)','bad');hud();draw();return}pAct(()=>basicHit(D.lead,t))}
function pWait(){const L=D&&D.lead;const t=L&&rngTarget(L);if(t)return pAct(()=>{basicHit(L,t)});pAct(()=>{dlog(`${D.lead.name}은(는) 제자리에서 기다렸어요.`)})}
function pSkill(i){const L=D&&D.lead;if(!L)return;const k=L.skills[i];if(!k)return;const p=plan(L,k);if(p.err){dlog(p.err+' (턴 소비 없음)','bad');hud();return}pAct(()=>doSkill(L,k,p))}
function pSwitch(){if(!D||D.busy||D.dlgLock)return;const P=onMap('a');if(P.length<2)return dlog('교체할 수 있는 동료가 없어요.','bad'),hud();const L=D.lead;
 // 전투 라운드 중: 아직 안 움직인 다음 동료와 차례를 바꿈 (지금 리더는 줄 맨 뒤로, 상태이상은 다시 세지 않음)
 if(D.tq){const Q=D.tq.filter(u=>u&&u.on&&u.hp>0&&u!==L);if(!Q.length)return dlog('이번 라운드에 남은 동료가 없어요.','bad'),hud();const n=Q[0];D.tq=D.tq.filter(u=>u!==n);if(L&&L.on&&L.hp>0){if(L._pre){L._pre=false;L._held=true}D.tq.push(L)}D.lead=n;if(n._held){n._held=false;n._pre=true}syncLead(false);D.chief=n;dlog(`${n.name}이(가) 먼저 움직여요.`);hud();draw();return}
 const n=P[(P.indexOf(L)+1)%P.length];
 // 새 리더가 맨 앞(지금 리더 자리)으로 나옴 · 전투 중엔 바로 옆 동료일 때만 (멀리 순간이동 방지)
 if(L&&n!==L&&(!inCombat()||cheb(L,n)<=1)&&!L.big&&!n.big){const lx=L.x,ly=L.y;L.ax=L.x;L.ay=L.y;n.ax=n.x;n.ay=n.y;L.at=n.at=performance.now();L.x=n.x;L.y=n.y;n.x=lx;n.y=ly;n.face=L.face}
 D.lead=n;syncLead(false);D.chief=D.lead;dlog(`${D.lead.name}이(가) 앞장서요.`);hud();draw()}
{const _s=startAct;startAct=function(u){if(u&&u._held){u._held=false;return false}return _s.apply(this,arguments)}}
/* 던전에서 감자·고구마 먹기(회복)는 삭제 (사용자 요청 2026-12-18) */
/** 맵 위 유닛 그리기 (숲·동굴 공통) */
/* ===== 대형 보스 (2×2칸) ===== */
function bigDraw(x,u,T,now){if(u.surf)return;const [vx,vy]=vpos(u),cx=(vx+1)*T,by=(vy+2)*T,q=EN[u.type],im=GIMG(q.ws);
 const la=u.landAt||0;
 if(!u.intro||now<la-900){x.save();x.globalAlpha=.55;x.fillStyle=q.pc||'#2a6a1a';x.beginPath();x.ellipse(cx,by-6,T*.9,T*.3,0,0,7);x.fill();x.fillStyle=q.pc2||'rgba(160,240,110,.35)';x.beginPath();x.ellipse(cx-6,by-8,T*.35,T*.1,0,0,7);x.fill();x.restore();return}
 // 떨어지기 전: 그림자만 커짐
 const pre=Math.min(1,Math.max(0,(now-(la-900))/900));x.save();x.fillStyle=`rgba(0,0,0,${.15+.25*pre})`;x.beginPath();x.ellipse(cx,by-4,T*1.15*(.4+.6*pre),T*.38*(.4+.6*pre),0,0,7);x.fill();x.restore();
 if(now<la)return;
 const e=now-la,drop=e<380?1-e/380:0,yOff=-drop*drop*T*9;
 if(e>=380&&!u.landed){u.landed=1;D.shake={at:now,amp:11};try{SFX.play('boom');SFX.play('roar')}catch(_){}for(let i=0;i<3;i++)fxBurst(cx,by-T*.3,q.bc||['#8aff6a','#4ac83a','#d8ffb0','#ffd84a'],14,T*2.2,700)}
 // 착지 충격파
 if(e>=380&&e<1100){const k=(e-380)/720;x.save();x.globalAlpha=1-k;x.strokeStyle='#a8ff7a';x.lineWidth=5*(1-k)+1;x.beginPath();x.ellipse(cx,by-4,T*(1+k*3),T*(.35+k*1),0,0,7);x.stroke();x.restore()}
 // 오라
 const rage=u.phase>=3&&q.rage!=null;x.save();x.globalCompositeOperation='lighter';const gr=x.createRadialGradient(cx,by-T*.9,T*.2,cx,by-T*.9,T*1.9);gr.addColorStop(0,rage?'rgba(255,80,40,.30)':'rgba(140,255,90,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.beginPath();x.arc(cx,by-T*.9,T*1.9,0,7);x.fill();x.restore();
 // 그로기 · 방어 표시용 기본 처리
 const land=e>=380&&e<760?(e-380)/380:1,squash=land<1?1+.28*Math.sin(land*Math.PI)*(1-land):1+.04*Math.sin(now/260);let sx=squash,sy=2-squash;
 let fr=0;const L=(rage?{d:[q.rage]}:q.wf).d;const mv=u.ax!=null&&(now-(u.at||0))/STEP<1;fr=L[Math.floor(now/(mv?140:420))%L.length];
 if(q.hf&&u.hitAt&&now-u.hitAt<330)fr=q.hf[Math.min(q.hf.length-1,Math.floor((now-u.hitAt)/110))];
 if(q.pose){const f=q.pose(u,now);if(f!=null)fr=f}/* 상황별 동작을 직접 고르는 보스(28z 슈가) */
 if(u.type==='hboss2'&&!u.rgShown&&u.hp>0&&u.hp/u.maxhp<.35){u.rgShown=1;hRage(u)}
 if(u.hitAt&&now-u.hitAt<200&&Math.floor(now/50)%2)x.globalAlpha=.6;
 {let im2=im,S2=q.S||120,fr2=fr,fl=u.face===1;if(u.type==='octo'){const hb=GIMG('assets/mart/octo_hb.png?v=1'),W_=D.warn&&D.warn.u===u.id&&D.warn.k==='headbutt',e2=u.hbAt?now-u.hbAt:9e9;if(hb.complete&&hb.naturalWidth&&(W_||e2<1300)){im2=hb;S2=200;fl=u.face===3;fr2=e2<1300?[5,6,7,7,8,9,10,11,12][Math.min(8,Math.floor(e2/145))]:4;if(e2>=1300){sx=1;sy=1}}}
 if(im2.complete&&im2.naturalWidth){const w=T*2.7*(D&&D.mart?1.15:1)*bossScale(u)*S2/(q.S||120),h=w;x.save();/* 화면에서 1.5배 넘게 키울 때는 도트를 또렷하게(다른 유닛과 같게), 줄일 때만 부드럽게 */x.imageSmoothingEnabled=!!q.hd||(w/S2)*Math.abs(x.getTransform().a||1)<1.5;if(q.hd)x.imageSmoothingQuality='high';x.translate(cx,by+yOff);if(fl)x.scale(-1,1);x.scale(sx,sy);x.drawImage(im2,fr2*S2,0,S2,S2,-w/2,-h+4,w,h);x.restore()}}
 x.globalAlpha=1;
 if(u.st.shield){x.save();x.globalAlpha=.3;x.strokeStyle='#9ad0ff';x.lineWidth=2;x.beginPath();x.ellipse(cx,by-T*.9,T*1.2,T*1.1,0,0,7);x.stroke();x.restore()}
 const sts=Object.keys(u.st).filter(k=>STN[k]);if(sts.length)stIcons(x,sts,cx,vy*T-T*(q.sty||.5))}

function drawUnit(x,u,T){
 if(D&&D.ufx&&D.ufx.uid===u.id&&SHEETU[D.ufx.k]&&!window.__um&&performance.now()-D.ufx.at>=UCUT)return;const now=performance.now();if(u.big){bigDraw(x,u,T,now);if(u.hp<u.maxhp&&u.intro){}return}let [vx,vy]=vpos(u);if(D.harp&&D.harp.u===u.id&&!harpFlat())vy-=.42;if(u.lt&&now-u.lt<160){const k=(now-u.lt)/160,m=k<.5?k*2:(1-k)*2,[dx,dy]=D4[u.ld]||[0,0];vx+=dx*.3*m;vy+=dy*.3*m}
 {const hs=String(u.id).charCodeAt(1)||0;vy+=Math.sin(now/420+hs)*.03;if(u.ax!=null){const e=(now-(u.at||0))/STEP;if(e>=0&&e<1)vy-=Math.sin(e*Math.PI)*.1}if(u.hitAt&&now-u.hitAt<220){const k=(now-u.hitAt)/220;vx+=Math.sin(k*38)*.06*(1-k);if(Math.floor(now/55)%2)x.globalAlpha=.45}}
 const cx=vx*T+16,by=vy*T+T;x.imageSmoothingEnabled=false;
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(cx,by-3,u.boss?14:9,3,0,0,7);x.fill();
 if(u===D.lead){x.strokeStyle='#ffd86a';x.lineWidth=1.5;x.beginPath();x.ellipse(cx,by-3,12,4.5,0,0,7);x.stroke()}else if(u.side==='a'){x.strokeStyle='#7dea8a';x.lineWidth=1;x.beginPath();x.ellipse(cx,by-3,11,4,0,0,7);x.stroke()}
 if(u.side==='a'){const uq=(u.m&&u.m.uq&&uqOf(u.m))||(u.m&&!u.m.uq&&JW[u.m.job]);if(uq&&uq.ws&&walkDraw(x,u,uq,vx,vy,T,now));else{const im=mercSpr(u.m).im,bob=u===D.lead&&pMoving()?Math.round(Math.sin(ease((now-D.pat)/STEP)*Math.PI)*2):0;if(im.complete){const z=D&&D.mart?1.6:1;x.drawImage(im,vx*T+16-14*z,vy*T+30-bob-28*z,28*z,28*z)}}}
 else{const d=EN[u.type];if(d.ws&&walkDraw(x,u,d,vx,vy,T,now));else if(d.img){const im=FIMG(d.img);if(im.complete&&im.naturalWidth){const w=u.boss?46:28,h=w*im.naturalHeight/im.naturalWidth,hp=enHop(u,now),fl=u.face===1;x.imageSmoothingEnabled=true;x.save();x.translate(cx,by-hp.y);if(fl)x.scale(-1,1);x.scale(hp.sx,hp.sy);x.drawImage(im,-w/2,-h,w,h);x.restore()}}else{const im=enSpr(u.type).im,hp=enHop(u,now),sz=u.boss?40:28;if(im.complete){x.save();x.translate(cx,by-hp.y);if(u.face===3)x.scale(-1,1);x.scale(hp.sx,hp.sy);x.drawImage(im,-sz/2,-sz+(u.boss?-6:0)+2,sz,sz);x.restore()}}}

 if(u.hp<u.maxhp&&!window.__um){const w=24,k=u.hp/u.maxhp;x.fillStyle='#000b';x.fillRect(cx-w/2,vy*T-(u.boss?12:2),w,4);x.fillStyle=u.side==='a'?(k>.5?'#6be37a':k>.25?'#ffc24a':'#ff6a5a'):'#ff6a5a';x.fillRect(cx-w/2,vy*T-(u.boss?12:2),w*k,4)}
 if(u.st.shield&&u.st.shield.v>0&&CIRC[(u.st.shield.src||'')+'_dome'])domeDraw(x,u,cx,vy*T+T-3,T);else if(u.st.shield&&u.st.shield.v>0){const now2=performance.now(),cy2=vy*T+T-14,rr=T*.62,pu=1+.03*Math.sin(now2/260);x.save();
  const g=x.createRadialGradient(cx,cy2-3,rr*.2,cx,cy2,rr*pu);g.addColorStop(0,'rgba(255,245,200,.05)');g.addColorStop(.75,'rgba(255,220,120,.22)');g.addColorStop(1,'rgba(255,200,80,.45)');
  x.fillStyle=g;x.beginPath();x.ellipse(cx,cy2,rr*pu,rr*1.08*pu,0,0,7);x.fill();
  x.globalAlpha=.85;x.strokeStyle='#ffe27a';x.lineWidth=1.6;x.stroke();
  x.globalAlpha=.55;x.strokeStyle='#fff8d8';x.lineWidth=1;x.beginPath();x.ellipse(cx-rr*.25,cy2-rr*.45,rr*.32,rr*.18,-.5,Math.PI*1.05,Math.PI*1.85);x.stroke();
  x.restore()}
 const sts=Object.keys(u.st).filter(k=>STN[k]);if(sts.length&&stIcons(x,sts,cx,vy*T));else if(sts.length){x.fillStyle={poison:'#b06ad8',burn:'#ff8a3a',freeze:'#8ad8ff',slow:'#8a9ad8'}[sts[0]]||'#ffd86a';x.beginPath();x.arc(cx+10,vy*T+6,3,0,7);x.fill()}
 if(u.side==='e'&&u.aware&&!u.boss&&now%1000<500){}
 x.globalAlpha=1;
}

/* ===== 드랍 빛기둥 (3성 파랑 · 4성 보라 · 5성 금색 + 맵 밝아짐) ===== */
const DROPC={3:['#7ec8ff','#e4f4ff'],4:['#c890ff','#f2e4ff'],5:['#ffc850','#fff6d8']};
/* keep: 영웅 드랍 — 처음 솟는 연출 뒤에도 그 층을 떠날 때까지 바닥에 오라가 남아요 */
function dropFx(x,y,g,keep){if(!D||g<3)return;SFX.play('drop'+Math.min(5,g));g=Math.min(5,g);(D.drops=D.drops||[]).push({x,y,g,at:performance.now(),keep:keep?1:0});try{SFX.play(g>=5?'lvup':'coin')}catch(_){}if(g>=5){D.bright=performance.now();D.shake={at:performance.now(),amp:3}}}
const DROPI={};[3,4,5].forEach(g=>{const i=new Image();i.src='assets/fx/drop'+g+'.png';DROPI[g]=i});
/* 바닥에 남는 영웅 오라: 솟아오른 뒤(0.9초)부터는 캐릭터 뒤(바닥)에 그려 캐릭터를 가리지 않음 */
function dropKeep(x,d,T,now){const im=DROPI[d.g];if(!im||!im.complete||!im.naturalWidth)return;const e=now-d.at,fi=e<440?Math.floor(e/110):[3,2,3,3][Math.floor(e/190)%4],a=Math.min(1,e/120)*(.88+.12*Math.sin(e/260)),sc=T*(d.g>=5?2.9:d.g>=4?2.4:2.1)/130,w=190*sc,h=280*sc,X=d.x-95*sc,Y=d.y-218*sc;
 x.save();x.globalAlpha=a;x.drawImage(im,fi*190,0,190,280,X,Y,w,h);x.globalCompositeOperation='lighter';x.globalAlpha=a*(.3+.15*Math.sin(e/330));x.drawImage(im,3*190,0,190,280,X,Y,w,h);x.restore()}
function drawDrops(x,T){if(!D||!D.drops||!D.drops.length)return;const now=performance.now();D.drops=D.drops.filter(d=>d.keep||now-d.at<(d.g>=5?3200:2400));
 for(const d of D.drops){const e=now-d.at;if(d.keep){if(e<900)dropKeep(x,d,T,now);continue}const DUR=d.g>=5?3200:2400,im=DROPI[d.g],a=Math.min(1,e/120)*Math.min(1,(DUR-e)/500)*(d.g>=5?1:.5);if(!im||!im.complete||!im.naturalWidth)continue;
  const fi=Math.min(3,Math.floor(e/110)),pul=fi<3?1:.92+.08*Math.sin(e/140),sc=T*(d.g>=5?2.9:d.g>=4?1.25:1.1)/130,w=190*sc,h=280*sc;
  x.save();x.globalAlpha=a*pul;x.drawImage(im,fi*190,0,190,280,d.x-95*sc,d.y-218*sc,w,h);x.globalCompositeOperation='lighter';x.globalAlpha=a*pul*.45;x.drawImage(im,fi*190,0,190,280,d.x-95*sc,d.y-218*sc,w,h);
  if(fi>=3){x.globalAlpha=a*.35*(.5+.5*Math.sin(e/200));x.drawImage(im,3*190,0,190,280,d.x-95*sc,d.y-218*sc,w,h)}
  x.restore()}
 if(D.bright){const e=now-D.bright;if(e<1400){const k=e<220?e/220:1-(e-220)/1180;x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=Math.max(0,k)*.55;x.fillStyle='#fff2c8';x.fillRect(0,0,x.canvas.width,x.canvas.height);x.globalCompositeOperation='source-over';x.globalAlpha=Math.max(0,k)*.18;x.fillStyle='#ffffff';x.fillRect(0,0,x.canvas.width,x.canvas.height);x.restore()}else D.bright=0}}
function itGrade(it){return it?Math.min(5,(it.rar||0)+1):1}
function drawFx(x,T){
 const now=performance.now();
 D.fl=(D.fl||[]).filter(f=>now-f.at<260);for(const f of D.fl){x.globalAlpha=.55*(1-(now-f.at)/260);x.fillStyle=f.col;x.fillRect(f.x*T+2,f.y*T+2,T-4,T-4)}x.globalAlpha=1;
 drawDrops(x,T);
 drawBfx(x,T); D.hsp=(D.hsp||[]).filter(h=>now-h.at<480);/* 2026-12-31 마지막 그림에서 툭 끊기지 않게 끝 0.18초 부드럽게 흐림 */{const im=GIMG('assets/fx/hit8.png?v=1');if(im.complete&&im.naturalWidth)for(const h of D.hsp){const hc=im.naturalHeight/8,HN=Math.max(1,Math.round(im.naturalWidth/hc)),fi=Math.min(HN-1,Math.floor((now-h.at)/(420/HN))),w=T*2.5*h.s;/* 2026-12-31 칸 수를 그림에서 읽음(새 그림 21장면) */x.save();x.translate(h.x,h.y);x.rotate(h.r);x.globalAlpha=1-uSS((now-h.at-300)/180);x.drawImage(im,fi*hc,h.row*hc,hc,hc,-w/2,-w/2,w,w);x.restore()}}
 D.pops=(D.pops||[]).filter(p=>now-p.at<(p.c==='crit'?1150:950));for(const p of D.pops){const DU=p.c==='crit'?1150:950,k=(now-p.at)/DU;if(k<0)continue;if(numPop(x,p,k,T))continue;x.globalAlpha=1-k*k;x.font='bold 13px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';x.lineWidth=3;x.strokeStyle='#000a';if(p.c==='skill')x.font='bold 15px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';const col={crit:'#ffd23a',heal:'#7dea8a',skill:'#9ae0ff'}[p.c]||'#ff7a68';x.strokeText(p.t,p.x*T+16,p.y*T-2-k*16);x.fillStyle=col;x.fillText(p.t,p.x*T+16,p.y*T-2-k*16)}x.globalAlpha=1;x.textAlign='left';
}

/* 그림 숫자 팝업 */
const NUMM={"w":{"h":114,"g":[[0,94],[94,96],[190,106],[296,100],[396,104],[500,97],[597,103],[700,100],[800,95],[895,98]]},"o":{"h":127,"g":[[0,103],[103,93],[196,112],[308,101],[409,106],[515,99],[614,104],[718,92],[810,97],[907,103]]},"g":{"h":143,"g":[[0,162],[162,98],[260,113],[373,126],[499,113],[612,124],[736,123],[859,117],[976,127],[1103,125]]},"r":{"h":116,"g":[[0,98],[98,91],[189,108],[297,103],[400,107],[507,99],[606,101],[707,95],[802,96],[898,101]]},"b":{"h":120,"g":[[0,104],[104,93],[197,109],[306,104],[410,107],[517,98],[615,102],[717,90],[807,98],[905,99]]},"y":{"h":120,"g":[[0,103],[103,93],[196,109],[305,106],[411,109],[520,102],[622,98],[720,92],[812,97],[909,100]]},"h":{"h":120,"g":[[0,95],[95,98],[193,86],[279,96],[375,95],[470,99],[569,92],[661,95],[756,87],[843,93],[936,98]]}},NUMI={};for(const k in NUMM){NUMI[k]=GIMG('assets/ui2/num_'+k+'.png')}NUMI.crit=GIMG('assets/ui2/crit.png');NUMI.block=GIMG('assets/ui2/block.png');
function numPop(x,p,k,T){const t=String(p.t);let m=t.match(/^(치명! )?-?(\d+)$/),row,str,crit=false,blk=t==='막힘';
 if(blk){}else if(m){crit=!!m[1]||p.c==='crit';str=m[2];row=p.row||(crit?'g':p.sd==='a'?'r':'o')}else if((m=t.match(/^\+(\d+)$/))){str='+'+m[1];row='h'}else if((m=t.match(/^보호막 (\d+)$/))){str=m[1];row='b'}else return false;
 const cx=p.x*T+16,pop=k<.12?.6+k/.12*.55:k<.22?1.15-(k-.12)/.1*.15:1,rise=k<.22?0:(k-.22)*22,al=k<.7?1:1-(k-.7)/.3;
 x.save();x.globalAlpha=Math.max(0,al);x.imageSmoothingEnabled=true;
 if(blk){const im=NUMI.block;if(im.complete&&im.naturalWidth){const h=17*pop,w=h*im.naturalWidth/im.naturalHeight;x.drawImage(im,cx-w/2,p.y*T-6-rise-h,w,h)}x.restore();return true}
 const M=NUMM[row],im=NUMI[row];if(!im||!im.complete||!im.naturalWidth){x.restore();return false}
 const H=(crit?24:row==='h'?17:18)*pop,sc=H/M.h,gl=[...str].map(ch=>ch==='+'?0:row==='h'?+ch+1:+ch),kern=M.h*.16;let W=0;for(const g of gl)W+=M.g[g][1]-kern;W+=kern;let xx=cx-W*sc/2;const y=p.y*T-4-rise-H;
 for(const g of gl){const [ox,ow]=M.g[g];x.drawImage(im,ox,0,ow,M.h,xx,y,ow*sc,H);xx+=(ow-kern)*sc}
 if(crit){const ci=NUMI.crit;if(ci.complete&&ci.naturalWidth){const ch=13*pop,cw=ch*ci.naturalWidth/ci.naturalHeight;x.drawImage(ci,cx-cw/2,y-ch+3,cw,ch)}}
 x.restore();return true}

/* ===== 기본 유닛 타격·마법 이펙트 (직업별) ===== */
const BFXM={"star_g":[196,118,5],"heart":[208,103,5],"ring_b":[186,107,5],"spike_p":[188,109,5],"paper":[186,98,5],"bolt_p":[206,107,5],"snow":[180,106,5],"moon":[196,105,5],"thorn_g":[200,118,5],"slash_p":[208,111,5],"crystal":[220,111,5],"fire":[190,107,5],"leaf":[220,96,5],"bubble":[218,103,5],"rock":[218,106,5],"rose":[184,96,5],"feather":[214,103,5],"wings":[218,144,5],"burst_p":[234,234,8],"burst_gr":[214,136,8],"burst_g":[208,194,8],"burst_f":[236,164,8],"burst_paper":[198,112,8],"burst_c":[200,126,8],"burst_star":[224,128,8],"burst_dark":[214,132,8]},BFXS={"sl_r":[147,124],"sl_o":[146,118],"sl_y":[140,114],"sl_g":[147,117],"sl_c":[145,111],"sl_b":[130,112],"sl_p":[130,112],"sl_k":[130,112],"sl_w":[114,108],"sl_d":[122,113],"st_r":[73,64],"st_o":[72,88],"st_y":[87,87],"st_g":[75,79],"st_c":[70,78],"st_b":[74,77],"st_p":[82,79],"st_k":[74,80],"st_w":[79,79],"st_d":[104,73],"ar_r":[96,31],"ar_o":[80,37],"ar_y":[89,35],"ar_g":[75,30],"ar_c":[84,36],"ar_b":[83,37],"ar_k":[79,35],"ar_w":[75,39],"ar_p":[84,36],"cm_f":[83,58],"cm_b":[86,50],"cm_p":[75,48],"cm_g":[86,54],"cm_y":[83,51],"cm_d":[85,54],"ob_fire":[90,69],"ob_ice":[63,65],"ob_bolt":[67,69],"ob_green":[69,66],"ob_gold":[62,62],"ob_dark":[66,63],"ob_water":[84,71],"ob_wind":[76,61],"ob_shard":[87,60]};
const BFXJ={war:{sl:'sl_o',h:'rock',c:'burst_f'},knight:{sl:'sl_w',h:'ring_b',c:'burst_star'},gsword:{sl:'sl_r',h:'rock',c:'burst_f',big:1},fencer:{sl:'sl_c',h:'crystal',c:'burst_c'},
 rog:{sl:'sl_p',h:'slash_p',c:'burst_p'},dual:{sl:'sl_k',h:'slash_p',c:'burst_p'},thief:{sl:'sl_g',h:'thorn_g',c:'burst_gr'},
 arc:{pr:'ar_o',h:'star_g',c:'burst_g'},archer:{pr:'ar_g',h:'leaf',c:'burst_gr'},xbow:{pr:'ar_w',h:'spike_p',c:'burst_star'},
 mag:{pr:'ob_dark',h:'spike_p',c:'burst_p'},thunder:{pr:'ob_bolt',h:'bolt_p',c:'burst_star'},ice:{pr:'ob_ice',h:'snow',c:'burst_c'},fire:{pr:'cm_f',h:'fire',c:'burst_f'},
 hea:{pr:'ob_gold',h:'star_g',c:'burst_g'},priest:{pr:'ob_gold',h:'wings',c:'burst_g'},bard:{pr:'cm_p',h:'heart',c:'burst_star'},music:{pr:'cm_p',h:'moon',c:'burst_star'}};
const BFXI=k=>GIMG('assets/fx/b/'+k+'.png?v=1');
function bfxOf(u){const j=u.m&&u.m.job;if(!j)return null;if(uq5(u.m)&&BFXJ[uqK(u.m)])return BFXJ[uqK(u.m)];if(BFXJ[j])return BFXJ[j];const J0=JOBS[j];return J0&&BFXJ[J0.base]||null}
function drawBfx(x,T){if(!D||!D.bfx2||!D.bfx2.length)return;const now=performance.now();D.bfx2=D.bfx2.filter(e=>now-e.at<900);
 for(const e of D.bfx2){const f=e.f,el=now-e.at,dist=Math.hypot(e.x-e.sx,e.y-e.sy),fly=f.pr&&dist>40?Math.min(260,90+dist*.9):0,ang=Math.atan2(e.y-e.sy,e.x-e.sx);
  x.save();
  if(fly&&el<fly){const k=el/fly,im=BFXI(f.pr),sz=BFXS[f.pr];if(im.complete&&im.naturalWidth&&sz){const px=e.sx+(e.x-e.sx)*k,py=e.sy+(e.y-e.sy)*k-Math.sin(k*Math.PI)*dist*.08,w=T*(f.pr.startsWith('ar_')?1.5:1.1),h=w*sz[1]/sz[0];x.translate(px,py);x.rotate(f.pr.startsWith('ob_')?el/90:ang);x.drawImage(im,-w*.6,-h/2,w,h)}x.restore();continue}
  const t=el-fly;
  if(f.sl&&t<220){const im=BFXI(f.sl),sz=BFXS[f.sl];if(im.complete&&im.naturalWidth&&sz){const k=t/220,w=T*(f.big?2.3:1.8),h=w*sz[1]/sz[0];x.save();x.translate(e.x,e.y);x.rotate(ang+(e.r>.5?.5:-.5));if(e.r>.5)x.scale(1,-1);x.globalAlpha=k<.25?k/.25:1-(k-.25)/.75;x.scale(.8+k*.35,.8+k*.35);x.drawImage(im,-w*.55,-h/2,w,h);x.restore()}}
  const hd=f.sl?Math.max(0,t-60):t;
  {const k=f.h,m=BFXM[k],im=BFXI(k);if(m&&im.complete&&im.naturalWidth&&hd<380&&t>=(f.sl?60:0)){const [W,H,n]=m,fi=Math.min(n-1,Math.floor(hd/(380/n))),w=T*(e.cr?2.9:2.3),h=w*H/W;x.globalAlpha=hd>300?1-(hd-300)/80:1;x.drawImage(im,fi*W,0,W,H,e.x-w/2,e.y-h*.62,w,h)}}
  if(e.cr&&f.c){const m=BFXM[f.c],im=BFXI(f.c);if(m&&im.complete&&im.naturalWidth&&t<560){const [W,H,n]=m,fi=Math.min(n-1,Math.floor(t/70)),w=T*3.2,h=w*H/W;x.globalAlpha=1;x.drawImage(im,fi*W,0,W,H,e.x-w/2,e.y-h/2,w,h)}}
  x.restore()}}

/* ===== 가상 조이스틱 (왼쪽 아래) ===== */
const JOY={x:0,y:0,on:false};
(function(){const j=document.createElement('div');j.id='joy';j.innerHTML='<i></i>';const t=document.createElement('button');t.id='joyt';t.dataset.act='vz';t.setAttribute('aria-label','말 걸기 · 입장');
 addEventListener('DOMContentLoaded',()=>{document.body.append(j,t)});if(document.body)document.body.append(j,t);
 let pid=null;const knob=()=>j.firstChild;
 const upd=e=>{const r=j.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,R=r.width*.36;let dx=e.clientX-cx,dy=e.clientY-cy;const d=Math.hypot(dx,dy);if(d>R){dx*=R/d;dy*=R/d}knob().style.transform=`translate(${dx}px,${dy}px)`;JOY.x=dx/R;JOY.y=dy/R;
  const dead=.3,m=Math.hypot(JOY.x,JOY.y);['u','d','l','r'].forEach(k=>delete HELD[k]);if(m>dead&&SCREEN==='dungeon'){const k=Math.abs(JOY.x)>Math.abs(JOY.y)?(JOY.x>0?'r':'l'):(JOY.y>0?'d':'u');HELD[k]=1;if(LASTDIR!==k){LASTDIR=k;if(!pMoving()&&!B&&$('#modal').hidden)move(...DIRS[k])}}};
 j.addEventListener('pointerdown',e=>{e.preventDefault();pid=e.pointerId;j.setPointerCapture(pid);JOY.on=true;j.classList.add('on');upd(e)});
 j.addEventListener('pointermove',e=>{if(e.pointerId===pid)upd(e)});
 const end=e=>{if(e.pointerId!==pid)return;pid=null;JOY.on=false;JOY.x=JOY.y=0;j.classList.remove('on');knob().style.transform='';['u','d','l','r'].forEach(k=>delete HELD[k])};
 j.addEventListener('pointerup',end);j.addEventListener('pointercancel',end);
 window.__joyReset=()=>{try{if(pid!=null&&j.hasPointerCapture&&j.hasPointerCapture(pid))j.releasePointerCapture(pid)}catch(e){}pid=null;JOY.on=false;JOY.x=JOY.y=0;j.classList.remove('on');if(knob())knob().style.transform='';['u','d','l','r'].forEach(k=>delete HELD[k])};
 setInterval(()=>{const vis=(SCREEN==='dungeon'||SCREEN==='village')&&$('#modal').hidden&&!$('#acq')&&!$('#dlg')&&!$('.uiov')&&!(typeof B!=='undefined'&&B);document.body.classList.toggle('joyv',vis);document.body.classList.toggle('joyt',vis&&SCREEN==='village');if(!vis&&JOY.on){JOY.on=false;JOY.x=JOY.y=0;j.classList.remove('on');knob().style.transform=''}},150)})();

/* 전멸 확인(2026-12-23): 보스 예고기처럼 턴이 끝난 뒤에 들어온 피해로 파티가 모두 쓰러지면, 아무 버튼을 누를 때까지 「파티 전멸」 창이 안 뜨던 것 → 잠깐 기다렸다가 바로 전멸 처리 */
setInterval(()=>{try{if(SCREEN!=='dungeon'||!D||!D.units||D.busy||D.dlgLock||$('#dlg')||!$('#modal').hidden||(typeof CUT!=='undefined'&&CUT.on)){if(D)D._wipeW=0;return}
 const A=D.units.filter(u=>u.side==='a'&&u.m);if(!A.length||A.some(u=>u.hp>0)||onMap('a').length){D._wipeW=0;return} /* 숨긴 동료(장면용)는 체력이 남아 있으니 건드리지 않음 */
 if((D._wipeW=(D._wipeW||0)+1)<4)return;D._wipeW=0;reap();if(D&&!onMap('a').length){dSync();wipe()}}catch(e){}},400);
