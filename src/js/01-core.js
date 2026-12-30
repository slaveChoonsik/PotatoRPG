
{
const $=s=>document.querySelector(s);
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.random()*a.length|0];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- 도트 스프라이트 ---------- */
const HUM=["....kkkk....","...khhhhk...","..khhhhhhk..","..khsssshk..","..ksesseskk.","...kssssk...","..kccccccck.",".kcdccccdcck",".ks.cccc..sk","...kddddk...","...kd..dk...","...kk..kk..."];
const SLIME=["","","","","....kkkk....","..kkggggkk..",".kgglggggggk",".kgekggekggk","kggggggggggk","kggggggggggk",".kkkkkkkkkk.",""];
const BAT=["","","","k..........k","kk..k..k..kk","kbk.kbbk.kbk","kbbkebbekbbk","kbbbbbbbbbbk",".kbbkbbkbbk.","..kk.kk.kk..","",""];
const col=(x,a,b,c)=>{const r=[];for(let y=a;y<=b;y++)r.push([x,y,c]);return r};
const OV={
 sword:[...col(10,1,5,'w'),[9,6,'g'],[10,6,'g'],[11,6,'g']],
 great:[...col(10,0,5,'w'),...col(11,0,5,'w'),[9,6,'g'],[10,6,'g'],[11,6,'g']],
 shield:[[0,6,'g'],[1,6,'g'],[0,7,'g'],[1,7,'w'],[0,8,'g'],[1,8,'g'],[0,9,'g'],[1,9,'g']],
 bow:[[10,2,'w'],...col(11,3,7,'w'),[10,8,'w'],...col(10,3,7,'g')],
 xbow:[[8,6,'w'],[9,6,'w'],[10,6,'w'],[11,6,'w'],[11,5,'g'],[11,7,'g']],
 dagger:[[11,7,'w'],[11,8,'w'],[11,9,'g'],[0,7,'w'],[0,8,'w'],[0,9,'g']],
 staff:[[11,0,'g'],[10,1,'g'],[11,1,'g'],...col(11,2,9,'w')],
 holy:[[10,0,'g'],[9,1,'g'],[10,1,'g'],[11,1,'g'],...col(10,2,9,'w')],
 lute:[[9,7,'w'],[10,7,'w'],[9,8,'w'],[10,8,'w'],[11,6,'g'],[11,5,'g']],
 hat:[[5,0,'c'],[6,0,'c'],[4,1,'c'],[5,1,'c'],[6,1,'c'],[7,1,'c'],...[2,3,4,5,6,7,8,9].map(x=>[x,2,'d'])],
 hood:[[4,0,'d'],[5,0,'d'],[6,0,'d'],[7,0,'d'],...[3,4,5,6,7,8].map(x=>[x,1,'d']),[2,2,'d'],[9,2,'d'],[2,3,'d'],[9,3,'d']]};
const IMG={};
function spr(key,grid,pal,ov=[]){
 if(IMG[key])return IMG[key];
 const c=document.createElement('canvas');c.width=12;c.height=12;const x=c.getContext('2d');
 const g=Array.from({length:12},(_,i)=>(grid[i]||'').padEnd(12,'.').split(''));
 for(const [cx,cy,ch] of ov)if(g[cy])g[cy][cx]=ch;
 g.forEach((r,y)=>r.forEach((ch,X)=>{if(ch!=='.'&&pal[ch]){x.fillStyle=pal[ch];x.fillRect(X,y,1,1)}}));
 const url=c.toDataURL(),im=new Image();im.onload=()=>{if(SCREEN==='dungeon')draw()};im.src=url;
 return IMG[key]={url,im};
}
const BP={k:'#1a1210',s:'#f0c8a0',e:'#1a1210'};
/* ---------- 24px 도트 ---------- */
const H24=["........................","........oooooooo........","......oohhyyyhhhoo......",".....ohhyyhhhhhhhho.....","....ohhhhhhhhhhhhHHo....","....ohhhhhhhhhhhhhHo....","....oHhhhHhhhhHhhhHo....","....oHhsshsssshsshHo....","....oHsswesssswesHHo....","....oHsseessssseeSHo....","....oHspssssssssspHo....",".....oSsssssssssSso.....","......ooSSssssSSoo......"];
const B24={
war:["....oaaacccccccccaaao...","...oaAalccccccccCaAAo...","...osAolcccaaccCCoAso...","...osoolccaAAacCCoos....","....o.olccccccccCo......","......obbbbabbbbbo......","......olcccccCCCCo......","......olccCo.oCCCo......",".......obbo...obbo......","......obbbo...obbbo.....","......oooo.....oooo....."],
arc:[".....ooccccccccccoo.....","....olccclccccccCCo.....","...oslccclccccccCCso....","...osolcclcbbbccCCos....","....o.olcccccccCCo......","......obbbbabbbbbo......","......olcccccCCCCo......","......olccCo.oCCCo......",".......obbo...obbo......","......obbbo...obbbo.....","......oooo.....oooo....."],
rog:["....oCCaaaaaaaaaaCCo....","...oCcclccccccccCCCCo...","...osclcccccccccCCCso...","...osolcccbbbbccCCos....","....o.olccccccccCCo.....","......obbbbabbbbbo......","......olcccccCCCCo......","......olccCo.oCCCo......",".......obbo...obbo......","......obbbo...obbbo.....","......oooo.....oooo....."],
mag:[".....oaccccccccccao.....","....olcclcccccccCCo.....","...oslcclcccaccccCso....","...osolcclccacccCCos....","....ooclcccacccCCCo.....","....olcclccacccccCCo....","....olcclcccccccCCCo....","...olcccclcccccCCCCCo...","...olcccclccccCCCCCCo...","...oaaaaaaaaaaaaaaaao...","....oooooooooooooooo...."],
hea:[".....oaccccccccccao.....","....olcclccaaccccCo.....","...oslcclcaaaacccCso....","...osolcclccaacccCos....","....oocclccaacccCCo.....","....olcclccccccccCCo....","....olcclcccccccCCCo....","...olcccclcccccCCCCCo...","...olcccclccccCCCCCCo...","...oaaaaaaaaaaaaaaaao...","....oooooooooooooooo...."]};
const HAT24={
mag:["...........oo...........","..........ocCo..........",".........occCCo.........","........occcCCCo........",".......occcccCCCo.......","....oooaaaaaaaaaaooo....","...oCCCCCCCCCCCCCCCCo..."],
rog:["........................","........oooooooo........","......ooCCCCCCCCoo......",".....oCCcccccccCCCo.....","....oCcccccccccccCCo....","....oCcccccccccccCCo....","....oCchhhhhhhhhhCCo...."],
arc:["........................","..................oy....",".................oyo....","................oyo.....","................oo......","....oaaaaaaaaaaaaaaAo..."],
war:["........................","........................","........................","........................","........................","....oMMMMMMMMMMMMMMMo...."]};
const W24=(()=>{const L=(x,a,b,c)=>{const r=[];for(let y=a;y<=b;y++)r.push([x,y,c]);return r};return{
 sword:[...L(20,4,13,'o'),...L(21,4,13,'m'),...L(22,5,13,'M'),...L(23,5,13,'o'),[21,3,'o'],[19,14,'o'],[20,14,'a'],[21,14,'a'],[22,14,'a'],[23,14,'o'],[21,15,'b'],[21,16,'b']],
 great:[...L(19,1,13,'o'),...L(20,1,13,'m'),...L(21,1,13,'m'),...L(22,2,13,'M'),...L(23,2,13,'o'),[20,0,'o'],[21,0,'o'],[18,14,'o'],...[19,20,21,22].map(x=>[x,14,'a']),[23,14,'o'],[21,15,'b'],[21,16,'b'],[21,17,'b']],
 shield:(()=>{const r=[];for(let y=13;y<=21;y++)for(let x=0;x<=5;x++){const e=x===0||x===5||y===13||y===21;if(y===21&&(x===0||x===5))continue;r.push([x,y,e?'o':(x===2||x===3)&&y>14&&y<20?'m':y===14?'A':'a'])}return r})(),
 bow:[[19,7,'o'],[20,7,'A'],[21,8,'A'],[22,9,'A'],...L(22,10,17,'A'),[21,18,'A'],[20,19,'A'],[19,19,'o'],...L(23,9,18,'o'),...L(20,8,18,'w')],
 xbow:[...[14,15,16,17,18,19,20,21,22,23].map(x=>[x,15,'A']),...[14,15,16,17,18,19,20,21,22,23].map(x=>[x,16,'o']),...L(22,11,19,'a'),...L(23,11,19,'o'),[13,14,'m'],[14,14,'m'],[15,14,'m']],
 dagger:[...L(21,12,14,'m'),[22,12,'o'],[22,13,'o'],[22,14,'o'],[21,11,'o'],[20,15,'a'],[21,15,'a'],[22,15,'a'],...L(2,12,14,'m'),[1,12,'o'],[1,13,'o'],[1,14,'o'],[2,11,'o'],[1,15,'a'],[2,15,'a'],[3,15,'a']],
 staff:[...L(21,4,22,'b'),...L(22,4,22,'o'),[20,1,'o'],[21,0,'o'],[22,1,'o'],[20,2,'g'],[21,1,'w'],[21,2,'g'],[22,2,'g'],[20,3,'g'],[21,3,'g'],[22,3,'G'],[19,2,'o'],[23,2,'o'],[19,3,'o'],[23,3,'o']],
 holy:[...L(21,4,22,'a'),...L(22,5,22,'o'),...L(21,0,3,'a'),[19,2,'a'],[20,2,'a'],[22,2,'a'],[23,2,'a'],[21,2,'w'],[20,1,'o'],[22,1,'o'],[20,3,'o'],[22,3,'o']],
 lute:[[18,11,'o'],[19,11,'b'],[19,12,'b'],[18,12,'o'],[18,13,'b'],...[15,16,17,18,19].flatMap(x=>[[x,15,'A'],[x,16,'a'],[x,17,'a'],[x,18,'A']]),[17,16,'o'],[14,16,'o'],[14,17,'o'],[20,16,'o'],[20,17,'o'],[15,19,'o'],[16,19,'o'],[17,19,'o'],[18,19,'o'],[15,14,'o'],[16,14,'o'],[17,14,'o'],[18,14,'o']]}})();
function sh(h,f){let r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16);if(f>1)[r,g,b]=[r,g,b].map(v=>v+(255-v)*(f-1));else[r,g,b]=[r,g,b].map(v=>v*f);return'#'+[r,g,b].map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('')}
function rast(key,g,pal){if(IMG[key])return IMG[key];const c=document.createElement('canvas');c.width=24;c.height=24;const x=c.getContext('2d');
 g.forEach((r,y)=>r.forEach((ch,X)=>{if(ch&&ch!=='.'&&pal[ch]){x.fillStyle=pal[ch];x.fillRect(X,y,1,1)}}));const url=c.toDataURL(),im=new Image();im.onload=()=>{if(SCREEN==='dungeon')draw()};im.src=url;return IMG[key]={url,im}}
