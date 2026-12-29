/* ===== 대사창이 캐릭터를 가리면 위로 (2026-12-23 점검) =====
   컷신 대사가 뜰 때, 화면 아래쪽에 선 주인공·배우가 대사창 뒤로 통째로 숨으면 그 줄만 대사창을 위(.top)로 올린다.
   위로 올렸을 때 다른 캐릭터를 가리게 되면 그대로 둔다. 장면이 직접 EP0.dlgTop을 정한 곳은 건드리지 않는다. */
function dlgAuto(d){try{
 if(d&&!d.isConnected){if(!d._dla){d._dla=1;requestAnimationFrame(()=>{d._dla=0;if(d.isConnected)dlgAuto(d)})}return}
 if(!d||!CUT.on||document.querySelector('#cutcg')||SCREEN!=='village'||d.classList.contains('top')||d.classList.contains('side'))return;
 const cv=$('#town2'),r=typeof t2Rect==='function'&&t2Rect(),P=T2P[T2.pan];if(!cv||!r||!P||!cv.width)return;
 const cr=cv.getBoundingClientRect(),sx=cr.width/cv.width,dr={left:d.offsetLeft,top:d.offsetTop,right:d.offsetLeft+d.offsetWidth,bottom:d.offsetTop+d.offsetHeight,height:d.offsetHeight};if(!dr.height)return; // 나타나는 애니메이션(transform) 중이라 offset 값으로 최종 자리 계산
 const chH=r.h*(P.cs||.07)*1.6*102/120*sx,L=[];
 if(!CUT.hideMe)L.push([T2.x,T2.y]);
 for(const a of Object.values(CUT.acts||{}))if(a&&a.x!=null&&(a.pan==null||a.pan===T2.pan)&&a.vis!==0&&!a.hide&&(a.alpha==null||a.alpha>.3)&&!a.down)L.push([a.x,a.y]);
 const tT=innerHeight*.08,tB=tT+dr.height;let bot=0,top=0;
 for(const [x,y] of L){const px=cr.left+(r.ox+x*r.w)*sx,py=cr.top+(r.oy+y*r.h)*sx,hd=py-chH*.9;
  if(px<dr.left-10||px>dr.right+10)continue;
  if(hd>dr.top-chH*.35&&py>dr.top)bot++;      // 머리까지 거의 다 대사창 안
  if(hd<tB&&py>tT)top++}                       // 위로 올리면 가릴 캐릭터
 if(bot&&!top)d.classList.add("top")}catch(e){}}
