/* ===== 용광로: 철괴 제련 ===== */
const SMELT={stone:5,wood:2};
const smeltMax=()=>Math.floor(Math.min((S.res.stone||0)/SMELT.stone,(S.res.wood||0)/SMELT.wood));
function openSmelt(){const mx=smeltMax(),opt=[1,5,10].filter(n=>n<=mx);
 modal(`<div class="mhead"><h2>🔥 용광로 · 철괴 제련</h2><button data-act="close">닫기</button></div>
 <p>석재 ${SMELT.stone}개와 목재 ${SMELT.wood}개를 녹여 <b>철괴 1개</b>를 만들어요. 철괴는 무기 제작·강화에 쓰여요.</p>
 <div class="row"><span class="tag">석재 ${S.res.stone||0}</span><span class="tag">목재 ${S.res.wood||0}</span><span class="tag">철괴 ${S.ore||0}</span></div>
 <div class="row" style="margin-top:10px">${[1,5,10].map(n=>`<button class="pri" data-act="smelt" data-v="${n}" ${n<=mx?'':'disabled'}>${n}개 제련</button>`).join('')}<button data-act="smelt" data-v="${mx}" ${mx>0?'':'disabled'}>최대 ${mx}개</button></div>
 ${mx?'':'<p class="dim">재료가 부족해요. 석재는 탄광 바위·던전, 목재는 던전·상점에서 얻어요.</p>'}`)}
queueMicrotask(()=>{ACT.smelt=v=>{const n=Math.min(+v,smeltMax());if(n<=0)return;S.res.stone-=n*SMELT.stone;S.res.wood-=n*SMELT.wood;S.ore=(S.ore||0)+n;save();render();try{SFX.play('coin')}catch(e){}openSmelt();toast(`🔥 철괴 ${n}개를 제련했어요!`)}});
window.__ev=src=>eval(src);
function tTalk2(){if(!$('#modal').hidden)return;const o=t2Near();if(o){if(o.id==='gboard')T2.face=0;/* 게시판은 정면(위)을 보고 읽어요 */t2Open(o)}}
/* 마을·실내 그림 캐시 번호 (그림을 바꾸면 여기서 그 장소만 올림) */const T2V={cvs:7};
let T2PRE=null;function t2Preload(){if(T2PRE)return;T2PRE=[];try{if(OW.on)GIMG(OW.img)}catch(e){}setTimeout(epPreloadAll,1200);const U=['assets/town/plaza3.webp?v=2',...['rest','cvs','lab','camp','mine','smithy','wshop','pfarm','ghq1','ghq2','ghq3'].map(p=>'assets/town/'+p+'.jpg?v='+(T2V[p]||6)),'assets/j/archmage_w.png','assets/j/archmage.png','assets/ui/cook.jpg?v=1','assets/ui/chef.jpg?v=2','assets/ui/party.jpg?v=2','assets/alc/base.jpg?v=1',...['emp','run','done'].flatMap(k=>['L','R'].map(d=>`assets/alc/${k}${d}.png?v=1`)),DISHIMG,'assets/ui/dlg.png?v=1','assets/forge/smelt2.jpg?v=1','assets/forge/oreing.png?v=2','assets/mine/gauge.png?v=1','assets/forge/craft.jpg?v=4','assets/farm/ui.jpg?v=3','assets/forge/enh.jpg?v=5','assets/mine/ore.png?v=1'];
 let i=0;const nx=()=>{if(i>=U.length)return;const u=U[i++],im=u.startsWith('assets/town/')||u.startsWith('assets/j/')?GIMG(u):new Image();if(!im.src)im.src=u;T2PRE.push(im);const go=()=>setTimeout(nx,60);(im.decode?im.decode().then(go,go):(im.onload=go))};setTimeout(nx,800)}
function rTown2(){t2Preload();if(S.ep0&&!S.ep0.done){if(!EP0.run&&!EP0.tut)setTimeout(ep0Resume,60)}else if(S.pickHero)setTimeout(heroPick,50);const [VW,VH]=sizeTown();const P=T2P[T2.pan];
 const ex=Object.keys(P.ex).map(d=>`<button class="t2ex t2ex-${d} t2exh" data-act="t2go" data-v="${d}">${{u:'▲',d:'▼',l:'◀',r:'▶'}[d]} ${T2P[P.ex[d]].n}</button>`).join('')+(P.out?`<button class="t2ex t2ex-d${(P.outN||'').length>8?' t2exl':''}" data-act="t2out"><i class="t2arr">▼ </i>${P.outN||'밖으로 나가기'}</button>`:'');
 $('#main').innerHTML=`<div class="vl"><section class="townw" style="width:${VW}px;height:${VH}px;background:#120c1c"><canvas id="town2" width="${Math.round(VW*(devicePixelRatio||1))}" height="${Math.round(VH*(devicePixelRatio||1))}" style="width:100%;height:100%"></canvas><div class="t2nm">${P.n}</div>${ex}<div id="tprompt" hidden></div>${hudHtml()}${padHtml()}<p class="ghint">방향키나 화면 패드로 걷고, 건물 앞에서 Z를 누르거나 건물·NPC를 클릭하면 바로 열려요</p><button class="gearb gimg" data-act="record" title="저장 · 설정" aria-label="저장 · 설정"><img src="assets/ui/btn_set.png?v=2" alt=""></button>${rankBtn()}${friendBtn()}${mailBtn()}${epHud()}</section></div>`;
 const cv=$('#town2');
 const hit=e=>{const r=t2Rect(),b=cv.getBoundingClientRect(),dp=cv.width/b.width,x=((e.clientX-b.left)*dp-r.ox)/r.w,y=((e.clientY-b.top)*dp-r.oy)/r.h;return[x,y,t2H(T2P[T2.pan]).find(o=>x>=o.r[0]&&x<=o.r[2]&&y>=o.r[1]&&y<=o.r[3])||mmHit(x,y)]};
 cv.addEventListener('click',e=>{if(typeof CUT!=='undefined'&&CUT.on)return;/* 장면(컷신) 중 화면을 누르면 캐릭터가 누른 곳(접견실 문 등)으로 순간이동하던 것 막기 */const [x,y,o]=hit(e);{const q=t2ExPts(P).find(q=>Math.hypot((x-q.x)*1.33,y-q.y)<.06);if(q){if(Math.hypot((T2.x-q.x)*1.33,T2.y-q.y)<.13)return t2Go(q.d);T2.goal={x:q.x,y:q.y};return}}if(o){if(!$('#modal').hidden||$('#dlg')||$('.uiov'))return;if(o.id==='mmong')return void mmTalk(o.i);T2.goal=null;T2.x=o.door[0];T2.y=o.door[1];t2Snap();T2.face=0;t2Open(o)}else if(T2P[T2.pan]._ow||x>=0&&x<=1&&y>=0&&y<=1)T2.goal={x,y}});
 cv.addEventListener('mousemove',e=>{const [,,o]=hit(e);cv.style.cursor=o?'pointer':'default';cv.title=o?o.n:''});
 cancelAnimationFrame(TA);T2.lastT=performance.now();const loop=t=>{if(SCREEN!=='village'||!$('#town2'))return;TA=requestAnimationFrame(loop);t2Tick(t);t2Draw(t)};TA=requestAnimationFrame(loop)}
