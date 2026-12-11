const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const PAGE_PATH = path.join(FE, 'iiser-iat-college-predictor.html');
const DATA_PATH = path.join(FE, 'assets', 'js', 'iat-predictor-data.js');
const ENGINE_PATH = path.join(FE, 'assets', 'js', 'iat-predictor-engine.js');

function loadPredictorRuntime() {
  const ctx = {};
  ctx.window = ctx;
  ctx.self = ctx;
  ctx.globalThis = ctx;
  vm.runInNewContext(fs.readFileSync(DATA_PATH, 'utf8'), ctx);
  vm.runInNewContext(fs.readFileSync(ENGINE_PATH, 'utf8'), ctx);
  return {
    data: ctx.IAT_ADMISSION_DATA,
    engine: ctx.IAT_PREDICTOR_ENGINE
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

describe('IISER College & Rank Predictor 2027 — SEO, Statistical & Functional Verification', () => {
  const html = fs.readFileSync(PAGE_PATH, 'utf8');
  const { data, engine } = loadPredictorRuntime();

  test('preserves canonical URL, indexability, metadata, single H1, FAQs, and sitemap inclusion', () => {
    assert.match(html, /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/iiser-iat-college-predictor">/);
    assert.match(html, /<title>IISER College &amp; Rank Predictor 2027 \| IAT Cutoffs &amp; Marks vs Rank<\/title>/);
    assert.match(html, /<meta\s+name="description"[\s\S]*?content="Estimate your IAT rank and explore IISER admission options using 2026 round-wise closing ranks, category filters and historical marks vs rank trends\.">/);
    assert.doesNotMatch(html, /<meta\s+name="robots"\s+content="[^"]*noindex/i);
    assert.match(html, /<meta\s+property="og:url"\s+content="https:\/\/iisersmartprep\.space\/iiser-iat-college-predictor">/);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1);

    const faqCount = (html.match(/class="faq-item"/g) || []).length;
    assert.equal(faqCount, 13, 'Must render all 13 verified admission planning FAQs');

    const sitemap = fs.readFileSync(path.join(FE, 'sitemap.xml'), 'utf8');
    assert.ok(sitemap.includes('<loc>https://iisersmartprep.space/iiser-iat-college-predictor</loc>'));
  });

  test('structured data includes BreadcrumbList + WebApplication without fake AggregateRating', () => {
    const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    assert.ok(ldBlocks.length >= 1, 'Expected JSON-LD structured data block');
    const types = [];
    for (const block of ldBlocks) {
      const parsed = JSON.parse(block[1]);
      if (parsed['@graph']) {
        for (const node of parsed['@graph']) types.push(node['@type']);
      } else if (parsed['@type']) {
        types.push(parsed['@type']);
      }
    }
    assert.ok(types.includes('BreadcrumbList'));
    assert.ok(types.includes('WebApplication'));
    assert.doesNotMatch(html, /AggregateRating/i);
  });

  test('eliminates all forbidden legacy claims, render-blocking Tailwind CDN, fake probabilities, and IISER gender inputs', () => {
    assert.doesNotMatch(html, /±\s*8%|&plusmn;\s*8%|plusmn;8/i);
    assert.doesNotMatch(html, /3[–-]5\s*[×x]/i);
    assert.doesNotMatch(html, /450,?000/);
    assert.doesNotMatch(html, /IIT Madras[^<]{0,40}BS-MS/i);
    assert.doesNotMatch(html, /guaranteed\s+(admission|seat)|100%\s+chance|99%\s+safe/i);
    assert.doesNotMatch(html, /cdn\.tailwindcss\.com/i);
    assert.doesNotMatch(html, /<input[^>]+name="gender"/i);
    assert.doesNotMatch(html, /utm_source=/i);
    assert.doesNotMatch(html, /href="#"/);
    assert.doesNotMatch(html, /href="\/[^"]+\.html"/i);

    // Ensure Free Full Mock 01 auth modal and clean partner naming remain present
    assert.match(html, /id="mockAuthModal"/);
    assert.match(html, /B\.S\. Medical Sciences|Medical Sciences &amp; Engineering/);
    assert.match(html, /B\.S\. Chemistry/);
    const iitmProgs = [...new Set(data.CLOSING_RANK_RECORDS.filter(r => r.instituteId === 'IITM').map(r => r.programmeName))];
    assert.deepEqual(iitmProgs.sort(), ['B.S. in Chemistry (4 Years)', 'B.S. in Medical Sciences & Engineering (4 Years)']);
  });

  test('verifies every local anchor link resolves to a valid route or Cloudflare rewrite', () => {
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    const localHrefs = hrefs.filter(h => h.startsWith('/'));
    assert.ok(localHrefs.length >= 20, 'Expected substantive internal navigation & SEO links');
    for (const h of localHrefs) {
      assert.equal(resolveRouteOnDisk(h), true, `Broken local href on predictor page: ${h}`);
    }
  });

  test('validates score input boundaries and optional P/C/M/B subject breakdown rules', () => {
    for (const validMark of [240, 140, 100, 0, -60, '140', '0', '-60']) {
      const res = engine.validateScoreInput(validMark);
      assert.equal(res.valid, true, `Expected ${JSON.stringify(validMark)} to be valid`);
    }

    for (const invalidMark of [-61, 241, 140.5, -1.5, '', 'abc', NaN, null, undefined]) {
      const res = engine.validateScoreInput(invalidMark);
      assert.equal(res.valid, false, `Expected ${JSON.stringify(invalidMark)} to be rejected`);
    }

    // Subject sum mismatch rejected
    const mismatch = engine.validateScoreInput(140, {
      physics: 40, chemistry: 40, mathematics: 40, biology: 40
    });
    assert.equal(mismatch.valid, false);
    assert.match(mismatch.error, /sum/i);

    // Individual subject bounds rejected
    assert.equal(engine.validateScoreInput(140, { physics: 61, chemistry: 30, mathematics: 30, biology: 19 }).valid, false);
    assert.equal(engine.validateScoreInput(140, { physics: -16, chemistry: 60, mathematics: 60, biology: 36 }).valid, false);

    // Valid subject breakdown accepted
    const validSum = engine.validateScoreInput(140, {
      physics: 40, chemistry: 35, mathematics: 35, biology: 30
    });
    assert.equal(validSum.valid, true);
    assert.equal(validSum.marks, 140);
  });

  test('verifies student-friendly terminology, crawlable Cutoff Explorer initial HTML, and clean marks-vs-rank checkpoints', () => {
    assert.match(html, /How Your Rank Is Compared/);
    assert.match(html, /Data Sources &amp; Verification/);
    assert.match(html, /Select Reference Year/);
    assert.match(html, /2024 Reported AIR/);
    assert.match(html, /Other Institutions Accepting IAT/);
    assert.match(html, /Estimated Historical Rank Ranges/);
    assert.doesNotMatch(html, /\(210\)|\(125\)|Pre-Surge|Deterministic Comparison Rules|Verification Provenance/);

    // Crawlable initial Cutoff Explorer HTML rows must not be empty
    const tbodyMatch = html.match(/<tbody id="explorerTableBody">([\s\S]*?)<\/tbody>/);
    assert.ok(tbodyMatch, 'Missing #explorerTableBody in HTML');
    const rowCount = (tbodyMatch[1].match(/<tr>/g) || []).length;
    assert.ok(rowCount >= 15, `Expected crawlable summary rows inside #explorerTableBody, found ${rowCount}`);
    assert.match(tbodyMatch[1], /IISER Pune/);
    assert.match(tbodyMatch[1], /IISER Berhampur/);
    assert.match(tbodyMatch[1], /5,433/);
    assert.match(tbodyMatch[1], /B\.S\. in Chemistry/);
    assert.match(tbodyMatch[1], /PCB eligible/);
  });

  test('enforces strict rank monotonicity within observed bands (100..200 / 100..180) and Insufficient data outside bounds', () => {
    for (const scenarioKey of ['2026', '2025', '2024']) {
      const maxSupported = scenarioKey === '2024' ? 180 : 200;
      let prevLow = 0;
      let prevHigh = 0;
      let prevMid = 0;
      for (let m = maxSupported; m >= 100; m--) {
        const res = engine.estimateRankRange(m, scenarioKey);
        assert.equal(res.status, 'ok', `Scenario ${scenarioKey} failed at ${m}`);
        assert.ok(res.lowRank <= res.midpointRank && res.midpointRank <= res.highRank);
        assert.ok(res.lowRank >= prevLow, `lowRank decreased at ${m} (${scenarioKey})`);
        assert.ok(res.highRank >= prevHigh, `highRank decreased at ${m} (${scenarioKey})`);
        assert.ok(res.midpointRank >= prevMid, `midpointRank decreased at ${m} (${scenarioKey})`);
        prevLow = res.lowRank;
        prevHigh = res.highRank;
        prevMid = res.midpointRank;
      }

      // Above supportedMax (no extrapolation up to 240) and below 100 must return Insufficient data
      for (const unsupportedScore of [240, 220, maxSupported + 1, 99, 60, 0, -60]) {
        const res = engine.estimateRankRange(unsupportedScore, scenarioKey);
        assert.equal(res.status, 'insufficient_data', `Expected insufficient_data for ${unsupportedScore} (${scenarioKey})`);
      }
    }

    // Scenarios must remain distinct (not collapsed into one blended curve)
    const r2026 = engine.estimateRankRange(140, '2026');
    const r2025 = engine.estimateRankRange(140, '2025');
    const r2024 = engine.estimateRankRange(140, '2024');
    assert.ok(r2026.midpointRank !== r2024.midpointRank || r2025.midpointRank !== r2024.midpointRank);
    assert.equal(r2026.isOfficial, false);
  });

  test('validates rank input boundaries', () => {
    assert.equal(engine.validateRankInput(1).valid, true);
    assert.equal(engine.validateRankInput('263').valid, true);
    assert.equal(engine.validateRankInput(1000000).valid, true);

    for (const badRank of [0, -1, 1000001, 12.5, '', 'abc', NaN, null]) {
      assert.equal(engine.validateRankInput(badRank).valid, false, `Expected rank ${badRank} to be rejected`);
    }
  });

  test('verifies exact deterministic classification boundaries around closing rank 263 (Pune R1 GEN)', () => {
    const recMeta = { mathMandatory: false, rankType: 'overall' };
    const mk = (rMin, rMax = rMin) =>
      engine.classifyComparison({
        rankMin: rMin,
        rankMax: rMax,
        closingRank: 263,
        rankTypeMatch: true,
        mathOk: true,
        record: recMeta
      });

    assert.equal(mk(263).label, 'Within historical cutoff');
    assert.equal(mk(264).label, 'Near historical cutoff');
    assert.equal(mk(303).label, 'Near historical cutoff'); // Math.ceil(263 * 1.15) = 303
    assert.equal(mk(304).label, 'Outside historical cutoff');

    // Range spanning 250..280 crosses 263 -> Near historical cutoff, not Within
    assert.equal(mk(250, 280).label, 'Near historical cutoff');
  });

  test('enforces rank-type mismatch, closed Pune R9 placeholder, missing category, and PCB math eligibility', () => {
    // 1. Rank-type mismatch: category rank submitted against 2026 IISER overall AIR column
    const mismatch = engine.compareAgainstCutoffs({
      rankMin: 500,
      userRankType: 'category',
      category: 'OBC',
      stream: 'PCMB',
      year: 2026,
      round: 'ALL',
      instituteFilter: 'Mohali',
      includePartnerInstitutes: false
    });
    assert.ok(mismatch.results.length >= 1);
    assert.equal(mismatch.results[0].classification.code, 'insufficient_data');
    assert.equal(mismatch.results[0].classification.label, 'Insufficient data');

    // 2. Partner IITM OBC-NCL uses category rank list -> matches when userRankType === 'category'
    const iitmMatch = engine.compareAgainstCutoffs({
      rankMin: 150,
      userRankType: 'category',
      category: 'OBC',
      stream: 'PCMB',
      year: 2026,
      round: 'ALL',
      instituteFilter: 'IITM',
      includePartnerInstitutes: true
    });
    assert.ok(iitmMatch.results.length >= 1);
    assert.notEqual(iitmMatch.results[0].classification.code, 'insufficient_data');

    // 3. Closed programme placeholder (Pune R9 GEN closingRank === null) -> Insufficient data
    const puneR9 = engine.compareAgainstCutoffs({
      rankMin: 200,
      userRankType: 'overall',
      category: 'GEN',
      stream: 'PCMB',
      year: 2026,
      round: 'Round 9 (Final)',
      instituteFilter: 'Pune',
      includePartnerInstitutes: false
    });
    assert.equal(puneR9.results.length, 1);
    assert.equal(puneR9.results[0].classification.label, 'Insufficient data');
    assert.match(puneR9.results[0].classification.summary, /Round 3/);

    // 4. Missing PwD category on IISER 2026 returns zero fabricated IISER records (or Insufficient data)
    const iiserPwd = engine.compareAgainstCutoffs({
      rankMin: 200,
      userRankType: 'overall',
      category: 'PWD',
      stream: 'PCMB',
      year: 2026,
      round: 'ALL',
      includePartnerInstitutes: false
    });
    assert.equal(iiserPwd.results.length, 0);

    // 5. PCB student evaluating Math-mandatory IISER programmes -> Eligibility needs review
    const pcbCheck = engine.compareAgainstCutoffs({
      rankMin: 1500,
      userRankType: 'overall',
      category: 'GEN',
      stream: 'PCB',
      year: 2026,
      round: 'ALL',
      instituteFilter: 'Bhopal',
      includePartnerInstitutes: false
    });
    const btechEecs = pcbCheck.results.find(x => x.record.programmeId === 'BTECH_EECS');
    assert.ok(btechEecs, 'Expected Bhopal B.Tech EECS in Bhopal results');
    assert.equal(btechEecs.classification.label, 'Eligibility needs review');

    // 6. IIT Madras 2026 Brochure p.11: PCB eligible for B.S. Chemistry, NOT B.S. Medical Sciences & Engg
    const pcbIITM = engine.compareAgainstCutoffs({
      rankMin: 300,
      userRankType: 'overall',
      category: 'GEN',
      stream: 'PCB',
      year: 2026,
      round: 'ALL',
      instituteFilter: 'IITM',
      includePartnerInstitutes: 'ONLY_PARTNERS'
    });
    const iitmChem = pcbIITM.results.find(x => x.record.programmeId === 'IITM_CHEM');
    const iitmMse = pcbIITM.results.find(x => x.record.programmeId === 'IITM_MSE');
    assert.ok(iitmChem && iitmMse, 'Expected IITM Chemistry and Medical Sciences results');
    assert.equal(iitmChem.classification.label, 'Within historical cutoff');
    assert.equal(iitmMse.classification.label, 'Eligibility needs review');

    // 7. Special admission channels (SEA/FACE), IITM PwD fallback, & IISc 2024 PWD/KM withhold comparison
    const seaRes = engine.compareAgainstCutoffs({
      rankMin: 2,
      userRankType: 'overall',
      category: 'SEA',
      stream: 'PCMB',
      year: 2026,
      round: 'ALL',
      instituteFilter: 'IITM',
      includePartnerInstitutes: 'ONLY_PARTNERS'
    });
    assert.ok(seaRes.results.length >= 2);
    assert.ok(seaRes.results.every(x => x.classification.label === 'Insufficient data'));

    const iisc2024Pwd = engine.compareAgainstCutoffs({
      rankMin: 10,
      userRankType: 'overall',
      category: 'GEN_PWD',
      stream: 'PCM',
      year: 2024,
      round: 'ALL',
      instituteFilter: 'IISc',
      includePartnerInstitutes: 'ONLY_PARTNERS'
    });
    assert.equal(iisc2024Pwd.results.length, 1);
    assert.equal(iisc2024Pwd.results[0].classification.label, 'Insufficient data');
  });

  test('verifies 2026 IISER Berhampur Round 9 exact boundary conditions & category-rank rejection', () => {
    const checkBerhampurR9 = (rankMin, category = 'GEN', userRankType = 'overall') =>
      engine.compareAgainstCutoffs({
        rankMin,
        userRankType,
        category,
        stream: 'PCMB',
        year: 2026,
        round: 'Round 9 (Final)',
        instituteFilter: 'Berhampur',
        includePartnerInstitutes: false
      }).results[0];

    // UR closing rank = 5,433 (Math.ceil(5433 * 1.15) = 6,248)
    assert.equal(checkBerhampurR9(5432, 'GEN').classification.label, 'Within historical cutoff');
    assert.equal(checkBerhampurR9(5433, 'GEN').classification.label, 'Within historical cutoff');
    assert.equal(checkBerhampurR9(5434, 'GEN').classification.label, 'Near historical cutoff');
    assert.equal(checkBerhampurR9(6000, 'GEN').classification.label, 'Near historical cutoff');
    assert.equal(checkBerhampurR9(6248, 'GEN').classification.label, 'Near historical cutoff');
    assert.equal(checkBerhampurR9(6249, 'GEN').classification.label, 'Outside historical cutoff');
    assert.equal(checkBerhampurR9(7000, 'GEN').classification.label, 'Outside historical cutoff');

    // Reserved categories using Overall AIR in 2026
    assert.equal(checkBerhampurR9(14671, 'OBC').classification.label, 'Within historical cutoff');
    assert.equal(checkBerhampurR9(15796, 'EWS').classification.label, 'Within historical cutoff');
    assert.equal(checkBerhampurR9(24962, 'SC').classification.label, 'Within historical cutoff');
    assert.equal(checkBerhampurR9(45107, 'ST').classification.label, 'Within historical cutoff');

    // Reject Category rank 500 OBC-NCL against 2026 overall-rank records
    const catMismatch = checkBerhampurR9(500, 'OBC', 'category');
    assert.equal(catMismatch.classification.code, 'insufficient_data');
    assert.equal(catMismatch.classification.label, 'Insufficient data');
  });

  test('verifies dataset uniqueness, zero IISER gender cutoffs, Mohali multi-round ordering, and explorer/share functions', () => {
    const records = data.CLOSING_RANK_RECORDS;
    assert.equal(records.length, 197);
    const ids = new Set(records.map(r => r.id));
    assert.equal(ids.size, 197, 'Dataset contains duplicate record IDs');

    // No Female-Only or gender multiplier on IISERs
    const iiserGenderRecords = records.filter(r => r.isIISER && r.reservationSubtype !== 'All Candidates');
    assert.equal(iiserGenderRecords.length, 0, 'IISER records must never carry gender-adjusted cutoffs');

    // Mohali 2026 GEN preserves exact R2 (2469) -> R3 (2456) tightening -> R5 (2698) latest
    const mohaliExplorer = engine.queryCutoffExplorer({
      instituteId: 'Mohali',
      year: 2026,
      category: 'GEN'
    });
    assert.equal(mohaliExplorer.records.length, 5);
    const byRound = Object.fromEntries(mohaliExplorer.records.map(r => [r.round, r.closingRank]));
    assert.equal(byRound['Round 2'], 2469);
    assert.equal(byRound['Round 3'], 2456);
    assert.equal(byRound['Round 5'], 2698);
    assert.equal(mohaliExplorer.programmeRoundSummaries[0].latestRound, 'Round 5');
    assert.equal(mohaliExplorer.programmeRoundSummaries[0].latestClosingRank, 2698);

    // Empty filter combination returns empty gracefully
    const emptyExplorer = engine.queryCutoffExplorer({
      instituteId: 'Pune',
      year: 2026,
      round: 'R8'
    });
    assert.equal(emptyExplorer.records.length, 0);
    assert.equal(emptyExplorer.programmeRoundSummaries.length, 0);

    // Share summary excludes PII and fake percentages and carries disclaimer + canonical URL
    const summary = engine.formatShareSummary({
      mode: 'college',
      referenceYear: 2026,
      rankType: 'overall',
      inputSummary: 'Rank 1800',
      results: engine.compareAgainstCutoffs({
        rankMin: 1800,
        userRankType: 'overall',
        category: 'GEN',
        stream: 'PCMB',
        year: 2026,
        round: 'ALL',
        includePartnerInstitutes: false
      }).results
    });
    assert.match(summary, /Historical closing ranks do not guarantee admission/);
    assert.match(summary, /https:\/\/iisersmartprep\.space\/iiser-iat-college-predictor/);
    assert.doesNotMatch(summary, /%/);
  });
});
