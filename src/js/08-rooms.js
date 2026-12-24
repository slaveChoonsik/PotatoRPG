function gDraw(t=performance.now()){
 const cv=$('#gmap');if(!cv||!G)return;const c=cv.getContext('2d'),T=GT;c.setTransform(GK,0,0,GK,0,0);
 const f=Math.floor(t/150),px_=on=>{c.imageSmoothingEnabled=!on;c.imageSmoothingQuality='high'};
 const hd=(n,cx,by,w)=>{const im=GIMG(n);if(!im.complete||!im.naturalWidth)return;const h=w*im.naturalHeight/im.naturalWidth;px_(0);c.drawImage(im,cx-w/2,by-h,w,h)};
 c.fillStyle='#120e0c';c.fillRect(0,0,GW*T,GH*T);
 px_(0);
 for(let y=2;y<GH-1;y++)for(let x=1;x<GW-1;x++){const im=GIMG('t_'+['f2','f5','f6','f7'][(x*7+y*13)%4]);if(im.complete&&im.naturalWidth)c.drawImage(im,x*T,y*T,T+.3,T+.3)}
 for(let x=1;x<GW-1;x++){const im=GIMG('t_w2');if(im.complete&&im.naturalWidth)c.drawImage(im,x*T,T,T+.3,T+.3)}
 px_(1);
 for(let x=0;x<GW;x++){c.fillStyle='#1e1816';c.fillRect(x*T,0,T,T);c.fillStyle='#2e2420';c.fillRect(x*T,T-3,T,3)}
 for(let y=1;y<GH;y++){c.fillStyle='#1e1816';c.fillRect(0,y*T,T,T);c.fillRect((GW-1)*T,y*T,T,T)}
 for(let x=0;x<GW;x++){if(gch(x,12)==='E')continue;c.fillStyle='#1e1816';c.fillRect(x*T,12*T,T,T);c.fillStyle='#2e2420';c.fillRect(x*T,12*T,T,2)}
 c.fillStyle='#0a0706';for(let x=0;x<GW;x++)if(gch(x,12)==='E')c.fillRect(x*T+(gch(x-1,12)==='E'?0:1),12*T,T-(gch(x+1,12)==='E'?1:2),T);
 // 레드카펫
 c.fillStyle='#9a2626';c.fillRect(9*T+2,5*T,2*T-4,7*T);c.fillStyle='#c9a13b';c.fillRect(9*T+3,5*T,1,7*T);c.fillRect(11*T-4,5*T,1,7*T);c.fillStyle='#b83636';for(let y=5;y<12;y++)c.fillRect(10*T-2,y*T+6,4,4);
 // 벽 장식 (책장·벽난로·게시판)
 {const [px,py]=[T,T];c.fillStyle='#4a2e18';c.fillRect(px,py-6,2*T,T+6);for(let r=0;r<3;r++){c.fillStyle='#2a1a10';c.fillRect(px+1,py-5+r*7,2*T-2,6);for(let b=0;b<10;b++){c.fillStyle=['#a83a3a','#3a6aa8','#c9a13b','#3a8a5a','#8a5aa8'][(b+r)%5];c.fillRect(px+2+b*3,py-4+r*7+(b%2),2,5-(b%2))}}}
 {const px=4*T,py=T;c.fillStyle='#6e6a64';c.fillRect(px-1,py-4,2*T+2,T+4);c.fillStyle='#2a1a12';c.fillRect(px+5,py+3,2*T-10,T-3);const g=f%3;c.fillStyle='#ff7a2a';c.fillRect(px+9,py+8-g,14,8+g);c.fillStyle='#ffd040';c.fillRect(px+12,py+11-g,8,5+g);c.fillStyle='#8a8680';c.fillRect(px-2,py-5,2*T+4,2)}
 {const px=14*T,py=T;c.fillStyle='#6a4022';c.fillRect(px,py+1,2*T,12);c.fillStyle='#f0e6c8';c.fillRect(px+3,py+3,6,7);c.fillRect(px+18,py+3,7,6);c.fillStyle='#d9483b';c.fillRect(px+5,py+3,2,1);c.fillRect(px+21,py+3,2,1)}
 hd('crest',7*T,T+14,18);hd('crest',13*T,T+14,18);
 // 깊이순 오브젝트·사람
 const L=[];
 for(const o of GOB){if(o.pix==='tax'){L.push([o.y+o.h,()=>{px_(1);const px=o.x*T,py=o.y*T;c.fillStyle='#3a3a42';c.fillRect(px+2,py+3,12,12);c.fillStyle='#5a5a64';c.fillRect(px+2,py+3,12,3);c.fillStyle='#e8c25a';c.fillRect(px+6,py+4,4,1);c.fillRect(px+7,py+9,2,3)}]);continue}
  L.push([o.by,()=>{hd(o.src||o.img,(o.x+o.w/2)*T,o.by*T,o.dw);if(o.fl){px_(1);c.fillStyle=`rgba(255,200,90,${.12+.06*(f%3)})`;c.beginPath();c.arc((o.x+.5)*T,(o.by-1.6)*T,9,0,7);c.fill()}}])}
 const sp=(im,x,y,flip,sz=T,dy=-4)=>{if(!im.complete)return;px_(1);const px=x*T,py=y*T;c.fillStyle='#00000040';c.fillRect(px+3,py+T-2,10,2);if(flip){c.save();c.translate(px+T,0);c.scale(-1,1);c.drawImage(im,0,py+dy,sz,sz);c.restore()}else c.drawImage(im,px,py+dy,sz,sz)};
 L.push([5.1,()=>{const im=enSpr('doya').im;if(!doyaOut()&&im.complete&&im.naturalWidth){px_(0);const h=24,w=h*im.naturalWidth/im.naturalHeight,bx=10*T-w/2,by=2*T+5-h-((f>>2)%2)/GK;{const gr=c.createRadialGradient(10*T,by+h*.45,1,10*T,by+h*.45,16);gr.addColorStop(0,'rgba(230,215,255,.45)');gr.addColorStop(1,'rgba(230,215,255,0)');c.fillStyle=gr;c.fillRect(10*T-16,by-6,32,h+12)}c.fillStyle='#00000050';c.fillRect(10*T-5,2*T+3,10,2);c.drawImage(im,bx,by,w,h);px_(1);
  for(let i=0;i<4;i++){const a=t/400+i*Math.PI/2,fx=10*T+Math.cos(a)*9,fy=2*T-6+Math.sin(a)*3-(i%2)*2;c.fillStyle=i%2?'rgba(255,170,60,.9)':'rgba(255,90,40,.85)';c.fillRect(Math.round(fx),Math.round(fy),1.4,1.8);c.fillStyle='rgba(255,230,140,.9)';c.fillRect(Math.round(fx)+.3,Math.round(fy)+.3,.7,.7)}}}]);
 {const im=mong24().im;for(const m of (G.mongs||[]))L.push([m.y+.9,()=>{if(!im.complete)return;px_(1);const px=m.x*T,py=m.y*T,b=(f+m.i)%4<2?0:1;c.fillStyle='#00000040';c.fillRect(px+4,py+T-3,8,2);c.drawImage(im,px+3,py+4-b,10,10)}])}
 for(const n of gNpcs())L.push([n.y+1,()=>sp(mercSpr(n.m).im,n.x,n.y,n.x>9)]);
 const ld=gLead();if(ld)L.push([G.y+1,()=>sp(mercSpr(ld).im,G.x,G.y,G.face<0)]);
 L.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
 c.fillStyle='rgba(255,170,80,.06)';c.fillRect(0,0,GW*T,GH*T);
}

