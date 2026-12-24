const siteText = (en, zh) => document.documentElement.lang === 'zh-CN' ? zh : en;

(() => {
  const html = document.documentElement;
  const language = document.getElementById('language');
  const translations = [];
  for (const [key, attribute] of [['zh', null], ['label-zh', 'aria-label'], ['placeholder-zh', 'placeholder']]) {
    const selector = `[data-${key}]`;
    document.querySelectorAll(selector).forEach(node => {
      const en = attribute ? node.getAttribute(attribute) : [...node.childNodes];
      const zh = node.getAttribute(`data-${key}`);
      if (zh) translations.push(() => {
        if (attribute) node.setAttribute(attribute, siteText(en, zh));
        else if (html.lang === 'en') node.replaceChildren(...en);
        else node.textContent = zh;
      });
    });
  }
  const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  document.querySelectorAll('.cv .dates').forEach(node => {
    const en = node.textContent;
    const zh = en.replace(/([A-Za-z]{3}) (\d{4})/g, (_, m, y) => `${y} 年 ${months.indexOf(m) + 1} 月`)
      .replace('Present', '至今').replace('Current', '现任');
    translations.push(() => { node.textContent = siteText(en, zh); });
  });
  const prose = document.getElementById('article-body');
  const alternate = document.getElementById('article-zh')?.content;
  alternate?.querySelectorAll('[data-section]').forEach(section => { section.id = section.dataset.section; });
  let translated = false;
  function applyLanguage(zh) {
    html.lang = zh ? 'zh-CN' : 'en';
    translations.forEach(render => render());
    if (alternate && prose && translated !== zh) {
      const old = [...prose.childNodes];
      prose.replaceChildren(alternate);
      alternate.replaceChildren(...old);
      translated = zh;
    }
    try { localStorage.setItem('jq-lang', zh ? 'zh' : 'en'); } catch {}
    document.dispatchEvent(new Event('site:language'));
  }
  applyLanguage(html.lang === 'zh-CN');
  language.addEventListener('click', () => {
    applyLanguage(html.lang === 'en');
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', siteText('en', 'zh'));
      history.replaceState(history.state, '', url);
    }
  });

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
  matchMedia('(max-width: 62rem)').addEventListener('change', () => setMenu(false));

  document.querySelectorAll('[data-cite]').forEach(button => {
    const dialog = document.getElementById(button.dataset.cite);
    const code = dialog.querySelector('pre');
    const status = dialog.querySelector('[role="status"]');
    button.addEventListener('click', () => {
      status.textContent = '';
      dialog.showModal();
    });
    dialog.querySelector('[data-copy]').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent = siteText('Citation copied.', '引用已复制。');
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = siteText('Text selected. Use your device’s Copy command.', '已选中文字，请使用设备的复制命令。');
      }
    });
  });

  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });

  const normalize = text => text.toLowerCase().normalize('NFKC').replace(/[’']/g, '');
  const search = document.getElementById('site-search');
  const open = document.getElementById('open-search');
  const input = document.getElementById('command-input');
  const results = document.getElementById('command-results');
  const status = search.querySelector('[role="status"]');
  const kinds = {
    page: ['Page', '页面'], publications: ['Paper', '论文'], portfolio: ['Project', '项目'],
    teaching: ['Teaching', '课程'], talks: ['Talk', '报告']
  };
  let index, active = -1;
  if (!navigator.platform.includes('Mac')) open.querySelector('kbd').textContent = 'Ctrl K';

  function highlight(position, scroll = true) {
    const links = results.children;
    if (!links.length) return;
    links[active]?.setAttribute('aria-selected', 'false');
    active = (position + links.length) % links.length;
    links[active].setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', links[active].id);
    if (scroll) links[active].scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }
  function showMatches() {
    if (!index) return;
    const terms = normalize(input.value).trim().split(/\s+/);
    const matches = index.filter(item => terms.every(term => item.search.includes(term)));
    if (input.value.trim()) {
      const rank = item => terms.filter(term => item.heading.includes(term)).length;
      matches.sort((a, b) => rank(b) - rank(a));
    }
    const shown = input.value.trim() ? matches : index.slice(0, 6);
    results.replaceChildren();
    input.removeAttribute('aria-activedescendant');
    active = -1;
    status.textContent = !shown.length ? siteText('No matches. Try a title or venue.', '没有匹配项，请尝试论文名或会议名。')
      : input.value.trim() ? siteText(`${shown.length} results`, `${shown.length} 条结果`) : siteText('Quick links', '快捷入口');
    shown.forEach((item, i) => {
      const link = document.createElement('a');
      link.href = item.url;
      link.id = `match-${i}`;
      link.tabIndex = -1;
      link.setAttribute('role', 'option');
      link.setAttribute('aria-selected', 'false');
      const kind = document.createElement('small');
      kind.textContent = siteText(...kinds[item.type]);
      const title = document.createElement('span');
      title.textContent = siteText(item.title, item.zh);
      link.append(kind, title);
      link.addEventListener('pointermove', () => highlight(i, false));
      link.addEventListener('click', () => search.close());
      results.append(link);
    });
    highlight(0);
  }
  async function showSearch() {
    if (search.open) return search.close();
    if (document.querySelector('dialog[open]')) return;
    setMenu(false);
    input.value = '';
    search.showModal();
    input.focus();
    if (!index) {
      status.textContent = siteText('Loading search…', '正在加载搜索索引…');
      try {
        const response = await fetch(html.dataset.index);
        if (!response.ok) throw new Error('Search index unavailable');
        index = (await response.json()).map(item => {
          const heading = normalize(`${item.title} ${item.zh}`);
          return { ...item, heading, search: `${heading} ${normalize(item.keywords)}` };
        });
      } catch {
        status.textContent = siteText('Search is offline. Close and reopen to retry.', '搜索暂时不可用，请关闭后重试。');
        return;
      }
    }
    showMatches();
  }
  open.addEventListener('click', showSearch);
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !event.isComposing) {
      event.preventDefault();
      showSearch();
    }
  });
  input.addEventListener('input', showMatches);
  input.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Enter') results.children[active]?.click();
    else if (event.key === 'ArrowDown') highlight(active + 1);
    else if (event.key === 'ArrowUp') highlight(active - 1);
    else return;
    event.preventDefault();
  });

  const query = document.getElementById('paper-query');
  if (!query) return;
  const filters = document.querySelectorAll('[data-filter]');
  const count = document.getElementById('result-count');
  const empty = document.getElementById('no-results');
  const years = document.querySelectorAll('.year-group');
  const works = Array.from(document.querySelectorAll('.library .paper'), paper => {
    const fields = paper.querySelectorAll('.venue, .authors');
    const year = paper.closest('.year-group').querySelector('h2').textContent;
    return { paper, text: normalize([year, paper.dataset.keywords, ...Array.from(fields, el => el.textContent)].join(' ')) };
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
    count.textContent = siteText(`${visible} ${visible === 1 ? 'work' : 'works'}`, `${visible} 篇`);
    empty.hidden = visible !== 0;
    document.dispatchEvent(new Event('library:filter'));
  }

  query.addEventListener('input', update);
  document.addEventListener('site:language', update);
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
