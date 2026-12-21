/**
 * Read-Only Historical Quiz Attempt Impact Assessment Tool (Phase 4.1)
 *
 * Inspects historical `question_attempts` / `chapter_quiz_attempts` records (from a JSON fixture
 * or local snapshot — never writes to or modifies production Supabase records) and compares
 * stored `correct_answer` / `is_correct` against `backend/data/chapterQuizCatalog.json`.
 *
 * Questions whose option meanings or stems changed (`OPTION_OR_STEM_REVISED`) are never
 * blindly auto-rescored and are flagged separately from pure index-correction fixes.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CATALOG_PATH = path.join(ROOT, 'backend', 'data', 'chapterQuizCatalog.json');

// Questions whose correctAnswerIndex was fixed while option indices kept their exact semantics
export const SAFE_INDEX_REGRADABLE_IDS = new Set([
  'math_sets-q7',
  'math_perm_comb-q15',
  'math_3d_geo-q13',
  'math_3d_geo-q18',
  'math_stats-q13',
  'math_vec-q6',
  'chem_surface-q14',
  'chem_org_basics-q14',
  'chem_thermo-q14',
]);

// Questions whose options or stems changed meaningfully -> never auto-rescore without explicit credit policy
export const OPTION_OR_STEM_REVISED_IDS = new Set([
  'math_complex-q16',
  'math_trig-q17',
  'math_straight_lines-q15',
  'math_3d_geo-q15',
  'math_limits-q18',
  'math_diff-q15',
  'chem_org_basics-q11',
  'chem_basic_concepts-q13',
]);

export function assessHistoricalAttempts(attemptRows = [], catalog = null) {
  const activeCatalog = catalog || JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  const impactedAttempts = [];
  let affectedQuestionRows = 0;
  let affectedByIndexBug = 0;
  let affectedByRevisedStemOrOption = 0;
  let topicTagRemaps = 0;

  for (const row of attemptRows) {
    const chId = String(row.chapter_id || '').replace(/^lesson_/, '');
    const catQ = activeCatalog?.[chId]?.questions?.[row.question_id];
    if (!catQ) continue;

    const topicChanged = row.topic_id && catQ.topicId && row.topic_id !== catQ.topicId;
    if (topicChanged) topicTagRemaps++;

    if (OPTION_OR_STEM_REVISED_IDS.has(row.question_id)) {
      affectedQuestionRows++;
      affectedByRevisedStemOrOption++;
      impactedAttempts.push({
        quiz_attempt_id: row.quiz_attempt_id,
        question_id: row.question_id,
        classification: 'OPTION_OR_STEM_REVISED_MANUAL_POLICY',
        stored_correct_answer: row.correct_answer,
        authoritative_correct_answer: catQ.correctAnswerIndex,
        scoreDeltaForStudent: 0,
      });
      continue;
    }

    if (Number.isInteger(row.correct_answer) && row.correct_answer !== catQ.correctAnswerIndex) {
      affectedQuestionRows++;
      affectedByIndexBug++;
      const selected = row.selected_answer;
      const oldCorrect = Boolean(row.is_correct);
      const newCorrect = selected !== null && selected !== undefined && selected === catQ.correctAnswerIndex;
      const delta = (newCorrect ? 1 : 0) - (oldCorrect ? 1 : 0);

      impactedAttempts.push({
        quiz_attempt_id: row.quiz_attempt_id,
        question_id: row.question_id,
        classification: SAFE_INDEX_REGRADABLE_IDS.has(row.question_id)
          ? 'SAFE_INDEX_REGRADE'
          : 'INDEX_MISMATCH',
        stored_correct_answer: row.correct_answer,
        authoritative_correct_answer: catQ.correctAnswerIndex,
        selected_answer: selected,
        oldCorrect,
        newCorrect,
        scoreDeltaForStudent: delta,
      });
    }
  }

  return {
    dryRun: true,
    databaseModified: false,
    totalScannedRows: attemptRows.length,
    affectedQuestionRows,
    affectedByIndexBug,
    affectedByRevisedStemOrOption,
    topicTagRemaps,
    impactedAttemptCount: new Set(impactedAttempts.map((x) => x.quiz_attempt_id)).size,
    impactedAttempts,
  };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const idx = process.argv.indexOf('--fixture');
  if (idx !== -1 && process.argv[idx + 1]) {
    const fixture = JSON.parse(fs.readFileSync(path.resolve(process.argv[idx + 1]), 'utf8'));
    console.log(JSON.stringify(assessHistoricalAttempts(fixture), null, 2));
  } else {
    console.log(JSON.stringify({
      dryRun: true,
      databaseModified: false,
      safeIndexRegradableIds: [...SAFE_INDEX_REGRADABLE_IDS],
      optionOrStemRevisedIds: [...OPTION_OR_STEM_REVISED_IDS],
      note: 'Pass --fixture <path.json> for dry-run impact assessment against exported question_attempts rows.'
    }, null, 2));
  }
}
