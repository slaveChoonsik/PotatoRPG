import torch,torch.nn as nn,torch.nn.functional as F,cv2,numpy as np,sys,time
class SRVGG(nn.Module):
    def __init__(s,nf=64,nc=32,up=4):
        super().__init__();s.up=up;b=[nn.Conv2d(3,nf,3,1,1),nn.PReLU(nf)]
        for _ in range(nc):b+=[nn.Conv2d(nf,nf,3,1,1),nn.PReLU(nf)]
        b+=[nn.Conv2d(nf,3*up*up,3,1,1)];s.body=nn.ModuleList(b);s.ups=nn.PixelShuffle(up)
    def forward(s,x):
        o=x
        for l in s.body:o=l(o)
        return s.ups(o)+F.interpolate(x,scale_factor=s.up,mode='nearest')
torch.set_num_threads(2);m=SRVGG();sd=torch.load('/tmp/sr/gen.pth',map_location='cpu');sd=sd.get('params',sd);m.load_state_dict(sd);m.eval()
img=cv2.imread(sys.argv[1])[:,:,::-1].astype(np.float32)/255;H,W=img.shape[:2];T,P=256,10;out=np.zeros((H*4,W*4,3),np.float32);t0=time.time()
with torch.no_grad():
  for y in range(0,H,T):
    for x in range(0,W,T):
      y0,x0=max(0,y-P),max(0,x-P);y1,x1=min(H,y+T+P),min(W,x+T+P)
      o=m(torch.from_numpy(np.ascontiguousarray(img[y0:y1,x0:x1].transpose(2,0,1)))[None])[0].clamp(0,1).numpy().transpose(1,2,0)
      yy,xx=(y-y0)*4,(x-x0)*4;hh,ww=min(T,H-y)*4,min(T,W-x)*4;out[y*4:y*4+hh,x*4:x*4+ww]=o[yy:yy+hh,xx:xx+ww]
print('t',round(time.time()-t0));cv2.imwrite(sys.argv[2],(out[:,:,::-1]*255+.5).astype(np.uint8))
