/**
 * Safe Historical Quiz Reconciliation & Regrading CLI (Phase 4.3 / 4.3.2)
 *
 * Defaults strictly to DRY-RUN (`databaseModified: false`).
 * - Fixture mode (`--fixture <in.json>`): `--apply --output <out.json>` writes ONLY to `<out.json>`.
 * - Live Supabase mode (`--supabase`): DRY-RUN read-only by default. To apply live updates after
 *   explicit owner approval, caller MUST pass `--apply --confirm-live-reconcile --backup-out <rollback.json>`.
 * - Rollback mode (`--rollback <rollback.json>`): reverses previously applied changes using captured backup snapshot.
 *   Never modifies submission timestamps, selected answers, genuine wrong answers, or unrelated students.
 *
 * Usage:
 *   node backend/scripts/reconcile_quiz_attempts.js --fixture <input.json> [--apply --output <out.json>] [--chapter <id>] [--question <id>] [--version <ver>] [--require-version] [--test-user-id <id>] [--no-redact]
 *   node backend/scripts/regrade_chapter_quiz_history.js --dry-run --chapter math_sets --question math_sets-q7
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
    requireQuestionVersion: false,
    redact: true,
    target: {}
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--fixture" && argv[i + 1]) opts.fixture = argv[++i];
    else if (a === "--output" && argv[i + 1]) opts.output = argv[++i];
    else if (a === "--backup-out" && argv[i + 1]) opts.backupOut = argv[++i];
    else if (a === "--rollback" && argv[i + 1]) opts.rollback = argv[++i];
    else if (a === "--apply") { opts.apply = true; opts.dryRun = false; }
    else if (a === "--dry-run") { opts.apply = false; opts.dryRun = true; }
    else if (a === "--supabase") opts.supabase = true;
    else if (a === "--confirm-live-reconcile") opts.confirmLiveReconcile = true;
    else if (a === "--require-version") opts.requireQuestionVersion = true;
    else if (a === "--no-redact") opts.redact = false;
    else if (a === "--redact-pii") opts.redact = true;
    else if (a === "--user-id" && argv[i + 1]) (opts.target.userIds ||= []).push(argv[++i]);
    else if (a === "--test-user-id" && argv[i + 1]) (opts.testUserIds ||= []).push(argv[++i]);
    else if ((a === "--chapter" || a === "--chapter-id") && argv[i + 1]) (opts.target.chapterIds ||= []).push(argv[++i]);
    else if ((a === "--attempt" || a === "--attempt-id") && argv[i + 1]) (opts.target.attemptIds ||= []).push(argv[++i]);
    else if ((a === "--question" || a === "--question-id") && argv[i + 1]) (opts.target.questionIds ||= []).push(argv[++i]);
    else if ((a === "--version" || a === "--quiz-version" || a === "--answer-key-version") && argv[i + 1]) {
      (opts.target.quizVersions ||= []).push(argv[++i]);
    }
  }
  return opts;
}

/**
 * Restores backed-up rows cleanly in reverse-mutation order on rollback or mid-batch interruption.
 */
async function executeRollback(supabase, rollbackSnapshot) {
  const restoredParents = [];
  const restoredQuestions = [];

  for (const parentRow of rollbackSnapshot.chapter_quiz_attempts || []) {
    const { error } = await supabase
      .from("chapter_quiz_attempts")
      .update({
        correct_answers: parentRow.correct_answers,
        wrong_answers: parentRow.wrong_answers,
        unanswered_answers: parentRow.unanswered_answers,
        accuracy: parentRow.accuracy
      })
      .eq("id", parentRow.id);
    if (error) throw error;
    restoredParents.push(parentRow.id);
  }

  for (const qRow of rollbackSnapshot.question_attempts || []) {
    const { error } = await supabase
      .from("question_attempts")
      .update({
        correct_answer: qRow.correct_answer,
        topic_id: qRow.topic_id,
        is_correct: qRow.is_correct
      })
      .eq("quiz_attempt_id", qRow.quiz_attempt_id)
      .eq("question_id", qRow.question_id);
    if (error) throw error;
    restoredQuestions.push(`${qRow.quiz_attempt_id}::${qRow.question_id}`);
  }

  return {
    rolledBack: true,
    restoredParentCount: restoredParents.length,
    restoredQuestionCount: restoredQuestions.length
  };
}

/**
 * Applies reconciled changes to Supabase with optimistic concurrency checks and
 * automatic transactional-style rollback if any write is interrupted or conflicts.
 */
