import torch,torch.nn as nn,torch.nn.functional as F,cv2,numpy as np,sys,time
class RDB(nn.Module):
    def __init__(s,f=64,g=32):
        super().__init__();s.conv1=nn.Conv2d(f,g,3,1,1);s.conv2=nn.Conv2d(f+g,g,3,1,1);s.conv3=nn.Conv2d(f+2*g,g,3,1,1);s.conv4=nn.Conv2d(f+3*g,g,3,1,1);s.conv5=nn.Conv2d(f+4*g,f,3,1,1);s.l=nn.LeakyReLU(.2,True)
    def forward(s,x):
        x1=s.l(s.conv1(x));x2=s.l(s.conv2(torch.cat((x,x1),1)));x3=s.l(s.conv3(torch.cat((x,x1,x2),1)));x4=s.l(s.conv4(torch.cat((x,x1,x2,x3),1)));x5=s.conv5(torch.cat((x,x1,x2,x3,x4),1));return x5*.2+x
class RRDB(nn.Module):
    def __init__(s,f=64,g=32):super().__init__();s.rdb1=RDB(f,g);s.rdb2=RDB(f,g);s.rdb3=RDB(f,g)
    def forward(s,x):return s.rdb3(s.rdb2(s.rdb1(x)))*.2+x
class Net(nn.Module):
    def __init__(s,nb=6,f=64,g=32):
        super().__init__();s.conv_first=nn.Conv2d(3,f,3,1,1);s.body=nn.Sequential(*[RRDB(f,g) for _ in range(nb)]);s.conv_body=nn.Conv2d(f,f,3,1,1);s.conv_up1=nn.Conv2d(f,f,3,1,1);s.conv_up2=nn.Conv2d(f,f,3,1,1);s.conv_hr=nn.Conv2d(f,f,3,1,1);s.conv_last=nn.Conv2d(f,3,3,1,1);s.l=nn.LeakyReLU(.2,True)
    def forward(s,x):
        f=s.conv_first(x);f=f+s.conv_body(s.body(f));f=s.l(s.conv_up1(F.interpolate(f,scale_factor=2,mode='nearest')));f=s.l(s.conv_up2(F.interpolate(f,scale_factor=2,mode='nearest')));return s.conv_last(s.l(s.conv_hr(f)))
torch.set_num_threads(2)
m=Net();sd=torch.load('/tmp/sr/anime6b.pth',map_location='cpu');sd=sd.get('params_ema',sd.get('params',sd));m.load_state_dict(sd,strict=True);m.eval()
img=cv2.imread(sys.argv[1])[:,:,::-1].astype(np.float32)/255;H,W=img.shape[:2];T,P=192,12
out=np.zeros((H*4,W*4,3),np.float32);t0=time.time();n=0
with torch.no_grad():
  for y in range(0,H,T):
    for x in range(0,W,T):
      y0,x0=max(0,y-P),max(0,x-P);y1,x1=min(H,y+T+P),min(W,x+T+P)
      t=torch.from_numpy(np.ascontiguousarray(img[y0:y1,x0:x1].transpose(2,0,1)))[None]
      o=m(t)[0].clamp(0,1).numpy().transpose(1,2,0)
      yy,xx=(y-y0)*4,(x-x0)*4;hh,ww=min(T,H-y)*4,min(T,W-x)*4
      out[y*4:y*4+hh,x*4:x*4+ww]=o[yy:yy+hh,xx:xx+ww];n+=1
    print('row',y,round(time.time()-t0),flush=True)
cv2.imwrite(sys.argv[2],(out[:,:,::-1]*255+.5).astype(np.uint8))
