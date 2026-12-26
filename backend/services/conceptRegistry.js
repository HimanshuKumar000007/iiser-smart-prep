/**
 * Canonical Concept Registry & Duplicate Fingerprint Engine (Backend)
 *
 * Single source of truth connecting (chapterId, topicId) across:
 *   - Smart Lessons & Concept Navigation
 *   - Chapter Quizzes (chapterQuizCatalog.json)
 *   - Full-Length Mocks (iat_full_01..45.json)
 *   - Quick Mock Question Banks (quickMockQuestions.json)
 *   - PYQ Archive (pyqQuestions.json)
 *   - Independent Recovery Verification Bank (recoveryVerificationBank.json)
 *   - Weak Areas & Coverage Gaps
 */

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const learningCatalog = require("../data/learningCatalog.json");
const { normalizeChapterId, normalizeTopicId } = require("./assessmentClassifier");
const { normalizeRegistryChapterId, inferSubjectFromChapterId } = require("./chapterRegistry");

const INVALID_GENERIC_TOPICS = new Set([
  "",
  "general",
  "all",
  "none",
  "unknown",
  "unknown-topic",
  "unmapped",
  "misc",
]);

/**
 * Exact conceptual equivalences where different question banks use distinct slugs
 * for the identical underlying concept. Never map broad chapter concepts together.
 */
const CANONICAL_CONCEPT_EQUIVALENCES = Object.freeze({
  "phy_electrostatics::electric-field-dipole": "phy_electrostatics::electric-dipole-field",
  "phy_units::sigfig": "phy_units::significant-figures-counting",
  "phy_units::significant-figures": "phy_units::significant-figures-counting",
  "phy_units::counting-significant-figures": "phy_units::significant-figures-counting",
  "phy_units::error-propagation-quotient": "phy_units::error-propagation-product",
  "phy_potential_cap::capacitor-energy-stored": "phy_potential_cap::energy-stored-capacitor",
  "chem_basic_concepts::limiting-reagent-moles": "chem_basic_concepts::limiting-reagent-calculation",
  "chem_basic_concepts::gravimetric-carbonate-mix": "chem_basic_concepts::stoichiometry-mixed-carbonate",
  "math_integ::area-between-parabola-line": "math_integ::area-between-curves",
  "math_integ::area-parabola-line-intersection": "math_integ::area-between-curves",
  "math_integ_basics::area-between-curves": "math_integ::area-between-curves",
  "math_integ_basics::area-between-parabola-line": "math_integ::area-between-curves",
  "math_integ_basics::area-parabola-line-intersection": "math_integ::area-between-curves",
  "chem_eq::buffer-capacity": "chem_eq::buffer-action-capacity",
});

function toSnakeToken(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function toDottedConceptId(chapterId, topicId, subjectHint = null) {
  const subj = (inferSubjectFromChapterId(chapterId) || subjectHint || "general").toLowerCase();
  const chShort = String(chapterId || "")
    .replace(/^(?:phy|chem|math|bio)_/, "")
    .trim();
  const topicSnake = toSnakeToken(topicId);
  if (!chShort || !topicSnake) return null;
  return `${subj}.${toSnakeToken(chShort)}.${topicSnake}`;
}

/**
 * Resolves a (chapterId, topicId) pair to its canonical concept descriptor.
 * Returns isValidConcept: false when topicId is missing or generic so chapter-level
 * fallback can never pose as concept-specific verification.
 */
function resolveCanonicalConcept(rawChapterId, rawTopicId, subjectHint = null) {
  const normChap = normalizeChapterId(normalizeRegistryChapterId(rawChapterId));
  const rawTopic = String(rawTopicId || "").trim();
  const normTopic = normalizeTopicId(rawTopic, normChap);
  const lowerTopic = normTopic.toLowerCase();

  if (
    !normChap ||
    !normTopic ||
    INVALID_GENERIC_TOPICS.has(lowerTopic) ||
    lowerTopic === normChap.toLowerCase()
  ) {
    return {
      isValidConcept: false,
      chapterId: normChap || "",
      topicId: "",
      conceptKey: null,
      canonicalChapterId: normChap || "",
      canonicalTopicId: "",
      canonicalKey: null,
      dottedId: null,
    };
  }

  const rawComposite = `${normChap}::${normTopic}`;
  const canonicalComposite = CANONICAL_CONCEPT_EQUIVALENCES[rawComposite] || rawComposite;
  const [canonicalChapterId, canonicalTopicId] = canonicalComposite.split("::");

  return {
    isValidConcept: true,
    chapterId: normChap,
    topicId: normTopic,
    conceptKey: rawComposite,
    canonicalChapterId,
    canonicalTopicId,
    canonicalKey: canonicalComposite,
    dottedId: toDottedConceptId(canonicalChapterId, canonicalTopicId, subjectHint),
  };
}

function areConceptsEquivalent(chapA, topicA, chapB, topicB) {
  const a = resolveCanonicalConcept(chapA, topicA);
  const b = resolveCanonicalConcept(chapB, topicB);
  if (!a.isValidConcept || !b.isValidConcept) return false;
  return a.canonicalKey === b.canonicalKey;
}

const SUP_SUB_MAP = Object.freeze({
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
  "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
  "⁺": "+", "⁻": "-",
  "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
  "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
});

/**
 * Produces a deterministic normalized stem fingerprint to catch duplicate questions
 * even across formatting differences (HTML tags, LaTeX delimiters, bank prefixes).
 */
function normalizeStemFingerprint(rawText) {
  let s = String(rawText || "").toLowerCase();
  s = s
    .replace(/^\s*(?:\*\*passage[^*]*\*\*|\[(?:passage|image-based|units and measurements)[^\]]*\]|passage\s*:\s*|image-based\s*(?:question)?\s*:\s*)/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2")
    .replace(/\\\(|\\\)|\\\[|\\\]|\$/g, " ")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉]/g, (c) => SUP_SUB_MAP[c] || c)
    .replace(/[−–—]/g, "-")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  return s;
}

