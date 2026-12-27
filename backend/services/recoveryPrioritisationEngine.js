/**
 * Unified Deterministic Recovery Prioritisation Engine (Backend)
 *
 * Balances 9 signals rather than naively following only the latest assessment:
 *   1. Full-length mock mistakes
 *   2. Chapter quiz mistakes
 *   3. Recurring conceptual vs repeated single-question errors
 *   4. Assessment recency
 *   5. Independent questions assessed
 *   6. Recovery lifecycle state (avoiding premature clearance on lesson open/guided retry)
 *   7. Due spaced revisions
 *   8. Available learning & quick-mock practice resources
 *   9. Remaining daily study time capacity
 */

const { formatTopicLabel } = require("./topicLabels");
const { normalizeChapterId, normalizeTopicId } = require("./assessmentClassifier");
const { normalizeRegistryChapterId, resolveChapterEntry } = require("./chapterRegistry");
const { RECOVERY_STATES } = require("./recoveryLifecycleService");

function parseMs(ts) {
  if (!ts) return 0;
  const m = Date.parse(ts);
  return Number.isFinite(m) ? m : 0;
}

function hasSource(sourceTypes, target) {
  if (!Array.isArray(sourceTypes)) return false;
  const lower = String(target || "").toLowerCase();
  return sourceTypes.some((s) => String(s || "").toLowerCase() === lower);
}

function buildActionableCoverageGaps({
  skippedTopics = [],
  recoveryMap = {},
  latestMock = null,
  isPro = false,
  weakSubjectsSet = new Set(),
} = {}) {
  const byChapter = new Map();
  let subsequentlyAssessedTopics = 0;

  for (const raw of Array.isArray(skippedTopics) ? skippedTopics : []) {
    if (!raw) continue;
    const chId = normalizeChapterId(normalizeRegistryChapterId(raw.chapterId));
    const topId = normalizeTopicId(raw.topicId, raw.chapterId);
    const key = `${chId}::${topId}`;
    const rec = recoveryMap[key];
    const isAssessedSubsequently = Boolean(rec && rec.answeredByRecoveryCheck);
    if (isAssessedSubsequently) subsequentlyAssessedTopics++;

    const entry = resolveChapterEntry(chId, isPro);
    if (!entry.subject) continue;

    if (!byChapter.has(chId)) {
      byChapter.set(chId, {
        chapterId: chId,
        chapterTitle: raw.chapterTitle || entry.chapterTitle,
        subject: entry.subject,
        skippedCount: 0,
        assessmentSource: hasSource(raw.sourceTypes, "full_mock")
          ? (latestMock?.title || "IAT Full Mock 01")
          : "Recent Assessment",
        lessonRoute: entry.lessonRoute,
        lessonAccessible: entry.lessonAccessible,
        quickMock: entry.quickMock,
        topics: [],
      });
    }
    const group = byChapter.get(chId);
    const cnt = Number(raw.skippedCount || 1);
    group.skippedCount += cnt;
    group.topics.push({
      topicId: topId,
      topicTitle: raw.topicTitle || formatTopicLabel(topId),
      skippedCount: cnt,
      sourceTypes: raw.sourceTypes || [],
      lifecycleStatus: rec?.status || RECOVERY_STATES.UNASSESSED,
      subsequentlyAssessed: isAssessedSubsequently,
    });
  }

  const chapterGroups = Array.from(byChapter.values()).map((grp) => {
    const pendingSkippedInChapter = grp.topics.filter((t) => !t.subsequentlyAssessed).length;
    const hasPractice = grp.quickMock && grp.quickMock.matchType !== "unavailable";
    const subjectBoost = weakSubjectsSet.has(grp.subject) ? 15 : 0;
    const accessBoost = grp.lessonAccessible || grp.quickMock?.accessibleSetCount > 0 ? 10 : 0;
    const priorityScore = (pendingSkippedInChapter || 0) * 10 + (hasPractice ? 12 : 0) + subjectBoost + accessBoost;
    return {
      ...grp,
      priorityScore,
      recommended: false,
    };
  });

  chapterGroups.sort((a, b) =>
    b.priorityScore - a.priorityScore ||
    b.skippedCount - a.skippedCount ||
    a.chapterTitle.localeCompare(b.chapterTitle)
  );

  // Recommend a manageable batch (top 4 chapters) rather than assigning all skipped items simultaneously
  const recommendedCount = Math.min(4, chapterGroups.length);
  for (let i = 0; i < recommendedCount; i++) {
    chapterGroups[i].recommended = true;
  }

  const totalSkippedTopics = chapterGroups.reduce((s, g) => s + g.topics.length, 0);
  const totalSkippedQuestions = chapterGroups.reduce((s, g) => s + g.skippedCount, 0);
  const subsequentlyAssessedQuestions = chapterGroups.reduce(
    (s, g) => s + g.topics.filter((t) => t.subsequentlyAssessed).reduce((ts, t) => ts + Number(t.skippedCount || 1), 0),
    0
  );
  const pendingSkippedQuestions = Math.max(0, totalSkippedQuestions - subsequentlyAssessedQuestions);
  const pendingSkippedTopics = Math.max(0, totalSkippedTopics - subsequentlyAssessedTopics);
  const latestCov = latestMock?.coverage ?? null;
  const latestAcc = latestMock?.accuracy ?? null;

  let guidanceMessage =
    totalSkippedTopics > 0
      ? "Work through the top priority unassessed chapters first using short focused practice sets."
      : "No unassessed syllabus coverage gaps are currently pending.";

  if (totalSkippedTopics > 0 && latestCov !== null && latestCov < 60) {
    const targetCov = Math.min(75, Math.max(60, Math.round(latestCov + 20)));
    const verifiedNote =
      subsequentlyAssessedQuestions > 0
        ? ` (${subsequentlyAssessedQuestions} subsequently verified · ${pendingSkippedQuestions} remaining coverage gap${pendingSkippedQuestions === 1 ? "" : "s"})`
        : "";
    guidanceMessage = `You originally left ${totalSkippedQuestions} questions unattempted${verifiedNote} (current coverage: ${Math.round(latestCov)}%${latestAcc != null ? ` at ${Math.round(latestAcc)}% attempted accuracy` : ""}). Aim to expand coverage toward ${targetCov}% across the priority chapters below while keeping high attempted precision and avoiding random guessing.`;
  }

  return {
    totalSkippedTopics,
    pendingSkippedTopics,
    subsequentlyAssessedTopics,
    totalSkippedQuestions,
    originallySkippedQuestions: totalSkippedQuestions,
    subsequentlyAssessedQuestions,
    pendingSkippedQuestions,
    totalChaptersWithGaps: chapterGroups.length,
    recommendedCount,
    guidanceMessage,
    chapterGroups,
    priorityChapters: chapterGroups.filter((g) => g.recommended),
  };
}

