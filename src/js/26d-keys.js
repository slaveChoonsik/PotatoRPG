/* ===================== 「화면을 누르면 계속」 화면을 키보드로도 넘기기 (Z · Enter · Space) =====================
   캐릭터 획득·시스템 알림처럼 화면을 눌러 넘기는 창들. 새로 만들면 id만 추가해요 (누르는 동작이 d.onclick 이어야 함) */
const TAPOV=['acq','cutsys','cutmono','cutntf','cutunl','cutqst','petacq','sqdone','acq5'];
addEventListener('keydown',e=>{if(!['z','Z','Enter',' '].includes(e.key)||$('#dlg'))return;const t=e.target;if(t&&t.matches&&t.matches('input,textarea,select'))return;
 const d=TAPOV.map(id=>document.getElementById(id)).find(Boolean);if(!d)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat&&typeof d.onclick==='function')d.onclick(e)},true);