function hum24(key,body,pal,wps,hat=true){
 if(IMG[key])return IMG[key];
 const g=[...H24,...B24[body]].map(r=>r.split(''));
 if(hat&&HAT24[body])HAT24[body].forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.')g[y][x]=ch}));
 for(const w of wps)for(const [x,y,ch] of (W24[w]||[]))if(g[y])g[y][x]=ch;
 const P={o:'#1a1210',s:'#f4cfa8',e:'#2a1a30',w:'#ffffff',p:'#f2a0a0',b:'#3a2a22',m:'#e8eef4',M:'#9aa4b0',...pal};
 P.S=P.S||sh(P.s,.8);P.H=sh(P.h,.68);P.y=sh(P.h,1.35);P.C=sh(P.c,.7);P.l=sh(P.c,1.28);P.A=sh(P.a,.68);P.G=sh(P.g||P.a,.7);P.g=P.g||sh(P.a,1.3);
 return rast(key,g,P);
}
const BODYOF={war:'war',arc:'arc',rog:'rog',mag:'mag',hea:'hea'};
/* u5 = ★5 궁극기 연출 색·입자 (27-ult5.js) */
const UNIQ={
 mudi:{u5:{col:'#d8c8ff',c2:'#fffbe8',pt:['feather','mote']},name:'뮤디',title:'하프의 천사',base:'hea',job:'bard',lv:5,cost:700,img:'assets/u/mudi.png?v=13',face:'assets/u/mudi_face.png?v=13',ws:'assets/u/mudi_w.png?v=14',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10,11,12],u:[13,14,15,16,17,18,19,20],l:[5,6,7,8,9,10,11,12]},line:'비둘기는 싫어.. 왕관앵무? 더 싫어..'},
 tissue:{u5:{col:'#e8c860',c2:'#fff8d8',pt:['cross','mote']},gr:'L',name:'휴대용티슈',title:'심판의 성직자',base:'mag',job:'judge',lv:6,cost:800,img:'assets/u/tissue.png?v=12',ws:'assets/u/tissue_w.png?v=513',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/tissue_face.png?v=12',line:'아무래도 저는 미소년이 맞으니까요.'},
 noel:{u5:{col:'#7a9aff',c2:'#e4ecff',pt:['spark','mote']},gr:'L',name:'블화',title:'맹세의 수도사',base:'war',job:'monk',lv:6,cost:900,img:'assets/u/monk.png?v=12',ws:'assets/u/monk_w.png?v=514',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23,24]},face:'assets/u/monk_face.png?v=12',line:'자몽? 아.. 아니구나. 장르.. 그래 그렇겠지'},
 cutie:{gr:'E',name:'김귀여움',title:'동물잠옷단',base:'hea',job:'cheer',lv:4,cost:350,img:'assets/u/cutie.png?v=12',ws:'assets/u/cutie_w.png?v=513',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23]},face:'assets/u/cutie_face.png?v=12',line:'…가방에 뭐가 들었냐고? 응원 솜. 많이.'},
 gungsung:{u5:{col:'#e0a840',c2:'#fff0c0',pt:['star','feather']},gr:'L',name:'도트',title:'궁성마녀',base:'arc',job:'gungs',lv:6,cost:800,img:'assets/u/gungsung.png?v=16',ws:'assets/u/gungsung_w.png?v=18',lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23,24]},S:120,face:'assets/u/gungsung_face.png?v=16',line:'근로기준법이라고 들어보셨습니까? 퇴근하고싶네요..'},
 chunsik:{u5:{col:'#e0304a',c2:'#ffb0b8',pt:['shadow','ember']},gr:'L',name:'삼도천춘식',title:'강 건너의 그림자',base:'rog',job:'samdo',lv:6,cost:800,img:'assets/u/chunsik.png?v=12',ws:'assets/u/chunsik_w.png?v=514',S:120,lf:1,wf:{i:[0,1,2,3,4,5],d:[6,7,8,9,10,11],u:[12,13,14,15,16,17],l:[6,7,8,9,10,11],a:[18,19,20,21,22,23,24,25]},face:'assets/u/chunsik_face.png?v=12',line:'비오는 날.. 메론소다.. 완벽해'},
 ber:{u5:{col:'#ff7a30',c2:'#ffe8b0',pt:['ember','fire']},gr:'L',name:'베르',title:'수호자를 베는 화염검',base:'war',job:'flameb',lv:6,cost:900,img:'assets/u/ber.png?v=12',ws:'assets/u/ber_w.png?v=13',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23,24]},face:'assets/u/ber_face.png?v=12',line:'미친 사람밖에 없지만 함께해줄게.'},
 kafne:{u5:{col:'#8ad8a0',c2:'#ffffff',pt:['petal','mote']},gr:'L',name:'카프네',title:'새벽꽃의 치유사',base:'hea',job:'dawn',lv:6,cost:900,img:'assets/u/kafne.png?v=12',ws:'assets/u/kafne_w.png?v=13',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23,24]},face:'assets/u/kafne_face.png?v=12',line:'회복용 완드로도 아프게 할 수 있더라고..'},
 kokyo:{u5:{col:'#78b8ff',c2:'#f0f8ff',pt:['snow','spark']},gr:'L',name:'코쿄',title:'얼음 수정의 수호자',base:'war',job:'icewall',lv:6,cost:800,img:'assets/u/kokyo.png?v=12',ws:'assets/u/kokyo_w.png?v=514',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/kokyo_face.png?v=12',line:'보고싶었어, 춘식이들.'},
 pirate:{gr:'E',name:'최루피',title:'원피스애독자',base:'arc',job:'gunner',lv:6,cost:800,img:'assets/u/pirate.png?v=11',ws:'assets/u/pirate_w.png?v=512',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23]},face:'assets/u/pirate_face.png?v=512',line:'…보물? 그런 건 없어. 쏠 게 있을 뿐이지.'},
 chunsam:{gr:'E',name:'춘삼이',title:'황금 십자 기사',base:'war',job:'crossk',lv:6,cost:800,img:'assets/u/chunsam.png?v=11',ws:'assets/u/chunsam_w.png?v=513',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9],u:[10,11,12,13],l:[5,6,7,8,9],a:[14,15,16,17,18,19,20],x:[21,22,23,24,25]},face:'assets/u/chunsam_face.png?v=511',line:'…뒤로 물러서. 이 검은 너희 대신 맞으려고 있는 거야.'},
 chunbae:{gr:'E',name:'춘배',title:'숲바람 사수',base:'arc',job:'windarc',lv:6,cost:800,img:'assets/u/chunbae.png?v=11',ws:'assets/u/chunbae_w.png?v=513',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/chunbae_face.png?v=512',line:'…바람이 멎으면 쏠게. 아니, 그냥 지금 쏠게.'},
 minsik:{gr:'E',name:'민식이',title:'물결 검객',base:'rog',job:'wavebl',lv:6,cost:800,img:'assets/u/minsik.png?v=11',ws:'assets/u/minsik_w.png?v=513',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15],l:[5,6,7,8,9,10],a:[16,17,18,19,20,21],x:[22,23,24,25,26]},face:'assets/u/minsik_face.png?v=511',line:'…흐르는 물은 베어도 다시 붙어. 너는 아니지만.'},
 banjjak:{gr:'E',name:'반짝',title:'보랏빛 아이돌',base:'hea',job:'idol',lv:6,cost:800,img:'assets/u/banjjak.png?v=11',ws:'assets/u/banjjak_w.png?v=514',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9],u:[10,11,12,13,14],l:[5,6,7,8,9],a:[15,16,17,18,19,20]},face:'assets/u/banjjak_face.png?v=512',line:'…앵콜 듣고 싶어? 그럼 아직 쓰러지면 안 돼!'},
 doyun:{gr:'R',name:'도윤',title:'운치 넉넉한 무사',base:'rog',job:'fanblade',lv:4,cost:450,img:'assets/u/doyun.png?v=11',ws:'assets/u/doyun_w.png?v=12',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/doyun_face.png?v=511',line:'…헤헤. 부채 바람 한 번이면 끝나.'},
 yong:{gr:'R',name:'용룡',title:'용의 권법가',base:'war',job:'dragonfist',lv:4,cost:450,img:'assets/u/yong.png?v=11',ws:'assets/u/yong_w.png?v=12',S:120,lf:1,wf:{i:[0,1,2,3],d:[4,5,6,7,8],u:[9,10,11,12,13],l:[4,5,6,7,8],a:[14,15,16,17,18,19,20]},face:'assets/u/yong_face.png?v=511',line:'…아뵤! 전설의 무술가가 될 몸이다.'},
 nerio:{gr:'R',name:'네리오',title:'바다를 지키는 수호자',base:'war',job:'tidelance',lv:4,cost:450,img:'assets/u/nerio.png?v=11',ws:'assets/u/nerio_w.png?v=512',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/nerio_face.png?v=511',line:'…헤헤. 바다의 힘으로 다 지켜 줄게.'},
 rina:{gr:'R',name:'리나',title:'근접 전사',base:'war',job:'swordmaid',lv:1,cost:450,starter:1,img:'assets/u/rina.png?v=11',ws:'assets/u/rina_w.png?v=13',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15],l:[5,6,7,8,9,10],a:[16,17,18,19,20,21,22]},face:'assets/u/rina_face.png?v=511',line:'함께라면 어떤 전장도 두렵지 않아요.'},
 jeogyeok:{u5:{col:'#ff5a7a',c2:'#ffe0e8',pt:['heart','feather']},gr:'L',name:'저격',title:'하트 카드의 천사 궁수',base:'arc',job:'heartsnip',lv:6,cost:900,lf:1,img:'assets/u/jeogyeok.png?v=1',ws:'assets/u/jeogyeok_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23,24]},face:'assets/u/jeogyeok_face.png?v=1',line:'처형 당한 횟수 벌써 21번.. 처형한 횟수 아니고, 처형 당한 횟수.'},
 butler:{gr:'R',name:'집사대머리',title:'신사의 수호자',base:'war',job:'gentleguard',lv:1,cost:450,lf:1,img:'assets/u/butler.png?v=1',ws:'assets/u/butler_w.png?v=1',S:120,wf:{i:[0],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/butler_face.png?v=501',line:'안심하십시오. 이 몸이 모시는 동안, 누구도 다치게 두지 않겠습니다.'},
 bear:{gr:'R',name:'곰돌이대머리',title:'곰곰 수호병',base:'war',job:'bearguard',lv:1,cost:450,lf:1,img:'assets/u/bear.png?v=1',ws:'assets/u/bear_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/bear_face.png?v=1',line:'포근포근~ 내 뒤에 숨어! 곰돌이 방패가 다 막아줄게!'},
 allr:{gr:'R',name:'만능대머리',title:'언제나 유용한 만능 서포터',base:'hea',job:'allround',lv:1,cost:450,lf:1,img:'assets/u/allr.png?v=1',ws:'assets/u/allr_w.png?v=501',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9],u:[10,11,12,13,14],l:[5,6,7,8,9],a:[15,16,17,18,19,20,21]},face:'assets/u/allr_face.png?v=501',line:'회복도 버프도 보호막도! 뭐든지 맡겨 줘~!'},
 teddy:{gr:'R',name:'곰돌이탱커',title:'튼튼한 수호자',base:'war',job:'teddyguard',lv:1,cost:450,lf:1,img:'assets/u/teddy.png?v=1',ws:'assets/u/teddy_w.png?v=501',S:120,wf:{i:[0,1,2,3],d:[4,5,6,7,8],u:[9,10,11,12,13],l:[4,5,6,7,8],a:[14,15,16,17,18,19,20]},face:'assets/u/teddy_face.png?v=502',line:'…곰돌이 방패 뒤에 있어. 곰도 지키고, 너도 지킬 거니까.'},
 pack:{gr:'R',name:'배낭대머리',title:'짐도, 아군도 지키는',base:'war',job:'packguard',lv:1,cost:450,lf:1,img:'assets/u/pack.png?v=1',ws:'assets/u/pack_w.png?v=501',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9],u:[10,11,12,13,14],l:[5,6,7,8,9],a:[15,16,17,18,19,20,21]},face:'assets/u/pack_face.png?v=501',line:'짐이 많아서 좀 느려도~ 끝까지 지켜 줄게!'},
 crus:{gr:'R',name:'광전대머리',title:'돌격하는 수호검사',base:'war',job:'crusader',lv:1,cost:450,lf:1,img:'assets/u/crus.png?v=1',ws:'assets/u/crus_w.png?v=501',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9],u:[10,11,12,13],l:[5,6,7,8,9],a:[14,15,16,17,18,19,20]},face:'assets/u/crus_face.png?v=502',line:'크하하! 앞은 내가 연다! 뒤는 맡겨 두라고!'},
 sprout:{gr:'R',name:'새싹탱커',title:'명한 수호자',base:'war',job:'sproutguard',lv:1,cost:450,lf:1,img:'assets/u/sprout.png?v=1',ws:'assets/u/sprout_w.png?v=501',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9],u:[10,11,12,13,14],l:[5,6,7,8,9],a:[15,16,17,18,19,20,21]},face:'assets/u/sprout_face.png?v=501',line:'…헤헤. 다들 내 뒤에 있으면 괜찮아… 아마도…?'},
 moon:{gr:'R',name:'월광수호병',title:'달빛의 수호자',base:'war',job:'moonguard',lv:1,cost:450,lf:1,img:'assets/u/moon.png?v=1',ws:'assets/u/moon_w.png?v=1',S:120,wf:{i:[0,1,2,3],d:[4,5,6,7,8],u:[9,10,11,12],l:[4,5,6,7,8],a:[13,14,15,16,17,18,19,20]},face:'assets/u/moon_face.png?v=502',line:'달님이 보고 있어! 위험할 땐 내가 제일 먼저 막을게~!'},
 crim:{gr:'R',name:'홍염 방패병',title:'피의 수호자',base:'war',job:'crimguard',lv:1,cost:450,lf:1,img:'assets/u/crim.png?v=1',ws:'assets/u/crim_w.png?v=501',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10,11],u:[12,13,14,15,16],l:[5,6,7,8,9,10,11],a:[17,18,19,20,21,22,23]},face:'assets/u/crim_face.png?v=502',line:'붉은 기운을 두른 수호자다! 오늘부터 이 방패 뒤는 안전지대야!'},
 labd:{gr:'R',name:'연구소장 대머리',title:'발명가 수호자',base:'mag',job:'labguard',lv:1,cost:450,lf:1,img:'assets/u/labd.png?v=1',ws:'assets/u/labd_w.png?v=501',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10,11],u:[12,13,14,15],l:[5,6,7,8,9,10,11],a:[16,17,18,19,20,21,22]},face:'assets/u/labd_face.png?v=502',line:'연구소장 대머리 등장임!! 내 발명품 뒤에 숨으면 안전함 ㅎㅎ'},
 aqua:{gr:'R',name:'청류 창기사',title:'물결의 수호기사',base:'war',job:'aquaknight',lv:1,cost:450,lf:1,img:'assets/u/aqua.png?v=1',ws:'assets/u/aqua_w.png?v=501',S:120,wf:{i:[0,1,2,3],d:[4,5,6,7,8,9,10],u:[11,12,13,14,15],l:[4,5,6,7,8,9,10],a:[16,17,18,19,20,21,22]},face:'assets/u/aqua_face.png?v=501',line:'물결처럼 부드럽게, 창끝처럼 곧게! 다치면 바로 말해요~'},
 cheer:{gr:'R',name:'치어대머리',title:'열정의 응원단',base:'mag',job:'cheerleader',lv:1,cost:450,lf:1,img:'assets/u/cheer.png?v=1',ws:'assets/u/cheer_w.png?v=1',S:120,wf:{i:[0,1,2,3],d:[4,5,6,7,8],u:[9,10,11,12,13,14],l:[4,5,6,7,8],a:[15,16,17,18,19,20,21]},face:'assets/u/cheer_face.png?v=501',line:'파이팅! 파이팅! 오늘도 우리가 이긴다~!'},
 lazy:{gr:'R',name:'잉여대머리',title:'그냥 있는 사람',base:'hea',job:'lazyman',lv:1,cost:450,lf:1,img:'assets/u/lazy.png?v=1',ws:'assets/u/lazy_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9],u:[10,11,12,13,14,15,16,17],l:[5,6,7,8,9],a:[18,19,20,21,22,23,24,25]},face:'assets/u/lazy_face.png?v=501',line:'…아 나중에… 5분만 더…'},
 agent:{gr:'R',name:'요원대머리',title:'그림자 요원',base:'arc',job:'shadowagent',lv:1,cost:450,lf:1,img:'assets/u/agent.png?v=1',ws:'assets/u/agent_w.png?v=501',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10,11],u:[12,13,14,15,16,17,18],l:[5,6,7,8,9,10,11],a:[19,20,21,22,23,24,25]},face:'assets/u/agent_face.png?v=501',line:'…표적 확인. 한 발이면 충분해.'},
 shushu:{u5:{col:'#c890ff',c2:'#fff0ff',pt:['paint','spark']},gr:'L',name:'슈슈',title:'꿈을 그리는 화가',base:'mag',job:'dreampainter',lv:6,cost:1000,lf:1,img:'assets/u/shushu.png?v=1',ws:'assets/u/shushu_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23]},face:'assets/u/shushu_face.png?v=1',line:'우리 언니 못 봤어요..? 이 길드에서 봤다고 해서 찾아왔는데..'},
 beach:{gr:'R',name:'서핑대머리',title:'비치 히어로',base:'arc',job:'beachhero',lv:1,cost:450,lf:1,img:'assets/u/beach.png?v=1',ws:'assets/u/beach_w.png?v=501',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/beach_face.png?v=502',line:'여름은 끝나지 않아! 비치볼 받아라~!'},
 dancer:{gr:'E',drop:'fox',name:'부채킹',title:'부채무희',base:'rog',job:'fandancer',lv:3,cost:650,lf:1,img:'assets/u/dancer.png?v=1',ws:'assets/u/dancer_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/dancer_face.png?v=501',line:'꽃바람 따라 한 바퀴~ 부채 끝에 베이지 않게 조심해요!'},
 spear:{gr:'R',drop:'fox',name:'창병대머리',title:'여우의 창술사',base:'war',job:'foxlancer',lv:1,cost:450,lf:1,img:'assets/u/spear.png?v=1',ws:'assets/u/spear_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/spear_face.png?v=1',line:'바람보다 빠르게! 여우 창, 출격합니다!'},
 miko:{gr:'E',drop:'fox',name:'임무녀',title:'여우무녀',base:'hea',job:'shrinemiko',lv:3,cost:650,lf:1,img:'assets/u/miko.png?v=1',ws:'assets/u/miko_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23]},face:'assets/u/miko_face.png?v=1',line:'방울 소리 들리면 힘이 솟을 거예요! 신령님, 모두에게 가호를!'},
 knight3:{gr:'R',name:'검사대머리',title:'백합 검의 기사',base:'war',job:'lilyblade',lv:1,cost:450,lf:1,img:'assets/u/knight3.png?v=1',ws:'assets/u/knight3_w.png?v=502',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/knight3_face.png?v=501',line:'검 끝에 백합을 걸고, 오늘도 앞으로!'},
 gumiho:{u5:{col:'#6a8aff',c2:'#e0e8ff',pt:['foxfire','petal']},gr:'L',drop:'fox',name:'청월',title:'아홉 꼬리의 신사 주인',base:'mag',job:'ninefox',lv:6,cost:1000,lf:1,img:'assets/u/gumiho.png?v=1',ws:'assets/u/gumiho_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23]},face:'assets/u/gumiho_face.png?v=1',line:'후후, 등나무 꽃이 피는 밤엔… 여우가 길을 내어 주지.'},
 fairy:{gr:'R',name:'요정대머리',title:'숲의 궁수',base:'arc',job:'forestarcher',lv:1,cost:450,lf:1,img:'assets/u/fairy.png?v=1',ws:'assets/u/fairy_w.png?v=502',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,21]},face:'assets/u/fairy_face.png?v=501',line:'바람아, 화살을 실어줘! 한 발도 안 빗나가게!'},
 assn:{gr:'R',name:'암살자대머리',title:'그림자의 암살자',base:'rog',job:'shadowassn',lv:1,cost:450,lf:1,img:'assets/u/assn.png?v=1',ws:'assets/u/assn_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11],l:[5,6,7,8,9,10],a:[12,13,14,15,16,17]},face:'assets/u/assn_face.png?v=501',line:'헤헤~ 걱정 마! 그림자 속에서 슥— 하고 끝내줄게!'},
 angel:{gr:'R',name:'천사대머리',title:'천상의 치유사',base:'hea',job:'angelheal',lv:1,cost:450,lf:1,img:'assets/u/angel.png?v=1',ws:'assets/u/angel_w.png?v=502',S:120,wf:{i:[0,1,2,3],d:[4,5,6,7,8,9],u:[10,11,12,13,14,15],l:[4,5,6,7,8,9],a:[16,17,18,19,21]},face:'assets/u/angel_face.png?v=502',line:'헤헤~ 다친 데 있으면 말해! 따뜻한 빛으로 금방 낫게 해 줄게!'},
 bluff:{u5:{col:'#5a6aff',c2:'#e8ecff',pt:['card','spark']},drop:'castle',gr:'L',name:'블러프',title:'가면 속 스페이드의 도적',base:'rog',job:'spadejack',lv:6,cost:900,lf:1,img:'assets/u/bluff.png?v=1',ws:'assets/u/bluff_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10,11],u:[12,13,14,15,16],l:[5,6,7,8,9,10,11],a:[17,18,19,20,21,22,23]},face:'assets/u/bluff_face.png?v=501',line:'패는 이미 다 깔렸어. 남은 건… 네가 속아 넘어가는 것뿐.'},
 seokju:{u5:{col:'#ffc030',c2:'#fff4c8',pt:['note','mote']},gr:'L',name:'석주',title:'황금 선율의 음유시인',base:'mag',job:'goldbard',lv:6,cost:900,lf:1,img:'assets/u/seokju.png?v=1',ws:'assets/u/seokju_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/seokju_face.png?v=1',line:'노예계약서 써줄 생각은 없지만 같이 놀아주지.'},
 doctor:{gr:'R',name:'의사맨',title:'치유의 의사(?)',base:'hea',job:'docheal',lv:1,cost:450,lf:1,img:'assets/u/doctor.png?v=1',ws:'assets/u/doctor_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23]},face:'assets/u/doctor_face.png?v=501',line:'의사…니까! 아프면 말해요~'},
 raphael:{u5:{col:'#a070ff',c2:'#fff0c8',pt:['star','feather']},gr:'L',drop:'sev',name:'라파엘',title:'별빛의 대천사',base:'mag',job:'starseraph',lv:6,cost:1000,lf:1,img:'assets/u/raphael.png?v=1',ws:'assets/u/raphael_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/raphael_face.png?v=1',line:'…두려워 말아요. 별은, 언제나 당신 위에 있으니까요.'},
 nurse:{gr:'E',drop:'sev',name:'나간호',title:'진짜 간호사',base:'hea',job:'headnurse',lv:3,cost:650,lf:1,img:'assets/u/nurse.png?v=1',ws:'assets/u/nurse_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/nurse_face.png?v=1',line:'다친 사람 여기 붙어요~! …면허요? 있어요! 아마도!'},
 fixer:{gr:'R',name:'현장수리 대머리',title:'즉흥 방패술의 달인',base:'war',job:'fieldfixer',lv:1,cost:450,lf:1,img:'assets/u/fixer.png?v=1',ws:'assets/u/fixer_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/fixer_face.png?v=1',line:'붕대랑 테이프만 있으면 며칠은 버텨! 내 뒤로 붙어!'},
 smile:{gr:'R',name:'방긋 대머리',title:'항상 웃는 힐러',base:'hea',job:'smileheal',lv:1,cost:450,lf:1,img:'assets/u/smile.png?v=1',ws:'assets/u/smile_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/smile_face.png?v=1',line:'방긋! 작은 상처도 그냥 못 지나가요. 이리 와 봐요~!'},
 mech:{gr:'R',name:'기계 대머리',title:'03호 광자 검사',base:'war',job:'photonblade',lv:1,cost:450,lf:1,img:'assets/u/mech.png?v=1',ws:'assets/u/mech_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/mech_face.png?v=1',line:'…전투 모드 기동. 표정 화면은 신경 쓰지 마.'},
 scholar:{gr:'R',name:'학자 대머리',title:'잡학의 대머리',base:'mag',job:'lorekeeper',lv:1,cost:450,lf:1,img:'assets/u/scholar.png?v=1',ws:'assets/u/scholar_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/scholar_face.png?v=1',line:'흠, 이 던전에 대해 읽은 적이 있지. …아마 다른 책이었나.'},
 /* 2026-12-27 사용자 그림: 롯데월드 전용(ai·parade·balloon·lotteb) · 건대부고 전용(uniform·gym) · 최종 맵(미정, angel) · 일반(rapper·hanbok). 스킬·이펙트는 28o-hero9.js */
 ai:{u5:{col:'#a070ff',c2:'#fff0fa',pt:['note','star']},gr:'L',drop:'lotte',name:'아이',title:'무대 위의 별',base:'hea',job:'idolheal',lv:6,cost:1000,lf:1,img:'assets/u/ai.png?v=1',ws:'assets/u/ai_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/ai_face.png?v=1',line:'오늘 무대도 끝까지 같이 가요. …제 노래, 잘 들려요?'},
 parade:{gr:'E',drop:'lotte',name:'강축제',title:'축제의 선도자',base:'war',job:'paradeguard',lv:3,cost:650,lf:1,img:'assets/u/parade.png?v=1',ws:'assets/u/parade_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/parade_face.png?v=1',line:'퍼레이드는 멈추지 않아! 내 뒤로 줄 서~!'},
 balloon:{gr:'R',drop:'lotte',name:'풍선든 대머리',title:'풍선 장난감',base:'hea',job:'balloonsup',lv:1,cost:450,lf:1,img:'assets/u/balloon.png?v=1',ws:'assets/u/balloon_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/balloon_face.png?v=1',line:'풍선 하나 줄까요? 터지면 안 돼요~!'},
 lotteb:{gr:'R',drop:'lotte',name:'롯데월드 대머리',title:'롯데월드 퍼레이더',base:'hea',job:'dreamparade',lv:1,cost:450,lf:1,img:'assets/u/lotteb.png?v=1',ws:'assets/u/lotteb_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/lotteb_face.png?v=1',line:'꿈과 환상의 나라에 오신 걸 환영해요!'},
 uniform:{gr:'E',drop:'school',name:'복학왕',title:'건대부고 5년차',base:'hea',job:'studybuff',lv:3,cost:650,lf:1,img:'assets/u/uniform.png?v=1',ws:'assets/u/uniform_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/uniform_face.png?v=1',line:'과제 끝나면 축제 가요! …과제가 안 끝나서 문제지만.'},
 gym:{gr:'E',drop:'school',name:'정체육',title:'운동맨',base:'war',job:'gymguard',lv:3,cost:650,lf:1,img:'assets/u/gym.png?v=1',ws:'assets/u/gym_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/gym_face.png?v=1',line:'한 번 더! 체력은 거짓말 안 해!'},
 angel4:{gr:'E',drop:'final',name:'김천사',title:'리얼엔젤',base:'hea',job:'angelguard',lv:3,cost:650,lf:1,img:'assets/u/angel4.png?v=1',ws:'assets/u/angel4_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/angel4_face.png?v=1',line:'괜찮아요, 제가 지켜 줄게요. 날개는… 진짜예요!'},
 rapper:{gr:'E',name:'대홍원',title:'이너스홍보대사',base:'mag',job:'beatrapper',lv:3,cost:650,lf:1,img:'assets/u/rapper.png?v=1',ws:'assets/u/rapper_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/rapper_face.png?v=1',line:'비트 깔아. 오늘 무대는 내가 찢는다.'},
 hanbok:{gr:'E',name:'윤전통',title:'설날전도사',base:'war',job:'hanbokguard',lv:3,cost:650,lf:1,img:'assets/u/hanbok.png?v=1',ws:'assets/u/hanbok_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/hanbok_face.png?v=1',line:'꽃비가 내리면, 제 춤도 시작이에요.'},
 /* 2026-12-27 사용자 그림: 새 ★4 대머리 7명. 스킬·이펙트는 28s-hero7.js */
 detect:{gr:'E',name:'가난',title:'탐정호소인',base:'mag',job:'baldtective',lv:3,cost:650,lf:1,img:'assets/u/detect.png?v=1',ws:'assets/u/detect_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/detect_face.png?v=1',line:'범인은… 바로 너!'},
 dino:{gr:'E',name:'이디노',title:'공룡애호가',base:'mag',job:'dinofriend',lv:3,cost:650,lf:1,img:'assets/u/dino.png?v=1',ws:'assets/u/dino_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/dino_face.png?v=1',line:'귀여운 건 다 내 친구야! 너도 친구 할래?'},
 brief:{gr:'E',name:'제로세븐',title:'공공칠',base:'war',job:'officeguard',lv:3,cost:650,lf:1,img:'assets/u/brief.png?v=1',ws:'assets/u/brief_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/brief_face.png?v=1',line:'결재가 끝날 때까지, 한 발짝도 못 지나갑니다.'},
 san:{gr:'E',name:'박산',title:'퍼포먼스맨',base:'rog',job:'stagedagger',lv:3,cost:650,lf:1,img:'assets/u/san.png?v=1',ws:'assets/u/san_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/san_face.png?v=1',line:'눈 떼지 마. 이제부터가 하이라이트야.'},
 fight:{gr:'E',name:'전격투',title:'아임격투',base:'war',job:'fistguard',lv:3,cost:650,lf:1,img:'assets/u/fight.png?v=1',ws:'assets/u/fight_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/fight_face.png?v=1',line:'말은 필요 없어! 주먹으로 보여 주지!'},
 ballet:{gr:'E',name:'진발레',title:'프리마돈나',base:'rog',job:'ribbondance',lv:3,cost:650,lf:1,img:'assets/u/ballet.png?v=1',ws:'assets/u/ballet_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/ballet_face.png?v=1',line:'한 바퀴, 두 바퀴… 끝까지 우아하게.'},
 skate:{gr:'E',name:'스케맨',title:'스트리트보더',base:'rog',job:'thunderboard',lv:3,cost:650,lf:1,img:'assets/u/skate.png?v=1',ws:'assets/u/skate_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/skate_face.png?v=1',line:'비켜 비켜! 이 길은 내 무대라고!'},
 sherlock:{gr:'R',name:'탐정 대머리',title:'신출내기 탐정(?)',base:'mag',job:'cluesleuth',lv:1,cost:450,lf:1,img:'assets/u/sherlock.png?v=1',ws:'assets/u/sherlock_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/sherlock_face.png?v=1',line:'진실은 언제나… 이 루페 속에!'},
 trot:{gr:'R',name:'트로트 대머리',title:'트로트 신동(?)',base:'mag',job:'trotstar',lv:1,cost:450,lf:1,img:'assets/u/trot.png?v=1',ws:'assets/u/trot_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/trot_face.png?v=1',line:'한 곡 뽑겠습니다~ 쿵짝쿵짝!'},
 gamer:{gr:'R',name:'게이머 대머리',title:'게임 고수(?)',base:'mag',job:'gamerpro',lv:1,cost:450,lf:1,img:'assets/u/gamer.png?v=1',ws:'assets/u/gamer_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/gamer_face.png?v=1',line:'이 판은 제가 캐리합니다!'},
 chefb:{gr:'R',name:'요리사 대머리',title:'요리왕(?)',base:'war',job:'chefcook',lv:1,cost:450,lf:1,img:'assets/u/chefb.png?v=1',ws:'assets/u/chefb_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/chefb_face.png?v=1',line:'불맛이 생명이죠!'},
 archb:{gr:'R',name:'궁수 대머리',title:'숲의 사수(?)',base:'arc',job:'forestarcher',lv:1,cost:450,lf:1,img:'assets/u/archb.png?v=1',ws:'assets/u/archb_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/archb_face.png?v=1',line:'바람을 읽고, 쏜다!'},
 moonmg:{gr:'R',name:'달빛 마법소녀 대머리',title:'달빛 마법소녀',base:'hea',job:'moonheal',lv:1,cost:450,lf:1,img:'assets/u/moonmg.png?v=1',ws:'assets/u/moonmg_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/moonmg_face.png?v=1',line:'달빛이 지켜 줄 거예요~'},
 cupid:{gr:'R',name:'짝퉁 하트궁수 대머리',title:'짝퉁 하트궁수',base:'arc',job:'cupidfake',lv:1,cost:450,lf:1,img:'assets/u/cupid.png?v=1',ws:'assets/u/cupid_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/cupid_face.png?v=1',line:'어때, 아주 멋지지?'},
 tuxgun:{gr:'R',name:'턱시도 총잡이 대머리',title:'턱시도 총잡이',base:'arc',job:'tuxshot',lv:1,cost:450,lf:1,img:'assets/u/tuxgun.png?v=1',ws:'assets/u/tuxgun_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/tuxgun_face.png?v=1',line:'품격은 한 발로 증명하지.'},
 cyber:{gr:'E',name:'사이버 탱커 대머리',title:'사이버 요새',base:'war',job:'cybertank',lv:3,cost:650,lf:1,img:'assets/u/cyber.png?v=1',ws:'assets/u/cyber_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/cyber_face.png?v=1',line:'잘부탁대머리. 뒤는 맡기셈.'},
 reflect:{gr:'E',name:'김반사',title:'반사의 수호자',base:'war',job:'mirrorguard',lv:3,cost:650,lf:1,img:'assets/u/reflect.png?v=1',ws:'assets/u/reflect_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/reflect_face.png?v=1',line:'다 받아 줄게. 그리고 전부 돌려줄게.'},
 shark:{gr:'E',name:'임상어',title:'상어좋아청년',base:'war',job:'sharkguard',lv:3,cost:650,lf:1,img:'assets/u/shark.png?v=1',ws:'assets/u/shark_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/shark_face.png?v=1',line:'상어는 멈추면 안 돼! 나도 안 멈춰!'},
 wbride:{gr:'E',name:'최신부',title:'웨딩드레스 애호가',base:'hea',job:'bridesong',lv:3,cost:650,lf:1,img:'assets/u/wbride.png?v=1',ws:'assets/u/wbride_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/wbride_face.png?v=1',line:'오늘 같은 날엔 모두 행복해야죠!'},
 windsw:{gr:'E',name:'이윈드',title:'바람검사',base:'rog',job:'windblade',lv:3,cost:650,lf:1,img:'assets/u/windsw.png?v=1',ws:'assets/u/windsw_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/windsw_face.png?v=1',line:'바람처럼 왔다가, 바람처럼 베고 가죠.'},
 banana:{gr:'E',name:'권만득',title:'바나나킹',base:'arc',job:'bananaking',lv:3,cost:650,lf:1,img:'assets/u/banana.png?v=1',ws:'assets/u/banana_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/banana_face.png?v=1',line:'바나나 앞에 무릎 꿇어라! …아니 그냥 하나 먹을래?'},
 pierrot:{gr:'E',name:'한건실',title:'건실한삐청년',base:'arc',job:'magicpierrot',lv:3,cost:650,lf:1,img:'assets/u/pierrot.png?v=1',ws:'assets/u/pierrot_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/pierrot_face.png?v=1',line:'짜잔~! 무대는 지금부터 시작입니다!'},
 sonnet:{u5:{col:'#ff8ac8',c2:'#f4ffe8',pt:['petal','mote']},gr:'L',name:'소넷',title:'꽃을 피우는 현자',base:'hea',job:'bloomsage',lv:6,cost:1000,lf:1,img:'assets/u/sonnet.png?v=1',ws:'assets/u/sonnet_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/sonnet_face.png?v=1',line:'시든 자리에도 꽃은 다시 펴요. …조금만, 제 곁에 있어 줄래요?'},
 bfairy:{gr:'R',name:'나비 요정 대머리',title:'나비의 요정(?)',base:'mag',job:'butterfae',lv:1,cost:450,lf:1,img:'assets/u/bfairy.png?v=1',ws:'assets/u/bfairy_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/bfairy_face.png?v=1',line:'나비랑 같이 날아왔어요! 반짝반짝~'},
 scholarb:{gr:'R',name:'학자 대머리',title:'지식 탐구자(?)',base:'mag',job:'theorist',lv:1,cost:450,lf:1,img:'assets/u/scholarb.png?v=1',ws:'assets/u/scholarb_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/scholarb_face.png?v=1',line:'흥미로운 이론이 떠올랐어요! 바로 실험해 보죠!'},
 duke:{gr:'R',name:'북부대공 대머리',title:'북부대공(?)',base:'war',job:'northduke',lv:1,cost:450,lf:1,img:'assets/u/duke.png?v=1',ws:'assets/u/duke_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/duke_face.png?v=1',line:'북부의 이름으로, 이 검을 그대에게 바치지.'},
 bubblem:{gr:'R',name:'거품 마법사 대머리',title:'비눗방울 마도사(?)',base:'mag',job:'bubblesage',lv:1,cost:450,lf:1,img:'assets/u/bubblem.png?v=1',ws:'assets/u/bubblem_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/bubblem_face.png?v=1',line:'뽀글뽀글~ 거품으로 다 지켜 줄게요!'},
 techw:{gr:'R',name:'테크웨어 대머리',title:'테크웨어 리더(?)',base:'rog',job:'techblade',lv:1,cost:450,lf:1,img:'assets/u/techw.png?v=1',ws:'assets/u/techw_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/techw_face.png?v=1',line:'시스템 온라인. 오버클럭 준비 완료!'},
 a20:{gr:'E',name:'곽덕구',title:'a20오타쿠',base:'hea',job:'a20porter',lv:3,cost:650,lf:1,img:'assets/u/a20.png?v=1',ws:'assets/u/a20_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/a20_face.png?v=1',line:'최신형 A20으로 오늘도 풀 부스트!'},
 ramen:{gr:'E',name:'명라면',title:'라면장인',base:'mag',job:'ramenchef',lv:3,cost:650,lf:1,img:'assets/u/ramen.png?v=1',ws:'assets/u/ramen_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/ramen_face.png?v=1',line:'물 끓었다! 오늘도 한 그릇 말아 볼까?'},
 icemage:{gr:'E',name:'박영하',title:'혹한마법사',base:'mag',job:'frostmage',lv:3,cost:650,lf:1,img:'assets/u/icemage.png?v=1',ws:'assets/u/icemage_w.png?v=1',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/icemage_face.png?v=1',line:'…추운가? 내 곁에선 늘 그렇지. 적에게는 더더욱.'},
 kail:{gr:'R',name:'카일',title:'근접 전사',base:'war',job:'swordknight',lv:1,cost:450,starter:1,img:'assets/u/kail.png?v=11',ws:'assets/u/kail_w.png?v=513',S:120,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/kail_face.png?v=511',line:'…앞은 내가 맡을게. 뒤는 부탁해.'},
 bitdol:{gr:'R',name:'빗돌이',title:'장난꾸러기 궁수',base:'arc',job:'rainarc',lv:4,cost:450,img:'assets/u/bitdol.png?v=211',ws:'assets/u/bitdol_w.png?v=16',S:120,lf:1,wf:{i:[0],d:[6,7,8,9,10],u:[11,12,13,14,15,16],l:[6,7,8,9,10],a:[17,18,19,20,21,22]},face:'assets/u/bitdol_face.png?v=211',line:'…비 온다! 첨벙첨벙~ 물풍선 화살 맞아 볼래?'},
 polly:{gr:'R',name:'폴리',title:'어리버리한 치유사',base:'hea',job:'pollyh',lv:4,cost:450,img:'assets/u/polly.png?v=11',ws:'assets/u/polly_w.png?v=512',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23]},face:'assets/u/polly_face.png?v=511',line:'…어, 어라? 붕대가 어디 갔지… 아, 여기 있다! 금방 낫게 해 줄게!'},
 rose:{gr:'R',name:'로제',title:'장미의 마도사',base:'mag',job:'rosemage',lv:4,cost:450,img:'assets/u/rose.png?v=11',ws:'assets/u/rose_w.png?v=513',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23]},face:'assets/u/rose_face.png?v=511',line:'…장미는 가시가 있어서 예쁜 거야. 나처럼.'},
 grok:{gr:'R',name:'그록',title:'명청한 돌격병',base:'war',job:'clubber',lv:4,cost:450,img:'assets/u/grok.png?v=11',ws:'assets/u/grok_w.png?v=512',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21]},face:'assets/u/grok_face.png?v=512',line:'…그록 세다! 몽둥이로 쾅!'},
 doya:{u5:{col:'#ff5a30',c2:'#ffd8a0',pt:['fire','ember']},gr:'L',name:'도야',title:'길드마스터',base:'mag',job:'fire',lv:6,cost:900,img:'assets/u/doya.png?v=13',ws:'assets/u/doya_w.png?v=16',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22,23]},face:'assets/g/doya_face.png?v=3',line:'모범 납세자 춘식이에게 함께할 수 있는 영광을 수여하지.'}};
