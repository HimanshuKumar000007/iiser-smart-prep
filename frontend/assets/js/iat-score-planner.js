(function (root, factory) {
  const api = factory();
  root.IAT_SCORE_PLANNER = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SUBJECTS = ['physics', 'chemistry', 'mathematics', 'biology'];
  const QUESTIONS_PER_SUBJECT = 15;
  const TOTAL_QUESTIONS = 60;
  const MARKS_CORRECT = 4;
  const MARKS_INCORRECT = 1;
  const MIN_TOTAL_SCORE = -60;
  const MAX_TOTAL_SCORE = 240;

  const DEFAULT_STATE = {
    targetScore: 150,
    subjects: {
      physics: { correct: 10, incorrect: 2 },
      chemistry: { correct: 10, incorrect: 2 },
      mathematics: { correct: 8, incorrect: 2 },
      biology: { correct: 6, incorrect: 2 }
    }
  };

  function validateTargetScore(rawTarget) {
    if (rawTarget === '' || rawTarget === null || rawTarget === undefined) {
      return { valid: false, error: 'Enter a target score between -60 and 240.' };
    }
    const num = Number(rawTarget);
    if (!Number.isFinite(num) || !Number.isInteger(num) || num < MIN_TOTAL_SCORE || num > MAX_TOTAL_SCORE) {
      return { valid: false, error: 'Target score must be a whole integer between -60 and 240.' };
    }
    return { valid: true, target: num };
  }

  function calculateSubjectScore(correctRaw, incorrectRaw) {
    const c = Number(correctRaw);
    const inc = Number(incorrectRaw);
    if (!Number.isFinite(c) || !Number.isInteger(c) || c < 0 || c > QUESTIONS_PER_SUBJECT) {
      return { valid: false, error: `Correct answers must be an integer between 0 and ${QUESTIONS_PER_SUBJECT}.` };
    }
    if (!Number.isFinite(inc) || !Number.isInteger(inc) || inc < 0 || inc > QUESTIONS_PER_SUBJECT) {
      return { valid: false, error: `Incorrect answers must be an integer between 0 and ${QUESTIONS_PER_SUBJECT}.` };
    }
    if (c + inc > QUESTIONS_PER_SUBJECT) {
      return {
        valid: false,
        error: `Correct (${c}) + Incorrect (${inc}) = ${c + inc} cannot exceed ${QUESTIONS_PER_SUBJECT} questions in a subject.`
      };
    }

    const unattempted = QUESTIONS_PER_SUBJECT - c - inc;
    const positiveMarks = c * MARKS_CORRECT;
    const negativeMarksLost = inc * MARKS_INCORRECT;
    const score = positiveMarks - negativeMarksLost;

    return {
      valid: true,
      correct: c,
      incorrect: inc,
      unattempted,
      attempted: c + inc,
      positiveMarks,
      negativeMarksLost,
      score
    };
  }

  function clampSubjectPair(correctRaw, incorrectRaw, changedField) {
    let c = Math.max(0, Math.min(QUESTIONS_PER_SUBJECT, Math.trunc(Number(correctRaw) || 0)));
    let inc = Math.max(0, Math.min(QUESTIONS_PER_SUBJECT, Math.trunc(Number(incorrectRaw) || 0)));
    if (c + inc > QUESTIONS_PER_SUBJECT) {
      if (changedField === 'correct') {
        inc = QUESTIONS_PER_SUBJECT - c;
      } else {
        c = QUESTIONS_PER_SUBJECT - inc;
      }
    }
    return { correct: c, incorrect: inc };
  }

  function evaluatePlan(inputState) {
    const state = inputState || DEFAULT_STATE;
    const targetCheck = validateTargetScore(state.targetScore ?? 150);
    if (!targetCheck.valid) {
      return { valid: false, error: targetCheck.error };
    }

    const perSubject = {};
    let totalScore = 0;
    let totalCorrect = 0;
    let totalIncorrect = 0;
    let totalUnattempted = 0;
    let totalNegativeLost = 0;

    for (const sub of SUBJECTS) {
      const raw = (state.subjects && state.subjects[sub]) || { correct: 0, incorrect: 0 };
      const res = calculateSubjectScore(raw.correct, raw.incorrect);
      if (!res.valid) {
        return { valid: false, error: `${sub}: ${res.error}`, subject: sub };
      }
      perSubject[sub] = res;
      totalScore += res.score;
      totalCorrect += res.correct;
      totalIncorrect += res.incorrect;
      totalUnattempted += res.unattempted;
      totalNegativeLost += res.negativeMarksLost;
    }

    const totalAttempted = totalCorrect + totalIncorrect;
    const gap = targetCheck.target - totalScore;
    const targetReached = totalScore >= targetCheck.target;

    return {
      valid: true,
      targetScore: targetCheck.target,
      totalScore,
      maxScore: MAX_TOTAL_SCORE,
      totalQuestions: TOTAL_QUESTIONS,
      totalCorrect,
      totalIncorrect,
      totalUnattempted,
      totalAttempted,
      totalNegativeLost,
      gap,
      targetReached,
      statusMessage: targetReached
        ? (totalScore === targetCheck.target
            ? `Exact target match (${totalScore} / ${targetCheck.target} marks).`
            : `${Math.abs(gap)} marks ahead of your ${targetCheck.target}-mark target.`)
        : `You need ${gap} more marks to reach your ${targetCheck.target}-mark target.`,
      subjects: perSubject
    };
  }

  function resetPlan() {
    return evaluatePlan({
      targetScore: DEFAULT_STATE.targetScore,
      subjects: {
        physics: { ...DEFAULT_STATE.subjects.physics },
        chemistry: { ...DEFAULT_STATE.subjects.chemistry },
        mathematics: { ...DEFAULT_STATE.subjects.mathematics },
        biology: { ...DEFAULT_STATE.subjects.biology }
      }
    });
  }

  return {
    SUBJECTS,
    QUESTIONS_PER_SUBJECT,
    TOTAL_QUESTIONS,
    MIN_TOTAL_SCORE,
    MAX_TOTAL_SCORE,
    DEFAULT_STATE,
    validateTargetScore,
    calculateSubjectScore,
    clampSubjectPair,
    evaluatePlan,
    resetPlan
  };
});
