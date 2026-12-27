const CASTP={1:['sheart','sdia','card'],2:['sheart','sspade','card','hound'],3:['sdia','sclub','clockrab','teacup'],4:['clockrab','teacup','knight','ghost'],5:['knight','rook','cgrim','ghost','sspade'],6:['rook','cgrim','knight']};
const CASTG={"1":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000111110000000000000000000000000000000000000000","000111110000000000000000000000000000000000000000","000111110000000000000000000000000000000000000000","000111110000000000000111111000000000000000000000","000111110000000000000111111000000000000000010000","000111110000000000000111111000000000000011111000","000111110000000000000111111000000000001111111100","000111111100000000000111111000000000011111111000","000111111110011111111111111111111110011111111000","000111111110011111111111111111111110011111111000","000111111111100111111111111111111001111111111000","000111111111100111111111111111111001111111111000","000111111111100111111111111111111001111111111000","000000011111100111111111111111111001111110000000","000000001111110111111111111111111011111100000000","000000000001111111111111111111111111100000000000","000000000001110011111111111111110011100000000000","000000000001110001111111111111110011100000000000","000000000001110001111111111111110011100000000000","000000111111110001111111111111110011111111000000","000011111111111011000011110000110111111111110000","000011111111111111000011110000111111111111111000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000"],"st":[24,29],"ex":[24,7]},"2":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000010000","000000111000000001111111111111000000000011111000","000001111000000001111111111111000000011111111100","000101111000000001110000000111000000011111111100","000111111111111111110000000111000000001111111100","001111111111111111110000000111000000001111111100","001111000000000000000111111111000000001111111100","001111000000000000000111111111000001101111111100","001111000000000000000100001111000001111111110000","001111110000000000000100000111000001111111110000","001111110000000000000000000111111111111111110000","001111111111111111000000000111111111111100000000","001111111111111111101100000111111111111100000000","001111111111111111101110011110001100000000000000","000000000000011110011111111100001100000000000000","000000000000011110011111111111001100000000000000","000000000000011110011111111111101111111110011100","000000000000011111111111100011100000000010011100","000011111110011111111111100011100000000010011100","000011111111111111111111100011100000000010011100","000111111111111111111111111111100000000011111100","000111111000000000000000001111100001111111111100","000111110000000000000000001111111111111111111100","000111110000000000000000001111111111111111111100","000111110000000000000000000000000000000000000000","000111110000000000000000000000000000000000000000","000011110000000000000000000000000000000000000000"],"st":[3,26],"ex":[43,5]},"3":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000011111000000000000000000000000000000111110000","000011111111011100011111111111001110111111110000","000011101111011100111111111111001110111101110000","000111101111011100111111111111001110111101111000","001111101111011111111111111111111110111101111100","001111100100011111111111111111111111100000111100","001111000000111111111111111111111111000000111100","001111000000111111111111111111111111000000111100","001111000000111100111111111111001111000000111100","001111110011111100111111111111001111100011111100","001111111111101100111111111111001100000111111100","000001111000001100111111111111001100000111100000","000001111000001100111111111111001100000111100000","000111111110001110111111111111111100000111111100","000111111111111111101111111111111111111111111100","000111111111111111101111111100111111111000000000","000111111011111111101111111100111111111000000000","000111111001110111001111111100111111100000000000","000111111000000000001111111100000000000000000000","000111111000000000001111111100000000000000000000","000111111000000000001111111100000000000000000000","000111111000000000001111111100000000000000000000","000111111000000000001111111100000000000000000000","000011110000000000001111111100000000000000000000"],"st":[3,26],"ex":[24,14]},"4":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000011110000","000000000000000000000000000000000000000011110000","000000000000000000000000000000000000000011110000","000000000000000111111111111111110000001011111000","000000000000000111111111111111111000001011110000","000000000000000111110000000011111000011111111100","000011111111111111110000000011111111111111111100","001111111111111111110000000001111111111111111100","001111111111111110000000000000011111000001111100","001111000000000010000000000000000011000000111100","001111000000000010000000000000000011000000111100","001111000000000010000000000000000011000000111100","001111000000001110000000000000011111000000111100","001111000000001110000000000000011111100000111100","001111100000010010000000000000011111100001111100","001111111111110010000000000000011111111111111100","001111111111110010000000000000011110000111111100","000000000011111111111111111111111110000111111100","000000000011111111111111111111111110000111111100","000000000011111111111111111111111110001111111000","000000000011111111111111111111111111111111111000","001111111111100000001111111111000001111011110000","001111111111100000001111111111000000011011110000","001111111111100000000111111111000000011011110000","001111111111100001111111111111111111111011110000","001111111100000001111111111111111111111011110000","001111111100000001111111111111111111110011110000","000111111000000000111111111111111111000000000000","000000000000000000000000000000000000000000000000"],"st":[43,27],"ex":[43,5]},"5":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000011110000","000000000000000000000000000000000000000011110000","000000000000000000000000000000000000000011110000","000000000000010011111111111111111111101011111000","000000000000010011111111111111111111111011110000","000011000000110011111111111111111111111111111100","000011000000110011111111111111111111111111111100","001111111111111111111000000001111100000000011100","001111111111111111111000000001100100000000011100","001111111111111111111000000001100100000000011100","001001111111000000000000000000100100000000011100","001001111110000000000000000000110100000000011100","001001111110000000000000000000111111111111111100","001111111110000000000000000000111111111111111100","001111111111111111111111111111111111111111111100","001111111111111111111111111111111111100111111100","001111111111111111111111111111111111100111111100","001111111111111111111111111111111111100111111100","000111111110000000011111000000000001100111111100","000111110110000000010011000000000001111111111100","000111110110000000010011000000000001111111111100","000111110110000000110011000000000001111111111100","000111110111111111111111111111111111111111111000","000111110111111111111111111111111111111110000000","000111110111111111111111111111111111111110000000","000111110111111111111111111111111111111110000000","000011111111111111111111111111111111111111110000","000000000000000000001000000101000000010000000000","000000000000000000000000000000000000000000000000"],"st":[3,27],"ex":[43,5]},"6":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000011110011111111111111110011110000000000","000000000111110011111111111111110011111000000000","000111111111110011111111111111110011111111111000","001111111111111111111111111111111111111111111100","001111111111111111111111111111111111111111111100","001111111111001111111111111111111100111111111100","001111111111001111111111111111111100111111111000","000011111111001111111111111111111100111111110000","000011111111001111111111111111111100111111110000","000011111111111111111111111111111111111111110000","000011111111111110000011110000011111111111110000","000011111111111110000011110000011111111111110000","000111111111111110000011110000011111111111111000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000011110000000000000000000000"],"st":[24,29],"ex":[24,16]}};
const MARTP={1:['mcart','mbanana','mbag','mbox'],2:['mcart','mbox','mramen','mreg','mslime','mbag'],3:['mramen','mreg','mfreeze','mice','mrec','mscale','mslime']};
function genFloor(){if(D&&D.floor>1)SFX.play('portal');if(D){D.drops=[];D.hz=[];D.curse=null;D.bfx=null;D.pfx=null;D.bst=null;D.pyre=null;D.phx=null;D.drg=null;D.ufx=null;D.trees=[];D.harp=null;D.hfx=null;D.gfx=null}
 const MGD=D.mart?martGrid():null,g=MGD?MGD.g:openMap(),W=g[0].length,H=g.length,stx=MGD?MGD.st[0]:R(3,6),sty=MGD?MGD.st[1]:R(3,6);
 if(!MGD)for(let y=sty-2;y<=sty+2;y++)for(let x=stx-2;x<=stx+2;x++)g[y][x]=0;
 const carve=(tx,ty)=>{let x=stx,y=sty,k=0;while((x!==tx||y!==ty)&&k++<600){if(Math.random()<.7){if(Math.random()<.5&&x!==tx)x+=Math.sign(tx-x);else if(y!==ty)y+=Math.sign(ty-y);else x+=Math.sign(tx-x)}else{x=Math.max(2,Math.min(W-3,x+R(-1,1)));y=Math.max(2,Math.min(H-3,y+R(-1,1)))}g[y][x]=0;if(Math.random()<.5&&g[y+1]&&y+1<H-2)g[y+1][x]=g[y+1][x]===2?2:0}};
 if(!MGD){carve(R(W-8,W-4),R(H-8,H-4));carve(R(W-8,W-4),R(3,8));carve(R(3,8),R(H-8,H-4));carve(R(18,30),R(12,20))}
 let dist=bfs(g,stx,sty);
 g.forEach((r,y)=>r.forEach((v,x)=>{if(v===0&&dist[y][x]<0)g[y][x]=1}));
 let far=[stx,sty],fd=0;g.forEach((r,y)=>r.forEach((v,x)=>{if(dist[y][x]>fd&&(x>W*.6||y>H*.6)){fd=dist[y][x];far=[x,y]}}));
 D.pz=MGD?portalOf(g,[stx,sty],MGD.ex):null;D.pzHold=0;
 if(MGD)far=D.pz?D.pz.c:MGD.ex;else for(let y=far[1]-1;y<=far[1]+1;y++)for(let x=far[0]-1;x<=far[0]+1;x++)if(g[y]&&g[y][x]===1&&x>1&&y>1&&x<W-2&&y<H-2)g[y][x]=0;
 if(D.novice&&D.floor===3){const ax=Math.max(11,Math.min(W-12,far[0])),ay=Math.max(8,Math.min(H-9,far[1]));far=[ax,ay];for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const r=((x-ax)/9.5)**2+((y-ay)/6.5)**2;if(r<=1)g[y][x]=0;else if(r<=1.25&&g[y][x]===2)g[y][x]=0}const [bx,by]=[ax,ay];let cx=stx,cy=sty;while(cx!==bx||cy!==by){if(cx!==bx)cx+=Math.sign(bx-cx);else cy+=Math.sign(by-cy);for(const [a,b] of [[0,0],[1,0],[0,1]])if(g[cy+b]&&cx+a<W-2&&cy+b<H-2)g[cy+b][cx+a]=0}}
 dist=bfs(g,stx,sty);
 const path=new Set();{let c=far;while(c){path.add(c[0]+','+c[1]);const d=dist[c[1]][c[0]];if(d<=0)break;c=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[c[0]+a,c[1]+b]).find(([x,y])=>dist[y]&&dist[y][x]===d-1)}}
 for(const k of [...path]){const [x,y]=k.split(',').map(Number);if(Math.random()<.5)for(const [a,b] of [[1,0],[0,1]])if(g[y+b]&&g[y+b][x+a]===0)path.add((x+a)+','+(y+b))}
 Object.assign(D,{pax:null,pay:null,pat:0,busy:0,gc:null,g,W,H,px:stx,py:sty,stx,sty,sx:far[0],sy:far[1],path,seen:new Set(),bossFloor:DT()?(D.floor===DT().F||D.floor===DT().mid):(D.novice||D.mart)?D.floor===3:D.floor%5===0,bossDead:false,en:[],ch:[]});
 const free=[];g.forEach((r,y)=>r.forEach((v,x)=>{if(v===0&&dist[y][x]>7&&!(x===far[0]&&y===far[1])&&!(D.pz&&D.pz.s.has(x+','+y)))free.push([x,y])}));shuffle(free);
 const n=DT()?DT().n0(D.floor):D.mart?(D.floor===3?2:3+D.floor):D.novice?Math.min(7,3+Math.ceil(D.floor/3)):D.floor<=5?(D.floor%5===0?2:3):Math.min(7,3+Math.ceil(D.floor/3));
 for(let i=0;i<n&&free.length;i++){const [x,y]=free.pop();D.en.push({x,y,types:group(D.floor)})}
 if(D.bossFloor)D.en.push({x:far[0],y:far[1],types:DT()?(D.floor===DT().mid?[DT().midBoss]:[DT().boss,...(DT().duo||[])]):D.mart?['octo']:D.novice?['kslime','slime']:isForest(D.floor)?['treant','bunA']:D.floor>=20?['dmage','priest','dmage']:D.floor>=15?['skel','sknight','dmage']:D.floor>=10?['skel','boss','dmage']:['skel','boss'],boss:true,still:true});
 if(!NOMAPX){const r=Math.random(),nc=Math.min(3,(r<.3?0:r<.75?1:2)+(DM().chest||0));for(let i=0;i<nc&&free.length;i++){const [x,y]=free.pop();D.ch.push({x,y})}}
 D.forest=D.mart||isForest(D.floor);D.deco={};
 const WS=['tree1','tree2','tree3','tree4','pine','pine','bush2','bushtall','bush1','bush5','pine_s','tree1','tree2'],FL=['flower1','flower2','mush','tuft','tuft','rock','stump1','flower1'];
 g.forEach((r,y)=>r.forEach((v,x)=>{const h=(x*73856093^y*19349663)>>>0,k=x+','+y;
  if(v===1)D.deco[k]={b:['g1','g4','g5','g2','g8'][h%5],s:WS[(h>>>3)%WS.length]};
  else if(v===2)D.deco[k]={b:'g1'};
  else D.deco[k]={b:path.has(k)?['dirt','g7','dirt'][h%3]:['g1','g2','g3','g4','g5','g8','g1','g4'][h%8],f:!path.has(k)&&(h>>>5)%11===0?FL[(h>>>8)%FL.length]:null}}));
 if(D.raid)raidSetup(g,far);else if(D.novice||D.mart){}else{floorHook();S.best=Math.max(S.best,D.floor)}reveal();dSetup();
}
function reveal(){if(D&&D.mart&&D._allSeen!==D.floor+":"+D.W){D._allSeen=D.floor+":"+D.W;for(let y=0;y<D.H;y++)for(let x=0;x<D.W;x++)D.seen.add(x+','+y)}const vr=visR();for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++)if(x*x+y*y<=vr)D.seen.add((D.px+x)+','+(D.py+y))}
const near=(x,y)=>(D&&D.mart)||(x-D.px)**2+(y-D.py)**2<=visR();
let VW=21,VH=15;
const STEP=150,HELD={};let DRAF=0,LASTDIR=null;
const ease=t=>t<0?0:t>1?1:t;
function vpos(o){const t=ease((performance.now()-(o.at||0))/STEP);return o.ax==null?[o.x,o.y]:[o.ax+(o.x-o.ax)*t,o.ay+(o.y-o.ay)*t]}
function ppos(){return vpos({x:D.px,y:D.py,ax:D.pax,ay:D.pay,at:D.pat})}
const pMoving=()=>D&&performance.now()-(D.pat||0)<STEP;
/* 2026-12-27 휴대폰(터치) 던전: 아래 전투 기록·소모품 줄과 위쪽 보스 체력바가 파티를 가리지 않게, 맵 끝에서도 카메라가 그만큼 더 움직이게 함 (PC는 그대로) */
const MOBQ=()=>document.documentElement.classList.contains('mob');
let MCP=[0,0,0,.42],MCPt=0;
function mobCamPad(){const n=performance.now();if(n-MCPt<400)return MCP;MCPt=n;MCP=[0,0,0,.42];const cv=document.getElementById('map');if(!cv)return MCP;const r=cv.getBoundingClientRect();if(!r.width||!r.height)return MCP;
 const t=Math.min(r.width/VW,r.height/VH);if(!(t>0))return MCP;const ch=VH*t,cw=VW*t,top=r.top+(r.height-ch)/2,bot=top+ch,right=r.left+(r.width+cw)/2;
 let hb=innerHeight;for(const c of document.querySelectorAll('.dgn .dlogw,.dgn .dbot')){const z=c.getBoundingClientRect();if(z.height&&z.top>innerHeight*.5&&getComputedStyle(c).display!=='none')hb=Math.min(hb,z.top)}
 const vis=(Math.min(hb,bot)-Math.max(top,0))/t;
 MCP=[Math.ceil(Math.max(0,right-innerWidth)/t)+1,Math.ceil(Math.max(0,bot-hb)/t)+1,Math.ceil(Math.max(0,56-top)/t),vis>2?Math.min(.42,vis*.6/VH):.42];return MCP}
