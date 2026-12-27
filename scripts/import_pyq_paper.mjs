/**
 * Verified PYQ Paper Import & Validation Pipeline
 *
 * Usage:
 *   node scripts/import_pyq_paper.mjs <path-to-verified-paper.json> [--write]
 *
 * Strictly enforces before touching pyqQuestions.json or paperCatalogue.json:
 *   - Valid exam/year metadata + official source verification fields
 *   - Exactly 60 verified questions (15 Physics, 15 Chemistry, 15 Mathematics, 15 Biology)
 *   - All checkQuestion integrity checks (4 non-blank unique options, no placeholders,
 *     valid 0..3 answer key, required explanation, valid figure/SVG assets, no raw subscripts)
 *   - Valid canonical chapterId mappings against backend/data/learningCatalog.json
 *   - No duplicate question IDs or stems vs existing pyqQuestions.json
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkQuestion } from './validate_question_banks.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REQUIRED_SUBJECTS = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];

export function validateIncomingPyqPaper(payload, { existingQuestions = [], learningCatalog = {} } = {}) {
  const errors = [];
  const questions = Array.isArray(payload) ? payload : payload?.questions;
  const meta = Array.isArray(payload) ? {} : (payload || {});

  if (!Array.isArray(questions) || questions.length !== 60) {
    errors.push(`Expected 60 verified IAT questions, found ${Array.isArray(questions) ? questions.length : 0}`);
    return { valid: false, errors, normalizedQuestions: [] };
  }

  const year = Number(meta.year ?? questions[0]?.year);
  const exam = String(meta.exam || questions[0]?.exam || 'IAT').trim();
  const sourceUrl = String(meta.officialSource || questions[0]?.officialSource || '').trim();
  if (!Number.isInteger(year) || year < 2017 || year > 2030) {
    errors.push(`Invalid paper year: ${meta.year ?? questions[0]?.year}`);
  }
  if (exam !== 'IAT') {
    errors.push(`Unsupported exam code: ${exam}`);
  }
  if (!sourceUrl || !meta.verifiedBy) {
    errors.push('Official source provenance (officialSource + verifiedBy) is required before importing a PYQ paper.');
  }

  const existingIds = new Set(existingQuestions.map((q) => String(q.id)));
  const existingStems = new Set(
    existingQuestions.map((q) => String(q.question || '').trim().toLowerCase().replace(/\s+/g, ' ')),
  );

  const subjectCounts = Object.fromEntries(REQUIRED_SUBJECTS.map((s) => [s, 0]));
  const seenLocalIds = new Set();
  const seenLocalStems = new Set();
  const normalizedQuestions = [];

  for (let i = 0; i < questions.length; i++) {
    const raw = questions[i];
    const id = String(raw?.id || `iat-${year}-${String(i + 1).padStart(3, '0')}`);
    if (seenLocalIds.has(id) || existingIds.has(id)) {
      errors.push(`[${id}] Duplicate question ID`);
    }
    seenLocalIds.add(id);

    const stemKey = String(raw?.question || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (seenLocalStems.has(stemKey) || existingStems.has(stemKey)) {
      errors.push(`[${id}] Duplicate question stem already present`);
    }
    seenLocalStems.add(stemKey);

    checkQuestion(`Import:${exam}-${year}`, { ...raw, id }, { checkRawSub: true, checkFigurePrompt: true, errList: errors });

    if (!String(raw?.explanation || '').trim()) {
      errors.push(`[${id}] Detailed step-by-step explanation is required`);
    }
    if (!REQUIRED_SUBJECTS.includes(raw?.subject)) {
      errors.push(`[${id}] Invalid subject "${raw?.subject}"`);
    } else {
      subjectCounts[raw.subject]++;
    }

    if (raw?.chapterId && !learningCatalog[raw.chapterId]) {
      errors.push(`[${id}] Unknown chapterId "${raw.chapterId}" not in learningCatalog.json`);
    }
    const chEntry = raw?.chapterId ? learningCatalog[raw.chapterId] : null;
    if (raw?.topicId && chEntry && !chEntry.topicIds.includes(raw.topicId)) {
      errors.push(`[${id}] Unknown topicId "${raw.topicId}" for chapter "${raw.chapterId}"`);
    }

    normalizedQuestions.push({
      id,
      exam,
      year,
      subject: raw.subject,
      subjectId: String(raw.subject || '').toLowerCase(),
      section: raw.section || 'A',
      chapterId: raw.chapterId || null,
      chapterTitle: raw.chapterTitle || chEntry?.chapterTitle || null,
      topicId: raw.topicId || null,
      topicTitle: raw.topicTitle || null,
      question: raw.question,
      options: raw.options,
      correct: raw.correct,
      explanation: raw.explanation,
      difficulty: raw.difficulty || 'Medium',
      image: raw.image || null,
      imagePrompt: raw.imagePrompt ?? null,
    });
  }

  for (const subj of REQUIRED_SUBJECTS) {
    if (subjectCounts[subj] !== 15) {
      errors.push(`Expected 15 ${subj} questions, found ${subjectCounts[subj]}`);
    }
  }

  return {
    valid: errors.length === 0,
    year,
    exam,
    errors,
    subjectCounts,
    normalizedQuestions,
  };
}

export function rebuildPaperCatalogue(allQuestions, previousCatalogue = {}) {
  const yearCounts = new Map();
  const subjCounts = new Map();
  const chapCounts = new Map();

  for (const q of allQuestions) {
    yearCounts.set(q.year, (yearCounts.get(q.year) || 0) + 1);
    subjCounts.set(q.subject, (subjCounts.get(q.subject) || 0) + 1);
    if (q.chapterId && q.chapterTitle) {
      const prev = chapCounts.get(q.chapterId) || { id: q.chapterId, title: q.chapterTitle, subject: q.subject, count: 0 };
      prev.count++;
      chapCounts.set(q.chapterId, prev);
    }
  }

  const years = Array.from(yearCounts.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([year, count]) => ({ year, count }));
  const importedYearsSet = new Set(years.map((y) => y.year));
  const subjects = Array.from(subjCounts.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([subject, count]) => ({ subject, count }));
  const chapters = Array.from(chapCounts.values()).sort((a, b) => a.title.localeCompare(b.title));
  const pendingPapers = Array.isArray(previousCatalogue.pendingPapers)
    ? previousCatalogue.pendingPapers.filter((p) => p && !importedYearsSet.has(Number(p.year)))
    : [];

  return { years, subjects, chapters, ...(pendingPapers.length > 0 ? { pendingPapers } : {}) };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const args = process.argv.slice(2);
  const inputPath = args.find((a) => !a.startsWith('--'));
  const writeMode = args.includes('--write');

  if (!inputPath) {
    console.error('Usage: node scripts/import_pyq_paper.mjs <paper-json-path> [--write]');
    process.exit(1);
  }

  const resolvedInput = path.resolve(inputPath);
  const payload = JSON.parse(fs.readFileSync(resolvedInput, 'utf8'));
  const pyqPath = path.join(ROOT, 'backend', 'data', 'pyqQuestions.json');
  const catPath = path.join(ROOT, 'backend', 'data', 'learningCatalog.json');
  const cataloguePath = path.join(ROOT, 'frontend', 'src', 'components', 'dashboard', 'paperCatalogue.json');

  const existingQuestions = JSON.parse(fs.readFileSync(pyqPath, 'utf8'));
  const learningCatalog = JSON.parse(fs.readFileSync(catPath, 'utf8'));
  const prevCatalogue = JSON.parse(fs.readFileSync(cataloguePath, 'utf8'));

  const result = validateIncomingPyqPaper(payload, { existingQuestions, learningCatalog });
  if (!result.valid) {
    console.error(`❌ PYQ paper import validation failed with ${result.errors.length} error(s):`);
    for (const err of result.errors.slice(0, 40)) {
      console.error('  -', err);
    }
    process.exit(1);
  }

  const merged = [...existingQuestions, ...result.normalizedQuestions].sort(
    (a, b) => Number(a.year) - Number(b.year) || String(a.id).localeCompare(String(b.id)),
  );
  const updatedCatalogue = rebuildPaperCatalogue(merged, prevCatalogue);

  if (writeMode) {
    fs.writeFileSync(pyqPath, JSON.stringify(merged, null, 2) + '\n', 'utf8');
    fs.writeFileSync(cataloguePath, JSON.stringify(updatedCatalogue, null, 2) + '\n', 'utf8');
    console.log(`✅ Imported ${result.normalizedQuestions.length} verified questions for ${result.exam} ${result.year}. Total verified PYQs: ${merged.length}.`);
  } else {
    console.log(`✅ Dry-run validation PASSED for ${result.exam} ${result.year} (${result.normalizedQuestions.length} questions). Pass --write to save.`);
  }
}
