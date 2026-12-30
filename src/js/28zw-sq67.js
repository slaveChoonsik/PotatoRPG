/* ===================== 서브퀘 #67 「첫 번째 동료」 (2026-12-31 사용자 기획서·그림) =====================
   개방: EP.02 완료 + 의사맨을 뺀 서로 다른 ★4 이상 영웅 3종 보유(s67N, 지금 보유 기준·같은 영웅은 한 번).
   시작: 다른 장면이 없는 날 광장의 의사맨(sqSpot, act dc67, 그림 'doc' = 승급하면 자동으로 doc4)에게 말 걸기. 파티 편성과 무관.
   S.sq.SQ_067 = {st AVAILABLE→STARTED→COMPLETED, got}. 보상 ★3 장신구 〈첫 모험의 기억〉(neck). 의사맨 승급 퀘스트(#09·#44·#45)와 무관. */
const sq67=()=>sqQ('SQ_067'),SQ67T='첫 번째 동료',S67A='assets/sq/sq67/';SQIDS.push('SQ_067');
const s67N=()=>new Set((S.roster||[]).filter(m=>m.uq&&m.uq!=='doctor'&&'EL'.includes(m.gup||m.gr||(UNIQ[m.uq]&&UNIQ[m.uq].gr)||'R')).map(m=>m.uq)).size;
const S67P=[.55,.74];
const SQ67C=sqSpot({id:'SQ_067',act:'dc67',sheet:()=>'doc',pan:'plaza',pos:()=>cutSnap(T2P.plaza,S67P[0],S67P[1]),nm:'의사맨',anim:'idle',
 open:()=>!!(S.ep2&&S.ep2.done)&&s67N()>=3,here:Q=>!Q.done,talk:Q=>sq67a(Q)});
async function sq67a(Q){Q.st='STARTED';save();spotCut(SQ67C);T2.goal=null;await spotGo(SQ67C);sqBgm('ep0calm');
 try{await epSay(DO('반갑대머리.'));await sqCard('SUB QUEST #67',SQ67T,'서브퀘스트 발생!');
  await epSay(DO('님 요즘 동료 개많아졌음.'),ME('그렇지.'),DO('처음에는 저랑 둘이서 다녔는데.'),DO('님 저 처음 만났을때 기억남?'),ME('식빵 물고 뛰어오다가 부딪혔잖아.'),DO('ㅇㅇ 그때 개아팠음.'),ME('나도 아팠어.'),DO('님 처음 던전갔을때도 저랑 갔음.'),ME('기억하지. 광진마트였잖아.'),DO('ㅇㅇ 그때는 둘다 개약했는데.'),ME('지금은 좀 강해졌지.'),DO('저도 나름 성장했음.'));
  await epSay(NAR('잠시 침묵이 흐른다.'));await wait(700);
  await epSay(NAR('의사맨은 주인공을 바라본다.'));
  await epSay(DO('님 앞으로도 가끔 저 데리고 다니셈.'),DO('저 아직 더 강해질수있을거같음.'),ME('알겠어.'),DO('약속한거임????'),ME('그래.'),DO('역시 제 첫번째 친구임.'));
  await epSay(NAR('의사맨은 평소처럼 웃으며 자신의 정수리를 반짝인다.'));TGLOW.dc67={w:.8};try{SFX.play('buff')}catch(e){}await wait(900);TGLOW.dc67=0;
  await epSay(DO('아 맞다. 님 이거 드림.'));
  await epSay(NAR('의사맨은 주인공에게 작은 펜던트를 건넨다.'),NAR('주인공이 펜던트를 확인하자 안에는 환하게 웃고 있는 의사맨의 사진이 들어 있다.'));
  if(!Q.got){sqGear('neck','첫 모험의 기억',S67A+'locket.png?v=1',2);Q.got=1;save();await sqCommit(sv=>sv.sq&&sv.sq.SQ_067&&sv.sq.SQ_067.got)}
  await sqItemAcq({top:'NEW EQUIPMENT',title:'★3 장신구 획득!',img:S67A+'locket.png?v=1',name:'첫 모험의 기억',desc:'첫 번째 동료의 사진이 담긴 작은 펜던트. 그가 처음 건넸던 인사를 기억하고 있다면, 한동안 잊어버릴 일은 없을 것이다.',eq:1,saved:1});
  await epSay(ME('……왜 네 사진이 들어 있어?'),DO('님 저 잊어버리면 안되니까.'),ME('잊어버릴 일이 없잖아.'),DO('그래도 가지고다니셈.'),DO('사진 개잘나왔음.'),ME('……그러네.'),DO('팔지마셈.'),ME('안 팔게.'),DO('그럼 던전갈때 불러주셈.'),ME('알겠어.'));
  TGLOW.dc67={w:1};try{SFX.play('buff')}catch(e){}await epSay(DO('반짝!'));
  await epSay(NAR('의사맨의 정수리가 황금빛으로 반짝인다.'));TGLOW.dc67=0}
 catch(e){console.error('sq67',e)}finally{TGLOW.dc67=0}
 await spotEnd(SQ67C,'67',SQ67T,`<span>획득 보상</span><p>📿 ★3 장신구 〈첫 모험의 기억〉</p>`)}
/* 중간에 끊기면 처음부터 (장신구는 got으로 한 번만) */
setInterval(()=>{try{const Q=S&&S.sq&&S.sq.SQ_067;if(Q&&!Q.done&&Q.st==='STARTED'&&!SQ.busy&&!CUT.on){Q.st='AVAILABLE';save()}}catch(e){}},1500);
QLOG.push({id:'SQ_067',no:'67',t:SQ67T,ic:DOCF,im:S67A+'locket.png?v=1',fit:1,d:'동료가 많아진 주인공에게 의사맨이 식빵을 물고 부딪혔던 첫 만남과 광진마트 이야기를 꺼냈다. 앞으로도 가끔 데리고 다니겠다는 약속을 받고, 자기 사진이 든 펜던트를 건넸다.',r:()=>['★3 장신구 〈첫 모험의 기억〉']});
Object.assign(QLH,{SQ_067:[['ep2'],'새로운 ★4 동료를 여럿 모은 뒤 광장에서 오래된 친구를 찾아보세요']});
SQTEST[67]=()=>{S.ep2=S.ep2||{};S.ep2.done=1;for(const k of ['kail','rina','tissue','polly','chunsam','chunbae','minsik','nurse']){if(s67N()>=3)break;const u=UNIQ[k];if(!u||S.roster.some(m=>m.uq===k))continue;const m=mk(u.base,{lv:10});Object.assign(m,{name:u.name,job:u.job,uq:k,qk:[],gr:'E',lv:10});m.hp=stats(m).hp;S.roster.push(m)}T2.pan='camp';toast('광장에 의사맨이 있어요')};