const doyaAway=()=>!!(S.ep4&&S.ep4.away&&!S.ep4.done); // EP.04: 메타몽 팝업 가서 마스터실이 비어 있음
const doyaOut=()=>doyaAway()||S.roster.some(m=>m.uq==='doya'&&S.party.includes(m.id));
const JW={};for(const j of ["war", "knight", "gsword", "fencer", "paladin", "berserk", "smaster", "arc", "xbow", "archer", "siege", "sniper", "rog", "dual", "thief", "bmaster", "assassin", "mag", "thunder", "ice", "fire", "tgod", "frost", "archmage", "hea", "priest", "bard", "music", "dancer", "bishop", "bmast", "diva", "maestro"])JW[j]={S:120,ws:'assets/j/'+j+'_w.png',img:'assets/j/'+j+'.png',wf:{d:["war", "knight", "fencer", "arc", "mag"].includes(j)?[0,1]:[0],u:[3],l:[2]},lf:1};
/* ★4(EP.04 등급 상승)가 된 카일·리나 전용 그림. 용병 그림은 UNIQ[m.uq] 대신 uqOf(m), 파일 이름은 uqK(m)로 찾는다 */
const UQ4={kail:{n:17,u:[11,12,13,14,15,16]},rina:{n:16,u:[11,12,13,14,15]}};
for(const k in UQ4){const c=UQ4[k],p='assets/u/'+k+'4';UQ4[k]={...UNIQ[k],img:p+'.png?v=1',face:p+'_face.png?v=1',ws:p+'_w.png?v=2',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:c.u,l:[5,6,7,8,9,10],a:Array.from({length:23-c.n},(_,i)=>c.n+i)}}}
/* 의사맨 ★4(서브퀘 #09): tools/doccut.py. fwk = 앞걷기 그림이 따로 있음 */
UQ4.doctor={...UNIQ.doctor,img:'assets/u/doctor4.png?v=1',face:'assets/u/doctor4_face.png?v=2',ws:'assets/u/doctor4_w.png?v=1',S:120,lf:1,fwk:1,wf:{i:[0,1,2,3],d:[4,5,6,7,8,9,10,11],l:[12,13,14,15,16,17,18],u:[19,20,21,22,23,24,25],a:[26,27,28,29,30,31,32,33]}};
/* ★5 카일·리나(2026-12-27 사용자 그림): tools/hero5krcut.py. 스킬·이펙트는 28q-hero5.js. 승급은 m.gup='L' (hero5Up) */
const UQ5={kail:{title:'새벽별의 성검사',u5:{col:'#4a7aff',c2:'#ffe9a8',pt:['star','spark']}},rina:{title:'백합의 성검사',u5:{col:'#a060ff',c2:'#fff0ff',pt:['petal','spark']}}};
for(const k in UQ5){const p='assets/u/'+k+'5';UQ5[k]={...UNIQ[k],...UQ5[k],gr:'L',img:p+'.png?v=1',face:p+'_face.png?v=1',ws:p+'_w.png?v=1',S:120,lf:1,wf:{i:[0,1,2,3,4],d:[5,6,7,8,9,10],u:[11,12,13,14,15,16],l:[5,6,7,8,9,10],a:[17,18,19,20,21,22]}}}
const uq4=m=>!!(m&&m.uq&&UQ4[m.uq]&&(m.gup||m.gr)==='E'),uq5=m=>!!(m&&m.uq&&UQ5[m.uq]&&(m.gup||m.gr)==='L'),uqK=m=>uq5(m)?m.uq+'5':uq4(m)?m.uq+'4':m.uq,uqOf=m=>uq5(m)?UQ5[m.uq]:uq4(m)?UQ4[m.uq]:UNIQ[m.uq];
function mercSpr(m){
 if(m.uq&&UNIQ[m.uq]){const u=uqOf(m);return{url:u.img,im:GIMG(u.img)}}
 if(JW[m.job]){const q=JW[m.job];return{url:q.img,im:GIMG(q.img)}}
 const ch=chain(m.job),bp=CL[m.base].pal;let pal={h:bp.h,c:bp.c,a:bp.g,g:bp.g},wp=[];
 for(const j of ch){const p=JOBS[j].p||{};if(p.c)pal.c=p.c;if(p.g)pal.a=pal.g=p.g;if(JOBS[j].wp)wp=JOBS[j].wp}
 if(m.base==='mag')pal.a='#e8c25a';
 return hum24('m24:'+m.job,BODYOF[m.base],pal,wp.filter(w=>w!=='hat'&&w!=='hood'));
}
function blob24(key,fn){if(IMG[key])return IMG[key];const g=Array.from({length:24},()=>Array(24).fill('.'));
 for(let y=0;y<24;y++)for(let x=0;x<24;x++){const v=fn(x+.5,y+.5);if(v)g[y][x]=v}
 const o=g.map(r=>r.slice());for(let y=0;y<24;y++)for(let x=0;x<24;x++)if(g[y][x]==='.'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>g[y+b]&&g[y+b][x+a]&&g[y+b][x+a]!=='.'&&g[y+b][x+a]!=='o'))o[y][x]='o';return o}