const cam=()=>{const [vx,vy]=D.pax==null?[D.px,D.py]:ppos();let x0=0,y0=0,x1=D.W,y1=D.H;if(D.mart&&typeof MG==='function'){try{const m=MG();if(m&&m.W){x0=3;y0=3;x1=3+m.W;y1=3+m.H}}catch(e){}}if(D.wtch)y0=Math.max(0,y0-2);let ky=.42;if(MOBQ()){const p=mobCamPad();x1+=p[0];y1+=p[1];y0-=p[2];ky=p[3]||.42}const f=(v,V,a,b,k)=>b-a<=V?a-(V-(b-a))/2:Math.max(a,Math.min(b-V,v-(V-1)*k));return[f(vx,VW,x0,x1,.5),f(vy,VH,y0,y1,ky)]};
function dLoop(){cancelAnimationFrame(DRAF);const f=()=>{if(SCREEN!=='dungeon'||!D)return;DRAF=requestAnimationFrame(f);
 if(!B&&$('#modal').hidden&&!pMoving()){const k=LASTDIR&&HELD[LASTDIR]?LASTDIR:Object.keys(HELD).find(k=>HELD[k]);if(k)move(...DIRS[k])}
 draw();{const n=performance.now();if(!window.__mt||n-window.__mt>90){window.__mt=n;try{mini()}catch(e){}}}};DRAF=requestAnimationFrame(f)}
