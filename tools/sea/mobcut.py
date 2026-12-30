"""몽환의 바다(바다) 몹 시트 6장 → 몹 12종 (2026-12-30 사용자 그림)
시트마다 몹 2종, 몹 하나 = 3줄(대기 6 · 맞음 3 · 공격 6), 6칸 격자.
칸 나누기: 빈 가로줄로 6줄을 찾고(붙은 줄은 가장 비는 줄에서 자름), 줄 안에서는 빈 세로줄로 덩어리를 나눠 가로 위치로 칸을 정함
(덩어리 이름표로 나누면 산호 골렘처럼 큰 그림이 옆 칸과 붙어 섞임).
출력: assets/sea/m/키.png (120칸 9장: 0~3 대기·걷기 · 4~7 공격 · 8 맞음, 발 116) + 키_full.png(대기 첫 칸, 키 300)
사용: python3 tools/sea/mobcut.py 원본폴더(mob1~6.png)"""
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
SRC=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),'assets/sea/m/')
KEYS=[('squid','shellcrab'),('kelp','puffer'),('angler','nautilus'),('mermaid','cgolem'),('hermit','nudi'),('tfish','jelly')]
S=120;FOOT=116
def runs(v,mx=2,mn=15):
    z=v<=mx;out=[];i=0;n=len(v)
    while i<n:
        if not z[i]:
            s=i
            while i<n and not z[i]:i+=1
            if i-s>mn:out.append([s,i])
        i+=1
    return out
def rows6(al):
    r=al.sum(1);b=runs(r)
    while len(b)<6:   # 붙은 줄: 가장 긴 띠를 가운데쯤 가장 비는 줄에서 자름
        k=max(range(len(b)),key=lambda j:b[j][1]-b[j][0]);s,e=b[k];m=s+(e-s)//4;c=m+int(np.argmin(r[m:e-(e-s)//4]))
        b[k:k+1]=[[s,c],[c+1,e]]
    return b[:6]
def strip_of(F,s):
    out=Image.new('RGBA',(S*len(F),S))
    for i,(p,bx,_) in enumerate(F):
        sc=s;h,w=p.shape[:2]
        sc=min(sc,(S-4)/w if w*s>S-4 else sc,(FOOT-2)/h if h*s>FOOT-2 else sc)
        q=Image.fromarray(p).resize((max(1,round(w*sc)),max(1,round(h*sc))),Image.LANCZOS)
        ox=int(round(S/2-bx*sc));ox=max(2,min(S-2-q.width,ox));oy=FOOT-q.height
        out.alpha_composite(q,(i*S+ox,max(0,oy)))
    return out
for si,(k1,k2) in enumerate(KEYS):
    a=np.array(Image.open(f'{SRC}/mob{si+1}.png').convert('RGBA'));a[...,3]=np.where(a[...,3]<20,0,a[...,3]);H,W=a.shape[:2];al=a[...,3]>40;cw=W/6
    R=rows6(al);fr={}
    for ri,(y0,y1) in enumerate(R):
        band=al[y0:y1];cols=runs(band.sum(0),1,3);groups={}
        for x0,x1 in cols:
            cx=(x0+x1)/2;groups.setdefault(min(5,int(cx/cw)),[]).append((x0,x1))
        for c,segs in groups.items():
            x0=min(s for s,_ in segs);x1=max(e for _,e in segs)
            m=al[y0:y1,x0:x1];ys,xs=np.where(m);yy0,yy1=ys.min(),ys.max()+1
            p=a[y0+yy0:y0+yy1,x0:x1].copy();mm=m[yy0:yy1]
            l,n=nd.label(mm);sz=nd.sum(mm,l,range(1,n+1));bm=l==1+int(np.argmax(sz))
            by,bx_=np.where(bm);foot=by.max();low=bx_[by>by.max()-(by.max()-by.min())*.3];bxc=(low.min()+low.max())/2
            fr[(ri,c)]=(p,bxc,foot)
    for mi,key in enumerate((k1,k2)):
        g=lambda rr,c:fr.get((mi*3+rr,c))
        idle=[g(0,c) for c in range(6) if g(0,c)]
        ih=max(f[2] for f in idle);iw=max(f[0].shape[1] for f in idle);s=min(86/ih,104/iw)
        pick=[(0,0),(0,1),(0,2),(0,3),(2,1),(2,2),(2,3),(2,4),(1,1)]
        F=[]
        for q in pick:
            f=g(*q) or g(q[0],0) or idle[0];p,bx,ft=f
            F.append((p[:ft+3] if p.shape[0]>ft+3 and q[0]!=2 else p,bx,ft))
        strip_of(F,s).save(OUT+key+'.png')
        p,bx,ft=idle[0];q=Image.fromarray(p[:ft+4]);sc=300/q.height;q.resize((round(q.width*sc),300),Image.LANCZOS).save(OUT+key+'_full.png')
        print(key,'칸',sorted(k for k in fr if k[0]//3==mi),'s',round(s,3))
