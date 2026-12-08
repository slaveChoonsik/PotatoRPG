/* ---------- 던전 턴제 전투 (시간의 탐험대 규칙: 맵 위에서 바로 싸움) ---------- */
// 내가 한 번 행동하면 동료와 적이 모두 한 번 움직인다. 따로 뜨던 전투 화면 대신 던전 맵에서 바로 싸운다.
const D4=[[0,-1],[1,0],[0,1],[-1,0]],DNAME=['위','오른쪽','아래','왼쪽'];
const SKRANGED=new Set(['aim','bolt','pierce','rapid','freeze']);   // 'e' 스킬 중 직선 5칸
const SKAROUND=new Set(['whirl','storm']);                          // 'ae' 스킬 중 주변 1칸
const cheb=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
const man=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const dWalk=(x,y)=>!!(D.g[y]&&D.g[y][x]===0);
const occAt=(x,y)=>D.units.find(u=>u.on&&u.x===x&&u.y===y);
const onMap=side=>D.units.filter(u=>u.on&&u.hp>0&&(!side||u.side===side));
const skRange=k=>SKRANGED.has(k)?'직선 5칸':SK[k].tg==='e'?'앞 1칸':SK[k].tg==='ae'?(SKAROUND.has(k)?'주변 1칸':'반경 3칸'):SK[k].tg==='s'?'자신':'반경 3칸 아군';
function dlog(t,c){(D.log=D.log||[]).push({t,c});if(D.log.length>40)D.log.shift()}
function dpop(id,t,c){const u=D.units.find(x=>x.id===id);if(u)(D.pops=D.pops||[]).push({x:u.x,y:u.y,t,c,at:performance.now()})}
function dflash(tiles,col){const at=performance.now();for(const [x,y] of tiles)(D.fl=D.fl||[]).push({x,y,col,at})}
function mkAlly(r){const s=stats(r);return{id:'a'+r.id,side:'a',m:r,name:r.name,maxhp:s.hp,hp:Math.min(Math.max(0,r.hp),s.hp),atk:s.atk,def:s.def,spd:s.spd,crit:s.crit,skills:skillsOf(r),cd:{},st:{},x:0,y:0,face:2,on:false,lv:r.lv}}
function mkFoe(t,x,y,boss){const d=EN[t],m=fmul(D.floor);return{id:'e'+(++D.uid),side:'e',type:t,boss:!!d.boss,name:d.n,maxhp:Math.round(d.hp*m),hp:Math.round(d.hp*m),atk:Math.round(d.atk*m),def:Math.round(d.def*m),spd:d.spd+Math.floor(D.floor/4),crit:.05,cd:{},st:{},x,y,face:2,on:true,aware:false,home:[x,y],still:!!boss}}
function freeNear(x,y,r=3){if(dWalk(x,y)&&!occAt(x,y))return[x,y];for(let k=1;k<=r;k++)for(let a=-k;a<=k;a++)for(let b=-k;b<=k;b++){if(Math.max(Math.abs(a),Math.abs(b))!==k)continue;const X=x+a,Y=y+b;if(dWalk(X,Y)&&!occAt(X,Y)&&!(X===D.sx&&Y===D.sy))return[X,Y]}return null}
function place(u,x,y){u.x=x;u.y=y;u.ax=null;u.on=true}
function syncLead(anim){const L=D.lead;if(!L)return;if(anim){D.pax=L.ax;D.pay=L.ay;D.pat=L.at}else{D.pax=null;D.pat=0}D.px=L.x;D.py=L.y;reveal()}
/** 층이 만들어질 때: 파티 배치 + 적 그룹을 개별 유닛으로 펼친다 */
function dSetup(){
 D.uid=D.uid||0;D.turn=D.turn||0;
 if(!D.party)D.party=partyM().filter(r=>r.hp>0).map(mkAlly);
 D.units=D.party.filter(u=>u.hp>0&&S.roster.includes(u.m));D.units.forEach(u=>{u.on=false;u.st={};u.defending=false});
 const L=D.units[0];if(!L)return;D.lead=L;place(L,D.px,D.py);for(const u of D.units.slice(1)){const p=freeNear(L.x,L.y,3);if(p)place(u,...p)}
 for(const e of D.en){for(const t of e.types){const p=freeNear(e.x,e.y,2);if(!p)continue;const f=mkFoe(t,...p,e.boss&&EN[t].boss);if(e.boss)f.aware=false;D.units.push(f)}}
 D.en=[];D.pops=[];D.fl=[];syncLead(false);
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
function frontFoe(u){const [dx,dy]=D4[u.face],o=occAt(u.x+dx,u.y+dy);return o&&o.side!==u.side&&o.hp>0?o:null}
function lineFoe(u,r=5){const [dx,dy]=D4[u.face];let x=u.x,y=u.y;for(let i=0;i<r;i++){x+=dx;y+=dy;if(!dWalk(x,y))return null;const o=occAt(x,y);if(o)return o.side!==u.side&&o.hp>0?o:null}return null}
function aligned4(u,t){return(u.x===t.x||u.y===t.y)&&man(u,t)<=5}
/** 스킬을 지금 쓸 수 있는가 → 실행 계획 (대상·범위). 못 쓰면 null + 이유 */
function plan(u,k){
 const s=SK[k];if(u.cd[k]>0)return{err:`${s.n}은(는) ${u.cd[k]}턴 뒤에 쓸 수 있어요`};
 if(s.tg==='e'){const t=SKRANGED.has(k)?lineFoe(u,5):frontFoe(u);return t?{t,er:Math.max(1,cheb(u,t)),ar:0}:{err:`${DNAME[u.face]} ${SKRANGED.has(k)?'직선 위에':'바로 앞에'} 적이 없어요`}}
 if(s.tg==='ae'){const r=SKAROUND.has(k)?1:3;return onMap(u.side==='a'?'e':'a').some(x=>cheb(u,x)<=r)?{er:r,ar:0}:{err:`${r===1?'주변':'반경 3칸 안에'} 적이 없어요`}}
 if(k==='encore'){return onMap(u.side).some(x=>x!==u&&cheb(u,x)<=3)?{er:0,ar:3}:{err:'곁에 다른 동료가 없어요'}}
 if(s.tg==='s')return{er:k==='thunderfall'?4:1,ar:0};
 return{er:0,ar:3}; // a / aa / da
}
function revivable(){return(D.party||[]).filter(u=>!u.on&&u.hp<=0&&S.roster.includes(u.m))}
function doSkill(u,k,p){
 const s=SK[k];let t=p.t;
 if(t&&t.side!==u.side){faceTo(u,t);lunge(u,u.face)}
 if(k==='revive'){const dn=revivable()[0];if(dn){const q=freeNear(u.x,u.y,2);if(q){place(dn,...q);dn.hp=Math.round(dn.maxhp*.5);dn.st={};dn.m.hp=dn.hp;dlog(`${u.name}: 부활! ${dn.name}이(가) 다시 일어났어요`,'gold');dpop(dn.id,'부활','heal');u.cd[k]=s.cd;return}}}
 const q=withB(u,p.er,p.ar,t&&!t.aware?1:2,()=>{
  if(s.tg==='a'||s.tg==='da')t=k==='encore'?mates(u).filter(x=>x!==u).sort((a,b)=>b.atk-a.atk)[0]:lowest(mates(u));
  log(`${u.name}: ${s.n}!`);s.f(u,t)});
 u.cd[k]=s.cd;
 const R=p.er||p.ar||1,tl=[];if(t&&s.tg==='e')tl.push([t.x,t.y]);else for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++)if(dWalk(u.x+a,u.y+b))tl.push([u.x+a,u.y+b]);
 dflash(tl,SK[k].k==='heal'?'#7dea8a':SK[k].k==='buff'?'#ffd86a':u.side==='a'?'#ff9a5a':'#c060ff');
 for(const x of D.units)if(x.side==='e'&&x.on&&cheb(u,x)<=Math.max(R,2))x.aware=true;
 for(const a of q)if(a&&a.on&&a.hp>0&&a!==u&&a.side==='a'){dlog(`${a.name}이(가) 바로 다시 움직여요!`);a===D.lead?null:aAI(a)}
}
function basicHit(u,t){faceTo(u,t);lunge(u,u.face);withB(u,1,0,t.aware?2:1,()=>{log(`${u.name} → ${t.name} 공격`);hit(u,t,1)});t.aware=true}
/** 행동 시작 시: 재사용 대기 감소 + 상태 이상 진행. 행동 불가면 true */
function startAct(u){
 u.defending=false;for(const k in u.cd)if(u.cd[k]>0)u.cd[k]--;
 let skip=false;withB(u,4,0,2,()=>{skip=tick(u)});
 if(u.hp>0&&u.st.slow&&D.turn%2)skip=true;
 return skip||u.hp<=0;
}
/** BFS로 목표 쪽 첫 걸음 (막힌 칸·유닛은 피함) */
function stepToward(u,tx,ty,lim=400){
 const k=(x,y)=>x+','+y,st=k(u.x,u.y),prev=new Map([[st,null]]),q=[[u.x,u.y]];let found=null,n=0;
 while(q.length&&n++<lim){const [x,y]=q.shift();if(Math.abs(x-tx)+Math.abs(y-ty)<=1&&!(x===u.x&&y===u.y)){found=[x,y];break}
  for(const [dx,dy] of D4){const X=x+dx,Y=y+dy,kk=k(X,Y);if(prev.has(kk)||!dWalk(X,Y))continue;const o=occAt(X,Y);if(o&&!(X===tx&&Y===ty)&&man(o,u)<=2)continue;prev.set(kk,k(x,y));q.push([X,Y])}}
 if(!found)return null;let c=k(...found);while(prev.get(c)!==st&&prev.get(c)!=null)c=prev.get(c);const [x,y]=c.split(',').map(Number);
 return occAt(x,y)?null:[x,y];
}
function stepUnit(u,x,y){u.face=D4.findIndex(o=>o[0]===x-u.x&&o[1]===y-u.y);u.ax=u.x;u.ay=u.y;u.at=performance.now();u.x=x;u.y=y}
/** 적 AI: 발견 → 추적 → 공격. 도발 중인 아군을 우선 노린다. 수호자는 계단 근처를 지킨다. */
function eAI(u){
 const P=onMap('a');if(!P.length)return;let t=null,bd=99;for(const p of P){const d=cheb(u,p);if(d<bd){bd=d;t=p}}
 const tt=P.find(p=>p.st.taunt&&cheb(u,p)<=4);if(tt)t=tt;
 if(!u.aware&&bd<=(u.boss?5:6)&&D.seen.has(u.x+','+u.y)){u.aware=true;dlog(`${u.name}이(가) 이쪽을 알아챘어요!`)}
 if(!u.aware){if(!u.still&&Math.random()<.3){const [dx,dy]=pick(D4);if(dWalk(u.x+dx,u.y+dy)&&!occAt(u.x+dx,u.y+dy))stepUnit(u,u.x+dx,u.y+dy)}return}
 if(man(u,t)===1){faceTo(u,t);lunge(u,u.face);const d=EN[u.type];
  if(d.boss&&D.turn%3===0){withB(u,1,0,2,()=>{log(`${u.name}: 대지 강타!`);foes(u).forEach(x=>hit(u,x,.8))});dflash([[u.x-1,u.y],[u.x+1,u.y],[u.x,u.y-1],[u.x,u.y+1],[u.x-1,u.y-1],[u.x+1,u.y+1],[u.x-1,u.y+1],[u.x+1,u.y-1]],'#ff5a3a')}
  else if(d.aoe&&Math.random()<d.aoe){withB(u,2,0,2,()=>{log(`${u.name}: 저주의 파동`);foes(u).forEach(x=>hit(u,x,.55))});const tl=[];for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)tl.push([u.x+a,u.y+b]);dflash(tl,'#c060ff')}
  else withB(u,1,0,2,()=>{log(`${u.name} → ${t.name} 공격`);hit(u,t,1)});return}
 if(u.still&&Math.abs(u.x-u.home[0])+Math.abs(u.y-u.home[1])>=4)return;
 const s=stepToward(u,t.x,t.y);if(s)stepUnit(u,...s);
}
/** 동료 AI: 회복 → 강화 → 붙은 적 공격(스킬 섞어) → 원거리 → 리더 근처 적 추격 → 리더 따라가기 */
function aAI(u){
 const L=D.lead,ready=u.skills.filter(k=>!(u.cd[k]>0)),E=onMap('e'),nearE=E.filter(e=>cheb(u,e)<=3);
 const mates3=onMap('a').filter(x=>cheb(u,x)<=3),hurtA=mates3.some(x=>x.hp/x.maxhp<.6);
 for(const k of ready){const s=SK[k];if(s.k==='heal'&&(hurtA||(k==='revive'&&revivable().length))){const p=plan(u,k);if(!p.err){doSkill(u,k,p);return}}}
 if(nearE.length)for(const k of ready){const s=SK[k];if(s.k==='buff'&&!(k==='encore'&&mates3.length<2)){const p=plan(u,k);if(!p.err){doSkill(u,k,p);return}}}
 const adj=E.filter(e=>man(u,e)===1).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0];
 if(adj){faceTo(u,adj);for(const k of ready.filter(k=>SK[k].k==='atk').sort((a,b)=>SK[b].cd-SK[a].cd)){const p=plan(u,k);if(!p.err){doSkill(u,k,p);return}}basicHit(u,adj);return}
 for(const e of nearE.concat(E.filter(e=>aligned4(u,e)))){if(!aligned4(u,e))continue;const old=u.face;faceTo(u,e);for(const k of ready.filter(k=>SK[k].k==='atk')){const p=plan(u,k);if(!p.err&&(SKRANGED.has(k)||SK[k].tg==='ae')){doSkill(u,k,p);return}}u.face=old}
 for(const k of ready.filter(k=>SK[k].tg==='ae'&&SK[k].k==='atk')){const p=plan(u,k);if(!p.err&&Math.random()<.5){doSkill(u,k,p);return}}
 const chase=E.filter(e=>e.aware&&cheb(e,L)<=3&&cheb(u,L)<=4).sort((a,b)=>cheb(u,a)-cheb(u,b))[0];
 if(chase){const s=stepToward(u,chase.x,chase.y);if(s){stepUnit(u,...s);return}}
 if(man(u,L)>1){const s=stepToward(u,L.x,L.y);if(s)stepUnit(u,...s)}
}
/** 쓰러진 유닛 정리: 적 → 보상, 아군 → 25% 확률로 영영 떠남 */
function reap(){
 for(const u of D.units){if(!u.on||u.hp>0)continue;u.on=false;
  if(u.side==='e'){const d=EN[u.type],m=fmul(D.floor),xp=Math.round(d.xp*m*1.5),gold=Math.round(R(d.gd[0],d.gd[1])*m);D.runGold+=gold;
   let txt=`${u.name} 처치! 골드 +${gold}`;const ml=matLv(D.floor);
   if(u.boss){for(const k of ['metal','hide','ess']){const kk=mkey(k,Math.min(10,ml+1));D.runMats[kk]=(D.runMats[kk]||0)+2}D.runOre+=3;D.bossDead=true;S.ckpt=Math.max(S.ckpt,D.floor+1);D.runMark++;txt+=' · 수호자의 증표 +1';toast('수호자를 쓰러뜨렸어요! 계단이 열렸어요')}
   else if(Math.random()<.55){const kk=mkey(ENMAT[u.type],ml);D.runMats[kk]=(D.runMats[kk]||0)+1;txt+=` · ${matName(kk)}`}
   if(Math.random()<.12){D.runOre++;txt+=' · 광석'}
   dlog(txt,'gold');
   for(const a of onMap('a')){const r=a.m;r.xp+=xp;let up=false;while(r.lv<40&&r.xp>=xpNeed(r.lv)){r.xp-=xpNeed(r.lv);r.lv++;up=true}if(r.lv>=40)r.xp=0;
    if(up){const s=stats(r);Object.assign(a,{maxhp:s.hp,hp:s.hp,atk:s.atk,def:s.def,spd:s.spd,crit:s.crit,lv:r.lv,skills:skillsOf(r)});dlog(`${r.name} 레벨 업! Lv.${r.lv}`,'gold');dpop(a.id,'LEVEL UP','crit')}}}
  else{u.m.hp=0;if(Math.random()<DEATH){dlog(`${u.name}이(가) 끝내 숨을 거뒀어요… 장비는 길드 창고로 돌아왔어요.`,'red');killMerc(u.m);toast(`${u.name}이(가) 세상을 떠났어요`)}else dlog(`${u.name}이(가) 쓰러졌어요. 마을로 옮겨져 치료가 필요해요.`,'bad');
   if(u===D.lead){const n=onMap('a')[0];if(n){D.lead=n;syncLead(false);dlog(`${n.name}이(가) 앞장서요.`)}}}}
 D.units=D.units.filter(u=>u.on||u.side==='a');
}
function dSync(){if(!D||!D.party)return;for(const u of D.party)if(S.roster.includes(u.m))u.m.hp=Math.max(0,u.hp)}
/** 한 턴: 리더 행동이 끝난 뒤 동료 → 적 (속도 순) */
function worldTurn(){
 D.turn++;reap();
 const order=D.units.filter(u=>u.on&&u.hp>0&&u!==D.lead).sort((a,b)=>b.spd-a.spd);
 for(const u of order){if(!u.on||u.hp<=0||!onMap('a').length)continue;if(startAct(u)){reap();continue}u.side==='a'?aAI(u):eAI(u);reap()}
 if(!onMap('a').length){dSync();return wipe()}
 dSync();
 const L=D.lead;
 if(D.turn%40===0&&onMap('e').length<14){for(let i=0;i<40;i++){const x=R(2,D.W-3),y=R(2,D.H-3);if(!dWalk(x,y)||occAt(x,y)||Math.abs(x-L.x)+Math.abs(y-L.y)<10)continue;for(const t of group(D.floor)){const p=freeNear(x,y,2);if(p)D.units.push(mkFoe(t,...p,false))}dlog('어디선가 몬스터 무리가 나타난 것 같아요…');break}}
 hud();
}
/** 리더 행동 공통: 상태 이상 처리 후 행동 → 턴 진행 */
function pAct(fn){
 if(!D||!D.lead||D.busy||SCREEN!=='dungeon'||!$('#modal').hidden)return;
 const L=D.lead;
 if(startAct(L)){reap();if(D&&D.lead===L&&L.hp>0)dlog(L.st.freeze?`${L.name}은(는) 얼어붙어 움직이지 못해요`:`${L.name}은(는) 몸이 무거워 한 턴 쉬어요`);if(D)worldTurn();return}
 if(fn()===false){draw();return}
 if(D)worldTurn();
}
function move(dx,dy){
 if(!D||!D.lead||D.busy)return;const L=D.lead,f=D4.findIndex(o=>o[0]===dx&&o[1]===dy);L.face=f;
 const nx=L.x+dx,ny=L.y+dy;if(!dWalk(nx,ny)){draw();return}
 const o=occAt(nx,ny);if(o&&o.side==='e')return pAct(()=>{basicHit(L,o)}); // 적에게 부딪히면 공격
 pAct(()=>{
  if(o&&o.side==='a'){o.ax=o.x;o.ay=o.y;o.at=performance.now();o.x=L.x;o.y=L.y;o.face=(f+2)%4} // 동료와 자리 바꾸기
  stepUnit(L,nx,ny);L.face=f;syncLead(true);
  const ci=D.ch.findIndex(c=>c.x===nx&&c.y===ny);
  if(ci>=0){const g=Math.round(R(15,30)*fmul(D.floor));D.runGold+=g;D.ch.splice(ci,1);let t=`보물상자: 골드 +${g}`;if(Math.random()<.35){D.runOre++;t+=', 광석 +1'}dlog(t,'gold')}
  if(nx===D.sx&&ny===D.sy){if(D.bossFloor&&!D.bossDead){dlog('수호자가 아직 버티고 있어요!','bad');return}
   dSync();D.floor++;D.party.forEach(u=>u.cd={});genFloor();dlog(`계단을 내려가 지하 ${D.floor}층에 도착했어요`,'gold');toast(`지하 ${D.floor}층`);hud();return false}
 });
}
function pAttack(){pAct(()=>{const L=D.lead,t=frontFoe(L);if(t)basicHit(L,t);else{lunge(L,L.face);dlog(`${L.name}의 공격! 하지만 아무도 없었어요.`)}})}
function pWait(){pAct(()=>{dlog(`${D.lead.name}은(는) 제자리에서 기다렸어요.`)})}
function pSkill(i){const L=D&&D.lead;if(!L)return;const k=L.skills[i];if(!k)return;const p=plan(L,k);if(p.err){dlog(p.err+' (턴 소비 없음)','bad');hud();return}pAct(()=>doSkill(L,k,p))}
function pSwitch(){if(!D||D.busy)return;const P=onMap('a');if(P.length<2)return dlog('교체할 수 있는 동료가 없어요.','bad'),hud();D.lead=P[(P.indexOf(D.lead)+1)%P.length];syncLead(false);dlog(`${D.lead.name}이(가) 앞장서요.`);hud();draw()}
function pEat(v){if(!D||S.food[v]<=0)return;pAct(()=>{S.food[v]--;const pc=v==='p'?.2:.35;for(const u of onMap('a'))withB(u,0,0,2,()=>heal(u,u.maxhp*pc));dlog(v==='p'?'감자를 나눠 먹었어요':'고구마를 나눠 먹었어요','ok');rTop()})}
/** 맵 위 유닛 그리기 (숲·동굴 공통) */
function drawUnit(x,u,T){
 const now=performance.now();let [vx,vy]=vpos(u);if(u.lt&&now-u.lt<160){const k=(now-u.lt)/160,m=k<.5?k*2:(1-k)*2,[dx,dy]=D4[u.ld];vx+=dx*.3*m;vy+=dy*.3*m}
 const cx=vx*T+16,by=vy*T+T;x.imageSmoothingEnabled=false;
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(cx,by-3,u.boss?14:9,3,0,0,7);x.fill();
 if(u===D.lead){x.strokeStyle='#ffd86a';x.lineWidth=1.5;x.beginPath();x.ellipse(cx,by-3,12,4.5,0,0,7);x.stroke()}else if(u.side==='a'){x.strokeStyle='#7dea8a';x.lineWidth=1;x.beginPath();x.ellipse(cx,by-3,11,4,0,0,7);x.stroke()}
 if(u.side==='a'){const im=mercSpr(u.m).im,bob=u===D.lead&&pMoving()?Math.round(Math.sin(ease((now-D.pat)/STEP)*Math.PI)*2):0;if(im.complete)x.drawImage(im,vx*T+2,vy*T+2-bob,28,28)}
 else{const d=EN[u.type];if(d.img){const im=FIMG(d.img);if(im.complete&&im.naturalWidth){const w=u.boss?46:28,h=w*im.naturalHeight/im.naturalWidth;x.imageSmoothingEnabled=true;x.drawImage(im,cx-w/2,by-h,w,h)}}else{const im=enSpr(u.type).im;if(im.complete)x.drawImage(im,vx*T+(u.boss?-4:2),vy*T+(u.boss?-8:2),u.boss?40:28,u.boss?40:28)}}
 if(u.hp<u.maxhp){const w=24,k=u.hp/u.maxhp;x.fillStyle='#000b';x.fillRect(cx-w/2,vy*T-(u.boss?12:2),w,4);x.fillStyle=u.side==='a'?(k>.5?'#6be37a':k>.25?'#ffc24a':'#ff6a5a'):'#ff6a5a';x.fillRect(cx-w/2,vy*T-(u.boss?12:2),w*k,4)}
 const sts=Object.keys(u.st).filter(k=>STN[k]);if(sts.length){x.fillStyle={poison:'#b06ad8',burn:'#ff8a3a',freeze:'#8ad8ff',slow:'#8a9ad8'}[sts[0]]||'#ffd86a';x.beginPath();x.arc(cx+10,vy*T+6,3,0,7);x.fill()}
 if(u.side==='e'&&u.aware&&!u.boss&&now%1000<500){}
}
function drawFx(x,T){
 const now=performance.now();
 D.fl=(D.fl||[]).filter(f=>now-f.at<260);for(const f of D.fl){x.globalAlpha=.55*(1-(now-f.at)/260);x.fillStyle=f.col;x.fillRect(f.x*T+2,f.y*T+2,T-4,T-4)}x.globalAlpha=1;
 D.pops=(D.pops||[]).filter(p=>now-p.at<900);for(const p of D.pops){const k=(now-p.at)/900;x.globalAlpha=1-k*k;x.font='bold 13px sans-serif';x.textAlign='center';x.lineWidth=3;x.strokeStyle='#000a';const col={crit:'#ffd23a',heal:'#7dea8a'}[p.c]||'#ff7a68';x.strokeText(p.t,p.x*T+16,p.y*T-2-k*16);x.fillStyle=col;x.fillText(p.t,p.x*T+16,p.y*T-2-k*16)}x.globalAlpha=1;x.textAlign='left';
}
