"""지하 도박장 그림 자르기 (2026-12-23 사용자 그림).
python3 tools/casinocut.py <원본 폴더>   (room.png 맵 · mask.png 초록 이동 구역 · slotbg.png 슬롯 화면 · sym.png 그림 9개 · btn.png 단추 12개 · lever.png 레버 6프레임)
원본은 투명 PNG. 알파 20 미만 찌꺼기는 지우고 덩어리(연결 성분)별로 딴다.
만드는 것 (assets/casino/):
  room.webp(1672×941) · slotbg.webp · sym.webp(160px 칸 9개: 감자·고구마·당근·코인·대머리·리본·메타몽·별·왕관)
  b_*.webp(단추 160px) · lever.webp(180×380 칸 6개, 받침 가운데 = 칸의 (90,190))
  그리고 마스크 문자열(96×64)을 stdout 으로 출력 → 26n-casino.js 의 CASMASK
"""
import sys,os
from PIL import Image
import numpy as np
from scipy import ndimage
SRC=sys.argv[1];OUT='assets/casino'
def comps(f,thr=20):
    a=np.array(Image.open(os.path.join(SRC,f)).convert('RGBA'));a[a[...,3]<thr]=0
    lab,n=ndimage.label(a[...,3]>0,structure=np.ones((3,3)));obj=ndimage.find_objects(lab);sz=ndimage.sum(np.ones(lab.shape),lab,range(1,n+1))
    big=[i for i in range(n) if sz[i]>=400];out=[]
    for i in big:
        o=obj[i];y0,y1,x0,x1=o[0].start,o[0].stop,o[1].start,o[1].stop
        m=lab==i+1
        # 같은 그림 안의 작은 조각(반짝이 등)도 포함: 큰 덩어리 상자 안의 작은 성분
        for j in range(n):
            if sz[j]<400:
                oj=obj[j]
                if oj[0].start>=y0-30 and oj[0].stop<=y1+30 and oj[1].start>=x0-30 and oj[1].stop<=x1+30:
                    m|=lab==j+1;y0=min(y0,oj[0].start);y1=max(y1,oj[0].stop);x0=min(x0,oj[1].start);x1=max(x1,oj[1].stop)
        b=a.copy();b[~m]=0
        out.append(((x0,y0,x1,y1),b))
    return out
def fit(arr,box,S,pad=6):
    x0,y0,x1,y1=box;im=Image.fromarray(arr[y0:y1,x0:x1]);k=(S-2*pad)/max(im.size)
    im=im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS)
    cv=Image.new('RGBA',(S,S),(0,0,0,0));cv.alpha_composite(im,((S-im.width)//2,(S-im.height)//2));return cv
def main():
    os.makedirs(OUT,exist_ok=True)
    Image.open(os.path.join(SRC,'room.png')).convert('RGB').resize((1672,941),Image.LANCZOS).save(f'{OUT}/room.webp',quality=92)
    Image.open(os.path.join(SRC,'slotbg.png')).convert('RGB').save(f'{OUT}/slotbg.webp',quality=92)
    s=comps('sym.png');s.sort(key=lambda t:(t[0][1]//400*10+t[0][0]//400))
    # 칸 중심으로 줄·열 정렬 (그림마다 위치가 들쭉날쭉해서 중심으로)
    s.sort(key=lambda t:(int(((t[0][1]+t[0][3])/2)//418),int(((t[0][0]+t[0][2])/2)//418)))
    assert len(s)==9,len(s)
    sh=Image.new('RGBA',(160*9,160),(0,0,0,0))
    for i,(bx,a) in enumerate(s):sh.alpha_composite(fit(a,bx,160),(i*160,0))
    sh.save(f'{OUT}/sym.webp',lossless=True)
    b=comps('btn.png');b.sort(key=lambda t:(int(((t[0][1]+t[0][3])/2)//256),int(((t[0][0]+t[0][2])/2)//480)))
    assert len(b)==12,len(b)
    N=['spin','spin_p','spin_x','minus','minus_p','plus','plus_p','max','max_p','auto','auto_p','close']
    for n,(bx,a) in zip(N,b):fit(a,bx,160,4).save(f'{OUT}/b_{n}.webp',lossless=True)
    l=comps('lever.png');l.sort(key=lambda t:t[0][0]);assert len(l)==6,len(l)
    full=np.array(Image.open(os.path.join(SRC,'lever.png')).convert('RGBA'))
    sh=Image.new('RGBA',(180*6,380),(0,0,0,0))
    for i,(bx,a) in enumerate(l):
        x0,y0,x1,y1=bx
        # 받침(짙은 보라 원) 가운데 = 피벗
        sub=a[y0:y1,x0:x1].astype(int);dk=(sub[...,3]>200)&(sub[...,0]<90)&(sub[...,1]<50)&(sub[...,2]<70)
        ys,xs=np.nonzero(dk);cy,cx=np.median(ys),np.median(xs)
        # 받침 한가운데 분홍 보석(공 말고)의 중심으로 맞춤: 어두운 받침 근처의 분홍 화소
        pk=(sub[...,3]>200)&(sub[...,0]>180)&(sub[...,1]<90)&(sub[...,2]>80)
        yy,xx=np.nonzero(pk);near=(yy-cy)**2+(xx-cx)**2<45**2
        if near.sum()>10:cy,cx=yy[near].mean(),xx[near].mean()
        py,px=y0+int(round(cy)),x0+int(round(cx))
        cell=Image.new('RGBA',(360,760),(0,0,0,0));im=Image.fromarray(a[y0:y1,x0:x1])
        cell.alpha_composite(im,(180-(px-x0),380-(py-y0)))
        sh.alpha_composite(cell.resize((180,380),Image.LANCZOS),(i*180,0))
    sh.save(f'{OUT}/lever.webp',lossless=True)
    # 이동 마스크: 초록(이동 가능) 칸 96×64
    m=np.asarray(Image.open(os.path.join(SRC,'mask.png')).convert('RGB').resize((1672,941))).astype(int)
    g=(m[...,1]>m[...,0]+40)&(m[...,1]>m[...,2]+40)
    rows=[]
    for gy in range(64):
        y0,y1=int(gy*941/64),int((gy+1)*941/64);r=''
        for gx in range(96):
            x0,x1=int(gx*1672/96),int((gx+1)*1672/96);r+='1' if g[y0:y1,x0:x1].mean()>.5 else '0'
        rows.append(r)
    # 계단 출구까지 길 (가운데 아래)
    for gy in range(56,62):
        rows[gy]=rows[gy][:45]+'111111'+rows[gy][51:]
    print('|'.join(rows))
main()
