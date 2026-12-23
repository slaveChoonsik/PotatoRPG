"""새 용병 6명(라파엘·간호사·현장수리·방긋·기계·학자) 그림: 사용자 시트 → assets/u, assets/acq, assets/fx/circ, assets/fx/b
사용: python3 tools/hero6cut.py 원본폴더   (원본은 저장소에 없음. 폴더 안 이름: 키_s.png 도트 시트 / 키_a.png 획득 그림 / 키_f.png 이펙트 시트, 키_i.png 설정 그림, raphael_u.png·nurse_u.png 궁극기 시트)"""
import sys,os
from PIL import Image
import numpy as np
from scipy import ndimage as ni
SRC=sys.argv[1].rstrip('/')+'/';O=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'assets/')
rd=lambda n:np.array(Image.open(SRC+n+'.png').convert('RGBA')).astype('float32')
im=lambda p:Image.fromarray(np.clip(p,0,255).round().astype('uint8'))
def rs(p,s,z=None):   # 곱한 알파로 줄여 가장자리에 흰빛이 안 생기게
    a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,a*255]);h,w=q.shape[:2];z=z or (max(1,round(w*s)),max(1,round(h*s)))
    c=[np.array(Image.fromarray(q[...,i].copy()).resize(z,Image.LANCZOS)) for i in range(4)];al=np.clip(c[3],0,255);al[al<8]=0
    return np.dstack([np.clip(np.where(al>0,c[i]/np.maximum(al/255,1e-3),0),0,255) for i in range(3)]+[al])
E8=np.ones((3,3))
def comps(S,t=110):
    l,n=ni.label(S[...,3]>t,E8);o=ni.find_objects(l);c=ni.sum(l>0,l,range(1,n+1));return l,o,c
def split(S,xs,y0,y1):   # 옆 칸 지팡이와 붙은 줄: 가장 얇은 세로줄에서 끊는다
    for x in xs:
        col=(S[y0:y1,x-1:x+2,3]>60).sum(0);k=x-1+int(np.argmin(col));S[y0:y1,k,3]=0
# 칸 상자 (x0,x1) — 대기 5·걷기 6·뒤 걷기 6·공격 6, 줄마다 (y0,y1,서 있는 키)
H={'raphael':dict(T=110,big=(9,57,336,364),row=[(66,245,177,[(328,495),(495,662),(656,825),(822,985),(985,1143)]),(331,470,137,[(285,398),(388,495),(485,591),(582,688),(681,785),(778,887)]),(332,472,136,[(909,1012),(1009,1113),(1114,1216),(1215,1316),(1317,1417),(1420,1520)]),(539,764,191,[(251,444),(443,639),(640,838),(832,1041),(1038,1280),(1302,1520)])]),
 'nurse':dict(T=108,big=(8,57,356,667),row=[(77,272,193,[(373,496),(531,650),(683,800),(843,958),(1003,1114)]),(359,516,156,[(375,462),(473,559),(568,654),(661,746),(753,838),(844,932)]),(360,517,156,[(961,1046),(1057,1141),(1151,1235),(1245,1329),(1339,1423),(1434,1519)]),(573,785,185,[(383,514),(558,679),(731,861),(912,1070),(1085,1294),(1328,1459)])]),
 'fixer':dict(T=108,big=(11,26,444,659),row=[(64,230,165,[(346,504),(511,663),(678,828),(836,987),(991,1142)]),(291,424,132,[(463,602),(637,769),(801,944),(969,1109),(1137,1278),(1306,1446)]),(471,608,135,[(471,601),(647,776),(813,940),(978,1108),(1143,1272),(1318,1449)]),(639,809,138,[(431,563),(599,736),(772,894),(925,1082),(1105,1308),(1317,1460)])]),
 'smile':dict(T=106,big=(15,96,403,627),row=[(82,248,162,[(417,543),(559,682),(691,814),(824,947),(955,1079)]),(342,483,138,[(355,454),(458,552),(554,649),(652,747),(750,848),(851,948)]),(346,483,136,[(976,1071),(1066,1163),(1156,1254),(1247,1345),(1338,1436),(1429,1528)]),(528,764,170,[(364,502),(536,673),(720,838),(872,1039),(1059,1290),(1327,1464)])]),
 'mech':dict(T=108,big=(8,68,299,608),row=[(66,265,197,[(364,479),(523,637),(681,794),(838,952),(997,1111)]),(340,495,153,[(332,422),(433,519),(530,615),(625,709),(720,803),(816,900)]),(340,496,154,[(954,1037),(1050,1134),(1147,1230),(1244,1327),(1340,1423),(1437,1520)]),(563,755,167,[(325,454),(488,652),(663,848),(863,1067),(1079,1289),(1326,1514)])]),
 'scholar':dict(T=108,big=(6,36,326,643),row=[(62,268,199,[(350,479),(486,620),(633,758),(771,900),(912,1041)]),(344,508,161,[(338,435),(438,531),(537,628),(635,724),(730,821),(827,922)]),(344,508,161,[(944,1035),(1041,1132),(1138,1230),(1235,1326),(1333,1424),(1429,1523)]),(586,791,199,[(341,467),(512,653),(693,848),(872,1067),(1109,1290),(1359,1493)])])}
