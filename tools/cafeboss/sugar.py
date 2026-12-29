# 슈가 새 도트(2026-12-29 사용자 시트 3장) → assets/cafe/sugar.webp  사용: sugar.py 원본폴더(sa·sb·sc.png) 출력파일
# 16칸(한 칸 420): 0·1 서기 / 2·3 왼쪽 걷기 / 4~9 공격(준비→휘두르기→머리 위→내려찍기) / 10·11 주문서 / 12~14 앉아 먹기 / 15 화남
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0,__file__.rsplit('/',1)[0]);S,OUT=sys.argv[1:3];sys.argv=[sys.argv[0],S,'/tmp/_none']
src=open(__file__.rsplit('/',1)[0]+'/cut.py').read().split('# 재료 6개')[0];exec(src)
C=420;K=.78;FY=403                                       # 칸, 전체 배율, 발 높이
# (시트, 칸 x0,x1, 줄, 발 가운데 x, 발바닥 y, 크기 맞춤 배율 — 모자·롤머리 너비 기준)
F=[('sa',0,500,0,280,478,1.07),('sa',500,1010,0,788,478,1.05),('sa',1010,1536,0,1236,478,1.0),('sa',0,490,1,233,996,1.0),
('sc',0,505,0,265,476,.945),('sc',505,1030,0,757,476,.94),('sc',1030,1536,0,1285,478,.965),('sc',0,530,1,278,987,.985),('sc',530,1025,1,788,987,.975),('sc',1025,1536,1,1262,984,.93),
('sb',0,500,0,292,482,1.02),('sb',500,1010,0,764,482,1.01),('sb',1010,1536,0,1276,477,.93),('sb',0,500,1,274,997,.95),('sb',500,1010,1,765,996,.95),('sb',1010,1536,1,1272,995,.975)]
A={k:clean(load(k),small=120) for k in('sa','sb','sc')};P=Image.new('RGBA',(C*len(F),C))
L={}
for k,a in A.items():
    lb,n=nd.label(nd.binary_dilation(a[...,3]>40,iterations=1));L[k]=(lb,nd.center_of_mass(lb>0,lb,range(1,n+1)))
for i,(k,x0,x1,row,fx,fy,s) in enumerate(F):
    a=A[k];lb,cm=L[k];ids=[j+1 for j,(cy,cx) in enumerate(cm) if x0<=cx<x1 and (cy>=512)==(row==1)]
    b=a.copy();b[...,3]*=np.isin(lb,ids);y,x=np.where(b[...,3]>40);X0,X1,Y0,Y1=x.min(),x.max()+1,y.min(),y.max()+1;q=s*K
    t=shrink(b[Y0:Y1,X0:X1],round((X1-X0)*q),round((Y1-Y0)*q));px=round(C/2-(fx-X0)*q);py=round(FY-(fy-Y0)*q)
    if px<0 or py<0 or px+t.width>C or py+t.height>C:print('넘침',i,px,py,px+t.width,py+t.height)
    c=Image.new('RGBA',(C,C));c.paste(t,(px,py));P.paste(c,(i*C,0))
P.save(OUT,quality=93,method=5);print(P.size)
