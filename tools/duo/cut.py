# 궁성 6층 발레 듀오 그림(2026-12-30 사용자) — 사용: cut.py 원본폴더   원본: p_illust(핑크) b_illust(블루) …도트 시트는 오는 대로 추가
#  → assets/boss/intro/{alpha,beta}.webp(등장·도감), assets/castle/{alpha,beta}_face.webp(대사 얼굴 256)
import sys,os,numpy as np,cv2
from PIL import Image
S=sys.argv[1];A=__file__.rsplit('/tools/',1)[0]+'/assets/'
def clean(k):
    """몸에서 떨어진 옅은 먼지를 지우고 테두리의 흰 기운을 안쪽 색으로"""
    a=np.array(Image.open(f'{S}/{k}.png').convert('RGBA'));m=(a[...,3]>128).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(m);b=(l==1+s[1:,4].argmax()).astype(np.uint8)
    a[...,3]=np.where(cv2.dilate(b,np.ones((3,3),np.uint8))>0,a[...,3],0);a[a[...,3]<24]=0
    core=cv2.erode((a[...,3]>=250).astype(np.uint8),np.ones((3,3),np.uint8))
    _,lab=cv2.distanceTransformWithLabels(1-core,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);yx=np.zeros((lab.max()+1,2),int);ys,xs=np.where(core>0);yx[lab[ys,xs]]=np.stack([ys,xs],1)
    e=(a[...,3]>0)&(a[...,3]<250);q=yx[lab[e]];a[e,:3]=a[q[:,0],q[:,1],:3];return Image.fromarray(a)
for k,o,f in(('p_illust','alpha',(296,140,636,480)),('b_illust','beta',(392,118,740,466))):
    p=clean(k);g=p.crop(f).resize((256,256),Image.LANCZOS);g.save(A+f'castle/{o}_face.webp',quality=92,method=6)
    p=p.crop(p.getbbox());h=1240;p=p.resize((round(p.width*h/p.height),h),Image.LANCZOS);p.save(A+f'boss/intro/{o}.webp',quality=90,method=6);print(o,p.size,os.path.getsize(A+f'boss/intro/{o}.webp')//1024,'KB')
# 도트(2026-12-30): {p,b}_base(서기 2·한 팔·두 팔·인사 2) {p,b}_walk(걷기 6) → assets/castle/{alpha,beta}.webp 405칸 12개, 오른쪽을 봄
#   가로 자리: 모자 가운데 기준(걷는 동안 몸이 앞뒤로 안 흔들리게), 인사 두 칸만 발 기준
C,FY,K=405,392,.72
def cells(k):
    a=np.array(Image.open(f'{S}/{k}.png').convert('RGBA'));m=(a[...,3]>170).astype(np.uint8);n,l,s,c=cv2.connectedComponentsWithStats(m)
    for i in range(6):
        t=[j for j in range(1,n) if s[j,4]>=60 and int(c[j][0]//512)==i%3 and int(c[j][1]//512)==i//3];b=np.isin(l,t);y,x=np.where(b);q=a.copy();q[...,3]=b*255;yield q[y.min():y.max()+1,x.min():x.max()+1]
def shrink(a,w,h):
    p=a.astype(np.float32);al=p[...,3:]/255;q=cv2.resize(np.dstack([p[...,:3]*al,p[...,3]]),(w,h),interpolation=cv2.INTER_AREA);z=np.maximum(q[...,3:]/255,1e-3)
    return Image.fromarray(np.dstack([np.clip(q[...,:3]/z,0,255),q[...,3]]).astype(np.uint8))
def hat(q):x=np.where(q[60:110,:,3]>0)[1];return (x.min()+x.max())/2
def foot(q):x=np.where(q[-30:,:,3]>0)[1];return (x.min()+x.max())/2
for p,o in(('p','alpha'),('b','beta')):
    F=list(cells(p+'_base'))+list(cells(p+'_walk'));d=foot(F[0])-hat(F[0]);P=Image.new('RGBA',(C*len(F),C))
    for i,q in enumerate(F):
        ax=foot(q) if i in(4,5) else hat(q)+d;h,w=q.shape[:2];t=shrink(q,round(w*K),round(h*K));X=round(C/2-ax*K);Y=FY-t.height
        if X<0 or Y<0 or X+t.width>C:print('넘침',o,i,X,Y,X+t.width)
        P.paste(t,(i*C+X,Y))
    P.save(A+f'castle/{o}.webp',quality=92,method=6);print(o,P.size,os.path.getsize(A+f'castle/{o}.webp')//1024,'KB')
