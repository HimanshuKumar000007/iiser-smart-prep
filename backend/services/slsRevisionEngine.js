/**
 * SLS Revision Queue Engine — Core Service
 */

const REVISION_CONFIG = Object.freeze({
  VERSION: "2.0",
  MAX_REVISION_ITEMS: 10,
  POLICY: Object.freeze({
    BELOW_60_DAYS: 1,
    BAND_60_79_DAYS: 2,
    BAND_80_89_DECLINING_DAYS: 2,
    BAND_80_89_STABLE_DAYS: 3,
    FIRST_STRONG_90_DAYS: 2,          // Configurable 2-3d heuristic; aligns with 24 Dec initial check
    SAME_DAY_RECOVERY_DAYS: 2,        // Same-day retakes / mistake recoveries never jump to 8+ days
    SAME_DAY_RETAKE_CAP_DAYS: 2,
    ACTIVE_GAP_CAP_DAYS: 2,
    DELAYED_STRONG_DAYS: 5,           // Strong performance spaced >=24h across 2+ study days
    CONFIRMED_MASTERED_DAYS: 10,      // First confirmed Mastered with spaced retention
    REPEATED_DELAYED_MASTERED_DAYS: 14,
    RELAPSE_LOW_DAYS: 1,
    RELAPSE_MODERATE_DAYS: 2
  }),
  BASE_INTERVALS: Object.freeze({
    WEAK: 1,
    LEARNING: 2,
    IMPROVING: 3,
    STRONG: 5,
    MASTERED: 10
  }),
  WEIGHTS: Object.freeze({
    URGENCY_MAX: 25,
    WEAKNESS_MAX: 30,
    OVERDUE_MAX: 25,
    MASTERY_MAX: 20
  }),
  MASTERY_CONTRIBUTION: Object.freeze({
    WEAK: 20,
    LEARNING: 15,
    IMPROVING: 10,
    STRONG: 5,
    MASTERED: 0
  })
});

// Priority mapping for urgency recommendation rank
const REC_URGENCY_CONTRIB = {
  immediate: 25,
  high: 18,
  medium: 10,
  low: 3
};

// Mastery state order for sorting
const MASTERY_RANK = {
  WEAK: 5,
  LEARNING: 4,
  IMPROVING: 3,
  STRONG: 2,
  MASTERED: 1
};

// Revision type rank for sorting
const TYPE_RANK = {
  CHAPTER_REVIEW: 1,
  MASTERY_MAINTENANCE: 2,
  QUIZ_RETRY: 3,
  TOPIC_REVIEW: 4
};

function toIstDateKey(epochMs) {
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  return new Date(epochMs + istOffsetMs).toISOString().slice(0, 10);
}

function diffIstDays(targetIst, referenceIst) {
  const t = Date.parse(`${targetIst}T00:00:00Z`);
  const r = Date.parse(`${referenceIst}T00:00:00Z`);
  if (!Number.isFinite(t) || !Number.isFinite(r)) return 0;
  return Math.round((t - r) / 86400000);
}

/**
 * Pure function to build the revision queue
 */
