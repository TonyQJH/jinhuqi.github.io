(() => {
  const landscape = document.querySelector('.landscape');
  const terrain = landscape.querySelector('.terrain');
  const path = landscape.querySelector('.route');
  const control = landscape.querySelector('.motion-toggle');
  const dialog = document.getElementById('home-galaxy');
  const stage = dialog.querySelector('.galaxy-stage');
  const content = dialog.querySelector('.galaxy-content');
  const panel = dialog.querySelector('#sky-panel');
  const canvas = dialog.querySelector('.stardust');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let visible = true;
  let frame;
  try { paused = localStorage.getItem('jq-motion') === 'off'; } catch {}

  function reset() {
    cancelAnimationFrame(frame);
    terrain.style.transform = '';
  }
  function synchronize() {
    const stop = paused || reduced.matches || !visible || document.hidden || dialog.open;
    control.setAttribute('aria-pressed', paused);
    landscape.classList.toggle('still', stop);
    if (stop) {
      path.pauseAnimations();
      reset();
    } else {
      path.unpauseAnimations();
    }
  }
  control.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('jq-motion', paused ? 'off' : 'on'); } catch {}
    synchronize();
  });
  reduced.addEventListener('change', synchronize);
  document.addEventListener('visibilitychange', synchronize);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      synchronize();
    }).observe(landscape);
  }
  synchronize();

  landscape.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || landscape.classList.contains('still')) return;
    if (event.target.closest('.galaxy-launch')) return reset();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = landscape.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - .5;
      const y = (event.clientY - box.top) / box.height - .5;
      terrain.style.transform = `rotateX(${-6*y}deg) rotateY(${8*x}deg) translate(${x*9}px, ${y*6}px)`;
    });
  });
  landscape.addEventListener('pointerleave', reset);
  landscape.addEventListener('focusin', reset);
  landscape.addEventListener('keydown', event => {
    if (event.key === 'Escape') event.target.blur();
  });

  function smooth(start, end, value) {
    const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
    return t * t * (3 - 2 * t);
  }

  // Sample the actual wireframe, then fly each point to a rendered paper.
  // Reading the endpoints again on return accounts for zoom, pan and rotation.
  function makeDust() {
    const image = terrain.querySelector('img');
    const ridge = image.getBoundingClientRect();
    const w = dialog.clientWidth, h = dialog.clientHeight;
    if (!image.naturalWidth || !w || !h || ridge.bottom <= 0 || ridge.top >= h) return;
    const sky = panel.querySelector('.sky').getBoundingClientRect();
    const stars = Array.from(panel.querySelectorAll('.star'), star => {
      const rect = star.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, color: getComputedStyle(star).color };
    }).filter(s => s.x >= sky.left && s.x <= sky.right && s.y >= Math.max(0, sky.top) && s.y <= Math.min(h, sky.bottom));
    if (!stars.length) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const cols = 288, rows = Math.round(cols * image.naturalHeight / image.naturalWidth);
    canvas.width = cols;
    canvas.height = rows;
    ctx.drawImage(image, 0, 0, cols, rows);
    const pixels = ctx.getImageData(0, 0, cols, rows).data;
    const ink = [];
    for (let i = 0; i < pixels.length; i += 4) {
      if ((255 - pixels[i]) * pixels[i + 3] > 4500) ink.push(i / 4);
    }
    if (!ink.length) return;
    const count = Math.min(1600, Math.round(ridge.width * 2.4), ink.length);
    const dust = Array.from({ length: count }, (_, i) => {
      const pixel = ink[Math.floor(i * ink.length / count)];
      const height = Math.floor(pixel / cols) / rows;
      return {
        x: ridge.left + (pixel % cols) / cols * ridge.width,
        y: ridge.top + height * ridge.height,
        dx: (Math.random() - .5) * ridge.width * .6,
        dy: (Math.random() - .65) * ridge.height * .95,
        delay: height * .1 + Math.random() * .12,
        size: .7 + Math.random() ** 3 * 2,
        star: stars[i % stars.length]
      };
    });
    const ratio = Math.min(devicePixelRatio, 2, 2400 / Math.max(w, h));
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    ctx.scale(ratio, ratio);
    const blue = getComputedStyle(landscape).getPropertyValue('--pin');
    return progress => {
      ctx.clearRect(0, 0, w, h);
      const glow = smooth(0, .16, progress) * (1 - smooth(.74, 1, progress));
      for (const p of dust) {
        const t = smooth(p.delay, p.delay + .77, progress);
        const arc = 4 * t * (1 - t);
        const x = p.x + (p.star.x - p.x) * t + p.dx * arc;
        const y = p.y + (p.star.y - p.y) * t + p.dy * arc;
        ctx.fillStyle = progress < .16 + p.delay ? blue : p.star.color;
        ctx.globalAlpha = glow * Math.min(1, p.size * .7);
        ctx.fillRect(x, y, p.size, p.size);
        if (p.size > 2.4) {
          ctx.globalAlpha *= arc * .6;
          ctx.fillRect(x - 3, y + 1, 9, .8);
          ctx.fillRect(x + 1, y - 3, .8, 9);
        }
      }
    };
  }

  let opener, paint, transition;
  let progress = 0, returning = false;
  function clearTransition() {
    cancelAnimationFrame(transition);
    paint = null;
    canvas.hidden = true;
    canvas.width = canvas.height = 0;
    panel.inert = false;
    landscape.style.opacity = '';
    stage.style.opacity = '';
    content.style.opacity = '';
    content.style.transform = '';
  }

  // Reverse from the current frame if the visitor presses Escape mid-flight.
  function changeScene(opening) {
    cancelAnimationFrame(transition);
    const start = progress, goal = opening ? 1 : 0;
    if (!paused && !reduced.matches && !paint) {
      try { paint = makeDust(); } catch { /* The map also works without readable image pixels. */ }
    }
    const begin = performance.now();
    canvas.hidden = false;
    panel.inert = true;
    function draw(time) {
      const elapsed = Math.max(0, time - begin);
      progress = opening ? Math.min(1, start + elapsed / 1150) : Math.max(0, start - elapsed / 900);
      if (!paint || reduced.matches || progress === goal) {
        progress = goal;
        clearTransition();
        if (!opening) dialog.close();
        return;
      }
      const reveal = smooth(.53, .96, progress);
      landscape.style.opacity = 1 - smooth(.02, .28, progress);
      stage.style.opacity = smooth(.06, .48, progress);
      content.style.opacity = reveal;
      content.style.transform = `scale(${.9 + .1 * reveal})`;
      paint(progress);
      transition = requestAnimationFrame(draw);
    }
    draw(begin);
  }

  function enter(event) {
    if (event.currentTarget.matches('a') && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    if (dialog.open) return;
    opener = event.currentTarget;
    returning = false;
    dialog.showModal();
    stage.scrollTop = 0;
    synchronize();
    dialog.dispatchEvent(new CustomEvent('galaxy:open', { detail: { paused } }));
    changeScene(true);
  }
  function leave() {
    if (!dialog.open || returning) return;
    returning = true;
    changeScene(false);
  }
  document.querySelectorAll('[aria-controls="home-galaxy"]').forEach(el => el.addEventListener('click', enter));
  dialog.querySelector('.galaxy-return').addEventListener('click', leave);
  stage.addEventListener('click', event => { if (event.target === stage) leave(); });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    event.preventDefault();
    leave();
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); leave(); });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    progress = 0;
    if (paint) clearTransition();
    synchronize();
    opener?.focus({ preventScroll: true });
  });
})();
