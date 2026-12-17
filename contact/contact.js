(() => {
  // Only the incoming page participates as the second half of the menu picture.
  const root = document.documentElement;
  addEventListener('pagereveal', event => {
    if (!event.viewTransition || root.hasAttribute('data-page-wipe') ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.setAttribute('data-contact-in', '');
    event.viewTransition.finished.finally(() => root.removeAttribute('data-contact-in'));
  });
  addEventListener('pagehide', () => root.removeAttribute('data-contact-in'));

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact');
    // This form is a preview until a submission endpoint is connected.
    form.addEventListener('submit', event => event.preventDefault());
    const placeholders = [...form.querySelectorAll('[data-placeholder]')];
    for (const input of placeholders) input.dataset.original = input.placeholder;
    function translate() {
      for (const input of placeholders) {
        input.placeholder = root.lang === 'ru' ? input.dataset.placeholder : input.dataset.original;
      }
    }
    translate();
    new MutationObserver(translate).observe(root, { attributes: true, attributeFilter: ['lang'] });
    form.hidden = false;
  });
})();