function t2Tick(t){if(CUT.on){T2.lastT=t;cutTick(t);return}const dt=Math.min(50,t-T2.lastT)/1000;T2.lastT=t;t2Unstick();try{sqTick(dt)}catch(e){}if(!$('#modal').hidden||$('#dlg')||$('#acq')||$('.uiov')){T2.mv=0;return}
 let ax=(TKEY.r?1:0)-(TKEY.l?1:0),ay=(TKEY.d?1:0)-(TKEY.u?1:0);if(JOY.on&&Math.hypot(JOY.x,JOY.y)>.2){ax=JOY.x;ay=JOY.y}
 if(ax||ay)T2.goal=null;else if(T2.goal){const dx=T2.goal.x-T2.x,dy=T2.goal.y-T2.y,d=Math.hypot(dx*1.33,dy);if(d<.012){const o=T2.goal.o;T2.goal=null;if(o)t2Open(o)}else{ax=dx*1.33/d;ay=dy/d}}
 T2.mv=!!(ax||ay);if(!T2.mv)return;const l=Math.hypot(ax,ay)||1,sp=.22*dt*(T2P[T2.pan].cs?T2P[T2.pan].cs/.1:1),dx_=ax/l*sp/1.33,dy_=ay/l*sp,P0=T2P[T2.pan];if(P0.mask){if(t2Walk(P0,T2.x+dx_,T2.y+dy_)){T2.x+=dx_;T2.y+=dy_}else if(dx_&&t2Walk(P0,T2.x+dx_,T2.y))T2.x+=dx_;else if(dy_&&t2Walk(P0,T2.x,T2.y+dy_))T2.y+=dy_;else{let ok=0;for(const an of [.5,-.5,.9,-.9,1.25,-1.25]){const c=Math.cos(an),sn=Math.sin(an),ax2=(ax*c-ay*sn)/l,ay2=(ax*sn+ay*c)/l,ddx=ax2*sp/1.33*.8,ddy=ay2*sp*.8;if(t2Walk(P0,T2.x+ddx,T2.y+ddy)&&t2Walk(P0,T2.x+ddx*3,T2.y+ddy*3)){T2.x+=ddx;T2.y+=ddy;ok=1;break}}if(!ok){/* 좁은 길·이음새 도우미: 막히면 옆으로 조금 비켜서 뚫린 곳을 찾아 미끄러져 들어가요 */const hz=Math.abs(dx_*1.33)>=Math.abs(dy_);for(let k=1;k<=24&&!ok;k++)for(const sg of [1,-1]){const off=sg*k*.004,ox_=hz?0:off/1.33,oy_=hz?off:0;if(t2Walk(P0,T2.x+ox_,T2.y+oy_)&&t2Walk(P0,T2.x+ox_+dx_,T2.y+oy_+dy_)){const st=Math.min(Math.abs(off),sp)*sg;if(hz)T2.y+=st;else T2.x+=st/1.33;ok=1;break}}}if(!ok&&T2.goal)T2.goal=null}}else{T2.x+=dx_;T2.y+=dy_}
 if(Math.abs(ax)>Math.abs(ay))T2.face=ax>0?1:3;else T2.face=ay>0?2:0;
 owSwitch();const P=T2P[T2.pan];
 if(P.exAt&&P.exAt.u){const q=P.exAt.u;if(P.ex.u&&T2.y<q[1]&&Math.abs(T2.x-q[0])<.05)return t2Go('u')}else if(T2.y<.065&&P.ex.u&&Math.abs(T2.x-.5)<.12)return t2Go('u');if(T2.y>.955&&P.ex.d&&Math.abs(T2.x-.5)<(T2.pan==='plaza'?.33:.12))return t2Go('d');
 if(P.exAt&&P.exAt.l){const q=P.exAt.l;if(P.ex.l&&T2.x<q[0]&&Math.abs(T2.y-q[1])<.07)return t2Go('l')}else if(T2.x<.035&&P.ex.l&&Math.abs(T2.y-.52)<.12)return t2Go('l');if(P.exAt&&P.exAt.r){const q=P.exAt.r;if(P.ex.r&&T2.x>q[0]&&Math.abs(T2.y-q[1])<.07)return t2Go('r')}else if(T2.x>.965&&P.ex.r&&Math.abs(T2.y-.52)<.12)return t2Go('r');
 if(P.out){if(T2.y>=P.exit[1]&&Math.abs(T2.x-P.exit[0])<P.exit[2])return t2Leave();const c=P.clamp(T2.x,T2.y);T2.x=c[0];T2.y=c[1];return}
 if(!P._ow){T2.x=Math.max(.02,Math.min(.98,T2.x));T2.y=Math.max(.05,Math.min(.97,T2.y))}}
const PETS={poodle:'토이푸들',cat:'치즈냥',hamster:'햄찌',bunny:'리본토끼',turtle:'초록거북',flame:'불꽃이',baldy:'꼬마대머리',gaenim:'개님',bani:'반이',dungi:'둥이',gomji:'곰지',mong:'몽',racoon:'너구리',graycat:'회색냥',snake:'보라뱀',leafy:'새싹정령',soccer:'축구공',octo:'문어',console:'게임기',mong4:'메타몽',mongs:'이로치메타몽',gecko:'크레스티드 게코',bham:'흑찌',wcat:'페르시안',mole:'두더지',goldfish:'금붕어',police:'의경',gdeer:'황금치치',deer:'치치',siru:'시루',baekseol:'백설',ber3:'애완베르3세',mong1:'유기몽'},PETG={mong4:4,mongs:4,police:4,gdeer:4,deer:3,siru:3,baekseol:3,ber3:3,gecko:3,bham:3,wcat:2,mole:2,console:3,graycat:2,snake:2,leafy:2,soccer:2,octo:2,gaenim:3,bani:3,dungi:3,gomji:3,mong:3,racoon:2};
const PETB={poodle:['spd',0.04,'속도'],cat:['crit',0.03,'치명'],hamster:['hp',0.04,'체력'],bunny:['spd',0.05,'속도'],turtle:['def',0.05,'방어'],flame:['atk',0.04,'공격'],baldy:['hp',0.03,'체력'],gaenim:['atk',0.06,'공격'],bani:['def',0.07,'방어'],dungi:['hp',0.07,'체력'],gomji:['def',0.06,'방어'],mong:['atk',0.05,'공격'],racoon:['crit',0.04,'치명'],graycat:['crit',0.03,'치명'],snake:['atk',0.05,'공격'],leafy:['hp',0.05,'체력'],soccer:['spd',0.06,'속도'],octo:['def',0.05,'방어'],console:['crit',0.05,'치명'],mong4:['all',0.05,'전 능력'],mongs:['all',0.06,'전 능력'],gecko:['spd',0.08,'속도'],bham:['atk',0.07,'공격'],wcat:['crit',0.04,'치명'],mole:['def',0.06,'방어'],goldfish:['hp',0.03,'체력'],police:['def',0.09,'방어'],gdeer:['hp',0.09,'체력'],deer:['hp',0.06,'체력'],siru:['atk',0.06,'공격'],baekseol:['spd',0.07,'속도'],ber3:['crit',0.05,'치명'],mong1:['hp',0.04,'체력']};
const petBTxt=k=>{const b=PETB[k];if(!b)return'';return b[2]+' +'+Math.round(b[1]*100)+'%'};
function petDraw(x,r,t,P){const k=S.petOn;if(!k||!PETS[k])return;const pt=T2.pet||(T2.pet={x:T2.x,y:T2.y,pan:T2.pan,mv:0,fl:0});if(pt.pan!==T2.pan||Math.hypot(pt.x-T2.x,pt.y-T2.y)>.3){pt.x=T2.x-.03;pt.y=T2.y;pt.pan=T2.pan}
 const dx=T2.x-pt.x,dy=T2.y-pt.y,d=Math.hypot(dx,dy),far=.045;pt.mv=0;if(d>far){const sp=Math.min(d-far,.006);pt.x+=dx/d*sp;pt.y+=dy/d*sp;pt.mv=1;if(Math.abs(dx)>.002)pt.fl=dx<0?1:0}
 const sh=GIMG('assets/pet/'+k+'.png?v=3');if(!sh.complete||!sh.naturalWidth)return;const sz=r.h*(P.cs||.085)*.62,px=r.ox+pt.x*r.w,py=r.oy+pt.y*r.h,fr=pt.mv?4+Math.floor(t/110)%Math.max(1,Math.round(sh.naturalWidth/64)-4):Math.floor(t/420)%4;
 x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(px,py,sz*.28,sz*.08,0,0,7);x.fill();x.save();x.imageSmoothingEnabled=true;x.translate(px,py);if(pt.mv&&pt.fl)x.scale(-1,1);x.drawImage(sh,fr*64,0,64,64,-sz/2,-sz+sz*.04,sz,sz);x.restore()}
