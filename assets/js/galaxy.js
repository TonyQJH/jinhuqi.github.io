(() => {
  const panel = document.getElementById('sky-panel');
  const list = document.getElementById('paper-list');
  const controls = document.querySelectorAll('.view-switch button');
  const stars = [...panel.querySelectorAll('.star')];
  const papers = new Map([...list.querySelectorAll('[data-paper]')].map(p => [p.dataset.paper, p]));
  const edges = [];
  const detail = document.getElementById('star-detail');
  let data = JSON.parse(document.getElementById('citation-data').textContent);
  let selected = stars.find(star => star.classList.contains('prize')) || stars[0];
  let mapOpen = location.hash === '#galaxy';

  function cited(star) {
    const n = data.papers[star.dataset.key]?.count;
    return n == null ? siteText('Citations not reported', '未显示引用数')
      : siteText(`${n} ${n === 1 ? 'citation' : 'citations'}`, `被引 ${n} 次`);
  }

  function select(star) {
    if (!star) return;
    selected = star;
    const work = papers.get(star.dataset.key);
    const link = work.querySelector('h3 a');
    const label = panel.querySelector(`.sky-legend [data-topic="${star.dataset.topic}"]`);
    detail.querySelector('.star-topic').textContent = label.textContent;
    detail.querySelector('.star-topic').dataset.topic = star.dataset.topic;
    detail.querySelector('.star-title').textContent = link.textContent;
    detail.querySelectorAll('a').forEach(a => { a.href = link.href; });
    const venue = work.querySelector('.venue').cloneNode(true);
    const award = venue.querySelector('.distinction, .award');
    award?.remove();
    const venueLine = detail.querySelector('.star-venue');
    venueLine.textContent = venue.textContent.trim();
    if (award) {
      const emphasis = document.createElement('span');
      emphasis.textContent = award.textContent.trim();
      venueLine.append(emphasis);
    }
    detail.querySelector('.star-finding').textContent = work.querySelector('.finding').textContent;
    detail.querySelector('.star-count').textContent = cited(star);
    for (const item of stars) item.setAttribute('aria-pressed', item === star);
    for (const { a, b, line } of edges) {
      line.style.display = a.hidden || b.hidden ? 'none' : '';
      line.classList.toggle('highlight', a === star || b === star);
    }
  }

  for (const [i, star] of stars.entries()) {
    // Unpositioned new records get a deterministic place until curated.
    star.dataset.x ||= 12 + (i % 4) * 25;
    star.dataset.y ||= 10 + Math.floor(i / 4) * (80 / Math.ceil(stars.length / 4));
    star.style.left = `${star.dataset.x}%`;
    star.style.top = `${star.dataset.y}%`;
    star.addEventListener('focus', () => select(star));
    star.addEventListener('click', () => select(star));
    star.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse') select(star);
    });
  }
  const byName = new Map(stars.map(s => [s.querySelector('.star-name').textContent, s]));
  for (const a of stars) {
    for (const name of a.dataset.related.split('|')) {
      const b = byName.get(name);
      if (!b) continue;
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', a.dataset.x);
      line.setAttribute('y1', a.dataset.y);
      line.setAttribute('x2', b.dataset.x);
      line.setAttribute('y2', b.dataset.y);
      panel.querySelector('.edges').append(line);
      edges.push({ a, b, line });
    }
  }

  function render() {
    list.hidden = mapOpen;
    controls.forEach(button => button.setAttribute('aria-pressed', (button.dataset.view === 'galaxy') === mapOpen));
    for (const star of stars) {
      const work = papers.get(star.dataset.key);
      star.hidden = work.hidden;
      const count = data.papers[star.dataset.key]?.count;
      star.classList.toggle('unreported', count == null);
      star.style.setProperty('--diameter', `${Math.min(32, 10 + 2.75 * Math.sqrt(count ?? 0))}px`);
      star.setAttribute('aria-label', `${work.querySelector('h3').textContent} · ${cited(star)}`);
    }
    const next = !selected?.hidden ? selected : stars.find(star => !star.hidden);
    panel.hidden = !mapOpen || !next;
    if (!panel.hidden) select(next);
  }
  controls.forEach(button => button.addEventListener('click', () => {
    mapOpen = button.dataset.view === 'galaxy';
    const url = new URL(location.href);
    url.hash = mapOpen ? 'galaxy' : '';
    history.replaceState(history.state, '', url);
    render();
  }));
  window.addEventListener('hashchange', () => {
    mapOpen = location.hash === '#galaxy';
    render();
  });
  document.addEventListener('library:filter', render);
  document.addEventListener('site:citations', event => {
    data = event.detail;
    render();
  });
  render();
})();
