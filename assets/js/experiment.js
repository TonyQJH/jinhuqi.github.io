(() => {
  const dialog = document.getElementById('experiment');
  const dates = dialog.querySelectorAll('time');
  const choices = dialog.querySelectorAll('.answer');
  const feedback = dialog.querySelector('.feedback');
  const swap = dialog.querySelector('[data-swap]');
  const restart = dialog.querySelector('[data-restart]');
  const result = dialog.querySelector('.lab-result');
  let swapped = false;

  function beginRound(reverse) {
    swapped = reverse;
    const feb = siteText('Feb 11', '2 月 11 日');
    const jun = siteText('Jun 30', '6 月 30 日');
    dates[0].textContent = reverse ? jun : feb;
    dates[1].textContent = reverse ? feb : jun;
    dialog.classList.toggle('swapped', reverse);
    for (const button of choices) {
      button.disabled = false;
      button.classList.remove('correct', 'wrong');
    }
    result.hidden = swap.hidden = true;
    feedback.textContent = reverse ? siteText('The dates have switched. Answer the same question again.', '日期已交换。请再回答一次相同的问题。') : '';
    dialog.scrollTop = 0;
    if (dialog.open) choices[0].focus({ preventScroll: true });
  }

  choices.forEach(button => button.addEventListener('click', () => {
    const answer = swapped ? '5' : '6';
    const right = button.value === answer;
    for (const choice of choices) {
      choice.disabled = true;
      if (choice.value === answer) choice.classList.add('correct');
    }
    if (!right) button.classList.add('wrong');
    feedback.textContent = siteText(
      `${right ? 'Correct.' : 'Not quite.'} February came first: ${answer} oz per scoop.`,
      `${right ? '答对了。' : '再看看时间。'}2 月更早，当时每勺用 ${answer} 盎司。`
    );
    swap.hidden = swapped;
    result.hidden = !swapped;
    (swapped ? restart : swap).focus({ preventScroll: true });
    (swapped ? result : swap).scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }));
  swap.addEventListener('click', () => beginRound(true));
  restart.addEventListener('click', () => beginRound(false));

  function show() {
    if (dialog.open) return;
    beginRound(false);
    dialog.showModal();
  }
  document.querySelectorAll('[data-experiment]').forEach(button => button.addEventListener('click', show));
  function openFromLink() { if (location.hash === '#experiment') show(); }
  window.addEventListener('hashchange', openFromLink);
  dialog.addEventListener('close', () => {
    if (location.hash === '#experiment') history.replaceState(null, '', location.pathname + location.search);
  });
  openFromLink();
})();
