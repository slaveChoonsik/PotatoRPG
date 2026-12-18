"""편의점 24 내부 그림(assets/town/cvs.jpg)의 소품 둘레 얇은 청록색 테두리(누끼 자국)를 지운다.
원본은 git a819f91 의 assets/town/cvs.jpg. 사용: python3 tools/cvsclean.py 원본.jpg 결과.jpg [미리보기.png]
1) 청록(H 70~104, 또는 초록>빨강+8·파랑>빨강) 픽셀 중 두께 2px 이하인 선만 고른다
   (냉장고 음료·ATM 화면 같은 덩어리 청록은 그대로).
2) 그중 바닥·벽(분홍 계열) 3px 안에 붙은 것 = 물건 바깥 테두리.
3) 테두리에서 4px 안, 어두운 외곽선 바깥쪽(바닥과 이어진 쪽)의 청록·흰빛 번짐을 모두
   가장 가까운 바닥 색으로 채운 뒤 살짝 다듬는다. 물건 안쪽(어두운 외곽선 안)은 건드리지 않는다."""
import sys,cv2,numpy as np
from scipy import ndimage as nd
src,dst=sys.argv[1],sys.argv[2];prev=sys.argv[3] if len(sys.argv)>3 else None
im=cv2.imread(src);hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
H,S,V=[hsv[...,i].astype(int) for i in range(3)]
b,g,r=[im[...,i].astype(int) for i in range(3)]
E=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
teal=((((H>=70)&(H<=104)&(S>=45))|((g>r+8)&(b>r)))&(V>=60)).astype(np.uint8)
thin=teal&(1-cv2.morphologyEx(teal,cv2.MORPH_OPEN,E(3)))
floor=(((H>=140)|(H<=8))&(S>=72)&(V>=150)).astype(np.uint8)
edge=thin&cv2.dilate(floor,E(7))
# 테두리 주변 4px, 어둡지 않은 칸 중 바닥과 이어진 덩어리(= 외곽선 바깥쪽)
R=(cv2.dilate(edge,E(9))>0)&(V>=140)
lab,n=nd.label(R)
keep=np.zeros(n+1,bool);keep[np.unique(lab[(floor>0)&R])]=True;keep[0]=False
outer=keep[lab]
mask=outer&(floor==0)
mask|=edge>0
# 가장 가까운 바닥 픽셀 색으로 채우기
src_ok=(floor>0)&~mask
_,ind=nd.distance_transform_edt(~src_ok,return_indices=True)
out=im.copy();out[mask]=im[ind[0][mask],ind[1][mask]]
# 채운 곳만 3x3 평균으로 다듬어 줄무늬를 없앰
bl=cv2.blur(out,(3,3));out[mask]=bl[mask]
cv2.imwrite(dst,out,[cv2.IMWRITE_JPEG_QUALITY,93])
print('채운 픽셀',int(mask.sum()))
if prev:
    o=(im*0.35).astype(np.uint8);o[mask]=(0,255,255);cv2.imwrite(prev,o)
