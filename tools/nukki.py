"""누끼 정리 (2026-12-30) — 그림 크기·칸은 그대로 두고 알파만 손본다. 몇 번 돌려도 결과가 거의 같다.
 1 먼지: 그림에서 3px 넘게 떨어진 아주 희미한 알파(<25) — 네모 자국 같은 것
 2 흰 테두리: 투명한 곳과 어두운 외곽선 사이에 낀 밝은 무채색 띠(바깥에서 안쪽으로 따라가 외곽선을 만나야 지움)
   · 몸 안쪽 깊이까지 이어진 밝은 덩어리(흰 옷·날개·칼날)는 지킴
 3 띠 사이 반투명 줄무늬, 외딴 점, 지운 곳 옆 가는 흰 부스러기
 4 --edge: 그림 테두리에 닿은 작은 떨어진 조각(옆 그림 조각·잘린 장식) 지우기
사용: python3 tools/nukki.py 목록.txt [--write] [--edge 목록2.txt]
      목록은 assets/... 경로 한 줄에 하나. --write 없으면 통계만."""
import sys,os,json,numpy as np,cv2
from multiprocessing import Pool
from scipy import ndimage as nd
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')+'/'
def load(p):
    im=cv2.imread(ROOT+p,cv2.IMREAD_UNCHANGED)
    if im.ndim==2: im=cv2.cvtColor(im,cv2.COLOR_GRAY2BGRA)
    if im.shape[2]==3: return None
    return im
def fringe(im,fx=False):
    a=im[...,3].astype(np.int32); bgr=im[...,:3].astype(np.int32)
    mn=bgr.min(2); mx=bgr.max(2); lum=bgr[...,0]*.114+bgr[...,1]*.587+bgr[...,2]*.299
    solid=a>=40
    st={}
    kill=np.zeros(a.shape,bool); hazek=np.zeros(a.shape,bool)
    # 1 먼지
    if not fx:
        near=cv2.dilate(solid.astype(np.uint8),np.ones((5,5),np.uint8))>0
        near=cv2.dilate(solid.astype(np.uint8),np.ones((7,7),np.uint8))>0
        m=(a>0)&(a<25)&~near; hazek|=m; st['haze']=int(m.sum())
    for it in range(3):
        solid=(a>=40)&~kill
        # 깊이(투명에서 얼마나 안쪽인지)와 안쪽 방향
        dT=nd.distance_transform_edt(solid).astype(np.float32)
        ds=cv2.GaussianBlur(dT,(5,5),1.2)
        gy,gx=np.gradient(ds); gn=np.sqrt(gx*gx+gy*gy)+1e-6; ux=gx/gn; uy=gy/gn
        light=solid&(mn>=150)&(((mx-mn)<=30)|((a<230)&((mx-mn)<=55)))
        dark=(a>=170)&(lum<115)
        H,W=a.shape
        ys,xs=np.nonzero(light&(dT<=12)); f=np.zeros(a.shape,bool)
        if len(ys):
            deep=dT[ys,xs]; semi=a[ys,xs]<230
            lim=np.where(semi,12,3)
            ok=(deep<=lim)
            ys,xs,lim=ys[ok],xs[ok],lim[ok]
            hit=np.zeros(len(ys),bool); alive=np.ones(len(ys),bool)
            for k in range(1,13):
                yy=np.clip(np.round(ys+uy[ys,xs]*k).astype(int),0,H-1); xx=np.clip(np.round(xs+ux[ys,xs]*k).astype(int),0,W-1)
                act=alive&(k<=lim+1)
                d=dark[yy,xx]; l=light[yy,xx]
                hit|=act&d
                alive&=act&l&~d
            # 바깥쪽(투명 쪽)으로 가다 어두운 선을 먼저 만나면 그건 테두리가 아니라 그림 안쪽(예: 펌프 뚜껑)
            outer_dark=np.zeros(len(ys),bool); gone=np.zeros(len(ys),bool)
            darkw=(a>=60)&(lum<130)
            for k in range(1,5):
                yy=np.clip(np.round(ys-uy[ys,xs]*k).astype(int),0,H-1); xx=np.clip(np.round(xs-ux[ys,xs]*k).astype(int),0,W-1)
                outer_dark|=~gone&darkw[yy,xx]
                gone|=a[yy,xx]<40
            hit&=~outer_dark
            f=np.zeros(a.shape,bool); f[ys[hit],xs[hit]]=True
            # 몸 안쪽 깊이까지 이어진 밝은 덩어리(흰 옷·날개·칼날)는 지키기
            lightE=cv2.erode(light.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)
            lab0,n0=nd.label(lightE,structure=np.ones((3,3)))
            if n0:
                deep=((dT>6)&(a>=230))|(dT>14)
                dc=nd.maximum(deep,lab0,np.arange(n0+1)).astype(bool); dc[0]=False
                prot=cv2.dilate(dc[lab0].astype(np.uint8),np.ones((5,5),np.uint8)).astype(bool)
                f&=~prot
            # 띠가 투명한 곳과 이어져 있어야 함(바깥쪽에서부터)
            lab,n=nd.label(f,structure=np.ones((3,3)))
            if n:
                outer=cv2.dilate((~solid).astype(np.uint8),np.ones((3,3),np.uint8))>0
                good=np.zeros(n+1,bool); good[np.unique(lab[f&outer])]=True; good[0]=False
                f=good[lab]
            pass
        kill|=f; st['band']=st.get('band',0)+int(f.sum())
        if not f.any(): break
    # 남은 가는 흰 부스러기: 지운 곳 옆, 투명 옆, 어두운 외곽선 3px 안, 두께 1~2px
    if kill.any():
        u8=lambda m:m.astype(np.uint8)
        D=lambda m,k:cv2.dilate(u8(m),np.ones((k,k),np.uint8)).astype(bool)
        sol=(a>=40)&~kill
        lightm=sol&(mn>=150)&((mx-mn)<=30)
        thin=lightm&~D(cv2.erode(u8(lightm),np.ones((3,3),np.uint8)).astype(bool),3)
        dark=(a>=170)&(lum<115)&~kill
        m=thin&D(kill,5)&D(~sol,3)&D(dark,7)
        kill|=m; st['sliver']=int(m.sum())
    # 4 외딴 점
    if not fx:
        sm=(a>=40)&~kill
        lab,n=nd.label(sm,structure=np.ones((3,3)))
        if n:
            sz=np.bincount(lab.ravel()); mxa=nd.maximum(a,lab,np.arange(n+1))
            bad=(sz<=3)&(mxa<200); bad[0]=False
            m=bad[lab]
            near=cv2.dilate((sm&~m).astype(np.uint8),np.ones((7,7),np.uint8))>0
            m&=~near; kill|=m; st['dot']=int(m.sum())
    # 지운 띠 사이에 남은 반투명 줄무늬: 진한 픽셀(>=230)에 붙지 않은 반투명은 같이 지움
    if kill.any():
        hard=cv2.dilate(((a>=230)&~kill).astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)
        for _ in range(4):
            k2=(a>0)&(a<230)&(mn>=120)&((mx-mn)<=60)&~kill&~hard&cv2.dilate(kill.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)
            if not k2.any(): break
            kill|=k2
        st['streak']=int(k2.sum()) if 'k2' in dir() else 0
        lab,n=nd.label((a>=40)&~kill,structure=np.ones((3,3)))
        if n:
            sz=np.bincount(lab.ravel()); sz[0]=99
            small=sz[lab]<=8
            touch=cv2.dilate(kill.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)
            kl=small&(lab>0)
            # 지운 곳 옆에 새로 생긴 외톨이 조각만
            ids=np.unique(lab[kl&touch]); m=np.isin(lab,ids[ids>0])&kl
            kill|=m
    # 지운 띠 옆 희미한 알파 꼬리도 정리
    if kill.any():
        tail=(a>0)&(a<60)&cv2.dilate(kill.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)&(~cv2.dilate(((a>=60)&~kill).astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool))
        kill|=tail
    kill|=hazek
    out=im.copy(); out[kill,3]=0
    out[kill,:3]=0
    st['n']=int(kill.sum())
    return out,st
