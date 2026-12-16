(() => {
  const root = document.documentElement;
  const header = document.getElementById('site-header');
  const head = document.querySelector('.sp-head');
  const nav = head?.querySelector('nav');
  const menu = document.getElementById('mobile-menu');
  const opener = document.getElementById('open-menu');
  const compact = matchMedia('(max-width: 1023px)');
  const mobileFooter = matchMedia('(max-width: 760px)');

  const year = document.getElementById('copyright-year');
  if (year) year.textContent = new Date().getFullYear();

  // ── Sticky header scroll state ──────────────────────────────────────────
  if (header) {
    const syncScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
  }

  // ── Desktop dropdown menus & mobile drawer ──────────────────────────────
  if (nav && menu && opener && head) {
    const groups = [...nav.querySelectorAll('details')];
    const headEnd = head.querySelector('.sp-head-end');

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
        group.querySelector('a')?.focus();
      });
      group.addEventListener('keydown', event => {
        if (!group.open || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return;
        const links = [...group.querySelectorAll('.sp-list a')];
        const idx = links.indexOf(document.activeElement);
        if (idx === -1) return;
        event.preventDefault();
        const next = event.key === 'ArrowDown'
          ? (idx + 1) % links.length
          : (idx - 1 + links.length) % links.length;
        links[next]?.focus();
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
      if (menu.open && nav.contains(event.target)) return;
      closeGroups(event.target.closest('.sp-nav details'));
    });

    function placeNav() {
      if (menu.open) menu.close();
      closeGroups();
      if (compact.matches) {
        menu.append(nav);
      } else if (nav.parentNode !== head) {
        head.insertBefore(nav, headEnd || null);
      }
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
      if (compact.matches) opener.focus();
    });
    menu.querySelector('#close-menu')?.addEventListener('click', () => menu.close());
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
      if (link.getAttribute('href')?.startsWith('#')) {
        const target = document.getElementById(link.hash.slice(1));
        if (target) {
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
        }
      }
    });
  }

  // ── Responsive footer groups (always open without JS / on desktop) ──────
  const footGroups = [...document.querySelectorAll('footer .foot-group')];
  function syncFooterGroups() {
    for (const group of footGroups) {
      group.open = !mobileFooter.matches;
      const sum = group.querySelector('summary');
      if (sum) sum.tabIndex = mobileFooter.matches ? 0 : -1;
    }
  }
  if (footGroups.length) {
    syncFooterGroups();
    mobileFooter.addEventListener('change', syncFooterGroups);
    footGroups.forEach(group => {
      const sum = group.querySelector('summary');
      sum?.addEventListener('click', event => {
        if (!mobileFooter.matches) event.preventDefault();
      });
    });
  }

  // ── Theme toggle ────────────────────────────────────────────────────────
  const theme = document.getElementById('themeToggleBtn');
  if (theme) {
    const syncTheme = () => {
      const next = root.classList.contains('dark') ? 'light' : 'dark';
      theme.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    };
    syncTheme();
    theme.addEventListener('click', () => {
      const dark = root.classList.toggle('dark');
      root.classList.toggle('light', !dark);
      root.dataset.theme = dark ? 'dark_premium' : 'light_homepage';
      syncTheme();
      try {
        localStorage.setItem('theme', dark ? 'dark' : 'light');
        localStorage.setItem('dashboard_theme', root.dataset.theme);
      } catch {}
    });
  }

  // ── Safe account-aware links (never overrides external destinations) ────
  function hasToken() {
    const token = localStorage.getItem('IAT_TOKEN')?.trim();
    return Boolean(token && token !== 'null' && token !== 'undefined');
  }
  function syncAccountLinks() {
    let signedIn = false;
    try { signedIn = hasToken(); } catch {}
    document.querySelectorAll('.sp-login').forEach(link => {
      link.href = signedIn ? '/dashboard-react/' : '/login';
      link.textContent = signedIn ? 'Dashboard' : 'Log in';
    });
    document.querySelectorAll('[data-cta-dest]').forEach(link => {
      if (!link.dataset.loginHref) link.dataset.loginHref = link.getAttribute('href') || '';
      const dest = link.dataset.ctaDest || '';
      link.href = signedIn && dest.startsWith('/dashboard-react/') ? dest : link.dataset.loginHref;
    });
    document.querySelectorAll('[data-complete-lesson]').forEach(link => {
      if (link.hasAttribute('data-cta-dest')) return;
      const cid = link.dataset.completeLesson || '';
      if (!/^(phy|chem|math|bio)_[a-z0-9_]+$/.test(cid)) return;
      const dest = '/dashboard-react/index.html?chapter=' + encodeURIComponent(cid);
      link.href = signedIn ? dest : '/login?redirect=' + encodeURIComponent(dest);
    });
    const lessons = document.querySelector('[data-lessons]');
    if (lessons) {
      lessons.href = signedIn
        ? '/dashboard-react/index.html?returnTo=smart_lessons'
        : '/login?mode=signup&redirect=' + encodeURIComponent('/dashboard-react/index.html?returnTo=smart_lessons');
    }
  }
  syncAccountLinks();
  window.addEventListener('pageshow', syncAccountLinks);
  window.addEventListener('storage', syncAccountLinks);

  // ── Free Mock 01 guard (preserves existing behaviour) ───────────────────
  const selectedMock = '/mock_test/full_mock_test_homepage?pendingMock=1';
  const signupMock = '/login?mode=signup&redirect=' + encodeURIComponent(selectedMock);
  const notice = document.getElementById('mock-notice');
  function notify(message) {
    if (menu?.open) menu.close();
    if (!notice) return;
    document.getElementById('notice-reason').textContent = message;
    notice.showModal();
  }
  document.querySelectorAll('[data-free-mock]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      try {
        const signedIn = hasToken();
        const previous = localStorage.getItem('CURRENT_MOCK');
        const type = localStorage.getItem('CURRENT_MOCK_TYPE');
        if (!signedIn && Object.keys(localStorage).some(key => key.startsWith('IAT_SESSION_'))) {
          return notify('This browser has a saved attempt. Signing in here could clear it. Use another browser for Mock 01 to keep that progress safe.');
        }
        if (previous && (previous !== '1' || (type && type !== 'FULL')) &&
            localStorage.getItem('IAT_SESSION_' + (type || 'FULL') + '_' + previous)) {
          return notify('You have another mock in progress. Finish that attempt before switching to Mock 01.');
        }
        localStorage.setItem('CURRENT_MOCK', '1');
        try { localStorage.setItem('CURRENT_MOCK_TYPE', 'FULL'); } catch (err) {
          if (previous === null) localStorage.removeItem('CURRENT_MOCK');
          else localStorage.setItem('CURRENT_MOCK', previous);
          throw err;
        }
        location.assign(signedIn ? selectedMock : signupMock);
      } catch {
        notify('Allow site storage in this browser to save your mock selection, then try again.');
      }
    });
  });
})();
