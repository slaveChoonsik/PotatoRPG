/* ===== 노예소환권 =====
 - 보유 수 S.tix. 얻는 곳: 우편함(운영자, MAILK.ticket / 서버 010_mail_ticket.sql). 쓰는 곳: 가방 → 소비 → 「소환하기」.
 - 확률 SUMR: ★3 93% · ★4 6% · ★5 1%. 같은 등급 안에서는 영웅마다 똑같은 확률. 도야(길드마스터, 이야기로만 얻음)는 제외 SUMX.
 - 결과는 던전 드랍과 같이 mk → (소환 연출이 끝난 뒤) S.acqQ → acqPoll 의 획득 연출. 이미 있으면 기존 중복 규칙(초월석 +1).
 - 소환된 용병은 항상 Lv.1(사용자 지정). 등급은 UNIQ 기본 등급(gr, 없으면 ★5). 새 영웅을 UNIQ 에 넣으면 자동으로 대상에 들어감. */
const SUMR=[['R',.93],['E',.06],['L',.01]],SUMX=['doya'];
function sumPool(g){return Object.keys(UNIQ).filter(k=>!SUMX.includes(k)&&(UNIQ[k].gr||'L')===g&&UNIQ[k].base)}
function sumRoll(){let r=Math.random(),g='R';for(const [k,p] of SUMR){if(r<p){g=k;break}r-=p}let P=sumPool(g);if(!P.length)P=sumPool('R');return pick(P)}
const SUMC={R:['#6ab8ff','#d8f0ff'],E:['#b67cff','#f0dcff'],L:['#ffc23a','#fff4c0']};
function tixUse(){if(SUM.on)return;if(!(S.tix>0))return toast('노예소환권이 없어요');if(D||SCREEN!=='village')return toast('마을에서 쓸 수 있어요');
 const k=sumRoll(),q=UNIQ[k];S.tix--;const m=mk(q.base,1);Object.assign(m,{name:q.name,job:q.job,uq:k,qk:(UQQK[k]||[]).slice(),gr:q.gr});m.hp=stats(m).hp;S.roster.push(m);
 (S.tixLog=S.tixLog||[]).push([S.day||0,k]);if(S.tixLog.length>50)S.tixLog.shift();save();
 const bg=$('#bgov');if(bg)bg.remove();sumFx(q.gr||'L',{id:m.id,uq:k})}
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
  d:`전체 용병 중 한 명을 무작위로 소환해요.<br><b style="color:#ffd77a">★3 93% · ★4 6% · ★5 1%</b><br>같은 등급 안에서는 모두 같은 확률이고, 이미 있는 용병이면 초월석 +1이에요. 소환된 용병은 Lv.1로 와요.`,
  b1:{t:'소환하기',a:'tixUse',v:''},b2:{t:'확률 자세히 보기',a:'tixRates',v:''}})}return L}}
/* 확률 자세히: 등급별 확률과 영웅 한 명당 확률 */
function tixRates(){const o=document.createElement('div');o.id='mlov';
 const sec=([g,p])=>{const P=sumPool(g).sort((a,b)=>UNIQ[a].name.localeCompare(UNIQ[b].name,'ko')),each=P.length?p*100/P.length:0;return`<div class="sumsec"><h3 style="color:${SUMC[g][0]}">★${GSTAR[g]} · ${(p*100).toFixed(0)}% <small>(${P.length}명, 한 명당 ${each.toFixed(each<.1?3:2)}%)</small></h3><div class="mlitems">${P.map(k=>`<span class="mlchip merc">${UNIQ[k].face||UNIQ[k].img?`<img src="${UNIQ[k].face||UNIQ[k].img}" alt="">`:''}${esc(UNIQ[k].name)}</span>`).join('')}</div></div>`};
 o.innerHTML=`<div class="mlwin" role="dialog" aria-label="노예소환권 확률"><div class="mlhead"><h2>노예소환권 확률</h2><button class="mlx" aria-label="닫기">✕</button></div><div class="mlbody">${[...SUMR].reverse().map(sec).join('')}<p class="mlmsg" style="padding:10px 0 0;text-align:left;font-size:13px">이미 있는 용병이 나오면 초월석 +1이 돼요. 길드마스터 도야는 나오지 않아요.</p></div></div>`;
 document.body.appendChild(o);const cl=()=>o.remove();o.querySelector('.mlx').onclick=cl;o.addEventListener('pointerdown',e=>{if(e.target===o)cl()})}
ACT.tixRates=()=>tixRates();
