(() => {
  const root = document.documentElement;
  const head = document.querySelector('.sp-head');
  const nav = head.querySelector('nav');
  const menu = document.getElementById('mobile-menu');
  const opener = document.getElementById('open-menu');
  const compact = matchMedia('(max-width: 1023px)');
  const groups = [...nav.querySelectorAll('details')];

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
  for (const type of ['click', 'focusin']) {
    document.addEventListener(type, event => closeGroups(event.target.closest('.sp-nav details')));
  }

  // The native dialog owns focus trapping, Escape and focus restoration.
  function placeNav() {
    if (menu.open) menu.close();
    closeGroups();
    if (compact.matches) menu.append(nav);
    else if (nav.parentNode !== head) head.append(nav);
  }
  placeNav();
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

  const tablist = document.querySelector('.sp-tabs');
  const tabs = [...tablist.querySelectorAll('[role=tab]')];
  function selectTab(selected) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute('aria-selected', String(active));
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    }
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      const target = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      selectTab(tabs[target]);
      tabs[target].focus();
    });
  });
  tablist.hidden = false;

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
})();