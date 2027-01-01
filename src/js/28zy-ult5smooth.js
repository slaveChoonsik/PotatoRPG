/* ===== 2027-01-01 ★5 궁극기 장면 수 늘리기 (사용자 「프레임 끊겨 보이는 거 자연스럽게 못 이어?」) =====
   tools/tween.py(움직임 흐름으로 사이 장면 만들기)로
   - 16장 원(휴대용티슈·블화·삼도천춘식·코쿄·청월·블러프·라파엘·도야·뮤디) → 46장
   - 16장 명중(청월·블러프·도야) → 46장, 라파엘 8 → 22, 소넷 4 → 13
   - 21장(도트·카프네·저격·슈슈·석주·아이·소넷, 슈슈 명중) → 41장
   원은 궁극기 길이에 맞춰 퍼지므로 장면 수만 바꾸면 되고, 명중은 전체 길이가 같게 장면 시간(c[7])을 줄임.
   도야 원은 18-fx ultCirc의 시간표(16장 기준)를 (n-1)/15배로. */
{const ga=(k,n)=>{const im=new Image();im.src=n;GA_[k]=im},C='assets/fx/circ/';
 const c46=['chunsik','kokyo','gumiho','bluff','raphael','doya'];
 c46.forEach(k=>{if(!CIRC[k])return;ga(C+k+'.png?v=5',C+k+'46.webp?v=1');CIRC[k]=[CIRC[k][0],CIRC[k][1],46,CIRC[k][3],CIRC[k][4]]});
 ga(C+'chunsik.png?v=6',C+'chunsik46.webp?v=1');
 const c41=['gungsung','kafne','jeogyeok','shushu','seokju','ai','sonnet'];
 c41.forEach(k=>{if(!CIRC[k]||CIRC[k][2]!==21)return;ga(C+k+'.png?v=5',C+k+'41.webp?v=1');CIRC[k]=[CIRC[k][0],CIRC[k][1],41,CIRC[k][3],CIRC[k][4]]});
 const hs=(k,file,n)=>{const h=HITFX[k];if(!h||typeof h[7]!=='number')return;ga(C+k+'_hit.png?v=2',C+file+'?v=1');const n0=h[2],o=h.slice();o[2]=n;o[7]=h[7]*n0/n;HITFX[k]=o};
 hs('gumiho','gumiho46_hit.webp',46);hs('bluff','bluff46_hit.webp',46);hs('doya','doya46_hit.webp',46);
 hs('raphael','raphael22_hit.webp',22);hs('shushu','shushu41_hit.webp',41);
 {const h=HITFX.sonnet;if(h){const o=h.slice();o[7]=h[7]*h[2]/13;o[2]=13;HITFX.sonnet=o;ga(C+'sonnet_hit.png?v=2',C+'sonnet13_hit.webp?v=1')}}
}
/* ===== 2027-01-01 사용자 새 그림 (문서 35·36·37번) =====
   36 블화 「성역의 맹세」 물의 성역 돔 → noel41(6장 → 41장)
   35 휴대용티슈 제네시스: 적마다 하늘에서 떨어지는 빛기둥 gen_pillar21(칸 362×724, 땅 원 가운데 = 칸 높이 .913)
      원(CIRC)이 있는 티슈는 genFx가 circOnly만 그리고 빛기둥을 안 그렸음 → 주 대상마다 빛기둥, 맞는 장면이 숫자 뜨는 0.9초에
   37 블화 도발 표식: 블화가 도발(st.taunt) 중이면 4칸 안 적 머리 위에 vow_mark21 */
{const ga=(k,n)=>{const im=new Image();im.src=n;GA_[k]=im},C='assets/fx/circ/';
 ga(C+'noel.png?v=5',C+'noel41.webp?v=1');CIRC.noel=[384,384,41,.782,.95];CGY.noel=.782;
 /* 34 휴대용티슈 제네시스 발밑 성역 원(2027-01-01 검은 바탕 새 그림) → tissue41 */
 ga(C+'tissue.png?v=5',C+'tissue41.webp?v=1');CIRC.tissue=[384,384,41,.785,.95];CGY.tissue=.785;
 /* 38 뮤디 별하늘 세계수의 노래 발밑 세계수(2027-01-01 검은 바탕 새 그림) → mudi41 */
 ga(C+'mudi.png?v=5',C+'mudi41.webp?v=1');CIRC.mudi=[384,384,41,.80,.95];CGY.mudi=.80;}
const GENPIL={n:21,hit:8,ft:55,t0:900,w:1.9,gy:.913};
{const _g=genFx;genFx=function(x,cv){_g.apply(this,arguments);try{genPil(x)}catch(_){}}}
function genPil(x){const f=D&&D.gfx;if(!f)return;const u=D.units.find(z=>z.id===f.uid);if(!u||!CIRC[u.m&&u.m.uq])return;
 const im=GIMG('assets/fx/gen_pillar21.webp?v=1');if(!im.complete||!im.naturalWidth)return;const now=performance.now(),e=now-f.at,T=32,G=GENPIL,st0=G.t0-G.hit*G.ft,sw=im.naturalWidth/G.n,sh=im.naturalHeight;
 let i=0;for(const p of f.P){if(!p.main)continue;const q=e-(st0+i*70);i++;if(q<0)continue;const fr=q/G.ft;if(fr>=G.n+3)continue;
  const fi=Math.min(G.n-1,Math.floor(fr)),k=Math.min(1,fr-fi),w=T*G.w*(f.big?1.2:1),h=w*sh/sw,tx=p.x*T+16,ty=p.y*T+28,a=fr>G.n-4?Math.max(0,(G.n+3-fr)/7):1;
  x.save();x.globalAlpha=a;fxMix(x,im,G.n,fi,Math.min(G.n-1,fi+1),k,tx-w/2,ty-h*G.gy,w,h);x.restore()}}
{const _du=drawUnit;drawUnit=function(x,u,T){const r=_du.apply(this,arguments);try{if(D&&u&&u.side==='e'&&u.hp>0){const nl=D.units.find(z=>z.side==='a'&&z.hp>0&&z.m&&z.m.uq==='noel'&&(z.st.taunt||0)>0&&cheb(z,u)<=4);
  if(nl){const im=GIMG('assets/fx/circ/vow_mark21.webp?v=1');if(im.complete&&im.naturalWidth){const n=21,now=performance.now();u._vmk=u._vmk||now;const q=(now-u._vmk)/55,f=q<8?q:8+((q-8)%12),fi=Math.floor(f),sw=im.naturalWidth/n,[vx,vy]=vpos(u),s=T*.8;
   x.save();fxMix(x,im,n,fi,Math.min(n-1,fi+1),f-fi,vx*T+16-s/2,vy*T+28-T*1.3-s/2,s,s);x.restore()}}else if(u._vmk)u._vmk=0}}catch(_){}return r}}
/* 2027-01-01 사용자 「뮤디 궁극기 위치가 이상」: 새 세계수(mudi41)는 발밑 바닥 원이라
   예전 연출(나무 위에 올라 0.42칸 떠서 연주 + 발밑 코드 가지 harpPerch, 4턴 유지)을 끄고 원 가운데 바닥에 서 있게 함 */
function harpFlat(){return !!(CIRC.mudi&&CIRC.mudi[2]===41)}
{const _hp=harpPerch;harpPerch=function(){if(harpFlat())return;return _hp.apply(this,arguments)}}
