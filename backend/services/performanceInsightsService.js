const learningCatalog = require("../data/learningCatalog.json");
const { formatTopicLabel } = require("./topicLabels");
const slsAnalytics = require("./slsAnalytics");
const slsWeaknessEngine = require("./slsWeaknessEngine");
const slsMasteryEngine = require("./slsMasteryEngine");
const slsRecommendationEngine = require("./slsRecommendationEngine");
const slsRevisionEngine = require("./slsRevisionEngine");
const mockAnalytics = require("./mockAnalytics");
const mockLearningActions = require("./mockLearningActions");
const mockRecommendations = require("./mockRecommendations");
const studentActionOrchestrator = require("./studentActionOrchestrator");
const { calculateStudyStreak } = require("./studyStreakEngine");
const { isModuleMetaSession } = require("./lessonModuleProgress");

const HERO_SUBJECTS = ['Physics', 'Chemistry', 'Biology', 'Mathematics'];

/**
 * Pure calculation helper to construct the Performance Insights response.
 * Receives all pre-fetched database records as inputs.
 */
function calculatePerformanceInsights({
  userObj,
  parentAttempts = [],
  rawParentAttempts = null,
  questionAttempts = [],
  mockResults = [],
  pyqResults = [],
  mockQuestionAttempts = [],
  lessonSessions = [],
  revisions = [],
  daysUntilExam = 330,
  examLabel = "IISER IAT 2027",
  currentPhaseId = "FOUNDATION",
  sources = {},
  now = new Date()
}) {
  // 1. Calculate SLS indicators
  let slsAnalyticsRes = null;
  let weaknessRes = null;
  let masteryRes = null;
  let slsRecommendations = [];
  let revisionQueue = [];
  
  if (sources.sls === "available") {
    try {
      slsAnalyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);
      weaknessRes = slsWeaknessEngine.analyzeWeaknesses(slsAnalyticsRes);
      masteryRes = slsMasteryEngine.generateMasteryStates(slsAnalyticsRes, weaknessRes, parentAttempts, learningCatalog);
      slsRecommendations = slsRecommendationEngine.generateRecommendations(slsAnalyticsRes, weaknessRes, learningCatalog)?.recommendations || [];
      const completedRevisionsByChapter = {};
      (Array.isArray(revisions) ? revisions : []).forEach(r => {
        if (!r || !r.chapter_id || r.status !== "completed") return;
        const ts = r.completed_at || r.started_at || r.created_at;
        if (!ts) return;
        const prev = completedRevisionsByChapter[r.chapter_id];
        if (!prev || Date.parse(ts) > Date.parse(prev)) completedRevisionsByChapter[r.chapter_id] = ts;
      });
      revisionQueue = slsRevisionEngine.buildRevisionQueue(
        masteryRes.mastery,
        slsRecommendations,
        Date.now(),
        { completedRevisionsByChapter }
      );
    } catch (err) {
      console.error("[PerformanceInsightsService] SLS engine error:", err);
      sources.sls = "error";
    }
  }

  // Separate real assessment mocks (full mocks + quick mocks) from lesson_* marker rows
  const isQuickMockId = (id) => id === 'quick_mock' || String(id || '').startsWith('qm_');

  const realMockResults = (mockResults || []).filter(r =>
    r &&
    r.mock_title !== 'SMART_LESSON' &&
    !(r.mock_id && r.mock_id.startsWith('lesson_')) &&
    !(r.mock_id && r.mock_id.startsWith('pyq_')) &&
    !isQuickMockId(r.mock_id)
  );
  const realMockQuestionAttempts = (mockQuestionAttempts || []).filter(mq =>
    mq &&
    !(mq.mock_id && mq.mock_id.startsWith('lesson_')) &&
    !(mq.mock_id && mq.mock_id.startsWith('pyq_')) &&
    !isQuickMockId(mq.mock_id)
  );

  // 2. Calculate Mock indicators
  let mockAnalyticsRes = null;
  let mockLearningActionsRes = [];
  let mockRecs = null;

  if (sources.mock === "available") {
    try {
      mockAnalyticsRes = mockAnalytics.calculateAnalytics(realMockResults, realMockQuestionAttempts);
      mockLearningActionsRes = mockLearningActions.calculateLearningActions(realMockQuestionAttempts)?.learningActions || [];
      mockRecs = mockRecommendations.calculateMockRecommendations({
        results: realMockResults,
        attempts: realMockQuestionAttempts,
        analytics: mockAnalyticsRes,
        learningActions: mockLearningActionsRes
      });
    } catch (err) {
      console.error("[PerformanceInsightsService] Mock engine error:", err);
      sources.mock = "error";
    }
  }

  // 3. Build Action Plan
  let actionPlan = null;
  try {
    actionPlan = studentActionOrchestrator.buildStudentActionPlan({
      slsRecommendations,
      revisionQueue,
      mockRecommendations: mockRecs,
      mockLearningActions: mockLearningActionsRes,
      slsMastery: masteryRes?.mastery || [],
      activeLessons: lessonSessions,
      mockAttemptsCount: realMockResults.length,
      evidence: {
        quizAttempts: parentAttempts,
        mockResults: realMockResults,
        lessonSessions,
        revisions
      }
    });
  } catch (err) {
    console.error("[PerformanceInsightsService] Orchestration error:", err);
    sources.orchestrator = "error";
  }

  // 4. Questions Solved definition: unique answered chapter quiz / PYQ / mock questions (excludes explicit skips)
  const isAnsweredRow = (q) => q && q.question_id && q.selected_answer !== null && q.selected_answer !== -1;
  const uniqueSlsQuestions = new Set(questionAttempts.filter(isAnsweredRow).map(q => `${q.chapter_id || 'ch'}_${q.question_id}`));
  const uniqueMockQuestions = new Set(mockQuestionAttempts.filter(q => isAnsweredRow(q) && !isQuickMockId(q.mock_id)).map(q => `${q.mock_id || q.mock_title || 'mock'}_${q.question_id}`));
  const questionsSolved = uniqueSlsQuestions.size + uniqueMockQuestions.size;

  // 5. Canonical Streak Engine (shared Asia/Kolkata engine across Dashboard & Performance)
  const streakInfo = calculateStudyStreak({
    mockResults: [...(Array.isArray(mockResults) ? mockResults : []), ...(Array.isArray(pyqResults) ? pyqResults : [])],
    parentAttempts: Array.isArray(rawParentAttempts) ? rawParentAttempts : parentAttempts,
    lessonSessions,
    revisions,
    now
  });
  const streak_days = streakInfo.currentStreak;

  // 6. Lesson completions map (normalize away any 'lesson_' prefix so it matches learningCatalog chapterId)
  const completedSet = new Set();
  lessonSessions.forEach(l => {
    if (!l || isModuleMetaSession(l)) return;
    if (l.status === 'completed' || l.status === undefined) {
      const id = String(l.chapter_id || l.id || '').replace(/^lesson_/, '');
      if (id) completedSet.add(id);
    }
  });
  mockResults.forEach(r => {
    if (r.mock_title === 'SMART_LESSON' || (r.mock_id && r.mock_id.startsWith('lesson_'))) {
      const id = String(r.mock_id || '').replace(/^lesson_/, '');
      if (id) completedSet.add(id);
    }
  });

  const lessonsCompleted = { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 };
  const lessonsTotal = { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 };
  const catalogArray = Object.values(learningCatalog || {});
  
  catalogArray.forEach(lesson => {
    const subject = lesson.subject;
    if (lessonsTotal[subject] !== undefined) {
      lessonsTotal[subject]++;
      if (completedSet.has(lesson.chapterId)) {
        lessonsCompleted[subject]++;
      }
    }
  });

  const subjectMap = {};
  HERO_SUBJECTS.forEach(s => {
    const total = lessonsTotal[s] || 1;
    const done = lessonsCompleted[s] || 0;
    subjectMap[s] = Math.round((done / total) * 100);
  });

  // 7. Readiness (Evidence-aware State Model A–E: never inflate overall IAT readiness from 1 chapter quiz)
  let totalCorrectQuizzes = 0;
  let totalAnsweredQuizzes = 0;
  const assessedQuizChapters = new Set();
  const assessedSubjectsSet = new Set();

  parentAttempts.forEach(pa => {
    const corr = pa.correct_answers || pa.correct || 0;
    const wrong = pa.wrong_answers || pa.wrong || 0;
    const answered = corr + wrong;
    totalCorrectQuizzes += corr;
    totalAnsweredQuizzes += answered;
    if (pa.chapter_id) assessedQuizChapters.add(String(pa.chapter_id).replace(/^lesson_/, ''));
    if (pa.subject && answered > 0) {
      const normSubj = String(pa.subject).trim().toLowerCase();
      const matched = HERO_SUBJECTS.find(s => s.toLowerCase() === normSubj);
      if (matched) assessedSubjectsSet.add(matched);
    }
  });

  const quizAccuracy = totalAnsweredQuizzes > 0 ? (totalCorrectQuizzes / totalAnsweredQuizzes) * 100 : null;
  const lessonReadiness = HERO_SUBJECTS.reduce((sum, s) => sum + (subjectMap[s] ?? 0), 0) / HERO_SUBJECTS.length;
  const readinessMocks = realMockResults;

  mockQuestionAttempts.forEach(mq => {
    if (mq.selected_answer === null || mq.selected_answer === undefined || mq.selected_answer === -1) return;
    const subjRaw = String(mq.subject || '').trim().toLowerCase();
    const matched = HERO_SUBJECTS.find(s => s.toLowerCase() === subjRaw);
    if (matched) assessedSubjectsSet.add(matched);
  });

  const totalCatalogChapters = Math.max(1, catalogArray.length || 78);
  const completedLessonsTotal = completedSet.size;
  const syllabusCoverageWeight = Math.min(1, assessedQuizChapters.size / Math.max(12, Math.round(totalCatalogChapters * 0.25)));
  const subjectBreadthFactor = assessedSubjectsSet.size > 0 ? assessedSubjectsSet.size / HERO_SUBJECTS.length : 0;

  let readinessState = 'NO_ACTIVITY';
  let readinessScore = 0;

  if (readinessMocks.length >= 2) {
    readinessState = 'ESTABLISHED_ASSESSMENT_HISTORY';
  } else if (readinessMocks.length === 1) {
    readinessState = 'FIRST_FULL_MOCK';
  } else if (parentAttempts.length > 0 || totalAnsweredQuizzes > 0) {
    readinessState = 'LIMITED_ASSESSMENT_EVIDENCE';
  } else if (completedLessonsTotal > 0 || lessonReadiness > 0) {
    readinessState = 'LEARNING_STARTED';
  }

  if (readinessMocks.length > 0) {
    const latestMock = readinessMocks[readinessMocks.length - 1];
    const answered = (latestMock.correct || 0) + (latestMock.wrong || 0);
    const latestMockAccuracy = answered > 0 ? (latestMock.correct / answered) * 100 : 0;

    const avgMockAccuracy = readinessMocks.reduce((sum, r) => {
      const ans = (r.correct || 0) + (r.wrong || 0);
      const acc = ans > 0 ? ((r.correct || 0) / ans) * 100 : 0;
      return sum + acc;
    }, 0) / readinessMocks.length;

    const coverageWeightedQuiz = quizAccuracy !== null
      ? quizAccuracy * syllabusCoverageWeight * Math.max(0.25, subjectBreadthFactor)
      : lessonReadiness;
    const baselineFoundation = quizAccuracy !== null ? Math.max(lessonReadiness, coverageWeightedQuiz) : lessonReadiness;

    // Composite readiness: 50% latest mock accuracy, 30% average mock accuracy, 20% foundation coverage
    readinessScore = Math.round(latestMockAccuracy * 0.5 + avgMockAccuracy * 0.3 + baselineFoundation * 0.2);
  } else if (readinessState === 'LIMITED_ASSESSMENT_EVIDENCE') {
    // State C: Chapter quiz evidence only (0 full mocks) — keep bounded below 25 and never report single-quiz accuracy as overall IAT readiness
    const earlyQuizSignal = quizAccuracy !== null
      ? quizAccuracy * syllabusCoverageWeight * Math.max(0.25, subjectBreadthFactor) * 0.25
      : 0;
    readinessScore = Math.min(25, Math.max(completedLessonsTotal > 0 ? 1 : 0, Math.round(lessonReadiness * 0.6 + earlyQuizSignal)));
  } else if (readinessState === 'LEARNING_STARTED') {
    readinessScore = Math.max(1, Math.round(lessonReadiness));
  } else {
    readinessScore = 0;
  }

  const isEstimateAvailable = readinessMocks.length > 0;
  const isProvisional = readinessMocks.length === 1;
  const readinessLabelMap = {
    NO_ACTIVITY: 'No activity recorded yet',
    LEARNING_STARTED: 'Learning started · Assessment needed',
    LIMITED_ASSESSMENT_EVIDENCE: 'Chapter quiz completed · Full mock needed',
    FIRST_FULL_MOCK: 'Provisional estimate · 1 full mock',
    ESTABLISHED_ASSESSMENT_HISTORY: 'Established readiness estimate'
  };
  const readinessStateLabel = readinessLabelMap[readinessState];

  // 8. Subject Performance (aggregates answered questions across chapter quizzes, PYQs, Full Mocks and Quick Mocks; excludes skips)
  const chapterSubjectLookup = {};
  catalogArray.forEach(l => {
    if (l && l.chapterId && l.subject) {
      chapterSubjectLookup[l.chapterId] = l.subject;
    }
  });

  const combinedQuestionAttempts = [...questionAttempts, ...realMockQuestionAttempts];

  const subjectPerformance = HERO_SUBJECTS.map(subj => {
    const subjectLessons = catalogArray.filter(l => l.subject === subj);
    const subjectLessonIds = new Set(subjectLessons.map(l => l.chapterId || l.id).filter(Boolean));
    const subjAttempts = parentAttempts.filter(pa => pa && (pa.subject === subj || (pa.chapter_id && subjectLessonIds.has(pa.chapter_id))));
    const subjQuestionRows = combinedQuestionAttempts.filter(qa => {
      if (!qa) return false;
      const resolvedSubj = qa.subject || (qa.chapter_id && chapterSubjectLookup[qa.chapter_id]);
      return resolvedSubj === subj || (qa.chapter_id && subjectLessonIds.has(qa.chapter_id));
    });

    let answeredCount = 0;
    let correctCount = 0;
    subjQuestionRows.forEach(qa => {
      const isAnswered = qa.selected_answer !== null && qa.selected_answer !== undefined && qa.selected_answer !== -1;
      if (isAnswered) {
        answeredCount++;
        if (qa.is_correct) correctCount++;
      }
    });

    let score = 0;
    let status = 'NO EVIDENCE';
    const subjectMastery = (masteryRes?.mastery || []).filter(m => m.subject === subj);
    const attemptedChapters = subjectMastery.filter(m => m.attemptCount > 0).length;
    const masteredChapters = subjectMastery.filter(m => m.state === 'MASTERED' || m.state === 'STRONG').length;

    if (answeredCount > 0) {
      score = Math.round((correctCount / answeredCount) * 100);
      if (score >= 75) status = 'STRONG';
      else if (score >= 50) status = 'DEVELOPING';
      else status = 'NEEDS ATTENTION';
    } else if (subjAttempts.length > 0) {
      const totalCorrect = subjAttempts.reduce((sum, a) => sum + (a.correct_answers || a.correct || 0), 0);
      const totalAnsweredParent = subjAttempts.reduce((sum, a) => sum + (a.correct_answers || a.correct || 0) + (a.wrong_answers || a.wrong || 0), 0);
      if (totalAnsweredParent > 0) {
        score = Math.round((totalCorrect / totalAnsweredParent) * 100);
        if (score >= 75) status = 'STRONG';
        else if (score >= 50) status = 'DEVELOPING';
        else status = 'NEEDS ATTENTION';
      } else {
        score = subjectMap[subj] || 0;
        status = score > 0 ? 'BUILDING EVIDENCE' : 'NO EVIDENCE';
      }
    } else {
      score = subjectMap[subj] || 0;
      status = score > 0 ? 'BUILDING EVIDENCE' : 'NO EVIDENCE';
    }

    return {
      name: subj,
      score,
      status,
      attemptedChapters,
      masteredChapters
    };
  });

  // 9. Improvement Opportunities (exclude clean high-scoring chapters lacking repeated attempts — those belong in buildingConsistency)
  const isCleanInitialChapter = (m) =>
    (m.state === 'LEARNING' || m.state === 'IMPROVING') &&
    (m.latestAttemptAccuracy ?? 0) >= 85 &&
    (!Array.isArray(m.blockingWeaknesses) || m.blockingWeaknesses.length === 0) &&
    m.trend !== 'declining';

  const improvementOpportunities = (masteryRes?.mastery || [])
    .filter(m => m.attemptCount > 0 && !isCleanInitialChapter(m) && (m.state === 'WEAK' || m.state === 'LEARNING' || m.masteryScore < 60))
    .sort((a, b) => a.masteryScore - b.masteryScore)
    .slice(0, 3)
    .map(m => {
      let severity = 'MEDIUM';
      if (m.masteryScore < 40) severity = 'CRITICAL';
      else if (m.masteryScore < 55) severity = 'HIGH';
      
      return {
        chapterId: m.chapterId,
        chapterTitle: m.chapterTitle,
        subject: m.subject,
        score: m.masteryScore,
        severity,
        reason: `Accuracy at ${m.latestAttemptAccuracy}% across ${m.attemptCount} assessment attempts.`
      };
    });

  // 10. Performance Trend (Combine real mock results & quiz attempts chronologically)
  const trendPoints = [];
  // Mock test points (excluding lesson_* marker rows)
  realMockResults.forEach((mr, idx) => {
    const mrAnswered = (mr.correct || 0) + (mr.wrong || 0);
    trendPoints.push({
      name: mr.mock_title || `Mock #${idx + 1}`,
      accuracy: mrAnswered > 0 ? Math.round(((mr.correct || 0) / mrAnswered) * 100) : 0,
      date: new Date(mr.created_at).getTime(),
      type: 'Mock'
    });
  });
  // Quiz points (only if mocks are few)
  if (realMockResults.length < 5) {
    parentAttempts.forEach(pa => {
      if (!pa) return;
      const matched = catalogArray.find(c => (c.chapterId || c.id) === pa.chapter_id);
      const rawTitle = matched?.chapterTitle || matched?.title || pa.chapter_id || pa.subject || "Practice Quiz";
      const chapterTitle = String(rawTitle);
      const dateVal = pa.created_at || pa.started_at;
      const parsedDate = dateVal ? new Date(dateVal).getTime() : Date.now();
      trendPoints.push({
        name: chapterTitle.length > 12 ? chapterTitle.substring(0, 12) + "..." : chapterTitle,
        accuracy: typeof pa.accuracy === 'number' && !isNaN(pa.accuracy) ? pa.accuracy : 0,
        date: isNaN(parsedDate) ? Date.now() : parsedDate,
        type: 'Quiz'
      });
    });
  }

  // Sort chronologically and limit to 10 points
  const sortedPoints = trendPoints
    .filter(pt => pt && !isNaN(pt.date))
    .sort((a, b) => a.date - b.date)
    .slice(-10)
    .map(pt => ({
      name: new Date(pt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      accuracy: typeof pt.accuracy === 'number' && !isNaN(pt.accuracy) ? pt.accuracy : 0,
      type: pt.type
    }));

  let trendDirection = 'INSUFFICIENT_DATA';
  if (sortedPoints.length >= 2) {
    const half = Math.max(1, Math.floor(sortedPoints.length / 2));
    const firstHalfAvg = sortedPoints.slice(0, half).reduce((s, m) => s + m.accuracy, 0) / half;
    const secondHalfAvg = sortedPoints.slice(-half).reduce((s, m) => s + m.accuracy, 0) / half;
    const diff = secondHalfAvg - firstHalfAvg;
    
    if (diff >= 3) trendDirection = 'IMPROVING';
    else if (diff <= -3) trendDirection = 'DECLINING';
    else trendDirection = 'STABLE';
  }

  // 11. Weak / Building Consistency / Strong Chapters + single-attempt missed concepts cleanly separated
  const revisionByChapter = new Map(
    (Array.isArray(revisionQueue) ? revisionQueue : [])
      .filter(r => r && r.chapterId)
      .map(r => [r.chapterId, r])
  );

  const weakTopics = (masteryRes?.mastery || [])
    .filter(m => m.attemptCount > 0 && (m.state === 'WEAK' || ((m.state === 'LEARNING' || m.state === 'IMPROVING') && !isCleanInitialChapter(m))))
    .sort((a, b) => (a.latestAttemptAccuracy ?? 0) - (b.latestAttemptAccuracy ?? 0) || (a.masteryScore ?? 0) - (b.masteryScore ?? 0) || (b.attemptCount ?? 0) - (a.attemptCount ?? 0))
    .slice(0, 3)
    .map(m => ({
      chapterId: m.chapterId,
      topic: m.chapterTitle,
      accuracy: `${Math.round(Number(m.latestAttemptAccuracy) || 0)}%`,
      masteryScore: Math.round(Number(m.masteryScore) || 0),
      masteryState: m.state,
      masteryLabel: m.displayLabel || m.masteryLabel || 'Needs review',
      attempts: m.attemptCount
    }));

  const buildingConsistency = (masteryRes?.mastery || [])
    .filter(m => m.attemptCount > 0 && isCleanInitialChapter(m))
    .sort((a, b) => (b.latestAttemptAccuracy ?? 0) - (a.latestAttemptAccuracy ?? 0) || (b.masteryScore ?? 0) - (a.masteryScore ?? 0))
    .slice(0, 4)
    .map(m => {
      const rev = revisionByChapter.get(m.chapterId) || null;
      return {
        chapterId: m.chapterId,
        topic: m.chapterTitle,
        subject: m.subject,
        accuracy: `${Math.round(Number(m.latestAttemptAccuracy) || 0)}%`,
        latestAccuracy: Math.round(Number(m.latestAttemptAccuracy) || 0),
        masteryScore: Math.round(Number(m.masteryScore) || 0),
        masteryState: m.state,
        masteryLabel: m.displayLabel || m.masteryLabel || 'Strong first attempt',
        evidenceTier: m.evidenceTier || 'initial',
        attempts: m.attemptCount,
        uniqueQuestions: m.uniqueQuestionsAttempted ?? 0,
        explanation: m.canonicalInterpretation?.explanation || 'Strong initial attempt. A follow-up assessment after revision will help confirm retention.',
        nextRevisionAt: rev?.nextReviewAt || null,
        nextRevisionDateIst: rev?.nextReviewDateIst || null,
        dueStatus: rev?.dueStatus || null
      };
    });

  const weakConcepts = (weaknessRes?.weaknessAnalysis?.conceptsToRevisit || [])
    .slice(0, 4)
    .map(t => ({
      chapterId: t.chapterId,
      chapterTitle: t.chapterTitle || learningCatalog[t.chapterId]?.chapterTitle || t.chapterId,
      topicId: t.topicId,
      topic: t.topicTitle || formatTopicLabel(t.topicId),
      accuracy: `${Math.round(t.accuracy ?? 0)}%`,
      missedCount: t.incorrectCount ?? t.wrong ?? 1,
      questionCount: t.questionsAttempted ?? t.questionCount ?? 1,
      historicalOnly: Boolean(t.historicalOnly || t.resolvedInLatestAttempt)
    }));
    
  const strongTopics = (masteryRes?.mastery || [])
    .filter(m => m.attemptCount > 0 && (m.state === 'MASTERED' || m.state === 'STRONG'))
    .sort((a, b) => (b.masteryScore ?? 0) - (a.masteryScore ?? 0) || (b.latestAttemptAccuracy ?? 0) - (a.latestAttemptAccuracy ?? 0))
    .slice(0, 3)
    .map(m => {
      const rev = revisionByChapter.get(m.chapterId) || null;
      return {
        chapterId: m.chapterId,
        topic: m.chapterTitle,
        subject: m.subject,
        accuracy: `${Math.round(Number(m.latestAttemptAccuracy) || 0)}%`,
        masteryScore: Math.round(Number(m.masteryScore) || 0),
        masteryState: m.state,
        masteryLabel: m.displayLabel || m.masteryLabel || 'Strong',
        cumulativeAccuracy: Math.round(Number(m.weightedAccuracy) || 0),
        attempts: m.attemptCount,
        nextRevisionAt: rev?.nextReviewAt || null,
        nextRevisionDateIst: rev?.nextReviewDateIst || null
      };
    });

  // 12. Latest Mock
  const latestMockObj = realMockResults.length > 0 ? realMockResults[realMockResults.length - 1] : null;

  // 13. Deterministic Key Insights
  const insights = [];
  const mathPerf = subjectPerformance.find(s => s.name === 'Mathematics');
  const bioPerf = subjectPerformance.find(s => s.name === 'Biology');
  if (streak_days >= 3) {
    insights.push({
      type: "HABIT",
      message: `Consistent study habit active! Current learning streak at ${streak_days} days.`,
      evidenceSource: "STUDY_STREAK"
    });
  }
  if (mathPerf && mathPerf.score < 50 && mathPerf.status !== 'NO EVIDENCE') {
    insights.push({
      type: "WARNING",
      message: "Mathematics accuracy is currently below target thresholds. Focus on recommended learning actions.",
      evidenceSource: "SUBJECT_PERFORMANCE"
    });
  }
  if (bioPerf && bioPerf.score >= 75) {
    insights.push({
      type: "STRENGTH",
      message: "Strong performance detected in Biology. Keep solving PYQs to maintain active recall.",
      evidenceSource: "SUBJECT_PERFORMANCE"
    });
  }
  if (realMockResults.length >= 2) {
    const prev = realMockResults[realMockResults.length - 2];
    const cur = realMockResults[realMockResults.length - 1];
    if (cur.score > prev.score) {
      insights.push({
        type: "IMPROVEMENT",
        message: `Your latest mock score of ${cur.score} represents an improvement over your previous test score (${prev.score}).`,
        evidenceSource: "MOCK_RESULTS"
      });
    }
  }
  if (insights.length === 0) {
    insights.push({
      type: "ONBOARDING",
      message: "Complete more chapter quizzes and practice mocks to unlock personalized study insights.",
      evidenceSource: "SYSTEM_INITIALIZATION"
    });
  }

  // 14. Gated/locked properties based on evidence count
  const totalMocksCompleted = realMockResults.length;
  const evidenceLevel =
    totalMocksCompleted >= 2
      ? 'SUFFICIENT'
      : totalMocksCompleted === 1 && totalAnsweredQuizzes + mockQuestionAttempts.length >= 20
        ? 'PROVISIONAL'
        : 'BUILDING_EVIDENCE';

  return {
    overview: {
      readiness: readinessScore,
      readinessState,
      questionsSolved,
      distinctQuestionsAttempted: slsAnalyticsRes?.analytics?.overall?.distinctQuestionsAttempted ?? questionsSolved,
      totalResponses: slsAnalyticsRes?.analytics?.overall?.totalQuestionsAttempted ?? 0,
      aggregateQuizAccuracy: slsAnalyticsRes?.analytics?.overall?.overallAccuracy ?? null,
      mocksCompleted: totalMocksCompleted,
      chapterQuizzesCompleted: parentAttempts.length,
      quizAccuracy: quizAccuracy !== null ? Math.round(quizAccuracy) : null,
      studyStreak: streak_days,
      streak: {
        currentStreak: streakInfo.currentStreak,
        longestStreak: streakInfo.longestStreak,
        lastQualifyingActivityDate: streakInfo.lastQualifyingActivityDate,
        hasStudiedToday: streakInfo.hasStudiedToday,
        timezone: streakInfo.timezone
      }
    },
    readiness: {
      current: readinessScore,
      target: 85,
      status: readinessScore >= 75 ? 'STRONG' : readinessScore >= 50 ? 'ON_TRACK' : 'BUILDING_EVIDENCE',
      gap: Math.max(0, 85 - readinessScore),
      evidenceLevel,
      state: readinessState,
      label: readinessStateLabel,
      isEstimateAvailable,
      isProvisional,
      mocksCompleted: totalMocksCompleted,
      chapterQuizzesCompleted: parentAttempts.length,
      assessedChaptersCount: assessedQuizChapters.size,
      assessedSubjectsCount: assessedSubjectsSet.size,
      quizAccuracy: quizAccuracy !== null ? Math.round(quizAccuracy) : null
    },
    subjectPerformance,
    performanceTrend: {
      dataPoints: sortedPoints,
      direction: trendDirection
    },
    latestMock: latestMockObj ? {
      id: latestMockObj.id,
      title: latestMockObj.mock_title,
      score: latestMockObj.score,
      correct: latestMockObj.correct,
      wrong: latestMockObj.wrong,
      totalQuestions: latestMockObj.total_questions,
      created_at: latestMockObj.created_at
    } : null,
    improvementOpportunities,
    weakTopics,
    buildingConsistency,
    weakConcepts,
    strongTopics,
    targetTracker: {
      targetExam: examLabel,
      examDate: "7 June 2027",
      daysRemaining: daysUntilExam,
      currentPhaseId,
      currentReadiness: readinessScore,
      evidenceQuality: evidenceLevel
    },
    insights,
    recommendedActions: actionPlan ? {
      primaryAction: actionPlan.primaryAction,
      secondaryActions: actionPlan.secondaryActions || []
    } : null,
    generatedAt: new Date().toISOString(),
    sourceAvailability: {
      lessons: sources.lessonSessions,
      quizzes: sources.sls,
      mocks: sources.mock,
      sls: sources.sls,
      orchestrator: sources.orchestrator || "available"
    }
  };
}

module.exports = { calculatePerformanceInsights };