function slime24(){if(IMG.sl24)return IMG.sl24;const g=blob24('sl',(x,y)=>{const dx=(x-12)/9.5,dy=(y-15.5)/7.5;if(y>21.5||dx*dx+dy*dy>1)return 0;if((x-9)**2+(y-12)**2<2.2)return'w';if((x-9.5)**2+(y-13)**2<6)return'l';if(y>=15&&y<=17&&(x>=8.5&&x<=10||x>=14&&x<=15.5))return'e';if(dx*dx+dy*dy>.6&&(dx>.2||dy>.3))return'C';return'c'});
 return IMG.sl24=rast('sl24',g,{o:'#173a20',c:'#4fc06a',C:'#2f8a4a',l:'#8ee8a0',w:'#ffffff',e:'#163018'})}
function bat24(){if(IMG.bt24)return IMG.bt24;const tri=(x,y,a,b,c)=>{const s=(p,q,r)=>(p[0]-r[0])*(q[1]-r[1])-(q[0]-r[0])*(p[1]-r[1]),pt=[x,y],d1=s(pt,a,b),d2=s(pt,b,c),d3=s(pt,c,a);return!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))};
 const g=blob24('bt',(x,y)=>{const body=(x-12)**2/16+(y-12)**2/20<1;if(body){if(y>9&&y<11.5&&(Math.abs(x-10.5)<.9||Math.abs(x-13.5)<.9))return'e';if(y<9&&Math.abs(x-12)<2.5&&y>6)return'c';return y>13?'C':'c'}
  if(y<7&&(Math.abs(x-9.5)<1.2||Math.abs(x-14.5)<1.2)&&y>4)return'c';
  if(tri(x,y,[9,9],[1,6],[4,16])||tri(x,y,[9,9],[4,16],[9,14])||tri(x,y,[15,9],[23,6],[20,16])||tri(x,y,[15,9],[20,16],[15,14]))return(Math.abs(x-12)>7&&y>9)?'C':'w';return 0});
 return IMG.bt24=rast('bt24',g,{o:'#140c18',c:'#6a4a7a',C:'#4a3058',w:'#8a62a0',e:'#ff4a4a'})}
