/* ===== 춘식이워치 「🚨 긴급탈출」 (2026-12-26 사용자) =====
   끼이거나 길을 잃었을 때: 어디에 있든 마을 광장 한가운데(걷는 칸이 사방으로 가장 넓은 자리)로 옮김. 저장·퀘스트 진행은 건드리지 않음.
   던전에서는 워치가 안 나오고 「귀환」이 어디서든 됨. 컷신 중에는 워치가 숨겨져 못 씀. */
const ESCP=[.503,.681];
function escGo(){if(D||SCREEN!=='village')return toast('마을에서 쓸 수 있어요. 던전에서는 「귀환」을 눌러 주세요');if(CUT.on)return toast('이야기 장면이 끝난 뒤에 쓸 수 있어요');
 for(const k in TKEY)TKEY[k]=0;try{if(!$('#modal').hidden)closeModal()}catch(e){}
 T2.pan='plaza';T2.x=ESCP[0];T2.y=ESCP[1];T2.face=0;T2.goal=null;T2.mv=0;T2.camX=T2.camY=null;try{SFX.play('door')}catch(e){}rTown2();toast('광장 한가운데로 옮겼어요')}
{const _w=wmenuOpen;wmenuOpen=function(){const r=_w.apply(this,arguments);const d=$('#wmenu');if(d&&!d.querySelector('[data-w="esc"]')){const x=d.querySelector('[data-w="x"]');if(x){const b=document.createElement('button');b.dataset.w='esc';b.textContent='🚨 긴급탈출';x.parentNode.insertBefore(b,x);b.addEventListener('click',()=>setTimeout(escGo,0))}}return r}}