def place(S,l,main,ref,T,fx,others,lim=None):
    m=ni.binary_dilation(l==main,iterations=2)&((l==0)|(l==main))
    if lim: m[:,:lim[0]]=0;m[:,lim[1]:]=0   # 옆 칸과 붙었던 줄: 끊은 자리 밖은 버림
    yy,xx=np.where(l==main);y0,y1,x0,x1=yy.min(),yy.max()+1,xx.min(),xx.max()+1
    P=S.copy();P[...,3]=np.where(m,P[...,3],0);s=min(T/ref,117/(x1-x0),116/(y1-y0))
    # 몸 가운데: 머리 높이(위에서 25~45%)가 아니라 발 쪽 15%의 가운데
    ft=xx[yy>=y1-1-(y1-y0)*.12];cx=(ft.min()+ft.max()+1)/2 if not fx else (np.median(xx)+ (ft.min()+ft.max())/2)/2
    p=4;b=(max(0,y0-p),min(S.shape[0],y1+p),max(0,x0-p),min(S.shape[1],x1+p));r=rs(P[b[0]:b[1],b[2]:b[3]],s)
    ys,xs=np.where(r[...,3]>0);ox=round(60-(cx-b[2])*s);ox=max(1-xs.min(),min(118-xs.max(),ox));oy=117-ys.max()
    c=Image.new('RGBA',(120,120));t=im(r);c.paste(t,(int(ox),int(oy)))
    if fx:   # 떨어진 별·깃털: 칸 안에 온전히 들어오는 것만
        for k in others:
            q=ni.binary_dilation(l==k,iterations=2);yy,xx=np.where(q);b2=(yy.min(),yy.max()+1,xx.min(),xx.max()+1);X=ox+(b2[2]-b[2])*s;Y=oy+(b2[0]-b[0])*s;W=(b2[3]-b2[2])*s;Hh=(b2[1]-b2[0])*s
            if X<1 or Y<1 or X+W>119 or Y+Hh>119: continue
            Q=S.copy()[b2[0]:b2[1],b2[2]:b2[3]];Q[...,3]=np.where(q[b2[0]:b2[1],b2[2]:b2[3]],Q[...,3],0);d=Image.new('RGBA',(120,120));d.paste(im(rs(Q,s)),(round(X),round(Y)));c=Image.alpha_composite(d,c)
    return c
def sheet(k):
    h=H[k];S=rd(k+'_s')
    if k=='smile': split(S,[1069,1160,1251,1343,1434],340,486)
    if k=='fixer': S[783:812,1100:1157,3]=0;S[786:812,1254:1310,3]=0   # 내려찍기 칸: 옆으로 퍼진 바윗돌을 빼야 몸이 작아지지 않음
    l,o,c=comps(S);F=[]
    for ri,(y0,y1,ref,X) in enumerate(h['row']):
        M=[]
        for x0,x1 in X:
            z=l[y0:y1,x0:x1];M.append(1+int(np.argmax(np.bincount(z[z>0],minlength=len(o)+1)[1:])))
        if len(set(M))!=len(M): print('!! 붙은 칸',k,ri,M)
        for i,(x0,x1) in zip(M,X):
            ot=[] if ri!=3 else [j+1 for j in range(len(o)) if j+1 not in M and c[j]>=6 and o[j][0].start>=y0-6 and o[j][0].stop<=y1+6 and x0-30<=(o[j][1].start+o[j][1].stop)/2<=x1+45]
            q=[966,1070,1161,1252,1344,1435,1535];n=X.index((x0,x1));F.append(place(S,l,i,ref,h['T'],ri==3,ot,(q[n],q[n+1]) if k=='smile' and ri==2 else None))
    W=Image.new('RGBA',(120*len(F),120))
    for i,f in enumerate(F): W.paste(f,(i*120,0))
    W.save(O+f'u/{k}_w.png');F[0].save(O+f'u/{k}.png')
    x0,y0,x1,y1=h['big'];q=S.copy();cc=[(c[i],i+1) for i in range(len(o)) if o[i][1].start<330 and x0-3<=o[i][1].start and o[i][1].stop<=x1+3 and y0-3<=o[i][0].start and o[i][0].stop<=y1+3];mi=max(cc)[1]
    q[...,3]=np.where(ni.binary_dilation(l==mi,iterations=2),q[...,3],0);yy,xx=np.where(q[...,3]>0);b=q[yy.min():yy.max()+1,xx.min():xx.max()+1];im(b).save(SRC+f'{k}_big.png');print(k,len(F),b.shape)