function mong24(){if(IMG.mg24)return IMG.mg24;const im=new Image();im.src='assets/i/metamong.png?v=1';return IMG.mg24={im,url:'assets/i/metamong.png?v=1'}} // 몽 → 메타몽 그림
const ENB={goblin:['rog',false],skel:['war',false],orc:['war',false],dmage:['mag',true],boss:['war',false]};

/* ---------- 클래스 / 전직 ---------- */
const CL={
 war:{n:'전사',hp:130,atk:13,def:9,spd:8,crit:.05,g:[13,1.8,1.3,.35],pal:{h:'#6b3d22',c:'#8a8f99',d:'#4c5058',w:'#d8dde3',g:'#c9a13b'}},
 arc:{n:'궁수',hp:95,atk:15,def:5,spd:11,crit:.12,g:[9,2.1,.8,.5],pal:{h:'#c9893a',c:'#3f7a3a',d:'#2a5228',w:'#8a5a2b',g:'#d8c27a'}},
 rog:{n:'도적',hp:90,atk:14,def:4,spd:13,crit:.15,g:[8,2,.7,.6],pal:{h:'#2a2a35',c:'#4a3d5c',d:'#2a2236',w:'#cfd3d8',g:'#8a2a2a'}},
 mag:{n:'마법사',hp:80,atk:17,def:3,spd:9,crit:.06,g:[7,2.4,.5,.4],pal:{h:'#d8d0e0',c:'#3a4fa8',d:'#252f6b',w:'#7a5230',g:'#7ad8ff'}},
 hea:{n:'힐러',hp:90,atk:10,def:5,spd:10,crit:.04,g:[9,1.3,.8,.45],pal:{h:'#e8d26a',c:'#f0ece0',d:'#b8a88a',w:'#c9a13b',g:'#fff3a0'}}};
