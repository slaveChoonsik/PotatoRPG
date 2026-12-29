import numpy as np,cv2
from PIL import Image
A='/home/claude/potatorpg/assets/'
P=dict(golem='mir/golem_full.jpg',cafe='cafe/cboss_full.jpg',book='book/bboss_full.jpg',ice='ice/iboss_full.jpg',fmid='fox/fmid_full.jpg',kboss='fox/kboss_full.jpg',hb='clinic/hboss_full.jpg',hb2='clinic/hboss2_full.jpg')
# 직접 지정: bg/fg 다각형 (0~1 비율)
H={}
try:
    exec(open('/home/claude/bcut/hint.py').read())
except FileNotFoundError:pass
def run(k,dbg=True):
    a=cv2.imread(A+P[k]);h,w=a.shape[:2];m1=np.load(f'out/{k}.npy');m2=np.load(f'out/{k}_gen.npy')
    m1=m1.squeeze().astype(np.float32);m1=m1/255 if m1.max()>1.5 else m1
    m=np.maximum(cv2.resize(m1,(w,h)),cv2.resize(m2,(w,h)))
    s=min(1,900/max(h,w));W,Hh=int(w*s),int(h*s);b=cv2.resize(a,(W,Hh),interpolation=cv2.INTER_AREA);q=cv2.resize(m,(W,Hh))
    g=np.where(q>.5,cv2.GC_PR_FGD,cv2.GC_PR_BGD).astype(np.uint8);g[q<.04]=0
    e=cv2.erode((q>.9).astype(np.uint8),np.ones((5,5)));g[e>0]=1
    for t,ps in H.get(k,[]):
        poly=np.array([[x*W,y*Hh] for x,y in ps],np.int32);v={'bg':0,'fg':1,'pf':3,'pb':2}[t];z=np.zeros((Hh,W),np.uint8);cv2.fillPoly(z,[poly],1);g[z>0]=v
    B=np.zeros((1,65));F=np.zeros((1,65));cv2.grabCut(b,g,None,B,F,6,cv2.GC_INIT_WITH_MASK)
    r=((g==1)|(g==3)).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(r)
    keep=np.zeros_like(r);big=st[1:,4].max()
    for i in range(1,n):
        if st[i,4]>big*.004:keep[l==i]=1
    inv=1-keep;n,l,st,_=cv2.connectedComponentsWithStats(inv)
    for i in range(1,n):
        if st[i,4]<60:keep[l==i]=1
    al=cv2.GaussianBlur(cv2.resize(keep.astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC),(0,0),1.2*max(1,1/s));al=np.clip((al-.45)/.4,0,1)
    np.save(f'out/{k}_fin.npy',al.astype(np.float32));o=np.dstack([a[:,:,::-1],(al*255).astype(np.uint8)]);return Image.fromarray(o),Image.fromarray(a[:,:,::-1])
if __name__=='__main__':
    import sys
    ks=sys.argv[1:] or list(P)
    c=Image.new('RGB',(len(ks)*900,820),(20,20,20))
    for i,k in enumerate(ks):
        o,a=run(k);o.thumbnail((448,810));a.thumbnail((448,810));c.paste(a,(i*900,0));b=Image.new('RGB',o.size,(30,150,90));b.paste(o,(0,0),o);c.paste(b,(i*900+450,0))
    c.save('/tmp/gc.png')