function buildRevisionQueue(masteryList, recommendationsList, evaluationTimestamp, options = {}) {
  const evalTime = Number(evaluationTimestamp);
  if (isNaN(evalTime)) {
    throw new Error("evaluationTimestamp must be a valid epoch millisecond number");
  }
  const todayIst = toIstDateKey(evalTime);
  const isChapterAllowed = typeof options?.isChapterAllowed === "function" ? options.isChapterAllowed : null;
  const priorIntervals = options?.priorIntervals && typeof options.priorIntervals === "object" ? options.priorIntervals : {};
  const completedRevisionsByChapter = options?.completedRevisionsByChapter && typeof options.completedRevisionsByChapter === "object"
    ? options.completedRevisionsByChapter
    : {};

  const rawMastery = Array.isArray(masteryList) ? masteryList : [];
  const rawRecs = Array.isArray(recommendationsList) ? recommendationsList : [];

  const candidates = [];

  rawMastery.forEach(m => {
    // NEW state does not generate revision items
    if (m.state === "NEW") return;

    // 1. Deterministic Phase 5.5 spaced-retention scheduling policy
    const P = REVISION_CONFIG.POLICY;
    const latestAcc = Number(m.latestAttemptAccuracy ?? 100);
    const bestAcc = Number(m.bestAttemptAccuracy ?? latestAcc);
    const latestWrong = Number(m.latestAttemptWrong ?? 0);
    const qualMastered = Number(m.qualifyingMasteredAttemptCount ?? m.qualifyingAttempts ?? m.eligibility?.qualifyingMasteredAttemptCount ?? 0);
    const qualDays = Number(m.qualifyingStudyDays ?? m.eligibility?.qualifyingStudyDays ?? 0);
    const qualSpanHours = Number(m.qualifyingSpanHours ?? m.eligibility?.qualifyingSpanHours ?? 0);
    const retentionVerified = Boolean(
      m.retentionVerified ?? m.eligibility?.retentionVerified ?? (qualMastered >= 3 && qualDays >= 2 && qualSpanHours >= 24)
    );
    const sameDayRecovery = Boolean(m.sameDayRecovery);
    const distinctDays = Number(m.distinctAssessmentDays ?? m.eligibility?.distinctAssessmentDays ?? 0);
    const attemptCount = Number(m.attemptCount ?? m.eligibility?.attemptsCompleted ?? 0);
    const activeBlocking = Array.isArray(m.activeConceptGaps)
      ? m.activeConceptGaps
      : Array.isArray(m.blockingWeaknesses)
        ? m.blockingWeaknesses.filter(b => !(b && b.resolvedInLatestAttempt === true && latestAcc >= 85))
        : [];
    const isRelapse = Boolean((m.trend === "declining" && bestAcc >= 90 && latestAcc < 90) || (m.state === "WEAK" && bestAcc >= 90));

    let interval;
    let scheduleReason;
    if (m.state === "WEAK" || latestAcc < 60) {
      interval = isRelapse ? P.RELAPSE_LOW_DAYS : P.BELOW_60_DAYS;
      scheduleReason = isRelapse
        ? `Scheduled ${interval} day after your score dipped so you can stabilize foundational concepts early.`
        : `Scheduled ${interval} day after latest attempt to reinforce foundational accuracy.`;
    } else if (activeBlocking.length > 0) {
      interval = P.ACTIVE_GAP_CAP_DAYS;
      scheduleReason = `Scheduled ${interval} days after latest attempt to review ${activeBlocking.length} active concept ${activeBlocking.length === 1 ? "gap" : "gaps"}.`;
    } else if (latestAcc < 80) {
      interval = P.BAND_60_79_DAYS;
      scheduleReason = `Scheduled ${interval} days out to strengthen concepts before extending revision spacing.`;
    } else if (latestAcc < 90) {
      interval = m.trend === "declining" || isRelapse ? P.BAND_80_89_DECLINING_DAYS : P.BAND_80_89_STABLE_DAYS;
      scheduleReason = m.trend === "declining"
        ? `Kept at ${interval} days because your latest attempt dipped; review missed concepts before spacing further.`
        : `Scheduled ${interval} days out to reach 90%+ consistently across the chapter.`;
    } else if (attemptCount <= 1) {
      interval = P.FIRST_STRONG_90_DAYS;
      scheduleReason = `Scheduled ${interval} days after your strong first attempt to verify initial retention.`;
    } else if (sameDayRecovery || qualDays < 2 || qualSpanHours < 24) {
      interval = P.SAME_DAY_RECOVERY_DAYS;
      scheduleReason = sameDayRecovery
        ? `Great recovery. Revisit these concepts in ${interval} days to check how well you remember them.`
        : `Scheduled ${interval} days out because recent strong attempts were within 24 hours; delayed recall confirms retention.`;
    } else if (m.state === "MASTERED" && retentionVerified) {
      interval = qualDays >= 3 && qualMastered >= 4 ? P.REPEATED_DELAYED_MASTERED_DAYS : P.CONFIRMED_MASTERED_DAYS;
      scheduleReason = `Scheduled ${interval} days out based on confirmed ${m.masteryLabel || "Mastered"} retention across ${qualDays} study days.`;
    } else {
      interval = P.DELAYED_STRONG_DAYS;
      scheduleReason = `Scheduled ${interval} days out based on Strong performance across ${qualDays || distinctDays} study days.`;
    }

    const targetedConceptReviewNeeded = Boolean(activeBlocking.length > 0 || latestWrong > 0);

    // Preserve monotonic interval ONLY when spaced retention was genuinely maintained without decline or active blockers.
    const prevDays = Number(priorIntervals[m.chapterId] ?? m.priorIntervalDays ?? 0);
    if (
      prevDays > 0 &&
      m.trend !== "declining" &&
      m.state !== "WEAK" &&
      activeBlocking.length === 0 &&
      !sameDayRecovery &&
      (retentionVerified || (qualDays >= 2 && qualSpanHours >= 24))
    ) {
      interval = Math.max(interval, prevDays);
    }

    // Hard cap on same-day unverified retakes so repeated rapid attempts never inflate revision spacing.
    if (!retentionVerified && (qualDays < 2 || qualSpanHours < 24 || sameDayRecovery)) {
      interval = Math.min(interval, P.SAME_DAY_RETAKE_CAP_DAYS);
    }

    // Clamp final interval between 1 and 30 days
    interval = Math.max(1, Math.min(30, interval));

    // 3. Compute scheduling timing anchored strictly to qualifying learning events + IST calendar boundaries
    const rawAttemptMs = m.lastAttemptedAt ? Date.parse(m.lastAttemptedAt) : NaN;
    const rawRevisionAt = completedRevisionsByChapter[m.chapterId] || null;
    const rawRevisionMs = rawRevisionAt ? Date.parse(rawRevisionAt) : NaN;
    const anchorEpoch = Number.isFinite(rawAttemptMs) || Number.isFinite(rawRevisionMs)
      ? Math.max(Number.isFinite(rawAttemptMs) ? rawAttemptMs : -Infinity, Number.isFinite(rawRevisionMs) ? rawRevisionMs : -Infinity)
      : evalTime;
    const nextReviewEpoch = anchorEpoch + interval * 86400000;
    const nextReviewAt = new Date(nextReviewEpoch).toISOString();
    const nextReviewDateIst = toIstDateKey(nextReviewEpoch);

    const daysUntilReview = diffIstDays(nextReviewDateIst, todayIst);
    const isDue = nextReviewDateIst <= todayIst;
    const isOverdue = nextReviewDateIst < todayIst;
    const dueStatus = isOverdue ? "OVERDUE" : isDue ? "DUE_TODAY" : "UPCOMING";

    // 4. Map to matching recommendations for revision type and source ids
    const chRecs = rawRecs.filter(r => r.chapterId === m.chapterId);
    
    let revisionType = "MASTERY_MAINTENANCE";
    let topicId = null;
    const sourceIds = [];

    // Prioritize actions: REVISE_CHAPTER > PRACTICE_TOPIC > RETRY_CHAPTER_QUIZ
    const reviseAct = chRecs.find(r => r.actionType === "REVISE_CHAPTER");
    const topicAct = chRecs.find(r => r.actionType === "PRACTICE_TOPIC");
    const retryAct = chRecs.find(r => r.actionType === "RETRY_CHAPTER_QUIZ");

    if (reviseAct) {
      revisionType = "CHAPTER_REVIEW";
      sourceIds.push(reviseAct.id);
    } else if (topicAct) {
      revisionType = "TOPIC_REVIEW";
      topicId = topicAct.topicId;
      sourceIds.push(topicAct.id);
    } else if (retryAct) {
      revisionType = "QUIZ_RETRY";
      sourceIds.push(retryAct.id);
    }

    // 5. Calculate revision Priority Score (0-100)
    // priority = urgencyContribution + weaknessContribution + overdueContribution + masteryContribution
    let urgencyContrib = 0;
    chRecs.forEach(r => {
      const c = REC_URGENCY_CONTRIB[r.urgency] || 0;
      if (c > urgencyContrib) urgencyContrib = c;
    });

    let weaknessContrib = 0;
    if (m.state === "WEAK") {
      weaknessContrib = 30;
    } else if (activeBlocking.length > 0) {
      weaknessContrib = 15;
    }

    let overdueContrib = 0;
    if (isDue) {
      const daysOverdue = Math.max(0, -daysUntilReview);
      overdueContrib = Math.min(25, Math.max(0, daysOverdue * 2.5));
    }

    const masteryContrib = REVISION_CONFIG.MASTERY_CONTRIBUTION[m.state] || 0;

    const rawPriority = urgencyContrib + weaknessContrib + overdueContrib + masteryContrib;
    const priorityScore = Math.round(Math.max(0, Math.min(100, rawPriority)));

    // Derive urgency
    let urgency = "low";
    if (priorityScore >= 80) urgency = "immediate";
    else if (priorityScore >= 60) urgency = "high";
    else if (priorityScore >= 40) urgency = "medium";

    // Stable ID
    const stableId = `revision::${revisionType}::${m.chapterId}::${topicId || "none"}`;

    const reasonCodes = [];
    if (isOverdue) reasonCodes.push("REVIEW_OVERDUE");
    else if (isDue) reasonCodes.push("REVIEW_DUE_TODAY");
    else reasonCodes.push("SCHEDULED_MAINTENANCE");

    if (m.state === "WEAK") reasonCodes.push("WEAKNESS_INTERVENTION");
    if (activeBlocking.length > 0) reasonCodes.push("TOPIC_BLOCKER_REVIEW");

    candidates.push({
      id: stableId,
      chapterId: m.chapterId,
      chapterTitle: m.chapterTitle,
      subject: m.subject,
      masteryState: m.state,
      masteryLevel: m.masteryLevel || m.state,
      trend: m.trend || "insufficient_history",
      masteryScore: m.masteryScore,
      revisionType,
      targetedConceptReviewNeeded,
      retentionVerified,
      distinctAssessmentDays: distinctDays,
      priorityScore,
      urgency,
      reasonCodes,
      scheduledIntervalDays: interval,
      scheduleReason,
      lastAttemptedAt: Number.isFinite(anchorEpoch) ? new Date(anchorEpoch).toISOString() : new Date(evalTime).toISOString(),
      nextReviewAt,
      nextReviewDateIst,
      daysUntilReview,
      isDue,
      isOverdue,
      dueStatus,
      sourceRecommendationIds: sourceIds
    });
  });

  // Deduplicate strictly by ID and chapterId (single active queue schedule per chapter)
  const seenIds = new Set();
  const seenChapters = new Set();
  const uniqueItems = [];
  candidates.forEach(c => {
    if (isChapterAllowed && !isChapterAllowed(c.chapterId, c.subject)) return;
    if (!seenIds.has(c.id) && !seenChapters.has(c.chapterId)) {
      seenIds.add(c.id);
      seenChapters.add(c.chapterId);
      uniqueItems.push(c);
    }
  });

  // Sort queue:
  // 1) isDue true first, 2) priorityScore DESC, 3) nextReviewAt ASC,
  // 4) mastery state deterministic rank DESC, 5) chapterId ASC, 6) revisionType ASC
  const sortedItems = [...uniqueItems].sort((a, b) => {
    const dueDiff = (b.isDue ? 1 : 0) - (a.isDue ? 1 : 0);
    if (dueDiff !== 0) return dueDiff;

    const prioDiff = b.priorityScore - a.priorityScore;
    if (prioDiff !== 0) return prioDiff;

    const timeDiff = Date.parse(a.nextReviewAt) - Date.parse(b.nextReviewAt);
    if (timeDiff !== 0) return timeDiff;

    const masteryDiff = (MASTERY_RANK[a.masteryState] || 0) - (MASTERY_RANK[b.masteryState] || 0);
    if (masteryDiff !== 0) return -masteryDiff; // DESC rank (WEAK first)

    const chDiff = String(a.chapterId).localeCompare(String(b.chapterId));
    if (chDiff !== 0) return chDiff;

    return (TYPE_RANK[a.revisionType] || 99) - (TYPE_RANK[b.revisionType] || 99);
  });

  // Limit to max items
  return sortedItems.slice(0, REVISION_CONFIG.MAX_REVISION_ITEMS);
}

module.exports = {
  REVISION_CONFIG,
  buildRevisionQueue,
  toIstDateKey,
  diffIstDays
};
