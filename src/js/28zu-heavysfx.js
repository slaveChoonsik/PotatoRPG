/* 묵직한 근접 타격 효과음(2026-12-31 사용자 파일 → assets/sfx/heavy.mp3, 앞 무음 0.16초 잘라 냄).
   예전엔 SFX.play('heavy')를 불러도 소리가 없었음(SFX의 P에 heavy가 없어서) → 이 파일을 틂.
   부르는 곳: 대검·주먹 계열 궁극기·스킬(11-combat-core), 궁극기 연출(18-fx), 서브퀘 장면(22), 대장간 제작 시작(06), 여우무녀 금륜 휘두르기가 닿는 순간.
   크기: 100ms 최대 −7.9dB 파일 → 카드 소리(보통 효과음) 기준보다 3dB 크게(큰 순간), 음소거·효과음 크기 설정 따름. */
const HEAVYA={pool:[],i:0,v:.05,last:0,play(){if(S&&S.opt&&S.opt.mute)return;const n=performance.now();if(n-this.last<45)return;this.last=n;
 try{if(!this.pool.length)for(let k=0;k<4;k++){const a=new Audio('assets/sfx/heavy.mp3?v=1');a.preload='auto';this.pool.push(a)}
  const a=this.pool[this.i++%this.pool.length];a.volume=Math.max(0,Math.min(1,this.v*sfxV()));a.currentTime=0;a.play().catch(()=>{})}catch(e){}}};
{const _p=SFX.play;SFX.play=function(k){if(k==='heavy')return HEAVYA.play();return _p.apply(this,arguments)}}