async function applySupabaseWithRollback({ supabase, parents, children, result, simulatedFailAtIndex = -1 }) {
  const rollbackSnapshot = {
    capturedAt: new Date().toISOString(),
    batchId: result.auditReport.batchId,
    chapter_quiz_attempts: (parents || []).filter(p =>
      result.auditReport.attemptChanges.some(c => String(c.attemptId) === String(p.id))
    ).map(p => ({ ...p })),
    question_attempts: (children || []).filter(q =>
      result.auditReport.questionChanges.some(
        c => String(c.quiz_attempt_id) === String(q.quiz_attempt_id) && c.question_id === q.question_id
      )
    ).map(q => ({ ...q }))
  };

  const appliedQuestionBackups = [];
  const appliedParentBackups = [];

  try {
    for (let i = 0; i < result.auditReport.questionChanges.length; i += 1) {
      if (simulatedFailAtIndex === i) {
        throw new Error(`Simulated interrupted batch failure at question change #${i}`);
      }
      const qChange = result.auditReport.questionChanges[i];
      const { data: updatedRows, error } = await supabase
        .from("question_attempts")
        .update({
          correct_answer: qChange.newCorrectAnswer,
          topic_id: qChange.newTopicId,
          is_correct: qChange.newIsCorrect
        })
        .eq("quiz_attempt_id", qChange.quiz_attempt_id)
        .eq("question_id", qChange.question_id)
        .eq("is_correct", qChange.oldIsCorrect)
        .select();

      if (error) throw error;
      if (Array.isArray(updatedRows) && updatedRows.length === 0) {
        throw new Error(`Concurrent modification conflict on question_attempts (${qChange.quiz_attempt_id} / ${qChange.question_id})`);
      }
      const backup = rollbackSnapshot.question_attempts.find(
        q => String(q.quiz_attempt_id) === String(qChange.quiz_attempt_id) && q.question_id === qChange.question_id
      );
      if (backup) appliedQuestionBackups.push(backup);
    }

    for (let i = 0; i < result.auditReport.attemptChanges.length; i += 1) {
      if (simulatedFailAtIndex === result.auditReport.questionChanges.length + i) {
        throw new Error(`Simulated interrupted batch failure at attempt change #${i}`);
      }
      const aChange = result.auditReport.attemptChanges[i];
      const updatedRow = result.reconciledParentAttempts.find(p => String(p.id) === String(aChange.attemptId));
      if (!updatedRow) continue;

      const { data: updatedParents, error } = await supabase
        .from("chapter_quiz_attempts")
        .update({
          correct_answers: updatedRow.correct_answers,
          wrong_answers: updatedRow.wrong_answers,
          unanswered_answers: updatedRow.unanswered_answers,
          accuracy: updatedRow.accuracy
        })
        .eq("id", aChange.attemptId)
        .eq("correct_answers", aChange.oldCorrect)
        .select();

      if (error) throw error;
      if (Array.isArray(updatedParents) && updatedParents.length === 0) {
        throw new Error(`Concurrent modification conflict on chapter_quiz_attempts (${aChange.attemptId})`);
      }
      const backup = rollbackSnapshot.chapter_quiz_attempts.find(p => String(p.id) === String(aChange.attemptId));
      if (backup) appliedParentBackups.push(backup);
    }

    return {
      rollbackSnapshot,
      appliedQuestionCount: appliedQuestionBackups.length,
      appliedParentCount: appliedParentBackups.length
    };
  } catch (err) {
    await executeRollback(supabase, {
      chapter_quiz_attempts: appliedParentBackups,
      question_attempts: appliedQuestionBackups
    });
    throw err;
  }
}

async function runLiveSupabaseMode(opts) {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required for --supabase mode.");
    process.exit(1);
  }
  const { createClient } = require("@supabase/supabase-js");
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  if (opts.rollback) {
    if (!opts.confirmLiveReconcile) {
      console.error("Safety gate: --rollback --supabase requires --confirm-live-reconcile.");
      process.exit(1);
    }
    const backup = JSON.parse(fs.readFileSync(path.resolve(opts.rollback), "utf8"));
    const rollbackRes = await executeRollback(supabase, backup);
    console.log(JSON.stringify({ dryRun: false, databaseModified: true, ...rollbackRes }, null, 2));
    return;
  }

  if (opts.apply && (!opts.confirmLiveReconcile || !opts.backupOut)) {
    console.error("Safety gate: --apply --supabase requires both --confirm-live-reconcile and --backup-out <rollback.json>.");
    process.exit(1);
  }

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
    apply: opts.apply,
    requireQuestionVersion: opts.requireQuestionVersion,
    testUserIds: opts.testUserIds || null
  });

  if (opts.apply && opts.confirmLiveReconcile && opts.backupOut) {
    const rollbackPreview = {
      capturedAt: new Date().toISOString(),
      batchId: result.auditReport.batchId,
      chapter_quiz_attempts: (parents || []).filter(p =>
        result.auditReport.attemptChanges.some(c => String(c.attemptId) === String(p.id))
      ),
      question_attempts: (children || []).filter(q =>
        result.auditReport.questionChanges.some(c => String(c.quiz_attempt_id) === String(q.quiz_attempt_id) && c.question_id === q.question_id)
      )
    };
    fs.writeFileSync(path.resolve(opts.backupOut), JSON.stringify(rollbackPreview, null, 2), "utf8");

    await applySupabaseWithRollback({ supabase, parents: parents || [], children: children || [], result });
    result.auditReport.databaseModified =
      result.auditReport.attemptChanges.length > 0 || result.auditReport.questionChanges.length > 0;
  }

  const out = opts.redact ? redactAuditReport(result.auditReport) : result.auditReport;
  console.log(JSON.stringify(out, null, 2));
}

