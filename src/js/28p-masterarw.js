/* 2026-12-27 QA: 다음 메인 에피소드가 「길드 3층 마스터실에서 도야에게 말 걸기」만 알려 줄 때(ep4Idle·ep5Idle 등) 길 안내 화살표가 없었음
   → 목표 글에 「마스터실」이 있고 다른 화살표가 없으면 마스터실 가는 화살표(SQARW.master)를 띄우고, 목표가 바뀌면 거둠. */
{let MAUTO=false;setInterval(()=>{try{if(typeof S==='undefined'||!S||SCREEN!=='village'||CUT.on)return;const t=(typeof epObjT==='function'&&epObjT())||'',want=/마스터실/.test(t);
 if(want&&!CUT.arrow){CUT.arrow=SQARW.master;MAUTO=true}else if(MAUTO&&CUT.arrow===SQARW.master&&!want){CUT.arrow=null;MAUTO=false}else if(MAUTO&&CUT.arrow!==SQARW.master)MAUTO=false}catch(e){}},1000)}