function petDrop(boss){S.pets=S.pets||[];const left=Object.keys(PETS).filter(k=>k!=='mong1'&&!S.pets.includes(k));if(!left.length)return;if(S.pets.length&&Math.random()>.3)return;const w=left.map(k=>PETG[k]===4?.35:PETG[k]===3?1:PETG[k]===2?3:6),tot=w.reduce((a,b)=>a+b,0);let rr=Math.random()*tot,k=left[0];for(let i=0;i<left.length;i++){rr-=w[i];if(rr<=0){k=left[i];break}}S.pets.push(k);if(!S.petOn)S.petOn=k;if(D)(D.runPets=D.runPets||[]).push(k);save();try{if(D&&D.lead&&PETG[k]>=2){const [px2,py2]=C32(D.lead);dropFx(px2,py2+14,PETG[k]+1)}}catch(_){}setTimeout(()=>{toast(`${PETG[k]>1?'★'+PETG[k]+' ':''}펫 획득! ${PETS[k]}이(가) 따라오고 싶어해요 🐾`);dlog(`${boss}이(가) 떨어뜨린 ★${PETG[k]||1} 펫 「${PETS[k]}」을(를) 얻었어요!`,'gold')},900)}
queueMicrotask(()=>{ACT.pets=()=>{S.pets=S.pets||[];modal(`<div class="mhead"><h2>🐾 펫 (${S.pets.length}/${Object.keys(PETS).length})</h2><button data-act="close">닫기</button></div><p class="dim">펫은 보스를 쓰러뜨리면 가끔 떨어뜨려요. 데려갈 펫을 하나 골라요. 동행 중인 펫은 파티 전원에게 고유 능력치 보너스를 줘요.</p><div class="petg">${Object.entries(PETS).map(([k,n])=>{const has=S.pets.includes(k);return `<button class="petc ${S.petOn===k?'on':''} ${has?'':'lock'}" ${has?`data-act="petset" data-v="${k}"`:'disabled'}><img src="assets/pet/${k}_ic.png?v=2" alt=""><b>${has?n:'???'}</b><small>${has?(S.petOn===k?'데려가는 중':'★'+(PETG[k]||1)):'미획득'}</small><em class="petbf">${petBTxt(k)}</em></button>`}).join('')}</div>${S.petOn?'<button data-act="petset" data-v="">펫 쉬게 하기</button>':''}`)};
ACT.petset=v=>{S.petOn=v||null;T2.pet=null;save();ACT.pets()};});
const T2ANIM={plaza:[],smithy:[{s:'smithy_fire',x:744,y:82,w:184,h:238,n:8,ms:110}],lab:[{s:'lab_cauldron',x:757,y:58,w:166,h:209,n:8,ms:130}]};
function t2Draw(t){const cv=$('#town2');if(!cv)return;const x=cv.getContext('2d'),r=t2Rect();x.fillStyle='#120c1c';x.fillRect(0,0,cv.width,cv.height);
 const im=GIMG(T2P[T2.pan].img||('assets/town/'+T2.pan+'.jpg?v='+(T2V[T2.pan]||6))),owo=OW.pans[T2.pan];if(owo){const wi=GIMG(OW.img);if(wi.complete&&wi.naturalWidth){x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(wi,r.ox+(OW.x0-owo.ox)*r.w,r.oy+(OW.y0-owo.oy)*r.h,(OW.x1-OW.x0)*r.w,(OW.y1-OW.y0)*r.h)}else if(im.complete&&im.naturalWidth)x.drawImage(im,r.ox,r.oy,r.w,r.h)}else if(im.complete&&im.naturalWidth){x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,r.ox,r.oy,r.w,r.h)}if(T2P[T2.pan].tiles)t3Tiles(x,r);if(T2.pan==='plaza'&&im.naturalWidth){const V3=T2P.plaza.v3,k=V3?r.w/1448:r.w/im.naturalWidth,nw=performance.now()/1000,P_=V3?(X,Y)=>[r.ox+.496*r.w+(X-729)*k,r.oy+.508*r.h+(Y-588)*k]:(X,Y)=>[r.ox+X*k,r.oy+Y*k];x.save();x.globalCompositeOperation='lighter';
 for(const [sx,sy,ex,ey,cx_] of [[668,468,646,560,640],[694,478,676,560,672],[790,468,812,560,818],[764,478,782,560,786]])for(let i=0;i<5;i++){const t=(nw*.9+i/5)%1,u=1-t,X=u*u*sx+2*u*t*cx_+t*t*ex,Y=u*u*sy+2*u*t*(sy-28)+t*t*ey,[px,py]=P_(X,Y);x.fillStyle=`rgba(220,240,255,${.55*(1-t*.6)})`;x.beginPath();x.arc(px,py,Math.max(1,2.2*k),0,7);x.fill()}
 for(let i=0;i<9;i++){const a=i*2.39+nw*.25,rr=.35+.6*((i*.37)%1),X=729+Math.cos(a)*108*rr,Y=588+Math.sin(a)*44*rr,f=Math.max(0,Math.sin(nw*3+i*1.7)),[px,py]=P_(X,Y),sz=(2+3*f)*k;x.fillStyle=`rgba(255,255,255,${.6*f})`;x.fillRect(px-sz/2,py-.4*k,sz,.8*k+1);x.fillRect(px-.4*k,py-sz/2,.8*k+1,sz)}
 for(let i=0;i<3;i++){const t=(nw*.35+i/3)%1,[px,py]=P_(729,588);x.strokeStyle=`rgba(210,235,255,${.35*(1-t)})`;x.lineWidth=Math.max(1,1.5*k);x.beginPath();x.ellipse(px,py+8*k,(60+50*t)*k,(18+18*t)*k,0,0,7);x.stroke()}
 x.restore()}{const L=T2ANIM[T2.pan];if(L&&im.naturalWidth){const k=r.w/im.naturalWidth,nw=performance.now();for(const q of L){const a=GIMG('assets/town/anim/'+q.s+'.png?v=1');if(!a.complete||!a.naturalWidth)continue;const fi=Math.floor(nw/q.ms)%q.n;x.drawImage(a,fi*q.w,0,q.w,q.h,r.ox+q.x*k,r.oy+q.y*k,q.w*k,q.h*k)}}}
 const P=T2P[T2.pan],nr=t2Near();
 if(T2.pan==='mine')mineDraw(x,r,t);
 if(P.labels){x.save();x.textAlign='center';x.textBaseline='middle';x.font=`bold ${Math.round(r.h*.021)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.fillStyle='#fff3d6';for(const [lx,ly,lt,lw] of P.labels){const fs0=Math.round(r.h*.021);let fs=fs0;if(lw){x.font=`bold ${fs}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;const tw=x.measureText(lt).width,mw=lw*r.w;if(tw>mw)fs=Math.max(8,Math.floor(fs*mw/tw))}x.font=`bold ${fs}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.fillText(lt,r.ox+lx*r.w,r.oy+ly*r.h+fs*.06)}x.restore()}
 t2DrawEx(x,r,t,P);
 for(const o of (P.noMark?[]:t2H(P))){const a=.35+.25*Math.sin(t/300),px=r.ox+o.door[0]*r.w,py=r.oy+o.door[1]*r.h;x.save();x.globalCompositeOperation='lighter';x.fillStyle=o===nr?`rgba(255,230,140,${a+.2})`:`rgba(200,170,255,${a*.6})`;x.beginPath();x.ellipse(px,py,r.w*.022,r.w*.009,0,0,7);x.fill();x.restore()}
 if(T2.pan==='camp'){const F=S.roster.filter(m=>m.fav).slice(0,CAMPSP.length);F.forEach((m,i)=>{const [fx,fy]=CAMPSP[i],uq=m.uq&&uqOf(m),q=uq&&uq.ws?uq:(!m.uq&&JW[m.job]);if(!q)return;const sh=GIMG(q.ws);if(!sh.complete||!sh.naturalWidth)return;const w=r.w*.05,px=r.ox+fx*r.w,py=r.oy+fy*r.h,L=q.wf.i||q.wf.d,fr=L[Math.floor((t+i*370)/600)%L.length],SS=q.S||120,cut=.62,br=Math.sin(t/700+i)*w*.012;x.imageSmoothingEnabled=true;x.drawImage(sh,fr*SS,0,SS,SS*cut,px-w/2,py-w*cut-w*.06+br,w,w*cut);x.fillStyle='#f3d6f4';x.strokeStyle='#b080c0';x.lineWidth=Math.max(1,w*.03);x.beginPath();x.roundRect(px-w*.38,py-w*.16,w*.76,w*.2,w*.06);x.fill();x.stroke();x.fillStyle='#e4bce8';x.fillRect(px-w*.34,py-w*.12,w*.68,w*.03);x.font=`bold ${Math.max(9,Math.round(r.h*.015))}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.textAlign='center';x.lineWidth=Math.max(2,r.h*.004);x.strokeStyle='#3a1838';x.strokeText(m.name,px,py-w*.7);x.fillStyle='#fff0fa';x.fillText(m.name,px,py-w*.7)})}
 if(P.npc&&P.npc.one){const q=P.npc,sh=GIMG(q.one),hh=r.h*(P.cs||.085)*1.25,px=r.ox+q.x*r.w,py=r.oy+q.y*r.h;x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(px,py,hh*.22,hh*.06,0,0,7);x.fill();if(sh.complete&&sh.naturalWidth){const NH=sh.naturalHeight,k=[.5,1,2,3,4].reduce((b,v)=>Math.abs(NH*v-hh)<Math.abs(NH*b-hh)?v:b,.5),dh=NH*k,dw=sh.naturalWidth*k;x.imageSmoothingEnabled=k<1;x.drawImage(sh,Math.round(px-dw/2),Math.round(py-dh),dw,dh);x.imageSmoothingEnabled=true}x.font=`bold ${Math.round(r.h*.022)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.textAlign='center';x.lineWidth=Math.max(2,r.h*.005);x.strokeStyle='#3a1c10';x.strokeText(q.n,px,py-hh-4);x.fillStyle='#fff0c8';x.fillText(q.n,px,py-hh-4)}
 else if(P.npc&&!(P.npc.hide&&P.npc.hide())){const q=P.npc,sh=GIMG(q.wsp||('assets/j/'+q.ws+'_w.png')),sz=r.h*(P.cs||.085)*1.6,px=r.ox+q.x*r.w,py=r.oy+q.y*r.h;x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(px,py,sz*.2,sz*.06,0,0,7);x.fill();if(sh.complete&&sh.naturalWidth){x.imageSmoothingEnabled=true;const fi=q.fr?q.fr[Math.floor(t/240)%q.fr.length]:0;x.drawImage(sh,fi*120,0,120,120,px-sz/2,py-sz*.97+(q.fr?0:Math.sin(t/400)*sz*.015),sz,sz)}x.font=`bold ${Math.round(r.h*.022)}px "Nanum Gothic","나눔고딕","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;x.textAlign='center';x.lineWidth=Math.max(2,r.h*.005);x.strokeStyle='#2a1030';let ny=q.nb?py+r.h*.035:py-sz*.95;if(!q.nb){/* 머리 위 이름이 화면 위 방 이름표와 겹치면 발밑으로(2026-12-28) */const tn=document.querySelector('.t2nm'),cv=x.canvas;if(tn&&cv&&tn.offsetParent){const A=tn.getBoundingClientRect(),C=cv.getBoundingClientRect(),k=C.width/(cv.clientWidth||C.width),fs=Math.round(r.h*.022)*k,lw=x.measureText(q.n).width*k,lx=C.left+px*k,ly=C.top+ny*k;if(ly>A.top-2&&ly-fs<A.bottom+2&&lx+lw/2>A.left-4&&lx-lw/2<A.right+4)ny=py+r.h*.035}}/* nb: 머리 위가 방 이름표와 겹치면 발밑에 이름 */if(!q.nn){x.strokeText(q.n,px,ny);x.fillStyle='#ffe0ff';x.fillText(q.n,px,ny)}}
 try{mmDraw(x,r,t)}catch(e){}cutDraw(x,r,t,0);petDraw(x,r,t,P);
 const m=CUT.hideMe?null:(CUT.meM||S.roster.find(z=>z.id===S.party[0])||S.roster[0]);if(m){const sz=r.h*(P.cs||.07),px=r.ox+T2.x*r.w,py=r.oy+T2.y*r.h;x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(px,py,sz*.3,sz*.09,0,0,7);x.fill();
  const uq=m.uq&&uqOf(m),q=uq&&uq.ws?uq:(!m.uq&&JW[m.job]);let drawn=false;
  if(q&&q.ws){const sh=GIMG(q.ws);if(sh.complete&&sh.naturalWidth){const S0=q.S||120,dir=T2.face===0?'u':T2.face===2?'d':'l',fw=false,L=(T2.mv?(fw?q.wf.i:(q.wf[dir]||q.wf.d)):(dir==='d'?(q.wf.i||q.wf.d):[(q.wf[dir]||q.wf.d)[0]])),fr=L[Math.floor(t/(fw?160:T2.mv?115:220))%L.length],flip=(T2.face===1)!==!!(q.lf&&dir==='l'),w=sz*1.6;x.save();x.imageSmoothingEnabled=true;x.translate(px,py);if(T2.mv&&dir==='d'&&q.wf.i&&!q.fwk){const f0=q.wf.i[0],ph=t/125,st=Math.sin(ph),bob=Math.abs(Math.cos(ph))*w*.022,K=.8,lL=Math.max(0,st)*w*.04,lR=Math.max(0,-st)*w*.04,y0=-w*.97;
 x.drawImage(sh,f0*S0,S0*K,S0/2,S0*(1-K),-w/2,y0+w*K-lL,w/2,w*(1-K));x.drawImage(sh,f0*S0+S0/2,S0*K,S0/2,S0*(1-K),0,y0+w*K-lR,w/2,w*(1-K));
 x.drawImage(sh,f0*S0,0,S0,S0*(K+.04),-w/2,y0-bob,w,w*(K+.04))}else{if(flip)x.scale(-1,1);x.drawImage(sh,fr*S0,0,S0,S0,-w/2,-w*.97,w,w)}x.restore();drawn=true}}
  if(!drawn){const sp=mercSpr(m).im;if(sp.complete){const b=T2.mv?Math.abs(Math.sin(t/90))*sz*.06:0;x.imageSmoothingEnabled=false;x.save();x.translate(px,py-b);if(T2.face===3)x.scale(-1,1);x.drawImage(sp,-sz/2,-sz,sz,sz);x.restore()}}}
 try{t3Front(x,r)}catch(e){}cutDraw(x,r,t,1);
 try{mmBubble(x,r)}catch(e){}
 const tp=$('#tprompt');if(tp){if(nr&&!CUT.on&&!(typeof mmList==='function'&&mmList().some((m,i)=>m.p===T2.pan&&MMS[i]&&MMS[i].tk&&performance.now()-MMS[i].tk<MMT))){tp.hidden=false;tp.textContent=ZK('Z · ')+nr.n;const dp=cv.width/cv.getBoundingClientRect().width;tp.style.left=(r.ox+T2.x*r.w)/dp+'px';tp.style.top=(r.oy+T2.y*r.h-r.h*.1)/dp+'px'}else tp.hidden=true}}