/* ---------- 건물 실내 (걸어 들어가서 사람에게 말 걸기) ---------- */
const RW=16,RH=11,RT=16,RK=3;
const NPCSPR=(k,body,pal,wp=[])=>hum24('npc24:'+k,body,pal,wp);
// 가구: [종류, x, y, w, h, id, 이름]  (종류별로 코드로 그린다. 이미지가 있으면 길드 본부 에셋을 재활용)
const ROOMS={
 inn:{n:'여관',floor:'wood',npc:{n:'여관 주인 한나',x:7,y:3,body:'hea',pal:{h:'#8a4a2a',c:'#c85a3a',a:'#e8c25a',g:'#e8c25a'},line:'푹 쉬고 가요. 용병 관리도 여기서 해요.',act:()=>P.inn()},
  furn:[['counter',5,4,5,1,'inn','여관 카운터'],['bed',1,3,2,2,'bed','침대'],['bed',1,6,2,2,'bed','침대'],['bed',13,3,2,2,'bed','침대'],['bed',13,6,2,2,'bed','침대'],['table',9,6,3,2,'table','식탁'],['img',4,8,1,1,'barrel','술통','barrel1'],['img',12,8,1,1,'plant','물약','pot_r'],['img',3,2,1,1,'candle','촛대','candle']],
  guests:()=>S.roster.filter(m=>!S.party.includes(m.id)&&m.hp>0),spots:[[8,6],[12,6],[8,7],[12,7],[4,4],[11,4]]},
 tavern:{n:'주점',floor:'wood',npc:{n:'주점 주인 브루노',x:8,y:2,body:'war',pal:{h:'#3a2a1a',c:'#6a4a8a',a:'#c9a13b',g:'#c9a13b'},line:'감자랑 골드만 주면 쓸 만한 녀석을 찾아다 주지.',act:()=>P.tavern()},
  furn:[['bar',3,3,10,1,'tavern','바 카운터'],['img',1,2,1,1,'barrel','술통','barrel1'],['img',14,2,1,1,'barrel','술통','barrel2'],['table',3,6,2,2,'table','테이블'],['table',8,6,2,2,'table','테이블'],['table',12,6,2,2,'table','테이블'],['img',1,8,1,1,'lamp','등불','lantern']],
  guests:()=>(S.scout?[S.scout]:[]),spots:[[5,7],[2,6],[7,6],[10,7],[11,6],[14,7]],guestAct:()=>P.tavern()},
 forge:{n:'대장간',floor:'stone',npc:{n:'대장장이 오르비',x:8,y:4,body:'war',pal:{h:'#2a2a2a',c:'#8a5a2b',a:'#d8dde3',g:'#d8dde3'},line:'재료만 가져오면 뭐든 두들겨 주지.',act:()=>P.forge()},
  furn:[['furnace',2,2,3,2,'forge','용광로'],['anvil',7,5,2,1,'forge','모루'],['rack',11,2,4,1,'rack','무기 진열대'],['img',13,6,1,1,'stash','재료 상자','assets/f/crate.png'],['img',2,7,1,1,'barrel','물통','barrel2']]},
 clinic:{n:'의료시설',floor:'tile',npc:{n:'치유사 엘린',x:8,y:3,body:'hea',pal:{h:'#e8d26a',c:'#f0ece0',a:'#3a7aa8',g:'#3a7aa8'},line:'다친 사람은 이쪽으로. 치료비는 정직하게 받아요.',act:()=>P.clinic()},
  furn:[['shelf',5,2,6,1,'shelf','약장'],['cot',1,4,2,1,'cot','간이 침대'],['cot',1,6,2,1,'cot','간이 침대'],['cot',1,8,2,1,'cot','간이 침대'],['cot',13,4,2,1,'cot','간이 침대'],['cot',13,6,2,1,'cot','간이 침대'],['cot',13,8,2,1,'cot','간이 침대'],['img',11,8,1,1,'plant','물약','pot_r']],
  guests:()=>S.roster.filter(m=>m.hp<=0),spots:[[1,4],[1,6],[1,8],[13,4],[13,6],[13,8]],lying:true},
 farm:{n:'농장 헛간',floor:'hay',npc:{n:'농부 바름',x:7,y:4,body:'arc',pal:{h:'#c9893a',c:'#6a8a3a',a:'#8a5a2b',g:'#8a5a2b'},line:'아침마다 밭을 봐 주면 감자랑 고구마를 나눠 줄게.',act:()=>P.farm()},
  furn:[['hay',1,2,3,2,'hay','건초 더미'],['hay',12,2,3,2,'hay','건초 더미'],['img',5,7,1,1,'stash','곡식 상자','assets/f/crate.png'],['img',10,7,1,1,'stash','곡식 상자','assets/f/crate.png'],['rack',6,2,4,1,'tools','농기구']]}};
let RM=null,RA=0,RTT=0;const RKEY={};
function rGrid(){const g=[];for(let y=0;y<RH;y++){const r=[];for(let x=0;x<RW;x++)r.push(y<2||x===0||x===RW-1||y===RH-1?'#':'.');g.push(r)}g[RH-1][7]='E';g[RH-1][8]='E';return g}
function rFurnAt(x,y){return RM.def.furn.find(f=>x>=f[1]&&x<f[1]+f[3]&&y>=f[2]&&y<f[2]+f[4])}
function rGuests(){const d=RM.def;if(!d.guests)return[];return d.guests().slice(0,d.spots.length).map((m,i)=>({m,x:d.spots[i][0],y:d.spots[i][1]}))}
function rAt(x,y){const d=RM.def;if(d.npc.x===x&&d.npc.y===y)return{k:'npc',n:d.npc.n};const g=rGuests().find(q=>q.x===x&&q.y===y&&!d.lying);if(g)return{k:'guest',m:g.m,n:g.m.name};
 if(d.lying){const g2=rGuests().find(q=>q.y===y&&x>=q.x&&x<q.x+2);if(g2)return{k:'guest',m:g2.m,n:g2.m.name+' (부상)'}}
 const f=rFurnAt(x,y);if(f)return{k:'furn',f,n:f[6]};return null}
function rWalk(x,y){const c=RM.g[y]&&RM.g[y][x];return(c==='.'||c==='E')&&!rAt(x,y)}
function enterRoom(id){
 const def=ROOMS[id];if(!def)return openPlace(id);closeModal();
 RM={id,def,g:rGrid(),x:7,y:RH-2,face:1,path:[],trail:[[8,RH-2],[7,RH-1],[8,RH-1]],prev:null,at:0};
 SCREEN='room';render();toast(def.npc.line?`${def.npc.n}: ${def.npc.line}`:`${def.n}에 들어왔어요`);
}
function leaveRoom(){const id=RM&&RM.id;RM=null;SCREEN='village';tPlaceAtDoor(id);render()}
function rTalk(o){
 if(!o)return;const d=RM.def;
 if(o.k==='npc')return d.npc.act();
 if(o.k==='guest')return d.guestAct?d.guestAct():openPlace('merc:'+o.m.id);
 const f=o.f,id=f[5];
 if(id===RM.id)return d.npc.act();
 if(id==='forge')return P.forge();if(id==='stash')return RM.id==='farm'?toast('곡식이 가득 들어 있어요'):P.forge();
 if(id==='bed')return toast(RM.id==='inn'?'푹신한 침대예요. 주인에게 말하면 하룻밤 쉴 수 있어요':'정돈된 침대예요');
 if(id==='barrel')return openPlace('barrel');
 if(id==='fire')return toast('장작이 타닥타닥 타고 있어요');
 if(id==='candle'||id==='lamp')return toast('불빛이 따뜻하게 일렁여요');
 if(id==='plant')return toast('빨간 물약이 담긴 병이에요. 함부로 마시면 안 될 것 같아요');
 if(id==='hay')return toast('건초 냄새가 구수해요');
 if(id==='herbs')return toast('붉은·푸른·황금 약초가 매달려 말라 가요');
 return toast(f[6]);
}
function rStep(dx,dy){
 if(!RM||B||!$('#modal').hidden)return;if(performance.now()-RM.at<130)return;RM.path=[];if(dx)RM.face=dx>0?1:-1;
 const nx=RM.x+dx,ny=RM.y+dy;
 if(rWalk(nx,ny)){RM.prev=RM.trail.map(p=>p.slice());RM.trail.unshift([RM.x,RM.y]);RM.trail.length=3;RM.ax=RM.x;RM.ay=RM.y;RM.at=performance.now();RM.x=nx;RM.y=ny;if(RM.g[ny][nx]==='E')return leaveRoom()}
 else rTalk(rAt(nx,ny));
}
function rFacing(){const N=[[0,-1],[RM.face,0],[-RM.face,0],[0,1]].map(([a,b])=>rAt(RM.x+a,RM.y+b)).filter(Boolean);return N.find(o=>o.k==='npc')||N.find(o=>o.k==='guest')||N.find(o=>o.f&&o.f[5]===RM.id)||N[0]||null}
function rPath(tx,ty){const q=[[RM.x,RM.y]],prev={};prev[RM.x+','+RM.y]=null;
 while(q.length){const [x,y]=q.shift();if(x===tx&&y===ty)break;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b,k=nx+','+ny;if(k in prev||!rWalk(nx,ny))continue;prev[k]=[x,y];q.push([nx,ny])}}
 if(!((tx+','+ty) in prev))return null;const p=[];let c=[tx,ty];while(c&&!(c[0]===RM.x&&c[1]===RM.y)){p.unshift(c);c=prev[c[0]+','+c[1]]}return p}
function rTile(e){const cv=$('#rmap'),r=cv.getBoundingClientRect();return[Math.floor((e.clientX-r.left)/r.width*RW),Math.floor((e.clientY-r.top)/r.height*RH)]}
function rClick(e){const [tx,ty]=rTile(e),o=rAt(tx,ty);
 if(o){// 옆 칸까지 걸어간 뒤 말 걸기
  const adj=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[tx+a,ty+b]).filter(([x,y])=>rWalk(x,y)||(x===RM.x&&y===RM.y));let best=null;
  for(const a of adj){if(a[0]===RM.x&&a[1]===RM.y){best=[];break}const p=rPath(...a);if(p&&(!best||p.length<best.length))best=p}
  if(best){RM.path=best;RM.goal=o}return}
 if(rWalk(tx,ty)){const p=rPath(tx,ty);if(p){RM.path=p;RM.goal=null}}}
