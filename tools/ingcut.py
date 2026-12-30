"""편의점 요리 재료 64개 자르기 (2026-12-30 사용자 시트 4장, 4×4씩)
python3 tools/ingcut.py 채소시트 양념시트 고기시트 기타시트  →  assets/food/ing/00~63.webp (128px, 투명)
덩어리마다 4×4 칸에 가까운 칸으로 모으고(떨어진 조각 포함), 알파 40 미만 찌꺼기는 지움."""
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
OUT='assets/food/ing/';S=128
def cut(path,base):
    im=np.array(Image.open(path).convert('RGBA'));a=im[:,:,3]
    im[a<40]=0;a=im[:,:,3]
    m=nd.binary_dilation(a>40,iterations=3);lab,n=nd.label(m)
    objs=nd.find_objects(lab);sizes=nd.sum(m,lab,range(1,n+1))
    H,W=a.shape
    # 큰 덩어리 16개의 가운데로 줄·칸 경계를 잡음
    big=sorted(range(n),key=lambda i:-sizes[i])[:16]
    cy=sorted([(objs[i][0].start+objs[i][0].stop)/2 for i in big]);cx=sorted([(objs[i][1].start+objs[i][1].stop)/2 for i in big])
    ry=[np.mean(cy[k*4:k*4+4]) for k in range(4)];rx=[np.mean(cx[k*4:k*4+4]) for k in range(4)]
    cells={}
    for i in range(n):
        if sizes[i]<30:continue
        sl=objs[i];y=(sl[0].start+sl[0].stop)/2;x=(sl[1].start+sl[1].stop)/2
        r=int(np.argmin([abs(y-v) for v in ry]));c=int(np.argmin([abs(x-v) for v in rx]))
        cells.setdefault(r*4+c,[]).append(i+1)
    for k in range(16):
        L=cells.get(k,[]);mk=np.isin(lab,L)
        ys,xs=np.where(mk&(a>0));y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        crop=im[y0:y1,x0:x1].copy();crop[~mk[y0:y1,x0:x1]]=0
        t=Image.fromarray(crop);w,h=t.size;sc=(S-8)/max(w,h);t=t.resize((max(1,round(w*sc)),max(1,round(h*sc))),Image.LANCZOS)
        c=Image.new('RGBA',(S,S));c.alpha_composite(t,((S-t.width)//2,(S-t.height)//2));c.save(f'{OUT}{base+k:02d}.webp',lossless=True)
for j,p in enumerate(sys.argv[1:5]):cut(p,j*16)
print('ok')