function startDungeon(f){
 if(!partyM().some(m=>m.hp>0))return toast('출전할 수 있는 용병이 없어요. 하루를 마치고 쉬면 회복돼요.');
 if(S.phase==='evening'||S.phase==='night')return toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');
 S.phase='afternoon';S.rec.runs++;closeModal();D={floor:f,runGold:0,runOre:0,runMark:0,runMats:{}};genFloor();SCREEN='dungeon';render();toast(`지하 ${f}층에 들어섰어요`);setTimeout(()=>tut('gauge'),600);
}
/* 테마 던전 한 칸 크기 = 화면 높이÷17. 층 그림이 1536×1024(한 칸 32px)라 ÷13.5(PC 1080에서 한 칸 80px, 그림 2.5배 확대)는 흐려 보여서 낮춤.
   더 크게 보려면 층 그림을 더 큰 해상도로 다시 받아야 함. */
function martPx(){const dpr=window.devicePixelRatio||1;return Math.max(32,Math.round(innerHeight*dpr/17))}
function DSC(){if(D&&D.mart)return martPx()/32;return Math.min(6,Math.max(2.5,Math.ceil(innerWidth*(window.devicePixelRatio||1)/(VW*32)*2)/2))}
function dView(){if(D&&D.mart){const dpr=window.devicePixelRatio||1,P=martPx();VW=Math.ceil(innerWidth*dpr/P)+1;VH=Math.ceil(innerHeight*dpr/P)+1;return}const ar=innerWidth/Math.max(300,innerHeight);VH=15;VW=Math.max(13,Math.min(D?D.W:40,Math.round(15*ar)))}
function rDungeon(){dLoop();
 if(!$('#map')){dView();$('#main').innerHTML=`<section class="gin dgn"><canvas id="map" width="${Math.round(VW*32*DSC())}" height="${Math.round(VH*32*DSC())}" ${D&&D.mart?`style="width:${VW*32*DSC()/(window.devicePixelRatio||1)}px;height:${VH*32*DSC()/(window.devicePixelRatio||1)}px;max-width:none;object-fit:none;flex:none"`:''} role="img" aria-label="던전 지도"></canvas><div id="hud" class="dhud"></div>
 <div class="vpad dpad"><span></span><button data-act="mv" data-v="u" aria-label="위">▲</button><span></span><button data-act="mv" data-v="l" aria-label="왼쪽">◀</button><button data-act="dat" aria-label="공격">Z</button><button data-act="mv" data-v="r" aria-label="오른쪽">▶</button><span></span><button data-act="mv" data-v="d" aria-label="아래">▼</button><span></span></div><div class="u2 u2pad" hidden><span></span><button class="pu" data-act="mv" data-v="u" aria-label="위"></button><span></span><button class="pl" data-act="mv" data-v="l" aria-label="왼쪽"></button><button class="pz" data-act="dat" aria-label="공격"><img src="assets/ui2/ic_atk.png" alt=""></button><button class="pr" data-act="mv" data-v="r" aria-label="오른쪽"></button><span></span><button class="pd" data-act="mv" data-v="d" aria-label="아래"></button><span></span></div></section>`}
 draw();hud();
}
function u2face(m){const u=m&&m.uq&&uqOf(m);return u&&u.face?{u:u.face,c:''}:{u:mercSpr(m).url,c:'spr'}}
function u2logIc(l){const t=l.t||'';const k=/회복|HP를/.test(t)?'heal':/방어막|보호막|막아/.test(t)?'barrier':/골드|보물|획득|얻었/.test(t)||l.c==='gold'?'gold':/피해|처치|공격|쓰러/.test(t)||l.c==='red'?'atk':/궁극기|각성/.test(t)?'ult':l.c==='bad'?'alert':'def';return`<img src="assets/ui2/ic_${k}.png" alt="">`}
function u2bar(v,m,cls,txt){const p=Math.max(0,Math.min(1,m?v/m:0));return`<div class="u2bar ${cls||''}"><i style="right:calc(1.6% + 96.8% * ${(1-p).toFixed(4)});${p<=0?'display:none':''}"></i><b>${txt}</b></div>`}
function hud(){
 const h=$('#hud');if(!h||!D)return;const L=D.lead,pm=(D.party||[]).filter(u=>inRun(u.m)),loot=Object.values(D.runMats).reduce((a,b)=>a+b,0);
 const tn=DT()?`${DT().hn||DT().n}`:D.mart?'마트':D.novice?'견습 숲길':D.raid?'심연의 왕좌':'지하 던전',tf=DT()?(DT().fl?DT().fl(D.floor):`${D.floor} / ${DT().F}층`):D.mart?`${D.floor} / 3층`:D.novice?`${D.floor} / 3층`:D.raid?(D.rleft!=null?`남은 ${Math.max(0,D.rleft)}턴`:'레이드'):`${D.floor}층`;
 const card=u=>{const f=u2face(u.m),g=Math.floor(u.gauge||0);return`<div class="pcard u2fr ${u.hp<=0?'dead':''}"><div class="pf ${f.c}" style="background-image:url('${f.u}')"></div><div class="pr"><div class="pn">${esc(u.name)}<small>Lv.${dLv(u.m)}</small></div>${u2bar(u.hp,u.maxhp,'',`${Math.max(0,Math.ceil(u.hp))} / ${u.maxhp}`)}${u2bar(g,100,'ult',`궁극기 ${g}%`)}</div>${u===L?'<span class="star">✦</span>':''}<span class="dst2">${Object.keys(u.st).filter(k=>STN[k]).map(k=>`<i title="${STN[k]}">${II('st_'+k,'s')}</i>`).join('')}</span></div>`};
 let lead='';
 if(L){const f=u2face(L.m),g=Math.floor(L.gauge||0),jb=JOBS[L.m.job],uq=L.m.uq&&UNIQ[L.m.uq],P=[L,...(D.party||[]).filter(u=>u!==L&&u.on&&u.hp>0)].slice(0,4);
  const slots=P.map((u,i)=>{const k=u.skills[0];if(!k)return'';const gg=Math.floor(u.gauge||0),full=gg>=100,pe=full?(u===L?plan(u,k).err:planAuto(u,k).p.err):'',sl=skLv(u.m,k),ff=u2face(u.m);
   return`<button data-act="ult" data-v="${u.id}" class="u2slot ultb us${i+1} ${full?(pe?'na':'rdy'):''}" style="--g:${gg}%" title="${esc(u.name)}의 궁극기 · ${esc(SK[k].n)}: ${esc(SK[k].d)} · Lv.${sl}${full?(pe?' — 지금은 쓸 수 없어요: '+esc(pe):' — 준비 완료!'):` — 게이지 ${gg}%`}">${full?'':'<span class="ring"></span>'}${ICI['sk_'+k]!=null?II('sk_'+k,'sk')+(u===L?'':`<span class="sf" style="background-image:url('${ff.u}')"></span>`):`<img class="ii sk skf" src="${ff.u}" alt="">`}${full?'':`<span class="pct">${gg}%</span>`}<span class="no">${i+1}</span></button>`}).join('');
  const foods=dItemSlots().slice(0,5).join('');
  /* 2026-12-25 사용자: 위쪽 파티장 정보창(얼굴·HP·궁극기 막대)은 왼쪽 위 파티 카드와 겹쳐서 삭제 → 물약·귀환만 화면 아래 가운데 작은 줄(.dbot) */
  /* 2026-12-25 사용자: 소모품이 없어도 빈칸 5개, 귀환은 전투 기록 오른쪽 끝 */
  lead=`<div class="u2 dbot"><span class="dbsl">${foods}${'<span class="u2slot emp"></span>'.repeat(Math.max(0,5-dItemSlots().slice(0,5).length))}</span><button class="u2btn pk on" data-act="ret" title="어디서든 마을로 귀환"><img src="assets/ui2/ic_portal.png" alt="">귀환</button></div>
  <div class="u2 u2act"><button class="abig" data-act="dat" title="공격 (Z)" aria-label="공격"></button>${slots}<button class="asm aw" data-act="dwait" title="${aRng(L)>1?'공격·대기':'대기'} (Space)" aria-label="대기"></button><button class="asm as" data-act="dtab" title="교체 (Tab)" aria-label="교체"></button></div>`}
 const runInfo=[`골드 ${D.runGold}`,`광석 ${D.runOre}`,`열쇠 ${S.keys||0}`,loot?`부산물 ${loot}`:'',D.runHerbs&&(D.runHerbs.r+D.runHerbs.b+D.runHerbs.g)?`약초 ${D.runHerbs.r+D.runHerbs.b+D.runHerbs.g}`:''].filter(Boolean).join(' · ');
 h.innerHTML=`${tacNow()&&L?`<div class="tacb">⚔ 전술 — <b>${esc(L.name)}</b> 차례${D.tq&&D.tq.length?` · 다음: ${D.tq.filter(u=>u.on&&u.hp>0).map(u=>esc(u.name)).join(', ')}`:' · 이 행동 뒤 적 차례'}</div>`:''}
 <div class="u2 pcards">${pm.map(card).join('')}</div>
 <div class="u2 dfl ${tn.length>3||tf.length>9||(D.bossFloor&&!D.bossDead)?'long':''}"><span>${DT()?DT().ic:'⛏'} ${tn}</span>${D.bossFloor&&!D.bossDead?'<span class="bossb" title="수호자가 있는 층">👑</span>':''}<b${tf.length>12?` style="font-size:${Math.round(1200/tf.length)}%!important"`:''}>${tf}</b></div>
 <div class="u2 dmmw u2fr gem"><canvas id="mini" width="${D.W*8}" height="${D.H*8}" aria-label="미니맵"></canvas></div>
 
 ${(D.tsum||[]).length?`<div class="tsum"><b>이번 턴</b> ${D.tsum.join('')}</div>`:''}
 <div class="u2 dlogw u2fr" ${(D.log||[]).length?'':'style="display:none"'}><div class="u2h">전투 로그</div><div class="dlog">${(D.log||[]).slice(-3).map((l,i,arr)=>`<div class="${l.c||''} ${(D.log.length-arr.length+i)>=(D.newFrom||0)?'nw':'od'}">${u2logIc(l)}<span>${esc(l.t)}</span></div>`).join('')}</div></div>
 ${lead}`;mini();h.style.setProperty('--dskh','8px');h.style.setProperty('--dlogh','0px')
}
function draw(){
 const cv=$('#map');if(!cv||!D)return;const x=cv.getContext('2d'),T=32;x.setTransform(cv.width/(VW*32),0,0,cv.width/(VW*32),0,0);x.imageSmoothingEnabled=false;
 x.fillStyle='#0c0a09';x.fillRect(0,0,VW*32,VH*32);const [cx,cy]=cam();{const sc=cv.width/(VW*32);x.translate(-Math.round(cx*T*sc)/sc,-Math.round(cy*T*sc)/sc)}if(D.shake&&performance.now()-D.shake.at<200){const a=D.shake.amp*(1-(performance.now()-D.shake.at)/200);x.translate((Math.random()-.5)*a*2,(Math.random()-.5)*a*2)}const bob=pMoving()?Math.round(Math.sin(ease((performance.now()-D.pat)/STEP)*Math.PI)*2):0;
 if(D.forest)return drawForest(x,T,cx,cy,bob);
 const sn=(X,y)=>D.seen.has(X+','+y);
 const y0=Math.max(0,Math.floor(cy)),y1=Math.min(D.H,cy+VH+2),x0=Math.max(0,Math.floor(cx)),x1=Math.min(D.W,cx+VW+1),gv=(X,y)=>D.g[y]&&D.g[y][X],hh=(X,y)=>((X*73856093)^(y*19349663))>>>0;
 const ti=(n,px,py)=>{const im=TIMG(n);if(im.complete&&im.naturalWidth)x.drawImage(im,px-.5,py-.5,T+1,T+1)},ob=(n,cxp,by,w)=>{const im=TIMG(n);if(!im.complete||!im.naturalWidth)return;const h=w*im.naturalHeight/im.naturalWidth;x.drawImage(im,cxp-w/2,by-h,w,h)};
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 for(let y=y0;y<y1;y++)for(let X=x0;X<x1;X++){
  if(!sn(X,y))continue;const px=X*T,py=y*T,v=D.g[y][X],h=hh(X,y);
  if(v===1){const op=[[0,1],[0,-1],[1,0],[-1,0]].some(([a,b])=>gv(X+a,y+b)===0);ti(op?(h%4?'cwall':'cwall3'):'cwall2',px,py);if(!op){x.fillStyle='rgba(0,0,0,.5)';x.fillRect(px,py,T,T)}else if(gv(X,y+1)!==1){x.fillStyle='rgba(0,0,0,.4)';x.fillRect(px,py+T-5,T,5)}}
  else if(v===2){x.fillStyle='#1e3a5a';x.fillRect(px,py,T,T);x.fillStyle='#3a6a9a';x.fillRect(px+((X*7+y*3)%20),py+10,8,2)}
  else ti(D.path.has(X+','+y)?'dirt':h%9===0?'brown':'gravel',px,py);
 }
 walkOverlay(x,T,x0,x1,y0,y1);
 const now=performance.now();
 for(let y=y0;y<y1;y++)for(let X=x0;X<x1;X++){
  if(!sn(X,y))continue;const px=X*T,py=y*T,v=D.g[y][X],h=hh(X,y)>>>4;
  if(v===1&&gv(X,y+1)===0){
   if(h%7===0)ob(['rock1','rock2','rock3'][h%3],px+16,py+T+4,40);
   else if(h%11===3)ob(['rock1','rock3'][h%2],px+16,py+T+4,28);
   else if(h%13===5){ob('torch',px+16,py+T-6,10);const fl=.75+.25*Math.sin(now/120+X);const g=x.createRadialGradient(px+16,py+T-14,1,px+16,py+T-14,T*1.6);g.addColorStop(0,`rgba(255,170,70,${.32*fl})`);g.addColorStop(1,'rgba(255,170,70,0)');x.fillStyle=g;x.fillRect(px-T,py-T,T*3,T*3)}}
  else if(v===0&&h%41===7&&!D.path.has(X+','+y)&&!(X===D.stx&&y===D.sty)&&!(X===D.sx&&y===D.sy)&&!D.ch.some(c=>c.x===X&&c.y===y)){ob('crys',px+16,py+T-4,24);x.fillStyle='rgba(120,255,200,.08)';x.beginPath();x.arc(px+16,py+T-10,20,0,7);x.fill()}
 }
 for(let y=y0;y<y1;y++)for(let X=x0;X<x1;X++)if(sn(X,y)&&!near(X,y)){x.fillStyle='rgba(0,0,0,.5)';x.fillRect(X*T,y*T,T,T)}
 /* 시작 지점 파란 점 삭제(2026-12-24 사용자) */
 if((!D.bossFloor||D.bossDead)&&sn(D.sx,D.sy))ob('stairs',D.sx*T+16,D.sy*T+T+2,28);
 for(const c of D.ch)if(sn(c.x,c.y))chestDraw(x,c,T);
 pyreDraw(x,T);for(const z of (D.trees||[]))if(sn(z.x,z.y))treeDraw(x,z,T);
 dOverlay(x,T,now);
 x.imageSmoothingEnabled=false;
 if(D.harp){const hu=D.units.find(u=>u.id===D.harp.u&&u.on);if(hu)harpPerch(x,hu,T)}
 for(const u of (D.units||[]).filter(u=>u.on&&(u.side==='a'||near(u.x,u.y))).sort((p,q)=>p.y-q.y))drawUnit(x,u,T);
 dBadges(x,T);pyreTop(x,T);
 fogLayer(x,T,cx,cy,'cave');drawFx(x,T);bossWorld(x,T);raidWorld(x,T);harpFx(x,x.canvas);genFx(x,x.canvas);drgFx(x,x.canvas);ufxFx(x,x.canvas);cutFx(x,x.canvas);bossScreen(x,x.canvas);raidFx(x,x.canvas);
 }
