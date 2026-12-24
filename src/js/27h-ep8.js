/* ===================== 메인 EP.08 「마스터의 비밀」 (2026-12-24 사용자 기획서) =====================
   - 시작 조건: EP.07 완료(S.ep7.done) + 완료한 날(S.ep7.doneDay)로부터 3게임일 + 지금 파티장 LV.70 이상 → 마스터실 도야에게 말 걸기
     · 3일 전: "아직 할 일이 좀 남았어. 나중에 와." / 3일 지났지만 LV 부족: "앞으로 좀 위험한 곳에 갈 거야." "좀 더 강해지고 와."
     · ※ 2026-12-24 기준 EP.07은 아직 게임에 없음 → EP.07이 S.ep7 = {done, doneDay}를 남기면 그대로 이어짐. 테스트 메뉴로 바로 시작 가능.
   - S.ep8 = {st, d0, unlock, unlockDay, s2, s3, s4, s5, kill, got, told, done, doneDay, reveal, obj, arw}
     st: 01 면담 · 03 중앙대 해금(아직 입장 전) · RUN 탐사 중 · GOT 자료 회수(도야에게 전달하러) · COMPLETE
   - 중앙대 = 27d-cau.js 던전(20층). EP.08 SCENE 01에서 해금(cauUnlock). 스토리 런(D.ep8)에서만 장면:
     1층 도착(SCENE 02) · 13층 역사 전시실(SCENE 03 졸업 사진) · 16층 기록 보관실(SCENE 04 연구 기록) · 20층 도착(SCENE 05) · 보스 처치(SCENE 06)
   - 퀘스트 아이템 QITEM.dyres 〈도야의 연구 자료〉 · QITEM.oldpic 〈오래된 사진〉 (S.qitems, 판매·폐기 불가). 도야에게 전달하면 둘 다 0
   - 보스는 중앙대 보스(cau_boss, 지금은 임시) 그대로. 보상은 원래 중앙대 완주 보상(cauClear)만, 따로 주는 재화·승급 없음
   - 그림(2026-12-24 사용자 시트, tools/ep8cut.py): 도야 장면 도트 doya8.webp(앉아서 자료·사진 보기·서서 손짓·표정 36칸, EPA.dy8) ·
     리선족 3명 탈모 4단계 ris.webp · 젊은 리선족 4명 young.webp · 저주 비틀기 마법진 fx_circle8.webp(8칸) ·
     아이템 it_frame(졸업 사진 액자) it_book(연구서) it_plan(설계도) it_note(연구 노트) it_photo(사진) it_bundle(자료 묶음 = 도야의 연구 자료) it_photo_old(낡은 사진 = 오래된 사진)
   - 장면 위 그림 창 #e8ov(e8Ov): 아이템 확대(img) · 회상 young(사진 속 친구들, 세피아) · curse(탈모) · twist(도야가 마법진으로 저주를 비틂). 대사창 아래 z 8700
   - 대사 줄마다 도야 포즈: dlgShow 줄의 on 함수(03-village set()에 한 줄 추가) → DP(t,포즈) */
const E8='assets/ep8/',ep8=()=>S.ep8,E8LV=70;
Object.assign(QITEM,{dyres:{n:'도야의 연구 자료',d:'중앙대학교 최상층 연구실에서 찾은 도야의 오래된 연구 노트와 마법진 설계도.',img:E8+'it_bundle.webp?v=1'},
 oldpic:{n:'오래된 사진',d:'지금과 똑같은 모습의 도야와 머리카락이 풍성한 사람들이 함께 찍힌 오래된 사진.',img:E8+'it_photo_old.webp?v=1'}});
