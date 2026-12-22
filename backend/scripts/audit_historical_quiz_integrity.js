/**
 * Read-Only Historical Quiz Integrity Audit CLI (Phase 4.3 / 4.3.1)
 *
 * Strictly dry-run by default: reads an exported JSON snapshot (or Supabase in --supabase read-only mode)
 * and NEVER modifies production databases. Redacts PII/emails/UUIDs by default unless --no-redact is passed.
 *
 * Usage:
 *   node backend/scripts/audit_historical_quiz_integrity.js --fixture <path.json> [--user-id <id>] [--chapter-id <id>] [--attempt-id <id>] [--question-id <id>] [--quiz-version <ver>] [--no-redact]
 */
const fs = require("node:fs");
const path = require("node:path");
const { reconcileQuizAttempts, redactAuditReport } = require("../services/assessmentReconciliationService");

function parseCliArgs(argv = process.argv.slice(2)) {
  const args = { redact: true, target: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--fixture" && argv[i + 1]) args.fixture = argv[++i];
    else if (a === "--user-id" && argv[i + 1]) (args.target.userIds ||= []).push(argv[++i]);
    else if (a === "--chapter-id" && argv[i + 1]) (args.target.chapterIds ||= []).push(argv[++i]);
    else if (a === "--attempt-id" && argv[i + 1]) (args.target.attemptIds ||= []).push(argv[++i]);
    else if (a === "--question-id" && argv[i + 1]) (args.target.questionIds ||= []).push(argv[++i]);
    else if ((a === "--quiz-version" || a === "--answer-key-version") && argv[i + 1]) (args.target.quizVersions ||= []).push(argv[++i]);
    else if (a === "--no-redact") args.redact = false;
    else if (a === "--redact-pii") args.redact = true;
    else if (a === "--dry-run") { /* default */ }
  }
  return args;
}

if (require.main === module) {
  const parsed = parseCliArgs();
  if (!parsed.fixture) {
    console.log(JSON.stringify({
      dryRun: true,
      databaseModified: false,
      redacted: parsed.redact,
      usage: "node backend/scripts/audit_historical_quiz_integrity.js --fixture <snapshot.json> [--user-id u1] [--chapter-id math_sets] [--question-id math_sets-q7]"
    }, null, 2));
    process.exit(0);
  }
  const snapshot = JSON.parse(fs.readFileSync(path.resolve(parsed.fixture), "utf8"));
  const res = reconcileQuizAttempts({
    parentAttempts: snapshot.chapter_quiz_attempts || snapshot.parentAttempts || [],
    questionAttempts: snapshot.question_attempts || snapshot.questionAttempts || [],
    mockResults: snapshot.mock_results || snapshot.mockResults || [],
    lessonSessions: snapshot.student_lesson_sessions || snapshot.lessonSessions || [],
    revisions: snapshot.student_revisions || snapshot.revisions || [],
    target: parsed.target,
    apply: false
  });
  const out = parsed.redact ? redactAuditReport(res.auditReport) : res.auditReport;
  console.log(JSON.stringify(out, null, 2));
}

module.exports = { parseCliArgs };
