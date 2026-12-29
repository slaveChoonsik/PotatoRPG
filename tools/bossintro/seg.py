import onnxruntime as ort,numpy as np,cv2,sys
from PIL import Image
S=ort.InferenceSession('/home/claude/models/isnet-anime.onnx',providers=['CPUExecutionProvider']);n=S.get_inputs()[0].name
def mask(rgb):
    h,w=rgb.shape[:2];s=1024/max(h,w);r=cv2.resize(rgb,(round(w*s),round(h*s)),interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC);p=np.zeros((1024,1024,3),np.float32);oy,ox=(1024-r.shape[0])//2,(1024-r.shape[1])//2;p[oy:oy+r.shape[0],ox:ox+r.shape[1]]=r.astype(np.float32)/255-[.485,.456,.406]
    m=S.run(None,{n:p.transpose(2,0,1)[None].astype(np.float32)})[0][0,0];m=m[oy:oy+r.shape[0],ox:ox+r.shape[1]];return np.clip(cv2.resize(m,(w,h),interpolation=cv2.INTER_CUBIC),0,1)
if __name__=='__main__':
    T=[]
    for k,p in dict(cafe='cafe/cboss_full.jpg',book='book/bboss_full.jpg',ice='ice/iboss_full.jpg',kboss='fox/kboss_full.jpg',fmid='fox/fmid_full.jpg',hb='clinic/hboss_full.jpg',hb2='clinic/hboss2_full.jpg',golem='mir/golem_full.jpg',mush='ep6/cg_mush.jpg').items():
        a=np.array(Image.open('/home/claude/potatorpg/assets/'+p).convert('RGB'));m=mask(a);np.save(f'/home/claude/bcut/out/{k}.npy',m.astype(np.float32));o=Image.fromarray(np.dstack([a,(m*255).astype(np.uint8)]));o.save(f'/home/claude/bcut/out/{k}.png');print(k,a.shape,round(float(m.mean()),2),flush=True)
        t=o.copy();t.thumbnail((400,520));b=Image.new('RGB',(404,524),(30,150,90));b.paste(t,(2,2),t);T.append(b)
    o=Image.new('RGB',(404*5,524*2))
    for i,t in enumerate(T):o.paste(t,(i%5*404,i//5*524))
    o.save('/tmp/seg.png')