FACE={'raphael':(70,0,252,182),'nurse':(28,0,322,294),'fixer':(142,104,380,342),'smile':(38,0,266,228),'mech':(32,0,294,262),'scholar':(18,0,300,282)}
def full(k):
    p=np.array(Image.open(SRC+k+'_big.png')).astype('float32');h=p.shape[0]
    if h<500:   # 작은 도트는 점을 또렷하게 키운다
        p=np.repeat(np.repeat(p,6,0),6,1)
    r=rs(p,520/p.shape[0]);im(r).save(O+f'u/{k}_full.png')
def face(k):   # 머리 전체(모자·광배·새싹까지). 떨어진 조각은 버림
    p=np.array(Image.open(SRC+k+'_big.png')).astype('float32');x0,y0,x1,y1=FACE[k]
    yy,xx=np.mgrid[0:p.shape[0],0:p.shape[1]];el=lambda cx,cy,rx,ry:((xx-cx)/rx)**2+((yy-cy)/ry)**2>1;A=p[...,3]
    if k=='raphael': A[(xx>228)&(yy<112)&el(163,90,88,90)]=0          # 지팡이 머리
    if k=='nurse': A[(xx<78)&(yy>215)]=0                              # 들어 올린 손
    if k=='fixer':   # 표지판·자루·반짝이
        A[(xx<206)&(yy<170)]=0;A[(xx<170)&(yy<184)]=0;A[xx<150]=0;A[(xx>362)]=0;A[(xx>346)&(yy<345)&(p[...,0]-p[...,2]>75)]=0;p[288:302,350:354]=(30,24,34,255)
    if k=='smile': A[el(153,116,111,117)&((xx<112)|(yy<205))]=0   # 손·지팡이·소매
    if k=='mech': A[(xx<78)&(yy>212)]=0                               # 날개 끝
    q=p[y0:y1,x0:x1].copy();l,n=ni.label(q[...,3]>60,E8);c=ni.sum(l>0,l,range(1,n+1));q[...,3][~ni.binary_dilation(l==1+int(np.argmax(c)),iterations=2)]=0
    if k in('raphael','fixer'): q=np.repeat(np.repeat(q,4,0),4,1)
    im(rs(q,1,(192,192))).save(O+f'u/{k}_face.png')
def acq(k):
    i=Image.open(SRC+k+'_a.png').convert('RGB');i.resize((1280,720),Image.LANCZOS).save(O+f'acq/{k}.jpg',quality=88)
# ---- 이펙트 시트: 4×4 칸. 마법진(바닥) 가운데를 맞춰서 한 줄로 이어 붙인다 ----
def cellfx(S,r,c,R,Cx,by,w,up,dn,t=26):   # R: 줄 경계, Cx: 칸 가운데 x, by: 기준선 y
    # 덩어리의 가운데가 이 칸이면 통째로(옆 칸으로 조금 넘어가도 안 잘리게), 옆 칸과 번진 빛으로 붙은 큰 덩어리만 칸 경계로 자름
    P=S.copy();x0=max(0,int(Cx[c]-S.shape[1]/8));x1=int(Cx[c]+S.shape[1]/8);m=np.zeros(P.shape[:2],bool)
    B=np.zeros(P.shape[:2],bool);B[R[r]:R[r+1]]=1;l,n=ni.label((P[...,3]>t+20)&B,E8);g=ni.find_objects(l)
    for i,q in enumerate(g):
        X=(q[1].start+q[1].stop)/2
        if q[1].stop-q[1].start<340:
            if x0<=X<x1: m[q]|=l[q]==i+1
        else: z=l==i+1;z[:,:x0]=0;z[:,x1:]=0;m|=z;print('  번져 붙음',r,c)
    oth=(l>0)&~m;m=ni.binary_dilation(m,iterations=6)&~oth&B
    P[...,3]=np.where(m,np.clip((P[...,3]-t)*255/(255-t),0,255),0);o=np.zeros((up+dn,w,4),'float32')
    sx=int(Cx[c]-w/2);sy=int(by-up);ax,ay=max(0,sx),max(0,sy);bx,b2=min(P.shape[1],sx+w),min(P.shape[0],sy+up+dn);o[ay-sy:b2-sy,ax-sx:bx-sx]=P[ay:b2,ax:bx]
    e=[o[:,0,3].max(),o[:,-1,3].max(),o[0,:,3].max(),o[-1,:,3].max()]
    if max(e)>40: print('  칸 끝에 걸림',r,c,[int(v) for v in e])
    return o
