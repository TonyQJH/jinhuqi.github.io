(() => {
  const snapshot = JSON.parse(document.getElementById('citation-data').textContent);
  const chart = document.querySelector('.citation-chart');
  const metrics = ['total', 'h_index', 'i10_index'];
  const count = n => Number.isSafeInteger(n) && n >= 0;
  const valid = data =>
    data?.profile === snapshot.profile &&
    ['Google Scholar', 'alphaXiv'].includes(data.source) &&
    /^\d{4}-\d{2}-\d{2}$/.test(data.as_of) && data.as_of >= snapshot.as_of &&
    /^\d{4}-\d{2}-\d{2}$/.test(data.papers_as_of) && data.papers_as_of >= snapshot.papers_as_of &&
    metrics.every(key => count(data[key])) && data.total > 0 &&
    Array.isArray(data.annual) && data.annual.length >= snapshot.annual.length &&
    data.annual.every(({ year, count: n }, i) => count(n) && count(year) && year >= 2024 &&
      year <= Number(data.as_of.slice(0, 4)) && (!i || year > data.annual[i - 1].year)) &&
    Object.entries(snapshot.papers).every(([key, old]) => {
      const updated = data.papers?.[key];
      return updated?.id === old.id && (updated.count === null || count(updated.count));
    });

  function render() {
    document.querySelectorAll('[data-snapshot-date]').forEach(node => {
      const iso = node.dataset.snapshotDate === 'papers' ? snapshot.papers_as_of : snapshot.as_of;
      const date = new Date(iso + 'T00:00:00Z');
      node.textContent = date.toLocaleDateString(siteText('en-GB', 'zh-CN'), {
        day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
      });
    });
    if (chart) {
      document.querySelectorAll('[data-stat]').forEach(node => {
        node.textContent = snapshot[node.dataset.stat];
      });
      chart.style.setProperty('--peak', Math.max(1, ...snapshot.annual.map(row => row.count)));
      chart.replaceChildren(...snapshot.annual.map(row => {
        const item = document.createElement('li');
        const time = document.createElement('time');
        time.dateTime = time.textContent = row.year;
        const bar = document.createElement('div');
        bar.style.setProperty('--count', row.count);
        const label = document.createElement('span');
        label.textContent = row.count;
        bar.append(label);
        item.append(time, bar);
        return item;
      }));
      const shown = snapshot.annual.reduce((sum, entry) => sum + entry.count, 0);
      document.querySelector('[data-metric-source]').textContent = snapshot.source;
      document.querySelector('[data-metric-link]').href = snapshot.source === 'alphaXiv'
        ? 'https://www.alphaxiv.org/@jinhu-qi' : document.querySelector('.citations .text-link').href;
      document.querySelector('[data-metric-note]').textContent = siteText(
        `Bars show citations received in each year. ${snapshot.source} reports ${snapshot.total} overall and ${shown} across the years shown.`,
        `柱形图展示每年收到的引用，非累计值。${snapshot.source} 报告的总引用为 ${snapshot.total}，图示年份合计为 ${shown}。`
      );
    }
    document.dispatchEvent(new CustomEvent('site:citations', { detail: snapshot }));
  }
  render();
  document.addEventListener('site:language', render);

  // Both Pages mirrors share this public, version-controlled snapshot. A failed
  // request never discards the complete copy already rendered by Jekyll.
  const source = document.getElementById('citation-data').dataset.source;
  if (!source) return;
  fetch(source, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: window.AbortSignal?.timeout?.(6000) })
    .then(response => response.ok ? response.json() : null)
    .then(data => {
      if (!valid(data)) return;
      Object.assign(snapshot, data);
      render();
    })
    .catch(() => { /* Offline: keep the embedded, dated snapshot. */ });
})();
