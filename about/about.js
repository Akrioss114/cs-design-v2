(() => {
  const root = document.documentElement;
  function updateNames() {
    const ru = root.lang === 'ru';
    document.title = (ru ? 'О студии' : 'About') + ' — CS. Creative Studio';
    for (const portrait of document.querySelectorAll('.inset')) {
      const name = document.querySelector(portrait.hash + ' h3').textContent;
      portrait.querySelector('img').alt = '';
      portrait.setAttribute('aria-label',name);
      document.querySelector(portrait.hash + ' img').alt = name;
    }
  }
  updateNames();
  document.querySelector('#lang').addEventListener('click',updateNames);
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
        .from('.inset',{clipPath:'inset(50% 0% 50%)',duration:.83,stagger:.11,clearProps:'clipPath'},.14)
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
