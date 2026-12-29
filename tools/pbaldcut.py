"""공용 대머리 6명(2026-12-30 사용자): 시트1 = 6칸×4줄(앞·뒤·오른쪽 걷기·얼굴), 시트2 = 얼굴 6칸×4줄(웃음·놀람·슬픔·화남).
→ assets/npc/pb/b{0..5}.webp (200칸 3장: 앞·뒤·옆) + f{k}_{0..4}.png (192: 기본·웃음·놀람·슬픔·화남)
python3 tools/pbaldcut.py 시트1 시트2"""
import sys,os,numpy as np;sys.path.insert(0,os.path.join(os.path.dirname(__file__),'lotte'))
from cutlib import load,clean
from PIL import Image;from scipy import ndimage as nd
OUT='assets/npc/pb';os.makedirs(OUT,exist_ok=True)
def grid(src,nr):
    a=clean(load(src));al=a[...,3]>20;H,W=al.shape
    emp=~al.any(1);bands=[];y=0
    while y<H:
        if not emp[y]:
            y0=y
            while y<H and not emp[y]:y+=1
            if y-y0>40:bands.append((y0,y))
        y+=1
    assert len(bands)==nr,bands
    rows=[]
    for (y0,y1) in bands:
        b=np.zeros_like(al);b[y0:y1]=al[y0:y1];ll,nn=nd.label(b);big=[(i+1,s) for i,s in enumerate(nd.find_objects(ll)) if (ll[s]==i+1).sum()>3000];big.sort(key=lambda t:t[1][1].start)
        assert len(big)==6,(len(big),y0);cen=[(s[1].start+s[1].stop)/2 for _,s in big];g=[np.zeros_like(al) for _ in big]
        for j in range(1,nn+1):
            m=ll==j
            if m.sum()<15:continue
            g[int(np.argmin([abs(nd.center_of_mass(m)[1]-c) for c in cen]))]|=m
        rows.append(g)
    return a,rows
def crop(a,m):ys,xs=np.where(m);p=a[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();p[...,3]=np.where(m[ys.min():ys.max()+1,xs.min():xs.max()+1],p[...,3],0);return p,ys.min(),xs.min()
a,R=grid(sys.argv[1],4);b,R2=grid(sys.argv[2],4);C=200
for k in range(6):
    ys,_=np.where(R[0][k]);sc=172/(ys.max()-ys.min()+1);st=Image.new('RGBA',(C*3,C))
    for i in range(3):
        m=R[i][k];p,y0,x0=crop(a,m);lb,kk=nd.label(m);bg=np.argmax(nd.sum(m,lb,range(1,kk+1)))+1;yy,xx=np.where(lb==bg);low=xx[yy>yy.max()-(yy.max()-yy.min())*.4]
        cx=(np.percentile(low,5)+np.percentile(low,95))/2-x0;q=Image.fromarray(p).resize((round(p.shape[1]*sc),round(p.shape[0]*sc)),Image.LANCZOS)
        ox=max(0,min(C-q.width,int(round(C/2-cx*sc))));oy=int(round(C-6-(yy.max()-y0+1)*sc));st.alpha_composite(q,(i*C+ox,max(0,oy)))
    st.save(f'{OUT}/b{k}.webp',lossless=True)
    for j,(src,m) in enumerate([(a,R[3][k])]+[(b,R2[r][k]) for r in range(4)]):
        p,_,_=crop(src,m);h,w=p.shape[:2];sd=max(w,h);sq=Image.new('RGBA',(sd,sd));sq.alpha_composite(Image.fromarray(p),((sd-w)//2,0));sq.resize((192,192),Image.LANCZOS).save(f'{OUT}/f{k}_{j}.png')
print('ok')
