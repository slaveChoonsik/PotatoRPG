# 보스 등장 그림: 배경 지운 투명 그림 만들기 → int/키.webp
import numpy as np,cv2,importlib.util,os,sys
from PIL import Image
sp=importlib.util.spec_from_file_location('gcx','/home/claude/bcut/gc.py');g=importlib.util.module_from_spec(sp);sp.loader.exec_module(g)
def mush():
    a=Image.open('mush_c.png');w,h=a.size;a.save('/tmp/mu.jpg',quality=97)
    g.P['mush']='../../bcut/mush_c.png';np.save('out/mush.npy',np.load('out/mu_ani.npy'));np.save('out/mush_gen.npy',np.zeros((h,w),np.float32))
    body=[(.38,.15),(.58,.15),(.7,.2),(.8,.22),(.83,.3),(.77,.35),(.85,.45),(.84,.52),(.72,.58),(.71,.85),(.53,.83),(.45,.72),(.38,.83),(.22,.84),(.2,.57),(.12,.52),(.17,.4),(.13,.36),(.14,.27),(.25,.21)]
    c=np.zeros((1000,1000),np.uint8)
    rh=[(.74,.28),(.82,.17),(.88,.16),(.97,.2),(.95,.28),(.85,.33)];lh=[(.13,.27),(.2,.24),(.24,.33),(.14,.4),(.11,.38)];fr=[(.6,.84),(.72,.84),(.82,.92),(.8,.95),(.6,.92)];fl=[(.22,.84),(.32,.86),(.3,.93),(.13,.95),(.14,.9)]
    for p in(body,rh,lh,fr,fl):cv2.fillPoly(c,[np.array([[int(x*1000),int(y*1000)] for x,y in p])],1)
    out=cv2.dilate(c,np.ones((75,75)));inn=cv2.erode(c,np.ones((45,45)))
    b=np.where(c>0,3,2).astype(np.uint8);b[out==0]=0;b[inn>0]=1
    return b
def flood(p,tol=16):
    a=np.array(Image.open(p).convert('RGB')).astype(np.int16);h,w=a.shape[:2]
    bg=np.median(np.concatenate([a[:,2:14],a[:,-14:-2]],1),1)[:,None,:];d=np.abs(a-bg).max(2);n=(d<tol).astype(np.uint8)
    c,l,s,_=cv2.connectedComponentsWithStats(n,connectivity=4);k=np.zeros((h,w),np.uint8)
    for i in range(1,c):
        x,y,ww,hh,A=s[i]
        if x==0 or y==0 or x+ww==w or y+hh==h or A>90:k[l==i]=1
    m=1-k;c,l,s,_=cv2.connectedComponentsWithStats(m)
    for i in range(1,c):
        if s[i,4]<120 or s[i,0]+s[i,2]>=w-1 and s[i,4]<2000:m[l==i]=0
    al=cv2.GaussianBlur(m.astype(np.float32),(0,0),.8);return Image.fromarray(np.dstack([a.astype(np.uint8),(np.clip((al-.45)/.4,0,1)*255).astype(np.uint8)]))
def big(o,s=2):
    global up
    a=np.array(o);al=a[...,3];m=(al>200).astype(np.uint8);rgb=cv2.inpaint(cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2BGR),(cv2.dilate(1-m,np.ones((3,3)))*(al<250)).astype(np.uint8),3,cv2.INPAINT_TELEA) if max(o.size)<700 else cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2BGR)
    r=up(rgb);r=r[0] if isinstance(r,tuple) else r;q=np.clip((cv2.resize(al.astype(np.float32),(r.shape[1],r.shape[0]),interpolation=cv2.INTER_CUBIC)/255-.4)/.3,0,1)
    return Image.fromarray(np.dstack([r[...,::-1],(q*255).astype(np.uint8)]))
def save(k,o,H=960,box=None):
    if box:w,h=o.size;o=o.crop((int(box[0]*w),int(box[1]*h),int(box[2]*w),int(box[3]*h)))
    b=o.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox();o=o.crop(b)
    f=min(1,H/o.height,1300/o.width)
    if f<1:
        a=np.array(o).astype(np.float32);A=a[...,3:]/255;pm=np.dstack([a[...,:3]*A,a[...,3]]);r=cv2.resize(pm,(int(o.width*f),int(o.height*f)),interpolation=cv2.INTER_AREA);A=np.maximum(r[...,3:]/255,1e-3);o=Image.fromarray(np.dstack([np.clip(r[...,:3]/A,0,255),r[...,3]]).astype(np.uint8))
    o.save(f'int/{k}.webp',quality=88,method=6);print(k,o.size,os.path.getsize(f'int/{k}.webp')//1024,'KB',flush=True)
if __name__=='__main__':
    ON=sys.argv[1:]
    src=open('/home/claude/potatorpg/tools/dream/esr3.py').read();i=src.index('for ',src.index('def up'))
    j=src.find('\nfor ',src.index('def up'));j2=src.find('\nif ',src.index('def up'));j=min([z for z in(j,j2) if z>0] or [len(src)]);Q={'__name__':'x'};exec(src[:j],Q);globals()['up']=Q['up']
    A='/home/claude/potatorpg/assets/'
    for k in[z for z in('cafe','book','ice','golem','hb','hb2','kboss') if not ON or z in ON]:
        o,_=g.run(k);o=big(o) if k in('golem','kboss') else o;save(k,o,1100 if k=='ice' else 960,(0,0,1,.8) if k=='ice' else None)
    b=mush();a=cv2.imread('mush_c.png');h,w=a.shape[:2];gm=cv2.resize(b,(w,h),interpolation=cv2.INTER_NEAREST);cv2.grabCut(a,gm,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
    m=((gm==1)|(gm==3)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5)));n,l,s,_=cv2.connectedComponentsWithStats(m);m=(l==1+s[1:,4].argmax()).astype(np.float32);al=np.clip((cv2.GaussianBlur(m,(0,0),1.6)-.45)/.4,0,1)
    save('mush',Image.fromarray(np.dstack([a[...,::-1],(al*255).astype(np.uint8)])))
    save('fmid',big(flood(A+'fox/fmid_full.jpg')))
    def big1(o):
        n,l,s,_=cv2.connectedComponentsWithStats((np.array(o)[...,3]>40).astype(np.uint8));a=np.array(o);M=s[1:,4].max()
        for i in range(1,n):
            x,y,ww,hh,Ar=s[i]
            if Ar<M*.002 or (Ar<M*.03 and (x==0 or y==0 or x+ww==a.shape[1] or y+hh==a.shape[0])):a[l==i,3]=0
        return Image.fromarray(a)
    for k,p in dict(joker='castle/joker_full.png',pboss='castle/pboss_full.png',octo='mart/octo_full.png',teach='school/tboss_full.png',god='dream/boss/god_full.png',mb1='dream/boss/mb1_full.png',mb2='dream/boss/mb2_full.png',rose='rose/boss/full.png',ros='/tmp/ros_c.png').items():
        if ON and k not in ON:continue
        o=big(big1(Image.open(p if p[0]=='/' else A+p).convert('RGBA')));o=big(o) if o.height<700 else o;save(k,o)