function rRoom(){
 const W=innerWidth,H=innerHeight,sc=Math.min(W/(RW*RT),(H-60)/(RH*RT));
 $('#main').innerHTML=`<section class="gin"><canvas id="rmap" width="${RW*RT*RK}" height="${RH*RT*RK}" style="width:${Math.floor(RW*RT*sc)}px;height:${Math.floor(RH*RT*sc)}px" role="img" aria-label="${RM.def.n} 실내"></canvas>
 <div id="ttip" hidden></div><div id="tprompt" hidden></div>${hudHtml()}${qmenuHtml()}<button class="gearb" data-act="rexit" title="밖으로 나가기" aria-label="밖으로 나가기">${ic('door')}</button>
 <p class="ghint">${esc(RM.def.n)} · 방향키로 걷고 Z로 말 걸기 · 아래쪽 문으로 나가요</p>${padHtml()}</section>`;
 const cv=$('#rmap');cv.addEventListener('click',rClick);
 cv.addEventListener('mousemove',e=>{const [tx,ty]=rTile(e),o=rAt(tx,ty),tt=$('#ttip');cv.style.cursor=o?'pointer':'default';tt.hidden=!o;if(o){const pr=cv.parentElement.getBoundingClientRect();tt.textContent=o.n;tt.style.left=(e.clientX-pr.left+14)+'px';tt.style.top=(e.clientY-pr.top+10)+'px'}});
 cv.addEventListener('mouseleave',()=>$('#ttip').hidden=true);
 cancelAnimationFrame(RA);const loop=t=>{if(SCREEN!=='room'||!$('#rmap')||!RM)return;RA=requestAnimationFrame(loop);
  const k=Object.keys(RKEY).find(k=>RKEY[k]);if(k&&$('#modal').hidden)rStep(...DIRS[k]);
  if(RM.path.length&&performance.now()-RM.at>=130&&$('#modal').hidden){const [x,y]=RM.path.shift();if(rWalk(x,y)){rStep(x-RM.x,y-RM.y)}else RM.path=[];if(!RM)return;if(!RM.path.length&&RM.goal){const g=RM.goal;RM.goal=null;rTalk(g)}}
  if(t-RTT<33)return;RTT=t;rDraw(t)};RA=requestAnimationFrame(loop);
}
function rDraw(t=performance.now()){
 const cv=$('#rmap');if(!cv||!RM)return;const c=cv.getContext('2d'),T=RT,d=RM.def,f=Math.floor(t/150);c.setTransform(RK,0,0,RK,0,0);c.imageSmoothingEnabled=false;
 c.fillStyle='#120e0c';c.fillRect(0,0,RW*T,RH*T);
 // 바닥
 for(let y=2;y<RH-1;y++)for(let x=1;x<RW-1;x++){const px=x*T,py=y*T,h=(x*7+y*13)%4;
  if(d.floor==='wood'&&TOK('wood')){c.drawImage(TIMG('wood'),px,py,T,T)}
  else if(d.floor==='wood'){for(let r=0;r<4;r++){c.fillStyle=['#8a6038','#7e5632','#93683e','#83593a'][(r+y*3+(x>>1))%4];c.fillRect(px,py+r*4,T,4);c.fillStyle='#5a3a22';c.fillRect(px,py+r*4+3,T,1);if((x*5+y*3+r*7)%6===0)c.fillRect(px+((r*5+x*3)%T),py+r*4,1,3)}}
  else if(d.floor==='stone'){c.fillStyle=(x+y)%2?'#5a5650':'#625e58';c.fillRect(px,py,T,T);c.fillStyle='#4a4640';c.fillRect(px,py+T-1,T,1);c.fillRect(px+T-1,py,1,T)}
  else if(d.floor==='tile'){c.fillStyle=(x+y)%2?'#e8e2d4':'#d8d0c0';c.fillRect(px,py,T,T)}
  else{c.fillStyle=(x+y)%2?'#b8944a':'#a8843e';c.fillRect(px,py,T,T);c.fillStyle='#d8b860';c.fillRect(px+(h*3)%12,py+5,4,1);c.fillRect(px+(h*5)%11,py+11,3,1)}}
 // 벽
 const wallCol={wood:['#4a3020','#6a4a30'],stone:['#2e2c2a','#4a4642'],tile:['#a8b8c8','#c8d4e0'],hay:['#5a3a22','#7a5434']}[d.floor];
 for(let x=0;x<RW;x++){c.fillStyle='#1e1816';c.fillRect(x*T,0,T,T);c.fillStyle=wallCol[1];c.fillRect(x*T,T,T,T);c.fillStyle=wallCol[0];c.fillRect(x*T,2*T-3,T,3);if(x%3===1){c.fillStyle=wallCol[0];c.fillRect(x*T+2,T+3,1,T-6)}}
 for(let y=1;y<RH;y++){c.fillStyle='#1e1816';c.fillRect(0,y*T,T,T);c.fillRect((RW-1)*T,y*T,T,T)}
 for(let x=0;x<RW;x++){if(RM.g[RH-1][x]==='E'){c.fillStyle='#0a0706';c.fillRect(x*T,(RH-1)*T,T,T);c.fillStyle='#6a4a2a';c.fillRect(x*T,(RH-1)*T,T,2);continue}c.fillStyle='#1e1816';c.fillRect(x*T,(RH-1)*T,T,T);c.fillStyle='#2e2420';c.fillRect(x*T,(RH-1)*T,T,2)}
 // 창문
 for(const wx of [3,12]){c.fillStyle='#2a3a5a';c.fillRect(wx*T+2,T+2,T-4,T-6);c.fillStyle=isDusk()?'#ffb070':'#a8d8ff';c.fillRect(wx*T+3,T+3,T-6,T-8);c.fillStyle=wallCol[0];c.fillRect(wx*T+7,T+3,1,T-8)}
 const L=[];
 const img=(n,cx,by,w)=>{const im=GIMG(n);if(!im.complete||!im.naturalWidth)return;const h=w*im.naturalHeight/im.naturalWidth;c.imageSmoothingEnabled=true;c.drawImage(im,cx-w/2,by-h,w,h);c.imageSmoothingEnabled=false};
 for(const fu of d.furn){const [k,x,y,w,h]=fu,px=x*T,py=y*T,W=w*T,H=h*T;L.push([y+h-.5,()=>{
  if(k==='img')return img(fu[7],px+T/2,py+T,14);
  const tw=(n,cxp,by,w)=>{if(!TOK(n))return false;const im=TIMG(n),h=w*im.naturalHeight/im.naturalWidth;c.imageSmoothingEnabled=true;c.drawImage(im,cxp-w/2,by-h,w,h);c.imageSmoothingEnabled=false;return true},ts=(n,X,Y,w,h)=>{if(!TOK(n))return false;c.imageSmoothingEnabled=true;c.drawImage(TIMG(n),X,Y,w,h);c.imageSmoothingEnabled=false;return true};
  if((k==='bar'||k==='counter')&&ts(k==='bar'?'bar':'bar2',px-2,py-3,W+4,22))return;
  if(k==='bed'&&tw(RM.id==='inn'?'bed':'bed2',px+W/2,py+H,W-3))return;
  if(k==='table'&&tw(w>=3?(RM.id==='inn'?'ctable':'ltable'):'stable',px+W/2,py+H,W-2))return;
  if(k==='cauldron'&&tw('caul',px+W/2,py+H+4,28)){for(let i=0;i<3;i++){const ph=((t/700+i/3)%1);c.fillStyle=`rgba(150,255,160,${.8*(1-ph)})`;c.fillRect(px+8+i*6,py-6-ph*12,2,2)}return}
  if(k==='herbs'&&tw('rack',px+W/2+2,py+H-6,32))return;
  if(k==='counter'||k==='bar'){c.fillStyle='#5a3a22';c.fillRect(px,py+2,W,H+4);c.fillStyle='#8a5a32';c.fillRect(px,py,W,5);c.fillStyle='#3a2414';c.fillRect(px,py+H+4,W,2);if(k==='bar')for(let i=0;i<w;i+=2){c.fillStyle='#c9a13b';c.fillRect(px+i*T+5,py-4,3,4);c.fillStyle='#e8e0d0';c.fillRect(px+i*T+10,py-3,3,3)}return}
  if(k==='bed'){c.fillStyle='#6a4428';c.fillRect(px+1,py+1,W-2,H-2);c.fillStyle='#f0ece0';c.fillRect(px+3,py+3,W-6,7);c.fillStyle=RM.id==='inn'?'#b0472f':'#4f7a46';c.fillRect(px+3,py+10,W-6,H-13);c.fillStyle='#0003';c.fillRect(px+3,py+10,W-6,2);return}
  if(k==='cot'){c.fillStyle='#8a8a90';c.fillRect(px+1,py+3,W-2,H-4);c.fillStyle='#ffffff';c.fillRect(px+2,py+4,W-4,H-7);c.fillStyle='#d8e4f0';c.fillRect(px+2,py+4,6,H-7);return}
  if(k==='table'){c.fillStyle='#3a2414';c.fillRect(px+3,py+H-4,2,4);c.fillRect(px+W-5,py+H-4,2,4);c.fillStyle='#8a5a32';c.fillRect(px+1,py+3,W-2,H-8);c.fillStyle='#a87444';c.fillRect(px+1,py+3,W-2,3);c.fillStyle='#e8e0d0';c.fillRect(px+6,py+6,4,3);c.fillStyle='#c9a13b';c.fillRect(px+W-12,py+5,3,4);return}
  if(k==='furnace'){c.fillStyle='#4a4642';c.fillRect(px,py-6,W,H+6);c.fillStyle='#2a2624';c.fillRect(px+8,py+8,W-16,H-10);const g=f%3;c.fillStyle='#ff7a2a';c.fillRect(px+10,py+14-g,W-20,H-18+g);c.fillStyle='#ffd040';c.fillRect(px+14,py+18-g,W-28,H-24+g);c.fillStyle='#6a6660';c.fillRect(px+W/2-3,py-14,6,10);return}
  if(k==='anvil'){c.fillStyle='#3a3a40';c.fillRect(px+6,py+8,W-12,6);c.fillStyle='#6a6a74';c.fillRect(px+2,py+3,W-4,6);c.fillStyle='#9a9aa4';c.fillRect(px+2,py+3,W-4,2);c.fillStyle='#5a3a22';c.fillRect(px+8,py+14,W-16,2);return}
  if(k==='rack'){c.fillStyle='#5a3a22';c.fillRect(px,py-4,W,4);for(let i=0;i<w*2;i++){c.fillStyle=RM.id==='farm'?'#8a6a3a':'#c8ccd4';c.fillRect(px+3+i*8,py-12,2,14);c.fillStyle=RM.id==='farm'?'#9a9a9a':'#6a5a3a';c.fillRect(px+2+i*8,py-14,4,3)}return}
  if(k==='shelf'){c.fillStyle='#5a3a22';c.fillRect(px,py-8,W,H+6);for(let r=0;r<2;r++){c.fillStyle='#3a2414';c.fillRect(px+1,py-6+r*7,W-2,6);for(let b=0;b<w*4;b++){c.fillStyle=['#a83a3a','#3a8a5a','#e8e0d0','#3a6aa8','#c9a13b'][(b+r*2)%5];c.fillRect(px+2+b*4,py-5+r*7,2,4)}}return}
  if(k==='fire'){c.fillStyle='#6e6a64';c.fillRect(px,py-6,W,H+6);c.fillStyle='#2a1a12';c.fillRect(px+6,py+1,W-12,H-2);const g=f%3;c.fillStyle='#ff7a2a';c.fillRect(px+12,py+6-g,W-24,8+g);c.fillStyle='#ffd040';c.fillRect(px+16,py+9-g,W-32,5+g);return}
  if(k==='cauldron'){c.fillStyle='#3a3a40';c.fillRect(px+2,py+2,W-4,H+2);c.fillStyle='#24242a';c.fillRect(px+4,py+H,W-8,4);c.fillStyle='#5aca6a';c.fillRect(px+4,py+1,W-8,5);for(let i=0;i<3;i++){const ph=((t/700+i/3)%1);c.fillStyle=`rgba(150,255,160,${.8*(1-ph)})`;c.fillRect(px+6+i*7,py-ph*14,3,3)}c.fillStyle='#ff7a2a';c.fillRect(px+8,py+H+4,W-16,2);return}
  if(k==='herbs'){c.fillStyle='#5a3a22';c.fillRect(px,py,W,2);c.fillRect(px+1,py,2,H);c.fillRect(px+W-3,py,2,H);for(let i=0;i<5;i++){c.fillStyle=['#e0504a','#4a8ae0','#5aa05a','#f2c94c','#e0504a'][i];c.fillRect(px+4+i*5,py+2,3,8+(i%2)*3)}return}
  if(k==='hay'){c.fillStyle='#c8a048';c.fillRect(px+1,py+2,W-2,H-3);c.fillStyle='#e0c060';for(let i=0;i<8;i++)c.fillRect(px+3+(i*7)%(W-6),py+4+(i*5)%(H-8),5,1);c.fillStyle='#8a6a2a';c.fillRect(px+1,py+H-3,W-2,2);return}
 }])}
 const sp=(im,x,y,flip,lying)=>{if(!im||!im.complete)return;const px=x*T,py=y*T;c.fillStyle='#00000040';c.fillRect(px+3,py+T-2,10,2);if(lying){c.save();c.translate(px+T+4,py+T/2);c.rotate(-Math.PI/2);c.drawImage(im,-8,-12,T,T);c.restore();return}
  if(flip){c.save();c.translate(px+T,0);c.scale(-1,1);c.drawImage(im,0,py-4,T,T);c.restore()}else c.drawImage(im,px,py-4,T,T)};
 const n=d.npc,nim=NPCSPR(RM.id,n.body,n.pal).im;L.push([n.y+.9,()=>{sp(nim,n.x,n.y,false);if(f%12<6){c.fillStyle='#ffe9a0';c.fillRect(n.x*T+7,n.y*T-9,2,2)}}]);
 for(const g of rGuests())L.push([g.y+.8,()=>sp(mercSpr(g.m).im,g.x,g.y,g.x>RW/2,d.lying)]);
 // 동료는 줄지어 따라온다
 const lead=gLead(),fol=partyM().filter(m=>m!==lead&&m.hp>0).slice(0,3),k=Math.min(1,(performance.now()-RM.at)/130);
 fol.forEach((m,i)=>{const to=RM.trail[i],fr=RM.prev&&k<1?RM.prev[i]:to;if(!to||to[1]>=RH-1)return;const x=fr[0]+(to[0]-fr[0])*k,y=fr[1]+(to[1]-fr[1])*k;L.push([y+1,()=>sp(mercSpr(m).im,x,y,x<RM.x)])});
 if(lead){const x=RM.ax!=null&&k<1?RM.ax+(RM.x-RM.ax)*k:RM.x,y=RM.ay!=null&&k<1?RM.ay+(RM.y-RM.ay)*k:RM.y;L.push([y+1.01,()=>sp(mercSpr(lead).im,x,y,RM.face<0)])}
 L.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
 c.fillStyle=isDusk()?'rgba(255,150,60,.07)':'rgba(255,220,160,.04)';c.fillRect(0,0,RW*T,RH*T);
 // 말 걸기 안내
 const o=rFacing(),tp=$('#tprompt'),cvr=cv.getBoundingClientRect(),pr=cv.parentElement.getBoundingClientRect();
 if(tp){tp.hidden=!o||!$('#modal').hidden;if(o){tp.textContent='Z  '+o.n;tp.style.left=(cvr.left-pr.left+(RM.x+.5)/RW*cvr.width)+'px';tp.style.top=(cvr.top-pr.top+(RM.y-.4)/RH*cvr.height)+'px'}}
}
/* ---------- 화면 방향 패드 (마을·실내 공통, 터치용) ---------- */
function padHtml(){return`<div class="vpad" aria-label="이동 패드"><span></span><button data-pad="u" aria-label="위">▲</button><span></span><button data-pad="l" aria-label="왼쪽">◀</button><button data-act="vz" aria-label="말 걸기">Z</button><button data-pad="r" aria-label="오른쪽">▶</button><span></span><button data-pad="d" aria-label="아래">▼</button><span></span></div>`}

