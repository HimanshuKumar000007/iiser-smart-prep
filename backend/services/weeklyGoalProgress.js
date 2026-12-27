/**
 * Authoritative Evidence-Based Weekly Goal Verification & PYQ Metric Standardisation
 *
 * Prevents partial or empty attempts (e.g., 5 answered out of 10 PYQs in an untimed session)
 * from falsely marking quantified goals ("Try 15 past IAT questions untimed") as Verified.
 * Enforces date range, practice mode, skipped-question exclusion, deduplication, and
 * Quick Mock isolation across Dashboard, My Path, and Performance endpoints.
 */

const {
  ASSESSMENT_TYPES,
  RESPONSE_STATES,
  classifyMockResultRow,
  classifyParentQuizRow,
  isFullMockResult,
  isPyqAttempt,
  isSkippedSelection,
  resolveQuestionResponseState,
  computeIatMarks,
} = require("./assessmentClassifier");
const { toIstDateKey } = require("./studyStreakEngine");
const { isModuleMetaSession } = require("./lessonModuleProgress");

function normalizePracticeMode(rawMode) {
  const s = String(rawMode || "").trim().toLowerCase();
  if (!s) return null;
  if (s === "timed") return "timed";
  if (s === "untimed" || s === "practice") return "untimed";
  return null;
}

function isQuickMockId(mockId) {
  const s = String(mockId || "").trim().toLowerCase();
  return s === "quick_mock" || s.startsWith("qm_") || s.startsWith("quick_mock_");
}

