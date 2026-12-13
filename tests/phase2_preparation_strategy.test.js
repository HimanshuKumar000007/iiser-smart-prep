const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const PAGE_PATH = path.join(FE, 'news', 'iiser-iat-2027-preparation-strategy.html');
const DUP_PATH = path.join(FE, 'news', 'iiser-iat-preparation-strategy.html');
const ENGINE_PATH = path.join(FE, 'assets', 'js', 'iat-study-planner.js');

function loadPlannerEngine() {
  const ctx = {};
  ctx.window = ctx;
  ctx.self = ctx;
  ctx.globalThis = ctx;
  vm.runInNewContext(fs.readFileSync(ENGINE_PATH, 'utf8'), ctx);
  return ctx.IAT_STUDY_PLANNER;
}

function getRedirectRoutes() {
  const redirectsPath = path.join(FE, '_redirects');
  const map = new Map();
  if (!fs.existsSync(redirectsPath)) return map;
  for (const line of fs.readFileSync(redirectsPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const parts = trimmed.split(/\s+/);
    if (parts.length >= 2 && !parts[0].includes('*')) {
      map.set(parts[0], { target: parts[1], code: parts[2] || '301' });
    }
  }
  return map;
}

const REDIRECTS = getRedirectRoutes();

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

describe('IISER IAT 2027 Preparation Strategy — SEO, Duplicate Check, Content & Study Planner', () => {
  const html = fs.readFileSync(PAGE_PATH, 'utf8');
  const engine = loadPlannerEngine();

  test('preserves canonical URL, title, meta description, single H1, indexability, JSON-LD, FAQs, and sitemap', () => {
    assert.match(
      html,
      /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/news\/iiser-iat-2027-preparation-strategy">/
    );
    assert.match(
      html,
      /<title>IISER IAT 2027 Preparation Strategy: Study Plan &amp; Complete Roadmap<\/title>/
    );
    const desc = html.match(/<meta\s+name="description"[^>]*content="([^"]+)"/i);
    assert.ok(desc && desc[1].length >= 120 && desc[1].length <= 165, `Unexpected meta description length: ${desc?.[1]?.length}`);

    assert.doesNotMatch(html, /<meta\s+name="robots"\s+content="[^"]*noindex/i);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1);

    const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    assert.ok(ldBlocks.length >= 1);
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
    assert.ok(types.includes('WebPage'));
    assert.ok(types.includes('Article'));
    assert.doesNotMatch(html, /AggregateRating/i);

    const faqCount = (html.match(/class="faq-btn"/g) || []).length;
    assert.ok(faqCount >= 18, `Expected at least 18 FAQs, found ${faqCount}`);

    const sitemap = fs.readFileSync(path.join(FE, 'sitemap.xml'), 'utf8');
    assert.ok(sitemap.includes('<loc>https://iisersmartprep.space/news/iiser-iat-2027-preparation-strategy</loc>'));
    assert.ok(!sitemap.includes('<loc>https://iisersmartprep.space/news/iiser-iat-preparation-strategy</loc>'));
  });

  test('verifies duplicate preparation strategy route is consolidated cleanly via 301, canonical & noindex', () => {
    const r = REDIRECTS.get('/news/iiser-iat-preparation-strategy');
    assert.ok(r && r.target === '/news/iiser-iat-2027-preparation-strategy' && r.code === '301');
    const rHtml = REDIRECTS.get('/news/iiser-iat-preparation-strategy.html');
    assert.ok(rHtml && rHtml.target === '/news/iiser-iat-2027-preparation-strategy' && rHtml.code === '301');

    if (fs.existsSync(DUP_PATH)) {
      const dupHtml = fs.readFileSync(DUP_PATH, 'utf8');
      assert.match(dupHtml, /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/news\/iiser-iat-2027-preparation-strategy">/);
      assert.match(dupHtml, /<meta\s+name="robots"\s+content="noindex,\s*follow">/i);
    }
  });

  test('fixes legacy inconsistencies and enforces verified pattern, arithmetic, and honest platform claims', () => {
    assert.doesNotMatch(html, /have not been officially announced/i);
    assert.doesNotMatch(html, /bubbling\s+answers|wrong\s+bubbling/i);
    assert.doesNotMatch(html, /one-mark\s+question/i);
    assert.doesNotMatch(html, /IAT\s+requires\s+all\s+four/i);
    assert.doesNotMatch(html, /after\s+covering\s+about\s+40-50%/i);
    assert.doesNotMatch(html, /Full-Length\s+TCS\s+Mocks|exact\s+TCS\s+iON/i);
    assert.doesNotMatch(html, /right\s+before\s+memory\s+decay\s+occurs/i);
    assert.doesNotMatch(html, /utm_source=/i);
    assert.doesNotMatch(html, /href="#"/);
    assert.doesNotMatch(html, /href="\/[^"]+\.html"/i);

    // Verified official pattern, no-sectional-cutoff tradeoff, mentor prose & auth preservation
    assert.match(html, /No Sectional Cutoffs/);
    assert.doesNotMatch(html, />No Cutoff</);
    assert.doesNotMatch(html, /\b(cleanly|calibration|stabilization|high-leverage|deterministic|negative swings|negative-mark spiral|multi-concept chain|Week 50|Triage)\b/i);
    assert.match(html, /closing ranks/i);
    assert.match(html, /60\s+MCQs/);
    assert.match(html, /240\s+max/i);
    assert.match(html, /180\s+minutes/i);
    assert.match(html, /zero\s+sectional\s+cutoffs|no\s+sectional\s+cutoffs/i);
    assert.match(html, /240\s+to\s+180/i);
    assert.match(html, /Concept learning \(75m\) \+ Problem solving \(75m\) \+ 4th-subject study \(45m\) \+ Topic PYQs \(25m\) \+ Revision &amp; error review \(20m\) = <strong>240 min<\/strong>/i);
    assert.match(html, /30\s+Correct[\s\S]{0,120}10\s+Incorrect[\s\S]{0,120}20\s+Unattempted[\s\S]{0,140}110\s*\/\s*240[\s\S]{0,140}75\.0%/i);

    // Reproducible 420-Q PYQ insights + transparent inventory distinction
    assert.match(html, /420\s+total\s+questions|420-question/i);
    assert.match(html, /2017&ndash;2025/);
    assert.match(html, /2017&ndash;2019 and 2021&ndash;2024/);
    assert.match(html, /71 chapters/i);
    assert.match(html, /279 chapter drills/i);
    assert.match(html, /Methodology\s*&amp;\s*Limitation:/i);

    // Ecosystem integration, Mock 01 auth preservation & floating pill header
    assert.match(html, /class="site-header"/);
    assert.match(html, /src="\/assets\/js\/iat-study-planner\.js"/);
    assert.match(html, /id="mockAuthModal"/);
    assert.match(html, /\/login\?mode=signup&amp;redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1/);
    assert.match(html, /\/login\?mode=login&amp;redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1/);
    const loginHtml = fs.readFileSync(path.join(FE, 'login.html'), 'utf8');
    assert.match(loginHtml, /'CURRENT_MOCK'/);
    assert.match(loginHtml, /'CURRENT_MOCK_TYPE'/);
    assert.match(html, /handleStartFreeMock/);
    assert.match(html, /id="weeklyChecklistBox"/);
    assert.match(html, /id="resWeeklyDayGrid"/);
  });

  test('verifies every local anchor link resolves cleanly on disk or via _redirects', () => {
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    const localHrefs = hrefs.filter(h => h.startsWith('/'));
    assert.ok(localHrefs.length >= 25, 'Expected rich internal links across SmartPrep ecosystem');
    for (const h of localHrefs) {
      assert.equal(resolveRouteOnDisk(h), true, `Broken local href on strategy page: ${h}`);
    }
  });

  test('verifies IAT_STUDY_PLANNER math consistency, bounds, mock-schedule safety & warnings across combinations', () => {
    const def = engine.getDefaultPlan();
    assert.equal(def.valid, true);
    assert.equal(def.totalDailyMinutes, 240);
    assert.equal(def.weeklyMinutes, 1440);
    assert.equal(def.weeklyHours, 24);
    assert.equal(def.restDays, 1);
    assert.equal(def.weeklyDayStrip.length, 7);

    // Verify exact weekly scheduling for 5, 6, and 7 study days/week
    for (const d of [5, 6, 7]) {
      const pDays = engine.generateStudyPlan({ dailyHours: 4, studyDaysPerWeek: d });
      assert.equal(pDays.valid, true);
      assert.equal(pDays.weeklyHours, 4 * d);
      assert.equal(pDays.restDays, 7 - d);
      assert.equal(pDays.weeklyDayStrip.filter(x => x.active).length, d);
    }

    // Verify exact integer minute conservation across every stream x duration x hours x level matrix
    for (const stream of engine.VALID_STREAMS) {
      for (const durationDays of [180, 90, 45, 30]) {
        for (const dailyHours of [1, 2, 3, 4, 6, 8]) {
          for (const weakestSubject of engine.SUBJECTS) {
            const plan = engine.generateStudyPlan({
              stream,
              background: stream === 'PCB' ? 'NEET' : 'JEE',
              durationDays,
              dailyHours,
              studyDaysPerWeek: dailyHours === 1 ? 5 : 6,
              level: durationDays === 30 ? 'Not Started' : 'Partially Completed',
              weakestSubject,
              ratings: {
                physics: weakestSubject === 'physics' ? 'weak' : 'average',
                chemistry: weakestSubject === 'chemistry' ? 'weak' : 'average',
                mathematics: weakestSubject === 'mathematics' ? 'weak' : 'strong',
                biology: weakestSubject === 'biology' ? 'weak' : 'average'
              }
            });
            assert.equal(plan.valid, true);
            const m = plan.minutes;
            const total = m.physics + m.chemistry + m.mathematics + m.biology + m.revisionAndErrors;
            assert.equal(total, dailyHours * 60, `Sum mismatch for ${stream}/${durationDays}d/${dailyHours}h`);
            for (const sub of engine.SUBJECTS) {
              assert.ok(m[sub] > 0, `Expected non-zero maintenance allocation for ${sub}`);
            }
            assert.ok(m[weakestSubject] >= m.mathematics || weakestSubject === 'mathematics');
          }
        }
      }
    }

    // Infeasible 1h daily schedule guard: warns / assigns full mocks to weekends, never weekday 1h slot
    const oneHourPlan = engine.generateStudyPlan({
      stream: 'PCM',
      background: 'Boards',
      durationDays: 90,
      dailyHours: 1,
      studyDaysPerWeek: 5,
      level: 'Basic Foundation',
      weakestSubject: 'biology'
    });
    assert.equal(oneHourPlan.totalDailyMinutes, 60);
    assert.equal(oneHourPlan.weeklyHours, 5);
    assert.match(oneHourPlan.weeklySchedules.fullMockCadence, /extended\s*3-hour|weekend/i);
    assert.ok(oneHourPlan.recommendations.some(r => /Never try to fit a 180-minute full mock into a 1-hour/i.test(r)));

    // 30-day short timeline warning when coverage is low
    const thirtyDayZero = engine.generateStudyPlan({
      stream: 'PCMB',
      background: 'From Zero',
      durationDays: 30,
      dailyHours: 4,
      level: 'Not Started',
      weakestSubject: 'physics'
    });
    assert.ok(thirtyDayZero.warnings.some(w => /not realistic/i.test(w)));

    // Contradictory rating handling resolves cleanly toward explicit weak subject
    const resolved = engine.generateStudyPlan({
      weakestSubject: 'physics',
      ratings: { physics: 'strong', chemistry: 'weak', mathematics: 'average', biology: 'average' }
    });
    assert.equal(resolved.valid, true);
    assert.equal(resolved.config.weakestSubject, 'chemistry');
    assert.ok(resolved.warnings.some(w => /Subject Focus Adjustment/i.test(w)));

    // Invalid bounds rejected
    assert.equal(engine.validatePlannerInput({ dailyHours: 0 }).valid, false);
    assert.equal(engine.validatePlannerInput({ dailyHours: 9 }).valid, false);
    assert.equal(engine.validatePlannerInput({ dailyHours: 4.5 }).valid, false);
    assert.equal(engine.validatePlannerInput({ studyDaysPerWeek: 4 }).valid, false);
    assert.equal(engine.validatePlannerInput({ studyDaysPerWeek: 8 }).valid, false);
    assert.equal(engine.validatePlannerInput({ durationDays: 10 }).valid, false);
    assert.equal(engine.validatePlannerInput({ durationDays: 400 }).valid, false);
    assert.equal(engine.validatePlannerInput({ durationDays: 90.5 }).valid, false);
    assert.equal(engine.validatePlannerInput({ stream: 'INVALID' }).valid, false);

    // Format copy text contains exact daily minutes, weekly schedule and key sections
    const copied = engine.formatPlanAsText(def);
    assert.match(copied, /Total = 240 min/);
    assert.match(copied, /24 hrs\/week/);
    assert.match(copied, /Months 1–2/);
  });
});
