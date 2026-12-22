import json,sys
for f in sys.argv[1:]:
  try: R=json.load(open(f))
  except Exception as e: print(f,'ERR',e); continue
  r0=R[0];print(f"== {r0['th']} {r0['fl']}층 Lv{r0['L']} {r0['G']} foes={r0.get('foes')} party={r0.get('party')}")
  for r in R: print('  ',r['done'],'턴',r['turns'],'최저',r['minHp'],'dead',r['dead'],'ult',r['ults'],'pot',r.get('pots'),'boss',r['bossHp'],'warns',r['warns'],'acts',[a[1:] for a in r['acts']][:6],'err',[e[:90] for e in r['err'][:1]],[e[:90] for e in r['jserr'][:1]],f"{r['sec']}s")
