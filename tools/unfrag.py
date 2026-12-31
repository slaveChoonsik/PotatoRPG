"""시트 칸 양옆에 붙어 들어온 옆 칸 그림 조각 지우기: 칸 가운데서 좌우로 넓혀 가다 빈 세로줄(2줄 이상)을 만나면 그 바깥을 투명하게.
사용: python3 tools/unfrag.py 파일 칸수"""
import sys,numpy as np
from PIL import Image
p,n=sys.argv[1],int(sys.argv[2]);im=Image.open(p).convert('RGBA');a=np.array(im);H,W=a.shape[:2];sw=W/n;fixed=0
for f in range(n):
  x0,x1=int(round(f*sw)),int(round((f+1)*sw));c=a[:,x0:x1,3].astype(float);col=c.sum(0)
  if col.sum()<10:continue
  emp=col<max(30,H*.6);w=x1-x0;m=w//2
  L=0
  for x in range(m,1,-1):
    if emp[x] and emp[x-1]:L=x;break
  R=w
  for x in range(m,w-2):
    if emp[x] and emp[x+1]:R=x+1;break
  if L>0 and col[:L].sum()>0:a[:,x0:x0+L,3]=0;fixed+=1
  if R<w and col[R:].sum()>0:a[:,x0+R:x1,3]=0;fixed+=1
Image.fromarray(a).save(p,quality=90,method=6) if p.endswith('.webp') else Image.fromarray(a).save(p)
print(p,'지운 옆 조각',fixed)
