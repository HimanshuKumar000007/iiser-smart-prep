/**
 * SLS Mastery State Engine — Core Service
 */

const MASTERY_CONFIG = Object.freeze({
  VERSION: "1.0",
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
      minLatestAccuracy: 90,
      minBestAccuracy: 90,
      minWeightedAccuracy: 85,
      blockingChapterSeverities: Object.freeze(["critical", "high", "moderate"]),
      blockingTopicSeverities: Object.freeze(["critical", "high"])
    })
  })
});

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
  latestAttemptAccuracy,
  bestAttemptAccuracy,
  weightedAccuracy,
  chWeak,
  blockingTopics,
  trend,
  uniqueQuestionsAttempted = 0,
  totalResponses = 0,
  qualifyingStrongAttemptCount = 0,
  qualifyingMasteredAttemptCount = 0,
  distinctAssessmentDays = 0
}) {
  const thStrong = MASTERY_CONFIG.THRESHOLDS.STRONG;
  const thMastered = MASTERY_CONFIG.THRESHOLDS.MASTERED;
  const unmetRequirements = [];
  if (attempts < thMastered.minAttempts) {
    unmetRequirements.push(`Complete ${thMastered.minAttempts - attempts} more quiz attempt${thMastered.minAttempts - attempts === 1 ? "" : "s"} (${attempts}/${thMastered.minAttempts})`);
  }
  if (latestAttemptAccuracy < thMastered.minLatestAccuracy) {
    unmetRequirements.push(`Latest score >= ${thMastered.minLatestAccuracy}% (currently ${Math.round(latestAttemptAccuracy)}%)`);
  }
  if (weightedAccuracy < thMastered.minWeightedAccuracy) {
    unmetRequirements.push(`Cumulative accuracy >= ${thMastered.minWeightedAccuracy}% (currently ${Math.round(weightedAccuracy)}%)`);
  }
  if (MASTERY_CONFIG.THRESHOLDS.MASTERED.blockingChapterSeverities.includes(chWeak.severity)) {
    unmetRequirements.push("Resolve chapter-level accuracy gap");
  }
  if (blockingTopics.length > 0) {
    unmetRequirements.push(`Strengthen ${blockingTopics.length} flagged concept${blockingTopics.length === 1 ? "" : "s"}`);
  }
  if (trend === "declining") {
    unmetRequirements.push("Stabilize declining score trend");
  }
  const remainingMasteredAttempts = Math.max(0, thMastered.minAttempts - qualifyingMasteredAttemptCount);
  return {
    attemptsCompleted: attempts,
    qualifyingStrongAttemptCount,
    qualifyingMasteredAttemptCount,
    remainingMasteredAttempts,
    distinctAssessmentDays,
    minAttemptsForStrong: thStrong.minAttempts,
    minAttemptsForMastered: thMastered.minAttempts,
    minLatestAccuracyForMastered: thMastered.minLatestAccuracy,
    minBestAccuracyForMastered: thMastered.minBestAccuracy,
    meetsLatestForMastered: latestAttemptAccuracy >= thMastered.minLatestAccuracy,
    meetsBestForMastered: bestAttemptAccuracy >= thMastered.minBestAccuracy,
    blockingTopicsCount: blockingTopics.length,
    blockingTopics: blockingTopics.map(b => b.topicId),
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
  blockingTopics,
  weakTopicCount = blockingTopics?.length ?? 0,
  chWeakSeverity = "none",
  qualifyingStrongAttemptCount = 0,
  qualifyingMasteredAttemptCount = 0,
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
      : attempts >= 3 && uniqueQuestionsAttempted >= 15
        ? "established"
        : attempts >= 2
          ? "developing"
          : "initial";

  let displayLabel = "Developing";
  let masteryTier = "developing";
  let recommendationType = "build_consistency";
  let explanation = "";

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
    explanation = `Consistent mastery demonstrated across ${attempts} assessments (${roundedHist}% cumulative accuracy, ${roundedLatest}% latest). Keep fresh via periodic spaced revision.`;
  } else if (state === "STRONG") {
    displayLabel = "Strong";
    masteryTier = "strong";
    recommendationType = blockingTopics.length > 0 || latestAttemptWrong > 0 ? "targeted_remediation" : "reinforce_retention";
    if (blockingTopics.length > 0) {
      explanation = `Strong recent performance (${roundedLatest}% latest across ${attempts} assessments); revisit earlier missed concepts to unlock Mastered status.`;
    } else if (effectiveTrend === "declining" || latestAttemptAccuracy < MASTERY_CONFIG.THRESHOLDS.MASTERED.minLatestAccuracy) {
      explanation = `${roundedHist}% cumulative accuracy across ${attempts} assessments (${qualifyingMasteredAttemptCount} of ${attempts} met the 90%+ mastery threshold). Your latest attempt scored ${roundedLatest}% — review the missed concepts and reach 90%+ to confirm Mastered status.`;
    } else if (distinctAssessmentDays <= 1 && attempts >= 2) {
      explanation = `Strong performance across ${attempts} assessments on the same day (${roundedLatest}% latest). Revisit on a separate day after revision to confirm long-term mastery.`;
    } else {
      explanation = `Strong performance across ${attempts} assessments (${roundedLatest}% latest, ${Math.round(bestAttemptAccuracy)}% best). ${qualifyingMasteredAttemptCount} of ${MASTERY_CONFIG.THRESHOLDS.MASTERED.minAttempts} qualifying 90%+ assessments completed.`;
    }
  } else if (attempts === 1 && roundedLatest >= 85 && weakTopicCount === 0 && effectiveTrend !== "declining") {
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
    displayLabel = roundedLatest >= 85 && weakTopicCount === 0 && effectiveTrend !== "declining" ? "Developing" : "Developing";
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
      qualifyingStrongAttemptCount,
      qualifyingMasteredAttemptCount,
      distinctAssessmentDays,
      recommendationType,
      explanation
    }
  };
}

