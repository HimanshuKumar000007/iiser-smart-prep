(() => {
  // Use the actual printable questions. Nothing is graded or persisted.
  const sample = document.querySelector('#sample-paper');
  const items = [...sample.querySelectorAll('.mini-item')];
  const preview = sample.querySelector('.mini-preview');
  const example = sample.querySelector('#mini-example');
  let current = 0;

  function show(index) {
    current = (index + items.length) % items.length;
    const item = items[current];
    const heading = document.createElement('strong');
    heading.textContent = item.parentNode.previousElementSibling.textContent + ' · Question ' + (current + 1);
    example.replaceChildren(heading, ...[...item.children].map(node => node.cloneNode(true)));
    sample.querySelector('#mini-position').textContent = (current + 1) + ' / ' + items.length;
  }

  preview.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  show(0);
  preview.hidden = sample.querySelector('.mini-actions').hidden = false;

  sample.querySelectorAll('[data-open-paper]').forEach(button => {
    button.addEventListener('click', () => {
      const target = sample.querySelector('#mini-' + button.dataset.openPaper);
      target.open = true;
      target.querySelector('summary').focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    });
  });

  // A native details element must be open to participate in print layout.
  // The default print command never includes the answer disclosure.
  let restore;
  window.addEventListener('afterprint', () => restore?.());
  sample.querySelectorAll('[data-print]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      restore?.();
      const target = sample.querySelector('#mini-' + button.dataset.print);
      const wasOpen = target.open;
      restore = () => {
        delete document.body.dataset.miniPrint;
        target.open = wasOpen;
        restore = null;
      };
      target.open = true;
      document.body.dataset.miniPrint = button.dataset.print;
      try {
        window.print();
      } catch (error) {
        restore();
        throw error;
      }
    });
  });

  // Source of truth for the compact view and the drill-down is the static table.
  function setup(panel) {
    const table = panel.querySelector('table');
    const body = table.tBodies[0];
    const rows = [...body.rows];
    const more = panel.querySelector('.expand-history');
    const years = [...table.tHead.rows[0].cells].slice(4,-1);
    const totals = table.tFoot.rows[0].cells;
    const detail = document.createElement('tr');
    detail.className = 'history-detail';
    const cell = detail.insertCell();
    cell.colSpan = table.tHead.rows[0].cells.length;
    let selected;
    function close() {
      detail.remove();
      selected?.setAttribute('aria-expanded','false');
      selected = null;
    }

    for (const row of rows) {
      const [title,count,share,papers] = row.cells;
      papers.dataset.unit = papers.textContent === '1' ? ' paper' : ' papers';
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = title.textContent;
      button.setAttribute('aria-expanded','false');
      button.setAttribute('aria-label',title.textContent + ', year breakdown');
      title.replaceChildren(button);
      button.addEventListener('click', () => {
        const same = selected === button;
        close();
        if (same) return;
        selected = button;
        button.setAttribute('aria-expanded','true');
        const heading = document.createElement('strong');
        heading.textContent = title.textContent + ' · ' + count.textContent + ' of ' +
          totals[1].textContent + ' classified (' + share.textContent + ') · ' +
          papers.textContent + ' of ' + years.length + ' papers';
        const list = document.createElement('ul');
        years.forEach((year,i) => {
          const value = row.cells[4+i].textContent;
          const item = document.createElement('li');
          const yearTitle = document.createElement('b');
          yearTitle.textContent = year.textContent;
          const text = value === '—' ? 'No labels' : value + ' of ' + totals[3+i].textContent;
          item.append(yearTitle, text);
          list.append(item);
        });
        const revise = row.lastElementChild.firstElementChild.cloneNode(true);
        revise.firstChild.textContent = 'Revise ' + title.textContent + ' ';
        const box = document.createElement('div');
        box.append(heading,'Matches out of classified questions each year',list,revise);
        cell.replaceChildren(box);
        row.after(detail);
        panel.querySelector('.history-scroll').scrollLeft = 0;
      });
    }

    if (rows.length > 5) {
      const label = more.firstChild.textContent;
      function expand(all) {
        if (!all) close();
        rows.slice(5).forEach(row => row.hidden = !all);
        more.firstChild.textContent = all ? 'Show fewer chapters ' : label;
        more.setAttribute('aria-expanded', String(all));
      }
      expand(false);
      more.hidden = false;
      more.addEventListener('click', () => {
        const opening = more.getAttribute('aria-expanded') === 'false';
        expand(opening);
        if (opening) rows[5].querySelector('button').focus();
        else more.scrollIntoView({block:'nearest'});
      });
    }

    const matrix = document.createElement('button');
    matrix.type = 'button';
    matrix.className = 'text-link year-view';
    matrix.setAttribute('aria-pressed','false');
    matrix.textContent = 'Compare all years';
    matrix.addEventListener('click', () => {
      const open = panel.classList.toggle('show-matrix');
      matrix.setAttribute('aria-pressed', String(open));
      matrix.textContent = open ? 'Show compact chart' : 'Compare all years';
      panel.querySelector('.history-scroll').scrollLeft = 0;
      close();
    });
    panel.insertBefore(matrix,table.parentNode);
  }
  document.querySelectorAll('.history-panel').forEach(setup);
})();
