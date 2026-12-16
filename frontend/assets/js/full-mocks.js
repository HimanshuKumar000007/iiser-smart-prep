(() => {
  const root = document.documentElement;
  const head = document.querySelector('.sp-head');
  const nav = head.querySelector('nav');
  const menu = document.getElementById('mobile-menu');
  const opener = document.getElementById('open-menu');
  const compact = matchMedia('(max-width: 1023px)');
  const groups = [...nav.querySelectorAll('details')];

  const year = document.getElementById('copyright-year');
  if (year) year.textContent = new Date().getFullYear();

  function closeGroups(except) {
    for (const group of groups) {
      if (group !== except) group.open = false;
    }
  }

  for (const group of groups) {
    const trigger = group.querySelector('summary');
    const sync = () => trigger.setAttribute('aria-expanded', String(group.open));
    sync();
    group.addEventListener('toggle', () => {
      if (group.open) closeGroups(group);
      sync();
    });
    trigger.addEventListener('keydown', event => {
      if (event.key !== 'ArrowDown') return;
      event.preventDefault();
      group.open = true;
      group.querySelector('a').focus();
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const current = groups.find(group => group.open);
    if (!current) return;
    event.preventDefault();
    current.open = false;
    current.querySelector('summary').focus();
  });
  document.addEventListener('click', event => closeGroups(event.target.closest('.sp-nav details')));
  document.addEventListener('focusin', event => {
    // Collapsing a drawer group on pointer focus would move the next control
    // out from under the finger before the click reaches it.
    if (menu.open && nav.contains(event.target)) return;
    closeGroups(event.target.closest('.sp-nav details'));
  });

  // The native dialog owns focus trapping, Escape and focus restoration.
  function placeNav() {
    if (menu.open) menu.close();
    closeGroups();
    if (compact.matches) menu.append(nav);
    else if (nav.parentNode !== head) head.append(nav);
  }
  placeNav();
  opener.hidden = false;
  compact.addEventListener('change', placeNav);
  opener.addEventListener('click', () => {
    menu.showModal();
    menu.scrollTop = 0;
    opener.setAttribute('aria-expanded', 'true');
  });
  menu.addEventListener('close', () => {
    closeGroups();
    opener.setAttribute('aria-expanded', 'false');
  });
  menu.querySelector('button').addEventListener('click', () => menu.close());
  menu.addEventListener('click', event => {
    if (event.target !== menu) return;
    const rect = menu.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) menu.close();
  });
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    closeGroups();
    if (menu.open) menu.close();
    if (link.getAttribute('href').startsWith('#')) {
      const target = document.getElementById(link.hash.slice(1));
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  });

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
      // The current page can still switch themes without storage.
    }
  });

  const byId = id => document.getElementById(id);
  const onClick = (el, fn) => el.addEventListener('click', fn);
  const auth = byId('auth-sheet-overlay');
  const upgrade = byId('upgradeModal');
  const notice = byId('fm-notice');
  const filters = [...document.querySelectorAll('[data-level]')];
  const papers = [...document.querySelectorAll('[data-mock-id]')];
  const launch = byId('fm-launch');
  const panel = byId('fm-selection');
  let current = 1;
  let pro = false;
  let verifying = false;

  // A self-contained sample. No exam storage, submission or timer.
  const subjects = [...document.querySelectorAll('.fm-tabs button')];
  const questions = [...document.querySelectorAll('.fm-question')];
  const dots = [...document.querySelectorAll('.fm-dots i')];
  const next = byId('next-question');
  let shown = 0;
  function showQuestion(index) {
    shown = index;
    subjects.forEach((tab, i) => {
      tab.setAttribute('aria-pressed', String(i === index));
      questions[i].hidden = i !== index;
      dots[i].classList.toggle('current', i === index);
    });
    byId('question-count').textContent = 'Question ' + (index + 1) + ' of ' + subjects.length;
    next.querySelector('span').textContent = index === subjects.length - 1 ? 'Start over' : 'Next question';
  }
  subjects.forEach((tab, index) => {
    onClick(tab, () => showQuestion(index));
    const question = questions[index];
    const options = [...question.querySelectorAll('button')];
    const feedback = question.querySelector('.fm-explain p');
    const key = Number(question.dataset.key);
    options.forEach((option, i) => onClick(option, () => {
      options.forEach((button, j) => {
        button.setAttribute('aria-pressed', String(i === j));
        button.classList.toggle('is-right', j === key);
        button.classList.toggle('is-wrong', i === j && i !== key);
      });
      feedback.querySelector('strong').textContent = i === key ? 'Correct.' : 'Answer ' + 'ABCD'[key] + '.';
      feedback.hidden = false;
      dots[index].classList.add('answered');
    }));
  });
  onClick(next, () => {
    if (shown === subjects.length - 1) {
      for (const option of document.querySelectorAll('.fm-options button')) {
        option.classList.remove('is-right', 'is-wrong');
        option.setAttribute('aria-pressed', 'false');
      }
      for (const explanation of document.querySelectorAll('.fm-explain p')) explanation.hidden = true;
      for (const dot of dots) dot.classList.remove('answered');
    }
    showQuestion((shown + 1) % subjects.length);
    subjects[shown].focus({ preventScroll: true });
  });

  function notify(message) {
    byId('notice-text').textContent = message;
    if (!notice.open) notice.showModal();
  }
  function protectSavedWork() {
    try {
      if (!getValidStoredToken() && Object.keys(localStorage).some(key => key.startsWith('IAT_SESSION_'))) {
        notify('Signing in on this browser could clear a saved attempt. Finish that attempt or sign in on a different browser.');
        return false;
      }
      const type = localStorage.getItem('CURRENT_MOCK_TYPE') || 'FULL';
      const active = localStorage.getItem('CURRENT_MOCK');
      if (type !== 'FULL' && active && localStorage.getItem('IAT_SESSION_' + type + '_' + active)) {
        notify('A shorter test is in progress. Finish that attempt before switching to a full mock.');
        return false;
      }
      return true;
    } catch {
      notify('Allow site storage in this browser to select a paper and save your progress.');
      return false;
    }
  }
  function canSwitchTo(id) {
    if (!protectSavedWork()) return false;
    const other = normalizeMockId(localStorage.getItem('CURRENT_MOCK'));
    if (other && other !== id && hasAttempt(other)) {
      notify('Full Mock ' + String(other).padStart(2, '0') + ' has an unfinished attempt. Resume that paper before switching tests.');
      return false;
    }
    return true;
  }
  function openAuthSheet(id) {
    if (!protectSavedWork()) return;
    pendingAuthMockId = normalizeMockId(id);
    byId('auth-sheet-desc').textContent = id === 1
      ? 'Full Mock 01 is free. Log in or create an account to take the test and save your result.'
      : id ? 'Log in to check your Pro Pass for Full Mock ' + String(id).padStart(2, '0') + '.'
        : 'Log in to manage your SmartPrep plan.';
    auth.showModal();
  }
  function openUpgradeModal() { upgrade.showModal(); }
  function closeUpgradeModal() { upgrade.close(); }
  for (const dialog of [auth, upgrade, notice]) {
    onClick(dialog, event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  }

  function hasAttempt(id) {
    try { return Boolean(localStorage.getItem('IAT_SESSION_FULL_' + id)); }
    catch { return false; }
  }
  function selectPaper(id) {
    current = id;
    const choice = papers[id - 1];
    const number = choice.textContent;
    const allowed = id === 1 || pro;
    const saved = hasAttempt(id);
    for (const item of papers) {
      item.setAttribute('aria-pressed', String(item === choice));
      item.tabIndex = item === choice ? 0 : -1;
    }
    byId('fm-level').textContent = choice.dataset.difficulty;
    byId('fm-access').textContent = id === 1 ? 'Free' : pro ? 'Unlocked' : 'Pro';
    panel.classList.toggle('fm-locked', !allowed);
    byId('selected-title').textContent = 'IAT Full Mock ' + number;
    byId('fm-summary').textContent = saved
      ? 'This browser has a saved attempt. Reopen the paper to return to your answers.'
      : id === 1 ? 'Start with a full paper to see how you pace yourself across all four subjects.'
      : { Easy: 'Give yourself time to check your calculations and avoid losing marks to slips.',
          Medium: 'Practise moving between subjects and leave time to revisit marked questions.',
          Hard: 'Decide which questions to tackle first and which to save for a second pass.' }[choice.dataset.difficulty];
    launch.querySelector('span').textContent = !allowed ? 'Unlock mock ' + number
      : saved ? 'Resume Mock ' + number : id === 1 ? 'Start Free Mock Test' : 'Start Mock ' + number;
    byId('fm-clock').textContent = !allowed ? 'Included in the IAT 2027 Pro Pass.'
      : saved ? 'The original timer keeps running.' : 'The timer starts when the test opens.';
  }
  function filterPapers(level, preferred) {
    for (const filter of filters) filter.setAttribute('aria-pressed', String(filter.dataset.level === level));
    for (const paper of papers) paper.hidden = level !== 'all' && paper.dataset.difficulty !== level;
    const matches = papers.filter(paper => !paper.hidden);
    byId('pro-filter-count').textContent = matches.length + ' tests';
    selectPaper(papers[preferred - 1].hidden ? Number(matches[0].dataset.mockId) : preferred);
  }
  for (const chip of filters) onClick(chip, () => filterPapers(chip.dataset.level, current));
  const palette = document.querySelector('.fm-papers');
  palette.addEventListener('keydown', event => {
    const visible = papers.filter(paper => !paper.hidden);
    const from = visible.indexOf(event.target);
    if (from < 0 || event.altKey || event.ctrlKey || event.metaKey) return;
    const columns = getComputedStyle(palette).gridTemplateColumns.split(' ').length;
    const position = {
      ArrowLeft: from - 1, ArrowRight: from + 1,
      ArrowUp: from - columns, ArrowDown: from + columns,
      Home: 0, End: visible.length - 1
    }[event.key];
    if (position === undefined) return;
    event.preventDefault();
    const target = visible[position];
    if (!target) return;
    selectPaper(Number(target.dataset.mockId));
    target.focus();
  });
  for (const paper of papers) onClick(paper, () => {
    selectPaper(Number(paper.dataset.mockId));
    if (matchMedia('(max-width: 799px)').matches && panel.getBoundingClientRect().bottom > innerHeight) panel.scrollIntoView({ block: 'center' });
  });
  onClick(launch, () => startMock(current));
  for (const link of document.querySelectorAll('[data-free-mock]')) {
    onClick(link, event => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      startMock(1);
    });
  }
  // Entitlement is always checked against the server before launching a Pro paper.
  async function fetchPlan(token) {
    try {
      const response = await fetch('https://api.iisersmartprep.space/api/me', {
        headers: { Authorization: 'Bearer ' + token }
      });
      if (!response.ok || token !== getValidStoredToken()) return null;
      const user = await response.json();
      try { localStorage.setItem('IAT_PLAN', user.plan); } catch {}
      return user;
    } catch { return null; }
  }
  function setAccess(verified) {
    pro = verified;
    byId('pro-banner').hidden = verified;
    const status = byId('pro-series-status');
    status.textContent = verified ? 'Pro Pass active · All 45 tests unlocked' : 'Free mock 01 · Pro mocks 02–45';
    if (papers.some(paper => paper.classList.contains('has-save'))) status.append(' · Gold dot = saved attempt');
    selectPaper(current);
  }
  function unlockUI() { setAccess(true); }
  async function startMock(raw) {
    const id = normalizeMockId(raw);
    if (!id || verifying || !canSwitchTo(id)) return;
    const token = getValidStoredToken();
    if (!token) return openAuthSheet(id);
    if (id !== 1) {
      verifying = true;
      launch.setAttribute('aria-busy', 'true');
      const user = await fetchPlan(token);
      verifying = false;
      launch.removeAttribute('aria-busy');
      if (!user) return notify('We couldn’t verify your plan. Check your connection or sign in again, then retry.');
      setAccess(user.plan === 'PRO');
      if (!pro) return openUpgradeModal();
      if (!canSwitchTo(id)) return;
    }
    try {
      localStorage.setItem('CURRENT_MOCK', String(id));
      localStorage.setItem('CURRENT_MOCK_TYPE', 'FULL');
    } catch {
      return notify('Allow site storage to save the selected paper.');
    }
    location.assign('/mock_test/start_test');
  }
  function updateAccountLinks() {
    const signedIn = !!getValidStoredToken();
    for (const link of document.querySelectorAll('.sp-login')) {
      link.href = signedIn ? '/dashboard-react/' : '/login';
      link.textContent = signedIn ? 'Dashboard' : 'Log in';
    }
    const first = document.querySelector('.fm-copy [data-free-mock] span');
    first.textContent = signedIn && hasAttempt(1) ? 'Resume Mock 01' : 'Start Free Mock Test';
    for (const paper of papers) paper.classList.toggle('has-save', signedIn && hasAttempt(paper.dataset.mockId));
  }
  async function init() {
    updateAccountLinks();
    const token = getValidStoredToken();
    const user = token ? await fetchPlan(token) : null;
    setAccess(user?.plan === 'PRO');
    const pending = handlePendingReturn(user);
    if (pending) {
      filterPapers('all', pending);
    } else {
      let last;
      try { last = localStorage.getItem('CURRENT_MOCK_TYPE') === 'FULL' && normalizeMockId(localStorage.getItem('CURRENT_MOCK')); } catch {}
      if (token && last && hasAttempt(last) && current === 1 && !papers[0].hidden) filterPapers('all', last);
    }
  }
  window.addEventListener('pageshow', event => { if (event.persisted) init(); });
  window.addEventListener('storage', event => {
    if (event.key === 'IAT_TOKEN' || event.key === null) init();
  });
  Object.assign(window, { hasAttempt, startMock, openAuthSheet, openUpgradeModal, closeUpgradeModal, unlockUI });
  init();
})();
