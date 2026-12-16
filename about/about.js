(() => {
  const root = document.documentElement;
  function updateNames() {
    const ru = root.lang === 'ru';
    document.title = (ru ? 'О студии' : 'About') + ' — CS. Creative Studio';
    for (const article of document.querySelectorAll('.people article')) {
      article.querySelector('img').alt = article.querySelector('h3').textContent;
    }
  }
  updateNames();
  document.querySelector('#lang').addEventListener('click',updateNames);
  const tabs = [...document.querySelectorAll('.process-tabs button')];
  const phases = [...document.querySelectorAll('.phase')];
  const stage = document.querySelector('.process-stage');
  let current = 0;
  function showPhase(index, focus = false) {
    const selected = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === selected);
      tab.tabIndex = i === selected ? 0 : -1;
      phases[i].hidden = i !== selected;
    });
    if (focus) tabs[selected].focus({preventScroll:true});
    if (current !== selected && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const panel = phases[selected];
      panel.querySelector('.phase-image').animate(
        [{opacity:.35, transform:'translateY(10px)'},{opacity:1, transform:'none'}],
        {duration:460, easing:'cubic-bezier(.2,.7,.2,1)'});
      panel.querySelector('.phase-copy').animate(
        [{opacity:0, transform:'translateY(12px)'},{opacity:1, transform:'none'}],
        {duration:370, easing:'ease-out'});
    }
    current = selected;
  }
  tabs.forEach((tab,i) => {
    tab.addEventListener('click', () => showPhase(i));
    tab.addEventListener('keydown', e => {
      const index = {ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
      if (index === undefined) return;
      e.preventDefault();
      showPhase(index,true);
    });
  });
  stage.querySelectorAll('button').forEach((button,i) => {
    button.addEventListener('click', () => showPhase(current + (i ? 1 : -1)));
  });
  let origin;
  stage.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.target.closest('button')) return;
    stage.setPointerCapture(e.pointerId);
    origin = [e.clientX,e.clientY];
  });
  stage.addEventListener('pointercancel', () => {origin = null;});
  stage.addEventListener('pointerup', e => {
    if (!origin) return;
    const dx = e.clientX - origin[0], dy = e.clientY - origin[1];
    origin = null;
    if (Math.abs(dx) > Math.max(40,Math.abs(dy)*1.4)) showPhase(current + (dx < 0 ? 1 : -1));
  });

  const strip = document.querySelector('.projects-row');
  const [prev, next] = document.querySelectorAll('.rail-nav button');
  function updateArrows() {
    prev.disabled = strip.scrollLeft <= 1;
    next.disabled = strip.scrollLeft >= strip.scrollWidth - strip.clientWidth - 1;
  }
  function slide(direction) {
    const step = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
    strip.scrollBy({left:step*direction, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  prev.addEventListener('click',()=>slide(-1));
  next.addEventListener('click',()=>slide(1));
  strip.addEventListener('scroll',updateArrows,{passive:true});
  new ResizeObserver(updateArrows).observe(strip);
  strip.addEventListener('dragstart',e=>e.preventDefault());
  let drag;
  strip.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse' && e.button===0) drag={start:e.clientX,offset:strip.scrollLeft};
  });
  strip.addEventListener('pointermove',e=>{
    if(!drag || !e.buttons) return;
    const delta=drag.start-e.clientX;
    if(!strip.hasPointerCapture(e.pointerId) && Math.abs(delta)>5){
      strip.setPointerCapture(e.pointerId);
      strip.classList.add('dragging');
    }
    if(strip.hasPointerCapture(e.pointerId)) strip.scrollLeft=drag.offset+delta;
  });
  function endDrag(){drag=null;strip.classList.remove('dragging');}
  window.addEventListener('pointerup',endDrag);
  window.addEventListener('pointercancel',endDrag);
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    root.classList.add('moving');
    if (!location.hash && !root.hasAttribute('data-menu-entry') && !scrollY) {
      gsap.timeline({defaults:{ease:'power3.out'}})
        .from('.type-row > span',{yPercent:24,opacity:0,duration:.88,stagger:.07,clearProps:'transform,opacity'})
        .from('.read-on',{opacity:0,duration:.5,clearProps:'opacity'},.58);
    }
    gsap.fromTo('.iris',{clipPath:'inset(49.99% 49.99% round 1vw)'},{
      clipPath:'inset(0% 0% round 0vw)',ease:'power2.inOut',
      scrollTrigger:{trigger:'.opening',start:'top top',end:'bottom bottom',scrub:true}
    });
    const reel = gsap.timeline({defaults:{ease:'none'},scrollTrigger:{
      trigger:'.field',start:'top 88%',end:'bottom 12%',scrub:.35
    }});
    reel.to('.film img:nth-child(2)',{clipPath:'inset(0% 0 0)',duration:.24},.18)
        .to('.film img:last-child',{clipPath:'inset(0% 0 0)',duration:.24},.56)
        .fromTo('.field h2',{yPercent:55},{yPercent:-55,duration:1},0)
        .fromTo('.film-year',{yPercent:160},{yPercent:-160,duration:1},0);
    for(const img of document.querySelectorAll('.portrait img')) {
      gsap.to(img,{yPercent:-7,ease:'none',scrollTrigger:{trigger:img.parentNode,start:'top bottom',end:'bottom top',scrub:true}});
    }
    ScrollTrigger.refresh();
    return () => root.classList.remove('moving');
  });
})();