def strip(F,out,s):
    G=[im(rs(f,s)) for f in F];w,h=G[0].size;W=Image.new('RGBA',(w*len(G),h))
    for i,g in enumerate(G): W.paste(g,(i*w,0))
    W.save(O+out);return w,h,len(G)
def one(S,r,c,R,Cx,out,W):   # 날아가는 것·베기 한 장
    f=cellfx(S,r,c,R,Cx,(R[r]+R[r+1])/2,320,170,170);yy,xx=np.where(f[...,3]>40);f=f[yy.min():yy.max()+1,xx.min():xx.max()+1];g=im(rs(f,W/f.shape[1]));g.save(O+'fx/b/'+out+'.png');return g.size
Q=313.5
def fxall():
    U,F=rd('raphael_u'),rd('raphael_f');CU=[157,470,784,1098];CF=[176,476,778,1079];RU=[0,300,610,935,1254];M={}
    B=[231,549,864,1183]
    M['raphael']=strip([cellfx(U,r,c,RU,CU,(873 if (r==2 and c) else 862 if r==2 else B[r]),312,250,62) for r in range(4) for c in range(4)],'fx/circ/raphael.png',.86)
    # 명중: 별이 떠오르고(1줄) → 별 자리에서 폭발(3줄)
    RF=[0,310,590,900,1254]
    M['raphael_hit']=strip([cellfx(F,0,c,RF,CF,231,300,220,60) for c in range(4)]+[cellfx(F,2,c,RF,CF,762+96,300,220,60) for c in range(4)],'fx/circ/raphael_hit.png',.8)
    M['raphael_dome']=strip([cellfx(F,3,c,RF,CF,1122,300,190,60) for c in range(4)],'fx/circ/raphael_dome.png',.8)
    M['raf_pr']=one(F,1,3,RF,CF,'raf_pr',140);M['raf_hit']=strip([cellfx(F,2,c,RF,CF,762,290,118,118) for c in range(4)],'fx/b/raf_hit.png',.75)
    N,V=rd('nurse_f'),rd('nurse_u');CN=[170,472,772,1082];CV=[147,450,760,1098];RN=[0,330,585,860,1245];RV=[0,325,560,850,1247]
    M['nurse']=strip([cellfx(V,2,c,RV,[149,451,771,1099],[795,802,806,812][c],350,275,92) for c in range(4)]+[cellfx(V,3,c,RV,[147,445,755,1096],[1108,1134,1140,1140][c],350,275,92) for c in range(4)],'fx/circ/nurse.png',.82)
    M['nurse_dome']=strip([cellfx(N,3,c,RN,[165,460,767,1078],1112,300,215,55) for c in range(4)],'fx/circ/nurse_dome.png',.8)
    M['nur_pr']=one(N,1,3,RN,[156,450,757,1076],'nur_pr',130);M['nur_hit']=strip([cellfx(N,2,c,RN,[168,455,765,1085],735,290,118,100) for c in range(4)],'fx/b/nur_hit.png',.75)
    X=rd('fixer_f');RX=[0,330,640,890,1254];CX=[172,470,767,1069]
    M['fixer']=strip([cellfx(X,0,c,RX,CX,272,320,230,52) for c in range(4)]+[cellfx(X,1,c,RX,CX,552,320,230,70)[:282] for c in range(4)],'fx/circ/fixer.png',.86)
    M['fixer_dome']=strip([cellfx(X,0,c,RX,CX,290,280,235,35) for c in range(4)],'fx/circ/fixer_dome.png',.8)
    M['fix_sl']=one(X,2,1,RX,[172,473,752,1078],'fix_sl',140);M['fix_hit']=strip([cellfx(X,2,c,RX,[172,473,752,1078],835,300,185,45) for c in (2,3)],'fx/b/fix_hit.png',.75)
    Y=rd('smile_f');RY=[0,320,620,925,1254];CY=[164,466,771,1084]
    M['smile']=strip([cellfx(Y,0,c,RY,CY,227,310,200,70) for c in range(4)]+[cellfx(Y,2,c,RY,CY,848,310,200,70) for c in range(4)],'fx/circ/smile.png',.86)
    M['smi_hit']=strip([cellfx(Y,1,c,RY,CY,465,290,130,125) for c in range(4)],'fx/b/smi_hit.png',.75)
    Z=rd('mech_f');RZ=[0,330,620,935,1254];CZ=[157,463,776,1094]
    M['mech']=strip([cellfx(Z,0,c,RZ,CZ,217,312,190,60,60) for c in range(4)]+[cellfx(Z,3,c,RZ,CZ,1153,312,190,60,60) for c in range(4)],'fx/circ/mech.png',.86)
    M['mech_hit']=strip([cellfx(Z,1,c,RZ,[137,443,765,1080],475,312,125,125,60) for c in range(4)],'fx/circ/mech_hit.png',.86)
    M['mech_dome']=strip([cellfx(Z,2,c,RZ,CZ,890,300,250,30,60) for c in range(4)],'fx/circ/mech_dome.png',.8)
    M['mec_sl']=one(Z,1,3,RZ,[137,443,765,1080],'mec_sl',140)
    C=rd('scholar_f');RC=[0,330,610,890,1254];CC=[153,465,776,1095]
    M['scholar']=strip([cellfx(C,0,c,RC,CC,[252,258,265,265][c],312,250,60) for c in range(4)]+[cellfx(C,3,c,RC,[154,463,760,1086],[1137,1147,1150,1151][c],312,250,60) for c in range(4)],'fx/circ/scholar.png',.86)
    M['scholar_hit']=strip([cellfx(C,2,c,RC,[155,455,755,1088],[790,805,823,790][c],330,170,70) for c in range(4)],'fx/circ/scholar_hit.png',.86)
    M['sch_pr']=one(C,1,2,RC,[144,456,778,1096],'sch_pr',130);M['sch_hit']=strip([cellfx(C,2,c,RC,[155,455,755,1088],[790,805,823,790][c],330,170,70) for c in range(4)],'fx/b/sch_hit.png',.7)
    for k,v in M.items(): print(k,v)
