/**
 * Phase 8 Controlled, Auditable & Idempotent Mock Reconciliation Service
 *
 * Repairs historical IAT_FULL_01 records affected by:
 * 1. Physics Q4 buggy key (correct_answer: 1 -> 3), recomputing marks/correct/wrong/score
 * 2. Math Q45 nonexistent chapterId ("math_algebra" -> "math_complex", "quadratic-equations-roots")
 * 3. Math Q37 legacy recurrence provenance ("v1" preserved with STEM_REVISED_PRESERVED classification)
 * 4. Explicit response_state ("correct" | "incorrect" | "skipped") and assessment_type backfill
 *
 * Preserves submitted selected_answer responses verbatim and guarantees zero duplicates.
 */

const crypto = require("crypto");
const {
  classifyMockResultRow,
  isFullMockResult,
  isSkippedSelection,
  normalizeChapterId,
  normalizeTopicId,
  computeIatMarks,
  RESPONSE_STATES,
} = require("./assessmentClassifier");
const {
  canonicalMockKey,
  getPaperSpec,
  getQuestionVersionMetadata,
} = require("./mockPaperRegistry");

const RECONCILIATION_CLASSIFICATIONS = Object.freeze({
  REGRADE_ANSWER_KEY: "REGRADE_ANSWER_KEY",
  NORMALIZE_CHAPTER_ID: "NORMALIZE_CHAPTER_ID",
  NORMALIZE_SKIPPED_STATE: "NORMALIZE_SKIPPED_STATE",
  STEM_REVISED_PRESERVED: "STEM_REVISED_PRESERVED",
  RECOMPUTE_PARENT_TOTALS: "RECOMPUTE_PARENT_TOTALS",
  BACKFILL_ASSESSMENT_TYPE: "BACKFILL_ASSESSMENT_TYPE",
});

function isMissingColumnError(err) {
  if (!err) return false;
  const code = String(err.code || "");
  const msg = String(err.message || err.details || err.hint || "").toLowerCase();
  return code === "42703" || code === "PGRST204" || (msg.includes("column") && msg.includes("does not exist")) || msg.includes("schema cache");
}

/**
 * Pure deterministic diff planner over mock_results and mock_question_attempts.
 */
