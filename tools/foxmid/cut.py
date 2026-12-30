"""홍련 여우무녀 새 시트(2026-12-30 사용자, 투명 PNG 1536×1024 = 256칸 6×4) (pack.py 가 이 시트를 읽음 — 이 파일은 예전 시험용)
사용: python3 tools/foxmid/cut.py 시트.png
알파 40 미만 찌꺼기·25px 미만 외딴 점을 지움."""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
a=np.array(Image.open(sys.argv[1]).convert('RGBA'))
a[...,3]=np.where(a[...,3]<40,0,a[...,3])
lab,n=nd.label(a[...,3]>0)
if n:
    sz=nd.sum(np.ones(lab.shape),lab,range(1,n+1))
    small=np.isin(lab,np.where(sz<25)[0]+1);a[...,3][small]=0
S=256;out=Image.new('RGBA',(S*24,S))
im=Image.fromarray(a)
for i in range(24):
    r,c=divmod(i,6);out.paste(im.crop((c*S,r*S,c*S+S,r*S+S)),(i*S,0))
out.save('assets/fox/fmid2.webp',quality=92,alpha_quality=100,method=6);print('ok',out.size)
