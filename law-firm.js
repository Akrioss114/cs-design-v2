(() => {
  const heading = document.querySelector('.law-title');
  const buttons = [...document.querySelectorAll('.law-controls button')];
  const slides = document.querySelector('.law-slides');
  const screens = [...slides.children];
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let current = 0;
  let start;
  let reveal;

  function measure() {
    document.title = heading.querySelector('h1').textContent + ' — CS.';
    heading.parentElement.style.setProperty('--title-height', heading.offsetHeight + 'px');
  }
  measure();
  document.fonts.ready.then(measure);
  new ResizeObserver(measure).observe(heading);
  document.querySelector('#lang').addEventListener('click', measure);


  let request = 0;
  async function show(index) {
    const next = (index + screens.length) % screens.length;
    const id = ++request;
    if (next === current) return;
    const image = screens[next];
    image.loading = "eager";
    try { await image.decode(); } catch { if (!image.naturalWidth) return; }
    if (id !== request) return;
    if (reveal) {
      reveal.onfinish = null;
      reveal.cancel();
      screens.forEach((screen, i) => {
        screen.hidden = i !== current;
        screen.style.zIndex = '';
      });
    }
    const previous = screens[current];
    const active = screens[next];
    active.hidden = false;
    buttons[current].setAttribute('aria-pressed', 'false');
    buttons[next].setAttribute('aria-pressed', 'true');
    if (motion.matches) {
      const mask = index > current ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
      active.style.zIndex = 1;
      reveal = active.animate([{clipPath: mask}, {clipPath: 'inset(0 0 0 0)'}],
        {duration: 580, easing: 'cubic-bezier(.65,0,.2,1)'});
      reveal.onfinish = () => {
        previous.hidden = true;
        active.style.zIndex = '';
        reveal = null;
      };
    } else previous.hidden = true;
    current = next;
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => show(i)));
  slides.addEventListener('pointerdown', event => {
    if (event.button || !event.isPrimary) return;
    slides.setPointerCapture(event.pointerId);
    start = event.clientX;
  });
  slides.addEventListener('pointerup', event => {
    if (start == null || !event.isPrimary) return;
    const delta = start - event.clientX;
    if (Math.abs(delta) > 35) show(current + Math.sign(delta));
    start = null;
  });
  slides.addEventListener('pointercancel', () => { start = null; });

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const scroll = trigger => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: .6 });
    gsap.fromTo('.law-cover img', {scale: 1.02}, {
      scale: 1.14, ease: 'none', scrollTrigger: { ...scroll('.law-cover'), start: 'top 50%' }
    });
    for (const block of document.querySelectorAll('.law-lead, .law-heading, .law-split, .law-pair')) {
      gsap.from(block.children, {
        y: 42, opacity: 0, duration: .95, ease: 'power3.out', stagger: .1,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: block, start: 'top 92%', once: true }
      });
    }
    gsap.fromTo('.law-detail img', {scale: 1.2}, {scale: 1, ease: 'none', scrollTrigger: scroll('.law-detail')});
    gsap.from('.law-phones img', {
      yPercent: i => i === 1 ? 6 : 21, ease: 'none',
      scrollTrigger: { ...scroll('.law-phones'), end: 'center 58%' }
    });
  });
})();
