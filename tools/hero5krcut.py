"""카일·리나 ★5 그림 (2026-12-27 사용자 시트 10장) → assets/u/{kail5,rina5}*, assets/acq, assets/fx/circ
사용: python3 tools/hero5krcut.py [isnet-anime.onnx]   (원본은 저장소에 없음: /home/claude/hero5kr/src/{k,r}{1..5}.png)
 1 일러스트(전신 = 가운데 위) · 2 도트 시트 · 3 획득 · 4 궁극기 16장 · 5 스킬(1줄 마법진 · 2줄 찌르기 · 3줄 명중 · 4줄 기둥)
- 도트·얼굴·명중·마법진은 hero9cut 과 같은 틀, 큰 도트는 _mini, 전신 일러스트는 isnet-anime 마스크로 _full(키 900)"""
import sys,os,shutil
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from scipy import ndimage as ni
import hero9cut as h
O=h.O
h.H={'kail5':('hero5kr','k2','k3','k5','k4',.46),'rina5':('hero5kr','r2','r3','r5','r4',.46)}
def soft(p):   # 옅은 안개의 끝이 뚝 끊기지 않게
    S,l,C,ch,cw=h.grid(p);S[...,3]=np.clip((S[...,3]-26)*255/229,0,255);return S,l,C,ch,cw
def fxs(k):
    p=k[0];M={};S,l,C,ch,cw=soft(f'/home/claude/hero5kr/src/{p}4.png');F=[]
    for r in range(4):
        b=h.rowbase(S,l,C,r,ch);F+=[h.cell(S,l,C,r,c,ch,cw,b+6,316,300,14) for c in range(4)]
    M[k]=h.strip(F,f'fx/circ/{k}.png',.86)
    S,l,C,ch,cw=soft(f'/home/claude/hero5kr/src/{p}5.png')
    r={'k':2,'r':2}[p];b=h.rowbase(S,l,C,r,ch);M[k+'_hit']=h.strip([h.cell(S,l,C,r,c,ch,cw,b+6,312,282,14) for c in range(4)],f'fx/circ/{k}_hit.png',.8)
    print(M)
from PIL import ImageDraw
def poly(shape,P):
    g=Image.new('L',(shape[1],shape[0]));d=ImageDraw.Draw(g)
    for q in P: d.polygon(q,fill=255)
    return np.array(g)>0
# 배경 소용돌이·옆 큰 그림·그림자: 원본 좌표. ER = 통째로 지울 곳, YE = 금빛(파랑 아닌 것)만 지울 곳
ER={'kail5':[[(826,0),(966,0),(966,226),(915,213),(884,192),(864,166),(860,120),(832,62)],[(462,0),(735,0),(728,30),(735,75),(700,72),(660,84),(640,140),(605,165),(560,200),(530,235),(535,268),(462,300)],[(462,392),(494,412),(508,396),(520,380),(600,352),(575,372),(552,392),(545,420),(538,470),(550,520),(556,526),(540,626),(462,626)]],
    'rina5':[[(530,0),(690,0),(690,26),(676,48),(664,86),(664,112),(612,116),(584,138),(568,160),(568,200),(566,262),(545,284),(536,292),(530,310)],[(530,430),(541,447),(560,470),(565,500),(571,522),(560,562),(549,601),(549,624),(530,624)],[(833,40),(944,30),(944,222),(925,212),(912,196),(910,168),(900,136),(862,118),(846,112),(834,86)]]}
KEEP={'kail5':(586,[(550,578),(687,736),(808,894),(926,946)]),'rina5':(584,[(548,566),(720,780),(797,858)])}
# 신발 둘레 바닥 그림자: 완성 그림 (x0,820)부터 3배 확대한 좌표의 신발 윤곽 밖을 지움
SH={'kail5':(300,[[(55,0),(60,215),(75,225),(180,229),(258,222),(262,205),(250,125),(256,60),(262,0)],[(585,0),(600,60),(607,150),(611,184),(690,190),(722,182),(726,163),(745,170),(760,190),(850,202),(970,196),(973,170),(930,105),(830,45),(830,0)]],[(50,280),(585,985)]),
    'rina5':(250,[[(90,0),(104,10),(120,60),(117,166),(150,169),(160,58),(185,66),(212,172),(300,177),(366,177),(370,150),(300,86),(285,0)],[(440,0),(458,50),(472,100),(474,209),(513,211),(514,96),(530,88),(549,170),(552,216),(640,232),(712,230),(715,200),(690,158),(645,80),(625,0)]],[(95,380),(440,730)])}