const J=(n,base,tier,from,role,sk,b={},wp=null,p={})=>({n,base,tier,from,role,sk,b,wp,p});
const JOBS={
 war:J('전사','war',0,null,'근접','smash',{},['sword']),
 arc:J('궁수','arc',0,null,'원거리','aim',{},['bow']),
 rog:J('도적','rog',0,null,'기습','ambush',{},['dagger']),
 mag:J('마법사','mag',0,null,'마법','bolt',{},['hat','staff']),
 hea:J('힐러','hea',0,null,'회복','heal',{},['holy']),
 knight:J('기사','war',1,'war','탱커','taunt',{hp:1.3,def:1.45},['shield','sword'],{c:'#9aa8c8',d:'#5a6688'}),
 gsword:J('대검전사','war',1,'war','광역 딜러','whirl',{atk:1.25,hp:1.1},['great'],{c:'#8a4a3a',d:'#5a2a22'}),
 fencer:J('검술사','war',1,'war','단일 딜러','double',{atk:1.15,spd:1.3,crit:.08},['sword'],{c:'#3a6a8a',d:'#244a62'}),
 xbow:J('석궁사수','arc',1,'arc','단일 고화력','pierce',{atk:1.3,spd:.9},['xbow'],{c:'#6a5a3a',d:'#4a3e26'}),
 archer:J('궁수','arc',1,'arc','연타','rapid',{atk:1.1,spd:1.2,crit:.05},['bow'],{c:'#4a8a3a',d:'#2e5e24'}),
 dual:J('듀얼블레이드','rog',1,'rog','연타 딜러','slash3',{atk:1.15,spd:1.15},['dagger'],{c:'#7a2a3a',d:'#4e1a26'}),
 thief:J('도적','rog',1,'rog','중독·치명','poison',{spd:1.2,crit:.1},['dagger','hood'],{c:'#3a4a3a',d:'#223022'}),
 thunder:J('전격 마법사','mag',1,'mag','연쇄 공격','chain',{atk:1.2,spd:1.1},['hat','staff'],{c:'#b8a830',d:'#7a6e1c',g:'#fff070'}),
 ice:J('빙결 마법사','mag',1,'mag','제어','freeze',{atk:1.15,hp:1.1},['hat','staff'],{c:'#4aa0c8',d:'#2a6a8a',g:'#d0f4ff'}),
 fire:J('화염 마법사','mag',1,'mag','광역 화력','firestorm',{atk:1.25},['hat','staff'],{c:'#b8342a',d:'#7a1e18',g:'#ffb040'}),
 priest:J('성직자','hea',1,'hea','단일 회복','purify',{atk:1.2,hp:1.1},['holy'],{c:'#f4f0e8',d:'#c9a13b'}),
 bard:J('음유시인','hea',1,'hea','전체 회복','song',{atk:1.15,spd:1.1},['lute'],{c:'#3a8a7a',d:'#245e52'}),
 music:J('악사','hea',1,'hea','버퍼','drum',{spd:1.2,hp:1.1},['lute'],{c:'#8a3a7a',d:'#5e2452'}),
 druid:Object.assign(J('드루이드','hea',1,'hea','지속 회복','grove',{hp:1.15,atk:1.15},null,{c:'#6a8a4a',d:'#3e5a2a',g:'#a8f070'}),{uq:1}),
 juggler:Object.assign(J('저글러','mag',1,'mag','다중 타격','juggle',{atk:1.15,spd:1.2},null,{c:'#7a2a2a',d:'#2a1a22',g:'#ffd070'}),{uq:1}),
 judge:Object.assign(J('심판 성직자','mag',1,'mag','성광 딜러','genesis',{atk:1.3,hp:1.1},null,{c:'#e8e0c8',d:'#2a2430',g:'#ffe070'}),{uq:1}),
 cheer:Object.assign(J('응원단장','hea',1,'hea','버퍼','pompom',{hp:1.15,spd:1.1},null,{c:'#e8e4ec',d:'#2a2a32',g:'#ffb0d8'}),{uq:1}),
 gungs:Object.assign(J('타락 궁수','arc',1,'arc','연사 딜러','ishtar',{atk:1.25,spd:1.2,crit:.05},null,{c:'#2a2232',d:'#14101a',g:'#c8a8ff'}),{uq:1}),
 samdo:Object.assign(J('삼도천 그림자','rog',1,'rog','1:1 암살','samdo',{atk:1.3,spd:1.15,crit:.12},null,{c:'#2a2228',d:'#7a1e2a',g:'#ff5a6a'}),{uq:1}),
 flameb:Object.assign(J('화염검사','war',1,'war','보스 전담 딜러','hwaryeon',{atk:1.35,hp:1.1},null,{c:'#2a2228',d:'#e8d8a8',g:'#ffa040'}),{uq:1}),
 dawn:Object.assign(J('새벽꽃 치유사','hea',1,'hea','회복·보호막','kafheal',{atk:1.2,hp:1.15},null,{c:'#e8ece4',d:'#6a8a7a',g:'#b8f0d8'}),{uq:1}),
 chainb:Object.assign(J('사슬 검사','war',1,'war','광역 제압','chainx',{atk:1.25,hp:1.15,crit:.05},null,{c:'#1e1e2e',d:'#3a4aa8',g:'#8aa0ff'}),{uq:1}),
 icewall:Object.assign(J('빙결 수호자','war',1,'war','탱커','icefort',{hp:1.45,def:1.45},null,{c:'#e8eaf4',d:'#2a2a48',g:'#a8d0ff'}),{uq:1}),
 nekosh:Object.assign(J('수정 방패 기사','war',1,'war','파티 방어','crystalw',{hp:1.4,def:1.4},null,{c:'#1e1e2e',d:'#e8eaf4',g:'#a8c8ff'}),{uq:1}),
 taoist:Object.assign(J('음양 도사','mag',1,'mag','약화·지원','yinyang',{atk:1.2,hp:1.1},null,{c:'#1e1a2a',d:'#d8d0f0',g:'#b898ff'}),{uq:1}),
 rosefist:Object.assign(J('가시 장미 권사','war',1,'war','근접 딜러','rosebarr',{atk:1.3,hp:1.2,spd:1.1},null,{c:'#f4f4f0',d:'#3a8a3a',g:'#8aff7a'}),{uq:1}),
 gunner:Object.assign(J('해적 총잡이','arc',1,'arc','포격 딜러','broadside',{atk:1.3,crit:.1},null,{c:'#2a1e1a',d:'#7a1e2a',g:'#ffc060'}),{uq:1}),
 crossk:Object.assign(J('황금 십자 기사','war',1,'war','탱커·딜러','holyguard',{hp:1.35,def:1.3,atk:1.1},null,{c:'#e8e0d0',d:'#7a1e1e',g:'#ffe080'}),{uq:1}),
 windarc:Object.assign(J('숲바람 사수','arc',1,'arc','광역 딜러','leafrain',{atk:1.25,spd:1.15},null,{c:'#4a5a2a',d:'#2a1e14',g:'#70f0a0'}),{uq:1}),
 wavebl:Object.assign(J('물결 검객','rog',1,'rog','근접 광역','whirlpool',{atk:1.3,spd:1.1,crit:.06},null,{c:'#1e1e2e',d:'#3a5ad8',g:'#80c8ff'}),{uq:1}),
 idol:Object.assign(J('보랏빛 아이돌','hea',1,'hea','회복·버퍼','encorest',{hp:1.1,spd:1.15,atk:1.1},null,{c:'#2a2232',d:'#e8e0f4',g:'#c890ff'}),{uq:1}),
 fanblade:Object.assign(J('운치 넉넉한 무사','rog',1,'rog','근접 딜러','lotusfan',{atk:1.25,spd:1.15,crit:.05},null,{c:'#f0ece4',d:'#2a2430',g:'#d8d0ff'}),{uq:1}),
 tidelance:Object.assign(J('바다의 수호자','war',1,'war','탱커','tideguard',{hp:1.24,def:1.24},null,{c:'#e8f0ff',d:'#2a3a5a',g:'#80c8ff'}),{uq:1}),
 swordmaid:Object.assign(J('근접 전사','war',1,'war','근접 딜러','rinacut',{atk:1.2,hp:1.15,def:1.1},null,{c:'#f4ece0',d:'#4a3028',g:'#ffd98a'}),{uq:1}),
 gentleguard:Object.assign(J('신사 수호자','war',1,'war','탱커','gentleward',{hp:1.24,def:1.3},null,{c:'#3a2a3a',d:'#1a1018',g:'#ffd870'}),{uq:1}),
 bearguard:Object.assign(J('곰곰 수호병','war',1,'war','탱커','bearward',{hp:1.3,def:1.21},null,{c:'#f0c8d8',d:'#5a3040',g:'#70e8b0'}),{uq:1}),
 allround:Object.assign(J('만능 서포터','hea',1,'hea','힐러·버퍼','allbless',{hp:1.1,atk:1.15,spd:1.1},null,{c:'#fff4d8',d:'#3a3a8a',g:'#ffe070'}),{uq:1}),
 teddyguard:Object.assign(J('곰돌이 수호자','war',1,'war','탱커','teddyhug',{hp:1.3,def:1.21},null,{c:'#b07a4a',d:'#4a2a18',g:'#ffd86a'}),{uq:1}),
 packguard:Object.assign(J('배낭 수호자','war',1,'war','탱커·서포트','supplydrop',{hp:1.33,def:1.18},null,{c:'#8a5a30',d:'#3a2010',g:'#ffd070'}),{uq:1}),
 crusader:Object.assign(J('광전사','war',1,'war','딜러·탱커','holysmash',{hp:1.18,atk:1.15,def:1.09},null,{c:'#e8e0d0',d:'#7a1a1a',g:'#ffb040'}),{uq:1}),
 sproutguard:Object.assign(J('새싹 수호자','war',1,'war','탱커','sproutward',{hp:1.36,def:1.15},null,{c:'#a8d040',d:'#3a5a18',g:'#d8ff70'}),{uq:1}),
 moonguard:Object.assign(J('월광 수호병','war',1,'war','탱커','moonstrike',{hp:1.3,def:1.24},null,{c:'#e8e0f8',d:'#4a2a8a',g:'#ffe070'}),{uq:1}),
 crimguard:Object.assign(J('홍염 방패병','war',1,'war','탱커','crimsonwave',{hp:1.33,def:1.27},null,{c:'#ff6a6a',d:'#6a1020',g:'#ffd070'}),{uq:1}),
 labguard:Object.assign(J('연구소장 대머리','mag',1,'mag','탱커','labinvent',{hp:1.3,def:1.24},null,{c:'#c890ff',d:'#3a2050',g:'#ffd070'}),{uq:1}),
 aquaknight:Object.assign(J('청류 창기사','war',1,'war','탱커·힐러','aquaspear',{hp:1.21,def:1.15,atk:1.03},null,{c:'#7ac8ff',d:'#1a3a8a',g:'#e0f4ff'}),{uq:1}),
 cheerleader:Object.assign(J('치어리더','mag',1,'mag','딜러·버퍼','specialcheer',{atk:1.15,spd:1.2},null,{c:'#ffd84a',d:'#8a6a10',g:'#fff2a0'}),{uq:1}),
 lazyman:Object.assign(J('잉여맨','hea',1,'hea','서포터(변칙)·초월 3 각성','lazynap',{hp:1.1},null,{c:'#c8a0ff',d:'#5a3a8a',g:'#f0e0ff'}),{uq:1}),
 shadowagent:Object.assign(J('그림자 요원','arc',1,'arc','원거리 딜러·표식','shadowfinale',{atk:1.18,spd:1.12,crit:0.072},null,{c:'#2a1a34',d:'#120818',g:'#d070ff'}),{uq:1}),
 dreampainter:Object.assign(J('꿈을 그리는 화가','mag',1,'mag','광역 딜러·버퍼','rainbowcanvas',{atk:1.35,spd:1.15,crit:.08},null,{c:'#efe8ff',d:'#3a3a9a',g:'#b8a8ff'}),{uq:1}),
 beachhero:Object.assign(J('비치 히어로','arc',1,'arc','원거리 광역','summerwave',{atk:1.18,spd:1.12,crit:0.048},null,{c:'#bfe6ff',d:'#2a5aa8',g:'#70d0ff'}),{uq:1}),
 fandancer:Object.assign(J('부채춤 무희','rog',1,'rog','광역 딜러·지원','fandance',{atk:1.3,spd:1.25,crit:.1},null,{c:'#ffe0ec',d:'#7a2a8a',g:'#ffb0d8'}),{uq:1}),
 foxlancer:Object.assign(J('여우의 창술사','war',1,'war','근접 딜러','foxwind',{atk:1.18,spd:1.12,crit:0.048},null,{c:'#f4f0f8',d:'#4a2a6a',g:'#80f0a0'}),{uq:1}),
 shrinemiko:Object.assign(J('신령의 무녀','hea',1,'hea','공격력 버프','sakurablessing',{atk:1.15,hp:1.15},null,{c:'#fff0f4',d:'#b02a3a',g:'#ffb0d0'}),{uq:1}),
 lilyblade:Object.assign(J('백합 검의 기사','war',1,'war','근접 딜러','lilyoath',{atk:1.18,hp:1.09,crit:0.048},null,{c:'#e8ecf4',d:'#2a3a8a',g:'#7aa8ff'}),{uq:1}),
 ninefox:Object.assign(J('구미호 술사','mag',1,'mag','광역 마법·매혹','foxfan',{atk:1.4,spd:1.15,crit:.1},null,{c:'#e8e4f4',d:'#3a3070',g:'#a8a0ff'}),{uq:1}),
 forestarcher:Object.assign(J('숲의 궁수','arc',1,'arc','원거리 딜러','rapidshot',{atk:1.18,spd:1.18,crit:0.072},null,{c:'#7a9a50',d:'#2a3a18',g:'#90f060'}),{uq:1}),
 shadowassn:Object.assign(J('그림자 암살자','rog',1,'rog','근접 딜러','shadowmark',{atk:1.18,spd:1.15,crit:0.09},null,{c:'#3a2050',d:'#140a20',g:'#c070ff'}),{uq:1}),
 heartsnip:Object.assign(J('하트 저격수','arc',1,'arc','저격 딜러','heartshot',{atk:1.3,spd:1.1,crit:.12},null,{c:'#5a1a2a',d:'#2a0a14',g:'#ff6a8a'}),{uq:1}),
 angelheal:Object.assign(J('천사 힐러','hea',1,'hea','힐러','angelbless',{hp:1.1,atk:1.1,spd:1.05},null,{c:'#fff4e0',d:'#c8a050',g:'#ffe27a'}),{uq:1}),
 spadejack:Object.assign(J('스페이드 도적','rog',1,'rog','광역 딜러','spadeace',{atk:1.35,spd:1.25,crit:.15},null,{c:'#8a7cf0',d:'#1c1638',g:'#c8c0ff'}),{uq:1}),
 goldbard:Object.assign(J('황금 음유시인','mag',1,'mag','광역 딜러','goldmelody',{atk:1.35,spd:1.1,crit:.1},null,{c:'#f0c050',d:'#3a2410',g:'#ffe27a'}),{uq:1}),
 docheal:Object.assign(J('치유의 의사','hea',1,'hea','힐러','doccure',{hp:1.15,atk:1.15},null,{c:'#f4f4f0',d:'#3a4a3a',g:'#a8ff6a'}),{uq:1}),
 starseraph:Object.assign(J('별빛의 대천사','mag',1,'mag','광역 딜러','starfall',{atk:1.4,spd:1.1,crit:.1},null,{c:'#3a2a7a',d:'#f0e8ff',g:'#ffe0a0'}),{uq:1}),
 headnurse:Object.assign(J('수간호사','hea',1,'hea','힐러·서포터','nursecare',{hp:1.15,atk:1.2},null,{c:'#ffd0e0',d:'#8a3a5a',g:'#ff9ac0'}),{uq:1}),
 fieldfixer:Object.assign(J('현장 수리공','war',1,'war','탱커','barricade',{hp:1.3,def:1.24},null,{c:'#7a6a9a',d:'#3a2a4a',g:'#ffc830'}),{uq:1}),
 smileheal:Object.assign(J('항상 웃는 힐러','hea',1,'hea','힐러','warmcheer',{hp:1.1,atk:1.15,spd:1.05},null,{c:'#ffe0ea',d:'#7a4a4a',g:'#ff9ac8'}),{uq:1}),
 photonblade:Object.assign(J('광자 검사','war',1,'war','근접 딜러','photonslash',{atk:1.18,spd:1.09,crit:0.048},null,{c:'#e8e4f4',d:'#3a2a5a',g:'#b050ff'}),{uq:1}),
 lorekeeper:Object.assign(J('잡학의 학자','mag',1,'mag','서포터·약화','studylog',{atk:1.15,hp:1.1,spd:1.1},null,{c:'#4a2a7a',d:'#2a1a3a',g:'#ffd86a'}),{uq:1}),
 idolheal:Object.assign(J('무대 위의 아이돌','hea',1,'hea','힐러','starlive',{hp:1.15,atk:1.3,spd:1.1},null,{c:'#2a1a4a',d:'#f0e8ff',g:'#c8a0ff'}),{uq:1}),
 paradeguard:Object.assign(J('퍼레이드 지휘자','war',1,'war','탱커','paradefinale',{hp:1.45,def:1.35},null,{c:'#5a2a8a',d:'#f8f0ff',g:'#ffd060'}),{uq:1}),
 balloonsup:Object.assign(J('풍선 응원단','hea',1,'hea','서포터','balloonparty',{hp:1.08,atk:1.12,spd:1.05},null,{c:'#3a7ad0',d:'#f4f8ff',g:'#ffd040'}),{uq:1}),
 dreamparade:Object.assign(J('꿈의 퍼레이더','hea',1,'hea','서포터·버퍼','dreamcastle',{hp:1.1,atk:1.12},null,{c:'#8a1a2a',d:'#f4ece0',g:'#ffd060'}),{uq:1}),
 studybuff:Object.assign(J('열공 대학생','hea',1,'hea','서포터·버퍼','campusfest',{hp:1.1,atk:1.2,spd:1.1},null,{c:'#2a2a4a',d:'#f0ece0',g:'#c8a0ff'}),{uq:1}),
 gymguard:Object.assign(J('체육부 주장','war',1,'war','탱커','fulltackle',{hp:1.5,def:1.35},null,{c:'#2a3a7a',d:'#f4f4f0',g:'#ffd040'}),{uq:1}),
 angelguard:Object.assign(J('하늘의 수호자','hea',1,'hea','서포터·수호','sanctuary',{hp:1.15,atk:1.15,spd:1.05},null,{c:'#f8f0e0',d:'#c8a050',g:'#ffe27a'}),{uq:1}),
 beatrapper:Object.assign(J('언더그라운드 래퍼','mag',1,'mag','광역 딜러','showtime',{atk:1.35,spd:1.12,crit:.1},null,{c:'#3a1a5a',d:'#e8e0f4',g:'#d060ff'}),{uq:1}),
 cluesleuth:Object.assign(J('신출내기 탐정','mag',1,'mag','딜러','culprit',{atk:1.18,crit:.06},null,{c:'#4a3420',d:'#f4e8d4',g:'#ffcf4a'}),{uq:1}),
trotstar:Object.assign(J('트로트 신동','mag',1,'mag','광역 딜러','trotfest',{atk:1.18,spd:1.05},null,{c:'#5a3a10',d:'#fff4d8',g:'#ff7ad8'}),{uq:1}),
gamerpro:Object.assign(J('게임 고수','mag',1,'mag','광역 딜러','gameover',{atk:1.18,spd:1.06},null,{c:'#2a1a4a',d:'#f0e8ff',g:'#b46cff'}),{uq:1}),
chefcook:Object.assign(J('요리왕','war',1,'war','근접 딜러','chefblast',{atk:1.15,hp:1.08},null,{c:'#5a1a1a',d:'#fff4ee',g:'#ff7a28'}),{uq:1}),
forestarcher:Object.assign(J('숲의 사수','arc',1,'arc','원거리 딜러','arrowrain',{atk:1.18,crit:.06},null,{c:'#1e3a1a',d:'#eef8e4',g:'#6ee04a'}),{uq:1}),
moonheal:Object.assign(J('달빛 마법소녀','hea',1,'hea','전체 회복','moonsong',{atk:1.15,hp:1.08},null,{c:'#3a2a5a',d:'#fff8f0',g:'#c8a8ff'}),{uq:1}),
cupidfake:Object.assign(J('짝퉁 하트궁수','arc',1,'arc','원거리 딜러','fakeheart',{atk:1.18,spd:1.04},null,{c:'#4a1020',d:'#fff0ee',g:'#ff5a5a'}),{uq:1}),
tuxshot:Object.assign(J('턱시도 총잡이','arc',1,'arc','원거리 딜러','tuxvolley',{atk:1.18,crit:.06},null,{c:'#1a1a1a',d:'#f4f4f4',g:'#ffd36a'}),{uq:1}),
cybertank:Object.assign(J('사이버 탱커','war',1,'war','탱커','overdrive',{hp:1.42,def:1.33},null,{c:'#2a1a3a',d:'#ff6ae0',g:'#b070ff'}),{uq:1}),
mirrorguard:Object.assign(J('반사의 수호자','war',1,'war','탱커','fullreflect',{hp:1.4,def:1.35},null,{c:'#3a2a5a',d:'#f0ecff',g:'#b89cff'}),{uq:1}),
sharkguard:Object.assign(J('상어 수호자','war',1,'war','탱커','sharkrush',{hp:1.45,def:1.3,atk:1.05},null,{c:'#1a2e5a',d:'#e8f2ff',g:'#4aa8ff'}),{uq:1}),
bridesong:Object.assign(J('축복의 신부','hea',1,'hea','전체 회복','eternalvow',{atk:1.25,hp:1.12},null,{c:'#5a2a4a',d:'#fff0f8',g:'#ff9ad0'}),{uq:1}),
windblade:Object.assign(J('바람의 검사','rog',1,'rog','근접 딜러','stormflash',{atk:1.35,spd:1.18,crit:.12},null,{c:'#10302a',d:'#e8f4f0',g:'#3ee8a8'}),{uq:1}),
bananaking:Object.assign(J('바나나의 왕','arc',1,'arc','딜러','bananatime',{atk:1.35,spd:1.1,crit:.1},null,{c:'#5a4000',d:'#fff4c0',g:'#ffd23a'}),{uq:1}),
magicpierrot:Object.assign(J('마술 삐에로','arc',1,'arc','딜러','clownfinale',{atk:1.35,spd:1.12,crit:.1},null,{c:'#3a1658',d:'#f2e2ff',g:'#b06bff'}),{uq:1}),
bloomsage:Object.assign(J('꽃을 피우는 현자','hea',1,'hea','힐러','lifebloom',{hp:1.15,atk:1.3,spd:1.1},null,{c:'#f4ecdc',d:'#3a5a2a',g:'#ff9ad0'}),{uq:1}),
butterfae:Object.assign(J('나비의 요정','mag',1,'mag','딜러','fairyfest',{atk:1.18,spd:1.06},null,{c:'#e8d8ff',d:'#5a3a8a',g:'#c8a0ff'}),{uq:1}),
theorist:Object.assign(J('지식 탐구자','mag',1,'mag','딜러','grandtheory',{atk:1.18,crit:.05},null,{c:'#2a2a5a',d:'#f4ead4',g:'#a880ff'}),{uq:1}),
northduke:Object.assign(J('북부대공','war',1,'war','근접 딜러','dukedance',{atk:1.16,hp:1.06},null,{c:'#1a2050',d:'#f4f0e8',g:'#6aa0ff'}),{uq:1}),
bubblesage:Object.assign(J('거품 마법사','mag',1,'mag','서포터','bubbleburst',{hp:1.08,atk:1.12,spd:1.04},null,{c:'#3a3050',d:'#f0eaff',g:'#9ad8ff'}),{uq:1}),
techblade:Object.assign(J('테크웨어 리더','rog',1,'rog','근접 딜러','lockon',{atk:1.16,spd:1.1},null,{c:'#2a2030',d:'#e8e0f0',g:'#c070ff'}),{uq:1}),
a20porter:Object.assign(J('A20 라이트 포터','hea',1,'hea','서포터·버퍼','a20boost',{hp:1.12,atk:1.15,spd:1.1},null,{c:'#e8f4ff',d:'#1a4a8a',g:'#4ab8ff'}),{uq:1}),
ramenchef:Object.assign(J('라면 마스터','mag',1,'mag','광역 딜러','ramenpower',{atk:1.35,spd:1.06,crit:.08},null,{c:'#5a1010',d:'#fff0e8',g:'#ff5a28'}),{uq:1}),
frostmage:Object.assign(J('혹한의 얼음마법사','mag',1,'mag','광역 딜러','frostblizzard',{atk:1.35,spd:1.08,crit:.1},null,{c:'#1c2a5a',d:'#e4eefc',g:'#7ac8ff'}),{uq:1}),
 hanbokguard:Object.assign(J('꽃부채 사절','war',1,'war','탱커','moonfeast',{hp:1.45,def:1.4},null,{c:'#3a2a5a',d:'#fff0f4',g:'#ffb0d0'}),{uq:1}),
 baldtective:Object.assign(J('돋보기 탐정','mag',1,'mag','단일 딜러','bigdeduce',{atk:1.35,spd:1.1,crit:.12},null,{c:'#2a3468',d:'#c8c0d0',g:'#ffd860'}),{uq:1}),
 dinofriend:Object.assign(J('인형 투척수','mag',1,'mag','광역 딜러','dinofriends',{atk:1.35,spd:1.1,crit:.08},null,{c:'#6a8ae0',d:'#f4f0ff',g:'#ffd850'}),{uq:1}),
 officeguard:Object.assign(J('서류가방 수호자','war',1,'war','탱커','ironapprove',{hp:1.5,def:1.4},null,{c:'#3a2a4a',d:'#e8b860',g:'#a070ff'}),{uq:1}),
 stagedagger:Object.assign(J('무대의 단검','rog',1,'rog','근접 딜러','stagepeak',{atk:1.35,spd:1.18,crit:.12},null,{c:'#2a2030',d:'#7a1838',g:'#ff4a70'}),{uq:1}),
 fistguard:Object.assign(J('불꽃 격투가','war',1,'war','탱커·딜러','groundfist',{hp:1.42,def:1.25,atk:1.15},null,{c:'#f4ece8',d:'#8a1c28',g:'#ff7a30'}),{uq:1}),
 ribbondance:Object.assign(J('리본 무희','rog',1,'rog','근접 광역','curtaincall',{atk:1.3,spd:1.25,crit:.1},null,{c:'#ffd0e4',d:'#c0608a',g:'#ff9ac8'}),{uq:1}),
 thunderboard:Object.assign(J('번개 스케이터','rog',1,'rog','근접 광역','thundergrind',{atk:1.32,spd:1.25,crit:.08},null,{c:'#2a50c0',d:'#3a3438',g:'#ffd840'}),{uq:1}),
 swordknight:Object.assign(J('근접 전사','war',1,'war','근접 딜러','kailcut',{atk:1.25,hp:1.15,def:1.05},null,{c:'#f4ece0',d:'#3a2a24',g:'#ffd98a'}),{uq:1}),
 dragonfist:Object.assign(J('용의 권법가','war',1,'war','근접 딜러','dragonfist',{atk:1.18,hp:1.06},null,{c:'#f0b020',d:'#3a2a20',g:'#ffd040'}),{uq:1}),
 rainarc:Object.assign(J('장난꾸러기 궁수','arc',1,'arc','원거리 딜러','raindrops',{atk:1.2,spd:1.2},null,{c:'#e8c040',d:'#3a4a8a',g:'#80c8ff'}),{uq:1}),
 pollyh:Object.assign(J('어리버리한 치유사','hea',1,'hea','치유·서포터','pollyheal',{hp:1.15,atk:1.15},null,{c:'#5a6a3a',d:'#f0ece0',g:'#b8f070'}),{uq:1}),
 rosemage:Object.assign(J('장미의 마도사','mag',1,'mag','마법 딜러','rosebloom',{atk:1.25,spd:1.1},null,{c:'#5a1a24',d:'#2a1014',g:'#ff6a8a'}),{uq:1}),
 clubber:Object.assign(J('명청한 돌격병','war',1,'war','근접 딜러','groundpound',{atk:1.15,hp:1.12},null,{c:'#7a5a3a',d:'#4a3020',g:'#ffd060'}),{uq:1}),
 monk:Object.assign(J('수도사','war',1,'war','탱커','vow',{hp:1.4,def:1.5},null,{c:'#2a2a3a',d:'#c8c0a8',g:'#a8b8ff'}),{uq:1}),
 verdict:Object.assign(J('대심판관','mag',2,'judge','성광 딜러','genesis2',{atk:1.45,hp:1.2},null,{c:'#f0e8d0',d:'#2a2430',g:'#ffe070'}),{uq:1,aw:'tissue'}),
 stargaze:Object.assign(J('별의 가인','hea',2,'bard','회복·버퍼','starharp2',{atk:1.3,hp:1.15,spd:1.1},null,{c:'#3a3a8a',g:'#c8d8ff'}),{uq:1,aw:'mudi'}),
 saint:Object.assign(J('성역의 수호성자','war',2,'monk','탱커','vow2',{hp:1.6,def:1.7},null,{c:'#2a2a3a',d:'#e8e0c8',g:'#c8d8ff'}),{uq:1,aw:'noel'}),
 dancer:J('댄서','hea',1,'hea','회복·버퍼','dance',{spd:1.25,atk:1.1},null,{c:'#3a2e4a',d:'#1e1828',g:'#c8a8ff'}),
 paladin:J('성기사','war',2,'knight','탱커','wall',{hp:1.3,def:1.35,atk:1.1},null,{c:'#d8dce8',d:'#c9a13b'}),
 berserk:J('버서커','war',2,'gsword','광역 딜러','rage',{atk:1.3,hp:1.15},null,{c:'#a82a22'}),
 smaster:J('검성','war',2,'fencer','단일 딜러','issen',{atk:1.3,spd:1.15,crit:.1},null,{c:'#2a4a7a',g:'#ffe070'}),
 siege:J('공성 사수','arc',2,'xbow','광역 화력','blast',{atk:1.3},null,{g:'#ff8a3a'}),
 sniper:J('명사수','arc',2,'archer','연타','rain',{atk:1.2,spd:1.15,crit:.1},null,{c:'#2e6e3a',g:'#ffe070'}),
 bmaster:J('블레이드 마스터','rog',2,'dual','연타 딜러','storm',{atk:1.25,spd:1.15},null,{c:'#a8283a'}),
 assassin:J('암살자','rog',2,'thief','처형','assassinate',{atk:1.25,crit:.15},null,{c:'#1e1e26',d:'#101016'}),
 tgod:J('뇌신','mag',2,'thunder','연쇄 공격','thunderfall',{atk:1.3,spd:1.1},null,{c:'#e8d040'}),
 frost:J('서리군주','mag',2,'ice','제어','blizzard',{atk:1.25,hp:1.15},null,{c:'#a8e0f4',d:'#4a8ab0'}),
 archmage:J('대마도사','mag',2,'fire','광역 화력','meteor',{atk:1.35},null,{c:'#6a1414',g:'#ffd040'}),
 bishop:J('대주교','hea',2,'priest','단일 회복','revive',{atk:1.25,hp:1.15},null,{d:'#e8c25a',g:'#ffffff'}),
 bmast:J('음유대가','hea',2,'bard','전체 회복','epic',{atk:1.25,spd:1.1},null,{c:'#2a9a8a'}),
 diva:J('무대의 별','hea',2,'dancer','회복·버퍼','finale',{spd:1.3,atk:1.2,hp:1.1},null,{c:'#4a2e6a',d:'#24183a',g:'#ffd0ff'}),
 maestro:J('궁정악장','hea',2,'music','버퍼','encore',{spd:1.25,hp:1.15},null,{c:'#a82a8a',g:'#ffe070'})};
