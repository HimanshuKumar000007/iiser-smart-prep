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
  // Show the control only when the repeating animation can be stopped.
  const hero = document.querySelector('.sp-hero');
  const motion = hero.querySelector('.motion-toggle');
  motion.hidden = false;
  hero.classList.add('motion-on');
  motion.addEventListener('click', () => {
    const playing = hero.classList.toggle('motion-on');
    motion.setAttribute('aria-label', playing ? 'Pause animation' : 'Play animation');
  });

  // Keep all preview content in the document for readers without JS.
  for (const set of document.querySelectorAll('.tab-set, .dash-demo')) {
    const tablist = set.querySelector('[role=tablist]');
    const tabs = [...tablist.querySelectorAll('[role=tab]')];
    function selectTab(selected) {
      for (const tab of tabs) {
        const active = tab === selected;
        tab.tabIndex = active ? 0 : -1;
        tab.setAttribute('aria-selected', String(active));
        const panel = byId(tab.getAttribute('aria-controls'));
        panel.setAttribute('aria-labelledby', tab.id);
        panel.removeAttribute('aria-label');
        panel.classList.toggle('inactive', !active);
        panel.inert = !active;
      }
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectTab(tab));
      tab.addEventListener('keydown', event => {
        const vertical = tablist.getAttribute('aria-orientation') === 'vertical';
        const target = {
          [vertical ? 'ArrowUp' : 'ArrowLeft']: (index + tabs.length - 1) % tabs.length,
          [vertical ? 'ArrowDown' : 'ArrowRight']: (index + 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1
        }[event.key];
        if (target === undefined) return;
        event.preventDefault();
        selectTab(tabs[target]);
        tabs[target].focus();
      });
    });
    selectTab(tabs[0]);
    tablist.hidden = false;
  }

  // The plan is illustrative. It never reads or changes a student's study records.
  const dashboard = document.querySelector('.dash-demo');
  const topics = dashboard.querySelector('.dash-tabs');
  const stacked = matchMedia('(max-width: 940px)');
  function orientTabs() {
    topics.setAttribute('aria-orientation', stacked.matches ? 'horizontal' : 'vertical');
  }
  orientTabs();
  stacked.addEventListener('change', orientTabs);
  for (const button of dashboard.querySelectorAll('[data-view]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      const tab = byId(button.dataset.view);
      tab.click();
      tab.focus();
    });
  }

  const tasks = [...dashboard.querySelectorAll('.dash-tasks input')];
  function showPlan() {
    const remaining = tasks.filter(task => !task.checked);
    const minutes = remaining.reduce((total, task) => total + Number(task.dataset.minutes), 0);
    byId('dash-progress').textContent = remaining.length
      ? (tasks.length - remaining.length) + ' of ' + tasks.length + ' done · ' + minutes + ' min left'
      : 'All ' + tasks.length + ' tasks complete';
  }
  for (const task of tasks) {
    task.disabled = false;
    task.addEventListener('change', showPlan);
  }
  byId('dash-reset').hidden = false;
  byId('dash-reset').addEventListener('click', () => {
    for (const task of tasks) task.checked = false;
    showPlan();
  });
  showPlan();

  // This sampler owns only its DOM. It has no runner, persistence or network calls.
  function setupPractice() {
    const quiz = byId('quiz');
    const questions = [...quiz.querySelectorAll('.question')];
    const subjects = [...quiz.querySelectorAll('.choice-bar button')];
    const status = byId('quiz-status');
    let current = 0;
    function show(index) {
      current = index;
      questions.forEach((q, i) => {
        q.hidden = i !== index;
        subjects[i].setAttribute('aria-pressed', String(i === index));
      });
      status.textContent = 'Question ' + (index + 1) + ' of 4. ' + questions[index].querySelector('legend').textContent;
    }
    subjects.forEach((button, i) => button.addEventListener('click', () => show(i)));
    // The portrait links also target the original HTML questions without scripting.
    for (const link of document.querySelectorAll('.portrait .prompt')) {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const index = questions.indexOf(byId(link.hash.slice(1)));
        if (index < 0) return;
        event.preventDefault();
        show(index);
        subjects[index].focus({ preventScroll: true });
        quiz.scrollIntoView({ block: 'center' });
      });
    }
    questions.forEach((q, i) => {
      const mark = q.querySelector('.mark');
      mark.hidden = false;
      mark.addEventListener('click', () => {
        const marked = mark.getAttribute('aria-pressed') !== 'true';
        mark.setAttribute('aria-pressed', String(marked));
        mark.textContent = marked ? 'Marked for review' : 'Mark for review';
        subjects[i].querySelector('span').textContent = marked ? 'Review' : '';
      });
      q.querySelector('.solution').hidden = true;
      q.addEventListener('change', () => {
        q.querySelector('.feedback').textContent = '';
        q.querySelector('.solution').hidden = true;
      });
    });
    byId('check').addEventListener('click', () => {
      const q = questions[current];
      const answer = q.querySelector('input:checked');
      const feedback = q.querySelector('.feedback');
      if (!answer) {
        feedback.textContent = 'Choose an answer first.';
        q.querySelector('input').focus();
        return;
      }
      const correct = answer.value === q.dataset.answer;
      const expected = q.querySelectorAll('label')[Number(q.dataset.answer)].textContent.trim();
      feedback.textContent = (correct ? 'Correct. ' : 'Incorrect. The correct answer is ') + expected + '.';
      const solution = q.querySelector('.solution');
      solution.hidden = false;
      solution.open = true;
      solution.querySelector('summary').textContent = 'Explanation';
    });
    byId('next').addEventListener('click', () => {
      show((current + 1) % questions.length);
      subjects[current].focus();
    });
    byId('reset').addEventListener('click', () => {
      for (const q of questions) {
        q.querySelectorAll('input').forEach(input => { input.checked = false; });
        q.querySelector('.feedback').textContent = '';
        q.querySelector('.solution').hidden = true;
        q.querySelector('.solution').open = false;
        q.querySelector('.mark[aria-pressed=true]')?.click();
      }
      show(0);
      status.textContent = 'Practice reset. Question 1 of 4.';
      subjects[0].focus();
    });
    const initial = questions.findIndex(q => '#' + q.id === location.hash);
    show(Math.max(0, initial));
    quiz.querySelector('.choice-bar').hidden = false;
    quiz.querySelector('.quiz-actions').hidden = false;
  }
  setupPractice();

  const subject = byId('subject');
  const chapter = byId('chapter');
  const drills = [...document.querySelectorAll('#drill-list li')];
  function filterDrills() {
    let count = 0;
    for (const item of drills) {
      item.hidden = (subject.value !== 'all' && item.dataset.subject !== subject.value) ||
        (chapter.value !== 'all' && item.dataset.test !== chapter.value);
      if (!item.hidden) count++;
    }
    byId('drill-status').textContent = count + (count === 1 ? ' sample.' : ' samples.') +
      ' Each link opens its section of the library.';
  }
  function updateTopics() {
    chapter.length = 1;
    for (const item of drills) {
      if (subject.value === 'all' || item.dataset.subject === subject.value) {
        chapter.add(new Option(item.querySelector('b').textContent, item.dataset.test));
      }
    }
    filterDrills();
  }
  subject.addEventListener('change', updateTopics);
  chapter.addEventListener('change', filterDrills);
  updateTopics();
  byId('filters').hidden = false;

  // The library owns confirmation and authorization. Never write an attempt here.
  const selected = '/mock_test/full_mock_test_homepage?pendingMock=1';
  const signup = '/login?mode=signup&redirect=' + encodeURIComponent(selected);
  function hasToken() {
    const token = localStorage.getItem('IAT_TOKEN')?.trim();
    return Boolean(token && token !== 'null' && token !== 'undefined');
  }
  function updateAccountLinks() {
    let signedIn = false;
    try { signedIn = hasToken(); } catch { /* keep public links */ }
    for (const link of document.querySelectorAll('.sp-login')) {
      link.href = signedIn ? '/dashboard-react/' : '/login';
      link.textContent = signedIn ? 'Dashboard' : 'Log in';
    }
  }
  updateAccountLinks();
  window.addEventListener('pageshow', updateAccountLinks);
  window.addEventListener('storage', updateAccountLinks);

  function notify(message) {
    if (menu.open) menu.close();
    closeGroups();
    document.getElementById('notice-reason').textContent = message;
    document.getElementById('mock-notice').showModal();
  }
  function selectFreeMock(event) {
    event.preventDefault();
    try {
      const signedIn = hasToken();
      const previous = localStorage.getItem('CURRENT_MOCK');
      const type = localStorage.getItem('CURRENT_MOCK_TYPE');
      // Login clears local progress. Don't send a signed-out student with saved work
      // through it, or change the selection beneath a different running paper.
      if (!signedIn && Object.keys(localStorage).some(key => key.startsWith('IAT_SESSION_'))) {
        return notify('This browser has a saved attempt. Signing in here could clear it. Use another browser for Mock 01 to keep that progress safe.');
      }
      if (previous && (previous !== '1' || (type && type !== 'FULL')) &&
          localStorage.getItem('IAT_SESSION_' + (type || 'FULL') + '_' + previous)) {
        return notify('You have another mock in progress. Finish that attempt before switching to Mock 01.');
      }
      localStorage.setItem('CURRENT_MOCK', '1');
      try {
        localStorage.setItem('CURRENT_MOCK_TYPE', 'FULL');
      } catch (error) {
        if (previous === null) localStorage.removeItem('CURRENT_MOCK');
        else localStorage.setItem('CURRENT_MOCK', previous);
        throw error;
      }
      location.assign(signedIn ? selected : signup);
    } catch {
      notify('Allow site storage in this browser to save your mock selection, then try again.');
    }
  }
  document.querySelectorAll('[data-free-mock]').forEach(link => {
    link.addEventListener('click', selectFreeMock);
  });

  const instStage = document.getElementById('institutes-stage');
  const instTrack = document.getElementById('institutes-track');
  if (instStage && instTrack) {
    const instGroup = instTrack.querySelector('.institutes-group');
    const reducedInst = matchMedia('(prefers-reduced-motion: reduce)');
    let cloneGroup = null;

    function warmInstituteImages(root) {
      root.querySelectorAll('img[loading="lazy"]').forEach(img => {
        img.loading = 'eager';
      });
    }

    function syncInstMarquee() {
      if (!instGroup) return;
      if (reducedInst.matches) {
        if (cloneGroup) {
          cloneGroup.remove();
          cloneGroup = null;
        }
        instStage.classList.remove('is-marquee');
        return;
      }
      warmInstituteImages(instGroup);
      if (!cloneGroup) {
        cloneGroup = instGroup.cloneNode(true);
        cloneGroup.setAttribute('aria-hidden', 'true');
        cloneGroup.querySelectorAll('a').forEach(link => {
          link.setAttribute('tabindex', '-1');
        });
        cloneGroup.querySelectorAll('img').forEach(img => {
          img.alt = '';
          img.loading = 'eager';
        });
        instTrack.append(cloneGroup);
      }
      instStage.classList.add('is-marquee');
    }

    syncInstMarquee();
    reducedInst.addEventListener('change', syncInstMarquee);
  }
})();
