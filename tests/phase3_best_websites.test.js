const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const PAGE_PATH = path.join(FE, 'news', 'best-iiser-preparation-websites.html');
const SELECTOR_PATH = path.join(FE, 'assets', 'js', 'iat-platform-selector.js');

function loadSelector() {
  const ctx = {};
  ctx.window = ctx;
  ctx.self = ctx;
  ctx.globalThis = ctx;
  vm.runInNewContext(fs.readFileSync(SELECTOR_PATH, 'utf8'), ctx);
  return ctx.IAT_PLATFORM_SELECTOR;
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

describe('Phase 3.1: Best IISER Preparation Websites Guide Verification', () => {
  const html = fs.readFileSync(PAGE_PATH, 'utf8');
  const selector = loadSelector();

  test('validates canonical URL, SEO metadata, indexability, single H1, and truthful JSON-LD', () => {
    assert.match(html, /<title>7 Best IISER IAT Preparation Websites in 2027 \(Free &amp; Paid\)<\/title>/);
    assert.match(html, /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/news\/best-iiser-preparation-websites">/);
    assert.doesNotMatch(html, /<meta\s+name="robots"\s+content="[^"]*noindex/i);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1);

    const desc = html.match(/<meta\s+name="description"[^>]*content="([^"]+)"/i);
    assert.ok(desc && desc[1].length >= 120 && desc[1].length <= 165, `Description length out of bounds: ${desc?.[1]?.length}`);

    const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    assert.ok(ldBlocks.length >= 1);
    const types = [];
    for (const b of ldBlocks) {
      const parsed = JSON.parse(b[1]);
      if (parsed['@graph']) {
        for (const node of parsed['@graph']) types.push(node['@type']);
      }
    }
    assert.ok(types.includes('Organization'));
    assert.ok(types.includes('WebPage'));
    assert.ok(types.includes('BreadcrumbList'));
    assert.ok(types.includes('Article'));
    assert.ok(types.includes('ItemList'));
    assert.doesNotMatch(html, /"@type"\s*:\s*"(AggregateRating|Review|Course)"/i);

    const faqCount = (html.match(/class="faq-btn"/g) || []).length;
    assert.equal(faqCount, 12);

    const feSitemap = fs.readFileSync(path.join(FE, 'sitemap.xml'), 'utf8');
    const rootSitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
    assert.ok(feSitemap.includes('<loc>https://iisersmartprep.space/news/best-iiser-preparation-websites</loc>'));
    assert.ok(rootSitemap.includes('<loc>https://iisersmartprep.space/news/best-iiser-preparation-websites</loc>'));
  });

  test('enforces honest disclosure, verified pricing/inventory numbers, and zero fake ratings', () => {
    assert.match(html, /IISER SmartPrep publishes this guide/i);
    assert.match(html, /Not publicly confirmed/i);
    assert.match(html, /No live faculty video classes/i);
    assert.match(html, /exclusive of 18% GST|\+18% GST/i);
    assert.match(html, /Illustrative Sample Data/i);
    assert.match(html, /45 full mocks/i);
    assert.match(html, /319 quick\/chapter/i);
    assert.match(html, /420 PYQs|420 interactive PYQs/i);
    assert.match(html, /₹599/);
    assert.doesNotMatch(html, /Ananya Sharma|Rahul Verma|100% placement/i);
    for (const domain of ['iiseradmission.in', 'prep4iiser.com', 'sciastra.com', 'classpeiat.com', 'pw.live', 'educato.com', 'ourmocks.com', 'crisprlearning.com']) {
      assert.ok(html.includes(domain), `Missing verified source domain: ${domain}`);
    }
  });

  test('deterministic platform selector never manipulates results when coaching/free rules apply', () => {
    const freeRes = selector.evaluatePlatforms({ budget: 'free', stream: 'pcmb', goal: 'official-baseline', liveClasses: 'no', mentorship: 'no', analytics: 'no' });
    assert.equal(freeRes.topMatches[0].platform.id, 'iiseradmission');
    assert.ok(freeRes.topMatches.some(m => m.platform.id === 'smartprep'));

    const coachRes = selector.evaluatePlatforms({ budget: 'above-5000', stream: 'dropper', goal: 'live-coaching', liveClasses: 'yes', mentorship: 'yes', analytics: 'yes' });
    const topCoachIds = coachRes.topMatches.map(m => m.platform.id);
    assert.ok(!topCoachIds.includes('smartprep'), 'Self-study platform should NOT rank in top 4 when live classes + mentorship are required');
    assert.ok(topCoachIds.includes('sciastra') && topCoachIds.includes('classpe') && topCoachIds.includes('prep4iiser'));

    const budgetRes = selector.evaluatePlatforms({ budget: 'under-1000', stream: 'pcm', goal: 'mocks-self-study', liveClasses: 'no', mentorship: 'no', analytics: 'yes' });
    const topBudgetIds = budgetRes.topMatches.map(m => m.platform.id);
    assert.ok(topBudgetIds.includes('smartprep'));
    assert.ok(topBudgetIds.includes('prep4iiser'));
    const classpeEntry = budgetRes.allScored.find(m => m.platform.id === 'classpe');
    assert.ok(classpeEntry.gaps.some(g => g.includes('18% GST')));
  });

  test('verifies local product showcase WebPs, zero .html internal links, Mock 01 auth modal, and inbound links', () => {
    for (const imgRel of [
      '/assets/seo/mock-test-showcase-desktop.webp',
      '/assets/seo/mock-test-analysis-preview.webp',
      '/assets/seo/quick-mocks-library-preview.webp',
      '/assets/seo/smart-notes-formula-preview.webp'
    ]) {
      assert.ok(html.includes(imgRel), `Missing image src: ${imgRel}`);
      const fp = path.join(FE, imgRel.replace(/^\//, ''));
      assert.ok(fs.existsSync(fp) && fs.statSync(fp).size > 2000, `Missing/empty image asset: ${fp}`);
    }

    const htmlNoScript = html.replace(/<script[\s\S]*?<\/script>/gi, '');
    const hrefs = [...htmlNoScript.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    for (const href of hrefs) {
      if (href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) continue;
      assert.ok(!href.endsWith('.html'), `Internal link uses .html suffix: ${href}`);
      assert.ok(resolveRouteOnDisk(href), `Unresolved internal link on disk: ${href}`);
    }

    assert.ok(html.includes('/login?mode=signup&redirect=%2Fmock_test%2Ffull_mock_test_homepage'));

    for (const linker of [
      'news-and-announcements.html',
      'news/iiser-iat-mock-test.html',
      'news/iiser-iat-2027-preparation-strategy.html',
      'news/iiser-iat-vs-jee-the-complete-guide.html',
      'news/iiser-iat-marks-vs-rank-2026.html',
      'news/iat-syllabus-2026-checklist.html'
    ]) {
      const src = fs.readFileSync(path.join(FE, linker), 'utf8');
      assert.ok(src.includes('/news/best-iiser-preparation-websites'), `Missing contextual inbound link in ${linker}`);
    }
  });
});
