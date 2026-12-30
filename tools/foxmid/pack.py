"""홍련 여우무녀 시트 묶기 (fx.py 다음)
사용: python3 tools/foxmid/pack.py 원본폴더   (원본폴더: sheet.png = 기본 24칸, swing/bloom/hurt/shot/orb/tal/ring_t.png)
→ assets/fox/fmid3.webp  칸 312×312 52개(한 줄 webp 한계 16383px):
   0~23 기본(예전 fmid와 같은 칸) · 24~31 금륜 휘두르기(1·2 당기기 3·4 휘두름 5·6 쏠림 7·8 빈틈)
   32~39 여우불 개화(1·2 치켜듦 3·4 모으기 5·6 터뜨림 7·8 쉬기) · 40·41 맞음 42·43 쓰러짐 · 44~51 여우불 발사(1~4 모으기 5·6 쏘기 7·8 쉬기)
→ assets/fox/fmid_f0~3.png 얼굴(미소·웃음·화남·당황)
→ assets/boss/fm_orb.webp(날기 4·터짐 4) · fm_tal.webp(깜빡 4·불기둥 4) · fm_ring.webp(금빛 궤적 4·여우불 고리 4) — 칸 256, 원본 칸 안의 자리 그대로
캐릭터 크기는 기본 시트와 같게(머리~발 높이 기준), 발은 같은 줄에 맞춤."""
import sys
import numpy as np
from PIL import Image
S=sys.argv[1];C=312;BASE=256
A=lambda p:np.array(Image.open(p).convert('RGBA'))
def bb(a,t=60):
    m=a[...,3]>t;ys=np.where(m.any(1))[0];xs=np.where(m.any(0))[0];return xs[0],ys[0],xs[-1],ys[-1]
def footx(a):
    m=a[...,3]>60;ys=np.where(m.any(1))[0];y1=ys[-1];band=m[max(0,y1-int((y1-ys[0])*.12)):y1+1];xs=np.where(band.any(0))[0];return (xs[0]+xs[-1])/2,y1
def grid(a,cols,rows):
    H,W=a.shape[:2];return [a[r*H//rows:(r+1)*H//rows,c*W//cols:(c+1)*W//cols] for r in range(rows) for c in range(cols)]
base=A(f'{S}/sheet.png');base[...,3]=np.where(base[...,3]<40,0,base[...,3]);B=grid(base,6,4)
# 기본 칸: 키·발 자리
bh=np.median([bb(f)[3]-bb(f)[1] for f in B[:6]]);fxs=[footx(f) for f in B[:6]];bfx=np.median([p[0] for p in fxs]);bfy=np.median([p[1] for p in fxs])
FX=C/2-(BASE/2-bfx);FY=bfy+(C-BASE)/2+18     # 320칸 안의 발 자리
frames=[]
def put(a,sc,fx,fy):
    im=Image.fromarray(a);im=im.resize((max(1,round(im.width*sc)),max(1,round(im.height*sc))),Image.LANCZOS)
    c=Image.new('RGBA',(C,C));c.alpha_composite(im,(int(round(FX-fx*sc)),int(round(FY-fy*sc))) if False else (0,0)) if False else None
    c=Image.new('RGBA',(C,C));ox,oy=int(round(FX-fx*sc)),int(round(FY-fy*sc));c.paste(im,(ox,oy),im);frames.append(c)
for f in B:fx,fy=footx(f);put(f,1,bfx,bfy)
new={n:grid(A(f'{S}/{n}_t.png'),4,2) for n in ['swing','bloom','hurt','shot']}
# 새 시트 키: 서 있는 그림(swing 1, shot 1, bloom 1)의 머리~발
nh=np.median([bb(new['swing'][0])[3]-bb(new['swing'][0])[1],bb(new['shot'][0])[3]-bb(new['shot'][0])[1],bb(new['bloom'][0])[3]-bb(new['bloom'][0])[1]])
sc=bh/nh;print('scale',round(sc,3),'base h',bh,'new h',nh)
ref={n:footx(new[n][0]) for n in new}
for n,L in [('swing',new['swing']),('bloom',new['bloom']),('hurt',new['hurt'][:4]),('shot',new['shot'])]:
    rx,ry=ref[n] if n!='hurt' else footx(new['hurt'][1])
    for f in L:
        fx,fy=footx(f) if n=='hurt' else (rx,ry)
        if n=='hurt':fy=ry
        put(f,sc,fx,fy)
out=Image.new('RGBA',(C*len(frames),C))
for i,f in enumerate(frames):
    a=np.array(f)[...,3]
    if a[:,0].max() or a[:,-1].max() or a[0].max() or a[-1].max():print('경고: 칸',i,'가장자리 닿음')
    out.paste(f,(i*C,0))
out.save('assets/fox/fmid3.webp',quality=92,alpha_quality=100,method=6);print('frames',len(frames))
for i,f in enumerate(new['hurt'][4:]):
    x0,y0,x1,y1=bb(f,30);c=f[y0:y1+1,x0:x1+1];h,w=c.shape[:2];m=max(h,w);q=np.zeros((m,m,4),np.uint8);q[m-h:,(m-w)//2:(m-w)//2+w]=c
    Image.fromarray(q).resize((256,256),Image.LANCZOS).save(f'assets/fox/fmid_f{i}.png')
for n,o in [('orb','fm_orb'),('tal','fm_tal'),('ring','fm_ring')]:
    L=grid(A(f'{S}/{n}_t.png'),4,2);k=256/L[0].shape[1];st=Image.new('RGBA',(256*8,round(L[0].shape[0]*k)))
    for i,f in enumerate(L):st.paste(Image.fromarray(f).resize((256,round(f.shape[0]*k)),Image.LANCZOS),(i*256,0))
    st.save(f'assets/boss/{o}.webp',quality=92,alpha_quality=100,method=6);print(o,st.size)
