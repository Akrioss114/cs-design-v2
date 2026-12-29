const hero = document.querySelector('.hero');
const language = document.querySelector('#lang');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let lang = 'en';
try { lang = localStorage.getItem('cs-lang') === 'ru' ? 'ru' : 'en'; } catch {}
const translated = [...document.querySelectorAll('[data-ru]')];
for (const element of translated) element.dataset.en ??= element.textContent;

function setLanguage() {
  document.documentElement.lang = lang;
  translated.forEach(el => { el.textContent = el.dataset[lang]; });
  language.textContent = lang === 'ru' ? 'EN' : 'RU';
  language.setAttribute('aria-label', lang === 'ru' ? 'Switch to English' : 'Переключить на русский');
}
setLanguage();
language.addEventListener('click', () => {
  lang = lang === 'en' ? 'ru' : 'en';
  try { localStorage.setItem('cs-lang', lang); } catch {}
  setLanguage();
  window.ScrollTrigger?.refresh();
});
const menu = document.querySelector('.site-menu');
const menuButton = document.querySelector('[data-menu-open]');
if (menu && menuButton && typeof menu.showModal === 'function') {
  const closeButton = menu.querySelector('[data-menu-close]');
  const header = menuButton.closest('.site-header');
  const menuContact = menu.querySelector('.menu-contact');
  const feature = menu.querySelector('.menu-feature');
  const caption = feature.querySelector('.menu-caption');
  const root = new URL('.', menu.querySelector('.logo').href);
  const covers = {
    'index.html': ['media/hero-mobile.webp'],
    'work/': ['media/work-cover.webp', 'media/cases/display-cniime-960.webp'],
    'what-we-do/': ['media/design-cover.webp', 'media/cases/display-analytics-960.webp'],
    'about/': ['about/andrey.jpg', 'about/danil.jpg'],
    'contact/': ['media/contact-envelope.svg'],
    'case-football-analytics.html': ['media/pitch.webp'],
    'case-sporttech-startup.html': ['media/sporttech-mobile.webp'],
    'case-cniime.html': ['media/cniime-mobile.webp'],
    'case-loyalty-guide.html': ['media/loyalty-mobile.webp'],
    'case-law-firm.html': ['media/law-firm/monitor-mobile.webp']
  };
  const layers = new Map();
  const current = menu.querySelector('a[aria-current="page"]') || menu.querySelector('.menu-nav a');
  const destination = link => link.hash === '#contact' ? 'contact/' : link.pathname.slice(root.pathname.length);
  let selected;

  function loadPreview(key) {
    if (layers.has(key) || !covers[key]) return;
    const layer = document.createElement('span');
    layer.className = 'menu-art';
    layer.setAttribute('aria-hidden', 'true');
    const images = covers[key].map(path => {
      const img = new Image();
      img.alt = '';
      img.src = new URL(path, root).href;
      return img;
    });
    const device = key === 'work/' || key === 'what-we-do/';
    if (device) {
      // Use the same perspective and screen artwork as the destination.
      layer.classList.add(key === 'work/' ? 'work' : 'design');
      const frame = document.createElement('span');
      const screen = document.createElement('span');
      frame.className = 'device';
      screen.className = 'display';
      screen.append(images[1]);
      frame.append(images[0], screen);
      layer.append(frame);
    } else {
      if (key === 'about/') layer.classList.add('founders');
      layer.append(...images);
    }
    feature.insertBefore(layer, caption);
    if (device) mountDevice(layer, true);
    layers.set(key, layer);
    Promise.all(images.map(img => img.decode())).then(() => {
      layer.classList.add('ready');
      if (selected === key) revealPreview(layer);
    }).catch(() => {
      if (selected === key) feature.querySelector('.active')?.classList.remove('active');
      layer.remove();
      layers.delete(key);
    });
  }

  function revealPreview(layer) {
    if (layer.classList.contains('active')) return;
    feature.querySelector('.active')?.classList.remove('active');
    layer.classList.add('active');
  }

  function showPreview(link) {
    const key = destination(link);
    if (!covers[key]) return;
    selected = key;
    loadPreview(key);
    const layer = layers.get(key);
    if (layer.classList.contains('ready')) revealPreview(layer);
    feature.setAttribute('href', link.getAttribute('href'));
    caption.textContent = link.textContent.trim();
  }

  for (const link of menu.querySelectorAll('.menu-nav a, .menu-cases a, .menu-contact, .menu-bar .logo')) {
    const target = link.matches('.logo') ? menu.querySelector('.menu-nav a') : link;
    link.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') showPreview(target);
    });
    link.addEventListener('focus', () => showPreview(target));
    link.addEventListener('click', () => showPreview(target));
  }

  let transition;

  function resetMenu() {
    menu.close();
    transition?.revert();
    transition = undefined;
    selected = undefined;
    feature.querySelector('.active')?.classList.remove('active');
    menu.removeAttribute('data-closing');
    menuButton.setAttribute('aria-expanded', 'false');
  }

  menuButton.hidden = false;
  menuButton.addEventListener('click', () => {
    const bar = header.getBoundingClientRect();
    const trigger = menuButton.getBoundingClientRect();
    const contact = header.querySelector('.talk').getBoundingClientRect();
    menu.showModal();
    showPreview(current);
    if (matchMedia('(any-hover: hover)').matches && !navigator.connection?.saveData) {
      Object.keys(covers).forEach(loadPreview);
    }
    menu.scrollTop = 0;
    menuButton.setAttribute('aria-expanded', 'true');
    if (reduced.matches || !window.gsap) return;

    const panel = menu.getBoundingClientRect();
    const left = Math.max(0, bar.left - panel.left);
    const right = Math.max(0, panel.right - bar.right);
    const bottom = Math.max(0, panel.height - bar.height);
    const startShape = 'inset(0px ' + right + 'px ' + bottom + 'px ' + left + 'px round 100px)';
    transition = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onReverseComplete: resetMenu
    });
    transition
      .fromTo(menu, { clipPath: startShape }, { clipPath: 'inset(0px 0px 0px 0px round 26px)', duration: .64 }, 0)
      .from(closeButton, { x: trigger.left - closeButton.getBoundingClientRect().left, duration: .60 }, 0)
      .from(menuContact, { x: contact.right - menuContact.getBoundingClientRect().right, duration: .60 }, 0)
      .from('.menu-nav a', { x: -24, opacity: 0, duration: .45, stagger: .035 }, .14)
      .from('.menu-feature', { scale: .97, y: 18, opacity: 0, duration: .52 }, .12)
      .from('.menu-cases', { x: 20, opacity: 0, duration: .44 }, .21)
      .set(menu, { clipPath: 'none' });
  });

  function closeMenu() {
    if (reduced.matches || !transition || !transition.time()) return resetMenu();
    if (menu.hasAttribute('data-closing')) return;
    menu.setAttribute('data-closing', '');
    transition.timeScale(1.8).reverse();
  }
  closeButton.addEventListener('click', closeMenu);
  menu.addEventListener('cancel', event => {
    event.preventDefault();
    closeMenu();
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a[href="#contact"]')) resetMenu();
  });

  // Warm up the destination while the visitor is choosing a section.
  const prefetched = new Set();
  function preparePage(event) {
    const link = event.target.closest('a[href]');
    if (!link || link.hash || prefetched.has(link.href) || navigator.connection?.saveData || /(^|-)2g/.test(navigator.connection?.effectiveType)) return;
    prefetched.add(link.href);
    const hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.href = link.href;
    document.head.append(hint);
  }
  menu.addEventListener('pointerover', preparePage);
  menu.addEventListener('focusin', preparePage);
  window.addEventListener('pageshow', event => {
    if (event.persisted && menu.open) resetMenu();
  });
}

