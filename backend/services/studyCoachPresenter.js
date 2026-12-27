const mockCatalog = require("../data/mockCatalog.json");
const learningCatalog = require("../data/learningCatalog.json");
const { RESPONSE_STATES, resolveQuestionResponseState } = require("./assessmentClassifier");
const { formatTopicLabel } = require("./topicLabels");

/**
 * Maps orchestrator action plan and raw evidence to the Study Coach V2 contract.
 */
function presentStudyCoach({
  actionPlan,
  quizAttempts = [],
  mockResults = [],
  lessonSessions = [],
  revisions = [],
  questionAttempts = [],
  rawMockQuestionAttempts = [],
  pyqSessionsCount = 0,
  mockTrend = 'insufficient_history'
} = {}) {
  // 1. Calculate structured evidence summary (excluding skipped responses)
  const answeredQuizRows = (Array.isArray(questionAttempts) ? questionAttempts : []).filter(
    q => resolveQuestionResponseState(q) !== RESPONSE_STATES.SKIPPED
  );
  const answeredMockRows = (Array.isArray(rawMockQuestionAttempts) ? rawMockQuestionAttempts : []).filter(
    q => !(q?.mock_id === 'quick_mock' || String(q?.mock_id || '').startsWith('qm_')) &&
      resolveQuestionResponseState(q) !== RESPONSE_STATES.SKIPPED
  );
  const answeredQuestions = answeredQuizRows.length + answeredMockRows.length;
  const chapterQuizSessions = quizAttempts.length;
  const pyqSessions = pyqSessionsCount;
  const fullMockSessions = mockResults.length;
  const completedRevisions = revisions.length;

  const lastActivityDates = [
    ...quizAttempts.map(a => a.completed_at || a.created_at),
    ...mockResults.map(a => a.created_at),
    ...lessonSessions.map(a => a.last_active_at || a.created_at),
    ...revisions.map(a => a.created_at)
  ]
    .filter(Boolean)
    .map(d => {
      const t = new Date(d).getTime();
      return Number.isFinite(t) ? t : null;
    })
    .filter(Boolean);

  const lastActivityAt = lastActivityDates.length > 0 
    ? new Date(Math.max(...lastActivityDates)).toISOString() 
    : null;

  const activeSources = [];
  if (chapterQuizSessions > 0) activeSources.push("CHAPTER_QUIZ");
  if (pyqSessions > 0) activeSources.push("PYQ");
  if (fullMockSessions > 0) activeSources.push("MOCK");
  if (completedRevisions > 0) activeSources.push("REVISION");

  const evidenceSummary = {
    answeredQuestions,
    chapterQuizSessions,
    pyqSessions,
    fullMockSessions,
    completedRevisions,
    lastActivityAt,
    sources: activeSources
  };

  // 2. Resolve Evidence Level Gating (matching SLS & Prediction thresholds)
  const totalEvidenceAttempts = chapterQuizSessions + fullMockSessions;
  let evidenceLevel = "NONE";
  if (totalEvidenceAttempts > 0) {
    if (totalEvidenceAttempts < 5) {
      evidenceLevel = "LIMITED";
    } else if (totalEvidenceAttempts < 15) {
      evidenceLevel = "SUFFICIENT";
    } else {
      evidenceLevel = "STRONG";
    }
  }

  // 3. Select Actionable Plan Actions (top 3), excluding already-completed actions
  const planCandidates = [];
  if (actionPlan.primaryAction && actionPlan.primaryAction.type !== 'NO_ACTION' && actionPlan.primaryAction.state !== 'COMPLETED') {
    planCandidates.push(actionPlan.primaryAction);
  }
  if (Array.isArray(actionPlan.secondaryActions)) {
    actionPlan.secondaryActions.forEach(a => {
      if (a && a.type !== 'NO_ACTION' && a.state !== 'COMPLETED' && !planCandidates.some(p => p.id === a.id)) {
        planCandidates.push(a);
      }
    });
  }

  // Slice to max 3 actions
  const planActions = planCandidates.slice(0, 3);

  // Fallback durations mappings
  const FALLBACK_DURATIONS = {
    LESSON: 15,
    QUIZ: 30,
    REVISION: 20,
    PYQ: 20,
    FULL_MOCK: 180
  };

  const processedActions = planActions.map((action, idx) => {
    let type = 'LESSON';
    let ctaLabel = action.ctaLabel || 'Start Learning';

    if (action.type === 'COMPLETE_DUE_REVISION' || action.type === 'REVISE_CRITICAL_CHAPTER' || action.type === 'POST_MOCK_REVISION') {
      type = 'REVISION';
    } else if (action.type === 'COMPLETE_PENDING_QUIZ') {
      type = 'QUIZ';
    } else if (action.type === 'PRACTICE_WEAK_TOPIC') {
      type = 'PYQ';
    } else if (action.type === 'TAKE_RECOMMENDED_MOCK' || action.type === 'BUILD_MORE_MOCK_EVIDENCE') {
      type = 'FULL_MOCK';
    }

    // Determine realistic duration
    let estimatedMinutes = FALLBACK_DURATIONS[type] || 15;
    let durationSource = 'FALLBACK_BY_ACTION_TYPE';

    if (type === 'FULL_MOCK' && action.mockId) {
      const mockMeta = mockCatalog.find(m => m.id === action.mockId);
      if (mockMeta && mockMeta.duration) {
        estimatedMinutes = mockMeta.duration;
        durationSource = 'MOCK_CATALOG';
      }
    }

    const priorityLabels = ['Do First', 'Then', 'Optional'];

    return {
      id: action.id,
      priority: action.priority || (100 - idx * 10),
      type,
      label: priorityLabels[idx] || 'Optional',
      title: action.title,
      description: action.description || '',
      estimatedMinutes,
      durationSource,
      reasonCode: action.type,
      chapterId: action.chapterId || null,
      chapterTitle: action.chapterTitle || null,
      subject: action.subject || null,
      ctaLabel
    };
  });

  const totalPlanMinutes = processedActions.reduce((sum, act) => sum + act.estimatedMinutes, 0);

  // Build accomplishment & missed-concept context from latest quiz / question attempts
  const sortedQuizzes = [...quizAttempts]
    .filter(q => q && q.chapter_id)
    .sort((a, b) => new Date(b.completed_at || b.created_at || 0).getTime() - new Date(a.completed_at || a.created_at || 0).getTime());
  const latestQuiz = sortedQuizzes[0] || null;
  const latestChapterId = latestQuiz ? String(latestQuiz.chapter_id).replace(/^lesson_/, '') : null;
  const latestChapterTitle = latestChapterId ? (learningCatalog[latestChapterId]?.chapterTitle || latestChapterId) : null;
  const latestQuizAnswered = latestQuiz ? ((latestQuiz.correct_answers || 0) + (latestQuiz.wrong_answers || 0)) : 0;
  const latestQuizAccuracy = latestQuiz && latestQuizAnswered > 0
    ? Math.round(((latestQuiz.correct_answers || 0) / latestQuizAnswered) * 100)
    : (latestQuiz?.accuracy != null ? Math.round(latestQuiz.accuracy) : null);

  const hasAttemptScopedRows = Boolean(
    latestQuiz?.id && questionAttempts.some(qa => qa && qa.quiz_attempt_id === latestQuiz.id)
  );
  const relevantAttempts = latestQuiz && Number(latestQuiz.wrong_answers) === 0
    ? []
    : (hasAttemptScopedRows
        ? questionAttempts.filter(qa => qa && qa.quiz_attempt_id === latestQuiz.id)
        : questionAttempts);

  const missedTopicMap = new Map();
  relevantAttempts.forEach(qa => {
    if (!qa || qa.selected_answer === null || qa.selected_answer === undefined || qa.selected_answer === -1 || qa.is_correct) return;
    if (!qa.topic_id || qa.topic_id === 'general') return;
    const chId = String(qa.chapter_id || '').replace(/^lesson_/, '');
    const key = `${chId}::${qa.topic_id}`;
    const existing = missedTopicMap.get(key) || {
      chapterId: chId,
      chapterTitle: learningCatalog[chId]?.chapterTitle || chId,
      topicId: qa.topic_id,
      topicTitle: formatTopicLabel(qa.topic_id),
      missedCount: 0
    };
    existing.missedCount += 1;
    missedTopicMap.set(key, existing);
  });
  const missedConcepts = Array.from(missedTopicMap.values()).sort((a, b) => b.missedCount - a.missedCount);
  const topMissedConcept = missedConcepts[0] || null;

  // 4. Resolve Coaching Status Precedence Rules
  let status = "ON_TRACK";
  let coachTitle = "You are on track!";
  let coachMessage = "Maintain your daily targets and syllabus progression.";
  let coachReason = "No urgent weaknesses or pending revisions.";
  const nextPlannedAction = processedActions[0] || null;
  const nextPlannedSummary = nextPlannedAction?.chapterTitle || nextPlannedAction?.title || null;

  if (evidenceLevel === "NONE") {
    status = "GETTING_STARTED";
    if (lessonSessions.some(s => s && s.status === 'completed')) {
      coachTitle = "Check your understanding with a chapter quiz";
      coachMessage = "You have completed lesson reading. Attempt a chapter quiz or diagnostic mock to surface concepts worth revisiting.";
      coachReason = "Lesson progress recorded; no graded assessment attempts yet.";
    } else {
      coachTitle = "Start building your study profile";
      coachMessage = "Complete your first diagnostic test or lesson quiz to unlock personalized insights.";
      coachReason = "No learning attempts recorded yet.";
    }
  } else if (evidenceLevel === "LIMITED") {
    status = "BUILDING_EVIDENCE";
    if (latestQuiz && latestChapterTitle) {
      const scoreSummary = latestQuizAccuracy !== null
        ? `${latestQuiz.correct_answers}/${latestQuiz.total_questions} (${latestQuizAccuracy}%)`
        : '';
      const scorePhrase = scoreSummary ? ` with ${scoreSummary}` : '';
      coachTitle = topMissedConcept
        ? `Revisit ${topMissedConcept.topicTitle} after ${latestChapterTitle}`
        : `Completed ${latestChapterTitle} quiz`;
      coachMessage =
        `You finished ${latestChapterTitle}${scorePhrase}.` +
        (topMissedConcept
          ? ` Focus on ${topMissedConcept.topicTitle} next,`
          : ' Clean accuracy on this attempt —') +
        (nextPlannedSummary ? ` continue with ${nextPlannedSummary} in your study path.` : ' continue progressing through your study plan.');
      coachReason = topMissedConcept
        ? `Based on your latest chapter quiz and ${topMissedConcept.missedCount} missed question${topMissedConcept.missedCount === 1 ? '' : 's'}.`
        : (Number(latestQuiz.wrong_answers) === 0
            ? "Latest chapter quiz completed with zero missed questions."
            : "Based on your latest chapter quiz and active study path.");
    } else {
      coachTitle = "We're learning from your activity";
      coachMessage = nextPlannedSummary
        ? `Continue with ${nextPlannedSummary} in your study plan to build deeper assessment coverage.`
        : "Continue practicing lessons and taking quizzes to refine your study roadmap.";
      coachReason = "Based on initial attempts and study patterns.";
    }
  } else {
    // Actionable precedence derived from top orchestrator action
    const primary = processedActions[0];
    if (mockTrend === 'declining') {
      status = "PERFORMANCE_DECLINING";
      coachTitle = "Action needed: Stabilize scores";
      coachMessage = "Performance shows a downward trend. Pause on mocks and focus on revising weak concepts.";
      coachReason = "Based on recent mock test score progression.";
    } else if (primary && (primary.type === 'REVISION' || primary.reasonCode === 'COMPLETE_DUE_REVISION')) {
      status = "REVISION_DUE";
      coachTitle = "Revisions due to prevent forgetting";
      coachMessage = `${primary.chapterTitle || primary.title || 'Revisions'} scheduled for review to maintain retention.`;
      coachReason = "Based on spaced repetition scheduling.";
    } else if (primary && (primary.type === 'QUIZ' || primary.type === 'PYQ' || primary.reasonCode === 'REVISE_CRITICAL_CHAPTER' || primary.reasonCode === 'POST_MOCK_REVISION' || primary.chapterId)) {
      status = "NEEDS_FOCUS";
      coachTitle = topMissedConcept
        ? `Strengthen ${topMissedConcept.topicTitle}`
        : primary.subject
          ? `Strengthen ${primary.subject} foundations`
          : "Strengthen weak chapters";
      coachMessage = topMissedConcept && latestChapterTitle
        ? `Latest ${latestChapterTitle} quiz completed — review ${topMissedConcept.topicTitle} or continue with ${primary.chapterTitle || primary.subject || 'your study plan'}.`
        : `${primary.description || 'Targeted review needed'} in ${primary.chapterTitle || primary.subject || 'priority chapters'}.`;
      coachReason = topMissedConcept
        ? "Based on missed concepts from your latest quiz."
        : "Based on cumulative accuracy or scheduled revision.";
    } else if (primary && primary.type === 'FULL_MOCK') {
      status = "MOCK_READY";
      coachTitle = "Validate your exam readiness";
      coachMessage = "You have consistent scores across subjects. Take a full mock to benchmark your readiness.";
      coachReason = "Based on solid practice evidence.";
    } else if (mockTrend === 'improving') {
      status = "PERFORMANCE_IMPROVING";
      coachTitle = "Excellent momentum!";
      coachMessage = "Your performance is improving. Keep up consistent practice to lock in score gains.";
      coachReason = "Based on recent attempts and streak.";
    } else if (latestQuiz && latestChapterTitle) {
      coachTitle = `Completed ${latestChapterTitle}`;
      coachMessage = `Scored ${latestQuiz.correct_answers}/${latestQuiz.total_questions} (${latestQuizAccuracy ?? 0}%)${nextPlannedSummary ? ` — continue with ${nextPlannedSummary} in your study plan.` : '.'}`;
      coachReason = "Based on your recent quiz performance and confirmed study path.";
    }
  }

  return {
    hasData: processedActions.length > 0,
    evidence: {
      level: evidenceLevel,
      ...evidenceSummary
    },
    coachSummary: {
      status,
      title: coachTitle,
      message: coachMessage,
      reason: coachReason
    },
    missedConcepts: missedConcepts.slice(0, 5),
    recentAccomplishment: latestQuiz && latestChapterTitle ? {
      chapterId: latestChapterId,
      chapterTitle: latestChapterTitle,
      correct: latestQuiz.correct_answers || 0,
      totalQuestions: latestQuiz.total_questions || 0,
      accuracy: latestQuizAccuracy
    } : null,
    plan: {
      estimatedMinutes: totalPlanMinutes,
      actionCount: processedActions.length,
      actions: processedActions
    }
  };
}

module.exports = { presentStudyCoach };
