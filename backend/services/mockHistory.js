const { createClient } = require("@supabase/supabase-js");
const { isFullMockResult, isPyqAttempt, isSkippedSelection, computeIatMarks } = require("./assessmentClassifier");
const fs = require("fs");
const path = require("path");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

/**
 * Retrieves the mock test history and performance summary for the given user.
 * Sorted by completed_at DESC, id DESC.
 */
async function getHistory(userId) {
  if (!userId) {
    throw { status: 401, message: "Unauthorized" };
  }

  const { data: rawRows, error } = await supabase
    .from("mock_results")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });

  if (error) {
    console.error("Failed to query mock history:", error);
    throw error;
  }

  const rows = (rawRows || []).filter(isFullMockResult);
  const totalMocks = rows.length;
  let bestScore = 0;
  let bestMarks = 0;
  let bestAccuracy = 0;
  let averageScore = 0;
  let averageMarks = 0;
  let averageAccuracy = 0;
  let latestScore = 0;
  let latestMarks = 0;

  if (totalMocks > 0) {
    const scores = rows.map(r => r.score);
    const marksList = rows.map(r => r.marks ?? computeIatMarks(r.correct, r.wrong));
    const accuracies = rows
      .map(r => {
        const ans = r.correct + r.wrong;
        return ans > 0 ? Number(((r.correct / ans) * 100).toFixed(1)) : null;
      })
      .filter(a => a !== null);
    
    bestScore = Math.max(...scores);
    bestMarks = Math.max(...marksList);
    bestAccuracy = accuracies.length > 0 ? Math.max(...accuracies) : 0;
    
    const sumScore = scores.reduce((sum, s) => sum + s, 0);
    const sumMarks = marksList.reduce((sum, m) => sum + m, 0);
    const sumAccuracy = accuracies.reduce((sum, a) => sum + a, 0);
    
    averageScore = Number((sumScore / totalMocks).toFixed(1));
    averageMarks = Number((sumMarks / totalMocks).toFixed(1));
    averageAccuracy = accuracies.length > 0 ? Number((sumAccuracy / accuracies.length).toFixed(1)) : 0;
    
    latestScore = rows[0].score;
    latestMarks = marksList[0];
  }

  const history = rows.map(row => {
    const answered = row.correct + row.wrong;
    const accuracy = answered > 0 ? Number(((row.correct / answered) * 100).toFixed(1)) : null;
    const marks = row.marks ?? computeIatMarks(row.correct, row.wrong);
    const totalQuestions = row.total_questions || 60;
    return {
      id: row.id,
      mockId: row.mock_id,
      mockTitle: row.mock_title,
      score: row.score,
      marks,
      maxMarks: totalQuestions * 4,
      totalQuestions,
      accuracy,
      correct: row.correct,
      wrong: row.wrong,
      skipped: row.skipped,
      totalTimeSeconds: row.time_taken || 0,
      completedAt: row.created_at
    };
  });

  return {
    success: true,
    hasData: totalMocks > 0,
    summary: {
      totalMocks,
      bestScore,
      bestMarks,
      bestAccuracy,
      averageScore,
      averageMarks,
      averageAccuracy,
      latestScore,
      latestMarks
    },
    history
  };
}

/**
 * Retrieves the details and answers map of a specific mock test result.
 */
