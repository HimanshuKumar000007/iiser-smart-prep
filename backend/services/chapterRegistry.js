/**
 * Canonical Chapter & Practice Registry (Backend)
 *
 * Single source of truth resolving chapter aliases, display titles, lesson routes,
 * available Quick Mock sets, closest-chapter fallbacks, and Free/Pro access rules.
 */

const learningCatalog = require("../data/learningCatalog.json");
const quickMockCatalog = require("../data/quickMockCatalog.json");
const { isFreeLesson, isFreeQuick } = require("./starterAccess");

const EXTRA_CHAPTER_ALIASES = Object.freeze({
  math_algebra: "math_complex",
  phy_motion_2d: "phy_motion_plane",
  "applications of integrals": "math_integ",
  "integration & applications": "math_integ_basics",
  "integration and applications": "math_integ_basics",
  "continuity and differentiability": "math_limits",
  "limits & continuity": "math_limits_deriv",
  "statistics, probability & lp": "math_prob",
  statistics: "math_stats",
});

const QUICK_MOCK_FALLBACK_MAP = Object.freeze({
  math_integ: {
    targetChapterId: "math_integ_basics",
    matchType: "alias_chapter",
    note: "Practising Integration & Applications (4 complete sets covering Applications of Integrals).",
  },
  math_limits: {
    targetChapterId: "math_limits_deriv",
    matchType: "alias_chapter",
    note: "Practising Limits & Continuity (available practice sets covering limits and continuity).",
  },
  math_stats: {
    targetChapterId: "math_prob",
    matchType: "alias_chapter",
    note: "Practising Statistics, Probability & LP (4 complete sets covering Statistics).",
  },
  chem_biomolecules: {
    targetChapterId: "chem_aldehyde",
    matchType: "closest_chapter",
    note: "Dedicated Biomolecules quick mock coming soon — showing closest organic Chemistry practice.",
  },
  chem_surface: {
    targetChapterId: "chem_kinetics",
    matchType: "closest_chapter",
    note: "Dedicated Surface Chemistry quick mock coming soon — showing closest reaction kinetics practice.",
  },
  chem_solid_state: {
    targetChapterId: "chem_solutions",
    matchType: "closest_chapter",
    note: "Dedicated Solid State quick mock coming soon — showing closest physical Chemistry practice.",
  },
  chem_gen_principles: {
    targetChapterId: "chem_df_block",
    matchType: "closest_chapter",
    note: "Dedicated Metallurgy quick mock coming soon — showing closest d- and f-Block Chemistry practice.",
  },
  chem_env: {
    targetChapterId: null,
    matchType: "unavailable",
    note: "No dedicated Environmental Chemistry quick mock set is available yet. Revise the chapter lesson or take a full mock.",
  },
});

const quickByChapter = new Map();
const titleToChapterId = new Map();

for (const ch of Object.values(quickMockCatalog || {}).flat()) {
  if (!ch || !ch.chapterId) continue;
  const availableMocks = (ch.mocks || []).filter(
    (m) => m && m.status === "AVAILABLE" && Number(m.questionCount) > 0
  );
  quickByChapter.set(ch.chapterId, {
    chapterId: ch.chapterId,
    chapterTitle: ch.chapterTitle || ch.chapterId,
    availableMocks,
    availableSetCount: availableMocks.length,
    availableQuestionCount: availableMocks.reduce((s, m) => s + (Number(m.questionCount) || 0), 0),
  });
  if (ch.chapterTitle) {
    titleToChapterId.set(String(ch.chapterTitle).trim().toLowerCase(), ch.chapterId);
  }
}

for (const [id, entry] of Object.entries(learningCatalog || {})) {
  if (entry && entry.chapterTitle) {
    const key = String(entry.chapterTitle).trim().toLowerCase();
    if (!titleToChapterId.has(key)) titleToChapterId.set(key, id);
  }
}

function normalizeRegistryChapterId(raw) {
  if (!raw) return "";
  const trimmed = String(raw).trim();
  const stripped = trimmed.replace(/^lesson_/, "");
  const lower = stripped.toLowerCase();
  if (EXTRA_CHAPTER_ALIASES[stripped]) return EXTRA_CHAPTER_ALIASES[stripped];
  if (EXTRA_CHAPTER_ALIASES[lower]) return EXTRA_CHAPTER_ALIASES[lower];
  if (learningCatalog[stripped]) return stripped;
  if (titleToChapterId.has(lower)) return titleToChapterId.get(lower);
  return stripped;
}

