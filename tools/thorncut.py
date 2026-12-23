"""백장미 왕자 가시 덤불 시트(투명 PNG) → assets/boss/thorn_*.webp
python3 tools/thorncut.py 시트.png"""
import sys;from PIL import Image;import numpy as np
from scipy import ndimage as nd
src=sys.argv[1];im=Image.open(src).convert('RGBA');a=np.array(im).astype(int)
o=np.array(im);A0=o[...,3].copy();A0[A0<20]=0;o[...,3]=A0   # 원본이 투명 PNG: 알파 20 미만 찌꺼기만 지움
O=Image.fromarray(o)
BOX={'base':(0,0,512,505),'rose':(512,0,1012,505),'h':(1012,60,1536,420),'v':(60,495,445,1024),'b1':(505,500,1015,1024),'b2':(1015,500,1536,1024)}
for k,bx in BOX.items():
    c=O.crop(bx);A=np.array(c)[...,3]
    # 작은 찌꺼기 제거(조각 시트 b2는 조각이 여러 개라 넉넉히)
    lb,m=nd.label(A>0);s=nd.sum(A>0,lb,range(1,m+1));keep=np.isin(lb,1+np.where(s>=(30 if k=='b2' else 400))[0])
    arr=np.array(c);arr[...,3]=np.where(keep,arr[...,3],0);c=Image.fromarray(arr)
    c=c.crop(c.getbbox());c.save(f'assets/boss/thorn_{k}.webp',quality=92,method=6);print(k,c.size)
