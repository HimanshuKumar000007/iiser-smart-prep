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

  function track(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }

  // ── Header navigation & mobile dialog ───────────────────────────────────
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
    if (link.getAttribute('href')?.startsWith('#')) {
      const target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    }
  });

  // ── Theme toggle ────────────────────────────────────────────────────────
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
    } catch {}
  });

  // ── Safe chapter-specific auth deep-linking (allowlist only) ────────────
  const ALLOWED_CHAPTER_IDS = new Set([
    ...[...document.querySelectorAll('[data-complete-lesson]')].map(el => el.dataset.completeLesson)
  ].filter(id => /^(phy|chem|math|bio)_[a-z0-9_]+$/.test(id || '')));

  function hasToken() {
    const token = localStorage.getItem('IAT_TOKEN')?.trim();
    return Boolean(token && token !== 'null' && token !== 'undefined');
  }

  function safeDashboardLessonUrl(chapterId, signedIn) {
    if (!ALLOWED_CHAPTER_IDS.has(chapterId)) {
      return signedIn
        ? '/dashboard-react/index.html?returnTo=smart_lessons'
        : '/login?redirect=' + encodeURIComponent('/dashboard-react/index.html?returnTo=smart_lessons');
    }
    const dest = '/dashboard-react/index.html?chapter=' + encodeURIComponent(chapterId);
    return signedIn ? dest : '/login?redirect=' + encodeURIComponent(dest);
  }

  function updateAccountLinks() {
    let signedIn = false;
    try { signedIn = hasToken(); } catch {}
    document.querySelectorAll('[data-complete-lesson]').forEach(link => {
      link.href = safeDashboardLessonUrl(link.dataset.completeLesson, signedIn);
    });
    const lessons = document.querySelector('[data-lessons]');
    if (lessons) {
      lessons.href = signedIn
        ? '/dashboard-react/index.html?returnTo=smart_lessons'
        : '/login?mode=signup&redirect=' + encodeURIComponent('/dashboard-react/index.html?returnTo=smart_lessons');
    }
    document.querySelectorAll('.sp-login').forEach(link => {
      link.href = signedIn ? '/dashboard-react/' : '/login';
      link.textContent = signedIn ? 'Dashboard' : 'Log in';
    });
  }
  updateAccountLinks();
  window.addEventListener('pageshow', updateAccountLinks);
  window.addEventListener('storage', updateAccountLinks);

  // Free Mock 01 guard (preserves existing behavior)
  const selectedMock = '/mock_test/full_mock_test_homepage?pendingMock=1';
  const signupMock = '/login?mode=signup&redirect=' + encodeURIComponent(selectedMock);
  function notify(message) {
    if (menu.open) menu.close();
    closeGroups();
    document.getElementById('notice-reason').textContent = message;
    document.getElementById('mock-notice').showModal();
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

  // ── Phase B: Hero notebook carousel (prev/next, keyboard, touch swipe) ──
  const sample = document.getElementById('sample');
  const nbPages = [...sample.querySelectorAll('.sn-page')];
  const pager = sample.querySelector('.sn-pager');
  const nbCounter = pager.querySelector('[aria-live]');
  let nbIndex = 0;

  function showNbSlide(index) {
    nbIndex = (index + nbPages.length) % nbPages.length;
    nbPages.forEach((page, i) => { page.hidden = i !== nbIndex; });
    nbCounter.lastChild.textContent = (nbIndex + 1) + ' / ' + nbPages.length;
  }
  pager.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => showNbSlide(nbIndex + Number(btn.dataset.shift)));
  });
  sample.addEventListener('keydown', event => {
    if (event.target.closest('button, a')) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); showNbSlide(nbIndex + 1); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); showNbSlide(nbIndex - 1); }
  });
  let touchStartX = null;
  sample.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') touchStartX = event.clientX;
  });
  sample.addEventListener('pointerup', event => {
    if (touchStartX === null) return;
    const dx = event.clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) >= 42) showNbSlide(nbIndex + (dx < 0 ? 1 : -1));
  });
  pager.hidden = false;

  // ── Phase C: Functional 5-format showcase (tablist + arrow nav) ─────────
  const tabs = [...document.querySelectorAll('.sn-modes [role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const showcase = document.getElementById('format-showcase');

  function activateTab(index, shouldFocus = false) {
    const nextIdx = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const selected = i === nextIdx;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    if (shouldFocus) tabs[nextIdx].focus();
    track('select_format_preview', { format: tabs[nextIdx].dataset.format });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      activateTab(i, false);
      const rect = showcase.getBoundingClientRect();
      if (rect.top < 0 || rect.top > innerHeight * 0.65) {
        showcase.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
    });
    tab.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') { event.preventDefault(); activateTab(i + 1, true); }
      else if (event.key === 'ArrowLeft') { event.preventDefault(); activateTab(i - 1, true); }
      else if (event.key === 'Home') { event.preventDefault(); activateTab(0, true); }
      else if (event.key === 'End') { event.preventDefault(); activateTab(tabs.length - 1, true); }
    });
  });

  // Concept Map node inspector (allowlisted public summary only)
  const cmapSummaries = {
    si: '<strong>SI Base Units:</strong> 7 base units anchored to invariant constants (c, h, &Delta;&nu;<sub>Cs</sub>, e, k<sub>B</sub>, N<sub>A</sub>, K<sub>cd</sub>), plus radian and steradian as dimensionless supplementary units.',
    sig: '<strong>Significant Figures:</strong> Leading zeros never count; trailing zeros after a decimal point do. Round an exact trailing 5 to the nearest even digit.',
    dim: '<strong>Dimensions:</strong> Express quantities via [M], [L], [T], [A], [K], [mol], [cd]. Verify [LHS] = [RHS] term by term, noting dimensionless pure numbers cannot be recovered.',
    err: '<strong>Error Analysis:</strong> Absolute errors add in sums/differences; maximum relative errors always add in products, quotients and powers (&Delta;Z/Z = p&Delta;A/A + q&Delta;B/B).',
    inst: '<strong>Instruments:</strong> Vernier least count = 1 MSD / n; Screw gauge least count = Pitch / N. Always subtract the signed zero error from the observed reading.'
  };
  const cmapBtns = [...document.querySelectorAll('.sn-cmap-nodes button')];
  const cmapDetail = document.getElementById('cmap-detail');
  cmapBtns.forEach(btn => btn.addEventListener('click', () => {
    cmapBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    cmapDetail.innerHTML = cmapSummaries[btn.dataset.node] || '';
  }));

  // Signed-out practice quizzes (hero notebook + showcase)
  const quizConfigs = {
    notebook: {
      correct: 'b',
      feedbackEl: document.getElementById('sn-feedback'),
      chapterId: 'phy_motion_plane',
      map: {
        a: 'Only the vertical component becomes zero. Horizontal velocity stays constant.',
        b: 'Correct! Horizontal speed stays at 20 cos 60° = 10 m/s.',
        c: 'That is the initial vertical speed. At the peak only the horizontal component remains.',
        d: 'That is the launch speed. Resolve it into horizontal and vertical components first.'
      }
    },
    showcase: {
      correct: 'b',
      feedbackEl: document.getElementById('sc-feedback'),
      chapterId: 'phy_units',
      map: {
        a: 'Frequency (s⁻¹) and angular velocity (rad·s⁻¹) both carry dimension [T⁻¹].',
        b: 'Correct! Plane angle (radian) and solid angle (steradian) are pure ratios with dimension [M⁰ L⁰ T⁰] yet carry SI units.',
        c: 'Strain and refractive index are dimensionless, but they have no SI unit.',
        d: 'Relative density and dielectric constant are dimensionless ratios without SI units.'
      }
    }
  };
  document.querySelectorAll('[data-quiz]').forEach(group => {
    const cfg = quizConfigs[group.dataset.quiz];
    if (!cfg) return;
    const buttons = [...group.querySelectorAll('button')];
    buttons.forEach(btn => btn.addEventListener('click', () => {
      const ok = btn.value === cfg.correct;
      buttons.forEach(other => {
        other.setAttribute('aria-pressed', String(other === btn));
        other.dataset.state = other === btn ? (ok ? 'correct' : 'wrong') : '';
      });
      cfg.feedbackEl.textContent = cfg.map[btn.value];
      cfg.feedbackEl.dataset.state = ok ? 'correct' : 'wrong';
      track('answer_sample_question', { chapter_id: cfg.chapterId, is_correct: ok });
    }));
  });

  // ── Phase D, E & F: Subject cards, grouped library & topic search ───────
  const cards = [...document.querySelectorAll('.sn-subject')];
  const results = document.getElementById('results');
  const subjectSections = [...results.querySelectorAll('.sn-group')];
  const search = document.getElementById('searchInput');
  const clearIcon = document.getElementById('sn-search-clear');
  const toolbar = document.querySelector('.sn-tools');
  const summary = document.getElementById('sn-summary');
  const reset = document.getElementById('sn-reset');
  const emptyMsg = document.getElementById('sn-empty');

  const normalize = text => (text || '').toLowerCase()
    .replace(/['’]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

  const searchIndex = subjectSections.map(section => {
    const subjectLabel = section.querySelector('h3').textContent.replace(/chapters|units|guides/ig, '').trim();
    const units = [...section.querySelectorAll('.sn-unit')].map(unitEl => {
      const rows = [...unitEl.querySelectorAll('.sn-row')].map(row => {
        const title = row.querySelector('.sn-row-title').textContent.trim();
        const desc = row.querySelector('.sn-row-desc').textContent.trim();
        const rawKeywords = (row.dataset.keywords || '').split(',').map(s => s.trim()).filter(Boolean);
        const coreNorm = normalize([subjectLabel, section.id === 'maths' ? 'maths' : '', title, desc].join(' '));
        const kwEntries = rawKeywords.map(k => ({ raw: k, norm: normalize(k) }));
        const fullNorm = coreNorm + ' ' + kwEntries.map(k => k.norm).join(' ');
        return {
          row,
          matchEl: row.querySelector('.sn-match-topic'),
          coreNorm,
          kwEntries,
          fullNorm
        };
      });
      return { unitEl, rows };
    });
    return { section, units };
  });

  let activeSubject = '';
  let searchTimer = null;

  function render(selected = '') {
    activeSubject = selected;
    const rawQuery = search.value;
    const query = normalize(rawQuery);
    const words = query ? query.split(' ') : [];
    clearIcon.hidden = !rawQuery.length;

    let totalMatches = 0;
    searchIndex.forEach(({ section, units }, i) => {
      const expanded = selected === section.id;
      cards[i].setAttribute('aria-expanded', String(expanded));
      let sectionMatches = 0;

      units.forEach(({ unitEl, rows }) => {
        let unitMatches = 0;
        rows.forEach(({ row, matchEl, coreNorm, kwEntries, fullNorm }) => {
          const hit = expanded || (query && words.every(w => fullNorm.includes(w)));
          row.hidden = !hit;
          if (hit) {
            unitMatches++;
            if (query && !words.every(w => coreNorm.includes(w))) {
              const matchedKw = kwEntries.find(k => words.some(w => k.norm.includes(w)));
              if (matchedKw) {
                matchEl.textContent = 'Matches topic: ' + matchedKw.raw;
                matchEl.hidden = false;
              } else {
                matchEl.hidden = true;
              }
            } else {
              matchEl.hidden = true;
            }
          } else {
            matchEl.hidden = true;
          }
        });
        unitEl.hidden = !unitMatches;
        sectionMatches += unitMatches;
      });

      section.hidden = !sectionMatches;
      totalMatches += sectionMatches;
    });

    toolbar.hidden = !query && !selected;
    emptyMsg.hidden = !(query && totalMatches === 0);
    reset.textContent = selected ? 'Close' : 'Clear';
    if (selected) {
      summary.textContent = selected === 'biology'
        ? '10 unit notes + 8 guides available'
        : totalMatches + ' chapters available';
    } else if (query) {
      summary.textContent = totalMatches
        ? totalMatches + (totalMatches === 1 ? ' matching chapter' : ' matching chapters')
        : '0 matching chapters';
    } else {
      summary.textContent = '';
    }
  }

  function changeLocation(hash) {
    history.replaceState(null, '', location.pathname + location.search + hash);
  }

  function selectSubject(id, scroll) {
    search.value = '';
    render(id);
    if (scroll) document.getElementById('chapters').scrollIntoView({ behavior: 'auto' });
  }

  function readLocation() {
    const id = location.hash.slice(1);
    if (subjectSections.some(s => s.id === id)) {
      selectSubject(id, true);
    } else if (id === 'chapters' || !id) {
      selectSubject('', false);
    } else if (id === 'format-showcase' || id === 'page-quiz') {
      if (id === 'page-quiz') activateTab(tabs.findIndex(t => t.dataset.format === 'quiz'));
      showcase.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }

  cards.forEach(card => card.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const collapse = card.getAttribute('aria-expanded') === 'true';
    const id = collapse ? '' : card.hash.slice(1);
    changeLocation(collapse ? '#chapters' : card.hash);
    selectSubject(id, false);
    if (!collapse) {
      track('select_subject', { subject: id });
      if (toolbar.getBoundingClientRect().bottom > innerHeight - 140) {
        toolbar.scrollIntoView({ block: 'start' });
      }
    }
  }));

  search.addEventListener('input', () => {
    if (location.hash !== '#chapters') changeLocation('#chapters');
    render('');
    clearTimeout(searchTimer);
    const q = normalize(search.value).slice(0, 40);
    if (q.length >= 2) {
      searchTimer = setTimeout(() => track('search_chapters', { query_term: q }), 500);
    }
  });
  search.addEventListener('keydown', event => {
    if (event.key === 'Escape' && search.value) {
      event.preventDefault();
      search.value = '';
      render('');
    }
  });
  clearIcon.addEventListener('click', () => {
    search.value = '';
    render('');
    search.focus();
  });
  reset.addEventListener('click', () => {
    const source = cards.find(c => c.getAttribute('aria-expanded') === 'true');
    changeLocation('#chapters');
    selectSubject('', false);
    (source || search).focus();
  });
  window.addEventListener('hashchange', readLocation);
  search.parentElement.hidden = false;
  document.addEventListener('keydown', event => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey ||
        menu.open || document.querySelector('dialog[open]') ||
        event.target.closest('input, textarea, select, [contenteditable]')) return;
    event.preventDefault();
    search.focus();
    search.scrollIntoView({ block: 'center' });
  });

  render('');
  readLocation();

  // ── Analytics (reuses existing GA4 property G-WHHM4FTNHG; no PII) ───────
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-WHHM4FTNHG', { send_page_view: false });
  window.gtag('event', 'page_view', {
    page_title: document.title, page_location: location.href, content_type: 'smart_notes'
  });

  document.querySelectorAll('.sn-row-title, .sn-act-notes').forEach(link => {
    link.addEventListener('click', () => {
      const row = link.closest('.sn-row');
      track('view_note', {
        chapter_id: row?.dataset.chapterId || 'biology_guide',
        note_type: link.pathname.includes('/short-notes/') ? 'short' : 'long'
      });
    });
  });
  document.querySelectorAll('[data-complete-lesson]').forEach(link => {
    link.addEventListener('click', () => {
      track('click_complete_lesson', { chapter_id: link.dataset.completeLesson });
    });
  });
  document.querySelectorAll('[data-signup-cta]').forEach(link => {
    link.addEventListener('click', () => {
      track('start_signup', { cta_location: link.dataset.signupCta });
    });
  });
})();
