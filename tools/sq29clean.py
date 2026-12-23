# 서브퀘 #29: 편의점 바탕(cvs.jpg)에 그려진 아르바이트생을 지운 조각 assets/sq/sq29/clerk_bg.png (300,690 100×125) 만들기.
# 뒤 선반은 같은 줄 상품을 15px 간격으로 복제, 아래 서랍장은 빈 면(x 408)으로 채움. cvs.jpg를 바꾸면 다시 돌릴 것.
# python3 tools/sq29clean.py  → /tmp/sq29... 대신 아래 경로로 저장
from PIL import Image;import numpy as np
from scipy import ndimage
P=15;CAB=778;L=321;TOP=(698,727)
bg=np.asarray(Image.open('/home/claude/potatorpg/assets/town/cvs.jpg').convert('RGB')).copy()
cl=np.asarray(Image.open('/home/claude/potatorpg/assets/sq/sq29/clerk.png'))
m=np.zeros(bg.shape[:2],bool);m[690:815,300:400]=cl[...,3]>10
m=ndimage.binary_dilation(m,iterations=3)
ys,xs=np.nonzero(m);x1=xs.max()+1
# 맨 윗줄 상자: 머리가 걸친 상자는 줄 전체 높이로 바꿈 (반만 바뀌면 경계가 보여서)
cols=np.nonzero(m[TOP[0]:TOP[1]].any(0))[0];cols=cols[cols>=L]
if len(cols):
  c0=(cols.min()-330)//P*P+330;m[TOP[0]:TOP[1],max(L,c0):380]=True
out=bg.copy()
ys,xs=np.nonzero(m)
for y,x in zip(ys,xs):
  if x<L:
    sx=2*(L-8)-x
    while m[y,sx] and sx>0:sx-=1
    out[y,x]=bg[y,sx]
  elif y<CAB:
    k=1
    while x+k*P<x1:k+=1
    out[y,x]=bg[y,x+k*P]
  else:
    out[y,x]=bg[y,408]
Image.fromarray(out[660:830,280:470]).resize((570,510),0).save('/tmp/sq29_check.png')
Image.fromarray(out[690:815,300:400]).save('assets/sq/sq29/clerk_bg.png')
