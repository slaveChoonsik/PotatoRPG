"""여우 환영이 사라질 때 연기 시트(4칸 가로, 투명 PNG) → assets/boss/fm_smoke.webp (256칸 4개)
칸은 가로 4등분 그대로(크기 변화가 연출이라 가운데만 맞춤). 바탕이 흰색이라 묻은 옅은 흰 안개(밝고 채도 낮은 반투명)는 줄임.
사용: python3 tools/foxmid/smoke.py 원본.png"""
import sys,numpy as np
from PIL import Image
a=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(np.float32)
H,W=a.shape[:2];cw=W/4;C=int(cw);O=256
f=a[...,:3];mx=f.max(2);mn=f.min(2);A=a[...,3]
# 흰 바탕에서 묻은 흰 기운은 흰색을 빼서(color-to-alpha) 보라·분홍만 남김: 3·4칸은 전부, 1·2칸은 반투명 가장자리만(가운데 흰 불빛은 남김)
k=np.clip((255-f).max(2)/255*1.6,0,1);cols=np.arange(W)[None,:].repeat(H,0);m=(cols>=W/2)|(A<220)
for ch in range(3):f[...,ch]=np.where(m&(k>.02),np.clip((f[...,ch]-255*(1-k))/np.maximum(k,.02),0,255),f[...,ch])
A=np.where(m,A*k,A);A[A<12]=0;a[...,:3]=f;a[...,3]=A
ys,xs=np.where(A>30);cy=int((ys.min()+ys.max())/2)
out=Image.new('RGBA',(O*4,O))
for i in range(4):
    x0=int(i*cw);c=np.zeros((C,C,4),np.float32);y0=cy-C//2
    sl=a[max(0,y0):y0+C,x0:x0+C];c[max(0,-y0):max(0,-y0)+sl.shape[0],:sl.shape[1]]=sl
    out.paste(Image.fromarray(c.astype(np.uint8)).resize((O,O),Image.LANCZOS),(i*O,0))
out.save('assets/boss/fm_smoke.webp',quality=90,method=6);print('ok',out.size)
