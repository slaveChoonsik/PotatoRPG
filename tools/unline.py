"""그림 속 '글자 자리 표시 막대'(밝은 줄)를 주변 바탕색으로 지움.
사용: python3 tools/unline.py 입력 출력 x,y,w,h[,d][d] ...  (끝에 d = 막대가 바탕보다 어두움, d = 바탕보다 얼마나 밝으면 막대로 볼지, 기본 14)
영역 안에서 바탕(중앙값)보다 밝은 픽셀을 막대로 보고 cv2.inpaint로 메움."""
import sys,numpy as np,cv2
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGBA');a=np.array(im);rgb=cv2.cvtColor(a[:,:,:3],cv2.COLOR_RGB2BGR)
L=cv2.cvtColor(rgb,cv2.COLOR_BGR2LAB)[:,:,0].astype(int)
mask=np.zeros(L.shape,np.uint8)
for r in sys.argv[3:]:
  dark=r.endswith('d');r=r.rstrip('d');v=[int(t) for t in r.split(',')];x,y,w,h=v[:4];d=v[4] if len(v)>4 else 14
  sub=L[y:y+h,x:x+w]
  if dark:med=np.percentile(sub,85);m=(sub<med-d).astype(np.uint8)
  else:med=np.percentile(sub,15);m=(sub>med+d).astype(np.uint8)
  m=cv2.dilate(m,np.ones((5,5),np.uint8));mask[y:y+h,x:x+w]|=m
out=cv2.inpaint(rgb,mask*255,6,cv2.INPAINT_TELEA)
a[:,:,:3]=cv2.cvtColor(out,cv2.COLOR_BGR2RGB)
Image.fromarray(a).save(sys.argv[2],quality=92,method=6);print(sys.argv[2],int(mask.sum()))