def shoes(k,r):
    x0,P,R=SH[k];g=poly((240,1300),P).astype('uint8')*255;g=np.array(Image.fromarray(g).resize((433,80),Image.BOX)).astype('float32')
    for a,b in R:
        a=x0+a//3;b=min(r.shape[1],x0+b//3);q=r[820:900,a:b,3];q[:]=np.minimum(q,g[:q.shape[0],a-x0:b-x0])
def full(k,box,model,H=900):
    import onnxruntime as ort
    S=np.array(Image.open(f'/home/claude/hero5kr/src/{k[0]}1.png').convert('RGB')).astype('float32')
    z=poly(S.shape,ER[k]);y,x=np.mgrid[0:S.shape[0],0:S.shape[1]]
    if k=='kail5':   # 칼 옆 금빛 소용돌이(칼날 밖)
        yl=(S[...,2]-S[...,0]<18)&(x>650-(y-330)*90/285+7)&(y>492)&(x<668)&(y<590);z|=ni.binary_dilation(yl,iterations=2)&(x>650-(y-330)*90/285+7)&(y>492)
        z|=(S[...,2]-S[...,0]<18)&(x<618-(y-350)*65/265-5)&(y>440)&(y<590)
    fy,ks=KEEP[k];z|=(y>fy)&~np.any([(x>=a)&(x<b) for a,b in ks],0)
    S[z]=255;i=Image.fromarray(S.astype('uint8')).crop(box);w,h_=i.size;m=max(w,h_)+60;c=Image.new('RGB',(m,m),(255,255,255));at=((m-w)//2,(m-h_)//2);c.paste(i,at)
    a=(np.array(c.resize((1024,1024),Image.LANCZOS)).astype('float32')/255-np.array([.485,.456,.406],'float32')).transpose(2,0,1)[None].astype('float32')
    s=ort.InferenceSession(model,providers=['CPUExecutionProvider']);o=s.run(None,{s.get_inputs()[0].name:a})[0][0,0];o=(o-o.min())/(o.max()-o.min())
    M=np.array(Image.fromarray((o*255).astype('uint8')).resize((m,m),Image.LANCZOS).crop((at[0],at[1],at[0]+w,at[1]+h_))).astype('float32')
    M=np.clip((M-70)*255/150,0,255);M[z[box[1]:box[3],box[0]:box[2]]]=0
    l,n=ni.label(M>110);c=ni.sum(M>110,l,range(1,n+1));M[~ni.binary_dilation(l==1+int(np.argmax(c)),iterations=2)]=0
    C=np.array(i).astype('float32');al=np.maximum(M/255,.02)[...,None];C=np.where(M[...,None]<250,np.clip((C-255*(1-al))/al,0,255),C)
    p=np.dstack([C,M]);yy,xx=np.where(M>0);p=p[yy.min():yy.max()+1,xx.min():xx.max()+1];r=h.rs(p,H/p.shape[0]);shoes(k,r);h.im(r).save(O+f'u/{k}_full.png');print(k,'full',r.shape[1],r.shape[0])
def mini(k,y1):   # 큰 도트: 별 이름표·바닥 그림자 빼기, 얼굴 = 머리 전체 + 어깨
    S=h.rd(f'/home/claude/hero5kr/src/{k[0]}2.png')[:y1,:340];A=S[...,3];y,x=np.mgrid[0:S.shape[0],0:S.shape[1]]
    A[(y>y1-34)&(A<205)]=0;sh=(np.abs(S[...,:3]-np.array([101,88,119])).max(-1)<26)&(A<245)&(y>y1-26);A[sh]=0;A[y1-3:][S[y1-3:,:,0]>150]=0;A[A<20]=0;l,n=ni.label(A>90,np.ones((3,3)));c=ni.sum(l>0,l,range(1,n+1));A[~ni.binary_dilation(l==1+int(np.argmax(c)),iterations=1)]=0
    yy,xx=np.where(A>0);p=S[yy.min():yy.max()+1,xx.min():xx.max()+1];h.im(p).save(O+f'u/{k}_mini.png')
    x0,x1,H_={'kail5':(42,318,222),'rina5':(0,268,222)}[k];q=p[:H_,x0:x1];r=h.rs(q,190/max(q.shape[:2]));c=Image.new('RGBA',(192,192));c.paste(h.im(r),((192-r.shape[1])//2,192-r.shape[0]));c.save(O+f'u/{k}_face.png');print(k,'mini',p.shape)
def attack(k):   # 공격 4·5번째 칸: 이펙트 때문에 몸이 작아지지 않게 몸은 같은 배율, 이펙트는 따로 줄여 붙임
    S=h.rd(f'/home/claude/hero5kr/src/{k[0]}2.png');S[...,3]=np.where(S[...,3]<20,0,S[...,3]);W=Image.open(O+f'u/{k}_w.png')
    def cut(b,erase=()):
        P=S[b[1]:b[3],b[0]:b[2]].copy();P[...,3][poly(P.shape,[[(x-b[0],y-b[1]) for x,y in q] for q in erase])]=0
        l,n=ni.label(P[...,3]>20,np.ones((3,3)));ed=(set(np.r_[l[0],l[-1],l[:,0],l[:,-1]])-{0})   # 칸 가장자리에 걸린 작은 조각은 버림
        for i in ed:
            if (l==i).sum()<1500: P[...,3][l==i]=0
        return P
    def put(P,s,at,cv,fade=0):
        r=h.rs(P,s);t=Image.new('RGBA',(120,120));t.paste(h.im(r),at);
        if fade:
            a=np.array(t).astype('float32');m=np.clip(np.minimum(np.arange(120)-1,118-np.arange(120))/fade,0,1);a[...,3]*=m;t=h.im(a)
        return Image.alpha_composite(cv,t)
    N=Image.new('RGBA',(120,120))
    if k=='kail5':
        s=.5;CR=[(984,575),(1120,575),(1120,690),(1100,706),(1046,706),(1020,703),(1006,699),(1006,688),(1042,688),(1042,640),(1022,640),(1022,598),(984,596)];S0=S[...,3].copy();cr=poly(S.shape,[CR])   # 초승달 검기
        S[...,3]=np.where(cr|poly(S.shape,[[(820,556),(870,556),(870,648),(820,648)]]),0,S0);f20=put(cut((826,590,1070,756)),s,(-1,35),N)
        S[...,3]=np.where(cr,S0,0);f20=put(cut((984,576,1118,707)),.42,(64,18),f20);S[...,3]=S0
        f21=put(cut((1086,560,1372,770)),s,(-11,14),N,14)
    else:
        s=.5;f20=put(cut((808,530,1046,734)),s,(1,17),N)
        f21=put(cut((1036,530,1244,734),[[(1186,520),(1250,520),(1250,590),(1215,600),(1186,585)]]),s,(0,17),N);f21=put(cut((1192,528,1346,686)),.4,(58,30),f21)
    W.paste(f20,(20*120,0));W.paste(f21,(21*120,0));W.save(O+f'u/{k}_w.png')
def basic(k):   # 기본 공격: 도트 시트 이펙트 줄의 초승달 · 명중 4장(작게)
    S=h.rd(f'/home/claude/hero5kr/src/{k[0]}2.png');b={'kail5':(8,850,186,990),'rina5':(6,812,204,974)}[k];P=S[b[1]:b[3],b[0]:b[2]].copy();P[...,3][P[...,3]<20]=0
    l,n=ni.label(P[...,3]>40,np.ones((3,3)));c=ni.sum(l>0,l,range(1,n+1));keep=[i+1 for i,v in enumerate(c) if v>60];P[...,3][~ni.binary_dilation(np.isin(l,keep),iterations=2)]=0
    if k=='rina5': P=P[:,::-1]
    yy,xx=np.where(P[...,3]>0);P=P[yy.min():yy.max()+1,xx.min():xx.max()+1];r=h.rs(P,140/P.shape[1]);h.im(r).save(O+f'fx/b/{k[0]}5_sl.png')
    q=h.rd(O+f'fx/circ/{k}_hit.png');n=4;w=q.shape[1]//n;W=Image.new('RGBA',(160*n,152))
    for i in range(n): W.paste(h.im(h.rs(q[:,i*w:(i+1)*w],1,(160,152))),(160*i,0))
    W.save(O+f'fx/b/{k[0]}5_hit.png');print(k,'기본 공격',r.shape)
if __name__=='__main__':
    for k in h.H:
        h.sheet(k);mini(k,{'kail5':596,'rina5':593}[k]);attack(k);fxs(k);basic(k)
    assert len(sys.argv)>1,"isnet-anime.onnx 경로 필요(없으면 _full 이 도트로 남음)";full('kail5',(462,0,964,626),sys.argv[1]);full('rina5',(530,0,942,624),sys.argv[1])
