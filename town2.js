/* ---------- 마을 (위에서 내려다보는 타일 맵: 방향키 = 화면 방향) ---------- */
const VW2=30,VH2=20,VT=16,VK=3;
// 건물: 문은 door 칸. 문 칸으로 걸어 들어가면 실내로 들어간다.
const VB=[
 {id:'inn',n:'여관',x:1,y:6,w:6,h:5,roof:'#b0472f',roofD:'#7e2f1e',wall:'#dcc79c',door:[4,10],sign:'#f4f0e8'},
 {id:'tavern',n:'주점',x:7,y:6,w:5,h:5,roof:'#6e3c80',roofD:'#4a2658',wall:'#a07450',door:[9,10],sign:'#e8c25a'},
 {id:'guild',n:'길드 본부',x:17,y:4,w:7,h:7,roof:'#2a4a8a',roofD:'#1a3060',wall:'#c8c0b0',door:[20,10],flag:1,stone:1},
 {id:'forge',n:'대장간',x:24,y:6,w:5,h:5,roof:'#4a4a54',roofD:'#2f2f37',wall:'#8e8a83',door:[26,10],chim:1,stone:1},
 {id:'clinic',n:'의료시설',x:1,y:15,w:5,h:4,roof:'#3a7aa8',roofD:'#285878',wall:'#f0e9db',door:[3,15],top:1,cross:1},
 {id:'house2',n:'주민의 집',x:7,y:15,w:4,h:4,roof:'#4f7a46',roofD:'#365830',wall:'#d4c8b0',door:[8,15],top:1},
 {id:'farm',n:'농장 헛간',x:25,y:15,w:4,h:4,roof:'#c9a13b',roofD:'#9a7a24',wall:'#b07a48',door:[26,15],top:1}];
const VOBJ=[{id:'well',n:'우물',x:16,y:13},{id:'board',n:'의뢰 게시판',x:12,y:11},{id:'barrel',n:'술통',x:12,y:9},{id:'barrel',n:'술통',x:6,y:11},
 {id:'lamp',n:'가로등',x:11,y:11},{id:'lamp',n:'가로등',x:18,y:11},{id:'lamp',n:'가로등',x:11,y:14},{id:'lamp',n:'가로등',x:18,y:14},{id:'scare',n:'허수아비',x:20,y:17},{id:'anvil',n:'모루',x:28,y:11}];
const V={x:15,y:12,ax:null,ay:null,at:0,face:2,trail:[[15,13],[14,13],[14,12]],prev:null,path:[],goal:null,walkers:null,map:null,deco:null};
const VSTEP=150;
function vBuildMap(){
 const m=[];for(let y=0;y<VH2;y++){const r=[];for(let x=0;x<VW2;x++)r.push('g');m.push(r)}
 const set=(x,y,c)=>{if(m[y]&&m[y][x]!==undefined)m[y][x]=c};
 for(let x=0;x<VW2;x++){set(x,0,'T');set(x,VH2-1,'T')}for(let y=0;y<VH2;y++){set(0,y,'T');set(VW2-1,y,'T')}
 for(let x=1;x<VW2-1;x++){set(x,1,'T')}
 for(let y=2;y<=4;y++)for(let x=11;x<=17;x++)set(x,y,'C');set(14,4,'K');set(15,4,'K'); // 절벽과 동굴 입구
 for(let x=1;x<VW2-1;x++){set(x,12,'d');set(x,13,'d')}
 for(let y=5;y<=18;y++){set(14,y,'d');set(15,y,'d')}
 for(let y=11;y<=14;y++)for(let x=11;x<=18;x++)set(x,y,'p');
 for(const b of VB){for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++)set(x,y,'B');set(b.door[0],b.door[1],'D');
  const sy=b.top?b.door[1]-1:b.door[1]+1;for(let y=sy;b.top?y>=14:y<=11;b.top?y--:y++)if(m[y][b.door[0]]==='g')set(b.door[0],y,'d')}
 for(let y=15;y<=18;y++)for(let x=17;x<=23;x++)set(x,y,(x===17||x===23||y===18)?'f':'s');set(20,15,'f');set(17,15,'f');set(23,15,'f');for(let x=18;x<=22;x++)set(x,15,'f');set(20,15,'d');
 for(const [x,y] of [[3,3],[6,2],[8,3],[21,2],[24,3],[27,2],[10,17],[13,17],[16,17],[12,16]])if(m[y][x]==='g')set(x,y,'t');
 for(const o of VOBJ)set(o.x,o.y,'o');
 V.map=m;V.deco={};for(let y=0;y<VH2;y++)for(let x=0;x<VW2;x++){const h=(x*73856093^y*19349663)>>>0;V.deco[x+','+y]={g:['g1','g4','g5','g2','g8','g1','g4'][h%7],t:['tree1','tree2','pine','tree3','tree4','pine_s','bush2'][(h>>3)%7],f:(h>>5)%13===0?['flower1','flower2','tuft','mush'][(h>>8)%4]:null}}
}
const vCell=(x,y)=>V.map[y]&&V.map[y][x];
function vWalk(x,y){const c=vCell(x,y);return(c==='g'||c==='d'||c==='p'||c==='D'||c==='K')&&!vWalkerAt(x,y)}
function vWalkerAt(x,y){return(V.walkers||[]).some(w=>w.x===x&&w.y===y)||(!doyaOut()&&x===21&&y===11)}
function vBld(x,y){return VB.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)}
function vThing(x,y){// 그 칸에 있는 말 걸 대상
 if(!doyaOut()&&x===21&&y===11)return{id:'doya',n:'길드마스터 도야'};
 const w=(V.walkers||[]).find(q=>q.x===x&&q.y===y);if(w)return{id:'npc',n:'마을 주민'};
 const c=vCell(x,y);if(c==='B'||c==='D'){const b=vBld(x,y);return b&&{id:b.id,n:b.n}}
 if(c==='K'||c==='C')return{id:'cave',n:'던전 입구'};if(c==='s'||c==='f')return{id:'farm',n:'농장'};
 if(c==='o'){const o=VOBJ.find(q=>q.x===x&&q.y===y);return o&&{id:o.id,n:o.n}}return null}
