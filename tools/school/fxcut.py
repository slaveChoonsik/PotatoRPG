"""선생님 스킬 시트 맨 아래 줄 이펙트 → assets/school/fx_*.png"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ni
S=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype('float32'); OUT=sys.argv[2]
al=S[...,3]
E={'x':(40,140),'o':(165,258),'g1':(280,325),'g2':(335,378),'g3':(388,432),'g4':(443,488),'g5':(500,550),'paper':(580,642),'circle':(1270,1520)}
Y0=940
for k,(x0,x1) in E.items():
    y0=965 if k.startswith('g') else 946 if k in ('x','o') else 957 if k=='paper' else 940
    sub=S[y0:,x0:x1]; a=sub[...,3]
    core=a>=160; l,n=ni.label(core,np.ones((3,3))); cnt=ni.sum(core,l,range(1,n+1)); mk=int(np.argmax(cnt))+1
    keep_core=l==mk
    if k=='circle': keep_core=core   # 원 안의 O·X 무늬는 떨어져 있어도 함께
    zone=ni.binary_dilation(keep_core,iterations=10)
    soft=(a>=45)&zone
    lab,nn=ni.label(soft,np.ones((3,3))); keep=np.zeros_like(soft)
    for j in range(1,nn+1):
        if ((lab==j)&keep_core).any(): keep|=lab==j
    a2=np.clip((a-45)*255/(170-45),0,255); a2[~keep]=0
    ys,xs=np.where(a2>0)
    edge=(xs.min()==0 or xs.max()==sub.shape[1]-1 or ys.max()==sub.shape[0]-1 or ys.min()==0)
    q=sub[ys.min():ys.max()+1,xs.min():xs.max()+1].copy(); q[...,3]=a2[ys.min():ys.max()+1,xs.min():xs.max()+1]; q[...,:3]=np.where(q[...,3:]>0,q[...,:3],0)
    Image.fromarray(q.astype('uint8')).save(f'{OUT}/fx_{k}.png',optimize=True); print(k,q.shape[:2],'창 가장자리 닿음' if edge else '')
