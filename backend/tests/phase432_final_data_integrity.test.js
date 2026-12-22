const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const Module = require("node:module");
const express = require("express");
const jwt = require("jsonwebtoken");

const { calculateStudyStreak, toIstDateKey } = require("../services/studyStreakEngine");
const { calculatePerformanceInsights } = require("../services/performanceInsightsService");
const { reconcileQuizAttempts, resolveAuthoritativeQuestionOutcome } = require("../services/assessmentReconciliationService");
const { applySupabaseWithRollback, executeRollback, parseArgs, runCli } = require("../scripts/reconcile_quiz_attempts");
const quizCatalog = require("../data/chapterQuizCatalog.json");

function makeFullMathSetsAttempt({ attemptId, userId = "u-prod-test", wrongIds = new Set(), bugQ7 = false, staleQ18 = false, ts = "2026-12-21T10:00:00.000Z" }) {
  const qs = Object.values(quizCatalog.math_sets.questions);
  const children = qs.map((q, idx) => {
    const pickWrong = wrongIds.has(q.id);
    const chosen = pickWrong ? (q.correctAnswerIndex + 1) % 4 : q.correctAnswerIndex;
    const storedCorrect = bugQ7 && q.id === "math_sets-q7" ? 2 : q.correctAnswerIndex;
    const isCorrect = bugQ7 && q.id === "math_sets-q7" ? false : !pickWrong;
    return {
      id: `${attemptId}-qa-${idx}`,
      quiz_attempt_id: attemptId,
      user_id: userId,
      chapter_id: "math_sets",
      question_id: q.id,
      topic_id: staleQ18 && q.id === "math_sets-q18" ? "injective-onto-quadratic" : q.topicId,
      difficulty: q.difficulty,
      selected_answer: chosen,
      correct_answer: storedCorrect,
      is_correct: isCorrect,
      question_version: bugQ7 ? "v1" : "v2",
      answer_key_version: bugQ7 ? "2026-12-19" : "2026-12-21",
      time_taken_seconds: 10,
      answered_at: ts,
      created_at: ts
    };
  });
  const corr = children.filter(c => c.is_correct).length;
  const wrong = children.length - corr;
  const parent = {
    id: attemptId,
    user_id: userId,
    chapter_id: "math_sets",
    subject: "Mathematics",
    total_questions: 18,
    correct_answers: corr,
    wrong_answers: wrong,
    unanswered_answers: 0,
    accuracy: Number(((corr / 18) * 100).toFixed(2)),
    total_time_seconds: 180,
    average_time_seconds: 10,
    status: "completed",
    started_at: ts,
    completed_at: ts,
    created_at: ts
  };
  return { parent, children };
}

