/* ===== 노예소환권 =====
 - 보유 수 S.tix. 얻는 곳: 우편함(운영자, MAILK.ticket / 서버 010_mail_ticket.sql). 쓰는 곳: 가방 → 소비 → 「소환하기」.
 - 확률 SUMR: ★3 93% · ★4 6% · ★5 1%. 같은 등급 안에서는 영웅마다 똑같은 확률. 도야(길드마스터, 이야기로만 얻음)는 제외 SUMX.
 - 결과는 던전 드랍과 같이 mk → (소환 연출이 끝난 뒤) S.acqQ → acqPoll 의 획득 연출. 이미 있으면 기존 중복 규칙(초월석 +1).
 - 소환된 용병은 항상 Lv.1(사용자 지정). 등급은 UNIQ 기본 등급(gr, 없으면 ★5). 새 영웅을 UNIQ 에 넣으면 자동으로 대상에 들어감. */
const SUMR=[['R',.93],['E',.06],['L',.01]],SUMX=['doya'];
/* 수용소 용병 고용(tavern) 시설 레벨마다 ★4 +0.5%p · ★5 +0.1%p (2026-12-23 사용자: 스카우트가 없어져서 시설 능력을 바꿈) */
const tavB=()=>{try{return Math.max(0,(fl('tavern')||1)-1)}catch(e){return 0}};
function sumR(){const b=tavB(),E=.06+.005*b,L=.01+.001*b;return[['R',1-E-L],['E',E],['L',L]]}
function sumPool(g){return Object.keys(UNIQ).filter(k=>!SUMX.includes(k)&&(UNIQ[k].gr||'L')===g&&UNIQ[k].base)}
function sumRoll(ex){let r=Math.random(),g='R';for(const [k,p] of sumR()){if(r<p){g=k;break}r-=p}const F=k=>!(ex&&ex.includes(k));let P=sumPool(g).filter(F);if(!P.length)P=sumPool('R').filter(F);if(!P.length)P=sumPool('R');return pick(P)}
const SUMC={R:['#6ab8ff','#d8f0ff'],E:['#b67cff','#f0dcff'],L:['#ffc23a','#fff4c0']};
function tixUse(){if(SUM.on)return;if(!(S.tix>0))return toast('노예소환권이 없어요');if(D||SCREEN!=='village')return toast('마을에서 쓸 수 있어요');
 const k=sumRoll(),q=UNIQ[k];S.tix--;const m=mk(q.base,1);Object.assign(m,{name:q.name,job:q.job,uq:k,qk:(UQQK[k]||[]).slice(),gr:q.gr});m.hp=stats(m).hp;S.roster.push(m);
 (S.tixLog=S.tixLog||[]).push([S.day||0,k]);if(S.tixLog.length>50)S.tixLog.shift();save();
 const had=S.roster.some(x=>x!==m&&x.uq===k);try{dupFold();save()}catch(e){}
 const bg=$('#bgov');if(bg)bg.remove();if(typeof sum1Fx==='function')sum1Fx({k,g:q.gr||'L',m,nw:!had});else sumFx(q.gr||'L',{id:m.id,uq:k})}
/* 소환 연출 1.8초: 어두운 화면 → 소환권이 떠올라 빛남 → 등급 색 폭발 → 별 개수. 누르거나 Z로 건너뛰기. 끝나면 획득 연출(acqPoll). */
const SUM={on:false};
function sumFx(g,acq){SUM.on=true;const st=GSTAR[g]||3,[c1,c2]=SUMC[g]||SUMC.R,o=document.createElement('div');o.id='sumov';o.style.setProperty('--c1',c1);o.style.setProperty('--c2',c2);
 o.innerHTML=`<div class="sumrays"></div><img class="sumtk" src="assets/ui/ticket.png?v=1" alt=""><div class="sumburst"></div><div class="sumstars">${'<i>★</i>'.repeat(st)}</div><div class="sumhint">눌러서 건너뛰기</div>`;
 o.classList.add('g'+st);document.body.appendChild(o);try{SFX.play('lvup')}catch(e){}
 const t1=setTimeout(()=>{o.classList.add('pop');try{SFX.play(st>=5?'fanfare':st>=4?'drop4':'buy')}catch(e){}},900),end=()=>{if(!SUM.on)return;clearTimeout(t1);clearTimeout(t2);o.remove();SUM.on=false;document.removeEventListener('keydown',kd,true);if(acq){(S.acqQ=S.acqQ||[]).push(acq);save()}},t2=setTimeout(end,1900+(st>=5?500:0)),
 kd=e=>{if(['z','Z','ㅋ','Enter',' ','Escape'].includes(e.key)){e.preventDefault();e.stopPropagation();end()}};
 o.addEventListener('pointerdown',end);document.addEventListener('keydown',kd,true)}