function rVillage(){
 if(!S.oldTown)return rTown2();
 const ck=[1];for(let f=6;f<=S.ckpt;f+=5)ck.push(f);
 const tip=PH_TIP[S.phase];
 const [VW,VH]=sizeTown();buildTown();
 const lab=b=>{const B2=BLD.find(x=>x.id===b.id);let p;if(b.id==='cave')p=iso(4.6,4.6,62);else if(b.id==='farm')p=iso(21,21,26);else p=iso(B2.x+B2.w/2,B2.y+B2.d/2,B2.H+B2.rh+6);return`<button class="tl" data-act="place" data-v="${b.id}" aria-label="${b.n}" title="${b.n}${B2&&B2.lv?' Lv.'+B2.lv:''}" style="left:${p[0]/TW*100}%;top:${p[1]/TH*100}%">${ic(b.id)}${B2&&B2.lv>1?`<i class="tlv">${B2.lv}</i>`:''}</button>`};
 $('#main').innerHTML=`<div class="vl"><section class="townw" style="width:${VW}px;height:${VH}px"><canvas id="town" width="${TW*TS}" height="${TH*TS}" role="img" aria-label="잿빛언덕 마을 지도"></canvas>${BUILD.map(lab).join('')}<div id="ttip" hidden></div><div id="tprompt" hidden></div>${hudHtml()}${padHtml()}<p class="ghint">방향키나 화면 패드로 걷고, 건물 앞에서 Z를 누르거나 건물·NPC를 클릭하면 바로 열려요</p>${qmenuHtml()}<button class="gearb gimg" data-act="record" title="저장 · 설정" aria-label="저장 · 설정"><img src="assets/ui/btn_set.png?v=2" alt=""></button>${rankBtn()}${friendBtn()}${mailBtn()}</section></div>`;
 const cv=$('#town');
 cv.addEventListener('mousemove',e=>{const id=townHit(e);if(id!==HOV)setHov(id);const tt=$('#ttip'),n=hovName(id);tt.hidden=!n;if(n){const r=cv.getBoundingClientRect();tt.textContent=n;tt.style.left=(e.clientX-r.left+14)+'px';tt.style.top=(e.clientY-r.top+10)+'px'}});
 cv.addEventListener('mouseleave',()=>{setHov(null);$('#ttip').hidden=true});
 cv.addEventListener('click',e=>{if(BM){const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*TW,py=(e.clientY-r.top)/r.height*TH;BM.x=Math.floor(((px-OX)/8+(py-OY)/4)/2);BM.y=Math.floor(((py-OY)/4-(px-OX)/8)/2);bmBar();frame(performance.now());return}const id=townHit(e);
  if(id&&(BLD.some(b=>b.id===id)||TOBJ.some(o=>o.id===id)||id==='cave'))return tGo(id);
  if(id)return openPlace(id);
  const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*TW,py=(e.clientY-r.top)/r.height*TH,fx=((px-OX)/8+(py-OY)/4)/2,fy=((py-OY)/4-(px-OX)/8)/2,tx=Math.floor(fx),ty=Math.floor(fy);
  if(!tBlocked(tx,ty)){const p=tPath(tx,ty);if(p){TP.path=p;TP.goal=null}}});
 HOV=null;frame(performance.now());startTown();
}
function mercCard(m,extra=''){
 const st=stats(m),j=JOBS[m.job],on=S.party.includes(m.id);
 return`<div class="mc ${on?'on':''} ${j.tier===2?'t2':''} ${m.uq?'uqc':''}" style="border-color:${GRADE[m.gr||'N'].c}${m.gr&&m.gr!=='N'?'aa':'33'}"><div class="hd"><img class="px" src="${mercSpr(m).url}" alt=""><div>${grHtml(m)} <b>${esc(m.name)}</b> <span class="tag">${j.n}</span><br><small>${CL[m.base].n} 계열 · ${j.role} · Lv.${m.lv}${m.elix?` · 비약 ${m.elix}회`:''}</small><br><small>${PERS[m.ps]?`<span class="tipt" data-tip="성격 ${PERS[m.ps].n} — ${PERS[m.ps].d}">성격 ${PERS[m.ps].n}</span> · `:''}<span class="tipt" data-tip="${(GTYPE[m.gt]||GTYPE.bal).n} — ${(GTYPE[m.gt]||GTYPE.bal).d}">${(GTYPE[m.gt]||GTYPE.bal).n}</span> ${condHtml(m)}</small>${m.qk&&m.qk.length?`<div class="qks">${qkHtml(m)}</div>`:''}</div></div>
 <div class="bar"><i style="width:${m.hp/st.hp*100}%"></i></div><small>체력 ${m.hp}/${st.hp} · 공격 ${st.atk} · 방어 ${st.def} · 속도 ${st.spd}</small>
 <div class="bar xp"><i style="width:${m.xp/xpNeed(m.lv)*100}%"></i></div><small>경험치 ${m.xp}/${xpNeed(m.lv)}</small>
 ${skillsOf(m).map(k=>`<div class="sk">${II('sk_'+k)}<b>${SK[k].n}</b> · ${SK[k].d}</div>`).join('')}<small>${SLOTS.map(sl=>{const it=m.eq&&itemById(m.eq[sl]);return`${SLOTN[sl]}: ${it?itName(it):'없음'}`}).join(' · ')}</small>${extra}</div>`;
}
function advOpts(m){const aw=Object.entries(JOBS).filter(([,j])=>j.aw&&j.aw===m.uq&&j.from===m.job);if(m.uq&&Object.values(JOBS).some(j=>j.aw===m.uq))return aw;return Object.entries(JOBS).filter(([,j])=>j.from===m.job&&!j.uq)}
function advReq(m){const t=JOBS[m.job].tier+1;return t===1?{lv:10,gold:200,mark:0}:{lv:25,gold:1000,mark:1}}
function canAdv(m){return false;if(!advOpts(m).length)return false;const r=advReq(m);return m.lv>=r.lv&&S.gold>=r.gold&&S.marks>=r.mark}
const P={
 inn(){EQBACK='inn';
  const slot=i=>{const m=byId(S.party[i]);return`<div class="pslot">${m?`<img class="px" src="${mercSpr(m).url}" alt=""><span><b>${esc(m.name)}</b><small>${JOBS[m.job].n} Lv.${m.lv}</small></span>`:'<small class="dim">빈 자리</small>'}<em>${i+1}</em></div>`};
  const eqd=m=>SLOTS.map(sl=>{const it=m.eq&&itemById(m.eq[sl]);return`<span class="eqs" title="${SLOTN[sl]}: ${it?esc(it.name)+' · '+itStat(it):'없음'}" style="${it?`border-color:${RAR[it.rar].c};color:${RAR[it.rar].c}`:''}">${SLOTN[sl][0]}${it?it.lv:''}</span>`}).join('');
  modal(`<div class="mhead"><h2>여관</h2><div class="row"><button class="pri" data-act="rest" ${S.gold<snackCost()?'disabled':''} title="하루를 보내요. 모두 회복하고 쓰러진 용병은 30%로 깨어나요.">휴식 · ${snackCost()}골드</button><button data-act="close">닫기</button></div></div>
  <div class="pslots"><small class="dim">출전 순서 (1번이 앞줄)</small>${[0,1,2,3].map(slot).join('')}</div>
  <div class="inn">${S.roster.map(m=>{const st=stats(m),j=JOBS[m.job],idx=S.party.indexOf(m.id),opts=advOpts(m),r=opts.length?advReq(m):null;
   return`<div class="ir ${idx>=0?'on':''}"><img class="px" src="${mercSpr(m).url}" alt="">
   <div class="nm"><b>${esc(m.name)}</b><small>${j.n} · ${j.role}</small></div>
   <div class="lv">Lv.${m.lv}<div class="bar xp" title="경험치 ${m.xp}/${xpNeed(m.lv)}"><i style="width:${m.xp/xpNeed(m.lv)*100}%"></i></div></div>
   <div class="hpb"><div class="bar"><i style="width:${m.hp/st.hp*100}%"></i></div><small>${m.hp<=0?'쓰러짐':m.hp+'/'+st.hp}</small></div>
   <div class="st" title="${skillsOf(m).map(k=>SK[k].n+': '+SK[k].d).join('\n')}">공 ${st.atk} · 방 ${st.def} · 속 ${st.spd}<small>${skillsOf(m).map(k=>SK[k].n).join(' · ')}</small></div>
   <div class="eqd">${eqd(m)}</div>
   <div class="bt3"><button data-act="tp" data-v="${m.id}" ${idx>=0?'class="pri"':''}>${idx>=0?`출전 ${idx+1}`:'대기'}</button><button data-act="eqm" data-v="${m.id}">장비</button>${/* 전직은 삭제됨(2026-12): 전직 단추 없음 */''}</div></div>`}).join('')}</div>`,'wide');
 },
 tavern(){
  const full=S.roster.length>=capOf(),p=S.food.p,c=S.scout;
  const tier=(k,o)=>{const ok=!full&&!c&&p>=o.pot&&S.gold>=o.gold;return`<div class="mc"><b>${o.n}</b><small>감자 ${o.pot}개 + ${o.gold}골드 · ${o.d}</small>
   ${k==='elite'?`<div class="row">${Object.keys(CL).map(b=>`<button class="pri" data-act="scout" data-v="elite:${b}" ${ok?'':'disabled'}>${CL[b].n}</button>`).join('')}</div>`:`<button class="pri" data-act="scout" data-v="basic" ${ok?'':'disabled'}>스카우트하기</button>`}</div>`};
  modal(`<div class="mhead"><h2>주점 · 스카우트</h2><button data-act="close">닫기</button></div>
  <p class="dim">감자와 골드를 내면 주점 주인 브루노가 용병을 수소문해 데려와요. 길드 용병 ${S.roster.length}명 (정원 무제한) · 가진 감자 ${p}개 · 골드 ${S.gold}</p>
  ${c?`<h2>찾아온 용병</h2><div class="cards">${mercCard(c,`${c.uq?`<div class="uq"><img src="${UNIQ[c.uq].face}" alt=""><div><b>${GRADE[c.gr].n} 용병 · ${UNIQ[c.uq].title}</b><small>“${UNIQ[c.uq].line}”</small></div></div>`:''}<div class="row"><button class="pri" data-act="sign" ${full?'disabled':''}>계약하기</button><button data-act="dismiss">돌려보내기</button>${fl('tavern')>=3&&S.lastScout?`<button data-act="rescout" title="주점 Lv.3 · 감자 없이 반값으로 다른 후보를 찾아요">다시 찾기 · ${Math.round(SCOUT[S.lastScout.split(':')[0]].gold/2)}골드</button>`:''}</div>`)}</div><p class="dim">계약하거나 돌려보내야 다음 스카우트를 할 수 있어요.</p>`:''}
  ${full?'<p style="color:#ff9a8a">길드 정원이 가득 찼어요. 용병을 내보내야 스카우트할 수 있어요.</p>':''}
  <div class="cards">${tier('basic',SCOUT.basic)}${tier('elite',SCOUT.elite)}</div>
  ${S.roster.length>4?`<h2>용병 내보내기</h2><div class="row">${S.roster.map(m=>`<button data-act="fire" data-v="${m.id}">${esc(m.name)} · ${JOBS[m.job].n} Lv.${m.lv}</button>`).join('')}</div>`:''}`);
 },
 alchemy(){
  const hb=`<div class="row">${Object.keys(HERB).map(k=>`<span class="herb">${II('h_'+k)}${HERB[k]} <b>${S.herbs[k]||0}</b></span>`).join('')}</div>`;
  const bad=S.roster.filter(m=>(m.qk||[]).some(q=>QK[q].g===0));
  modal(`<div class="mhead"><h2>마법·잡화점</h2><button data-act="close">닫기</button></div>
  <p class="dim">던전에서 주운 약초로 물약과 비약을 달여요. 약초는 몬스터를 쓰러뜨리거나 보물상자에서 나와요. 황금 약초는 깊은 층과 수호자에게서 자주 나와요.</p>${hb}
  <h2>물약 <small class="dim">던전에서 아래 버튼으로 사용 (턴 소비)</small></h2><div class="cards">${Object.entries(POT).map(([k,o])=>`<div class="mc">${II('p_'+k,'big')}<b>${o.n}</b> <span class="tag">보유 ${S.pots[k]||0}</span><small>${o.d}</small><small>${needTxt(o)}</small><button class="pri" data-act="brew" data-v="${k}" ${canPay(o)?'':'disabled'}>달이기</button></div>`).join('')}</div>
  <h2>${ELIX.n} <small class="dim">${ELIX.d} · ${needTxt(ELIX)}</small></h2><div class="row">${S.roster.map(m=>`<button data-act="elix" data-v="${m.id}" ${canPay(ELIX)&&(m.elix||0)<5?'':'disabled'}>${esc(m.name)} ${m.elix||0}/5</button>`).join('')}</div>
  <h2>${CURE.n} <small class="dim">${CURE.d} · ${needTxt(CURE)}</small></h2>${bad.length?`<div class="row">${bad.map(m=>`<button data-act="cureq" data-v="${m.id}" ${canPay(CURE)?'':'disabled'}>${esc(m.name)} · ${QK[m.qk.find(q=>QK[q].g===0)].n}</button>`).join('')}</div>`:'<p class="dim">나쁜 기벽을 가진 용병이 없어요.</p>'}`);
 },
 clinic(){
  const c=clinicCost();
  modal(`<div class="mhead"><h2>의료시설</h2><button data-act="close">닫기</button></div><p>모든 용병의 체력을 즉시 회복하고 부상과 쓰러진 용병을 치료해요. 하루가 지나지 않아요. 쓰러졌던 용병은 오늘 하루 ‘회복 중’이에요.</p>
  <div class="cards">${S.roster.map(m=>{const st=stats(m);return`<div class="mc"><b>${esc(m.name)}</b><div class="bar"><i style="width:${m.hp/st.hp*100}%"></i></div><small>${m.hp<=0?'쓰러짐':`체력 ${m.hp}/${st.hp}`} ${condHtml(m)}</small></div>`}).join('')}</div>
  <button class="pri" data-act="heal" ${(c===0&&!S.roster.some(m=>m.inj>0))||S.gold<c?'disabled':''}>${c===0&&!S.roster.some(m=>m.inj>0)?'치료할 용병이 없어요':`전원 치료 · ${c}골드`}</button>`);
 },
 forge(tab){
  FT=tab||FT;const tabs=`<div class="row">${[['craft','제작'],['bag','창고 · 강화'],['up','길드 강화']].map(([k,n])=>`<button data-act="ftab" data-v="${k}" ${FT===k?'class="pri"':''}>${n}</button>`).join('')}</div>`;
  const matRow=`<div class="row">${Object.keys(S.mats).filter(k=>S.mats[k]>0).sort().map(k=>`<span class="tag">${matName(k)} ×${S.mats[k]}</span>`).join('')||'<span class="dim">부산물이 없어요. 던전에서 몬스터를 쓰러뜨려 모으세요.</span>'}</div>`;
  let body='';
  if(FT==='craft'){
   const rc=RECIPE[FS.r],lvs=[...new Set(Object.keys(S.mats).map(k=>+k.split(':')[1]))].sort((x,y)=>x-y);if(!lvs.includes(FS.l)&&lvs.length)FS.l=lvs[lvs.length-1];
   const ok=Object.entries(rc.need).every(([k,n])=>(S.mats[mkey(k,FS.l)]||0)>=n),cost=craftCost(FS.l);
   body=`<p class="dim">부산물 레벨이 높을수록 높은 레벨의 장비가 나와요. 결과 레벨은 재료 레벨 ±1이고, 등급(일반·고급·희귀·영웅·전설)은 무작위이고, 고급 이상은 랜덤 옵션이 1~3개 붙어요.</p>${matRow}
   <b>1. 만들 장비</b> <small class="dim">대장간 Lv.${fl('forge')} · 보관 ${S.items.length}/${storeCap()}</small><div class="row">${RECIPE.map((r,i)=>r.old?'':`<button data-act="fsel" data-v="r${i}" ${FS.r===i?'class="pri"':''} ${rcLock(r)?`disabled title="대장간 Lv.${rcLock(r)} 필요"`:''}>${r.wt!=null?wIcon({wt:r.wt,wst:3},'sm'):''}${r.n}${rcLock(r)?` <small>Lv.${rcLock(r)}</small>`:''}<small class="dim"> · ${r.cls.length>2?'모든 직업':r.cls.map(c=>CL[c].n).join('/')}</small></button>`).join('')}</div>
   <b>2. 재료 레벨</b><div class="row">${lvs.length?lvs.map(l=>`<button data-act="fsel" data-v="l${l}" ${FS.l===l?'class="pri"':''}>Lv${l}</button>`).join(''):'<span class="dim">재료 없음</span>'}</div>
   <div class="mc"><b>${rc.wt!=null?`${wIcon({wt:rc.wt,wst:4,wset:'lily'})}${rc.n} 제작`:`${TIER[FS.l]||''} ${rc.n} 제작`}</b>${rc.wt!=null?`<small>등급 확률: <span class="wst">★★</span> 나무 약 60% · <span class="wst">★★★</span> 덩굴 약 28% · <span class="wst">★★★★</span> 약 12% (백합·장미·날개 중 하나)</small>`:''}<small>필요: ${Object.entries(rc.need).map(([k,n])=>`${MAT[k]} Lv${FS.l} ×${n} (보유 ${S.mats[mkey(k,FS.l)]||0})`).join(' · ')} · ${cost}골드</small><small>예상 결과: 장비 Lv${Math.max(1,FS.l-1)}~${Math.min(10,FS.l+1)} ${rc.slot==='w'?'':` · 착용 레벨 ${reqLv(Math.max(1,FS.l-1))}~${reqLv(Math.min(10,FS.l+1))}`} · ${rc.cls.length>2?'모든 직업':rc.cls.map(c=>CL[c].n).join('/')+' 전용'}</small>
   ${S.items.length>=storeCap()?'<small class="bad">장비 보관함이 가득 찼어요 (창고를 짓거나 올리세요)</small>':''}${!ok?`<small class="bad">부족: ${Object.entries(rc.need).filter(([k,n])=>(S.mats[mkey(k,FS.l)]||0)<n).map(([k,n])=>`${MAT[k]} Lv${FS.l} ${n-(S.mats[mkey(k,FS.l)]||0)}개`).join(', ')}</small>`:''}<button class="pri" data-act="craft" ${ok&&S.gold>=cost&&lvs.length&&!rcLock(rc)&&S.items.length<storeCap()?'':'disabled'}>제작하기</button></div>`;
  }
  if(FT==='bag'){
   body=S.items.length?`<div class="cards">${S.items.slice().sort(itSort).map(it=>{const o=ownerOf(it);return`<div class="mc">${itName(it)}<small>${SLOTN[it.slot]}${it.wt!=null?'':' · 장비 Lv'+it.lv}${reqTx(it)} · ${it.cls.length>2?'모든 직업':it.cls.map(c=>CL[c].n).join('/')+' 전용'}</small><small>${itStat(it)}</small><small>${o?`${esc(o.name)} 착용 중`:'창고 보관 중'}</small>${enBtn(it)}${o?'':`<div class="row"><button data-act="scrap" data-v="${it.id}">분해 · 재료 일부 회수</button><button data-act="sell" data-v="${it.id}">판매 · ${itPrice(it)}골드</button></div>`}</div>`}).join('')}</div>`:'<p class="dim">아직 만든 장비가 없어요.</p>';
  }
  if(FT==='up'){
   const row=(k,n,e)=>{const lv=S.forge[k],g=forgeCost(lv),o=lv+1;return`<div class="mc"><b>${n} +${lv}</b><small>${e} (단계당 8%)</small>${lv>=10?'<small>최대 강화</small>':`<button class="pri" data-act="forge" data-v="${k}" ${S.gold<g||S.ore<o?'disabled':''}>강화 · ${g}골드 · 광석 ${o}</button>`}</div>`};
   body=`<p class="dim">길드 전체 용병에게 적용되는 강화예요. 광석이 필요해요.</p><div class="cards">${row('w','무기 손질','모든 용병 공격력 증가')}${row('a','방어구 손질','모든 용병 방어력 증가, 체력 5% 증가')}</div>`;
  }
  modal(`<div class="mhead"><h2>대장간</h2><button data-act="close">닫기</button></div>${tabs}${body}`);
 },
 stash(){
  const it=S.items.slice().sort(itSort);
  modal(`<div class="mhead"><h2>길드 창고</h2><button data-act="close">닫기</button></div>
  <b>부산물</b><div class="row">${Object.keys(S.mats).filter(k=>S.mats[k]>0).sort().map(k=>`<span class="tag">${matName(k)} ×${S.mats[k]}</span>`).join('')||'<span class="dim">없음</span>'}</div>
  <b>장비</b>${it.length?`<div class="cards">${it.map(i=>{const o=ownerOf(i);return`<div class="mc">${itName(i)}<small>${SLOTN[i.slot]}${reqTx(i)} · ${i.cls.length>2?'모든 직업':i.cls.map(c=>CL[c].n).join('/')}</small><small>${itStat(i)}</small><small>${o?esc(o.name)+' 착용 중':'보관 중'}</small></div>`}).join('')}</div>`:'<p class="dim">보관 중인 장비가 없어요.</p>'}<p class="dim">장비 착용은 여관에서, 제작과 분해는 대장간에서 해요.</p>`);
 },
 eq(id){
  const m=byId(id);if(!m)return closeModal();EQBACK='mdet:'+id;const free=S.items.filter(it=>!ownerOf(it));
  modal(`<div class="mhead"><h2>${esc(m.name)}의 장비</h2><button data-act="eqback">뒤로</button></div>
  <small class="dim">${CL[m.base].n} 계열 · Lv.${m.lv}. 직업이 맞아야 착용할 수 있어요. 레벨 제한은 없어요.</small>
  <div class="cards">${SLOTS.map(sl=>{const it=itemById(m.eq[sl]);return`<div class="mc"><b>${SLOTN[sl]}</b>${it?`${itName(it)}<small>${itStat(it)}</small><button data-act="uneq" data-v="${m.id}|${sl}">벗기</button>`:'<small class="dim">비어 있음</small>'}</div>`}).join('')}</div>
  <b>창고</b>${free.length?`<div class="cards">${free.map(it=>{const why=canWear(m,it);return`<div class="mc">${itName(it)}<small>${SLOTN[it.slot]}${reqTx(it)} · ${it.cls.length>2?'모든 직업':it.cls.map(c=>CL[c].n).join('/')}</small><small>${itStat(it)}</small><button ${why?'disabled':'class="pri"'} data-act="doeq" data-v="${m.id}|${it.id}">${why||'착용'}</button></div>`}).join('')}</div>`:'<p class="dim">창고가 비어 있어요. 대장간에서 장비를 만드세요.</p>'}`);
 },
 guild(){
  const wk=Math.ceil(S.day/7),left=7-((S.day-1)%7),price=taxOf(wk),paid=S.taxWeek===wk,sp=S.spirits||0,top=Math.max(...S.roster.map(m=>m.lv));
  modal(`<div class="mhead"><h2>길드 본부</h2><div class="row"><button class="pri" data-act="open" data-v="build">건설 · 시설</button><button data-act="open" data-v="ginfo">길드 기록</button><button data-act="close">닫기</button></div></div>
  <div class="mc"><div class="hd"><img src="assets/g/doya_face.png" alt="" style="object-fit:cover;border-radius:8px"><div><b>길드마스터 도야 <span class="tag">화염술사</span></b><br><small>${doyaAway()?'책상 위에 「메타몽 팝업 갔어요」라고 적힌 쪽지가 놓여 있다.':doyaOut()?'“(왕좌 위에 쪽지가 놓여 있다) 출전 중이다. 세금은 세금함에 넣어 두도록.” — 도야를 파티에서 빼면 왕좌로 돌아와요. 보고할 일이 있으면 그때 말을 걸어요.':paid?'“이번 주 세금은 확인했다. 몽들도… 뭐, 기뻐하는 것 같군. 다음 주도 기한 엄수다.”':'“이번 주 세금 납부일이다. 납부하면 몽을 한 마리 본부에 들이도록 하지. …약속은 지킨다.”'}</small></div></div></div>
  ${S.mtax&&S.mtax.on?`<div class="mc"><b>세금 납부</b><small>${mtaxDue()?'오늘은 납부일이에요!':`다음 납부일 ${S.mtax.next}일차 (D-${S.mtax.next-S.day})`} · 납부 ${S.mtax.cnt}회 · 마을의 메타몽 ${S.mongs||0}마리</small><button class="pri" data-act="mtax">세금 납부 열기</button></div>`:`<div class="mc"><b>${wk}주차 세금 · ${price}골드</b><small>세금을 내면 몽이 한 마리 본부에 들어와요. 다음 주까지 ${left}일 남았어요. 주마다 세금이 올라요.</small>
  <button class="pri" data-act="tax" ${paid||S.gold<price?'disabled':''}>${paid?'이번 주 납부 완료':S.gold<price?`골드가 부족해요 (${S.gold}/${price})`:'세금 내고 몽 받기'}</button></div>`}
  <div class="mc"><div class="hd"><img class="px" src="${icon('spirit')}" alt=""><div><b>본부에 사는 몽 ${S.mongs||0}마리 · 남은 흉내 ${sp}번</b><br><small>몽의 흉내: 용병 1명을 길드에서 레벨이 가장 높은 용병(Lv.${top})과 같은 레벨로 만들어요. 세금을 걷을 때마다 몽이 한 마리씩 본부에 들어와요.</small></div></div>
  <div class="row">${S.roster.map(m=>`<button data-act="mimic" data-v="${m.id}" ${sp<1||m.lv>=top?'disabled':''}>${esc(m.name)} Lv.${m.lv} → ${top}</button>`).join('')}</div></div>`);
 },
 farm(){
  if(S.phase!=='morning'||S.farmed)return modal(`<div class="mhead"><h2>농장</h2><button data-act="close">닫기</button></div><p>오늘 수확은 끝났어요. 내일 아침에 다시 와요.</p>`);
  modal(`<div class="mhead"><h2>농장</h2><button data-act="close">닫기</button></div><p>${farmT0()}초 동안 밭을 걸어 다니며 다 자란 작물 앞에서 스페이스를 누르고, 위에 뜨는 방향키를 순서대로 눌러 거두세요.<br><span class="dim">수확 시간: 기본 40초 → ${farmT0()}초 (숙소 Lv.${fl('inn')} · 용병 ${S.roster.length}명, 최대 40% 단축 · 최소 24초).</span><br><span class="dim">작물: ${Object.keys(CROP).filter(k=>k!=='h'||fl('farm')>=2).map(k=>`${CROP[k].n}(화살표 ${CSEQ[k]}개)`).join(' · ')}<br>✨ 고구마를 캐다 보면 가끔 <b>황금고구마</b>(골드 +80)나 <b>쌍둥이고구마</b>(수확 2배)가 나와요. · 농장 Lv.${fl('farm')}: ${FAC.farm.eff(fl('farm'))}${S.bonus&&S.bonus.day===S.day&&S.bonus.farm?' · 오늘은 풍작(2배)!':''}</span></p><div class="row"><button class="pri" data-act="farmgo">수확 시작</button><button data-act="farmquick" title="미니게임 없이 평소의 60% 정도만 거둬요">대충 수확 (60%)</button></div>`);
 }};
