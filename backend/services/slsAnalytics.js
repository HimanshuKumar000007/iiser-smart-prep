/**
 * SLS Analytics Engine — Core performance computation service
 */

const RECENT_ATTEMPTS_LIMIT = 20;
const { formatTopicLabel } = require("./topicLabels");
const { computeCumulativeChapterAccuracy } = require("./assessmentMetrics");
const {
  ASSESSMENT_TYPES,
  isChapterQuizAttempt,
  resolveQuestionResponseState,
  RESPONSE_STATES,
  normalizeChapterId,
  normalizeTopicId,
} = require("./assessmentClassifier");

// --- Defensive Data Normalization Helpers ---
function finiteNum(val, def = 0) {
  const num = Number(val);
  return Number.isFinite(num) ? num : def;
}

function nonNegativeInt(val, def = 0) {
  const num = parseInt(val, 10);
  return Number.isInteger(num) && num >= 0 ? num : def;
}

function positiveInt(val, def = 90) {
  const num = parseInt(val, 10);
  return Number.isInteger(num) && num > 0 ? num : def;
}

function safeFloat(val, def = 0.0) {
  const num = Number(val);
  return Number.isFinite(num) ? parseFloat(num.toFixed(2)) : def;
}

/**
 * Returns the canonical empty analytics response structure
 */
function createEmptyAnalytics() {
  return {
    success: true,
    hasData: false,
    analytics: {
      overall: {
        totalAttempts: 0,
        uniqueChaptersAttempted: 0,
        totalQuestionsAttempted: 0,
        totalCorrect: 0,
        totalWrong: 0,
        totalUnanswered: 0,
        overallAccuracy: 0.0,
        totalActiveTimeSeconds: 0,
        averageTimePerQuestion: 0.0
      },
      subjects: [],
      chapters: [],
      topics: [],
      difficulties: [],
      speed: {
        overallAverageActualTimeSeconds: 0.0,
        overallAverageEstimatedTimeSeconds: 0.0,
        overallSpeedRatio: 0.0,
        fasterThanExpectedCount: 0,
        nearExpectedCount: 0,
        slowerThanExpectedCount: 0
      },
      recentAttempts: [],
      coverage: {
        totalAttemptRecords: 0,
        totalQuestionRecords: 0,
        uniqueChaptersAttempted: 0,
        uniqueTopicsAttempted: 0,
        firstActivityAt: null,
        lastActivityAt: null
      }
    }
  };
}

/**
 * Performs chronological sorting on attempts.
 * Uses completed_at ?? created_at as effective timestamp, with UUID id as tie-breaker.
 */
function sortAttemptsChronologically(attempts) {
  return [...attempts].sort((a, b) => {
    const timeA = new Date(a.completed_at || a.created_at || 0).getTime();
    const timeB = new Date(b.completed_at || b.created_at || 0).getTime();
    const diff = timeA - timeB;
    if (diff !== 0) return diff;
    // Tie-breaker: ID alphabetical sorting
    const idA = String(a.id || "");
    const idB = String(b.id || "");
    return idA.localeCompare(idB);
  });
}

const DEFAULT_STUDY_TIMEZONE = "Asia/Kolkata";

function resolveStudyTimezone(tz) {
  if (typeof tz !== "string" || !tz.trim()) return DEFAULT_STUDY_TIMEZONE;
  try {
    new Intl.DateTimeFormat("en-CA", { timeZone: tz.trim() }).format(new Date(0));
    return tz.trim();
  } catch {
    return DEFAULT_STUDY_TIMEZONE;
  }
}

function makeDayFormatter(tz) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: resolveStudyTimezone(tz),
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
}

function formatStudyDayKey(ts, formatter) {
  if (!ts) return null;
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return null;
  const parts = formatter.formatToParts(d);
  const y = parts.find(p => p.type === "year")?.value;
  const m = parts.find(p => p.type === "month")?.value;
  const day = parts.find(p => p.type === "day")?.value;
  return y && m && day ? `${y}-${m}-${day}` : null;
}

function filterValidDistinctAttempts(rawParentAttempts) {
  const seenIds = new Set();
  const seenSubmissions = new Set();
  return rawParentAttempts.filter(a => {
    if (!a || typeof a !== "object") return false;
    if (a.practice_only === true) return false;
    if (!isChapterQuizAttempt(a)) return false;
    if (typeof a.status === "string" && a.status.trim() && a.status.trim().toLowerCase() !== "completed") return false;
    const tot = Number(a.total_questions);
    const corr = Number(a.correct_answers);
    if (Number.isFinite(tot) && tot <= 0) return false;
    if (Number.isFinite(corr) && (corr < 0 || (Number.isFinite(tot) && corr > tot))) return false;
    if (a.id !== undefined && a.id !== null && String(a.id).trim() !== "") {
      const idKey = String(a.id).trim();
      if (seenIds.has(idKey)) return false;
      seenIds.add(idKey);
    }
    if (a.submission_id !== undefined && a.submission_id !== null && String(a.submission_id).trim() !== "") {
      const subKey = String(a.submission_id).trim();
      if (seenSubmissions.has(subKey)) return false;
      seenSubmissions.add(subKey);
    }
    return true;
  });
}