test("Issue 2 Scenarios A-H: Canonical Study Streak Engine (Asia/Kolkata) covers fresh, multi-attempt same day, consecutive days, in-progress/re-open exclusions, reset, regrade isolation & midnight IST", () => {
  const nowDec22 = new Date("2026-12-22T04:00:00.000Z"); // 22 Dec 09:30 IST

  // Scenario A: No qualifying events -> 0
  const fresh = calculateStudyStreak({ now: nowDec22 });
  assert.equal(fresh.currentStreak, 0);
  assert.equal(fresh.longestStreak, 0);
  assert.equal(fresh.lastQualifyingActivityDate, null);
  assert.equal(fresh.hasStudiedToday, false);
  assert.equal(fresh.timezone, "Asia/Kolkata");

  // Scenario B: Three quiz attempts on same calendar day (21 Dec) -> 1 day
  const sameDay3 = calculateStudyStreak({
    parentAttempts: [
      { id: "q1", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T03:30:00.000Z" },
      { id: "q2", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T06:00:00.000Z" },
      { id: "q3", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T12:00:00.000Z" }
    ],
    now: nowDec22
  });
  assert.equal(sameDay3.currentStreak, 1);
  assert.deepEqual(sameDay3.activeDates, ["2026-12-21"]);
  assert.equal(sameDay3.hasStudiedToday, false);

  // Scenario C: Lesson completed 21 Dec + verified quiz 22 Dec -> 2 consecutive days
  const consec2 = calculateStudyStreak({
    mockResults: [{ id: "m1", mock_id: "lesson_math_sets", mock_title: "SMART_LESSON", created_at: "2026-12-21T02:00:00.000Z" }],
    parentAttempts: [{ id: "q1", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-22T02:00:00.000Z" }],
    now: nowDec22
  });
  assert.equal(consec2.currentStreak, 2);
  assert.equal(consec2.hasStudiedToday, true);

  // Scenario D: Activity on 21 Dec + re-opening completed lesson (updates last_active_at to 22 Dec) + in_progress opens + Quick Mock -> STILL 1 day!
  const reopenAndQuick = calculateStudyStreak({
    mockResults: [
      { id: "m-lesson", mock_id: "lesson_math_sets", mock_title: "SMART_LESSON", created_at: "2026-12-21T04:00:00.000Z" },
      { id: "m-qm", mock_id: "qm_math_sets", score: 40, created_at: "2026-12-22T03:00:00.000Z" }
    ],
    lessonSessions: [
      { id: "ls1", chapter_id: "math_sets", status: "completed", last_active_at: "2026-12-22T03:10:00.000Z" }, // re-open bump ignored because mock_results has original completion date!
      { id: "ls2", chapter_id: "phy_units", status: "in_progress", last_active_at: "2026-12-22T03:20:00.000Z" } // bare read ignored!
    ],
    parentAttempts: [{ id: "q1", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T08:00:00.000Z" }],
    now: nowDec22
  });
  assert.equal(reopenAndQuick.currentStreak, 1);
  assert.equal(reopenAndQuick.lastQualifyingActivityDate, "2026-12-21");
  assert.equal(reopenAndQuick.hasStudiedToday, false);

  // Scenario E: 21 Dec activity, missed 22 Dec, new activity 23 Dec -> current streak resets to 1
  const gapReset = calculateStudyStreak({
    parentAttempts: [
      { id: "q1", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T08:00:00.000Z" },
      { id: "q2", chapter_id: "chem_basic", status: "completed", completed_at: "2026-12-23T08:00:00.000Z" }
    ],
    now: new Date("2026-12-23T10:00:00.000Z")
  });
  assert.equal(gapReset.currentStreak, 1);
  assert.equal(gapReset.longestStreak, 1);

  // Scenario F & G: Historical quiz regraded on 22 Dec + duplicate submission rows -> STILL 1 day
  const regradedSame = calculateStudyStreak({
    parentAttempts: [
      { id: "q1", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T08:00:00.000Z", reconciled_at: "2026-12-22T03:50:00.000Z" },
      { id: "q1", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T08:00:00.000Z" }
    ],
    now: nowDec22
  });
  assert.equal(regradedSame.currentStreak, 1);

  // Scenario H: Asia/Kolkata midnight boundaries
  // 21 Dec 23:59 IST = 2026-12-21T18:29:00Z; 22 Dec 00:05 IST = 2026-12-21T18:35:00Z -> separate IST days -> 2 days!
  assert.equal(toIstDateKey("2026-12-21T18:29:00.000Z"), "2026-12-21");
  assert.equal(toIstDateKey("2026-12-21T18:35:00.000Z"), "2026-12-22");
  const midnightSplit = calculateStudyStreak({
    parentAttempts: [
      { id: "q1", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T18:29:00.000Z" },
      { id: "q2", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T18:35:00.000Z" }
    ],
    now: nowDec22
  });
  assert.equal(midnightSplit.currentStreak, 2);

  // 21 Dec 07:00 IST & 21 Dec 23:00 IST -> same IST day -> 1 day
  assert.equal(toIstDateKey("2026-12-21T01:30:00.000Z"), "2026-12-21");
  assert.equal(toIstDateKey("2026-12-21T17:30:00.000Z"), "2026-12-21");
  const sameIstDay = calculateStudyStreak({
    parentAttempts: [
      { id: "q1", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T01:30:00.000Z" },
      { id: "q2", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T17:30:00.000Z" }
    ],
    now: nowDec22
  });
  assert.equal(sameIstDay.currentStreak, 1);

  // Performance Insights service directly agrees with canonical streak
  const perf = calculatePerformanceInsights({
    userObj: { name: "Test" },
    parentAttempts: [{ id: "q1", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T08:00:00.000Z" }],
    lessonSessions: [{ chapter_id: "phy_units", status: "in_progress", last_active_at: "2026-12-22T03:00:00.000Z" }],
    sources: { sls: "available", mock: "available", lessonSessions: "available" },
    now: nowDec22
  });
  assert.equal(perf.overview.studyStreak, 1);
  assert.equal(perf.overview.streak.lastQualifyingActivityDate, "2026-12-21");
});

test("Issue 2 Scenario I & Reopen Guard: /api/dashboard-summary and /api/student/performance-insights return identical canonical streak over HTTP", async () => {
  const RealDate = Date;
  // Stub minimal in-memory Supabase where completed lesson happened yesterday and student re-opens it today
  const yesterdayIso = new Date(Date.now() - 86400000).toISOString();
  const todayIso = new Date().toISOString();
  const uid = "00000000-0000-0000-0000-000000000432";
  const state = {
    users: [{ id: uid, name: "StreakParity", email: "parity@test.local", plan: "FREE", is_pro: false }],
    mock_results: [
      { id: "mr-1", user_id: uid, mock_id: "lesson_math_sets", mock_title: "SMART_LESSON", score: 100, total_questions: 1, correct: 1, wrong: 0, skipped: 0, time_taken: 0, created_at: yesterdayIso },
      { id: "mr-qm", user_id: uid, mock_id: "qm_math_sets", mock_title: "Quick Practice", score: 32, total_questions: 16, correct: 8, wrong: 0, skipped: 8, time_taken: 120, created_at: todayIso }
    ],
    mock_question_attempts: [],
    chapter_quiz_attempts: [
      { id: "att-1", user_id: uid, chapter_id: "math_sets", subject: "Mathematics", total_questions: 18, correct_answers: 18, wrong_answers: 0, unanswered_answers: 0, accuracy: 100, total_time_seconds: 120, average_time_seconds: 6.7, status: "completed", started_at: yesterdayIso, completed_at: yesterdayIso, created_at: yesterdayIso }
    ],
    question_attempts: [],
    student_lesson_sessions: [
      { id: "ls-1", user_id: uid, chapter_id: "math_sets", subject: "Mathematics", status: "completed", scroll_progress: 100, last_active_at: yesterdayIso },
      { id: "ls-2", user_id: uid, chapter_id: "phy_units", subject: "Physics", status: "in_progress", scroll_progress: 40, last_active_at: todayIso }
    ],
    student_revisions: [],
    subscriptions: []
  };

  function makeQuery(table) {
    const filters = [];
    let pendingUpdate = null;
    let singleMode = null;
    const exec = async () => {
      let rows = [...(state[table] || [])];
      for (const [k, v, op] of filters) {
        if (op === "eq") rows = rows.filter(r => r[k] === v);
        else if (op === "neq") rows = rows.filter(r => r[k] !== v);
      }
      if (pendingUpdate) {
        rows.forEach(r => Object.assign(r, pendingUpdate));
        return { data: rows, error: null };
      }
      if (singleMode) return { data: rows[0] || null, error: null };
      return { data: rows, error: null };
    };
    const b = {
      select() { return b; },
      eq(k, v) { filters.push([k, v, "eq"]); return b; },
      neq(k, v) { filters.push([k, v, "neq"]); return b; },
      order() { return b; },
      limit() { return b; },
      in() { return b; },
      update(payload) { pendingUpdate = payload; return b; },
      upsert() { return b; },
      insert() { return b; },
      single() { singleMode = "single"; return exec(); },
      maybeSingle() { singleMode = "maybe"; return exec(); },
      then(res, rej) { return exec().then(res, rej); }
    };
    return b;
  }

  process.env.JWT_SECRET = process.env.JWT_SECRET || "phase432_secret";
  process.env.SUPABASE_URL = process.env.SUPABASE_URL || "https://stub.supabase.local";
  process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "stub_srk";
  process.env.RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_test";
  process.env.RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "rzp_sec";
  const token = jwt.sign({ id: uid, userId: uid, email: "parity@test.local" }, process.env.JWT_SECRET);

  const origLoad = Module._load;
  const origListen = express.application.listen;
  let capturedApp = null;
  express.application.listen = function () { capturedApp = this; return { close() {} }; };
  Module._load = function (request) {
    if (request === "@supabase/supabase-js") return { createClient: () => ({ from: makeQuery }) };
    return origLoad.apply(this, arguments);
  };
  try {
    const serverPath = require.resolve("../server.js");
    delete require.cache[serverPath];
    require("../server.js");
  } finally {
    Module._load = origLoad;
    express.application.listen = origListen;
  }

  const srv = require("node:http").createServer(capturedApp);
  await new Promise(resolve => srv.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

  try {
    // Re-open completed math_sets lesson today -> must NOT bump last_active_at!
    const reopenRes = await fetch(`${base}/api/lesson/session`, {
      method: "POST",
      headers,
      body: JSON.stringify({ chapterId: "math_sets", subject: "Mathematics", scrollProgress: 100, status: "started" })
    });
    assert.equal(reopenRes.status, 200);
    assert.equal(state.student_lesson_sessions[0].last_active_at, yesterdayIso);

    const [dash, perf] = await Promise.all([
      fetch(`${base}/api/dashboard-summary`, { headers }).then(r => r.json()),
      fetch(`${base}/api/student/performance-insights`, { headers }).then(r => r.json())
    ]);
    assert.equal(dash.streak_days, 1);
    assert.equal(perf.overview.studyStreak, 1);
    assert.equal(dash.streak.currentStreak, perf.overview.streak.currentStreak);
    assert.equal(dash.streak.lastQualifyingActivityDate, perf.overview.streak.lastQualifyingActivityDate);
    assert.equal(dash.quiz_attempt_events.length, 1);
    assert.equal(dash.completed_lesson_events.length, 1);
  } finally {
    await new Promise(resolve => srv.close(resolve));
  }
});

test("Issue 1 Tests 1-18: Full 3-attempt fixture reconciliation, randomized options, missing answer/version, rollback & idempotency", async () => {
  // Build full production-like baseline: Att 1 (q5 genuine wrong + q7 bug), Att 2 (q7 bug), Att 3 (clean 18/18) + second student + unaffected chapter
  const a1 = makeFullMathSetsAttempt({ attemptId: "att-1", userId: "u-prod", wrongIds: new Set(["math_sets-q5"]), bugQ7: true, staleQ18: true, ts: "2026-12-21T09:00:00.000Z" });
  const a2 = makeFullMathSetsAttempt({ attemptId: "att-2", userId: "u-prod", wrongIds: new Set(), bugQ7: true, staleQ18: false, ts: "2026-12-21T10:00:00.000Z" });
  const a3 = makeFullMathSetsAttempt({ attemptId: "att-3", userId: "u-prod", wrongIds: new Set(), bugQ7: false, staleQ18: false, ts: "2026-12-21T11:30:00.000Z" });

  const otherStudent = makeFullMathSetsAttempt({ attemptId: "att-other", userId: "u-other", wrongIds: new Set(["math_sets-q5"]), bugQ7: true, ts: "2026-12-21T12:00:00.000Z" });

  const dry = reconcileQuizAttempts({
    parentAttempts: [a1.parent, a2.parent, a3.parent, otherStudent.parent],
    questionAttempts: [...a1.children, ...a2.children, ...a3.children, ...otherStudent.children],
    target: { userIds: ["u-prod"], chapterIds: ["math_sets"] },
    testUserIds: ["u-prod"],
    apply: false,
    evaluationTimestamp: Date.parse("2026-12-22T04:00:00.000Z")
  });

  // Dry-run never alters inputs and preserves all timestamps & other users
  assert.equal(dry.auditReport.dryRun, true);
  assert.equal(dry.auditReport.databaseModified, false);
  assert.equal(dry.auditReport.regradableCount, 2); // Att 1 Q7 + Att 2 Q7
  assert.equal(dry.auditReport.summaryDiff.before.totalCorrect, 51);
  assert.equal(dry.auditReport.summaryDiff.after.totalCorrect, 53);
  assert.equal(dry.auditReport.summaryDiff.after.overallAccuracyRounded, 98);
  assert.equal(dry.auditReport.summaryDiff.after.studyStreak, dry.auditReport.summaryDiff.before.studyStreak);
  assert.equal(dry.auditReport.attemptChanges.find(c => c.attemptId === "att-1").newCorrect, 17);
  assert.equal(dry.auditReport.attemptChanges.find(c => c.attemptId === "att-2").newCorrect, 18);
  assert.equal(dry.auditReport.attemptChanges.some(c => c.attemptId === "att-other"), false);

  // Genuine Q5 mistake stays CONFIRMED_GENUINELY_INCORRECT (false)
  const applied = reconcileQuizAttempts({
    parentAttempts: [a1.parent, a2.parent, a3.parent],
    questionAttempts: [...a1.children, ...a2.children, ...a3.children],
    apply: true,
    evaluationTimestamp: Date.parse("2026-12-22T04:00:00.000Z")
  });
  const q5Row = applied.reconciledQuestionAttempts.find(q => q.quiz_attempt_id === "att-1" && q.question_id === "math_sets-q5");
  assert.equal(q5Row.is_correct, false);
  assert.equal(applied.reconciledParentAttempts.length, 3);
  assert.equal(applied.reconciledParentAttempts[0].completed_at, "2026-12-21T09:00:00.000Z");

  // Repeat correction -> 0 changes (strictly idempotent!)
  const repeat = reconcileQuizAttempts({
    parentAttempts: applied.reconciledParentAttempts,
    questionAttempts: applied.reconciledQuestionAttempts,
    apply: true
  });
  assert.equal(repeat.auditReport.changedQuestionCount, 0);
  assert.equal(repeat.auditReport.changedAttemptCount, 0);

  // Edge cases: Randomized options via option_order permutation, missing selected_answer, missing version, revised stem
  const permValid = resolveAuthoritativeQuestionOutcome({
    row: { question_id: "math_sets-q7", selected_answer: 0, option_order: [1, 2, 0, 3], correct_answer: 2, is_correct: false, question_version: "v1" },
    chapterCatalog: quizCatalog.math_sets.questions
  });
  assert.equal(permValid.evidenceCategory, "CONFIRMED_INCORRECTLY_GRADED");
  assert.equal(permValid.nextIsCorrect, true);

  const shuffledAmbiguous = resolveAuthoritativeQuestionOutcome({
    row: { question_id: "math_sets-q7", selected_answer: 1, options_shuffled: true, correct_answer: 2, is_correct: false },
    chapterCatalog: quizCatalog.math_sets.questions
  });
  assert.equal(shuffledAmbiguous.evidenceCategory, "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE");
  assert.equal(shuffledAmbiguous.resolutionStatus, "UNRESOLVED");
  assert.equal(shuffledAmbiguous.changed, false);

  const missingSelection = resolveAuthoritativeQuestionOutcome({
    row: { question_id: "math_sets-q7", selected_answer: null, correct_answer: 2, is_correct: false },
    chapterCatalog: quizCatalog.math_sets.questions
  });
  assert.equal(missingSelection.evidenceCategory, "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE");
  assert.equal(missingSelection.changed, false);

  const missingVersion = resolveAuthoritativeQuestionOutcome({
    row: { question_id: "math_sets-q7", selected_answer: 1, correct_answer: 2, is_correct: false },
    chapterCatalog: quizCatalog.math_sets.questions,
    requireQuestionVersion: true
  });
  assert.equal(missingVersion.evidenceCategory, "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE");
  assert.equal(missingVersion.changed, false);

  // Simulated interrupted DB batch + transactional automatic rollback + explicit rollback test
  const dbRows = {
    chapter_quiz_attempts: [{ ...a1.parent }, { ...a2.parent }],
    question_attempts: [...a1.children.map(r => ({ ...r })), ...a2.children.map(r => ({ ...r }))]
  };
  const makeTxSupabase = () => ({
    from(tbl) {
      let updatePayload = null;
      const conds = [];
      const chain = {
        update(p) { updatePayload = p; return chain; },
        eq(k, v) { conds.push([k, v]); return chain; },
        select() { return chain.exec(); },
        exec() {
          const matched = dbRows[tbl].filter(r => conds.every(([k, v]) => r[k] === v));
          if (updatePayload) matched.forEach(r => Object.assign(r, updatePayload));
          return Promise.resolve({ data: matched, error: null });
        },
        then(res, rej) { return chain.exec().then(res, rej); }
      };
      return chain;
    }
  });

  // Interrupt after first question change -> automatic rollback must revert Att 1 Q7 back to is_correct: false!
  const prep = reconcileQuizAttempts({
    parentAttempts: dbRows.chapter_quiz_attempts,
    questionAttempts: dbRows.question_attempts,
    target: { questionIds: ["math_sets-q7"] },
    apply: true
  });
  await assert.rejects(
    applySupabaseWithRollback({
      supabase: makeTxSupabase(),
      parents: dbRows.chapter_quiz_attempts,
      children: dbRows.question_attempts,
      result: prep,
      simulatedFailAtIndex: 1
    }),
    /Simulated interrupted batch failure/
  );
  assert.equal(dbRows.question_attempts.find(q => q.quiz_attempt_id === "att-1" && q.question_id === "math_sets-q7").is_correct, false);
  assert.equal(dbRows.chapter_quiz_attempts[0].correct_answers, 16);

  // Full apply + explicit rollback restoration
  const appliedLive = await applySupabaseWithRollback({
    supabase: makeTxSupabase(),
    parents: dbRows.chapter_quiz_attempts,
    children: dbRows.question_attempts,
    result: prep
  });
  assert.equal(dbRows.chapter_quiz_attempts[0].correct_answers, 17);
  await executeRollback(makeTxSupabase(), appliedLive.rollbackSnapshot);
  assert.equal(dbRows.chapter_quiz_attempts[0].correct_answers, 16);
  assert.equal(dbRows.question_attempts.find(q => q.quiz_attempt_id === "att-1" && q.question_id === "math_sets-q7").is_correct, false);

  // CLI argument parser & offline alias execution check
  const parsed = parseArgs(["--dry-run", "--chapter", "math_sets", "--question", "math_sets-q7", "--version", "v1"]);
  assert.equal(parsed.dryRun, true);
  assert.deepEqual(parsed.target.chapterIds, ["math_sets"]);
  assert.deepEqual(parsed.target.questionIds, ["math_sets-q7"]);
  assert.deepEqual(parsed.target.quizVersions, ["v1"]);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "p432-cli-"));
  const snapPath = path.join(tmpDir, "snap.json");
  fs.writeFileSync(snapPath, JSON.stringify({ chapter_quiz_attempts: [a1.parent], question_attempts: a1.children }), "utf8");
  try {
    await runCli(["--dry-run", "--chapter", "math_sets", "--question", "math_sets-q7", "--fixture", snapPath]);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
