/* ===== 2027-01-01 아이폰 사파리: 위 주소창이 게임을 가림 =====
   아이폰 사파리는 웹 페이지가 주소창을 숨길 수 없음(전체 화면 기능 없음). 홈 화면에 추가해서 열면 주소창 없이 뜸
   (shell.html apple-mobile-web-app-capable · manifest display 는 이미 있음). 그래서 아이폰 사파리로 처음 켰을 때 한 번만 안내. */
(function(){try{
 const ua=navigator.userAgent||'',ios=/iP(hone|od|ad)/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 if(!ios||!matchMedia('(pointer:coarse)').matches)return;
 if(/CriOS|FxiOS|EdgiOS|KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line\/|DaumApps|whale/i.test(ua))return; /* 홈 화면 추가가 안 되는 앱 안 브라우저·다른 브라우저는 빼기 */
 const st=()=>{try{if(navigator.standalone||matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches)return true;return !!(top.navigator&&top.navigator.standalone)}catch(e){return !!navigator.standalone}};
 if(st())return;const K='a2hsTip1';try{if(localStorage.getItem(K))return}catch(e){return}
 const css=document.createElement('style');css.textContent=`#a2hs{position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);z-index:99995;width:min(92vw,520px);box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:#1b0f2ae8;border:1px solid #c89be8;box-shadow:0 6px 24px #000a;color:#f6ecff;font:600 13px/1.45 'GameKR','Nanum Gothic','Apple SD Gothic Neo',sans-serif;text-align:center}
#a2hs p{margin:0;flex:1;text-align:center}#a2hs b{color:#ffd86a}#a2hs button{flex:none;min-width:44px;min-height:36px;border:0;border-radius:10px;background:#6a3a88;color:#fff;font:700 13px/1 inherit;padding:0 12px}`;
 const show=()=>{if(document.getElementById('a2hs')||st())return;document.head.appendChild(css);const d=document.createElement('div');d.id='a2hs';d.setAttribute('role','note');
  d.innerHTML='<p>주소창 없이 꽉 찬 화면으로 하려면 사파리 <b>공유</b> 단추 → <b>「홈 화면에 추가」</b> 뒤, 홈 화면의 아이콘으로 열어 주세요</p><button type="button">알겠어요</button>';
  const close=()=>{try{localStorage.setItem(K,'1')}catch(e){}d.remove()};d.querySelector('button').onclick=close;document.body.appendChild(d);setTimeout(()=>{if(d.isConnected)d.remove()},15000)};
 setTimeout(show,2500);
}catch(e){}})();
