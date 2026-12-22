"""건대부고 보스(선생님) 도트 시트 → assets/school/tboss.png (160px 칸) + tboss_full.png + tboss_face.png
칸: 0~3 서 있기, 4~9 걷기, 10~13 빨간펜 베기, 14~17 OX 가리키기, 18~21 시험지 던지기"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ni
S=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype('float32'); OUT=sys.argv[2]
al=S[...,3]
hard=al>=128; l,n=ni.label(hard,np.ones((3,3))); cnt=ni.sum(hard,l,range(1,n+1)); sl=ni.find_objects(l)
bodies=[k+1 for k in range(n) if cnt[k]>=2500 and sl[k][0].start<930]
bm=np.isin(l,bodies); dist,ind=ni.distance_transform_edt(~bm,return_indices=True)
owner=l[ind[0],ind[1]]; owner[al<60]=0; owner[dist>14]=0
B=sorted(bodies,key=lambda k:(round(sl[k-1][0].start/150),sl[k-1][1].start))
info=[(k,sl[k-1][0].start,sl[k-1][1].start) for k in B]
rows={}
for k,y,x in info: rows.setdefault(min((10,215,420,575,750),key=lambda r:abs(r-y)),[]).append((x,k))
for r in rows: rows[r].sort()
R=[[k for x,k in rows[r]] for r in sorted(rows)]
print([len(r) for r in R])
def piece(k):
    keep=owner==k; ys,xs=np.where(keep); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    a=np.clip((al-60)*255/(200-60),0,255); a[~keep]=0
    q=S[y0:y1,x0:x1].copy(); q[...,3]=a[y0:y1,x0:x1]; q[...,:3]=np.where(q[...,3:]>0,q[...,:3],0)
    bx=float(np.where(l==k)[1].mean())-x0
    return q,bx
def resize(p,s):
    a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,a*255]);h,w=q.shape[:2];sz=(max(1,round(w*s)),max(1,round(h*s)))
    c=[np.array(Image.fromarray(q[...,i].copy()).resize(sz,Image.LANCZOS)) for i in range(4)]
    al_=np.clip(c[3],0,255);al_[al_<10]=0
    return np.dstack([np.clip(np.where(al_>0,c[i]/np.maximum(al_/255,1e-3),0),0,255) for i in range(3)]+[al_])
big=R[0][0]; idle=R[0][1:5]; walk=R[0][5:11]
seq=idle+walk+R[2][0:4]+R[3][0:4]+R[3][4:8]
P=[piece(k) for k in seq]
ih=max(p[0].shape[0] for p in P[:4]); s=min(150/ih,1.0)
for i,(p,bx) in enumerate(P):
    if p.shape[1]*s>158 or p.shape[0]*s>158: print('넘침',i,p.shape)
CELL=160; FOOT=157
strip=np.zeros((CELL,CELL*len(P),4),'float32')
for i,(p,bx) in enumerate(P):
    q=resize(p,s); h,w=q.shape[:2]; ox=int(round(CELL/2-bx*s)); ox=max(1,min(CELL-1-w,ox)); oy=FOOT-h
    strip[oy:oy+h,i*CELL+ox:i*CELL+ox+w]=q
Image.fromarray(np.clip(strip,0,255).astype('uint8')).save(f'{OUT}/tboss.png',optimize=True); print('frames',len(P),'scale',round(s,3))
q,_=piece(big); Image.fromarray(q.astype('uint8')).save(f'{OUT}/tboss_full.png',optimize=True); print('full',q.shape)
# 얼굴: 머리 전체가 들어가게 정사각형
H=q.shape[0]; top=0; side=200; cx=int(np.where(q[:110,:,3]>0)[1].mean())
x0=max(0,cx-side//2); f=q[top:top+side,x0:x0+side]
c=np.zeros((side,side,4),'float32'); c[:f.shape[0],:f.shape[1]]=f
Image.fromarray(resize(c,256/side).astype('uint8')).resize((256,256)).save(f'{OUT}/tboss_face.png'); print('face side',side)
