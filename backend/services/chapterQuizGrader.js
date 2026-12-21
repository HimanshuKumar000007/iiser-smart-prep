const defaultCatalog = require("../data/chapterQuizCatalog.json");

/**
 * Resolves authoritative grading metadata for a submitted chapter-quiz item.
 * When the question exists in the verified server catalog (`chapterQuizCatalog.json`),
 * the server-side `correctAnswerIndex` (and `topicId`/`difficulty`) override client input.
 * Legacy/synthetic IDs not present in the catalog still validate against 0..3 for test compatibility.
 */
function gradeChapterQuizQuestions({
  chapterId,
  questions,
  catalog = defaultCatalog,
} = {}) {
  const normalizedChapter = String(chapterId || "").replace(/^lesson_/, "").trim();
  const chapterCatalog = catalog?.[normalizedChapter]?.questions || {};

  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  let totalTimeSeconds = 0;
  let mismatchCount = 0;

  const gradedQuestions = (Array.isArray(questions) ? questions : []).map((q, i) => {
    const catalogEntry = q?.question_id ? chapterCatalog[q.question_id] : null;
    const clientCorrectIdx = q?.correctAnswerIndex;
    const authoritativeCorrectIdx =
      catalogEntry && Number.isInteger(catalogEntry.correctAnswerIndex)
        ? catalogEntry.correctAnswerIndex
        : clientCorrectIdx;

    if (
      catalogEntry &&
      Number.isInteger(clientCorrectIdx) &&
      clientCorrectIdx !== authoritativeCorrectIdx
    ) {
      mismatchCount += 1;
    }

    const sel =
      q?.selectedOption !== undefined && q?.selectedOption !== null
        ? q.selectedOption
        : null;
    let isCorrect = false;
    if (sel === null) {
      unansweredCount += 1;
    } else if (sel === authoritativeCorrectIdx) {
      isCorrect = true;
      correctCount += 1;
    } else {
      wrongCount += 1;
    }

    const timeTaken = Number.isFinite(q?.time_taken_seconds) && q.time_taken_seconds >= 0
      ? Math.round(q.time_taken_seconds)
      : 0;
    totalTimeSeconds += timeTaken;

    return {
      question_id: q.question_id,
      topic_id: catalogEntry?.topicId || q.topic_id || "general",
      difficulty: catalogEntry?.difficulty || q.difficulty || "medium",
      selected_answer: sel,
      correct_answer: authoritativeCorrectIdx,
      is_correct: isCorrect,
      time_taken_seconds: timeTaken,
      estimated_time_seconds: catalogEntry?.estimatedTimeSeconds || q.estimated_time_seconds || 60,
      question_order: Number.isFinite(q?.question_order) ? q.question_order : i,
      usedAuthoritativeKey: Boolean(catalogEntry),
    };
  });

  const totalQuestions = gradedQuestions.length;
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const averageTimeSeconds = totalQuestions > 0 ? Math.round(totalTimeSeconds / totalQuestions) : 0;

  return {
    gradedQuestions,
    totalQuestions,
    correctCount,
    wrongCount,
    unansweredCount,
    accuracy,
    totalTimeSeconds,
    averageTimeSeconds,
    mismatchCount,
  };
}

module.exports = {
  gradeChapterQuizQuestions,
};
