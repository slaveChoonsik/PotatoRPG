"""6장면 시트 사이에 중간 장면을 만들어 부드럽게(움직임 흐름 계산 + 섞기).
사용: python3 tools/tween.py 입력시트 칸수 출력 [사이장면수=3] [새칸폭=0(그대로)] [줄수=1]
줄수>1이면 줄마다 따로(예: 색 8줄 타격 불꽃)."""
import sys,numpy as np,cv2
from PIL import Image
src,n,dst=sys.argv[1],int(sys.argv[2]),sys.argv[3];k=int(sys.argv[4]) if len(sys.argv)>4 else 3;nw=int(sys.argv[5]) if len(sys.argv)>5 else 0;rows=int(sys.argv[6]) if len(sys.argv)>6 else 1
im=np.array(Image.open(src).convert('RGBA')).astype(np.float32)/255;H,W=im.shape[:2];fw=W//n;fh=H//rows
dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
def pre(f):x=f.copy();x[...,:3]*=x[...,3:4];return x
def un(x):a=x[...,3:4];o=x.copy();o[...,:3]=np.where(a>1e-4,x[...,:3]/np.maximum(a,1e-4),0);return o
def g8(x):return np.clip((x[...,:3].mean(2)*0.5+x[...,3]*0.5)*255,0,255).astype(np.uint8)
out_rows=[]
for r in range(rows):
  F=[pre(im[r*fh:(r+1)*fh,i*fw:(i+1)*fw]) for i in range(n)];seq=[]
  gy,gx=np.mgrid[0:fh,0:fw].astype(np.float32)
  for i in range(n-1):
    A,B=F[i],F[i+1];seq.append(A)
    fab=dis.calc(g8(A),g8(B),None);fba=dis.calc(g8(B),g8(A),None)
    for j in range(1,k+1):
      t=j/(k+1)
      Aw=cv2.remap(A,gx-t*fab[...,0],gy-t*fab[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=0)
      Bw=cv2.remap(B,gx-(1-t)*fba[...,0],gy-(1-t)*fba[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=0)
      seq.append((1-t)*Aw+t*Bw)
  seq.append(F[-1])
  cells=[]
  for x in seq:
    c=Image.fromarray((un(x)*255).clip(0,255).astype(np.uint8))
    if nw:c=c.resize((nw,round(nw*fh/fw)),Image.LANCZOS)
    cells.append(np.array(c))
  out_rows.append(np.concatenate(cells,1))
out=np.concatenate(out_rows,0)
Image.fromarray(out).save(dst,quality=90,method=6);print(dst,out.shape,'장면',len(seq))
