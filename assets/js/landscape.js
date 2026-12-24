(() => {
  const landscape = document.querySelector('.landscape');
  const terrain = landscape.querySelector('.terrain');
  const path = landscape.querySelector('.route');
  const control = landscape.querySelector('.motion-toggle');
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
    const stop = paused || reduced.matches || !visible || document.hidden;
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
    if (event.pointerType !== 'mouse' || paused || reduced.matches) return;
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
})();
