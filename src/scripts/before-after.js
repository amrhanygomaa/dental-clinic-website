const comparison = document.querySelector('[data-comparison]');

if (comparison) {
  const stage = comparison.querySelector('[data-comparison-stage]');
  const range = comparison.querySelector('[data-comparison-range]');
  const images = comparison.querySelector('[data-comparison-images]');
  const panel = comparison.querySelector('#ba-panel');
  const tabs = [...comparison.querySelectorAll('[data-comparison-tab]')];
  const templates = [...comparison.querySelectorAll('[data-comparison-template]')];
  const preloaded = new Set();

  function updateRange() {
    stage.dataset.interacted = '';
    stage.style.setProperty('--pos', `${range.value}%`);
    range.setAttribute('aria-valuetext', comparison.dataset.valueTemplate.replace('{n}', range.value));
  }

  function preload(index) {
    if (preloaded.has(index)) return;
    preloaded.add(index);

    for (const picture of templates[index].content.querySelectorAll('picture')) {
      const fallback = picture.querySelector('img');
      if (!fallback) continue;

      const image = new Image();
      const source = picture.querySelector('source[type="image/avif"]');
      if (source) {
        image.sizes = source.sizes;
        image.srcset = source.srcset;
      }
      image.src = fallback.src;
    }
  }

  range.addEventListener('input', updateRange);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tabs[0].id);

  tabs.forEach((tab, index) => {
    tab.addEventListener('focus', () => preload(index));
    tab.addEventListener('pointerenter', () => preload(index));
    tab.addEventListener('click', () => {
      preload(index);
      images.replaceChildren(templates[index].content.cloneNode(true));
      tabs.forEach((item, itemIndex) => {
        item.setAttribute('aria-selected', String(itemIndex === index));
        item.tabIndex = itemIndex === index ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', tab.id);
      range.value = '50';
      updateRange();
    });

    tab.addEventListener('keydown', (event) => {
      const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
      const next = {
        Home: 0,
        End: tabs.length - 1,
        ArrowRight: (index + direction + tabs.length) % tabs.length,
        ArrowLeft: (index - direction + tabs.length) % tabs.length,
      }[event.key];
      if (typeof next !== 'number') return;
      event.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    });
  });
}