MAINEPS.push('ep8');
const NAR=t=>({n:'',k:'nar',t});
const BOYR=t=>({n:'소년 (회상)',t});
function ep8Obj(t,arw){const E=ep8();if(!E)return;E.obj=t||null;E.arw=arw||null;if(!epCur())CUT.arrow=arw||null;save();try{epHudUpd()}catch(e){}}
const ep7Day=()=>S.ep7&&S.ep7.done&&S.ep7.doneDay!=null?S.ep7.doneDay:null;
const ep8Left=()=>{const d=ep7Day();return d==null?null:Math.max(0,3-(S.day-d))};
const ep8Ready=()=>!!(S.ep7&&S.ep7.done&&!S.ep8&&ep8Left()===0&&ep5Lead()&&ep5Lead().lv>=E8LV);
function ep8Mark(){const E=ep8();return ep8Ready()||!!(E&&!E.done&&(!E.unlock||E.got))}
function ep8IdleT(){const E=ep8();if(E)return E.done?'':(E.obj||'');if(!(S.ep7&&S.ep7.done))return'';const n=ep8Left();
 return n>0?`다음 면담까지 ${n}일 남음 · 길드마스터 도야`:ep5Lead()&&ep5Lead().lv>=E8LV?'길드 3층 마스터실에서 도야에게 말 걸기':`파티장 LV.${E8LV} 이상으로 키운 뒤 마스터실 도야 찾아가기`}
{const _i=ep6Idle;ep6Idle=function(){const r=_i.apply(this,arguments);if(!(S.ep6&&S.ep6.done))return r;const E=ep8();if(E&&E.done)return EPNEXT;return ep8IdleT()||r}}
{const _m=ep6Mark;ep6Mark=function(){return _m.apply(this,arguments)||ep8Mark()}}
/* 퀘스트 창 */
{const i=QLOG.findIndex(q=>q.id==='ep6');QLOG.splice(i<0?QLOG.length:i+1,0,{id:'ep8',no:'08',t:'마스터의 비밀',ic:'assets/g/doya_face.png?v=3',im:E8+'it_photo.webp?v=1',fit:1,
 d:'도야의 심부름으로 그의 모교 중앙대학교 최상층에서 오래된 연구 자료를 찾아왔다. 학교 곳곳에 지금과 똑같은 얼굴의 도야가 수십 년 전 기록으로 남아 있었다. 도야는 자신도 리선족이며, 저주를 비틀어낸 탓에 늙지 않게 되었고 신의 눈을 피해 숨어 지내 왔다고 털어놓았다.',
 r:()=>['중앙대학교 해금','도야의 정체']});
 QLH.ep8=[['ep7'],'며칠 기다리며 파티장을 더 강하게 키운 뒤 길드마스터를 찾아가 보세요']}

/* ---------- 그림 : 도야 장면 도트 · 그림 창 ---------- */
EPA.dy8={im:E8+'doya8.webp?v=1',cw:247,ch:317,ref:300,foot:4,runR:0,F:{read:[0,3],readT:[1,0],readZ:[2],sit:[4],offer:[5],hold:[6],sad:[7],photoT:[8,9],photo:[10,11],
 stand:[16],idle:[16],talk:[17,18],smile:[19],pS:[20],pT:[21,20],pSm:[22],pZ:[23],pHold:[24],pGive:[25],pDown:[26],sitZ:[27],
 shock:[28],grave:[29],serious:[30],raise:[31],stop:[32],angry:[33],wide:[34],sigh:[35]}};
const E8SH={ris:{im:E8+'ris.webp?v=1',cw:244,ch:334},young:{im:E8+'young.webp?v=1',cw:161,ch:248},fx:{im:E8+'fx_circle8.webp?v=1',cw:405,ch:421},dy:{im:E8+'doya8.webp?v=1',cw:247,ch:317}};
/* 도야 포즈: 마스터실 배우 dy5를 EP.08 도트로 바꿔서 씀 */
function dyPose(an){const a=CUT.acts.dy5;if(!a)return;if(a.k!=='dy8'){a.k='dy8';a.noShadow=1}const ms=/^(read|photo|photoT|talk|pT|readT)$/.test(an)?520:400;cutAnim('dy5',an,{ms})}
const DP=(t,an)=>DY(t,{on:()=>dyPose(an)}),ON=(L,fn)=>Object.assign(L,{on:fn});
/* 그림 창 (#e8ov): 대사창(8800) 아래, CG(8660) 위 */
const E8O={m:null,t0:0,src:null};
function e8Ov(m,src){let d=$('#e8ov');if(!m){if(d){d.classList.add('out');setTimeout(()=>{if(d.classList.contains('out'))d.remove()},420)}E8O.m=null;return}
 if(!d){d=document.createElement('div');d.id='e8ov';d.innerHTML='<canvas></canvas><img alt="">';document.body.appendChild(d);requestAnimationFrame(e8Draw)}
 d.classList.remove('out');d.className=m==='img'?'img':'memo';E8O.m=m;E8O.t0=performance.now();E8O.src=src||null;const im=d.querySelector('img');if(m==='img'){im.src=src;im.classList.remove('pop');void im.offsetWidth;im.classList.add('pop')}else im.removeAttribute('src');
 for(const k in E8SH)GIMG(E8SH[k].im)}
function e8Spr(x,k,fi,cx,by,H,o={}){const S0=E8SH[k],im=GIMG(S0.im);if(!im.complete||!im.naturalWidth)return;const s=H/S0.ch;x.save();if(o.a!=null)x.globalAlpha=o.a;if(o.flip){x.translate(cx,0);x.scale(-1,1);cx=0}
 x.drawImage(im,fi*S0.cw,0,S0.cw,S0.ch,cx-S0.cw*s/2,by-S0.ch*s,S0.cw*s,S0.ch*s);x.restore()}
