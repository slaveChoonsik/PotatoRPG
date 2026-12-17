/* ===================== SUB QUEST #11 「롤렉스차고있지만 컵라면은 먹고싶어」 (모험가길드 1층) =====================
   - 개방: 모든 던전 완주 횟수 합계 5회 이상(예전 기록 포함). 그 뒤 길드 건물에 새로 들어오면 자동 시작
   - S.sq.SQ_011 = {st, choice:'give'|'no', paid, given, itemId, done}. 고르는 순간 골드·장비·선택을 한 번에 저장하고, 그 뒤엔 다시 고를 수 없음
   - 도중에 꺼지면: 고르기 전이면 다음에 길드에 들어올 때 이어지고, 고른 뒤면 고른 쪽의 남은 장면부터 */
const sq11=()=>sqQ('SQ_011'),SQ11COST=1000,RXA='assets/sq/rolex/';SQIDS.push('SQ_011');
/* 던전 완주 횟수: S.martClear, S.castleClear … 처럼 '이름+Clear' 숫자를 전부 더한다 (새 던전도 자동 포함) */
const dunClears=()=>Object.keys(S).reduce((a,k)=>a+(/Clear$/.test(k)&&typeof S[k]==='number'?S[k]:0),0);
{const r=(a,n)=>Array.from({length:n},(_,i)=>a+i);EPA.rolex={im:RXA+'man.png?v=1',cw:230,ch:190,ref:150,foot:10,runR:1,F:{idle:r(0,5),front:[5],stand:[7],back:[6],fw:r(9,8),run:r(17,8),bw:r(25,8),greet:[33],hand:[34],hand2:[35],say:[36],show:[37],coin:[38],bag:[39],pocket:[40,41],heel:[42],give:[43],sigh:[44],noodle:[45],sway:[46,47],fall:[48,49,50],down:[50]}}}
const RX=(t,i=0)=>({n:'정장 대머리',f:RXA+'f'+i+'.png?v=1',t}),sq11St=st=>sqSet('SQ_011',{st});
const rxP=(an,o={})=>cutAnim('rx',an,Object.assign({ms:230,flip:0},o));
const SQ11ME=[.545,.745],SQ11RX=[.45,.745];
/* 손목의 롤렉스 반짝 (동작마다 손목 위치가 다름) */
function rxShine(dx=.014,up=.52){const a=CUT.acts.rx;if(!a)return;mfx('spark',a.x+dx,a.y,{up,w:.9,ay:.5,ms:90});try{SFX.play('harp')}catch(e){}}
function rxHead(){const a=CUT.acts.rx;if(!a)return;mfx('flash',a.x,a.y,{up:.97,w:.9,ay:.5,ms:80});try{SFX.play('buff')}catch(e){}}
async function rxZoom(big){try{SFX.play('harp')}catch(e){}await sqZoom(RXA+(big?'big':'watch')+'.png?v=1',big?'rolexb':'rolex');const d=$('#sqzoom');if(d)d.insertAdjacentHTML('beforeend','<i class="rxs"></i>');for(let i=0;i<2;i++){try{SFX.play('harp')}catch(e){}await wait(window.EP0AUTO?500:900)}await sqZoomHide()}
/* 무대: 이어하기용으로 두 사람을 자리에 세운다 */
async function sq11Set(){e4Cut();T2.goal=null;if(T2.pan!=='ghq1'){await cutGo('ghq1',SQ11ME[0],SQ11ME[1],3)}T2.x=SQ11ME[0];T2.y=SQ11ME[1];cutFace('me',3);T2.camX=.5;T2.camY=.85;cutAct('rx','rolex',SQ11RX[0],SQ11RX[1],'idle',{free:1,ms:230});await imgReady(EPA.rolex.im,3000)}

/* ---------- SCENE 01 : 배고픈 대머리 ---------- */
async function sq11a(){sq11St('STARTED');e4Cut();T2.goal=null;await imgReady(EPA.rolex.im,3000);const ex=T2P.ghq1.exit;await cutWalk('me',.5,.74,{spd:.17});cutFace('me',0);
 sq11St('BALD_ARRIVAL');try{SFX.play('door')}catch(e){}cutAct('rx','rolex',ex[0],.965,'bw',{free:1,ms:95});cutCam(.5,.85,900);const st=setInterval(()=>{try{SFX.play('step')}catch(e){}},330);await cutWalk('rx',.5,.845,{spd:.085,direct:true});clearInterval(st);rxP('back');await wait(350);
 await epSay(RX('님아.',1));cutFace('me',2);cutEmo('me','e:q',1300);await epSay(ME('네?'));
 await Promise.all([cutWalk('me',SQ11ME[0],SQ11ME[1],{spd:.14}),(async()=>{await wait(200);await cutWalk('rx',SQ11RX[0],SQ11RX[1],{spd:.11,direct:true})})()]);cutFace('me',3);rxP('idle');rxHead();await wait(500);
 sq11St('DONATION_REQUEST');rxP('greet');await epSay(RX('님아 저 배고픔. 후원하셈.'),ME('…후원이요?'));rxP('hand');await epSay(RX('천골드만 주셈.'));rxP('show');rxShine(.02,.5);await wait(700);await rxZoom(0);
 rxP('hand2');await epSay(IN('저 시계가 내 전 재산보다 비싸 보이는데.'));await sqCard('SUB QUEST #11','롤렉스차고있지만 컵라면은 먹고싶어','서브퀘스트 발생!');await sq11b()}
