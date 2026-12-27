/* 세븐포커 테이블: 1280×720 그대로 그리고 화면 크기에 맞게 통째로 줄임(2026-12-27 — 휴대폰에서 글자·카드가 그림 자리를 넘쳤음). CSS 24-cardtab.css 의 --pks */
function pkFit(){const t=document.querySelector('#pkov .pkt');if(!t)return;t.style.setProperty('--pks',Math.min(innerWidth*.98/1280,innerHeight*.96/720).toFixed(4))}
addEventListener('resize',pkFit);
{const _t=pkTable;pkTable=function(){const r=_t.apply(this,arguments);pkFit();return r}}
