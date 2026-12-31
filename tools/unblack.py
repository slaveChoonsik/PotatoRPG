"""검은 바탕에 그린 빛 이펙트 누끼: 밝기를 투명도로(검정=투명), 색은 그만큼 되살림.
사용: python3 tools/unblack.py 입력 출력 [바닥값=10]"""
import sys,numpy as np
from PIL import Image
a=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32);fl=float(sys.argv[3]) if len(sys.argv)>3 else 10
m=a.max(2);al=np.clip((m-fl)/(255-fl),0,1)
col=np.where(al[...,None]>0,np.clip(a/np.maximum(m,1)[...,None]*255,0,255),0)
Image.fromarray(np.dstack([col,al*255]).astype(np.uint8)).save(sys.argv[2]);print(sys.argv[2])
