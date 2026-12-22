import numpy as np,sys,os
from PIL import Image
from scipy import ndimage as ni
from cut import tidy,resize
def item(path,outdir,name,maxbig=520,maxic=300):
    A=np.array(Image.open(path).convert('RGBA')).astype(np.float32)
    m=A[...,3]>75;A[...,3]=np.where(A[...,3]>75,A[...,3],0);md=ni.binary_dilation(m,iterations=3);l,n=ni.label(md,np.ones((3,3)));l=l*m;sl=ni.find_objects(l)
    bb=lambda i:(sl[i][0].stop-sl[i][0].start)*(sl[i][1].stop-sl[i][1].start)
    ids=[i for i in range(n) if sl[i] is not None]
    def star(i):
        s=sl[i];k=l[s]==i+1;c=A[s][...,:3][k].mean(0);return (s[0].stop-s[0].start)<95 and c[0]>140 and c[0]-c[2]>80
    ids=[i for i in ids if not star(i)]
    two=sorted(ids,key=lambda i:-bb(i))[:2]
    two.sort(key=lambda i:-bb(i));big,ic=two
    def grp(b):
        t=sl[b];g=[b]
        for i in ids:
            if i in two: continue
            s=sl[i];cy=(s[0].start+s[0].stop)/2
            d=max(t[1].start-s[1].stop,s[1].start-t[1].stop,t[0].start-s[0].stop,s[0].start-t[0].stop,0)
            if d<20 and cy<t[0].stop-8 and (s[0].stop-s[0].start)*(s[1].stop-s[1].start)<bb(b)*.05: g.append(i)
        return g
    out=[]
    for b,mx,suf in ((big,maxbig,''),(ic,maxic,'_ic')):
        mk=np.isin(l,[i+1 for i in grp(b)]);ys,xs=np.where(mk);p=A.copy();p[...,3]=np.where(mk,p[...,3],0)
        p=tidy(p[max(0,ys.min()-2):ys.max()+3,max(0,xs.min()-2):xs.max()+3]);s=min(1,mx/max(p.shape[:2]))
        if s<1:p=resize(p,s)
        Image.fromarray(np.clip(p,0,255).astype('uint8')).save(os.path.join(outdir,name+suf+'.png'),optimize=True);out.append(p.shape[:2])
    print(name,out)
if __name__=='__main__':
    os.makedirs('items',exist_ok=True)
    U='/home/claude/up/'
    for f,nm in [('3b78eed7','harp4'),('2665f007','dress4'),('c376b626','pin3'),('5b968436','lute5'),('597175df','bow5'),('1ebfc3fa','staff4'),('32aa9d42','flamesword4')]:
        item(U+f+'.png','items',nm)
