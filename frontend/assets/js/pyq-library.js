(() => {
  // smart-notes-shell handles the shared navigation, mock guard and account links.
  // Keep the homepage theme contract without initialising its interactive demos.
  // The shared trigger focuses the first link. Keep that same key event from
  // also advancing the newly focused link in the parent details handler.
  document.querySelectorAll('.sp-nav summary').forEach(trigger => {
    trigger.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' && event.defaultPrevented) event.stopPropagation();
    });
  });

  const root = document.documentElement;
  const theme = document.getElementById('themeToggleBtn');
  function syncTheme() {
    const next = root.classList.contains('dark') ? 'light' : 'dark';
    theme.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    theme.querySelector('span').textContent = next === 'dark' ? 'Dark theme' : 'Light theme';
  }
  syncTheme();
  theme.hidden = false;
  theme.addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    root.classList.toggle('light', !dark);
    root.dataset.theme = dark ? 'dark_premium' : 'light_homepage';
    syncTheme();
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
      localStorage.setItem('dashboard_theme', root.dataset.theme);
    } catch {
      // Switching still works for this visit.
    }
  });

  // The public list is the only source of preview metadata and valid year IDs.
  const papers = [...document.querySelectorAll('#paper-library .paper-row')];
  const coverLink = document.getElementById('cover-link');
  let index = 0;
  function turnPage(step) {
    index = (index + step + papers.length) % papers.length;
    const paper = papers[index];
    const year = paper.id.slice(4);
    document.getElementById('cover-year').textContent = year;
    document.getElementById('cover-count').textContent = paper.querySelector('.paper-count').textContent;
    document.getElementById('cover-access').textContent = paper.querySelector('.paper-access').textContent;
    document.getElementById('cover-position').textContent = (index + 1) + ' / ' + papers.length;
    coverLink.href = '#' + paper.id;
    coverLink.setAttribute('aria-label', 'View paper for IAT ' + year);
  }
  document.getElementById('prev-paper').addEventListener('click', () => turnPage(-1));
  document.getElementById('next-paper').addEventListener('click', () => turnPage(1));
  document.querySelector('.cover-picker').hidden = false;

  // Keep native fragment navigation and history, even for direct arrivals from the guide.
  let highlightTimer;
  function highlightYear() {
    clearTimeout(highlightTimer);
    papers.forEach(row => row.classList.remove('is-selected'));
    const selected = papers.find(row => '#' + row.id === location.hash);
    if (!selected) return;
    selected.classList.add('is-selected');
    highlightTimer = setTimeout(() => selected.classList.remove('is-selected'), 2600);
  }
  window.addEventListener('pageshow', highlightYear);
  window.addEventListener('hashchange', highlightYear);

  const dialog = document.getElementById('authSheet');
  const proceed = document.getElementById('access-continue');
  const account = document.getElementById('access-account');
  const plans = document.getElementById('access-plans');

  function openAccess(link) {
    const chapters = link.dataset.chapters;
    const subject = chapters || link.dataset.subject;
    const row = link.closest('.paper-row') || papers.find(paper => '#' + paper.id === link.hash);
    if (!subject && !row) return;
    const tab = chapters ? ':chapters' : subject ? ':subjects' : '';
    const dashboard = '/dashboard-react/?returnTo=pyqs' + tab;
    const selection = subject || 'IAT ' + row.id.slice(4);
    const free = !subject && row.querySelector('.paper-access.free');
    const access = free ? 'Free with a SmartPrep account.' : 'This practice requires Pro Pass.';
    // A local session is only a navigation hint. The dashboard and API decide access.
    let signedIn = false;
    try {
      const token = localStorage.getItem('IAT_TOKEN')?.trim();
      signedIn = Boolean(token && token !== 'null' && token !== 'undefined');
    } catch { /* Offer the normal login flow. */ }

    document.getElementById('access-title').textContent = selection + (subject ? ' practice' : ' Question Paper');
    const note = document.getElementById('access-note');
    const step = chapters
      ? 'Filter Chapters by ' + subject + ' in the dashboard, then choose a chapter.'
      : 'Choose ' + selection + ' in the dashboard to set up your practice.';
    if (signedIn) {
      note.textContent = access + ' ' + step;
      proceed.href = dashboard;
      proceed.textContent = 'Open PYQ library';
    } else {
      // Login retains a same-origin fragment. The dashboard supports a tab, not a year parameter.
      const next = encodeURIComponent(subject ? dashboard : '/pyqs/pyq#' + row.id);
      note.textContent = access + (subject
        ? ' Log in to continue. ' + step
        : ' After signing in, you’ll return to ' + selection + ' here. Choose it in the dashboard to begin.');
      proceed.href = '/login?mode=' + (free ? 'signup' : 'login') + '&redirect=' + next;
      proceed.textContent = free ? 'Create free account' : 'Log in';
      account.href = '/login?mode=' + (free ? 'login' : 'signup') + '&redirect=' + next;
      account.textContent = free ? 'Log in' : 'Create an account';
    }
    account.hidden = signedIn;
    plans.hidden = Boolean(free);
    dialog.showModal();
  }

  document.querySelectorAll('[data-practise], [data-subject], [data-chapters]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      // The closing action becomes a normal dashboard link for returning visitors.
      if (link.pathname === '/dashboard-react/') return;
      event.preventDefault();
      openAccess(link);
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target.closest('a')) dialog.close();
  });

  // The shared shell owns the signed-in destination. Match its label on page
  // restore and cross-tab changes without adding any access checks here.
  const reviewStart = document.getElementById('review-start');
  const startPaper = document.getElementById('start-paper');
  const copy = document.getElementById('start-copy');
  const guestCopy = copy.textContent;
  function labelActions() {
    const returning = startPaper.pathname === '/dashboard-react/';
    reviewStart.querySelector('span').textContent = returning ? 'Open dashboard' : 'Start preparing free';
    startPaper.querySelector('span').textContent = returning ? 'Open PYQ library' : 'Start the free 2017 paper';
    copy.textContent = returning
      ? 'Choose IAT 2017 in the dashboard to start the free paper. Review one mistake before your next attempt.'
      : guestCopy;
  }
  labelActions();
  window.addEventListener('pageshow', labelActions);
  window.addEventListener('storage', labelActions);

  // Enhance the five static sections in place. Their DOM order also gives the
  // phone layout a disclosure directly under each step, without moving focus.
  const flow = document.querySelector('.prep-flow');
  const headings = [...flow.querySelectorAll('h3')];
  const controls = headings.map(heading => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-controls', heading.nextElementSibling.id);
    button.append(...heading.children);
    heading.append(button);
    return button;
  });

  function chooseStep(index) {
    controls.forEach((button, i) => {
      button.setAttribute('aria-expanded', String(i === index));
      // One step stays open, as in a single-select accordion.
      button.setAttribute('aria-disabled', String(i === index));
      headings[i].nextElementSibling.hidden = i !== index;
    });
  }

  controls.forEach((button, i) => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-expanded') === 'true') return;
      chooseStep(i);
      const rect = button.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom > window.innerHeight - 60) {
        button.scrollIntoView({block:'start',behavior:'instant'});
      }
    });
    button.addEventListener('keydown', event => {
      const last = controls.length - 1;
      const target = {ArrowUp: i ? i - 1 : last, ArrowDown: i === last ? 0 : i + 1, Home: 0, End: last};
      if (!Object.hasOwn(target,event.key)) return;
      event.preventDefault();
      controls[target[event.key]].focus();
    });
  });
  chooseStep(0);
  flow.classList.add('guided');
})();