def icons():   # 스킬 아이콘 → 아이콘 모음 174~179 (12줄로 늘림)
    from PIL import ImageDraw
    A=Image.open(O+'i/atlas_v15.png').convert('RGBA');N=Image.new('RGBA',(1024,768));N.paste(A.crop((0,0,1024,min(A.height,768))),(0,0))
    def made(p,sc,dx=0,dy=0):   # 설정 그림에 아이콘이 없는 용병: 이펙트로 같은 틀을 만든다
        n=256;yy,xx=np.mgrid[0:n,0:n];r=np.clip(np.hypot(xx-128,yy-140)/170,0,1)[...,None];bg=np.array([150,80,220])*(1-r)+np.array([26,10,52])*r
        c=im(np.dstack([bg,np.full((n,n),255)]));q=im(rs(p,sc));t=Image.new('RGBA',(n,n));t.paste(q,(128-q.width//2+dx,128-q.height//2+dy));c=Image.alpha_composite(c,t);return c.convert('RGB')
    U=rd('raphael_u');R=cellfx(U,2,0,[0,300,610,935,1254],[157,470,784,1098],862,312,250,62);S=rd('mech_f');Mm=cellfx(S,1,3,[0,330,620,935,1254],[137,443,765,1080],475,320,125,125,60)
    I=[made(R,.84),None,None,None,made(Mm,.86),None]
    for j,(f,b) in {1:('nurse_i',(1202,833,1318,936)),2:('fixer_i',(902,828,1017,943)),3:('smile_i',(881,833,1003,948)),5:('scholar_i',(911,826,1028,943))}.items(): I[j]=Image.open(SRC+f+'.png').convert('RGB').crop(b)
    for j,c in enumerate(I):
        c=c.resize((256,256),Image.LANCZOS).convert('RGBA');m=Image.new('L',(256,256),0);ImageDraw.Draw(m).rounded_rectangle((4,4,251,251),44,fill=255)
        if j in(0,4): ImageDraw.Draw(c).rounded_rectangle((4,4,251,251),44,outline=(14,6,24,255),width=14)
        c.putalpha(m);k=174+j;N.paste(c.resize((64,64),Image.LANCZOS),(k%16*64,k//16*64))
    N.save(O+'i/atlas_v15.png')
if __name__=='__main__':
    for k in H: sheet(k);full(k);face(k);acq(k)
    fxall();icons()
