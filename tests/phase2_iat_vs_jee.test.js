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
    assert.match(html, /75 compulsory questions/);
    assert.match(html, /300 marks/);
    assert.match(html, /~2,343 seats/);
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
            'reading-progress': progressEl
          }[id] || null;
        },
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
      localStorage: { getItem: () => null, clear() {} },
      String
    };

    vm.runInNewContext(scriptMatch[1], sandbox);

    const b1 = makeBtn();
    b1.classList.parent = b1;
    sandbox.setSuitability('stream', 'PCB', b1);
    sandbox.setSuitability('interest', 'engineering', b1);
    assert.match(titleEl.innerHTML, /Mathematics requirements/i);
    assert.match(eligEl.textContent, /Class 12 Mathematics/i);

    sandbox.setSuitability('stream', 'PCM', b1);
    sandbox.setSuitability('interest', 'research', b1);
    assert.match(titleEl.innerHTML, /IISER IAT/i);
    assert.match(summaryEl.textContent, /NCERT Biology/i);

    sandbox.filterSyllabus('biology', null);
    assert.equal(panels[0].hidden, true);
    assert.equal(panels[1].hidden, false);
  });
});
