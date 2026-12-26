/**
 * Canonical Assessment Type Classifier, Response State Resolver & Chapter Normalizer
 *
 * Centralizes distinction between FULL_MOCK, CHAPTER_QUIZ, QUICK_MOCK,
 * PYQ_PRACTICE, and SMART_LESSON records so lesson completion markers, quick mocks,
 * PYQs, and full mocks never leak into each other's counts or analytics.
 */

const fs = require("fs");
const path = require("path");

const ASSESSMENT_TYPES = Object.freeze({
  FULL_MOCK: "FULL_MOCK",
  CHAPTER_QUIZ: "CHAPTER_QUIZ",
  QUICK_MOCK: "QUICK_MOCK",
  PYQ_PRACTICE: "PYQ_PRACTICE",
  SMART_LESSON: "SMART_LESSON",
  UNKNOWN: "UNKNOWN",
});

const RESPONSE_STATES = Object.freeze({
  CORRECT: "correct",
  INCORRECT: "incorrect",
  SKIPPED: "skipped",
});

const DEFAULT_CHAPTER_ALIASES = Object.freeze({
  math_algebra: "math_complex",
});

const DEFAULT_TOPIC_ALIASES = Object.freeze({
  "math_algebra::quadratic-equations": "quadratic-equations-roots",
  "math_complex::quadratic-equations": "quadratic-equations-roots",
});

let cachedVersions = null;
function loadVersionConfig() {
  if (cachedVersions) return cachedVersions;
  try {
    const p = path.join(__dirname, "../data/mockQuestionVersions.json");
    if (fs.existsSync(p)) {
      cachedVersions = JSON.parse(fs.readFileSync(p, "utf8"));
      return cachedVersions;
    }
  } catch {
    // ignore
  }
  cachedVersions = { papers: {} };
  return cachedVersions;
}

function classifyMockResultRow(row) {
  if (!row || typeof row !== "object") return ASSESSMENT_TYPES.UNKNOWN;
  const explicit = String(row.assessment_type || row.assessmentType || "").trim().toUpperCase();
  if (explicit && ASSESSMENT_TYPES[explicit]) return ASSESSMENT_TYPES[explicit];
  if (explicit === "PYQ") return ASSESSMENT_TYPES.PYQ_PRACTICE;

  const mockId = String(row.mock_id ?? row.mockId ?? "").trim().toLowerCase();
  const mockTitle = String(row.mock_title ?? row.mockTitle ?? "").trim().toLowerCase();

  if (mockId.startsWith("lesson_") || mockTitle === "smart_lesson") {
    return ASSESSMENT_TYPES.SMART_LESSON;
  }
  if (mockId === "quick_mock" || mockId.startsWith("qm_") || mockId.startsWith("quick_mock_") || mockTitle === "quick mock") {
    return ASSESSMENT_TYPES.QUICK_MOCK;
  }
  if (mockId === "pyq" || mockId.startsWith("pyq_") || mockTitle.startsWith("pyq")) {
    return ASSESSMENT_TYPES.PYQ_PRACTICE;
  }
  return ASSESSMENT_TYPES.FULL_MOCK;
}

function classifyParentQuizRow(row) {
  if (!row || typeof row !== "object") return ASSESSMENT_TYPES.UNKNOWN;
  const explicit = String(row.assessment_type || row.assessmentType || row.attempt_type || "").trim().toUpperCase();
  if (explicit === ASSESSMENT_TYPES.FULL_MOCK || explicit === "FULL_MOCK") return ASSESSMENT_TYPES.FULL_MOCK;
  if (explicit === ASSESSMENT_TYPES.QUICK_MOCK || explicit === "QUICK_MOCK") return ASSESSMENT_TYPES.QUICK_MOCK;
  if (explicit === ASSESSMENT_TYPES.PYQ_PRACTICE || explicit === "PYQ_PRACTICE" || explicit === "PYQ") return ASSESSMENT_TYPES.PYQ_PRACTICE;
  if (explicit === ASSESSMENT_TYPES.SMART_LESSON || explicit === "SMART_LESSON") return ASSESSMENT_TYPES.SMART_LESSON;

  if (row.sourceType === "FULL_MOCK" || row.is_mock_simulation === true) {
    return ASSESSMENT_TYPES.FULL_MOCK;
  }
  const chId = String(row.chapter_id ?? row.chapterId ?? "").trim().toLowerCase();
  if (chId === "pyq" || chId.startsWith("pyq_")) return ASSESSMENT_TYPES.PYQ_PRACTICE;
  if (chId.startsWith("qm_") || chId === "quick_mock") return ASSESSMENT_TYPES.QUICK_MOCK;
  return ASSESSMENT_TYPES.CHAPTER_QUIZ;
}

function isFullMockResult(row) {
  return classifyMockResultRow(row) === ASSESSMENT_TYPES.FULL_MOCK;
}

