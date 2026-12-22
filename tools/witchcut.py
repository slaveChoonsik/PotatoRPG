"""EP.05 겨울마녀 장면 도트 → assets/ep5/witch.webp (칸 300×232) + 얼굴 assets/ep5/wf0~4.png
사용: python3 tools/witchcut.py 장면시트.png 대화시트.png   (원본 시트는 저장소에 없음 — 사용자가 보낸 그림)
칸 순서는 26j-ep5.js 의 WTP 표와 같다."""
import sys
from PIL import Image
import numpy as np
from scipy import ndimage as ni
A,B=[np.array(Image.open(p).convert('RGBA')).astype('float32') for p in sys.argv[1:3]]
def runs(v):
    r=[];s=None
    for i,x in enumerate(v):
        if x and s is None:s=i
        if not x and s is not None:r.append((s,i));s=None
    if s is not None:r.append((s,len(v)))
    return r
def clean(p,fx=False):
    al=p[...,3].copy();al[al<(34 if fx else 48)]=0
    m=al>0;l,n=ni.label(m,np.ones((3,3)))
    if n:
        c=ni.sum(m,l,range(1,n+1));big=int(np.argmax(c))+1
        keep=(l==big)
        if fx: keep|=np.isin(l,1+np.where(c>120)[0])   # 시전 칸: 눈꽃·빛 조각은 살림
        else:
            near=ni.binary_dilation(l==big,iterations=6)
            for i in np.where(c>60)[0]:
                if (near&(l==i+1)).any(): keep|=(l==i+1)          # 본체에 붙은 작은 조각(머리카락 끝 등)만 살림
        al=np.where(keep,al,0)
    al=np.where(al>225,255,al)
    q=p.copy();q[...,3]=al;q[...,:3]=np.where(al[...,None]>0,q[...,:3],0);return q
def resize(p,s):  # 알파를 곱한 상태로 줄여 테두리에 검은색이 번지지 않게
    a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,a*255]);h,w=q.shape[:2];sz=(max(1,round(w*s)),max(1,round(h*s)))
    c=[np.array(Image.fromarray(q[...,i].copy()).resize(sz,Image.LANCZOS)) for i in range(4)]
    al=np.clip(c[3],0,255);al[al<12]=0
    return np.dstack([np.clip(np.where(al>0,c[i]/np.maximum(al/255,1e-3),0),0,255) for i in range(3)]+[al])
def cells(S,y0,y1):
    m=S[y0:y1,:,3]>110;l,n=ni.label(m);c=ni.sum(m,l,range(1,n+1));m=np.isin(l,1+np.where(c>400)[0])
    return [(x0,x1) for x0,x1 in runs(m.sum(0)>0) if x1-x0>60]
CW,CH,FOOT=300,232,226
SC=.86   # 원본 → 칸 (서 있는 키 약 210px → 180px)
out=[];names=[]
def add(S,y0,y1,tag,fx=()):
    xs=cells(S,y0,y1)
    for i,(x0,x1) in enumerate(xs):
        L=max(0,x0-14);R_=min(S.shape[1],x1+14)
        p=clean(S[y0:y1,L:R_],i in fx);ys=np.where(p[...,3].sum(1)>0)[0];bot=ys.max()
        r=resize(p[:bot+1],SC);c=np.zeros((CH,CW,4),'float32');h,w=r.shape[:2]
        oy=FOOT-h;ox=(CW-w)//2;Y0=max(0,oy);X0=max(0,ox);c[Y0:oy+h,X0:ox+w]=r[Y0-oy:,X0-ox:][:CH-Y0,:CW-X0]
        if oy<0 or ox<0: print('칸보다 큼',tag,i,h,w)
        out.append(Image.fromarray(np.clip(c,0,255).astype('uint8')));names.append(f'{tag}{i}')
add(A,0,238,'throne');add(A,240,476,'rise');add(A,478,692,'cast',fx=(2,3));add(A,695,885,'fall');add(A,886,1086,'up')
add(B,4,226,'talk');add(B,228,447,'think');add(B,448,657,'laugh');add(B,658,878,'pose')
W=Image.new('RGBA',(CW*len(out),CH))
for i,c in enumerate(out): W.paste(c,(i*CW,0))
W.save('assets/ep5/witch.webp',quality=92,alpha_quality=100,method=6);print(len(out),' '.join(f'{i}:{n}' for i,n in enumerate(names)))
# 얼굴 5개: 기본 · 눈웃음 · 놀람 · 생각 · 무표정
for n,(x0,x1) in enumerate(cells(B,884,1022)):
    p=clean(B[880:1024,max(0,x0-8):x1+8]);ys,xs=np.where(p[...,3]>0);p=p[ys.min():ys.max()+1,xs.min():xs.max()+1]
    r=resize(p,min(250/p.shape[1],250/p.shape[0]));c=Image.new('RGBA',(256,256));f=Image.fromarray(r.astype('uint8'));c.paste(f,((256-f.width)//2,256-f.height));c.save(f'assets/ep5/wf{n}.png')
