"""서브퀘 #08 「메타몽 마피아」 그림 따기 → assets/sq/mf/*.png
사용: python3 tools/mafiacut.py 시트폴더   (원본 시트는 저장소에 없음 — 사용자가 보낸 그림)
번호는 알파 140 이상 덩어리를 왼쪽 위부터 매긴 번호(ni.label 순서). 고른 덩어리만 남기므로 옆 그림·글자가 섞이지 않는다.
배우 칸: 220×190, 서 있는 키 120, 발 바닥선 182 / 나르기 칸: 270×190"""
import sys,os,json
from PIL import Image
import numpy as np
from scipy import ndimage as ni
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from petcut import resize
SRC=sys.argv[1];OUT='assets/sq/mf/';N8=np.ones((3,3));C={}
def load(n):
    if n not in C:
        a=np.array(Image.open(f'{SRC}/{n}-image.png').convert('RGBA')).astype('float32');l,k=ni.label(a[...,3]>140,N8);C[n]=(a,l,ni.find_objects(l))
    return C[n]
def cut(n,ids,shadow=True):
    a,l,ob=load(n);ids=ids if isinstance(ids,(list,tuple)) else [ids]
    y0=min(ob[i-1][0].start for i in ids);y1=max(ob[i-1][0].stop for i in ids);x0=min(ob[i-1][1].start for i in ids);x1=max(ob[i-1][1].stop for i in ids)
    p=a[y0:y1,x0:x1].copy();m=np.isin(l[y0:y1,x0:x1],ids)
    if shadow:  # 발밑 그림자: 아래쪽 바깥에서부터 밝거나 반투명한 픽셀을 깎는다
        g=((p[...,3]<215)&(np.arange(m.shape[0])[:,None]>m.shape[0]*.8))
        for _ in range(20):
            k=m&~ni.binary_erosion(m)&g
            if not k.any():break
            m&=~k
        L,c=ni.label(m,N8);s=ni.sum(np.ones_like(L),L,range(1,c+1));m=np.isin(L,[i+1 for i in range(c) if s[i]>=25])
    p[...,3]=np.where(m,np.where(p[...,3]>205,255,p[...,3]),0);return p
def body(p):  # 가로 자리: 몸통(아래쪽 40%)의 가운데를 칸 가운데에
    al=p[...,3]>120;h=al.shape[0];xs=np.where(al[int(h*.72):].any(0))[0];return (xs[0]+xs[-1])/2 if len(xs) else p.shape[1]/2
def actor(name,frames,cw=220,ch=190,H=120):
    """frames: [(포즈, 시트, [번호들], 그 줄에서 서 있는 키, 중심모드)]"""
    idx={};cells=[]
    for f in frames:
        pose,sh,ids,ref=f[:4];mode=f[4] if len(f)>4 else 'b';idx[pose]=list(range(len(cells),len(cells)+len(ids)))
        for i in ids:
            p=cut(sh,i);s=H/ref;r=Image.fromarray(resize(p,s));cx=(body(p) if mode=='b' else p.shape[1]/2 if mode=='c' else mode)*s
            c=Image.new('RGBA',(cw,ch));x=round(cw/2-cx);x=max(0,min(cw-r.width,x));c.paste(r,(x,ch-8-r.height));cells.append(c)
            if r.width>cw or r.height>ch-8:print('칸 넘침',name,pose,i,r.size)
    W=Image.new('RGBA',(cw*len(cells),ch))
    for i,c in enumerate(cells):W.paste(c,(i*cw,0))
    W.save(OUT+name+'.png');return {'cw':cw,'ch':ch,'ref':H,'foot':8,'F':idx}
M={}
P,S5,S7,S9,V,HO,DR,DT,CA='a13f6624','9825a474','51f5daa7','b3449e33','c569a810','5d67277a','9b7aca80','b6b1dd87','9a103e46'
def part4(i,b,sd,run,re1,vote,chant,shine,bow,cover):
    return [('idle',P,i,70),('back',P,[b],80),('side',P,[sd],80),('run',P,run,56),('susp',P,[re1[0]],62),('ang',P,[re1[1]],62),('point',P,[re1[3]],62),('cheer',P,[re1[4]],66),('clap',P,[re1[5],re1[2]],62),('vote',P,[vote],62),('chant',P,[chant,vote],62),('shine',P,[shine],62),('bow',P,[bow],60),('cover',P,[cover],60)]
