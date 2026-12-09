/* Upright depth corridor, adapted from the supplied Endless reference.
   Native animation keeps the existing buildless site; no React migration needed. */
window.creativeCorridorMarkup = function () {
  const graphics = [
    ['ui-finance.png', 'Fintech dashboard UI image', 1.5],
    ['campaign-golf.png', 'FAIRWAY electric golf cart campaign', 1],
    ['ui-learning.png', 'Education dashboard UI image', 1.5],
    ['campaign-skincare.png', 'forma skincare campaign', 1],
    ['ui-projects.png', 'Dark project management UI image', 1.5],
    ['campaign-commerce.png', 'OFFDAY ecommerce campaign', 1],
    ['ui-mobile.png', 'Mobile ecommerce UI image', 2/3],
    ['campaign-ai.png', 'Relay workflow launch campaign', 1],
    ['ui-website-saas.png', 'SaaS website hero and feature section', 1.5],
    ['campaign-editorial.png', 'FIELD NOTES editorial campaign', 1]
  ];
  const cards = graphics.map((graphic,i) => `<div class="corridor-plane" data-plane="${i}" style="aspect-ratio:${graphic[2]}" aria-hidden="true"><img src="assets/${graphic[0]}" alt="${graphic[1]}" decoding="async"></div>`).join('');
  return `<section id="workflow" class="creative-corridor" aria-labelledby="corridor-heading"><div class="corridor-viewport"><div class="corridor-grid" aria-hidden="true"></div><div class="corridor-scene"><div class="corridor-world">${cards}</div></div><div class="corridor-vignette" aria-hidden="true"></div><div class="corridor-heading"><span class="eyebrow">A brief is only the beginning.</span><h2 id="corridor-heading">One conversation.<br>A world of things to create.</h2></div><div class="corridor-console"><div class="corridor-console-head"><span>${icon('spark')} Make something with Diart</span><span class="corridor-live"><i></i> Creative preview</span></div><form class="corridor-form"><label class="sr-only" for="corridor-prompt">Describe your design</label><textarea id="corridor-prompt" rows="2" maxlength="240">Design a fintech dashboard with cash flow, accounts, and recent transactions.</textarea><div class="corridor-console-bottom"><span data-corridor-status aria-live="polite">From a few words to a finished direction.</span><button class="corridor-send" aria-label="Preview this design">${icon('send')}</button></div></form><div class="corridor-output" aria-label="Example design result"><img src="assets/ui-finance.png" alt="Meridian fintech dashboard UI image"><div><span>UI DESIGN IMAGE</span><strong>A clear direction for your next build.</strong><small>A product screen, visualized.<br>Ready to give your AI builder.</small></div></div></div><div class="corridor-footer"><span>Dashboards &nbsp; / &nbsp; Mobile UI &nbsp; / &nbsp; Websites &nbsp; / &nbsp; Campaigns</span><div class="corridor-progress"><i></i></div></div><div class="corridor-bloom" aria-hidden="true"></div><div class="corridor-portal" aria-hidden="true"></div></div></section>`;
};

addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('.creative-corridor');
  if (!root) return;
  const nextSection = root.nextElementSibling;
  const planes = [...root.querySelectorAll('.corridor-plane')];
  const prompt = root.querySelector('textarea');
  const consoleEl = root.querySelector('.corridor-console');
  const output = root.querySelector('.corridor-output');
  const status = root.querySelector('[data-corridor-status]');
  const examples = [
    {text:'Design a fintech dashboard with cash flow, accounts, and recent transactions.', image:'ui-finance.png', title:'A clear direction for your next build.', type:'FINTECH UI IMAGE'},
    {text:'Create a learning dashboard with courses, progress, and upcoming sessions.', image:'ui-learning.png', title:'A new learning experience, visualized.', type:'EDUCATION UI IMAGE'},
    {text:'Design a furniture shopping app. Calm, considered, and easy to explore.', image:'ui-mobile.png', title:'A mobile product direction to build from.', type:'MOBILE UI IMAGE'},
    {text:'Design a SaaS website. Show the hero, product UI, and next feature section.', image:'ui-website-saas.png', title:'See how the page comes together.', type:'WEBSITE UI IMAGE'},
    {text:'Design a bold weekend-drop graphic for a sneaker brand.', image:'campaign-commerce.png', title:'And the campaign to go with it.', type:'ECOMMERCE CAMPAIGN'}
  ];
  let visible = false, progress = 0, autoTime = 0, last = performance.now(), example = 0, phase = 'hold', phaseTime = 0, editing = false;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (n,min=0,max=1) => Math.min(max,Math.max(min,n));
  const portal=root.querySelector('.corridor-portal');
  let transition='idle',phaseStarted=0,pricingMarker=null,fromProgress=0,lastScroll=scrollY,navigationUntil=0;
  const busy=()=>['advancing','opening','closing','retreating'].includes(transition);
  function scene(p){
    progress=p;root.style.setProperty('--journey',p);
    root.style.setProperty('--console-opacity',String(1-clamp((p-.43)/.2)));
    root.style.setProperty('--console-scale',String(1+clamp(p/.63)*.16));
    root.style.setProperty('--scene-opacity','1');
    root.style.setProperty('--bloom',String(clamp((p-.43)/.35)*.5));
    root.style.setProperty('--heading-opacity',String(1-clamp(p/.28)));
    root.style.setProperty('--footer-opacity',String(1-clamp((p-.3)/.25)));
    consoleEl.inert=p>.6;
  }
  function stagePricing(){
    pricingMarker=document.createComment('pricing position');nextSection.before(pricingMarker);
    portal.append(nextSection);portal.setAttribute('aria-hidden','false');portal.inert=true;
    nextSection.style.opacity='1';nextSection.style.pointerEvents='none';nextSection.inert=true;
    nextSection.querySelectorAll('.reveal').forEach(el=>el.classList.add('in-view'));
  }
  function restorePricing(){
    if(pricingMarker){pricingMarker.replaceWith(nextSection);pricingMarker=null;}
    nextSection.inert=false;nextSection.style.pointerEvents='';portal.setAttribute('aria-hidden','true');portal.inert=true;
  }
  function finishForward(){
    transition='complete';restorePricing();root.classList.remove('portal-opening');root.classList.add('portal-complete');
    window.scrollTo({top:nextSection.getBoundingClientRect().top+scrollY,behavior:'instant'});lastScroll=scrollY;
    root.style.setProperty('--portal','0%');measure();
  }
  function finishReverse(){
    restorePricing();transition='idle';root.classList.remove('portal-opening','portal-complete');
    root.style.setProperty('--portal','0%');scene(.38);
    const target=root.getBoundingClientRect().top+scrollY+.38*Math.max(1,root.offsetHeight-innerHeight);
    window.scrollTo({top:target,behavior:'instant'});lastScroll=scrollY;measure();
  }
  // A single reversible playhead keeps every interruption on the current frame.
  let playhead=0,playDirection=1,playClock=0;
  const easePortal=n=>n*n*(3-2*n);
  // Radius only needs to reach the farthest viewport corner.
  const portalRadius=76;
  function inverseEase(value){
    let lo=0,hi=1;
    for(let i=0;i<24;i++){const mid=(lo+hi)/2;if(easePortal(mid)<value)lo=mid;else hi=mid;}
    return (lo+hi)/2;
  }
  function startPortal(){
    if(!nextSection||transition!=='idle'||reduced.matches)return;
    playhead=inverseEase(clamp((progress-.38)/.4));playDirection=1;playClock=performance.now();
    transition='advancing';visible=true;
    root.classList.add('portal-opening');root.classList.remove('portal-complete');root.style.setProperty('--portal','0%');
    if(document.body.classList.contains('motion-paused')){stagePricing();finishForward();}
  }
  function reversePortal(){
    if(transition!=='complete'||reduced.matches||document.body.classList.contains('motion-paused'))return;
    stagePricing();playhead=2;playDirection=-1;playClock=performance.now();transition='closing';visible=true;scene(.78);
    root.classList.add('portal-opening');root.classList.remove('portal-complete');root.style.setProperty('--portal',`${portalRadius}%`);
  }
  function animateTransition(now){
    const phaseDuration=playDirection<0?500:playhead>=1?1100:1500;
    playhead=clamp(playhead+playDirection*Math.min(now-playClock,50)/phaseDuration,0,2);playClock=now;
    if(playhead<=1){
      transition=playDirection>0?'advancing':'retreating';
      scene(.38+.4*easePortal(playhead));root.style.setProperty('--portal','0%');
    }else{
      if(!pricingMarker)stagePricing();
      transition=playDirection>0?'opening':'closing';
      const opening=easePortal(playhead-1);scene(.78);
      root.style.setProperty('--portal',`${opening*portalRadius}%`);
      root.style.setProperty('--bloom',String((1-opening)*.5));
      root.style.setProperty('--console-opacity','0');
    }
    if(playhead>=2&&playDirection>0)finishForward();
    else if(playhead<=0&&playDirection<0)finishReverse();
  }
  function steerPortal(direction){
    if(reduced.matches||document.body.classList.contains('motion-paused'))return false;
    if(busy()){
      if(playDirection!==direction){playDirection=direction;playClock=performance.now();}
      transition=playhead>1?(direction>0?'opening':'closing'):(direction>0?'advancing':'retreating');
      return true;
    }
    if(direction<0&&transition==='complete'&&atPricingStart()){reversePortal();return true;}
    return false;
  }
  root.querySelector('.corridor-footer>a')?.addEventListener('click',e=>{if(!reduced.matches){e.preventDefault();startPortal();}});
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"]');if(!link||root.contains(link))return;
    const target=document.getElementById(link.getAttribute('href').slice(1));if(!target)return;
    navigationUntil=performance.now()+1200;
    if(busy())restorePricing();
    root.classList.remove('portal-opening');root.style.setProperty('--portal','0%');
    transition=(root.compareDocumentPosition(target)&Node.DOCUMENT_POSITION_FOLLOWING)?'complete':'idle';
    root.classList.toggle('portal-complete',transition==='complete');
  },true);
  function atPricingStart(){const top=nextSection.getBoundingClientRect().top;return top>=-2&&top<innerHeight*.45;}
  addEventListener('wheel',e=>{
    if(Math.abs(e.deltaY)>1&&steerPortal(e.deltaY>0?1:-1))e.preventDefault();
  },{passive:false});
  addEventListener('keydown',e=>{
    if(e.target.closest('input,textarea,select,[contenteditable="true"]'))return;
    const direction=['ArrowUp','PageUp'].includes(e.key)?-1:['ArrowDown','PageDown',' '].includes(e.key)?1:0;
    if(direction&&steerPortal(direction))e.preventDefault();
  });
  let touchY=null;
  addEventListener('touchstart',e=>{touchY=e.touches.length===1?e.touches[0].clientY:null;},{passive:true});
  addEventListener('touchmove',e=>{
    if(touchY===null||e.touches.length!==1)return;
    const y=e.touches[0].clientY,delta=touchY-y;touchY=y;
    if(Math.abs(delta)>2&&steerPortal(delta>0?1:-1))e.preventDefault();
  },{passive:false});
  addEventListener('touchend',()=>touchY=null,{passive:true});
  function measure(){
    const scrollingUp=scrollY<lastScroll-1;lastScroll=scrollY;
    if(busy()||performance.now()<navigationUntil)return;
    if(transition==='complete'&&scrollingUp&&atPricingStart()){reversePortal();if(busy())return;}
    const rect=root.getBoundingClientRect();visible=rect.top<innerHeight&&rect.bottom>0;
    let p=reduced.matches?0:clamp(-rect.top/Math.max(1,root.offsetHeight-innerHeight));
    if(transition==='complete'&&p<.4){transition='idle';root.classList.remove('portal-complete');}
    if(transition==='complete'&&visible)p=Math.min(p,.6);
    scene(p);root.style.setProperty('--portal','0%');
    if(visible&&progress>=.56&&transition==='idle'&&!reduced.matches)startPortal();
  }
  function result(item) {
    output.innerHTML = `${item.site ? `<div class="corridor-site-result">${miniSite('beauty')}</div>` : `<img src="assets/${item.image}" alt="Finished ${item.type.toLowerCase()}">`}<div><span>${item.type}</span><strong>${item.title}</strong><small>${item.site?'A live page direction, beside the conversation.':'A finished visual direction, ready to refine and share.'}</small></div>`;
    consoleEl.classList.add('has-result');
    status.textContent = 'A direction to keep creating with.';
  }
  root.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    editing = false;
    phase = 'render'; phaseTime = 0;
    consoleEl.classList.add('is-generating');
    status.textContent = 'Preparing an example direction…';
  });
  prompt.addEventListener('focus',()=>editing=true);
  prompt.addEventListener('blur',()=>editing=false);
  let scrollFrame = false;
  addEventListener('scroll',()=>{if(!scrollFrame){scrollFrame=true;requestAnimationFrame(()=>{measure();scrollFrame=false;});}},{passive:true});
  addEventListener('resize',measure);
  reduced.addEventListener('change',measure);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;},{rootMargin:'100px'}).observe(root);
  measure();
  function tick(now) {
    const dt = Math.min(now-last,50); last = now;
    const paused = document.body.classList.contains('motion-paused') || document.hidden || reduced.matches;
    if(busy())animateTransition(now);
    if (visible || busy()) {
      // Keep the image loop alive throughout both directions of the portal reveal.
      if(!paused) autoTime += dt;
      const width = innerWidth, height = innerHeight;
      planes.forEach((plane,i)=>{
        // Offset both lanes in depth; scroll moves the camera further down the corridor.
        const t = ((i/planes.length + autoTime/22000 + progress*1.65)%1+1)%1;
        const z = -2400 + t*3040;
        const left = i%2===0;
        const x = (left?-1:1)*width*(width<600?.59:.43);
        const y = Math.sin(i*2.4)*height*.23;
        plane.style.width = `${Math.min(width*(width<600?.53:.29),440)}px`;
        plane.style.transform = `translate3d(calc(-50% + ${x}px),calc(-50% + ${y}px),${z}px)`;
        plane.style.opacity = String(Math.min(clamp(t/.09),clamp((1-t)/.12))*.95);
        plane.style.zIndex = String(Math.round(t*1000));
      });
      if(!paused && !editing && progress<.65 && !busy()){
        phaseTime += dt;
        if(phase==='hold' && phaseTime>3500){phase='type';phaseTime=0;example=(example+1)%examples.length;consoleEl.classList.remove('has-result');}
        else if(phase==='type'){
          const text=examples[example].text;
          prompt.value=text.slice(0,Math.floor(phaseTime/34));
          status.textContent='Writing the brief…';
          if(prompt.value===text){phase='send';phaseTime=0;consoleEl.classList.add('is-sending');}
        }else if(phase==='send' && phaseTime>850){phase='render';phaseTime=0;consoleEl.classList.remove('is-sending');consoleEl.classList.add('is-generating');status.textContent='Building the creative direction…';}
        else if(phase==='render' && phaseTime>1300){result(examples[example]);consoleEl.classList.remove('is-generating');phase='hold';phaseTime=0;}
      }
    }
    requestAnimationFrame(tick);
  }
  if(reduced.matches) result(examples[0]);
  requestAnimationFrame(tick);
});