function e8Draw(){const d=$('#e8ov');if(!d)return;requestAnimationFrame(e8Draw);const cv=d.querySelector('canvas'),W=innerWidth,H=innerHeight,dpr=Math.min(2,devicePixelRatio||1);
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
 const m=E8O.m,t=performance.now()-E8O.t0;if(!m||m==='img')return;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 const S=Math.min(W*.9,H*1.6),cx=W/2,by=H*.66,CH=Math.min(H*.42,S*.26);
 if(m==='young'){/* 사진 속 그때: 세피아 · 친구들과 웃는 도야 */
  const g=x.createRadialGradient(cx,H*.45,0,cx,H*.45,Math.max(W,H)*.7);g.addColorStop(0,'#f6e6c4');g.addColorStop(.55,'#c9a676');g.addColorStop(1,'#3a2414');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.filter='sepia(.55) saturate(.85)';const L=[[0,-2],[1,-1],['dy',0],[2,1],[3,2]],gap=CH*.62;
  for(const [k,j] of L){const px=cx+j*gap,bb=by+Math.abs(j)*CH*.03;if(k==='dy'){e8Spr(x,'dy',19,px,bb,CH*1.02);continue}const seq=[0,1,1,2,1,3],fi=k*4+seq[Math.floor((t/330+k*1.7))%seq.length];e8Spr(x,'young',fi,px,bb,CH*.98,{flip:j>0})}
  x.filter='none';x.fillStyle='rgba(60,30,10,.12)';for(let i=0;i<40;i++){x.fillRect((i*97%W),(i*53%H),1.5,H*.08)}}
 else{/* 저주 : 어두운 보라 */
  const g=x.createRadialGradient(cx,H*.5,0,cx,H*.5,Math.max(W,H)*.7);g.addColorStop(0,'#3a1a50');g.addColorStop(1,'#0c0412');x.fillStyle=g;x.fillRect(0,0,W,H);
  if(m==='curse'){for(let j=0;j<3;j++){const px=cx+(j-1)*CH*.95,st=Math.min(3,Math.floor(Math.max(0,t-400-j*180)/900));
    const fx=Math.min(3,Math.floor(t/320));if(t<3600){x.save();x.globalAlpha=.75*Math.min(1,t/400)*(st<3?1:.4);e8Spr(x,'fx',Math.max(1,fx),px,by+CH*.08,CH*1.15);x.restore()}
    e8Spr(x,'ris',j*4+st,px,by,CH)}}
  else if(m==='twist'){const fi=Math.min(7,Math.floor(t/230));e8Spr(x,'fx',fi,cx,by+CH*.22,CH*1.7);e8Spr(x,'dy',fi<3?16:fi<6?31:19,cx,by,CH*1.02);
   if(fi>=4){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.25+.15*Math.sin(t/120);const g2=x.createRadialGradient(cx,by-CH*.4,0,cx,by-CH*.4,CH);g2.addColorStop(0,'#ffe9a0');g2.addColorStop(1,'rgba(255,200,80,0)');x.fillStyle=g2;x.fillRect(0,0,W,H);x.restore()}}}
 /* 회상 표시 */
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,0,W,H*.06);x.fillRect(0,H*.94,W,H*.06);x.font=`700 ${Math.max(12,H*.024)}px sans-serif`;x.fillStyle=m==='young'?'#fff3dc':'#e8d0ff';x.textAlign='left';x.fillText('회상',W*.03,H*.04)}
{const st=document.createElement('style');st.textContent=`#e8ov{position:fixed;inset:0;z-index:8700;pointer-events:none;animation:e8in .5s both}#e8ov.out{opacity:0;transition:opacity .4s}@keyframes e8in{from{opacity:0}}
#e8ov canvas{position:absolute;inset:0;width:100%;height:100%}#e8ov img{display:none}#e8ov.img{background:radial-gradient(circle at 50% 42%,#2a1838cc 0,#0a0414e6 70%)}
#e8ov.img img{display:block;position:absolute;left:50%;top:34%;width:min(46vw,40vh);transform:translate(-50%,-50%);filter:drop-shadow(0 0 2.4vh #ffd98a66) drop-shadow(0 1.2vh 2vh #000a)}#e8ov.img img.pop{animation:e8pop .6s cubic-bezier(.2,1.3,.4,1) both}
@keyframes e8pop{from{transform:translate(-50%,-46%) scale(.7);opacity:0}}
#dlg.knar .dfr,#dlg.knar .df,#dlg.knar .dn{display:none}#dlg.knar{aspect-ratio:988/230;background:linear-gradient(180deg,#2a1838ee,#160a20f2);border:2px solid #c9a35a;border-radius:18px;box-shadow:0 6px 24px #000a}
#dlg.knar .dt{left:8%;right:8%;top:24%;bottom:14%;text-align:center;color:#f3e4ff;font-style:italic;font-weight:500}`;document.head.appendChild(st)}

