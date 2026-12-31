"""여우신 이펙트 9장(FX01~09, 2026-12-31 사용자) → assets/boss/kb_fx01~09.webp (한 줄로 이은 띠, 칸 수는 FXN).
python3 tools/kboss/fx.py 원본폴더(fx01.png~fx09.png)
흰·체크무늬 바탕 → foxmid/bg.py unbg(테두리 번짐 + 닫힌 흰 칸), 검은 바탕(FX03) → 밝기를 알파로(빛 그림이라 그대로 겹쳐 그려도 같게).
칸은 그림을 열·행으로 똑같이 나눔(원본 칸 안의 자리 그대로 → 장면이 흔들리지 않음). 긴 쪽 MAXW 로 줄임."""
import sys,os,numpy as np
from PIL import Image
sys.path.insert(0,os.path.join(os.path.dirname(__file__),'..','foxmid'))
from bg import unbg
src=sys.argv[1];out=sys.argv[2] if len(sys.argv)>2 else 'assets/boss'
FXN={1:(4,2),2:(4,1),3:(4,2),4:(4,1),5:(3,2),6:(3,2),7:(4,1),8:(6,1),9:(6,1)}
MAXW={1:256,2:360,3:300,4:360,5:420,6:360,7:400,8:420,9:480}
ISL={5}
BLOB={4,6,8,9}
BOT={4,8}   # 바닥 원이 있는 장면 → 칸 아래에 맞춤(원이 흔들리지 않게)   # 장면이 칸 경계를 넘어 잘리던 시트(2026-12-31 사용자 「터지는 이펙트가 잘려 보임」)
def runs(v,n):
    on=v>0;R=[];s=None
    for k,o in enumerate(on):
        if o and s is None:s=k
        if not o and s is not None:R.append([s,k]);s=None
    if s is not None:R.append([s,len(on)])
    while len(R)>n:   # 가장 좁은 틈부터 이어 붙임
        g=min(range(len(R)-1),key=lambda k:R[k+1][0]-R[k][1]);R[g][1]=R[g+1][1];del R[g+1]
    return R if len(R)==n else None
CUTX={9:[0,235,530,1010,1455,1855,2172]}   # 덩어리 사이가 2px뿐이라 직접 자른 자리(원본 픽셀)
def blobs(a,c,r,i=0):
    m=a[...,3]>12
    if i in CUTX:
        X=CUTX[i];out=[]
        for x0,x1 in zip(X,X[1:]):
            mm=m[:,x0:x1];ys=np.nonzero(mm.any(1))[0];xs=np.nonzero(mm.any(0))[0];out.append((ys[0],ys[-1]+1,x0+xs[0],x0+xs[-1]+1))
        return out
    rb=runs(m.sum(1),r)
    if not rb:return None
    out=[]
    for y0,y1 in rb:
        cb=runs(m[y0:y1].sum(0),c)
        if not cb:return None
        for x0,x1 in cb:
            ys=np.nonzero(m[y0:y1,x0:x1].any(1))[0];out.append((y0+ys[0],y0+ys[-1]+1,x0,x1))
    return out   # 닫힌 흰 칸도 바탕으로 볼 시트(충격파 고리 안쪽)
for i,(c,r) in FXN.items():
    im=Image.open(f'{src}/fx0{i}.png');a=np.array(im.convert('RGBA'))
    if (a[...,3]<250).mean()<.05:
        rgb=a[...,:3].astype(np.float32)
        if rgb[:6,:6].mean()<40:   # 검은 바탕
            al=rgb.max(2);al=np.clip((al-6)/249,0,1);col=np.where(al[...,None]>.01,rgb/np.maximum(al[...,None],.01),0)
            a=np.dstack([np.clip(col,0,255),al*255]).astype(np.uint8)
        else:a=unbg(a[...,:3],islands=i in ISL)   # 여우불·봉인 폭발은 가운데 흰 빛이 닫힌 흰 칸이라 지우면 안 됨
    H,W=a.shape[:2];cw,ch=W//c,H//r;fr=[]
    bl=blobs(a,c,r,i) if i in BLOB else None
    if bl:   # 장면이 칸 경계를 넘는 시트 → 덩어리마다 잘라 가운데 맞춰 같은 크기 칸에
        P=24;cw=max(x1-x0 for y0,y1,x0,x1 in bl)+2*P;ch=max(y1-y0 for y0,y1,x0,x1 in bl)+2*P
        for y0,y1,x0,x1 in bl:
            f=np.zeros((ch,cw,4),np.uint8);h,w=y1-y0,x1-x0;oy,ox=(ch-h-P if i in BOT else (ch-h)//2),(cw-w)//2;f[oy:oy+h,ox:ox+w]=a[y0:y1,x0:x1];fr.append(f)
    else:
     for k in range(c*r):
        fr.append(a[(k//c)*ch:(k//c+1)*ch,(k%c)*cw:(k%c+1)*cw])
    s=min(1,MAXW[i]/max(cw,ch));fw,fh=round(cw*s),round(ch*s)
    st=Image.new('RGBA',(fw*len(fr),fh))
    for k,f in enumerate(fr):st.paste(Image.fromarray(f).resize((fw,fh),Image.LANCZOS),(k*fw,0))
    st.save(f'{out}/kb_fx0{i}.webp',quality=90,alpha_quality=95,method=6);print(i,len(fr),fw,fh)
