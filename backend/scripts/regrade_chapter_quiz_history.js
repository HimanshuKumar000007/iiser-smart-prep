/**
 * Safe Chapter Quiz Historical Regrading CLI Alias (Phase 4.3.2)
 *
 * Delegates directly to `reconcile_quiz_attempts.js` so there is one
 * canonical regrading engine, backup/rollback flow, and audit contract.
 *
 * Usage:
 *   node backend/scripts/regrade_chapter_quiz_history.js --dry-run --chapter math_sets --question math_sets-q7 --fixture <snapshot.json>
 *   node backend/scripts/regrade_chapter_quiz_history.js --supabase --dry-run --chapter math_sets --question math_sets-q7
 */
const { runCli } = require("./reconcile_quiz_attempts");

if (require.main === module) {
  runCli(process.argv.slice(2));
}

module.exports = { runCli };