let FT='craft',FS={r:0,l:1};
const taxOf=wk=>100+wk*50;
const clinicCost=()=>Math.round((1-.1*(fl('clinic')-1))*S.roster.reduce((a,m)=>{const mx=stats(m).hp;return a+Math.ceil(((m.hp<=0?30:0)+Math.ceil((mx-m.hp)*.2)+((m.inj||0)>0?10:0))*(hasQ(m,'thrifty')?.6:1))},0));
const EN_RATE=[1,.9,.75,.6,.45],enCost=it=>Math.round((60+itLv(it)*40)*RAR[it.rar].m*((it.en||0)+1));
const enBtn=it=>(it.en||0)>=5?'<small>최대 강화 +5</small>':`<button data-act="enh" data-v="${it.id}" ${S.gold<enCost(it)?'disabled':''} title="성공하면 기본 능력치 +8%. 실패해도 장비는 그대로예요.">강화 +${(it.en||0)+1} · ${enCost(it)}골드 · 성공률 ${Math.round(EN_RATE[it.en||0]*100)}%</button>`;
const rcLock=r=>r.old?99:({helm:2,boots:2,glove:3,neck:3})[r.id]>((S.fac&&S.fac.forge)||1)?({helm:2,boots:2,glove:3,neck:3})[r.id]:0;
const craftCost=l=>Math.round(l*30*(S.roster.some(m=>hasQ(m,'smith'))?.8:1));
const forgeCost=lv=>Math.round(120*Math.pow(1.6,lv));
function advModal(m){
 const r=advReq(m);
 modal(`<div class="mhead"><h2>${esc(m.name)}의 ${advOpts(m).some(([,j])=>j.aw)?'각성':'전직'}</h2><button data-act="open" data-v="inn">뒤로</button></div><p class="dim">비용: ${r.gold}골드${r.mark?' · 수호자의 증표 1':''}. 전직하면 새 스킬이 생기고 능력치가 크게 올라요.</p>
 <div class="cards">${advOpts(m).map(([id,j])=>{const tmp={...m,job:id},st=stats(tmp);return`<div class="mc"><div class="hd"><img class="px" src="${mercSpr(tmp).url}" alt=""><div><b>${j.n}</b><br><small>${j.role}</small></div></div><div class="sk"><b>${SK[j.sk].n}</b> · ${SK[j.sk].d}</div><small>체력 ${st.hp} · 공격 ${st.atk} · 방어 ${st.def} · 속도 ${st.spd}</small><button class="pri" data-act="doadv" data-v="${m.id}|${id}">${j.aw?'✦ 각성 · '+j.n:j.n+'(으)로 전직'}</button></div>`}).join('')}</div>`);
}