function runCli(argv = process.argv.slice(2)) {
  const opts = parseArgs(argv);
  if (opts.supabase) {
    return runLiveSupabaseMode(opts).catch(err => {
      console.error("Reconciliation error:", err);
      process.exit(1);
    });
  }

  if (opts.rollback && opts.fixture) {
    const snapshot = JSON.parse(fs.readFileSync(path.resolve(opts.fixture), "utf8"));
    const backup = JSON.parse(fs.readFileSync(path.resolve(opts.rollback), "utf8"));
    const restoredParents = (snapshot.chapter_quiz_attempts || snapshot.parentAttempts || []).map(p => {
      const prev = (backup.chapter_quiz_attempts || []).find(b => String(b.id) === String(p.id));
      return prev ? { ...p, ...prev } : p;
    });
    const restoredQuestions = (snapshot.question_attempts || snapshot.questionAttempts || []).map(q => {
      const prev = (backup.question_attempts || []).find(
        b => String(b.quiz_attempt_id) === String(q.quiz_attempt_id) && b.question_id === q.question_id
      );
      return prev ? { ...q, ...prev } : q;
    });
    if (opts.apply && opts.output) {
      fs.writeFileSync(path.resolve(opts.output), JSON.stringify({
        ...snapshot,
        chapter_quiz_attempts: restoredParents,
        question_attempts: restoredQuestions
      }, null, 2), "utf8");
    }
    console.log(JSON.stringify({
      dryRun: !opts.apply,
      databaseModified: false,
      rolledBack: true,
      restoredParentCount: (backup.chapter_quiz_attempts || []).length,
      restoredQuestionCount: (backup.question_attempts || []).length
    }, null, 2));
    return Promise.resolve();
  }

  if (!opts.fixture) {
    console.log(JSON.stringify({
      dryRun: true,
      databaseModified: false,
      redacted: opts.redact,
      usage: "node backend/scripts/regrade_chapter_quiz_history.js --dry-run --chapter <id> --question <id> --fixture <snapshot.json>"
    }, null, 2));
    return Promise.resolve();
  }

  const snapshot = JSON.parse(fs.readFileSync(path.resolve(opts.fixture), "utf8"));
  const result = reconcileQuizAttempts({
    parentAttempts: snapshot.chapter_quiz_attempts || snapshot.parentAttempts || [],
    questionAttempts: snapshot.question_attempts || snapshot.questionAttempts || [],
    mockResults: snapshot.mock_results || snapshot.mockResults || [],
    lessonSessions: snapshot.student_lesson_sessions || snapshot.lessonSessions || [],
    revisions: snapshot.student_revisions || snapshot.revisions || [],
    target: opts.target,
    apply: opts.apply,
    requireQuestionVersion: opts.requireQuestionVersion,
    testUserIds: opts.testUserIds || null
  });

  if (opts.apply && opts.backupOut) {
    const rollbackSnapshot = {
      capturedAt: new Date().toISOString(),
      batchId: result.auditReport.batchId,
      chapter_quiz_attempts: (snapshot.chapter_quiz_attempts || snapshot.parentAttempts || []).filter(p =>
        result.auditReport.attemptChanges.some(c => String(c.attemptId) === String(p.id))
      ),
      question_attempts: (snapshot.question_attempts || snapshot.questionAttempts || []).filter(q =>
        result.auditReport.questionChanges.some(c => String(c.quiz_attempt_id) === String(q.quiz_attempt_id) && c.question_id === q.question_id)
      )
    };
    fs.writeFileSync(path.resolve(opts.backupOut), JSON.stringify(rollbackSnapshot, null, 2), "utf8");
  }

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
  return Promise.resolve();
}

if (require.main === module) {
  runCli();
}

module.exports = { parseArgs, executeRollback, applySupabaseWithRollback, runCli };
