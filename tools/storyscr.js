// 지난 이야기 스크립트 뽑기 (2026-12-24 사용자 「도감에서 지난 이야기 스크립트 볼 수 있게」)
// node tools/storyscr.js → src/js/27y-story.js 의 STORY 데이터를 다시 만듦 (퀘스트·대사를 고치면 다시 돌릴 것)
// 함수 이름으로 퀘스트를 정함: epN… → epN, sqN… → SQ_0NN (mfChant → SQ_008). 함수 안의 대사를 적힌 순서대로:
//   epW('…','…') → 워치 · 대문자 말하는 이 함수 X('…') → [X,'…'] (보여 줄 때 게임의 X를 불러 이름·얼굴을 얻음) · {n:'이름',t:'…'} → 그대로
const fs=require('fs');const files=fs.readdirSync('src/js').filter(f=>f.endsWith('.js')&&f!=='27y-story.js').sort();
const qOf=n=>{let m=n.match(/^ep(\d+)/);if(m)return'ep'+m[1];m=n.match(/^sq(\d+)/);if(m)return'SQ_'+m[1].padStart(3,'0');if(n==='mfChant')return'SQ_008';return null};
const SKIP=/^(epSay|epW|epW0|epWq|ep\d+Poll|ep\d+Hint|ep\d+Wait|sq\dObj|ep2DocBlock)$/; // Wait = 조건 미충족 대사(이야기 아님)
const STR=String.raw`'(?:[^'\\\n]|\\.)*'|\x60(?:[^\x60\\]|\\.)*\x60|"(?:[^"\\\n]|\\.)*"`;
const un=s=>{const q=s[0];let b=s.slice(1,-1);if(q==='`')b=b.replace(/\$\{[^}]*\}/g,'…');return b.replace(/\\n/g,' ').replace(/\\(.)/g,'$1')};
const RE=new RegExp(String.raw`\bepW\s*\(((?:\s*(?:${STR})\s*,?)+)\)|\b([A-Z][A-Z0-9_]{0,5})\s*\(\s*(${STR})|\{\s*n\s*:\s*(${STR})\s*,(?:\s*f\s*:\s*(?:${STR})\s*,)?\s*t\s*:\s*(${STR})`,'g');
const OUT={},ORD=[];
for(const f of files){const t=fs.readFileSync('src/js/'+f,'utf8');const re=/(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/g;let m;const pos=[];while((m=re.exec(t)))pos.push([m.index,m[1]]);
 for(let i=0;i<pos.length;i++){const name=pos[i][1];if(SKIP.test(name))continue;const q=qOf(name);if(!q)continue;const body=t.slice(pos[i][0],i+1<pos.length?pos[i+1][0]:t.length);
  const L=[];let r;RE.lastIndex=0;while((r=RE.exec(body))){if(r[1]!==undefined){for(const s of r[1].match(new RegExp(STR,'g'))||[])L.push(['W',un(s)])}else if(r[2]){const sp=r[2];if(/^(SFX|JSON|S|D|T2|CUT|Math)$/.test(sp))continue;L.push([sp,un(r[3])])}else L.push(['@'+un(r[4]),un(r[5])])}
  const L2=L.filter(x=>x[1].trim()&&!/^(assets\/|#|\.|e:|[a-z]+$)/.test(x[1]));if(!L2.length)continue;
  (OUT[q]=OUT[q]||[]).push(...(OUT[q].length?[['-','']]:[]),...L2);if(!ORD.includes(q))ORD.push(q)}}
const sp=new Set();for(const q in OUT)for(const l of OUT[q])if(/^[A-Z]/.test(l[0])&&l[0]!=='W')sp.add(l[0]);
let js=`/* ===== 지난 이야기 스크립트 데이터 — tools/storyscr.js 로 자동 생성, 직접 고치지 말 것 ===== */\n`;
js+=`const STORY=${JSON.stringify(OUT)};\n`;
js+=`const STSP={${[...sp].sort().map(k=>`${k}:t=>{try{return typeof ${k}==='function'?${k}(t):null}catch(e){return null}}`).join(',')}};\n`;
fs.writeFileSync('src/js/27y-storydata.js',js);
console.log(ORD.map(q=>q+':'+OUT[q].length).join(' '));console.log('speakers',[...sp].sort().join(','));console.log('bytes',js.length);