ACT.tixUse=()=>tixUse();
{const _b=bgItems;bgItems=function(t){const L=_b(t);if(t==='use'&&S.tix>0){
 L.unshift({ic:`<img class="ii" src="assets/ui/ticket.png?v=1" alt="" style="object-fit:contain">`,n:'노예소환권',q:S.tix,l2:`보유 ${S.tix}장`,
  d:`전체 용병 중 한 명을 무작위로 소환해요.<br><b style="color:#ffd77a">${sumR().map(([g,p])=>'★'+GSTAR[g]+' '+(p*100).toFixed(1).replace(/\.0$/,'')+'%').join(' · ')}</b><br>같은 등급 안에서는 모두 같은 확률이고, 이미 있는 용병이면 초월석 +1이에요. 소환된 용병은 Lv.1로 와요. <button class="s10rate" data-bg="a" data-a="tixRates" data-v="">확률 자세히 보기</button>`,
  b1:{t:'1회 소환 (1장)',a:'tixUse',v:''},b2:{t:'10연속 소환 (10장)',a:'tix10',v:'',off:S.tix<10}})}return L}}
/* 확률 자세히: 등급별 확률과 영웅 한 명당 확률 */
function tixRates(){const o=document.createElement('div');o.id='mlov';
 const sec=([g,p])=>{const P=sumPool(g).sort((a,b)=>UNIQ[a].name.localeCompare(UNIQ[b].name,'ko')),each=P.length?p*100/P.length:0;return`<div class="sumsec"><h3 style="color:${SUMC[g][0]}">★${GSTAR[g]} · ${(p*100).toFixed(1).replace(/\.0$/,'')}% <small>(${P.length}명, 한 명당 ${each.toFixed(each<.1?3:2)}%)</small></h3><div class="mlitems">${P.map(k=>`<span class="mlchip merc">${UNIQ[k].face||UNIQ[k].img?`<img src="${UNIQ[k].face||UNIQ[k].img}" alt="">`:''}${esc(UNIQ[k].name)}</span>`).join('')}</div></div>`};
 o.innerHTML=`<div class="mlwin" role="dialog" aria-label="노예소환권 확률"><div class="mlhead"><h2>노예소환권 확률</h2><button class="mlx" aria-label="닫기">✕</button></div><div class="mlbody">${[...sumR()].reverse().map(sec).join('')}<p class="mlmsg" style="padding:10px 0 0;text-align:left;font-size:13px">이미 있는 용병이 나오면 초월석 +1이 돼요. 길드마스터 도야는 나오지 않아요.</p></div></div>`;
 document.body.appendChild(o);const cl=()=>o.remove();o.querySelector('.mlx').onclick=cl;o.addEventListener('pointerdown',e=>{if(e.target===o)cl()})}
ACT.tixRates=()=>tixRates();
/* ===== 10연속 소환 (노예소환권 10장) =====
 - 연출 그림 assets/ui/sum10.webp: 768px 칸 6×4(사용자 1024px 프레임 24장, tools/sum10cut.py, 2026-12-24) = 24프레임(마법진 → 소용돌이 → 왕관 → 카드 부채 → 카드 10장 두 줄). 12프레임/초.
 - 마지막 프레임의 카드 10장 자리(SUM10P, 칸 기준 비율)에 결과 카드를 겹쳐 한 장씩 뒤집음. ★4 이상은 뒤집기 전에 카드 뒷면이 빛남(.s10g: ★4 보라, ★5 금빛+회전 광선).
 - 확률은 1회와 같음(SUMR). 결과를 다 넣은 뒤 dupFold()로 중복을 초월석으로 바꾸고, 새로 얻은 ★4·★5만 획득 연출(S.acqQ). */
const SUM10P=[[44.1,92.25],[86.1,92.25],[128.1,92.25],[170.1,92.25],[212.1,92.25],[44.1,156],[86.1,156],[128.1,156],[170.1,156],[212.1,156]];
function tix10(){if(SUM.on)return;if(!((S.tix||0)>=10))return toast(`노예소환권이 10장 필요해요 (보유 ${S.tix||0}장)`);if(D||SCREEN!=='village')return toast('마을에서 쓸 수 있어요');
 const had=new Set(S.roster.filter(m=>m.uq).map(m=>m.uq)),res=[];S.tix-=10;
 for(let i=0;i<10;i++){const k=sumRoll(),q=UNIQ[k],m=mk(q.base,1);Object.assign(m,{name:q.name,job:q.job,uq:k,qk:(UQQK[k]||[]).slice(),gr:q.gr});m.hp=stats(m).hp;
  const nw=!had.has(k);had.add(k);S.roster.push(m);res.push({k,g:q.gr||'L',m,nw});(S.tixLog=S.tixLog||[]).push([S.day||0,k])}
 if(S.tixLog.length>50)S.tixLog.splice(0,S.tixLog.length-50);dupFold();save();const bg=$('#bgov');if(bg)bg.remove();sum10Fx(res)}
