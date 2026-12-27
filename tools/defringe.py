"""반투명 가장자리의 흰 테두리(헤일로) 제거: 알파<255 픽셀 색을 가까운 불투명 픽셀 색으로 바꾸고, 알파<40 먼지는 지움.
사용: python3 tools/defringe.py 입력.png 출력.webp [x y w h]  (자를 영역 선택)"""
import sys,numpy as np,cv2
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGBA')
if len(sys.argv)>3:x,y,w,h=map(int,sys.argv[3:7]);im=im.crop((x,y,x+w,y+h))
a=np.array(im);al=a[:,:,3].copy();al[al<40]=0
op=(al>=250).astype(np.uint8)
rgb=a[:,:,:3].copy()
# 불투명 픽셀 색을 바깥으로 번지게(최대 6px)
src=rgb.astype(np.float32)*op[...,None];wt=op.astype(np.float32)
acc=src.copy();accw=wt.copy()
k=np.ones((3,3),np.float32)
cur=src;curw=wt
for _ in range(6):
  cur=cv2.filter2D(cur,-1,k,borderType=cv2.BORDER_CONSTANT);curw=cv2.filter2D(curw,-1,k,borderType=cv2.BORDER_CONSTANT)
  m=(accw==0)&(curw>0);acc[m]=cur[m];accw[m]=curw[m]
bleed=np.where(accw[...,None]>0,acc/np.maximum(accw,1e-6)[...,None],rgb)
semi=(al>0)&(al<250)
rgb[semi]=np.clip(bleed[semi],0,255).astype(np.uint8)
out=np.dstack([rgb,al]);ys,xs=np.where(al>0)
img=Image.fromarray(out)
if len(sys.argv)>3:img=img.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
img.save(sys.argv[2],quality=92,method=6)
print(sys.argv[2],img.size)
