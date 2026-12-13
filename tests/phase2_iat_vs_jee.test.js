const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const PAGE_PATH = path.join(FE, 'news', 'iiser-iat-vs-jee-the-complete-guide.html');

function resolveRouteOnDisk(rawHref) {
  const clean = rawHref.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(FE, 'index.html'));
  const trimmed = clean.replace(/^\//, '').replace(/\/$/, '');
  return (
    fs.existsSync(path.join(FE, trimmed)) ||
    fs.existsSync(path.join(FE, trimmed + '.html')) ||
    fs.existsSync(path.join(FE, trimmed, 'index.html'))
  );
}

describe('IISER IAT vs JEE Main 2027 Guide Verification Suite', () => {
  const html = fs.readFileSync(PAGE_PATH, 'utf8');

  test('preserves canonical URL, indexability, metadata, single H1, and sitemap membership', () => {
    assert.match(html, /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/news\/iiser-iat-vs-jee-the-complete-guide">/);
    assert.doesNotMatch(html, /<meta\s+name="robots"\s+content="[^"]*noindex/i);
    assert.match(html, /<meta\s+property="og:url"\s+content="https:\/\/iisersmartprep\.space\/news\/iiser-iat-vs-jee-the-complete-guide">/);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1);

    const sitemap = fs.readFileSync(path.join(FE, 'sitemap.xml'), 'utf8');
    assert.ok(sitemap.includes('<loc>https://iisersmartprep.space/news/iiser-iat-vs-jee-the-complete-guide</loc>'));
  });

  test('corrects critical exam pattern inaccuracies and removes fabricated statistics', () => {
    assert.match(html, /240 marks/);
    assert.match(html, /60 MCQs \(15 per subject\)/);
    assert.match(html, /\+4 correct, &minus;1 incorrect, 0 unattempted/);
    assert.match(html, /75 questions \(25 per subject: 20 MCQs \+ 5 numerical values/);
    assert.match(html, /300 marks/);
    assert.match(html, /2,343 seats/);
    assert.match(html, /IISER Seat Matrix 2026 &mdash; Reference for 2027 Aspirants/);
    assert.match(html, /no sectional cutoffs/i);
    assert.match(html, /from 240 to 180/i);
    assert.match(html, /2027 exam date awaits formal schedule announcement/i);
    assert.match(html, /Your JEE PCM preparation already builds a strong base across three IAT sections/);
    assert.match(html, /Methodology &amp; Limitations:/);
    assert.match(html, /text-based heuristic/);
    assert.match(html, /not a comparative statistical study of JEE Main/i);
    assert.match(html, /JEE Advanced/);

    // Ensure old errors are gone
    assert.doesNotMatch(html, /\+3 correct/i);
    assert.doesNotMatch(html, /90 questions \(75 to attempt\)/i);
    assert.doesNotMatch(html, /100% placement/i);
    assert.doesNotMatch(html, />960<|>~960</);
    assert.doesNotMatch(html, /tougher than JEE Main/i);
    assert.doesNotMatch(html, /~60% syllabus overlap/i);
    assert.doesNotMatch(html, /2L\+ IAT Aspirants|10L\+ JEE Aspirants/i);
    assert.doesNotMatch(html, /via KVPY\/INSPIRE/i);
    assert.doesNotMatch(html, /out of 180/i);
    assert.doesNotMatch(html, /PCM transitioners/i);
    assert.doesNotMatch(html, /clinical NEET-level depth/i);
    assert.doesNotMatch(html, /mechanical algebraic grinding/i);
    assert.doesNotMatch(html, /high-variance/i);
    assert.doesNotMatch(html, /negative swings/i);
    assert.doesNotMatch(html, /60-mark disadvantage/i);
    assert.doesNotMatch(html, /Start Free IAT Full Mock 01/);
    assert.doesNotMatch(html, /June 7/i);
    assert.doesNotMatch(html, /75 compulsory/i);
    assert.doesNotMatch(html, /compulsory numerical/i);
    assert.doesNotMatch(html, /Your JEE Physics preparation/);
    assert.doesNotMatch(html, /frontend\/src|mock-\*\.json|HTML-stripped|iat-2024-/);
  });

  test('verifies reproducible 420-question IAT PYQ archive statistics directly from archive JSONs', () => {
    const pyqDir = path.join(FE, 'src', 'data', 'pyqs');
    const files = fs.readdirSync(pyqDir).filter(f => /^mock-\d{4}\.json$/.test(f)).sort();
    assert.equal(files.length, 7);
    const bySub = {};
    for (const f of files) {
      const questions = JSON.parse(fs.readFileSync(path.join(pyqDir, f), 'utf8')).questions || [];
      for (const q of questions) {
        const s = q.subject;
        if (!bySub[s]) bySub[s] = { total: 0, numeric: 0, statementOrMatch: 0, figureOrTable: 0 };
        bySub[s].total++;
        const raw = String(q.question || '');
        const stripped = raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (/\d/.test(stripped) && !/statement\s*[12i]|column\s*i/i.test(stripped)) bySub[s].numeric++;
        if (/(match\s+(the\s+)?(list|following|column)|statement\s*(i|ii|1|2)|which\s+of\s+the\s+following\s+statements|correct\s+statement|incorrect\s+statement|assert|column\s*i)/i.test(stripped)) {
          bySub[s].statementOrMatch++;
        }
        if (/<table|<img|<svg|graph|diagram|figure|plot/i.test(raw)) {
          bySub[s].figureOrTable++;
        }
      }
    }
    assert.equal(bySub.Physics.total, 105);
    assert.equal(bySub.Physics.numeric, 55);
    assert.equal(bySub.Physics.figureOrTable, 12);
    assert.equal(bySub.Physics.statementOrMatch, 5);
    assert.equal(bySub.Chemistry.numeric, 49);
    assert.equal(bySub.Chemistry.figureOrTable, 11);
    assert.equal(bySub.Chemistry.statementOrMatch, 9);
    assert.equal(bySub.Mathematics.numeric, 87);
    assert.equal(bySub.Mathematics.statementOrMatch, 7);
    assert.equal(bySub.Biology.statementOrMatch, 18);
    assert.equal(bySub.Biology.figureOrTable, 20);
  });

  test('aligns all Start Free Full Mock 01 buttons with selected-test login flow and library CTAs', () => {
    const startMockBtns = [...html.matchAll(/<button\b[^>]*onclick="handleStartFreeMock\([^"]+\)"[^>]*>([^<]+)<\/button>/gi)];
    assert.ok(startMockBtns.length >= 2, 'Expected Start Free Full Mock 01 buttons wired to handleStartFreeMock');
    for (const [, text] of startMockBtns) {
      assert.match(text, /Start Free Full Mock 01/);
    }
    const fullSeriesLinks = [...html.matchAll(/<a\b[^>]*href="\/mock_test\/full_mock_test_homepage"[^>]*>([^<]+)<\/a>/gi)];
    for (const [, text] of fullSeriesLinks) {
      assert.doesNotMatch(text, /Start Free/i);
      assert.match(text, /Explore Full Mock Series|Full Mock Series|Dashboard/i);
    }
    assert.match(html, /id="mockAuthModal"/);
    assert.match(html, /\/login\?mode=signup(?:&amp;|&)redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1/);
  });

  test('JSON-LD blocks parse cleanly and exclude FAQ rich-result exaggeration', () => {
    const scripts = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    assert.equal(scripts.length, 2);
    const types = scripts.map(([, jsonStr]) => {
      const parsed = JSON.parse(jsonStr);
      return parsed['@type'];
    });
    assert.ok(types.includes('BreadcrumbList'));
    assert.ok(types.includes('Article'));
    assert.ok(!types.includes('FAQPage'));
  });

  test('all internal links resolve cleanly on disk with zero .html suffixes or # stubs', () => {
    const hrefs = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)].map(m => m[1]);
    for (const href of hrefs) {
      if (href.startsWith('http://') || href.startsWith('https://')) {
        assert.ok(!href.includes('utm_source='), `Unexpected UTM param in ${href}`);
        continue;
      }
      assert.notEqual(href, '#', 'Empty # href found');
      assert.ok(!href.endsWith('.html'), `Forbidden .html suffix in internal link ${href}`);
      assert.ok(resolveRouteOnDisk(href), `Unresolvable internal route: ${href}`);
    }
    assert.doesNotMatch(html, /window\.location\.href\s*=\s*['"]\/index\.html['"]/);
  });

  test('interactive suitability guide and syllabus filter JS execute accurately in sandbox', () => {
    const scriptMatch = html.match(/<script>\s*(\/\/ Navigation toggle[\s\S]*?)<\/script>/);
    assert.ok(scriptMatch, 'Interactive script block missing');

    const titleEl = { innerHTML: '' };
    const summaryEl = { textContent: '' };
    const eligEl = { textContent: '' };
    const linksEl = { innerHTML: '' };
    const progressEl = { style: { width: '0%' } };
    const modalEl = { classList: { added: false, add(c) { if (c === 'show') this.added = true; }, remove() { this.added = false; } }, addEventListener() {} };
    const storage = {};
    const panels = [
      { dataset: { subjPanel: 'physics' }, hidden: false },
      { dataset: { subjPanel: 'biology' }, hidden: false }
    ];
    const tabBtns = [];
    function makeBtn(extraClass = '') {
      return {
        classes: new Set(extraClass ? [extraClass] : []),
        classList: {
          toggle(c, f) { f ? this.parent.classes.add(c) : this.parent.classes.delete(c); },
          add(c) { this.parent.classes.add(c); },
          remove(c) { this.parent.classes.delete(c); }
        },
        closest() { return { querySelectorAll() { return []; } }; }
      };
    }

    const sandbox = {
      document: {
        getElementById(id) {
          return {
            'suit-title': titleEl,
            'suit-summary': summaryEl,
            'suit-eligibility-note': eligEl,
            'suit-links': linksEl,
            'reading-progress': progressEl,
            'mockAuthModal': modalEl
          }[id] || null;
        },
        addEventListener() {},
        querySelector() { return null; },
        querySelectorAll(sel) {
          if (sel === '.syllabus-panel') return panels;
          if (sel === '.syllabus-tab') return tabBtns;
          return [];
        },
        documentElement: { scrollTop: 0, scrollHeight: 1000, clientHeight: 500 },
        body: { scrollTop: 0, style: {} }
      },
      window: { addEventListener() {}, scrollY: 0, location: { href: '' } },
      localStorage: {
        getItem: (k) => storage[k] || null,
        setItem: (k, v) => { storage[k] = String(v); },
        clear() { Object.keys(storage).forEach(k => delete storage[k]); }
      },
      String
    };

    vm.runInNewContext(scriptMatch[1], sandbox);

    // Exhaustively test stream x interest x strength x prep combinations
    const streams = ['PCM', 'PCB', 'PCMB'];
    const interests = ['research', 'engineering', 'both'];
    const strengths = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];
    const preps = ['jee', 'neet', 'boards', 'iat'];
    const btn = makeBtn();
    btn.classList.parent = btn;

    for (const s of streams) {
      for (const i of interests) {
        for (const st of strengths) {
          for (const pr of preps) {
            sandbox.setSuitability('stream', s, btn);
            sandbox.setSuitability('interest', i, btn);
            sandbox.setSuitability('strength', st, btn);
            sandbox.setSuitability('prep', pr, btn);
            assert.ok(titleEl.innerHTML.length > 10);
            assert.ok(summaryEl.textContent.length > 20);
            assert.match(eligEl.textContent, /provided|subject to/i);
            assert.ok(linksEl.innerHTML.includes('btn-primary'));
            assert.doesNotMatch(linksEl.innerHTML, /Start Free IAT Full Mock 01/);
          }
        }
      }
    }

    // Verify guest vs logged-in handleStartFreeMock behavior
    sandbox.handleStartFreeMock('unit_guest');
    assert.equal(storage.CURRENT_MOCK, '1');
    assert.equal(storage.CURRENT_MOCK_TYPE, 'FULL');
    assert.equal(modalEl.classList.added, true);

    storage.IAT_TOKEN = 'valid-token';
    sandbox.handleStartFreeMock('unit_auth');
    assert.equal(sandbox.window.location.href, '/mock_test/full_mock_test_homepage?pendingMock=1');

    sandbox.filterSyllabus('biology', null);
    assert.equal(panels[0].hidden, true);
    assert.equal(panels[1].hidden, false);
  });
});