/* ---------- 마스터실 : 조건 미충족 대사 ---------- */
async function ep8Wait(){await e5Set();const n=ep8Left();
 if(n>0)await epSay(DY('아직 할 일이 좀 남았어. 나중에 와.'));
 else await epSay(DY('앞으로 좀 위험한 곳에 갈 거야.'),DY('좀 더 강해지고 와.'));
 e5End()}
/* ---------- SCENE 01 : 모교 ---------- */
async function ep8Start(){if(!S.ep8){S.ep8={st:'01',d0:S.day};await sqCommit(sv=>sv.ep8)}return ep8Talk()}
async function ep8Talk(){const E=ep8();await e5Set();
 if(E.st==='01'){sqBgm('');await cutBanner('마스터의 비밀',false,'08');await wait(300);sqBgm('ep0calm');dyPose('read');await wait(900);
  await epSay(ON(NAR('도야는 책상 위에 여러 자료를 펼쳐놓고 무언가를 살펴보고 있다.'),()=>dyPose('read')),ON(NAR('주인공이 다가가자 도야가 고개를 든다.'),()=>dyPose('readT')));
  await epSay(DP('왔어?','stand'),DP('잘됐다. 심부름 하나만 하자.','talk'),M4('이번엔 또 뭘 먹고 싶으신데요?'),DP('먹을 거 아니야.','serious'),DP('중앙대학교 좀 다녀와.','talk'),M4('대학교요?'),
   DP('내가 다니던 학교야.','smile'),DP('거기에 예전에 쓰던 연구 자료가 좀 남아 있어.','talk'),DP('지금 다시 보면 쓸 만한 게 있을 것 같아서.','talk'),
   M4('마스터님도 대학교를 다니셨어요?'),DP('그럼. 나도 대학은 나왔지.','smile'),M4('몇 학번이신데요?'));
  sqBgm('');dyPose('sigh');await wait(900);await epSay(DP('……기억 안 나.','sigh'));sqBgm('ep0calm');
  await epSay(M4('그걸 어떻게 기억 못 해요?'),DP('졸업한 지 오래됐으니까 그렇지.','talk'),DP('아무튼 자료 좀 찾아와.','raise'),
   ON(NAR('도야가 오래된 연구실의 위치와 자료에 관해 간단히 설명해 준다.'),()=>dyPose('talk')),
   DP('최상층에 있을 거야.','talk'),DP('아마 아직 안 버렸을 텐데.','smile'),M4('설마 대학교도 던전이에요?'),DP('응.','smile'));
  cutEmo('me','gloom',1400);await wait(500);await epSay(I4('정상적인 건물이 있기는 한 건가.'));
  E.st='02';save()}
 if(E.st==='02'){sqBgm(undefined);dyPose('read');
  await epW('님앙!! 새로운 정규 임무 생김!!','마스터 모교 방문임!!','연구 자료 찾으러 ㄱㄱ!!');
  if(typeof cauUnlock==='function')cauUnlock();E.unlock=1;E.unlockDay=S.day;E.st='03';await sqCommit(sv=>sv.ep8&&sv.ep8.unlock);
  await sqDark(.92,500);await sqItemAcq({top:'신규 지역 발견',title:'중앙대학교',img:'assets/cau/icon.jpg?v=1',name:'“벚꽃이 흩날리는 밤의 캠퍼스.”',desc:'이동 수단 지하철 · 던전 규모 20층 · 최상층 오래된 연구실',saved:1});await sqDark(0,400);
  ep8Obj('지하철역에서 중앙대학교로 이동하기',EP2ARW);await sqCard('메인 퀘스트 EP.08','도야의 연구 자료 회수','도야가 다니던 중앙대학교 최상층 연구실에 예전 연구 자료가 남아 있다고 한다. 학교도 던전이다.')}
 sqBgm(undefined);e5End()}

/* ---------- 던전 : 스토리 런 ---------- */
const ep8Run=()=>{const E=ep8();return !!(E&&!E.done&&E.unlock&&!E.got)};
{const _s=startCau;startCau=function(){const d0=D,r=_s.apply(this,arguments);try{if(D&&D!==d0&&D.th==='cau'&&ep8Run()){D.ep8=1;const E=ep8();if(E.st==='03'){E.st='RUN'}ep8Obj('중앙대학교 최상층(20층) 연구실에서 연구 자료 찾기',EP2ARW)}}catch(e){console.error(e)}return r}}
const e8Lock=W=>{W.dlgLock=true},e8Free=W=>{e8Ov(null);if(D===W){W.dlgLock=false;try{hud()}catch(e){}}};
const IMG8=n=>E8+n+'.webp?v=1';
/* SCENE 02 : 대학 탐방 (1층) */
async function ep8s02(W){const E=ep8();e8Lock(W);await wait(1200);
 await epW('님앙!! 중앙대학교는 총 20층임!!');await epSay(M4('또 20층이야?'));await epW('님앙 운동부족임?','건강에도 좋음!!');await epSay(M4('너부터 걸어 다녀.'));await epW('저 다리없음.');
 cutEmo('me','gloom',1400);await wait(400);await epSay(I4('진짜 부숴버리고 싶다.'));E.s2=1;save();e8Free(W)}
