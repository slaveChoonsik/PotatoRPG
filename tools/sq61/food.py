"""서브퀘 #61 배달 음식 3종 임시 아이콘(사용자 그림이 오면 교체). 코드로 그림 → assets/sq/sq61/{katsu,soup,stew}.png 256px"""
from PIL import Image, ImageDraw
import os
OUT='assets/sq/sq61'; os.makedirs(OUT,exist_ok=True); K=4; N=256*K
O=(40,26,30,255)
def save(im,n): im.resize((256,256),Image.LANCZOS).save(f'{OUT}/{n}.png')
def katsu():
    im=Image.new('RGBA',(N,N)); d=ImageDraw.Draw(im); w=10*K
    d.rounded_rectangle((30*K,98*K,226*K,206*K),18*K,fill=(34,34,40,255),outline=O,width=w)        # 검은 용기
    d.rounded_rectangle((44*K,104*K,212*K,190*K),12*K,fill=(52,52,60,255))
    d.ellipse((50*K,112*K,118*K,178*K),fill=(120,190,90,255),outline=(70,130,60,255),width=4*K)   # 양배추
    for i in range(3):
        x=104*K+i*34*K; d.rounded_rectangle((x,110*K,x+40*K,184*K),10*K,fill=(214,150,60,255),outline=(150,90,30,255),width=5*K)  # 돈까스 조각
        for j in range(5): d.ellipse((x+8*K+(j%2)*14*K,118*K+j*12*K,x+16*K+(j%2)*14*K,124*K+j*12*K),fill=(236,186,100,255))
    d.line((110*K,134*K,200*K,124*K),fill=(110,50,30,255),width=8*K)                              # 소스
    d.rounded_rectangle((26*K,70*K,230*K,112*K),16*K,fill=(220,236,245,170),outline=O,width=w)    # 투명 뚜껑
    d.line((50*K,82*K,120*K,82*K),fill=(255,255,255,200),width=5*K)
    d.rectangle((116*K,60*K,140*K,214*K),fill=(214,60,60,255),outline=O,width=6*K)                # 고무줄 띠
    return im
def soup():
    im=Image.new('RGBA',(N,N)); d=ImageDraw.Draw(im); w=10*K
    d.polygon([(52*K,104*K),(204*K,104*K),(186*K,214*K),(70*K,214*K)],fill=(246,240,226,255),outline=O,width=w)  # 종이 그릇
    d.rectangle((66*K,140*K,192*K,168*K),fill=(230,190,90,255))
    d.line((60*K,140*K,196*K,140*K),fill=O,width=5*K); d.line((64*K,168*K,192*K,168*K),fill=O,width=5*K)
    d.ellipse((40*K,74*K,216*K,118*K),fill=(246,240,226,255),outline=O,width=w)                  # 뚜껑
    d.ellipse((60*K,62*K,196*K,100*K),fill=(255,250,240,255),outline=O,width=8*K)
    d.ellipse((112*K,64*K,144*K,80*K),fill=(230,190,90,255),outline=O,width=5*K)
    return im
def stew():
    im=Image.new('RGBA',(N,N)); d=ImageDraw.Draw(im); w=10*K
    d.ellipse((26*K,150*K,230*K,214*K),fill=(30,30,36,255),outline=O,width=w)                    # 바닥
    d.rectangle((26*K,112*K,230*K,182*K),fill=(30,30,36,255)); d.line((26*K,112*K,26*K,182*K),fill=O,width=w); d.line((230*K,112*K,230*K,182*K),fill=O,width=w)
    d.ellipse((26*K,84*K,230*K,140*K),fill=(196,48,30,255),outline=O,width=w)                    # 빨간 국물
    for (x,y,c) in [(70,104,(250,230,200)),(110,96,(236,170,120)),(150,108,(250,230,200)),(184,100,(120,170,80)),(92,118,(236,170,120)),(170,120,(240,200,150))]:
        d.ellipse((x*K-16*K,y*K-9*K,x*K+16*K,y*K+9*K),fill=c+(255,),outline=(120,30,20,255),width=4*K)
    d.ellipse((20*K,70*K,236*K,132*K),outline=O,width=8*K,fill=None)                             # 투명 뚜껑 테
    d.chord((20*K,70*K,236*K,132*K),180,360,fill=(220,236,245,90))
    d.line((60*K,84*K,110*K,78*K),fill=(255,255,255,210),width=5*K)
    return im
save(katsu(),'katsu'); save(soup(),'soup'); save(stew(),'stew'); print('ok')