function vEnter(id){if(id==='npc')return toast('주민: '+pick(TALK));if(id==='doya')return enterGuild();openPlace(id)}
function vStep(dx,dy){
 if(SCREEN!=='village'||!$('#modal').hidden||B)return;if(performance.now()-V.at<VSTEP)return;
 V.face=[[0,-1],[1,0],[0,1],[-1,0]].findIndex(o=>o[0]===dx&&o[1]===dy);const nx=V.x+dx,ny=V.y+dy,c=vCell(nx,ny);
 if(c==='D'||c==='K'){const t=vThing(nx,ny);V.path=[];return vEnter(t.id)}          // 문·동굴 입구로 걸어 들어가면 입장
 if(!vWalk(nx,ny)){const t=vThing(nx,ny);if(t&&!V.path.length&&(t.id==='npc'||t.id==='doya'))vEnter(t.id);V.path=[];return}
 V.prev=V.trail.map(p=>p.slice());V.trail.unshift([V.x,V.y]);V.trail.length=3;V.ax=V.x;V.ay=V.y;V.at=performance.now();V.x=nx;V.y=ny}
function vFacing(){const [dx,dy]=[[0,-1],[1,0],[0,1],[-1,0]][V.face];const a=vThing(V.x+dx,V.y+dy);if(a)return a;
 for(const [x,y] of [[0,-1],[1,0],[0,1],[-1,0]]){const t=vThing(V.x+x,V.y+y);if(t)return t}return null}
function vTalk(){if(SCREEN!=='village'||!$('#modal').hidden||B)return;const t=vFacing();if(!t)return toast('근처에 말을 걸 곳이 없어요');vEnter(t.id)}
function vPath(tx,ty,toAdj){const k=(x,y)=>x+','+y,prev=new Map([[k(V.x,V.y),null]]),q=[[V.x,V.y]];let end=null;
 while(q.length){const [x,y]=q.shift();if(toAdj?Math.abs(x-tx)+Math.abs(y-ty)===1:(x===tx&&y===ty)){end=[x,y];break}
  for(const [a,b] of [[0,1],[1,0],[-1,0],[0,-1]]){const X=x+a,Y=y+b,kk=k(X,Y);if(prev.has(kk))continue;const c=vCell(X,Y);if(!(c==='g'||c==='d'||c==='p')||vWalkerAt(X,Y))continue;prev.set(kk,[x,y]);q.push([X,Y])}}
 if(!end)return null;const p=[];let c=end;while(c&&!(c[0]===V.x&&c[1]===V.y)){p.unshift(c);c=prev.get(k(...c))}return p}
