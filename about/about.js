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
  // The drawing is 540 viewport units tall. Sample the same curve for the
  // path and the cursor, so the tip stays on the line at every screen ratio.
  function processJourney() {
    const section = document.querySelector('#process');
    const stage = section.querySelector('.journey');
    const sheet = section.querySelector('.sheet');
    const face = section.querySelector('.pointer-face');
    const shadow = section.querySelector('.pointer-shade');
    const trace = section.querySelector('.trace');
    const board = section.querySelector('.artboard');
    const marks = [...section.querySelectorAll('.waypoint')];
    const rows = [...section.querySelectorAll('li')];
    const stops = [60,148,236,324];
    const clamp = v => Math.max(0,Math.min(1,v));
    function ease(t) { t=clamp(t); return t*t*(3-2*t); }
    function xAt(y) {
      return 62 - 26*ease((y-63)/82) + 26*ease((y-151)/82)
        - 26*ease((y-239)/82) + 20*ease((y-327)/72);
    }
    const lineEnd=416;
    const path = Array.from({length:lineEnd+1},(_,y) => xAt(y).toFixed(3)+' '+y).join(' L');
    section.querySelectorAll('.guide path').forEach(line=>line.setAttribute('d','M'+path));
    marks.forEach((mark,i) => {
      mark.style.left=xAt(stops[i])+'%';
      mark.style.top=stops[i]/5.4+'%';
    });
    section.classList.add('tracking');
    let ratio, width, height, current=-1;
    function measure() {
      height=stage.clientHeight;
      width=sheet.clientWidth;
      ratio=width/height;
    }
    function draw(p) {
      const y=55+400*(.78*p+.22*p**4);
      const lift=ease((y-389)/66);
      const x=xAt(y);
      const tilt=-Math.atan((xAt(y+1)-xAt(y-1))*.5*ratio)*180/Math.PI;
      const ty=45-y;
      sheet.style.transform='translate3d(0,'+ty/5.4+'%,0)';
      trace.style.clipPath='inset(0 0 '+(100-Math.min(y,lineEnd)*100/lineEnd)+'% 0)';
      const place='translate3d('+((x-52)*width/100)+'px,0,0) translate(-6%,-4%) ';
      const angle='rotate('+(tilt*.78+5*lift)+'deg) ';
      face.style.transform=place+angle+'scale('+(1+lift*.36)+')';
      const offset=height*(.02+.115*lift);
      shadow.style.transform=place+'translate('+(-offset*.8)+'px,'+offset+'px) '+angle+'scale('+(1-.22*lift)+')';
      shadow.style.opacity=.76-.57*lift;
      shadow.style.filter='brightness(0) blur('+(5+13*lift)+'px)';
      board.style.opacity=ease((y-411)/40);
      const active=Math.max(0,stops.filter(stop=>y>=stop-7).length-1);
      if (active===current) return;
      current=active;
      rows.forEach((row,i)=>{
        row.classList.toggle('passed',i<active);
        if(i===active) row.setAttribute('aria-current','step');
        else row.removeAttribute('aria-current');
        marks[i].classList.toggle('passed',i<=active);
      });
    }
    measure();
    const state = { progress:0 };
    draw(0);
    gsap.to(state,{progress:1,ease:'none',onUpdate:()=>draw(state.progress),
      scrollTrigger:{trigger:section,start:'top top',end:'bottom bottom',scrub:.2,
        onRefresh:()=>{measure();draw(state.progress);}}});
    return () => {
      section.classList.remove('tracking');
      rows.forEach(row=>{row.removeAttribute('aria-current'); row.classList.remove('passed');});
      marks.forEach(mark=>mark.classList.remove('passed'));
      for(const el of [sheet,face,shadow,board,trace]) el.removeAttribute('style');
    };
  }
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
    const resetProcess = processJourney();
    ScrollTrigger.refresh();
    return () => { resetProcess(); root.classList.remove('moving'); };
  });
})();
