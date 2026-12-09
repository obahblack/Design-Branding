(() => {
  const stage=document.querySelector('.comparison-stage');if(!stage)return;
  const range=stage.querySelector('.comparison-range');let dragging=false,interacted=false,frame=0;
  const set=n=>{const value=Math.max(0,Math.min(100,Math.round(n)));range.value=String(value);range.setAttribute('aria-valuetext',`${value}% traditional design, ${100-value}% generated UI image`);stage.style.setProperty('--compare-position',`${value}%`);};
  const stop=()=>{interacted=true;cancelAnimationFrame(frame);};
  const move=e=>{const rect=stage.getBoundingClientRect();set((e.clientX-rect.left)/rect.width*100);};
  stage.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;stop();dragging=true;stage.classList.add('comparison-dragging');stage.setPointerCapture(e.pointerId);range.focus({preventScroll:true});move(e);});
  stage.addEventListener('pointermove',e=>{if(dragging)move(e);});
  const end=()=>{dragging=false;stage.classList.remove('comparison-dragging');};stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);stage.addEventListener('lostpointercapture',end);
  range.addEventListener('input',()=>{stop();set(Number(range.value));});range.addEventListener('keydown',stop);
  const observer=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)return;observer.disconnect();if(interacted||matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('motion-paused'))return;let start;const preview=now=>{if(interacted||document.body.classList.contains('motion-paused')){set(50);return;}start??=now;const p=Math.min(1,(now-start)/2200);set(50+14*Math.sin(p*Math.PI*2));if(p<1)frame=requestAnimationFrame(preview);else set(50);};frame=requestAnimationFrame(preview);},{threshold:.25});observer.observe(stage);
})();
