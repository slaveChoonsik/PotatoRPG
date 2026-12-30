"""흰·체크무늬 바탕(투명 아님)으로 온 그림의 바탕 지우기.
- unbg: 바깥 테두리에서 번지는 '거의 흰·회색' 칸 + (islands) 400px 넘는 닫힌 흰 칸을 바탕으로 봄 → 이펙트 그림용
- unbg_char: 테두리에서 번지는 칸 + 캐릭터 모양 마스크(isnet-anime)가 낮은 닫힌 흰 칸(후광·지팡이 고리 안쪽) → 흰 머리·옷이 있는 캐릭터용
바탕과 맞닿은 3px 띠는 흰색을 빼서 반투명으로 풀어 줌(흰 테두리가 안 남게)."""
import numpy as np
from scipy import ndimage as nd
def _cand(a,lo,sat):
    f=a[...,:3].astype(np.float32);mx=f.max(2);mn=f.min(2);return (mn>=lo)&(mx-mn<=sat)
def finish(a,bg,band=3,bgc=251.0):
    a=a[...,:3].astype(np.float32)
    al=np.where(bg,0,255).astype(np.float32)
    d=nd.distance_transform_edt(~bg);rim=(~bg)&(d<=band)
    ka=np.clip((bgc-a).max(2)/bgc*1.6,0,1)
    al[rim]=np.minimum(al[rim],ka[rim]*255)
    out=a.copy();m=rim&(ka>0.02)
    for c in range(3):out[...,c][m]=np.clip((a[...,c][m]-(1-ka[m])*bgc)/np.maximum(ka[m],.02),0,255)
    al[al<24]=0
    return np.dstack([out,al]).astype(np.uint8)
def edgebg(a,lo,sat,islands):
    cand=_cand(a,lo,sat);lab,n=nd.label(cand)
    edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(edge))
    if islands and n:
        sz=nd.sum(np.ones(lab.shape),lab,range(1,n+1));bg|=np.isin(lab,np.where(sz>=400)[0]+1)
    return bg,lab,n
def unbg(a,lo=232,sat=14,islands=True):
    bg,_,_=edgebg(a,lo,sat,islands);return finish(a,bg)
def isnet(rgb,model='/root/.rembg/models/isnet-anime/isnet-anime.onnx'):
    import onnxruntime as ort
    from PIL import Image
    h,w=rgb.shape[:2];m=max(h,w);c=np.full((m,m,3),255,np.uint8);c[(m-h)//2:(m-h)//2+h,(m-w)//2:(m-w)//2+w]=rgb[...,:3]
    x=(np.array(Image.fromarray(c).resize((1024,1024),Image.LANCZOS)).astype('float32')/255-np.array([.485,.456,.406],'float32')).transpose(2,0,1)[None].astype('float32')
    s=ort.InferenceSession(model,providers=['CPUExecutionProvider']);o=s.run(None,{s.get_inputs()[0].name:x})[0][0,0];o=(o-o.min())/(o.max()-o.min()+1e-6)
    M=np.array(Image.fromarray((o*255).astype('uint8')).resize((m,m),Image.LANCZOS)).astype('float32')/255
    return M[(m-h)//2:(m-h)//2+h,(m-w)//2:(m-w)//2+w]
def unbg_char(a,lo=232,sat=14):
    bg,lab,n=edgebg(a,lo,sat,False);M=isnet(a[...,:3])
    if n:
        mean=nd.mean(M,lab,range(1,n+1));sz=nd.sum(np.ones(lab.shape),lab,range(1,n+1))
        bg|=np.isin(lab,np.where((mean<.35)&(sz>=12))[0]+1)
    return finish(a,bg)
def unbg_fx(a,lo=232,sat=14,band=6,pocket=None,pa=1.0):
    """빛·불꽃 이펙트: 테두리에서 번지는 바탕만 지우고 닫힌 흰 칸(불꽃 심지·부적 종이)은 남김.
    pocket(둘레 평균색→참)이 주어지면 그 닫힌 칸은 '빛 안의 빈틈'으로 보고 둘레 색으로 반투명하게 채움.
    바탕과 맞닿은 6px 띠는 흰색을 빼서 빛 번짐처럼 풀어 줌."""
    bg,lab,n=edgebg(a,lo,sat,False)
    r=finish(a,bg,band=band)
    if pocket and n:
        f=a[...,:3].astype(np.float32)
        for i in range(1,n+1):
            m=lab==i
            if bg[m].any() or m.sum()<12:continue
            ring=nd.binary_dilation(m,iterations=3)&~m
            if not ring.any():continue
            rc=f[ring].mean(0)
            if pocket(rc):
                r[...,:3][m]=rc.astype(np.uint8);r[...,3][m]=int(np.clip((252-rc.min())/252*1.6,0,1)*255*pa)
    return r
def fillholes(r,cols=4,rows=2,maxa=2500):
    """칸마다, 칸 테두리에 안 닿는 작은 투명 구멍(빛 안의 빈틈)을 둘레 색으로 반투명하게 채움"""
    H,W=r.shape[:2]
    for j in range(rows):
        for i in range(cols):
            y0,y1,x0,x1=j*H//rows,(j+1)*H//rows,i*W//cols,(i+1)*W//cols;c=r[y0:y1,x0:x1]
            z=c[...,3]==0;lab,n=nd.label(z)
            if not n:continue
            edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))
            sz=nd.sum(np.ones(lab.shape),lab,range(1,n+1))
            for k in range(1,n+1):
                if k in edge or sz[k-1]>maxa:continue
                m=lab==k;ring=nd.binary_dilation(m,iterations=2)&~m
                if not ring.any():continue
                c[...,:3][m]=c[...,:3][ring].mean(0).astype(np.uint8);c[...,3][m]=int(c[...,3][ring].mean()*.9)
    return r
def hullfill(r,box,close=14,sig=7):
    """box 칸 안: 그림 덩어리(닫기 → 안쪽 채우기) 안쪽의 옅은 얼룩(바탕이 비치던 곳)을 둘레의 진한 빛 색으로 번지게 채움(부적 원 안)"""
    x0,y0,x1,y1=box;c=r[y0:y1,x0:x1];m=c[...,3]>60
    m2=nd.binary_closing(m,structure=np.ones((3,3)),iterations=close)
    ins=nd.binary_erosion(nd.binary_fill_holes(m2),iterations=3)
    w=(c[...,3]>=230).astype(np.float32)
    tgt=ins&(c[...,3]<230)
    if tgt.any() and w.sum():
        W=nd.gaussian_filter(w,sig)+1e-6
        for k in range(3):
            v=nd.gaussian_filter(c[...,k].astype(np.float32)*w,sig)/W;c[...,k][tgt]=np.clip(v[tgt],0,255).astype(np.uint8)
        c[...,3][tgt]=np.maximum(c[...,3][tgt],np.clip(W[tgt]*255*1.2,0,255).astype(np.uint8))
    return r
