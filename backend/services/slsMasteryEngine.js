/**
 * SLS Mastery State Engine — Core Service
 */

const MASTERY_CONFIG = Object.freeze({
  VERSION: "2.0",
  DEFAULT_STUDY_TIMEZONE: "Asia/Kolkata",
  CONSISTENCY_PENALTY_FACTOR: 0.5,
  WEIGHTS: Object.freeze({
    ACCURACY: 0.5,       // Max 50
    CONSISTENCY: 20,     // Max 20
    IMPROVEMENT: 15,     // Max 15
    EVIDENCE: Object.freeze({
      attempts_0: 0,
      attempts_1: 4,
      attempts_2: 9,
      attempts_3_plus: 15
    })
  }),
  THRESHOLDS: Object.freeze({
    WEAK: Object.freeze(["critical", "high", "moderate"]),
    IMPROVING: Object.freeze({
      minAttempts: 2,
      minImprovement: 10,
      minLatestAccuracy: 70
    }),
    STRONG: Object.freeze({
      minAttempts: 2,
      minLatestAccuracy: 85,
      minBestAccuracy: 85,
      blockingChapterSeverities: Object.freeze(["critical", "high"])
    }),
    MASTERED: Object.freeze({
      minAttempts: 3,
      minQualifyingAttempts: 3,
      minQualifyingAccuracy: 90,   // Full-precision unrounded (16/18 = 88.8889% does NOT qualify)
      minQualifyingStudyDays: 2,
      minRetentionSpanHours: 24,
      minMasteryScore: 75,
      minLatestAccuracy: 90,
      minBestAccuracy: 90,
      minWeightedAccuracy: 85,
      blockingChapterSeverities: Object.freeze(["critical", "high", "moderate"]),
      blockingTopicSeverities: Object.freeze(["critical", "high"])
    })
  })
});

function resolveStudyTimezone(tz) {
  if (typeof tz !== "string" || !tz.trim()) return MASTERY_CONFIG.DEFAULT_STUDY_TIMEZONE;
  try {
    new Intl.DateTimeFormat("en-CA", { timeZone: tz.trim() }).format(new Date(0));
    return tz.trim();
  } catch {
    return MASTERY_CONFIG.DEFAULT_STUDY_TIMEZONE;
  }
}

