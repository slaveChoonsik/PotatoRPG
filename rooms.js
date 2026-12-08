/* ---------- 건물 실내 (걸어 들어가서 사람에게 말 걸기) ---------- */
const RW=16,RH=11,RT=16,RK=3;
const NPCSPR=(k,body,pal,wp=[])=>hum24('npc24:'+k,body,pal,wp);
// 가구: [종류, x, y, w, h, id, 이름]  (종류별로 코드로 그린다. 이미지가 있으면 길드 본부 에셋을 재활용)
const ROOMS={
 inn:{n:'여관',floor:'wood',npc:{n:'여관 주인 한나',x:7,y:3,body:'hea',pal:{h:'#8a4a2a',c:'#c85a3a',a:'#e8c25a',g:'#e8c25a'},line:'푹 쉬고 가요. 용병 관리도 여기서 해요.',act:()=>P.inn()},
  furn:[['counter',5,3,5,1,'inn','여관 카운터'],['bed',1,3,2,2,'bed','침대'],['bed',1,6,2,2,'bed','침대'],['bed',13,3,2,2,'bed','침대'],['bed',13,6,2,2,'bed','침대'],['table',6,6,3,2,'table','식탁'],['img',4,8,1,1,'barrel','술통','barrel1'],['img',11,8,1,1,'plant','화분','pot_r'],['img',3,2,1,1,'candle','촛대','candle']],
  guests:()=>S.roster.filter(m=>!S.party.includes(m.id)&&m.hp>0),spots:[[5,6],[9,6],[5,7],[9,7],[3,4],[12,4]]},
 tavern:{n:'주점',floor:'wood',npc:{n:'주점 주인 브루노',x:8,y:2,body:'war',pal:{h:'#3a2a1a',c:'#6a4a8a',a:'#c9a13b',g:'#c9a13b'},line:'오늘도 새 얼굴들이 왔어. 한잔하면서 골라 봐.',act:()=>P.tavern()},
  furn:[['bar',3,3,10,1,'tavern','바 카운터'],['img',1,2,1,1,'barrel','술통','barrel1'],['img',14,2,1,1,'barrel','술통','barrel2'],['table',3,6,2,2,'table','테이블'],['table',8,6,2,2,'table','테이블'],['table',12,6,2,2,'table','테이블'],['img',1,8,1,1,'lamp','등불','lantern']],
  guests:()=>(S.tavern||[]),spots:[[2,6],[5,7],[7,6],[10,7],[11,6],[14,7]],guestAct:()=>P.tavern()},
 forge:{n:'대장간',floor:'stone',npc:{n:'대장장이 오르비',x:8,y:4,body:'war',pal:{h:'#2a2a2a',c:'#8a5a2b',a:'#d8dde3',g:'#d8dde3'},line:'재료만 가져오면 뭐든 두들겨 주지.',act:()=>P.forge()},
  furn:[['furnace',2,2,3,2,'forge','용광로'],['anvil',7,5,2,1,'forge','모루'],['rack',11,2,4,1,'rack','무기 진열대'],['img',13,6,1,1,'stash','재료 상자','assets/f/crate.png'],['img',2,7,1,1,'barrel','물통','barrel2']]},
 clinic:{n:'의료시설',floor:'tile',npc:{n:'치유사 엘린',x:8,y:3,body:'hea',pal:{h:'#e8d26a',c:'#f0ece0',a:'#3a7aa8',g:'#3a7aa8'},line:'다친 사람은 이쪽으로. 치료비는 정직하게 받아요.',act:()=>P.clinic()},
  furn:[['shelf',5,2,6,1,'shelf','약장'],['cot',1,4,2,1,'cot','간이 침대'],['cot',1,6,2,1,'cot','간이 침대'],['cot',1,8,2,1,'cot','간이 침대'],['cot',13,4,2,1,'cot','간이 침대'],['cot',13,6,2,1,'cot','간이 침대'],['cot',13,8,2,1,'cot','간이 침대'],['img',7,7,1,1,'plant','화분','pot_r']],
  guests:()=>S.roster.filter(m=>m.hp<=0),spots:[[1,4],[1,6],[1,8],[13,4],[13,6],[13,8]],lying:true},
 house2:{n:'주민의 집',floor:'wood',npc:{n:'토리 할머니',x:10,y:5,body:'hea',pal:{h:'#d8d0c8',c:'#7a8a5a',a:'#c9a13b',g:'#c9a13b'},line:null,act:()=>modal(`<div class="mhead"><h2>토리 할머니</h2><button data-act="close">닫기</button></div><p>“${pick(TALK)}”</p>`)},
  furn:[['fire',6,2,3,1,'fire','벽난로'],['table',5,5,3,2,'table','식탁'],['bed',13,3,2,2,'bed','침대'],['img',2,3,1,1,'plant','화분','pot_r'],['img',2,8,1,1,'barrel','항아리','barrel1'],['shelf',11,2,2,1,'shelf','찬장']]},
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
 if(id==='plant')return toast('잘 가꾼 화분이에요');
 if(id==='hay')return toast('건초 냄새가 구수해요');
 return toast(f[6]);
}
function rStep(dx,dy){
 if(!RM||B||!$('#modal').hidden)return;if(performance.now()-RM.at<130)return;RM.path=[];if(dx)RM.face=dx>0?1:-1;
 const nx=RM.x+dx,ny=RM.y+dy;
 if(rWalk(nx,ny)){RM.prev=RM.trail.map(p=>p.slice());RM.trail.unshift([RM.x,RM.y]);RM.trail.length=3;RM.ax=RM.x;RM.ay=RM.y;RM.at=performance.now();RM.x=nx;RM.y=ny;if(RM.g[ny][nx]==='E')return leaveRoom()}
 else rTalk(rAt(nx,ny));
}
function rFacing(){for(const [a,b] of [[0,-1],[RM.face,0],[-RM.face,0],[0,1]]){const o=rAt(RM.x+a,RM.y+b);if(o)return o}return null}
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
 <div id="ttip" hidden></div><div id="tprompt" hidden></div>${hudHtml()}<button class="gearb" data-act="rexit" title="밖으로 나가기" aria-label="밖으로 나가기">${ic('door')}</button>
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
  if(d.floor==='wood'){const im=GIMG('t_'+['f2','f5','f6','f7'][h]);if(im.complete&&im.naturalWidth)c.drawImage(im,px,py,T+.3,T+.3);else{c.fillStyle='#7a5a3a';c.fillRect(px,py,T,T)}}
  else if(d.floor==='stone'){c.fillStyle=(x+y)%2?'#5a5650':'#625e58';c.fillRect(px,py,T,T);c.fillStyle='#4a4640';c.fillRect(px,py+T-1,T,1);c.fillRect(px+T-1,py,1,T)}
  else if(d.floor==='tile'){c.fillStyle=(x+y)%2?'#e8e2d4':'#d8d0c0';c.fillRect(px,py,T,T)}
  else{c.fillStyle=(x+y)%2?'#b8944a':'#a8843e';c.fillRect(px,py,T,T);c.fillStyle='#d8b860';c.fillRect(px+(h*3)%12,py+5,4,1);c.fillRect(px+(h*5)%11,py+11,3,1)}}
 // 벽
 const wallCol={wood:['#4a3020','#6a4a30'],stone:['#2e2c2a','#4a4642'],tile:['#a8b8c8','#c8d4e0'],hay:['#5a3a22','#7a5434']}[d.floor];
 for(let x=0;x<RW;x++){c.fillStyle='#1e1816';c.fillRect(x*T,0,T,T);c.fillStyle=wallCol[1];c.fillRect(x*T,T,T,T);c.fillStyle=wallCol[0];c.fillRect(x*T,2*T-3,T,3);if(x%3===1){c.fillStyle=wallCol[0];c.fillRect(x*T+2,T+3,1,T-6)}}
 for(let y=1;y<RH;y++){c.fillStyle='#1e1816';c.fillRect(0,y*T,T,T);c.fillRect((RW-1)*T,y*T,T,T)}
 for(let x=0;x<RW;x++){if(RM.g[RH-1][x]==='E'){c.fillStyle='#0a0706';c.fillRect(x*T,(RH-1)*T,T,T);c.fillStyle='#6a4a2a';c.fillRect(x*T,(RH-1)*T,T,2);continue}c.fillStyle='#1e1816';c.fillRect(x*T,(RH-1)*T,T,T);c.fillStyle='#2e2420';c.fillRect(x*T,(RH-1)*T,T,2)}
 // 창문
 for(const wx of [3,12]){c.fillStyle='#2a3a5a';c.fillRect(wx*T+2,T+2,T-4,T-6);c.fillStyle=S.phase==='afternoon'?'#ffb070':'#a8d8ff';c.fillRect(wx*T+3,T+3,T-6,T-8);c.fillStyle=wallCol[0];c.fillRect(wx*T+7,T+3,1,T-8)}
 const L=[];
 const img=(n,cx,by,w)=>{const im=GIMG(n);if(!im.complete||!im.naturalWidth)return;const h=w*im.naturalHeight/im.naturalWidth;c.imageSmoothingEnabled=true;c.drawImage(im,cx-w/2,by-h,w,h);c.imageSmoothingEnabled=false};
 for(const fu of d.furn){const [k,x,y,w,h]=fu,px=x*T,py=y*T,W=w*T,H=h*T;L.push([y+h-.5,()=>{
  if(k==='img')return img(fu[7],px+T/2,py+T,14);
  if(k==='counter'||k==='bar'){c.fillStyle='#5a3a22';c.fillRect(px,py+2,W,H+4);c.fillStyle='#8a5a32';c.fillRect(px,py,W,5);c.fillStyle='#3a2414';c.fillRect(px,py+H+4,W,2);if(k==='bar')for(let i=0;i<w;i+=2){c.fillStyle='#c9a13b';c.fillRect(px+i*T+5,py-4,3,4);c.fillStyle='#e8e0d0';c.fillRect(px+i*T+10,py-3,3,3)}return}
  if(k==='bed'){c.fillStyle='#6a4428';c.fillRect(px+1,py+1,W-2,H-2);c.fillStyle='#f0ece0';c.fillRect(px+3,py+3,W-6,7);c.fillStyle=RM.id==='inn'?'#b0472f':'#4f7a46';c.fillRect(px+3,py+10,W-6,H-13);c.fillStyle='#0003';c.fillRect(px+3,py+10,W-6,2);return}
  if(k==='cot'){c.fillStyle='#8a8a90';c.fillRect(px+1,py+3,W-2,H-4);c.fillStyle='#ffffff';c.fillRect(px+2,py+4,W-4,H-7);c.fillStyle='#d8e4f0';c.fillRect(px+2,py+4,6,H-7);return}
  if(k==='table'){c.fillStyle='#3a2414';c.fillRect(px+3,py+H-4,2,4);c.fillRect(px+W-5,py+H-4,2,4);c.fillStyle='#8a5a32';c.fillRect(px+1,py+3,W-2,H-8);c.fillStyle='#a87444';c.fillRect(px+1,py+3,W-2,3);c.fillStyle='#e8e0d0';c.fillRect(px+6,py+6,4,3);c.fillStyle='#c9a13b';c.fillRect(px+W-12,py+5,3,4);return}
  if(k==='furnace'){c.fillStyle='#4a4642';c.fillRect(px,py-6,W,H+6);c.fillStyle='#2a2624';c.fillRect(px+8,py+8,W-16,H-10);const g=f%3;c.fillStyle='#ff7a2a';c.fillRect(px+10,py+14-g,W-20,H-18+g);c.fillStyle='#ffd040';c.fillRect(px+14,py+18-g,W-28,H-24+g);c.fillStyle='#6a6660';c.fillRect(px+W/2-3,py-14,6,10);return}
  if(k==='anvil'){c.fillStyle='#3a3a40';c.fillRect(px+6,py+8,W-12,6);c.fillStyle='#6a6a74';c.fillRect(px+2,py+3,W-4,6);c.fillStyle='#9a9aa4';c.fillRect(px+2,py+3,W-4,2);c.fillStyle='#5a3a22';c.fillRect(px+8,py+14,W-16,2);return}
  if(k==='rack'){c.fillStyle='#5a3a22';c.fillRect(px,py-4,W,4);for(let i=0;i<w*2;i++){c.fillStyle=RM.id==='farm'?'#8a6a3a':'#c8ccd4';c.fillRect(px+3+i*8,py-12,2,14);c.fillStyle=RM.id==='farm'?'#9a9a9a':'#6a5a3a';c.fillRect(px+2+i*8,py-14,4,3)}return}
  if(k==='shelf'){c.fillStyle='#5a3a22';c.fillRect(px,py-8,W,H+6);for(let r=0;r<2;r++){c.fillStyle='#3a2414';c.fillRect(px+1,py-6+r*7,W-2,6);for(let b=0;b<w*4;b++){c.fillStyle=['#a83a3a','#3a8a5a','#e8e0d0','#3a6aa8','#c9a13b'][(b+r*2)%5];c.fillRect(px+2+b*4,py-5+r*7,2,4)}}return}
  if(k==='fire'){c.fillStyle='#6e6a64';c.fillRect(px,py-6,W,H+6);c.fillStyle='#2a1a12';c.fillRect(px+6,py+1,W-12,H-2);const g=f%3;c.fillStyle='#ff7a2a';c.fillRect(px+12,py+6-g,W-24,8+g);c.fillStyle='#ffd040';c.fillRect(px+16,py+9-g,W-32,5+g);return}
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
 c.fillStyle=S.phase==='afternoon'?'rgba(255,150,60,.07)':'rgba(255,220,160,.04)';c.fillRect(0,0,RW*T,RH*T);
 // 말 걸기 안내
 const o=rFacing(),tp=$('#tprompt'),cvr=cv.getBoundingClientRect(),pr=cv.parentElement.getBoundingClientRect();
 if(tp){tp.hidden=!o||!$('#modal').hidden;if(o){tp.textContent='Z  '+o.n;tp.style.left=(cvr.left-pr.left+(RM.x+.5)/RW*cvr.width)+'px';tp.style.top=(cvr.top-pr.top+(RM.y-.4)/RH*cvr.height)+'px'}}
}
/* ---------- 화면 방향 패드 (마을·실내 공통, 터치용) ---------- */
function padHtml(){return`<div class="vpad" aria-label="이동 패드"><span></span><button data-pad="u" aria-label="위">▲</button><span></span><button data-pad="l" aria-label="왼쪽">◀</button><button data-act="vz" aria-label="말 걸기">Z</button><button data-pad="r" aria-label="오른쪽">▶</button><span></span><button data-pad="d" aria-label="아래">▼</button><span></span></div>`}
