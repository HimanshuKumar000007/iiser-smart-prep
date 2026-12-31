(() => {
  // The four static articles remain readable with native disclosures without JS.
  // State belongs to each article. No scores, storage, timers or network calls.
  function setupQuestion(article) {
    const choices = [...article.querySelectorAll('input[type=radio]')];
    const answer = article.dataset.answer;
    const controls = article.querySelector('.study-controls');
    const check = controls.querySelector('.check-answer');
    const clear = controls.querySelector('.clear-answer');
    const retry = controls.querySelector('.retry-answer');
    const hint = controls.querySelector('.answer-hint');
    const solution = article.querySelector('.sample-solution');
    const feedback = article.querySelector('.answer-feedback');
    const next = article.parentNode.querySelector('.sample-next');

    function selectionChanged() {
      const empty = !choices.some(choice => choice.checked);
      check.disabled = clear.disabled = empty;
      hint.setAttribute('aria-hidden', String(!empty));
    }

    function reset() {
      for (const choice of choices) {
        choice.checked = choice.disabled = false;
        choice.parentNode.removeAttribute('data-result');
      }
      feedback.textContent = '';
      solution.open = false;
      solution.hidden = retry.hidden = next.hidden = true;
      clear.hidden = check.hidden = hint.hidden = false;
      article.removeAttribute('data-checked');
      selectionChanged();
      choices[0].focus();
    }

    function review() {
      const selected = choices.find(choice => choice.checked);
      if (!selected || article.hasAttribute('data-checked')) return;
      const correct = selected.value === answer;
      article.dataset.checked = correct ? 'right' : 'wrong';
      for (const choice of choices) {
        choice.disabled = true;
        if (choice.value === answer) choice.parentNode.dataset.result = '✓ Correct';
        else if (choice === selected) choice.parentNode.dataset.result = '× Your choice';
      }
      const result = correct
        ? 'Correct. You chose ' + answer + '. '
        : 'You chose ' + selected.value + '. The correct answer is ' + answer + '. ';
      feedback.textContent = result + selected.dataset.feedback;
      solution.hidden = retry.hidden = next.hidden = false;
      solution.open = true;
      check.hidden = clear.hidden = hint.hidden = true;
      // Let native focus reveal the control in a single scroll operation.
      retry.focus();
    }

    article.addEventListener('change', selectionChanged);
    check.addEventListener('click', review);
    clear.addEventListener('click', reset);
    retry.addEventListener('click', reset);
    selectionChanged();
    solution.hidden = true;
    controls.hidden = false;
  }

  function setupSubjects(surface) {
    const list = surface.querySelector('[role=tablist]');
    const tabs = [...list.querySelectorAll('[role=tab]')];
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    const next = surface.querySelector('.sample-next');
    function select(index) {
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      if (next) next.hidden = !panels[index].hasAttribute('data-checked');
    }

    tabs.forEach((tab, i) => {
      const panel = panels[i];
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', event => {
        const last = tabs.length - 1;
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
        // In a 2 × 2 picker move vertically within the current column.
        const step = tabs[0].offsetTop === tabs[1].offsetTop &&
          tabs[1].offsetTop !== tabs[2].offsetTop ? 2 : 1;
        const indices = {
          ArrowLeft: i === 0 ? last : i - 1, ArrowRight: i === last ? 0 : i + 1,
          ArrowUp: (i - step + tabs.length) % tabs.length, ArrowDown: (i + step) % tabs.length,
          Home: 0, End: last,
        };
        event.preventDefault();
        select(indices[event.key]);
        tabs[indices[event.key]].focus();
      });
    });
    select(0);
    surface.classList.add('is-interactive');
    list.hidden = false;
  }

  document.querySelectorAll('.study-sample[data-answer]').forEach(setupQuestion);
  document.querySelectorAll('[data-study-tabs]').forEach(setupSubjects);
})();
