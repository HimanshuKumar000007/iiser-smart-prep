/**
 * Authoritative Content Catalogue Statistics Service
 *
 * Derives platform-wide counts directly from published data manifests and entitlement rules,
 * excludes unavailable / CONTENT_COMING_SOON / empty-question entries and pending imports,
 * prevents double counting, and caches computed stats with explicit invalidation.
 */

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT_DIR = path.resolve(__dirname, "../..");
const DATA_DIR = path.resolve(__dirname, "../data");
const FRONTEND_DIR = path.join(ROOT_DIR, "frontend");

const DEFAULT_CACHE_TTL_MS = 5 * 60 * 1000;
let cachedResult = null;
let cachedAtMs = 0;

function readJsonFresh(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function readFrontendSnapshot(dataDir) {
  const snapshotPath = path.join(dataDir, "catalogueFrontendSnapshot.json");
  if (!fs.existsSync(snapshotPath)) return null;
  try {
    return readJsonFresh(snapshotPath);
  } catch {
    return null;
  }
}

function normalizeSubjectDisplay(raw) {
  const s = String(raw || "").trim().toLowerCase();
  if (s === "physics") return "Physics";
  if (s === "chemistry") return "Chemistry";
  if (s === "mathematics" || s === "math" || s === "maths") return "Mathematics";
  if (s === "biology") return "Biology";
  return raw || "Other";
}

function computeWebQuickLibraryStats(frontendDir = FRONTEND_DIR) {
  const cfgPath = path.join(frontendDir, "mock_test", "quick_mocks_config.js");
  if (!fs.existsSync(cfgPath)) {
    return {
      totalDrills: 0,
      mixedQuickMocks: 0,
      freeMixedQuickMocks: 0,
      proMixedQuickMocks: 0,
      chapterDrills: 0,
      chapterCount: 0,
      freeChapterDrills: 0,
      proChapterDrills: 0,
      freeDrills: 0,
      proDrills: 0,
      bySubjectChapters: { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 },
      bySubjectDrills: { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 },
    };
  }

  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(cfgPath, "utf8"), sandbox);
  const items = Array.isArray(sandbox.window.QUICK_MOCKS_CONFIG) ? sandbox.window.QUICK_MOCKS_CONFIG : [];

  const seenIds = new Set();
  let mixedQuickMocks = 0;
  let freeMixedQuickMocks = 0;
  let chapterDrills = 0;
  let freeChapterDrills = 0;
  const chapterSets = {
    Physics: new Set(),
    Chemistry: new Set(),
    Mathematics: new Set(),
    Biology: new Set(),
  };
  const bySubjectDrills = { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 };

  for (const item of items) {
    if (!item || seenIds.has(item.id)) continue;
    seenIds.add(item.id);
    const assetPath = path.join(frontendDir, "mock_test", String(item.path || ""));
    if (!fs.existsSync(assetPath)) continue;

    if (item.category === "misc") {
      mixedQuickMocks++;
      if (item.isFree) freeMixedQuickMocks++;
      continue;
    }

    const subj = normalizeSubjectDisplay(item.category);
    if (!chapterSets[subj]) continue;
    const topicName = String(item.label || "").replace(/\s*-\s*Mock\s*\d+$/i, "").trim();
    if (topicName) chapterSets[subj].add(topicName);
    chapterDrills++;
    bySubjectDrills[subj]++;
    if (item.isFree) freeChapterDrills++;
  }

  const bySubjectChapters = {
    Physics: chapterSets.Physics.size,
    Chemistry: chapterSets.Chemistry.size,
    Mathematics: chapterSets.Mathematics.size,
    Biology: chapterSets.Biology.size,
  };
  const chapterCount = Object.values(bySubjectChapters).reduce((s, n) => s + n, 0);
  const totalDrills = mixedQuickMocks + chapterDrills;
  const freeDrills = freeMixedQuickMocks + freeChapterDrills;

  return {
    totalDrills,
    mixedQuickMocks,
    freeMixedQuickMocks,
    proMixedQuickMocks: mixedQuickMocks - freeMixedQuickMocks,
    chapterDrills,
    chapterCount,
    freeChapterDrills,
    proChapterDrills: chapterDrills - freeChapterDrills,
    freeDrills,
    proDrills: totalDrills - freeDrills,
    bySubjectChapters,
    bySubjectDrills,
  };
}

