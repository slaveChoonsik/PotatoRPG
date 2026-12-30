"""그림에 박힌 회색·흰 체크무늬 배경을 지움(가장자리에서 이어진 무채색 밝은 부분만).
사용: python3 tools/uncheck.py 입력 출력"""
import sys,numpy as np,cv2
from PIL import Image
a=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(int)
mx=a.max(2);mn=a.min(2);sat=mx-mn
bgc=((sat<16)&(mx>150)).astype(np.uint8)
n,lab=cv2.connectedComponents(bgc,connectivity=4)
edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
bg=np.isin(lab,list(edge))
# 가장자리 1~2픽셀: 무채색에 가까운 밝은 회색이면 배경 쪽으로
for _ in range(2):
  ring=cv2.dilate(bg.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)&~bg
  bg|=ring&(sat<40)&(mx>120)
al=np.where(bg,0,255).astype(np.uint8)
al=cv2.GaussianBlur(al,(3,3),0);al[bg]=0
out=np.dstack([a.astype(np.uint8),al])
ys,xs=np.where(al>0)
Image.fromarray(out).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)).save(sys.argv[2])
print(sys.argv[2],xs.min(),ys.min(),xs.max()-xs.min()+1,ys.max()-ys.min()+1)
