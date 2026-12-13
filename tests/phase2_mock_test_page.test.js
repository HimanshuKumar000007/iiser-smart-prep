const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const PAGE_PATH = path.join(FE, 'news', 'iiser-iat-mock-test.html');
const CSS_PATH = path.join(FE, 'assets', 'css', 'smartprep-motion-video.css');
const JS_PATH = path.join(FE, 'assets', 'js', 'smartprep-motion-video.js');

function loadRedirectSources() {
  const txt = fs.readFileSync(path.join(FE, '_redirects'), 'utf8');
  return new Set(txt.split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#')).map(l => l.split(/\s+/)[0]));
}
const REDIRECT_SOURCES = loadRedirectSources();

function resolveRouteOnDisk(rawHref) {
  const clean = rawHref.split('#')[0].split('?')[0];
  if (REDIRECT_SOURCES.has(clean)) return true;
  if (clean === '/' || clean === '') return fs.existsSync(path.join(FE, 'index.html'));
  const trimmed = clean.replace(/^\//, '').replace(/\/$/, '');
  return (
    fs.existsSync(path.join(FE, trimmed)) ||
    fs.existsSync(path.join(FE, trimmed + '.html')) ||
    fs.existsSync(path.join(FE, trimmed, 'index.html'))
  );
}

function makeFakeElement(tag) {
  const attrs = {};
  const listeners = {};
  const classes = new Set();
  const el = {
    tagName: tag.toUpperCase(),
    classList: {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      toggle: (c, f) => (f === undefined ? (classes.has(c) ? (classes.delete(c), false) : (classes.add(c), true)) : (f ? classes.add(c) : classes.delete(c), Boolean(f))),
      contains: (c) => classes.has(c)
    },
    children: [],
    hidden: false,
    className: '',
    textContent: '',
    innerHTML: '',
    src: '',
    srcset: '',
    poster: '',
    muted: false,
    loop: false,
    playsInline: false,
    preload: '',
    paused: true,
    ended: false,
    currentTime: 0,
    duration: 24,
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return attrs[k] ?? null; },
    removeAttribute(k) { delete attrs[k]; },
    appendChild(child) { this.children.push(child); return child; },
    addEventListener(type, fn) {
      listeners[type] = listeners[type] || [];
      listeners[type].push(fn);
    },
    dispatch(type, evt = {}) {
      (listeners[type] || []).forEach(fn => fn(evt));
    },
    querySelector(sel) {
      if (sel === 'video.spv-video') {
        return this.children.find(c => c.tagName === 'VIDEO' && c.className.includes('spv-video')) || null;
      }
      return null;
    },
    load() { this.loaded = true; },
    play() {
      if (this.shouldRejectPlay) return Promise.reject(new Error('Playback prevented'));
      this.paused = false;
      this.dispatch('play');
      return Promise.resolve();
    },
    pause() {
      this.paused = true;
      this.dispatch('pause');
    }
  };
  return el;
}

function buildShowcaseHarness(playRejects = false) {
  const trackedEvents = [];
  const posterImg = makeFakeElement('img');
  const mobileSource = makeFakeElement('source');
  const centerBtn = makeFakeElement('button');
  const controlsWrap = makeFakeElement('div');
  const toggleBtn = makeFakeElement('button');
  const replayBtn = makeFakeElement('button');
  const captionEl = makeFakeElement('span');
  const badgeEl = makeFakeElement('span');
  const stage = makeFakeElement('div');

  const container = makeFakeElement('figure');
  container.querySelector = (sel) => {
    const map = {
      '.spv-poster': posterImg,
      '.spv-poster-mobile': mobileSource,
      '.spv-center-play': centerBtn,
      '[data-spv-controls]': controlsWrap,
      '[data-spv-toggle]': toggleBtn,
      '[data-spv-replay]': replayBtn,
      '[data-spv-caption]': captionEl,
      '[data-spv-badge]': badgeEl,
      '.spv-stage': stage
    };
    return map[sel] || null;
  };

  const sandbox = {
    window: {
      innerWidth: 1280,
      matchMedia: () => ({ matches: false }),
      smartPrepTrack: (name, props) => trackedEvents.push({ name, props })
    },
    navigator: {},
    document: {
      readyState: 'complete',
      createElement(tag) {
        const node = makeFakeElement(tag);
        if (tag === 'video') node.shouldRejectPlay = playRejects;
        return node;
      },
      querySelectorAll: () => [],
      addEventListener() {}
    },
    setTimeout,
    IntersectionObserver: class {
      observe() {}
    }
  };
  sandbox.window.window = sandbox.window;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(JS_PATH, 'utf8'), sandbox);

  return {
    sandbox,
    container,
    posterImg,
    mobileSource,
    centerBtn,
    controlsWrap,
    toggleBtn,
    replayBtn,
    captionEl,
    badgeEl,
    stage,
    trackedEvents
  };
}