function planMockReconciliation({ mockResults = [], mockQuestionAttempts = [], batchId = null, nowIso = new Date().toISOString() } = {}) {
  const effectiveBatchId = batchId || `phase8-reconcile-${crypto.randomUUID().slice(0, 8)}`;
  const resultsById = new Map();
  (mockResults || []).forEach((mr) => {
    if (mr && mr.id) resultsById.set(String(mr.id), mr);
  });

  const attemptsByResultId = new Map();
  (mockQuestionAttempts || []).forEach((att) => {
    if (!att || !att.mock_result_id) return;
    const key = String(att.mock_result_id);
    if (!attemptsByResultId.has(key)) attemptsByResultId.set(key, []);
    attemptsByResultId.get(key).push(att);
  });

  const questionUpdates = [];
  const parentUpdates = [];
  const auditEntries = [];
  const simulatedAttemptById = new Map();

  for (const att of mockQuestionAttempts || []) {
    if (!att) continue;
    const parent = resultsById.get(String(att.mock_result_id || ""));
    const mockId = canonicalMockKey(att.mock_id || parent?.mock_id || "");
    const paper = getPaperSpec(mockId);
    const qSpec = paper ? paper.questionsById.get(String(att.question_id)) : null;
    const qVerMeta = paper ? getQuestionVersionMetadata(mockId, att.question_id) : null;

    const oldCorrectAnswer = att.correct_answer !== undefined && att.correct_answer !== null ? Number(att.correct_answer) : null;
    const oldIsCorrect = Boolean(att.is_correct);
    const oldChapterId = att.chapter_id ?? null;
    const oldTopicId = att.topic_id ?? null;
    const oldResponseState = att.response_state ?? null;

    const skipped = isSkippedSelection(att.selected_answer);
    let newCorrectAnswer = oldCorrectAnswer;
    let newIsCorrect = skipped ? false : oldIsCorrect;
    let newResponseState = skipped ? RESPONSE_STATES.SKIPPED : oldIsCorrect ? RESPONSE_STATES.CORRECT : RESPONSE_STATES.INCORRECT;
    let newAnswerKeyVersion = att.answer_key_version ?? null;
    let newQuestionVersion = att.question_version ?? null;
    const classifications = [];

    // 1. Check authoritative answer-key regrade policy (e.g. IAT_FULL_01 Q4: 1 -> 3)
    if (
      parent &&
      isFullMockResult(parent) &&
      qVerMeta?.reconciliationPolicy === "REGRADE_ANSWER_KEY" &&
      oldCorrectAnswer !== qVerMeta.currentKey &&
      Array.isArray(qVerMeta.regradedFromKeys) &&
      qVerMeta.regradedFromKeys.includes(oldCorrectAnswer)
    ) {
      newCorrectAnswer = qVerMeta.currentKey;
      newIsCorrect = !skipped && Number(att.selected_answer) === qVerMeta.currentKey;
      newResponseState = skipped ? RESPONSE_STATES.SKIPPED : newIsCorrect ? RESPONSE_STATES.CORRECT : RESPONSE_STATES.INCORRECT;
      newAnswerKeyVersion = qVerMeta.keyChangeVersion;
      classifications.push(RECONCILIATION_CLASSIFICATIONS.REGRADE_ANSWER_KEY);
    } else if (
      parent &&
      isFullMockResult(parent) &&
      qVerMeta?.reconciliationPolicy === "STEM_REVISED_PRESERVED" &&
      !att.question_version
    ) {
      // Preserve historical Q37 v1 prompt context rather than retroactively reinterpreting
      newQuestionVersion = "v1";
      classifications.push(RECONCILIATION_CLASSIFICATIONS.STEM_REVISED_PRESERVED);
    }

    // 2. Skip-state safety repair (skipped items must never be marked is_correct = true or active wrong)
    if (skipped && (att.is_correct === true || (att.response_state && att.response_state !== RESPONSE_STATES.SKIPPED))) {
      newIsCorrect = false;
      newResponseState = RESPONSE_STATES.SKIPPED;
      classifications.push(RECONCILIATION_CLASSIFICATIONS.NORMALIZE_SKIPPED_STATE);
    }

    // 3. Chapter/topic normalization (e.g. math_algebra -> math_complex)
    const normChapterId = normalizeChapterId(oldChapterId, mockId);
    const normTopicId = normalizeTopicId(oldTopicId, oldChapterId, mockId);
    const effectiveChapterId = oldChapterId && normChapterId !== oldChapterId ? normChapterId : oldChapterId;
    const effectiveTopicId = oldTopicId && normTopicId !== oldTopicId ? normTopicId : oldTopicId;
    if ((effectiveChapterId && effectiveChapterId !== oldChapterId) || (effectiveTopicId && effectiveTopicId !== oldTopicId)) {
      classifications.push(RECONCILIATION_CLASSIFICATIONS.NORMALIZE_CHAPTER_ID);
    }

    const corePatch = {};
    const metadataPatch = {};

    if (newCorrectAnswer !== oldCorrectAnswer) corePatch.correct_answer = newCorrectAnswer;
    if (newIsCorrect !== oldIsCorrect) corePatch.is_correct = newIsCorrect;
    if (effectiveChapterId !== oldChapterId) corePatch.chapter_id = effectiveChapterId;
    if (effectiveTopicId !== oldTopicId) corePatch.topic_id = effectiveTopicId;

    if (oldResponseState !== newResponseState) metadataPatch.response_state = newResponseState;
    if (newAnswerKeyVersion && att.answer_key_version !== newAnswerKeyVersion) {
      metadataPatch.answer_key_version = newAnswerKeyVersion;
      if (att.original_correct_answer === undefined || att.original_correct_answer === null) {
        metadataPatch.original_correct_answer = oldCorrectAnswer;
      }
      if (att.original_is_correct === undefined || att.original_is_correct === null) {
        metadataPatch.original_is_correct = oldIsCorrect;
      }
    }
    if (newQuestionVersion && att.question_version !== newQuestionVersion) {
      metadataPatch.question_version = newQuestionVersion;
    }

    const hasCoreChange = Object.keys(corePatch).length > 0;
    const hasMetaChange = Object.keys(metadataPatch).length > 0;

    if (hasCoreChange || hasMetaChange) {
      metadataPatch.reconciled_at = nowIso;
      metadataPatch.reconciliation_batch_id = effectiveBatchId;

      questionUpdates.push({
        id: att.id,
        mock_result_id: att.mock_result_id,
        user_id: att.user_id,
        question_id: att.question_id,
        classifications,
        corePatch,
        metadataPatch,
      });

      if (hasCoreChange || classifications.length > 0) {
        auditEntries.push({
          batch_id: effectiveBatchId,
          user_id: att.user_id || parent?.user_id || null,
          mock_result_id: att.mock_result_id,
          question_id: String(att.question_id || ""),
          classification: classifications[0] || RECONCILIATION_CLASSIFICATIONS.NORMALIZE_SKIPPED_STATE,
          old_values: {
            correct_answer: oldCorrectAnswer,
            is_correct: oldIsCorrect,
            chapter_id: oldChapterId,
            topic_id: oldTopicId,
            response_state: oldResponseState,
            question_version: att.question_version ?? null,
          },
          new_values: {
            ...corePatch,
            ...metadataPatch,
          },
        });
      }
    }

    simulatedAttemptById.set(String(att.id || `${att.mock_result_id}_${att.question_id}`), {
      ...att,
      ...corePatch,
      ...metadataPatch,
      is_correct: newIsCorrect,
      response_state: newResponseState,
    });
  }

  for (const mr of mockResults || []) {
    if (!mr || !mr.id) continue;
    const expectedType = classifyMockResultRow(mr);
    const children = (attemptsByResultId.get(String(mr.id)) || []).map((c) => {
      const k = String(c.id || `${c.mock_result_id}_${c.question_id}`);
      return simulatedAttemptById.get(k) || c;
    });

    const corePatch = {};
    const metadataPatch = {};
    const classifications = [];

    if (mr.assessment_type !== expectedType) {
      metadataPatch.assessment_type = expectedType;
      classifications.push(RECONCILIATION_CLASSIFICATIONS.BACKFILL_ASSESSMENT_TYPE);
    }

    let recomputedCorrect = mr.correct || 0;
    let recomputedWrong = mr.wrong || 0;
    let recomputedSkipped = mr.skipped || 0;

    const hasCompleteChildren = children.length >= (mr.total_questions || 60);
    if (isFullMockResult(mr) && hasCompleteChildren) {
      recomputedCorrect = 0;
      recomputedWrong = 0;
      recomputedSkipped = 0;
      for (const ch of children) {
        if (isSkippedSelection(ch.selected_answer)) {
          recomputedSkipped++;
        } else if (ch.is_correct === true) {
          recomputedCorrect++;
        } else {
          recomputedWrong++;
        }
      }
      if (recomputedCorrect !== mr.correct) corePatch.correct = recomputedCorrect;
      if (recomputedWrong !== mr.wrong) corePatch.wrong = recomputedWrong;
      if (recomputedSkipped !== mr.skipped) corePatch.skipped = recomputedSkipped;
      if (recomputedCorrect !== mr.score) corePatch.score = recomputedCorrect;

      if (Object.keys(corePatch).length > 0) {
        classifications.push(RECONCILIATION_CLASSIFICATIONS.RECOMPUTE_PARENT_TOTALS);
      }
    }

    const expectedMarks = isFullMockResult(mr) ? computeIatMarks(recomputedCorrect, recomputedWrong) : null;
    if (isFullMockResult(mr) && mr.marks !== expectedMarks) {
      metadataPatch.marks = expectedMarks;
    }

    const hasCoreChange = Object.keys(corePatch).length > 0;
    const hasMetaChange = Object.keys(metadataPatch).length > 0;

    if (hasCoreChange || hasMetaChange) {
      metadataPatch.reconciled_at = nowIso;
      metadataPatch.reconciliation_batch_id = effectiveBatchId;

      parentUpdates.push({
        id: mr.id,
        user_id: mr.user_id,
        mock_id: mr.mock_id,
        classifications,
        corePatch,
        metadataPatch,
      });

      if (hasCoreChange) {
        auditEntries.push({
          batch_id: effectiveBatchId,
          user_id: mr.user_id || null,
          mock_result_id: mr.id,
          question_id: null,
          classification: RECONCILIATION_CLASSIFICATIONS.RECOMPUTE_PARENT_TOTALS,
          old_values: {
            correct: mr.correct,
            wrong: mr.wrong,
            skipped: mr.skipped,
            score: mr.score,
            marks: mr.marks ?? computeIatMarks(mr.correct, mr.wrong),
          },
          new_values: {
            correct: recomputedCorrect,
            wrong: recomputedWrong,
            skipped: recomputedSkipped,
            score: recomputedCorrect,
            marks: expectedMarks,
          },
        });
      }
    }
  }

  return {
    batchId: effectiveBatchId,
    generatedAt: nowIso,
    summary: {
      totalMockResultsScanned: (mockResults || []).length,
      totalQuestionAttemptsScanned: (mockQuestionAttempts || []).length,
      questionUpdatesCount: questionUpdates.length,
      parentUpdatesCount: parentUpdates.length,
      auditEntriesCount: auditEntries.length,
    },
    questionUpdates,
    parentUpdates,
    auditEntries,
  };
}

