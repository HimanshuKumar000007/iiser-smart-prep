/**
 * Safe Historical Quiz Reconciliation CLI (Phase 4.3)
 *
 * Defaults to DRY-RUN (`--apply` writes ONLY to explicit `--output <reconciled.json>` fixture file;
 * never modifies production Supabase directly).
 *
 * Usage:
 *   node backend/scripts/reconcile_quiz_attempts.js --fixture <input.json> [--apply --output <out.json>] [--user-id <id>] [--chapter-id <id>]
 */
const fs = require("node:fs");
const path = require("node:path");
const { reconcileQuizAttempts } = require("../services/assessmentReconciliationService");

function parseArgs(argv = process.argv.slice(2)) {
  const opts = { apply: false, target: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--fixture" && argv[i + 1]) opts.fixture = argv[++i];
    else if (a === "--output" && argv[i + 1]) opts.output = argv[++i];
    else if (a === "--apply") opts.apply = true;
    else if (a === "--user-id" && argv[i + 1]) (opts.target.userIds ||= []).push(argv[++i]);
    else if (a === "--chapter-id" && argv[i + 1]) (opts.target.chapterIds ||= []).push(argv[++i]);
    else if (a === "--attempt-id" && argv[i + 1]) (opts.target.attemptIds ||= []).push(argv[++i]);
    else if (a === "--question-id" && argv[i + 1]) (opts.target.questionIds ||= []).push(argv[++i]);
  }
  return opts;
}

if (require.main === module) {
  const opts = parseArgs();
  if (!opts.fixture) {
    console.log(JSON.stringify({
      dryRun: true,
      usage: "node backend/scripts/reconcile_quiz_attempts.js --fixture <snapshot.json> [--apply --output <out.json>]"
    }, null, 2));
    process.exit(0);
  }
  const snapshot = JSON.parse(fs.readFileSync(path.resolve(opts.fixture), "utf8"));
  const result = reconcileQuizAttempts({
    parentAttempts: snapshot.chapter_quiz_attempts || snapshot.parentAttempts || [],
    questionAttempts: snapshot.question_attempts || snapshot.questionAttempts || [],
    mockResults: snapshot.mock_results || snapshot.mockResults || [],
    lessonSessions: snapshot.student_lesson_sessions || snapshot.lessonSessions || [],
    revisions: snapshot.student_revisions || snapshot.revisions || [],
    target: opts.target,
    apply: opts.apply
  });

  if (opts.apply && opts.output) {
    const outPayload = {
      ...snapshot,
      chapter_quiz_attempts: result.reconciledParentAttempts,
      question_attempts: result.reconciledQuestionAttempts,
      reconciliationAudit: result.auditReport
    };
    fs.writeFileSync(path.resolve(opts.output), JSON.stringify(outPayload, null, 2), "utf8");
  }

  console.log(JSON.stringify(result.auditReport, null, 2));
}

module.exports = { parseArgs };
