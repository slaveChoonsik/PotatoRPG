from order import *;import cv2,numpy as np,sys
def ed(p):
    g=cv2.imread(p,0);g=cv2.resize(g,(836,470));gx=cv2.Sobel(g,cv2.CV_32F,1,0);gy=cv2.Sobel(g,cv2.CV_32F,0,1);return cv2.GaussianBlur(np.minimum(np.hypot(gx,gy),300),(0,0),2)
def al(a,b):
    M=np.eye(2,3,dtype='f4')
    try: cc,M=cv2.findTransformECC(ed(a),ed(b),M,cv2.MOTION_AFFINE,(3,200,1e-5),None,5)
    except cv2.error as e:return -1,M
    return cc,M
if __name__=='__main__':
    L=[(i+1,S(k)) for i,k in enumerate(ORDER)]+[(f'b{i}',f'b{i}') for i in range(1,6)]
    for i,k in L:
        c,M=al(f'src/{k}.png',f'src/{k}g.png');P=np.array([[0,0,1],[836,0,1],[0,470,1],[836,470,1]],'f4').T;d=(M@P)-P[:2]
        f='' if abs(d).max()<3 and c>.6 else '  <<<<'
        print(i,k,round(float(c),2),round(float(abs(d).max()),1),f)
