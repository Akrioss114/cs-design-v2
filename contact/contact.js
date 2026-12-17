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
    const fields = form.elements;
    const chat = document.querySelector('.direct');
    const status = form.querySelector('[role="status"]');
    const manual = form.querySelector('.manual-copy');
    const russian = () => root.lang === 'ru';
    const placeholders = [...form.querySelectorAll('[data-placeholder]')];
    for (const input of placeholders) input.dataset.original = input.placeholder;

    function resetFeedback() {
      status.textContent = '';
      manual.value = '';
      manual.hidden = true;
      fields.project.setCustomValidity('');
    }
    function translate() {
      resetFeedback();
      for (const input of placeholders) {
        input.placeholder = russian() ? input.dataset.placeholder : input.dataset.original;
      }
    }
    translate();
    new MutationObserver(translate).observe(root, { attributes: true, attributeFilter: ['lang'] });
    form.addEventListener('input', resetFeedback);
    function draft() {
      const ru = russian();
      const value = name => fields.namedItem(name).value.trim();
      if (!value('project')) {
        fields.project.setCustomValidity(ru ? 'Расскажите о проекте' : 'Tell us about your project');
      }
      if (!form.reportValidity()) return;
      return [
        (ru ? 'Здравствуйте! Меня зовут ' : 'Hello! My name is ') + value('person') + '.',
        'Email: ' + value('email'),
        value('source') && (ru ? 'Как узнали о студии: ' : 'Heard about CS via: ') + value('source'),
        value('stage') && (ru ? 'Этап: ' : 'Project stage: ') + fields.stage.selectedOptions[0].textContent,
        '\n' + value('project')
      ].filter(Boolean).join('\n');
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const message = draft();
      if (!message) return;
      const url = new URL(chat.href);
      url.searchParams.set('text', message);
      window.open(url.href, '_blank', 'noopener,noreferrer');
    });
    form.querySelector('.copy-draft').addEventListener('click', async () => {
      const message = draft();
      if (!message) return;
      try {
        await navigator.clipboard.writeText(message);
        status.textContent = russian() ? 'Текст скопирован' : 'Message copied';
      } catch {
        manual.hidden = false;
        manual.value = message;
        manual.select();
        status.textContent = russian() ? 'Скопируйте выделенный текст' : 'Copy the selected text';
      }
    });
    form.hidden = false;
  });
})();
