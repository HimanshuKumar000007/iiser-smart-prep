const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const QM_PATH = path.join(FE, 'mock_test', 'quick_mock_homepage.html');
const CONFIG_PATH = path.join(FE, 'mock_test', 'quick_mocks_config.js');
const FULL_START_PATH = path.join(FE, 'mock_test', 'start_test.html');
const SUBJ_START_PATH = path.join(FE, 'mock_test', 'subject-wise-quick-mock-test', 'start_test.html');

function makeNode(tag = 'div') {
  const attrs = {};
  const classes = new Set();
  const listeners = {};
  const node = {
    tagName: tag.toUpperCase(),
    id: '',
    innerHTML: '',
    textContent: '',
    value: '',
    href: '',
    style: {},
    dataset: {},
    className: '',
    offsetParent: {},
    classList: {
      add: (...c) => c.forEach(x => classes.add(x)),
      remove: (...c) => c.forEach(x => classes.delete(x)),
      toggle: (c, f) => (f === undefined ? (classes.has(c) ? (classes.delete(c), false) : (classes.add(c), true)) : (f ? classes.add(c) : classes.delete(c), Boolean(f))),
      contains: c => classes.has(c)
    },
    setAttribute(k, v) {
      attrs[k] = String(v);
      if (k.startsWith('data-')) {
        const dKey = k.slice(5).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
        this.dataset[dKey] = String(v);
      }
    },
    getAttribute(k) { return attrs[k] ?? null; },
    addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
    dispatch(type, evt = {}) { (listeners[type] || []).forEach(fn => fn(evt)); },
    querySelector: () => null,
    querySelectorAll: () => [],
    focus() {}
  };
  return node;
}

function buildQuickMocksHarness(opts = {}) {
  const html = fs.readFileSync(QM_PATH, 'utf8');
  const scriptMatches = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  const appScript = scriptMatches[scriptMatches.length - 1][1];
  const cfgScript = fs.readFileSync(CONFIG_PATH, 'utf8');

  const ids = new Map();
  const ensuredIds = [
    'header', 'headerAuthBtn', 'authSignupLink', 'authLoginLink', 'upgradeLoginBtn',
    'upgradePrimaryBtn', 'upgradeModal', 'authPromptModal', 'proSelectedTest', 'authSelectedTest',
    'statTotalTests', 'statTotalHint', 'statFreeTests', 'statFreeHint', 'statChapters', 'statChapterHint',
    'tabCount-all', 'tabCount-misc', 'tabCount-physics', 'tabCount-chemistry', 'tabCount-math', 'tabCount-biology',
    'accessCount-all', 'accessCount-free', 'accessCount-pro', 'searchInput', 'searchClearBtn',
    'resultsMetaBar', 'resultsCountText', 'expandVisibleBtn', 'resetFiltersBtn',
    'quickMocksSection', 'quickMocksTitle', 'quickMocksGrid', 'topicsList', 'emptyState',
    'pendingLaunchBanner', 'pendingLaunchTitle', 'pendingLaunchMeta', 'pendingLaunchBtn',
    'studentProgressBar', 'studentProgressPills', 'resumeLatestBtn', 'toast'
  ];
  ensuredIds.forEach(id => {
    const n = makeNode();
    n.id = id;
    ids.set(id, n);
  });

  const filterTabs = ['all', 'misc', 'physics', 'chemistry', 'math', 'biology'].map(f => {
    const t = makeNode('button');
    t.dataset.filter = f;
    if (f === 'all') t.classList.add('active');
    return t;
  });

  const accessPills = ['all', 'free', 'pro'].map(a => {
    const p = makeNode('button');
    p.dataset.access = a;
    if (a === 'all') p.classList.add('active');
    return p;
  });

  const store = { ...(opts.localStorage || {}) };
  const ls = {
    get length() { return Object.keys(store).length; },
    key: i => Object.keys(store)[i] ?? null,
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: k => { delete store[k]; }
  };

  let currentHref = `https://iisersmartprep.space${opts.url || '/mock_test/quick_mock_homepage'}`;
  const historyStack = [];
  const winListeners = {};

  const parsedUrl = new URL(currentHref);
  const loc = {
    hostname: 'iisersmartprep.space',
    pathname: parsedUrl.pathname,
    search: parsedUrl.search,
    hash: parsedUrl.hash,
    get href() { return currentHref; },
    set href(v) { currentHref = v; }
  };

  const sandbox = {
    URL,
    URLSearchParams,
    console,
    setTimeout: (fn) => { if (!opts.deferTimeouts) fn(); return 1; },
    requestAnimationFrame: fn => fn(),
    fetch: opts.fetch || (() => Promise.resolve({ ok: false })),
    localStorage: ls,
    window: {
      location: loc,
      innerWidth: 1280,
      pageYOffset: 0,
      history: {
        pushState(state, _, url) {
          historyStack.push(url);
          const next = new URL('https://iisersmartprep.space' + url);
          loc.pathname = next.pathname;
          loc.search = next.search;
          loc.hash = next.hash;
        },
        replaceState(state, _, url) {
          const next = new URL('https://iisersmartprep.space' + url);
          loc.pathname = next.pathname;
          loc.search = next.search;
          loc.hash = next.hash;
        }
      },
      addEventListener(t, fn) { (winListeners[t] = winListeners[t] || []).push(fn); }
    },
    document: {
      body: { style: {} },
      activeElement: null,
      getElementById: id => ids.get(id) || null,
      querySelectorAll: sel => {
        if (sel === '.filter-tab') return filterTabs;
        if (sel === '.access-pill') return accessPills;
        return [];
      },
      addEventListener() {}
    }
  };
  sandbox.window.window = sandbox.window;
  sandbox.window.localStorage = ls;
  sandbox.history = sandbox.window.history;
  sandbox.location = loc;

  vm.createContext(sandbox);
  vm.runInContext(cfgScript, sandbox);
  vm.runInContext(appScript + '\nwindow.__app = app;', sandbox);

  return { sandbox, app: sandbox.window.__app, ids, filterTabs, accessPills, store, loc, historyStack, winListeners };
}

