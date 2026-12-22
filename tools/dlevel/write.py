import json,re,sys
T=json.load(open(sys.argv[1]))
fm=lambda f: 1+.25*(f-1) if f<=6 else 2.25+.2*(f-6)
F={'mir':6,'fox':9,'mushw':16};NEW={'mir':.5,'fox':.35,'mushw':.2};mid={'fox':5}
for k,sn in NEW.items():
    d=T[k];so=d['s'];f=F[k];fo=1+(fm(f)-1)*so;fn=1+(fm(f)-1)*sn
    d['bh']=round(d['bh']*fo/fn,2);d['ba']=round(d['ba']*fo/fn,2);d['bd']=round(d['bd']*(1+(fo-1)*.5)/(1+(fn-1)*.5),2)
    if k in mid:
        g=mid[k];go=1+(fm(g)-1)*so;gn=1+(fm(g)-1)*sn
        d['mh']=round(d['mh']*go/gn,2);d['ma']=round(d['ma']*go/gn,2);d['md']=round(d['md']*(1+(go-1)*.5)/(1+(gn-1)*.5),2)
    d['s']=sn
for k in ['h','a','d','bh','ba','bd']: T['school'][k]=round(T['school'][k]*1.05,2)
order=['clinic','cafe','book','castle','mir','fox','ice','mushw','school']
fmt=lambda v:str(int(v)) if v==int(v) else str(v)
body=',\n'.join(' '+k+':{'+','.join(f'{a}:{fmt(b)}' for a,b in T[k].items())+'}' for k in order)
p='src/js/26t-dlevel.js';s=open(p).read()
s=re.sub(r"const DLV=\{.*?\}\};",lambda m:"const DLV={\n"+body+"};",s,flags=re.S)
open(p,'w').write(s)
