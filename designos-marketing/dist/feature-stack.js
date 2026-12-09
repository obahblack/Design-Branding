(() => {
 const stack=document.querySelector('.feature-stack');if(!stack)return;
 const first=stack.querySelector('.stack-images'),second=stack.querySelector('.stack-artifacts');let queued=false;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let pinTop=88;
 const layout=()=>{const nav=document.querySelector('.nav-wrap');pinTop=Math.min(nav?.offsetHeight||88,innerHeight-first.offsetHeight-72);stack.style.setProperty('--stack-pin-top',`${pinTop}px`);update();};
 function update(){queued=false;if(innerWidth<1024||reduce.matches||document.body.classList.contains('motion-paused')){first.style.setProperty('--stack-cover','0');first.style.setProperty('--stack-drift','0px');return;}const travel=Math.max(0,pinTop-stack.getBoundingClientRect().top);first.style.setProperty('--stack-drift',`${-travel*.18}px`);const a=first.getBoundingClientRect(),b=second.getBoundingClientRect();const amount=Math.max(0,Math.min(1,(a.bottom-b.top)/Math.max(1,a.height)));first.style.setProperty('--stack-cover',String(amount));}
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(update);}};
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',layout);reduce.addEventListener('change',layout);new ResizeObserver(layout).observe(first);
 const view=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('stack-offscreen',!e.isIntersecting)),{rootMargin:'100px'});stack.querySelectorAll('.stack-panel').forEach(p=>view.observe(p));layout();
})();

(() => {
 const reveal=document.querySelector('.stack-reveal');if(!reveal)return;
 const input=reveal.querySelector('input');let dragging=false;
 const set=value=>{const p=Math.max(0,Math.min(100,Math.round(value)));input.value=String(p);input.setAttribute('aria-valuetext',`${p}% dashboard, ${100-p}% campaign graphic`);reveal.style.setProperty('--image-reveal',`${p}%`);};
 const move=e=>{const rect=reveal.getBoundingClientRect();set((e.clientX-rect.left)/rect.width*100);};
 reveal.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;dragging=true;reveal.setPointerCapture(e.pointerId);input.focus({preventScroll:true});move(e);});reveal.addEventListener('pointermove',e=>{if(dragging)move(e);});['pointerup','pointercancel','lostpointercapture'].forEach(type=>reveal.addEventListener(type,()=>dragging=false));input.addEventListener('input',()=>set(Number(input.value)));
 const graphics=[...reveal.querySelectorAll('.stack-reveal-graphics>img')];let active=0;setInterval(()=>{if(document.hidden||document.body.classList.contains('motion-paused')||reveal.closest('.stack-offscreen')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;graphics[active].classList.remove('is-active');active=(active+1)%graphics.length;graphics[active].classList.add('is-active');},4500);
 const viewport=document.querySelector('.stack-store-scroll'),page=document.querySelector('.stack-store-page'),space=document.querySelector('.stack-store-space');
 const size=()=>{const scale=viewport.clientWidth/720;page.style.setProperty('--store-scale',String(scale));space.style.height=`${page.offsetHeight*scale}px`;};new ResizeObserver(size).observe(viewport);size();
})();