M['fat']=actor('fat',part4([148,150,152,149],12,9,[207,208,209,210],[297,274,293,294,281,295],447,454,450,460,451))
M['thin']=actor('thin',part4([135,136,137,138],15,16,[220,221,222,223],[285,276,286,287,444,288],444,455,446,464,458))
M['hood']=actor('hood',part4([133,140,141,142],19,20,[212,213,214,205],[272,277,283,284,280,289],445,448,449,465,457))
M['tank']=actor('tank',part4([144,134,145,146],23,24,[215,216,217,218],[291,273,290,296,265,292],440,452,453,466,456))
M['badge']=actor('badge',[('idle',S5,[8,8,8,9],110),('back',S5,[5],110),('side',S5,[4],110),('run',S5,[13,14,15,16,17,18],86),('susp',S5,[60],97),('ang',S5,[68],97),('point',S5,[68,98],97),('cheer',S5,[52,58],100),('clap',S5,[64,61],97),('vote',S5,[93,95],97),('chant',S5,[177,178,181],97),('shine',S5,[66],97),('bow',S5,[108],97),('cover',S5,[101],97)])
M['vest']=actor('vest',[('idle',S7,[15,16,17,18],110),('back',S7,[12],110),('side',S7,[11],110),('run',S7,[34,37,33,35,36],102),('susp',S7,[73],110),('ang',S7,[68],110),('point',S7,[76],108),('cheer',S7,[71,72],108),('clap',S7,[64,75],110),('vote',S7,[71],108),('chant',S7,[75,72],108),('shine',S7,[68],110),('bow',S7,[97],97),('cover',S7,[91],97)])
M['robe']=actor('robe',[('idle',S9,[14,15,14,11],125),('back',S9,[8],129),('side',S9,[7],129),('run',S9,[16,17,18,19,20],95),('susp',S9,[64],106),('ang',S9,[60],108),('point',S9,[51],109),('cheer',S9,[86,87],111),('clap',S9,[99,100],101),('vote',S9,[94],103),('chant',S9,[88,86],111),('shine',S9,[100],101),('bow',S9,[113],97),('cover',S9,[107],97)])
M['vic']=actor('vic',[('idle',V,[7,8,7,9],109),('back',V,[4],109),('side',V,[3],109),('run',V,[32,33,34,35,36,37],92),('shock',V,[53],101),('look',V,[56,61],98),('plead',V,[51,48],98),('trem',V,[78,79,80],97),('cover',V,[85,86],97),('fall',V,[93,94,96,100],97,'c'),('dead',V,[101],97,'c'),('bow',V,[129],97,'c')])
M['host']=actor('host',[('idle',HO,[6,6,6,7],166),('back',HO,[4],168),('side',HO,[2],170),('run',HO,[23,24,25,26],113),('arms',HO,[33],191),('rule',HO,[34],191),('hand',HO,[35],191),('point',HO,[36],190),('charge',HO,[31],180),('fire',HO,[47],178),('done',HO,[52],183),('say',HO,[50],192),('night',HO,[[70,90,91]],202,130),('talk',HO,[79],203),('morn',HO,[[68,84,85,86,92]],188,178)],cw=250)
M['doc8']=actor('doc8',[('idle',DR,[20,24],145),('back',DR,[109],142),('side',DR,[109],142),('wave',DR,[17,19],145),('rule',DR,[21,22],145),('arms',DR,[13,23],145),('susp',DR,[26,13],145),('glare',DR,[14,15],145),('point',DR,[11],145),('chant',DR,[96,97,98],142),('smug',DR,[43,47],145),('vote',DR,[46],146),('bow',DR,[59],145),('up',DR,[53],145),('clap',DR,[50,51],145),('shine',DR,[93],142),('shock',DR,[102],142),('look',DR,[109,105,110],142),('deny',DR,[107,108],142),('sweat',DR,[152,153],133),('plead',DR,[149,148],138)])
M['dtA']=actor('dtA',[('idle',DT,[27,27,12,13],69),('back',DT,[29],69),('side',DT,[30],69),('susp',DT,[98],91),('vote',DT,[92],91),('chant',DT,[92,95],91),('point',DT,[92],91),('bow',DT,[107],91),('up',DT,[95,96],91),('change',DT,[113,114,116,117,121,124,132,145,138,147,139],84,'c')])
M['dtB']=actor('dtB',[('idle',DT,[33,33,18,33],72),('back',DT,[35],72),('side',DT,[36],72),('susp',DT,[99],91),('vote',DT,[91],91),('chant',DT,[91,97],91),('point',DT,[91],91),('bow',DT,[106],91),('up',DT,[97,100],91),('change',DT,[112,115,118,119,120,122,125,141,143,148,142],86,'c')])
# 지루한 메타몽: 시트의 완성된 메타몽에서 눈·입만 지우고 반쯤 감은 눈과 짧은 일자 입으로 다시 그린다
def bored(i,eyes,mouth):
    p=cut(DT,i);q=p.copy()
    for x0,y0,x1,y1 in [mouth]:
        for x in range(x0,x1):
            a,b=p[y0-1,x,:3],p[y1,x,:3]
            for y in range(y0,y1):t=(y-y0+1)/(y1-y0+1);q[y,x,:3]=a*(1-t)+b*t
    k=4;a=np.kron(q,np.ones((k,k,1)));d=np.array([46,14,84.]);m=np.array([120,30,80.])
    for ex,ey in eyes:
        a[int((ey-.7)*k):int((ey+.5)*k),int((ex-3)*k):int((ex+3.6)*k),:3]=d;a[int((ey+.5)*k):int((ey+2)*k),int((ex-.9)*k):int((ex+1.4)*k),:3]=d
    cx=(eyes[0][0]+eyes[1][0])/2+.5;my=eyes[0][1]+8
    a[int(my*k):int((my+1.1)*k),int((cx-4)*k):int((cx+4)*k),:3]=m;a[int((my+1.1)*k):int((my+2)*k),int((cx-5)*k):int((cx-4)*k),:3]=m;a[int((my+1.1)*k):int((my+2)*k),int((cx+4)*k):int((cx+5)*k),:3]=m
    return a,k
