"""서브퀘 #59 그림(2026-12-30 사용자): 빛기둥 시트 4×2(투명) → assets/sq/sq59/pillar.webp (240×440 칸 8장, 발 = 칸 아래 끝, 0~5 솟아오름 · 6~7 사그라듦),
밤바다 CG → cg.webp. 빛 효과라 가장자리 손질(누끼)은 안 함. 사용: python3 tools/sq59/cut.py 원본폴더"""
import sys,os,numpy as np
from PIL import Image
S=sys.argv[1];O=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),'assets/sq/sq59/')
a=np.array(Image.open(S+'/pillar.png').convert('RGBA'));H,W=a.shape[:2];cw,ch=W/4,H/2
CW,CH=240,440;out=Image.new('RGBA',(CW*8,CH))
for r in range(2):
    for c in range(4):
        p=a[int(r*ch):int((r+1)*ch),int(c*cw):int((c+1)*cw)].copy();p[...,3]=np.where(p[...,3]<8,0,p[...,3])
        ys,xs=np.where(p[...,3]>0)
        if not len(ys):continue
        bot=ys.max();cx=int(np.average(xs,weights=p[ys,xs,3]))
        q=Image.fromarray(p)
        # 발(아래 끝)을 칸 아래에, 가로 가운데를 빛 무게중심에
        i=r*4+c
        x0=i*CW+CW//2-cx;y0=CH-2-bot
        tmp=Image.new('RGBA',(CW*8,CH));tmp.paste(q,(x0,y0));m=Image.new('L',(CW*8,CH),0);m.paste(255,(i*CW,0,(i+1)*CW,CH))
        out=Image.composite(Image.alpha_composite(out,tmp),out,m)
out.save(O+'pillar.webp',lossless=True)
Image.open(S+'/cg.png').convert('RGB').save(O+'cg.webp',quality=90)
print('ok')