function buildRecoveryIntelligence({
  weakTopics = [],
  skippedTopics = [],
  recentAttempts = [],
  revisionQueue = [],
  latestMock = null,
  mockSubjectBreakdown = [],
  recoveryMap = {},
  remainingMinutesToday = null,
  isPro = false,
  nowMs = Date.now(),
} = {}) {
  const dueByChapter = new Map();
  (Array.isArray(revisionQueue) ? revisionQueue : []).forEach((rev) => {
    if (!rev || !rev.chapterId) return;
    dueByChapter.set(normalizeChapterId(rev.chapterId), rev);
  });

  const latestMockMs = parseMs(latestMock?.completedAt || latestMock?.createdAt);
  const latestQuizMs = (Array.isArray(recentAttempts) ? recentAttempts : []).reduce(
    (mx, r) => Math.max(mx, parseMs(r?.completedAt)),
    0
  );
  const maxRecentMs = Math.max(latestMockMs, latestQuizMs, 1);

  const prioritizedItems = [];
  const weakSubjectsSet = new Set();

  for (const w of Array.isArray(weakTopics) ? weakTopics : []) {
    if (!w || w.historicalOnly || w.isSkippedOnly) continue;
    const chId = normalizeChapterId(normalizeRegistryChapterId(w.chapterId));
    const topId = normalizeTopicId(w.topicId, chId);
    const key = `${chId}::${topId}`;
    const entry = resolveChapterEntry(chId, isPro);
    if (!entry.subject) continue;
    weakSubjectsSet.add(entry.subject);

    const rec = recoveryMap[key] || {};
    const status = rec.status || (w.wrong >= 2 ? RECOVERY_STATES.RECURRING_WEAKNESS : RECOVERY_STATES.NEEDS_REVIEW);
    // Already demonstrated independent recovery — omit from active urgent recovery priorities
    if (status === RECOVERY_STATES.RECOVERY_DEMONSTRATED || status === RECOVERY_STATES.RETENTION_VERIFIED) {
      continue;
    }

    const fromMock = hasSource(w.sourceTypes, "full_mock");
    const fromQuiz = !w.sourceTypes?.length || hasSource(w.sourceTypes, "chapter_quiz");
    const rev = dueByChapter.get(chId);
    const isDueRevision = Boolean(rev && rev.isDue);
    const wrongCount = Number(w.incorrectCount ?? w.wrong ?? 1);
    const distinctQuestions = Number(w.distinctQuestions ?? rec.distinctQuestions ?? 1);
    const repeatedSameQ = wrongCount >= 2 && distinctQuestions <= 1;

    // Balanced multi-signal score
    const itemMs = parseMs(w.latestAssessedAt);
    const recencyHoursDiff = itemMs > 0 ? Math.max(0, (maxRecentMs - itemMs) / 3600000) : 72;
    const recencyScore = Math.max(0, 28 - Math.min(28, recencyHoursDiff * 0.45));
    const mockUrgencyScore = fromMock ? 24 : 0;
    const errorVolumeScore = Math.min(25, wrongCount * 8);
    const independentEvidenceScore = distinctQuestions >= 2 ? 16 : repeatedSameQ ? 12 : 4;
    const revisionDueScore = isDueRevision ? 18 : 0;
    const resourceBonus = entry.quickMock?.matchType !== "unavailable" ? 6 : 0;
    const lifecycleAdjust =
      status === RECOVERY_STATES.GUIDED_RETRY_PASSED
        ? -6
        : status === RECOVERY_STATES.REVISION_COMPLETED
          ? -3
          : status === RECOVERY_STATES.RETENTION_PENDING
            ? -12
            : 0;
    const estimatedMinutes = entry.lessonAccessible ? 15 : 20;
    const fitsRemainingTime = remainingMinutesToday == null || remainingMinutesToday >= estimatedMinutes;
    const timeFitBonus = fitsRemainingTime ? 5 : 0;

    const priorityScore = Math.round(
      mockUrgencyScore +
      errorVolumeScore +
      independentEvidenceScore +
      recencyScore +
      revisionDueScore +
      resourceBonus +
      lifecycleAdjust +
      timeFitBonus
    );

    prioritizedItems.push({
      id: key,
      chapterId: chId,
      chapterTitle: w.chapterTitle || entry.chapterTitle,
      subject: entry.subject,
      topicId: topId,
      topicTitle: w.topicTitle || formatTopicLabel(topId),
      sourceType: fromMock && fromQuiz ? "both" : fromMock ? "full_mock" : "chapter_quiz",
      wrongCount,
      distinctQuestions,
      repeatedSameQuestion: repeatedSameQ,
      lifecycleStatus: status,
      dueRevision: isDueRevision,
      lessonRoute: entry.lessonRoute,
      lessonAccessible: entry.lessonAccessible,
      quickMock: entry.quickMock,
      estimatedMinutes,
      priorityScore,
    });
  }

  prioritizedItems.sort(
    (a, b) => b.priorityScore - a.priorityScore || b.wrongCount - a.wrongCount || a.topicTitle.localeCompare(b.topicTitle)
  );

  // Build deterministic subject-grouped recovery priorities (balancing latest mock errors, older quiz repeats & due revisions)
  const subjectBuckets = new Map();
  for (const item of prioritizedItems) {
    if (!subjectBuckets.has(item.subject)) {
      subjectBuckets.set(item.subject, {
        subject: item.subject,
        maxItemScore: 0,
        mockItems: [],
        quizItems: [],
        dueChapters: new Set(),
        items: [],
      });
    }
    const b = subjectBuckets.get(item.subject);
    b.items.push(item);
    b.maxItemScore = Math.max(b.maxItemScore, item.priorityScore);
    if (item.sourceType === "full_mock" || item.sourceType === "both") b.mockItems.push(item);
    if (item.sourceType === "chapter_quiz" || item.sourceType === "both") b.quizItems.push(item);
    if (item.dueRevision) b.dueChapters.add(item.chapterId);
  }

  // Also include due revisions for subjects with due review even if no active miss (e.g., Math or Chemistry due revision)
  for (const rev of Array.isArray(revisionQueue) ? revisionQueue : []) {
    if (!rev || !rev.isDue || !rev.chapterId) continue;
    const chId = normalizeChapterId(rev.chapterId);
    const entry = resolveChapterEntry(chId, isPro);
    if (!entry.subject) continue;
    if (subjectBuckets.has(entry.subject)) {
      subjectBuckets.get(entry.subject).dueChapters.add(chId);
    }
  }

  const mockSubjectStats = new Map(
    (Array.isArray(mockSubjectBreakdown) ? mockSubjectBreakdown : []).map((s) => [s.subject, s])
  );

  const subjectPriorities = Array.from(subjectBuckets.values()).map((b) => {
    const mockErrCount = b.mockItems.length;
    const quizConceptCount = b.quizItems.filter((it) => !b.mockItems.includes(it)).length;
    const repeatedCount = b.items.filter((it) => it.repeatedSameQuestion || it.wrongCount >= 2).length;
    const hasDue = b.dueChapters.size > 0;
    const mockSubj = mockSubjectStats.get(b.subject);
    const effectiveMockErrors = Math.max(mockErrCount, Number(mockSubj?.wrong || 0));

    // Deterministic subject-level weighting balancing mock error share + recurring concept repeats + due revisions
    const score =
      b.maxItemScore +
      effectiveMockErrors * 20 +
      repeatedCount * 10 +
      (hasDue ? 10 : 0) +
      (mockSubj && typeof mockSubj.accuracy === "number" && mockSubj.accuracy < 70 ? 12 : 0);

    const primaryItem = b.items[0];
    let headline = "";
    const topNames = b.items.slice(0, 3).map((i) => i.topicTitle);
    const conceptPhrase = (n, kind) =>
      n === 1 ? `1 ${kind}` : `${n} ${kind}s`;

    if (effectiveMockErrors > 0 && hasDue) {
      headline = `Recover ${effectiveMockErrors} mock ${effectiveMockErrors === 1 ? "mistake" : "mistakes"} and complete your due chapter revision`;
    } else if (effectiveMockErrors > 0 && quizConceptCount > 0) {
      headline = `Review ${effectiveMockErrors} mock ${effectiveMockErrors === 1 ? "mistake" : "mistakes"} and ${quizConceptCount} earlier quiz concept${quizConceptCount === 1 ? "" : "s"}`;
    } else if (effectiveMockErrors > 0) {
      headline = `Review ${effectiveMockErrors === 1 ? "the concept" : `the ${effectiveMockErrors} concepts`} missed in your latest mock`;
    } else if (repeatedCount > 0) {
      headline = `Strengthen ${conceptPhrase(b.items.length, "repeatedly missed concept")}`;
    } else {
      headline = `Review ${b.items.length} recent assessment concept${b.items.length === 1 ? "" : "s"}`;
    }

    const reasonParts = [];
    if (mockSubj && mockSubj.wrong > 0 && typeof mockSubj.accuracy === "number") {
      reasonParts.push(`${mockSubj.accuracy}% attempted accuracy (${mockSubj.wrong} wrong) in latest mock`);
    }
    if (hasDue) {
      reasonParts.push("spaced chapter revision is due now");
    }
    if (repeatedCount > 0) {
      reasonParts.push(`${repeatedCount} repeated concept ${repeatedCount === 1 ? "miss" : "misses"} across prior attempts`);
    }
    reasonParts.push(`Focus topics: ${topNames.join(", ")}`);

    return {
      subject: b.subject,
      score,
      headline,
      detail: reasonParts.join(" · "),
      mockErrorsCount: mockErrCount,
      quizConceptsCount: quizConceptCount,
      totalActiveConcepts: b.items.length,
      hasDueRevision: hasDue,
      topConcepts: b.items.slice(0, 3),
      primaryChapterId: primaryItem.chapterId,
      primaryChapterTitle: primaryItem.chapterTitle,
      lessonRoute: primaryItem.lessonRoute,
      lessonAccessible: primaryItem.lessonAccessible,
      quickMock: primaryItem.quickMock,
    };
  });

  subjectPriorities.sort(
    (a, b) => b.score - a.score || b.mockErrorsCount - a.mockErrorsCount || a.subject.localeCompare(b.subject)
  );

  const coverageGaps = buildActionableCoverageGaps({
    skippedTopics,
    recoveryMap,
    latestMock,
    isPro,
    weakSubjectsSet,
  });

  const postMockActive = Boolean(latestMock && latestMockMs >= latestQuizMs);

  return {
    postMockActive,
    subjectPriorities,
    prioritizedItems,
    coverageGaps,
  };
}

module.exports = {
  buildRecoveryIntelligence,
  buildActionableCoverageGaps,
};
