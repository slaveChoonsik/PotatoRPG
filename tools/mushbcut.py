# 머쉬 본체(EP.06) 시트 따기: 사용자 그림 4d0c2dcc.png(대기·공격·마법진·폭주·패배 시트, /mnt/project-files/sq2125/src/)를 ep6/ 에 두고 python3 tools/mushbcut.py assets/ep6
import numpy as np, json, sys
from PIL import Image
from scipy import ndimage
src='ep6/4d0c2dcc.png'; out=sys.argv[1]
im=Image.open(src).convert('RGBA'); A=np.asarray(im).copy()
al=A[...,3]
m=ndimage.binary_opening(al>60,iterations=1)
lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=4))
# relabel to match seg.py ordering
objs=ndimage.find_objects(lab); boxes=[]
for k,s in enumerate(objs):
    ys,xs=s; area=(lab[s]==k+1).sum()
    if area<400: continue
    boxes.append((xs.start,ys.start,xs.stop,ys.stop,k+1))
boxes.sort(key=lambda b:(b[1]//60,b[0]))
ID={i:b[4] for i,b in enumerate(boxes)}
def piece(ids,xr=None):
    mk=np.isin(lab,[ID[i] for i in ids])
    if xr: X=np.arange(mk.shape[1]); mk&=(X>=xr[0])[None,:]&(X<xr[1])[None,:]
    mk=ndimage.binary_dilation(mk,iterations=2)
    P=A.copy(); P[~mk,3]=0; P[P[...,3]<16,3]=0; P[P[...,3]>=240,3]=255
    ys,xs=np.where(P[...,3]>0); x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    return Image.fromarray(P[y0:y1,x0:x1])
# split walk (id 7) by projection
mk7=np.isin(lab,[ID[7]]); proj=(mk7&(al>120)).sum(0); xs=np.where(proj>0)[0]
segs=[];start=xs[0];prev=xs[0]
for x in xs[1:]:
    if x-prev>2: segs.append((start,prev+1)); start=x
    prev=x
segs.append((start,prev+1)); segs=[s for s in segs if s[1]-s[0]>30]
print('walk segs',segs)
FR={'idle':[[3],[4],[5],[6]],'emo':[[10],[11],[12],[17]],'cast':[[13],[14],[15],[16]],'shoot':[[19],[20],[21],[22]],
 'petal':[[24],[25],[26,30,31],[27,28,29,32]],'rise':[[33],[34]],'kneel':[[40],[35]],'cast2':[[36],[39]],
 'rage':[[41],[42],[43],[44,45]],'weak':[[47,46],[48,49],[50],[51]],'fall':[[52],[53],[54],[55]]}
frames=[];F={}
for k,L in FR.items():
    F[k]=[]
    for ids in L: F[k].append(len(frames)); frames.append(piece(ids))
F['walk']=[]
for s in segs: F['walk'].append(len(frames)); frames.append(piece([7],(s[0]-3,s[1]+3)))
CW,CH=240,170
sheet=Image.new('RGBA',(CW*len(frames),CH),(0,0,0,0))
for i,p in enumerate(frames):
    a=np.asarray(p)[...,3]; h=a.shape[0]
    lo=a[int(h*.55):]; ys,xs=np.where(lo>200); cx=int(np.median(xs)) if len(xs) else p.width//2
    x=i*CW+CW//2-cx; y=CH-4-p.height
    tmp=Image.new('RGBA',sheet.size,(0,0,0,0)); tmp.paste(p,(x,max(0,y))); sheet.alpha_composite(tmp)
    if x<i*CW or x+p.width>(i+1)*CW: print('overflow',i,p.size,cx)
sheet.save(out+'/mushb.webp',quality=90,alpha_quality=100,method=6)
FX={'flower':[56],'circle':[57],'shield':[37],'beam':[38],'bolt':[61,71],'orb':[62],'flame':[58],'boom':[59,60,70],'proj':[23]}
for k,ids in FX.items(): piece(ids).save(out+'/fx_'+k+'.webp',lossless=True)
# face from portrait (id 0)
P=piece([0]); P.crop((60,40,300,280)).resize((256,256),Image.LANCZOS).save(out+'/face.png')
json.dump({'cw':CW,'ch':CH,'F':F,'n':len(frames)},open(out+'/mushb.json','w'))
print(F, len(frames))