describe('Phase 2.1 — /news/iiser-iat-mock-test SEO, Content & Video Showcase Suite', () => {
  const html = fs.readFileSync(PAGE_PATH, 'utf8');
  const css = fs.readFileSync(CSS_PATH, 'utf8');
  const js = fs.readFileSync(JS_PATH, 'utf8');

  test('SEO metadata, canonical, H1, sitemap membership, and indexability are accurate', () => {
    assert.ok(fs.existsSync(PAGE_PATH), 'Target HTML page must exist');
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    assert.ok(titleMatch, 'Missing title');
    assert.ok(titleMatch[1].length >= 30 && titleMatch[1].length <= 60, `Title length expected <=60, got ${titleMatch[1].length}`);

    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
    assert.ok(descMatch, 'Missing meta description');
    assert.ok(descMatch[1].length >= 120 && descMatch[1].length <= 160, `Description expected 120-160, got ${descMatch[1].length}`);

    assert.match(html, /<meta\s+name="description"\s+content="Take free IISER IAT mock tests for 2027\. Practice 60-question full-length exams, chapter-wise tests and PCMB sample questions with detailed solutions\."/i);
    assert.match(html, /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/news\/iiser-iat-mock-test">/i);
    assert.doesNotMatch(html, /<meta\s+name="robots"[^>]*noindex/i);

    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
    assert.equal(h1s.length, 1);
    assert.equal(h1s[0], 'IISER IAT Mock Test 2027');

    const sitemap = fs.readFileSync(path.join(FE, 'sitemap.xml'), 'utf8');
    assert.ok(sitemap.includes('<loc>https://iisersmartprep.space/news/iiser-iat-mock-test</loc>'));
  });

  test('light-theme UI tokens preserved and inaccurate / fabricated claims removed', () => {
    assert.match(html, /--bg-wash:\s*#f8fafc;/);
    assert.match(html, /Plus Jakarta Sans/);
    assert.doesNotMatch(html, /--bg:\s*#000000;/);

    assert.match(html, /\+4 Marks/);
    assert.match(html, /240 Marks/);
    assert.match(html, /160 − 10 = 150 marks/);
    assert.match(html, /5p − 1/);
    assert.match(html, /\+0\.25/);
    assert.match(html, /\+0\.67/);
    assert.match(html, /\+1\.50/);

    assert.doesNotMatch(html, /\+3\s*\/\s*-?−?1/);
    assert.doesNotMatch(html, /120\+\s+out of\s+180/i);
    assert.doesNotMatch(html, /iisersmartprep\.com/i);
    assert.doesNotMatch(html, /exact TCS iON/i);
    assert.doesNotMatch(html, /no signup required for the first test/i);
    assert.doesNotMatch(html, /₹399|₹499|₹899|₹15,000/);
    assert.match(html, /₹599/);

    // Guard against mathematically flawed guessing claims & developer-jargon leaks
    assert.doesNotMatch(html, /eliminate at least two distractors/i);
    assert.doesNotMatch(html, /eliminating four blind guesses saves 4 net marks/i);
    assert.doesNotMatch(html, /IAT_FULL_01|server\.js|Last Technical &amp; Pattern Review|Root Diagnostic Signal|Verified Standard|Non-native subject switches|Only genuinely accessible free mock papers/i);
    assert.match(html, /112 Tests \(8 Free\)/);
    assert.match(html, /60 Tests/);
    assert.match(html, /36 Tests/);

    // Subject CTAs route directly into Quick Mocks with subject filter query params
    for (const f of ['physics', 'chemistry', 'math', 'biology']) {
      assert.match(html, new RegExp(`href="/mock_test/quick_mock_homepage\\?filter=${f}"`));
    }

    // Quick Mocks page supports ?filter= query param, accurate ₹599 pricing, no fake countdown, and sign-in prompt modal
    const qmHtml = fs.readFileSync(path.join(FE, 'mock_test', 'quick_mock_homepage.html'), 'utf8');
    assert.match(qmHtml, /applyInitialFilter\(\)/);
    assert.match(qmHtml, /URLSearchParams\(window\.location\.search\)/);
    assert.match(qmHtml, /id="authPromptModal"/);
    assert.match(qmHtml, /₹599/);
    assert.doesNotMatch(qmHtml, /₹399|₹999|IAT_SALE_EXPIRY_4DAY|countdown-line|<base\s+target=/i);
    assert.match(qmHtml, /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/mock_test\/quick_mock_homepage">/i);
  });

  test('JSON-LD structured data is valid and excludes prohibited schemas while video is disabled', () => {
    const ldMatch = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    assert.ok(ldMatch, 'Missing JSON-LD');
    const parsed = JSON.parse(ldMatch[1]);
    const types = parsed['@graph'].map(n => n['@type']);
    assert.deepEqual(types, ['Organization', 'WebPage', 'BreadcrumbList', 'FAQPage']);
    for (const forbidden of ['VideoObject', 'AggregateRating', 'Review', 'Course', 'Product']) {
      assert.ok(!types.includes(forbidden), `Prohibited schema ${forbidden} detected`);
    }
    const faq = parsed['@graph'].find(n => n['@type'] === 'FAQPage');
    assert.equal(faq.mainEntity.length, 10);
  });

  test('local showcase images & motion video assets exist under 2 MB and CTA links resolve', () => {
    assert.doesNotMatch(html, /res\.cloudinary\.com/i);
    assert.doesNotMatch(css, /res\.cloudinary\.com/i);
    assert.doesNotMatch(js, /res\.cloudinary\.com/i);

    for (const asset of [
      '/assets/seo/mock-test-showcase-desktop.webp',
      '/assets/seo/mock-test-showcase-mobile.webp',
      '/assets/seo/mock-test-analysis-preview.webp',
      '/assets/seo/mock-test-showcase-og.jpg'
    ]) {
      assert.ok(fs.existsSync(path.join(FE, asset.replace(/^\//, ''))), `Missing asset ${asset}`);
    }

    assert.doesNotMatch(html, /data-spv-toggle|data-spv-replay|spv-center-play/);

    for (const vidAsset of [
      '/assets/seo/iat-cbt-motion-demo.webm',
      '/assets/seo/iat-cbt-motion-demo.mp4',
      '/assets/seo/iat-result-motion-demo.webm',
      '/assets/seo/iat-result-motion-demo.mp4'
    ]) {
      const fullPath = path.join(FE, vidAsset.replace(/^\//, ''));
      assert.ok(fs.existsSync(fullPath), `Missing rendered video ${vidAsset}`);
      assert.ok(fs.statSync(fullPath).size < 2 * 1024 * 1024, `Video ${vidAsset} exceeds 2 MB budget`);
    }

    assert.match(html, /id="spvResultShowcase"[^>]*data-spv-config="RESULT_ANALYSIS_SHOWCASE"/);

    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    for (const href of hrefs) {
      if (/^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) continue;
      if (href.startsWith('/login') || href.startsWith('/dashboard') || href.startsWith('/assets/') || href === '/favicon-96x96.png') {
        assert.ok(resolveRouteOnDisk(href.split('?')[0]), `Unresolved internal target: ${href}`);
        continue;
      }
      assert.ok(!href.endsWith('.html'), `HTML link should be extensionless: ${href}`);
      assert.ok(resolveRouteOnDisk(href), `Unresolved route link: ${href}`);
    }
  });

  test('default production MOCK_TEST_SHOWCASE plays continuously without play/pause buttons', () => {
    const h = buildShowcaseHarness();
    const cfg = h.sandbox.window.MOCK_TEST_SHOWCASE;
    assert.equal(cfg.enabled, true);
    assert.equal(cfg.video.webmUrl, '/assets/seo/iat-cbt-motion-demo.webm');
    assert.equal(cfg.video.mp4Url, '/assets/seo/iat-cbt-motion-demo.mp4');
    assert.equal(cfg.playback.autoplayDesktop, true);
    assert.equal(cfg.playback.autoplayMobile, true);
    assert.equal(cfg.playback.ambientLoop, true);
    assert.equal(cfg.playback.hideControls, true);
    assert.equal(cfg.playback.pauseWhenOffscreen, false);
    assert.equal(cfg.playback.muted, true);
    assert.equal(cfg.playback.loop, true);

    const res = h.sandbox.window.SmartPrepMotionVideo.init(h.container);
    assert.equal(res.state, 'playing');
    assert.equal(h.container.classList.contains('spv-ambient'), true);
    assert.equal(h.controlsWrap.hidden, true);
    assert.equal(h.centerBtn.hidden, true);
    const vid = h.stage.querySelector('video.spv-video');
    assert.ok(vid, 'Video element must be attached for ambient showcase');
    assert.equal(vid.paused, false);

    // Result Analysis showcase config resolves cleanly by data-spv-config
    const rh = buildShowcaseHarness();
    rh.container.setAttribute('data-spv-config', 'RESULT_ANALYSIS_SHOWCASE');
    const rcfg = rh.sandbox.window.RESULT_ANALYSIS_SHOWCASE;
    assert.equal(rcfg.enabled, true);
    assert.equal(rcfg.video.webmUrl, '/assets/seo/iat-result-motion-demo.webm');
    assert.equal(rcfg.video.mp4Url, '/assets/seo/iat-result-motion-demo.mp4');
    assert.equal(rcfg.playback.ambientLoop, true);
    assert.equal(rcfg.playback.hideControls, true);
    assert.equal(rcfg.playback.lazyPlayWhenNearViewport, true);

    const rres = rh.sandbox.window.SmartPrepMotionVideo.init(rh.container);
    assert.equal(rres.state, 'playing');
    assert.equal(rh.container.classList.contains('spv-ambient'), true);
    assert.equal(rh.controlsWrap.hidden, true);
    assert.equal(rh.centerBtn.hidden, true);
    assert.ok(rh.stage.querySelector('video.spv-video'));
  });

  test('Showcase State A (disabled) emits zero video elements or playback events', () => {
    const h = buildShowcaseHarness();
    const res = h.sandbox.window.SmartPrepMotionVideo.init(h.container, {
      enabled: false,
      video: { webmUrl: '', mp4Url: '' },
      poster: { desktop: '/assets/seo/mock-test-showcase-desktop.webp', mobile: '/assets/seo/mock-test-showcase-mobile.webp' }
    });
    assert.equal(res.state, 'static');
    assert.equal(h.container.getAttribute('data-spv-state'), 'static');
    assert.equal(h.controlsWrap.hidden, true);
    assert.equal(h.centerBtn.hidden, true);
    assert.equal(h.stage.querySelector('video.spv-video'), null);
    assert.equal(h.trackedEvents.length, 0);
  });

  test('Showcase State B (optional interactive fixture) lazy-loads on play and tracks events', async () => {
    const h = buildShowcaseHarness();
    const res = h.sandbox.window.SmartPrepMotionVideo.init(h.container, {
      enabled: true,
      provider: 'cloudinary',
      video: { webmUrl: '/__fixture__/demo.webm', mp4Url: '/__fixture__/demo.mp4' },
      poster: { desktop: '/assets/seo/mock-test-showcase-desktop.webp', mobile: '/assets/seo/mock-test-showcase-mobile.webp' },
      playback: { autoplayDesktop: false, autoplayMobile: false, muted: true, loop: false, playsInline: true, preload: 'none' }
    });
    assert.equal(res.state, 'ready');
    assert.equal(h.controlsWrap.hidden, false);
    assert.equal(h.centerBtn.hidden, false);

    const videoEl = h.stage.querySelector('video.spv-video');
    assert.ok(videoEl, 'Video element should be attached only when enabled');
    assert.equal(videoEl.children.length, 0, 'Video sources must lazy-load only on user play');

    h.toggleBtn.dispatch('click');
    await Promise.resolve();
    assert.equal(videoEl.children.length, 2);
    assert.equal(h.container.getAttribute('data-spv-state'), 'playing');

    h.toggleBtn.dispatch('click');
    assert.equal(videoEl.paused, true);

    videoEl.ended = true;
    videoEl.dispatch('ended');
    assert.deepEqual(h.trackedEvents.map(e => e.name), ['mock_showcase_play', 'mock_showcase_pause', 'mock_showcase_complete']);
  });

  test('Cloudinary video showcase State C falls back cleanly on missing source or playback error', async () => {
    const missingHarness = buildShowcaseHarness();
    const missingRes = missingHarness.sandbox.window.SmartPrepMotionVideo.init(missingHarness.container, {
      enabled: true,
      video: { webmUrl: '', mp4Url: '' },
      poster: { desktop: '/assets/seo/mock-test-showcase-desktop.webp' }
    });
    assert.equal(missingRes.state, 'fallback');
    assert.equal(missingHarness.controlsWrap.hidden, true);
    assert.equal(missingHarness.stage.querySelector('video.spv-video'), null);

    const failHarness = buildShowcaseHarness(true);
    failHarness.sandbox.window.SmartPrepMotionVideo.init(failHarness.container, {
      enabled: true,
      video: { webmUrl: '/__fixture__/broken.webm', mp4Url: '/__fixture__/broken.mp4' },
      poster: { desktop: '/assets/seo/mock-test-showcase-desktop.webp' },
      playback: { ambientLoop: false, hideControls: false, autoplayDesktop: false, autoplayMobile: false }
    });
    failHarness.toggleBtn.dispatch('click');
    await new Promise(r => setTimeout(r, 10));
    assert.equal(failHarness.container.getAttribute('data-spv-state'), 'fallback');
    assert.equal(failHarness.controlsWrap.hidden, true);
    assert.equal(failHarness.centerBtn.hidden, true);
    assert.equal(failHarness.trackedEvents.length, 0);
  });

  test('existing authentication gating on handleStartFreeMock preserves token check', () => {
    const modal = makeFakeElement('div');
    let openAdded = false;
    modal.classList = { add: (cls) => { if (cls === 'show') openAdded = true; } };
    const stored = { IAT_TOKEN: '' };
    let navigated = '';

    // Extract auth check logic identically from page script
    const fnMatch = html.match(/\n    function handleStartFreeMock\(source\)\s*\{([\s\S]*?)\n    \}/);
    assert.ok(fnMatch, 'handleStartFreeMock should be defined cleanly');
    const runner = new Function('window', 'localStorage', 'document', 'return function handleStartFreeMock(source){' + fnMatch[1] + '};');

    const fn = runner(
      { smartPrepTrack() {}, location: { set href(v) { navigated = v; } } },
      { getItem: k => stored[k] || null, setItem: (k, v) => { stored[k] = v; } },
      { getElementById: id => (id === 'mockAuthModal' ? modal : null) }
    );

    fn('test_guest');
    assert.equal(openAdded, true);
    assert.equal(navigated, '');
    assert.equal(stored.CURRENT_MOCK, '1');
    assert.equal(stored.CURRENT_MOCK_TYPE, 'FULL');

    stored.IAT_TOKEN = 'valid_sample_jwt';
    fn('test_user');
    assert.equal(stored.CURRENT_MOCK, '1');
    assert.equal(stored.CURRENT_MOCK_TYPE, 'FULL');
    assert.equal(navigated, '/mock_test/full_mock_test_homepage?pendingMock=1');

    // Modal links preserve Mock Test 01 redirect to confirmation banner without auto-starting timer while keeping library links intact
    assert.match(html, /href="\/login\?mode=signup&amp;redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1"/);
    assert.match(html, /href="\/login\?mode=login&amp;redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1"/);
    assert.match(html, /href="\/mock_test\/full_mock_test_homepage"/);
    assert.match(html, /href="\/mock_test\/quick_mock_homepage"/);

    // Storage errors do not throw during guest CTA click
    const errFn = runner(
      { smartPrepTrack() {}, location: { set href(v) { navigated = v; } } },
      { getItem: () => { throw new Error('SecurityError'); }, setItem: () => { throw new Error('QuotaExceeded'); } },
      { getElementById: id => (id === 'mockAuthModal' ? modal : null) }
    );
    assert.doesNotThrow(() => errFn('storage_blocked'));
  });

  test('full_mock_test_homepage preserves Mock Test 01 across auth and rejects invalid IDs or unverified Pro access', () => {
    const fullHtml = fs.readFileSync(path.join(FE, 'mock_test', 'full_mock_test_homepage.html'), 'utf8');
    assert.match(fullHtml, /function normalizeMockId\(rawId\)/);
    assert.match(fullHtml, /function getValidStoredToken\(\)/);
    assert.match(fullHtml, /id="pendingLaunchBanner"/);
    assert.match(fullHtml, /function handlePendingReturn\(verifiedUser\)/);
    assert.match(fullHtml, /pendingMock=\$\{selectedId\}/);

    const normMatch = fullHtml.match(/function normalizeMockId\(rawId\)\s*\{[\s\S]*?\n        \}/);
    assert.ok(normMatch);
    const ctx = {};
    vm.runInNewContext(normMatch[0], ctx);
    assert.equal(ctx.normalizeMockId(1), 1);
    assert.equal(ctx.normalizeMockId('45'), 45);
    assert.equal(ctx.normalizeMockId(0), null);
    assert.equal(ctx.normalizeMockId(46), null);
    assert.equal(ctx.normalizeMockId(-2), null);
    assert.equal(ctx.normalizeMockId('1;drop'), null);
  });
});