const chain=j=>{const a=[];while(j){a.unshift(j);j=JOBS[j].from}return a};
const SK5={kail:'starsword',rina:'lilyblade'}; /* ★5가 되면 직업은 그대로, 궁극기만 바뀜 */
const skillsOf=m=>chain(m.job).map((j,i,a)=>i===a.length-1&&uq5(m)?SK5[m.uq]:JOBS[j].sk);
/* ---------- 기벽: 용병마다 하나둘씩 타고나는 성격 (좋은 것·나쁜 것·양면) ---------- */
const QK={
 tough:{n:'강철 피부',g:1,d:'방어 +15%'},swift:{n:'날랜 발',g:1,d:'속도 +15%'},brute:{n:'괴력',g:1,d:'공격 +12%'},lucky:{n:'행운아',g:1,d:'치명타 +6%'},
 glutton:{n:'대식가',g:1,d:'식당 요리 효과 1.5배 (자신만)'},stubborn:{n:'불굴',g:1,d:'최대 체력 +8%'},forager:{n:'채집가',g:1,d:'출전하면 약초가 더 자주 나와요'},
 glass:{n:'유리 몸',g:0,d:'최대 체력 -12%'},coward:{n:'겁쟁이',g:0,d:'체력 30% 이하면 공격 -30%'},clumsy:{n:'덜렁이',g:0,d:'공격 -5% · 치명타 -4%'},
 jinx:{n:'불운아',g:0,d:'치명타 -5%'},sloth:{n:'굼벵이',g:0,d:'속도 -15%'},hothead:{n:'다혈질',g:2,d:'공격 +15% · 방어 -15%'}};