function vPlaceAtDoor(id){const b=VB.find(q=>q.id===id);if(!b)return;const [dx,dy]=b.door,oy=b.top?dy-1:dy+1;V.x=dx;V.y=oy;V.ax=null;V.path=[];V.goal=null;V.face=b.top?0:2;V.trail=[[dx,oy],[dx,oy],[dx,oy]];V.prev=null}
function vTile(e){const cv=$('#vmap'),r=cv.getBoundingClientRect();return[Math.floor((e.clientX-r.left)/r.width*VW2),Math.floor((e.clientY-r.top)/r.height*VH2)]}
function vClick(e){const [tx,ty]=vTile(e);let t=vThing(tx,ty);
 if(t){let goal=[tx,ty];if(t.id!=='npc'&&t.id!=='doya'){const b=VB.find(q=>q.id===t.id);if(b)goal=b.door;else if(t.id==='cave')goal=[14,4]}
  const atAdj=Math.abs(V.x-goal[0])+Math.abs(V.y-goal[1])===1;if(atAdj){V.path=[];return vEnter(t.id)}
  const p=vPath(goal[0],goal[1],true);if(p){V.path=p;V.goal=t.id}return}
 if(vWalk(tx,ty)){const p=vPath(tx,ty,false);if(p){V.path=p;V.goal=null}}}
