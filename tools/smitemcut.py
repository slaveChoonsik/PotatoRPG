"""비밀상인 판매 물품 아이콘 시트(1536×1024 투명, 6×4) → assets/npc/smer/it01~24.webp (128×128)
덩어리를 가운데 위치로 칸에 나눠 붙임(물방울·반짝이 조각도 그 칸으로). 알파 20 미만 먼지 지움."""
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
O='assets/npc/smer';os.makedirs(O,exist_ok=True)
a=np.array(Image.open(sys.argv[1]).convert('RGBA'));a[a[...,3]<20]=0
H,W=a.shape[:2];cw,ch=W/6,H/4
L,n=nd.label(a[...,3]>0);cells={}
for i,s in enumerate(nd.find_objects(L)):
  if s is None:continue
  m=L[s]==i+1
  if m.sum()<12:continue  # 낱알 먼지
  cy=(s[0].start+s[0].stop)/2;cx=(s[1].start+s[1].stop)/2;k=int(cy//ch)*6+int(cx//cw)
  cells.setdefault(k,[]).append((s,i+1))
for k in range(24):
  P=cells[k];y0=min(s[0].start for s,_ in P);y1=max(s[0].stop for s,_ in P);x0=min(s[1].start for s,_ in P);x1=max(s[1].stop for s,_ in P)
  c=a[y0:y1,x0:x1].copy();m=np.isin(L[y0:y1,x0:x1],[i for _,i in P]);c[~m]=0
  im=Image.fromarray(c);S=max(im.width,im.height)+8;q=Image.new('RGBA',(S,S));q.alpha_composite(im,((S-im.width)//2,(S-im.height)//2))
  q.resize((128,128),Image.LANCZOS).save(f'{O}/it{k+1:02d}.webp',quality=92,method=6)
print('ok',len(cells))
