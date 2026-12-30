# 사용자 효과음 원본 → 게임용 짧은 소리(2026-12-31 사용자 파일 7개). 사용: sfxcut.py 원본폴더 → assets/sfx/이름.mp3 + 게임에 적을 크기(28zu-sfxfile.js SFF)
#  원본 하나에 같은 소리가 여러 번 들어 있으면 번호를 붙여 따로 자른다(칼 5번·클릭 3번 → 번갈아 씀). 크기는 K-가중 100ms 최대 음량을 재서 15 SFXN 과 같은 기준(보통 −34·자주 나는 작은 소리 −41·폭발만 −33, 2026-12-31 사용자 「튀지 않게 적당한 데시벨」)에 맞춤.
#  여기 숫자는 한쪽 귀 기준으로 재서 3 높음(−31·−38·−32): 이미 맞춰 둔 coin·card·watch_clack 이 이 도구로 −31·−31·−38
import sys,glob,subprocess,numpy as np
from scipy.signal import bilinear,lfilter
S=sys.argv[1];O=__file__.rsplit('/tools/',1)[0]+'/assets/sfx/';SR=44100
# 이름:(원본 이름 일부, 목표 음량, [(시작초, 끝초, 끝에서 줄어드는 초)…])
T={'slash':('Sword_Slash',-31,[(None,.36,.12)]*5),'heavy':('Heavy_Melee',-31,[(.166,.96,.3)]),'drop':('Item_Dropping',-31,[(.336,.98,.15)]),'click':('Wooden_Button',-38,[(None,.09,.04)]*3),
   'boom':('Magical_Explosion',-32,[(.055,1.45,.9)]),'lvup':('Level-up_Reward',-31,[(.11,1.95,.6)]),'buy':('Shop_Purchase',-31,[(.215,.80,.1)])}   # 상점 소리는 사용자 지시로 앞부분(동전 짤랑)만
def kw(x):
    import math
    out=x
    for f0,G,Q,sh in((1681.97,3.99984,.70718,1),(38.1355,0,.50033,0)):
        K=math.tan(math.pi*f0/SR);d=1+K/Q+K*K
        if sh:Vh=10**(G/20);Vb=Vh**.4996667;b=[(Vh+Vb*K/Q+K*K)/d,2*(K*K-Vh)/d,(Vh-Vb*K/Q+K*K)/d]
        else:b=[1,-2,1]
        out=lfilter(b,[1,2*(K*K-1)/d,(1-K/Q+K*K)/d],out)
    return out
def loud(x):
    y=kw(np.concatenate([x,np.zeros(SR//5)]))**2;c=np.cumsum(np.concatenate([[0],y]));n=SR//10;m=((c[n:]-c[:-n])/n).max();return -.691+10*np.log10(m+1e-12)
def rd(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
if __name__=='__main__':
    for k,(n,tg,C) in T.items():
        x=rd(glob.glob(f'{S}/*{n}*')[0]);on=[]
        if C[0][0] is None:  # 소리가 시작되는 자리들
            h=220;e=np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1));th=e.max()*(.05 if k=='slash' else .12);i=0
            while i<len(e):
                if e[i]>th:on.append(i*h/SR-.002);i+=int((.9 if k=='slash' else .5)*SR/h)
                i+=1
        out=[]
        for i,(a,b,f) in enumerate(C):
            if a is None:a=on[i];b=a+b
            y=x[int(a*SR):int(b*SR)].copy();m=int(.002*SR);y[:m]*=np.linspace(0,1,m);m=int(f*SR);y[-m:]*=np.linspace(1,0,m)**1.5;y*=.8/abs(y).max()
            nm=k+(str(i+1) if len(C)>1 else '');p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','128k',O+'f_'+nm+'.mp3'],stdin=subprocess.PIPE);p.communicate(y.astype(np.float32).tobytes());out.append((round(a,3),round(b-a,2),float(round(10**((tg-loud(y))/20),4))))
        print(k,out)
    for f,v in(('coin',.132),('card',.316),('watch_clack',.064)):print('기준 확인',f,round(loud(rd(O+f+'.mp3'))+20*np.log10(v),1))