/* SCENE 03 : 오래된 흔적 (13층 역사 전시실) */
async function ep8s03(W){const E=ep8();e8Lock(W);await wait(900);
 await epSay(NAR('전시실 벽에 오래된 졸업 사진과 학교 기록이 걸려 있다.'));try{SFX.play('harp')}catch(e){}e8Ov('img',IMG8('it_frame'));await wait(900);
 await epSay(I4('……마스터님?'),NAR('오래된 단체 사진 속에 지금의 도야와 매우 비슷한 외모를 가진 사람이 찍혀 있다.'),M4('워치야. 이 사진 언제 찍힌 거야?'));
 await epW('님앙!! 엄청 오래된 사진임!!','적어도 수십 년은 지난듯함!!');await epSay(M4('그럼 마스터님 어머니인가?'));await epW('닮긴 존나 닮았음.');
 e8Ov(null);E.s3=1;save();e8Free(W)}
/* SCENE 04 : 이상한 기록 (16층 기록 보관실) */
async function ep8s04(W){const E=ep8();e8Lock(W);await wait(900);
 await epSay(NAR('여러 시기에 작성된 마법 연구 자료와 연구자들의 기록이 보관되어 있다.'));e8Ov('img',IMG8('it_book'));await wait(700);
 await epSay(NAR('「도야」라는 이름이 적힌 기록이 눈에 띈다. 마력 감지 및 추적 회피, 마력의 구조와 변형, 외부 마법에 대한 저항, 저주의 구조적 변형.'),
  ON(NAR('서로 수십 년씩 떨어진 기록마다 같은 이름이 반복해서 나오고, 지금의 도야와 똑같은 모습의 연구자가 함께 남아 있다.'),()=>e8Ov('img',IMG8('it_plan'))));
 e8Ov(null);cutEmo('me','e:q',1200);await epSay(M4('이게 뭐지?'),M4('어머니가 아니라 마스터님 본인인가?'));await epW('님앙 동일인물일 가능성 높음!!','마스터님 나이 개많은듯함!!');
 await epSay(I4('그러고 보니 나이를 제대로 말해준 적이 없었다.'));sqBgm('');await wait(700);
 await epSay(BOYR('사실 저 말고도 저주를 비틀어낸 사람이 한 명 더 있었어요.'),BOYR('아주 강력한 마법사였죠.'));await wait(900);
 await epSay(I4('설마…….'));sqBgm(undefined);E.s4=1;save();e8Free(W)}
/* SCENE 05 : 최상층 연구실 (20층 도착) */
async function ep8s05(W){const E=ep8();e8Lock(W);await wait(1000);
 await epW('님앙!! 저쪽에 연구 자료 있는듯함!!','근데 앞에 보스 있음!!');await epSay(M4('학교 졸업하기도 이렇게 힘들었을까.'));await epW('님앙 일단 보스부터 잡으셈!!');
 E.s5=1;save();try{sqBgm('boss');await sqPop('BOSS BATTLE',(EN.cau_boss&&EN.cau_boss.n)||'')}catch(e){}sqBgm(undefined);e8Free(W)}
/* ---------- 보스 처치 → SCENE 06 → 원래 완주 보상 ---------- */
let E8U=null,CAUCLR=null;
{const _c=cauClear;CAUCLR=_c;cauClear=function(u){const E=ep8();if(!(D&&D.th==='cau'&&D.ep8&&E&&!E.got))return _c(u);
 D.dlgLock=true;E8U=u;const W=D;if(!E.kill){E.kill=1;E.killDay=S.day;sqCommit(sv=>sv.ep8&&sv.ep8.kill)}setTimeout(()=>{if(D===W)W._e8w=1},700)}}
