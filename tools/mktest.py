"""index.html → test/index.html (테스트 서버용 사본)
- 저장 키를 분리(guild-rpg-test)해서 본 서버 세이브와 섞이지 않음
- 클라우드 로그인/저장 끔(본 서버 계정 데이터 보호)
- 화면 왼쪽 아래에 TEST 표시
사용: python3 tools/build.py /tmp/game.html && python3 tools/mktest.py /tmp/game.html"""
import sys,os,re
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=sys.argv[1] if len(sys.argv)>1 else os.path.join(root,'index.html')
s=open(src,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,a
    s=s.replace(a,b)
rep('<head>','<head>\n<base href="../">')
rep("let KEY='guild-rpg-v1';","let KEY='guild-rpg-test'+((/[?&]slot=(\\w+)/.exec(location.search)||[])[1]?'-'+/[?&]slot=(\\w+)/.exec(location.search)[1]:'');")
rep('<link rel="manifest" href="manifest.webmanifest">','<link rel="manifest" href="test/manifest.webmanifest">')
m=re.search(r'<script src="config\.js[^"]*"></script>',s);assert m
s=s[:m.end()]+'\n<script>window.SUPA&&(window.SUPA.enabled=false);window.__TEST=1</script>'+s[m.end():]
TOOLS=r"""<style>#tbM[hidden]{display:none!important}</style><div id="testbadge" style="position:fixed;left:6px;bottom:6px;z-index:99999;font:bold 12px sans-serif">
<button id="tbB" style="background:#d0302a;color:#fff;border:0;border-radius:6px;padding:4px 9px;font:inherit;cursor:pointer;opacity:.9">TEST 서버 ▾</button>
<div id="tbM" hidden style="margin-bottom:4px;background:#1c1418;border:1px solid #d0302a;border-radius:8px;padding:8px;display:flex;flex-direction:column;gap:5px;min-width:210px;position:absolute;bottom:28px;left:0;color:#fff;max-height:calc(100vh - 44px);overflow-y:auto">
<small style="color:#f0b0a0;font-weight:normal">세이브는 본 서버와 분리돼 있고 클라우드 저장은 꺼져 있어요.</small>
<button data-t="copy">본 서버 세이브 복사해 오기</button>
<button data-t="skip0">프롤로그 건너뛰기 (바로 마을로)</button>
<button data-t="gold">골드 +10,000</button>
<button data-t="doya">길드마스터 도야 받기 (★5)</button><button data-t="hero4">내 카일·리나·의사맨 ★4 켜기/끄기</button><button data-t="sq9">서브퀘 #09 처음부터 보기</button><button data-t="sq9n">서브퀘 #09 병원 완주 +1</button><button data-t="sq11">서브퀘 #11 처음부터 보기</button><button data-t="sq10">서브퀘 #10 처음부터 보기</button><button data-t="sq12">서브퀘 #12 처음부터 보기 (광장 진입)</button><button data-t="sq13">서브퀘 #13 처음부터 보기 (아침·감자·당근 받기)</button><button data-t="sq14">서브퀘 #14 처음부터 보기 (책속세계 3회)</button><button data-t="tissue">휴대용티슈 받기 (★5)</button><button data-t="tisp">휴대용티슈 파티에 넣기/빼기</button><button data-t="gomaster">길드 3층 마스터실로 이동</button><button data-t="gorest">춘식이 식당 문 앞으로 이동</button><button data-t="cookdone">요리 바로 완성</button><button data-t="sq15">서브퀘 #15 처음부터 보기 (삼도천춘식 받기)</button><button data-t="sq10f5">서브퀘 #10 여우신의 숲 5층(무녀)</button><button data-t="sq10f9">서브퀘 #10 여우신의 숲 9층(여우신)</button><button data-t="bossgo">던전 보스 앞으로 이동 (잡몹 치우고 파티 회복)</button><button data-t="bossact">던전 보스 다음 막으로 (체력 깎기)</button><button data-t="bosshp1">던전 보스 체력 1로 (한 대에 쓰러짐)</button><button data-t="bosskill">던전 보스 바로 쓰러뜨리기</button>
<button data-t="dgo">던전 바로 가기 (던전·층 고르기, 파티 회복)</button>
<button data-t="forge">대장간 바로 열기 (나무·철괴·가루·증표 받기)</button>
<button data-t="smelt">제련소 바로 열기 (철광석 101개 맞춤)</button>
<button data-t="tut">튜토리얼 단계로 이동 (1~11)</button>
<button data-t="day">다음 날로 넘기기</button>
<button data-t="farm">농장 작물 바로 다 자라게</button>
<button data-t="farmo">농장 밭 바로 열기</button>
<button data-t="sq7">서브퀘 #07 대머리 모임 다시 보기</button>
<button data-t="ev">코드 실행 (QA용 · 세이브 고치기)</button>
<button data-t="reset">테스트 세이브 초기화</button>
</div></div>
<script>(function(){const B=document.getElementById('tbB'),M=document.getElementById('tbM');M.querySelectorAll('button').forEach(b=>b.style.cssText='background:#3a2a30;color:#fff;border:1px solid #6a4a50;border-radius:5px;padding:5px;cursor:pointer;font:inherit');
B.onclick=()=>{M.hidden=!M.hidden};
M.onclick=e=>{const t=e.target.dataset&&e.target.dataset.t;if(!t)return;const G=window.GAME;
 if(t==='copy'){const c=Object.keys(localStorage).filter(k=>/^guild-rpg-v1(:[^_]*)?$/.test(k)&&!k.endsWith(':meta')&&!k.endsWith(':claimed'));let best=null,bd=-1;for(const k of c){try{const v=JSON.parse(localStorage.getItem(k));if(v&&v.day!=null&&(v.day>bd)){best=v;bd=v.day}}catch(e){}}
  if(!best)return alert('이 브라우저에 본 서버 세이브가 없어요. 본 서버에서 한 번 플레이(로그인)한 뒤 다시 눌러 주세요.');
  if(!confirm(bd+'일차 세이브를 테스트 서버로 복사할까요? (본 서버 세이브는 그대로예요)'))return;localStorage.setItem('guild-rpg-test',JSON.stringify(best));localStorage.removeItem('guild-rpg-test_bak');location.reload()}
 else if(t==='skip0'){try{M.hidden=true;__ev("if(S.ep0&&S.ep0.done)toast('이미 프롤로그가 끝났어요');else if(confirm('프롤로그(EP.0)를 끝낸 것으로 할까요? 테스트 세이브에만 적용돼요')){S.ep0=Object.assign(S.ep0||{},{done:1,endDay:S.day,st:'END',watch:1,contract:1,obj:null,arw:null});if(!S.roster.some(m=>m.uq==='doctor')){S.docGot=0;docGrant()}save();location.reload()}")}catch(e){alert(e)}}
 else if(t==='gold'){if(G&&G.S){G.S.gold+=10000;try{__ev('save();render()')}catch(e){}}}
 else if(t==='hero4'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else if(S.ep0&&!S.ep0.done)toast('프롤로그가 끝난 뒤에 쓸 수 있어요');else{const L=S.roster.filter(m=>UQ4[m.uq]);if(!L.length)toast('카일이나 리나가 없어요');else{closeModal();const on=!uq4(L[0]);for(const m of L){if(on){m.gup='E';m.gr='E'}else{delete m.gup;m.gr=UNIQ[m.uq].gr}m.hp=Math.min(m.hp,stats(m).hp)}save();render();if(on)ep4UpFx();else toast('★3으로 되돌렸어요')}}")}catch(e){alert(e)}}
 else if(t==='sq9'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else if(!sqFree())toast('메인 에피소드·대화가 끝난 뒤에 볼 수 있어요');else if(!docM())toast('의사맨이 없어요');else{closeModal();sqfOff();const m=docM();delete m.gup;m.gr='R';m.hp=Math.min(m.hp,stats(m).hp);S.sq=S.sq||{};S.sq.SQ_009={st:'AVAILABLE',openDay:S.day};save();T2.pan='camp';T2.x=.745;T2.y=.775;render();toast('주인공 숙소 구석의 의사맨에게 말을 걸어 보세요')}")}catch(e){alert(e)}}
 else if(t==='sq9n'){try{M.hidden=true;__ev("{const Q=S.sq&&S.sq.SQ_009;if(!Q||Q.st!=='DUNGEON_PROGRESS')toast('도야에게 병원 5바퀴 조건을 들은 뒤에 쓸 수 있어요');else{Q.n=Math.min(5,(Q.n||0)+1);save();toast('병원 완주 '+Q.n+' / 5')}}")}catch(e){alert(e)}}
 else if(t==='sq10'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else if(!sqFree())toast('메인 에피소드·대화가 끝난 뒤에 볼 수 있어요');else{closeModal();S.sq=S.sq||{};if(!S.sq.SQ_009||!S.sq.SQ_009.done)S.sq.SQ_009=Object.assign(S.sq.SQ_009||{},{st:'COMPLETED',done:1,up:1});S.sq.SQ_010={st:'AVAILABLE',openDay:S.day,pend:1};save();T2.pan='cvs';T2.x=.52;T2.y=.9;render();toast('편의점에서 서브퀘 #10이 시작돼요')}")}catch(e){alert(e)}}
 else if(t==='sq10f5'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else{S.sq=S.sq||{};S.sq.SQ_010={st:'FOREST_ENTERED',openDay:S.day,unlockDay:S.day};save();ACT.tstgo('fox|5')}")}catch(e){alert(e)}}
 else if(t==='bosskill'){try{M.hidden=true;__ev("if(!D)toast('던전 안에서 눌러 주세요');else if(D.dlgLock)toast('장면이 끝난 뒤에 눌러 주세요');else{const b=D.units.find(u=>u.side==='e'&&u.boss&&u.hp>0&&u.on!==false);if(!b)toast('이 층에는 보스가 없어요');else{b.hp=0;reap();render()}}")}catch(e){alert(e)}}
 else if(t==='bossgo'){try{M.hidden=true;__ev("if(!D)toast('던전 안에서 눌러 주세요');else if(D.dlgLock)toast('장면이 끝난 뒤에 눌러 주세요');else{const b=D.units.find(u=>u.side==='e'&&u.boss&&u.on&&u.hp>0);if(!b)toast('이 층에는 보스가 없어요');else{for(const u of D.units)if(u.side==='e'&&!u.boss&&!u.bobj&&!u.deliv)u.on=false;const B=b.big||1,A=D.units.filter(u=>u.side==='a'&&u.on);for(const a of A){a.on=false}for(const a of A){const q=freeNear(b.x+Math.floor(B/2),b.y+B+2,5);a.on=true;if(q){a.x=q[0];a.y=q[1];a.ax=null}a.hp=a.maxhp}b.aware=true;syncLead(false);render();toast('보스 앞으로 왔어요 · 한 턴 지나면 보스가 나타나요')}}")}catch(e){alert(e)}}
 else if(t==='bossact'){try{M.hidden=true;__ev("if(!D)toast('던전 안에서 눌러 주세요');else{const b=D.units.find(u=>u.side==='e'&&u.boss&&u.on&&u.hp>0);if(!b)toast('이 층에는 보스가 없어요');else{const m=b.marks||[.7,.35],r=b.hp/b.maxhp,nx=m.find(p=>p<r-.001);if(nx==null)toast('마지막 막이에요');else{b.hp=Math.max(1,Math.floor(b.maxhp*nx)-1);render();toast('보스 체력을 '+Math.round(nx*100)+'% 아래로 맞췄어요 · 한 턴 지나면 막이 바뀌어요')}}}")}catch(e){alert(e)}}
 else if(t==='bosshp1'){try{M.hidden=true;__ev("if(!D)toast('던전 안에서 눌러 주세요');else{let n=0;for(const u of D.units)if(u.side==='e'&&(u.boss||u.big)&&u.hp>0){u.hp=1;n++}render();toast(n?'보스 체력을 1로 맞췄어요':'이 층에는 보스가 없어요')}")}catch(e){alert(e)}}
 else if(t==='sq10f9'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else{S.sq=S.sq||{};S.sq.SQ_010={st:'MID_BOSS_DEFEATED',openDay:S.day,unlockDay:S.day,miko:1,midDone:1};save();ACT.tstgo('fox|9')}")}catch(e){alert(e)}}
 else if(t==='sq12'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else if(!sqFree())toast('메인 에피소드·대화가 끝난 뒤에 볼 수 있어요');else{closeModal();S.sq=S.sq||{};S.sq.SQ_012={st:'AVAILABLE',d0:S.day-1};if((S.gold|0)<3000)S.gold=5000;save();T2.pan='ghq1';T2.x=.5;T2.y=.9;SQ1215PAN='ghq1';const d=t3Door('guild');T2.pan='plaza';T2.x=d[0];T2.y=d[1]+.03;render();toast('광장에 들어와서 서브퀘 #12가 시작돼요')}")}catch(e){alert(e)}}
 else if(t==='sq13'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else if(!sqFree())toast('메인 에피소드·대화가 끝난 뒤에 볼 수 있어요');else{closeModal();S.sq=S.sq||{};S.sq.SQ_013={st:'AVAILABLE',d0:S.day-2};if(!S.sq.SQ_007||S.sq.SQ_007.st!=='COMPLETED')S.sq.SQ_007={st:'COMPLETED',done:1,seen:1,polGot:1,rewarded:1};S.phase='morning';S.food.p=(S.food.p|0)+30;S.res.carrot=(S.res.carrot|0)+15;save();T2.pan='camp';T2.x=.745;T2.y=.775;render();toast('아침이라 서브퀘 #13이 시작돼요 (감자 30·당근 15 지급)')}")}catch(e){alert(e)}}
 else if(t==='sq14'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else if(!sqFree())toast('메인 에피소드·대화가 끝난 뒤에 볼 수 있어요');else{closeModal();S.sq=S.sq||{};delete S.sq.SQ_014;S.bookClear=Math.max(3,S.bookClear|0);save();render();toast('책속세계 3회 완주로 서브퀘 #14가 시작돼요')}")}catch(e){alert(e)}}
 else if(t==='tissue'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else{closeModal();const g=k=>{let m=S.roster.find(x=>x.uq===k);if(!m){if(S.roster.length>=capOf()){toast('용병 자리가 가득 찼어요');return null}const u=UNIQ[k];m=mk(u.base,u.lv);Object.assign(m,{name:u.name,job:u.job,uq:k,qk:(UQQK[k]||[]).slice(),gr:u.gr});m.hp=stats(m).hp;S.roster.push(m)}return m};const m=g('tissue');if(m){save();render();toast('휴대용티슈가 들어왔어요 (파티 편성은 직접)')}}")}catch(e){alert(e)}}
 else if(t==='sq15'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else if(!sqFree())toast('메인 에피소드·대화가 끝난 뒤에 볼 수 있어요');else{closeModal();const g=k=>{let m=S.roster.find(x=>x.uq===k);if(!m){if(S.roster.length>=capOf()){toast('용병 자리가 가득 찼어요');return null}const u=UNIQ[k];m=mk(u.base,u.lv);Object.assign(m,{name:u.name,job:u.job,uq:k,qk:(UQQK[k]||[]).slice(),gr:u.gr});m.hp=stats(m).hp;S.roster.push(m)}return m};const m=g('chunsik');if(m){if(!S.party.includes(m.id)){if(S.party.length>=4)S.party.pop();S.party.push(m.id)}S.sq=S.sq||{};delete S.sq.SQ_015;if(!S.sq.SQ_007||S.sq.SQ_007.st!=='COMPLETED')S.sq.SQ_007={st:'COMPLETED',done:1,seen:1,polGot:1,rewarded:1};save();SQ1215PAN='plaza';const d=t3Door('kitchen');T2.pan='plaza';T2.x=d[0];T2.y=d[1]+.03;render();toast('삼도천춘식을 파티에 넣었어요(서브퀘 #07은 완료 처리). 춘식이 식당에 들어가면 시작돼요')}}")}catch(e){alert(e)}}
 else if(t==='tisp'){try{M.hidden=true;__ev("const m=S.roster.find(x=>x.uq==='tissue');if(!m)toast('휴대용티슈가 없어요');else if(S.party.includes(m.id)){S.party=S.party.filter(i=>i!==m.id);save();render();toast('휴대용티슈를 파티에서 뺐어요')}else{if(S.party.length>=4)S.party.pop();S.party.push(m.id);save();render();toast('휴대용티슈를 파티에 넣었어요')}")}catch(e){alert(e)}}
 else if(t==='gomaster'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D||CUT.on)toast('마을에서 눌러 주세요');else{closeModal();T2.pan='ghq3';T2.x=.5;T2.y=.52;T2.goal=null;render();toast('마스터실이에요. 도야에게 말을 걸어 보세요')}")}catch(e){alert(e)}}
 else if(t==='gorest'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D||CUT.on)toast('마을에서 눌러 주세요');else{closeModal();const d=t3Door('kitchen');T2.pan='plaza';T2.x=d[0];T2.y=d[1]+.03;T2.goal=null;render();toast('식당 문 앞이에요')}")}catch(e){alert(e)}}
 else if(t==='cookdone'){try{M.hidden=true;__ev("const c=S.cook;if(c&&c.q)c.q.forEach(q=>{if(q)q.dur=Math.max(0,Date.now()-q.t0)});ckTick();save();toast('조리 중인 요리를 완성했어요')")}catch(e){alert(e)}}
 else if(t==='sq11'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else if(!sqFree())toast('메인 에피소드·대화가 끝난 뒤에 볼 수 있어요');else{closeModal();S.sq=S.sq||{};S.sq.SQ_011={st:'AVAILABLE'};save();T2.pan='plaza';T2.x=.29;T2.y=.46;render();toast('모험가 길드에 들어가면 시작돼요')}")}catch(e){alert(e)}}
 else if(t==='doya'){try{M.hidden=true;__ev("if(SCREEN!=='village'||D)toast('마을에서 눌러 주세요');else if(S.ep0&&!S.ep0.done)toast('프롤로그가 끝난 뒤에 받을 수 있어요');else if(S.roster.some(m=>m.uq==='doya'))toast('도야가 이미 있어요');else if(S.roster.length>=capOf())toast('용병 자리가 가득 찼어요');else{closeModal();const u=UNIQ.doya,m=mk(u.base,u.lv);Object.assign(m,{name:u.name,job:u.job,uq:'doya',qk:(UQQK.doya||[]).slice(),gr:u.gr});m.hp=stats(m).hp;S.roster.push(m);if(S.party.length<4)S.party.push(m.id);save();render();showAcquire(m)}")}catch(e){alert(e)}}
 else if(t==='dgo'){try{M.hidden=true;const th=(prompt('던전: castle(궁성) cafe(카페) ice(얼음) fox(여우) book(책) clinic(의원) mart(마트) mushw(머쉬 던전·작업 중: 1=마을, 2~15=1~14층, 16=방)','castle')||'').trim();if(!th)return;const fl=parseInt(prompt('층 번호 (보스층: castle 3·6, cafe 6, ice 6, fox 5·9, book 6, clinic 5, mart 3)','1'),10)||1;__ev("(function(th,fl){if(D){D=null}closeModal();partyM().forEach(m=>{m.hp=stats(m).hp});S.phase='afternoon';D={floor:fl,mart:true,runGold:0,runOre:0,runMark:0,runMats:{}};if(th!=='mart')D.th=th;if(th==='cafe')D.cafe=true;genFloor();SCREEN='dungeon';render();toast('TEST: '+th+' '+fl+'층')})("+JSON.stringify(th)+","+fl+")")}catch(e){alert(e)}}
 else if(t==='smelt'){try{M.hidden=true;__ev("closeModal();S.res.iore=101;save();render();openSmelt2()")}catch(e){alert(e)}}
 else if(t==='forge'){try{M.hidden=true;__ev("closeModal();S.res.wood=(S.res.wood||0)+200;S.ore=(S.ore||0)+100;S.res.dust=(S.res.dust||0)+30;S.marks=(S.marks||0)+5;S.gold+=5000;save();render();openForge()")}catch(e){alert(e)}}
 else if(t==='farmo'){try{M.hidden=true;__ev('frOpen()')}catch(e){alert(e)}}
 else if(t==='farm'){try{M.hidden=true;__ev('frRipeAll()')}catch(e){alert(e)}}
 else if(t==='tut'){M.hidden=true;const n=parseInt(prompt('튜토리얼 단계 (1 걷기 · 2 게시판 · 3 편성 · 4 숙소 · 5 마을 구경 · 6 비밀창고 · 7 대장간 · 8 감자농장 · 9 지하철 · 10 하루 마치기 · 11 끝)','5'),10);if(!(n>=1&&n<=11))return;try{__ev("(function(n){closeModal();S.mapLk=1;S.ep0=Object.assign(S.ep0||{},{st:'T',tut:n,watch:1,contract:1,doc:1,done:0,obj:null,arw:null});if(!S.roster.some(m=>m.uq==='doctor')){const u=UNIQ.doctor,m=mk(u.base,1);Object.assign(m,{name:u.name,job:u.job,uq:'doctor',qk:(UQQK.doctor||[]).slice(),gr:'R'});m.hp=stats(m).hp;S.roster.push(m);S.docGot=1}T2.pan=n>=5?'plaza':'ghq1';T2.x=.5;T2.y=n>=5?.62:.7;save();location.reload()})("+n+")")}catch(e){alert(e)}}
 else if(t==='ev'){const c=prompt('실행할 코드 (게임 안에서 실행 · 테스트 세이브만)','');if(!c)return;M.hidden=true;try{const r=__ev(c);if(r!==undefined)alert(typeof r==='string'?r.slice(0,3000):JSON.stringify(r).slice(0,3000))}catch(e){alert(e)}}
 else if(t==='day'){try{__ev('closeModal();endDay()')}catch(e){alert(e)}}
 else if(t==='sq7'){try{M.hidden=true;__ev("closeModal();if(SCREEN!=='village')toast('마을에서 눌러 주세요');else if(mainOn()||!sqFree())toast('메인 에피소드·대화가 끝난 뒤에 볼 수 있어요');else{delete S.sq.SQ_007;sqRun(sq7Start)}")}catch(e){alert(e)}}
 else if(t==='reset'){if(confirm('테스트 세이브를 지우고 처음부터 시작할까요?')){['guild-rpg-test','guild-rpg-test_bak','guild-rpg-test_manual'].forEach(k=>localStorage.removeItem(k));location.reload()}}}})()</script>"""
rep('</body>',TOOLS+'\n</body>')
rep('<title>','<title>[TEST] ')
os.makedirs(os.path.join(root,'test'),exist_ok=True)
open(os.path.join(root,'test','index.html'),'w',encoding='utf-8').write(s)
print('test/index.html 생성')
