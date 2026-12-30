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
