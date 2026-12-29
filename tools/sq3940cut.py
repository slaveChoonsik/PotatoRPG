"""서브퀘 #39·#40 대머리 시트(2026-12-30 사용자, 4칸×3줄: 1~2줄 전신 8개, 3줄 얼굴 4개) → 전신 200칸 8개 + 얼굴 192.
python3 tools/sq3940cut.py 시트.png 출력폴더"""
import sys,os,numpy as np;sys.path.insert(0,os.path.join(os.path.dirname(__file__),'lotte'))
from cutlib import load,clean
from PIL import Image;from scipy import ndimage as nd
src,out=sys.argv[1],sys.argv[2];os.makedirs(out,exist_ok=True)
a=clean(load(src));al=a[...,3]>20;H,W=al.shape;l,n=nd.label(al)
rows=[];ys=np.where(al.any(1))[0]
# 줄 나누기: 빈 가로줄
emp=~al.any(1);bands=[];y=0
while y<H:
    if not emp[y]:
        y0=y
        while y<H and not emp[y]:y+=1
        if y-y0>40:bands.append((y0,y))
    y+=1
assert len(bands)==3,bands
cells=[]
for (y0,y1) in bands:
    b=np.zeros_like(al);b[y0:y1]=al[y0:y1];ll,nn=nd.label(b);objs=nd.find_objects(ll);big=[(i+1,s) for i,s in enumerate(objs) if (ll[s]==i+1).sum()>3000]
    big.sort(key=lambda t:t[1][1].start);cen=[(s[1].start+s[1].stop)/2 for _,s in big];assert len(big)==4,len(big)
    g=[np.zeros_like(al) for _ in big]
    for j in range(1,nn+1):
        m=ll==j
        if m.sum()<15:continue
        cx=nd.center_of_mass(m)[1];g[int(np.argmin([abs(cx-c) for c in cen]))]|=m
    cells.append([(g[i],big[i]) for i in range(4)])
def crop(m):ys,xs=np.where(m);p=a[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();p[...,3]=np.where(m[ys.min():ys.max()+1,xs.min():xs.max()+1],p[...,3],0);return p,ys.min(),xs.min()
# 전신: 첫 칸(정면) 키를 172로
m0,(lab,s0)=cells[0][0];body=lambda m,s:m[s]  # noqa
ys,_=np.where(cells[0][0][0]);k=172/(ys.max()-ys.min()+1)
C=200;strip=Image.new('RGBA',(C*8,C))
for i in range(8):
    m,(lab,s)=cells[i//4][i%4];p,y0,x0=crop(m)
    # 가운데 = 몸통(가장 큰 덩어리) 아래 40%의 가운데
    lb,kk=nd.label(m);bg=np.argmax(nd.sum(m,lb,range(1,kk+1)))+1;yy,xx=np.where(lb==bg);low=xx[yy>yy.max()-(yy.max()-yy.min())*.4]
    cx=(np.percentile(low,5)+np.percentile(low,95))/2-x0;q=Image.fromarray(p).resize((round(p.shape[1]*k),round(p.shape[0]*k)),Image.LANCZOS)
    ox=int(round(C/2-cx*k));oy=int(round(C-6-(yy.max()-y0+1)*k));ox=max(0,min(C-q.width,ox));assert oy>=0,(i,oy)
    strip.alpha_composite(q,(i*C+ox,oy))
strip.save(os.path.join(out,'bald.webp'),lossless=True)
for i in range(4):
    m,_=cells[2][i];p,y0,x0=crop(m);h,w=p.shape[:2];side=max(w,h);sq=Image.new('RGBA',(side,side));sq.alpha_composite(Image.fromarray(p),((side-w)//2,0))
    sq.resize((192,192),Image.LANCZOS).save(os.path.join(out,f'f{i}.png'))
print('ok',k)