/* ---------- SCENE 02 : 컵라면이 먹고 싶음. ---------- */
async function sq11b(){sq11St('CUP_NOODLE_DIALOGUE');rxP('hand2');await wait(1300);rxP('noodle');try{SFX.play('pop')}catch(e){}await epSay(RX('저 컵라면 먹고싶음. 주셈.'));cutEmo('me','gloom',1500);await epSay(ME('…….'));await rxZoom(1);
 await epSay(IN('컵라면 하나 사 먹을 돈이 없다고?'));rxP('hand2');{const a=CUT.acts.rx,x0=a.x;await cutTween(450,e=>{a.x=x0+.016*e})}for(let i=0;i<2;i++){rxHead();await wait(420);rxShine(.03,.44);await wait(480)}
 await epSay(IN('시계를 팔면 컵라면 공장도 살 수 있을 것 같은데.'));await sq11c()}
/* ---------- SCENE 03 : 선택 ---------- */
function sq11Ask(){return new Promise(res=>{const d=cutOv('sq11c'),t0=performance.now(),poor=(S.gold|0)<SQ11COST;try{SFX.play('open')}catch(e){}
 d.innerHTML=`<div class="bx" role="dialog" aria-label="후원 선택"><p>정장 대머리에게 후원하시겠습니까?</p><button data-c="give" ${poor?'disabled':''}><b>1</b><span>1,000골드 주기</span><small>${poor?'골드 부족':'보유 '+numF(S.gold)+'골드'}</small></button><button data-c="no"><b>2</b><span>안 주기</span></button></div>`;
 const go=v=>{if(d._gone||performance.now()-t0<350)return;if(v==='give'&&(S.gold|0)<SQ11COST)return;d._gone=1;removeEventListener('keydown',kd,true);try{SFX.play('event')}catch(e){}sq11Pick(v);d.classList.add('out');setTimeout(()=>{d.remove();res(v)},220)};
 const kd=e=>{if(e.key==='1'||e.key==='2'){go(e.key==='1'?'give':'no')}if(!['Tab','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation()}};addEventListener('keydown',kd,true);
 d.onclick=e=>{const b=e.target.closest('[data-c]');if(b&&!b.disabled)go(b.dataset.c)};if(window.SQ11AUTO)setTimeout(()=>go(window.SQ11AUTO),700)})}
/* 선택 확정: 골드 차감 + 장비 지급 + 선택 기록을 한 번에 (최초 1회) */
function sq11Pick(v){const Q=sq11();if(!Q||Q.choice)return;if(v==='give'){if((S.gold|0)<SQ11COST)return;const it=sq11Heels();S.gold-=SQ11COST;S.items.push(it);Object.assign(Q,{choice:'give',paid:SQ11COST,given:1,itemId:it.id,st:'DONATION_ACCEPTED'})}else Object.assign(Q,{choice:'no',paid:0,given:0,st:'DONATION_REFUSED'});save()}
/* ★4(영웅) 신발. 전용 능력치가 정해지기 전이라 같은 등급 신발의 기본 능력치만 쓰고 추가 옵션은 없음 */
function sq11Heels(){const rc=RECIPE.find(r=>r.id==='boots'),lv=Math.max(1,Math.min(10,Math.ceil(Math.max(1,...S.roster.map(m=>m.lv))/4))),k=RAR[3].m;return{id:++S.uid,rc:'boots',slot:'b',cls:rc.cls.slice(),lv,rar:3,req:reqLv(lv),name:'핑크하이힐',spd:Math.round((1+lv*.5)*k),def:Math.round(lv*k),aset:0,opt:[],pic:RXA+'heels.png?v=1',sq11:1}}
async function sq11c(){sq11St('CHOICE_PENDING');rxP('hand2');rxShine(.03,.44);await wait(500);const v=await sq11Ask();await sqCommit(sv=>sv.sq&&sv.sq.SQ_011&&sv.sq.SQ_011.choice);try{render()}catch(e){}await (v==='give'?sq11d():sq11e())}
/* ---------- SCENE 04-A : 1,000골드 주기 ---------- */
async function sq11d(){const Q=sq11();if(Q.st!=='HEELS_ACQUIRED'){cutFace('me',3);rxP('coin');try{SFX.play('coin')}catch(e){}await sqPop('-1,000 G','정장 대머리에게 후원했습니다.','#ffd84a');rxP('bag');try{SFX.play('coin')}catch(e){}await wait(800);rxP('idle');await epSay(RX('감사감사.'));
  rxP('pocket',{ms:330});for(let i=0;i<4;i++){try{SFX.play('nd')}catch(e){}await wait(330)}rxP('heel');try{SFX.play('pop')}catch(e){}await wait(900);await epSay(RX('며칠전에 주운거임.',1));rxP('give');{const a=CUT.acts.rx,x0=a.x;await cutTween(500,e=>{a.x=x0+(SQ11RX[0]+.022-x0)*e})}cutEmo('me','e:q',1500);await epSay(ME('……?'));
  await cutFade(.85,500);sq11St('HEELS_ACQUIRED');const it=S.items.find(x=>x.id===Q.itemId);
  await sqItemAcq({top:'SPECIAL ITEM ACQUIRED',title:'특별 장비 획득!',html:`<img src="${RXA}heels.png?v=1" alt=""><span class="hls4">${[0,1,2,3].map(i=>`<img src="assets/tr/st4.png?v=1" alt="★" style="animation-delay:${.6+i*.22}s!important">`).join('')}</span>`,name:'핑크하이힐 × 1',desc:'“며칠 전에 주운 물건이라고 한다.”'+(it?` 신발 · ${itStat(it).replace(/<[^>]+>/g,'').trim()}`:''),saved:1});rxP('idle');await cutFade(0,400)}
 await epSay(IN('이걸 팔아서 컵라면을 사 먹으면 되는 거 아닌가….'));await sq11Fin()}
/* ---------- SCENE 04-B : 안 주기 ---------- */
async function sq11e(){const Q=sq11(),a=CUT.acts.rx;if(Q.st!=='BALD_COLLAPSED'){rxP('hand');await wait(700);rxP('sigh');try{SFX.play('ep0sigh')}catch(e){}await wait(900);await epSay(RX('아.. 배고픔..',3));rxP('sway',{ms:280});{const x0=a.x;await cutTween(1500,e=>{a.x=x0+Math.sin(e*Math.PI*4)*.007})}
  sqBgm('');await cutAnim('rx','fall',{once:true,ms:300});try{SFX.play('die');SFX.play('heavy')}catch(e){}cutShake(350);for(let i=0;i<5;i++)mfx('fade',a.x+(i-2)*.02,a.y+.01,{w:.8,ay:.9,ms:70,t0:performance.now()+i*40});sq11St('BALD_COLLAPSED')}
 else sqBgm('');rxP('down');mfZoom(a.x+.035,a.y-.06,2,1100);await wait(1400);for(let i=0;i<3;i++){rxShine(.017,.16);await wait(800)}await epSay(ME('…….'));rxShine(.017,.16);await wait(1300);await sq11Fin()}
async function sq11Fin(){await cutFade(1,900);const Q=sq11();Object.assign(Q,{st:'COMPLETED',done:1,doneDay:S.day,obj:null,arw:null});await sqCommit(sv=>sv.sq&&sv.sq.SQ_011&&sv.sq.SQ_011.done);epClear();CUT.mfx=[];mfZoom(.5,.5,1,0);T2.camX=T2.camY=null;sqBgm(undefined);cutEnd();try{render()}catch(e){}
 await sqDone('11','롤렉스차고있지만 컵라면은 먹고싶어',Q.choice==='give'?`<span>획득 보상</span><p><img src="${RXA}heels.png?v=1" alt="">핑크하이힐 ×1</p>`:'<span>획득 보상 없음</span>');toast('자동 저장 완료 ✔');try{epHudUpd()}catch(e){}await cutFade(0,600)}

/* ---------- 개방 · 발동 · 이어하기 ---------- */
let SQ11PAN=null,SQ11IN=0;const inGH=p=>!!p&&p.startsWith('ghq');
function sq11Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const pan=SCREEN==='village'?T2.pan:null;if(!pan){SQ11IN=0}else if(pan!==SQ11PAN){if(!inGH(pan))SQ11IN=0;else if(!inGH(SQ11PAN))SQ11IN=1}SQ11PAN=pan;
 S.sq=S.sq||{};let Q=S.sq.SQ_011;if(!Q){if(dunClears()<5)return;Q=S.sq.SQ_011={st:'AVAILABLE',openDay:S.day};save();SQ11IN=0}
 if(Q.st==='COMPLETED'||!pan||!sqFree()||!sqVil())return;
 if(Q.choice)return sqRun(async()=>{await sq11Set();await (Q.choice==='give'?sq11d():sq11e())});
 if(SQ11IN&&pan==='ghq1')return sqRun(async()=>{if(Q.st==='CHOICE_PENDING'){await sq11Set();await sq11c()}else await sq11a()})
 }catch(e){console.error('sq11Poll',e)}}
setInterval(sq11Poll,300);
