"""감자 10연성 연출 시트 (사용자 프레임 24장, 1024px 투명 PNG) → assets/ui/alc10.webp (768칸 6×4)
사용: python3 tools/alc10cut.py 프레임01.png ... 프레임24.png  (순서대로)"""
import sys
from PIL import Image
import numpy as np
fs=sys.argv[1:];assert len(fs)==24
C=768;sh=Image.new('RGBA',(C*6,C*4))
for i,f in enumerate(fs):
    a=np.array(Image.open(f).convert('RGBA'));a[a[:,:,3]<12]=0
    im=Image.fromarray(a).convert('RGBa').resize((C,C),Image.LANCZOS).convert('RGBA')
    sh.paste(im,((i%6)*C,(i//6)*C))
sh.save('assets/ui/alc10.webp','WEBP',quality=88,method=5)
print(sh.size)
