"""랭킹 부품 시트(초록 배경) → assets/ui/rank/*.webp   사용: python3 tools/rankcut.py <시트.png>"""
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
I=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float);H,W=I.shape[:2]
bg=np.median(I[2:12,2:200].reshape(-1,3),0);ex=I[...,1]-np.maximum(I[...,0],I[...,2]);k=bg[1]-max(bg[0],bg[2])
a=np.clip(1-(ex-6)/(k-26),0,1);a[a<.06]=0
C=np.clip((I-(1-a[...,None])*bg)/np.maximum(a[...,None],.06),0,255)       # 초록을 섞인 만큼 빼 줌
m=np.maximum(C[...,0],C[...,2]);C[...,1]=np.where(a<.999,np.minimum(C[...,1],m),C[...,1])  # 가장자리 초록기 제거
lab,n=nd.label(a>.3,np.ones((3,3)));bx=[(s[1].start,s[0].start,s[1].stop,s[0].stop,i+1) for i,s in enumerate(nd.find_objects(lab)) if (s[0].stop-s[0].start)*(s[1].stop-s[1].start)>2000]
print(len(bx),[b[:4] for b in bx])
def cut(name,x0,y0,x1,y1,ids,w=None):
    keep=nd.binary_dilation(np.isin(lab,ids),iterations=2);A=np.where(keep,a,0)
    im=Image.fromarray(np.dstack([C,A*255]).round().astype('uint8'),'RGBA').crop((x0,y0,x1,y1))
    if w:
        p=np.asarray(im).astype(float);al=p[...,3:]/255;p[...,:3]*=al;h=round(im.height*w/im.width)
        ch=[np.asarray(Image.fromarray(p[...,c].astype('float32')).resize((w,h),Image.LANCZOS)) for c in range(4)];q=np.dstack(ch);al=np.maximum(q[...,3:]/255,1e-3);q[...,:3]/=al;im=Image.fromarray(np.clip(q,0,255).round().astype('uint8'),'RGBA')
    im.save(f'assets/ui/rank/{name}.webp',quality=93,method=6);print(name,im.size)
rows=sorted([b for b in bx if b[2]-b[0]>1000],key=lambda b:b[1]);sm=sorted([b for b in bx if b[2]-b[0]<=1000],key=lambda b:b[0])
assert len(rows)==5 and len(sm)==7
X0=min(b[0] for b in rows)-1;X1=max(b[2] for b in rows)+1;hh=max(b[3]-b[1] for b in rows)+2
for b,nm in zip(rows,['row1','row2','row3','row','rowme']):cut(nm,X0,b[3]+1-hh,X1,b[3]+1,[b[4]])
for b,nm in zip(sm,['m1','m2','m3','badge','face','close','sword']):cut(nm,b[0]-1,b[1]-1,b[2]+1,b[3]+1,[b[4]],{'sword':120}.get(nm))
# 닫기는 바탕 그림에 이미 테두리가 있어서 X 모양만 씀
b=sm[5];cx,cy=(b[0]+b[2])//2,(b[1]+b[3])//2;s=I[cy-46:cy+46,cx-46:cx+46];A=np.clip((s[...,1]-110)/90,0,1);l2,_=nd.label(A>.2);A=np.where(nd.binary_dilation(l2==l2[46,46],iterations=1),A,0)
Image.fromarray(np.dstack([np.broadcast_to([255,240,232],s.shape),A*255]).astype('uint8'),'RGBA').save('assets/ui/rank/x.webp',quality=95)
