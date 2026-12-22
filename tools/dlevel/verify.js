const load=require('./load.js'),PF=require('./party.js');
const ORD=[['clinic',12],['cafe',15],['book',20],['castle',25],['mir',28],['fox',33],['ice',40],['mushw',50],['school',55]];
load().then(w=>{const E=s=>w.__ev(s);E('window.__pf='+PF);E("for(let i=0;i<3;i++){const m=mk('war',10);S.roster.push(m);S.party.push(m.id)}");
const rows=[];for(const [k,L] of ORD){const F=E(`DTH.${k}.F`),mid=E(`DTH.${k}.mid||0`),f1=k==='mushw'?2:1;
 const mob=f=>JSON.parse(E(`(()=>{D={floor:${f},mart:true,th:'${k}',runMats:{}};const pl=DTH.${k}.P()[${f}]||[];const a=pl.map(t=>mkFoe0(t,0,0));D=null;return JSON.stringify([0,1,2].map(i=>a.reduce((x,y)=>x+[y.maxhp,y.atk,y.def][i],0)/a.length))})()`));
 const bos=(f,t)=>JSON.parse(E(`(()=>{D={floor:${f},mart:true,th:'${k}',runMats:{}};const e=mkFoe0('${t}',0,0,1);D=null;return JSON.stringify([e.maxhp,e.atk,e.def])})()`));
 const a=mob(f1),z=mob(F),b=bos(F,E(`DTH.${k}.boss`)),m=mid?bos(mid,E(`DTH.${k}.midBoss`)):null;
 for(const G of ['low','mid','high']){const P=E(`__pf(${L},'${G}')`),Ad=(P[1].atk+P[2].atk)/2,Ap=P.reduce((x,y)=>x+y.atk,0)/4,bl=[P[1],P[2],P[3]];
  const pct=(atk)=>(bl.reduce((x,y)=>x+Math.max(1,atk-.6*y.def)/y.hp,0)/3*100).toFixed(1),tk=atk=>(Math.max(1,atk-.6*P[0].def)/P[0].hp*100).toFixed(1);
  const hits=(o,ad)=>(o[0]/Math.max(1,ad-.6*o[2])).toFixed(1);
  rows.push([k,L,G,`1층 ${a.map(Math.round).join('/')} ${hits(a,Ad)}대 후열${pct(a[1])}%`,`끝층 ${z.map(Math.round).join('/')} ${hits(z,Ad)}대 후열${pct(z[1])}%`,`보스 ${b.join('/')} ${hits(b,Ap)}대 후열${pct(b[1])}% 탱${tk(b[1])}%`,m?`중보 ${m.join('/')} ${hits(m,Ap)}대 ${pct(m[1])}%`:''].join(' | '))}}
console.log(rows.join('\n'));process.exit(0)});