function resolveQuickMockPracticeTarget(chapterOrTitle, isPro = false) {
  const canonicalId = normalizeRegistryChapterId(chapterOrTitle);
  const lc = learningCatalog[canonicalId];
  const direct = quickByChapter.get(canonicalId);

  if (direct && direct.availableSetCount > 0) {
    const freeSet = direct.availableMocks.find((m) => isFreeQuick(m.id)) || null;
    const accessibleCount = isPro ? direct.availableSetCount : freeSet ? 1 : 0;
    return {
      requestedChapterId: canonicalId,
      requestedChapterTitle: lc?.chapterTitle || direct.chapterTitle || canonicalId,
      subject: lc?.subject || inferSubjectFromChapterId(canonicalId),
      matchType: "exact",
      isAvailable: true,
      targetChapterId: canonicalId,
      targetChapterTitle: lc?.chapterTitle || direct.chapterTitle || canonicalId,
      availableSetCount: direct.availableSetCount,
      availableQuestionCount: direct.availableQuestionCount,
      freeSetId: freeSet ? freeSet.id : null,
      accessibleSetCount: accessibleCount,
      requiresPro: !isPro && accessibleCount === 0,
      route: `mock_tests:quick:${canonicalId}`,
      note: null,
    };
  }

  const fb = QUICK_MOCK_FALLBACK_MAP[canonicalId];
  if (fb && fb.targetChapterId) {
    const fbQuick = quickByChapter.get(fb.targetChapterId);
    const fbLc = learningCatalog[fb.targetChapterId];
    if (fbQuick && fbQuick.availableSetCount > 0) {
      const freeSet = fbQuick.availableMocks.find((m) => isFreeQuick(m.id)) || null;
      const accessibleCount = isPro ? fbQuick.availableSetCount : freeSet ? 1 : 0;
      return {
        requestedChapterId: canonicalId,
        requestedChapterTitle: lc?.chapterTitle || canonicalId,
        subject: lc?.subject || fbLc?.subject || inferSubjectFromChapterId(canonicalId),
        matchType: fb.matchType,
        isAvailable: true,
        targetChapterId: fb.targetChapterId,
        targetChapterTitle: fbLc?.chapterTitle || fbQuick.chapterTitle,
        availableSetCount: fbQuick.availableSetCount,
        availableQuestionCount: fbQuick.availableQuestionCount,
        freeSetId: freeSet ? freeSet.id : null,
        accessibleSetCount: accessibleCount,
        requiresPro: !isPro && accessibleCount === 0,
        route: `mock_tests:quick:${fb.targetChapterId}`,
        note: fb.note,
      };
    }
  }

  return {
    requestedChapterId: canonicalId,
    requestedChapterTitle: lc?.chapterTitle || canonicalId,
    subject: lc?.subject || inferSubjectFromChapterId(canonicalId),
    matchType: "unavailable",
    isAvailable: false,
    targetChapterId: null,
    targetChapterTitle: null,
    availableSetCount: 0,
    availableQuestionCount: 0,
    freeSetId: null,
    accessibleSetCount: 0,
    requiresPro: false,
    route: null,
    note: fb?.note || "No quick mock set is currently available for this chapter. Revise the Smart Lesson notes instead.",
  };
}

function inferSubjectFromChapterId(chapterId) {
  if (!chapterId) return null;
  if (learningCatalog[chapterId]?.subject) return learningCatalog[chapterId].subject;
  if (chapterId.startsWith("phy_")) return "Physics";
  if (chapterId.startsWith("chem_")) return "Chemistry";
  if (chapterId.startsWith("math_")) return "Mathematics";
  if (chapterId.startsWith("bio_")) return "Biology";
  return null;
}

function resolveChapterEntry(chapterOrTitle, isPro = false) {
  const canonicalId = normalizeRegistryChapterId(chapterOrTitle);
  const lc = learningCatalog[canonicalId];
  const quick = resolveQuickMockPracticeTarget(canonicalId, isPro);
  const subject = lc?.subject || inferSubjectFromChapterId(canonicalId);
  return {
    chapterId: canonicalId,
    chapterTitle: lc?.chapterTitle || quick.requestedChapterTitle || canonicalId,
    subject,
    topicIds: Array.isArray(lc?.topicIds) ? lc.topicIds : [],
    lessonRoute: `/smart-lessons/${canonicalId}`,
    lessonAccessible: Boolean(isPro || isFreeLesson(canonicalId, subject || undefined)),
    quickMock: quick,
  };
}

module.exports = {
  EXTRA_CHAPTER_ALIASES,
  QUICK_MOCK_FALLBACK_MAP,
  normalizeRegistryChapterId,
  inferSubjectFromChapterId,
  resolveQuickMockPracticeTarget,
  resolveChapterEntry,
};
