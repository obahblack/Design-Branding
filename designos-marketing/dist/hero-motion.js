/* One continuous product walkthrough. All coordinates live in a scaled product stage. */
window.heroStudioMarkup=function(){
  const cursor=(name,color,cls='')=>`<div class="film-cursor ${cls}" style="--cursor:${color}"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M4 3.5 25 12.2 15.2 15.8 11.3 25Z"/></svg><span>${name}</span><i></i></div>`;
  const ui=[['ui-finance.png','Overview'],['ui-finance-transactions.png','Transactions'],['ui-finance-cards.png','Cards'],['ui-finance-accounts.png','Accounts'],['ui-finance-payments.png','Payments'],['ui-finance-insights.png','Insights']];
  const ads=[['campaign-commerce.png','Weekend drop'],['campaign-skincare.png','Daily reset'],['campaign-editorial.png','Creative edit'],['campaign-ai.png','Relay launch'],['campaign-golf.png','Scenic route'],['campaign-coffee.png','Daybreak'],['campaign-event.png','Form / Forward'],['campaign-travel.png','Casa Sol'],['campaign-fitness.png','Pace']];
  const node=(item,i,kind)=>`<div class="film-grid-card ${kind==='ui'&&i===0||kind==='campaign'&&i===4?'film-chosen':''}" data-${kind}-card="${i}" style="--col:${i%3};--row:${Math.floor(i/3)}"><div class="film-card-top"><b>${item[1]}</b><span>${kind==='ui'?'Image':'Campaign'}</span></div><img src="assets/${item[0]}" alt="" draggable="false"><div class="film-card-bottom"><span>✓ Choose</span><span>↓</span></div></div>`;
  const promptNode=(text,count)=>`<div class="film-root-node"><b>${icon('spark')} Initial prompt <span>${count}</span></b><p>${text}</p><i></i></div>`;
  const links=(kind)=>kind==='ui'?`<svg class="film-node-links" viewBox="0 0 660 540"><path d="M330 86V115H112V145M330 115V145M330 115H548V145M112 309V350M330 309V350M548 309V350"/></svg>`:kind==='campaign'?`<svg class="film-node-links" viewBox="0 0 680 830"><path d="M340 86V118H128V145M340 118V145M340 118H552V145M128 341V365M340 341V365M552 341V365M128 561V585M340 561V585M552 561V585"/></svg>`:`<svg class="film-node-links" viewBox="0 0 740 850"><path d="M370 86V115H135V145M370 115V145M370 115H605V145M135 441V480M370 441V480M605 441V480"/></svg>`;
  const pages=['Homepage','Collection','Product details'];
  const products=[['Trail 01','$128','0% 0%'],['Court Classic','$112','100% 0%'],['Everyday Suede','$118','0% 100%'],['Pace Runner','$145','100% 100%']];
  const photo=(index,cls='')=>`<div class="film-shop-photo ${cls}" role="img" aria-label="${products[index][0]} sneaker product photography" style="background-position:${products[index][2]}"></div>`;
  const product=index=>`<div class="film-shop-product">${photo(index)}<div class="film-shop-product-meta"><b>${products[index][0]}</b><span>${products[index][1]}</span></div><small>${['Cream / Forest','White / Navy','Sand / Gum','Charcoal / Slate'][index]}</small></div>`;
  const page=(d,i)=>`<div class="film-art-card" data-art-card="${i}" style="--col:${i};--row:0"><div class="film-card-top"><b>${d}</b><span>Live website</span></div><div class="film-site-viewport"><div class="film-site-page film-shop-page"><div class="film-site-layer film-site-nav" data-layer="0"><b>offday<span>®</span></b><span>New arrivals &nbsp; Sneakers &nbsp; Our story</span><i>Bag (0)</i></div>${i===0?`<div class="film-site-layer film-shop-hero" data-layer="1"><div><small>MADE FOR YOUR EVERYDAY.</small><h3>Go your<br>own way.</h3><p>Considered sneakers. Endless possibilities.</p><b>Shop new arrivals ↗</b></div>${photo(0,'film-shop-hero-photo')}</div><div class="film-site-layer film-shop-section" data-layer="2"><div class="film-shop-section-title"><h4>Your everyday rotation.</h4><span>Shop all ↗</span></div><div class="film-shop-products">${product(0)}${product(1)}</div></div>`:i===1?`<div class="film-site-layer film-shop-heading" data-layer="1"><small>THE EVERYDAY COLLECTION</small><h3>Find your next pair.</h3><p>Good design. Built to go places.</p><div>All sneakers (4) &nbsp; Lifestyle &nbsp; Running <span>Sort by: Featured ↓</span></div></div><div class="film-site-layer film-shop-section" data-layer="2"><div class="film-shop-products">${products.map((_,n)=>product(n)).join('')}</div></div>`:`<div class="film-site-layer film-shop-detail" data-layer="1"><div>${photo(0)}<div class="film-shop-thumbnails">${photo(0)}${photo(2)}${photo(3)}</div></div><div><small>HOME / SNEAKERS / TRAIL 01</small><h3>Trail 01</h3><p>A daily companion in soft suede and breathable mesh. Designed for the long way home.</p><strong>$128</strong><small>Cream / Forest</small><div class="film-shop-swatch"><i></i><i></i><i></i></div><span class="film-shop-size-label">Select your size <u>Size guide</u></span><div class="film-shop-sizes">${[7,8,9,10,11].map(n=>`<span>${n}</span>`).join('')}</div><b>Add to bag ↗</b><small>Free shipping over $100. Easy 30-day returns.</small></div></div><div class="film-site-layer film-shop-section" data-layer="2"><h4>Built for the everyday.</h4><p>Premium suede. Cushioned footbed. A durable rubber outsole.</p><div class="film-shop-benefits"><span>Thoughtful materials</span><span>All-day comfort</span><span>Made to last</span></div></div>`}<div class="film-site-layer film-shop-story" data-layer="3"><small>LESS NOISE. MORE YOU.</small><h4>Good shoes.<br>Great days ahead.</h4><p>Thoughtful details, from the first step to the last.</p><span>Meet offday ↗</span></div><div class="film-site-layer film-site-footer" data-layer="4"><b>offday®</b><span>New arrivals. Good stories. Stay in the loop. ↗</span></div></div></div><div class="film-card-bottom"><span>● Live preview</span><span>HTML</span></div></div>`;
  return `<div id="hero-demo" class="hero-film" data-mode="prompt" aria-label="Animated Diart product walkthrough"><div class="film-ambient" aria-hidden="true"><i></i><i></i><i></i></div><div class="film-intro"><div class="film-intro-brand"><img src="assets/logo.png" alt=""><span>What are you imagining?</span></div><div class="film-prompt-glow"><div class="film-prompt-box"><p>Generate six fintech screens.<br>One consistent design system.</p><div class="film-prompt-tools"><span>${icon('image')} Add a reference</span><span>UI images</span><b class="film-send">${icon('send')}</b></div></div></div>${cursor('Maya','#8d6ee4','film-intro-cursor')}<small>Start with the idea. Explore what it could be.</small></div><div class="film-stage" aria-hidden="true"><div class="film-camera"><div class="film-app"><aside class="film-rail"><img src="assets/logo.png" alt=""><span>${icon('grid')}</span><span>${icon('folder')}</span><span class="selected">${icon('spark')}</span><span>${icon('image')}</span><span>${icon('download')}</span><i></i><span>${icon('globe')}</span></aside><div class="film-chat"><div class="film-chat-header">Design Chat<span>◧</span></div><div class="film-chat-content"><div class="film-thread"></div></div><div class="film-composer"><p data-film-composer>Generate six fintech screens. One consistent design system.</p><div><span>${icon('image')} ${icon('spark')}</span><b class="film-composer-send">${icon('send')}</b></div></div></div><div class="film-canvas"><div class="film-canvas-bar"><span><i></i><span data-film-project>Finance workspace</span></span><span>${icon('layers')}<b>Save</b></span></div><div class="film-canvas-content"><div class="film-dot-grid"></div><div class="film-canvas-scene film-ui-scene"><div class="film-node-world film-ui-world">${promptNode('Generate six fintech screens. One consistent design system.','6 images')}${links('ui')}${ui.map((d,i)=>node(d,i,'ui')).join('')}</div></div><div class="film-canvas-scene film-campaign-scene"><div class="film-node-world film-campaign-world">${promptNode('Create nine campaign directions for the launch.','9 graphics')}${links('campaign')}${ads.map((d,i)=>node(d,i,'campaign')).join('')}</div></div><div class="film-canvas-scene film-artifact-scene"><div class="film-node-world film-artifact-world">${promptNode('Build a sneaker store. Home, collection, and product pages.','3 live pages')}${links('art')}${pages.map(page).join('')}</div></div><div class="film-canvas-tools"><span>${icon('cursor')} ${icon('grid')}</span><span>${icon('layers')} <b data-film-zoom>64%</b> ＋</span></div></div></div>${cursor('Maya','#8d6ee4','film-cursor-maya')}${cursor('Noah','#e8a548','film-cursor-noah')}${cursor('Ava','#56b9d4','film-cursor-ava')}</div></div></div></div><div class="film-controls"><div class="film-scenes" role="group" aria-label="Demo scenes">${[['Prompt',0],['Explore',5500],['Campaigns',19000],['Artifacts',33000],['Details',40100]].map(([n,t],i)=>`<button data-film-seek="${t}" aria-label="${n}" aria-pressed="${i===0}"><i>0${i+1}</i><span>${n}</span></button>`).join('')}</div><div class="film-playback"><button data-film-replay aria-label="Replay product demo">↻</button><button data-film-pause aria-label="Pause product demo" aria-pressed="false">Ⅱ</button></div></div>`;
};
addEventListener('DOMContentLoaded',()=>{
  const film=document.querySelector('.hero-film');if(!film)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'), pauseButton=document.querySelector('[data-film-pause]');
  const uiCards=[...film.querySelectorAll('[data-ui-card]')],adCards=[...film.querySelectorAll('[data-campaign-card]')],artCards=[...film.querySelectorAll('[data-art-card]')];
  const maya=film.querySelector('.film-cursor-maya'),noah=film.querySelector('.film-cursor-noah'),ava=film.querySelector('.film-cursor-ava');
  let time=0,last=performance.now(),paused=reduce.matches,visible=false,started=false,mode='',chatKey='',chapter=-1,keepExpanded=false,viewRatio=0,workStamp='';
  const duration=41700,clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>{n=clamp(n);return n*n*(3-2*n);};
  function travel(el,from,to,p,opacity=1){const e=ease(p);el.style.transform=`translate(${from[0]+(to[0]-from[0])*e}px,${from[1]+(to[1]-from[1])*e}px)`;el.style.opacity=String(opacity);}
  function size(){const w=film.parentElement.clientWidth;const h=w<600?Math.max(340,w/1.03):Math.max(500,Math.min(750,w/1.68));film.style.setProperty('--film-full-height',`${h}px`);film.style.setProperty('--film-scale',Math.min(w/(w<600?790:1100),h/(w<600?640:730)));}
  const history={
    ui:[['Generate six fintech screens. One consistent design system.','Six views, connected on your canvas.']],
    refine:[['Generate six fintech screens. One consistent design system.','Six views, connected on your canvas.'],['Keep the palette. Give the content a little more room.','Same system. A clearer hierarchy.']],
    campaign:[['Generate six fintech screens. One consistent design system.','Six views, connected on your canvas.'],['Create nine campaign directions for the launch.','Nine directions. Ready to look through.']],
    artifact:[['Create nine campaign directions for the launch.','Nine directions. Ready to look through.'],['Build a sneaker store. Home, collection, and product pages.','Building the pages, section by section.']],
    edit:[['Build a sneaker store. Home, collection, and product pages.','Building the pages, section by section.'],['Make the headline warmer. Keep the layout.','A little more human. The same clear direction.']]
  };
  const workflows={
    ui:{start:2300,at:[0,400,850,1450],steps:['Reading your brief','Setting the visual direction','Creating six related screens','Six screens ready'],tag:'6 UI images'},
    refine:{start:13200,at:[0,250,500,850],steps:['Keeping the shared style','Refining spacing and hierarchy','Updating the selected direction','Changes ready'],tag:'Shared design system'},
    campaign:{start:17100,at:[0,350,750,1350],steps:['Planning the campaign','Exploring distinct compositions','Creating nine finished graphics','Nine directions ready'],tag:'9 campaign graphics'},
    artifact:{start:29600,at:[0,1100,3000,6400],steps:['Structuring the storefront','Building home, collection, and product','Adding products and page details','Three live pages ready'],tag:'3 live pages'}
  };
  function chat(key,t){
    if(chatKey!==key){chatKey=key;workStamp='';film.querySelector('.film-thread').innerHTML=history[key].map(([q,a],i,all)=>`<div class="film-chat-exchange ${i===all.length-1?'film-new-message':''}"><div class="film-user-message">${q}</div><div class="film-assistant"><span>✦</span><div>${i===all.length-1?'<b class="film-ai-name">Diart</b><div class="film-workflow"></div>':`<p>${a}</p>`}</div></div></div>`).join('');}
    const flow=workflows[key],phase=flow.at.filter(at=>t>=flow.start+at).length,stamp=key+phase;
    if(workStamp===stamp)return;workStamp=stamp;
    film.querySelector('.film-workflow').innerHTML=flow.steps.slice(0,phase).map((text,i)=>`<div class="film-work-step ${i<phase-1||phase===4?'film-work-done':'film-work-active'} ${i===phase-1?'film-work-new':''}"><i>${i<phase-1||phase===4?'✓':'↗'}</i><span>${text}</span></div>`).join('')+(phase===4?`<div class="film-work-result film-work-new"><span>✓ ${flow.tag}</span><p>${history[key].at(-1)[1]}</p></div>`:'');
  }
  function paint(){
    const t=reduce.matches&&paused?6500:time;
    const nextMode=t<2200?'prompt':t<17000?'ui':t<29500?'campaign':t<41200?'artifact':'reset';
    if(mode!==nextMode){mode=nextMode;film.dataset.mode=mode;}
    if(t>=1800&&t<41200&&viewRatio>=.6)keepExpanded=true;
    film.classList.toggle('film-expanded',(t>=1800&&t<41200)||keepExpanded);
    film.classList.toggle('film-intro-send',t>950&&t<2200);
    const uiFocus=t>=6000&&t<9000,adFocus=t>=21300&&t<24500,artFocus=t>=38500&&t<41200;
    film.classList.toggle('film-ui-focus',uiFocus);film.classList.toggle('film-ad-focus',adFocus);film.classList.toggle('film-art-focus',artFocus);
    film.classList.toggle('film-focus-chat',(t>14500&&t<16800)||(t>27000&&t<29200));
    film.classList.toggle('film-focus-canvas',uiFocus||adFocus||artFocus);
    film.classList.toggle('film-dark',t>=29200&&t<41500);
    film.classList.toggle('film-compose-send',(t>15500&&t<17000)||(t>28000&&t<29500));
    film.classList.toggle('film-paused',paused||document.body.classList.contains('motion-paused'));
    film.style.setProperty('--film-progress',String(time/duration));
    uiCards.forEach((c,i)=>c.classList.toggle('film-card-ready',t>=2700+i*170));
    adCards.forEach((c,i)=>c.classList.toggle('film-card-ready',t>=17300+i*110));
    artCards.forEach((c,i)=>{c.classList.toggle('film-card-ready',t>=29600);[...c.querySelectorAll('[data-layer]')].forEach((layer,j)=>{const start=30000+([0,900,2400,3800,1300][j])+i*500;const progress=clamp((t-start)/1000);layer.classList.toggle('film-layer-ready',progress>0);layer.classList.toggle('film-layer-building',progress>0&&progress<1);layer.style.setProperty('--build',String(progress));});});
    const key=t<13200?'ui':t<17000?'refine':t<29500?'campaign':'artifact';chat(key,t);
    const compose=t>=27000&&t<29500?'Build a sneaker store. Home, collection, and product pages.':t>=14500&&t<17000?'Create nine campaign directions for the launch.':'Describe a change…';
    const composer=film.querySelector('[data-film-composer]');if(composer.textContent!==compose)composer.textContent=compose;
    film.querySelector('[data-film-project]').textContent=mode==='artifact'?'offday / Storefront':mode==='campaign'?'Launch campaign':'Finance workspace';
    film.querySelector('[data-film-zoom]').textContent=uiFocus?'100%':adFocus?'90%':artFocus?'68%':mode==='campaign'?'42%':mode==='artifact'?'44%':'64%';
    [maya,noah,ava].forEach(c=>c.classList.remove('film-cursor-click','film-cursor-working'));
    noah.style.opacity='0';ava.style.opacity='0';
    if(t<2200||t>41200){maya.style.opacity='0';}
    else if(t<6000){travel(maya,[245,540],[435,285],(t-4400)/650);if(t>5200)maya.classList.add('film-cursor-click');}
    else if(t<9000){travel(maya,[435,285],[750,225],(t-6000)/600);}
    else if(t<17000){travel(maya,[750,225],[275,570],(t-13500)/600);if(t>15500)maya.classList.add('film-cursor-click');}
    else if(t<21300){travel(maya,[275,570],[645,335],(t-18800)/650);if(t>19800)maya.classList.add('film-cursor-click');}
    else if(t<24500){travel(maya,[645,335],[770,210],(t-21300)/600);}
    else if(t<29500){travel(maya,[770,210],[275,570],(t-27000)/650);if(t>28100)maya.classList.add('film-cursor-click');}
    else {
      const phase=clamp((t-30000)/6500),step=Math.floor(phase*4),local=(phase*4)%1;
      const positions=[[440,150],[440,250],[440,405],[440,510],[440,510]];
      const middle=[[650,150],[650,310],[650,420],[650,500],[650,500]];
      const right=[[840,150],[840,280],[840,405],[840,510],[840,510]];
      travel(maya,positions[step],positions[Math.min(step+1,4)],local);
      travel(noah,middle[step],middle[Math.min(step+1,4)],local,clamp((t-29900)/350));
      travel(ava,right[step],right[Math.min(step+1,4)],local,clamp((t-30400)/350));
      [maya,noah,ava].forEach(c=>c.classList.toggle('film-cursor-working',t<37500));
    }
    const n=mode==='prompt'||mode==='reset'?0:mode==='ui'?1:mode==='campaign'?2:artFocus?4:3;
    if(chapter!==n){chapter=n;document.querySelectorAll('[data-film-seek]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));}
  }
  function pauseState(){pauseButton.textContent=paused?'▶':'Ⅱ';pauseButton.setAttribute('aria-label',paused?'Play product demo':'Pause product demo');pauseButton.setAttribute('aria-pressed',String(paused));paint();}
  pauseButton.onclick=()=>{started=true;paused=!paused;pauseState();};document.querySelector('[data-film-replay]').onclick=()=>{time=0;started=true;paused=false;chatKey='';pauseState();};
  document.querySelectorAll('[data-film-seek]').forEach(b=>b.onclick=()=>{started=true;time=Number(b.dataset.filmSeek);paint();});
  document.querySelector('[data-watch-film]')?.addEventListener('click',()=>{time=0;started=true;paused=false;pauseState();film.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'center'});});
  const start=()=>{if(!reduce.matches)started=true;};film.addEventListener('pointerenter',start);film.addEventListener('pointerdown',start,{passive:true});film.addEventListener('focusin',start);
  new IntersectionObserver(entries=>{
    const entry=entries[0];visible=entry.isIntersecting;viewRatio=entry.intersectionRatio;
    if(viewRatio<.6)keepExpanded=false;
    if(!visible){
      // Leaving the demo returns it to the same compact state as a fresh visit.
      time=0;started=false;keepExpanded=false;chatKey='';workStamp='';
      paint();
    }else if(viewRatio>=.12)start();
  },{threshold:[0,.12,.6,1]}).observe(film);addEventListener('resize',size);reduce.addEventListener('change',()=>{paused=reduce.matches;pauseState();});
  size();pauseState();function tick(now){const dt=Math.min(now-last,80);last=now;if(started&&!paused&&!document.hidden&&!document.body.classList.contains('motion-paused')&&visible){time=(time+dt*(time>=29500?1.9:2.6))%duration;paint();}requestAnimationFrame(tick);}requestAnimationFrame(tick);
});