/* ---------- 길드 본부 실내 ---------- */
const GMAP=[
"####################",
"#SSWFFWWWWWWWWQQWWW#",
"#..................#","#..................#","#..................#","#..................#","#..................#",
"#..................#","#..................#","#..................#","#..................#","#..................#",
"#########EE#########"];
const GW=20,GH=13,GT=16,GK=3;
const GSP=[[4,6],[4,8],[15,6],[15,8],[2,7],[17,7],[6,10],[13,10]];
const GOB=[
 {id:'doya',n:'길드마스터 도야 · 화염술사',x:8,y:2,w:4,h:3,img:'throne',dw:46,by:5},
 {id:'banner',n:'길드 깃발',x:5,y:3,w:1,h:1,img:'banBlue',dw:20,by:4},
 {id:'banner',n:'길드 깃발',x:14,y:3,w:1,h:1,img:'banPurple',dw:20,by:4},
 {id:'banner',n:'길드 깃발',x:7,y:4,w:1,h:1,img:'sbanL',dw:12,by:5},
 {id:'banner',n:'길드 깃발',x:12,y:4,w:1,h:1,img:'sbanR',dw:12,by:5},
 {id:'candle',n:'촛대',x:6,y:4,w:1,h:1,img:'candle',dw:12,by:5,fl:1},
 {id:'candle',n:'촛대',x:13,y:4,w:1,h:1,img:'candle',dw:12,by:5,fl:1},
 {id:'pillar',n:'돌기둥',x:7,y:6,w:1,h:1,img:'pillarL',dw:12,by:7},
 {id:'pillar',n:'돌기둥',x:12,y:6,w:1,h:1,img:'pillarL',dw:12,by:7},
 {id:'pillar',n:'돌기둥',x:7,y:9,w:1,h:1,img:'pillarL',dw:12,by:10},
 {id:'pillar',n:'돌기둥',x:12,y:9,w:1,h:1,img:'pillarL',dw:12,by:10},
 {id:'bench',n:'벤치',x:2,y:6,w:2,h:1,img:'bench',dw:28,by:7},
 {id:'bench',n:'벤치',x:2,y:8,w:2,h:1,img:'bench',dw:28,by:9},
 {id:'bench',n:'벤치',x:16,y:6,w:2,h:1,img:'bench',dw:28,by:7},
 {id:'bench',n:'벤치',x:16,y:8,w:2,h:1,img:'bench',dw:28,by:9},
 {id:'taxbox',n:'세금함',x:2,y:3,w:1,h:1,pix:'tax'},
 {id:'stash',n:'길드 창고',x:17,y:3,w:1,h:1,src:'assets/f/crate.png',dw:16,by:4},
 {id:'lamp',n:'등불',x:5,y:10,w:1,h:1,img:'lantern',dw:10,by:11,fl:1},
 {id:'lamp',n:'등불',x:14,y:10,w:1,h:1,img:'lantern',dw:10,by:11,fl:1},
 {id:'barrel',n:'술통',x:1,y:11,w:1,h:1,img:'barrel1',dw:14,by:12},
 {id:'barrel',n:'술통',x:18,y:11,w:1,h:1,img:'barrel2',dw:14,by:12},
 {id:'barrel',n:'술통',x:1,y:10,w:1,h:1,img:'barrel2',dw:14,by:11},
 {id:'plant',n:'화분',x:18,y:10,w:1,h:1,img:'bush',dw:14,by:11}];
