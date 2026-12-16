(() => {
  const library = document.querySelector('[data-template-library]');
  if (!library) return;
  const grid = library.querySelector('[data-template-grid]');
  const cards = [...grid.querySelectorAll('[data-template-card]')];
  const search = library.querySelector('#template-search');
  const language = library.querySelector('#template-language');
  const status = library.querySelector('#template-status');
  const empty = library.querySelector('[data-template-empty]');
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g, '');
  const update = () => {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    cards.forEach(card => {
      const tags = card.dataset.tags.split(' ');
      const text = normalize(card.textContent + ' ' + card.dataset.tags);
      card.hidden = !terms.every(term => text.includes(normalize(term))) ||
        (!!language.value && !tags.includes(language.value));
      if (!card.hidden) count++;
    });
    status.textContent = `${count} ${count === 1 ? 'template' : 'templates'}${search.value || language.value ? ' found' : ''}`;
    empty.hidden = count > 0 || cards.length === 0;
  };
  search.addEventListener('input', update);
  language.addEventListener('change', update);
  update();
})();