function mini(){const cv=$('#mini');if(!cv||!D)return;const x=cv.getContext('2d'),K=8;let R=[0,0,D.W,D.H];if(D.mart&&typeof MG==='function'){try{const m=MG();if(m&&m.W)R=[3,3,3+m.W,3+m.H]}catch(e){}}const W=D.W*K,H=D.H*K,CW=(R[2]-R[0])*K,CH=(R[3]-R[1])*K;if(cv.width!==CW||cv.height!==CH){cv.width=CW;cv.height=CH}x.setTransform(1,0,0,1,-R[0]*K,-R[1]*K);const Z=Math.max(1.4,(R[2]-R[0])/22);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.fillStyle='#120a1c';x.fillRect(0,0,W,H);
 let base=false;try{if(D.mart){const im=GIMG(MFLR()),m_=MG();if(im.complete&&im.naturalWidth){x.drawImage(im,3*K,3*K,m_.W*K,m_.H*K);base=true}}else if(D.forest){if(!D.gc)buildGround();if(D.gc){x.drawImage(D.gc,0,0,D.gc.width,D.gc.height,0,0,W,H);base=true}}}catch(e){}
 for(let y=0;y<D.H;y++)for(let X=0;X<D.W;X++){const k=X+','+y,v=D.g[y][X];if(!D.seen.has(k)){x.fillStyle='rgba(14,8,24,.92)';x.fillRect(X*K,y*K,K,K);continue}
  if(!base){x.fillStyle=v===1?'#3a2a44':v===2?'#3a6aa8':D.path.has(k)?'#c8a6d8':'#7a5a8a';x.fillRect(X*K,y*K,K,K)}
  else if(v===1){x.fillStyle='rgba(10,4,18,.42)';x.fillRect(X*K,y*K,K,K)}
  if(v!==1&&!near(X,y)){x.fillStyle='rgba(20,10,30,.22)';x.fillRect(X*K,y*K,K,K)}}
 // fog edge softening
 x.save();x.globalCompositeOperation='source-atop';const mx=(R[0]+R[2])/2*K,my=(R[1]+R[3])/2*K,vg=x.createRadialGradient(mx,my,Math.min(CW,CH)*.3,mx,my,Math.max(CW,CH)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(20,6,30,.45)');x.fillStyle=vg;x.fillRect(0,0,W,H);x.restore();
 const now=performance.now(),pul=.5+.5*Math.sin(now/260);
 const dot=(px,py,r,c,ring)=>{r*=Z;x.beginPath();x.arc(px,py,r,0,7);x.fillStyle=c;x.fill();x.lineWidth=Math.max(1.5,K*.22);x.strokeStyle=ring||'rgba(0,0,0,.7)';x.stroke()};
 const star=(px,py,r,c)=>{r*=Z;x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;x.lineTo(px+Math.cos(a)*rr,py+Math.sin(a)*rr)}x.closePath();x.fillStyle=c;x.fill();x.lineWidth=Math.max(1.5,K*.2);x.strokeStyle='rgba(60,20,0,.85)';x.stroke()};
 const glow=(px,py,r,c)=>{r*=Z;const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(px-r,py-r,r*2,r*2)};
 const C=(t)=>t*K+K/2;
 // entrance portal
 glow(C(D.stx),C(D.sty),K*2.2,'rgba(110,190,255,.55)');dot(C(D.stx),C(D.sty),K*.7,'#8ad0ff','#1a3a6a');
 // chests
 for(const c of D.ch||[])if(D.seen.has(c.x+','+c.y)&&!c.open){x.fillStyle='#ffd86a';x.strokeStyle='#5a3a10';x.lineWidth=Math.max(1,K*.18);x.fillRect(C(c.x)-K*.45*Z,C(c.y)-K*.35*Z,K*.9*Z,K*.7*Z);x.strokeRect(C(c.x)-K*.45*Z,C(c.y)-K*.35*Z,K*.9*Z,K*.7*Z)}
 // stairs / boss
 if(D.seen.has(D.sx+','+D.sy)){const bs=D.bossFloor&&!D.bossDead;glow(C(D.sx),C(D.sy),K*(2.4+pul*.8),bs?'rgba(255,60,80,.6)':'rgba(255,210,90,.6)');if(bs){dot(C(D.sx),C(D.sy),K*.95,'#ff4a5a','#3a0010');x.fillStyle='#fff';x.font=`bold ${Math.round(K*1.1*Z)}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('!',C(D.sx),C(D.sy)+1)}else star(C(D.sx),C(D.sy),K*1.15,'#ffe27a')}
 // units
 for(const u of D.units||[]){if(!u.on||u.hp<=0||u===D.lead)continue;if(u.side==='e'){if(!near(u.x,u.y))continue;const bb=u.big?1:0;dot(C(u.x+bb*.5),C(u.y+bb*.5),K*(u.boss||u.big?.85:.5),u.boss||u.big?'#ff4a8a':'#ff6a6a')}else dot(C(u.x),C(u.y),K*.5,'#7aff9a')}
 // player
 const px=C(D.px),py=C(D.py);x.beginPath();x.arc(px,py,K*Z*(1.2+pul*.6),0,7);x.strokeStyle=`rgba(255,255,255,${.55-.35*pul})`;x.lineWidth=K*.25*Z;x.stroke();dot(px,py,K*.72,'#ffffff','#ff5ab0');
 // viewport
 const [cx,cy]=cam();x.lineWidth=Math.max(1.5,K*.2*Z);x.strokeStyle='rgba(255,216,244,.75)';x.setLineDash([K*.8*Z,K*.5*Z]);x.beginPath();x.roundRect(cx*K+1,cy*K+1,VW*K-2,VH*K-2,K*.8);x.stroke();x.setLineDash([]);x.setTransform(1,0,0,1,0,0)}
function vnoise(x,y,sd){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,h=(a,b)=>{let n=(a*374761393+b*668265263+sd*1442695041)|0;n=(n^(n>>>13))*1274126177|0;return((n^(n>>>16))>>>0)/4294967296},sm=t=>t*t*(3-2*t),u=sm(xf),v=sm(yf);
 const a=h(xi,yi),b=h(xi+1,yi),c=h(xi,yi+1),d=h(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function buildGround(){
 if(D.mart)return martGround();
 const T=32,GS=2,P=3,W=D.W,H=D.H,cv=document.createElement('canvas');cv.width=W*T*GS;cv.height=H*T*GS;const c=cv.getContext('2d'),sd=R(1,99999);
 const fld=fn=>(px,py)=>{const fx=px/T-.5,fy=py/T-.5,x0=Math.floor(fx),y0=Math.floor(fy),u=fx-x0,v=fy-y0,g=(x,y)=>(x<0||y<0||x>=W||y>=H)?0:fn(x,y);return g(x0,y0)*(1-u)*(1-v)+g(x0+1,y0)*u*(1-v)+g(x0,y0+1)*(1-u)*v+g(x0+1,y0+1)*u*v};
 const fp=fld((x,y)=>D.path.has(x+','+y)?1:0),fw=fld((x,y)=>D.g[y][x]===2?1:0),ft=fld((x,y)=>D.g[y][x]===1?1:0);
 const GR=['#4e8a3e','#57a34b','#5f9a44','#6eb652','#7cbc55','#87bf57'],DR=['#9a7450','#a77e58','#b38d62','#bf9168','#c5996e'],WA=['#1f6a98','#2374a2','#2c89b9','#3c95c4'];
 const id=c.createImageData(cv.width,cv.height),dt=id.data,CW=cv.width,rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],CC={};
 for(let qy=0;qy<H*T*GS;qy+=P)for(let qx=0;qx<W*T*GS;qx+=P){const px=qx/GS,py=qy/GS;
  const n1=vnoise(px/22,py/22,sd),n2=vnoise(px/7,py/7,sd+7),r=Math.random(),w=fw(px,py)+(n2-.5)*.25,p=fp(px,py)+(n1-.5)*.35+(n2-.5)*.15,t=ft(px,py);let col;
  if(w>.5)col=w>.78?WA[0]:WA[1+Math.min(2,Math.floor(n2*3))];
  else if(w>.4)col=n2>.5?'#3c6a34':'#4a7a3a';
  else if(p>.55)col=DR[Math.min(4,Math.floor((n1*.6+n2*.4)*5))];
  else if(p>.47)col=n2>.5?'#7a6a40':'#6a7a3a';
  else{let k=Math.floor((n1*.65+n2*.35)*6);k=Math.max(0,Math.min(5,k-(t>.35?2:0)));col=GR[k];if(r<.025)col='#a0d562';else if(r<.04)col='#3e7a34'}
  if(w>.5&&r<.02)col='#8ac8e8';
  const [R_,G_,B_]=CC[col]||(CC[col]=rgb(col));
  for(let yy=0;yy<P;yy++){let o=((qy+yy)*CW+qx)*4;for(let xx=0;xx<P;xx++){dt[o]=R_;dt[o+1]=G_;dt[o+2]=B_;dt[o+3]=255;o+=4}}
 }
 c.putImageData(id,0,0);
 c.scale(GS,GS);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(D.g[y][x]===1){c.fillStyle='rgba(20,40,15,.28)';c.beginPath();c.ellipse(x*T+16,y*T+26,15,7,0,0,7);c.fill()}
 D.gc=cv;
}
function drawForest(x,T,cx,cy,bob){
 x.fillStyle='#0b120a';x.fillRect(cx*T,cy*T,VW*32,VH*32);if(D.mart){const im=GIMG(MFLR()),m_=MG();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';if(im.complete&&im.naturalWidth)x.drawImage(im,3*T,3*T,m_.W*T,m_.H*T);else im.onload=()=>{if(SCREEN==='dungeon')draw()};if(D.floor===1&&!DT()){const ex=(3+17.5)*T,ey=(3+16.55)*T,fs=Math.round(T*.42);x.save();x.font=`bold ${fs}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.textAlign='center';x.textBaseline='middle';const w=x.measureText('입구').width+fs*1.1;x.fillStyle='rgba(60,20,70,.88)';x.beginPath();x.roundRect(ex-w/2,ey-fs*.75,w,fs*1.5,fs*.75);x.fill();x.lineWidth=Math.max(2,T*.05);x.strokeStyle='#ffd8f4';x.stroke();x.fillStyle='#fff';x.fillText('입구',ex,ey+1);x.restore()}}else{if(!D.gc)buildGround();x.imageSmoothingEnabled=false;{const sw=Math.min(VW*32,D.W*32-cx*T),sh=Math.min(VH*32,D.H*32-cy*T);x.drawImage(D.gc,cx*T*2,cy*T*2,sw*2,sh*2,cx*T,cy*T,sw,sh)}}x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 if(D.inv4)ep4Inv(x,cx,cy,T);
 const x0=Math.max(0,Math.floor(cx)-1),x1=Math.min(D.W,Math.ceil(cx)+VW+1),y0=Math.max(0,Math.floor(cy)-1),y1=Math.min(D.H,Math.ceil(cy)+VH+3);
 const sn=(X,y)=>D.seen.has(X+','+y),img=(n,cxp,by,w)=>{const im=FIMG(n);if(!im.complete||!im.naturalWidth)return;const h=w*im.naturalHeight/im.naturalWidth;x.drawImage(im,cxp-w/2,by-h,w,h)};
 for(let y=y0;y<y1;y++)for(let X=x0;X<x1;X++){if(!sn(X,y))continue;const d=D.deco[X+','+y],v=D.g[y][X];
}
 for(let y=y0;y<y1;y++)for(let X=x0;X<x1;X++){const d=D.deco[X+','+y];if(!D.mart&&sn(X,y)&&d.f)img(d.f,X*T+16,y*T+26,d.f==='tuft'?18:14)}
 walkOverlay(x,T,x0,x1,y0,y1);
 /* 시작 지점 파란 점 삭제(2026-12-24 사용자) */
 const L=[];
 for(let y=y0;y<y1;y++)for(let X=x0;X<x1;X++)if(!D.mart&&D.g[y][X]===1&&sn(X,y)){const s=D.deco[X+','+y].s,w={pine_s:30,bush1:34,bush5:34,bushtall:42,bush2:44,pine:40}[s]||44;L.push([y,()=>{const [pvx,pvy]=ppos(),near_=y>pvy&&y<=pvy+2&&Math.abs(X-pvx)<1.5;if(near_)x.globalAlpha=.5;img(s,X*T+16,y*T+T+4,w);x.globalAlpha=1}])}
 if((!D.bossFloor||D.bossDead)&&!(D.mart&&D.floor>=MLF())&&sn(D.sx,D.sy))L.push([D.sy-.1,()=>{if(D.mart){const a=.5+.3*Math.sin(performance.now()/300);x.save();x.globalCompositeOperation='lighter';const pz=D.pz?D.pz.z:[D.sx+.5,D.sy+.7,.45,.22],zx=pz[0]*T,zy=pz[1]*T,g_=x.createRadialGradient(0,0,0,0,0,1);x.save();x.translate(zx,zy);x.scale(pz[2]*T,pz[3]*T);g_.addColorStop(0,`rgba(255,240,190,${a*.28})`);g_.addColorStop(.75,`rgba(255,220,150,${a*.2})`);g_.addColorStop(1,'rgba(255,210,140,0)');x.fillStyle=g_;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore();x.restore();x.fillStyle='#fff';x.font='bold 11px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';x.lineWidth=3;x.lineJoin='round';x.strokeStyle='rgba(20,10,40,.85)';x.strokeText('▲ '+(DT()&&DT().fl?DT().fl(D.floor+1).replace(/ \/ \d+층$/,'층'):(D.floor+1)+'층'),zx,zy+pz[3]*T+9);x.fillText('▲ '+(DT()&&DT().fl?DT().fl(D.floor+1).replace(/ \/ \d+층$/,'층'):(D.floor+1)+'층'),zx,zy+pz[3]*T+9)}else img('arch',D.sx*T+16,D.sy*T+T,36)}]);
 for(const d of D.drops||[])if(d.keep&&performance.now()-d.at>=900)L.push([Math.floor((d.y-14)/T)-.05,()=>dropKeep(x,d,T,performance.now())]);
 for(const c of D.ch)if(sn(c.x,c.y))L.push([c.y,()=>chestDraw(x,c,T)]);
 if(D.pyre)L.push([-.5,()=>pyreDraw(x,T)]);if(D.phx)L.push([9998,()=>pyreTop(x,T)]);
 for(const z of (D.trees||[]))if(sn(z.x,z.y))L.push([z.y-.05,()=>treeDraw(x,z,T)]);
 if(D.harp){const hu=D.units.find(u=>u.id===D.harp.u&&u.on);if(hu){const vy=vpos(hu)[1];L.push([vy+.29,()=>harpPerch(x,hu,T)])}}
 if(D.mush)L.push([D.mush.y+.3,()=>mushDraw(x,D.mush,T)]);
 if(D.foxh)L.push([D.foxh.y+.3,()=>foxhDraw(x,D.foxh,T)]);
 if(D.wtch)L.push([D.wtch.y+1.3,()=>wtchDraw(x,D.wtch,T)]);
 if(D.mbx)L.push([D.mbx.y+1.3,()=>mbDraw(x,D.mbx,T)]);
 L.push([-1,()=>dOverlay(x,T,performance.now())]);L.push([9999,()=>dBadges(x,T)]);
 for(const u of (D.units||[]))if(u.on&&(u.side==='a'||near(u.x,u.y))){const vy=vpos(u)[1];L.push([vy+.3,()=>{drawUnit(x,u,T);x.imageSmoothingEnabled=true}])}
 L.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
 {const [pvx,pvy]=ppos(),gx=pvx*T+16,gy=pvy*T+16,gr=x.createRadialGradient(gx,gy,T*3.5,gx,gy,T*7);gr.addColorStop(0,D.mart?'rgba(15,5,20,0)':'rgba(5,15,5,0)');gr.addColorStop(1,D.mart?'rgba(15,5,20,.18)':'rgba(5,15,5,.5)');x.fillStyle=gr;x.fillRect(cx*T,cy*T,VW*32,VH*32)}
 fogLayer(x,T,cx,cy,'forest');
 drawFx(x,T);bossWorld(x,T);raidWorld(x,T);harpFx(x,x.canvas);genFx(x,x.canvas);drgFx(x,x.canvas);ufxFx(x,x.canvas);cutFx(x,x.canvas);bossScreen(x,x.canvas);raidFx(x,x.canvas);
}
const DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
function fight(e){
 startBattle(e.types,!!e.boss,win=>{
  if(!win)return wipe();
  D.en=D.en.filter(o=>o!==e);
  if(e.boss){D.bossDead=true;S.ckpt=Math.max(S.ckpt,D.floor+1);D.runMark++;toast('수호자를 쓰러뜨렸어요! 계단이 열렸어요')}
  if(!partyM().some(m=>m.hp>0))return wipe();
  draw();hud();save();
 });
}
function wipe(){if(D&&D.raid)return raidEnd(false);if(D&&D.runRes)D.runRes={};D=null;const nr=ensureRoster();S.roster.forEach(m=>{if(S.party.includes(m.id))m.hp=Math.max(0,m.hp)});afterRun(false);endDay();SCREEN='village';render();
 modal(`<div class="mhead"><h2>파티 전멸</h2><button data-act="close">닫기</button></div><p>정신을 차려 보니 마을이었어요. 이번 탐험의 전리품은 모두 잃었어요. 수용소 「하루 마치기」에서 야식을 먹고 자면 용병들이 회복돼요.${nr?` 길드가 텅 비어 도야가 신입 용병 ${esc(nr.name)}을(를) 보내 줬어요.`:''}</p>`)}
