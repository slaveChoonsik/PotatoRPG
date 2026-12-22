"""건대부고 일반몹 12종: 시트 → 120px 칸 7개(0~3 걷기, 4 놀람, 5 준비, 6 공격) + _full.png
사용: python3 mobcut.py 시트03 시트04 출력폴더"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ni
A=[np.array(Image.open(p).convert('RGBA')).astype('float32') for p in sys.argv[1:3]]; OUT=sys.argv[3]
NAMES=[['flask','tray','mop','ball','piano','ruler'],['desk','bag','chalk','tbook','bell','shoe']]
ANCH=[[110,280,410,535,670,800,930,1065,1320,1465],[115,315,440,560,705,835,965,1110,1315,1460]]
RH=1024/6
def resize(p,s):
    a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,a*255]);h,w=q.shape[:2];sz=(max(1,round(w*s)),max(1,round(h*s)))
    c=[np.array(Image.fromarray(q[...,i].copy()).resize(sz,Image.LANCZOS)) for i in range(4)]
    al=np.clip(c[3],0,255);al[al<10]=0
    return np.dstack([np.clip(np.where(al>0,c[i]/np.maximum(al/255,1e-3),0),0,255) for i in range(3)]+[al])
def rowframes(S,r,anch):
    H,W=S.shape[:2]; rc=r*RH+RH/2; Y0=max(0,int(rc-RH*1.0)); Y1=min(H,int(rc+RH*1.0))
    m=np.zeros((H,W),bool); m[Y0:Y1]=S[Y0:Y1,:,3]>=60
    l,n=ni.label(m,np.ones((3,3))); idx=list(range(1,n+1)); cnt=ni.sum(m,l,idx); com=ni.center_of_mass(m,l,idx)
    C=[dict(k=k,n=c,cy=cm[0],cx=cm[1]) for k,c,cm in zip(idx,cnt,com)]
    # 본체: 행 가운데 근처의 큰 덩어리
    big=sorted([c for c in C if c['n']>=1500 and abs(c['cy']-rc)<RH*.45],key=lambda c:c['cx'])
    out={}
    for b in big:
        j=min(range(len(anch)),key=lambda j:abs(anch[j]-b['cx']))
        if j in out and out[j]['n']>b['n']: continue
        out[j]=b
    res={}
    for j,b in out.items():
        keep=(l==b['k']); near=ni.binary_dilation(keep,iterations=5)
        for c in C:
            if c is b or c['n']<12 or any(c is o for o in out.values()): continue
            if j==0 and c['n']>=400: continue
            if abs(c['cx']-b['cx'])<130 and (near&(l==c['k'])).any(): keep|=(l==c['k'])
        ys,xs=np.where(keep)
        if ys.min()<=Y0 or ys.max()>=Y1-1: print('   세로로 잘림',r,j)
        al=np.where(keep,S[...,3],0); al=np.clip((al-60)*255/(200-60),0,255); al[~keep]=0
        y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        p=S[y0:y1,x0:x1].copy(); p[...,3]=al[y0:y1,x0:x1]; p[...,:3]=np.where(p[...,3:]>0,p[...,:3],0)
        res[j]=(p,float(np.where(l==b['k'])[1].mean())-x0,x1-x0)
    return res
def fulls(S):
    al=S[...,3]; H,W=al.shape; X=W
    for th in (128,180,220,245):
        hard=al[:,:X]>=th; l,n=ni.label(hard,np.ones((3,3))); sl=ni.find_objects(l)
        if all(s_[0].stop-s_[0].start<240 for s_ in sl if s_[1].start<240): break
    print('  full threshold',th)
    cnt=ni.sum(hard,l,range(1,n+1)); com=ni.center_of_mass(hard,l,range(1,n+1))
    big=[k+1 for k in range(n) if cnt[k]>=1500]
    soft=al[:,:X]>=60
    # 부드러운 테두리 픽셀은 가장 가까운 큰 덩어리에 붙임 (작은 조각은 그 덩어리에 가까울 때만)
    bigm=np.isin(l,big); dist,ind=ni.distance_transform_edt(~bigm,return_indices=True)
    owner=l[ind[0],ind[1]]; owner[~soft]=0; owner[dist>30]=0
    out=[]
    for r in range(6):
        rc=r*RH+RH/2; k=min([k for k in big if com[k-1][1]<240],key=lambda k:abs(com[k-1][0]-rc))
        keep=owner==k
        ys,xs=np.where(keep); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        a2=np.where(keep,al[:,:X],0).astype('float32'); a2=np.clip((a2-60)*255/(200-60),0,255); a2[~keep]=0
        q=S[y0:y1,x0:x1].copy(); q[...,3]=a2[y0:y1,x0:x1]; q[...,:3]=np.where(q[...,3:]>0,q[...,:3],0); out.append(q)
        print('  full',r,'size',int(cnt[k-1]),'box',(x0,y0,x1,y1))
    return out
CELL=120; FOOT=117
for si,S in enumerate(A):
    FU=fulls(S)
    for r in range(6):
        nm=NAMES[si][r]; R=rowframes(S,r,ANCH[si])
        iw=np.median([R[j][2] for j in (1,2,3) if j in R])
        fr=[]
        for j in [1,2,3,4,5,6,7]:
            f=R.get(j)
            if f is None or f[2]>iw*1.45:
                print('  ',nm,'칸',j,'없음/효과가 넓어 앞 칸 사용' if f is None else f'효과가 넓음 {f[2]} vs {iw:.0f} → 앞 칸 사용'); f=fr[-1]
            fr.append(f)
        ih=max(f[0].shape[0] for f in fr[:4]); iw2=max(f[0].shape[1] for f in fr[:4])
        s=min(92/ih,112/iw2)
        for i in range(4,7):
            h,w=fr[i][0].shape[:2]
            if h*s>116 or w*s>116: print('  ',nm,'칸',i+1,'크기가 넘쳐 앞 칸 사용'); fr[i]=fr[i-1]
        mh=max(f[0].shape[0] for f in fr); mw=max(f[0].shape[1] for f in fr)
        strip=np.zeros((CELL,CELL*len(fr),4),'float32')
        for i,(p,bx,_) in enumerate(fr):
            q=resize(p,s); h,w=q.shape[:2]; ox=int(round(CELL/2-bx*s)); ox=max(2,min(CELL-2-w,ox)); oy=FOOT-h
            strip[oy:oy+h,i*CELL+ox:i*CELL+ox+w]=q
        Image.fromarray(np.clip(strip,0,255).astype('uint8')).save(f'{OUT}/{nm}.png',optimize=True)
        p=FU[r]; q=resize(p,min(150/p.shape[0],150/p.shape[1]))
        Image.fromarray(np.clip(q,0,255).astype('uint8')).save(f'{OUT}/{nm}_full.png',optimize=True)
        print(nm,'scale',round(s,3),'idleH',ih,'maxH',mh,'maxW',mw,'frames',sorted(R))
