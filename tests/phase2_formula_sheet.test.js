const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const PAGE_PATH = path.join(FE, 'news', 'iiser-iat-formula-sheet.html');
const HELPER_PATH = path.join(FE, 'assets', 'js', 'iat-formula-sheet.js');
const LOGIN_PATH = path.join(FE, 'login.html');
const DASH_INDEX_PATH = path.join(FE, 'dashboard-react', 'index.html');

function loadHelper() {
  const ctx = {};
  ctx.window = ctx;
  ctx.self = ctx;
  ctx.globalThis = ctx;
  vm.runInNewContext(fs.readFileSync(HELPER_PATH, 'utf8'), ctx);
  return ctx.IAT_FORMULA_SHEET;
}

function getRedirects() {
  const map = new Map();
  const rp = path.join(FE, '_redirects');
  if (!fs.existsSync(rp)) return map;
  for (const line of fs.readFileSync(rp, 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const p = t.split(/\s+/);
    if (p.length >= 2 && !p[0].includes('*')) map.set(p[0], { target: p[1], code: p[2] || '301' });
  }
  return map;
}

const REDIRECTS = getRedirects();

function resolveRouteOnDisk(rawHref) {
  const clean = rawHref.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(FE, 'index.html'));
  if (REDIRECTS.has(clean)) return true;
  const trimmed = clean.replace(/^\//, '').replace(/\/$/, '');
  return (
    fs.existsSync(path.join(FE, trimmed)) ||
    fs.existsSync(path.join(FE, trimmed + '.html')) ||
    fs.existsSync(path.join(FE, trimmed, 'index.html'))
  );
}

describe('IISER IAT 2027 Master Formula Sheet — SEO, Scientific Accuracy, Search & Deep-Link Auth', () => {
  const html = fs.readFileSync(PAGE_PATH, 'utf8');
  const helper = loadHelper();

  test('preserves canonical URL, title, meta description, single H1, indexability, JSON-LD, and sitemap membership', () => {
    assert.match(html, /<title>IISER IAT Formula Sheet 2027: PCMB Formulas &amp; Free PDF<\/title>/);
    assert.match(html, /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/news\/iiser-iat-formula-sheet">/);
    assert.doesNotMatch(html, /<meta\s+name="robots"\s+content="[^"]*noindex/i);
    assert.doesNotMatch(html, /<base\s+target="_blank"/i);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1);

    const desc = html.match(/<meta\s+name="description"[^>]*content="([^"]+)"/i);
    assert.ok(desc && desc[1].length >= 110 && desc[1].length <= 165, `Unexpected description length: ${desc?.[1]?.length}`);

    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);
    assert.deepEqual(dupIds, [], `Duplicate IDs present: ${dupIds.join(', ')}`);

    const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    assert.ok(ldBlocks.length >= 1);
    const types = [];
    for (const block of ldBlocks) {
      const parsed = JSON.parse(block[1]);
      if (parsed['@graph']) {
        for (const node of parsed['@graph']) types.push(node['@type']);
      }
    }
    assert.ok(types.includes('BreadcrumbList'));
    assert.ok(types.includes('WebPage'));
    assert.ok(types.includes('Article'));
    assert.doesNotMatch(html, /AggregateRating/i);

    const sitemap = fs.readFileSync(path.join(FE, 'sitemap.xml'), 'utf8');
    assert.ok(sitemap.includes('<loc>https://iisersmartprep.space/news/iiser-iat-formula-sheet</loc>'));
  });

  test('removes exaggerated 650+ claims, fake AI search label, and fixes critical scientific errors', () => {
    assert.doesNotMatch(html, /650\+/);
    assert.doesNotMatch(html, /Formula Search AI/i);

    const itemCount = (html.match(/<li\s+class="formula-item"/g) || []).length;
    const cardCount = (html.match(/<article\s+id="[^"]+"\s+class="formula-card/g) || []).length;
    assert.equal(cardCount, 36);
    assert.equal(itemCount, 344);
    assert.match(html, /344\s+verified\s+(?:equations|core\s+formulas|PCMB\s+formulas)/i);

    // Physics fixes
    assert.doesNotMatch(html, /KE_avg\s*=\s*PE_avg\s*=\s*E\/4/);
    assert.match(html, /⟨KE⟩\s*=\s*⟨PE⟩\s*=.*E.*2/);
    assert.match(html, /KE<sub>max<\/sub>\s*=\s*PE<sub>max<\/sub>\s*=\s*E/);
    assert.match(html, /4T.*R.*soap bubble/i);
    assert.match(html, /h\s*≪\s*R/i);
    assert.match(html, /Battery connected \(V const\):\s*Q = KQ<sub>0<\/sub>, E = E<sub>0<\/sub>, U = KU<sub>0<\/sub>/);
    assert.match(html, /mv sinθ/);
    assert.match(html, /V<sub>rms<\/sub>I<sub>rms<\/sub> cosφ/);
    assert.match(html, /Z<sup>2<\/sup>\(/);

    // Chemistry fixes
    assert.match(html, /22\.7.*1 bar/);
    assert.doesNotMatch(html, /M = \(1000ρX\)\/\(MX \+ 1000\)/);
    assert.match(html, /1000 ρ X<sub>2<\/sub>.*X<sub>1<\/sub>M<sub>1<\/sub> \+ X<sub>2<\/sub>M<sub>2<\/sub>/);
    assert.match(html, /G\*.*R/);
    assert.doesNotMatch(html, /κ\s*=\s*1\/ρ\s*=\s*G\*/);
    assert.match(html, /For B<sub>2<\/sub>, C<sub>2<\/sub>, N<sub>2<\/sub> \(Z ≤ 7\):.*π2p/);
    assert.match(html, /For O<sub>2<\/sub>, F<sub>2<\/sub> \(Z ≥ 8\)/);

    // Math fixes
    assert.doesNotMatch(html, /formula available/i);
    assert.match(html, /e<sup>x<\/sup> − 1/);
    assert.match(html, /\(uvw\)′ = u′vw \+ uv′w \+ uvw′/);
    assert.match(html, /∫tan x dx = ln\|sec x\| \+ C/);
    assert.match(html, /(?:<b>)?b(?:<\/b>)?<sub>1<\/sub>\s*×\s*(?:<b>)?b(?:<\/b>)?<sub>2<\/sub>\s*=\s*0/);

    // Biology fixes
    assert.match(html, /Sulphur \(S\) and Calcium \(Ca\)/);
    assert.match(html, /6CO<sub>2<\/sub> \+ 12H<sub>2<\/sub>O/);
    assert.match(html, /Underweight.*Normal.*Overweight.*Obese/i);
  });

  test('verifies all internal links, 36 chapter CTAs, free/pro honesty, and zero .html internal links', () => {
    const htmlNoScript = html.replace(/<script\b[\s\S]*?<\/script>/gi, '');
    for (const m of htmlNoScript.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/gi)) {
      const href = m[1].trim();
      if (/^(https?:\/\/|#)/i.test(href)) continue;
      assert.ok(!href.split('?')[0].endsWith('.html'), `Unexpected .html internal href: ${href}`);
      assert.ok(resolveRouteOnDisk(href), `Unresolved route href: ${href}`);
    }

    const chapterCtas = [...htmlNoScript.matchAll(/data-chapter-cta[^>]*data-chapter="([^"]+)"[^>]*data-tab="([^"]+)"/g)];
    assert.ok(chapterCtas.length >= 36);

    // Biology chapters must not falsely promise active dashboard Formula tabs
    const bioCtas = [...htmlNoScript.matchAll(/id="bio-[^"]+"[\s\S]*?<\/article>/g)];
    assert.equal(bioCtas.length, 7);
    for (const cardMatch of bioCtas) {
      assert.match(cardMatch[0], /data-tab="read"/);
      assert.doesNotMatch(cardMatch[0], /Open Formulas &amp; Notes/);
    }
  });

  test('helper filters subject, class level, query, aliases, and builds clean URLs', () => {
    const cardMeta = {
      subject: 'physics',
      classLevels: '11',
      title: 'Oscillations, SHM & Elasticity',
      subtitle: 'Simple Harmonic Motion',
      keywords: 'shm simple harmonic spring pendulum'
    };
    const items = ['Energy in SHM E = 1/2 k A^2', 'Stress & Strain Y = Stress/Strain'];

    assert.equal(helper.evaluateCardFilter(cardMeta, items, { subject: 'chemistry', classLevel: 'all', query: '' }).visibleCard, false);
    assert.equal(helper.evaluateCardFilter(cardMeta, items, { subject: 'physics', classLevel: '12', query: '' }).visibleCard, false);

    const aliasRes = helper.evaluateCardFilter(cardMeta, items, { subject: 'physics', classLevel: '11', query: 'shm' });
    assert.equal(aliasRes.visibleCard, true);
    assert.equal(aliasRes.visibleCount, 2);

    const specificRes = helper.evaluateCardFilter(cardMeta, items, { subject: 'all', classLevel: 'all', query: 'elastic' });
    assert.equal(specificRes.visibleCard, true);

    assert.equal(helper.buildChapterDashboardUrl('phy_electrostatics', 'formulas'), '/dashboard-react/?chapter=phy_electrostatics&tab=formulas');
    assert.equal(helper.buildChapterDashboardUrl('../evil', 'formulas'), '/dashboard-react/');
    assert.equal(
      helper.buildLoginRedirectHref('chem_eq', 'formulas', 'signup'),
      '/login?mode=signup&redirect=%2Fdashboard-react%2F%3Fchapter%3Dchem_eq%26tab%3Dformulas'
    );
    assert.equal(helper.hasValidAuthToken('null'), false);
    assert.equal(helper.hasValidAuthToken('jwt-token-123'), true);
  });

  test('login open-redirect validator and dashboard deep-link handler preserve auth and chapter tabs', () => {
    const loginHtml = fs.readFileSync(LOGIN_PATH, 'utf8');
    const dashIndexHtml = fs.readFileSync(DASH_INDEX_PATH, 'utf8');
    const entry = dashIndexHtml.match(/src="\/dashboard-react\/assets\/(index-[\w-]+\.js)"/);
    assert.ok(entry, 'Dashboard should load the built application');
    const dashBundle = fs.readFileSync(path.join(FE, 'dashboard-react', 'assets', entry[1]), 'utf8');

    // Verify safeRedirectTarget exists and enforces strict same-origin validation
    assert.match(loginHtml, /function safeRedirectTarget\(raw\)/);
    assert.match(loginHtml, /parsed\.origin !== window\.location\.origin/);

    // Execute loginHtml's safeRedirectTarget directly inside vm context
    const fnMatch = loginHtml.match(/function safeRedirectTarget\(raw\)[\s\S]*?\n    \}/);
    assert.ok(fnMatch, 'safeRedirectTarget function not found');
    const vmCtx = {
      window: { location: { origin: 'https://iisersmartprep.space' } },
      URL,
      decodeURIComponent
    };
    vm.runInNewContext(fnMatch[0], vmCtx);

    assert.equal(
      vmCtx.safeRedirectTarget('/dashboard-react/?chapter=phy_electrostatics&tab=formulas'),
      '/dashboard-react/?chapter=phy_electrostatics&tab=formulas'
    );
    assert.equal(
      vmCtx.safeRedirectTarget('https://iisersmartprep.space/dashboard-react/?chapter=chem_eq&tab=formulas'),
      '/dashboard-react/?chapter=chem_eq&tab=formulas'
    );
    assert.equal(vmCtx.safeRedirectTarget('https://evil.example/phish'), 'dashboard-react/index.html');
    assert.equal(vmCtx.safeRedirectTarget('//evil.example/phish'), 'dashboard-react/index.html');
    assert.equal(vmCtx.safeRedirectTarget('javascript:alert(1)'), 'dashboard-react/index.html');
    assert.equal(vmCtx.safeRedirectTarget('http://user:pass@iisersmartprep.space/x'), 'dashboard-react/index.html');

    // Dashboard deep link bridge verifies IAT_TOKEN auth gate stays intact and maps chapters/tabs
    assert.match(dashIndexHtml, /syncChapterDeepLink\(\)/);
    assert.match(dashIndexHtml, /window\.location\.replace\('\/login\.html\?redirect='\s*\+\s*encodeURIComponent\(dest\)\)/);
    assert.match(dashIndexHtml, /chem_ch8_active_tab/);
    assert.match(dashIndexHtml, /chapter15_active_tab/);
    assert.match(dashIndexHtml, /math_diff_eq_active_tab/);
    assert.match(dashIndexHtml, /Pro Chapter Locked/);

    // Bundle fix prevents ?chapter=math_diff_eq from accidentally matching math_diff
    assert.match(dashBundle, /window\.location\.search\.includes\("math_diff"\)&&!window\.location\.search\.includes\("math_diff_eq"\)/);
  });

  test('Start Free Full Mock CTA preserves CURRENT_MOCK=1 and CURRENT_MOCK_TYPE=FULL across login via pendingMock=1 without auto-starting timer', () => {
    const startMockHref = html.match(/<a\b[^>]*href="([^"]*redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1)"[^>]*>Start Free Full Mock Test 01/i);
    assert.ok(startMockHref, 'Formula sheet primary Start Free Full Mock CTA must target login redirect to /mock_test/full_mock_test_homepage?pendingMock=1');
    assert.match(html, /function prepareSelectedMockState\(\)/);
    assert.match(html, /localStorage\.setItem\('CURRENT_MOCK',\s*'1'\)/);
    assert.match(html, /localStorage\.setItem\('CURRENT_MOCK_TYPE',\s*'FULL'\)/);

    const prepMatch = html.match(/function prepareSelectedMockState\(\)\s*\{[\s\S]*?\n            \}/);
    const handlerMatch = html.match(/window\.handleStartFreeMock = function \(e\)\s*\{[\s\S]*?\n            \};/);
    assert.ok(prepMatch && handlerMatch, 'Expected prepareSelectedMockState and handleStartFreeMock functions');

    const stored = { IAT_SESSION_FULL_1: '{"answers":[]}', IAT_END_TIME_FULL_1: '9999999' };
    let navigated = '';
    const sandbox = {
      HELPER: helper,
      trackEvent() {},
      localStorage: {
        getItem: k => stored[k] || null,
        setItem: (k, v) => { stored[k] = String(v); }
      },
      window: {
        HELPER: helper,
        location: { set href(v) { navigated = v; } }
      }
    };
    vm.createContext(sandbox);
    vm.runInContext(prepMatch[0] + '\n' + handlerMatch[0], sandbox);

    let prevented = false;
    const retGuest = sandbox.window.handleStartFreeMock({ preventDefault() { prevented = true; } });
    assert.equal(retGuest, true);
    assert.equal(prevented, false);
    assert.equal(stored.CURRENT_MOCK, '1');
    assert.equal(stored.CURRENT_MOCK_TYPE, 'FULL');
    assert.equal(stored.IAT_SESSION_FULL_1, '{"answers":[]}');

    stored.IAT_TOKEN = 'valid_sample_jwt';
    const retAuth = sandbox.window.handleStartFreeMock({ preventDefault() { prevented = true; } });
    assert.equal(retAuth, false);
    assert.equal(prevented, true);
    assert.equal(navigated, '/mock_test/full_mock_test_homepage?pendingMock=1');

    // Storage failure must not throw
    sandbox.localStorage.setItem = () => { throw new Error('QuotaExceeded'); };
    sandbox.localStorage.getItem = () => { throw new Error('SecurityError'); };
    assert.doesNotThrow(() => sandbox.window.handleStartFreeMock({ preventDefault() {} }));
  });
});