const GOBJ={S:['shelf','책장'],F:['fire','벽난로'],Q:['board','의뢰 게시판'],E:['exit','마을로 나가기']};
const GA_={};const TIMG=n=>GIMG('assets/t/'+n+'.png'),TOK=n=>{const im=TIMG(n);return im.complete&&im.naturalWidth>0};['gravel','dirt','brown','cwall','cwall2','cwall3','rock1','rock2','rock3','stalag','torch','crys','stairs','chest','chestg','key','wood','bed','bed2','ctable','ltable','stable','bar','bar2','caul','rack'].forEach(n=>setTimeout(()=>TIMG(n)));const GIMG=n=>{if(!GA_[n]){const im=new Image();im.onload=()=>{if(SCREEN==='guild')gDraw()};im.src=n.includes('/')?n:'assets/g/'+n+'.png';GA_[n]=im}return GA_[n]};
let G=null,GA=0,GTT=0;
const gch=(x,y)=>(GMAP[y]||'')[x]||'#';
const gObjAt=(x,y)=>GOB.find(o=>x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h);
function gLead(){return partyM().find(m=>m.hp>0)||S.roster[0]}
function gNpcs(){const lead=gLead();return S.roster.filter(m=>m!==lead&&m.uq!=='doya').slice(0,GSP.length).map((m,i)=>({m,x:GSP[i][0],y:GSP[i][1]}))}
function gWalk(x,y){const c=gch(x,y);return(c==='.'||c==='E')&&!gObjAt(x,y)&&!gNpcs().some(n=>n.x===x&&n.y===y)}
function gAt(x,y){
 const mg=G&&G.mongs&&G.mongs.find(m=>m.x===x&&m.y===y);if(mg)return{id:'mong'+mg.i,n:'몽 '+mg.i+'호'};
 const n=gNpcs().find(n=>n.x===x&&n.y===y);if(n)return{id:'merc:'+n.m.id,n:n.m.name};
 const o=gObjAt(x,y);if(o)return{id:o.id,n:o.n};const w=GOBJ[gch(x,y)];return w?{id:w[0],n:w[1]}:null}
