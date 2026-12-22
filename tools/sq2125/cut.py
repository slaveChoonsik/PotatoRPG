import numpy as np
from PIL import Image
from scipy import ndimage as ni
def runs(v):
    r=[];s=None
    for i,x in enumerate(v):
        if x and s is None:s=i
        if not x and s is not None:r.append((s,i));s=None
    if s is not None:r.append((s,len(v)))
    return r
def rows(A,n,th=40):
    """시트를 n줄로: 빈 줄(가로로 아무것도 없는 곳) 중 경계에 가까운 곳으로 자름"""
    occ=(A[...,3]>th).sum(1);H=len(occ);cuts=[0]
    for k in range(1,n):
        c=H*k//n;lo,hi=c-H//(n*3),c+H//(n*3);seg=occ[lo:hi];cuts.append(lo+int(np.argmin(seg)))
    cuts.append(H);return list(zip(cuts[:-1],cuts[1:]))
def cells(B,nb,th=40,amin=600,att=60):
    """한 줄 안에서 몸통(큰 덩어리) nb개를 찾고, 작은 조각(이펙트)은 가장 가까운 몸통에 붙임"""
    m=B[...,3]>th;l,n=ni.label(m,np.ones((3,3)));idx=np.arange(1,n+1)
    area=ni.sum(m,l,idx);sl=ni.find_objects(l)
    order=sorted([i for i in range(n) if area[i]>=amin],key=lambda i:-area[i])
    bodies=[]
    for i in order:
        s=sl[i];cx=(s[1].start+s[1].stop)/2
        # 몸통이 같은 칸에 두 조각으로 나뉜 경우(겹치는 x범위) 합침
        hit=[b for b in bodies if not (s[1].stop<b['x0']-4 or s[1].start>b['x1']+4)]
        if hit and len(bodies)>=nb: hit[0]['ids'].append(i);hit[0]['x0']=min(hit[0]['x0'],s[1].start);hit[0]['x1']=max(hit[0]['x1'],s[1].stop);continue
        if len(bodies)<nb and not hit: bodies.append({'ids':[i],'x0':s[1].start,'x1':s[1].stop,'b':i})
        elif hit: hit[0]['ids'].append(i);hit[0]['x0']=min(hit[0]['x0'],s[1].start);hit[0]['x1']=max(hit[0]['x1'],s[1].stop)
    bodies.sort(key=lambda b:b['x0'])
    for i in range(n):
        if any(i in b['ids'] for b in bodies) or area[i]<6: continue
        s=sl[i]
        if s[1].start==0 or s[1].stop>=m.shape[1]: continue  # 영역 가장자리에 걸친 조각 = 옆 그림;cx=(s[1].start+s[1].stop)/2
        d=[max(0,b['x0']-cx,cx-b['x1']) for b in bodies];j=int(np.argmin(d))
        if d[j]<att: bodies[j]['ids'].append(i)
    out=[]
    for b in bodies:
        mk=np.isin(l,[i+1 for i in b['ids']]);ys,xs=np.where(mk)
        p=B.copy();p[...,3]=np.where(mk,p[...,3],0)
        bm=l==b['b']+1;bys,bxs=np.where(bm)
        out.append(dict(p=p[ys.min():ys.max()+1,xs.min():xs.max()+1],foot=bys.max()-ys.min(),cx=(bxs.min()+bxs.max())/2-xs.min(),bh=bys.max()-bys.min()))
    return out
def tidy(p):
    al=p[...,3].astype(np.float32);al[al<40]=0;al=np.where(al>225,255,al)
    q=p.astype(np.float32);q[...,3]=al;q[...,:3]=np.where(al[...,None]>0,q[...,:3],0);return q
def resize(p,s):
    a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,a*255]);h,w=q.shape[:2];sz=(max(1,round(w*s)),max(1,round(h*s)))
    c=[np.array(Image.fromarray(q[...,i].copy()).resize(sz,Image.LANCZOS)) for i in range(4)]
    al=np.clip(c[3],0,255);al[al<14]=0
    return np.dstack([np.clip(np.where(al>0,c[i]/np.maximum(al/255,1e-3),0),0,255) for i in range(3)]+[al])
def place(fr,CS,sc,foot):
    c=np.zeros((CS,CS,4),np.float32);r=resize(tidy(fr['p']),sc);h,w=r.shape[:2]
    oy=round(CS-foot-fr['foot']*sc);ox=round(CS/2-fr['cx']*sc)
    Y0,X0=max(0,oy),max(0,ox);Y1,X1=min(CS,oy+h),min(CS,ox+w)
    if oy<0 or ox<0 or oy+h>CS or ox+w>CS: print('  넘침',oy,ox,h,w)
    c[Y0:Y1,X0:X1]=r[Y0-oy:Y1-oy,X0-ox:X1-ox];return c
def strip(frames,CS,sc,foot):
    W=Image.new('RGBA',(CS*len(frames),CS))
    for i,f in enumerate(frames): W.paste(Image.fromarray(np.clip(place(f,CS,sc,foot),0,255).astype('uint8')),(i*CS,0))
    return W