function extractTargetCountFromTask(task, fallback = 1) {
  const match = /\b(\d+)\b/.exec(String(task || ""));
  if (!match) return fallback;
  const n = Number(match[1]);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

/**
 * Computes canonical PYQ metrics from mock_results + mock_question_attempts,
 * strictly separating:
 *   - questionsAnswered / questionsSolved (unique valid answered PYQs, excluding skips)
 *   - totalAnsweredResponses (total non-skip responses across retakes)
 *   - uniqueQuestionsSeen (unique PYQ questions opened/seen, answered + skipped)
 *   - totalResponses (all recorded item rows including skips across sessions)
 *   - per-session breakdown with practiceMode and answered/skipped counts
 */
function buildCanonicalPyqSummary({
  mockResults = [],
  mockQuestionAttempts = [],
  pyqQuestions = [],
  learningCatalog = {},
  inMemoryModes = null,
} = {}) {
  const pyqById = new Map((Array.isArray(pyqQuestions) ? pyqQuestions : []).map((q) => [q.id, q]));

  // Deduplicate completed PYQ parent sessions by id
  const pyqResultById = new Map();
  for (const r of Array.isArray(mockResults) ? mockResults : []) {
    if (!r || !r.id || !isPyqAttempt(r)) continue;
    if (!pyqResultById.has(r.id)) {
      pyqResultById.set(r.id, r);
    }
  }
  const pyqResults = Array.from(pyqResultById.values());

  // Deduplicate child question attempts per session + question (ignoring orphaned rows from rolled-back sessions)
  const seenAttemptKeys = new Set();
  const pyqAttempts = [];
  const attemptsBySessionId = new Map();

  for (const raw of Array.isArray(mockQuestionAttempts) ? mockQuestionAttempts : []) {
    if (!raw || !isPyqAttempt(raw)) continue;
    if (raw.mock_result_id && pyqResultById.size > 0 && !pyqResultById.has(raw.mock_result_id)) {
      // Skip child rows belonging to another session type or nonexistent parent
      continue;
    }
    const dedupeKey = raw.mock_result_id
      ? `${raw.mock_result_id}::${raw.question_id || raw.id}`
      : String(raw.id || `${raw.mock_id}::${raw.question_id}`);
    if (seenAttemptKeys.has(dedupeKey)) continue;
    seenAttemptKeys.add(dedupeKey);

    pyqAttempts.push(raw);
    if (raw.mock_result_id) {
      if (!attemptsBySessionId.has(raw.mock_result_id)) {
        attemptsBySessionId.set(raw.mock_result_id, []);
      }
      attemptsBySessionId.get(raw.mock_result_id).push(raw);
    }
  }

  const uniqueSeenIds = new Set();
  const uniqueAnsweredIds = new Set();
  const uniqueCorrectIds = new Set();
  const answeredYearSet = new Set();
  let totalAnsweredResponses = 0;
  let totalCorrectResponses = 0;

  const subjectStats = {};
  for (const attempt of pyqAttempts) {
    const qMeta = pyqById.get(attempt.question_id);
    if (attempt.question_id) {
      uniqueSeenIds.add(String(attempt.question_id));
    }
    const rState = resolveQuestionResponseState(attempt);
    if (rState === RESPONSE_STATES.SKIPPED) continue;

    totalAnsweredResponses++;
    const isCorrect = rState === RESPONSE_STATES.CORRECT;
    if (isCorrect) totalCorrectResponses++;

    if (attempt.question_id) {
      uniqueAnsweredIds.add(String(attempt.question_id));
      if (isCorrect) uniqueCorrectIds.add(String(attempt.question_id));
    }
    if (qMeta && qMeta.exam && qMeta.year) {
      answeredYearSet.add(`${qMeta.exam}_${qMeta.year}`);
    }

    const subj = attempt.subject || qMeta?.subject;
    if (subj && subj !== "Unknown") {
      if (!subjectStats[subj]) subjectStats[subj] = { correct: 0, answered: 0 };
      subjectStats[subj].answered++;
      if (isCorrect) subjectStats[subj].correct++;
    }
  }

  let strongestSubject = "Not Enough Data";
  let bestAcc = -1;
  for (const [subj, stats] of Object.entries(subjectStats)) {
    if (stats.answered >= 5) {
      const subjAcc = stats.correct / stats.answered;
      if (subjAcc > bestAcc) {
        bestAcc = subjAcc;
        strongestSubject = subj;
      }
    }
  }

  const sessionEvents = pyqResults
    .slice()
    .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
    .map((r) => {
      const rows = attemptsBySessionId.get(r.id) || [];
      const hasChildRows = rows.length > 0;
      const answeredInSession = hasChildRows
        ? rows.filter((a) => resolveQuestionResponseState(a) !== RESPONSE_STATES.SKIPPED).length
        : (Number(r.correct) || 0) + (Number(r.wrong) || 0);
      const correctInSession = hasChildRows
        ? rows.filter((a) => resolveQuestionResponseState(a) === RESPONSE_STATES.CORRECT).length
        : Number(r.correct) || 0;
      const wrongInSession = hasChildRows
        ? rows.filter((a) => resolveQuestionResponseState(a) === RESPONSE_STATES.INCORRECT).length
        : Number(r.wrong) || 0;
      const totalQ = Number(r.total_questions ?? (hasChildRows ? rows.length : answeredInSession)) || 0;
      const skippedInSession = Math.max(0, totalQ - answeredInSession);
      const storedMode = normalizePracticeMode(r.practice_mode || (inMemoryModes && inMemoryModes.get(r.id)));

      return {
        id: r.id,
        mockId: r.mock_id,
        mockTitle: r.mock_title || "PYQ Practice",
        dateKey: toIstDateKey(r.created_at || r.completed_at),
        createdAt: r.created_at || null,
        totalQuestions: totalQ,
        answeredCount: answeredInSession,
        correctCount: correctInSession,
        wrongCount: wrongInSession,
        skippedCount: skippedInSession,
        accuracy: answeredInSession > 0 ? `${Math.round((correctInSession / answeredInSession) * 100)}%` : "No Evidence",
        marks: r.marks ?? computeIatMarks(correctInSession, wrongInSession),
        maxMarks: totalQ * 4,
        coverage: totalQ > 0 ? Math.round((answeredInSession / totalQ) * 100) : 0,
        practiceMode: storedMode, // "untimed" | "timed" | null (legacy untagged)
        timeTakenSeconds: Number(r.time_taken) || 0,
      };
    });

  const questionsAnswered = uniqueAnsweredIds.size;
  const uniqueQuestionsSeen = uniqueSeenIds.size;
  const accuracy = totalAnsweredResponses > 0
    ? `${Math.round((totalCorrectResponses / totalAnsweredResponses) * 100)}%`
    : "No Evidence";

  const chapterYears = {};
  const totalExamYears = {};
  for (const q of Array.isArray(pyqQuestions) ? pyqQuestions : []) {
    if (!q || !q.exam || !q.year) continue;
    if (!totalExamYears[q.exam]) totalExamYears[q.exam] = new Set();
    totalExamYears[q.exam].add(q.year);
    if (q.chapterId) {
      const key = `${q.exam}_${q.chapterId}`;
      if (!chapterYears[key]) chapterYears[key] = { exam: q.exam, chapterId: q.chapterId, years: new Set() };
      chapterYears[key].years.add(q.year);
    }
  }
  const highFrequencyTopics = Object.values(chapterYears)
    .map((c) => {
      const totalAvailable = totalExamYears[c.exam]?.size || 1;
      const appeared = c.years.size;
      const chapterTitle = learningCatalog[c.chapterId]?.chapterTitle || c.chapterId;
      return {
        chapterId: c.chapterId,
        chapterTitle,
        exam: c.exam,
        appeared,
        totalYears: totalAvailable,
        ratio: appeared / totalAvailable,
        freqText: `${appeared}/${totalAvailable} Years`,
      };
    })
    .sort((a, b) => b.ratio - a.ratio || b.appeared - a.appeared)
    .slice(0, 5);

  return {
    summary: {
      // Standardised terminology: attempted (correct + incorrect, excluding skipped) vs solved/correct
      questionsSolved: questionsAnswered,
      questionsAttempted: questionsAnswered,
      questionsAnswered,
      correctAnswers: sessionEvents.reduce((sum, s) => sum + (s.correctCount || 0), 0),
      incorrectAnswers: sessionEvents.reduce((sum, s) => sum + (s.wrongCount || 0), 0),
      skippedQuestions: sessionEvents.reduce((sum, s) => sum + (s.skippedCount || 0), 0),
      uniqueQuestionsSeen,
      questionsSeen: uniqueQuestionsSeen,
      totalAnsweredResponses,
      totalResponses: pyqAttempts.length,
      questionsSkippedOnly: Math.max(0, uniqueQuestionsSeen - questionsAnswered),
      coveragePct: uniqueQuestionsSeen > 0 ? Math.round((questionsAnswered / uniqueQuestionsSeen) * 100) : 0,
      accuracy,
      yearsAttempted: answeredYearSet.size,
      strongestSubject,
    },
    recentSessions: sessionEvents.slice(0, 5).map((s) => ({
      id: s.id,
      mockId: s.mockId,
      mockTitle: s.mockTitle,
      date: s.createdAt,
      questions: s.totalQuestions,
      answeredQuestions: s.answeredCount,
      correctQuestions: s.correctCount,
      wrongQuestions: s.wrongCount,
      skippedQuestions: s.skippedCount,
      accuracy: s.accuracy,
      marks: s.marks,
      maxMarks: s.maxMarks,
      coverage: s.coverage,
      practiceMode: s.practiceMode,
      time: Math.round(s.timeTakenSeconds / 60),
      status: "COMPLETED",
    })),
    sessionEvents,
    highFrequencyTopics: highFrequencyTopics.length > 0 ? highFrequencyTopics : null,
  };
}

/**
 * Extracts complete week-date-indexed goal evidence from backend DB rows
 * for GET /api/dashboard-summary & server-side verification tests.
 */
function buildWeeklyGoalEvidence({
  mockResults = [],
  mockQuestionAttempts = [],
  quizAttempts = [],
  lessonSessions = [],
  revisions = [],
  recoveryEvents = [],
  inMemoryModes = null,
} = {}) {
  const pyqData = buildCanonicalPyqSummary({
    mockResults,
    mockQuestionAttempts,
    inMemoryModes,
  });

  // 1. Completed chapter quizzes (excluding quick mocks & practice_only rows)
  const seenQuizIds = new Set();
  const seenQuizSubs = new Set();
  const quizEvents = [];
  for (const qa of Array.isArray(quizAttempts) ? quizAttempts : []) {
    if (!qa || qa.practice_only === true) continue;
    if (classifyParentQuizRow(qa) !== ASSESSMENT_TYPES.CHAPTER_QUIZ) continue;
    if (typeof qa.status === "string" && qa.status.trim() && qa.status.trim().toLowerCase() !== "completed") continue;
    const tot = Number(qa.total_questions || 0);
    const corr = Number(qa.correct_answers || 0);
    const wrong = Number(qa.wrong_answers || 0);
    const answered = corr + wrong;
    if (tot <= 0) continue;
    if (qa.id && seenQuizIds.has(String(qa.id))) continue;
    if (qa.submission_id && seenQuizSubs.has(String(qa.submission_id))) continue;
    if (qa.id) seenQuizIds.add(String(qa.id));
    if (qa.submission_id) seenQuizSubs.add(String(qa.submission_id));
    const dateKey = toIstDateKey(qa.completed_at || qa.created_at);
    if (!dateKey) continue;
    quizEvents.push({
      id: qa.id ? String(qa.id) : undefined,
      chapterId: String(qa.chapter_id || "").replace(/^lesson_/, ""),
      dateKey,
      totalQuestions: tot,
      answeredCount: answered,
      correctCount: corr,
      wrongCount: wrong,
      practiceMode: normalizePracticeMode(qa.practice_mode || (qa.is_timed ? "timed" : null)),
      isCompleteQuiz: answered > 0,
    });
  }

  // 2. Full Mocks ONLY (excluding qm_*, quick_mock, pyq_*, lesson_*)
  const seenMockIds = new Set();
  const mockEvents = [];
  for (const mr of Array.isArray(mockResults) ? mockResults : []) {
    if (!mr || isQuickMockId(mr.mock_id) || !isFullMockResult(mr)) continue;
    if (mr.id && seenMockIds.has(String(mr.id))) continue;
    if (mr.id) seenMockIds.add(String(mr.id));
    const dateKey = toIstDateKey(mr.created_at || mr.completed_at);
    if (!dateKey) continue;
    const corr = Number(mr.correct || 0);
    const wrong = Number(mr.wrong || 0);
    const totalQ = Number(mr.total_questions || corr + wrong + (Number(mr.skipped) || 0));
    const answered = corr + wrong;
    mockEvents.push({
      id: mr.id ? String(mr.id) : undefined,
      mockId: mr.mock_id,
      dateKey,
      totalQuestions: totalQ,
      answeredCount: answered,
      correctCount: corr,
      wrongCount: wrong,
      isCompleteMock: answered > 0,
    });
  }

  // 3. Review & recovery verification events
  const reviewEvents = [];
  for (const rev of Array.isArray(revisions) ? revisions : []) {
    if (!rev || rev.status !== "completed") continue;
    const dateKey = toIstDateKey(rev.completed_at || rev.updated_at || rev.created_at);
    if (!dateKey) continue;
    reviewEvents.push({
      id: rev.id ? String(rev.id) : undefined,
      chapterId: rev.chapter_id ? String(rev.chapter_id).replace(/^lesson_/, "") : null,
      dateKey,
      kind: "revision",
    });
  }
  const seenRecEventKeys = new Set();
  for (const ev of Array.isArray(recoveryEvents) ? recoveryEvents : []) {
    if (!ev) continue;
    const allowed = new Set([
      "REVISION_COMPLETED",
      "GUIDED_RETRY_PASSED",
      "INDEPENDENT_REASSESSMENT_PASSED",
      "RETENTION_CHECK_PASSED",
    ]);
    if (!allowed.has(ev.event_type) || ev.is_correct === false) continue;
    const dateKey = toIstDateKey(ev.created_at);
    if (!dateKey) continue;
    const k = ev.id ? String(ev.id) : `${ev.event_type}::${ev.chapter_id}::${ev.topic_id}::${dateKey}`;
    if (seenRecEventKeys.has(k)) continue;
    seenRecEventKeys.add(k);
    reviewEvents.push({
      id: k,
      chapterId: ev.chapter_id ? String(ev.chapter_id).replace(/^lesson_/, "") : null,
      topicId: ev.topic_id || null,
      dateKey,
      kind: ev.event_type === "INDEPENDENT_REASSESSMENT_PASSED" || ev.event_type === "RETENTION_CHECK_PASSED"
        ? "independent_recovery"
        : "revision",
    });
  }

  // 4. Lessons (completed vs partial modules)
  const completedLessons = new Map();
  const partialLessons = [];
  for (const r of Array.isArray(mockResults) ? mockResults : []) {
    if (!r || classifyMockResultRow(r) !== ASSESSMENT_TYPES.SMART_LESSON) continue;
    const chId = String(r.mock_id || "").replace(/^lesson_/, "");
    const dateKey = toIstDateKey(r.created_at || r.completed_at);
    if (chId && dateKey && !completedLessons.has(chId)) {
      completedLessons.set(chId, { chapterId: chId, dateKey });
    }
  }
  for (const s of Array.isArray(lessonSessions) ? lessonSessions : []) {
    if (!s || !s.chapter_id) continue;
    if (isModuleMetaSession(s)) {
      partialLessons.push({ chapterId: String(s.chapter_id).replace(/^lesson_/, ""), dateKey: toIstDateKey(s.updated_at || s.created_at) });
      continue;
    }
    const chId = String(s.chapter_id).replace(/^lesson_/, "");
    const dateKey = toIstDateKey(s.completed_at || s.updated_at || s.created_at);
    if (s.status === "completed" && chId && dateKey && !completedLessons.has(chId)) {
      completedLessons.set(chId, { chapterId: chId, dateKey });
    }
  }

  return {
    pyqSessions: pyqData.sessionEvents,
    quizEvents,
    mockEvents,
    reviewEvents,
    lessonEvents: Array.from(completedLessons.values()),
    partialLessons,
  };
}

/**
 * Evaluates a single weekly study goal against week-scoped evidence.
 */
function evaluateWeeklyGoal(goal, evidence, { weekStartKey, weekEndKey } = {}) {
  const id = String(goal?.id || "");
  const task = String(goal?.task || "");
  const lowerTask = task.toLowerCase();
  const inWeek = (d) => Boolean(d && (!weekStartKey || d >= weekStartKey) && (!weekEndKey || d <= weekEndKey));

  const ev = evidence || {};

  // PYQ / Past Paper goals
  if (id === "paper" || /past iat|pyq/i.test(lowerTask)) {
    const wantsUntimed = /\buntimed\b/i.test(lowerTask);
    const wantsTimed = !wantsUntimed && /\btimed\b/i.test(lowerTask);
    const targetQuestions = /\bquestion/i.test(lowerTask) ? extractTargetCountFromTask(task, 15) : null;

    const weekSessions = (Array.isArray(ev.pyqSessions) ? ev.pyqSessions : []).filter((s) => inWeek(s.dateKey));
    const modeMatching = weekSessions.filter((s) => {
      if (wantsUntimed) return s.practiceMode !== "timed";
      if (wantsTimed) return s.practiceMode === "timed";
      return true;
    });

    if (targetQuestions !== null) {
      const answeredCount = modeMatching.reduce((sum, s) => sum + Math.max(0, Number(s.answeredCount) || 0), 0);
      const cappedProgress = Math.min(targetQuestions, answeredCount);
      const hasAnyAttemptInMode = modeMatching.length > 0;
      const verified = answeredCount >= targetQuestions;
      const state = verified
        ? "verified"
        : answeredCount > 0
          ? "partial"
          : hasAnyAttemptInMode
            ? "submitted"
            : "not_started";
      return {
        id,
        goalType: "pyq_questions",
        state,
        verified,
        progressCount: answeredCount,
        displayCount: cappedProgress,
        targetCount: targetQuestions,
        progressLabel: verified
          ? `${targetQuestions}/${targetQuestions} questions completed · Verified`
          : `${answeredCount}/${targetQuestions} questions completed`,
      };
    }

    const validPapers = modeMatching.filter((s) => Number(s.answeredCount || 0) > 0);
    const verified = validPapers.length >= 1;
    const state = verified ? "verified" : modeMatching.length > 0 ? "submitted" : "not_started";
    return {
      id,
      goalType: "pyq_paper",
      state,
      verified,
      progressCount: validPapers.length,
      displayCount: Math.min(1, validPapers.length),
      targetCount: 1,
      progressLabel: verified
        ? "1/1 paper completed · Verified"
        : modeMatching.length > 0
          ? "Submitted with 0 answered questions"
          : "0/1 paper completed",
    };
  }

  // Chapter quiz / Practise N questions goals
  if (id === "quiz" || /quiz|practise\s+\d+\s+question|practice\s+\d+\s+question/i.test(lowerTask)) {
    const wantsTimed = /\btimed\b/i.test(lowerTask);
    const weekQuizzes = (Array.isArray(ev.quizEvents) ? ev.quizEvents : []).filter((q) => {
      if (!inWeek(q.dateKey)) return false;
      if (wantsTimed && q.practiceMode === "untimed") return false;
      return true;
    });

    if (/question/i.test(lowerTask) && !/quiz/i.test(lowerTask)) {
      const targetQuestions = extractTargetCountFromTask(task, 16);
      const answeredCount = weekQuizzes.reduce((sum, q) => sum + Math.max(0, Number(q.answeredCount) || 0), 0);
      const verified = answeredCount >= targetQuestions;
      return {
        id,
        goalType: "practice_questions",
        state: verified ? "verified" : answeredCount > 0 ? "partial" : "not_started",
        verified,
        progressCount: answeredCount,
        displayCount: Math.min(targetQuestions, answeredCount),
        targetCount: targetQuestions,
        progressLabel: verified
          ? `${targetQuestions}/${targetQuestions} questions completed · Verified`
          : `${answeredCount}/${targetQuestions} questions completed`,
      };
    }

    const targetQuizzes = extractTargetCountFromTask(task, 1);
    const completedQuizzes = weekQuizzes.filter((q) => q.isCompleteQuiz !== false && Number(q.answeredCount ?? q.totalQuestions ?? 1) > 0);
    const verified = completedQuizzes.length >= targetQuizzes;
    const state = verified
      ? "verified"
      : completedQuizzes.length > 0
        ? "partial"
        : weekQuizzes.length > 0
          ? "submitted"
          : "not_started";
    return {
      id,
      goalType: "chapter_quiz",
      state,
      verified,
      progressCount: completedQuizzes.length,
      displayCount: Math.min(targetQuizzes, completedQuizzes.length),
      targetCount: targetQuizzes,
      progressLabel: verified
        ? `${targetQuizzes}/${targetQuizzes} ${targetQuizzes === 1 ? "quiz" : "quizzes"} completed · Verified`
        : `${completedQuizzes.length}/${targetQuizzes} ${targetQuizzes === 1 ? "quiz" : "quizzes"} completed`,
    };
  }

  // Full mock goals
  if (id === "mock" || /full mock/i.test(lowerTask)) {
    const weekMocks = (Array.isArray(ev.mockEvents) ? ev.mockEvents : []).filter((m) => inWeek(m.dateKey));
    const validMocks = weekMocks.filter((m) => m.isCompleteMock !== false && Number(m.answeredCount ?? 1) > 0);
    const verified = validMocks.length >= 1;
    const state = verified ? "verified" : weekMocks.length > 0 ? "submitted" : "not_started";
    return {
      id,
      goalType: "full_mock",
      state,
      verified,
      progressCount: validMocks.length,
      displayCount: Math.min(1, validMocks.length),
      targetCount: 1,
      progressLabel: verified
        ? "1/1 full mock submitted · Verified"
        : weekMocks.length > 0
          ? "Submitted with 0 answered questions"
          : "0/1 full mock completed",
    };
  }

  // Recovery / Revision review goals
  if (id === "review" || /review missed|retry missed|revision queue|demonstrate recovery/i.test(lowerTask)) {
    const needsIndep = /demonstrate recovery/i.test(lowerTask);
    const weekReviews = (Array.isArray(ev.reviewEvents) ? ev.reviewEvents : []).filter((r) => {
      if (!inWeek(r.dateKey)) return false;
      if (needsIndep) return r.kind === "independent_recovery";
      return true;
    });
    const verified = weekReviews.length >= 1;
    return {
      id,
      goalType: needsIndep ? "demonstrate_recovery" : "review_missed",
      state: verified ? "verified" : "not_started",
      verified,
      progressCount: weekReviews.length,
      displayCount: Math.min(1, weekReviews.length),
      targetCount: 1,
      progressLabel: verified ? "Verified" : "0/1 verified review completed",
    };
  }

  // Lesson completion goals
  if (id === "lesson" || /complete a lesson|learning module/i.test(lowerTask)) {
    const targetLessons = extractTargetCountFromTask(task, 1);
    const done = (Array.isArray(ev.lessonEvents) ? ev.lessonEvents : []).filter((l) => inWeek(l.dateKey));
    const started = (Array.isArray(ev.partialLessons) ? ev.partialLessons : []).filter((l) => inWeek(l.dateKey));
    const verified = done.length >= targetLessons;
    const state = verified ? "verified" : done.length > 0 ? "partial" : started.length > 0 ? "started" : "not_started";
    return {
      id,
      goalType: "lesson",
      state,
      verified,
      progressCount: done.length,
      displayCount: Math.min(targetLessons, done.length),
      targetCount: targetLessons,
      progressLabel: verified
        ? `${targetLessons}/${targetLessons} lesson completed · Verified`
        : started.length > 0 && done.length === 0
          ? "Lesson started — complete required modules"
          : `${done.length}/${targetLessons} lesson completed`,
    };
  }

  return {
    id,
    goalType: "custom",
    state: "not_started",
    verified: false,
    progressCount: 0,
    displayCount: 0,
    targetCount: 1,
    progressLabel: "",
  };
}

module.exports = {
  normalizePracticeMode,
  isQuickMockId,
  buildCanonicalPyqSummary,
  buildWeeklyGoalEvidence,
  evaluateWeeklyGoal,
};
