/* ===================== 편의점 요리 재료 64종 (2026-12-30 사용자 그림 4장 · 「요리에 쓸 거고, 편의점에서 사는 거고, 매일매일 올라오는 재료가 바뀌어」) =====================
   - 그림 assets/food/ing/00~63.webp (tools/ingcut.py 시트4장, 128px 투명). 순서 = 시트 순서(채소 16 · 양념·곡물 16 · 고기·해산물 16 · 기타 16).
   - 보유 S.ing[재료id]=개수. 요리 재료로 쓸 때 MEAL need 키는 'i_'+재료id (예: need:{p:2,i_onion:1}) — foodHave/foodTake(14)·ndTxt(05)가 읽음.
   - 편의점 「음식」 칸에 그날 재료 ING_DAY=8종만 나옴(채소·양념·고기·기타 2종씩). 날짜 + 세이브마다 다른 씨앗 S.ingSalt로 정해서 같은 날엔 그대로, 다음 날 바뀜.
   - 이름·값은 Claude 제안(임시). 기존 요리·새 요리에 어떤 재료를 쓸지는 사용자 레시피 대기. 가방 「작물·재료」 칸(farm)에 보유 재료가 나옴. */
const ING=[
 ['scal','대파',14],['onion','양파',12],['garlic','마늘',12],['cabb','양배추',16],['nap','배추',18],['lett','상추',12],['broc','브로콜리',18],['pepp','피망',14],
 ['tom','토마토',14],['cuc','오이',12],['pump','단호박',20],['eggp','가지',14],['shii','표고버섯',18],['enoki','팽이버섯',12],['sprout','숙주',10],['tofu','두부',16],
 ['gochu','고추장',24],['doen','된장',22],['sesoil','참기름',30],['oil','식용유',18],['pep','후추',16],['herb','허브 가루',22],['chili','고춧가루',20],['sesame','깨',16],
 ['rice','쌀',25],['pasta','스파게티면',22],['nood','라면 사리',12],['tteok','떡볶이 떡',18],['crumb','빵가루',14],['curry','카레 가루',20],['gim','김',14],['stock','육수 큐브',16],
 ['chbr','닭가슴살',35],['pork','삼겹살',45],['beef','소고기',60],['mince','다진 고기',38],['drum','닭다리',35],['ham','햄',30],['tuna','참치 캔',25],['spam','스팸',30],
 ['shrimp','새우',42],['squid','오징어',36],['salmon','연어',55],['whfish','흰살생선',40],['crab','게맛살',18],['odeng','어묵 꼬치',20],['fcake','사각 어묵',16],['clam','조개',34],
 ['bacon','베이컨',32],['egg','달걀',14],['milk','우유',16],['udon','우동면',16],['tempura','튀김가루',14],['flour','밀가루',12],['osauce','굴소스',26],['ketch','케첩',14],
 ['butter','버터',22],['cheese','슬라이스 치즈',20],['olive','올리브유',32],['soy','간장',18],['mayo','마요네즈',16],['sugar','설탕',12],['salt','소금',10],['saus','소시지',24]
].map(([id,n,g],i)=>({id,n,g,i,c:Math.floor(i/16)}));
const INGC=['채소','양념·곡물','고기·해산물','기타 재료'],ING_DAY=8;
const ingOf=k=>ING.find(o=>o.id===String(k).replace(/^i_/,''));
const ingNm=k=>{const o=ingOf(k);return o?o.n:String(k)};
const ingImg=o=>`assets/food/ing/${String(o.i).padStart(2,'0')}.webp?v=1`;
const ingHave=id=>(S.ing||{})[id]||0;
/* 오늘 편의점에 올라온 재료 (같은 날·같은 세이브면 늘 같음) */
function ingToday(){if(typeof S==='undefined'||!S)return[];if(S.ingSalt==null)S.ingSalt=Math.floor(Math.random()*1e9);let h=(S.ingSalt^(S.day*2654435761))>>>0;const rnd=()=>{h=(h+0x6D2B79F5)>>>0;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 const out=[];for(let c=0;c<4;c++){const L=ING.filter(o=>o.c===c).slice();for(let k=0;k<ING_DAY/4;k++)out.push(L.splice(Math.floor(rnd()*L.length),1)[0].id)}return out}
CVS.push(...ING.map(o=>({id:'ing_'+o.id,n:o.n,cat:'food',t:'sp',g:o.g,gr:'일반',ty:'요리 재료',img:ingImg(o),have:()=>ingHave(o.id),buy:n=>{S.ing=S.ing||{};S.ing[o.id]=(S.ing[o.id]||0)+n},hide:()=>!ingToday().includes(o.id),
 d:`요리 재료 · ${INGC[o.c]}. 춘식이 식당 요리실에서 요리할 때 써요. 편의점에 올라오는 재료는 매일 바뀌어요.`})));
/* 가방 「작물·재료」 칸 */
{const _b=bgItems;bgItems=function(t){const L=_b.apply(this,arguments);if(t==='farm')ING.forEach(o=>{const q=ingHave(o.id);if(q>0)L.push({ic:`<img src="${ingImg(o)}" alt="" style="width:100%;height:100%;object-fit:contain">`,n:o.n,q,l2:`보유 ${q}개 · ${INGC[o.c]}`,d:`요리 재료<br>사용: 춘식이 식당 요리실<br>살 곳: 편의점 「음식」 (매일 바뀜)`})});return L}}