function sum10Fx(res,opt={}){SUM.on=true;const P10=opt.pos||SUM10P,CSZ=opt.cw?`;width:${opt.cw}%;height:${opt.ch}%`:'';const o=document.createElement('div');o.id='s10ov';const best=Math.max(...res.map(r=>GSTAR[r.g]||3));
 o.innerHTML=`<div class="s10stage"><div class="s10fx"></div>${res.map((r,i)=>{const u=UNIQ[r.k],st=GSTAR[r.g]||3,[c1,c2]=SUMC[r.g]||SUMC.R;return`<div class="s10card g${st}" style="left:${P10[i][0]/2.56}%;top:${P10[i][1]/2.56}%;--c1:${c1};--c2:${c2}${CSZ}">${st>=4?'<div class="s10g"><b></b><i></i><i></i><i></i></div>':''}<div class="s10in">${opt.back?`<div class="s10b" style="background-image:url(${opt.back})"></div>`:''}<div class="s10f">${u.face||u.img?`<img src="${u.face||u.img}" alt="">`:''}<i>${'★'.repeat(st)}</i></div></div></div>`}).join('')}</div>
  <div class="s10res"></div><div class="s10btns"><button class="mlbtn sub" data-s10="skip">모두 뒤집기</button><button class="mlbtn" data-s10="ok" hidden>확인</button></div>`;
 document.body.appendChild(o);try{SFX.play('lvup')}catch(e){}
 const fx=o.querySelector('.s10fx'),cards=[...o.querySelectorAll('.s10card')];if(opt.sheet)fx.style.backgroundImage=`url(${opt.sheet})`;let f=0,flipT=[],done=false;
 const setF=n=>{fx.style.backgroundPosition=`${(n%6)/5*100}% ${Math.floor(n/6)/3*100}%`};setF(0);
 /* 진짜 뒤집기(2026-12-24 사용자: 뒤집힐 때 어색): 마지막 프레임에서 그림 속 카드를 지운 그림(opt.end)으로 바꾸고, 같은 자리에 카드 뒷면(opt.back)을 올려 앞뒤로 돌림 */
 const endF=()=>{setF(23);if(opt.end&&opt.back){fx.style.backgroundImage=`url(${opt.end})`;fx.style.backgroundSize='100% 100%';fx.style.backgroundPosition='0 0';o.classList.add('own')}};
 const anim=setInterval(()=>{f++;if(f>=24){clearInterval(anim);endF();startFlip();return}setF(f);if(f===12)try{SFX.play('boom')}catch(e){}},1000/(opt.fps||12));
 const flip=i=>{if(cards[i].classList.contains('on'))return;cards[i].classList.add('on');const st=GSTAR[res[i].g]||3;
  setTimeout(()=>{try{SFX.play(st>=5?'fanfare':st>=4?'drop4':'buy')}catch(e){}if(st>=5)o.classList.add('flash5'),setTimeout(()=>o.classList.remove('flash5'),450)},st>=4?520:380)};
 const finish=()=>{if(done)return;done=true;flipT.forEach(clearTimeout);cards.forEach((c,i)=>flip(i));
  const r=o.querySelector('.s10res');r.innerHTML=[...res].sort((a,b)=>(GSTAR[b.g]||3)-(GSTAR[a.g]||3)).map(x=>`<span class="mlchip merc s${GSTAR[x.g]||3}">${UNIQ[x.k].face||UNIQ[x.k].img?`<img src="${UNIQ[x.k].face||UNIQ[x.k].img}" alt="">`:''}★${GSTAR[x.g]||3} ${esc(UNIQ[x.k].name)} <b>${x.nw?'NEW':'초월석 +1'}</b></span>`).join('');
  o.querySelector('[data-s10=skip]').hidden=true;o.querySelector('[data-s10=ok]').hidden=false};
 function startFlip(){cards.forEach(c=>c.classList.add('pre'));if(best>=5)try{SFX.play('lvup')}catch(e){}
 let t=900;cards.forEach((c,i)=>{const hi=(GSTAR[res[i].g]||3)>=4;t+=hi?500:0;flipT.push(setTimeout(()=>flip(i),t));t+=hi?1100:560});flipT.push(setTimeout(finish,t+700))}
 const close=()=>{clearInterval(anim);flipT.forEach(clearTimeout);o.remove();SUM.on=false;document.removeEventListener('keydown',kd,true);
  for(const r of res)if(r.nw&&(GSTAR[r.g]||3)>=4&&S.roster.includes(r.m))(S.acqQ=S.acqQ||[]).push({id:r.m.id,uq:r.k});save();try{render()}catch(e){}};
 const skip=()=>{if(f<24){clearInterval(anim);f=24;endF();}finish()};
 const kd=e=>{if(['z','Z','ㅋ','Enter',' ','Escape'].includes(e.key)){e.preventDefault();e.stopPropagation();done?close():skip()}};
 o.addEventListener('click',e=>{const b=e.target.closest('[data-s10]');if(b)return b.dataset.s10==='ok'?close():skip();const c=e.target.closest('.s10card');if(c&&f>=24){flip(cards.indexOf(c));if(cards.every(x=>x.classList.contains('on')))finish()}});
 document.addEventListener('keydown',kd,true)}
