import numpy as np, cv2, json
from collections import deque
from scipy import ndimage as ni
def rd(i): return cv2.cvtColor(cv2.imread('src/%02d.png'%i),cv2.COLOR_BGR2RGB)
def cyan(a):
    a=a.astype(int); r,g,b=a[...,0],a[...,1],a[...,2]; return (b>200)&(g>170)&(r<170)&(g>r+40)
def portal(img,x,y):
    c=cyan(img[y-90:y+70,x-80:x+80]); ys,xs=np.where(c); yb=ys.max(); sel=ys>yb-45
    return int(xs[sel].mean())+x-80, int(ys[sel].mean())+y-90
# 층: (그림, 마스크, 입구 대략, 출구 대략)
F=[(1,2,(219,811),(1333,308)),(3,4,(1342,800),(218,164)),(5,6,(231,831),(1249,477)),
   (7,8,(1331,262),(767,864)),(9,10,(768,170),(200,788)),(11,12,(771,822),None)]
out={};pz={}
for fl,(im,mk,st,ex) in enumerate(F,1):
    img=rd(im);a=rd(mk).astype(int)
    gm=((a[...,1]>a[...,0]+60)&(a[...,1]>140)).astype(np.float32)
    gcell=cv2.resize(gm,(48,32),interpolation=cv2.INTER_AREA); g=gcell>.5
    st=portal(img,*st); exr=portal(img,*ex) if ex else None
    def near(pt):
        cx,cy=pt[0]/32,pt[1]/32;best=None
        for y in range(32):
            for x in range(48):
                if g[y,x]:
                    d=(x+.5-cx)**2+(y+.5-cy)**2
                    if best is None or d<best[0]: best=(d,x,y)
        return best[1],best[2],best[0]**.5
    sx,sy,sd=near(st)
    if exr: ex_,ey_,ed=near(exr)
    else: ex_,ey_,ed=24,14,0
    seen=np.zeros_like(g); q=deque([(sx,sy)]); seen[sy,sx]=1
    while q:
        x,y=q.popleft()
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=x+dx,y+dy
            if 0<=X<48 and 0<=Y<32 and g[Y,X] and not seen[Y,X]: seen[Y,X]=1; q.append((X,Y))
    dropped=int(g.sum()-seen.sum()); g=seen.astype(bool)
    out[str(fl)]={'W':48,'H':32,'g':[''.join('1' if v else '0' for v in r) for r in g],'st':[sx,sy],'ex':[ex_,ey_]}
    if exr: pz[fl]=[round(exr[0]/32,2),round(exr[1]/32,2),1.5,1.0]
    print(fl,'walk',int(g.sum()),'dropped',dropped,'st',(sx,sy),round(sd,2),'ex',(ex_,ey_),round(ed,2),'reach',bool(g[ey_,ex_]),'stpx',st,'expx',exr)
    v=img.copy();G=cv2.resize(g.astype(np.uint8),(1536,1024),interpolation=cv2.INTER_NEAREST).astype(bool)
    v[G]=(v[G]*.6+np.array([0,255,0])*.4).astype(np.uint8); v[~G]=(v[~G]*.7+np.array([255,0,0])*.3).astype(np.uint8)
    cv2.rectangle(v,(sx*32,sy*32),(sx*32+31,sy*32+31),(0,0,255),4)
    if exr: cv2.ellipse(v,(exr[0],exr[1]),(48,32),0,0,360,(255,255,255),3)
    cv2.imwrite('prev/%02d.jpg'%fl,cv2.cvtColor(cv2.resize(v,(768,512)),cv2.COLOR_RGB2BGR),[cv2.IMWRITE_JPEG_QUALITY,80])
json.dump({'G':out,'PZ':pz},open('grid.json','w'))
