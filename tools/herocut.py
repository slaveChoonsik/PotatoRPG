"""카일·리나 ★4 그림: 시트 → assets/u/{kail4,rina4}{_w,_full,_mini,_face,}.png
사용: python3 tools/herocut.py 카일일러스트.png 리나일러스트.png 카일도트.png 리나도트.png [isnet-anime.onnx]  (원본은 저장소에 없음 — 사용자가 보낸 그림)"""
import sys
from PIL import Image
import numpy as np
from scipy import ndimage as ni
IK,IR,DK,DR=sys.argv[1:5];O='assets/u/'
rd=lambda p:np.array(Image.open(p).convert('RGBA')).astype('float32')
def rs(p,s):
    a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,a*255]);h,w=q.shape[:2];z=(max(1,round(w*s)),max(1,round(h*s)))
    c=[np.array(Image.fromarray(q[...,i].copy()).resize(z,Image.LANCZOS)) for i in range(4)];al=np.clip(c[3],0,255);al[al<10]=0
    return np.dstack([np.clip(np.where(al>0,c[i]/np.maximum(al/255,1e-3),0),0,255) for i in range(3)]+[al])
im=lambda p:Image.fromarray(np.clip(p,0,255).astype('uint8'))
def trim(p): ys,xs=np.where(p[...,3]>0);return p[ys.min():ys.max()+1,xs.min():xs.max()+1]
def body(p,fx,glow=None):   # fx=False: 몸통만(바닥 그림자·먼지 제거) / True: 칼빛까지
    p=p.copy();al=p[...,3];h=al.shape[0];mx=p[...,:3].max(-1);mn=p[...,:3].min(-1)
    # 바닥 그림자: 아래쪽의 회보라색 반투명/단색 → 바깥에서 이어진 것만
    sh=(al<235)&(np.arange(h)[:,None]>h*.86)&(mx-mn<70);sh|=(np.abs(p[...,:3]-np.array([92,84,112])).max(-1)<26)&(np.arange(h)[:,None]>h*.9)
    l,n=ni.label(np.pad((al<60)|sh,1,constant_values=True));al[(l==l[0,0])[1:-1,1:-1]]=0
    l,n=ni.label(al>150,np.ones((3,3)));c=ni.sum(np.ones_like(l),l,range(1,n+1));k=1+int(np.argmax(c));main=ni.binary_dilation(l==k,iterations=1)
    if fx:
        q,n=ni.label(al>40,np.ones((3,3)));ed=(set(np.r_[q[0],q[-1],q[:,0],q[:,-1]])-{0})-set(np.unique(q[main]))   # 칸 가장자리에 걸린 옆 그림 조각
        if ed: al[ni.binary_dilation(np.isin(q,list(ed)),iterations=2)]=0
        al[:]=np.where(main,al,np.clip((al-26)*255/215,0,255))
    else: al[:]=np.where(main,al,0);al[al<80]=0
    return p
def cell(S,b,stand,fx,foot=113):      # b=(x0,y0,x1,y1[,몸 중심 x][,배율용 키])
    x0,y0,x1,y1=b[:4];cx=b[4] if len(b)>4 else None;s=103/(b[5] if len(b)>5 else stand);m=2
    r=rs(body(S[max(0,y0-m):y1+m,max(0,x0-m):x1+m],fx),s);ys,xs=np.where(r[...,3]>0);L,Rr=xs.min(),xs.max()+1
    ox=round(60-(cx-x0+m)*s) if cx else round(60-(L+Rr)/2)
    if ox+Rr>119: ox=119-Rr
    if ox+L<1: ox=1-L
    if Rr-L>119 or (y1-y0)*s>113: print('!! 칸보다 큼',b,Rr-L,(y1-y0)*s)
    c=Image.new('RGBA',(120,120));c.paste(im(r),(int(ox),round(foot-(y1-y0+m)*s)));return c