const filters = [...document.querySelectorAll('[data-filter]')];
if (filters.length) {
  const projects = [...document.querySelectorAll('.project')];
  function applyFilter() {
    const query = new URL(location.href).searchParams.get('category');
    const category = filters.some(button => button.dataset.filter === query) ? query : 'all';
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    projects.forEach(card => { card.hidden = category !== 'all' && !card.dataset.type.split(' ').includes(category); });
    window.ScrollTrigger?.refresh();
  }
  filters.forEach(button => button.addEventListener('click', () => {
    const url = new URL(location.href);
    if (button.dataset.filter === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', button.dataset.filter);
    if (url.href === location.href) return;
    history.pushState(null, '', url);
    applyFilter();
  }));
  applyFilter();
  window.addEventListener('popstate', applyFilter);
}

// The still image covers the whole opening timeline. The video source is
// attached only once that timeline and any incoming page transition finish.
function prepareHoney() {
  const film = hero.querySelector('.hero-film');
  if (!film || !window.IntersectionObserver) return;

  const network = navigator.connection;
  const narrow = matchMedia('(max-aspect-ratio: 73/100)');
  const {src, portrait} = film.dataset;
  let visible = false, picked, active = true;
  let generation = 0;
  function update() {
    const allowed = !reduced.matches && !network?.saveData;
    const token = ++generation;
    if (!active || !allowed || !visible || document.hidden || menu?.open) {
      film.pause();
      if (!allowed) film.classList.remove('playing');
      return;
    }
    // The portrait file is an exact crop of the wide frame at 60% object-position.
    // Once we have the full frame, keep it even if the device rotates again.
    const source = !narrow.matches || !portrait || picked === src ? src : portrait;
    if (source !== picked) {
      film.classList.remove('playing');
      film.muted = true;
      film.src = source;
      picked = source;
    }
    // A blocked autoplay or failed decode leaves the existing cover in place.
    film.play().then(() => {
      if (token !== generation) return;
      const show = () => {
        if (token === generation && !film.paused) film.classList.add('playing');
      };
      if (film.requestVideoFrameCallback) film.requestVideoFrameCallback(show);
      else requestAnimationFrame(show);
    }).catch(() => {
      if (token === generation) film.classList.remove('playing');
    });
  }
  const header = document.querySelector('.site-header');
  const syncHeader = () => header?.classList.toggle('over-film', !film.paused && !film.error);
  film.addEventListener('play', syncHeader);
  film.addEventListener('pause', syncHeader);
  film.addEventListener('error', () => {
    film.classList.remove('playing');
    syncHeader();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }, { rootMargin: '-96px 0px 0px' }).observe(hero);
  if (menu) new MutationObserver(update).observe(menu, {attributes:true, attributeFilter:['open']});
  narrow.addEventListener('change', update);
  reduced.addEventListener('change', update);
  network?.addEventListener?.('change', update);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pagehide', () => { active = false; update(); });
  window.addEventListener('pageshow', () => { active = true; update(); });
}

let opening = false;
let startFilm;
if (hero) {
  let arrival;
  window.addEventListener('pagereveal', event => { arrival = event.viewTransition?.finished; }, { once:true });
  startFilm = () => {
    if (!startFilm) return;
    startFilm = null;
    requestAnimationFrame(() => Promise.resolve(arrival).then(prepareHoney, prepareHoney));
  };
  document.addEventListener('DOMContentLoaded', () => {
    if (!opening) startFilm?.();
  }, { once:true });
}

function openHero() {
  if (!document.body.classList.contains('intro-pending')) return;
  document.body.classList.remove('intro-pending');
  if (scrollY || location.hash || document.activeElement !== document.body) return;

  const showWords = matchMedia('(min-width: 761px) and (orientation: landscape)').matches &&
    performance.getEntriesByType('navigation')[0]?.type !== 'reload';
  const words = document.createElement('div');
  const events = new AbortController();
  opening = true;
  function finish() {
    words.remove();
    events.abort();
    opening = false;
    startFilm?.();
  }
  const intro = gsap.timeline({ onComplete: finish, onInterrupt: finish });
  const expand = showWords ? .8 : 0;
  const full = expand + 1.2;
  if (showWords) {
    words.className = 'intro-words';
    words.setAttribute('aria-hidden', 'true');
    const parts = lang === 'ru' ? ['Бренды и', 'продукты'] : ['Brand &', 'product', 'design'];
    for (const part of parts) {
      const span = document.createElement('span');
      span.textContent = part;
      words.append(span);
    }
    hero.before(words);
    intro.from(words.children, {
      x: i => i === 0 ? '7vw' : 0, y: i => i === 1 && parts.length === 3 ? '7vw' : '2vw',
      opacity: 0, stagger: .06, duration: .55, ease: 'power3.out'
    }, 0).to(words.children, {
      x: i => i === parts.length - 1 ? '-10vw' : '10vw', y: '5vw', duration: .72, ease: 'power2.inOut'
    }, .68);
  }

  // Reveal the real layout through a widening window so the type stays in place.
  const slit = 'inset(10% 49.95% round 20px)';
  const card = 'inset(10% 35% round 20px)';
  if (showWords) {
    intro.fromTo(hero, { clipPath: slit }, { clipPath: card, duration: .6, ease: 'power3.out' }, 0);
  }
  intro.fromTo(hero, { clipPath: showWords ? card : slit }, {
    clipPath: 'inset(0% 0% round 0px)', duration: 1.2, ease: 'power2.inOut',
    immediateRender: !showWords, clearProps: 'clipPath'
  }, expand)
    .from('.backdrops', { scale: 1.09, duration: full + .35, ease: 'power2.out', clearProps: 'transform' }, 0)
    .from('.hero-copy', { opacity: 0, duration: .42, clearProps: 'opacity' }, showWords ? full - .36 : .12)
    .from('.site-header, .hero-cta', {
      opacity: 0, y: 12, stagger: .045, duration: .45, ease: 'power3.out', clearProps: 'transform,opacity'
    }, full - .05);
  for (const event of ['focusin', 'pointerdown', 'scroll', 'pagehide']) {
    window.addEventListener(event, () => intro.progress(1), { signal: events.signal });
  }
  return finish;
}

document.addEventListener('DOMContentLoaded', () => document.body.classList.remove('intro-pending'));
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = window.Lenis ? new Lenis({ autoRaf: false, anchors: true, duration: 1.06 }) : null;
    const tick = time => lenis?.raf(time * 1000);
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    let finishIntro;
    if (!location.hash && !document.documentElement.hasAttribute('data-menu-entry')) {
      if (hero) {
        finishIntro = openHero();
      } else if (document.querySelector('.scene-copy')) {
        gsap.from('.scene-copy', { opacity: 0, y: 24, delay: .42, duration: .74, ease: 'power3.out', clearProps: 'transform,opacity' });
      }
    }

    for (const el of document.querySelectorAll('[data-reveal],.work-top,.project .caption,.details,.steps>div,.end h2')) {
      gsap.from(el, {
        y: 23, opacity: .55, duration: .64, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 96%', once: true },
        clearProps: 'opacity,transform'
      });
    }
    for (const frame of document.querySelectorAll('.project .frame,.proof-grid .frame')) {
      gsap.from(frame.querySelector('img'), {
        scale: 1.065, duration: .88, ease: 'power3.out',
        scrollTrigger: { trigger: frame, start: 'top 94%', once: true },
        clearProps: 'transform'
      });
    }
    return () => {
      finishIntro?.();
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  });
}
document.querySelectorAll('details').forEach(el => el.addEventListener('toggle', () => window.ScrollTrigger?.refresh()));