BO=[bored(139,[(23,15),(39,15)],(17,11,47,25)),bored(142,[(24,15),(41,15)],(18,11,48,25))]
W=Image.new('RGBA',(220*4,190))
for j,(a,k) in enumerate(BO):
    for t,(sx,sy) in enumerate([(1,1),(1.07,.9)]):
        r=Image.fromarray(resize(a,1.42/k));r=r.resize((round(r.width*sx),round(r.height*sy)),Image.LANCZOS);W.paste(r,((j*2+t)*220+110-r.width//2,182-r.height))
W.save(OUT+'bored.png');M['bored']={'cw':220,'ch':190,'ref':120,'foot':8,'F':{'idle':[0],'run':[0,1],'b_idle':[2],'b_run':[2,3]}}
Z=Image.new('RGBA',(580,220))
for j,(a,k) in enumerate(BO):
    r=Image.fromarray(a.astype('uint8'));Z.alpha_composite(r,((2 if j==0 else 578-r.width),216-r.height-(14 if j==0 else 0)))
Z.save(OUT+'bored_big.png')
M['carry']=actor('carry',[('lift',CA,[3,4,20,39,38,33,30,27],125,'c'),('walk',CA,[67,68],112,'c'),('put',CA,[90,84],118,'c')],cw=280)
# 얼굴 아이콘 (192)
def face(n,i,out):
    p=cut(n,i,False);s=min(184/p.shape[0],184/p.shape[1]);r=Image.fromarray(resize(p,s));c=Image.new('RGBA',(192,192));c.paste(r,((192-r.width)//2,192-r.height));c.save(OUT+out+'.png')
for k,i in enumerate([95,96,97,98,99,100,102]):face(HO,i,f'host_f{k}')
for k,i in enumerate([206,207,212,213,214,202,208,203,209,211]):face(DR,i,f'doc_f{k}')
for k,i in enumerate([138,133,134,136]):face(V,i,f'vic_f{k}')
face(S7,180,'vest_f');face(S7,178,'vest_f0');face(S5,211,'badge_f');face(S9,200,'robe_f')
# 빛 이펙트: 8칸 가로줄. 아주 옅은 바탕 얼룩을 없애고 칸 가장자리를 흐려 네모 자국을 막는다
def fx(n,y0,y1,out,label=None,fy=12,fx_=14):
    a,_,_=load(n);p=a[y0:y1].copy()
    if label:p[:label[1]-y0,:label[0]]=0
    al=np.clip((p[...,3]-26)*255/222,0,255);h=al.shape[0]
    x=np.arange(1536)%192;al*=np.clip(np.minimum(x,191-x)/fx_,0,1)
    if fy:
        y=np.arange(h);al*=np.clip(np.minimum(y,h-1-y)/fy,0,1)[:,None]
    p[...,3]=al;p[...,:3]=np.where(al[...,None]>0,p[...,:3],0);Image.fromarray(p.astype('uint8')).save(OUT+out+'.png');M['fx_'+out]=h
A,B='f9b74feb','be6e7075'
fx(A,0,178,'start',(400,62));fx(A,246,450,'beam',fy=0);fx(A,480,645,'hit',(424,526));fx(A,700,828,'fade',(432,712))
fx(B,0,150,'circ');fx(B,292,452,'flash');fx(B,452,592,'shard');fx(B,600,724,'ring');fx(B,734,864,'spark')
# 게임 코드에 넣을 배우 표
J={k:v for k,v in M.items() if not k.startswith('fx_')}
open('src/js/26a-sq08-sprites.js','w',encoding='utf-8').write('/* tools/mafiacut.py 가 만든 표 (직접 고치지 말 것) */\nconst MFA='+json.dumps(J,separators=(',',':')).replace('"','')+';\nconst MFXH='+json.dumps({k[3:]:v for k,v in M.items() if k.startswith('fx_')},separators=(',',':')).replace('"','')+';\n')
