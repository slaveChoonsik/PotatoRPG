// in-game helpers, injected via __ev
module.exports=`
window.__party=function(L,G,UL){const T={low:{r:0,st:2,en:0,fw:0},mid:{r:1,st:3,en:3,fw:2},high:{r:2,st:4,en:6,fw:4}}[G];
 S.forge={w:T.fw,a:T.fw};S.items=S.items.filter(i=>!i._sim);S.roster=S.roster.filter(m=>!m._sim);
 const A=Math.max(1,Math.min(10,Math.floor((L-1)/4)+1));
 const mk=(id,base,job,arm,wrc)=>{const m={id,name:({war:'기사',mag:'마법사',arc:'궁수',hea:'성직자'})[base],base,job,lv:L,gr:'R',eq:{},qk:[],xp:0,hp:1,_sim:1,ulv:UL==='max'?Math.min(5,1+Math.floor(L/2)):(+UL||1)};
  const put=it=>{it._sim=1;S.items.push(it);m.eq[it.slot]=it.id};
  const w=mkWpn(RECIPE.find(r=>r.id===wrc),T.st);w.en=T.en;put(w);
  for(const rid of [arm,'helm','glove','boots','cape','neck','ring']){const rc=RECIPE.find(r=>r.id===rid);let it;for(let k=0;k<20;k++){it=rollItem(rc,A,T.r);if(it.rar===T.r&&it.lv===A)break}it.lv=A;put(it)}
  m.hp=stats(m).hp;return m};
 const P=[mk(9001,'war','knight','heavy','w_shield'),mk(9002,'mag','fire','robe','w_staff'),mk(9003,'arc','archer','light','w_bow'),mk(9004,'hea','priest','robe','w_wand')];
 const PN=+(window.__PN||4);P.length=PN;S.roster.push(...P);S.party=P.map(m=>m.id);return P.map(m=>{const s=stats(m);return [m.name,s.hp,s.atk,s.def]})};
window.__go=function(th,fl){if(D){D=null}closeModal();partyM().forEach(m=>{m.hp=stats(m).hp});S.phase='afternoon';D={floor:fl,mart:th!=='cave',runGold:0,runOre:0,runMark:0,runMats:{}};if(th!=='mart'&&th!=='cave')D.th=th;if(th==='cafe')D.cafe=true;genFloor();SCREEN='dungeon';render();
 const b=D.units.find(u=>u.side==='e'&&u.boss&&u.on&&u.hp>0);if(!b)return 'noboss';for(const u of D.units)if(u.side==='e'&&!u.boss&&!u.bobj&&!u.deliv&&!(EN[u.type]&&EN[u.type].boss)&&!(typeof LMAIN!=='undefined'&&LMAIN[u.type]))u.on=false;const B=b.big||1,A=D.units.filter(u=>u.side==='a'&&u.on);for(const a of A){a.on=false}for(const a of A){const q=freeNear(b.x+Math.floor(B/2),b.y+B+2,5);a.on=true;if(q){a.x=q[0];a.y=q[1];a.ax=null}a.hp=a.maxhp}b.aware=true;syncLead(false);render();
 S.pots=Object.assign(S.pots||{},{heal:+(window.__POTH||0),rage:0,revive:+(window.__POTR||0)});return D.units.filter(u=>u.side==='e'&&u.on&&u.hp>0).map(u=>[u.type,u.name,u.maxhp,u.atk,u.def])};
window.__bot=function(cap){const R={turns:0,minHp:1,low:{},dead:{},warns:{},pats:[],acts:[],logs:[],done:null,err:[],bossHp:[],ults:0};window.__R=R;let lastW=null,lastAct=null;
 if(!window.__dlw){window.__dlw=1;{const _h=hit;hit=function(u,t,m,o){const h0=t&&t.hp;const r=_h.apply(this,arguments);try{if(t&&t.side==='a'&&window.__R&&h0>t.hp)window.__R.logs.push('  ['+window.__R.turns+'] '+(u&&u.name)+'('+(u&&u.type)+') -> '+t.name+' -'+Math.round(h0-t.hp)+' ('+Math.max(0,Math.round(t.hp))+'/'+t.maxhp+')')}catch(e){}return r}}const _dl=dlog;dlog=function(t){try{window.__R&&window.__R.logs.push(String(t))}catch(e){}return _dl.apply(this,arguments)}}
 const iv=setInterval(()=>{try{
  if(!D){R.done=R.done||(R.logs.slice(-40).some(t=>/처치!/.test(t)&&(R.bn||[]).some(n=>t.indexOf(n)>=0))?'처치':'전멸');clearInterval(iv);return}
  const A=D.units.filter(u=>u.side==='a'&&u.m);for(const u of A){const p=Math.max(0,u.hp)/u.maxhp;if(u.on&&p<R.minHp)R.minHp=p;R.low[u.name]=Math.min(R.low[u.name]??1,p);if(u.hp<=0)R.dead[u.name]=1}
  const B=D.units.filter(u=>u.side==='e'&&(u.boss||EN[u.type]&&EN[u.type].boss));
  if(D.warn){const id=D.warn.k+'@'+R.turns;const key=D.warn.k+(D.warn.n?':'+D.warn.n:'');if(lastW!==D.warn){lastW=D.warn;R.warns[key]=(R.warns[key]||0)+1}}else lastW=null;
  for(const b of B){const a=b.act||b.phase;if(a!==undefined&&a!==lastAct){lastAct=a;R.acts.push([R.turns,b.type,'act/ph',a,Math.round(b.hp/b.maxhp*100)])}}
  const alive=B.filter(b=>b.on&&b.hp>0);
  if(D.bossDead||(B.length&&!alive.length&&R.turns>0)){R.done='처치';clearInterval(iv);return}
  if(!onMap('a').some(a=>a.hp>0)){R.done='전멸';clearInterval(iv);return}
  if(D&&!R.seen){R.seen=1;R.bn=D.units.filter(u=>u.side==='e'&&u.on&&(u.boss||EN[u.type]&&EN[u.type].boss)).map(u=>u.name);R.foes0=D.units.filter(u=>u.side==='e'&&u.on).map(u=>u.type)}
  if(R.turns>=cap){R.diag={lead:D.lead&&D.lead.name,lhp:D.lead&&D.lead.hp,lon:D.lead&&D.lead.on,busy:D.busy,lock:D.dlgLock,dlg:!!document.getElementById('dlg'),modal:$('#modal').hidden,scr:SCREEN,tq:D.tq&&D.tq.map(u=>u.name),alive:onMap('a').map(u=>[u.name,u.hp,u.skipT,u.gauge,u.st&&Object.keys(u.st)]),warn:D.warn&&D.warn.k};R.done='턴초과';R.bossHp=alive.map(b=>[b.type,Math.round(b.hp/b.maxhp*100)]);clearInterval(iv);return}
  const dg=document.getElementById('dlg');if(dg){dg.dispatchEvent(new MouseEvent('click',{bubbles:true}));dg.dispatchEvent(new MouseEvent('pointerdown',{bubbles:true}));return}
  if(!$('#modal').hidden){R.modal=($('#modal').textContent||'').slice(0,120);return}
  if(D.busy||D.dlgLock)return;
  const W=D.warn,tbW=W&&(W.tb||(typeof bStop==='function'&&bStop(W)==='taunt'));
  {const A2=onMap('a');const dead=D.units.filter(u=>u.side==='a'&&u.m&&u.hp<=0);if(dead.length&&S.pots.revive>0&&R.potT!==R.turns){R.potT=R.turns;const n0=S.pots.revive;pPot('revive');if(S.pots.revive<n0){R.pots=(R.pots||0)+1;R.turns++;return}}
   if(A2.some(u=>u.hp>0&&u.hp/u.maxhp<.35)&&S.pots.heal>0&&R.potH!==R.turns){R.potH=R.turns;const n0=S.pots.heal;pPot('heal');if(S.pots.heal<n0){R.pots=(R.pots||0)+1;R.turns++;return}}}
  const okUlt=u=>{const k=u.skills[0];if(!k)return false;const tk=typeof tankU==='function'?tankU(u):(u.m&&['knight','paladin'].includes(u.m.job));if(tk&&SK[k].k!=='atk')return tbW||!(typeof lMainU==='function'&&lMainU());return skUsefulA(u,k)};
  for(const u of onMap('a'))if(u.hp>0&&(u.gauge||0)>=100&&u!==D.lead&&!u.skipT&&!u.st.freeze&&!u.st.sleep){const k=u.skills[0];if(k&&okUlt(u)&&!planAuto(u,k).p.err){R.ults++;ultUse(u.id);return}}
  const L=D.lead;if(L&&L.hp<=0){R.turns++;pAct(()=>{});return}if(L&&(L.gauge||0)>=100){const k=L.skills[0];if(k&&okUlt(L)&&!plan(L,k).err){R.ults++;ultUse(L.id);R.turns++;return}}
  R.turns++;pAct(()=>{aAI(D.lead)});
 }catch(e){R.err.push(String(e&&e.stack||e).slice(0,300));if(R.err.length>20){R.done='오류';clearInterval(iv)}}},15);return 1};
`;