const UQQK={bubblem:['lucky','tough'],cyber:['stubborn','tough'],sonnet:['lucky','focus'],bfairy:['lucky','swift'],scholarb:['focus','lucky'],duke:['stubborn','brute'],techw:['swift','focus'],a20:['swift','lucky'],pierrot:['lucky','swift'],sherlock:['focus','lucky'],trot:['lucky','glutton'],gamer:['focus','swift'],chefb:['glutton','tough'],archb:['swift','focus'],moonmg:['lucky','tough'],cupid:['lucky','brute'],tuxgun:['focus','stubborn'],reflect:['tough','stubborn'],shark:['tough','glutton'],wbride:['lucky','focus'],windsw:['swift','brute'],banana:['lucky','glutton'],ramen:['glutton','focus'],icemage:['focus','swift'],detect:['lucky','swift'],dino:['lucky','glutton'],brief:['tough','stubborn'],san:['brute','swift'],fight:['tough','brute'],ballet:['swift','lucky'],skate:['swift','brute'],ai:['lucky','swift'],parade:['tough','stubborn'],balloon:['lucky','glutton'],lotteb:['lucky','forager'],uniform:['lucky','swift'],gym:['tough','brute'],angel4:['lucky','tough'],rapper:['brute','swift'],hanbok:['tough','lucky'],raphael:['lucky','swift'],nurse:['lucky','tough'],fixer:['tough','stubborn'],smile:['lucky','glutton'],mech:['brute','swift'],scholar:['lucky','forager'],allr:['lucky','swift'],teddy:['tough','stubborn'],pack:['tough','forager'],crus:['brute','tough'],sprout:['tough','lucky'],moon:['tough','swift'],crim:['tough','brute'],labd:['tough','focus'],aqua:['tough','lucky'],cheer:['lucky','focus'],lazy:['tough','lucky'],agent:['lucky','focus'],shushu:['lucky','swift'],beach:['swift','glutton'],dancer:['swift','lucky'],spear:['swift','brute'],miko:['lucky','tough'],knight3:['brute','swift'],gumiho:['lucky','swift'],butler:[],bear:[],fairy:[],assn:[],bluff:[],seokju:[],angel:['lucky','tough'],jeogyeok:['lucky','swift'],doctor:['lucky','tough'],nerio:['tough','lucky'],rina:['swift','lucky'],kail:['brute','tough'],mudi:['stubborn','lucky'],doya:['brute','hothead'],rafa:['lucky','glutton'],tete:['swift','lucky'],ember:['brute','hothead'],sylvi:['forager','lucky'],baldo:['tough','stubborn'],tissue:['lucky','brute'],noel:['tough','stubborn'],cutie:['glutton','lucky'],gungsung:['swift','hothead'],doyun:['swift','lucky'],yong:['brute','hothead'],bitdol:['swift','clumsy'],polly:['lucky','clumsy'],rose:['lucky','hothead'],grok:['brute','glutton'],pirate:['brute','hothead'],chunsam:['tough','stubborn'],chunbae:['swift','lucky'],minsik:['swift','brute'],banjjak:['lucky','glutton'],chunsik:['swift','brute'],ber:['brute','stubborn'],kafne:['lucky','tough'],chain:['brute','stubborn'],kokyo:['tough','stubborn'],neko:['tough','lucky'],talis:['swift','lucky'],bride:['brute','hothead']};
/* 용병 등급: 일반 < 희귀 < 영웅 < 전설(특별 용병) */
const GRADE={C:{n:'★1',c:'#9a948a',m:.95},N:{n:'★2',c:'#b8b0a4',m:1},R:{n:'★3',c:'#5ab0f0',m:1.06},E:{n:'★4',c:'#c07ae8',m:1.12},L:{n:'★5',c:'#ffb040',m:1.3}};
const GRADE_ODDS={basic:{R:.22,E:.04},elite:{R:.45,E:.18}};
function rollGrade(kind){const o=GRADE_ODDS[kind]||GRADE_ODDS.basic,tb=typeof S!=='undefined'&&S&&S.fac?Math.max(0,(S.fac.tavern||1)-1):0,E=o.E+.02*tb,Rr=o.R+.04*tb,r=Math.random();return r<E?'E':r<E+Rr?'R':(kind!=='elite'&&Math.random()<.3?'C':'N')}
const GRD={C:'★1 · 체력·공격·방어 -5%',N:'★2 · 기본 능력치',R:'★3 · 체력·공격·방어 +6%',E:'★4 · 체력·공격·방어 +12%',L:'★5 · 특별 용병 전용 · 체력·공격·방어 +15%, 속도 +10%, 치명타 +3%'};
const grHtml=m=>{const g=GRADE[m.gr||'N'];return`<span class="gr" data-tip="${GRD[m.gr||'N']}" style="color:${g.c};border-color:${g.c}88">${g.n}</span>`};
const hasQ=(m,k)=>!!(m&&m.qk&&m.qk.includes(k));
function lpRoll(base,q){if(base==='rog'&&Math.random()<.2&&!q.includes('lockpick'))q.push('lockpick');return q}
const LPR={C:.3,N:.35,R:.5,E:.65,L:.8};
function rollQuirks(){return [];const r=Math.random(),n=r<.05?0:r<.75?1:2,ks=Object.keys(QK).filter(k=>!QK[k].sp),out=[];
 while(out.length<n){const good=Math.random()<.55,pool=ks.filter(k=>(good?QK[k].g!==0:QK[k].g!==1)&&!out.includes(k));out.push(pick(pool))}return out}
const qkHtml=m=>(m.qk||[]).map(k=>`<span class="qk q${QK[k].g}" data-tip="${QK[k].n} — ${QK[k].d}${QK[k].g===0?' (나쁜 기벽 · 연금술사의 교정약으로 없앨 수 있어요)':QK[k].g===2?' (장단점이 함께 있는 기벽)':''}">${QK[k].n}</span>`).join('');
