/* 뮤디 버프 효과(2027-01-01 사용자 그림 6장면 → tween 21장 assets/fx/mudi_buff21.webp, 칸 384)
   궁극기 「별하늘/은하수 세계수의 노래」로 버프(공격력 증가·지속 회복)를 받는 아군마다 발밑에 백합·음표가 피었다 흩어짐.
   harpFx(궁극기 화면, D.hfx)를 감싸 그 위에 그림 → 어두워진 화면 위에서도 보임. 반짝(0) → 백합 → 음표 → 꽃잎 흩어짐(20).
   칸 안 그림 자리: 바닥 원 가운데 = 칸 높이 .825, 바닥 원 폭 ≈ 칸 폭 .26 */
const MDB={n:21,ft:62,t0:850,gap:110,w:3.7,gy:.825};
{const _h=harpFx;harpFx=function(x,cv){const f=D&&D.hfx;_h.apply(this,arguments);try{if(f)mdbDraw(x,f)}catch(_){}}}
function mdbDraw(x,f){const im=GIMG('assets/fx/mudi_buff21.webp?v=1');if(!im.complete||!im.naturalWidth)return;
 const now=performance.now(),e=now-f.at,T=32,G=MDB,us=D.units.filter(z=>z.side==='a'&&z.hp>0&&z.on!==false);
 us.sort((a,b)=>(a.id===f.uid?-1:b.id===f.uid?1:0));   // 뮤디 먼저, 나머지 차례로
 us.forEach((u,i)=>{const q=e-(G.t0+i*G.gap);if(q<0)return;const fr=q/G.ft;if(fr>=G.n+2)return;
  const fi=Math.min(G.n-1,Math.floor(fr)),k=Math.min(1,fr-fi),[vx,vy]=vpos(u),w=T*G.w,tx=vx*T+16,ty=vy*T+28,a=fr>G.n-3?Math.max(0,(G.n+2-fr)/5):1;
  x.save();x.globalAlpha=a;fxMix(x,im,G.n,fi,Math.min(G.n-1,fi+1),k,tx-w/2,ty-w*G.gy,w,w);x.restore()})}
setTimeout(()=>GIMG('assets/fx/mudi_buff21.webp?v=1'),900);
