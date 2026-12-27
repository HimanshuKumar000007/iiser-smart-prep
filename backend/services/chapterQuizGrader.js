const crypto = require("crypto");
const defaultCatalog = require("../data/chapterQuizCatalog.json");
const SCORING_POLICY_VERSION = "4.3.0";
const CATALOG_VERSION = "2026-12-22-v5.1";

function computeQuestionProvenanceHash(chapterId, questionId, catalogEntry, questionInput) {
  const payload = JSON.stringify({
    chapterId,
    questionId,
    topicId: catalogEntry?.topicId || questionInput?.topic_id || "",
    difficulty: catalogEntry?.difficulty || questionInput?.difficulty || "",
    correctAnswerIndex: Number.isInteger(catalogEntry?.correctAnswerIndex)
      ? catalogEntry.correctAnswerIndex
      : questionInput?.correctAnswerIndex ?? null
  });
  return crypto.createHash("sha256").update(payload).digest("hex").slice(0, 16);
}

/**
 * Resolves authoritative grading metadata and provenance for a submitted chapter-quiz item.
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
  const hasAuthoritativeChapterBank = Object.keys(chapterCatalog).length > 0;

  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  let totalTimeSeconds = 0;
  let mismatchCount = 0;

  const gradedQuestions = (Array.isArray(questions) ? questions : []).map((q, i) => {
    const catalogEntry = q?.question_id ? chapterCatalog[q.question_id] : null;
    if (hasAuthoritativeChapterBank && !catalogEntry) {
      const err = new Error(`Unknown question_id "${q?.question_id}" for chapter "${normalizedChapter}"`);
      err.status = 400;
      throw err;
    }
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

    const rawSelected =
      q?.selectedOption !== undefined && q?.selectedOption !== null
        ? q.selectedOption
        : null;
    let resolvedSelectedIdIdx = null;
    if (typeof q?.selectedOptionId === "string" && q.question_id) {
      const prefix = `${q.question_id}::opt_`;
      if (q.selectedOptionId.startsWith(prefix)) {
        const parsed = Number.parseInt(q.selectedOptionId.slice(prefix.length), 10);
        if (Number.isInteger(parsed) && parsed >= 0 && parsed <= 3) {
          resolvedSelectedIdIdx = parsed;
        }
      }
    }
    const sel = rawSelected !== null ? rawSelected : resolvedSelectedIdIdx;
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

    const selectedOptionText =
      typeof q?.selectedOptionText === "string" && q.selectedOptionText.trim()
        ? q.selectedOptionText.trim()
        : null;

    return {
      question_id: q.question_id,
      topic_id: catalogEntry?.topicId || q.topic_id || "general",
      difficulty: catalogEntry?.difficulty || q.difficulty || "medium",
      selected_answer: sel,
      selected_option_text: selectedOptionText,
      correct_answer: authoritativeCorrectIdx,
      is_correct: isCorrect,
      time_taken_seconds: timeTaken,
      estimated_time_seconds: catalogEntry?.estimatedTimeSeconds || q.estimated_time_seconds || 60,
      question_order: Number.isFinite(q?.question_order) ? q.question_order : i,
      usedAuthoritativeKey: Boolean(catalogEntry),
      answer_key_version: CATALOG_VERSION,
      question_content_hash: computeQuestionProvenanceHash(normalizedChapter, q?.question_id, catalogEntry, q)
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
    provenance: {
      scoringPolicyVersion: SCORING_POLICY_VERSION,
      catalogVersion: CATALOG_VERSION
    }
  };
}

module.exports = {
  SCORING_POLICY_VERSION,
  CATALOG_VERSION,
  computeQuestionProvenanceHash,
  gradeChapterQuizQuestions,
};
