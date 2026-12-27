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
const { buildCanonicalPyqSummary } = require("./weeklyGoalProgress");
const { isModuleMetaSession } = require("./lessonModuleProgress");
const { resolveChapterEntry } = require("./chapterRegistry");
const {
  RECOVERY_STATES,
  resolveConceptRecoveryMap,
} = require("./recoveryLifecycleService");
const { buildRecoveryIntelligence } = require("./recoveryPrioritisationEngine");
const {
  ASSESSMENT_TYPES,
  isFullMockResult,
  isChapterQuizAttempt,
  normalizeChapterId,
  normalizeTopicId,
  computeIatMarks,
} = require("./assessmentClassifier");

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
  recoveryEvents = [],
  isPro: explicitIsPro = null,
  daysUntilExam = 330,
  examLabel = "IISER IAT 2027",
  currentPhaseId = "FOUNDATION",
  sources = {},
  now = new Date()
}) {
  // Separate real assessment mocks (Full Mocks ONLY) from Quick Mocks, Smart Lesson markers, and PYQs
  const isQuickMockId = (id) => id === 'quick_mock' || String(id || '').startsWith('qm_');

  const realMockResults = (mockResults || []).filter(isFullMockResult);
  const mockDateById = new Map(
    realMockResults.filter(r => r && r.id).map(r => [r.id, r.created_at])
  );
  const realMockQuestionAttempts = (mockQuestionAttempts || [])
    .filter(mq =>
      mq &&
      !(mq.mock_id && String(mq.mock_id).startsWith('lesson_')) &&
      !(mq.mock_id && String(mq.mock_id).startsWith('pyq_')) &&
      !isQuickMockId(mq.mock_id)
    )
    .map(mq => ({
      ...mq,
      chapter_id: normalizeChapterId(mq.chapter_id, mq.mock_id),
      topic_id: normalizeTopicId(mq.topic_id, mq.chapter_id, mq.mock_id),
      source_type: ASSESSMENT_TYPES.FULL_MOCK,
      answered_at: mq.answered_at || mq.created_at || mockDateById.get(mq.mock_result_id) || null,
    }));

  // Genuine CHAPTER_QUIZ attempts ONLY (Full Mocks NEVER increment chapterQuizzesCompleted or fake chapter mastery)
  const genuineQuizParents = (Array.isArray(parentAttempts) ? parentAttempts : []).filter(isChapterQuizAttempt);
  const topicEvidenceQuestions = [
    ...(Array.isArray(questionAttempts) ? questionAttempts : []).map(q => ({
      ...q,
      chapter_id: normalizeChapterId(q.chapter_id),
      topic_id: normalizeTopicId(q.topic_id, q.chapter_id),
      source_type: q.source_type || ASSESSMENT_TYPES.CHAPTER_QUIZ,
    })),
    ...realMockQuestionAttempts.map(mq => ({
      id: mq.id || `sim_q_${mq.question_id}_${mq.mock_result_id}`,
      quiz_attempt_id: mq.mock_result_id,
      mock_result_id: mq.mock_result_id,
      mock_id: mq.mock_id,
      chapter_id: mq.chapter_id,
      topic_id: mq.topic_id,
      subject: mq.subject,
      question_id: mq.question_id,
      difficulty: mq.difficulty,
      selected_answer: mq.selected_answer,
      correct_answer: mq.correct_answer,
      is_correct: mq.is_correct,
      time_taken_seconds: mq.time_taken_seconds || 0,
      estimated_time_seconds: mq.estimated_time_seconds || 0,
      question_order: mq.question_order || 1,
      answered_at: mq.answered_at || mq.created_at || null,
      source_type: ASSESSMENT_TYPES.FULL_MOCK,
    })),
  ];

  // 1. Calculate SLS indicators (topics include chapter quizzes + answered Full Mock evidence; mastery uses genuineQuizParents)
  let slsAnalyticsRes = null;
  let weaknessRes = null;
  let masteryRes = null;
  let slsRecommendations = [];
  let revisionQueue = [];

  if (sources.sls === "available" || realMockQuestionAttempts.length > 0) {
    try {
      slsAnalyticsRes = slsAnalytics.aggregateMetrics(genuineQuizParents, topicEvidenceQuestions);
      weaknessRes = slsWeaknessEngine.analyzeWeaknesses(slsAnalyticsRes);
      masteryRes = slsMasteryEngine.generateMasteryStates(slsAnalyticsRes, weaknessRes, genuineQuizParents, learningCatalog);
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
      if (sources.sls === "available") sources.sls = "error";
    }
  }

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
        quizAttempts: genuineQuizParents,
        mockResults: realMockResults,
        lessonSessions,
        revisions
      }
    });
  } catch (err) {
    console.error("[PerformanceInsightsService] Orchestration error:", err);
    sources.orchestrator = "error";
  }

  // 4. Questions Attempted definition: unique answered chapter quiz / PYQ / mock questions (excludes explicit skips & Quick Mocks)
  // JSON field `questionsSolved` is retained alongside `questionsAttempted` for backward API compatibility.
  const isAnsweredRow = (q) => q && q.question_id && q.selected_answer !== null && q.selected_answer !== undefined && Number(q.selected_answer) >= 0;
  const answeredSlsRows = questionAttempts.filter(isAnsweredRow);
  const answeredMockRows = mockQuestionAttempts.filter(q => isAnsweredRow(q) && !isQuickMockId(q.mock_id));
  const uniqueSlsQuestions = new Set(answeredSlsRows.map(q => `${q.chapter_id || 'ch'}_${q.question_id}`));
  const uniqueMockQuestions = new Set(answeredMockRows.map(q => `${q.mock_id || q.mock_title || 'mock'}_${q.question_id}`));
  const questionsSolved = uniqueSlsQuestions.size + uniqueMockQuestions.size;

  const uniqueSlsSeenQuestions = new Set(questionAttempts.filter(q => q && q.question_id).map(q => `${q.chapter_id || 'ch'}_${q.question_id}`));
  const uniqueMockSeenQuestions = new Set(mockQuestionAttempts.filter(q => q && q.question_id && !isQuickMockId(q.mock_id)).map(q => `${q.mock_id || q.mock_title || 'mock'}_${q.question_id}`));
  const uniqueQuestionsSeen = uniqueSlsSeenQuestions.size + uniqueMockSeenQuestions.size;
  const totalAnsweredResponses = answeredSlsRows.length + answeredMockRows.length;
  const correctAnswers = answeredSlsRows.filter(q => q.is_correct === true).length + answeredMockRows.filter(q => q.is_correct === true).length;
  const incorrectAnswers = Math.max(0, totalAnsweredResponses - correctAnswers);
  const skippedQuestions = Math.max(0, uniqueQuestionsSeen - questionsSolved);
  const coveragePct = uniqueQuestionsSeen > 0 ? Math.round((questionsSolved / uniqueQuestionsSeen) * 100) : 0;
  const pyqSummary = buildCanonicalPyqSummary({
    mockResults: pyqResults,
    mockQuestionAttempts,
    learningCatalog,
  });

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

  // 7. Readiness (Evidence-aware State Model A–E: incorporates IAT marks, question coverage, 4-subject breadth & mock history)
  let totalCorrectQuizzes = 0;
  let totalAnsweredQuizzes = 0;
  const assessedQuizChapters = new Set();
  const assessedSubjectsSet = new Set();

  genuineQuizParents.forEach(pa => {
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

  realMockQuestionAttempts.forEach(mq => {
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
  } else if (genuineQuizParents.length > 0 || totalAnsweredQuizzes > 0) {
    readinessState = 'LIMITED_ASSESSMENT_EVIDENCE';
  } else if (completedLessonsTotal > 0 || lessonReadiness > 0) {
    readinessState = 'LEARNING_STARTED';
  }

  let latestMockMarksRate = null;
  let latestMockAttemptedAccuracy = null;
  let latestMockCoverage = null;
  let avgMockCoverage = 0;

  if (readinessMocks.length > 0) {
    const evaluateMockSignal = (r) => {
      const mTotal = Math.max(1, Number(r.total_questions) || 60);
      const mCorr = Number(r.correct) || 0;
      const mWrong = Number(r.wrong) || 0;
      const mAns = mCorr + mWrong;
      const mMarks = r.marks ?? computeIatMarks(mCorr, mWrong);
      const mMaxMarks = mTotal * 4;
      const marksRate = mMaxMarks > 0 ? Math.max(0, Math.min(100, (mMarks / mMaxMarks) * 100)) : 0;
      const attemptedAcc = mAns > 0 ? (mCorr / mAns) * 100 : 0;
      const covPct = Math.min(100, (mAns / mTotal) * 100);
      // Combine IAT exam marks (+4/-1) with coverage-weighted precision
      const signal = marksRate * 0.55 + (attemptedAcc * (covPct / 100)) * 0.45;
      return { marksRate, attemptedAcc, covPct, signal };
    };

    const evaluatedMocks = readinessMocks.map(evaluateMockSignal);
    const latestSig = evaluatedMocks[evaluatedMocks.length - 1];
    latestMockMarksRate = Number(latestSig.marksRate.toFixed(1));
    latestMockAttemptedAccuracy = Number(latestSig.attemptedAcc.toFixed(1));
    latestMockCoverage = Number(latestSig.covPct.toFixed(1));
    avgMockCoverage = evaluatedMocks.reduce((s, e) => s + e.covPct, 0) / evaluatedMocks.length;
    const avgMockSignal = evaluatedMocks.reduce((s, e) => s + e.signal, 0) / evaluatedMocks.length;

    const effectiveQuizFoundation = quizAccuracy !== null
      ? Math.max(lessonReadiness, quizAccuracy * syllabusCoverageWeight * Math.max(0.25, subjectBreadthFactor))
      : lessonReadiness;
    const breadthMultiplier = readinessMocks.length >= 2 || assessedSubjectsSet.size > 0
      ? 0.65 + 0.35 * (assessedSubjectsSet.size / HERO_SUBJECTS.length)
      : 0.70;

    const rawScore = Math.round(
      (latestSig.signal * 0.50 + avgMockSignal * 0.30 + effectiveQuizFoundation * 0.20) * breadthMultiplier
    );
    // Single mock with partial paper coverage stays bounded well below "Strong"
    readinessScore = readinessMocks.length === 1 && latestSig.covPct < 70
      ? Math.min(55, rawScore)
      : rawScore;
  } else if (readinessState === 'LIMITED_ASSESSMENT_EVIDENCE') {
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
    const subjAttempts = genuineQuizParents.filter(pa => pa && (pa.subject === subj || (pa.chapter_id && subjectLessonIds.has(pa.chapter_id))));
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
    const effectiveWrong =
      mr.wrong != null
        ? mr.wrong
        : mr.skipped != null && mr.total_questions != null
          ? Math.max(0, mr.total_questions - (mr.correct || 0) - mr.skipped)
          : mr.total_questions != null
            ? Math.max(0, mr.total_questions - (mr.correct || 0))
            : 0;
    const mrAnswered = (mr.correct || 0) + effectiveWrong;
    trendPoints.push({
      name: mr.mock_title || `Mock #${idx + 1}`,
      accuracy: mrAnswered > 0 ? Math.round(((mr.correct || 0) / mrAnswered) * 100) : 0,
      date: new Date(mr.created_at).getTime(),
      type: 'Mock'
    });
  });
  // Quiz points (only if mocks are few)
  if (realMockResults.length < 5) {
    genuineQuizParents.forEach(pa => {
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

  const nowMs = now instanceof Date ? now.getTime() : (Date.parse(now) || Date.now());
  const resolvedPlanStr = String(userObj?.plan || "").toUpperCase();
  const isProPlan = resolvedPlanStr === "PRO" || resolvedPlanStr === "MONTHLY" || resolvedPlanStr === "SIX_MONTH" || resolvedPlanStr === "ANNUAL";
  const hasExpired = Boolean(userObj?.plan_expiry && Date.parse(userObj.plan_expiry) <= nowMs);
  const resolvedIsPro = typeof explicitIsPro === "boolean"
    ? explicitIsPro
    : Boolean((userObj?.is_pro === true || isProPlan) && !hasExpired);

  const recoveryMap = resolveConceptRecoveryMap({
    analyticsTopics: slsAnalyticsRes?.analytics?.topics || [],
    skippedTopics: weaknessRes?.weaknessAnalysis?.skippedTopics || [],
    revisionQueue,
    recoveryEvents,
    nowMs,
  });

  const latestMockRaw = realMockResults.length > 0 ? realMockResults[realMockResults.length - 1] : null;
  const latestMockAttemptsForSubject = latestMockRaw
    ? realMockQuestionAttempts.filter(q => String(q.mock_result_id || "") === String(latestMockRaw.id || ""))
    : [];
  const mockSubjectCounts = { Physics: { correct: 0, wrong: 0 }, Chemistry: { correct: 0, wrong: 0 }, Mathematics: { correct: 0, wrong: 0 }, Biology: { correct: 0, wrong: 0 } };
  latestMockAttemptsForSubject.forEach(mq => {
    const sub = HERO_SUBJECTS.find(s => s.toLowerCase() === String(mq.subject || "").trim().toLowerCase());
    if (!sub) return;
    if (mq.selected_answer === null || mq.selected_answer === undefined || mq.selected_answer === -1) return;
    if (mq.is_correct) mockSubjectCounts[sub].correct++;
    else mockSubjectCounts[sub].wrong++;
  });
  const latestMockSubjectBreakdown = HERO_SUBJECTS.map(sub => {
    const st = mockSubjectCounts[sub];
    const ans = st.correct + st.wrong;
    return {
      subject: sub,
      correct: st.correct,
      wrong: st.wrong,
      answeredQuestions: ans,
      accuracy: ans > 0 ? Number(((st.correct / ans) * 100).toFixed(1)) : null,
    };
  });

  const recoveryIntelligence = buildRecoveryIntelligence({
    weakTopics: weaknessRes?.weaknessAnalysis?.activeWeaknesses || [],
    skippedTopics: weaknessRes?.weaknessAnalysis?.skippedTopics || [],
    recentAttempts: slsAnalyticsRes?.analytics?.recentAttempts || [],
    revisionQueue,
    latestMock: latestMockRaw ? {
      id: latestMockRaw.id,
      title: latestMockRaw.mock_title,
      completedAt: latestMockRaw.created_at,
      accuracy: latestMockAttemptedAccuracy,
      coverage: latestMockCoverage,
    } : null,
    mockSubjectBreakdown: latestMockSubjectBreakdown,
    recoveryMap,
    isPro: resolvedIsPro,
    nowMs,
  });

  const enrichConceptItem = (t, historicalOverride = null) => {
    const key = `${t.chapterId}::${t.topicId}`;
    const rec = recoveryMap[key];
    const entry = resolveChapterEntry(t.chapterId, resolvedIsPro);
    const distinctQ = t.distinctQuestions ?? rec?.distinctQuestions ?? t.questionsAttempted ?? t.questionCount ?? 1;
    const missed = t.incorrectCount ?? t.wrong ?? 1;
    const repeatedSameQ = Boolean(t.repeatedSameQuestion ?? rec?.repeatedSameQuestion ?? (missed >= 2 && distinctQ <= 1));
    return {
      chapterId: t.chapterId,
      chapterTitle: t.chapterTitle || learningCatalog[t.chapterId]?.chapterTitle || t.chapterId,
      topicId: t.topicId,
      topic: t.topicTitle || formatTopicLabel(t.topicId),
      accuracy: `${Math.round(t.accuracy ?? 0)}%`,
      missedCount: missed,
      questionCount: t.questionsAttempted ?? t.questionCount ?? 1,
      distinctQuestions: distinctQ,
      repeatedSameQuestion: repeatedSameQ,
      failedQuestionIds: Array.isArray(t.failedQuestionIds) ? t.failedQuestionIds : [],
      historicalOnly: historicalOverride !== null ? historicalOverride : Boolean(t.historicalOnly || t.resolvedInLatestAttempt),
      sourceTypes: Array.isArray(t.sourceTypes) ? t.sourceTypes : [],
      recoveryStatus: rec?.status || (historicalOverride ? RECOVERY_STATES.RECOVERY_DEMONSTRATED : RECOVERY_STATES.NEEDS_REVIEW),
      recoveryLabel: rec?.statusLabel || null,
      hasGuidedRetryPass: Boolean(rec?.hasGuidedRetryPass),
      hasRevisionCompleted: Boolean(rec?.hasRevisionCompleted),
      hasIndependentRecovery: Boolean(rec?.hasIndependentRecovery),
      quickMock: entry.quickMock,
      lessonRoute: entry.lessonRoute,
    };
  };

  const weakConcepts = (weaknessRes?.weaknessAnalysis?.conceptsToRevisit || [])
    .filter(t => !t.isSkippedOnly && ((t.incorrectCount ?? t.wrong ?? 0) > 0 || t.historicalOnly))
    .map(t => enrichConceptItem(t, null));

  const activeWeakConcepts = (weaknessRes?.weaknessAnalysis?.activeWeaknesses || [])
    .map(t => enrichConceptItem(t, false));

  const skippedCoverageGaps = (weaknessRes?.weaknessAnalysis?.skippedTopics || [])
    .map(t => {
      const entry = resolveChapterEntry(t.chapterId, resolvedIsPro);
      const rec = recoveryMap[`${t.chapterId}::${t.topicId}`];
      const subsequentlyAssessed = Boolean(rec?.answeredByRecoveryCheck || rec?.hasIndependentRecovery);
      return {
        chapterId: t.chapterId,
        chapterTitle: t.chapterTitle || learningCatalog[t.chapterId]?.chapterTitle || t.chapterId,
        topicId: t.topicId,
        topic: t.topicTitle || formatTopicLabel(t.topicId),
        skippedCount: t.skippedCount ?? 1,
        sourceTypes: Array.isArray(t.sourceTypes) ? t.sourceTypes : [],
        state: subsequentlyAssessed ? 'subsequently_assessed' : 'skipped',
        subsequentlyAssessed,
        recoveryStatus: rec?.status || RECOVERY_STATES.UNASSESSED,
        lessonRoute: entry.lessonRoute,
        quickMock: entry.quickMock,
      };
    });
    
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
      : totalMocksCompleted === 1
        ? 'PROVISIONAL'
        : 'BUILDING_EVIDENCE';

  const confidenceLevel =
    totalMocksCompleted >= 2 && avgMockCoverage >= 70 && assessedSubjectsSet.size === HERO_SUBJECTS.length
      ? 'HIGH'
      : totalMocksCompleted >= 2
        ? 'MODERATE'
        : totalMocksCompleted === 1
          ? 'PROVISIONAL'
          : 'BUILDING_EVIDENCE';

  const readinessStatus =
    totalMocksCompleted === 0
      ? 'BUILDING_EVIDENCE'
      : totalMocksCompleted === 1
        ? 'PROVISIONAL'
        : (readinessScore >= 75 && avgMockCoverage >= 70 && assessedSubjectsSet.size === HERO_SUBJECTS.length)
          ? 'STRONG'
          : readinessScore >= 50
            ? 'ON_TRACK'
            : 'BUILDING_EVIDENCE';

  return {
    overview: {
      readiness: readinessScore,
      readinessState,
      questionsSolved,
      questionsAttempted: questionsSolved,
      uniqueQuestionsAnswered: questionsSolved,
      uniqueQuestionsSeen,
      skippedQuestions,
      coveragePct,
      correctAnswers,
      incorrectAnswers,
      totalAnsweredResponses,
      distinctQuestionsAttempted: slsAnalyticsRes?.analytics?.overall?.distinctQuestionsAttempted ?? questionsSolved,
      totalResponses: slsAnalyticsRes?.analytics?.overall?.totalQuestionsAttempted ?? 0,
      aggregateQuizAccuracy: slsAnalyticsRes?.analytics?.overall?.overallAccuracy ?? null,
      pyq: {
        sessionsCompleted: pyqSummary.sessionEvents.length,
        questionsAnswered: pyqSummary.summary.questionsAnswered,
        uniqueQuestionsSeen: pyqSummary.summary.uniqueQuestionsSeen,
        totalAnsweredResponses: pyqSummary.summary.totalAnsweredResponses,
        totalResponses: pyqSummary.summary.totalResponses,
        answeredAccuracy: pyqSummary.summary.accuracy,
      },
      mocksCompleted: totalMocksCompleted,
      chapterQuizzesCompleted: genuineQuizParents.length,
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
      status: readinessStatus,
      gap: Math.max(0, 85 - readinessScore),
      evidenceLevel,
      confidenceLevel,
      confidenceLabel: confidenceLevel === 'PROVISIONAL' ? 'Provisional (1 full mock)' : confidenceLevel === 'HIGH' ? 'Strong' : confidenceLevel === 'MODERATE' ? 'Moderate' : 'Building evidence',
      state: readinessState,
      label: readinessStateLabel,
      isEstimateAvailable,
      isProvisional,
      mocksCompleted: totalMocksCompleted,
      chapterQuizzesCompleted: genuineQuizParents.length,
      assessedChaptersCount: assessedQuizChapters.size,
      assessedSubjectsCount: assessedSubjectsSet.size,
      quizAccuracy: quizAccuracy !== null ? Math.round(quizAccuracy) : null,
      breakdown: totalMocksCompleted > 0 ? {
        examMarksRate: latestMockMarksRate,
        attemptedAccuracy: latestMockAttemptedAccuracy,
        questionCoverage: latestMockCoverage,
        subjectCoverage: Math.round((assessedSubjectsSet.size / HERO_SUBJECTS.length) * 100)
      } : null
    },
    subjectPerformance,
    performanceTrend: {
      dataPoints: sortedPoints,
      direction: trendDirection
    },
    latestMock: latestMockObj ? {
      id: latestMockObj.id,
      mockId: latestMockObj.mock_id,
      title: latestMockObj.mock_title,
      score: latestMockObj.score,
      marks: latestMockObj.marks ?? computeIatMarks(latestMockObj.correct, latestMockObj.wrong),
      maxMarks: (latestMockObj.total_questions || 60) * 4,
      correct: latestMockObj.correct,
      wrong: latestMockObj.wrong,
      skipped: latestMockObj.skipped,
      totalQuestions: latestMockObj.total_questions,
      created_at: latestMockObj.created_at
    } : null,
    improvementOpportunities,
    weakTopics,
    buildingConsistency,
    weakConcepts,
    activeWeakConcepts,
    skippedCoverageGaps,
    coverageGaps: recoveryIntelligence.coverageGaps,
    recoveryLifecycle: recoveryMap,
    recoveryPriorities: recoveryIntelligence,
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
