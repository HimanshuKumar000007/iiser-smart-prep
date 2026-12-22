(() => {
  const root = document.documentElement;
  const head = document.querySelector('.sp-head');
  const nav = head?.querySelector('nav');
  const menu = document.getElementById('mobile-menu');
  const opener = document.getElementById('open-menu');
  const compact = matchMedia('(max-width: 1023px)');

  const year = document.getElementById('copyright-year');
  if (year) year.textContent = new Date().getFullYear();

  // Shared navigation dropdowns & mobile dialog drawer
  if (head && nav && menu && opener) {
    const groups = [...nav.querySelectorAll('details')];
    const closeGroups = except => {
      for (const group of groups) {
        if (group !== except) group.open = false;
      }
    };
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

    const placeNav = () => {
      if (menu.open) menu.close();
      closeGroups();
      if (compact.matches) menu.append(nav);
      else if (nav.parentNode !== head) head.append(nav);
    };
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
    menu.querySelector('button')?.addEventListener('click', () => menu.close());
    menu.addEventListener('click', event => {
      if (event.target !== menu) return;
      const rect = menu.getBoundingClientRect();
      if (
        event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom
      ) menu.close();
    });
    nav.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link) return;
      closeGroups();
      if (menu.open) menu.close();
    });
  }

  // Theme toggle synchronized with homepage & dashboard
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    const syncTheme = () => {
      const next = root.classList.contains('dark') ? 'light' : 'dark';
      themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
      const label = themeBtn.querySelector('span');
      if (label) label.textContent = next === 'dark' ? 'Dark theme' : 'Light theme';
    };
    syncTheme();
    themeBtn.hidden = false;
    themeBtn.addEventListener('click', () => {
      const dark = root.classList.toggle('dark');
      root.classList.toggle('light', !dark);
      root.dataset.theme = dark ? 'dark_premium' : 'light_homepage';
      syncTheme();
      try {
        localStorage.setItem('theme', dark ? 'dark' : 'light');
        localStorage.setItem('dashboard_theme', root.dataset.theme);
      } catch {
        // Theme toggle continues to work without storage.
      }
    });
  }

  // Signed-in CTA state (keeps links crawlable without JS)
  try {
    const token = localStorage.getItem('IAT_TOKEN');
    if (token && token !== 'undefined' && token !== 'null' && !token.startsWith('guest_')) {
      const primary = document.getElementById('roadmap-btn');
      if (primary) {
        primary.href = '/dashboard-react/?returnTo=dashboard';
        primary.firstChild.textContent = 'Open dashboard ';
      }
    }
  } catch {
    // Public page still works when storage is restricted.
  }

  // Interactive hero workspace preview tabs (Plan / Learn / Practise / Analyse)
  const tabList = document.querySelector('[role="tablist"].ft-tabs');
  if (tabList) {
    const tabs = [...tabList.querySelectorAll('[role="tab"]')];
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    const activate = (idx, focus = false) => {
      tabs.forEach((tab, i) => {
        const active = i === idx;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        if (panels[i]) panels[i].hidden = !active;
      });
      if (focus) tabs[idx]?.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(i));
      tab.addEventListener('keydown', event => {
        if (event.key === 'ArrowRight') { event.preventDefault(); activate((i + 1) % tabs.length, true); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); activate((i - 1 + tabs.length) % tabs.length, true); }
        if (event.key === 'Home') { event.preventDefault(); activate(0, true); }
        if (event.key === 'End') { event.preventDefault(); activate(tabs.length - 1, true); }
      });
    });
  }

  // Feature library category filters
  const chips = [...document.querySelectorAll('.ft-chip[data-filter]')];
  const cards = [...document.querySelectorAll('.ft-card[data-cat]')];
  const countEl = document.getElementById('ft-result-count');
  if (chips.length && cards.length) {
    const applyFilter = cat => {
      let shown = 0;
      chips.forEach(chip => chip.setAttribute('aria-pressed', String(chip.dataset.filter === cat)));
      cards.forEach(card => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (countEl) {
        countEl.textContent = shown === cards.length
          ? 'Showing all ' + shown + ' tools'
          : 'Showing ' + shown + ' of ' + cards.length + ' tools';
      }
    };
    chips.forEach(chip => {
      chip.addEventListener('click', () => applyFilter(chip.dataset.filter));
    });
  }
})();