async function getAttemptDetails(userId, resultId) {
  if (!userId) {
    throw { status: 401, message: "Unauthorized" };
  }
  if (!resultId) {
    throw { status: 400, message: "Missing resultId" };
  }

  // 1. Fetch parent and verify ownership
  const { data: parent, error: parentErr } = await supabase
    .from("mock_results")
    .select("*")
    .eq("id", resultId)
    .maybeSingle();

  if (parentErr) throw parentErr;
  const isFullMock = isFullMockResult(parent);
  const isPyq = isPyqAttempt(parent);
  if (!parent || (!isFullMock && !isPyq)) {
    throw { status: 404, message: "Mock result not found" };
  }
  if (parent.user_id !== userId) {
    throw { status: 403, message: "Forbidden: Access denied" };
  }

  // 2. Fetch question attempts
  const { data: childRows, error: childErr } = await supabase
    .from("mock_question_attempts")
    .select("*")
    .eq("mock_result_id", resultId)
    .order("question_order", { ascending: true });

  if (childErr) throw childErr;

  const safeChildRows = Array.isArray(childRows) ? childRows : [];
  const selectedAnswers = {};
  const questionTimes = {};

  for (const row of safeChildRows) {
    selectedAnswers[row.question_id] = row.selected_answer === null ? -1 : row.selected_answer;
    questionTimes[row.question_id] = row.time_taken_seconds || 0;
  }

  // Load backend questions list & learning catalog to enrich dynamic PYQ reviews
  let pyqQuestions = [];
  let learningCatalog = {};
  try {
    const pyqPath = path.join(__dirname, "../data/pyqQuestions.json");
    if (fs.existsSync(pyqPath)) {
      pyqQuestions = JSON.parse(fs.readFileSync(pyqPath, "utf8"));
    }
    const catPath = path.join(__dirname, "../data/learningCatalog.json");
    if (fs.existsSync(catPath)) {
      learningCatalog = JSON.parse(fs.readFileSync(catPath, "utf8"));
    }
  } catch (err) {
    console.error("Failed to load question bank in mockHistory service:", err);
  }
  const pyqById = new Map(pyqQuestions.map((q) => [q.id, q]));

  const subjectMap = new Map();
  let computedCorrect = 0;
  let computedWrong = 0;
  let computedSkipped = 0;

  const attemptsList = safeChildRows.map((row, index) => {
    const matched = pyqById.get(row.question_id);
    const chapterId = row.chapter_id || matched?.chapterId || null;
    const chapterTitle =
      matched?.chapterTitle ||
      (chapterId && learningCatalog[chapterId]?.chapterTitle) ||
      null;
    const topicId = row.topic_id || matched?.topicId || null;
    const subj = matched ? matched.subject : (row.subject || "Unknown");
    const isSkipped = isSkippedSelection(row.selected_answer);
    const correctAnswer = matched ? matched.correct : (row.correct_answer ?? 0);
    const selectedAnswer = isSkipped ? -1 : Number(row.selected_answer);
    const isCorrect = !isSkipped && (matched ? selectedAnswer === matched.correct : Boolean(row.is_correct));

    if (isSkipped) computedSkipped++;
    else if (isCorrect) computedCorrect++;
    else computedWrong++;

    if (subj && subj !== "Unknown") {
      if (!subjectMap.has(subj)) {
        subjectMap.set(subj, { subject: subj, total: 0, attempted: 0, correct: 0, wrong: 0, skipped: 0 });
      }
      const st = subjectMap.get(subj);
      st.total++;
      if (isSkipped) {
        st.skipped++;
      } else {
        st.attempted++;
        if (isCorrect) st.correct++;
        else st.wrong++;
      }
    }

    return {
      id: row.id,
      mock_result_id: row.mock_result_id,
      question_id: row.question_id,
      selected_answer: selectedAnswer,
      is_correct: isCorrect,
      question_order: row.question_order || index + 1,
      time_taken_seconds: row.time_taken_seconds || 0,
      subject: subj,
      chapterId,
      chapter: chapterTitle,
      topicId,
      difficulty: matched ? matched.difficulty : (row.difficulty || "Medium"),
      question: matched ? matched.question : `Question ID: ${row.question_id}`,
      image: matched ? (matched.image || matched.imageUrl || null) : null,
      correct_answer: correctAnswer,
      explanation: matched ? matched.explanation : null,
      options: matched ? matched.options : []
    };
  });

  const totalQuestions = Number(parent.total_questions ?? attemptsList.length) || 0;
  const correct = safeChildRows.length > 0 && isPyq ? computedCorrect : (parent.correct ?? 0);
  const wrong = safeChildRows.length > 0 && isPyq ? computedWrong : (parent.wrong ?? 0);
  const skipped = safeChildRows.length > 0 && isPyq
    ? Math.max(0, totalQuestions - correct - wrong)
    : (parent.skipped ?? Math.max(0, totalQuestions - correct - wrong));
  const attemptedCount = correct + wrong;
  const accuracy = attemptedCount > 0 ? Math.round((correct / attemptedCount) * 1000) / 10 : null;
  const coverage = totalQuestions > 0 ? Math.round((attemptedCount / totalQuestions) * 100) : 0;
  const marks = parent.marks ?? computeIatMarks(correct, wrong);
  const maxMarks = totalQuestions * 4;

  const subjectBreakdown = Array.from(subjectMap.values()).map((st) => ({
    ...st,
    accuracy: st.attempted > 0 ? Math.round((st.correct / st.attempted) * 1000) / 10 : null,
    marks: computeIatMarks(st.correct, st.wrong),
    maxMarks: st.total * 4,
  }));

  return {
    success: true,
    mockResult: {
      id: parent.id,
      mockId: parent.mock_id,
      mockTitle: parent.mock_title,
      assessmentType: isPyq ? "PYQ_PRACTICE" : "FULL_MOCK",
      practiceMode: parent.practice_mode || null,
      score: parent.score,
      marks,
      maxMarks,
      totalQuestions,
      attemptedCount,
      correct,
      wrong,
      skipped,
      accuracy,
      coverage,
      subjectBreakdown,
      totalTimeSeconds: parent.time_taken || 0,
      completedAt: parent.created_at
    },
    selectedAnswers,
    questionTimes,
    // Add compatibility properties for PYQResults UI component
    parent: {
      id: parent.id,
      mock_id: parent.mock_id,
      mock_title: parent.mock_title,
      practice_mode: parent.practice_mode || null,
      score: parent.score,
      marks,
      total_questions: totalQuestions,
      correct,
      wrong,
      skipped,
      time_taken: parent.time_taken || 0,
      created_at: parent.created_at
    },
    attempts: attemptsList
  };
}

module.exports = {
  getHistory,
  getAttemptDetails
};