function retreat(){
 /* 2026-12-24 사용자: 귀환·레이드 포기는 어디서든 */if(D&&D.raid)return raidEnd(false);
 const r=D;S.gold+=r.runGold;S.res.iore=(S.res.iore||0)+r.runOre;S.marks+=r.runMark;for(const k in r.runMats)S.mats[k]=(S.mats[k]||0)+r.runMats[k];const nh=r.runHerbs?r.runHerbs.r+r.runHerbs.b+r.runHerbs.g:0;if(r.runHerbs)for(const k in r.runHerbs)S.herbs[k]=(S.herbs[k]||0)+r.runHerbs[k];const nm=Object.values(r.runMats).reduce((a,b)=>a+b,0);let qd='';const rr=r.runRes||{};for(const k in rr)S.res[k]=(S.res[k]||0)+rr[k];const rrt=Object.entries(rr).filter(([k,v])=>v).map(([k,v])=>`${RES[k]} ${v}`).join(', ');if(S.qb&&S.qb.day===S.day)for(const q of S.qb.list)if(q.t==='floor'&&q.acc&&r.floor>=q.n)q.got=true;if(S.quest&&S.quest.day===S.day&&!S.quest.done&&r.floor>=S.quest.floor){S.quest.done=true;S.gold+=S.quest.reward;addFame(10);qd=` 의뢰 완료 보상으로 ${S.quest.reward}골드와 명성 10을 받았어요!`}window.LASTRUN={pets:r.runPets||[],floor:r.floor,gold:r.runGold,ore:r.runOre,mark:r.runMark,nm,nh,rrt,qd};D=null;afterRun(true);S.phase='evening';save();SCREEN='village';render();
 modal(`<div class="mhead"><h2>무사히 귀환</h2><button data-act="close">닫기</button></div><p>지하 ${r.floor}층에서 돌아왔어요. 골드 ${r.runGold}, 광석 ${r.runOre}${r.runMark?`, 수호자의 증표 ${r.runMark}`:''}${nm?`, 부산물 ${nm}개`:''}${nh?`, 약초 ${nh}개`:''}${rrt?`, ${rrt}`:''}을(를) 챙겼어요. 어느새 저녁이에요. '하루 마치기'에서 야식을 먹고 자거나 그냥 잠들어 다음 날로 넘어가세요.${qd}</p>${(r.runPets||[]).map(k=>`<p style="display:flex;align-items:center;gap:8px"><img src="assets/pet/${k}_ic.png?v=2" alt="" style="width:44px;height:44px;object-fit:contain"><b>새 펫 획득! ★${PETG[k]||1} ${PETS[k]}</b></p>`).join('')}${partyM().some(m=>condOf(m)!=='ok')?`<p class="dim">${partyM().map(m=>esc(m.name)+' '+condHtml(m)).join(' ')}</p>`:''}`);
}

/* ---------- 전투 ---------- */
const foes=u=>(u.side==='a'?B.e:B.a).filter(x=>x.hp>0);
const mates=u=>(u.side==='a'?B.a:B.e).filter(x=>x.hp>0);
const lowest=a=>a.slice().sort((x,y)=>x.hp/x.maxhp-y.hp/y.maxhp)[0];
const multi=(u,n,m)=>{for(let i=0;i<n;i++){const f=foes(u);if(!f.length)break;hit(u,pick(f),m)}};
