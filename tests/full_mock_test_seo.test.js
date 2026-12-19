const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const read = rel => fs.readFileSync(path.join(FE, rel), 'utf8');

const html = read('mock_test/full_mock_test_homepage.html');
const css = read('assets/css/full-mocks.css');
const js = read('assets/js/full-mocks.js');
const backend = fs.readFileSync(path.join(ROOT, 'backend', 'server.js'), 'utf8');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'backend', 'data', 'mockCatalog.json'), 'utf8'));

function resolveOnDisk(rawHref) {
  const clean = rawHref.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(FE, 'index.html'));
  const rel = clean.replace(/^\//, '').replace(/\/$/, '');
  return (
    fs.existsSync(path.join(FE, rel)) ||
    fs.existsSync(path.join(FE, rel + '.html')) ||
    fs.existsSync(path.join(FE, rel, 'index.html'))
  );
}

describe('Full Mock Test Page — Technical SEO, Content & Security', () => {
  test('Preserves canonical metadata, OG image and single semantic H1', () => {
    assert.match(html, /<title>IISER IAT 2027 Mock Test Series \| Free Full-Length Test<\/title>/);
    const desc = html.match(/<meta name="description" content="([^"]+)"/)[1];
    assert.ok(desc.length >= 120 && desc.length <= 165, `Description length ${desc.length}`);
    assert.match(html, /<link rel="canonical" href="https:\/\/iisersmartprep\.space\/mock_test\/full_mock_test_homepage" \/>/);
    assert.match(html, /<meta name="robots" content="index, follow,/);
    assert.doesNotMatch(html, /pages\.dev/);
    assert.ok(html.includes('content="https://iisersmartprep.space/assets/images/iat-mock-tests-2027.jpg"'));
    assert.ok(fs.existsSync(path.join(FE, 'assets/images/iat-mock-tests-2027.jpg')));

    const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m =>
      m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    );
    assert.deepEqual(h1s, ['IISER IAT 2027 Mock Test Series']);
  });

  test('Structured data contains valid CollectionPage, BreadcrumbList and 1:1 matching 12-item FAQPage', () => {
    const ldJson = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const graph = ldJson['@graph'];
    assert.ok(graph.some(n => n['@type'] === 'CollectionPage'));
    assert.ok(graph.some(n => n['@type'] === 'BreadcrumbList'));
    const faqSchema = graph.find(n => n['@type'] === 'FAQPage');
    assert.equal(faqSchema.mainEntity.length, 12);

    const visibleFaqs = [...html.matchAll(/<details class="faq-item">\s*<summary class="faq-question">([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/g)]
      .map(m => ({ q: m[1].trim(), a: m[2].trim() }));
    assert.equal(visibleFaqs.length, 12);

    faqSchema.mainEntity.forEach((item, idx) => {
      assert.equal(visibleFaqs[idx].q, item.name, `FAQ question ${idx + 1} mismatch`);
      assert.equal(visibleFaqs[idx].a, item.acceptedAnswer.text, `FAQ answer ${idx + 1} mismatch`);
    });

    // Guard against FAQ cannibalization with editorial guide /news/iiser-iat-mock-test
    const editorialHtml = read('news/iiser-iat-mock-test.html');
    for (const faq of visibleFaqs) {
      assert.ok(!editorialHtml.includes(faq.q), `Duplicate FAQ heading shared with editorial guide: ${faq.q}`);
    }
  });

  test('Preserves 45 mock buttons aligned with backend mockCatalog.json and accessible Free/Pro labels', () => {
    const buttons = [...html.matchAll(/data-mock-id="(\d+)" data-difficulty="([^"]+)" aria-pressed="(?:true|false)" aria-label="([^"]+)"/g)];
    assert.equal(buttons.length, 45);
    assert.equal(catalog.length, 45);

    buttons.forEach((m, idx) => {
      const id = Number(m[1]);
      const diff = m[2];
      const label = m[3];
      assert.equal(id, idx + 1);
      assert.equal(diff, catalog[idx].difficulty);
      const tier = id === 1 ? 'Free' : 'Pro';
      assert.ok(label.includes(`IAT Full Mock Test ${String(id).padStart(2, '0')} — ${tier}`), label);
      assert.ok(label.includes(diff), label);
    });
  });

  test('Verified exam pattern, performance preview arithmetic, and Pro Pass price match authoritative sources', () => {
    assert.match(html, /Practise with the <em>IISER IAT exam pattern\.<\/em>/);
    assert.match(html, /\+4 marks/);
    assert.match(html, /−1 mark/);
    assert.match(html, /0 marks/);

    const [, proAmount] = backend.match(/annual:\s*\{\s*amount:\s*(\d+)/);
    assert.equal(proAmount, '599');
    assert.ok(html.includes(`₹${proAmount}`));
    assert.doesNotMatch(html, /₹(?:499|799|999|1499|1999)/);

    // Performance preview math consistency: 44*4 - 12 = 164; 46+38+36+44 = 164; 44/56 = 78.6%
    assert.match(html, /Overall score<\/dt><dd>164 <small>\/ 240/);
    assert.match(html, /Accuracy<\/dt><dd>78\.6%/);
    assert.match(html, /Negative marks<\/dt><dd>−12/);
    assert.match(html, /Physics<\/dt><dd>46 \/ 60/);
    assert.match(html, /Chemistry<\/dt><dd>38 \/ 60/);
    assert.match(html, /Mathematics<\/dt><dd>36 \/ 60/);
    assert.match(html, /Biology<\/dt><dd>44 \/ 60/);
    assert.match(html, /Illustrative preview/);
  });

  test('Internal links are extensionless, valid on disk, and connect key IAT workflows', () => {
    const htmlNoScripts = html.replace(/<script\b[\s\S]*?<\/script>/gi, '');
    const hrefs = [...htmlNoScripts.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]);

    for (const required of [
      '/smart_notes/smart_notes_home',
      '/mock_test/quick_mock_homepage',
      '/pyqs/pyq',
      '/news/iiser-iat-mock-test',
      '/news/iiser-iat-marks-vs-rank-2026',
      '/iiser-iat-college-predictor',
      '/news/iiser-iat-formula-sheet',
      '/news/iat-syllabus-2026-checklist',
      '/news/iiser-iat-2027-preparation-strategy',
    ]) {
      assert.ok(hrefs.some(h => h.startsWith(required)), `Missing contextual internal link: ${required}`);
    }

    for (const rawHref of hrefs) {
      if (rawHref.startsWith('#') || rawHref.startsWith('https://')) {
        assert.ok(!rawHref.includes('pages.dev'), `Preview domain leaked: ${rawHref}`);
        continue;
      }
      assert.ok(!rawHref.includes('.html'), `Forbidden .html href found: ${rawHref}`);
      assert.ok(resolveOnDisk(rawHref), `Broken internal link: ${rawHref}`);
    }
  });

  test('Preserves security boundaries and lazy third-party checkout loading', () => {
    assert.doesNotMatch(html, /https:\/\/checkout\.razorpay\.com\/v1\/checkout\.js"><\/script>/);
    assert.match(html, /function ensureRazorpaySdk\(\)/);
    assert.doesNotMatch(html, /"IAT_FULL_02"|mock02\.json|"correct":\s*0/);
    assert.match(html, /normalizeMockId/);
    assert.match(js, /fetchPlan/);
    assert.match(read('mock_test/start_test.html'), /<meta name="robots" content="noindex, nofollow">/);
    assert.match(read('mock_test/result.html'), /<meta name="robots" content="noindex, nofollow">/);
    assert.match(css, /\.fm-question:not\(\[hidden\]\)\s+\.fm-explain p\[hidden\]/);
  });
});
