const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const PAGE_PATH = path.join(FE, 'news', 'iiser-iat-marks-vs-rank-2026.html');
const DATA_PATH = path.join(FE, 'assets', 'js', 'iat-predictor-data.js');
const PLANNER_PATH = path.join(FE, 'assets', 'js', 'iat-score-planner.js');

function loadRuntime() {
  const ctx = {};
  ctx.window = ctx;
  ctx.self = ctx;
  ctx.globalThis = ctx;
  vm.runInNewContext(fs.readFileSync(DATA_PATH, 'utf8'), ctx);
  vm.runInNewContext(fs.readFileSync(PLANNER_PATH, 'utf8'), ctx);
  return {
    data: ctx.IAT_ADMISSION_DATA,
    planner: ctx.IAT_SCORE_PLANNER
  };
}

function getRedirectRoutes() {
  const redirectsPath = path.join(FE, '_redirects');
  if (!fs.existsSync(redirectsPath)) return new Set();
  const lines = fs.readFileSync(redirectsPath, 'utf8').split(/\r?\n/);
  const routes = new Set();
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const src = trimmed.split(/\s+/)[0];
    if (src && !src.includes('*')) routes.add(src);
  }
  return routes;
}

const REDIRECT_ROUTES = getRedirectRoutes();

function resolveRouteOnDisk(rawHref) {
  const clean = rawHref.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(FE, 'index.html'));
  if (REDIRECT_ROUTES.has(clean)) return true;
  const trimmed = clean.replace(/^\//, '').replace(/\/$/, '');
  return (
    fs.existsSync(path.join(FE, trimmed)) ||
    fs.existsSync(path.join(FE, trimmed + '.html')) ||
    fs.existsSync(path.join(FE, trimmed, 'index.html'))
  );
}

function formatRange(band) {
  if (!band || band.lowRank == null || band.highRank == null) return 'Insufficient data';
  return `${band.lowRank.toLocaleString('en-US')}–${band.highRank.toLocaleString('en-US')}`;
}

