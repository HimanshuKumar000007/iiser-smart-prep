/**
 * Safe Historical Mock Reconciliation & Regrading CLI (Phase 8)
 *
 * Defaults strictly to DRY-RUN (`--dry-run`).
 * Live Supabase updates require explicit `--supabase --apply --confirm-live-reconcile --backup-out <path>`.
 * Supports `--rollback <backup.json>` to restore pre-reconciliation mock_results and mock_question_attempts.
 *
 * Usage:
 *   node backend/scripts/reconcile_mock_history.js --supabase --dry-run --mock-id IAT_FULL_01
 *   node backend/scripts/reconcile_mock_history.js --supabase --apply --confirm-live-reconcile --backup-out ./backup-phase8.json
 *   node backend/scripts/reconcile_mock_history.js --supabase --rollback ./backup-phase8.json
 */

const fs = require("node:fs");
const path = require("node:path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });
const { createClient } = require("@supabase/supabase-js");
const { applyMockReconciliation, planMockReconciliation } = require("../services/mockReconciliationService");

function parseArgs(argv = process.argv.slice(2)) {
  const opts = {
    apply: false,
    dryRun: true,
    supabase: false,
    confirmLiveReconcile: false,
    userId: null,
    mockId: null,
    backupOut: null,
    rollback: null,
    fixture: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--apply") { opts.apply = true; opts.dryRun = false; }
    else if (a === "--dry-run") { opts.apply = false; opts.dryRun = true; }
    else if (a === "--supabase") opts.supabase = true;
    else if (a === "--confirm-live-reconcile") opts.confirmLiveReconcile = true;
    else if (a === "--user-id" && argv[i + 1]) opts.userId = argv[++i];
    else if (a === "--mock-id" && argv[i + 1]) opts.mockId = argv[++i];
    else if (a === "--backup-out" && argv[i + 1]) opts.backupOut = argv[++i];
    else if (a === "--rollback" && argv[i + 1]) opts.rollback = argv[++i];
    else if (a === "--fixture" && argv[i + 1]) opts.fixture = argv[++i];
  }
  return opts;
}

async function main() {
  const opts = parseArgs();

  if (opts.fixture) {
    const fixtureData = JSON.parse(fs.readFileSync(path.resolve(opts.fixture), "utf8"));
    const plan = planMockReconciliation(fixtureData);
    console.log(JSON.stringify({ mode: "FIXTURE_DRY_RUN", ...plan }, null, 2));
    return;
  }

  if (!opts.supabase) {
    console.log("Pass --supabase or --fixture <path>. Default mode is --dry-run (read-only).");
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables.");
  }
  const supabase = createClient(supabaseUrl, serviceKey);

  if (opts.rollback) {
    const snapshot = JSON.parse(fs.readFileSync(path.resolve(opts.rollback), "utf8"));
    let restoredQuestions = 0;
    for (const q of snapshot.mockQuestionAttempts || []) {
      const { error } = await supabase
        .from("mock_question_attempts")
        .update({
          correct_answer: q.correct_answer,
          is_correct: q.is_correct,
          chapter_id: q.chapter_id,
          topic_id: q.topic_id,
        })
        .eq("id", q.id);
      if (error) throw error;
      restoredQuestions++;
    }
    let restoredParents = 0;
    for (const mr of snapshot.mockResults || []) {
      const { error } = await supabase
        .from("mock_results")
        .update({
          correct: mr.correct,
          wrong: mr.wrong,
          skipped: mr.skipped,
          score: mr.score,
        })
        .eq("id", mr.id);
      if (error) throw error;
      restoredParents++;
    }
    console.log(JSON.stringify({ mode: "ROLLBACK_APPLIED", restoredQuestions, restoredParents }, null, 2));
    return;
  }

  if (opts.apply && (!opts.confirmLiveReconcile || !opts.backupOut)) {
    throw new Error("Refusing live --apply without both --confirm-live-reconcile and --backup-out <file>.");
  }

  const result = await applyMockReconciliation({
    supabase,
    apply: opts.apply,
    userId: opts.userId,
    mockId: opts.mockId,
  });

  if (opts.apply && opts.backupOut) {
    const resolvedOut = path.resolve(opts.backupOut);
    fs.mkdirSync(path.dirname(resolvedOut), { recursive: true });
    fs.writeFileSync(resolvedOut, JSON.stringify(result.backupSnapshot, null, 2), "utf8");
  }

  console.log(JSON.stringify({
    mode: result.mode,
    batchId: result.batchId,
    summary: result.summary,
    appliedQuestionCount: result.appliedQuestionCount,
    appliedParentCount: result.appliedParentCount,
    auditLogPersisted: result.auditLogPersisted,
    sampleChanges: result.auditEntries.slice(0, 20),
  }, null, 2));
}

if (require.main === module) {
  main().catch((err) => {
    console.error("[reconcile_mock_history] Failed:", err.message || err);
    process.exit(1);
  });
}

module.exports = { parseArgs, main };
