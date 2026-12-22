/**
 * SLS Revision Queue Engine — Core Service
 */

const REVISION_CONFIG = Object.freeze({
  VERSION: "1.0",
  MAX_REVISION_ITEMS: 10,
  BASE_INTERVALS: Object.freeze({
    WEAK: 1,
    LEARNING: 2,
    IMPROVING: 3,
    STRONG: 7,
    MASTERED: 14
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

    // 1. Determine base interval (prefer explicit masteryLevel if present, else state)
    const effectiveLevel = m.state;
    let interval = REVISION_CONFIG.BASE_INTERVALS[effectiveLevel] || 2;

    // 2. Apply modifiers in documented fixed order:
    // Modifier 1: Declining Trend (multiply by 0.5)
    if (m.trend === "declining") {
      interval *= 0.5;
    }
    // Modifier 2: Improving Trend (multiply by 1.25)
    else if (m.trend === "improving") {
      interval *= 1.25;
    }

    // Modifier 3: High Evidence (multiply by 1.2)
    if (m.evidenceLevel === "high") {
      interval *= 1.2;
    }

    // Round interval to integer days before applying caps
    interval = Math.round(interval);

    // Modifier 4: Critical/High Weakness (cap at 1 day)
    if (m.state === "WEAK") {
      interval = Math.min(interval, 1);
    }

    // Modifier 5: Active Blocking Topic Weakness (cap at 2 days).
    // Historical topic misses resolved in a strong/clean latest attempt (>=85%) do NOT
    // slash an existing STRONG/MASTERED maintenance horizon back down to 2 days.
    const latestAcc = Number(m.latestAttemptAccuracy ?? 100);
    const latestWrong = Number(m.latestAttemptWrong ?? 0);
    const distinctDays = Number(m.distinctAssessmentDays ?? m.eligibility?.distinctAssessmentDays ?? 0);
    const attemptCount = Number(m.attemptCount ?? m.eligibility?.attemptsCompleted ?? 0);
    const activeBlocking = Array.isArray(m.blockingWeaknesses)
      ? m.blockingWeaknesses.filter(b => !(b && b.resolvedInLatestAttempt === true && latestAcc >= 85))
      : [];
    if (activeBlocking.length > 0) {
      interval = Math.min(interval, 2);
    }

    // Modifier 6: Declining scores (e.g. 18/18 -> 16/18 introducing new mistakes) cannot inflate revision spacing.
    if (m.trend === "declining") {
      interval = Math.min(interval, 2);
    }

    const targetedConceptReviewNeeded = Boolean(activeBlocking.length > 0 || latestWrong > 0);

    // Preserve monotonic interval when mastery improved/maintained cleanly without active blockers
    const prevDays = Number(priorIntervals[m.chapterId] ?? m.priorIntervalDays ?? 0);
    if (
      prevDays > 0 &&
      m.trend !== "declining" &&
      m.state !== "WEAK" &&
      activeBlocking.length === 0
    ) {
      interval = Math.max(interval, prevDays);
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

    const scheduleReason = m.state === "WEAK"
      ? `Scheduled ${interval} day${interval === 1 ? "" : "s"} after latest attempt to reinforce foundational accuracy.`
      : activeBlocking.length > 0
        ? `Scheduled ${interval} day${interval === 1 ? "" : "s"} after latest attempt due to an active concept gap.`
        : m.trend === "declining"
          ? `Kept at ${interval} day${interval === 1 ? "" : "s"} because your latest attempt dipped; review missed concepts before spacing further.`
          : `Scheduled ${interval} day${interval === 1 ? "" : "s"} out based on ${m.masteryLabel || m.state} mastery (${m.trend === "improving" ? "improving" : m.trend || "steady"} trend).`;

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