/**
 * Pure function to evaluate mastery state and score for a single chapter
 */
function evaluateChapterMastery(chapterId, catEntry, chAna, parentAttempts, weaknessAnalysis) {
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
      blockingTopics: []
    });
    return {
      chapterId,
      chapterTitle: catEntry.chapterTitle,
      subject: catEntry.subject,
      state: "NEW",
      masteryLevel: "NEW",
      masteryLabel: canonNew.displayLabel,
      displayLabel: canonNew.displayLabel,
      evidenceTier: canonNew.evidenceTier,
      canonicalInterpretation: canonNew.canonicalInterpretation,
      masteryScore: 0,
      attemptCount: 0,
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
        latestAttemptAccuracy: 0,
        bestAttemptAccuracy: 0,
        weightedAccuracy: 0,
        chWeak: { severity: "none" },
        blockingTopics: [],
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
  const chAttempts = parentAttempts.filter(a => a.chapter_id === chapterId);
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

  // Check for blocking topic weaknesses (preserve resolvedInLatestAttempt provenance for revision scheduling)
  const weakTopics = weaknessAnalysis?.weakTopics || weaknessAnalysis?.weaknessAnalysis?.weakTopics || [];
  const chTopicsWeak = weakTopics.filter(w => w.chapterId === chapterId);
  const blockingTopics = chTopicsWeak.filter(w => 
    MASTERY_CONFIG.THRESHOLDS.MASTERED.blockingTopicSeverities.includes(w.severity)
  ).map(w => ({
    topicId: w.topicId,
    severity: w.severity,
    resolvedInLatestAttempt: Boolean(w.resolvedInLatestAttempt),
    historicalOnly: Boolean(w.historicalOnly)
  }));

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

  // Calculate unrounded qualifying attempt counts & distinct assessment days (Asia/Kolkata)
  const qualifyingStrongAttemptCount = chAttempts.filter(a => {
    const tot = Number(a.total_questions || 0);
    return tot > 0 && ((Number(a.correct_answers || 0) / tot) * 100) >= MASTERY_CONFIG.THRESHOLDS.STRONG.minLatestAccuracy;
  }).length;
  const qualifyingMasteredAttemptCount = chAttempts.filter(a => {
    const tot = Number(a.total_questions || 0);
    return tot > 0 && ((Number(a.correct_answers || 0) / tot) * 100) >= MASTERY_CONFIG.THRESHOLDS.MASTERED.minLatestAccuracy;
  }).length;
  const istFmt = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" });
  const dayKeys = new Set();
  chAttempts.forEach(a => {
    const ts = a.completed_at || a.created_at;
    if (!ts) return;
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return;
    const p = istFmt.formatToParts(d);
    const y = p.find(x => x.type === "year")?.value;
    const mo = p.find(x => x.type === "month")?.value;
    const da = p.find(x => x.type === "day")?.value;
    if (y && mo && da) dayKeys.add(`${y}-${mo}-${da}`);
  });
  const distinctAssessmentDays = Number.isFinite(Number(chAna.distinctAssessmentDays))
    ? Number(chAna.distinctAssessmentDays)
    : dayKeys.size;
  const latestAttemptWrong = Number(chAna.latestAttemptWrong ?? 0);

  const eligibility = buildEligibilityInfo({
    attempts,
    latestAttemptAccuracy,
    bestAttemptAccuracy,
    weightedAccuracy,
    chWeak,
    blockingTopics,
    trend,
    uniqueQuestionsAttempted,
    totalResponses,
    qualifyingStrongAttemptCount,
    qualifyingMasteredAttemptCount,
    distinctAssessmentDays
  });

  const evidenceMetrics = {
    lastAttemptedAt,
    uniqueQuestionsAttempted,
    totalResponses,
    repeatedResponses,
    newQuestionEvidenceCount: uniqueQuestionsAttempted,
    repeatedQuestionEvidenceCount: repeatedResponses,
    qualifyingStrongAttemptCount,
    qualifyingMasteredAttemptCount,
    distinctAssessmentDays,
    latestAttemptWrong
  };

  // Derive evidence metrics carefully before evaluating canonical mastery view
  const totalWeakConceptsForChapter = chTopicsWeak.filter(t => (t.incorrectCount ?? t.wrong ?? 0) > 0 || t.accuracy < 100).length;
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
      blockingTopics,
      weakTopicCount: Math.max(blockingTopics.length, totalWeakConceptsForChapter),
      chWeakSeverity: chWeak.severity,
      qualifyingStrongAttemptCount,
      qualifyingMasteredAttemptCount,
      distinctAssessmentDays,
      latestAttemptWrong
    });
    return {
      ...payload,
      trend: attempts >= 2 ? payload.trend : "insufficient_history",
      trendDeltaPoints: attempts >= 2 ? payload.trendDeltaPoints : 0,
      masteryLabel: canon.displayLabel,
      displayLabel: canon.displayLabel,
      evidenceTier: canon.evidenceTier,
      canonicalInterpretation: canon.canonicalInterpretation
    };
  };

  // Mastery State Precedence Logic
  // 1. WEAK
  const isWeak = MASTERY_CONFIG.THRESHOLDS.WEAK.includes(chWeak.severity) && evidenceLevel !== "insufficient";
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
      blockingWeaknesses: blockingTopics,
      eligibility,
      ...evidenceMetrics,
      reasonCodes: ["CONFIRMED_CHAPTER_WEAKNESS"]
    });
  }

  // 2. MASTERED
  const meetsMastered = 
    attempts >= MASTERY_CONFIG.THRESHOLDS.MASTERED.minAttempts &&
    latestAttemptAccuracy >= MASTERY_CONFIG.THRESHOLDS.MASTERED.minLatestAccuracy &&
    bestAttemptAccuracy >= MASTERY_CONFIG.THRESHOLDS.MASTERED.minBestAccuracy &&
    weightedAccuracy >= MASTERY_CONFIG.THRESHOLDS.MASTERED.minWeightedAccuracy &&
    !MASTERY_CONFIG.THRESHOLDS.MASTERED.blockingChapterSeverities.includes(chWeak.severity) &&
    blockingTopics.length === 0 &&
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
function generateMasteryStates(analyticsResponse, weaknessResponse, parentAttempts, catalog) {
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
    return evaluateChapterMastery(chId, catEntry, chAna, rawParent, weaknessResponse);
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
  evaluateChapterMastery,
  generateMasteryStates
};