def edgefrag(im):
    a=im[...,3];H,W=a.shape
    lab,n=nd.label(a>=40,structure=np.ones((3,3)))
    if n<2: return np.zeros(a.shape,bool)
    sz=np.bincount(lab.ravel());sz[0]=0;big=sz.max();bi=sz.argmax()
    e=np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])
    ids=[c for c in np.unique(e[e>0]) if c!=bi and sz[c]<min(big*0.03,800)]
    if not ids: return np.zeros(a.shape,bool)
    m=np.isin(lab,ids)
    m=cv2.dilate(m.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)&((a<40)|m)
    m&=~(lab==bi)
    return m
def save(im,dst):
    ext=dst.rsplit('.',1)[1].lower()
    if ext=='webp':
        from PIL import Image
        Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGRA2RGBA)).save(dst,'WEBP',quality=95,method=6)
    else: cv2.imwrite(dst,im,[cv2.IMWRITE_PNG_COMPRESSION,9])
def job(args):
    p,od,fx,edge=args
    try:
        im=load(p)
        if im is None: return p,{'skip':'noalpha'}
        out,st=fringe(im,fx)
        if edge:
            m=edgefrag(out);out[m,3]=0;out[m,:3]=0;st['edge']=int(m.sum());st['n']+=st['edge']
        if st['n'] and od:
            dst=os.path.join(od,p); os.makedirs(os.path.dirname(dst),exist_ok=True); save(out,dst)
        return p,st
    except Exception as e:
        return p,{'err':str(e)}
if __name__=='__main__':
    L=[l.strip() for l in open(sys.argv[1]) if l.strip()]
    E=set()
    if '--edge' in sys.argv: E=set(l.strip() for l in open(sys.argv[sys.argv.index('--edge')+1]) if l.strip()); L+= [p for p in sorted(E) if p not in L]
    od=ROOT if '--write' in sys.argv else (sys.argv[sys.argv.index('--out')+1] if '--out' in sys.argv else None)
    with Pool(4) as P: R=P.map(job,[(p,od,p.startswith(('assets/fx/','assets/ufx/')),p in E) for p in L],chunksize=4)
    for p,s in R:
        if s.get('n') or s.get('err'): print(p,s)