function toStudyDayKey(ts, tz) {
  if (!ts) return null;
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return null;
  const p = new Intl.DateTimeFormat("en-CA", {
    timeZone: resolveStudyTimezone(tz),
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(d);
  const y = p.find(x => x.type === "year")?.value;
  const mo = p.find(x => x.type === "month")?.value;
  const da = p.find(x => x.type === "day")?.value;
  return y && mo && da ? `${y}-${mo}-${da}` : null;
}

function filterValidDistinctChapterAttempts(parentAttempts, chapterId) {
  const seenIds = new Set();
  const seenSubs = new Set();
  return (Array.isArray(parentAttempts) ? parentAttempts : []).filter(a => {
    if (!a || a.chapter_id !== chapterId) return false;
    if (a.practice_only === true) return false;
    if (typeof a.status === "string" && a.status.trim() && a.status.trim().toLowerCase() !== "completed") return false;
    const tot = Number(a.total_questions || 0);
    const corr = Number(a.correct_answers || 0);
    if (!Number.isFinite(tot) || tot <= 0 || !Number.isFinite(corr) || corr < 0 || corr > tot) return false;
    if (a.id !== undefined && a.id !== null && String(a.id).trim() !== "") {
      const k = String(a.id).trim();
      if (seenIds.has(k)) return false;
      seenIds.add(k);
    }
    if (a.submission_id !== undefined && a.submission_id !== null && String(a.submission_id).trim() !== "") {
      const sk = String(a.submission_id).trim();
      if (seenSubs.has(sk)) return false;
      seenSubs.add(sk);
    }
    return true;
  });
}

function isTopicResolvedInLatest(topic) {
  if (!topic) return false;
  if (topic.latestOutcome === "correct") return true;
  if (topic.latestOutcome === "incorrect" || topic.latestOutcome === "unanswered") return false;
  return Boolean(topic.resolvedInLatestAttempt === true || topic.historicalOnly === true);
}

function computeQualifyingMetrics(chAttempts, studyTimezone) {
  const tz = resolveStudyTimezone(studyTimezone);
  const thStrong = MASTERY_CONFIG.THRESHOLDS.STRONG.minLatestAccuracy;
  const thMastered = MASTERY_CONFIG.THRESHOLDS.MASTERED.minQualifyingAccuracy;
  const assessmentDaySet = new Set();
  const qualifyingDaySet = new Set();
  const qualifyingTimestampsMs = [];
  const attemptsByDay = new Map();
  let qualifyingStrongAttemptCount = 0;
  let qualifyingMasteredAttemptCount = 0;
  chAttempts.forEach(a => {
    const ts = a.completed_at || a.created_at;
    const ms = ts ? Date.parse(ts) : NaN;
    const dk = toStudyDayKey(ts, tz);
    if (dk) {
      assessmentDaySet.add(dk);
      attemptsByDay.set(dk, (attemptsByDay.get(dk) || 0) + 1);
    }
    const tot = Number(a.total_questions || 0);
    const corr = Number(a.correct_answers || 0);
    if (tot > 0 && corr >= 0 && corr <= tot) {
      const rawAcc = (corr / tot) * 100;
      if (rawAcc >= thStrong) qualifyingStrongAttemptCount += 1;
      if (rawAcc >= thMastered) {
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
  const retentionVerified =
    qualifyingMasteredAttemptCount >= MASTERY_CONFIG.THRESHOLDS.MASTERED.minQualifyingAttempts &&
    qualifyingDaySet.size >= MASTERY_CONFIG.THRESHOLDS.MASTERED.minQualifyingStudyDays &&
    qualifyingSpanHours >= MASTERY_CONFIG.THRESHOLDS.MASTERED.minRetentionSpanHours;
  const nextRetentionEligibleAt =
    minQualMs !== null && !retentionVerified && qualifyingSpanHours < MASTERY_CONFIG.THRESHOLDS.MASTERED.minRetentionSpanHours
      ? new Date(minQualMs + MASTERY_CONFIG.THRESHOLDS.MASTERED.minRetentionSpanHours * 3600000).toISOString()
      : null;
  const latestAtt = chAttempts.length > 0 ? chAttempts[chAttempts.length - 1] : null;
  const latestDay = latestAtt ? toStudyDayKey(latestAtt.completed_at || latestAtt.created_at, tz) : null;
  const sameDayAttemptCount = latestDay ? (attemptsByDay.get(latestDay) || 0) : 0;
  const sameDayRecovery = Boolean(
    latestAtt &&
    latestDay &&
    ((Number(latestAtt.correct_answers || 0) / Math.max(1, Number(latestAtt.total_questions || 0))) * 100) >= thMastered &&
    chAttempts.slice(0, -1).some(a => {
      const d = toStudyDayKey(a.completed_at || a.created_at, tz);
      const t = Number(a.total_questions || 0);
      const c = Number(a.correct_answers || 0);
      return d === latestDay && t > 0 && (c / t) * 100 < thMastered;
    })
  );
  return {
    studyTimezone: tz,
    distinctAssessmentDays: assessmentDaySet.size,
    qualifyingStrongAttemptCount,
    qualifyingMasteredAttemptCount,
    qualifyingStudyDays: qualifyingDaySet.size,
    qualifyingSpanHours,
    firstQualifyingAt: minQualMs !== null ? new Date(minQualMs).toISOString() : null,
    latestQualifyingAt: maxQualMs !== null ? new Date(maxQualMs).toISOString() : null,
    retentionVerified,
    nextRetentionEligibleAt,
    sameDayAttemptCount,
    sameDayRecovery
  };
}

/**
 * Calculates standard deviation for consistency score
 */
function calculateStdDev(accuracies) {
  if (!accuracies || accuracies.length <= 1) return 0.0;
  const mean = accuracies.reduce((sum, val) => sum + val, 0) / accuracies.length;
  const variance = accuracies.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / accuracies.length;
  return Math.sqrt(variance);
}

function buildEligibilityInfo({
  attempts,
  masteryScore = 0,
  latestAttemptAccuracy,
  bestAttemptAccuracy,
  weightedAccuracy,
  chWeak,
  activeConceptGaps,
  recentlyResolvedConcepts = [],
  trend,
  uniqueQuestionsAttempted = 0,
  totalResponses = 0,
  qualifyingStrongAttemptCount = 0,
  qualifyingMasteredAttemptCount = 0,
  qualifyingStudyDays = 0,
  qualifyingSpanHours = 0,
  retentionVerified = false,
  nextRetentionEligibleAt = null,
  distinctAssessmentDays = 0
}) {
  const thStrong = MASTERY_CONFIG.THRESHOLDS.STRONG;
  const thMastered = MASTERY_CONFIG.THRESHOLDS.MASTERED;
  const unmetRequirements = [];
  const blockingReasons = [];

  const remainingMasteredAttempts = Math.max(0, thMastered.minQualifyingAttempts - qualifyingMasteredAttemptCount);
  if (qualifyingMasteredAttemptCount < thMastered.minQualifyingAttempts) {
    blockingReasons.push("INSUFFICIENT_QUALIFYING_ATTEMPTS");
    unmetRequirements.push(
      `Complete ${remainingMasteredAttempts} more qualifying quiz${remainingMasteredAttempts === 1 ? "" : "zes"} with ${thMastered.minQualifyingAccuracy}%+ (${qualifyingMasteredAttemptCount}/${thMastered.minQualifyingAttempts})`
    );
  }
  if (qualifyingStudyDays < thMastered.minQualifyingStudyDays || qualifyingSpanHours < thMastered.minRetentionSpanHours) {
    blockingReasons.push("SPACED_RETENTION_PENDING");
    unmetRequirements.push(
      `Demonstrate retention across ${thMastered.minQualifyingStudyDays}+ study days at least ${thMastered.minRetentionSpanHours}h apart (${qualifyingStudyDays}/${thMastered.minQualifyingStudyDays} days, ${Math.floor(qualifyingSpanHours)}h/${thMastered.minRetentionSpanHours}h)`
    );
  }
  if (latestAttemptAccuracy < thMastered.minLatestAccuracy) {
    blockingReasons.push("LATEST_BELOW_THRESHOLD");
    unmetRequirements.push(`Latest score >= ${thMastered.minLatestAccuracy}% (currently ${Math.round(latestAttemptAccuracy)}%)`);
  }
  if (weightedAccuracy < thMastered.minWeightedAccuracy) {
    blockingReasons.push("CUMULATIVE_BELOW_THRESHOLD");
    unmetRequirements.push(`Cumulative accuracy >= ${thMastered.minWeightedAccuracy}% (currently ${Math.round(weightedAccuracy)}%)`);
  }
  if (masteryScore < thMastered.minMasteryScore) {
    blockingReasons.push("LOW_MASTERY_SCORE");
    unmetRequirements.push(`Mastery score >= ${thMastered.minMasteryScore}/100 (currently ${Math.round(masteryScore)}/100)`);
  }
  if (MASTERY_CONFIG.THRESHOLDS.MASTERED.blockingChapterSeverities.includes(chWeak.severity)) {
    blockingReasons.push("CHAPTER_ACCURACY_GAP");
    unmetRequirements.push("Resolve chapter-level accuracy gap");
  }
  if (activeConceptGaps.length > 0) {
    blockingReasons.push("ACTIVE_CONCEPT_GAPS");
    unmetRequirements.push(`Strengthen ${activeConceptGaps.length} active concept gap${activeConceptGaps.length === 1 ? "" : "s"}`);
  }
  if (trend === "declining") {
    blockingReasons.push("DECLINING_TREND");
    unmetRequirements.push("Stabilize declining score trend");
  }
  return {
    attemptsCompleted: attempts,
    qualifyingStrongAttemptCount,
    qualifyingMasteredAttemptCount,
    qualifyingStudyDays,
    qualifyingSpanHours,
    retentionVerified,
    nextRetentionEligibleAt,
    remainingMasteredAttempts,
    distinctAssessmentDays,
    minAttemptsForStrong: thStrong.minAttempts,
    minAttemptsForMastered: thMastered.minQualifyingAttempts,
    minQualifyingDaysForMastered: thMastered.minQualifyingStudyDays,
    minRetentionSpanHours: thMastered.minRetentionSpanHours,
    minMasteryScoreForMastered: thMastered.minMasteryScore,
    minLatestAccuracyForMastered: thMastered.minLatestAccuracy,
    minBestAccuracyForMastered: thMastered.minBestAccuracy,
    meetsLatestForMastered: latestAttemptAccuracy >= thMastered.minLatestAccuracy,
    meetsBestForMastered: bestAttemptAccuracy >= thMastered.minBestAccuracy,
    blockingTopicsCount: activeConceptGaps.length,
    blockingTopics: activeConceptGaps.map(b => b.topicId),
    recentlyResolvedCount: recentlyResolvedConcepts.length,
    blockingReasons,
    uniqueQuestionsAttempted,
    totalResponses,
    repeatedResponses: Math.max(0, totalResponses - uniqueQuestionsAttempted),
    unmetRequirements,
    summary: unmetRequirements.length === 0
      ? "Meets all requirements for Mastered status."
      : unmetRequirements[0]
  };
}

function buildCanonicalMasteryView({
  chapterId,
  subject,
  state,
  masteryScore,
  attempts,
  weightedAccuracy,
  latestAttemptAccuracy,
  bestAttemptAccuracy,
  trend,
  uniqueQuestionsAttempted,
  activeConceptGaps = [],
  recentlyResolvedCount = 0,
  weakTopicCount = activeConceptGaps?.length ?? 0,
  chWeakSeverity = "none",
  qualifyingStrongAttemptCount = 0,
  qualifyingMasteredAttemptCount = 0,
  qualifyingStudyDays = 0,
  qualifyingSpanHours = 0,
  retentionVerified = false,
  blockingReasons = [],
  distinctAssessmentDays = 0,
  latestAttemptWrong = 0
}) {
  const roundedLatest = Math.round(Number(latestAttemptAccuracy) || 0);
  const roundedHist = Math.round(Number(weightedAccuracy) || 0);
  const roundedScore = Math.round(Number(masteryScore) || 0);
  const effectiveTrend = attempts >= 2 ? trend : "insufficient_history";
  const evidenceTier =
    attempts <= 0
      ? "none"
      : retentionVerified && uniqueQuestionsAttempted >= 15
        ? "established"
        : attempts >= 2
          ? "developing"
          : "initial";

  let displayLabel = "Developing";
  let masteryTier = "developing";
  let recommendationType = "build_consistency";
  let explanation = "";

  const thMastered = MASTERY_CONFIG.THRESHOLDS.MASTERED;
  const remainingQual = Math.max(0, thMastered.minQualifyingAttempts - qualifyingMasteredAttemptCount);

  if (state === "NEW" || attempts <= 0) {
    displayLabel = "Not started";
    masteryTier = "not_started";
    recommendationType = "complete_first_quiz";
    explanation = "Complete a chapter quiz to establish your first baseline for this chapter.";
  } else if (state === "WEAK" || chWeakSeverity === "critical" || chWeakSeverity === "high") {
    displayLabel = "Needs review";
    masteryTier = "needs_attention";
    recommendationType = "targeted_remediation";
    explanation = `Latest quiz accuracy is ${roundedLatest}% across ${attempts} ${attempts === 1 ? "assessment" : "assessments"}. Review missed explanations and strengthen core concepts before retaking.`;
  } else if (state === "MASTERED") {
    displayLabel = "Mastered";
    masteryTier = "mastered";
    recommendationType = "maintain_mastery";
    explanation = `Consistent mastery demonstrated across ${attempts} assessments (${qualifyingMasteredAttemptCount} qualifying 90%+ across ${qualifyingStudyDays} study days, ${roundedHist}% cumulative). Keep fresh via periodic spaced revision.`;
  } else if (state === "STRONG") {
    displayLabel = "Strong";
    masteryTier = "strong";
    recommendationType = activeConceptGaps.length > 0 || latestAttemptWrong > 0 ? "targeted_remediation" : "reinforce_retention";
    if (activeConceptGaps.length > 0 && (effectiveTrend === "declining" || latestAttemptAccuracy < thMastered.minLatestAccuracy)) {
      explanation = `${roundedHist}% cumulative accuracy across ${attempts} assessments (${qualifyingMasteredAttemptCount} of ${attempts} met the 90%+ mastery threshold). Your latest attempt scored ${roundedLatest}% — strengthen ${activeConceptGaps.length} active concept ${activeConceptGaps.length === 1 ? "gap" : "gaps"} and reach 90%+ across ${thMastered.minQualifyingStudyDays}+ study days to unlock Mastered status.`;
    } else if (activeConceptGaps.length > 0) {
      explanation = `Strong recent performance (${roundedLatest}% latest across ${attempts} assessments); strengthen ${activeConceptGaps.length} active concept ${activeConceptGaps.length === 1 ? "gap" : "gaps"} to unlock Mastered status.`;
    } else if (effectiveTrend === "declining" || latestAttemptAccuracy < thMastered.minLatestAccuracy) {
      explanation = `${roundedHist}% cumulative accuracy across ${attempts} assessments (${qualifyingMasteredAttemptCount} of ${attempts} met the 90%+ mastery threshold). Your latest attempt scored ${roundedLatest}% — review the missed concepts and reach 90%+ to confirm Mastered status.`;
    } else if (remainingQual > 0 && (qualifyingStudyDays < thMastered.minQualifyingStudyDays || qualifyingSpanHours < thMastered.minRetentionSpanHours)) {
      explanation = `Excellent progress. You’ve scored 90% or more in ${qualifyingMasteredAttemptCount} of ${attempts} assessments. Complete ${remainingQual} more qualifying quiz${remainingQual === 1 ? "" : "zes"} on a later study day to demonstrate retention.`;
    } else if (remainingQual > 0) {
      explanation = `You’re performing strongly (${qualifyingMasteredAttemptCount} of ${attempts} met 90%+ across ${qualifyingStudyDays} study days). Complete ${remainingQual} more qualifying quiz${remainingQual === 1 ? "" : "zes"} with 90%+ to unlock Mastered status.`;
    } else if (!retentionVerified) {
      explanation = `Strong performance across ${attempts} assessments (${qualifyingMasteredAttemptCount} met 90%+). Because your qualifying quizzes were taken within 24 hours, complete one more qualifying quiz on a later day to verify retention.`;
    } else if (roundedScore < thMastered.minMasteryScore) {
      explanation = `Strong performance (${qualifyingMasteredAttemptCount} of ${attempts} met 90%+). Continue practising to raise mastery from ${roundedScore}/100 to ${thMastered.minMasteryScore}+ for Mastered status.`;
    } else {
      explanation = `Strong performance across ${attempts} assessments (${roundedLatest}% latest, ${Math.round(bestAttemptAccuracy)}% best). Continue scheduled revision to maintain progress.`;
    }
  } else if (attempts === 1 && latestAttemptAccuracy >= 85 && activeConceptGaps.length === 0 && effectiveTrend !== "declining") {
    displayLabel = "Strong first attempt";
    masteryTier = "developing";
    recommendationType = "reinforce_retention";
    explanation = roundedLatest === 100
      ? `You answered every question correctly on your first attempt (${uniqueQuestionsAttempted || 0} unique Qs). Another assessment after revision will help confirm how well you retain these concepts.`
      : `Strong first attempt at ${roundedLatest}% accuracy. A follow-up assessment after revision will help confirm retention and raise mastery beyond ${roundedScore}/100.`;
  } else if (state === "IMPROVING") {
    displayLabel = "Improving";
    masteryTier = "developing";
    recommendationType = "build_consistency";
    explanation = `Accuracy improved across ${attempts} assessments (latest ${roundedLatest}%). Continue varied practice to establish sustained mastery.`;
  } else {
    displayLabel = "Developing";
    masteryTier = "developing";
    recommendationType = weakTopicCount > 0 ? "targeted_remediation" : "build_consistency";
    explanation = weakTopicCount > 0
      ? `Mastery is ${roundedScore}/100 across ${attempts} ${attempts === 1 ? "assessment" : "assessments"}. Review missed concept solutions to turn initial practice into consistent mastery.`
      : `Mastery is ${roundedScore}/100 (${roundedLatest}% latest across ${attempts} ${attempts === 1 ? "assessment" : "assessments"}). Additional assessments confirm long-term retention.`;
  }

  return {
    displayLabel,
    evidenceTier,
    canonicalInterpretation: {
      chapterId,
      subject,
      latestAccuracy: roundedLatest,
      historicalAccuracy: roundedHist,
      masteryScore: roundedScore,
      masteryLevel: masteryTier,
      masteryLabel: displayLabel,
      evidenceLevel: evidenceTier,
      performanceTrend: effectiveTrend,
      attemptCount: attempts,
      uniqueQuestions: uniqueQuestionsAttempted || 0,
      confirmedWeakTopics: weakTopicCount,
      recentlyResolvedCount,
      qualifyingStrongAttemptCount,
      qualifyingMasteredAttemptCount,
      qualifyingStudyDays,
      qualifyingSpanHours,
      retentionVerified,
      masteryEligible: state === "MASTERED",
      blockingReasons,
      distinctAssessmentDays,
      recommendationType,
      explanation
    }
  };
}

/**
 * Pure function to evaluate mastery state and score for a single chapter
 */
function evaluateChapterMastery(chapterId, catEntry, chAna, parentAttempts, weaknessAnalysis, options = {}) {
  // 1. Check if unattempted (NEW)
  if (!chAna || chAna.attempts === 0) {
    const canonNew = buildCanonicalMasteryView({
      chapterId,
      subject: catEntry.subject,
      state: "NEW",
      masteryScore: 0,
      attempts: 0,
      weightedAccuracy: 0,
      latestAttemptAccuracy: 0,
      bestAttemptAccuracy: 0,
      trend: "insufficient_history",
      uniqueQuestionsAttempted: 0,
      activeConceptGaps: []
    });
    return {
      chapterId,
      chapterTitle: catEntry.chapterTitle,
      subject: catEntry.subject,
      state: "NEW",
      classification: "NEW",
      masteryLevel: "NEW",
      masteryLabel: canonNew.displayLabel,
      displayLabel: canonNew.displayLabel,
      evidenceTier: canonNew.evidenceTier,
      canonicalInterpretation: canonNew.canonicalInterpretation,
      masteryScore: 0,
      attemptCount: 0,
      totalAttempts: 0,
      qualifyingAttempts: 0,
      qualifyingStudyDays: 0,
      qualifyingSpanHours: 0,
      retentionVerified: false,
      masteryEligible: false,
      activeConceptGaps: [],
      recentlyResolvedConcepts: [],
      blockingReasons: ["NO_ATTEMPTS"],
      weightedAccuracy: 0.0,
      firstAttemptAccuracy: 0.0,
      latestAttemptAccuracy: 0.0,
      bestAttemptAccuracy: 0.0,
      improvementPercentagePoints: 0.0,
      trendDeltaPoints: 0.0,
      trend: "insufficient_history",
      evidenceLevel: "insufficient",
      blockingWeaknesses: [],
      eligibility: buildEligibilityInfo({
        attempts: 0,
        masteryScore: 0,
        latestAttemptAccuracy: 0,
        bestAttemptAccuracy: 0,
        weightedAccuracy: 0,
        chWeak: { severity: "none" },
        activeConceptGaps: [],
        recentlyResolvedConcepts: [],
        trend: "insufficient_history"
      }),
      reasonCodes: ["NO_ATTEMPTS"]
    };
  }

  const attempts = chAna.attempts;
  const weightedAccuracy = chAna.accuracy;
  const firstAttemptAccuracy = chAna.firstAttemptAccuracy;
  const latestAttemptAccuracy = chAna.latestAttemptAccuracy;
  const bestAttemptAccuracy = chAna.bestAttemptAccuracy;
  const improvementPercentagePoints = chAna.improvementPercentagePoints;
  const chAttempts = filterValidDistinctChapterAttempts(parentAttempts, chapterId).sort((a, b) => {
    const dt = new Date(a.completed_at || a.created_at || 0).getTime() - new Date(b.completed_at || b.created_at || 0).getTime();
    return dt !== 0 ? dt : String(a.id || "").localeCompare(String(b.id || ""));
  });
  const latestParentTimestamp = chAttempts.reduce((latestTs, a) => {
    const raw = a.completed_at || a.created_at;
    const ms = raw ? Date.parse(raw) : NaN;
    if (!Number.isFinite(ms)) return latestTs;
    return !latestTs || ms > Date.parse(latestTs) ? raw : latestTs;
  }, null);
  const lastAttemptedAt = chAna.lastAttemptedAt || latestParentTimestamp || null;

  // Derive trend from analytics if present, fallback to config standard
  const trend = chAna.attempts >= 2
    ? (improvementPercentagePoints >= 5 ? "improving" : (improvementPercentagePoints <= -5 ? "declining" : "stable"))
    : "insufficient_history";

  // Derive evidence level
  const evidenceLevel = attempts >= 3 ? "high" : (attempts === 2 ? "medium" : "low");

  // Fetch chapter weakness from weakness engine response
  const weakChapters = weaknessAnalysis?.weakChapters || weaknessAnalysis?.weaknessAnalysis?.weakChapters || [];
  const chWeak = weakChapters.find(w => w.chapterId === chapterId) || {
    severity: "none",
    reasons: []
  };

  // Partition concept weaknesses strictly by authoritative latest outcome:
  // Recently resolved concepts (answered correctly in latest attempt) MUST NOT block Mastered.
  const weakTopics = weaknessAnalysis?.weakTopics || weaknessAnalysis?.weaknessAnalysis?.weakTopics || [];
  const revisitTopics = weaknessAnalysis?.conceptsToRevisit || weaknessAnalysis?.weaknessAnalysis?.conceptsToRevisit || [];
  const mergedTopicMap = new Map();
  [...weakTopics, ...revisitTopics].forEach(w => {
    if (!w || w.chapterId !== chapterId || !w.topicId) return;
    if (!mergedTopicMap.has(w.topicId)) mergedTopicMap.set(w.topicId, w);
  });
  const chTopicsWeak = Array.from(mergedTopicMap.values());
  const hasHistoricalMiss = (w) => Boolean(
    w && (
      (w.incorrectCount ?? w.wrong ?? 0) > 0 ||
      (!w.isSkippedOnly && Number(w.unanswered ?? w.skippedCount ?? 0) === 0 && Number(w.accuracy ?? 100) < 100)
    )
  );
  const recentlyResolvedConcepts = chTopicsWeak
    .filter(w => hasHistoricalMiss(w) && isTopicResolvedInLatest(w))
    .map(w => ({
      topicId: w.topicId,
      topicTitle: w.topicTitle || w.topicId,
      severity: w.severity,
      historicalAccuracy: w.accuracy,
      latestOutcome: w.latestOutcome || "correct",
      resolvedInLatestAttempt: true,
      historicalOnly: true
    }));
  const activeConceptGaps = chTopicsWeak
    .filter(w => hasHistoricalMiss(w) && !isTopicResolvedInLatest(w) && MASTERY_CONFIG.THRESHOLDS.MASTERED.blockingTopicSeverities.includes(w.severity))
    .map(w => ({
      topicId: w.topicId,
      topicTitle: w.topicTitle || w.topicId,
      severity: w.severity,
      historicalAccuracy: w.accuracy,
      latestOutcome: w.latestOutcome || "incorrect",
      resolvedInLatestAttempt: false,
      historicalOnly: false
    }));
  const blockingTopics = activeConceptGaps;

  // Filter raw attempts for consistency calculation & repeated-question accounting
  const accuracies = chAttempts.map(a => {
    const tot = a.total_questions || 0;
    return tot > 0 ? ((a.correct_answers || 0) / tot) * 100 : 0.0;
  });

  // Calculate masteryScore components
  // 1. Accuracy Component (max 50)
  const accuracyContrib = weightedAccuracy * MASTERY_CONFIG.WEIGHTS.ACCURACY;

  // 2. Consistency Component (max 20) — require 2+ attempts or 5+ questions before full consistency bonus
  const totalQuestionsInChapter = chAttempts.reduce((sum, a) => sum + (a.total_questions || 0), 0);
  const totalResponses = Number.isFinite(Number(chAna.totalQuestions)) ? Number(chAna.totalQuestions) : totalQuestionsInChapter;
  const uniqueQuestionsAttempted = Number.isFinite(Number(chAna.distinctQuestionsAttempted))
    ? Number(chAna.distinctQuestionsAttempted)
    : Math.min(totalResponses, chAttempts[chAttempts.length - 1]?.total_questions || totalResponses);
  const repeatedResponses = Math.max(0, totalResponses - uniqueQuestionsAttempted);

  const stdDev = calculateStdDev(accuracies);
  const rawConsistency = Math.max(0, 20 - stdDev * MASTERY_CONFIG.CONSISTENCY_PENALTY_FACTOR);
  const hasMeaningfulSampleDiversity = uniqueQuestionsAttempted >= 5 || totalQuestionsInChapter >= 5;
  const consistencyContrib = (attempts >= 2 && hasMeaningfulSampleDiversity) || totalQuestionsInChapter >= 5
    ? rawConsistency
    : totalQuestionsInChapter < 3
      ? 0
      : Math.round(rawConsistency * (Math.min(5, Math.max(uniqueQuestionsAttempted, totalQuestionsInChapter)) / 5));

  // 3. Improvement Component (max 15)
  const improvementContrib = Math.max(0, Math.min(15, improvementPercentagePoints));

  // 4. Evidence Component (max 15)
  let evidenceContrib = 0;
  if (attempts === 1) evidenceContrib = MASTERY_CONFIG.WEIGHTS.EVIDENCE.attempts_1;
  else if (attempts === 2) evidenceContrib = MASTERY_CONFIG.WEIGHTS.EVIDENCE.attempts_2;
  else if (attempts >= 3) evidenceContrib = MASTERY_CONFIG.WEIGHTS.EVIDENCE.attempts_3_plus;

  const rawMasteryScore = accuracyContrib + consistencyContrib + improvementContrib + evidenceContrib;
  const masteryScore = Math.round(Math.max(0, Math.min(100, rawMasteryScore)));

  // Compute full-precision qualifying & spaced-retention evidence directly from valid distinct attempts
  const qualMetrics = computeQualifyingMetrics(chAttempts, options?.studyTimezone || chAna.studyTimezone);
  const qualifyingStrongAttemptCount = qualMetrics.qualifyingStrongAttemptCount;
  const qualifyingMasteredAttemptCount = qualMetrics.qualifyingMasteredAttemptCount;
  const qualifyingStudyDays = qualMetrics.qualifyingStudyDays;
  const qualifyingSpanHours = qualMetrics.qualifyingSpanHours;
  const retentionVerified = qualMetrics.retentionVerified;
  const distinctAssessmentDays = qualMetrics.distinctAssessmentDays;
  const latestAttemptWrong = Number(chAna.latestAttemptWrong ?? 0);

  const eligibility = buildEligibilityInfo({
    attempts,
    masteryScore,
    latestAttemptAccuracy,
    bestAttemptAccuracy,
    weightedAccuracy,
    chWeak,
    activeConceptGaps,
    recentlyResolvedConcepts,
    trend,
    uniqueQuestionsAttempted,
    totalResponses,
    qualifyingStrongAttemptCount,
    qualifyingMasteredAttemptCount,
    qualifyingStudyDays,
    qualifyingSpanHours,
    retentionVerified,
    nextRetentionEligibleAt: qualMetrics.nextRetentionEligibleAt,
    distinctAssessmentDays
  });

  const evidenceMetrics = {
    lastAttemptedAt,
    uniqueQuestionsAttempted,
    totalResponses,
    repeatedResponses,
    newQuestionEvidenceCount: uniqueQuestionsAttempted,
    repeatedQuestionEvidenceCount: repeatedResponses,
    totalAttempts: attempts,
    qualifyingAttempts: qualifyingMasteredAttemptCount,
    qualifyingStrongAttemptCount,
    qualifyingMasteredAttemptCount,
    qualifyingStudyDays,
    qualifyingSpanHours,
    firstQualifyingAt: qualMetrics.firstQualifyingAt,
    latestQualifyingAt: qualMetrics.latestQualifyingAt,
    retentionVerified,
    nextRetentionEligibleAt: qualMetrics.nextRetentionEligibleAt,
    sameDayAttemptCount: qualMetrics.sameDayAttemptCount,
    sameDayRecovery: qualMetrics.sameDayRecovery,
    activeConceptGaps,
    recentlyResolvedConcepts,
    blockingReasons: eligibility.blockingReasons,
    distinctAssessmentDays,
    latestAttemptWrong
  };

  // Derive active (unresolved) weak concept count — resolved or purely skipped topics NEVER act as active gaps
  const activeWeakConceptsForChapter = chTopicsWeak.filter(
    t => !t.isSkippedOnly && !isTopicResolvedInLatest(t) && ((t.incorrectCount ?? t.wrong ?? 0) > 0 || (Number(t.unanswered ?? t.skippedCount ?? 0) === 0 && t.accuracy < 100))
  ).length;
  const finalizeMastery = (payload) => {
    const canon = buildCanonicalMasteryView({
      chapterId,
      subject: catEntry.subject,
      state: payload.state,
      masteryScore,
      attempts,
      weightedAccuracy,
      latestAttemptAccuracy,
      bestAttemptAccuracy,
      trend,
      uniqueQuestionsAttempted,
      activeConceptGaps,
      recentlyResolvedCount: recentlyResolvedConcepts.length,
      weakTopicCount: Math.max(activeConceptGaps.length, activeWeakConceptsForChapter),
      chWeakSeverity: chWeak.severity,
      qualifyingStrongAttemptCount,
      qualifyingMasteredAttemptCount,
      qualifyingStudyDays,
      qualifyingSpanHours,
      retentionVerified,
      blockingReasons: payload.state === "MASTERED" ? [] : eligibility.blockingReasons,
      distinctAssessmentDays,
      latestAttemptWrong
    });
    return {
      ...payload,
      classification: payload.state,
      masteryEligible: payload.state === "MASTERED",
      trend: attempts >= 2 ? payload.trend : "insufficient_history",
      trendDeltaPoints: attempts >= 2 ? payload.trendDeltaPoints : 0,
      masteryLabel: canon.displayLabel,
      displayLabel: canon.displayLabel,
      evidenceTier: canon.evidenceTier,
      canonicalInterpretation: canon.canonicalInterpretation
    };
  };

  // Mastery State Precedence Logic
  // 1. WEAK (includes severe latest-attempt relapse below 60% even when older attempts lift cumulative average)
  const chapterWeaknessConfirmed = MASTERY_CONFIG.THRESHOLDS.WEAK.includes(chWeak.severity);
  const severeLatestRelapse = attempts >= 2 && latestAttemptAccuracy < 60;
  const isWeak = (chapterWeaknessConfirmed || severeLatestRelapse) && evidenceLevel !== "insufficient";
  if (isWeak) {
    return finalizeMastery({
      chapterId,
      chapterTitle: catEntry.chapterTitle,
      subject: catEntry.subject,
      state: "WEAK",
      masteryLevel: "WEAK",
      masteryLabel: "Needs Review",
      masteryScore,
      attemptCount: attempts,
      weightedAccuracy,
      firstAttemptAccuracy,
      latestAttemptAccuracy,
      bestAttemptAccuracy,
      improvementPercentagePoints,
      trendDeltaPoints: improvementPercentagePoints,
      trend,
      evidenceLevel,
      blockingWeaknesses: activeConceptGaps,
      eligibility,
      ...evidenceMetrics,
      reasonCodes: [chapterWeaknessConfirmed ? "CONFIRMED_CHAPTER_WEAKNESS" : "SEVERE_LATEST_RELAPSE"]
    });
  }

  // 2. MASTERED — Phase 5.5 authoritative 7-point policy:
  //    (1) 3+ full-precision qualifying attempts (>=90%), (2) 2+ qualifying study days,
  //    (3) >=24h between earliest & latest qualifying attempt, (4) latest >=90%,
  //    (5) 0 active concept gaps & no blocking chapter severity, (6) score >= 75,
  //    (7) no declining trend.
  const thMastered = MASTERY_CONFIG.THRESHOLDS.MASTERED;
  const meetsMastered =
    qualifyingMasteredAttemptCount >= thMastered.minQualifyingAttempts &&
    qualifyingStudyDays >= thMastered.minQualifyingStudyDays &&
    qualifyingSpanHours >= thMastered.minRetentionSpanHours &&
    latestAttemptAccuracy >= thMastered.minLatestAccuracy &&
    weightedAccuracy >= thMastered.minWeightedAccuracy &&
    masteryScore >= thMastered.minMasteryScore &&
    !thMastered.blockingChapterSeverities.includes(chWeak.severity) &&
    activeConceptGaps.length === 0 &&
    trend !== "declining";

  if (meetsMastered) {
    return finalizeMastery({
      chapterId,
      chapterTitle: catEntry.chapterTitle,
      subject: catEntry.subject,
      state: "MASTERED",
      masteryLevel: "MASTERED",
      masteryLabel: "Mastered",
      masteryScore,
      attemptCount: attempts,
      weightedAccuracy,
      firstAttemptAccuracy,
      latestAttemptAccuracy,
      bestAttemptAccuracy,
      improvementPercentagePoints,
      trendDeltaPoints: improvementPercentagePoints,
      trend,
      evidenceLevel,
      blockingWeaknesses: [],
      eligibility,
      ...evidenceMetrics,
      reasonCodes: ["REPEATED_MASTERY_EVIDENCE"]
    });
  }

  // 3. STRONG — must always take precedence over IMPROVING trend so a high-performing
  //    chapter (e.g. 91/100 with 100% latest) is never demoted to "IMPROVING" when its
  //    improvement delta crosses +10 pts while an un-reconciled blocker prevents MASTERED.
  const meetsStrong = 
    attempts >= MASTERY_CONFIG.THRESHOLDS.STRONG.minAttempts &&
    latestAttemptAccuracy >= MASTERY_CONFIG.THRESHOLDS.STRONG.minLatestAccuracy &&
    bestAttemptAccuracy >= MASTERY_CONFIG.THRESHOLDS.STRONG.minBestAccuracy &&
    !MASTERY_CONFIG.THRESHOLDS.STRONG.blockingChapterSeverities.includes(chWeak.severity);

  if (meetsStrong) {
    return finalizeMastery({
      chapterId,
      chapterTitle: catEntry.chapterTitle,
      subject: catEntry.subject,
      state: "STRONG",
      masteryLevel: "STRONG",
      masteryLabel: "Strong",
      masteryScore,
      attemptCount: attempts,
      weightedAccuracy,
      firstAttemptAccuracy,
      latestAttemptAccuracy,
      bestAttemptAccuracy,
      improvementPercentagePoints,
      trendDeltaPoints: improvementPercentagePoints,
      trend,
      evidenceLevel,
      blockingWeaknesses: blockingTopics,
      eligibility,
      ...evidenceMetrics,
      reasonCodes: ["CONSISTENT_STRONG_PERFORMANCE"]
    });
  }

  // 4. IMPROVING (mid-range mastery with substantial positive growth)
  const meetsImproving = 
    attempts >= MASTERY_CONFIG.THRESHOLDS.IMPROVING.minAttempts &&
    improvementPercentagePoints >= MASTERY_CONFIG.THRESHOLDS.IMPROVING.minImprovement &&
    latestAttemptAccuracy >= MASTERY_CONFIG.THRESHOLDS.IMPROVING.minLatestAccuracy &&
    latestAttemptAccuracy > firstAttemptAccuracy;

  if (meetsImproving) {
    return finalizeMastery({
      chapterId,
      chapterTitle: catEntry.chapterTitle,
      subject: catEntry.subject,
      state: "IMPROVING",
      masteryLevel: "DEVELOPING",
      masteryLabel: "Improving",
      masteryScore,
      attemptCount: attempts,
      weightedAccuracy,
      firstAttemptAccuracy,
      latestAttemptAccuracy,
      bestAttemptAccuracy,
      improvementPercentagePoints,
      trendDeltaPoints: improvementPercentagePoints,
      trend,
      evidenceLevel,
      blockingWeaknesses: blockingTopics,
      eligibility,
      ...evidenceMetrics,
      reasonCodes: ["SIGNIFICANT_IMPROVEMENT"]
    });
  }

  // 5. LEARNING (fallback)
  const reasonCodes = [];
  if (trend === "declining") {
    reasonCodes.push("DECLINING_PERFORMANCE");
  } else if (blockingTopics.length > 0) {
    reasonCodes.push("BLOCKING_TOPIC_WEAKNESS");
  } else {
    reasonCodes.push("INSUFFICIENT_MASTERY_EVIDENCE");
  }

  return finalizeMastery({
    chapterId,
    chapterTitle: catEntry.chapterTitle,
    subject: catEntry.subject,
    state: "LEARNING",
    masteryLevel: "LEARNING",
    masteryLabel: "Developing",
    masteryScore,
    attemptCount: attempts,
    weightedAccuracy,
    firstAttemptAccuracy,
    latestAttemptAccuracy,
    bestAttemptAccuracy,
    improvementPercentagePoints,
    trendDeltaPoints: improvementPercentagePoints,
    trend,
    evidenceLevel,
    blockingWeaknesses: blockingTopics,
    eligibility,
    ...evidenceMetrics,
    reasonCodes
  });
}

/**
 * Pure function to generate mastery states for all chapters in the catalog
 */
function generateMasteryStates(analyticsResponse, weaknessResponse, parentAttempts, catalog, options = {}) {
  if (!catalog || typeof catalog !== "object") {
    return {
      success: true,
      hasData: false,
      mastery: [],
      summary: { totalChapters: 0, newCount: 0, learningCount: 0, weakCount: 0, improvingCount: 0, strongCount: 0, masteredCount: 0, averageMasteryScore: 0 },
      configVersion: MASTERY_CONFIG.VERSION
    };
  }

  const catalogKeys = Object.keys(catalog);
  const rawParent = Array.isArray(parentAttempts) ? parentAttempts : [];
  const hasData = rawParent.length > 0;

  const chAnalyticsList = analyticsResponse?.analytics?.chapters || [];

  const masteryList = catalogKeys.map(chId => {
    const catEntry = catalog[chId];
    const chAna = chAnalyticsList.find(a => a.chapterId === chId);
    return evaluateChapterMastery(chId, catEntry, chAna, rawParent, weaknessResponse, options);
  });

  // Calculate summary counts
  let newCount = 0;
  let learningCount = 0;
  let weakCount = 0;
  let improvingCount = 0;
  let strongCount = 0;
  let masteredCount = 0;
  let totalScoreSum = 0;

  masteryList.forEach(m => {
    if (m.state === "NEW") newCount++;
    else if (m.state === "LEARNING") learningCount++;
    else if (m.state === "WEAK") weakCount++;
    else if (m.state === "IMPROVING") improvingCount++;
    else if (m.state === "STRONG") strongCount++;
    else if (m.state === "MASTERED") masteredCount++;
    totalScoreSum += m.masteryScore;
  });

  const averageMasteryScore = catalogKeys.length > 0 ? parseFloat((totalScoreSum / catalogKeys.length).toFixed(2)) : 0.0;

  return {
    success: true,
    hasData,
    mastery: masteryList,
    summary: {
      totalChapters: catalogKeys.length,
      newCount,
      learningCount,
      weakCount,
      improvingCount,
      strongCount,
      masteredCount,
      averageMasteryScore
    },
    configVersion: MASTERY_CONFIG.VERSION
  };
}

module.exports = {
  MASTERY_CONFIG,
  buildCanonicalMasteryView,
  computeQualifyingMetrics,
  evaluateChapterMastery,
  generateMasteryStates
};
