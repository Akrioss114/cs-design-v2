// Name the clicked picture only while the browser captures the outgoing page.
let sourceLink;
document.addEventListener('click', event => {
  sourceLink = event.target.closest('a[href]');
}, true);

const pageRoot = document.documentElement;
window.addEventListener('pageswap', event => {
  const transition = event.viewTransition;
  if (!transition) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    transition.skipTransition();
    return;
  }

  const destination = new URL(event.activation.entry.url);
  const plain = event.activation.navigationType === 'traverse' ||
    destination.hash || destination.pathname.includes('/privacy-policy');
  const fromMenu = Boolean(document.querySelector('.site-menu[open]'));
  let sameCover = false;
  if (plain) {
    pageRoot.dataset.pageWipe = '';
  } else if (!fromMenu) {
    pageRoot.dataset.leaving = '';
    const picture = sourceLink?.querySelector('.frame, figure img') ||
      (sourceLink?.matches('.hero-cta') && document.querySelector('.backdrops'));
    if (picture) {
      picture.setAttribute('data-shared-photo', '');
      sameCover = Boolean(picture.querySelector('img[src$="/law-firm/monitor.webp"]'));
    }
  }

  // The destination must not play its direct-load intro a second time.
  try { sessionStorage.setItem('cs-arrival', JSON.stringify({time: Date.now(), sameCover, fromMenu})); } catch {}
});

try {
  const arrival = JSON.parse(sessionStorage.getItem('cs-arrival'));
  sessionStorage.removeItem('cs-arrival');
  if (arrival && Date.now() - arrival.time < 8000) {
    pageRoot.setAttribute('data-menu-entry', arrival.fromMenu ? 'menu' : 'link');
    pageRoot.toggleAttribute('data-same-cover', arrival.sameCover);
  }
} catch {}

window.addEventListener('pagereveal', event => {
  pageRoot.removeAttribute('data-leaving');
  document.querySelector('[data-shared-photo]')?.removeAttribute('data-shared-photo');
  sourceLink = null;
  const wipe = location.hash || document.body?.matches('.privacy-page') ||
    window.navigation?.activation?.navigationType === 'traverse';
  pageRoot.toggleAttribute('data-page-wipe', Boolean(wipe));
  if (event.viewTransition) {
    event.viewTransition.finished.finally(() => pageRoot.removeAttribute('data-page-wipe'));
  } else pageRoot.removeAttribute('data-page-wipe');
});

/* Map the original case-study artwork onto the four corners of each device.
   Coordinates are in the 1672 × 941 photographic plate, clockwise from top left. */
function mountDevice(photo, preview = false) {
  const device = photo.querySelector('.device');
  const screen = device.querySelector('.display');
  const tablet = photo.classList.contains('design');
  const monitor = photo.classList.contains('monitor');
  const corners = photo.classList.contains("coach") ? [[727,175],[1508,156],[1497,619],[716,585]]
    : tablet ? [[637,67],[1589,197],[1511,849],[530,723]]
    : monitor ? [[786,135],[1538,110],[1540,549],[784,542]]
    : [[478,63],[1528,133],[1602,756],[555,816]];

  // Project a rectangle onto a trapezoid without redrawing the interface.
  const [[x,y],[x1,y1],[x2,y2],[x3,y3]] = corners;
  const u = x1-x2, v = x3-x2, a = y1-y2, b = y3-y2;
  const dx = x-x1+x2-x3, dy = y-y1+y2-y3;
  const det = u*b - v*a;
  const g = (dx*b - v*dy)/det, h = (u*dy - dx*a)/det;
  const w = screen.offsetWidth, height = screen.offsetHeight;
  screen.style.transform = 'matrix3d(' + [
    (x1-x+g*x1)/w, (y1-y+g*y1)/w, 0, g/w,
    (x3-x+h*x3)/height, (y3-y+h*y3)/height, 0, h/height,
    0, 0, 1, 0, x, y, 0, 1
  ].join(',') + ')';

  function fit() {
    const { clientWidth: width, clientHeight: height } = photo;
    if (!width || !height) return;
    if (preview) {
      const scale = Math.max(width / 1672, height / 941);
      const left = Math.min(0, Math.max(width - 1672*scale, width/2 - 1030*scale));
      device.style.transform = 'translate(' + left + 'px,' + (height - 941*scale)/2 + 'px) scale(' + scale + ')';
      return;
    }
    const portrait = width / height < 1.1;
    const scale = portrait ? Math.max(width / 1160, height * .395 / 941)
      : Math.max(width / 1672, height / 941);
    const focus = photo.classList.contains("coach") ? 880 : monitor ? 1160 : 1060;
    const left = Math.min(0, Math.max(width - 1672*scale, width/2 - (portrait ? focus : 836)*scale));
    const top = portrait ? 78 : (height - 941*scale) / 2;
    device.style.transform = 'translate(' + left + 'px,' + top + 'px) scale(' + scale + ')';
    photo.classList.toggle('portrait', portrait);
  }
  fit();
  new ResizeObserver(fit).observe(photo);
}

document.addEventListener('DOMContentLoaded', () => {
  const photo = document.querySelector('.scene-photo');
  if (photo) mountDevice(photo);
});
