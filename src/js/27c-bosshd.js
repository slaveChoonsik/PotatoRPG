/* ===== 보스 고해상도 시트 (2026-12-23 사용자: "보스몹들이 전체적으로 흐린데") =====
 원래 보스 시트는 한 칸 160px인데 화면에선 280~560px로 늘어나 흐렸음 → tools/bosshd.py(Real-ESRGAN 4배 → 2배 저장)로 만든 _hd.webp 를 씀.
 원래 시트 주소 → 고해상도 주소·배율. 고해상도 그림이 아직 안 불러졌거나 없으면 원래 시트 그대로.
 문어(octo)는 박치기 시트 크기를 기본 시트 대비로 계산해서 뺐음. 새 보스 시트를 키우면 여기에 한 줄 추가(?v= 는 그림을 다시 만들 때 올림). */
const BHD={
 'assets/cafe/cboss.png':'assets/cafe/cboss_hd.webp?v=1',
 'assets/clinic/hboss_c.png':'assets/clinic/hboss_hd.webp?v=1',
 'assets/castle/joker_c.png':'assets/castle/joker_hd.webp?v=1',
 'assets/fox/fmid_c.png':'assets/fox/fmid_hd.webp?v=1',
 'assets/book/bboss_c.png':'assets/book/bboss_hd.webp?v=1',
 'assets/castle/pboss.png':'assets/castle/pboss_hd.webp?v=1',
 'assets/ice/iboss_c.png':'assets/ice/iboss_hd.webp?v=1',
 'assets/fox/kboss_c.png':'assets/fox/kboss_hd.webp?v=1',
 'assets/mir/golem.png':'assets/mir/golem_hd.webp?v=1',
 'assets/school/tboss.png':'assets/school/tboss_hd.webp?v=1'
};
const BHDC=new WeakMap();
function bhdOf(q){if(!q||!q.ws)return null;const k=q.ws.split('?')[0];if(!(k in BHD))return null;const c=BHDC.get(q);if(c)return c;
 const im=GIMG(BHD[k]);if(!im.complete||!im.naturalWidth)return null;
 const base=GIMG(q.ws);if(!base.complete||!base.naturalWidth)return null;
 const r=Math.round(im.naturalHeight/base.naturalHeight);if(r<2||im.naturalWidth!==base.naturalWidth*r)return null;   // 칸 수가 다르면 안 씀
 const h={...q,ws:BHD[k],S:(q.S||72)*r,hd:1};BHDC.set(q,h);return h}
{const _w=walkDraw;walkDraw=function(x,u,q,vx,vy,T,now){const h=bhdOf(q);if(h){const s=x.imageSmoothingQuality;x.imageSmoothingQuality='high';try{return _w.call(this,x,u,h,vx,vy,T,now)}finally{x.imageSmoothingQuality=s}}return _w.apply(this,arguments)}}
/* 대형 보스(2×2)는 bigDraw 가 EN[u.type]을 직접 읽어서, 그리는 동안만 고해상도 정의로 바꿔 둠. 고해상도면 부드럽게 그림(12-boss-big 의 q.hd) */
{const _b=bigDraw;bigDraw=function(x,u,T,now){const q=u&&EN[u.type],h=bhdOf(q);if(!h)return _b.apply(this,arguments);EN[u.type]=h;try{return _b.apply(this,arguments)}finally{EN[u.type]=q}}}
/* ===== ★5 궁극기 이펙트 크게 (2026-12-23 사용자: "5성 애들 궁극기는 화려함을 위해 크기 좀 더 키워줘") =====
 ufxFx(18-fx) 가 이펙트를 그리기 직전 ufx5Sc 로 ★5 시전자일 때만 시전자·대상 가운데를 중심으로 U5SC 배 키움(위치는 거의 그대로, 크기만 커짐). */
const U5SC=1.35;
function ufx5Sc(x,g,ux,uy,tx,ty){if(window.__u5off)return;const u=D&&D.units.find(z=>z.id===g.uid);const m=u&&u.m;if(!m)return;const gr=m.gup||(typeof uqOf==='function'&&uqOf(m)&&uqOf(m).gr)||m.gr;if(gr!=='L')return;
 const cx=(ux+tx)/2,cy=(uy+ty)/2;x.translate(cx,cy);x.scale(U5SC,U5SC);x.translate(-cx,-cy)}