function gMongs(){const fl=[];for(let y=5;y<11;y++)for(let x=1;x<19;x++)if(gWalk(x,y)&&!(x>=9&&x<=10))fl.push([x,y]);G.mongs=Array.from({length:Math.min(S.mongs||0,14)},(_,i)=>{const p=pick(fl);return{i:i+1,x:p[0],y:p[1]}})}
function enterGuild(){closeModal();G={x:10,y:11,path:[],face:1};gMongs();SCREEN='guild';render();toast(doyaAway()?'왕좌가 비어 있어요.':doyaOut()?'왕좌가 비어 있어요. 도야는 출전 중이에요.':pick(['도야: 왔군. 오늘 보고부터 듣겠다.','도야: 길드 본부다. 용건을 말하도록.','도야: …늦지 않았군. 그 점은 칭찬해 주지.','도야: 몽들이 소란스럽다. 신경 쓰지 말도록.']))}
function leaveGuild(){G=null;SCREEN='village';render()}
function gInteract(o){
 if(!o)return;const id=o.id;
 if(id==='exit')return leaveGuild();
 if(id.startsWith('mong'))return toast(pick(['몽! 몽몽!','몽이 꼬물꼬물 기지개를 켜요','몽이 용병을 빤히 따라 해요','몽이 촛대 아래에서 졸고 있어요','몽: 몽~?']));
 if(id==='taxbox')return P.guild();
 if(id==='doya')return P.guild();
 if(id==='stash')return P.stash();
 if(id==='banner')return toast('길드의 깃발이 위풍당당하게 걸려 있어요');
 if(id==='candle'||id==='lamp')return toast('불빛이 일렁이며 홀을 비춰요');
 if(id==='pillar')return toast('오래된 돌기둥에 용병들의 이름이 새겨져 있어요');
 if(id==='bench')return toast('용병들이 쉬어 가는 벤치예요');
 if(id==='plant')return toast('도야가 아끼는 화분이에요');
 if(id==='shelf')return P.ginfo();
 if(id==='shelf_old')return modal(`<div class="mhead"><h2>책장</h2><button data-act="close">닫기</button></div><p>낡은 모험 일지 한 권이 눈에 띄어요.</p><p>“${pick(TALK)}”</p>`);
 if(id==='fire')return toast('도야: 그 불은 내가 관리한다. 함부로 건드리지 않도록.');
 openPlace(id);
}
function gStep(dx,dy){
 if(!G||B||!$('#modal').hidden)return;G.path=[];if(dx)G.face=dx>0?1:-1;
 const nx=G.x+dx,ny=G.y+dy;if(gWalk(nx,ny)){G.x=nx;G.y=ny;if(gch(nx,ny)==='E')return leaveGuild();gDraw()}else gInteract(gAt(nx,ny));
}
function gPath(tx,ty){const q=[[G.x,G.y]],prev={};prev[G.x+','+G.y]=null;
 while(q.length){const [x,y]=q.shift();if(x===tx&&y===ty)break;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b,k=nx+','+ny;if(k in prev||!gWalk(nx,ny))continue;prev[k]=[x,y];q.push([nx,ny])}}
 if(!((tx+','+ty) in prev))return null;const p=[];let c=[tx,ty];while(c&&!(c[0]===G.x&&c[1]===G.y)){p.unshift(c);c=prev[c[0]+','+c[1]]}return p}
function gTile(e){const cv=$('#gmap'),r=cv.getBoundingClientRect();return[Math.floor((e.clientX-r.left)/r.width*GW),Math.floor((e.clientY-r.top)/r.height*GH)]}
function gClick(e){const [tx,ty]=gTile(e),o=gAt(tx,ty);if(o)return gInteract(o);if(gWalk(tx,ty)){const p=gPath(tx,ty);if(p)G.path=p}}
function rGuild(){
 const W=innerWidth,H=innerHeight,sc=Math.min(W/(GW*GT),H/(GH*GT));
 $('#main').innerHTML=`<section class="gin"><canvas id="gmap" width="${GW*GT*GK}" height="${GH*GT*GK}" style="width:${Math.floor(GW*GT*sc)}px;height:${Math.floor(GH*GT*sc)}px" role="img" aria-label="길드 본부 실내"></canvas>
 <div id="ttip" hidden></div>${hudHtml()}<button class="gearb" data-act="gexit" title="마을로 나가기" aria-label="마을로 나가기">${ic('door')}</button>
 <p class="ghint">방향키·WASD로 걷고, 사람이나 물건에 부딪히거나 눌러서 상호작용해요.</p>${padHtml()}</section>`;
 const cv=$('#gmap');cv.addEventListener('click',gClick);
 cv.addEventListener('mousemove',e=>{const [tx,ty]=gTile(e),o=gAt(tx,ty),tt=$('#ttip');cv.style.cursor=o?'pointer':'default';tt.hidden=!o;if(o){const pr=cv.parentElement.getBoundingClientRect();tt.textContent=o.n;tt.style.left=(e.clientX-pr.left+14)+'px';tt.style.top=(e.clientY-pr.top+10)+'px'}});
 cv.addEventListener('mouseleave',()=>$('#ttip').hidden=true);
 gDraw(performance.now());cancelAnimationFrame(GA);const loop=t=>{if(SCREEN!=='guild'||!$('#gmap'))return;GA=requestAnimationFrame(loop);if(t-GTT<90)return;GTT=t;
  if(G.mongs&&Math.random()<.25){const m=pick(G.mongs);if(m){const [a,b]=pick([[1,0],[-1,0],[0,1],[0,-1]]);if(gWalk(m.x+a,m.y+b)&&gch(m.x+a,m.y+b)!=='E'&&!(m.x+a===G.x&&m.y+b===G.y)){m.x+=a;m.y+=b}}}
  if(G.path.length){const [x,y]=G.path.shift();if(x!==G.x)G.face=x>G.x?1:-1;G.x=x;G.y=y;if(gch(x,y)==='E')return leaveGuild()}gDraw(t)};GA=requestAnimationFrame(loop);
}
