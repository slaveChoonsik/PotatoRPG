# 1분짜리 곡(끝이 사라지며 끝남) → 이음매 없이 도는 배경음악(2026-12-30 사용자 음악 18곡)
#  사용: loop.py 원본폴더  → assets/bgm/키.mp3 + 화면에 {키:[도는 시작, 도는 끝]} (초). 게임(28zs-bgm.js BGMF)에 그대로 적는다.
#  1) 앞의 빈 소리 자르기 2) 사라지기 전 구간에서 앞부분과 가장 비슷한 자리를 찾아 그리로 이어지게 1.6초(덜 비슷하면 2.9초) 겹침 3) 음량 -18 LUFS 로 통일
import sys,glob,subprocess,re,os,numpy as np
from scipy.signal import stft
S=sys.argv[1];O=__file__.rsplit('/tools/',1)[0]+'/assets/bgm/';SR=44100
N={'village1':'Quiet_Starting_Village','village2':'Quiet_Village_Path','farm':'Quiet_Village_Morning','guild':'Village_Dawn','deep':'Keepers_of_the_Deep','mart':'Calm_Aisle','cafe':'Sweet_Caf','boss':'Arcade_Boss_Rush','clinic':'Quiet_Recovery','book':'Map_of_Wonder','castle':'Map_of_the_Hidden_Court','ice':'Winter_Palace','forest':'Woodland_Reverie','fox':'Moonlit_Remembrance','mir':'Stadium_Triumph','memory':'Fading_Memory','sterile':'Sterile_Drift','still':'Still_Map','sky':'Judgment_of_the_Sky','god':'Crown_of_Thunder','iron':'Ironfall','hex':'Toxic_Hex',
   # 2026-12-31 사용자 남은 곡(원본 이름이 겹쳐서 키_src.mp3 로 바꿔 둔 폴더에서 돌림)
   'chrome':'chrome_src','neon':'neon_src','hope':'hope_src','spark':'spark_src','veil':'veil_src','dreamr':'dreamr_src','banner':'banner_src','valor':'valor_src','kings':'kings_src','qquest':'qquest_src','qpath':'qpath_src','morning':'morning_src','meadow':'meadow_src'}
