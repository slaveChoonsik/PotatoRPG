"""던전 보물상자 그림: assets/t/chest.png(닫힘)·chestg.png(금화 든 열림)의 가장자리 회색 찌꺼기를 걷어 내고 2배로 → assets/t/tchest.webp · tchesto.webp, 열쇠 key.png → tkey.webp(3배)"""
from PIL import Image;import numpy as np
for a,b in (('chest','tchest'),('chestg','tchesto'),('key','tkey')):
    Z=3 if a=='key' else 2;im=np.array(Image.open(f'assets/t/{a}.png').convert('RGBA')).astype(int);im=np.pad(im,((2,2),(2,2),(0,0)))
    for _ in range(4):   # 바깥과 맞닿은 픽셀 중 색 없이 밝은 것(흰 바탕이 섞인 회색)만 벗김
        A=im[...,3]>0;o=~A;n=np.zeros_like(A)
        n[1:]|=o[:-1];n[:-1]|=o[1:];n[:,1:]|=o[:,:-1];n[:,:-1]|=o[:,1:]
        mx=im[...,:3].max(-1);mn=im[...,:3].min(-1);bad=A&n&(mx>78)&(mx-mn<(.22 if a=='key' else .3)*mx)
        if not bad.any():break
        im[bad]=0
    # 옆에 붙은 것 없이 떠 있는 점 제거
    import cv2
    k,l,s,_=cv2.connectedComponentsWithStats((im[...,3]>0).astype(np.uint8),connectivity=4)
    im[l!=1+int(np.argmax(s[1:,4]))]=0
    f=im.astype(np.float32);f[...,:3]*=f[...,3:]/255
    f=cv2.resize(f,None,fx=Z,fy=Z,interpolation=cv2.INTER_CUBIC).clip(0,255);al=f[...,3:].clip(1,255);f[...,:3]=(f[...,:3]*255/al).clip(0,255);f[f[...,3]<20]=0
    y,x=np.where(f[...,3]>0);f=f[y.min():y.max()+1,x.min():x.max()+1]
    if a=='key':   # 원본이 어두운 청동색이라 던전에서 안 보임 → 밝은 금색으로
        L=f[...,:3].max(-1,keepdims=True)/255;g=L**.62;f[...,:3]=np.where(L>.2,np.concatenate([255*np.clip(g*1.12,0,1),225*np.clip(g*1.02,0,1)*g**.35,120*g**1.7],-1),f[...,:3])
    o=Image.fromarray(f.round().astype(np.uint8));o.save(f'assets/t/{b}.webp',lossless=True);print(b,o.size)
