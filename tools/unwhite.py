"""흰 바탕·밝은 체크무늬 바탕에 그린 이펙트 누끼: 가장자리에서 이어진 밝은 부분만 배경으로 보고,
배경 쪽 옅은 빛(헤일로)은 흰색을 빼서 반투명으로. 선 안쪽에 갇힌 흰 부분(꽃잎 등)은 그대로 둠.
사용: python3 tools/unwhite.py 입력 출력 [lo=16] [hi=60]"""
import sys,numpy as np,cv2
from PIL import Image
src,dst=sys.argv[1],sys.argv[2];lo=float(sys.argv[3]) if len(sys.argv)>3 else 16;hi=float(sys.argv[4]) if len(sys.argv)>4 else 60
a=np.array(Image.open(src).convert('RGB')).astype(np.float32)
d=255-a.min(2)                       # 흰색에서 얼마나 떨어졌나
reg=(d<hi).astype(np.uint8)
n,lab=cv2.connectedComponents(reg,connectivity=4)
edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
bgz=np.isin(lab,list(edge))          # 가장자리와 이어진 밝은 영역
al=np.ones(d.shape,np.float32)
al[bgz]=np.clip((d[bgz]-lo)/(hi-lo),0,1)
# 반투명 부분은 흰 바탕을 뺀 색으로
A=np.maximum(al,1e-3)[...,None]
col=np.where(al[...,None]<1,np.clip((a-255*(1-A))/A,0,255),a)
out=np.dstack([col,al*255]).clip(0,255).astype(np.uint8)
Image.fromarray(out).save(dst);print(dst,'배경칸',int(bgz.sum()))
