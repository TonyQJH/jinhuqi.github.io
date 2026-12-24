(() => {
  // The initial fragment scroll can use the article's pre-font layout.
  // Leave history restoration and any subsequent user navigation alone.
  const fragment = location.hash;
  if (fragment && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    window.addEventListener('pageshow', async () => {
      await document.fonts.ready;
      requestAnimationFrame(() => {
        if (location.hash === fragment && !navigator.userActivation?.hasBeenActive) {
          document.querySelector(':target')?.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
      });
    }, { once: true });
  }

  const themeButton = document.getElementById('theme');
  const html = document.documentElement;
  themeButton.setAttribute('aria-pressed', html.dataset.theme === 'dark');
  themeButton.addEventListener('click', () => {
    const dark = html.dataset.theme !== 'dark';
    html.dataset.theme = dark ? 'dark' : 'light';
    themeButton.setAttribute('aria-pressed', dark);
    try { localStorage.setItem('jq-theme', html.dataset.theme); } catch {}
  });

  const menu = document.getElementById('menu');
  const nav = document.getElementById('navigation');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
  }
  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    setMenu(open);
    if (open) nav.querySelector('a').focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const dialog = document.querySelector('dialog[open]');
    if (dialog) {
      event.preventDefault();
      dialog.close();
    } else if (nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  function dismissMenu(event) {
    if (nav.classList.contains('open') && !nav.contains(event.target) && !menu.contains(event.target)) {
      setMenu(false);
    }
  }
  document.addEventListener('focusin', dismissMenu);
  document.addEventListener('pointerdown', dismissMenu);
  matchMedia('(max-width: 56rem)').addEventListener('change', () => setMenu(false));

  document.querySelectorAll('[data-cite]').forEach(button => {
    const dialog = document.getElementById(button.dataset.cite);
    const code = dialog.querySelector('pre');
    const status = dialog.querySelector('[role="status"]');
    button.addEventListener('click', () => {
      status.textContent = '';
      dialog.showModal();
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.querySelector('[data-copy]').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent = 'Citation copied.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Text selected. Use your device’s Copy command.';
      }
    });
  });

  const query = document.getElementById('paper-query');
  if (!query) return;
  const filters = document.querySelectorAll('[data-filter]');
  const count = document.getElementById('result-count');
  const empty = document.getElementById('no-results');
  const years = document.querySelectorAll('.year-group');
  const normalize = text => text.toLowerCase().replace(/[’']/g, '');
  const works = Array.from(document.querySelectorAll('.library .paper'), paper => {
    const fields = paper.querySelectorAll('.venue, h3, .authors');
    const year = paper.closest('.year-group').querySelector('h2').textContent;
    return { paper, text: normalize([year, ...Array.from(fields, el => el.textContent)].join(' ')) };
  });
  let category = 'all';

  function update() {
    const words = normalize(query.value).trim().split(/\s+/);
    let visible = 0;
    for (const { paper, text } of works) {
      const matches = category === 'all' || paper.dataset.category === category;
      paper.hidden = !matches || !words.every(word => text.includes(word));
      if (!paper.hidden) visible++;
    }
    years.forEach(year => { year.hidden = !year.querySelector('.paper:not([hidden])'); });
    filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === category));
    count.textContent = `${visible} ${visible === 1 ? 'work' : 'works'}`;
    empty.hidden = visible !== 0;
  }

  query.addEventListener('input', update);
  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    update();
  }));
  empty.querySelector('button').addEventListener('click', () => {
    category = 'all';
    query.value = '';
    update();
    query.focus();
  });
  update();
})();