ACT.tix10=()=>tix10();
/* 1회 소환 연출(2026-12-24 사용자 「1회차도 카드 한 장 나오고 누가 나왔는지 보여줘」): 10연속 시트의 마법진 프레임(1~12) → 가운데 카드 한 장 → 뒤집기(10연속과 같은 빛·회전) → 이름·별·NEW/초월석 → 확인.
   새로 얻은 ★4·★5만 끝나고 획득 연출(10연속과 같은 규칙). 중복은 dupFold()로 초월석. */
function sum1Fx(r){const O=typeof AL10O!=='undefined'?AL10O:{};SUM.on=true;const u=UNIQ[r.k],st=GSTAR[r.g]||3,[c1,c2]=SUMC[r.g]||SUMC.R,o=document.createElement('div');o.id='s10ov';o.className='one'+(O.back?' own':'');
 o.style.setProperty('--c1',c1);o.style.setProperty('--c2',c2);
 o.innerHTML=`<div class="s10stage"><div class="s10fx"></div><div class="s10card g${st}" style="left:50%;top:47%;width:27%;height:40.5%;--c1:${c1};--c2:${c2}">${st>=4?'<div class="s10g"><b></b><i></i><i></i><i></i></div>':''}<div class="s10in">${O.back?`<div class="s10b" style="background-image:url(${O.back})"></div>`:''}<div class="s10f">${u.face||u.img?`<img src="${u.face||u.img}" alt="">`:''}<i>${'★'.repeat(st)}</i></div></div></div></div>
  <div class="s1name"><b>${esc(u.name)}</b><span>${'★'.repeat(st)}<em>${r.nw?'NEW':'초월석 +1'}</em></span></div><div class="s10btns"><button class="mlbtn sub" data-s1="skip">넘기기</button><button class="mlbtn" data-s1="ok" hidden>확인</button></div>`;
 document.body.appendChild(o);try{SFX.play('lvup')}catch(e){}
 const fx=o.querySelector('.s10fx'),card=o.querySelector('.s10card'),nm=o.querySelector('.s1name');if(O.sheet)fx.style.backgroundImage=`url(${O.sheet})`;let f=0,T=[],stage=0;
 const setF=n=>{fx.style.backgroundPosition=`${(n%6)/5*100}% ${Math.floor(n/6)/3*100}%`};setF(0);
 const cardIn=()=>{if(stage>=1)return;stage=1;clearInterval(anim);setF(11);o.classList.add('cardin');if(st>=4)card.classList.add('pre');T.push(setTimeout(flip,st>=4?1500:900))};
 const flip=()=>{if(stage>=2)return;cardIn();stage=2;card.classList.add('on');T.push(setTimeout(()=>{try{SFX.play(st>=5?'fanfare':st>=4?'drop4':'buy')}catch(e){}if(st>=5)o.classList.add('flash5'),setTimeout(()=>o.classList.remove('flash5'),450)},st>=4?560:400));T.push(setTimeout(done,st>=4?1400:1000))};
 const done=()=>{if(stage>=3)return;stage=3;nm.classList.add('on');o.querySelector('[data-s1=skip]').hidden=true;o.querySelector('[data-s1=ok]').hidden=false};
 const anim=setInterval(()=>{f++;if(f>=12)return cardIn();setF(f);if(f===8)try{SFX.play('boom')}catch(e){}},1000/12);
 const next=()=>{if(stage<1)cardIn();else if(stage<2)flip();else if(stage<3){T.forEach(clearTimeout);card.classList.add('on');done()}else close()};
 const close=()=>{clearInterval(anim);T.forEach(clearTimeout);o.remove();SUM.on=false;document.removeEventListener('keydown',kd,true);
  if(r.nw&&st>=4&&S.roster.includes(r.m))(S.acqQ=S.acqQ||[]).push({id:r.m.id,uq:r.k});save();try{render()}catch(e){}};
 const kd=e=>{if(['z','Z','ㅋ','Enter',' ','Escape'].includes(e.key)){e.preventDefault();e.stopPropagation();next()}};
 o.addEventListener('click',e=>{const b=e.target.closest('[data-s1]');if(b)return b.dataset.s1==='ok'?close():next();next()});
 document.addEventListener('keydown',kd,true)}
