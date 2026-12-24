(() => {
  const share = document.querySelector('[data-share]');
  const url = share.dataset.share;
  const status = document.querySelector('.share-status');
  const dialog = document.getElementById('qr-view');
  document.getElementById('expand-code').addEventListener('click', event => {
    event.preventDefault();
    dialog.showModal();
  });
  document.addEventListener('site:language', () => { status.textContent = ''; });
  share.addEventListener('click', async () => {
    status.textContent = '';
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Jinhu Qi · 齐金虎', url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = siteText('Card link copied.', '名片链接已复制。');
    } catch {
      status.textContent = `${siteText('Copy this link:', '请复制链接：')} ${url}`;
    }
  });
})();
