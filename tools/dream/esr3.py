# 맵 선명하게: realesr-animevideov3 (가벼운 모델) 4배 → 2배. 사용: esr3.py 입력 출력.webp ...
import zipfile,pickle,io,sys,time,os,numpy as np,cv2,onnx,onnxruntime as ort
from onnx import helper as h,TensorProto as T,numpy_helper as nh
z=zipfile.ZipFile('/tmp/sr/v3.pth');root=z.namelist()[0].split('/')[0]
class U(pickle.Unpickler):
    def persistent_load(s,p): return np.frombuffer(z.read(f'{root}/data/{p[2]}'),dtype={'FloatStorage':'f4','HalfStorage':'f2'}[p[1]])
    def find_class(s,m,n):
        if n=='_rebuild_tensor_v2': return lambda st,off,size,stride,*a:np.lib.stride_tricks.as_strided(st[off:],size,[x*st.itemsize for x in stride]).copy().astype('f4')
        if n.endswith('Storage'): return n
        if n=='OrderedDict': from collections import OrderedDict;return OrderedDict
        return super().find_class(m,n)
sd=U(io.BytesIO(z.read(f'{root}/data.pkl'))).load()['params'];N=[];I=[nh.from_array(np.array([1,1,4,4],'f4'),'sc')];x='x'
for i in range(35):
    I.append(nh.from_array(sd[f'body.{i}.weight'].reshape(64,1,1) if sd[f'body.{i}.weight'].ndim==1 else sd[f'body.{i}.weight'],f'w{i}'))
    if f'body.{i}.bias' in sd: I.append(nh.from_array(sd[f'body.{i}.bias'],f'b{i}'));N.append(h.make_node('Conv',[x,f'w{i}',f'b{i}'],[f'o{i}'],pads=[1]*4))
    else: N.append(h.make_node('PRelu',[x,f'w{i}'],[f'o{i}']))
    x=f'o{i}'
N+=[h.make_node('DepthToSpace',[x],['d'],blocksize=4,mode='CRD'),h.make_node('Resize',['x','','sc'],['u'],mode='nearest',nearest_mode='floor',coordinate_transformation_mode='asymmetric'),h.make_node('Add',['d','u'],['out'])]
g=h.make_graph(N,'g',[h.make_tensor_value_info('x',T.FLOAT,[1,3,None,None])],[h.make_tensor_value_info('out',T.FLOAT,None)],I);m=h.make_model(g,opset_imports=[h.make_opsetid('',13)]);m.ir_version=8
s=ort.InferenceSession(m.SerializeToString(),providers=['CPUExecutionProvider'])
def up(src):
    img=src[:,:,::-1].astype('f4')/255;H,W=img.shape[:2];S,P=236,18;out=np.zeros((H*2,W*2,3),'u1')
    for y in range(0,H,S):
        for x in range(0,W,S):
            y0,x0=max(0,y-P),max(0,x-P);t=img[y0:min(H,y+S+P),x0:min(W,x+S+P)].transpose(2,0,1)[None];q=s.run(None,{'x':np.ascontiguousarray(t)})[0][0].clip(0,1).transpose(1,2,0)
            q=cv2.resize(q,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);a,b=(y-y0)*2,(x-x0)*2;hh,ww=min(S,H-y)*2,min(S,W-x)*2;out[y*2:y*2+hh,x*2:x*2+ww]=(q[a:a+hh,b:b+ww,::-1]*255+.5).astype('u1')
    return cv2.addWeighted(out,.75,cv2.resize(src,(W*2,H*2),interpolation=cv2.INTER_LANCZOS4),.25,0)
if __name__=='__main__':
    A=sys.argv[1:]
    for a,b in zip(A[::2],A[1::2]):
        if os.path.exists(b): continue
        t0=time.time();r=up(cv2.resize(cv2.imread(a),(1672,941)));cv2.imwrite(b,r,[cv2.IMWRITE_WEBP_QUALITY,82]);print(b,round(time.time()-t0),os.path.getsize(b)//1024,flush=True)
