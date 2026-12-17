// Content remains visible without animation support or JavaScript.
(() => {
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0 });
  document.querySelectorAll('.workflow-intro, .workflow-list li').forEach(node => observer.observe(node));
})();
