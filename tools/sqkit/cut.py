"""서브퀘 #62~#71 공용 그림 자르기 (2026-12-31).
사용:
  python3 tools/sqkit/cut.py sheet 시트.png 출력폴더 열 줄 "포즈목록" "얼굴목록" [기준칸] [키px]
      포즈목록: 쉼표로 칸 번호(왼쪽 위 0부터 가로로). 뒤에 f = 좌우 뒤집기, a = 떨어진 조각 모두 남김, k = 아래쪽 흙/그림자 조각 남김.
                예) "0,1,2a,3f"  · 칸 하나를 위아래 흔들어 늘리려면  "3f+0-3+0-3" (뒤 숫자는 y 이동 px)
      얼굴목록: 쉼표로 칸 번호(정사각 128px로) → f0.png, f1.png …
      → 출력폴더/bald.webp (240×200 칸, 발 192, 키 = 키px)
  python3 tools/sqkit/cut.py items 시트.png 출력폴더 열 줄 "이름목록" [크기]
      이름목록: 쉼표로 칸마다 파일 이름(빈칸이면 건너뜀). 가장 큰 덩어리 + 가까운 조각만 남겨 정사각(기본 256)으로.
  python3 tools/sqkit/cut.py one 그림.png 출력.png [크기]   (한 장짜리 아이템 그림)
흰 바탕 반투명 번짐(알파 낮은 흰색)은 지움. 원본은 이미 투명 PNG.
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
def unfringe(s):
    s=s.copy(); al=s[...,3].astype(int); r,g,b=[s[...,k].astype(int) for k in range(3)]
    kill=(al<40)|((al<200)&(r>225)&(g>225)&(b>225))
    s[...,3]=np.where(kill,0,s[...,3]); return s
def keep(s, mode=''):
    m=s[...,3]>0; lab,n=nd.label(nd.binary_dilation(m,iterations=2))
    if n<=1: return s
    if 'a' in mode:   # 모두 남기되 칸 테두리에 닿은 조각(옆 그림 조각)은 지움
        H,W=m.shape; edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
        sz=nd.sum(m,lab,range(1,n+1)); big=int(np.argmax(sz))+1; edge.discard(big)
        s=s.copy(); s[...,3]=np.where(np.isin(lab,list(edge)),0,s[...,3]); return s
    sz=nd.sum(m,lab,range(1,n+1)); big=int(np.argmax(sz))+1; H=s.shape[0]
    ys,xs=np.where(lab==big); by0,by1,bx0,bx1=ys.min(),ys.max(),xs.min(),xs.max()
    ok=np.zeros(n+1,bool); ok[big]=True
    for k in range(1,n+1):
        if k==big: continue
        yy,xx=np.where(lab==k)
        if 'k' in mode and yy.min()>by0+(by1-by0)*.75: ok[k]=True      # 발밑 흙·그림자
        # 몸 상자 안쪽에 겹치는 큰 조각(들고 있는 물건이 떨어져 그려진 경우)
        if sz[k-1]>sz[big-1]*.04 and xx.min()>=bx0-6 and xx.max()<=bx1+6 and yy.min()>=by0-6 and yy.max()<=by1+6: ok[k]=True
    s=s.copy(); s[...,3]=np.where(ok[lab]&m,s[...,3],0); return s
def grid(path,C,R):
    a=unfringe(np.array(Image.open(path).convert('RGBA'))); H,W=a.shape[:2]; cw,ch=W/C,H/R
    return [a[int(r*ch):int((r+1)*ch),int(c*cw):int((c+1)*cw)] for r in range(R) for c in range(C)]
def bbox(f):
    al=np.array(f)[...,3]>0; ys=np.where(al.any(1))[0]; xs=np.where(al.any(0))[0]; return xs[0],ys[0],xs[-1],ys[-1]
def sq(im,size,bottom=True):
    im=im.crop(im.getbbox()); w,h=im.size; m=max(w,h); q=Image.new('RGBA',(m,m)); q.paste(im,((m-w)//2,(m-h) if bottom else (m-h)//2),im); return q.resize((size,size),Image.LANCZOS)
if sys.argv[1]=='sheet':
    _,_,src,out,C,R,poses,faces=sys.argv[:8]; C,R=int(C),int(R); os.makedirs(out,exist_ok=True)
    ref=int(sys.argv[8]) if len(sys.argv)>8 else 0; TALL=int(sys.argv[9]) if len(sys.argv)>9 else 150
    cells=grid(src,C,R); CW,CH,FOOT=240,200,192
    specs=[]
    for tok in poses.split(','):
        base,*dys=tok.split('+'); n=int(''.join(ch for ch in base if ch.isdigit())); md=''.join(ch for ch in base if not ch.isdigit())
        for dy in (dys or ['0']): specs.append((n,md,int(dy)))
    fr={}
    for n,md,_ in specs:
        if n not in fr: fr[n]=Image.fromarray(keep(cells[n],md))
    x0,t,x1,b=bbox(fr[ref] if ref in fr else Image.fromarray(keep(cells[ref]))); sc=TALL/(b-t+1)
    out_cells=[]
    for n,md,dy in specs:
        f=fr[n].transpose(Image.FLIP_LEFT_RIGHT) if 'f' in md else fr[n]; x0,t,x1,b=bbox(f)
        al=np.array(f)[...,3]>0; low=al[max(0,b-int(40/sc)):b+1]; xs=np.where(low.any(0))[0]; cx=(xs[0]+xs[-1])/2
        g=f.resize((round(f.width*sc),round(f.height*sc)),Image.LANCZOS); c=Image.new('RGBA',(CW,CH)); c.paste(g,(round(CW/2-cx*sc),round(FOOT-b*sc)-dy),g)
        a=np.array(c)[...,3]
        if a[:,0].max() or a[:,-1].max() or a[0].max(): print('경고: 칸',len(out_cells),'(원본',n,') 가장자리 닿음')
        out_cells.append(c)
    sh=Image.new('RGBA',(CW*len(out_cells),CH))
    for i,c in enumerate(out_cells): sh.paste(c,(i*CW,0))
    sh.save(f'{out}/bald.webp',lossless=True); print('frames',len(out_cells),'scale',round(sc,3))
    for i,n in enumerate([int(z) for z in faces.split(',') if z!='']):
        sq(Image.fromarray(keep(cells[n])),128).save(f'{out}/f{i}.png')
elif sys.argv[1]=='items':
    _,_,src,out,C,R,names=sys.argv[:7]; size=int(sys.argv[7]) if len(sys.argv)>7 else 256; os.makedirs(out,exist_ok=True)
    cells=grid(src,int(C),int(R))
    for i,nm in enumerate(names.split(',')):
        nm,_,md=nm.partition(':')   # 이름:a = 떨어진 조각 모두 남김(칸 테두리에 닿은 것만 지움)
        if nm and i<len(cells): sq(Image.fromarray(keep(cells[i],md)),size,bottom=not md).save(f'{out}/{nm}.png')
elif sys.argv[1]=='one':
    src,dst=sys.argv[2],sys.argv[3]; size=int(sys.argv[4]) if len(sys.argv)>4 else 256
    a=unfringe(np.array(Image.open(src).convert('RGBA'))); os.makedirs(os.path.dirname(dst),exist_ok=True); sq(Image.fromarray(keep(a)),size).save(dst)
print('ok')