let VA=0,VTT=0;
function rVillage(){
 if(!V.map)vBuildMap();if(!V.walkers)V.walkers=[{x:5,y:13,c:'#3a5aa8'},{x:22,y:12,c:'#a83a3a'},{x:14,y:7,c:'#6a8a3a'}];
 const W=innerWidth,H=innerHeight,sc=Math.min(W/(VW2*VT),H/(VH2*VT));
 $('#main').innerHTML=`<section class="gin"><canvas id="vmap" width="${VW2*VT*VK}" height="${VH2*VT*VK}" style="width:${Math.floor(VW2*VT*sc)}px;height:${Math.floor(VH2*VT*sc)}px" role="img" aria-label="잿빛언덕 마을"></canvas>
 <div id="ttip" hidden></div><div id="tprompt" hidden></div>${hudHtml()}${padHtml()}<p class="ghint">방향키·패드로 걷고, 문으로 걸어 들어가거나 Z로 말 걸기 · 건물을 누르면 걸어가서 들어가요</p><button class="gearb" data-act="reset" title="처음부터" aria-label="처음부터">${ic('gear')}</button></section>`;
 const cv=$('#vmap');cv.addEventListener('click',vClick);
 cv.addEventListener('mousemove',e=>{const [tx,ty]=vTile(e),o=vThing(tx,ty),tt=$('#ttip');cv.style.cursor=o?'pointer':'default';tt.hidden=!o;if(o){const pr=cv.parentElement.getBoundingClientRect();tt.textContent=o.n;tt.style.left=(e.clientX-pr.left+14)+'px';tt.style.top=(e.clientY-pr.top+10)+'px'}});
 cv.addEventListener('mouseleave',()=>$('#ttip').hidden=true);
 cancelAnimationFrame(VA);let wt=0;const loop=t=>{if(SCREEN!=='village'||!$('#vmap'))return;VA=requestAnimationFrame(loop);
  if($('#modal').hidden&&!B){const k=Object.keys(TKEY).find(k=>TKEY[k]);if(k){V.path=[];vStep(...DIRS[k])}
   else if(V.path.length&&performance.now()-V.at>=VSTEP){const [x,y]=V.path.shift();if(vWalk(x,y))vStep(x-V.x,y-V.y);else V.path=[];if(!V.path.length&&V.goal){const g=V.goal;V.goal=null;vEnter(g)}}}
  if(t-wt>700){wt=t;for(const w of V.walkers){if(Math.random()<.5)continue;const [a,b]=pick([[1,0],[-1,0],[0,1],[0,-1]]),X=w.x+a,Y=w.y+b,c=vCell(X,Y);if((c==='d'||c==='p')&&!(X===V.x&&Y===V.y)&&!V.trail.some(p=>p[0]===X&&p[1]===Y)&&!vWalkerAt(X,Y)){w.ax=w.x;w.ay=w.y;w.at=performance.now();w.x=X;w.y=Y}}}
  if(t-VTT<30)return;VTT=t;vDraw(t)};VA=requestAnimationFrame(loop);
}
function vDraw(t=performance.now()){
 const cv=$('#vmap');if(!cv)return;const c=cv.getContext('2d'),T=VT,f=Math.floor(t/150);c.setTransform(VK,0,0,VK,0,0);c.imageSmoothingEnabled=false;
 const im=n=>FIMG(n),drawImg=(n,cx,by,w)=>{const i=im(n);if(!i.complete||!i.naturalWidth)return;const h=w*i.naturalHeight/i.naturalWidth;c.imageSmoothingEnabled=true;c.drawImage(i,cx-w/2,by-h,w,h);c.imageSmoothingEnabled=false};
 const ripe=S.phase==='morning'&&!S.farmed;
 // 땅
 for(let y=0;y<VH2;y++)for(let x=0;x<VW2;x++){const ch=V.map[y][x],px=x*T,py=y*T,d=V.deco[x+','+y];
  const g=im('t_'+d.g);if(g.complete&&g.naturalWidth)c.drawImage(g,px,py,T+.3,T+.3);else{c.fillStyle='#5f9a3e';c.fillRect(px,py,T,T)}
  if(ch==='d'||ch==='D'&&false){const di=im('t_dirt');if(di.complete&&di.naturalWidth)c.drawImage(di,px,py,T+.3,T+.3);else{c.fillStyle='#b89a6a';c.fillRect(px,py,T,T)}}
  if(ch==='p'){c.fillStyle=(x+y)%2?'#a4a198':'#97948b';c.fillRect(px,py,T,T);c.fillStyle='#7d7a72';c.fillRect(px,py+T-1,T,1);c.fillRect(px+T-1,py,1,T)}
  if(ch==='s'){c.fillStyle=(y%2)?'#6a4428':'#5c3a22';c.fillRect(px,py,T,T);c.fillStyle='#3e7a2e';for(const dx of [3,8,13]){c.fillRect(px+dx,py+4,1,5);c.fillRect(px+dx-1,py+6,3,1)}if(ripe){c.fillStyle='#b8874a';for(const dx of [2,7,12])c.fillRect(px+dx,py+10,3,2)}}
  if(ch==='C'){c.fillStyle=(x*3+y*5)%4?'#6a6660':'#625e58';c.fillRect(px,py,T,T);c.fillStyle='#8a8680';c.fillRect(px,py,T,2);c.fillStyle='#4a4640';if((x+y)%3===0)c.fillRect(px+4,py+6,6,1)}
  if(ch==='K'){c.fillStyle='#6a6660';c.fillRect(px,py,T,T);c.fillStyle='#0a0706';c.fillRect(px+(x===14?3:0),py+3,T-3,T-3);c.fillStyle='#2a221c';c.fillRect(px,py+T-2,T,2)}
  if(d.f&&ch==='g')drawImg(d.f,px+T/2,py+T-2,9)}
 // 동굴 횃불
 for(const tx of [13,16]){const px=tx*T+8,py=4*T+2,fl=f%3;c.fillStyle='#3a2a1c';c.fillRect(px,py,1,8);c.fillStyle='#ff9a2a';c.fillRect(px-1,py-3-fl,3,3+fl);c.fillStyle='#ffe07a';c.fillRect(px,py-2-fl,1,2)}
 const L=[];
 // 건물
 for(const b of VB)L.push([b.y+b.h,()=>{const px=b.x*T,py=b.y*T,W=b.w*T,H=b.h*T,wallH=T*1.6,ry=py-6,rh=H-wallH+6;
  c.fillStyle='#00000030';c.fillRect(px+3,py+H-2,W,4);
  // 벽(앞면)
  c.fillStyle=b.wall;c.fillRect(px,py+H-wallH,W,wallH);c.fillStyle='#0002';c.fillRect(px,py+H-3,W,3);
  if(b.stone){c.fillStyle='#0001';for(let i=0;i<W;i+=6)c.fillRect(px+i+((Math.floor((py+H-wallH)/5))%2)*3,py+H-wallH,1,wallH)}
  // 지붕
  c.fillStyle=b.roofD;c.fillRect(px-2,ry,W+4,rh+2);c.fillStyle=b.roof;c.fillRect(px-2,ry,W+4,rh-4);
  for(let i=ry+3;i<ry+rh-4;i+=4){c.fillStyle='#0002';c.fillRect(px-2,i,W+4,1)}c.fillStyle='#fff2';c.fillRect(px-2,ry,W+4,2);
  if(b.chim){const f2=f;c.fillStyle='#5a5650';c.fillRect(px+W-14,ry-8,7,12);for(let k=0;k<3;k++){const ph=((t/1400+k/3)%1);c.fillStyle=`rgba(200,200,200,${.6*(1-ph)})`;c.fillRect(px+W-12+Math.sin(ph*6+k)*2,ry-10-ph*16,3+ph*3,3+ph*3)}}
  if(b.flag){c.fillStyle='#5a4a3a';c.fillRect(px+W/2,ry-16,1,16);for(let i=0;i<9;i++){const wv=Math.round(Math.sin(t/250+i*.7));c.fillStyle=i%4===3?'#e8c25a':'#2a4a8a';c.fillRect(px+W/2+1+i,ry-16+wv,1,6)}}
  // 창문
  const wy=py+H-wallH+4;for(let i=1;i<b.w;i++){const wx=px+i*T-4;if(Math.abs(b.x+i-.5-b.door[0])<1.2)continue;c.fillStyle='#3a2a1a';c.fillRect(wx,wy,8,7);c.fillStyle=S.phase==='afternoon'?'#ffd070':'#a8d8ff';c.fillRect(wx+1,wy+1,6,5);c.fillStyle='#3a2a1a';c.fillRect(wx+4,wy+1,1,5)}
  // 문
  const dx=b.door[0]*T,dy=py+H-wallH+2;c.fillStyle='#3a2414';c.fillRect(dx+2,dy,T-4,wallH-2);c.fillStyle='#6a4426';c.fillRect(dx+3,dy+1,T-6,wallH-3);c.fillStyle='#e8c25a';c.fillRect(dx+T-6,dy+wallH/2,1,2);
  if(b.cross){c.fillStyle='#d9483b';c.fillRect(dx+6,ry+rh-12,4,10);c.fillRect(dx+3,ry+rh-9,10,4)}
  // 이름
  c.font='bold 5px sans-serif';c.textAlign='center';const tw=c.measureText(b.n).width+6;c.fillStyle='#000a';c.fillRect(px+W/2-tw/2,ry+4,tw,8);c.fillStyle='#ffe9a0';c.fillText(b.n,px+W/2,ry+10);c.textAlign='left'}]);
 // 나무·물건
 for(let y=0;y<VH2;y++)for(let x=0;x<VW2;x++){const ch=V.map[y][x];if(ch==='T'||ch==='t'){const d=V.deco[x+','+y];L.push([y+1,()=>drawImg(ch==='T'?d.t:['tree1','tree2','bush2','tree4'][(x+y)%4],x*T+8,y*T+T+2,ch==='T'?26:22)])}
  if(ch==='f')L.push([y+1,()=>{c.fillStyle='#8a5a2b';c.fillRect(x*T,y*T+7,T,2);c.fillRect(x*T,y*T+11,T,2);c.fillStyle='#6a4022';c.fillRect(x*T+2,y*T+4,2,10);c.fillRect(x*T+12,y*T+4,2,10)}])}
 for(const o of VOBJ)L.push([o.y+1,()=>{const px=o.x*T,py=o.y*T;
  if(o.id==='well'){c.fillStyle='#6a6660';c.fillRect(px+1,py+5,14,10);c.fillStyle='#2a4a6a';c.fillRect(px+3,py+7,10,6);c.fillStyle='#8a3a2a';c.fillRect(px,py-4,16,4);c.fillStyle='#5a3a22';c.fillRect(px+1,py,2,6);c.fillRect(px+13,py,2,6)}
  else if(o.id==='board'){c.fillStyle='#5a3a22';c.fillRect(px+2,py+8,2,8);c.fillRect(px+12,py+8,2,8);c.fillStyle='#8a5a32';c.fillRect(px,py,16,10);c.fillStyle='#f0e6c8';c.fillRect(px+2,py+2,5,6);c.fillRect(px+9,py+2,5,5)}
  else if(o.id==='barrel'){drawImg('crate',px+8,py+T,12)}
  else if(o.id==='lamp'){c.fillStyle='#2a2a2a';c.fillRect(px+7,py-6,2,20);c.fillStyle=S.phase==='afternoon'?'#ffd86a':'#c8b88a';c.fillRect(px+5,py-9,6,4);if(S.phase==='afternoon'){c.fillStyle='rgba(255,210,110,.18)';c.beginPath();c.arc(px+8,py-7,10,0,7);c.fill()}}
  else if(o.id==='scare'){c.fillStyle='#6a4022';c.fillRect(px+7,py,2,15);c.fillRect(px+2,py+5,12,2);c.fillStyle='#c9a13b';c.fillRect(px+5,py-3,6,5);c.fillStyle='#a83a3a';c.fillRect(px+5,py+3,6,6)}
  else if(o.id==='anvil'){c.fillStyle='#4a4a52';c.fillRect(px+3,py+8,10,6);c.fillStyle='#7a7a84';c.fillRect(px+1,py+5,14,4)}}]);
 // 사람
 const sp=(img,x,y,flip)=>{if(!img||!img.complete)return;const px=x*T,py=y*T;c.fillStyle='#00000040';c.fillRect(px+3,py+T-2,10,2);if(flip){c.save();c.translate(px+T,0);c.scale(-1,1);c.drawImage(img,0,py-5,T,T);c.restore()}else c.drawImage(img,px,py-5,T,T)};
 const lerp=(o,dur)=>{const k=Math.min(1,(performance.now()-(o.at||0))/dur);return o.ax==null||k>=1?[o.x,o.y]:[o.ax+(o.x-o.ax)*k,o.ay+(o.y-o.ay)*k]};
 for(const w of V.walkers||[]){const [x,y]=lerp(w,500);L.push([y+1,()=>{const px=x*T+8,py=y*T+15;c.fillStyle='#00000040';c.fillRect(px-3,py,7,1);c.fillStyle='#2a221c';c.fillRect(px-2,py-4,1,4);c.fillRect(px+1,py-4,1,4);c.fillStyle=w.c;c.fillRect(px-3,py-10,7,6);c.fillStyle='#f0c8a0';c.fillRect(px-2,py-14,5,4);c.fillStyle='#4a3020';c.fillRect(px-2,py-15,5,1)}])}
 if(!doyaOut()){const dI=GIMG('assets/g/doya3.png');L.push([12,()=>{if(dI.complete&&dI.naturalWidth){const h=18,w=h*dI.naturalWidth/dI.naturalHeight;c.imageSmoothingEnabled=true;c.fillStyle='#00000040';c.fillRect(21*T+3,11*T+T-2,10,2);c.drawImage(dI,21*T+8-w/2,11*T+T-1-h-((f>>2)%2),w,h);c.imageSmoothingEnabled=false}}])}
 const lead=partyM().find(m=>m.hp>0)||partyM()[0],fol=partyM().filter(m=>m!==lead&&m.hp>0).slice(0,3),k=Math.min(1,(performance.now()-V.at)/VSTEP);
 fol.forEach((m,i)=>{const to=V.trail[i],fr=V.prev&&k<1?V.prev[i]:to,x=fr[0]+(to[0]-fr[0])*k,y=fr[1]+(to[1]-fr[1])*k;L.push([y+1,()=>sp(mercSpr(m).im,x,y,x>V.x)])});
 if(lead){const [x,y]=lerp(V,VSTEP);L.push([y+1.01,()=>sp(mercSpr(lead).im,x,y,V.face===3)])}
 L.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
 c.fillStyle=S.phase==='afternoon'?'rgba(255,140,50,.12)':'rgba(140,180,255,.04)';c.fillRect(0,0,VW2*T,VH2*T);
 // 말 걸기 안내
 const o=vFacing(),tp=$('#tprompt');if(tp){const ok=o&&$('#modal').hidden;tp.hidden=!ok;if(ok){const r=cv.getBoundingClientRect(),pr=cv.parentElement.getBoundingClientRect();tp.textContent='Z  '+o.n;tp.style.left=(r.left-pr.left+(V.x+.5)/VW2*r.width)+'px';tp.style.top=(r.top-pr.top+(V.y-.5)/VH2*r.height)+'px'}}
}
