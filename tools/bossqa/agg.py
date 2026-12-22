import json,sys,glob,statistics as st
def agg(f):
  R=json.load(open(f));w=[r for r in R if r['done']=='처치']
  t=[r['turns'] for r in w];mn=[r['minHp'] for r in w];d=[len(r['dead']) for r in R]
  return f"{R[0]['th']}{R[0]['fl']} Lv{R[0]['L']}{R[0]['G'][0]} 승{len(w)}/{len(R)} 턴{('%d~%d'%(min(t),max(t))) if t else '-'} 최저(승){('%d~%d'%(min(mn),max(mn))) if mn else '-'} 쓰러짐평균{st.mean(d):.1f} pot{st.mean([r.get('pots',0) for r in R]):.1f} 막{max(len(r['acts']) for r in R)} {'|'.join(sorted(set(k for r in R for k in r['warns'])))} {'ERR' if any(r['err'] or r['jserr'] for r in R) else ''} {[r['done'] for r in R if r['done'] not in ('처치','전멸')]}"
for f in sys.argv[1:]: print(agg(f))