/* ---------- 농장 ---------- */
function startFarm(){return startFarm2()}
function startFarmOld(){closeModal();const t0=farmT0();F={t:t0,t0,plots:Array.from({length:16},()=>({s:0})),got:{p:0,s:0,w:0,c:0,h:0}};SCREEN='farm';render();F.iv=setInterval(farmTick,200)}
function farmTick(){
 const now=performance.now();F.t-=.2;
 for(const p of F.plots){if(p.s==='grow'&&now>p.at){p.s='ripe';p.until=now+R(1100,1700)}else if(p.s==='ripe'&&now>p.until)p.s=0}
 if(Math.random()<Math.min(.95,.3*15/F.t0)){const e=F.plots.filter(p=>!p.s);if(e.length){const p=pick(e);p.s='grow';p.at=now+R(500,1300)*F.t0/15;p.k=cropPick()}}
 if(F.t<=0){clearInterval(F.iv);const g=F.got,mul=(S.bonus&&S.bonus.day===S.day&&S.bonus.farm?2:1),ex=k=>{let n=g[k]*mul;for(let i=0;i<g[k];i++)if(Math.random()<.1*(fl('farm')-1))n++;return n};const got={p:ex('p'),s:ex('s'),w:ex('w'),c:ex('c'),h:ex('h')};
  S.food.p+=got.p;S.food.s+=got.s;S.res.wheat+=got.w;S.res.carrot+=got.c;let hr=0,hb=0;for(let i=0;i<got.h;i++)Math.random()<.7?hr++:hb++;S.herbs.r+=hr;S.herbs.b+=hb;S.rec.harvest=(S.rec.harvest||0)+got.p+got.s+got.w+got.c+got.h;
  S.farmed=true;S.phase='forenoon';F=null;SCREEN='village';save();render();
  modal(`<div class="mhead"><h2>수확 끝</h2><button data-act="close">닫기</button></div><p>감자 ${got.p} · 고구마 ${got.s} · 밀 ${got.w} · 당근 ${got.c}${got.h?` · 약초 ${got.h} (붉은 ${hr}, 푸른 ${hb})`:''}를 거뒀어요.${mul>1?' 풍작이라 두 배예요!':''} 이제 오전이에요. 용병단을 준비해 던전으로 떠나세요.</p>`);return}
 rFarm();
}
function rFarm(){if(F&&F.v2)return rFarm2();
 if(!$('#farm'))$('#main').innerHTML=`<section class="gate"><div class="mhead"><h2>아침 농장</h2><b id="ft"></b></div><div class="farm" id="farm"></div><p class="dim" id="fg"></p></section>`;
 $('#ft').textContent=`남은 시간 ${Math.max(0,Math.ceil(F.t))}초`;$('#fg').textContent=Object.keys(CROP).filter(k=>k!=='h'||fl('farm')>=2).map(k=>`${CROP[k].n} ${F.got[k]}`).join(' · ');
 $('#farm').innerHTML=F.plots.map((p,i)=>`<button class="plot ${p.s||''} ${p.k&&p.k!=='p'?p.k:''}" data-act="crop" data-v="${i}" aria-label="밭 ${i+1}"><i></i></button>`).join('');
}

