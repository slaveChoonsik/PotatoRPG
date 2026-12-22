// Reference party stats at levels/gear tiers. Prints JSON lines.
module.exports=`(L,G)=>{const T={low:{r:0,st:2,en:0,fw:0},mid:{r:1,st:3,en:3,fw:2},high:{r:2,st:4,en:6,fw:4}}[G];
 S.forge={w:T.fw,a:T.fw};S.items=S.items.filter(i=>!i._sim);
 const A=Math.max(1,Math.min(10,Math.floor((L-1)/4)+1));
 const mk=(id,base,job,arm,wrc)=>{const m={id,name:'sim'+id,base,job,lv:L,gr:'R',eq:{},qk:[],xp:0,hp:1};
  const put=it=>{it._sim=1;S.items.push(it);m.eq[it.slot]=it.id};
  const w=mkWpn(RECIPE.find(r=>r.id===wrc),T.st);w.en=T.en;put(w);
  for(const rid of [arm,'helm','glove','boots','cape','neck','ring']){const rc=RECIPE.find(r=>r.id===rid);let it;for(let k=0;k<20;k++){it=rollItem(rc,A,T.r);if(it.rar===T.r&&it.lv===A)break}it.lv=A;put(it)}
  return m};
 const P=[mk(9001,'war','knight','heavy','w_shield'),mk(9002,'mag','fire','robe','w_staff'),mk(9003,'arc','archer','light','w_bow'),mk(9004,'hea','priest','robe','w_wand')];
 const s=P.map(m=>stats(m));S.items=S.items.filter(i=>!i._sim);return s}`;