describe('Quick Mock Test Library — SEO, Inventory, Filtering, Auth & Runner Tests', () => {
  const html = fs.readFileSync(QM_PATH, 'utf8');

  test('SEO metadata, H1, canonical, JSON-LD, crawlable 71 chapters, and pricing integrity', () => {
    const title = html.match(/<title>([^<]+)<\/title>/i)?.[1] || '';
    assert.equal(title, 'IISER IAT Chapter-Wise Mock Tests 2027 | Quick Practice | SmartPrep');

    const desc = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1] || '';
    assert.ok(desc.length >= 120 && desc.length <= 160, `Meta desc length out of 120-160 range: ${desc.length}`);
    assert.match(desc, /319/);
    assert.match(desc, /71/);
    assert.match(desc, /18 free/i);

    assert.match(html, /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/mock_test\/quick_mock_homepage">/i);
    assert.doesNotMatch(html, /<meta\s+name="robots"[^>]*noindex/i);

    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim());
    assert.deepEqual(h1s, ['IISER IAT Quick & Chapter-Wise Mock Tests']);

    const ld = JSON.parse(html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i)[1]);
    assert.deepEqual(ld['@graph'].map(n => n['@type']), ['Organization', 'BreadcrumbList', 'CollectionPage']);

    // Zero banned legacy artifacts, zero video showcase on app page, zero UTM links
    assert.doesNotMatch(html, /₹399|₹999|IAT_SALE_EXPIRY_4DAY|countdown-line|<base\s+target=|utm_source=chatgpt\.com/i);
    assert.doesNotMatch(html, /<video\b/i);
    assert.match(html, /₹599/);

    // Static crawlable HTML chapter directory contains all 71 real chapters across PCMB
    const dirMatch = html.match(/<section[^>]*id="chapterDirectory"[\s\S]*?<\/section>/i);
    assert.ok(dirMatch, 'Missing crawlable #chapterDirectory section');
    const liCount = [...dirMatch[0].matchAll(/<li>/gi)].length;
    assert.equal(liCount, 71, `Expected 71 crawlable chapters in initial HTML, got ${liCount}`);
    assert.match(dirMatch[0], /Genetics and Evolution/);
    assert.match(dirMatch[0], /Thermal Properties of Matter/);
    assert.match(dirMatch[0], /Limit &amp; continuity/);
  });

  test('Dynamic inventory reflects exact QUICK_MOCKS_CONFIG counts (319 tests, 71 chapters, 18 free)', () => {
    const h = buildQuickMocksHarness();
    assert.deepEqual(JSON.parse(JSON.stringify(h.app.data.stats)), {
      totalTests: 319,
      quickTests: 40,
      chapterTests: 279,
      freeTests: 18,
      proTests: 301,
      chapters: 71,
      freeQuick: 10,
      freeChapter: 8
    });

    assert.equal(h.ids.get('statTotalTests').textContent, 319);
    assert.equal(h.ids.get('statFreeTests').textContent, 18);
    assert.equal(h.ids.get('statChapters').textContent, 71);
    assert.equal(h.ids.get('tabCount-physics').textContent, '28 Ch');
    assert.equal(h.ids.get('tabCount-chemistry').textContent, '19 Ch');
    assert.equal(h.ids.get('tabCount-math').textContent, '14 Ch');
    assert.equal(h.ids.get('tabCount-biology').textContent, '10 Ch');
  });

  test('URL parameter initialization (?filter=physics/chemistry/math/biology, ?access=free) and browser back navigation', () => {
    for (const [param, expected] of [
      ['physics', 'physics'],
      ['chemistry', 'chemistry'],
      ['math', 'math'],
      ['mathematics', 'math'],
      ['biology', 'biology'],
      ['misc', 'misc']
    ]) {
      const h = buildQuickMocksHarness({ url: `/mock_test/quick_mock_homepage?filter=${param}` });
      assert.equal(h.app.state.filter, expected);
    }

    const backHarness = buildQuickMocksHarness({ url: '/mock_test/quick_mock_homepage?filter=physics' });
    backHarness.app.setFilter('biology');
    assert.equal(backHarness.loc.search, '?filter=biology');

    // Simulate browser back returning URL to ?filter=physics
    backHarness.loc.search = '?filter=physics';
    backHarness.winListeners.popstate.forEach(fn => fn());
    assert.equal(backHarness.app.state.filter, 'physics');
  });

  test('Access filters (all/free/pro), combined search, clear & empty states behave accurately', () => {
    const h = buildQuickMocksHarness();

    h.app.setAccessFilter('free');
    assert.equal(h.app.getFilteredQuickMocks().length, 10);
    const freePhys = h.app.getFilteredTopicsForSubject('physics');
    assert.equal(freePhys.length, 2);
    assert.equal(freePhys.reduce((n, t) => n + t.visibleMocks.length, 0), 8);
    assert.equal(h.app.getFilteredTopicsForSubject('chemistry').length, 0);

    // Search combined with access filter: searching "straight line" narrows to 1 topic with 4 mocks
    h.app.handleSearch('straight line');
    const searched = h.app.getFilteredTopicsForSubject('physics');
    assert.equal(searched.length, 1);
    assert.equal(searched[0].name, 'Motion in a Straight Line');

    // Clear & reset restore default state
    h.app.clearSearch();
    assert.equal(h.app.state.searchQuery, '');
    h.app.handleSearch('zzzz_nonexistent_topic_123');
    assert.ok(h.ids.get('emptyState').classList.contains('show'));
    h.app.resetFilters();
    assert.equal(h.app.state.filter, 'all');
    assert.equal(h.app.state.accessFilter, 'all');
    assert.ok(!h.ids.get('emptyState').classList.contains('show'));

    // Pro filter isolates Pro quick mocks (30) and Pro chapter drills (271)
    h.app.setAccessFilter('pro');
    assert.equal(h.app.getFilteredQuickMocks().length, 30);
  });

  test('Auth gating, pendingMock redirect preservation, genuine progress, and runner free-ID parity', () => {
    // 1. Guest clicks Free Quick Mock 3 -> #authPromptModal preserves filter + pendingMock=3
    const guest = buildQuickMocksHarness({ url: '/mock_test/quick_mock_homepage?filter=misc' });
    guest.app.startMock(3, true, 'quick');
    assert.ok(guest.ids.get('authPromptModal').classList.contains('show'));
    const signupHref = guest.ids.get('authSignupLink').href;
    assert.ok(signupHref.includes('pendingMock%3D3') && signupHref.includes('pendingType%3Dquick'));

    // Guest clicks Pro Mock 151 -> #upgradeModal opens (no bypass)
    guest.app.startMock(151, false, 'subject');
    assert.ok(guest.ids.get('upgradeModal').classList.contains('show'));

    // 2. Logged-in Free user with in-progress Quick Mock 2 and pending return launch
    const loggedFree = buildQuickMocksHarness({
      url: '/mock_test/quick_mock_homepage?filter=misc&pendingMock=2&pendingType=quick',
      deferTimeouts: false,
      localStorage: {
        IAT_TOKEN: 'test-token-123',
        IAT_PLAN: 'FREE',
        IAT_SESSION_QUICK_2: JSON.stringify({ answers: [{ id: 1, selection: 0 }, { id: 2, selection: null }] }),
        IAT_END_TIME_QUICK_2: String(Date.now() + 600000)
      }
    });
    assert.ok(loggedFree.ids.get('pendingLaunchBanner').classList.contains('show'));
    assert.ok(loggedFree.ids.get('studentProgressBar').classList.contains('show'));
    assert.match(loggedFree.ids.get('quickMocksGrid').innerHTML, /Resume \(1\/2\)/);

    // Selecting Free Physics Chapter Mock 42 navigates to subject-wise runner with right ID
    loggedFree.app.startMock(42, true, 'subject');
    assert.equal(loggedFree.store.CURRENT_MOCK, '42');
    assert.equal(loggedFree.store.CURRENT_MOCK_TYPE, 'SUBJECT');
    assert.equal(loggedFree.loc.href, '/mock_test/subject-wise-quick-mock-test/start_test');

    // Verify start_test.html and subject-wise start_test.html allow free IDs (1-10 QUICK, 41-48 SUBJECT) without opening Full Mock >1
    const fullRunner = fs.readFileSync(FULL_START_PATH, 'utf8');
    assert.match(fullRunner, /FREE_QUICK_IDS\s*=\s*new Set\(\[1,\s*2,\s*3,\s*4,\s*5,\s*6,\s*7,\s*8,\s*9,\s*10\]\)/);
    assert.match(fullRunner, /mockType\s*===\s*"QUICK"\s*&&\s*FREE_QUICK_IDS\.has\(mockNum\)/);

    const subjRunner = fs.readFileSync(SUBJ_START_PATH, 'utf8');
    assert.match(subjRunner, /FREE_CHAPTER_IDS\s*=\s*new Set\(\[41,\s*42,\s*43,\s*44,\s*45,\s*46,\s*47,\s*48\]\)/);
  });
});