function hashStemFingerprint(rawText) {
  const norm = normalizeStemFingerprint(rawText);
  if (!norm) return "";
  return crypto.createHash("sha256").update(norm).digest("hex").slice(0, 16);
}

const DEPENDENT_PASSAGE_RE = /\b(passage continued|continued from|same as q\d+|refer to the previous|previous question)\b/i;
const PLACEHOLDER_OPTION_RE = /(not fully visible|not visible|\bdifferent combination\b(?!s)|option showing|option with|ratio involving logarithms|different logarithmic ratio|\[\s*\]|\btbd\b)/i;
const FIGURE_DEPENDENT_RE = /\b(shown above|shown below|shown in|in the figure|adjacent figure|given figure|following figure|see figure|figure\s+[a-z0-9]|circuit shown|circuit diagram|graph shown|graph above|diagram below|diagram above|diagram shows|given graph|following graph|given diagram|above figure|figure shows|referred diagram|refer to the figure|in the diagram|diagram of|represented in the graph|below shows|image-based|provided below|shaded\s+(?:surface|region))\b/i;

const FRONTEND_ROOT = path.join(__dirname, "../../frontend");

function hasValidQuestionMedia(q) {
  const img = q?.image || q?.imageUrl || null;
  const stem = String(q?.question || "");
  const opts = Array.isArray(q?.options) ? q.options : [];

  if (img && String(img).startsWith("/assets/")) {
    const abs = path.join(FRONTEND_ROOT, String(img).replace(/^\//, ""));
    if (!fs.existsSync(abs)) return { ok: false, hasMedia: false };
    return { ok: true, hasMedia: true };
  }
  const hasAnyMedia = Boolean(
    img ||
    /<img\b/i.test(stem) ||
    /<svg\b/i.test(stem) ||
    opts.some((o) => /<img\b|<svg\b/i.test(String(o || "")))
  );
  return { ok: true, hasMedia: hasAnyMedia };
}

/**
 * Validates that a candidate question is standalone, structurally intact,
 * has 4 unique non-blank non-placeholder options, a valid answer key,
 * and does not depend on missing images or prior passages.
 */
function isStandaloneVerificationQuestion(q) {
  if (!q || typeof q !== "object") return false;
  const stem = String(q.question || "").trim();
  if (!stem || DEPENDENT_PASSAGE_RE.test(stem)) return false;

  const opts = Array.isArray(q.options) ? q.options.map((o) => String(o || "").trim()) : [];
  if (opts.length !== 4) return false;
  if (opts.some((o) => !o || PLACEHOLDER_OPTION_RE.test(o))) return false;
  if (PLACEHOLDER_OPTION_RE.test(stem)) return false;

  const cleanOpts = opts.map((o) => o.replace(/<[^>]+>/g, "").replace(/\$/g, "").replace(/\s+/g, " ").trim().toLowerCase());
  if (cleanOpts.some((o) => !o) || new Set(cleanOpts).size !== 4) return false;

  const corr = q.correct ?? q.correctAnswer ?? q.correctAnswerIndex;
  if (!Number.isInteger(corr) || corr < 0 || corr >= 4) return false;

  const explanation = String(q.explanation || "").trim();
  if (!explanation) return false;

  const media = hasValidQuestionMedia(q);
  if (!media.ok) return false;
  if (!media.hasMedia && FIGURE_DEPENDENT_RE.test(stem)) return false;

  return true;
}

function isKnownCatalogTopic(chapterId, topicId) {
  const canonical = resolveCanonicalConcept(chapterId, topicId);
  if (!canonical.isValidConcept) return false;
  const ch = learningCatalog[canonical.canonicalChapterId] || learningCatalog[canonical.chapterId];
  if (!ch) return false;
  const topics = new Set(ch.topicIds || []);
  return topics.has(canonical.canonicalTopicId) || topics.has(canonical.topicId);
}

module.exports = {
  CANONICAL_CONCEPT_EQUIVALENCES,
  resolveCanonicalConcept,
  areConceptsEquivalent,
  toDottedConceptId,
  normalizeStemFingerprint,
  hashStemFingerprint,
  isStandaloneVerificationQuestion,
  isKnownCatalogTopic,
};
