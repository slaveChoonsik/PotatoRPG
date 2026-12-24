/* ===== 마을에 있을 때 밭이 다 자라면 춘식이워치가 알려 줌 (2026-12-25 사용자 「마을에 있을 경우 워치가 감자 수확시간되면 알려주게」) =====
   16b-farmrt.js 의 밭(S.fr.pl, frSt). 다 자란 밭마다 한 번만(p.nt=1, 다시 심으면 새 밭이라 다시 알림). 감자를 먼저 말하고 다른 작물도 같이.
   마을(SCREEN village)·컷신/대사/창 없음(sqFreeB)·농장 안이 아닐 때만. 4초마다 확인. */
function frWatchTick(){try{if(typeof S==='undefined'||!S||!S.fr||SCREEN!=='village'||typeof T2==='undefined')return;if(T2.pan==='pfarm'||CUT.on||(typeof SQ!=='undefined'&&SQ.busy))return;
 if(typeof sqFreeB==='function'&&!sqFreeB())return;if($('#dlg')||$('.uiov')||$('#fmov')||(typeof modalOpen==='function'&&modalOpen()))return;
 const f=S.fr,N={};let any=0;f.pl.forEach((p,i)=>{if(p&&!p.nt&&frSt(p,i)==='ripe'){const C=FRC[p.k];const nm=C.to?FRC[C.to]?.n||'감자':C.n;N[nm]=(N[nm]||0)+1;p.nt=1;any=1}});if(!any)return;save();
 const L=Object.entries(N).sort((a,b)=>(b[0]==='감자')-(a[0]==='감자')),txt=L.map(([n,c])=>`${n} ${c}칸`).join(' · ');
 epW(N['감자']?'님앙!! 감자 수확할 시간임!!':'님앙!! 밭 다 자랐음!!',`${txt} 다 자람!! 감자농장 ㄱㄱ!!`)}catch(e){console.error('frWatch',e)}}
setInterval(frWatchTick,4000);