function computeCatalogueStats(options = {}) {
  const dataDir = options.dataDir || DATA_DIR;
  const frontendDir = options.frontendDir || FRONTEND_DIR;

  const learningCatalog = readJsonFresh(path.join(dataDir, "learningCatalog.json"));
  const chapterQuizCatalog = readJsonFresh(path.join(dataDir, "chapterQuizCatalog.json"));
  const quickMockCatalog = readJsonFresh(path.join(dataDir, "quickMockCatalog.json"));
  const quickMockQuestions = readJsonFresh(path.join(dataDir, "quickMockQuestions.json"));
  const mockCatalog = readJsonFresh(path.join(dataDir, "mockCatalog.json"));
  const pyqQuestions = readJsonFresh(path.join(dataDir, "pyqQuestions.json"));
  const recoveryBank = readJsonFresh(path.join(dataDir, "recoveryVerificationBank.json"));
  const paperCataloguePath = path.join(frontendDir, "src/components/dashboard/paperCatalogue.json");
  const hasFrontendPaperCatalogue = fs.existsSync(paperCataloguePath);
  const paperCatalogue = hasFrontendPaperCatalogue ? readJsonFresh(paperCataloguePath) : null;
  const frontendSnapshot = readFrontendSnapshot(dataDir);

  const { isFreeQuick, isFreeLesson, isFreePaperRequest } = require("./starterAccess");
  const { isFreeMock } = require("./mockAccess");

  // 1. Smart Lessons & Chapter Quizzes
  const lessonsBySubject = { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 };
  const seenLessonIds = new Set();
  let freeStarterChapters = 0;

  for (const [id, entry] of Object.entries(learningCatalog || {})) {
    if (!id || seenLessonIds.has(id)) continue;
    seenLessonIds.add(id);
    const subj = normalizeSubjectDisplay(entry?.subject);
    if (Object.prototype.hasOwnProperty.call(lessonsBySubject, subj)) {
      lessonsBySubject[subj]++;
    }
    if (isFreeLesson(id, subj)) freeStarterChapters++;
  }

  let chapterQuizChapters = 0;
  let chapterQuizQuestions = 0;
  for (const [id, entry] of Object.entries(chapterQuizCatalog || {})) {
    if (!seenLessonIds.has(id) && !entry) continue;
    const count = Array.isArray(entry?.questions)
      ? entry.questions.length
      : entry?.questions && typeof entry.questions === "object"
        ? Object.keys(entry.questions).length
        : Number(entry?.questionCount || 0);
    if (count > 0) {
      chapterQuizChapters++;
      chapterQuizQuestions += count;
    }
  }

  // 2. Dashboard Quick Mocks (strictly verified playable sets in quickMockQuestions.json)
  const qmSyllabusBySubject = { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 };
  const qmActiveBySubject = { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 };
  const qmActiveSetsBySubject = { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 };
  const seenChapterIds = new Set();
  const seenSetIds = new Set();

  let plannedSetSlots = 0;
  let activeSets = 0;
  let freeActiveSets = 0;
  let activeQuestions = 0;

  for (const [rawSubj, list] of Object.entries(quickMockCatalog || {})) {
    const subj = normalizeSubjectDisplay(rawSubj);
    for (const chapter of Array.isArray(list) ? list : []) {
      if (!chapter || !chapter.chapterId || seenChapterIds.has(chapter.chapterId)) continue;
      seenChapterIds.add(chapter.chapterId);
      if (Object.prototype.hasOwnProperty.call(qmSyllabusBySubject, subj)) {
        qmSyllabusBySubject[subj]++;
      }

      const mocks = Array.isArray(chapter.mocks) ? chapter.mocks : [];
      plannedSetSlots += mocks.length;

      let chapterActiveSets = 0;
      for (const m of mocks) {
        if (!m || !m.id || seenSetIds.has(m.id)) continue;
        const bankQs = Array.isArray(quickMockQuestions?.[m.id])
          ? quickMockQuestions[m.id]
          : Array.isArray(quickMockQuestions?.[m.id]?.questions)
            ? quickMockQuestions[m.id].questions
            : [];
        const isPlayable =
          m.status === "AVAILABLE" &&
          Number(m.questionCount) > 0 &&
          bankQs.length > 0 &&
          bankQs.length === Number(m.questionCount);
        if (!isPlayable) continue;

        seenSetIds.add(m.id);
        chapterActiveSets++;
        activeSets++;
        activeQuestions += bankQs.length;
        if (Object.prototype.hasOwnProperty.call(qmActiveSetsBySubject, subj)) {
          qmActiveSetsBySubject[subj]++;
        }
        if (isFreeQuick(m.id)) {
          freeActiveSets++;
        }
      }

      if (chapterActiveSets > 0 && Object.prototype.hasOwnProperty.call(qmActiveBySubject, subj)) {
        qmActiveBySubject[subj]++;
      }
    }
  }

  const activeChapters = Object.values(qmActiveBySubject).reduce((s, n) => s + n, 0);
  const totalSyllabusChapters = seenLessonIds.size;

  // 3. Full-Length Mocks
  const seenFullMockIds = new Set();
  const byDifficulty = { Easy: 0, Medium: 0, Hard: 0 };
  let fullMockFree = 0;
  let fullMockQuestions = 0;

  for (const paper of Array.isArray(mockCatalog) ? mockCatalog : []) {
    if (!paper || !paper.id || seenFullMockIds.has(paper.id)) continue;
    const qCount = Number(paper.questions || 0);
    if (qCount <= 0) continue;
    seenFullMockIds.add(paper.id);
    fullMockQuestions += qCount;
    if (isFreeMock(paper.id)) fullMockFree++;
    if (paper.difficulty && Object.prototype.hasOwnProperty.call(byDifficulty, paper.difficulty)) {
      byDifficulty[paper.difficulty]++;
    }
  }

  // 4. PYQs (strictly published/verified in pyqQuestions.json; excludes pendingPapers)
  const pyqYearCounts = new Map();
  const pyqBySubject = { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 };
  const seenPyqIds = new Set();

  for (const q of Array.isArray(pyqQuestions) ? pyqQuestions : []) {
    if (!q || seenPyqIds.has(q.id)) continue;
    seenPyqIds.add(q.id);
    const yr = Number(q.year);
    if (Number.isInteger(yr)) {
      pyqYearCounts.set(yr, (pyqYearCounts.get(yr) || 0) + 1);
    }
    const subj = normalizeSubjectDisplay(q.subject);
    if (Object.prototype.hasOwnProperty.call(pyqBySubject, subj)) {
      pyqBySubject[subj]++;
    }
  }

  const verifiedYears = [...pyqYearCounts.keys()].sort((a, b) => a - b);
  let freePyqPapers = 0;
  let freePyqQuestions = 0;
  for (const yr of verifiedYears) {
    if (isFreePaperRequest({ yearRange: [yr], exam: "IAT" })) {
      freePyqPapers++;
      freePyqQuestions += pyqYearCounts.get(yr) || 0;
    }
  }

  const pendingPapersCount = paperCatalogue && Array.isArray(paperCatalogue.pendingPapers)
    ? paperCatalogue.pendingPapers.length
    : Number(frontendSnapshot?.pendingPapersCount || 0);

  // 5. Web Quick Library (live frontend config in monorepo, or synced backend/data snapshot in backend-only deploy)
  const webCfgPath = path.join(frontendDir, "mock_test", "quick_mocks_config.js");
  const webQuickLibrary = fs.existsSync(webCfgPath)
    ? computeWebQuickLibraryStats(frontendDir)
    : frontendSnapshot?.webQuickLibrary || computeWebQuickLibraryStats(frontendDir);

  return {
    generatedFrom: "backend/services/catalogueStatsService.js",
    smartLessons: {
      totalChapters: totalSyllabusChapters,
      bySubject: lessonsBySubject,
      freeStarterChapters,
      proExclusiveChapters: Math.max(0, totalSyllabusChapters - freeStarterChapters),
      chapterQuizChapters,
      chapterQuizQuestions,
    },
    dashboardQuickMocks: {
      totalSyllabusChapters,
      activeChapters,
      comingSoonChapters: Math.max(0, totalSyllabusChapters - activeChapters),
      plannedSetSlots,
      activeSets,
      unpopulatedSetSlots: Math.max(0, plannedSetSlots - activeSets),
      freeActiveSets,
      proActiveSets: Math.max(0, activeSets - freeActiveSets),
      totalQuestions: activeQuestions,
      questionsPerSet: activeSets > 0 ? Math.round(activeQuestions / activeSets) : 16,
      bySubjectSyllabusChapters: qmSyllabusBySubject,
      bySubjectActiveChapters: qmActiveBySubject,
      bySubjectActiveSets: qmActiveSetsBySubject,
    },
    webQuickLibrary,
    fullMocks: {
      totalPapers: seenFullMockIds.size,
      freePapers: fullMockFree,
      proPapers: Math.max(0, seenFullMockIds.size - fullMockFree),
      totalQuestions: fullMockQuestions,
      byDifficulty,
    },
    pyqs: {
      verifiedPapers: verifiedYears.length,
      verifiedYears,
      verifiedQuestions: seenPyqIds.size,
      freePapers: freePyqPapers,
      freeQuestions: freePyqQuestions,
      proPapers: Math.max(0, verifiedYears.length - freePyqPapers),
      proQuestions: Math.max(0, seenPyqIds.size - freePyqQuestions),
      bySubject: pyqBySubject,
      pendingPapersCount,
    },
    recoveryVerification: {
      verifiedQuestions: Array.isArray(recoveryBank) ? recoveryBank.length : 0,
    },
  };
}

function getCatalogueStats(options = {}) {
  const bypassCache = Boolean(options.fresh || options.dataDir || options.frontendDir);
  const now = Date.now();
  if (!bypassCache && cachedResult && now - cachedAtMs < DEFAULT_CACHE_TTL_MS) {
    return cachedResult;
  }
  const computed = computeCatalogueStats(options);
  if (!bypassCache) {
    cachedResult = computed;
    cachedAtMs = now;
  }
  return computed;
}

function invalidateCatalogueStatsCache() {
  cachedResult = null;
  cachedAtMs = 0;
}

module.exports = {
  computeCatalogueStats,
  getCatalogueStats,
  invalidateCatalogueStatsCache,
};
