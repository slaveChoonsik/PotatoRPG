"""칸 가장자리 12% 안에 옆 칸 조각(가장자리에서 다시 솟는 덩어리)이 붙어 있으면, 그 앞 골짜기부터 바깥을 부드럽게 지움.
사용: python3 tools/unfrag2.py 파일 칸수 [칸번호,...]"""
import sys,numpy as np
from PIL import Image
p,n=sys.argv[1],int(sys.argv[2]);only=set(map(int,sys.argv[3].split(','))) if len(sys.argv)>3 else None
im=Image.open(p).convert('RGBA');a=np.array(im).astype(np.float32);H,W=a.shape[:2];sw=W/n;cnt=0
for f in range(n):
  if only and f not in only:continue
  x0,x1=int(round(f*sw)),int(round((f+1)*sw));w=x1-x0;col=a[:,x0:x1,3].sum(0)
  if col.sum()<10:continue
  z=max(3,int(w*.14))
  for side in 'lr':
    seg=col[:z][::-1] if side=='l' else col[w-z:]   # 안쪽→바깥쪽 순서
    if side=='l':seg=col[:z][::-1]
    k=int(np.argmax(seg))
    if k<2:continue
    i=int(np.argmin(seg[:k]));v=seg[i];pk=seg[k]
    if pk>max(2.2*v,H*3):
      f2=max(2,int(w*.02))
      if side=='r':
        s=w-z+i;a[:,x0+s:x1,3]=0
        for j in range(f2):
          if s-j-1>=0:a[:,x0+s-j-1,3]*=(j+1)/(f2+1)
      else:
        s=z-1-i;a[:,x0:x0+s+1,3]=0
        for j in range(f2):
          if s+j+1<w:a[:,x0+s+j+1,3]*=(j+1)/(f2+1)
      cnt+=1
out=Image.fromarray(a.clip(0,255).astype(np.uint8))
out.save(p,quality=90,method=6) if p.endswith('.webp') else out.save(p)
print(p,'지운 조각',cnt)