function isChapterQuizAttempt(row) {
  return classifyParentQuizRow(row) === ASSESSMENT_TYPES.CHAPTER_QUIZ;
}

function isPyqAttempt(row) {
  if (!row || typeof row !== "object") return false;
  const explicit = String(row.assessment_type || row.source_type || row.sourceType || "").trim().toUpperCase();
  if (explicit === ASSESSMENT_TYPES.PYQ_PRACTICE || explicit === "PYQ") return true;
  const qid = String(row.question_id ?? row.questionId ?? "").trim().toLowerCase();
  const chId = String(row.chapter_id ?? row.chapterId ?? "").trim().toLowerCase();
  const mockId = String(row.mock_id ?? row.mockId ?? "").trim().toLowerCase();
  return qid.startsWith("pyq") || chId.startsWith("pyq") || mockId.startsWith("pyq_");
}

function isSkippedSelection(selectedValue) {
  if (selectedValue === null || selectedValue === undefined || selectedValue === "") return true;
  const n = Number(selectedValue);
  return !Number.isFinite(n) || n < 0;
}

/**
 * Strictly determines whether a question attempt row is "correct", "incorrect", or "skipped".
 * Never treats skipped/unanswered items as incorrect.
 */
function resolveQuestionResponseState(row) {
  if (!row || typeof row !== "object") return RESPONSE_STATES.SKIPPED;
  const explicitState = String(row.response_state ?? row.responseState ?? "").trim().toLowerCase();
  if (
    explicitState === RESPONSE_STATES.CORRECT ||
    explicitState === RESPONSE_STATES.INCORRECT ||
    explicitState === RESPONSE_STATES.SKIPPED
  ) {
    return explicitState;
  }

  const hasSelectedField =
    Object.prototype.hasOwnProperty.call(row, "selected_answer") ||
    Object.prototype.hasOwnProperty.call(row, "selectedAnswer");
  const rawSelected = row.selected_answer !== undefined ? row.selected_answer : row.selectedAnswer;

  if (hasSelectedField && isSkippedSelection(rawSelected)) {
    return RESPONSE_STATES.SKIPPED;
  }

  if (row.is_correct === true || row.isCorrect === true) {
    return RESPONSE_STATES.CORRECT;
  }
  if (row.is_correct === false || row.isCorrect === false) {
    // Only mark incorrect when either an option index was provided or this is a legacy fixture
    // without a selected_answer column that explicitly marked is_correct: false.
    return RESPONSE_STATES.INCORRECT;
  }

  if (hasSelectedField && !isSkippedSelection(rawSelected)) {
    const corr = row.correct_answer !== undefined ? row.correct_answer : row.correctAnswer;
    if (corr !== undefined && corr !== null) {
      return Number(rawSelected) === Number(corr)
        ? RESPONSE_STATES.CORRECT
        : RESPONSE_STATES.INCORRECT;
    }
  }

  return RESPONSE_STATES.SKIPPED;
}

function normalizeChapterId(chapterId, mockId = null) {
  const raw = String(chapterId || "").trim();
  if (!raw) return "";
  const cfg = loadVersionConfig();
  if (mockId && cfg.papers?.[mockId]?.chapterIdAliases?.[raw]) {
    return cfg.papers[mockId].chapterIdAliases[raw];
  }
  for (const paper of Object.values(cfg.papers || {})) {
    if (paper?.chapterIdAliases?.[raw]) return paper.chapterIdAliases[raw];
  }
  return DEFAULT_CHAPTER_ALIASES[raw] || raw;
}

function normalizeTopicId(topicId, chapterId = "", mockId = null) {
  const rawTopic = String(topicId || "").trim();
  if (!rawTopic) return "";
  const rawChapter = String(chapterId || "").trim();
  const normChapter = normalizeChapterId(rawChapter, mockId);
  const keyRaw = `${rawChapter}::${rawTopic}`;
  const keyNorm = `${normChapter}::${rawTopic}`;

  const cfg = loadVersionConfig();
  if (mockId && cfg.papers?.[mockId]?.topicIdAliases?.[rawTopic]) {
    return cfg.papers[mockId].topicIdAliases[rawTopic];
  }
  return DEFAULT_TOPIC_ALIASES[keyRaw] || DEFAULT_TOPIC_ALIASES[keyNorm] || rawTopic;
}

function computeIatMarks(correct, wrong) {
  const c = Math.max(0, Number(correct) || 0);
  const w = Math.max(0, Number(wrong) || 0);
  return 4 * c - w;
}

module.exports = {
  ASSESSMENT_TYPES,
  RESPONSE_STATES,
  classifyMockResultRow,
  classifyParentQuizRow,
  isFullMockResult,
  isChapterQuizAttempt,
  isPyqAttempt,
  isSkippedSelection,
  resolveQuestionResponseState,
  normalizeChapterId,
  normalizeTopicId,
  computeIatMarks,
};
