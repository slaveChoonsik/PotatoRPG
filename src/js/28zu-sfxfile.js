/* ===== 효과음 파일(2026-12-31 사용자 파일 7개: 칼 휘두르기·묵직한 타격·아이템 떨어짐·버튼·상점 구매·마법 폭발·레벨업) =====
   assets/sfx/f_이름(번호).mp3 는 tools/sfxcut.py 가 만듦. 표의 v = 그 도구가 찍어 주는 크기(다른 효과음과 음량을 맞춘 값), 여러 개면 번갈아 씀.
   SFX.play(이름)을 감싸 파일이 있으면 파일, 아직 안 불러졌거나 실패하면 원래 합성음(없는 이름은 조용함). 새 파일은 SFF 에 한 줄. gap = 같은 소리를 다시 내기까지 최소 시간(ms) */
const SFF={slash:{v:[.1272,.1641,.146,.1121,.1149]},heavy:{v:[.1095],gap:70},drop:{v:[.2478]},click:{v:[.1271,.1771,.1267]},boom:{v:[.0973],gap:90},lvup:{v:[.0859],gap:200},buy:{v:[.1525],gap:120}},SFFV=1,SFFAS={ui:'click'};/* 버튼 누르는 소리(ui)도 나무 버튼 소리로 */
const SFFS={buf:{},at:{},i:{},on:0};
function sffLoad(){if(SFFS.on)return;const C=SFX.audio();if(!C)return;SFFS.on=1;
 for(const k in SFF)SFF[k].v.forEach((_,i)=>{const n=k+(SFF[k].v.length>1?i+1:'');fetch('assets/sfx/f_'+n+'.mp3?v='+SFFV).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((ok,no)=>C.ac.decodeAudioData(a,ok,no))).then(b=>{(SFFS.buf[k]=SFFS.buf[k]||[])[i]=b}).catch(()=>{})})}
addEventListener('pointerdown',()=>{try{sffLoad()}catch(e){}},{once:true,capture:true});addEventListener('keydown',()=>{try{sffLoad()}catch(e){}},{once:true,capture:true});
{const _p=SFX.play;SFX.play=function(k){const q=SFFAS[k]||k,F=SFF[q];if(!F)return _p.apply(this,arguments);if(S&&S.opt&&S.opt.mute)return;
 sffLoad();const L=(SFFS.buf[q]||[]).map((b,i)=>b?i:-1).filter(i=>i>=0);if(!L.length)return _p.apply(this,arguments);
 const n=performance.now();if(n-(SFFS.at[q]||-1e9)<(F.gap||45))return;SFFS.at[q]=n;
 let i=L[Math.random()*L.length|0];if(L.length>1&&i===SFFS.i[q])i=L[(L.indexOf(i)+1)%L.length];SFFS.i[q]=i;/* 같은 소리가 두 번 이어지지 않게 */
 const C=SFX.audio();if(!C)return;const s=C.ac.createBufferSource(),g=C.ac.createGain();s.buffer=SFFS.buf[q][i];g.gain.value=F.v[i]/.35*sfxV();/* .35 = 전체 크기(master) */s.connect(g);g.connect(C.master);s.start()}}
