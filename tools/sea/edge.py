"""바다 몹 가장자리 정리: 원본 시트의 반투명 가장자리(흐린 외곽선·회색 바탕 찌꺼기)를 딱 떨어지게.
알파 200 미만 픽셀만 봄: 회색(채도<40·밝기>80) → 지움, 알파<70 → 지움, 나머지 → 불투명. 사용: python3 tools/sea/edge.py 파일…"""
import sys,numpy as np
from PIL import Image
for f in sys.argv[1:]:
    a=np.array(Image.open(f).convert('RGBA'));c=a[...,:3].astype(int);al=a[...,3].astype(int)
    sat=c.max(2)-c.min(2);lum=c.mean(2);soft=al<200
    kill=soft&(((sat<40)&(lum>80))|(al<70))
    al=np.where(kill,0,np.where(soft,255,al));a[...,3]=al;Image.fromarray(a).save(f)