def sheet(F,out):
    W=Image.new('RGBA',(120*len(F),120))
    for i,f in enumerate(F): W.paste(f,(i*120,0))
    W.save(O+out+'_w.png');F[0].save(O+out+'.png');print(out,len(F))
K,R=rd(DK),rd(DR)
A,B,C=(368,12,476,196),(488,12,593,196),(1070,12,1176,196)
kf=[cell(K,b,184,0) for b in (A,A,B,B,A)]
kf+=[cell(K,b,84,0) for b in [(841,523,891,608),(895,524,952,608),(953,524,1009,607),(1011,524,1068,608),(1073,523,1126,608),(492,524,542,608)]]
kf+=[cell(K,b,83,0) for b in [(558,524,604,607),(617,525,664,607),(672,525,717,607),(727,525,774,607),(783,525,827,607),(672,525,717,607)]]
lunge=cell(K,(217,759,318,860),101,0);cr=rs(trim(body(K[888:974,222:309],False)),.95);cr[...,3][cr[...,3]<40]=0;sl=Image.new('RGBA',(120,120));t=im(cr);sl.paste(t,(119-t.width,12));sl=Image.alpha_composite(lunge,sl)   # 찌르기 + 이펙트 줄의 큰 베기
K2=K.copy();K2[706:742,185:196,3]=0;K2[710:742,184:196,3]=0   # 옆 포즈 망토 조각
kf+=[cell(K,(122,760,192,860),99,0),cell(K,(563,762,642,860),99,0),cell(K2,(103,654,193,738,136,88),88,1),sl,lunge,cell(K,(16,765,117,860),97,0)]
sheet(kf,'kail4')
rf=[cell(R,b,138,0) for b in [(349,49,446,187),(465,49,561,187),(582,49,676,187),(697,49,791,187),(815,49,909,187)]]
rf+=[cell(R,b,99,0) for b in [(360,402,424,500),(439,402,500,500),(513,402,576,500),(590,402,652,500),(666,402,730,500),(745,402,809,500)]]
rf+=[cell(R,b,102,0) for b in [(942,400,1004,502),(1015,400,1074,502),(1085,399,1146,502),(1157,400,1217,502),(1228,400,1289,502)]]
rf+=[cell(R,b,118,1) for b in [(442,563,529,681),(570,555,686,681,612),(804,545,910,681,860,124),(937,552,1071,681,None,122),(1096,556,1226,681,None,122),(693,563,809,681,740),(1406,564,1493,681)]]
sheet(rf,'rina4')
# 작은 전신(치비)·얼굴
from PIL import ImageDraw
kb=K.copy();P=lambda q:[(130+x/8,470+y/8) for x,y in q]   # 카일 큰 치비: 발밑 그림자·별을 빼고 부츠 윤곽만 남긴다
g=Image.new('L',(K.shape[1],K.shape[0]));d=ImageDraw.Draw(g)
d.polygon(P([(235,200),(226,330),(250,385),(310,414),(400,428),(470,430),(545,424),(590,395),(610,350),(612,300),(598,200)]),fill=255)
d.polygon(P([(746,200),(738,335),(765,354),(885,358),(905,345),(945,374),(1060,390),(1150,386),(1184,366),(1186,290),(1140,240),(1060,180)]),fill=255)
g=np.array(g);kb[497:,:318,3]=np.where(g[497:,:318]>0,kb[497:,:318,3],0)
y,x=np.mgrid[0:K.shape[0],0:K.shape[1]];star=(x>186)&(x<200)&(y>=515)&(y<526)&(g>0);kb[star]=(62,48,60,255);kb[star&(y>=520)]=(16,10,14,255)
kb=kb[4:526,6:364]
mk,mr=trim(body(kb,False)),trim(body(R[50:550,6:336],False))
for p,n in ((mk,'kail4'),(mr,'rina4')): im(p).save(O+n+'_mini.png');print(n,'mini',p.shape[1],p.shape[0])
def face(p,n,b):   # 머리 전체 + 가슴까지, 아래는 칸 바닥에 맞춤
    p=p[:b[3],b[0]:b[2]];r=rs(p,190/max(p.shape[:2]));c=Image.new('RGBA',(192,192));c.paste(im(r),((192-r.shape[1])//2,192-r.shape[0]));c.save(O+n+'_face.png')
face(mk,'kail4',(30,0,350,330));face(mr,'rina4',(0,0,319,300))
# 큰 전신 일러스트: 배경 제거는 isnet-anime(rembg 배포 모델)로 만든 마스크를 쓴다
def full(path,box,n,model,gaps,fix,H=900):
    import onnxruntime as ort
    i=Image.open(path).convert('RGB').crop(box);w,h=i.size;m=max(w,h);c=Image.new('RGB',(m,m),(255,255,255));c.paste(i,((m-w)//2,(m-h)//2))
    a=(np.array(c.resize((1024,1024),Image.LANCZOS)).astype('float32')/255-np.array([.485,.456,.406],'float32')).transpose(2,0,1)[None].astype('float32')
    s=ort.InferenceSession(model,providers=['CPUExecutionProvider']);o=s.run(None,{s.get_inputs()[0].name:a})[0][0,0];o=(o-o.min())/(o.max()-o.min())
    M=np.array(Image.fromarray((o*255).astype('uint8')).resize((m,m),Image.LANCZOS).crop(((m-w)//2,(m-h)//2,(m-w)//2+w,(m-h)//2+h))).astype('float32')
    M=np.clip((M-70)*255/150,0,255);l,k=ni.label(M>110);c=ni.sum(M>110,l,range(1,k+1));keep=ni.binary_dilation(l==1+int(np.argmax(c)),iterations=2);M[~keep]=0   # 몸과 이어진 것만 (소용돌이·옆 그림·그림자 제거)
    S=np.array(i).astype('float32');mn=S.min(-1);z=np.zeros(mn.shape,bool)   # 머리카락 사이로 비친 흰 배경
    yy,xx=np.where(M>0);k=H/(yy.max()+1-yy.min());X=lambda v:int(v/k+xx.min());Y=lambda v:int(v/k+yy.min())   # gaps는 완성 그림 좌표
    for x0,y0,x1,y1 in gaps: z[Y(y0):Y(y1),X(x0):X(x1)]=1
    q,k=ni.label((mn>243)&z);c=ni.sum(q>0,q,range(1,k+1)) if k else [];gp=np.isin(q,[j+1 for j,v in enumerate(c) if v>=6]);nr=ni.binary_dilation(gp,iterations=2)&z
    M=np.where(nr,np.minimum(M,np.clip((246-mn)*255/90,0,255)),M)
    al=np.maximum(M/255,.02)[...,None];C=np.array(i).astype('float32');C=np.where(M[...,None]<250,np.clip((C-255*(1-al))/al,0,255),C)   # 가장자리 흰빛 빼기
    p=trim(np.dstack([C,M]));r=rs(p,H/p.shape[0]);fix(r);l,k=ni.label(r[...,3]>60,np.ones((3,3)));c=ni.sum(l>0,l,range(1,k+1));r[...,3][~ni.binary_dilation(l==1+int(np.argmax(c)),iterations=2)]=0;im(r).save(O+n+'_full.png');print(n,'full',r.shape[1],r.shape[0])
def fk(r):
    b=r[873:892,380:442];b[...,3][b[...,:3].min(-1)>105]=0;b[...,3][b[...,3]<120]=0   # 오른발 밑 그림자
    b=r[345:385,488:515];b[...,3][b[...,3]<225]=0                                      # 남은 소용돌이
def fr(r): r[847:,262:294,3]=0;r[855:,294:297,3]=0;r[867:,262:352,3]=0;r[850:,347:362,3]=0                  # 왼발 밑 그림자
if len(sys.argv)>5:
    full(IK,(505,0,965,672),'kail4',sys.argv[5],[(300,0,420,90)],fk);full(IR,(515,0,945,592),'rina4',sys.argv[5],[(293,0,393,36),(393,20,440,75)],fr)
