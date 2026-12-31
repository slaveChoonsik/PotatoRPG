"""그림 칸 끝에서 잘린 장면의 직선 경계를 부드럽게: 잘린 쪽 가장자리로 갈수록 투명하게(칸 크기의 frac만큼).
사용: python3 tools/edgefade.py 파일 칸너비 칸높이 '칸번호:쪽[,쪽]' ...   쪽 = t b l r  (frac 기본 .2)"""
import sys,numpy as np
from PIL import Image
p,fw,fh=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);im=Image.open(p).convert('RGBA');a=np.array(im).astype(np.float32)
fr=.2
for spec in sys.argv[4:]:
  i,sides=spec.split(':');i=int(i);x0=i*fw
  for s in sides.split(','):
    if s in 'tb':
      n=max(4,int(fh*fr));r=np.linspace(0,1,n)[:,None]
      if s=='t':a[0:n,x0:x0+fw,3]*=r
      else:a[fh-n:fh,x0:x0+fw,3]*=r[::-1]
    else:
      n=max(4,int(fw*fr));r=np.linspace(0,1,n)[None,:]
      if s=='l':a[0:fh,x0:x0+n,3]*=r
      else:a[0:fh,x0+fw-n:x0+fw,3]*=r[:,::-1]
Image.fromarray(a.clip(0,255).astype(np.uint8)).save(p)
print(p,'ok')