/* ---------- 던전 ---------- */
function openMap(){
 const W=48,H=32,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>(x<2||y<2||x>=W-2||y>=H-2)?1:0));
 for(let i=0;i<34;i++){const cx=R(3,W-4),cy=R(3,H-4),r=R(1,3);for(let y=cy-r-1;y<=cy+r+1;y++)for(let x=cx-r-1;x<=cx+r+1;x++)if(g[y]&&g[y][x]===0&&(x-cx)**2+(y-cy)**2<=r*r+Math.random()*2)g[y][x]=1}
 for(let i=0;i<R(1,3);i++){const cx=R(8,W-9),cy=R(6,H-7),rx=R(2,4),ry=R(1,3);for(let y=cy-ry;y<=cy+ry;y++)for(let x=cx-rx;x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1)g[y][x]=2}
 for(let i=0;i<110;i++){const x=R(2,W-3),y=R(2,H-3);if(Math.random()<.5&&g[y][x]===0)g[y][x]=1}
 return g;
}
function bfs(g,sx,sy){const d=g.map(r=>r.map(()=>-1)),q=[[sx,sy]];d[sy][sx]=0;
 while(q.length){const [x,y]=q.shift();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b;if(g[ny]&&g[ny][nx]===0&&d[ny][nx]<0){d[ny][nx]=d[y][x]+1;q.push([nx,ny])}}}return d}
const MARTG={"1":{"W":34,"H":19,"g":["0000000000000000000000000000000000","0000000000000000000000000000000000","0000000000000000000000000000000000","0000000000000000000000000000000110","0011111101010010000010011111111110","0000000000010011111110011010000010","0000000001010101010101010110000000","0000000001010101010101010111111100","0011111101010101010101010101010100","0100000001010101010101110101010100","0100000001010001000100101101010100","0100000001010001000100100101010100","0111111111011111111111111111111100","0100000001110110010110000100000000","0100000111111100111000100001110000","0001111111111100111001111111111000","0000000000000000111000000000000000","0000000000000001111100000000000000","0000000000000001111100000000000000"],"st":[17,18],"ex":[32,3]},"2":{"W":34,"H":19,"g":["0000000000000000000000000000000000","0000000000000000000000000000000000","0000000000000000000000000000000000","0000000000000000010000000000001000","0000000001111111111111111110011000","0001111101010101010100110111111100","0010101101010101010100100100101100","0011111101010101010100100100101100","0011000111111111111111111100111000","0000000001110101000101010000000000","0000000001110101000101010111111100","0000001001111111100011111101000100","0000001000110110000010011001000100","0011111111100011000110001111111110","0001100001110111111101111001111000","0000100001110111111101101000001000","0000001111001100110000001100000000","0000000100000000000000000000000000","0000000000000000000000000000000000"],"st":[17,3],"ex":[30,3]},"3":{"W":34,"H":19,"g":["0000000000000000000000000000000000","0000000000000000000000000000000000","0000000000000000000000000000000000","0000000000000000000000000000000000","0000011111111100000001111001110100","0011111111101100000001001001111100","0010100000101001111001111111110110","0010001111101101111001110010010010","0011000101000111111111001111110010","0001110111111011111110111000000010","0000010000100001000100001000000010","0011110000101111111111111001000110","0010000000110010010010011011110111","0000000011100111111111000000110010","0000000110000001111100000000011000","0000000100000000111000000000000000","0000000000000000111000000000000000","0000000000000000000000000000000000","0000000000000000000000000000000000"],"st":[17,14],"ex":[17,7]}};
const DT=()=>D&&D.th&&DTH[D.th];
const MG=()=>(DT()?DT().G():MARTG)[D.floor],MFLR=()=>DT()?DT().img(D.floor):'assets/mart/f'+D.floor+'.png?v=5',MLF=()=>DT()?DT().F:3;
/* 위층 포탈 범위: 그림 속 마법진(계단)의 [중심x, 중심y, 가로 반지름, 세로 반지름] — 단위는 맵 칸. 그림을 바꾸면 여기도 맞출 것 */
const PZONE={mart:{1:[32.35,3.7,1.2,1.2],2:[30.15,3.7,1.3,1.2]},
 castle:{1:[24.5,7.4,2.6,1.4],2:[42.26,9.56,2.1,1.35],3:[24.06,14.47,1.7,1.3],4:[42.35,6.18,2,1.35],5:[42.35,6.18,2,1.35]},
 cafe:{1:[29.5,7.8,1.1,1.4]},
 ice:{1:[6.41,7.2,2.06,1.4],2:[42.59,6.56,1.9,1.35],3:[5.74,6.41,1.8,1.3],4:[42.3,6.4,1.8,1.3],5:[4.65,7.03,1.55,1.2]},
 fox:{1:[23.97,6.41,2,1.35],2:[5.7,6.38,1.8,1.25],3:[43.24,5.56,1.65,1.15],4:[6.74,4.65,1.65,1.15],6:[43.53,4.53,1.5,1.1],7:[7,5.41,1.6,1.2],8:[7.97,5.24,1.3,1]},
 book:{1:[24,14.9,3,2.6],2:[44.18,5.15,2,1.4],3:[5,27.56,2,1.45],4:[43.5,27.35,2.35,1.65],5:[20,20.35,2.05,1.5]},
 clinic:{1:[24,3.88,2.2,1.6],2:[24,3.88,2.2,1.6],3:[24,3.88,2.2,1.6],4:[24,3.88,2.2,1.6]}};
/* 포탈 칸 계산: 마법진 안에 들어오는 칸 중 걸어갈 수 있는 곳 전부. 그림에 마법진이 없는 층은 표시 주변 3×3칸 */
function portalOf(g,st,ex){const th=(D.th&&DTH[D.th])?D.th:'mart',F=MLF();if(D.floor>=F)return null;const q=(PZONE[th]||{})[D.floor],z=q?[q[0]+3,q[1]+3,q[2],q[3]]:[ex[0]+.5,ex[1]+.5,1.5,1.5];
 const d=bfs(g,st[0],st[1]),t=[];g.forEach((r,y)=>r.forEach((v,x)=>{if(v===0&&d[y][x]>=0&&((x+.5-z[0])/(z[2]+.15))**2+((y+.5-z[1])/(z[3]+.15))**2<=1)t.push([x,y])}));if(!t.length)return null;
 t.sort((a,b)=>Math.hypot(a[0]+.5-z[0],a[1]+.5-z[1])-Math.hypot(b[0]+.5-z[0],b[1]+.5-z[1]));return{z,c:t[0],s:new Set(t.map(p=>p.join(',')))}}
const onPortal=(x,y)=>D.pz?D.pz.s.has(x+','+y):x===D.sx&&y===D.sy;
/* 귀환 자리 = 시작 지점 푸른 원판 전체(2026-12-24 사용자 「점이 아니라 파란색 위에서」). 원판 크기는 그 던전 위층 포탈 원판(PZONE)과 같다고 보고, 시작 칸을 가운데로 한 타원 안이면 됨.
   PZONE이 없는 던전(광진마트 바깥·미궁 등)은 시작 칸 둘레 1칸. */
