"""공용 대머리 16명(2026-12-31 사용자 그림, 4×4 한 장) → assets/npc/pc/c0~15.png(200칸 한 장, 발 바닥 194) + 얼굴 f0~15.png(192).
사용: python3 tools/npcpc/cut.py 원본.png"""
import sys,numpy as np
from PIL import Image
from scipy import ndimage
src=Image.open(sys.argv[1]).convert('RGBA');A=np.asarray(src).copy();A[A[...,3]<24]=0
H,W=A.shape[:2];cw,ch=W//4,H//4
for r in range(4):
 for c in range(4):
  k=r*4+c;cell=A[r*ch:(r+1)*ch,c*cw:(c+1)*cw].copy()
  m=cell[...,3]>0;lab,n=ndimage.label(m)
  if n>1:
   sz=ndimage.sum(m,lab,range(1,n+1));big=1+int(np.argmax(sz))
   keep=np.isin(lab,[i+1 for i,s in enumerate(sz) if s>sz.max()*.02])   # 큰 덩어리(몸·들고 있는 상자)만, 점 찌꺼기 버림
   cell[~keep]=0
  ys,xs=np.where(cell[...,3]>0);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
  fig=Image.fromarray(cell[y0:y1,x0:x1],'RGBA');h=y1-y0;sc=186/h
  fig=fig.resize((max(1,round((x1-x0)*sc)),186),Image.LANCZOS)
  out=Image.new('RGBA',(200,200));out.alpha_composite(fig,((200-fig.width)//2,194-186));out.save(f'assets/npc/pc/c{k}.png')
  # 얼굴: 위쪽 머리(그림 위 52%) 둘레 정사각
  hy=int(h*.50);head=cell[y0:y0+hy,x0:x1];hm=head[...,3]>0
  cols=np.where(hm[int(hy*.55)].astype(bool) if hm[int(hy*.55)].any() else hm.any(0))[0]
  hx0,hx1=cols.min(),cols.max()+1;cx=(hx0+hx1)//2;s=max(hx1-hx0,hy)+12
  bx=max(0,x0+cx-s//2);by=max(0,y0-6)
  f=Image.fromarray(cell[by:by+s,bx:bx+s],'RGBA');sq=Image.new('RGBA',(s,s));sq.alpha_composite(f,(0,0))
  sq.resize((192,192),Image.LANCZOS).save(f'assets/npc/pc/f{k}.png')
print('ok')