async function ep8s06(){const E=ep8();sqBgm('ep0calm');
 await epSay(NAR('연구실 책상 위에 오래된 연구 노트와 여러 장의 마법진 설계도가 놓여 있다.'));e8Ov('img',IMG8('it_note'));await wait(700);
 await epSay(NAR('노트를 펼쳐 본다.'),
  {n:'[외부 마법 개입에 대한 연구]',t:'신에 의해 부여된 마력이라 하더라도 그 구조를 분석하고 일부를 변경하는 것은 가능하다.'},
  {n:'[외부 마법 개입에 대한 연구]',t:'다만 대상에게 가해진 힘을 완전히 제거하려면 그 힘의 근원에 직접적인 영향을 주어야 한다.'},
  {n:'[외부 마법 개입에 대한 연구]',t:'기존의 저주 억제 및 변형만으로는 근본적인 해결에 도달할 수 없다.'},
  NAR('세브란스병원에서 소년에게 들었던 이야기와 비슷한 내용이다.'));
 e8Ov(null);await epW('님앙!! 마스터님 자료 찾았음!!','이제 집에 가면 됨!!');await epSay(M4('잠깐.'));
 sqBgm('');await epSay(NAR('책상 위에 오래된 사진 한 장이 놓여 있다.'));e8Ov('img',IMG8('it_photo'));await wait(900);
 await epSay(NAR('지금과 같은 모습의 도야와 머리카락이 풍성한 여러 사람이 함께 서 있다.'),NAR('그중 한 사람은 세브란스병원에서 만났던 소년과 매우 닮았다. 사진 속 소년은 지금보다 훨씬 건강해 보인다.'));
 await wait(500);await epSay(I4('……역시 그냥 닮은 사람이 아니었어.'));e8Ov(null);
 S.qitems=S.qitems||{};S.qitems.dyres=1;S.qitems.oldpic=1;E.got=1;E.gotDay=S.day;E.st='GOT';await sqCommit(sv=>sv.ep8&&sv.ep8.got&&sv.qitems&&sv.qitems.dyres);
 await sqItemAcq({top:'QUEST ITEM',title:'퀘스트 아이템 획득',img:QITEM.dyres.img,name:'도야의 연구 자료',desc:QITEM.dyres.d});
 await sqItemAcq({top:'QUEST ITEM',title:'퀘스트 아이템 획득',img:QITEM.oldpic.img,name:'오래된 사진',desc:QITEM.oldpic.d,saved:1});
 ep8Obj('길드마스터 도야에게 연구 자료 전달하기',SQARW.master);sqBgm(undefined)}
async function ep8Win(W){W._e8w=0;for(const u of W.units)if(u.side==='e')u.on=false;W.units=W.units.filter(u=>u.side==='a');W.warn=null;W.hz=[];e4Cine(1);
 for(let i=0;i<40&&$('#dlg');i++)await wait(100);await wait(600);await ep8s06();e4Cine(0);e8Ov(null);for(const s of ['#cutcap','#cutcg'])$(s)&&$(s).remove();
 if(D!==W)return;W.dlgLock=false;CAUCLR(E8U||{})}
/* 마을에서 이어하기 : 처치 뒤 장면 도중에 끊겼을 때 (원래 완주 보상과 같게 바로 지급) */
async function ep8Resume(){const E=ep8();e4Cut();await wait(300);await ep8s06();e8Ov(null);
 const first=!S.cauClear;S.cauClear=(S.cauClear||0)+1;const L=[];
 if(first){S.gold+=2000;L.push('첫 완주 보상: 골드 +2000');S.pots=S.pots||{};S.pots.heal=(S.pots.heal||0)+5;L.push('회복약 5개');if(S.items.length<storeCap()){const it=mkWpn2();S.items.push(it);L.push(`전리품: ${it.name}`)}}
 else{S.gold+=400;L.push('완주 보상: 골드 +400')}save();cutEnd();clearRw('중앙대 완주!','청룡의 전당에 고요가 찾아왔어요.',L);await wait(300);for(let i=0;i<600&&modalOpen();i++)await wait(200)}

