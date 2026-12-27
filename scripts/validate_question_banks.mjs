/**
 * Automated Question Bank Validator
 * Fails non-zero on:
 * - missing/blank/duplicate options (including HTML-empty wrappers and duplicate image src options)
 * - placeholder options ("not fully visible", "different combination", "option showing", "option with", "[ ]", "tbd")
 * - figure-referencing stems lacking `image`/`imageUrl` or `<img>`/`<svg>`
 * - raw ASCII '_' subscripts in PYQ text/options outside HTML tags/LaTeX
 * - local `/assets/...` diagram references that are missing, malformed SVG, or mismatched mockXX_qYY filenames
 * - duplicate question stems within each Full Mock file, within each Quick Mock set, and across PYQs
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { validateChapterQuizzes } from './validate_chapter_quizzes.mjs';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const FIGURE_STEM_RE = /\b(shown above|shown below|shown in|in the figure|adjacent figure|given figure|following figure|see figure|figure\s+[a-z0-9]|circuit shown|circuit diagram|graph shown|graph above|diagram below|diagram above|diagram shows|given graph|following graph|given diagram|above figure|figure shows|referred diagram|refer to the figure|in the diagram|diagram of|represented in the graph|below shows|image-based|provided below|curves?\s+a\b|shaded\s+(?:surface|region))\b/i;
export const PLACEHOLDER_RE = /(not fully visible|not visible|\bdifferent combination\b(?!s)|option showing|option with|ratio involving logarithms|different logarithmic ratio|\[\s*\]|\btbd\b)/i;
export const RAW_PYQ_SUB_RE = /[A-Za-z0-9]_[A-Za-z0-9]/;

export function stripTagsAndLatex(s) {
  return String(s || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$[^$]*\$/g, ' ')
    .replace(/\\\([^)]*\\\)/g, ' ');
}

export function checkImageRef(bankName, qid, img, mockNum = null, errList = []) {
  if (!img) return;
  if (img.startsWith('/assets/')) {
    const abs = path.join(ROOT, 'frontend', img.replace(/^\//, ''));
    if (!fs.existsSync(abs)) {
      errList.push(`[${bankName}] ${qid}: Missing local diagram file ${abs}`);
    } else if (img.endsWith('.svg')) {
      const content = fs.readFileSync(abs, 'utf8');
      if (!content.includes('<svg') || !content.includes('</svg>')) {
        errList.push(`[${bankName}] ${qid}: Malformed SVG at ${abs}`);
      }
      if (mockNum !== null) {
        const mm = path.basename(img).match(/^mock(\d+)_q(\d+)_/);
        if (mm && (Number(mm[1]) !== mockNum || Number(mm[2]) !== Number(qid))) {
          errList.push(`[${bankName}] ${qid}: Mismatched local mock diagram filename ${img} for mock ${mockNum} Q${qid}`);
        }
      }
    }
  }
}

export function canonicalOptionKey(raw) {
  const s = String(raw || '').trim();
  const imgMatch = s.match(/<img\b[^>]*src=['"]([^'"]+)['"]/i);
  if (imgMatch && !s.replace(/<img\b[^>]*>/gi, '').trim()) {
    return `img:${imgMatch[1].trim()}`;
  }
  if (/<img\b/i.test(s) || /<svg\b/i.test(s)) {
    return s.replace(/\s+/g, ' ');
  }
  const supMap = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-' };
  const subMap = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  let norm = s
    .replace(/<\/?(?:em|i)\b[^>]*>/gi, (m) => m.startsWith('</') ? '</em>' : '<em>')
    .replace(/<(?!\/?em>)[^>]+>/g, '')
    .replace(/\$/g, '')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, (c) => supMap[c] ?? c)
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (c) => subMap[c] ?? c)
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–—]/g, '-')
    .replace(/\s+/g, '');

  // Extract explicit integer denominator multipliers like "(A/2d)*(K1+K2)" -> "(A/d)*(K1+K2)/2"
  norm = norm.replace(/\(([^()]+)\/(\d+)([A-Za-z]+)\)/g, '($1/$3)/$2');
  const factors = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < norm.length; i++) {
    if (norm[i] === '(') depth++;
    else if (norm[i] === ')') depth = Math.max(0, depth - 1);
    else if (depth === 0 && norm[i] === '*') {
      factors.push(norm.slice(start, i));
      start = i + 1;
    }
  }
  if (factors.length > 0) {
    factors.push(norm.slice(start));
    const scalarDivs = [];
    const cleanedFactors = factors.map((f) =>
      f.replace(/\/(\d+)$/, (_, d) => {
        scalarDivs.push('/' + d);
        return '';
      })
    );
    norm = cleanedFactors.join('*') + scalarDivs.sort().join('');
  }
  return norm;
}

export function checkQuestion(bankName, q, { checkRawSub = false, checkFigurePrompt = false, mockNum = null, errList = [] } = {}) {
  const qid = q.id ?? 'unknown';
  const question = String(q.question || '');
  const opts = Array.isArray(q.options) ? q.options : [];

  if (!question.trim()) {
    errList.push(`[${bankName}] ${qid}: Empty question text`);
  }
  if (opts.length !== 4) {
    errList.push(`[${bankName}] ${qid}: Expected 4 options, found ${opts.length}`);
  }
  const normalizedOpts = opts.map((o) => String(o || '').trim());
  const hasBlankOption = normalizedOpts.some(
    (o) => !o || (!/<img\b|<svg\b/i.test(o) && !o.replace(/<[^>]+>/g, '').replace(/\$/g, '').trim())
  );
  if (hasBlankOption) {
    errList.push(`[${bankName}] ${qid}: Blank option found`);
  }
  const canonicalOpts = normalizedOpts.map(canonicalOptionKey);
  if (new Set(normalizedOpts).size !== normalizedOpts.length || new Set(canonicalOpts).size !== canonicalOpts.length) {
    errList.push(`[${bankName}] ${qid}: Duplicate options: ${JSON.stringify(normalizedOpts)}`);
  }
  if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= opts.length) {
    errList.push(`[${bankName}] ${qid}: Invalid correct index ${q.correct}`);
  }
  for (const field of [question, ...normalizedOpts]) {
    if (PLACEHOLDER_RE.test(field)) {
      errList.push(`[${bankName}] ${qid}: Placeholder text found in "${field.slice(0, 80)}"`);
    }
  }
  if (checkRawSub) {
    for (const field of [question, ...normalizedOpts, String(q.explanation || '')]) {
      const cleaned = stripTagsAndLatex(field);
      if (RAW_PYQ_SUB_RE.test(cleaned)) {
        errList.push(`[${bankName}] ${qid}: Raw underscore subscript in "${cleaned.match(RAW_PYQ_SUB_RE)[0]}"`);
      }
    }
  }

  const img = q.image || q.imageUrl || null;
  checkImageRef(bankName, qid, img, mockNum, errList);
  for (const field of [question, ...normalizedOpts]) {
    for (const m of field.matchAll(/<img\b[^>]*src=['"]([^'"]*)['"]/gi)) {
      if (!m[1].trim()) {
        errList.push(`[${bankName}] ${qid}: Empty <img> src found`);
      } else {
        checkImageRef(bankName, qid, m[1], mockNum, errList);
      }
    }
  }

  const hasMedia = Boolean(
    img ||
    /<img\b/i.test(question) ||
    /<svg\b/i.test(question) ||
    normalizedOpts.some((o) => /<img\b|<svg\b/i.test(o))
  );
  if (!hasMedia && (FIGURE_STEM_RE.test(question) || (checkFigurePrompt && q.imagePrompt))) {
    errList.push(`[${bankName}] ${qid}: Figure-referencing question lacks media: "${question.slice(0, 90)}"`);
  }
  return errList;
}

export function validateQuestionArray(bankName, qs, opts = {}, errList = []) {
  const seenStems = new Set();
  for (const q of qs) {
    const stemKey = String(q.question || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (seenStems.has(stemKey)) {
      errList.push(`[${bankName}] ${q.id}: Duplicate question stem`);
    }
    seenStems.add(stemKey);
    checkQuestion(bankName, q, { ...opts, errList });
  }
  return errList;
}

export function validateAllBanks() {
  const errors = [];

  // 1. Validate all 45 Full Mock Tests
  const learningCatalog = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'backend', 'data', 'learningCatalog.json'), 'utf8')
  );
  const mockDir = path.join(ROOT, 'frontend', 'src', 'data', 'mockTests');
  const mockFiles = fs.readdirSync(mockDir).filter((f) => /^iat_full_\d+\.json$/.test(f)).sort();
  let fullCount = 0;
  for (const file of mockFiles) {
    const mockNum = Number(file.match(/\d+/)[0]);
    const data = JSON.parse(fs.readFileSync(path.join(mockDir, file), 'utf8'));
    const qs = Array.isArray(data) ? data : (data.questions || []);
    if (qs.length !== 60) {
      errors.push(`[${file}] Expected 60 questions, found ${qs.length}`);
    }
    fullCount += qs.length;
    validateQuestionArray(file, qs, { mockNum }, errors);
    if (mockNum === 1) {
      for (const q of qs) {
        const ch = learningCatalog[q.chapterId];
        if (!ch) {
          errors.push(`[${file}] Q${q.id}: Unknown chapterId "${q.chapterId}" not in learningCatalog.json`);
        } else if (q.topicId && !ch.topicIds.includes(q.topicId)) {
          errors.push(`[${file}] Q${q.id}: Unknown topicId "${q.topicId}" for chapter "${q.chapterId}"`);
        }
      }
    }
  }

  // 2. Validate Quick Mocks
  const qmPath = path.join(ROOT, 'backend', 'data', 'quickMockQuestions.json');
  const qmData = JSON.parse(fs.readFileSync(qmPath, 'utf8'));
  let qmCount = 0;
  for (const [setId, qs] of Object.entries(qmData)) {
    if (!Array.isArray(qs) || qs.length !== 16) {
      errors.push(`[QuickMock:${setId}] Expected 16 questions, found ${qs?.length}`);
      continue;
    }
    qmCount += qs.length;
    validateQuestionArray(`QuickMock:${setId}`, qs, {}, errors);
  }

  // 3. Validate PYQs & Paper Catalogue consistency
  const pyqPath = path.join(ROOT, 'backend', 'data', 'pyqQuestions.json');
  const pyqs = JSON.parse(fs.readFileSync(pyqPath, 'utf8'));
  validateQuestionArray('PYQ', pyqs, { checkRawSub: true }, errors);

  const paperCatPath = path.join(ROOT, 'frontend', 'src', 'components', 'dashboard', 'paperCatalogue.json');
  if (fs.existsSync(paperCatPath)) {
    const paperCat = JSON.parse(fs.readFileSync(paperCatPath, 'utf8'));
    const catYearSum = (paperCat.years || []).reduce((sum, y) => sum + Number(y.count || 0), 0);
    if (catYearSum !== pyqs.length) {
      errors.push(`[PYQ Catalogue] Year count sum (${catYearSum}) does not match verified pyqQuestions.json count (${pyqs.length})`);
    }
    const actualByYear = new Map();
    for (const q of pyqs) actualByYear.set(q.year, (actualByYear.get(q.year) || 0) + 1);
    for (const entry of paperCat.years || []) {
      const actual = actualByYear.get(entry.year) || 0;
      if (actual !== entry.count) {
        errors.push(`[PYQ Catalogue] IAT ${entry.year} declares ${entry.count} Qs but pyqQuestions.json has ${actual}`);
      }
    }
    for (const pending of paperCat.pendingPapers || []) {
      if (actualByYear.has(pending.year)) {
        errors.push(`[PYQ Catalogue] Pending paper IAT ${pending.year} conflicts with active verified year`);
      }
      if (pending.status !== 'PENDING_VERIFIED_IMPORT') {
        errors.push(`[PYQ Catalogue] Pending paper IAT ${pending.year} must have status PENDING_VERIFIED_IMPORT`);
      }
    }
  }

  // 4. Validate Independent Recovery Verification Bank
  const recPath = path.join(ROOT, 'backend', 'data', 'recoveryVerificationBank.json');
  let recCount = 0;
  if (fs.existsSync(recPath)) {
    const recQs = JSON.parse(fs.readFileSync(recPath, 'utf8'));
    recCount = Array.isArray(recQs) ? recQs.length : 0;
    validateQuestionArray('RecoveryBank', Array.isArray(recQs) ? recQs : [], {}, errors);
    for (const q of Array.isArray(recQs) ? recQs : []) {
      const ch = learningCatalog[q.chapterId];
      if (!ch) {
        errors.push(`[RecoveryBank] ${q.id}: Unknown chapterId "${q.chapterId}" not in learningCatalog.json`);
      } else if (!q.topicId || !ch.topicIds.includes(q.topicId)) {
        errors.push(`[RecoveryBank] ${q.id}: Unknown or missing topicId "${q.topicId}" for chapter "${q.chapterId}"`);
      }
      if (!String(q.explanation || '').trim()) {
        errors.push(`[RecoveryBank] ${q.id}: Missing explanation`);
      }
    }
  }

  return {
    errors,
    fullCount,
    mockFileCount: mockFiles.length,
    qmCount,
    qmSetCount: Object.keys(qmData).length,
    pyqCount: pyqs.length,
    recCount
  };
}

export function validateCatalogueSync(errList = []) {
  const { getCatalogueStats } = require(path.join(ROOT, 'backend', 'services', 'catalogueStatsService.js'));
  const backendStats = getCatalogueStats({ fresh: true });

  // 1. Verify CONTENT_COMING_SOON quick mock slots never advertise non-zero question counts
  const qmCatalogPath = path.join(ROOT, 'backend', 'data', 'quickMockCatalog.json');
  const qmCatalog = JSON.parse(fs.readFileSync(qmCatalogPath, 'utf8'));
  for (const subj of Object.values(qmCatalog)) {
    for (const ch of subj.chapters || []) {
      for (const m of ch.mocks || []) {
        if ((m.availabilityStatus === 'CONTENT_COMING_SOON' || Number(m.availableQuestionCount || 0) === 0) && Number(m.questionCount || 0) > 0) {
          errList.push(`[CatalogueSync] ${m.id}: CONTENT_COMING_SOON slot still advertises questionCount=${m.questionCount} instead of 0`);
        }
      }
    }
  }

  // 2. Verify frontend/src/data/catalogueStats.ts matches live backendStats verbatim
  const tsStatsPath = path.join(ROOT, 'frontend', 'src', 'data', 'catalogueStats.ts');
  if (!fs.existsSync(tsStatsPath)) {
    errList.push(`[CatalogueSync] Missing generated file: ${tsStatsPath}`);
  } else {
    const tsContent = fs.readFileSync(tsStatsPath, 'utf8');
    const match = tsContent.match(/export const CATALOGUE_STATS: CatalogueStats = (\{[\s\S]*\}) as const;/);
    if (!match) {
      errList.push('[CatalogueSync] Unable to parse CATALOGUE_STATS JSON payload in frontend/src/data/catalogueStats.ts');
    } else {
      const tsStats = JSON.parse(match[1]);
      if (JSON.stringify(tsStats) !== JSON.stringify(backendStats)) {
        errList.push('[CatalogueSync] frontend/src/data/catalogueStats.ts is out of sync with backend/services/catalogueStatsService.js — run: node scripts/sync_catalogue_stats.mjs');
      }
    }
  }

  // 2b. Verify backend/data/catalogueFrontendSnapshot.json stays synced for backend-only deploys (Railway)
  const snapshotPath = path.join(ROOT, 'backend', 'data', 'catalogueFrontendSnapshot.json');
  if (!fs.existsSync(snapshotPath)) {
    errList.push(`[CatalogueSync] Missing backend snapshot file: ${snapshotPath} — run: node scripts/sync_catalogue_stats.mjs`);
  } else {
    const snap = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));
    if (
      JSON.stringify(snap.webQuickLibrary) !== JSON.stringify(backendStats.webQuickLibrary) ||
      Number(snap.pendingPapersCount) !== Number(backendStats.pyqs.pendingPapersCount)
    ) {
      errList.push('[CatalogueSync] backend/data/catalogueFrontendSnapshot.json is out of sync — run: node scripts/sync_catalogue_stats.mjs');
    }
  }

  // 2c. Verify backend/data/mockPapersAnswerKey.json exists and covers all full mock papers
  const answerKeyPath = path.join(ROOT, 'backend', 'data', 'mockPapersAnswerKey.json');
  if (!fs.existsSync(answerKeyPath)) {
    errList.push(`[CatalogueSync] Missing server answer key snapshot: ${answerKeyPath} — run: node scripts/sync_server_answer_keys.mjs`);
  } else {
    const keyData = JSON.parse(fs.readFileSync(answerKeyPath, 'utf8'));
    if (Number(keyData.paperCount) !== Number(backendStats.fullMocks.totalPapers)) {
      errList.push(`[CatalogueSync] backend/data/mockPapersAnswerKey.json paperCount (${keyData.paperCount}) != fullMocks.totalPapers (${backendStats.fullMocks.totalPapers}) — run: node scripts/sync_server_answer_keys.mjs`);
    }
  }

  // 3. Guard public HTML marketing surfaces against stale inflated / contradictory counts
  const htmlChecks = [
    {
      file: 'frontend/index.html',
      forbidden: [/All available sets<\/td>/i, /in every available dashboard chapter/i],
      required: [
        new RegExp(`All ${backendStats.fullMocks.totalPapers} full-length IAT mock tests`),
        new RegExp(`${backendStats.webQuickLibrary.totalDrills} quick`),
        new RegExp(`${backendStats.dashboardQuickMocks.activeSets} active`),
        new RegExp(`${backendStats.pyqs.verifiedQuestions} interactive IAT PYQs`),
      ],
    },
    {
      file: 'frontend/features.html',
      forbidden: [/600\+/, /420\+ PYQs Free/i],
      required: [
        new RegExp(`${backendStats.fullMocks.totalPapers} full-length`),
        new RegExp(`${backendStats.dashboardQuickMocks.activeSets} active dashboard chapter`),
        new RegExp(`${backendStats.webQuickLibrary.totalDrills} Quick Library drills`),
        new RegExp(`${backendStats.smartLessons.totalChapters} interactive`),
        new RegExp(`${backendStats.pyqs.verifiedQuestions} interactive`),
      ],
    },
    {
      file: 'frontend/mock_test/full_mock_test_homepage.html',
      forbidden: [/600\+/],
      required: [
        new RegExp(`${backendStats.fullMocks.totalPapers} mock papers`),
        new RegExp(`${backendStats.dashboardQuickMocks.activeChapters} active`),
        new RegExp(`${backendStats.pyqs.verifiedQuestions} interactive PYQs`),
      ],
    },
    {
      file: 'frontend/pyqs/pyq.html',
      forbidden: [/600\+/, /150\+ Verified PYQs/i, /420\+ PYQs Free/i, /\/login\.html\?/],
      required: [
        new RegExp(`${backendStats.pyqs.verifiedQuestions}`),
        new RegExp(`${backendStats.pyqs.verifiedPapers} verified IAT archive papers|${backendStats.pyqs.verifiedPapers} Official IAT Papers`, 'i'),
        new RegExp(`${backendStats.pyqs.bySubject.Physics} Verified PYQs`),
      ],
    },
  ];

  for (const check of htmlChecks) {
    const abs = path.join(ROOT, check.file);
    if (!fs.existsSync(abs)) {
      errList.push(`[CatalogueSync] Missing HTML file ${check.file}`);
      continue;
    }
    const content = fs.readFileSync(abs, 'utf8');
    for (const pat of check.forbidden) {
      if (pat.test(content)) {
        errList.push(`[CatalogueSync] ${check.file} still contains stale/forbidden pattern ${pat}`);
      }
    }
    for (const reqPat of check.required) {
      if (!reqPat.test(content)) {
        errList.push(`[CatalogueSync] ${check.file} is missing required aligned count matching ${reqPat}`);
      }
    }
  }

  return { errors: errList, backendStats };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const { errors, fullCount, mockFileCount, qmCount, qmSetCount, pyqCount, recCount } = validateAllBanks();
  const chapterQuizRes = await validateChapterQuizzes({ checkCatalogSync: true });
  const catSyncRes = validateCatalogueSync([]);
  const allErrors = [...errors, ...chapterQuizRes.errors, ...catSyncRes.errors];
  if (allErrors.length > 0) {
    console.error(`❌ Question bank validation FAILED with ${allErrors.length} error(s):`);
    for (const err of allErrors.slice(0, 60)) {
      console.error('  -', err);
    }
    process.exit(1);
  }
  console.log(
    `✅ Question bank validation PASSED: ${fullCount} Full Mock Qs (${mockFileCount} papers), ${qmCount} Quick Mock Qs (${qmSetCount} sets), ${pyqCount} PYQs, ${recCount} Recovery Verification Qs, ${chapterQuizRes.totalQuestions} Chapter Quiz Qs (${chapterQuizRes.chapterCount} chapters), Catalogue Sync OK (${catSyncRes.backendStats.dashboardQuickMocks.activeChapters}/${catSyncRes.backendStats.dashboardQuickMocks.totalSyllabusChapters} QM active chapters, ${catSyncRes.backendStats.webQuickLibrary.totalDrills} library drills).`
  );
}
