/* 서버 전투력 계산에 넣을 게임 상수를 게임 코드에서 뽑아요.
   사용: node tools/rankgen.js            → 상수 JSON을 화면에 출력
         node tools/rankgen.js --sql      → supabase/007_weapon_balance.sql 의 rank_consts() 안을 새 값으로 바꿔 씀
   직업·클래스·성장형·등급·장비 공식·최고 레벨을 바꾸면 이걸 다시 돌리고 007을 SQL Editor에서 다시 실행하세요.
   (2026-12-18 무기 밸런스부터 상수는 007에 써요. 006은 처음 만든 그대로 두고, 007이 같은 이름의 함수를 덮어써요) */
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const rd=f=>fs.readFileSync(path.join(root,'src/js',f),'utf8');
const core=rd('01-core.js'),tr=rd('02-merc-traits.js'),vil=rd('03-village.js');
const sl=(s,a,b)=>{const i=s.indexOf(a);if(i<0)throw Error('게임 코드에서 못 찾음: '+a);const j=s.indexOf(b,i);if(j<0)throw Error('끝을 못 찾음: '+a);return s.slice(i,j)};
function load(){
 const code=[sl(core,'const R=(a,b)','\n'),sl(core,'const pick=','\n'),sl(core,'const CL={','const chain='),sl(core,'const GRADE=','\n'),
  sl(vil,'const GSTAR=','\n'),sl(tr,'const MAX_LV=','\n'),sl(tr,'const GTYPE=','const rollPers'),sl(tr,'const OPT=','const optTxt'),
  sl(tr,'const TIER=','const itemById'),sl(tr,'const OUTN=','\n'),sl(tr,'const ofiRoll=','\n'),sl(tr,'const ASL=','\n')].join('\n');
 const S={fac:{forge:4}};
 return new Function('S',code+'\n;return{CL,JOBS,GTYPE,GRADE,GSTAR,MAX_LV,OPT,RAR,RECIPE,rollItem,wpnAtk,wpnFix,WB,WE,WSV}')(S);
}
function build(){
 const G=load(),K=['hp','atk','def','spd'];
 const cl={},jobs={},gt={},grade={};
 for(const [k,c] of Object.entries(G.CL))cl[k]={hp:c.hp,atk:c.atk,def:c.def,spd:c.spd,g:c.g};
 for(const [k,j] of Object.entries(G.JOBS)){const b={};for(const s of K)if(j.b&&j.b[s]!=null)b[s]=j.b[s];jobs[k]={base:j.base,from:j.from,b}}
 for(const [k,g] of Object.entries(G.GTYPE))gt[k]=g.g;
 for(const [k,g] of Object.entries(G.GRADE))grade[k]=g.m;
 /* 장비 칸·스탯·장비Lv(1~10)·희귀도(0~4)별 최대값: 게임의 rollItem을 그대로 돌려서 구해요 */
 const real=Math.random,cap={},am={};let seq=[];
 Math.random=()=>seq.length?seq.shift():.999;
 const qFor=ri=>{let c=0;for(let i=G.RAR.length-1;i>=ri;i--)c+=G.RAR[i].p;return c-1e-9}; // q<cum 이 되는 가장 작은 쪽
 try{
  for(const rc of G.RECIPE){if(rc.wt!=null){am[rc.wt]=rc.am;continue} /* 무기는 레벨이 없어서 아래 wcap으로 따로 */
   for(let lv=1;lv<=10;lv++)for(let ri=0;ri<G.RAR.length;ri++){
    seq=[.5,qFor(ri)+.01*(4-1)];const it=G.rollItem(rc,lv);
    if(it.lv!==lv||it.rar!==ri)throw Error(`rollItem 흉내 실패 ${rc.id} lv${lv} r${ri} → lv${it.lv} r${it.rar}`);
    const s=cap[rc.slot]=cap[rc.slot]||{};for(const k of K){s[k]=s[k]||[];s[k][lv-1]=s[k][lv-1]||[0,0,0,0,0];s[k][lv-1][ri]=Math.max(s[k][lv-1][ri],it[k]||0)}}}
 }finally{Math.random=real}
 /* 무기: 종류(wt)·별(1~5)마다 강화 +0 기준 부가 능력(체력·방어·속도). 공격력은 서버가 wb·we·am으로 직접 계산 */
 const wcap={};for(const rc of G.RECIPE)if(rc.wt!=null){wcap[rc.wt]=[];for(let st=1;st<=5;st++){const it=G.wpnFix({slot:'w',wt:rc.wt,wst:st,id:1});
   if(it.atk!==G.wpnAtk(rc.am,st,0))throw Error('무기 공식 확인 실패 '+rc.id+' ★'+st);wcap[rc.wt].push({hp:it.hp||0,def:it.def||0,spd:it.spd||0})}}
 const wb=[1,2,3,4,5].map(s=>G.WB[s]),we=[1,2,3,4,5].map(s=>G.WE[s]),wsv=[1,2,3,4,5].map(s=>G.WSV[s]);
 const opt={};Math.random=()=>.999999;try{for(const k of K){opt[k]=[];for(let lv=1;lv<=10;lv++)opt[k].push(G.OPT[k].v(lv))}}finally{Math.random=real}
 return{v:2,maxlv:G.MAX_LV,cl,jobs,gt,grade,gstar:G.GSTAR,cap,opt,am,wb,we,wsv,wcap,enmax:10,forgemax:10,elixmax:5,tbmax:15,
  mpow:{hp:.5,atk:3,def:2,spd:2}};
}
const C=build();
if(process.argv.includes('--sql')){
 const f=path.join(root,'supabase/007_weapon_balance.sql');let s=fs.readFileSync(f,'utf8');
 const a='-- @@CONSTS@@ 시작',b='-- @@CONSTS@@ 끝',i=s.indexOf(a),j=s.indexOf(b);if(i<0||j<0)throw Error('007 안의 표시를 못 찾음');
 const body=`${a}\ncreate or replace function public.rank_consts() returns jsonb language sql immutable as $c$ select $j$${JSON.stringify(C)}$j$::jsonb $c$;\n`;
 if(JSON.stringify(C).includes('$j$'))throw Error('상수에 $j$ 가 들어 있음');
 fs.writeFileSync(f,s.slice(0,i)+body+s.slice(j));console.log('007_weapon_balance.sql 상수 갱신 ('+JSON.stringify(C).length+'자)');
}else console.log(JSON.stringify(C));