function stripTags(str) {
  return str
    .replace(/&ndash;|&#8211;/g, '–')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s*[–]\s*/g, '–')
    .trim();
}

describe('IISER IAT Marks vs Rank 2026 — SEO, Dataset Parity & Target Score Planner', () => {
  const html = fs.readFileSync(PAGE_PATH, 'utf8');
  const { data, planner } = loadRuntime();

  test('preserves canonical URL, title, indexability, single H1, JSON-LD, FAQs, and sitemap inclusion', () => {
    assert.match(
      html,
      /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/news\/iiser-iat-marks-vs-rank-2026">/
    );
    assert.match(
      html,
      /<title>IISER IAT Marks vs Rank 2026 &amp; Expected 2027 Cutoffs<\/title>/
    );
    const descMatch = html.match(/<meta\s+name="description"[^>]*content="([^"]+)"/i);
    assert.ok(descMatch, 'Expected meta description');
    assert.ok(descMatch[1].length >= 110 && descMatch[1].length <= 165, `Meta description length out of range: ${descMatch[1].length}`);

    assert.match(
      html,
      /<meta\s+property="og:url"\s+content="https:\/\/iisersmartprep\.space\/news\/iiser-iat-marks-vs-rank-2026">/
    );
    assert.doesNotMatch(html, /<meta\s+name="robots"\s+content="[^"]*noindex/i);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1, 'Expected exactly one H1');

    const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    assert.ok(ldBlocks.length >= 1, 'Expected JSON-LD structured data');
    const types = [];
    for (const block of ldBlocks) {
      const parsed = JSON.parse(block[1]);
      if (parsed['@graph']) {
        for (const node of parsed['@graph']) types.push(node['@type']);
      } else if (parsed['@type']) {
        types.push(parsed['@type']);
      }
    }
    assert.ok(types.includes('BreadcrumbList'), 'Expected BreadcrumbList schema');
    assert.ok(types.includes('WebPage'), 'Expected WebPage schema');
    assert.ok(types.includes('Article'), 'Expected Article schema');
    assert.doesNotMatch(html, /AggregateRating/i);

    const faqCount = (html.match(/class="faq-btn"/g) || []).length;
    assert.ok(faqCount >= 14, `Expected at least 14 FAQ items, found ${faqCount}`);

    const sitemap = fs.readFileSync(path.join(FE, 'sitemap.xml'), 'utf8');
    assert.ok(
      sitemap.includes('<loc>https://iisersmartprep.space/news/iiser-iat-marks-vs-rank-2026</loc>'),
      'Expected URL in sitemap.xml'
    );
  });

  test('removes fabricated legacy statistics, broken pricing, and syllabus errors while enforcing accuracy', () => {
    assert.doesNotMatch(html, /1,40,000\+|140,000\+/i);
    assert.doesNotMatch(html, /2,100\+/i);
    assert.doesNotMatch(html, /899/);
    assert.doesNotMatch(html, /65%/);
    assert.doesNotMatch(html, /Mathematical Reasoning/i);
    assert.doesNotMatch(html, /99\.95\+|percentile\s+(table|cutoff)/i);
    assert.doesNotMatch(html, /exact\s+TCS\s+iON|TCS\s+iON\s+Mocks/i);
    assert.doesNotMatch(html, /\(210\)|\(125\)/);
    assert.doesNotMatch(html, /guaranteed\s+(admission|seat)|100%\s+chance|confirmed\s+cutoff/i);
    assert.doesNotMatch(html, /cdn\.tailwindcss\.com/i);
    assert.doesNotMatch(html, /utm_source=/i);
    assert.doesNotMatch(html, /href="#"/);
    assert.doesNotMatch(html, /href="\/[^"]+\.html"/i);

    // Corrected 3+1 arithmetic (3 x 40..48 = 120..144; + 16..24 = 136..168)
    assert.match(html, /120\s*(?:to|–|-)\s*144/i);
    assert.match(html, /16\s*(?:to|–|-)\s*24/i);
    assert.match(html, /136\s*(?:to|–|-)\s*168/i);

    // Worked score targets
    assert.match(html, /120-mark target[\s\S]{0,80}30/i);
    assert.match(html, /150-mark target[\s\S]{0,80}38/i);
    assert.match(html, /160-mark target[\s\S]{0,80}40/i);
    assert.match(html, /180-mark target[\s\S]{0,80}45/i);

    // Overall AIR warning & partner/seat clarifications
    assert.match(html, /overall\s+ranks|Overall\s+AIR/i);
    assert.match(html, /2,343/);
    assert.match(html, /B\.S\.[^<]{0,25}Chemistry[\s\S]{0,160}PCB/i);

    // Shared JS & Auth modal
    assert.match(html, /src="\/assets\/js\/iat-predictor-data\.js"/);
    assert.match(html, /src="\/assets\/js\/iat-score-planner\.js"/);
    assert.match(html, /id="mockAuthModal"/);
    assert.match(html, /handleStartFreeMock/);
  });

  test('verifies every local anchor link resolves cleanly on disk or via _redirects', () => {
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    const localHrefs = hrefs.filter(h => h.startsWith('/'));
    assert.ok(localHrefs.length >= 15, 'Expected internal links on page');
    for (const h of localHrefs) {
      assert.equal(resolveRouteOnDisk(h), true, `Broken local href on Marks vs Rank page: ${h}`);
    }
  });

  test('maintains 100% dataset parity between crawlable HTML tables and iat-predictor-data.js', () => {
    const mvrTbody = html.match(/<tbody id="marksVsRankBody">([\s\S]*?)<\/tbody>/);
    assert.ok(mvrTbody, 'Missing #marksVsRankBody in HTML');
    const rowStrings = [...mvrTbody[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(m => stripTags(m[1]));

    const expectedMarks = [200, 180, 160, 150, 140, 120, 100];
    assert.equal(rowStrings.length, expectedMarks.length, 'Expected 7 score checkpoints in #marksVsRankBody');

    const getScenario = year => data.MARKS_TO_RANK_SCENARIOS[year];
    for (let idx = 0; idx < expectedMarks.length; idx++) {
      const m = expectedMarks[idx];
      const row = rowStrings[idx];
      assert.ok(row.includes(String(m)), `Row ${idx} missing mark ${m}`);

      for (const year of ['2026', '2025', '2024']) {
        const scenario = getScenario(year);
        assert.ok(scenario && Array.isArray(scenario.anchors), `Missing anchors for ${year}`);
        const band = scenario.anchors.find(b => b.marks === m);
        if (!band) {
          assert.match(row, /Insufficient data/i, `Expected Insufficient data for ${year} @ ${m} marks`);
        } else {
          const expectedText = formatRange(band);
          assert.ok(
            row.includes(expectedText),
            `Parity mismatch for ${year} @ ${m} marks: expected "${expectedText}" in row "${row}"`
          );
        }
      }
    }

    // Verify official 2026 campus & category closing ranks parity
    const campusTbody = html.match(/<tbody id="campusCutoffsBody">([\s\S]*?)<\/tbody>/);
    assert.ok(campusTbody, 'Missing #campusCutoffsBody');
    const catTbody = html.match(/<tbody id="categoryCutoffsBody">([\s\S]*?)<\/tbody>/);
    assert.ok(catTbody, 'Missing #categoryCutoffsBody');

    const checkRecord = (instId, roundLabel, cat, htmlChunk, subtype) => {
      const rec = data.CLOSING_RANK_RECORDS.find(
        r =>
          r.year === 2026 &&
          r.instituteId === instId &&
          r.round === roundLabel &&
          r.category === cat &&
          (!subtype || r.reservationSubtype === subtype)
      );
      assert.ok(rec && rec.closingRank != null, `Missing record ${instId} ${roundLabel} ${cat} in shared dataset`);
      const formatted = rec.closingRank.toLocaleString('en-US');
      assert.ok(htmlChunk.includes(formatted), `Expected ${instId} ${roundLabel} ${cat} = ${formatted} in HTML table`);
    };

    for (const id of ['Pune', 'Kolkata', 'Mohali', 'Bhopal', 'TVM', 'Tirupati', 'Berhampur']) {
      checkRecord(id, 'Round 1', 'GEN', campusTbody[1]);
      checkRecord(id, 'Round 1', 'GEN', catTbody[1]);
      checkRecord(id, 'Round 1', 'EWS', catTbody[1]);
      checkRecord(id, 'Round 1', 'OBC', catTbody[1]);
      checkRecord(id, 'Round 1', 'SC', catTbody[1]);
      checkRecord(id, 'Round 1', 'ST', catTbody[1]);
    }

    // Berhampur Round 9 & Pune Round 3
    for (const cat of ['GEN', 'EWS', 'OBC', 'SC', 'ST']) {
      checkRecord('Berhampur', 'Round 9 (Final)', cat, html);
    }
    checkRecord('Pune', 'Round 3', 'GEN', html);

    // Partner cutoffs parity (IISc & IITM)
    checkRecord('IISc', 'Round 2 (09 Jul 2026)', 'GEN', html, 'Gender-Neutral');
    checkRecord('IISc', 'Round 2 (09 Jul 2026)', 'OBC', html, 'Gender-Neutral');
    const iitmMse = data.CLOSING_RANK_RECORDS.find(
      r => r.instituteId === 'IITM' && /Medical Sciences/i.test(r.programmeName) && r.category === 'GEN' && r.reservationSubtype === 'Gender-Neutral'
    );
    assert.ok(iitmMse && html.includes(iitmMse.closingRank.toLocaleString('en-US')), 'Expected IITM MSE GEN cutoff in HTML');
    const iitmChem = data.CLOSING_RANK_RECORDS.find(
      r => r.instituteId === 'IITM' && /Chemistry/i.test(r.programmeName) && r.category === 'GEN' && r.reservationSubtype === 'Gender-Neutral'
    );
    assert.ok(iitmChem && html.includes(iitmChem.closingRank.toLocaleString('en-US')), 'Expected IITM Chemistry GEN cutoff in HTML');
  });

  test('verifies IAT_SCORE_PLANNER default, bounds, clamping, negative marks, and reset behavior', () => {
    const def = planner.evaluatePlan(planner.DEFAULT_STATE);
    assert.equal(def.valid, true);
    assert.equal(def.totalScore, 128);
    assert.equal(def.targetScore, 150);
    assert.equal(def.totalCorrect, 34);
    assert.equal(def.totalIncorrect, 8);
    assert.equal(def.totalUnattempted, 18);
    assert.equal(def.totalNegativeLost, 8);
    assert.equal(def.gap, 22);
    assert.equal(def.targetReached, false);

    // Max score: 60 correct, 0 incorrect => 240
    const maxRes = planner.evaluatePlan({
      targetScore: 240,
      subjects: {
        physics: { correct: 15, incorrect: 0 },
        chemistry: { correct: 15, incorrect: 0 },
        mathematics: { correct: 15, incorrect: 0 },
        biology: { correct: 15, incorrect: 0 }
      }
    });
    assert.equal(maxRes.valid, true);
    assert.equal(maxRes.totalScore, 240);
    assert.equal(maxRes.totalUnattempted, 0);
    assert.equal(maxRes.totalNegativeLost, 0);
    assert.equal(maxRes.targetReached, true);

    // Min/negative score: 0 correct, 60 incorrect => -60
    const minRes = planner.evaluatePlan({
      targetScore: 100,
      subjects: {
        physics: { correct: 0, incorrect: 15 },
        chemistry: { correct: 0, incorrect: 15 },
        mathematics: { correct: 0, incorrect: 15 },
        biology: { correct: 0, incorrect: 15 }
      }
    });
    assert.equal(minRes.valid, true);
    assert.equal(minRes.totalScore, -60);
    assert.equal(minRes.totalUnattempted, 0);
    assert.equal(minRes.totalNegativeLost, 60);
    assert.equal(minRes.gap, 160);

    // Zero score: 0 correct, 0 incorrect => 0
    const zeroRes = planner.evaluatePlan({
      targetScore: 0,
      subjects: {
        physics: { correct: 0, incorrect: 0 },
        chemistry: { correct: 0, incorrect: 0 },
        mathematics: { correct: 0, incorrect: 0 },
        biology: { correct: 0, incorrect: 0 }
      }
    });
    assert.equal(zeroRes.valid, true);
    assert.equal(zeroRes.totalScore, 0);
    assert.equal(zeroRes.totalUnattempted, 60);
    assert.equal(zeroRes.targetReached, true);

    // Invalid subject & target inputs
    assert.equal(planner.calculateSubjectScore(16, 0).valid, false);
    assert.equal(planner.calculateSubjectScore(10, 6).valid, false);
    assert.equal(planner.calculateSubjectScore(-1, 0).valid, false);
    assert.equal(planner.calculateSubjectScore(4.5, 0).valid, false);
    assert.equal(planner.calculateSubjectScore('abc', 0).valid, false);
    assert.equal(planner.validateTargetScore(-61).valid, false);
    assert.equal(planner.validateTargetScore(241).valid, false);
    assert.equal(planner.validateTargetScore(150.5).valid, false);
    assert.equal(planner.validateTargetScore(-60).valid, true);
    assert.equal(planner.validateTargetScore(240).valid, true);

    // Clamping (convert VM-realm object to plain host object before deepStrictEqual)
    assert.deepEqual(JSON.parse(JSON.stringify(planner.clampSubjectPair(10, 10, 'correct'))), { correct: 10, incorrect: 5 });
    assert.deepEqual(JSON.parse(JSON.stringify(planner.clampSubjectPair(10, 10, 'incorrect'))), { correct: 5, incorrect: 10 });

    // Target reached
    const beatTarget = planner.evaluatePlan({
      targetScore: 150,
      subjects: {
        physics: { correct: 12, incorrect: 0 },
        chemistry: { correct: 12, incorrect: 0 },
        mathematics: { correct: 10, incorrect: 1 },
        biology: { correct: 6, incorrect: 1 }
      }
    });
    assert.equal(beatTarget.valid, true);
    assert.equal(beatTarget.totalScore, 158);
    assert.equal(beatTarget.targetReached, true);
    assert.ok(beatTarget.gap <= 0);

    // Reset restores default
    const reset = planner.resetPlan();
    assert.equal(reset.totalScore, 128);
    assert.equal(reset.targetScore, 150);
  });
});
