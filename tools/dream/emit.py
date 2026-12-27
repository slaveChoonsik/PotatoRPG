"""grid.json → src/js/28r-a-dreammap.js (층마다 시작·출구·포탈 타원·걷는 칸 16진수). 10층마다 보스는 넓은 터 가운데에."""
import json,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from order import NM
import numpy as np
J=json.load(open(sys.argv[1] if len(sys.argv)>1 else '/home/claude/d50/grid.json'));O=[]
for f in range(1,51):
    q=J['G'][str(f)];g=np.array([[c=='1' for c in r] for r in q['g']]);ex=q['ex']
    if f%10==0:   # 둘레가 가장 트인 칸(맵 가운데 쪽)
        P=np.pad(g,3).astype(int);best=None
        for y in range(30):
            for x in range(53):
                if g[y,x]:
                    s=P[y:y+7,x:x+7].sum()-(abs(x-26)*.35+abs(y-13)*.7)
                    if best is None or s>best[0]: best=(s,x,y)
        ex=[best[1],best[2]];print(f,NM[f-1],'보스 자리',ex,'시작',q['st'])
    O.append([NM[f-1],q['st'],ex,J['PZ'][str(f)],'.'.join(f"{int(r,2):x}" for r in q['g'])])
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../src/js/28r-a-dreammap.js'),'w').write('/* 자동 생성: python3 tools/dream/grid.py && python3 tools/dream/emit.py — 꿈결 정원 50층 [이름, 시작 칸, 출구/보스 칸, 포탈 타원, 줄마다 걷는 칸(16진수, 53칸)] */\nconst DRMAPS='+json.dumps(O,ensure_ascii=False,separators=(',',':'))+';\n')
