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
  const decoded = rawHref.replace(/&amp;/g, '&');
  const clean = decoded.split('#')[0].split('?')[0];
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
    assert.match(html, /<title>IISER IAT Syllabus 2027: Subject-Wise Interactive Checklist<\/title>/);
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

    // Ensure old fabrications, broken pricing, hidden CSS traps, and wrong wording are gone
    assert.doesNotMatch(html, /Download Free PDF \(2\.4 MB\)/i);
    assert.doesNotMatch(html, /₹399|₹999|IAT_SALE_EXPIRY_4DAY/i);
    assert.doesNotMatch(html, /95%\s+yes/i);
    assert.doesNotMatch(html, /279\s+Quick/i);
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

    // Official IB_IAT_2026_ENG.pdf brochure link & key retained subtopics present in crawlable DOM
    assert.match(html, /https:\/\/web\.iiseradmission\.in\/assets\/pdfs\/IB_IAT_2026_ENG\.pdf/);
    assert.match(html, /Newton[’']s law of cooling/i);
    assert.match(html, /Carnot engine/i);
    assert.match(html, /Energy of an orbiting satellite/i);
    assert.match(html, /Applications of elastic behaviour of materials/i);
    assert.match(html, /Energy stored in a capacitor/i);
    assert.match(html, /Cartesian and vector equation of a plane/i);

    // Balanced div & details tags
    const divOpen = (html.match(/<div\b/gi) || []).length;
    const divClose = (html.match(/<\/div>/gi) || []).length;
    assert.equal(divOpen, divClose, `Unmatched div tags: ${divOpen} open vs ${divClose} close`);
    assert.equal((html.match(/class="topic-expand"/g) || []).length, 106, 'Expected 106 View All Syllabus Topics disclosures');
  });

  test('renders 106 chapters, verified Smart Notes only, valid chapter deep links, dashboard controls & Mock 01 auth', () => {
    const checkboxes = (html.match(/class="syllabus-cb"/g) || []).length;
    assert.equal(checkboxes, 106, `Expected 106 checkboxes, found ${checkboxes}`);

    assert.equal((html.match(/data-subject="physics" class=/g) || []).length, 0);
    assert.equal((html.match(/<tr class="syllabus-row" data-id="phy-/g) || []).length, 28);
    assert.equal((html.match(/<tr class="syllabus-row" data-id="chem-/g) || []).length, 19);
    assert.equal((html.match(/<tr class="syllabus-row" data-id="math-/g) || []).length, 27);
    assert.equal((html.match(/<tr class="syllabus-row" data-id="bio-/g) || []).length, 32);

    // Misrouted Smart Notes pages must NOT be linked; honest Notes Pending pills must be shown
    assert.doesNotMatch(html, /iat-biology-structural-organisation-in-plants-and-animals-short-notes/);
    assert.doesNotMatch(html, /iat-biology-genetics-and-evolution-short-notes/);
    assert.doesNotMatch(html, /iat-chemistry-aldehydes,-ketones,-and-carboxylic-acids-short-notes/);
    assert.equal((html.match(/class="mini-status-pill"/g) || []).length, 7, 'Expected 7 Notes Pending desktop pills (Chem 1 + Bio 6)');

    // Progress dashboard & print controls
    for (const id of ['totalChapterCount', 'totalDoneCount', 'totalRemainingCount', 'progressRingCircle', 'statClass11', 'statClass12', 'resetConfirmBar', 'printSnapshotSummary']) {
      assert.ok(html.includes(`id="${id}"`), `Missing dashboard/print element #${id}`);
    }

    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    const localHrefs = hrefs.filter(h => h.startsWith('/'));
    assert.ok(localHrefs.length >= 250, 'Expected full Smart Notes & Quick Mock links per chapter');
    for (const h of localHrefs) {
      assert.equal(resolveRouteOnDisk(h), true, `Broken local href on syllabus page: ${h}`);
    }

    // Verify every ?filter=...&q=... Quick Mock deep link matches an exact topic inside quick_mocks_config.js
    const qmCtx = { window: {} };
    vm.createContext(qmCtx);
    vm.runInContext(fs.readFileSync(path.join(FE, 'mock_test', 'quick_mocks_config.js'), 'utf8'), qmCtx);
    const topicBySubj = { physics: new Set(), chemistry: new Set(), math: new Set(), biology: new Set() };
    const subjAlias = { physics: 'physics', chemistry: 'chemistry', mathematics: 'math', math: 'math', biology: 'biology' };
    for (const item of qmCtx.window.QUICK_MOCKS_CONFIG) {
      const sk = subjAlias[item.category];
      if (sk) topicBySubj[sk].add(item.label.replace(/\s*-\s*Mock\s*\d+$/i, '').trim().toLowerCase());
    }
    const practiceHrefs = localHrefs.filter(h => h.startsWith('/mock_test/quick_mock_homepage?') && h.includes('q='));
    assert.ok(practiceHrefs.length >= 106, `Expected >= 106 chapter-specific Quick Mock deep links, found ${practiceHrefs.length}`);
    for (const pHref of practiceHrefs) {
      const u = new URL('https://iisersmartprep.space' + pHref.replace(/&amp;/g, '&'));
      const f = u.searchParams.get('filter');
      const q = (u.searchParams.get('q') || '').toLowerCase();
      assert.ok(topicBySubj[f] && topicBySubj[f].has(q), `Unmatched Quick Mock chapter deep link filter=${f} q=${q}`);
    }

    assert.match(html, /\/login\?mode=signup&amp;redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1/);
    assert.match(html, /\/login\?mode=login&amp;redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1/);
  });

  test('verifies IAT_SYLLABUS_CHECKLIST helper math, filtering, sanitization, corrupted storage & fallback', () => {
    const sampleItems = [
      { id: 'phy-1', subject: 'physics', classLevel: '11', title: 'Units and Measurements', topics: 'SI units', officialTopics: 'The international system (SI) of units; Dimensional analysis.' },
      { id: 'chem-10', subject: 'chemistry', classLevel: '12', title: 'Solutions', topics: 'Raoult law', officialTopics: 'Vapour Pressure of Liquid Solutions' },
      { id: 'math-1', subject: 'mathematics', classLevel: '11', title: 'Sets', topics: 'Venn diagrams', officialTopics: 'Ordered pairs. Cartesian products.' },
      { id: 'bio-20', subject: 'biology', classLevel: '12', title: 'Sexual Reproduction', topics: 'Double fertilisation', officialTopics: 'Apomixis and Polyembryony' }
    ];
    const doneMap = { 'phy-1': true, 'bio-20': true, 'bad-key!': 'invalid', 'chem-10': 'nope' };
    const clean = engine.sanitizeCompletedMap(doneMap);
    assert.deepEqual(Object.keys(clean), ['phy-1', 'bio-20']);

    const summary = engine.computeProgressSummary(sampleItems, doneMap);
    assert.equal(summary.total, 4);
    assert.equal(summary.done, 2);
    assert.equal(summary.remaining, 2);
    assert.equal(summary.pct, 50);
    assert.equal(summary.bySubject.physics.done, 1);
    assert.equal(summary.byClass['11'].done, 1);
    assert.equal(summary.byClass['12'].done, 1);

    assert.equal(engine.filterChapterRecord({ ...sampleItems[0], done: true }, { subject: 'physics', classLevel: '11', status: 'done', query: 'dimensional analysis' }), true);
    assert.equal(engine.filterChapterRecord({ ...sampleItems[0], done: true }, { status: 'todo' }), false);

    const text = engine.formatSummaryText(sampleItems, doneMap);
    assert.match(text, /Overall Progress: 2 \/ 4 chapters completed \(50%\)/);

    // Corrupted JSON recovery test
    let storeVal = '{not valid json!!!';
    const corruptStorage = {
      getItem: () => storeVal,
      setItem: (_k, v) => { storeVal = v; },
      removeItem: () => { storeVal = null; }
    };
    const corruptAdapter = engine.createStorageAdapter(corruptStorage);
    assert.deepEqual(JSON.parse(JSON.stringify(corruptAdapter.readMap())), {});
    assert.equal(corruptAdapter.wasCorruptedRecovered(), true);
    assert.equal(corruptAdapter.isAvailable(), true);
    assert.equal(storeVal, '{}');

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
