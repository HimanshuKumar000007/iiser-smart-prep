/**
 * Authoritative Full Mock Paper & Question Version Registry
 *
 * Loads canonical Full Mock paper definitions from frontend/src/data/mockTests/*.json
 * so mockSubmission grades submitted answers against server-verified keys and attaches
 * questionVersion / answerKeyVersion / normalized catalog tags instead of trusting stale clients.
 */

const fs = require("fs");
const path = require("path");
const { normalizeChapterId, normalizeTopicId, isSkippedSelection } = require("./assessmentClassifier");

const MOCK_TESTS_DIR = path.join(__dirname, "../../frontend/src/data/mockTests");
const VERSIONS_PATH = path.join(__dirname, "../data/mockQuestionVersions.json");

let cachedPapersById = null;
let cachedVersionRegistry = null;

function canonicalMockKey(mockId) {
  const raw = String(mockId || "").trim().toUpperCase();
  const match = raw.match(/^IAT_FULL_0?(\d+)$/);
  if (match) {
    return `IAT_FULL_${String(Number(match[1])).padStart(2, "0")}`;
  }
  return raw;
}

function loadVersionRegistry() {
  if (cachedVersionRegistry) return cachedVersionRegistry;
  try {
    if (fs.existsSync(VERSIONS_PATH)) {
      cachedVersionRegistry = JSON.parse(fs.readFileSync(VERSIONS_PATH, "utf8"));
      return cachedVersionRegistry;
    }
  } catch {
    // ignore
  }
  cachedVersionRegistry = { papers: {} };
  return cachedVersionRegistry;
}

function loadAllPapers() {
  if (cachedPapersById) return cachedPapersById;
  cachedPapersById = new Map();
  if (!fs.existsSync(MOCK_TESTS_DIR)) return cachedPapersById;

  const files = fs.readdirSync(MOCK_TESTS_DIR).filter((f) => /^iat_full_\d+\.json$/i.test(f));
  for (const file of files) {
    try {
      const raw = JSON.parse(fs.readFileSync(path.join(MOCK_TESTS_DIR, file), "utf8"));
      const paperId = canonicalMockKey(raw.testId || file.replace(/\.json$/i, ""));
      const questions = Array.isArray(raw) ? raw : (raw.questions || []);
      const qMap = new Map();
      for (const q of questions) {
        if (q && q.id !== undefined && q.id !== null) {
          qMap.set(String(q.id), q);
        }
      }
      cachedPapersById.set(paperId, {
        testId: paperId,
        paperVersion: raw.paperVersion || "v1",
        duration: raw.duration || 180,
        totalMarks: raw.totalMarks || questions.length * 4,
        questions,
        questionsById: qMap,
      });
    } catch (err) {
      console.error(`[mockPaperRegistry] Failed reading ${file}:`, err.message);
    }
  }
  return cachedPapersById;
}

function getPaperSpec(mockId) {
  const key = canonicalMockKey(mockId);
  const papers = loadAllPapers();
  return papers.get(key) || null;
}

function getQuestionVersionMetadata(mockId, questionId) {
  const key = canonicalMockKey(mockId);
  const reg = loadVersionRegistry();
  return reg.papers?.[key]?.questions?.[String(questionId)] || null;
}

/**
 * Resolves authoritative grading & metadata for one submitted mock answer.
 * Falls back cleanly for synthetic test mocks whose IDs aren't in iat_full_*.json.
 */
function resolveAuthoritativeMockAnswer(mockId, rawAnswer, fallbackIndex = 0) {
  const paper = getPaperSpec(mockId);
  const qKey = String(rawAnswer?.questionId ?? rawAnswer?.question_id ?? "");
  const qSpec = paper ? paper.questionsById.get(qKey) : null;
  const versionMeta = paper ? getQuestionVersionMetadata(paper.testId, qKey) : null;

  const selectedAnswer = rawAnswer?.selectedAnswer !== undefined
    ? (rawAnswer.selectedAnswer === null ? -1 : Number(rawAnswer.selectedAnswer))
    : (rawAnswer?.selected_answer !== undefined && rawAnswer.selected_answer !== null
      ? Number(rawAnswer.selected_answer)
      : -1);
  const normalizedSelected = Number.isFinite(selectedAnswer) ? selectedAnswer : -1;
  const skipped = isSkippedSelection(normalizedSelected);

  const canonicalCorrect = qSpec && Number.isInteger(qSpec.correct)
    ? qSpec.correct
    : (rawAnswer?.correctAnswer !== undefined && rawAnswer?.correctAnswer !== null
      ? Number(rawAnswer.correctAnswer)
      : (versionMeta?.currentKey ?? 0));

  const isCorrect = skipped ? false : normalizedSelected === canonicalCorrect;
  const rawChapterId = qSpec?.chapterId || rawAnswer?.chapterId || "unknown_chapter";
  const chapterId = normalizeChapterId(rawChapterId, paper?.testId || mockId);
  const rawTopicId = qSpec?.topicId || rawAnswer?.topicId || "unknown-topic";
  const topicId = normalizeTopicId(rawTopicId, rawChapterId, paper?.testId || mockId);

  return {
    questionId: qKey || `q_${fallbackIndex + 1}`,
    chapterId,
    subject: qSpec?.subject || rawAnswer?.subject || "General",
    topicId,
    difficulty: qSpec?.difficulty || rawAnswer?.difficulty || "Medium",
    selectedAnswer: normalizedSelected,
    correctAnswer: canonicalCorrect,
    isCorrect,
    isSkipped: skipped,
    responseState: skipped ? "skipped" : isCorrect ? "correct" : "incorrect",
    timeTakenSeconds: Math.max(0, Math.round(Number(rawAnswer?.timeTakenSeconds) || 0)),
    estimatedTimeSeconds: Math.max(1, Math.round(Number(rawAnswer?.estimatedTimeSeconds) || 120)),
    questionOrder: Number.isFinite(Number(rawAnswer?.questionOrder))
      ? Number(rawAnswer.questionOrder)
      : fallbackIndex + 1,
    questionVersion: qSpec?.questionVersion || versionMeta?.currentVersion || paper?.paperVersion || "v1",
    answerKeyVersion: versionMeta?.keyChangeVersion || qSpec?.questionVersion || paper?.paperVersion || "v1",
    authoritativePaperMatched: Boolean(qSpec),
  };
}

function clearRegistryCache() {
  cachedPapersById = null;
  cachedVersionRegistry = null;
}

module.exports = {
  canonicalMockKey,
  getPaperSpec,
  getQuestionVersionMetadata,
  resolveAuthoritativeMockAnswer,
  clearRegistryCache,
};
