import sys;from PIL import Image;import numpy as np
from scipy import ndimage as nd
src,out=sys.argv[1],sys.argv[2]
im=Image.open(src).convert('RGBA');a=np.array(im).astype(int);r,g,b,al=[a[...,i] for i in range(4)]
gold=(r-b>35)&(r>140);dark=(r+g+b)<360
ok=~gold&~dark&(al>200)
lab,_=nd.label(ok);m=lab==lab[195,560]
m=nd.binary_fill_holes(m)
H,W=m.shape;yy,xx=np.mgrid[0:H,0:W]
lav=(b>=r-15)&((r+g+b)>560)&(al>0)
m|=lav&(((xx>=228)&(xx<=320)&(yy>=286)&(yy<=320))|((xx>=245)&(xx<=345)&(yy>=95)&(yy<=150)))
m|=(xx>=246)&(xx<=340)&(yy>=286)&(yy<=313)
m|=(xx>=205)&(xx<246)&(yy>=294)&(yy<=313)
m|=(xx>=250)&(xx<=340)&(yy>=105)&(yy<=310)
# 테두리 쪽 안티에일리어싱 1px도 지움 + 1px 부드럽게
m2=nd.binary_dilation(m,iterations=1)
soft=nd.gaussian_filter(m2.astype(float),0.6)
na=(al*(1-np.clip(soft*1.15,0,1))).astype(np.uint8)
o=np.array(im);o[...,3]=na;Image.fromarray(o).save(out)
print('cleared',m.mean())