/**
 * Core aggregation logic.
 * Expects raw inputs for parentAttempts and questionAttempts.
 */
function aggregateMetrics(rawParentAttempts, rawQuestionAttempts, options = {}) {
  const rawParents = Array.isArray(rawParentAttempts) ? rawParentAttempts : [];
  const parentAttempts = filterValidDistinctAttempts(rawParents);
  const questionAttempts = Array.isArray(rawQuestionAttempts) ? rawQuestionAttempts : [];
  const studyTimezone = resolveStudyTimezone(options?.studyTimezone);
  const studyDayFormatter = makeDayFormatter(studyTimezone);

  if (parentAttempts.length === 0 && questionAttempts.length === 0) {
    return createEmptyAnalytics();
  }

  // Sort parent attempts chronologically
  const sortedParentAttempts = sortAttemptsChronologically(parentAttempts);

  // 1. Overall Performance (Source of truth: parentAttempts)
  let totalAttempts = sortedParentAttempts.length;
  let totalQuestionsAttempted = 0;
  let totalCorrect = 0;
  let totalWrong = 0;
  let totalUnanswered = 0;
  let totalActiveTimeSeconds = 0;
  const uniqueChapters = new Set();

  sortedParentAttempts.forEach(a => {
    totalQuestionsAttempted += nonNegativeInt(a.total_questions);
    totalCorrect += nonNegativeInt(a.correct_answers);
    totalWrong += nonNegativeInt(a.wrong_answers);
    totalUnanswered += nonNegativeInt(a.unanswered_answers);
    totalActiveTimeSeconds += nonNegativeInt(a.total_time_seconds);
    if (a.chapter_id) {
      uniqueChapters.add(a.chapter_id);
    }
  });

  const overallAccuracy = totalQuestionsAttempted > 0 
    ? safeFloat((totalCorrect / totalQuestionsAttempted) * 100) 
    : 0.0;

  const averageTimePerQuestion = totalQuestionsAttempted > 0 
    ? safeFloat(totalActiveTimeSeconds / totalQuestionsAttempted) 
    : 0.0;

  const overall = {
    totalAttempts,
    uniqueChaptersAttempted: uniqueChapters.size,
    totalQuestionsAttempted,
    totalCorrect,
    totalWrong,
    totalUnanswered,
    overallAccuracy,
    totalActiveTimeSeconds,
    averageTimePerQuestion
  };

  // 2. Subject Performance (Source of truth: parentAttempts)
  const subjectMap = new Map();
  sortedParentAttempts.forEach(a => {
    const sub = a.subject || "Unknown";
    if (!subjectMap.has(sub)) {
      subjectMap.set(sub, {
        subject: sub,
        attempts: 0,
        chapterSet: new Set(),
        totalQuestions: 0,
        correct: 0,
        wrong: 0,
        unanswered: 0,
        totalTimeSeconds: 0
      });
    }
    const s = subjectMap.get(sub);
    s.attempts++;
    if (a.chapter_id) s.chapterSet.add(a.chapter_id);
    s.totalQuestions += nonNegativeInt(a.total_questions);
    s.correct += nonNegativeInt(a.correct_answers);
    s.wrong += nonNegativeInt(a.wrong_answers);
    s.unanswered += nonNegativeInt(a.unanswered_answers);
    s.totalTimeSeconds += nonNegativeInt(a.total_time_seconds);
  });

  const subjects = Array.from(subjectMap.values()).map(s => {
    const accuracy = s.totalQuestions > 0 ? safeFloat((s.correct / s.totalQuestions) * 100) : 0.0;
    const averageTimeSeconds = s.totalQuestions > 0 ? safeFloat(s.totalTimeSeconds / s.totalQuestions) : 0.0;
    return {
      subject: s.subject,
      attempts: s.attempts,
      chaptersAttempted: s.chapterSet.size,
      totalQuestions: s.totalQuestions,
      correct: s.correct,
      wrong: s.wrong,
      unanswered: s.unanswered,
      accuracy,
      totalTimeSeconds: s.totalTimeSeconds,
      averageTimeSeconds
    };
  });

  // 3. Chapter Performance (Source of truth: parentAttempts)
  const chapterMap = new Map();
  sortedParentAttempts.forEach(a => {
    const ch = a.chapter_id;
    if (!ch) return;
    if (!chapterMap.has(ch)) {
      chapterMap.set(ch, []);
    }
    chapterMap.get(ch).push(a);
  });

  const chapters = Array.from(chapterMap.entries()).map(([chapterId, chAttempts]) => {
    const first = chAttempts[0];
    const latest = chAttempts[chAttempts.length - 1];

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    let totalQuestions = 0;
    let totalTime = 0;
    let bestAccuracy = 0.0;

    chAttempts.forEach(a => {
      correct += nonNegativeInt(a.correct_answers);
      wrong += nonNegativeInt(a.wrong_answers);
      unanswered += nonNegativeInt(a.unanswered_answers);
      totalQuestions += nonNegativeInt(a.total_questions);
      totalTime += nonNegativeInt(a.total_time_seconds);
      
      const acc = nonNegativeInt(a.total_questions) > 0 
        ? (nonNegativeInt(a.correct_answers) / nonNegativeInt(a.total_questions)) * 100 
        : 0.0;
      if (acc > bestAccuracy) {
        bestAccuracy = acc;
      }
    });

    const accuracy = totalQuestions > 0 ? safeFloat((correct / totalQuestions) * 100) : 0.0;
    const averageTimeSeconds = totalQuestions > 0 ? safeFloat(totalTime / totalQuestions) : 0.0;

    const firstAcc = nonNegativeInt(first.total_questions) > 0 
      ? safeFloat((nonNegativeInt(first.correct_answers) / nonNegativeInt(first.total_questions)) * 100) 
      : 0.0;
    const latestAcc = nonNegativeInt(latest.total_questions) > 0 
      ? safeFloat((nonNegativeInt(latest.correct_answers) / nonNegativeInt(latest.total_questions)) * 100) 
      : 0.0;

    const improvementPercentagePoints = safeFloat(latestAcc - firstAcc);

    return {
      chapterId,
      subject: latest.subject || "Unknown",
      attempts: chAttempts.length,
      totalQuestions,
      correct,
      wrong,
      unanswered,
      accuracy,
      averageTimeSeconds,
      firstAttemptAccuracy: firstAcc,
      latestAttemptAccuracy: latestAcc,
      bestAttemptAccuracy: safeFloat(bestAccuracy),
      improvementPercentagePoints,
      lastAttemptedAt: latest.completed_at || latest.created_at || null
    };
  });

  // 4. Topic Performance (Source of truth: questionAttempts)
  const topicMap = new Map();
  const uniqueTopicsSet = new Set();

  questionAttempts.forEach(q => {
    const ch = normalizeChapterId(q.chapter_id, q.mock_id);
    const top = normalizeTopicId(q.topic_id, q.chapter_id, q.mock_id);
    if (!ch || !top) return;

    const compositeKey = `${ch}::${top}`;
    uniqueTopicsSet.add(compositeKey);

    if (!topicMap.has(compositeKey)) {
      topicMap.set(compositeKey, {
        chapterId: ch,
        topicId: top,
        attempts: 0,
        answered: 0,
        correct: 0,
        wrong: 0,
        unanswered: 0,
        actualTimeSum: 0,
        estimatedTimeSum: 0,
        validTimingCount: 0,
        answeredTimeSum: 0,
        answeredEstTimeSum: 0,
        answeredValidTimingCount: 0,
        sourceTypes: new Set(),
      });
    }

    const t = topicMap.get(compositeKey);
    t.attempts++;
    t.sourceTypes.add(q.source_type || ASSESSMENT_TYPES.CHAPTER_QUIZ);

    const rState = resolveQuestionResponseState(q);
    if (rState === RESPONSE_STATES.CORRECT) {
      t.correct++;
      t.answered++;
    } else if (rState === RESPONSE_STATES.SKIPPED) {
      t.unanswered++;
    } else {
      t.wrong++;
      t.answered++;
    }

    const actualTime = parseInt(q.time_taken_seconds, 10);
    const estimatedTime = parseInt(q.estimated_time_seconds, 10);

    const isActualValid = Number.isInteger(actualTime) && actualTime >= 0;
    const isEstValid = Number.isInteger(estimatedTime) && estimatedTime > 0;

    if (isActualValid) {
      t.actualTimeSum += actualTime;
      if (rState !== RESPONSE_STATES.SKIPPED) t.answeredTimeSum += actualTime;
    }
    if (isEstValid) {
      t.estimatedTimeSum += estimatedTime;
      if (rState !== RESPONSE_STATES.SKIPPED) t.answeredEstTimeSum += estimatedTime;
    }
    if (isActualValid && isEstValid) {
      t.validTimingCount++;
      if (rState !== RESPONSE_STATES.SKIPPED) t.answeredValidTimingCount++;
    }
  });

  const topics = Array.from(topicMap.values()).map(t => {
    const answered = t.correct + t.wrong;
    const isSkippedOnly = answered === 0 && t.unanswered > 0;
    const accuracy = answered > 0 ? safeFloat((t.correct / answered) * 100) : null;
    const denom = answered > 0 ? answered : t.attempts;
    const averageTimeSeconds = denom > 0 ? safeFloat((answered > 0 ? t.answeredTimeSum : t.actualTimeSum) / denom) : 0.0;
    const averageEstimatedTimeSeconds = denom > 0 ? safeFloat((answered > 0 ? t.answeredEstTimeSum : t.estimatedTimeSum) / denom) : 0.0;

    let speedRatio = 0.0;
    const estSumForRatio = answered > 0 ? t.answeredEstTimeSum : t.estimatedTimeSum;
    const actSumForRatio = answered > 0 ? t.answeredTimeSum : t.actualTimeSum;
    if ((answered > 0 ? t.answeredValidTimingCount : t.validTimingCount) > 0 && estSumForRatio > 0) {
      speedRatio = safeFloat(actSumForRatio / estSumForRatio);
    }

    return {
      chapterId: t.chapterId,
      topicId: t.topicId,
      attempts: t.attempts,
      answered,
      correct: t.correct,
      wrong: t.wrong,
      unanswered: t.unanswered,
      isSkippedOnly,
      hasIncorrectEvidence: t.wrong > 0,
      sourceTypes: Array.from(t.sourceTypes),
      accuracy,
      totalTimeSeconds: t.actualTimeSum,
      averageTimeSeconds,
      averageEstimatedTimeSeconds,
      speedRatio
    };
  });

  // 5. Difficulty Performance (Source of truth: questionAttempts — skipped questions excluded from accuracy!)
  const diffMap = new Map();
  ["easy", "medium", "hard"].forEach(d => {
    diffMap.set(d, {
      difficulty: d,
      attempts: 0,
      answered: 0,
      correct: 0,
      wrong: 0,
      unanswered: 0,
      actualTimeSum: 0,
      estimatedTimeSum: 0,
      validTimingCount: 0
    });
  });

  questionAttempts.forEach(q => {
    const diff = String(q.difficulty || "").toLowerCase();
    if (!diffMap.has(diff)) return;

    const d = diffMap.get(diff);
    d.attempts++;

    const rState = resolveQuestionResponseState(q);
    if (rState === RESPONSE_STATES.CORRECT) {
      d.correct++;
      d.answered++;
    } else if (rState === RESPONSE_STATES.SKIPPED) {
      d.unanswered++;
    } else {
      d.wrong++;
      d.answered++;
    }

    const actualTime = parseInt(q.time_taken_seconds, 10);
    const estimatedTime = parseInt(q.estimated_time_seconds, 10);

    const isActualValid = Number.isInteger(actualTime) && actualTime >= 0;
    const isEstValid = Number.isInteger(estimatedTime) && estimatedTime > 0;

    if (isActualValid) d.actualTimeSum += actualTime;
    if (isEstValid) d.estimatedTimeSum += estimatedTime;
    if (isActualValid && isEstValid) d.validTimingCount++;
  });

  const difficulties = Array.from(diffMap.values()).map(d => {
    const answered = d.correct + d.wrong;
    const accuracy = answered > 0 ? safeFloat((d.correct / answered) * 100) : 0.0;
    const averageTimeSeconds = d.attempts > 0 ? safeFloat(d.actualTimeSum / d.attempts) : 0.0;
    const averageEstimatedTimeSeconds = d.attempts > 0 ? safeFloat(d.estimatedTimeSum / d.attempts) : 0.0;

    let speedRatio = 0.0;
    if (d.validTimingCount > 0 && d.estimatedTimeSum > 0) {
      speedRatio = safeFloat(d.actualTimeSum / d.estimatedTimeSum);
    }

    return {
      difficulty: d.difficulty,
      attempts: d.attempts,
      answered,
      correct: d.correct,
      wrong: d.wrong,
      unanswered: d.unanswered,
      accuracy,
      averageTimeSeconds,
      averageEstimatedTimeSeconds,
      speedRatio
    };
  });

  // 6. Speed Analytics (Source of truth: questionAttempts)
  let totalValidActualTime = 0;
  let totalValidEstimatedTime = 0;
  let validActualCount = 0;
  let validEstCount = 0;
  let bothValidActualSum = 0;
  let bothValidEstSum = 0;

  let fasterThanExpectedCount = 0;
  let nearExpectedCount = 0;
  let slowerThanExpectedCount = 0;

  questionAttempts.forEach(q => {
    const act = parseInt(q.time_taken_seconds, 10);
    const est = parseInt(q.estimated_time_seconds, 10);
    const isActValid = Number.isInteger(act) && act >= 0;
    const isEstValid = Number.isInteger(est) && est > 0;

    if (isActValid) {
      totalValidActualTime += act;
      validActualCount++;
    }
    if (isEstValid) {
      totalValidEstimatedTime += est;
      validEstCount++;
    }

    if (isActValid && isEstValid) {
      bothValidActualSum += act;
      bothValidEstSum += est;

      // Speed classification over individual question
      const ratio = act / est;
      if (ratio < 0.8) {
        fasterThanExpectedCount++;
      } else if (ratio >= 0.8 && ratio <= 1.2) {
        nearExpectedCount++;
      } else {
        slowerThanExpectedCount++;
      }
    }
  });

  const overallAverageActualTimeSeconds = validActualCount > 0 
    ? safeFloat(totalValidActualTime / validActualCount) 
    : 0.0;
  
  const overallAverageEstimatedTimeSeconds = validEstCount > 0 
    ? safeFloat(totalValidEstimatedTime / validEstCount) 
    : 0.0;

  const overallSpeedRatio = bothValidEstSum > 0 
    ? safeFloat(bothValidActualSum / bothValidEstSum) 
    : 0.0;

  const speed = {
    overallAverageActualTimeSeconds,
    overallAverageEstimatedTimeSeconds,
    overallSpeedRatio,
    fasterThanExpectedCount,
    nearExpectedCount,
    slowerThanExpectedCount
  };

  // 7. Recent Attempt History (Source of truth: parentAttempts)
  const newestFirstAttempts = [...sortedParentAttempts].sort((a, b) => {
    const timeA = new Date(a.completed_at || a.created_at || 0).getTime();
    const timeB = new Date(b.completed_at || b.created_at || 0).getTime();
    const diff = timeB - timeA;
    if (diff !== 0) return diff;
    const idA = String(a.id || "");
    const idB = String(b.id || "");
    return idB.localeCompare(idA);
  });

  const recentAttempts = newestFirstAttempts.slice(0, RECENT_ATTEMPTS_LIMIT).map(a => ({
    attemptId: a.id,
    chapterId: a.chapter_id,
    subject: a.subject || "Unknown",
    totalQuestions: nonNegativeInt(a.total_questions),
    correct: nonNegativeInt(a.correct_answers),
    wrong: nonNegativeInt(a.wrong_answers),
    unanswered: nonNegativeInt(a.unanswered_answers),
    accuracy: safeFloat(a.accuracy),
    totalTimeSeconds: nonNegativeInt(a.total_time_seconds),
    averageTimeSeconds: safeFloat(a.average_time_seconds),
    completedAt: a.completed_at || a.created_at || null
  }));

  // 8. Latest-attempt topic resolution + distinct-question coverage enrichment (Phase 4.3 + Phase 8 skip-aware across assessments)
  const latestAttemptByChapter = new Map();
  sortedParentAttempts.forEach(a => {
    if (!a || !a.chapter_id) return;
    latestAttemptByChapter.set(a.chapter_id, a);
  });

  const parentTimeById = new Map();
  sortedParentAttempts.forEach(a => {
    if (a && a.id) parentTimeById.set(String(a.id), Date.parse(a.completed_at || a.created_at || "") || 0);
  });

  // Track batches per topic (answered questions take precedence for resolving correctness; skipped stays non-evaluative)
  const topicBatchesMap = new Map();
  questionAttempts.forEach(q => {
    if (!q) return;
    const ch = normalizeChapterId(q.chapter_id, q.mock_id);
    const top = normalizeTopicId(q.topic_id, q.chapter_id, q.mock_id);
    if (!ch || !top) return;
    const key = `${ch}::${top}`;
    const attemptId = String(q.quiz_attempt_id || q.mock_result_id || "adhoc");
    const ts = Date.parse(q.answered_at || q.created_at || "") || parentTimeById.get(attemptId) || 0;
    if (!topicBatchesMap.has(key)) topicBatchesMap.set(key, new Map());
    const batchById = topicBatchesMap.get(key);
    if (!batchById.has(attemptId)) {
      batchById.set(attemptId, { attemptId, ts, total: 0, answered: 0, correct: 0, wrong: 0, unanswered: 0 });
    }
    const batch = batchById.get(attemptId);
    if (ts > batch.ts) batch.ts = ts;
    batch.total += 1;
    const rState = resolveQuestionResponseState(q);
    if (rState === RESPONSE_STATES.SKIPPED) {
      batch.unanswered += 1;
    } else if (rState === RESPONSE_STATES.CORRECT) {
      batch.correct += 1;
      batch.answered += 1;
    } else {
      batch.wrong += 1;
      batch.answered += 1;
    }
  });

  const latestTopicStatsMap = new Map();
  const topicSortedBatchesMap = new Map();
  for (const [key, batchById] of topicBatchesMap.entries()) {
    const sortedBatches = Array.from(batchById.values()).sort((a, b) => a.ts - b.ts || a.attemptId.localeCompare(b.attemptId));
    const answeredBatches = sortedBatches.filter(b => b.answered > 0);
    const chosen = answeredBatches.length > 0 ? answeredBatches[answeredBatches.length - 1] : sortedBatches[sortedBatches.length - 1];
    latestTopicStatsMap.set(key, chosen);
    topicSortedBatchesMap.set(key, sortedBatches);
  }

  const toIstDayKey = (ts) => formatStudyDayKey(ts, studyDayFormatter);

  const distinctAnsweredKeys = new Set();
  const distinctSeenKeys = new Set();
  const distinctByChapter = new Map();
  const distinctByTopic = new Map();
  const distinctByTopicAnswered = new Map();
  const failedQuestionsByTopic = new Map();
  questionAttempts.forEach(q => {
    if (!q || !q.question_id) return;
    const chKey = normalizeChapterId(q.chapter_id, q.mock_id) || "unknown";
    const normTop = normalizeTopicId(q.topic_id, q.chapter_id, q.mock_id);
    const key = `${chKey}::${q.question_id}`;
    const rState = resolveQuestionResponseState(q);
    distinctSeenKeys.add(key);
    if (normTop) {
      const topKey = `${chKey}::${normTop}`;
      if (!distinctByTopic.has(topKey)) distinctByTopic.set(topKey, new Set());
      distinctByTopic.get(topKey).add(q.question_id);
      if (rState !== RESPONSE_STATES.SKIPPED) {
        if (!distinctByTopicAnswered.has(topKey)) distinctByTopicAnswered.set(topKey, new Set());
        distinctByTopicAnswered.get(topKey).add(q.question_id);
      }
      if (rState === RESPONSE_STATES.INCORRECT) {
        if (!failedQuestionsByTopic.has(topKey)) failedQuestionsByTopic.set(topKey, new Set());
        failedQuestionsByTopic.get(topKey).add(String(q.question_id));
      }
    }
    if (rState !== RESPONSE_STATES.SKIPPED) {
      distinctAnsweredKeys.add(key);
      if (!distinctByChapter.has(chKey)) distinctByChapter.set(chKey, new Set());
      distinctByChapter.get(chKey).add(q.question_id);
    }
  });

  const parentByChapterMap = new Map();
  sortedParentAttempts.forEach(a => {
    if (!a || !a.chapter_id) return;
    if (!parentByChapterMap.has(a.chapter_id)) parentByChapterMap.set(a.chapter_id, []);
    parentByChapterMap.get(a.chapter_id).push(a);
  });

  const enrichedChapters = chapters.map(ch => {
    const chAttempts = parentByChapterMap.get(ch.chapterId) || [];
    const cumSummary = computeCumulativeChapterAccuracy(chAttempts);
    const answered = ch.correct + ch.wrong;
    const answeredAccuracy = answered > 0 ? safeFloat((ch.correct / answered) * 100) : 0.0;
    const distinctQuestions = distinctByChapter.get(ch.chapterId)?.size || 0;
    const latestAtt = chAttempts.length > 0 ? chAttempts[chAttempts.length - 1] : null;
    const prevAtt = chAttempts.length > 1 ? chAttempts[chAttempts.length - 2] : null;
    const latestTot = latestAtt ? nonNegativeInt(latestAtt.total_questions) : 0;
    const latestCorr = latestAtt ? nonNegativeInt(latestAtt.correct_answers) : 0;
    const prevTot = prevAtt ? nonNegativeInt(prevAtt.total_questions) : 0;
    const prevCorr = prevAtt ? nonNegativeInt(prevAtt.correct_answers) : 0;
    const rawLatestAcc = latestTot > 0 ? (latestCorr / latestTot) * 100 : null;
    const rawPrevAcc = prevTot > 0 ? (prevCorr / prevTot) * 100 : null;
    const comparableWithPrevious = Boolean(latestAtt && prevAtt && latestTot > 0 && latestTot === prevTot);
    const assessmentDaySet = new Set();
    const qualifyingDaySet = new Set();
    const qualifyingTimestampsMs = [];
    const attemptsByDay = new Map();
    let qualifyingStrongAttemptCount = 0;
    let qualifyingMasteredAttemptCount = 0;
    chAttempts.forEach(att => {
      const ts = att.completed_at || att.created_at;
      const ms = ts ? Date.parse(ts) : NaN;
      const dk = toIstDayKey(ts);
      if (dk) {
        assessmentDaySet.add(dk);
        attemptsByDay.set(dk, (attemptsByDay.get(dk) || 0) + 1);
      }
      const t = nonNegativeInt(att.total_questions);
      const c = nonNegativeInt(att.correct_answers);
      if (t > 0 && c >= 0 && c <= t) {
        const rawAcc = (c / t) * 100;
        if (rawAcc >= 85) qualifyingStrongAttemptCount += 1;
        if (rawAcc >= 90) {
          qualifyingMasteredAttemptCount += 1;
          if (dk) qualifyingDaySet.add(dk);
          if (Number.isFinite(ms)) qualifyingTimestampsMs.push(ms);
        }
      }
    });
    const minQualMs = qualifyingTimestampsMs.length > 0 ? Math.min(...qualifyingTimestampsMs) : null;
    const maxQualMs = qualifyingTimestampsMs.length > 0 ? Math.max(...qualifyingTimestampsMs) : null;
    const qualifyingSpanHours = minQualMs !== null && maxQualMs !== null && qualifyingTimestampsMs.length >= 2
      ? parseFloat(((maxQualMs - minQualMs) / 3600000).toFixed(4))
      : 0;
    const latestDayKey = latestAtt ? toIstDayKey(latestAtt.completed_at || latestAtt.created_at) : null;
    const sameDayAttemptCount = latestDayKey ? (attemptsByDay.get(latestDayKey) || 0) : 0;
    const sameDayRecovery = Boolean(
      latestAtt &&
      latestDayKey &&
      rawLatestAcc !== null &&
      rawLatestAcc >= 90 &&
      chAttempts.slice(0, -1).some(a => {
        const aDay = toIstDayKey(a.completed_at || a.created_at);
        const t = nonNegativeInt(a.total_questions);
        const c = nonNegativeInt(a.correct_answers);
        return aDay === latestDayKey && t > 0 && (c / t) * 100 < 90;
      })
    );
    const isRetentionVerified = qualifyingMasteredAttemptCount >= 3 && qualifyingDaySet.size >= 2 && qualifyingSpanHours >= 24;
    const nextRetentionEligibleAt = minQualMs !== null && !isRetentionVerified && qualifyingSpanHours < 24
      ? new Date(minQualMs + 24 * 3600000).toISOString()
      : null;
    return {
      ...ch,
      cumulativeAccuracy: chAttempts.length > 0 ? cumSummary.exact : ch.accuracy,
      comparableAttempts: ch.attempts,
      answeredQuestions: answered,
      answeredAccuracy,
      distinctQuestionsAttempted: distinctQuestions,
      distinctAssessmentDays: assessmentDaySet.size,
      qualifyingStrongAttemptCount,
      qualifyingMasteredAttemptCount,
      qualifyingStudyDays: qualifyingDaySet.size,
      qualifyingSpanHours,
      firstQualifyingAt: minQualMs !== null ? new Date(minQualMs).toISOString() : null,
      latestQualifyingAt: maxQualMs !== null ? new Date(maxQualMs).toISOString() : null,
      sameDayAttemptCount,
      sameDayRecovery,
      isRetentionVerified,
      nextRetentionEligibleAt,
      studyTimezone,
      latestAttemptId: latestAtt?.id ? String(latestAtt.id) : null,
      latestAttemptCorrect: latestAtt ? latestCorr : null,
      latestAttemptTotal: latestAtt ? latestTot : null,
      latestAttemptWrong: latestAtt ? nonNegativeInt(latestAtt.wrong_answers) : null,
      latestAttemptUnanswered: latestAtt ? nonNegativeInt(latestAtt.unanswered_answers) : null,
      previousAttemptId: prevAtt?.id ? String(prevAtt.id) : null,
      previousAttemptCorrect: prevAtt ? prevCorr : null,
      previousAttemptTotal: prevAtt ? prevTot : null,
      previousAttemptAccuracy: rawPrevAcc !== null ? safeFloat(rawPrevAcc) : null,
      isComparablePrevious: comparableWithPrevious,
      comparableDeltaCorrect: comparableWithPrevious ? latestCorr - prevCorr : null,
      comparableDeltaAccuracyPts: comparableWithPrevious && rawLatestAcc !== null && rawPrevAcc !== null
        ? safeFloat(rawLatestAcc - rawPrevAcc)
        : null,
      attemptsHistory: chAttempts.map(att => {
        const t = nonNegativeInt(att.total_questions);
        const c = nonNegativeInt(att.correct_answers);
        return {
          attemptId: att.id ? String(att.id) : null,
          total: t,
          correct: c,
          wrong: nonNegativeInt(att.wrong_answers),
          unanswered: nonNegativeInt(att.unanswered_answers),
          accuracy: t > 0 ? safeFloat((c / t) * 100) : 0.0,
          completedAt: att.completed_at || att.created_at || null
        };
      })
    };
  });

  const enrichedTopics = topics.map(t => {
    const compositeKey = `${t.chapterId}::${t.topicId}`;
    const latestStats = latestTopicStatsMap.get(compositeKey);
    const latestParent = latestAttemptByChapter.get(t.chapterId) || null;
    const latestTotal = latestStats ? latestStats.total : null;
    const latestAnswered = latestStats ? (latestStats.answered ?? (latestStats.correct + latestStats.wrong)) : 0;
    const latestCorrect = latestStats ? latestStats.correct : null;
    const latestWrong = latestStats ? latestStats.wrong : null;
    const latestUnanswered = latestStats ? latestStats.unanswered : null;
    const latestAttemptAccuracy = latestAnswered > 0
      ? safeFloat((latestCorrect / latestAnswered) * 100)
      : null;
    const resolvedInLatestAttempt = Boolean(
      latestStats && latestAnswered > 0 && latestStats.wrong === 0
    );
    const latestOutcome = latestStats && latestStats.total > 0
      ? (latestAnswered === 0 ? "unanswered" : latestStats.wrong > 0 ? "incorrect" : "correct")
      : null;
    const distinctTopicCount = distinctByTopicAnswered.get(compositeKey)?.size || distinctByTopic.get(compositeKey)?.size || t.attempts;
    const failedQIds = Array.from(failedQuestionsByTopic.get(compositeKey) || []);
    const sortedBatches = topicSortedBatchesMap.get(compositeKey) || [];
    let lastMissTs = 0;
    for (const b of sortedBatches) {
      if (b.wrong > 0 && b.ts >= lastMissTs) lastMissTs = b.ts;
    }
    const correctDaysAfterMiss = new Set();
    for (const b of sortedBatches) {
      if (lastMissTs > 0 && b.ts > lastMissTs && b.answered > 0 && b.wrong === 0 && b.correct > 0) {
        const dk = toIstDayKey(b.ts);
        if (dk) correctDaysAfterMiss.add(dk);
      }
    }
    const lastMissAt = lastMissTs > 0 ? new Date(lastMissTs).toISOString() : null;
    const lastMissDayKey = lastMissTs > 0 ? toIstDayKey(lastMissTs) : null;
    const latestFormalIso = latestStats?.ts
      ? new Date(latestStats.ts).toISOString()
      : (latestParent ? (latestParent.completed_at || latestParent.created_at || null) : null);
    const latestFormalIstDay = latestFormalIso ? toIstDayKey(latestFormalIso) : null;

    return {
      ...t,
      topicTitle: formatTopicLabel(t.topicId),
      distinctQuestions: distinctTopicCount,
      failedQuestionIds: failedQIds,
      repeatedSameQuestion: Boolean(t.wrong >= 2 && distinctTopicCount <= 1),
      latestAttemptTotal: latestTotal,
      latestAttemptCorrect: latestCorrect,
      latestAttemptWrong: latestWrong,
      latestAttemptUnanswered: latestUnanswered,
      latestAttemptAccuracy,
      latestOutcome,
      latestAssessedAt: latestFormalIso,
      latestFormalIstDay,
      lastMissAt,
      lastMissDayKey,
      distinctCorrectDaysAfterMiss: correctDaysAfterMiss.size,
      resolvedInLatestAttempt
    };
  });

  const enrichedOverall = {
    ...overall,
    distinctQuestionsAttempted: distinctAnsweredKeys.size,
    distinctQuestionsSeen: distinctSeenKeys.size,
    totalAttemptedResponses: overall.totalQuestionsAttempted,
    eligibleScoredResponses: overall.totalCorrect + overall.totalWrong
  };

  // 9. Coverage Metadata (Source of truth: parentAttempts/questionAttempts)
  const firstActivityAt = sortedParentAttempts.length > 0
    ? (sortedParentAttempts[0].completed_at || sortedParentAttempts[0].created_at || null)
    : (questionAttempts[0]?.answered_at || questionAttempts[0]?.created_at || null);
  const lastActivityAt = sortedParentAttempts.length > 0
    ? (sortedParentAttempts[sortedParentAttempts.length - 1].completed_at || sortedParentAttempts[sortedParentAttempts.length - 1].created_at || null)
    : (questionAttempts[questionAttempts.length - 1]?.answered_at || questionAttempts[questionAttempts.length - 1]?.created_at || null);

  const coverage = {
    totalAttemptRecords: sortedParentAttempts.length,
    totalQuestionRecords: questionAttempts.length,
    distinctQuestionsAttempted: distinctAnsweredKeys.size,
    distinctQuestionsSeen: distinctSeenKeys.size,
    uniqueChaptersAttempted: uniqueChapters.size,
    uniqueTopicsAttempted: uniqueTopicsSet.size,
    firstActivityAt,
    lastActivityAt
  };

  return {
    success: true,
    hasData: true,
    analytics: {
      overall: enrichedOverall,
      subjects,
      chapters: enrichedChapters,
      topics: enrichedTopics,
      difficulties,
      speed,
      recentAttempts,
      coverage
    }
  };
}

module.exports = {
  createEmptyAnalytics,
  aggregateMetrics,
  sortAttemptsChronologically
};
