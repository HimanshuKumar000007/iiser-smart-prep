/**
 * Safe Historical Quiz Reconciliation CLI (Phase 4.3 / 4.3.1)
 *
 * Defaults strictly to DRY-RUN (`databaseModified: false`).
 * - Fixture mode (`--fixture <in.json>`): `--apply --output <out.json>` writes ONLY to `<out.json>`.
 * - Live Supabase mode (`--supabase`): DRY-RUN read-only by default. To apply live updates after
 *   explicit owner approval, caller MUST pass `--apply --confirm-live-reconcile --backup-out <rollback.json>`.
 *   Never touches timestamps, selected answers, genuine wrong answers, or unrelated students.
 *
 * Usage:
 *   node backend/scripts/reconcile_quiz_attempts.js --fixture <input.json> [--apply --output <out.json>] [--user-id <id>] [--chapter-id <id>] [--question-id <id>] [--quiz-version <ver>] [--no-redact]
 */
const fs = require("node:fs");
const path = require("node:path");
const { reconcileQuizAttempts, redactAuditReport } = require("../services/assessmentReconciliationService");

function parseArgs(argv = process.argv.slice(2)) {
  const opts = {
    apply: false,
    dryRun: true,
    supabase: false,
    confirmLiveReconcile: false,
    redact: true,
    target: {}
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--fixture" && argv[i + 1]) opts.fixture = argv[++i];
    else if (a === "--output" && argv[i + 1]) opts.output = argv[++i];
    else if (a === "--backup-out" && argv[i + 1]) opts.backupOut = argv[++i];
    else if (a === "--apply") { opts.apply = true; opts.dryRun = false; }
    else if (a === "--dry-run") { opts.apply = false; opts.dryRun = true; }
    else if (a === "--supabase") opts.supabase = true;
    else if (a === "--confirm-live-reconcile") opts.confirmLiveReconcile = true;
    else if (a === "--no-redact") opts.redact = false;
    else if (a === "--redact-pii") opts.redact = true;
    else if (a === "--user-id" && argv[i + 1]) (opts.target.userIds ||= []).push(argv[++i]);
    else if (a === "--chapter-id" && argv[i + 1]) (opts.target.chapterIds ||= []).push(argv[++i]);
    else if (a === "--attempt-id" && argv[i + 1]) (opts.target.attemptIds ||= []).push(argv[++i]);
    else if (a === "--question-id" && argv[i + 1]) (opts.target.questionIds ||= []).push(argv[++i]);
    else if ((a === "--quiz-version" || a === "--answer-key-version") && argv[i + 1]) (opts.target.quizVersions ||= []).push(argv[++i]);
  }
  return opts;
}

async function runLiveSupabaseMode(opts) {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required for --supabase mode.");
    process.exit(1);
  }
  if (opts.apply && (!opts.confirmLiveReconcile || !opts.backupOut)) {
    console.error("Safety gate: --apply --supabase requires both --confirm-live-reconcile and --backup-out <rollback.json>.");
    process.exit(1);
  }
  const { createClient } = require("@supabase/supabase-js");
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  let qParent = supabase.from("chapter_quiz_attempts").select("*");
  let qChild = supabase.from("question_attempts").select("*");
  if (opts.target.userIds?.length) {
    qParent = qParent.in("user_id", opts.target.userIds);
    qChild = qChild.in("user_id", opts.target.userIds);
  }
  if (opts.target.chapterIds?.length) {
    qParent = qParent.in("chapter_id", opts.target.chapterIds);
    qChild = qChild.in("chapter_id", opts.target.chapterIds);
  }
  const [{ data: parents, error: pErr }, { data: children, error: cErr }] = await Promise.all([qParent, qChild]);
  if (pErr || cErr) {
    console.error("Supabase read error:", pErr || cErr);
    process.exit(1);
  }

  const result = reconcileQuizAttempts({
    parentAttempts: parents || [],
    questionAttempts: children || [],
    target: opts.target,
    apply: opts.apply
  });

  if (opts.apply && opts.confirmLiveReconcile && opts.backupOut) {
    const rollbackSnapshot = {
      capturedAt: new Date().toISOString(),
      batchId: result.auditReport.batchId,
      chapter_quiz_attempts: (parents || []).filter(p =>
        result.auditReport.attemptChanges.some(c => String(c.attemptId) === String(p.id))
      ),
      question_attempts: (children || []).filter(q =>
        result.auditReport.questionChanges.some(c => String(c.quiz_attempt_id) === String(q.quiz_attempt_id) && c.question_id === q.question_id)
      )
    };
    fs.writeFileSync(path.resolve(opts.backupOut), JSON.stringify(rollbackSnapshot, null, 2), "utf8");

    for (const qChange of result.auditReport.questionChanges) {
      const { error } = await supabase
        .from("question_attempts")
        .update({
          correct_answer: qChange.newCorrectAnswer,
          topic_id: qChange.newTopicId,
          is_correct: qChange.newIsCorrect
        })
        .eq("quiz_attempt_id", qChange.quiz_attempt_id)
        .eq("question_id", qChange.question_id);
      if (error) throw error;
    }

    for (const aChange of result.auditReport.attemptChanges) {
      const updatedRow = result.reconciledParentAttempts.find(p => String(p.id) === String(aChange.attemptId));
      if (!updatedRow) continue;
      const { error } = await supabase
        .from("chapter_quiz_attempts")
        .update({
          correct_answers: updatedRow.correct_answers,
          wrong_answers: updatedRow.wrong_answers,
          unanswered_answers: updatedRow.unanswered_answers,
          accuracy: updatedRow.accuracy
        })
        .eq("id", aChange.attemptId);
      if (error) throw error;
    }
    result.auditReport.databaseModified = result.auditReport.attemptChanges.length > 0 || result.auditReport.questionChanges.length > 0;
  }

  const out = opts.redact ? redactAuditReport(result.auditReport) : result.auditReport;
  console.log(JSON.stringify(out, null, 2));
}

if (require.main === module) {
  const opts = parseArgs();
  if (opts.supabase) {
    runLiveSupabaseMode(opts).catch(err => {
      console.error("Reconciliation error:", err);
      process.exit(1);
    });
  } else if (!opts.fixture) {
    console.log(JSON.stringify({
      dryRun: true,
      databaseModified: false,
      redacted: opts.redact,
      usage: "node backend/scripts/reconcile_quiz_attempts.js --fixture <snapshot.json> [--apply --output <out.json>] [--user-id <id>] [--chapter-id <id>] [--question-id <id>]"
    }, null, 2));
    process.exit(0);
  } else {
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
        reconciliationAudit: opts.redact ? redactAuditReport(result.auditReport) : result.auditReport
      };
      fs.writeFileSync(path.resolve(opts.output), JSON.stringify(outPayload, null, 2), "utf8");
    }

    const out = opts.redact ? redactAuditReport(result.auditReport) : result.auditReport;
    console.log(JSON.stringify(out, null, 2));
  }
}

module.exports = { parseArgs };

module.exports = { parseArgs };
