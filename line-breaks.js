// Run after each language switch, including the case studies and privacy policy.
(() => {
  function typeset() {
    if (document.documentElement.lang !== 'ru') return;
    const blocks = document.querySelectorAll('main p, main h1, main h2, main h3, main li, footer h2');
    for (const block of blocks) {
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      for (let node; (node = walker.nextNode());) {
        const text = node.data
          .replace(/(^|[ \u00a0])(в|к|о|с|у|а|и|на|по|из|от|до|за|со|об|не|для|при|во|без) (?=[а-яёa-z0-9«])/giu, '$1$2\u00a0')
          .replace(/ — /g, '\u00a0— ');
        if (text !== node.data) node.data = text;
      }
    }
  }
  document.addEventListener('DOMContentLoaded',typeset);
  new MutationObserver(typeset).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
})();