async function applySafeUpdate(supabase, table, rowId, corePatch, metadataPatch) {
  const fullPayload = { ...corePatch, ...metadataPatch };
  if (Object.keys(fullPayload).length === 0) return { applied: false };

  const { error } = await supabase.from(table).update(fullPayload).eq("id", rowId);
  if (!error) return { applied: true, usedMetadata: true };

  if (isMissingColumnError(error)) {
    if (Object.keys(corePatch).length === 0) {
      return { applied: false, skippedPreMigrationMetadata: true };
    }
    const { error: coreErr } = await supabase.from(table).update(corePatch).eq("id", rowId);
    if (coreErr) throw coreErr;
    return { applied: true, usedMetadata: false };
  }
  throw error;
}

async function fetchAllRows(supabase, table, { userId = null, mockId = null } = {}) {
  const PAGE_SIZE = 1000;
  let sampleQuery = supabase.from(table).select("*");
  if (userId) sampleQuery = sampleQuery.eq("user_id", userId);
  if (mockId) sampleQuery = sampleQuery.eq("mock_id", mockId);

  // Minimal unit-test stubs may not implement .range(); fall back cleanly
  if (typeof sampleQuery.range !== "function") {
    const { data, error } = await sampleQuery;
    if (error) throw error;
    return data || [];
  }

  const all = [];
  for (let offset = 0; ; offset += PAGE_SIZE) {
    let pageQuery = supabase.from(table).select("*");
    if (userId) pageQuery = pageQuery.eq("user_id", userId);
    if (mockId) pageQuery = pageQuery.eq("mock_id", mockId);
    if (typeof pageQuery.order === "function") {
      pageQuery = pageQuery.order("id", { ascending: true });
    }
    const { data, error } = await pageQuery.range(offset, offset + PAGE_SIZE - 1);
    if (error) throw error;
    const rows = data || [];
    all.push(...rows);
    if (rows.length < PAGE_SIZE) break;
  }
  return all;
}