function onStart(x,y){if(!D)return false;if(x===D.stx&&y===D.sty)return true;const th=(D.th&&DTH[D.th])?D.th:'mart',Z=PZONE[th]||{};let q=Z[D.floor];if(!q){const v=Object.values(Z);q=v[0]}
 /* 그린 원판은 빛까지 포함하면 PZONE 타원보다 크고, 던전에 따라 시작 칸이 원판 아래쪽에 있어서(사용자 화면) 넉넉히: 가로 ×1.25+0.5, 세로 ×1.25+0.9, 가운데를 반 칸 위로 */
 const rx=q?q[2]*1.25+.5:1.5,ry=q?q[3]*1.25+.9:1.6;if(D.g&&!(D.g[y]&&D.g[y][x]===0))return false;return((x+.5-(D.stx+.5))/rx)**2+((y+.5-(D.sty))/ry)**2<=1}
function martGrid(){const m=MG(),W=m.W+6,H=m.H+6,g=[];for(let y=0;y<H;y++){const r=[];for(let x=0;x<W;x++){const v=m.g[y-3]&&m.g[y-3][x-3];r.push(v==='1'?0:1)}g.push(r)}return{g,st:[m.st[0]+3,m.st[1]+3],ex:[m.ex[0]+3,m.ex[1]+3]}}
function martGround(){const m=MG(),cv=document.createElement('canvas');cv.width=D.W*64;cv.height=D.H*64;const c=cv.getContext('2d');c.fillStyle='#120a18';c.fillRect(0,0,cv.width,cv.height);const im=GIMG(MFLR());const go=()=>{c.imageSmoothingEnabled=false;c.drawImage(im,3*64,3*64,m.W*64,m.H*64);if(D.floor===1&&!DT()){const ex=(3+17.5)*64,ey=(3+17.2)*64;c.font='bold 44px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif';c.textAlign='center';c.textBaseline='middle';const w=c.measureText('입구').width+44;c.fillStyle='rgba(60,20,70,.85)';c.beginPath();c.roundRect(ex-w/2,ey-30,w,60,30);c.fill();c.lineWidth=4;c.strokeStyle='#ffd8f4';c.stroke();c.fillStyle='#fff';c.fillText('입구',ex,ey+2)}};if(im.complete&&im.naturalWidth)go();else im.addEventListener('load',()=>{go();if(SCREEN==='dungeon')draw()});D.gc=cv}
function startMart(){if(!partyM().some(m=>m.hp>0))return toast('출전할 수 있는 용병이 없어요. 하루를 마치고 쉬면 회복돼요.');if(S.phase==='evening'||S.phase==='night')return toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');
 S.phase='afternoon';S.rec.runs++;closeModal();D={floor:1,mart:true,runGold:0,runOre:0,runMark:0,runMats:{}};genFloor();SCREEN='dungeon';render();toast('마트에 들어섰어요… 뭔가 카트가 움직여요');setTimeout(()=>tut('gauge'),600)}
function startCafe(){if(!partyM().some(m=>m.hp>0))return toast('출전할 수 있는 용병이 없어요. 하루를 마치고 쉬면 회복돼요.');if(S.phase==='evening'||S.phase==='night')return toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');
 S.phase='afternoon';S.rec.runs++;closeModal();D={floor:1,mart:true,cafe:true,th:'cafe',runGold:0,runOre:0,runMark:0,runMats:{}};genFloor();SCREEN='dungeon';render();toast('디저트카페에 들어섰어요… 달콤한 냄새가 수상해요');setTimeout(()=>tut('gauge'),600)}
function startBook(){if(!partyM().some(m=>m.hp>0))return toast('출전할 수 있는 용병이 없어요. 하루를 마치고 쉬면 회복돼요.');if(S.phase==='evening'||S.phase==='night')return toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');
 S.phase='afternoon';S.rec.runs++;closeModal();D={floor:1,mart:true,th:'book',runGold:0,runOre:0,runMark:0,runMats:{}};genFloor();SCREEN='dungeon';render();toast('펼쳐진 책 속으로 빨려 들어갔어요…');setTimeout(()=>tut('gauge'),600)}
function startCastle(){if(!partyM().some(m=>m.hp>0))return toast('출전할 수 있는 용병이 없어요. 하루를 마치고 쉬면 회복돼요.');if(S.phase==='evening'||S.phase==='night')return toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');
 S.phase='afternoon';S.rec.runs++;closeModal();D={floor:1,mart:true,th:'castle',runGold:0,runOre:0,runMark:0,runMats:{}};genFloor();SCREEN='dungeon';render();toast('트럼프 문양의 성문이 열렸어요…');setTimeout(()=>tut('gauge'),600)}
function castleClear(u,quiet){const first=!S.castleClear;S.castleClear=(S.castleClear||0)+1;const lines=[];
 if(first){D.runGold+=1800;lines.push('첫 완주 보상: 골드 +1800');S.titles=S.titles||[];if(!S.titles.includes('궁성의 관객')){S.titles.push('궁성의 관객');addFame(60);lines.push('칭호 「궁성의 관객」 · 명성 +60')}
  S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+6;lines.push('회복약 6개');
  if(S.items.length<storeCap()){const it=mkWpn2();S.items.push(it);lines.push(`전리품: ${it.name}`)}}
 else{D.runGold+=360;lines.push('완주 보상: 골드 +360')}
 const W=D;D.dlgLock=true;setTimeout(()=>{if(D!==W)return;(quiet?Promise.resolve():dlgShow([{n:'핑크 프리마',f:'assets/castle/pboss_face.png?v=2',t:'이번 공연은… 우리가 졌어. 앵콜은 다음에!'}])).then(()=>{if(D!==W)return;D.px=D.stx;D.py=D.sty;retreat();clearRw('궁성마녀의 성 완주!','발레 듀오는 꽃잎과 함께 무대 뒤로 사라졌어요.',lines)})},1300)}
function startIce(){if(!partyM().some(m=>m.hp>0))return toast('출전할 수 있는 용병이 없어요. 하루를 마치고 쉬면 회복돼요.');if(S.phase==='evening'||S.phase==='night')return toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');
 S.phase='afternoon';S.rec.runs++;closeModal();D={floor:1,mart:true,th:'ice',runGold:0,runOre:0,runMark:0,runMats:{}};genFloor();SCREEN='dungeon';render();toast('차가운 숨결이 감도는 겨울궁전에 들어섰어요…');setTimeout(()=>tut('gauge'),600)}
function iceClear(u,quiet){const first=!S.iceClear;S.iceClear=(S.iceClear||0)+1;const lines=[];
 if(first){D.runGold+=1500;lines.push('첫 완주 보상: 골드 +1500');S.titles=S.titles||[];if(!S.titles.includes('얼어붙은 왕좌를 녹인 자')){S.titles.push('얼어붙은 왕좌를 녹인 자');addFame(50);lines.push('칭호 「얼어붙은 왕좌를 녹인 자」 · 명성 +50')}
  S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+5;lines.push('회복약 5개');if(S.items.length<storeCap()){const it=mkWpn2();S.items.push(it);lines.push(`전리품: ${it.name}`)}}
 else{D.runGold+=300;lines.push('완주 보상: 골드 +300')}
 const W=D;D.dlgLock=true;setTimeout(()=>{if(D!==W)return;(quiet?Promise.resolve():dlgShow([{n:'겨울마녀',f:'assets/ice/iboss_face.png?v=2',t:'…봄이 오는 소리가, 이렇게 따뜻했던가.'}])).then(()=>{if(D!==W)return;D.px=D.stx;D.py=D.sty;retreat();clearRw('겨울궁전 완주!','얼어붙었던 궁전에 따스한 햇살이 스며들었어요.',lines)})},1300)}
/* 던전 전용 영웅 드랍 — 최종 보스를 쓰러뜨릴 때 한 번만 굴려요 (사용자 지정: ★5 0.5% 고정 · ★4 5%). 일반 몹·중간 보스에서는 나오지 않아요
   ★3 이하는 따로 정한 값이 없어 UQ3_DROP 10%로 둠 */
const UQ5_DROP=.005,UQ4_DROP=.05,UQ3_DROP=.10;
function foxUqDrop(u){const fin=u.boss&&D.floor>=DT().F,pool=Object.keys(UNIQ).filter(k=>UNIQ[k].drop===D.th&&(!S.roster.some(r=>r.uq===k)||trRoom(k))&&(UNIQ[k].gr!=='L'||fin));if(!pool.length||S.roster.length>=capOf())return;
 if(!fin)return;const G=g=>pool.filter(k=>(UNIQ[k].gr||'L')===g),L5=G('L'),L4=G('E'),L3=pool.filter(k=>!['L','E'].includes(UNIQ[k].gr||'L')),uk=1+.1*(typeof tavB==='function'?tavB():0),p5=L5.length?UQ5_DROP*uk:0,p4=L4.length?UQ4_DROP*uk:0,p3=L3.length?UQ3_DROP*uk:0,rr=Math.random();if(rr>=p5+p4+p3)return;const k=pick(rr<p5?L5:rr<p5+p4?L4:L3),q=UNIQ[k],m=mk(q.base,q.lv);Object.assign(m,{name:q.name,job:q.job,uq:k,qk:(UQQK[k]||[]).slice(),gr:q.gr});m.hp=stats(m).hp;S.roster.push(m);
 try{const [bx,by]=C32(u);dropFx(bx,by+14,GSTAR[q.gr]||3,1)}catch(e){}dlog(`✦ ★${GSTAR[q.gr]||3} 영웅의 기운이 바닥에 피어올랐어요! 던전이 끝나면 만날 수 있어요`,'gold');(S.acqQ=S.acqQ||[]).push({id:m.id,uq:k});save()}
