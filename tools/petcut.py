"""펫 시트(배경 투명) → assets/pet/키.png(64px 칸 10개: 대기4+걷기6) + 키_ic.png(256)
사용: python3 tools/petcut.py 시트폴더   (원본 시트는 저장소에 없음 — 사용자가 보낸 그림)
칸은 시트 안 좌표(x0,y0,x1,y1)로 적고, 그 안에서 가장 큰 덩어리만 남긴다(반짝이·먼지·옆 그림 제거). 발밑 회색 그림자는 깎아낸다."""
import sys
from PIL import Image
import numpy as np
from scipy import ndimage as ni
N8=np.ones((3,3))
def part(a,box,shadow=True,pad=3):
    x0,y0,x1,y1=box;p=a[max(0,y0-pad):y1+pad,max(0,x0-pad):x1+pad].copy();al=p[...,3]
    l,n=ni.label(al>140,N8);c=ni.sum(np.ones_like(l),l,range(1,n+1));m=l==1+int(np.argmax(c))
    if shadow:  # 아래쪽 밝은 회색(그림자)을 바깥에서부터 깎는다. 짙은 외곽선에서 멈춤
        mx=p[...,:3].max(2);mn=p[...,:3].min(2);ys=np.where(m.any(1))[0];lim=ys[-1]-(ys[-1]-ys[0])*.14
        g=((mx-mn<60)&(mx>70)|(p[...,3]<205))&(np.arange(m.shape[0])[:,None]>lim)
        for _ in range(30):
            e=m&~ni.binary_erosion(m);k=e&g
            if not k.any():break
            m&=~k
        l,n=ni.label(m,N8);c=ni.sum(np.ones_like(l),l,range(1,n+1));m=l==1+int(np.argmax(c))
    al=np.where(m,np.where(al>215,255,al),0);p[...,3]=al
    ys,xs=np.where(al>0);return p[ys.min():ys.max()+1,xs.min():xs.max()+1]
def resize(p,s):  # 알파 곱 상태로 크기를 바꿔 흰 테가 생기지 않게
    k=p[...,3:]/255;q=np.dstack([p[...,:3]*k,k*255]);h,w=q.shape[:2];sz=(max(1,round(w*s)),max(1,round(h*s)))
    c=[np.array(Image.fromarray(q[...,i].copy()).resize(sz,Image.LANCZOS)) for i in range(4)]
    al=np.clip(c[3],0,255);al[al<24]=0
    return np.dstack([np.clip(np.where(al>0,c[i]/np.maximum(al/255,1e-3),0),0,255) for i in range(3)]+[al]).astype('uint8')
def sheet(a,idle,walk,out,icon,eq,sh=True):
    P=[part(a,b,sh) for b in idle+walk];H=max(p.shape[0] for p in P[:4]);W=max(p.shape[1] for p in P[:4 if eq else 10]);s=min(58/H,62/W)
    sw=s*H/max(p.shape[0] for p in P[4:])*.98 if eq else s   # eq: 걷기 그림이 시트에서 더 작게 그려진 경우 대기와 키를 맞춤
    S=Image.new('RGBA',(640,64))
    for i,p in enumerate(P):
        r=Image.fromarray(resize(p,s if i<4 else sw));S.paste(r,(i*64+(64-r.width)//2,62-r.height))
    S.save(f'assets/pet/{out}.png');q=part(a,icon,False);s=min(250/q.shape[0],250/q.shape[1]);r=Image.fromarray(resize(q,s));I=Image.new('RGBA',(256,256));I.paste(r,((256-r.width)//2,(256-r.height)//2));I.save(f'assets/pet/{out}_ic.png')
R={'deer':('d6a0a4f7',[(313,296,421,414),(490,295,595,413),(661,295,763,413),(1005,295,1113,414)],[(285,440,377,543),(575,440,664,543),(716,441,807,544),(1004,440,1095,544),(1146,440,1238,543),(1288,440,1381,543)],(46,10,347,291),1),
 'gdeer':('2c04cc8b',[(319,297,436,420),(538,297,659,422),(751,299,873,422),(974,299,1099,422)],[(304,436,420,551),(495,435,609,551),(680,436,800,551),(875,441,990,552),(1066,436,1185,551),(1253,436,1374,550)],(39,0,354,298),1),
 'baekseol':('ff395c60',[(853,107,966,232),(988,108,1099,232),(1122,108,1235,232),(1258,107,1371,232)],[(32,363,165,465),(170,363,280,466),(281,359,394,466),(397,360,514,466),(514,358,634,465),(638,358,758,465)],(10,22,270,286),0),
 'siru':('7b332c6f',[(862,104,979,250),(994,104,1110,250),(1125,105,1240,249),(1257,104,1374,250)],[(25,352,168,472),(170,353,289,472),(292,352,410,471),(408,351,533,466),(535,351,652,473),(651,351,775,473)],(13,29,287,291),0),
 'ber3':('21422c88',[(891,104,999,275),(1020,108,1126,275),(1147,107,1252,275),(1274,108,1380,275)],[(48,398,129,522),(156,398,237,522),(265,399,346,523),(374,399,454,522),(481,397,561,521),(589,398,669,523)],(12,25,286,327),1)}
if __name__=='__main__':
    for k,(f,i,w,ic,eq) in R.items(): sheet(np.array(Image.open(f'{sys.argv[1]}/{f}-image.png').convert('RGBA')).astype('float32'),i,w,k,ic,eq,k!='ber3')
