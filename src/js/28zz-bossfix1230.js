/* ===================== 새 보스 점검 고침 (2026-12-30 사용자 「네 가지 다 고치기」) =====================
   ① 알파·베타: 그로기·예고 중에 체력이 75%·50% 선을 넘어 「주인공은 나야!」·2막을 건너뛰던 것 → 그 장면이 나올 때까지 체력이 그 선 밑으로 안 내려감
   ② 알파·베타: 보스전 전에 베타만 따로 맞아 쓰러지던 것(보상 한 번 더) → 보스전 전 베타는 피해를 안 받고, 건드리면 알파도 깨어남
   ③ 홍련 여우무녀: 10~13턴에 쓰러져 패턴 2개만 나오던 것 → 체력 2배(BMUL)
   ④ 피해야 하는 예고가 있는 동안 던전 대사창을 작게(작은 화면에서 결계·파티를 가리던 것) */
{const _s=dzSync;dzSync=function(){_s.apply(this,arguments);try{if(!D||!D.units||!D.dz)return;const A=D.units.find(z=>z.type==='pboss'&&z.on&&z.dzS),B=D.units.find(z=>z.type==='bboss2'&&z.on&&z.dzS);if(!A||!B)return;
 const f=!D.dz.c1?.75:A.act!==2?.5:0;if(!f)return;const m=Math.floor(A.maxhp*f);if(A.hp<m){A.hp=B.hp=A._dh=B._dh=m}}catch(e){console.error('dz floor',e)}}}
function dzPre(){try{if(!D||!D.units||D.th!=='castle')return;const B=D.units.find(z=>z.type==='bboss2'&&z.on&&!z.dzS);if(!B||B.hp>=B.maxhp)return;B.hp=B.maxhp;
 const A=D.units.find(z=>z.type==='pboss'&&z.on);if(A&&!A.aware){A.aware=true;dlog('베타를 건드리자 알파가 무대로 뛰어나왔어요!','red')}if(!B._dzPop||performance.now()-B._dzPop>900){B._dzPop=performance.now();dpop(B.id,'무대 준비 중','skill')}}catch(e){console.error('dz pre',e)}}
{const _h=hit;hit=function(){const r=_h.apply(this,arguments);dzPre();return r}}
{const _r=reap;reap=function(){dzPre();return _r.apply(this,arguments)}}
Object.assign(BMUL,{fmid:[2,1]});
{const _d=dlgShow;dlgShow=function(){let on=false;try{const W=D&&D.warn;on=SCREEN==='dungeon'&&!!W&&Array.isArray(W.t)&&W.t.length>0&&!document.body.classList.contains('cutmode')}catch(e){}if(on)document.body.classList.add('bwarn');const p=_d.apply(this,arguments);if(on)p.then(()=>{if(!document.getElementById('dlg'))document.body.classList.remove('bwarn')},()=>document.body.classList.remove('bwarn'));return p}}
