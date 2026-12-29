# 사용자 그림(2026-12-29) → assets/boss/sg_*.webp   사용: cut.py 원본폴더 출력폴더   (ing·sheet·plate·parfait·boom·mac.png)
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
S,O=sys.argv[1:3]
def load(k): return np.array(Image.open(f'{S}/{k}.png').convert('RGBA')).astype(float)
def clean(a,keep_glow=False,small=60):
    """흰 배경 찌꺼기 제거: 반투명한 옅은 점은 버리고, 가장자리 밖 흰 테두리 벗김"""
    al=a[...,3].copy();solid=al>=(60 if keep_glow else 200)
    lab,n=nd.label(solid);sz=nd.sum(solid,lab,range(1,n+1));bad=np.isin(lab,1+np.where(sz<small)[0]);solid&=~bad
    if not keep_glow:
        # 바깥과 닿은 희끗한 테두리(밝고 채도 낮음)를 어두운 외곽선이 나올 때까지 3px 까지만 벗김
        for _ in range(4):
            out=nd.binary_dilation(~solid);L=a[...,:3].mean(-1);sat=a[...,:3].max(-1)-a[...,:3].min(-1);solid&=~(out&(L>170)&(sat<70))
        al=np.where(solid,255,0)
    else: al=np.where(nd.binary_dilation(solid,iterations=1)|((al>=24)),al,0)
    b=a.copy();b[...,3]=al
    # 투명한 곳 색을 가장 가까운 색으로 번지게(줄일 때 흰 테두리 안 생기게)
    m=al>=(200 if not keep_glow else 120);idx=nd.distance_transform_edt(~m,return_distances=False,return_indices=True);b[~m,:3]=a[idx[0],idx[1],:3][~m];return b
def shrink(b,w,h):
    p=b.copy();p[...,:3]*=p[...,3:]/255;c=[Image.fromarray(p[...,i].astype(np.float32)).resize((w,h),Image.LANCZOS) for i in range(4)];q=np.stack([np.array(z) for z in c],-1);al=np.clip(q[...,3:],0,255);q[...,:3]=np.where(al>1,q[...,:3]*255/np.maximum(al,1),0);q=np.clip(q,0,255);q[...,3][q[...,3]<12]=0;return Image.fromarray(q.astype(np.uint8))
def bb(b): y,x=np.where(b[...,3]>40);return x.min(),y.min(),x.max()+1,y.max()+1
# 재료 6개 → 128 칸 가운데
a=clean(load('ing'))
for i,k in enumerate(('berry','choco','cherry','whip','lemon','blue')):
    q=a[(i//3)*512:(i//3)*512+512,(i%3)*512:(i%3)*512+512]
    x0,y0,x1,y1=bb(q);print(k,(x0,y0,x1,y1));q=q[y0:y1,x0:x1];s=120/max(q.shape[:2]);t=shrink(q,round(q.shape[1]*s),round(q.shape[0]*s));o=Image.new('RGBA',(128,128));o.paste(t,((128-t.width)//2,(128-t.height)//2));o.save(f'{O}/sg_{k}.webp',lossless=True)
# 주문서
a=clean(load('sheet'));x0,y0,x1,y1=bb(a);print('sheet',(x0,y0,x1,y1));shrink(a[y0:y1,x0:x1],720,round(720*(y1-y0)/(x1-x0))).save(f'{O}/sg_sheet.webp',quality=92)
# 접시 두 칸(보통=외곽선 있는 그림, 빛=후광 유지) 칸 240×150
a0=load('plate');P=Image.new('RGBA',(480,150))
for i,g in enumerate((False,True)):
    q=a0[:,i*760:(i+1)*760 if i==0 else 1536];r=clean(q,g);s=.3
    t=shrink(r[260:810],round(q.shape[1]*s),165).crop((0,8,round(q.shape[1]*s),158));cx=round(((388 if i==0 else 1133-760))*s);P.paste(t,(i*240+120-cx,0))
P.save(f'{O}/sg_plate.webp',lossless=True)
# 파르페 3칸 칸 200×360 (받침 가운데·바닥 맞춤)
a=clean(load('parfait'));P=Image.new('RGBA',(660,360))
for i,(x0,x1,c) in enumerate(((40,495,265),(520,985,760),(1030,1500,1260))):
    q=a[90:900,x0:x1];s=350/800;t=shrink(q,round(q.shape[1]*s),round(810*s));P.paste(t,(i*220+110-round((c-x0)*s),360-t.height),t)
P.save(f'{O}/sg_parfait.webp',quality=92)
# 폭발 8장: 칸마다 원본 444×443 → 300 칸(가운데 맞춤: 4칸 간격 443.5)
a=clean(load('boom'),small=24);W=a.shape[1]/4;H=a.shape[0]/2;P=Image.new('RGBA',(300*8,300))
lab,n=nd.label(nd.binary_dilation(a[...,3]>40,iterations=2));cm=nd.center_of_mass(lab>0,lab,range(1,n+1))
for f in range(8):
    # 칸을 넘어간 조각은 무게중심으로 그 칸에 배정
    ids=[j+1 for j,(cy,cx) in enumerate(cm) if int(cy//H)*4+min(3,int((cx+(6 if cy>H else 0))//W))==f];m=np.isin(lab,ids);b=a.copy();b[...,3]*=m;ox=int((f%4)*W+W/2);oy=int((f//4)*H+H/2-(0 if f<4 else 0));R=244
    c=np.zeros((2*R,2*R,4));ys=slice(max(0,oy-R),min(a.shape[0],oy+R));xs=slice(max(0,ox-R),min(a.shape[1],ox+R));c[ys.start-(oy-R):ys.stop-(oy-R),xs.start-(ox-R):xs.stop-(ox-R)]=b[ys,xs];print('boom',f,bb(c));P.paste(shrink(c,300,300),(f*300,0))
P.save(f'{O}/sg_boom.webp',quality=90)
# 마카롱 벽(왼쪽 것) — 높이 720
a=clean(load('mac'));x0,y0,x1,y1=bb(a);print('mac',(x0,y0,x1,y1));shrink(a[y0:y1,x0:x1],round(720*(x1-x0)/(y1-y0)),720).save(f'{O}/sg_mac.webp',quality=92)