/* ---------- SCENE 07~10 : 몇 살이세요? → 살아남은 마법사 → 마력 감시망 → 신을 만날 준비 ---------- */
async function ep8Report(){const E=ep8();await e5Set();dyPose('read');
 if(!E.told){sqBgm('ep0calm');
  /* SCENE 07 */
  await epSay(DP('다녀왔어?','stand'),DP('자료는 찾았고?','talk'),ON(NAR('도야에게 연구 자료를 건넨다.'),()=>{e8Ov('img',QITEM.dyres.img);dyPose('offer')}));
  e8Ov(null);S.qitems=S.qitems||{};S.qitems.dyres=0;save();try{SFX.play('buy')}catch(e){}
  await epSay(DP('오, 아직 있었네.','readT'),DP('이걸 안 버렸구나.','read'),ON(NAR('도야가 만족스러운 표정으로 자료를 살펴본다.'),()=>dyPose('read')));await wait(600);
  await epSay(M4('마스터님.'),ON(M4('혹시 몇 살이세요?'),()=>dyPose('sit')),DP('갑자기?','sit'),M4('학교에 마스터님 사진이 있더라고요.'),M4('엄청 오래된 사진이요.'),DP('아, 그래?','sit'),
   ON(NAR('중앙대학교에서 찾은 사진을 도야에게 보여 준다.'),()=>{e8Ov('img',QITEM.oldpic.img);dyPose('pS')}));
  e8Ov(null);sqBgm('');await wait(700);
  await epSay(DP('이것도 남아 있었네.','pT'),ON(DY('이때는 다들 머리카락이 있었지.'),()=>{dyPose('pSm');e8Ov('young')}));e8Ov(null);await wait(500);
  await epSay(M4('……다들이요?'));await wait(400);await epSay(DP('아.','shock'));await wait(600);
  await epSay(M4('설마 마스터님도 리선족이에요?'));dyPose('pHold');await wait(1800);
  await epSay(ON(NAR('도야는 사진을 책상 위에 내려놓는다.'),()=>dyPose('pDown')),DP('응.','sitZ'),M4('……네?'),DP('맞아. 나도 리선족이야.','stand'));
  cutEmo('me','e:ex',1300);await wait(600);
  /* SCENE 08 */
  sqBgm('ep0calm');
  await epSay(M4('근데 마스터님은 머리카락도 멀쩡하고, 말투도 정상적이잖아요.'),ON(DP('저주를 좀 이상하게 맞았거든.','talk'),()=>{dyPose('talk');e8Ov('curse')}),M4('이상하게요?'),
   DY('그때도 내가 마법은 좀 잘했어.'),ON(DY('저주가 들어오는 걸 그대로 맞지는 않았지.'),()=>e8Ov('twist')),DY('그렇다고 완전히 막아낸 것도 아니고.'),
   NAR('도야는 저주를 받아들이며 마법으로 그 구조를 비틀었다고 한다. 덕분에 리선족에게 나타난 탈모와 말투 변화는 피했지만, 대신 다른 변화가 생겼다.'));
  e8Ov(null);await wait(400);
  await epSay(DP('그날 이후로 나이를 안 먹더라고.','talk'),M4('그럼…… 늙지 않는다는 거예요?'),DP('응.','smile'),DP('덕분에 피부 관리는 따로 안 해.','smile'),
   M4('그게 중요한 게 아니잖아요.'),M4('그럼 세브란스병원에 있던 분이 말했던 마법사가 마스터님이었던 거예요?'),DP('아마 나겠지.','talk'),
   M4('왜 지금까지 말 안 해주셨어요?'),DP('굳이 말할 이유가 없기도 했고.','sigh'),DP('내가 리선족이라는 걸 아는 사람이 많아져서 좋을 것도 없으니까.','talk'));
  sqBgm('');await wait(700);await epSay(DP('특히 신한테는.','serious'));await wait(800);
  /* SCENE 09 */
  sqBgm('ep0calm');
  await epSay(M4('그렇게 강하시면서 왜 항상 저희한테만 일을 시키시는 거예요?'),M4('마스터님이 직접 가시면 훨씬 쉽잖아요.'),DP('신이 아직 나를 찾고 있거든.','grave'),M4('마스터님을요?'),
   DP('저주를 멀쩡하게 피한 리선족이 있다는 게 마음에 안 들겠지.','serious'),NAR('도야는 자신이 쓰는 마력의 특성을 신이 감지할 수 있다고 설명한다.'),
   DP('작은 마법은 괜찮아.','raise'),DP('근데 내가 제대로 마법을 쓰면 신이 알아차릴 가능성이 높아.','serious'),DP('어디 있는지도 들킬 거고.','serious'),
   M4('그럼 저한테 파워업 해주셨던 건요?'),DP('그 정도는 괜찮을 것 같아서 해준 거야.','talk'),DP('그래도 자주 하면 안 되지.','stop'),M4('어제 배웠다는 건 거짓말이었죠?'),DP('응.','smile'));
  await wait(500);await epSay(M4('…….'));cutEmo('me','gloom',1300);await wait(600);
  await epSay(M4('그럼 병원에서 가져온 방법으로 춘식이들을 치료했던 건요?'),DP('그 자료 덕분에 큰 마력을 쓰지 않고도 저주를 억누를 수 있었어.','talk'),DP('그래서 네가 갔다 온 거고.','smile'),
   NAR('신에게 정체가 드러나면 도야뿐 아니라 길드 사람들까지 위험해질 수 있다고 한다.'),DP('내가 혼자 살면 상관없는데.','sigh'),DP('지금은 춘식이들이 있잖아.','smile'));
  await wait(700);await epSay(M4('저는 그냥 가기 싫어서 안 가시는 줄 알았어요.'),DP('그것도 맞아.','smile'));await wait(400);await epSay(M4('…….'));
  E.told=1;E.reveal=1;S.qitems.oldpic=0;E.st='10';await sqCommit(sv=>sv.ep8&&sv.ep8.told)}
 /* SCENE 10 */
 sqBgm('ep0calm');
 await epSay(ON(NAR('도야가 중앙대학교에서 가져온 연구 자료와 세브란스병원의 저주 연구 자료를 책상 위에 나란히 펼친다.'),()=>dyPose('read')),DP('이제 좀 해볼 만하겠네.','readT'),M4('어떻게 하실 생각인데요?'),
  DP('저주를 계속 억누르는 건 한계가 있어.','stand'),DP('신이 저주를 걸어놓은 이상 근본적으로 해결하려면 그쪽을 건드려야지.','serious'),M4('신을 직접 상대한다는 거예요?'),DP('응.','serious'),M4('이길 수는 있어요?'),
  DP('지금은 모르지.','sigh'),DP('그래서 준비하려는 거고.','talk'),ON(NAR('도야는 두 자료를 비교하며 필요한 마법을 연구하겠다고 한다.'),()=>dyPose('read')),M4('마스터님이 직접 연구하시는 거예요?'),
  DP('그럼 누가 해.','angry'),DP('춘식이들한테 시켜놓으면 감자나 키울 텐데.','wide'));
 await wait(600);await epSay(DP('너도 좀 더 강해져야 해.','grave'),DP('신을 상대하는데 지금 정도면 불안하거든.','serious'),M4('또 파워업 해주시면 안 돼요?'),DP('그건 좀 준비가 필요해.','talk'),DP('아무튼 이번에는 제대로 해줄게.','smile'),M4('공짜예요?'),DP('일단은.','smile'));
 cutEmo('me','e:sweat',1300);await wait(500);await epSay(I4('일단이라는 말이 굉장히 신경 쓰인다.'));
 await epSay(DP('고생했어. 자료 정리 좀 해보고 연락할게.','talk'),DP('가서 쉬어.','smile'));
 /* 주인공이 나간 뒤 : 혼자 남은 도야 */
 await cutFade(1,900);CUT.hideMe=1;dyPose('pS');sqBgm('');await wait(600);await cutFade(0,900);
 await epSay(ON(NAR('주인공이 나간 뒤, 도야는 책상 위의 오래된 사진을 다시 한번 바라본다.'),()=>dyPose('pS')));await wait(900);
 dyPose('pZ');e8Ov('young');await wait(1600);await epSay(DP('……오랜만이네.','pZ'));e8Ov(null);await wait(700);
 await epSay(ON(NAR('도야는 사진을 서랍 안에 넣고 다시 연구 자료를 펼친다.'),()=>dyPose('pDown')));dyPose('read');await wait(1500);
 await cutFade(1,1500);CUT.hideMe=0;
 E.done=1;E.st='COMPLETE';E.doneDay=S.day;E.obj=null;E.arw=null;CUT.arrow=null;S.qitems.dyres=0;S.qitems.oldpic=0;await sqCommit(sv=>sv.ep8&&sv.ep8.done);sqBgm(undefined);
 await cutBanner('마스터의 비밀',true,'08');e5End();try{epHudUpd();render()}catch(e){}await cutFade(0,700);const f=$('#cutfade');if(f)f.remove()}