/* 던전에서 얻은 영웅: 마을로 돌아와 보상창까지 닫은 뒤 한 명씩 획득 연출 (도중에 새로고침해도 이어짐) */
function acqPoll(){try{if(typeof S==='undefined'||!S||!S.acqQ||!S.acqQ.length||D||SCREEN!=='village'||modalOpen()||document.querySelector('#cutsub,#petacq,#sqdone,#heropick,#wmenu')||CUT.on||SQ.busy||EP0.run||(typeof EP1!=='undefined'&&EP1.busy))return;
 const q=S.acqQ.shift(),m=S.roster.find(x=>x.id===q.id)||S.roster.find(x=>x.uq===q.uq);save();if(!m)return;if(m.id!==q.id){SFX.play('drop4');toast(`${UNIQ[q.uq].name} 중복 획득! 초월석 +1 (용병 상세에서 초월할 수 있어요)`);return}showAcquire(m)}catch(e){console.error('acqPoll',e)}}
setInterval(acqPoll,350);
function startFox(){if(!partyM().some(m=>m.hp>0))return toast('출전할 수 있는 용병이 없어요. 하루를 마치고 쉬면 회복돼요.');if(S.phase==='evening'||S.phase==='night')return toast('벌써 저녁이에요. 하루를 마치고 내일 떠나요.');
 S.phase='afternoon';S.rec.runs++;closeModal();D={floor:1,mart:true,th:'fox',runGold:0,runOre:0,runMark:0,runMats:{}};genFloor();SCREEN='dungeon';render();toast('등나무 꽃잎이 흩날리는 여우신의 숲에 들어섰어요…');setTimeout(()=>tut('gauge'),600)}
function foxClear(u){const first=!S.foxClear;S.foxClear=(S.foxClear||0)+1;const lines=[];
 if(first){D.runGold+=900;lines.push('첫 완주 보상: 골드 +900');S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+3;lines.push('회복약 3개');if(S.items.length<storeCap()){const it=mkWpn2();S.items.push(it);lines.push(`전리품: ${it.name}`)}}
 else{D.runGold+=220;lines.push('완주 보상: 골드 +220')}
 const W=D;D.dlgLock=true;setTimeout(()=>{if(D!==W)return;D.px=D.stx;D.py=D.sty;retreat();clearRw('여우신의 숲 완주!','숲의 방울 소리가 잔잔히 울려 퍼졌어요.',lines)},1300)}
function bookClear(u){const first=!S.bookClear;S.bookClear=(S.bookClear||0)+1;const lines=[];
 if(first){D.runGold+=1300;lines.push('첫 완주 보상: 골드 +1300');S.titles=S.titles||[];if(!S.titles.includes('이야기의 끝을 본 자')){S.titles.push('이야기의 끝을 본 자');addFame(45);lines.push('칭호 「이야기의 끝을 본 자」 · 명성 +45')}
  S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+5;lines.push('회복약 5개');
  if(S.items.length<storeCap()){const it=mkWpn2();S.items.push(it);lines.push(`전리품: ${it.name}`)}}
 else{D.runGold+=280;lines.push('완주 보상: 골드 +280')}
 const W=D;D.dlgLock=true;setTimeout(()=>{if(D!==W)return;dlgShow([{n:'백장미 왕자',f:'assets/book/bboss_face.png?v=2',t:'…이런 결말은, 쓰여 있지 않았는데.'}]).then(()=>{if(D!==W)return;D.px=D.stx;D.py=D.sty;retreat();clearRw('책속세계 완주!','왕자는 장미 꽃잎이 되어 책장 사이로 흩어졌어요.',lines)})},1300)}
function cafeClear(u){const first=!S.cafeClear;S.cafeClear=(S.cafeClear||0)+1;const lines=[];
 if(first){D.runGold+=900;lines.push('첫 완주 보상: 골드 +900');S.titles=S.titles||[];if(!S.titles.includes('디저트 정복자')){S.titles.push('디저트 정복자');addFame(35);lines.push('칭호 「디저트 정복자」 · 명성 +35')}
  S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+4;lines.push('회복약 4개');
  if(S.items.length<storeCap()){const it=mkWpn2();S.items.push(it);lines.push(`전리품: ${it.name}`)}}
 else{D.runGold+=200;lines.push('완주 보상: 골드 +200')}
 const W=D;D.dlgLock=true;setTimeout(()=>{if(D!==W)return;dlgShow([{n:'슈가',f:'assets/cafe/cboss_face.png?v=2',t:'흥… 오늘 케이크는 망했네. 다음엔 더 달콤하게 굴어줄게!'}]).then(()=>{if(D!==W)return;D.px=D.stx;D.py=D.sty;retreat();clearRw('디저트카페 완주!','슈가는 거대한 포크를 휘두르며 주방 안쪽으로 사라졌어요.',lines)})},1300)}
function martClear(u){const first=!S.martClear;S.martClear=(S.martClear||0)+1;const lines=[];
 if(first){D.runGold+=500;lines.push('첫 완주 보상: 골드 +500');S.titles=S.titles||[];if(!S.titles.includes('마트의 지배자')){S.titles.push('마트의 지배자');addFame(25);lines.push('칭호 「마트의 지배자」 · 명성 +25')}
  S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+3;lines.push('회복약 3개');
  if(S.items.length<storeCap()){const it=rollItem(pick(RECIPE.filter(r=>!rcLock(r))),3,2);itMinR(it,2);S.items.push(it);lines.push(`전리품: ${it.name}`)}}
 else{D.runGold+=120;lines.push('완주 보상: 골드 +120')}
 const W=D;D.dlgLock=true;setTimeout(()=>{if(D!==W)return;dlgShow([{n:'문어',f:'assets/mart/octo_face.png?v=2',t:'타코야끼만은 참아주셈...'}]).then(()=>{if(D!==W)return;D.px=D.stx;D.py=D.sty;retreat();clearRw('마트 완주!','문어는 서핑보드를 끌어안고 어디론가 사라졌어요.',lines)})},1300)}
