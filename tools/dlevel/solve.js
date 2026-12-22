const load=require('./load.js'),PF=require('./party.js');
// [key, level, gear, hits1, pct1, bossHits, bossPct, midHits, midPct]
const CFG=[['clinic',12,'low',2.5,.05,35,.13],['cafe',15,'low',2.6,.055,55,.14],['book',20,'mid',2.8,.06,60,.15],
 ['castle',25,'mid',3.0,.065,65,.15,35,.12],['mir',28,'mid',3.0,.065,65,.16],['fox',33,'mid',3.2,.07,70,.16,40,.13],
 ['ice',40,'mid',3.3,.075,70,.17],['mushw',40,'high',3.5,.08,80,.18],['school',40,'high',3.6,.085,80,.18]];
load().then(w=>{const E=s=>w.__ev(s);E('window.__pf='+PF);E("for(let i=0;i<3;i++){const m=mk('war',10);S.roster.push(m);S.party.push(m.id)}");const out={};let MX=[0,0,0,0,0,0];
for(const [k,L,G,h1,p1,bh,bp,mh,mp] of CFG){
 const P=E(`__pf(${L},'${G}')`),dl=[P[1],P[2]],bl=[P[1],P[2],P[3]];
 const Ad=(dl[0].atk+dl[1].atk)/2,Ap=P.reduce((a,x)=>a+x.atk,0)/4,Hb=bl.reduce((a,x)=>a+x.hp,0)/3,Db=bl.reduce((a,x)=>a+x.def,0)/3;
 const F=E(`DTH.${k}.F`),mid=E(`DTH.${k}.mid||0`);
 const s=+(0.35/(Math.min(2.25,1+.25*(F-1))+(F>6?.2*(F-6):0)-1)).toFixed(3);
 // first combat floor
 const f1=k==='mushw'?2:1;
 const cur=JSON.parse(E(`(()=>{const P=DTH.${k}.P(),thM=f=>1+(fmul(f)-1)*${s};const nd=f=>(1+(thM(f)-1)*.5)/fmul(f);const g=f=>{D={floor:f,mart:true,th:'${k}',runMats:{}};const r=fmul(f),n=thM(f)/r;const pl=P[f]||[];const a=pl.map(t=>{const e=mkFoe0(t,0,0);return[e.maxhp*n,e.atk*n,e.def*nd(f)]});return [0,1,2].map(i=>a.reduce((x,y)=>x+y[i],0)/a.length)};
 const o={f1:g(${f1})};D={floor:${F},mart:true,th:'${k}',runMats:{}};{const n=thM(${F})/fmul(${F}),e=mkFoe0(DTH.${k}.boss,0,0,1);o.b=[e.maxhp*n,e.atk*n,e.def*nd(${F})]}
 if(${mid}){D={floor:${mid},mart:true,th:'${k}',runMats:{}};const n=thM(${mid})/fmul(${mid}),e=mkFoe0(DTH.${k}.midBoss,0,0,1);o.m=[e.maxhp*n,e.atk*n,e.def*nd(${mid})]}D=null;return JSON.stringify(o)})()`));
 let dT0,hT0,aT0,bdT0,bhT0,baT0;const dT=.2*Ad,hT=h1*(Ad-.6*dT),aT=p1*Hb+.6*Db;
 const bdT=.25*Ad,bhT=bh*(Ap-.6*bdT),baT=bp*Hb+.6*Db;
 [dT0,hT0,aT0,bdT0,bhT0,baT0]=[dT,hT,aT,bdT,bhT,baT].map((v,i)=>MX[i]=Math.max(MX[i],v));
 const r={s,h:hT0/cur.f1[0],a:aT0/cur.f1[1],d:dT0/cur.f1[2],bh:bhT0/cur.b[0],ba:baT0/cur.b[1],bd:bdT0/cur.b[2]};
 if(mid){r.mh=mh*(Ap-.6*bdT*.85)/cur.m[0];r.ma=(mp*Hb+.6*Db)/cur.m[1];r.md=bdT*.85/cur.m[2]}
 for(const x in r)r[x]=+r[x].toFixed(2);out[k]=r;
 console.error(k,L,G,'Ad',Ad.toFixed(0),'Hb',Hb.toFixed(0),'Db',Db.toFixed(0),'cur f1',cur.f1.map(x=>x.toFixed(0)).join('/'),'boss',cur.b.map(x=>x.toFixed(0)).join('/'),'-> f1 target',[hT0,aT0,dT0].map(x=>x.toFixed(0)).join('/'),'boss',[bhT0,baT0,bdT0].map(x=>x.toFixed(0)).join('/'));}
console.log(JSON.stringify(out));process.exit(0)});
