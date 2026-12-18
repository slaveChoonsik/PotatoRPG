/* 게임의 전투력 식(stats → mPow)과 서버 식(006 의 rank_merc_power)이 같은지 확인해요.
   장비 순서에 따라 소수 끝자리가 달라져 드물게 1~3점 차이가 나는 건 정상이에요(세이브 JSON은 장비 칸 순서를 보존하지 않음).
   필요: 로컬 Postgres 에 001·003·004·006·007 이 들어간 DB (계산 함수 rank_consts·rank_merc_power 만 있어도 돼요), psql.
   사용: node tools/ranktest.js "psql -h 호스트 -p 포트 -U 사용자 -d DB"  [개수=3000] */
const fs=require('fs'),path=require('path'),os=require('os'),{execSync}=require('child_process');
const root=path.resolve(__dirname,'..'),PSQL=process.argv[2],N=+(process.argv[3]||3000);
if(!PSQL)throw Error('psql 명령을 넘겨 주세요');
const rd=f=>fs.readFileSync(path.join(root,'src/js',f),'utf8');
const core=rd('01-core.js'),tr=rd('02-merc-traits.js'),vil=rd('03-village.js'),pers=rd('02-merc-traits.js');
const sl=(s,a,b)=>{const i=s.indexOf(a);if(i<0)throw Error('못 찾음: '+a);return s.slice(i,s.indexOf(b,i))};
const S={fac:{forge:4},items:[],forge:{w:0,a:0},party:[],petOn:null,buff:null,uid:1};
const G=new Function('S',[sl(core,'const R=(a,b)','\n'),sl(core,'const pick=','\n'),sl(core,'const CL={','const skillsOf='),sl(core,'const QK={','const UQQK'),
 sl(core,'const GRADE=','\n'),sl(core,'const hasQ=','\n'),sl(vil,'const GSTAR=','\n'),sl(tr,'const MAX_LV=','\n'),sl(tr,'const PERS=','const rollPers'),
 sl(tr,'const OPT=','const optTxt'),sl(tr,'const TIER=','const itemById'),sl(tr,'const OUTN=','\n'),sl(tr,'const ofiRoll=','\n'),sl(tr,'const ASL=','\n'),
 'const itemById=id=>S.items.find(i=>i.id===id);const eqOf=m=>Object.values(m.eq||{}).map(itemById).filter(Boolean);const condOf=m=>"ok";',
 sl(tr,'function stats(m)','const xpNeed'),'const mPow=m=>{const s=stats(m);return Math.round(s.hp/2+s.atk*3+s.def*2+s.spd*2)};',
 'return{CL,JOBS,GTYPE,GRADE,GSTAR,MAX_LV,PERS,QK,OPT,RAR,RECIPE,rollItem,mkWpn,wpnFix,mPow,pick}'].join('\n'))(S);
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.random()*a.length|0];
function mkItem(slot){const rc=pk(G.RECIPE.filter(r=>r.slot===slot));S.fac.forge=ri(1,4);
 /* 무기: 별 ★2~★4(가끔 ★1·★5) · 강화 0~10, 게임처럼 wpnFix로 공격력 확정 */
 if(rc.wt!=null){const it=G.mkWpn(rc,ri(2,4));const t=Math.random();if(t<.1){it.wst=pk([1,5]);it.opt=[]}it.en=Math.random()<.6?ri(0,10):0;return G.wpnFix(it)}
 const it=G.rollItem(rc,ri(1,10));if(Math.random()<.15)it.rar=Math.max(it.rar,ri(2,4));
 it.en=Math.random()<.5?ri(0,10):0;return it}
function mkMerc(id){const base=pk(Object.keys(G.CL)),jobs=Object.keys(G.JOBS).filter(j=>G.JOBS[j].base===base),gr=Math.random()<.1?undefined:pk(Object.keys(G.GRADE));
 const uq=Math.random()<.5?(Math.random()<.15?'lazy':pk(['kail','rina','doya','mudi','x'])):undefined;
 const m={id,base,job:pk(jobs),lv:ri(1,G.MAX_LV),gt:pk(Object.keys(G.GTYPE)),eq:{},qk:[]};if(gr)m.gr=gr;if(uq)m.uq=uq;
 const mx=Math.min(5,G.GSTAR[gr||'L']||3);if(Math.random()<.5)m.tr=ri(0,mx);if(Math.random()<.5)m.elix=ri(0,5);
 const qs=Object.keys(G.QK).concat('focus');for(let i=ri(0,2);i>0;i--){const q=pk(qs);if(!m.qk.includes(q))m.qk.push(q)}
 if(Math.random()<.5)m.tb={hp:ri(0,15),atk:ri(0,15),def:ri(0,15)};if(Math.random()<.8)m.ps=pk(Object.keys(G.PERS));
 for(const s of ['w','h','a','g','b','k','n','c'])if(Math.random()<.7){const it=mkItem(s);it.id=++uid;S.items.push(it);m.eq[s]=it.id}
 return m}
let uid=1000;const rows=[];
for(let i=0;i<N;i++){S.items=[];S.forge={w:ri(0,10),a:ri(0,10)};const m=mkMerc(i+1),want=G.mPow(Object.assign({},m,{hp:1,fat:0,inj:0,rest:null}));
 const its={};for(const it of S.items)its[it.id]=it;rows.push([i+1,m,its,S.forge,want])}
const f=path.join(os.tmpdir(),'ranktest.sql');
const lit=o=>"'"+JSON.stringify(o).replace(/'/g,"''")+"'::jsonb";
fs.writeFileSync(f,'drop table if exists rt;create temp table rt(id int,m jsonb,its jsonb,forge jsonb,want int);\n'
 +rows.map(r=>`insert into rt values(${r[0]},${lit(r[1])},${lit(r[2])},${lit(r[3])},${r[4]});`).join('\n')
 +"\nselect count(*)||' 개 중 같음 '||count(*) filter(where got=want)||', 1~3점 차이 '||count(*) filter(where abs(got-want) between 1 and 3)||', 4점 이상 차이 '||count(*) filter(where abs(got-want)>3) from (select want,public.rank_merc_power(m,its,forge) got from rt) q;"
 +"\nselect id,want,public.rank_merc_power(m,its,forge) got from rt where abs(public.rank_merc_power(m,its,forge)-want)>3 limit 5;");
console.log(execSync(`${PSQL} -X -q -At -f ${f}`).toString());
