"""임시 비료 아이콘(씨앗 봉투는 사용자 그림 → tools/seedcut.py) 만들기 (사용자 그림이 오기 전까지 쓰는 자리 채움용).
32칸 도트 봉투를 4배로 키운 뒤(128x128) 작물 그림(assets/i/*.png 64px)을 앞에 붙인다.
배경은 완전 투명, 가장자리는 1px 진한 외곽선이라 흰 테두리·잘린 조각이 없다.
python3 tools/seedicons.py  →  assets/farm/seed_{c,w,p,s}.png, assets/farm/fert.png"""
from PIL import Image
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 32x32 봉투 모양: '.'=빈칸, 'o'=외곽선, 'b'=몸통, 'd'=그늘, 'h'=밝은 곳, 't'=끈
SACK=[
"................................",
"................................",
"...........oooooooooo...........",
"..........obbbhbbbbbbo..........",
"..........obhbbbbbbdbo..........",
"...........obbbbbbbdo...........",
"............obbbbbdo............",
"...........ottttttttto..........",
"..........ottttttttttto.........",
"...........obbbbbbbbbo..........",
"..........obbhbbbbbbbdo.........",
"........oobhhbbbbbbbbbdoo.......",
".......obbhbbbbbbbbbbbbddo......",
"......obbhbbbbbbbbbbbbbbddo.....",
".....obbhbbbbbbbbbbbbbbbbddo....",
"....obbhbbbbbbbbbbbbbbbbbbddo...",
"....obhbbbbbbbbbbbbbbbbbbbbdo...",
"...obbhbbbbbbbbbbbbbbbbbbbbddo..",
"...obhbbbbbbbbbbbbbbbbbbbbbbdo..",
"...obhbbbbbbbbbbbbbbbbbbbbbbdo..",
"...obbbbbbbbbbbbbbbbbbbbbbbbdo..",
"...obbbbbbbbbbbbbbbbbbbbbbbddo..",
"...obbbbbbbbbbbbbbbbbbbbbbbddo..",
"....obbbbbbbbbbbbbbbbbbbbbddo...",
"....obbbbbbbbbbbbbbbbbbbbbddo...",
".....odbbbbbbbbbbbbbbbbbdddo....",
"......oddbbbbbbbbbbbbbbdddo.....",
".......ooddddddddddddddooo......",
".........oooooooooooooo.........",
"................................",
"................................",
"................................"]
def sack(body,shade,hi,tie):
    P={'o':(70,42,22,255),'b':body,'d':shade,'h':hi,'t':tie}
    im=Image.new('RGBA',(32,32),(0,0,0,0))
    for y,row in enumerate(SACK):
        for x,ch in enumerate(row):
            if ch in P:im.putpixel((x,y),P[ch])
    return im.resize((128,128),Image.NEAREST)
def put(base,icon,size,cx,cy):
    ic=Image.open(os.path.join(R,'assets/i',icon+'.png')).convert('RGBA').resize((size,size),Image.NEAREST)
    # 투명도는 0 아니면 255로 (반투명 찌꺼기 없애기)
    a=ic.getchannel('A').point(lambda v:255 if v>=128 else 0);ic.putalpha(a)
    base.alpha_composite(ic,(cx-size//2,cy-size//2))
BURLAP=((222,186,128,255),(180,138,84,255),(244,218,170,255),(150,70,40,255))
# 씨앗 봉투는 이제 사용자 그림(tools/seedcut.py). 임시 봉투가 다시 필요하면 아래 줄을 살린다.
# for k,ic in [('c','carrot'),('w','wheat'),('p','potato'),('s','sweet')]:
#     im=sack(*BURLAP);put(im,ic,64,64,82);im.save(os.path.join(R,'assets/farm','seed_'+k+'.png'))
# 비료: 초록 봉투 + 새싹
im=sack((120,170,80,255),(80,124,52,255),(170,210,120,255),(110,72,40,255))
L=Image.new('RGBA',(16,16),(0,0,0,0))
SP=["................","......oo........",".....oggo...oo..","....oggggo.oggo.","....ogllggoggggo",".....ogllgogglgo","......oggooglgo.",".......oo.oggo..","........ooo.o...","........ogo.....","........ogo.....","........ogo.....",".......ooggo....","......obbbbo....","......oooooo....","................"]
C={'o':(40,70,24,255),'g':(110,200,70,255),'l':(180,240,130,255),'b':(120,80,40,255)}
for y,row in enumerate(SP):
    for x,ch in enumerate(row):
        if ch in C:L.putpixel((x,y),C[ch])
L=L.resize((64,64),Image.NEAREST);im.alpha_composite(L,(32,52));im.save(os.path.join(R,'assets/farm','fert.png'))
print('ok')