async function applyMockReconciliation({ supabase, apply = false, userId = null, mockId = null, batchId = null } = {}) {
  if (!supabase) throw new Error("Supabase client required");

  const [mockResults, mockQuestionAttempts] = await Promise.all([
    fetchAllRows(supabase, "mock_results", { userId, mockId }),
    fetchAllRows(supabase, "mock_question_attempts", { userId, mockId }),
  ]);

  const plan = planMockReconciliation({
    mockResults: mockResults || [],
    mockQuestionAttempts: mockQuestionAttempts || [],
    batchId,
  });

  const backupSnapshot = {
    batchId: plan.batchId,
    capturedAt: plan.generatedAt,
    mockResults: (mockResults || []).filter((mr) => plan.parentUpdates.some((u) => u.id === mr.id)),
    mockQuestionAttempts: (mockQuestionAttempts || []).filter((a) => plan.questionUpdates.some((u) => u.id === a.id)),
  };

  if (!apply) {
    return {
      mode: "DRY_RUN",
      ...plan,
      backupSnapshot,
      appliedQuestionCount: 0,
      appliedParentCount: 0,
      auditLogPersisted: false,
    };
  }

async function runInBatches(items, batchSize, worker) {
  let count = 0;
  for (let i = 0; i < items.length; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    const results = await Promise.all(chunk.map(worker));
    for (const r of results) {
      if (r && r.applied) count++;
    }
  }
  return count;
}

  const appliedQuestionCount = await runInBatches(plan.questionUpdates, 25, (upd) =>
    applySafeUpdate(supabase, "mock_question_attempts", upd.id, upd.corePatch, upd.metadataPatch)
  );

  const appliedParentCount = await runInBatches(plan.parentUpdates, 25, (upd) =>
    applySafeUpdate(supabase, "mock_results", upd.id, upd.corePatch, upd.metadataPatch)
  );

  let auditLogPersisted = false;
  if (plan.auditEntries.length > 0) {
    const rows = plan.auditEntries.map((e) => ({ ...e, applied: true }));
    for (let i = 0; i < rows.length; i += 200) {
      const { error: auditErr } = await supabase.from("mock_reconciliation_audit_log").insert(rows.slice(i, i + 200));
      if (!auditErr) {
        auditLogPersisted = true;
      } else if (!isMissingColumnError(auditErr) && !String(auditErr.message || "").includes("does not exist")) {
        throw auditErr;
      }
    }
  }

  return {
    mode: "APPLIED",
    ...plan,
    backupSnapshot,
    appliedQuestionCount,
    appliedParentCount,
    auditLogPersisted,
  };
}

module.exports = {
  RECONCILIATION_CLASSIFICATIONS,
  planMockReconciliation,
  applyMockReconciliation,
};
