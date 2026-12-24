(() => {
  const panel = document.getElementById('sky-panel');
  const dialog = panel.closest('dialog');
  const list = document.getElementById('paper-list');
  const controls = document.querySelectorAll('.view-switch button');
  const sky = panel.querySelector('.sky');
  const plane = panel.querySelector('.sky-plane');
  const groups = [...panel.querySelectorAll('.cluster')];
  const focusButtons = panel.querySelectorAll('[data-focus]');
  const stars = [...panel.querySelectorAll('.star')];
  const papers = new Map([...document.querySelectorAll('#paper-list [data-paper]')].map(p => [p.dataset.paper, p]));
  const edges = [];
  const detail = document.getElementById('star-detail');
  const pointers = new Map();
  let data = JSON.parse(document.getElementById('citation-data').textContent);
  const featured = stars.find(star => star.classList.contains('prize')) || stars[0];
  let selected = featured;
  let highlight = 'all';
  let dragging = false;

  function title({ dataset: paper }) {
    return siteText(paper.title, paper.titleZh || paper.title);
  }

  function distinction({ dataset: { award } }) {
    if (award === 'Best Paper Award') return siteText(award, '最佳论文奖');
    if (award === 'Oral') return siteText(award, '口头报告');
    return award;
  }

  function cited(star) {
    const n = data.papers[star.dataset.key]?.count;
    return n == null ? siteText('Citations not reported', '未显示引用数')
      : siteText(`${n} ${n === 1 ? 'citation' : 'citations'}`, `被引 ${n} 次`);
  }

  function select(star) {
    if (!star) return;
    selected = star;
    const paper = star.dataset;
    const label = panel.querySelector(`.sky-legend [data-topic="${star.dataset.topic}"] .topic-label`);
    detail.querySelector('.star-topic').textContent = label.textContent;
    detail.querySelector('.star-topic').dataset.topic = star.dataset.topic;
    detail.querySelector('.star-title').textContent = title(star);
    detail.querySelectorAll('a').forEach(a => { a.href = paper.url; });
    const venueLine = detail.querySelector('.star-venue');
    venueLine.textContent = paper.venue;
    if (paper.award) {
      const emphasis = document.createElement('span');
      emphasis.textContent = distinction(star);
      venueLine.append(emphasis);
    }
    detail.querySelector('.star-finding').textContent = siteText(paper.finding, paper.findingZh || paper.finding);
    detail.querySelector('.star-count').textContent = cited(star);
    for (const item of stars) item.setAttribute('aria-pressed', item === star);
    for (const { a, b, line } of edges) {
      const connected = a === star || b === star;
      const muted = a.disabled || b.disabled;
      line.style.display = a.hidden || b.hidden ? 'none' : '';
      line.classList.toggle('highlight', connected && (!muted || highlight === 'prize'));
      line.classList.toggle('muted', muted && !(connected && highlight === 'prize'));
    }
  }

  for (const star of stars) {
    star.addEventListener('focus', () => {
      if (pointers.size) return;
      select(star);
      const bounds = sky.getBoundingClientRect();
      const rect = star.getBoundingClientRect();
      if (rect.left < bounds.left || rect.right > bounds.right ||
          rect.top < bounds.top || rect.bottom + 20 > bounds.bottom) resetView();
    });
    star.addEventListener('click', () => {
      select(star);
      // In the stacked home view a tap would otherwise update a card below the fold.
      if (dialog && matchMedia('(max-width: 54rem)').matches) {
        detail.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'instant' : 'smooth' });
      }
    });
    star.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse' && !star.disabled && !pointers.size) select(star);
    });
  }
  const byName = new Map(stars.map(s => [s.dataset.name, s]));
  for (const a of stars) {
    for (const name of a.dataset.related.split('|')) {
      const b = byName.get(name);
      if (!b) continue;
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      if (a.dataset.topic === b.dataset.topic) line.dataset.topic = a.dataset.topic;
      else line.classList.add('bridge');
      panel.querySelector('.edges').append(line);
      edges.push({ a, b, line });
    }
  }

  // Each cluster has its own local orbit. The text itself never rotates.
  const positions = new Map();
  let clusters = [];
  let phase = 0;
  function draw() {
    for (const { members, x, y, width, height, offset } of clusters) {
      const angle = offset + phase;
      const n = members.length;
      const rx = Math.min(width / 2 - 42, width * .34, 210);
      const ry = Math.min(height / 2 - 62, 138);
      members.forEach((star, i) => {
        let dx = 0, dy = 0;
        if (n > 1 && (width < 245 || n > 7)) {
          // Stagger lanes on narrow screens so labels and touch targets stay apart.
          const lane = i % 2;
          const rows = Math.ceil((n - lane) / 2);
          const stagger = n % 2 === 0 ? 9 : 0;
          const step = Math.min(92, (height - 110 - 2 * stagger) / Math.max(1, Math.ceil(n / 2) - 1));
          dx = (lane ? 1 : -1) * width * .235 + Math.cos(angle + i) * 3;
          dy = (Math.floor(i / 2) - (rows - 1) / 2) * step + (lane ? stagger : -stagger) + Math.sin(angle + i) * 3;
        } else if (n > 1 && !(n >= 4 && i === 0)) {
          const hub = n >= 4 ? 1 : 0;
          const theta = angle + 2 * Math.PI * (i - hub) / (n - hub);
          dx = Math.cos(theta) * rx * (hub ? 1 : .83);
          dy = Math.sin(theta) * ry * (hub ? 1 : .83);
        }
        const point = { x: x + dx, y: y + dy };
        positions.set(star, point);
        star.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
      });
    }
    for (const { a, b, line } of edges) {
      if (a.hidden || b.hidden) continue;
      const start = positions.get(a), end = positions.get(b);
      line.setAttribute('x1', start.x);
      line.setAttribute('y1', start.y);
      line.setAttribute('x2', end.x);
      line.setAttribute('y2', end.y);
    }
  }

  function layout() {
    if (panel.hidden) return;
    const active = groups.filter(group => !group.hidden);
    const cols = active.length === 1 || (active.length === 2 && sky.clientWidth < 500) ? 1 : 2;
    const width = sky.clientWidth / cols;
    const height = sky.clientHeight / Math.ceil(active.length / cols);
    clusters = active.map((group, i) => {
      const members = stars.filter(s => !s.hidden && s.dataset.topic === group.dataset.topic);
      const rank = s => s.classList.contains('prize') ? Infinity : data.papers[s.dataset.key]?.count ?? -1;
      members.sort((a, b) => rank(b) - rank(a));
      const solo = i === active.length - 1 && active.length % cols !== 0;
      const left = solo ? width / 2 : (i % cols) * width;
      const top = Math.floor(i / cols) * height;
      Object.assign(group.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
      return { members, width, height, x: left + width / 2, y: top + height / 2 + 9, offset: i * .85 - .55 };
    });
    draw();
  }

  const motion = panel.querySelector('.orbit-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let rotating = !reduced.matches;
  let inView = true;
  let frame, lastTime;
  function tick(time) {
    const dt = time - lastTime;
    if (dt >= 50) {
      phase += Math.min(dt, 100) * Math.PI / 110000;
      lastTime = time;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function syncMotion() {
    cancelAnimationFrame(frame);
    motion.setAttribute('aria-pressed', rotating);
    if (!rotating || !inView || panel.hidden || document.hidden || pointers.size ||
        sky.querySelector('.star:hover, .star:focus-visible')) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }
  motion.addEventListener('click', () => { rotating = !rotating; syncMotion(); });
  reduced.addEventListener('change', () => { rotating = !reduced.matches; syncMotion(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncMotion();
    }).observe(sky);
  }
  document.addEventListener('visibilitychange', syncMotion);
  for (const event of ['pointerover', 'pointerout', 'focusin', 'focusout']) {
    sky.addEventListener(event, () => queueMicrotask(syncMotion));
  }

  // Pan and zoom a single plane so points, hit areas, edges and titles agree.
  const zoomLabel = panel.querySelector('.zoom-level');
  const zoomButtons = panel.querySelectorAll('[data-zoom]');
  const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));
  let scale = 1, panX = 0, panY = 0;
  function move(x, y, zoom) {
    scale = zoom;
    const extent = Math.max(.08, (scale - 1) / 2 + .17);
    panX = clamp(x, sky.clientWidth * extent);
    panY = clamp(y, sky.clientHeight * extent);
    plane.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`;
    sky.classList.toggle('zoomed', scale > 1);
    zoomLabel.textContent = `${Math.round(scale * 100)}%`;
    zoomButtons.forEach(b => { b.disabled = Number(b.dataset.zoom) > 0 ? scale >= 2.5 : scale <= .8; });
  }
  function resetView() { move(0, 0, 1); }
  function zoomAt(factor, x = 0, y = 0, dx = 0, dy = 0) {
    const zoom = Math.min(2.5, Math.max(.8, scale * factor));
    move(x + dx - (x - panX) * zoom / scale, y + dy - (y - panY) * zoom / scale, zoom);
  }
  panel.querySelector('.reset-view').addEventListener('click', resetView);
  zoomButtons.forEach(button => button.addEventListener('click', () => zoomAt(1.25 ** Number(button.dataset.zoom))));
  sky.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const arrows = { ArrowLeft: [36, 0], ArrowRight: [-36, 0], ArrowUp: [0, 36], ArrowDown: [0, -36] };
    if (e.key === '0') resetView();
    else if (['+', '=', '-'].includes(e.key)) zoomAt(e.key === '-' ? .8 : 1.25);
    else if (arrows[e.key]) move(panX + arrows[e.key][0], panY + arrows[e.key][1], scale);
    else return;
    e.preventDefault();
  });
  function point(e) {
    const bounds = sky.getBoundingClientRect();
    return { x: e.clientX - bounds.left - bounds.width / 2, y: e.clientY - bounds.top - bounds.height / 2 };
  }
  sky.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey || !e.deltaY) return;
    if ((scale <= .8 && e.deltaY > 0) || (scale >= 2.5 && e.deltaY < 0)) return;
    e.preventDefault();
    const { x, y } = point(e);
    zoomAt(Math.exp(-clamp(e.deltaY * (e.deltaMode ? 16 : 1), 120) * .002), x, y);
  }, { passive: false });
  sky.addEventListener('pointerdown', e => {
    if (e.button !== 0 || pointers.size >= 2) return;
    dragging = pointers.size > 0;
    pointers.set(e.pointerId, point(e));
    (e.target.closest('button') || sky).setPointerCapture(e.pointerId);
    syncMotion();
  });
  sky.addEventListener('pointermove', e => {
    const from = pointers.get(e.pointerId);
    if (!from) return;
    const to = point(e);
    const dx = to.x - from.x, dy = to.y - from.y;
    if (!dragging && Math.hypot(dx, dy) < 5) return;
    dragging = true;
    sky.classList.add('panning');
    if (pointers.size === 2) {
      const other = [...pointers.values()].find(p => p !== from);
      const before = Math.hypot(from.x - other.x, from.y - other.y);
      const after = Math.hypot(to.x - other.x, to.y - other.y);
      zoomAt(after / Math.max(1, before), (from.x + other.x) / 2, (from.y + other.y) / 2, dx / 2, dy / 2);
    } else move(panX + dx, panY + dy, scale);
    pointers.set(e.pointerId, to);
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    sky.addEventListener(event, e => {
      if (!pointers.delete(e.pointerId)) return;
      if (!pointers.size) sky.classList.remove('panning');
      syncMotion();
    });
  }
  sky.addEventListener('click', e => {
    if (dragging && e.detail) e.stopPropagation();
  }, true);
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => { layout(); move(panX, panY, scale); }).observe(sky);
  } else window.addEventListener('resize', layout);

  function matches(star, key) {
    if (key === 'prize') return star.classList.contains('prize');
    return key === 'all' || star.dataset.topic === key;
  }
  focusButtons.forEach(button => button.addEventListener('click', () => {
    highlight = highlight === button.dataset.focus ? 'all' : button.dataset.focus;
    resetView();
    render();
  }));

  function render() {
    const mapOpen = dialog ? dialog.open : location.hash === '#galaxy';
    if (list) list.hidden = mapOpen;
    controls.forEach(button => button.setAttribute('aria-pressed', (button.dataset.view === 'galaxy') === mapOpen));
    if (!mapOpen) {
      panel.hidden = true;
      pointers.clear();
      sky.classList.remove('panning');
      syncMotion();
      return;
    }
    // Only the publications page has a filterable list. Both maps carry their own details.
    for (const star of stars) star.hidden = papers.get(star.dataset.key)?.hidden ?? false;
    const visible = stars.filter(star => !star.hidden);
    if (!visible.some(star => matches(star, highlight))) highlight = 'all';
    for (const button of focusButtons) {
      const key = button.dataset.focus;
      const count = visible.filter(star => matches(star, key)).length;
      const number = button.querySelector('.topic-size');
      if (number) number.textContent = count;
      button.disabled = !count;
      button.setAttribute('aria-pressed', highlight === key);
      const group = button.closest('.cluster');
      if (group) {
        group.hidden = !count;
        group.classList.toggle('muted', !visible.some(s => s.dataset.topic === key && matches(s, highlight)));
      }
    }
    for (const star of stars) {
      star.disabled = !matches(star, highlight);
      const count = data.papers[star.dataset.key]?.count;
      star.classList.toggle('unreported', count == null);
      star.style.setProperty('--diameter', `${Math.min(32, 10 + 2.75 * Math.sqrt(count ?? 0))}px`);
      star.setAttribute('aria-label', [title(star), distinction(star), cited(star)].filter(Boolean).join(' · '));
    }
    const next = visible.includes(selected) && !selected.disabled ? selected : visible.find(s => !s.disabled);
    panel.hidden = !next;
    if (!panel.hidden) {
      layout();
      select(next);
    }
    syncMotion();
  }
  if (dialog) {
    dialog.addEventListener('galaxy:open', event => {
      selected = featured;
      highlight = 'all';
      rotating = !reduced.matches && !event.detail.paused;
      resetView();
      render();
    });
    dialog.addEventListener('close', render);
  } else {
    controls.forEach(button => button.addEventListener('click', () => {
      const url = new URL(location.href);
      url.hash = button.dataset.view === 'galaxy' ? 'galaxy' : '';
      history.replaceState(history.state, '', url);
      render();
    }));
    window.addEventListener('hashchange', render);
    document.addEventListener('library:filter', () => { resetView(); render(); });
  }
  document.addEventListener('site:citations', event => {
    data = event.detail;
    render();
  });
  render();
})();