/* ---------- 마스터실 도야 (25-ep4.js t2Inner → ep5Door) ---------- */
{const _d=ep5Door;ep5Door=function(){const E=S.ep8,E7=S.ep7;
 if(E&&!E.done){if(!E.unlock)return ep8Talk;if(E.got)return ep8Report;return null}
 if(E7&&E7.done&&!E&&S.ep6&&S.ep6.done){if(ep8Ready())return ep8Start;return ep8Wait}
 return _d()}}

/* ---------- 감시 ---------- */
function ep8Poll(){try{if(typeof S==='undefined'||!S||typeof T2==='undefined')return;const E=S.ep8;if(!E||E.done)return;
 if(SCREEN==='dungeon'&&D&&D.th==='cau'&&D.ep8){if(SQ.busy||CUT.on)return;
  if(D._e8w&&!modalOpen())return sqRun(()=>ep8Win(D));
  if(D.busy||D.tq||D.dlgLock||$('#dlg')||modalOpen()||!D.lead)return;
  if(D.floor===1&&!E.s2)return sqRun(()=>ep8s02(D));
  if(D.floor===13&&!E.s3)return sqRun(()=>ep8s03(D));
  if(D.floor===16&&!E.s4)return sqRun(()=>ep8s04(D));
  if(D.floor===20&&!E.s5&&!E.kill)return sqRun(()=>ep8s05(D));
  return}
 if($('#e8ov')&&!SQ.busy&&!CUT.on)e8Ov(null);
 const pan=SCREEN==='village'?T2.pan:null;if(!pan||!sqFreeB())return;const vil=sqVil();
 if(E.obj&&!epCur()&&!CUT.arrow&&E.arw)CUT.arrow=E.arw;
 if(E.kill&&!E.got&&vil)return sqRun(ep8Resume);
 }catch(e){console.error('ep8Poll',e)}}
setInterval(ep8Poll,600);
