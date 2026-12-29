(() => {
  const viewer = document.querySelector('.viewer');
  const stage = viewer.querySelector('.viewer-stage');
  const image = stage.querySelector('img');
  const zoom = viewer.querySelector('.viewer-zoom');
  const count = viewer.querySelector('output');
  const links = [...document.querySelectorAll('.folio-row a')];
  let index;

  function translateImages() {
    for (const link of links) {
      const photo = link.querySelector('img');
      photo.dataset.altEn ??= photo.alt;
      photo.alt = document.documentElement.lang === 'ru' ? photo.dataset.altRu : photo.dataset.altEn;
    }
  }
  translateImages();
  new MutationObserver(translateImages).observe(document.documentElement, {
    attributes: true, attributeFilter: ['lang']
  });

  // Without dialog support each link opens the original WebP.
  if (!viewer.showModal) return;

  function show(n) {
    index = (n + links.length) % links.length;
    resetZoom();
    const link = links[index];
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    count.textContent = (index + 1) + ' / ' + links.length;
    stage.scrollTo(0, 0);
  }

  links.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    show(i);
    viewer.showModal();
  }));
  viewer.querySelector('.viewer-close').onclick = () => viewer.close();
  viewer.querySelector('.viewer-prev').onclick = () => show(index - 1);
  viewer.querySelector('.viewer-next').onclick = () => show(index + 1);
  viewer.addEventListener('keydown', event => {
    if (stage.classList.contains('zoomed')) {
      const pan = { ArrowLeft: [-100, 0], ArrowRight: [100, 0], ArrowUp: [0, -100], ArrowDown: [0, 100] };
      if (pan[event.key]) {
        event.preventDefault();
        stage.scrollBy(...pan[event.key]);
      }
      return;
    }
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  function resetZoom() {
    stage.classList.remove('zoomed');
    zoom.setAttribute('aria-pressed', 'false');
    image.style.removeProperty('width');
  }

  function toggleZoom(x = 0.5, y = 0.5) {
    if (stage.classList.contains('zoomed')) return resetZoom();
    if (!image.naturalWidth) return;
    const width = Math.max(image.naturalWidth, image.clientWidth * 1.65);
    image.style.width = width + 'px';
    stage.classList.add('zoomed');
    zoom.setAttribute('aria-pressed', 'true');
    stage.scrollLeft = x * image.clientWidth - stage.clientWidth / 2;
    stage.scrollTop = y * image.clientHeight - stage.clientHeight / 2;
  }
  zoom.onclick = () => toggleZoom();
  stage.addEventListener('click', event => {
    if (event.target !== image) return viewer.close();
    const rect = image.getBoundingClientRect();
    toggleZoom((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  });
  viewer.addEventListener('close', () => image.removeAttribute('src'));
})();
