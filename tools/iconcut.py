"""그림 시트에서 큰 덩어리 N개를 아이콘(정사각 256, 투명)으로 따기. 작은 조각(반짝임 등)은 가까운 덩어리에 붙임.
python3 tools/iconcut.py 시트 출력폴더 이름1,이름2,... [최소면적]  (이름 순서 = 위→아래 줄, 줄 안 왼→오른쪽)"""
import sys,os,numpy as np;sys.path.insert(0,os.path.join(os.path.dirname(__file__),'lotte'))
from cutlib import load,clean
from PIL import Image;from scipy import ndimage as nd
src,out,names=sys.argv[1],sys.argv[2],sys.argv[3].split(',');mina=int(sys.argv[4]) if len(sys.argv)>4 else 8000;os.makedirs(out,exist_ok=True)
a=clean(load(src));al=a[...,3]>20;l,n=nd.label(al);objs=nd.find_objects(l)
big=[i+1 for i,s in enumerate(objs) if (l[s]==i+1).sum()>=mina]
cen={i:nd.center_of_mass(l==i) for i in big}
H=a.shape[0];big.sort(key=lambda i:(round(cen[i][0]/(H/ max(1,round(len(big)**.5)) )),cen[i][1]))
# 줄 정렬: y 중심을 줄 높이로 묶기
ys=sorted(cen[i][0] for i in big);rows=[];
for i in sorted(big,key=lambda i:cen[i][0]):
    if rows and abs(cen[i][0]-np.mean([cen[j][0] for j in rows[-1]]))<H*.15:rows[-1].append(i)
    else:rows.append([i])
order=[i for r in rows for i in sorted(r,key=lambda i:cen[i][1])]
assert len(order)>=len(names),(len(order),len(names))
order=order[:len(names)];g={i:(l==i) for i in order}
for j in range(1,n+1):
    if j in g:continue
    m=l==j;c=nd.center_of_mass(m);k=min(order,key=lambda i:(cen[i][0]-c[0])**2+(cen[i][1]-c[1])**2)
    if ((cen[k][0]-c[0])**2+(cen[k][1]-c[1])**2)**.5<H*.3:g[k]|=m
for nm,i in zip(names,order):
    m=g[i];yy,xx=np.where(m);p=a[yy.min():yy.max()+1,xx.min():xx.max()+1].copy();p[...,3]=np.where(m[yy.min():yy.max()+1,xx.min():xx.max()+1],p[...,3],0)
    h,w=p.shape[:2];sd=int(max(h,w)*1.06);sq=Image.new('RGBA',(sd,sd));sq.alpha_composite(Image.fromarray(p),((sd-w)//2,(sd-h)//2));sq.resize((256,256),Image.LANCZOS).save(f'{out}/{nm}.png')
print('ok',len(order))