# 원곡 일부만 쓰는 곡: (쓸 구간 시작, 끝, 도는 길이 최소, 음량) — Ironfall 은 앞쪽에 소리가 끊기는 자리가 있고 Toxic Hex 는 33초쯤 한 번 사라짐
CUT={'iron':(17.8,52.4,22,-18),'hex':(0,33.4,22,-21),'valor':(16,58,24,-18),'kings':(16,57,24,-18),'qquest':(0,30.1,12,-18),'qpath':(0,30.1,12,-18)}  # Quiet Quest 두 곡은 30초짜리
only=sys.argv[2:]
for k,n in N.items():
    if only and k not in only:continue
    f=glob.glob(f'{S}/*{n}*.mp3')[0]
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
    c0,c1,LM,LU=CUT.get(k,(0,1e9,32,-18));x=x[int(c0*SR):int(min(c1*SR,len(x)))]
    m=x.mean(1);h=SR//20;r=20*np.log10(np.sqrt((m[:len(m)//h*h].reshape(-1,h)**2).mean(1))+1e-7);med=np.median(r)
    a0=max(0,np.argmax(r>med-32)*h-SR//50);x=x[a0:];m=m[a0:];r=r[a0//h:]
    r1=np.convolve(r,np.ones(30)/30,'same');end=(len(r1)-1-np.argmax(r1[::-1]>med-5))/20-.6 if k not in CUT else len(m)/SR-.2   # 사라지기 시작하는 때
    # 특징: 로그 스펙트럼(48띠)+변화량, 0.0232초 칸
    F,t,Z=stft(m[::2],SR/2,nperseg=2048,noverlap=2048-512);P=abs(Z);e=np.geomspace(60,9000,49);B=np.stack([P[(F>=e[i])&(F<e[i+1])].sum(0) if ((F>=e[i])&(F<e[i+1])).any() else np.zeros(P.shape[1]) for i in range(48)]);B=np.log1p(60*B/B.mean());Dl=np.maximum(np.diff(B,axis=1,prepend=B[:,:1]),0)
    V=np.concatenate([B-B.mean(1,keepdims=True),2.2*Dl]);dt=512/(SR/2);W=int(3.2/dt);lv=np.interp(np.arange(V.shape[1])*dt,np.arange(len(r1))/20+.0,r1);best=None;sq=np.concatenate([[0],np.cumsum((V**2).sum(0))])
    A=np.arange(int(3.1/dt),int(16/dt),2);
    for L in range(int(LM/dt),int(min(58,end-1.8)/dt)):
        pr=(V[:,:-L]*V[:,L:]).sum(0);c=np.concatenate([[0],np.cumsum(pr)])
        q=A[(A+L)*dt<end-.4];q=q[(q+L+W//2)<V.shape[1]]
        if not len(q):continue
        lo,hi=q-W//2,q+W//2;lo=np.maximum(lo,0);hi=np.minimum(hi,len(pr));s=(c[hi]-c[lo])/np.sqrt((sq[hi]-sq[lo])*(sq[hi+L]-sq[lo+L])+1e-9)+.005*L*dt-.035*np.abs(lv[q]-lv[q+L]);j=s.argmax()
        if best is None or s[j]>best[0]:best=(s[j],q[j],L)
    s,ia,L=best;sim=float((V[:,ia-W//2:ia+W//2]*V[:,ia+L-W//2:ia+L+W//2]).sum()/np.sqrt((V[:,ia-W//2:ia+W//2]**2).sum()*(V[:,ia+L-W//2:ia+L+W//2]**2).sum()));a=int(ia*512*2);b=a+int(L*512*2)
    # 표본 단위로 맞춤
    w=SR//2;ref=m[a-w:a+w];z=[(np.dot(ref,m[b+d-w:b+d+w])/np.sqrt((m[b+d-w:b+d+w]**2).sum()+1e-9),d) for d in range(-900,901,6)];b+=max(z)[1]
    c=int((1.6 if sim>.5 else 2.9)*SR);u=np.linspace(0,1,c)[:,None];rho=max(0,np.corrcoef(m[a-c:a],m[b-c:b])[0,1]);g=np.sqrt(u**2+(1-u)**2+2*rho*u*(1-u))
    y=x[:b].copy();y[b-c:b]=(x[b-c:b]*(1-u)+x[a-c:a]*u)/g;y=np.concatenate([y,x[a:a+int(.4*SR)]])
    t=O+k+'.wav';p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-',t],stdin=subprocess.PIPE);p.communicate(y.astype(np.float32).tobytes())
    I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',t,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1])
    subprocess.run(['ffmpeg','-y','-v','error','-i',t,'-af',f'volume={LU-I:.2f}dB,alimiter=limit=0.9:level=0','-c:a','libmp3lame','-b:a','128k','-ar',str(SR),O+k+'.mp3'],check=True);os.remove(t)
    # 압축한 파일에서 두 자리의 값·기울기가 가장 가까운 곳으로 조금 옮김(틱 소리 방지)
    v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',O+k+'.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32);a+=int(.2*SR);b+=int(.2*SR);i=np.arange(-6000,6000)
    e=np.abs(v[a+i]-v[b+i])+np.abs((v[a+i+1]-v[a+i])-(v[b+i]-v[b+i-1]))+np.abs(v[a+i])*.05;i=int(i[e.argmin()]);a+=i;b+=i
    print(f"{k}:[{a/SR:.6f},{b/SR:.6f}],  // {n} 비슷함 {sim:.2f} 음량차 {lv[ia+L]-lv[ia]:+.1f} 길이 {(b-a)/SR:.1f}초 원래음량 {I}",flush=True)
