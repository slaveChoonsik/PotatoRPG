import numpy as np,os
from PIL import Image
from cut import *
os.makedirs('npc',exist_ok=True)
def build(path,regions,out,CS=200,H=170):
    A=np.array(Image.open(path).convert('RGBA'))
    W=[];names=[]
    for nm,(x0,y0,x1,y1,n,h) in regions:
        cs=cells(A[y0:y1,x0:x1],n,amin=1500,att=22)
        if len(cs)!=n: print('!!',nm,len(cs))
        sc=(h or H)/max(c['bh'] for c in cs)
        for i,c in enumerate(cs): W.append(place(c,CS,sc,8));names.append(f'{nm}{i}')
    im=Image.new('RGBA',(CS*len(W),CS))
    for i,c in enumerate(W): im.paste(Image.fromarray(np.clip(c,0,255).astype('uint8')),(i*CS,0))
    im.save(out,quality=92,alpha_quality=100,method=6) if out.endswith('webp') else im.save(out)
    print(out,len(W),' '.join(f'{i}:{n}' for i,n in enumerate(names)))
def faces(path,box,n,pref):
    A=np.array(Image.open(path).convert('RGBA'));x0,y0,x1,y1=box
    cs=cells(A[y0:y1,x0:x1],n,amin=3000)
    for k,c in enumerate(cs):
        p=tidy(c['p']);s=min(240/p.shape[1],240/p.shape[0]);r=resize(p,s);cv=np.zeros((256,256,4),np.float32);h,w=r.shape[:2]
        cv[256-h:,(256-w)//2:(256-w)//2+w]=r;Image.fromarray(np.clip(cv,0,255).astype('uint8')).save(f'{pref}{k}.png')
    print(pref,len(cs))
# 메타몽 관리 담당 대머리
M='/home/claude/up/f6a1e065.png'
build(M,[('view',(275,0,645,190,4,0)),('idle',(780,0,1250,190,4,0)),('fw',(285,190,600,325,4,0)),('bw',(285,325,600,455,4,0)),
 ('left',(285,455,600,595,4,0)),('right',(285,595,598,740,4,0)),('pa',(615,195,1536,465,6,0)),('pb',(596,500,736,800,1,0)),('pc',(736,500,1536,800,6,0))],'npc/mm23.webp')
faces(M,(30,830,1536,1024),8,'npc/mm23_f')
B='/home/claude/up/539c5baf.png'
build(B,[('r',(440,0,1420,138,6,0)),('l',(440,138,1420,278,6,0)),('f',(440,278,1420,432,6,0)),('b',(440,432,1420,595,6,0)),('p',(50,600,1500,880,6,0))],'npc/bike24.webp')
faces(B,(90,875,1460,1024),6,'npc/bike24_f')
