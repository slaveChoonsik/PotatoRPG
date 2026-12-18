"""사용자가 보낸 작물 성장 단계 그림(4줄 감자·고구마·당근·밀 × 4칸 씨앗·새싹·자라는 중·다 자람, 투명 배경)을
128x128 투명 그림 16장으로 자른다. 모두 같은 배율, 흙 바닥을 같은 높이에 맞춤, 가장자리는 반투명 없이 깔끔하게.
python3 tools/cropcut.py <그림.png> <출력 폴더>  → crop_{p,s,c,w}{0..3}.png"""
import sys
from PIL import Image;import numpy as np
src,outdir=sys.argv[1],sys.argv[2]
im=np.array(Image.open(src).convert('RGBA')).astype(float)
im[im[:,:,3]<48]=0  # 옅은 번짐 제거
m=im[:,:,3]>0
def runs(ix,gap=8):
    r=[];s=p=ix[0]
    for v in ix[1:]:
        if v>p+gap:r.append((s,p));s=v
        p=v
    r.append((s,p));return r
cx=runs(np.where(m.any(0))[0]);cy=runs(np.where(m.any(1))[0])
assert len(cx)==4 and len(cy)==4,(cx,cy)
rows=['p','s','c','w']
cells={}
for j,(y0,y1) in enumerate(cy):
    for i,(x0,x1) in enumerate(cx):
        sub=im[y0:y1+1,x0:x1+1];mm=sub[:,:,3]>0
        ys=np.where(mm.any(1))[0];xs=np.where(mm.any(0))[0]
        sub=sub[ys[0]:ys[-1]+1,xs[0]:xs[-1]+1]
        cells[(rows[j],i)]=sub
S=max(max(c.shape[0],c.shape[1]) for c in cells.values())
sc=120/S;print('max',S,'scale',round(sc,3))
for (k,i),sub in cells.items():
    H,W=sub.shape[:2];nw,nh=max(1,round(W*sc)),max(1,round(H*sc))
    pre=sub.copy();pre[:,:,:3]*=pre[:,:,3:4]/255
    P=Image.fromarray(pre.astype(np.uint8),'RGBA')
    # 미리 곱한 색으로 박스 축소 → 가장자리 흰/검은 테 없음
    r=np.array(Image.fromarray(pre[:,:,:3].astype(np.uint8)).resize((nw,nh),Image.BOX)).astype(float)
    al=np.array(Image.fromarray(sub[:,:,3].astype(np.uint8)).resize((nw,nh),Image.BOX)).astype(float)
    out=np.zeros((nh,nw,4),np.uint8);on=al>=110
    out[on,:3]=np.clip(r[on]*255/np.maximum(al[on],1)[:,None],0,255);out[on,3]=255
    # 흙 바닥 가운데 기준으로 가로 정렬, 바닥은 y=124에 맞춤
    bot=np.where(on[-6:].any(0))[0];mid=(bot[0]+bot[-1])/2 if len(bot) else nw/2
    c=Image.new('RGBA',(128,128),(0,0,0,0))
    c.alpha_composite(Image.fromarray(out),(int(round(64-mid)),124-nh))
    c.save(f'{outdir}/crop_{k}{i}.png')
