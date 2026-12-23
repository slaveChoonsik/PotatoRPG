# 10연속 소환 연출 24프레임(1024 투명 PNG) → assets/ui/sum10.webp (768칸 6x4). 사용: python3 tools/sum10cut.py out.webp f1.png ... f24.png
import sys
from PIL import Image
out,fs=sys.argv[1],sys.argv[2:];assert len(fs)==24
C=768;sh=Image.new('RGBA',(C*6,C*4),(0,0,0,0))
for i,f in enumerate(fs):
  im=Image.open(f).convert('RGBA');im.putalpha(im.getchannel('A').point(lambda v:0 if v<20 else v))
  sh.paste(im.resize((C,C),Image.LANCZOS),((i%6)*C,(i//6)*C))
sh.save(out,'WEBP',quality=86,method=6)
