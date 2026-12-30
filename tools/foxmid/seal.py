"""부적 결계 시트(4×2, 투명 PNG) → assets/boss/fm_seal.webp (384칸 8개)
칸마다 그림 무게중심을 가운데로 맞추고, 바탕이 흰색이라 묻어 온 옅은 흰 안개(채도 낮고 밝은 반투명)는 줄임.
사용: python3 tools/foxmid/seal.py 원본.png"""
import sys,numpy as np
from PIL import Image
a=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(np.float32)
H,W=a.shape[:2];XS=[0,440,879,1318,W];YS=[0,443,H];C=460;O=384
f=a[...,:3];mx=f.max(2);mn=f.min(2);A=a[...,3]
haze=(mn>185)&(mx-mn<45)&(A<170);A[haze]*=.4
A[A<10]=0;a[...,3]=A
# 첫 칸(나타남)·마지막 칸(사라짐)은 흰 안개가 많음 → 흰색을 빼서(color-to-alpha) 붉은·노란 빛만 남김
def c2a(c):
    f=c[...,:3];k=np.clip((255-f).max(2)/255*1.25,0,1);al=c[...,3]*k
    for ch in range(3):f[...,ch]=np.where(k>.02,np.clip((f[...,ch]-255*(1-k))/np.maximum(k,.02),0,255),f[...,ch])
    c[...,3]=np.where(al<10,0,al)
for (j,i) in [(0,0),(1,3)]:c2a(a[YS[j]:YS[j+1],XS[i]:XS[i+1]])
out=Image.new('RGBA',(O*8,O))
for j in range(2):
  for i in range(4):
    c=a[YS[j]:YS[j+1],XS[i]:XS[i+1]];m=c[...,3]>150;ys,xs=np.where(m);cy,cx=(ys.min()+ys.max())/2,(xs.min()+xs.max())/2
    cv=np.zeros((C,C,4),np.float32);oy,ox=int(round(C/2-cy)),int(round(C/2-cx))
    y0,x0=max(0,oy),max(0,ox);y1,x1=min(C,oy+c.shape[0]),min(C,ox+c.shape[1])
    cv[y0:y1,x0:x1]=c[y0-oy:y1-oy,x0-ox:x1-ox]
    # 원 바깥의 옅은 흰 번짐(반투명)도 흰색을 뺌 — 부적 종이(불투명)는 그대로
    yy,xx=np.mgrid[0:C,0:C];r=np.hypot(yy-C/2,xx-C/2);mk=(r>175)&(cv[...,3]<215)
    sub=cv.copy();c2a(sub);cv[mk]=sub[mk]
    out.paste(Image.fromarray(cv.astype(np.uint8)).resize((O,O),Image.LANCZOS),((j*4+i)*O,0))
out.save('assets/boss/fm_seal.webp',quality=90,method=6);print('ok',out.size)
