"""천호강림 새 그림 4장(2026-12-31 사용자) → assets/boss/
  kb_orb.webp  여우구슬 4×3(칸 256) = 0~3 떠 있음 · 4~5 금 감 · 6~7 크게 금 감 · 8~9 깨짐 · 10~11 빛 기둥
  kb_dome.webp 수호 결계 4×3(칸 300) = 0~3 생김 · 4~7 유지 · 8~11 큰 충격을 버팀
  kb_desc.webp 강림하는 천호 6칸(바닥 맞춤, 칸 크기 그대로) — 검은 바탕 → 밝기를 알파로
  kb_sky.webp  하늘이 갈라지는 화면(흰 바탕 지움, 위쪽만)
python3 tools/kboss/fx2.py 원본폴더(orb.png dome.png desc.png sky.png)"""
import sys,os,numpy as np
from PIL import Image
sys.path.insert(0,os.path.join(os.path.dirname(__file__),'..','foxmid'))
from bg import unbg
src=sys.argv[1];out='assets/boss'
def grid(a,c,r,S,name):
    H,W=a.shape[:2];cw,ch=W//c,H//r;st=Image.new('RGBA',(S*c*r,S))
    for k in range(c*r):
        f=Image.fromarray(a[(k//c)*ch:(k//c+1)*ch,(k%c)*cw:(k%c+1)*cw]);s=S/max(cw,ch);f=f.resize((round(cw*s),round(ch*s)),Image.LANCZOS)
        st.paste(f,(k*S+(S-f.width)//2,(S-f.height)//2))
    st.save(f'{out}/{name}.webp',quality=90,alpha_quality=95,method=6)
a=np.array(Image.open(f'{src}/orb.png').convert('RGBA'));a[...,3][a[...,3]<14]=0;grid(a,4,3,256,'kb_orb')
a=np.array(Image.open(f'{src}/dome.png').convert('RGBA'));a[...,3][a[...,3]<14]=0;grid(a,4,3,300,'kb_dome')
# 강림: 검은 바탕 → 밝기 알파, 빈 세로줄로 6칸 나눔
rgb=np.array(Image.open(f'{src}/desc.png').convert('RGB')).astype(np.float32);al=np.clip((rgb.max(2)-8)/240,0,1)
col=np.where(al[...,None]>.01,rgb/np.maximum(al[...,None],.01),0);A=np.dstack([np.clip(col,0,255),al*255]).astype(np.uint8)
on=(A[...,3]>20).any(0);xs=[];run=None
for x,v in enumerate(on):
    if v and run is None:run=x
    if not v and run is not None:
        if x-run>40:xs.append((run,x))
        run=None
if run is not None:xs.append((run,len(on)))
print('desc frames',len(xs),xs)
fr=[];
for x0,x1 in xs:
    sub=A[:,x0:x1];ys=np.nonzero((sub[...,3]>20).any(1))[0];fr.append(sub[ys.min():ys.max()+1])
# 빛기둥·분홍 안개가 원본 칸에서 곧게 잘려 네모로 보임(2026-12-31 사용자 「잘려 보여」) → 양옆·위 가장자리를 부드럽게 흐림
def feather(f):
    f=f.copy();h,w=f.shape[:2];x=np.arange(w);y=np.arange(h)
    sm=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
    mx=sm(np.minimum(x,w-1-x)/(w*.2));my=sm(y/(h*.18))
    f[...,3]=(f[...,3]*mx[None,:]*my[:,None]).astype(np.uint8);return f
fr=[feather(f) for f in fr]
FW=max(f.shape[1] for f in fr);FH=max(f.shape[0] for f in fr);s=min(1,520/FH);FW2,FH2=round(FW*s),round(FH*s)
st=Image.new('RGBA',(FW2*len(fr),FH2))
for k,f in enumerate(fr):
    im=Image.fromarray(f);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS);st.paste(im,(k*FW2+(FW2-im.width)//2,FH2-im.height))
st.save(f'{out}/kb_desc.webp',quality=90,alpha_quality=95,method=6);print('desc cell',FW2,FH2)
from bg import _cand,finish
from scipy import ndimage as nd
rgb=np.array(Image.open(f'{src}/sky.png').convert('RGB'));c=_cand(rgb,236,16);lab,n=nd.label(c);H=c.shape[0]
edge=set(np.unique(np.concatenate([lab[-1],lab[H//2:,0],lab[H//2:,-1]])))-{0}   # 아래·옆 아래쪽에서 번지는 흰색만 바탕(가운데 하늘 틈의 흰 빛은 남김)
a=finish(rgb,np.isin(lab,list(edge)));f=a.astype(np.float32);mx=f[...,:3].max(2);mn=f[...,:3].min(2);R_,G_,B_=f[...,0],f[...,1],f[...,2];ray=(mn>120)&(G_>B_+12)&(R_-G_<45)   # 빛줄기(밝고 옅은 색)만 아래로 갈수록 흐리게
yy=np.linspace(0,1,H)[:,None];fade=np.clip((0.5-yy)/0.24,0,1);f[...,3]=np.where(ray,f[...,3]*fade,f[...,3]);a=f.astype(np.uint8);Image.fromarray(a).resize((1280,640),Image.LANCZOS).save(f'{out}/kb_sky.webp',quality=90,alpha_quality=95,method=6)
print('ok')
