const { createClient } = require("@supabase/supabase-js");
const { resolveAuthoritativeMockAnswer } = require("./mockPaperRegistry");
const { computeIatMarks, ASSESSMENT_TYPES } = require("./assessmentClassifier");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

function isMissingColumnError(err) {
  if (!err) return false;
  const code = String(err.code || "");
  const msg = String(err.message || err.details || err.hint || "").toLowerCase();
  return code === "42703" || code === "PGRST204" || (msg.includes("column") && msg.includes("does not exist")) || msg.includes("schema cache");
}

async function insertWithOptionalMetadata(table, rows, optionalKeys) {
  const { error } = await supabase.from(table).insert(rows);
  if (!error) return null;
  if (!isMissingColumnError(error)) return error;
  const stripped = rows.map((row) => {
    const copy = { ...row };
    for (const k of optionalKeys) delete copy[k];
    return copy;
  });
  const { error: retryErr } = await supabase.from(table).insert(stripped);
  return retryErr || null;
}

async function submitMock(userId, payload) {
  const {
    submissionId,
    mockId,
    mockTitle,
    startedAt,
    completedAt,
    answers
  } = payload;

  // 1. Validation
  if (!mockId) {
    throw { status: 400, message: "Missing mockId" };
  }
  if (!answers || !Array.isArray(answers) || answers.length === 0) {
    throw { status: 400, message: "Missing or empty answers array" };
  }
  if (answers.length !== 60) {
    throw { status: 400, message: "Invalid question count: exactly 60 questions required" };
  }

  // Check for duplicate questionIds
  const questionIds = new Set();
  for (const ans of answers) {
    if (!ans.questionId) {
      throw { status: 400, message: "Missing questionId in answer" };
    }
    if (questionIds.has(ans.questionId)) {
      throw { status: 400, message: `Duplicate questionId detected: ${ans.questionId}` };
    }
    questionIds.add(ans.questionId);

    // Validate correctAnswer bounds (e.g. 0 to 3)
    if (ans.correctAnswer === undefined || ans.correctAnswer === null || typeof ans.correctAnswer !== "number" || ans.correctAnswer < 0 || ans.correctAnswer > 3) {
      throw { status: 400, message: `Invalid correctAnswer index for question ${ans.questionId}: must be between 0 and 3` };
    }

    if (startedAt && completedAt && !isNaN(Date.parse(startedAt)) && !isNaN(Date.parse(completedAt))) {
      if (new Date(completedAt) < new Date(startedAt)) {
        throw { status: 400, message: "completedAt cannot be earlier than startedAt" };
      }
    }

    // Validate selectedAnswer format
    if (ans.selectedAnswer !== undefined && ans.selectedAnswer !== null) {
      if (typeof ans.selectedAnswer !== "number" || !Number.isInteger(ans.selectedAnswer) || ans.selectedAnswer < -1 || ans.selectedAnswer > 3) {
        throw { status: 400, message: `Invalid selectedAnswer for question ${ans.questionId}` };
      }
    }

    // Validate timeTakenSeconds >= 0
    if (ans.timeTakenSeconds !== undefined && ans.timeTakenSeconds !== null) {
      if (typeof ans.timeTakenSeconds !== "number" || ans.timeTakenSeconds < 0) {
        throw { status: 400, message: `Invalid timeTakenSeconds for question ${ans.questionId}: must be non-negative` };
      }
    }
  }

  // 2. Idempotency Check
  const parentId = submissionId || require("crypto").randomUUID();
  if (submissionId) {
    const { data: existingParent, error: parentErr } = await supabase
      .from("mock_results")
      .select("*")
      .eq("id", submissionId)
      .maybeSingle();

    if (parentErr) throw parentErr;

    if (existingParent) {
      if (existingParent.user_id !== userId || existingParent.mock_id !== mockId) {
        throw { status: 409, message: "This submission ID is already in use." };
      }
      const correct = existingParent.correct;
      const wrong = existingParent.wrong;
      const skipped = existingParent.skipped;
      const totalQuestions = existingParent.total_questions;
      const totalTimeSeconds = existingParent.time_taken || 0;
      const answeredQuestions = correct + wrong;

      const accuracy = answeredQuestions > 0 ? Number(((correct / answeredQuestions) * 100).toFixed(1)) : null;
      const averageTimeSeconds = answeredQuestions > 0 ? Math.round(totalTimeSeconds / answeredQuestions) : 0;

      return {
        mockResultId: existingParent.id,
        score: existingParent.score,
        marks: existingParent.marks ?? computeIatMarks(correct, wrong),
        maxMarks: totalQuestions * 4,
        assessmentType: existingParent.assessment_type || ASSESSMENT_TYPES.FULL_MOCK,
        totalQuestions,
        accuracy,
        correct,
        wrong,
        skipped,
        answeredQuestions,
        totalTimeSeconds,
        averageTimeSeconds
      };
    }
  }

  // 3. Authoritatively resolve & grade answers against server mock registry
  const gradedAnswers = answers.map((ans, idx) => resolveAuthoritativeMockAnswer(mockId, ans, idx));

  const totalQuestions = gradedAnswers.length;
  let correct = 0;
  let wrong = 0;
  let skipped = 0;
  let totalTimeSeconds = 0;

  for (const ans of gradedAnswers) {
    if (ans.isSkipped) {
      skipped++;
    } else if (ans.isCorrect) {
      correct++;
    } else {
      wrong++;
    }
    totalTimeSeconds += ans.timeTakenSeconds;
  }

  const score = correct;
  const marks = computeIatMarks(correct, wrong);
  const answeredQuestions = correct + wrong;
  const accuracy = answeredQuestions > 0 ? Number(((correct / answeredQuestions) * 100).toFixed(1)) : null;
  const averageTimeSeconds = answeredQuestions > 0 ? Math.round(totalTimeSeconds / answeredQuestions) : 0;

  // Deriving subject and difficulty from first question
  const firstAnswer = gradedAnswers[0];
  const subject = firstAnswer?.subject || "Mixed";
  const difficulty = firstAnswer?.difficulty || "Mixed";

  // 4. Insert mock_results (with optional additive provenance columns if migrated)
  const insertParentErr = await insertWithOptionalMetadata(
    "mock_results",
    [{
      id: parentId,
      user_id: userId,
      mock_id: mockId,
      mock_title: mockTitle || `Mock #${mockId}`,
      score,
      marks,
      assessment_type: ASSESSMENT_TYPES.FULL_MOCK,
      total_questions: totalQuestions,
      correct,
      wrong,
      skipped,
      time_taken: totalTimeSeconds,
      subject,
      difficulty,
      created_at: completedAt || new Date().toISOString()
    }],
    ["marks", "assessment_type"]
  );

  if (insertParentErr) {
    throw insertParentErr;
  }

  // 5. Insert mock_question_attempts
  const questionAttempts = gradedAnswers.map(ans => ({
    mock_result_id: parentId,
    user_id: userId,
    mock_id: mockId,
    question_id: ans.questionId,
    chapter_id: ans.chapterId,
    topic_id: ans.topicId,
    subject: ans.subject,
    difficulty: ans.difficulty,
    selected_answer: ans.isSkipped ? null : ans.selectedAnswer,
    correct_answer: ans.correctAnswer,
    is_correct: ans.isSkipped ? false : ans.isCorrect,
    response_state: ans.responseState,
    question_version: ans.questionVersion,
    answer_key_version: ans.answerKeyVersion,
    time_taken_seconds: ans.timeTakenSeconds,
    estimated_time_seconds: ans.estimatedTimeSeconds,
    question_order: ans.questionOrder
  }));

  const insertChildrenErr = await insertWithOptionalMetadata(
    "mock_question_attempts",
    questionAttempts,
    ["response_state", "question_version", "answer_key_version"]
  );

  if (insertChildrenErr) {
    // JS-level rollback: best-effort delete the parent record
    const { error: rollbackErr } = await supabase.from("mock_results").delete().eq("id", parentId);
    if (rollbackErr) {
      console.error(`[mockSubmission] Rollback failed for parentId ${parentId}:`, rollbackErr.message);
    }
    throw insertChildrenErr;
  }

  return {
    mockResultId: parentId,
    score,
    marks,
    maxMarks: totalQuestions * 4,
    assessmentType: ASSESSMENT_TYPES.FULL_MOCK,
    totalQuestions,
    accuracy,
    correct,
    wrong,
    skipped,
    answeredQuestions,
    totalTimeSeconds,
    averageTimeSeconds
  };
}

module.exports = { submitMock };
