"""세븐포커 단추 시트(1536×1024 투명 PNG) → assets/casino/pkb/*.webp
사용: python3 tools/pkbcut.py 시트.png  (조각 자리는 아래 표, 가장자리 바깥 선이 원래 어두운 갈색이라 defringe는 쓰지 않음 — 흰 반투명 픽셀 없음 확인, 알파 20 미만 먼지만 지움)"""
import sys,os,numpy as np
from PIL import Image
S=sys.argv[1];O='assets/casino/pkb';os.makedirs(O,exist_ok=True)
P={'die':(14,31,479,216),'check':(528,32,478,215),'call':(1043,32,478,215),
 'bbing':(14,284,479,216),'ddadang':(529,284,477,216),'half':(1043,284,479,216),
 'full':(14,541,479,216),'allin':(518,538,495,234),'off':(1043,541,479,216),
 'press':(18,800,452,201),'rank':(487,788,539,197),'timer':(1044,823,479,149)}
for k,(x,y,w,h) in P.items():
  im=Image.open(S).convert('RGBA').crop((x-4,y-4,x+w+4,y+h+4));a=np.array(im);a[a[...,3]<20]=0;im=Image.fromarray(a);im=im.crop(im.getbbox());W=300 if k not in('rank','allin') else 340
  im=im.resize((W,round(im.height*W/im.width)),Image.LANCZOS);im.save(f'{O}/{k}.webp',quality=90,method=6);print(k,im.size)
