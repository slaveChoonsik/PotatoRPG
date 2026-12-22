process.on("uncaughtException",e=>{});
const load=require('./load.js'),BOT=require('./bot.js');
const [th,fl,L,G,N,CAP]=[process.argv[2],+process.argv[3],+process.argv[4],process.argv[5],+(process.argv[6]||1),+(process.argv[7]||250)];
(async()=>{const out=[];for(let i=0;i<N;i++){const w=await load(+(process.env.K||25));const E=s=>w.__ev(s);
 E("S.ep0=Object.assign(S.ep0||{},{done:1,st:'END',watch:1,contract:1});tut=function(){};window.EP0AUTO=1");E(BOT);E("window.__PN="+(process.env.PN||4)+";window.__POTH="+(process.env.POTH||0)+";window.__POTR="+(process.env.POTR||0));
 const P=E(`JSON.stringify(__party(${L},'${G}','${process.env.UL||'max'}'))`);if(process.env.OV)E(process.env.OV);const F=E(`JSON.stringify(__go('${th}',${fl}))`);E(`__bot(${CAP})`);
 const t0=Date.now();let R;while(true){await new Promise(r=>setTimeout(r,500));R=JSON.parse(E("JSON.stringify(window.__R)"));if(R.done||Date.now()-t0>600000)break}
 const errs=w.__errs.filter(e=>!/Could not load|fonts|getComputedStyle|Not implemented/.test(e)).slice(0,5);
 out.push({th,fl,L,G,party:i?undefined:JSON.parse(P),foes:i?undefined:JSON.parse(F),done:R.done,turns:R.turns,minHp:Math.round(R.minHp*100),low:Object.fromEntries(Object.entries(R.low).map(([k,v])=>[k,Math.round(v*100)])),dead:Object.keys(R.dead),ults:R.ults,pots:R.pots||0,warns:R.warns,acts:R.acts.slice(0,12),bossHp:R.bossHp,diag:R.diag,err:R.err.slice(0,3),jserr:errs,sec:Math.round((Date.now()-t0)/1000),tail:R.logs.slice(-6)});
 if(process.env.DUMP)require('fs').writeFileSync(process.env.DUMP+'-'+i+'.log',R.logs.join('\n'));w.close()}
 console.log(JSON.stringify(out,null,0));process.exit(0)})();
