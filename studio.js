const slides = [
  {
    en: ['Brand &', 'product design.'],
    ru: ['Бренды', 'и продукты.'],
    desc: [
      'We shape identities, websites and digital products from the first sketch to launch.',
      'Создаём айдентику, сайты и цифровые продукты. От первого эскиза до запуска.'
    ],
    link: '#work',
    cta: ['Explore our work', 'Смотреть работы'],
    name: ['Studio', 'Студия']
  },
  {
    en: ['Football', 'intelligence.'],
    ru: ['Данные', 'в игре.'],
    desc: [
      'An analytics platform built for professional football clubs.',
      'Платформа спортивной аналитики для профессиональных футбольных клубов.'
    ],
    link: 'case-football-analytics.html',
    cta: ['View case', 'Открыть кейс'],
    name: ['Football', 'Футбол']
  },
  {
    en: ['Loyalty', 'in print.'],
    ru: ['Гид для', 'покупателей.'],
    desc: [
      'A printed and digital guide to a grocery loyalty program.',
      'Печатный и цифровой гид по программе лояльности сети магазинов.'
    ],
    link: 'case-loyalty-guide.html',
    cta: ['View case', 'Открыть кейс'],
    name: ['Loyalty guide', 'Гид']
  }
];

const hero = document.querySelector('.hero');
const titles = [...document.querySelectorAll('.hero h1 .line > span')];
const covers = [...document.querySelectorAll('.hero .cover')];
const buttons = [...document.querySelectorAll('.hero .thumb')];
const language = document.querySelector('#lang');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let active = 0;
let requestedSlide = 0;
let lang = 'en';
try { lang = localStorage.getItem('cs-lang') === 'ru' ? 'ru' : 'en'; } catch {}
const translated = [...document.querySelectorAll('[data-ru]')];
for (const element of translated) element.dataset.en = element.textContent;

function renderSlide(animate) {
  if (!hero) return;
  const slide = slides[active];
  const index = lang === 'ru' ? 1 : 0;
  titles.forEach((el, i) => { el.textContent = slide[lang][i]; });
  hero.querySelector('.hero-copy p').textContent = slide.desc[index];
  const link = hero.querySelector('.hero-cta');
  link.href = slide.link;
  link.firstElementChild.textContent = slide.cta[index];
  hero.classList.toggle('dark', active !== 0);
  buttons.forEach((button, i) => {
    covers[i].classList.toggle('current', i === active);
    button.setAttribute('aria-pressed', String(i === active));
    button.setAttribute('aria-label', slides[i].name[index]);
  });
  if (animate && !reduced.matches && window.gsap) {
    gsap.fromTo(titles, { yPercent: 100 }, {
      yPercent: 0, stagger: .065, duration: .66, ease: 'power3.out',
      overwrite: true, clearProps: 'transform'
    });
  }
}

function setLanguage() {
  document.documentElement.lang = lang;
  translated.forEach(el => { el.textContent = el.dataset[lang]; });
  language.textContent = lang === 'ru' ? 'EN' : 'RU';
  language.setAttribute('aria-label', lang === 'ru' ? 'Switch to English' : 'Переключить на русский');
  renderSlide(false);
}
setLanguage();
language.addEventListener('click', () => {
  lang = lang === 'en' ? 'ru' : 'en';
  try { localStorage.setItem('cs-lang', lang); } catch {}
  setLanguage();
  window.ScrollTrigger?.refresh();
});
buttons.forEach((button, i) => button.addEventListener('click', async () => {
  requestedSlide = i;
  if (active === i) return;
  const image = covers[i].querySelector('img[data-src]');
  if (image) {
    if (!image.hasAttribute('src')) image.src = image.dataset.src;
    try { await image.decode(); } catch {
      if (!image.naturalWidth) {
        image.removeAttribute('src');
        return;
      }
    }
  }
  if (requestedSlide !== i) return;
  active = i;
  renderSlide(true);
}));

const menu = document.querySelector('.site-menu');
const menuButton = document.querySelector('[data-menu-open]');
if (menu && menuButton && typeof menu.showModal === 'function') {
  const closeButton = menu.querySelector('[data-menu-close]');
  const header = menuButton.closest('.site-header');
  const menuContact = menu.querySelector('.menu-contact');
  let transition;

  function resetMenu() {
    menu.close();
    transition?.revert();
    transition = undefined;
    menu.removeAttribute('data-closing');
    menuButton.setAttribute('aria-expanded', 'false');
  }

  menuButton.hidden = false;
  menuButton.addEventListener('click', () => {
    const image = menu.querySelector('img[data-src]');
    if (image && !image.hasAttribute('src')) image.src = image.dataset.src;
    const bar = header.getBoundingClientRect();
    const trigger = menuButton.getBoundingClientRect();
    const contact = header.querySelector('.talk').getBoundingClientRect();
    menu.showModal();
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
  menu.querySelectorAll('a[href="#contact"]').forEach(link => link.addEventListener('click', resetMenu));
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

    if (!location.hash) {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } });
      if (hero) {
        intro.from(titles, { yPercent: 98, stagger: .08, duration: .79 }, 0)
          .from('.hero-copy p,.hero-cta,.strip', { y: 19, opacity: .45, stagger: .07, duration: .57 }, .17)
          .from('.backdrops', { scale: 1.045, duration: 1.25 }, 0);
      } else {
        intro.from('[data-load]', { y: 26, opacity: .5, stagger: .075, duration: .7 }, 0);
        if (document.querySelector('[data-load-media]')) {
          intro.from('.service-art img', { scale: 1.13, xPercent: 2, duration: 1.13 }, 0);
        }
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
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  });
}
document.querySelectorAll('details').forEach(el => el.addEventListener('toggle', () => window.ScrollTrigger?.refresh()));
