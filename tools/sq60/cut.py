"""서브퀘 #60 그림(2026-12-30 사용자, 투명 PNG): caps.png(빨·초·파 / 노·열린 빨강·머리카락) · open3.png(열린 초·파·노) · locket.png
→ assets/sq/sq60/ c_r·c_g·c_b·c_y(닫힌 캡슐) · o_r·o_g·o_b·o_y(열린 캡슐) · hair · locket (덩어리째 잘라 여백 4px). 사용: python3 tools/sq60/cut.py 원본폴더"""
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
S=sys.argv[1];O=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),'assets/sq/sq60/')
def blobs(f,rows,cols):
    a=np.array(Image.open(S+'/'+f).convert('RGBA'));a[...,3]=np.where(a[...,3]<16,0,a[...,3]);H,W=a.shape[:2];al=a[...,3]>0
    l,n=nd.label(nd.binary_dilation(al,iterations=6));out={}
    for i,sl in enumerate(nd.find_objects(l)):
        m=(l[sl]==i+1)&al[sl]
        if m.sum()<300:continue
        cy=(sl[0].start+sl[0].stop)/2;cx=(sl[1].start+sl[1].stop)/2;k=(int(cy/(H/rows)),int(cx/(W/cols)))
        p=a[sl].copy();p[...,3]=np.where(m,p[...,3],0)
        if k in out:  # 같은 칸 조각 합치기는 하지 않음(가장 큰 것)
            if out[k][1]>m.sum():continue
        out[k]=(p,m.sum())
    return {k:v[0] for k,v in out.items()}
def save(p,name,size=256):
    ys,xs=np.where(p[...,3]>0);p=p[ys.min():ys.max()+1,xs.min():xs.max()+1];q=Image.fromarray(p);z=max(q.size)+8;c=Image.new('RGBA',(z,z));c.alpha_composite(q,((z-q.width)//2,(z-q.height)//2));c.resize((size,size),Image.LANCZOS).save(O+name+'.png')
B=blobs('caps.png',2,3)
for k,n in {(0,0):'c_r',(0,1):'c_g',(0,2):'c_b',(1,0):'c_y',(1,1):'o_r',(1,2):'hair'}.items():save(B[k],n)
B=blobs('open3.png',1,3)
for k,n in {(0,0):'o_g',(0,1):'o_b',(0,2):'o_y'}.items():save(B[k],n)
B=blobs('locket.png',1,1);save(B[(0,0)],'locket')
print('ok')
