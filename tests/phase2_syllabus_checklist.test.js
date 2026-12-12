const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const PAGE_PATH = path.join(FE, 'news', 'iat-syllabus-2026-checklist.html');
const ENGINE_PATH = path.join(FE, 'assets', 'js', 'iat-syllabus-checklist.js');

function loadChecklistEngine() {
  const ctx = {};
  ctx.window = ctx;
  ctx.self = ctx;
  ctx.globalThis = ctx;
  vm.runInNewContext(fs.readFileSync(ENGINE_PATH, 'utf8'), ctx);
  return ctx.IAT_SYLLABUS_CHECKLIST;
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

describe('IISER IAT Syllabus & Interactive NCERT Checklist Verification', () => {
  const html = fs.readFileSync(PAGE_PATH, 'utf8');
  const engine = loadChecklistEngine();

  test('preserves canonical URL, title, meta description, single H1, indexability, JSON-LD, FAQs, and sitemap', () => {
    assert.match(html, /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/news\/iat-syllabus-2026-checklist">/);
    assert.doesNotMatch(html, /<meta\s+name="robots"\s+content="[^"]*noindex/i);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1);

    const desc = html.match(/<meta\s+name="description"[^>]*content="([^"]+)"/i);
    assert.ok(desc && desc[1].length >= 120 && desc[1].length <= 165, `Unexpected description length: ${desc?.[1]?.length}`);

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

    const faqCount = (html.match(/class="faq-btn"/g) || []).length;
    assert.ok(faqCount >= 7, `Expected >= 7 FAQs, got ${faqCount}`);

    const sitemap = fs.readFileSync(path.join(FE, 'sitemap.xml'), 'utf8');
    assert.ok(sitemap.includes('<loc>https://iisersmartprep.space/news/iat-syllabus-2026-checklist</loc>'));
  });

  test('discloses pending official 2027 syllabus status honestly and eliminates legacy fabrications/bugs', () => {
    assert.match(html, /will be released soon/i);
    assert.match(html, /Awaiting official release/i);
    assert.match(html, /60\s+MCQs/);
    assert.match(html, /240\s+Marks/i);
    assert.match(html, /180\s+Min/i);
    assert.match(html, /No Sectional Cutoffs/);
    assert.match(html, /closing ranks/i);
    assert.match(html, /240 to 180/);

    // Ensure old fabrications, broken pricing, and hidden CSS traps are gone
    assert.doesNotMatch(html, /Download Free PDF \(2\.4 MB\)/i);
    assert.doesNotMatch(html, /₹399|₹999|IAT_SALE_EXPIRY_4DAY/i);
    assert.doesNotMatch(html, /95%\s+yes/i);
    assert.match(html, /does not guarantee a fixed 50:50 split/i);
    assert.doesNotMatch(html, /equal weightage[^<]*30\s+questions\s+each/i);
    assert.doesNotMatch(html, /covers\s+80%\s+of\s+IAT/i);
    assert.doesNotMatch(html, /TCS iON/i);
    assert.doesNotMatch(html, /Reveal All Content/i);
    assert.doesNotMatch(html, /class="fade-in-up"/);
    assert.doesNotMatch(html, /\bcleanly\b/i);
    assert.doesNotMatch(html, /Implied from previous syllabus/i);
    assert.doesNotMatch(html, /href="#"/);
    assert.doesNotMatch(html, /href="\/[^"]+\.html"/i);

    // Balanced div tags
    const divOpen = (html.match(/<div\b/gi) || []).length;
    const divClose = (html.match(/<\/div>/gi) || []).length;
    assert.equal(divOpen, divClose, `Unmatched div tags: ${divOpen} open vs ${divClose} close`);
  });

  test('renders 106 interactive chapters across PCMB with valid local links and Mock 01 auth preservation', () => {
    const checkboxes = (html.match(/class="syllabus-cb"/g) || []).length;
    assert.equal(checkboxes, 106, `Expected 106 checkboxes, found ${checkboxes}`);

    assert.equal((html.match(/data-subject="physics" class=/g) || []).length, 0);
    assert.equal((html.match(/<tr class="syllabus-row" data-id="phy-/g) || []).length, 28);
    assert.equal((html.match(/<tr class="syllabus-row" data-id="chem-/g) || []).length, 19);
    assert.equal((html.match(/<tr class="syllabus-row" data-id="math-/g) || []).length, 27);
    assert.equal((html.match(/<tr class="syllabus-row" data-id="bio-/g) || []).length, 32);

    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    const localHrefs = hrefs.filter(h => h.startsWith('/'));
    assert.ok(localHrefs.length >= 150, 'Expected full Smart Notes & Quick Mock links per chapter');
    for (const h of localHrefs) {
      assert.equal(resolveRouteOnDisk(h), true, `Broken local href on syllabus page: ${h}`);
    }

    assert.match(html, /\/login\?mode=signup&amp;redirect=%2Fmock_test%2Fstart_test/);
    assert.match(html, /\/login\?mode=login&amp;redirect=%2Fmock_test%2Fstart_test/);
  });

  test('verifies IAT_SYLLABUS_CHECKLIST helper math, filtering, text summary, and blocked-storage fallback', () => {
    const sampleItems = [
      { id: 'phy-1', subject: 'physics', classLevel: '11', title: 'Units and Measurements', topics: 'SI units' },
      { id: 'chem-10', subject: 'chemistry', classLevel: '12', title: 'Solutions', topics: 'Raoult law' },
      { id: 'math-1', subject: 'mathematics', classLevel: '11', title: 'Sets', topics: 'Venn diagrams' },
      { id: 'bio-20', subject: 'biology', classLevel: '12', title: 'Sexual Reproduction', topics: 'Double fertilisation' }
    ];
    const doneMap = { 'phy-1': true, 'bio-20': true };
    const summary = engine.computeProgressSummary(sampleItems, doneMap);
    assert.equal(summary.total, 4);
    assert.equal(summary.done, 2);
    assert.equal(summary.pct, 50);
    assert.equal(summary.bySubject.physics.done, 1);
    assert.equal(summary.byClass['12'].done, 1);

    assert.equal(engine.filterChapterRecord({ ...sampleItems[0], done: true }, { subject: 'physics', classLevel: '11', status: 'done', query: 'units' }), true);
    assert.equal(engine.filterChapterRecord({ ...sampleItems[0], done: true }, { status: 'todo' }), false);

    const text = engine.formatSummaryText(sampleItems, doneMap);
    assert.match(text, /Overall Progress: 2 \/ 4 \(50%\)|2 \/ 4 chapters \(50%\)/);

    // Blocked storage adapter fallback test
    const throwingStorage = {
      getItem() { throw new Error('SecurityError'); },
      setItem() { throw new Error('SecurityError'); },
      removeItem() { throw new Error('SecurityError'); }
    };
    const adapter = engine.createStorageAdapter(throwingStorage);
    assert.equal(Object.keys(adapter.readMap()).length, 0);
    assert.equal(adapter.writeMap({ 'phy-1': true }), false);
    assert.equal(adapter.isAvailable(), false);
  });
});