const CSH=(k,n)=>({ws:'assets/cafe/'+k+'.png?v=1',S:120,wf:{d:Array.from({length:n},(_,i)=>i),u:Array.from({length:n},(_,i)=>i),l:Array.from({length:n},(_,i)=>i)},src:'assets/cafe/'+k+'_full.png?v=1'});
EN.cake={...EN.slime,n:'딸기 조각케이크',hp:Math.round(EN.slime.hp*1.3),atk:Math.round(EN.slime.atk*1.2),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('cake',5)};
EN.cupcake={...EN.slime,n:'체리 컵케이크',hp:Math.round(EN.slime.hp*1.2),atk:Math.round(EN.slime.atk*1.25),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('cupcake',4)};
EN.roll={...EN.slime,n:'롤케이크',hp:Math.round(EN.slime.hp*1.5),atk:Math.round(EN.slime.atk*1.15),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('roll',4)};
EN.brownie={...EN.slime,n:'너트 브라우니',hp:Math.round(EN.slime.hp*1.9),atk:Math.round(EN.slime.atk*1.3),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('brownie',4)};
EN.jelly={...EN.slime,n:'왕관 젤리',hp:Math.round(EN.slime.hp*1.7),atk:Math.round(EN.slime.atk*1.3),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('jelly',4)};
EN.bunroll={...EN.slime,n:'초코 토끼빵',hp:Math.round(EN.slime.hp*1.8),atk:Math.round(EN.slime.atk*1.45),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('bunroll',4)};
EN.crown={...EN.slime,n:'슈크림 왕자',hp:Math.round(EN.slime.hp*2.8),atk:Math.round(EN.slime.atk*1.8),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('crown',4)};
EN.macaron={...EN.slime,n:'리본 마카롱',hp:Math.round(EN.slime.hp*1.4),atk:Math.round(EN.slime.atk*1.2),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('macaron',4)};
EN.icecream={...EN.slime,n:'민트초코 콘',hp:Math.round(EN.slime.hp*1.6),atk:Math.round(EN.slime.atk*1.6),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('icecream',4)};
EN.marsh={...EN.slime,n:'마시멜로 꼬치',hp:Math.round(EN.slime.hp*1.9),atk:Math.round(EN.slime.atk*1.45),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('marsh',3)};
EN.pancake={...EN.slime,n:'팬케이크 셰프',hp:Math.round(EN.slime.hp*2.1),atk:Math.round(EN.slime.atk*1.5),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('pancake',4)};
EN.sundae={...EN.slime,n:'얼음 선데',hp:Math.round(EN.slime.hp*2.0),atk:Math.round(EN.slime.atk*1.65),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('sundae',2)};
EN.donut={...EN.slime,n:'초코 도넛',hp:Math.round(EN.slime.hp*1.6),atk:Math.round(EN.slime.atk*1.4),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('donut',4)};
EN.pudding={...EN.slime,n:'캐러멜 푸딩',hp:Math.round(EN.slime.hp*2.4),atk:Math.round(EN.slime.atk*1.55),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('pudding',5)};
EN.parfait={...EN.slime,n:'천사 파르페',hp:Math.round(EN.slime.hp*2.2),atk:Math.round(EN.slime.atk*1.75),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('parfait',4)};
EN.cookie={...EN.slime,n:'초코칩 쿠키',hp:Math.round(EN.slime.hp*1.8),atk:Math.round(EN.slime.atk*1.35),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('cookie',4)};
EN.gift={...EN.slime,n:'선물상자 케이크',hp:Math.round(EN.slime.hp*2.5),atk:Math.round(EN.slime.atk*1.6),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('gift',4)};
EN.cotton={...EN.slime,n:'솜사탕 구름',hp:Math.round(EN.slime.hp*2.3),atk:Math.round(EN.slime.atk*1.7),xp:Math.round(EN.slime.xp*1.6),gd:[6,12],grid:null,...CSH('cotton',2)};
EN.cboss={...EN.slime,n:'파티시에 슈가',big:2,hp:EN.slime.hp*16,atk:Math.round(EN.slime.atk*2.4),def:EN.slime.def*3,xp:EN.slime.xp*14,gd:[120,170],boss:1,grid:null,ws:'assets/cafe/cboss.png?v=1',S:160,wf:{d:[0,1,2,1],u:[3,4,5,6],l:[3,4,5,6]},rage:9,full:'assets/cafe/cboss_full.jpg?v=1',src:'assets/cafe/cboss_full.jpg?v=1'};
const CAFEP={1:['cake','cupcake','roll','macaron'],2:['cupcake','roll','brownie','jelly','donut','cookie'],3:['brownie','jelly','bunroll','icecream','marsh','pancake'],4:['icecream','marsh','pancake','sundae','pudding','gift'],5:['parfait','gift','cotton','crown','pudding','sundae'],6:['parfait','crown','cotton']};const CAFECH={};
const CAFEG={"1":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000011111000001000000000000011111010010000000000","001110000111111111111000111000011111111111111100","001110000111000000111000011001011000000000111100","001110000111000000111000111111011000000000111100","011100000001000000100001111111011111100000100010","011100000001110011100011110011110111100000100010","001100000000011111100011100011000111111110111110","001100000000011000100011000011000111111000111000","001111111110011000110000000001000111110000111000","000000000110011010110000000000011111110000111000","000000000111010010110000001000011000010111101100","011100000111010010010000001111111000010110000100","011100001111111110010000001111111110010110000100","001100001111110000011111111111000110111111111100","001111111111100000010001110000000111111110000000","000001110011100000010000110000000110000110000000","000001100001000000010110000000000010000110000000","000001100001000000011110000000011110000111000000","000001100001011111111111000111111110000011100000","000011110001010000001111001110000000111110000000","000100011101110000001111111110000000111110000000","000100010001000000000011111000000001111110000000","011111110011000000000011111000000001110000000000","001111110111011111111111111101111111110000000000","000110000001011111111111111101000001100000000000","000000000001100000110011110000000000000000000000","000000000000000000000011110000000000000000000000","000000000000000000000000000000000000000000000000"],"st":[25,24],"ex":[29,8]},"2":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000001111000010011111100000111111110000111100000","000011111111111110000110000110000111111110111100","001111001100000010000011111100000110011100011000","000010001100000011000000000100000010001000011000","000010011110000010000000000101100010100111111000","000011111110000010000010000101111111100110111000","000011100001111010111111101111100001101110111000","001111000001000010111000111111000000111110100000","001110000001000011111000111000000000011001100000","001110000001010111000000001000010000000001111100","000011000001111110000001001000111110000011110000","000011111101000010000001101000110110000011110000","001011110001000010000001111000010110000011000000","001111110011111011000011111000010110000011000000","000111110111111000111110110000010111000111000000","000100000110011000110000110000010111111111110000","000000000110001111110000111111110000000011111100","000011111111100011110001100001110000000001000000","000010110001100011000101100000100000110001000000","001110000001110011000111100000100000111001000000","001110100001111111000100001100110000111111000000","001110110000001111000100001100111111100011000000","001111111100001111111101111100000111100010000000","001111111111001111100001111100000011100010000000","001111100111001100110001111111000111000011111100","000000000111100000011111000111000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000"],"st":[4,25],"ex":[34,18]},"3":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000001001111100011111100000000000000000","000000011111111111000101111001111111001110010000","000000011000001110000111110001100001111100010000","000100011000001110010000000001100001111100011100","000111110000001100110000000001101100000111111000","000000110110001101111000001111100110000000011000","000000110111101101111111111111111111011000010000","000000111111101111000110000000011111001001000000","000000110001100111000110000000011011001111000000","001111111001100000000110000011111011001111000000","000011111101100000000100100011111011110011000000","001111111001110000000100100011111000000011110000","001111110011111111000101100011011000000011110000","000011000111000011000101100011011010000111000000","000011000111000011000111111111011111111111000000","000011001100000011011111111111001111111111111000","000011000100000011001100000011000001100001110000","001111111101111111001100000011100001100001110000","001000111101110100001101000000000001111100110000","001000011001100000001001100000000001100000111100","001111111011100000111001111100000111101111100000","000111110111100001111000000111111101101000100000","000111100111100001111100000110000001101000100000","000111100111101111110000000110000001100111100000","000011110111101111110000000110000111101111000000","000000000111100001100000000100000111111110000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000"],"st":[5,24],"ex":[39,24]},"4":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000011111110000000000000111110000000000000000","000011010000011111111111111111100011000000000000","001111110000001100010000011110000011000000011000","001001100000001100010000011000000011000000011100","001001000000000111110001011000110011000000011100","001001010010000111000001000011111011100000011000","001001011110000011000111000011111111110001111000","001111011111100011011111111110001100011111011000","001111010001101111111111111110001100011100011000","000011110000000011111100000110001110001100011000","000011110100000011111100000110000011001100011000","000110000111000111111100000110100001001111011100","011110000111000110001100000111100001001111110000","010110001110001100001111111111100001100000110000","010110001110001100001111100000110001100000110000","011110000110000001101111100000011101111000110000","011111000111100001101100001000001101000000110000","000010011111100011111100011000001111000000010000","000011011111000000011100111111101111000000000000","000011011111100000000011100011101000011100000000","000011000011111100000011100001111011111100000000","000011011011000000000001100000111011111100000000","000011111011100000000001111000001111000011111100","000011110011111111111111111110001111000011110000","000111100011111111111111111111100011111111110000","000000000000001111111111100111110000111110000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000"],"st":[4,24],"ex":[41,10]},"5":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000011111110001110000000000000000000000000","000000001110000011001100000000000000000011110000","000000001110000001001000000000000000011111110000","000000000110000001001100000000000000011000110000","000000000110000000011100000000000000011000100000","000000001111111100010000000011100000011000100000","000000001100000100110000000010100000110000100000","000011111000000110010001111110100000100000100000","000011000000000110011111111000100000100011100000","000011000000000111000110010000100001100010000000","000011000000000001000000000001111111100010000000","000011000010011001100000000011001101100011000000","000001101110001001110000000010011000000011100000","000000101100001100110000000000011000000011100000","000000111100001100011111100000010000000011000000","000000110000011110000001100000010000000011000000","000000100000011010000011110000110000000111000000","000000110001110011000001000011110000000100000000","000001110001000011110001000111010000000110000000","000000111111000000011001111110011110000011100000","000000111100000000010000000000011011010011100000","000000011000000000010000000000010011110000100000","000000010000000001010000000000110000011000100000","000001110011111111110000000001110000011000100000","000000000011000000111100001111000011110000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000"],"st":[6,24],"ex":[42,27]},"6":{"W":48,"H":32,"g":["000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000001111111100000000000000000000","000000000000000000001111111100000000000000000000","000000000011111111111111111111111111110000000000","000000000011111111111111111111111111110000000000","000000111111000111111111111111111000111111000000","000000001111000111111111111111111000111100000000","000000001111000111111111111111111000111100000000","000000001111111111111111111111111111111100000000","000000001111111111111111111111111111111100000000","000000001111111111111111111111111111111100000000","000000001111111111111111111111111111111100000000","000000001111000111111111111111111000111100000000","000000111111000111111111111111111000111111000000","000000111111000111111111111111111000111111000000","000000111111111111111111111111111111111111000000","000000111111111111111111111111111111111111000000","000000000000000000000111111000000000000000000000","000000000000000000000111111000000000000000000000","000000000000000000000111111000000000000000000000","000000000000000000000111111000000000000000000000","000000000000000000000111111000000000000000000000","000000000000000000000111111000000000000000000000","000000000000000000000111111000000000000000000000","000000000000000000000000000000000000000000000000"],"st":[24,30],"ex":[24,9]}};
