/**
 * Authoritative Study Streak & Date-Stamped Learning Activity Engine (Asia/Kolkata)
 *
 * Single source of truth consumed by:
 *   - GET /api/dashboard-summary (`backend/server.js`)
 *   - calculatePerformanceInsights (`backend/services/performanceInsightsService.js`)
 *   - computeIntelligenceSnapshot (`backend/services/assessmentReconciliationService.js`)
 *
 * Policy:
 *   - Only genuine learning events qualify:
 *       1. Verified completed lesson (`mock_results` lesson_* / SMART_LESSON, or `student_lesson_sessions` with status === 'completed')
 *       2. Completed chapter quiz attempt (`chapter_quiz_attempts`)
 *       3. Completed full-length mock test (`mock_results`, excluding quick_mock / qm_* / lesson_* / pyq_*)
 *       4. Verified PYQ practice session (`mock_results` pyq_*)
 *       5. Verified completed revision (`student_revisions` with status === 'completed')
 *   - Non-qualifying events (logins, page loads, in-progress lesson opens, Quick Mocks, scheduled future slots,
 *     re-reading already-completed lessons, and historical `reconciled_at` timestamps) NEVER manufacture a streak day.
 *   - All calendar day comparisons convert timestamps to `Asia/Kolkata` (`UTC+05:30`).
 */

const STREAK_TIMEZONE = "Asia/Kolkata";

const istDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: STREAK_TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});

function toIstDateKey(ts) {
  if (ts === null || ts === undefined || ts === "") return null;
  const d = ts instanceof Date ? ts : new Date(ts);
  if (Number.isNaN(d.getTime())) return null;
  const parts = istDateFormatter.formatToParts(d);
  const y = parts.find(p => p.type === "year")?.value;
  const m = parts.find(p => p.type === "month")?.value;
  const day = parts.find(p => p.type === "day")?.value;
  if (!y || !m || !day) return null;
  return `${y}-${m}-${day}`;
}

function addDaysToIstKey(dateKey, deltaDays) {
  if (typeof dateKey !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return null;
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return [
    dt.getUTCFullYear(),
    String(dt.getUTCMonth() + 1).padStart(2, "0"),
    String(dt.getUTCDate()).padStart(2, "0")
  ].join("-");
}

function normalizeChapterId(rawId) {
  if (!rawId) return "";
  return String(rawId).replace(/^lesson_/, "").trim();
}

function isQuickMockId(mockId) {
  return Boolean(mockId && (mockId === "quick_mock" || String(mockId).startsWith("qm_")));
}

/**
 * Extracts normalized, Asia/Kolkata date-stamped qualifying events from raw tables.
 */
function extractQualifyingActivityEvents({
  mockResults = [],
  parentAttempts = [],
  lessonSessions = [],
  revisions = []
} = {}) {
  const safeMocks = Array.isArray(mockResults) ? mockResults : [];
  const safeQuizzes = Array.isArray(parentAttempts) ? parentAttempts : [];
  const safeLessons = Array.isArray(lessonSessions) ? lessonSessions : [];
  const safeRevisions = Array.isArray(revisions) ? revisions : [];

  const lessonEventsMap = new Map();
  const mockDates = [];
  const pyqDates = [];
  const seenMockIds = new Set();
  const seenPyqIds = new Set();

  // 1. Lesson completion markers in mock_results preserve the immutable original `created_at` completion timestamp
  safeMocks.forEach((r, idx) => {
    if (!r || isQuickMockId(r.mock_id)) return;
    const mockId = String(r.mock_id || "");
    const isLesson = r.mock_title === "SMART_LESSON" || mockId.startsWith("lesson_");
    const isPyq = mockId.startsWith("pyq_");

    if (isLesson) {
      const chapId = normalizeChapterId(mockId);
      const ts = r.created_at || r.completed_at;
      const dateKey = toIstDateKey(ts);
      if (chapId && dateKey && !lessonEventsMap.has(chapId)) {
        lessonEventsMap.set(chapId, {
          id: r.id ? String(r.id) : `lesson_${chapId}_${idx}`,
          chapterId: chapId,
          dateKey,
          completedAt: new Date(ts).toISOString(),
          source: "mock_results"
        });
      }
      return;
    }

    if (isPyq) {
      const dedupeKey = r.id ? `id:${r.id}` : `pyq:${mockId}:${r.created_at || idx}`;
      if (seenPyqIds.has(dedupeKey)) return;
      seenPyqIds.add(dedupeKey);
      const dateKey = toIstDateKey(r.created_at || r.completed_at);
      if (dateKey) pyqDates.push(dateKey);
      return;
    }

    // Full-length mock test
    if (r.score !== undefined && r.score !== null) {
      const dedupeKey = r.id ? `id:${r.id}` : `mock:${mockId}:${r.created_at || idx}`;
      if (seenMockIds.has(dedupeKey)) return;
      seenMockIds.add(dedupeKey);
      const dateKey = toIstDateKey(r.created_at || r.completed_at);
      if (dateKey) mockDates.push(dateKey);
    }
  });

  // 2. Fallback to `student_lesson_sessions` ONLY when status === 'completed' and no immutable mock_results row exists.
  // Never count 'started', 'in_progress', or 'viewed_to_end' opens/reads as completed streak days.
  safeLessons.forEach((ls, idx) => {
    if (!ls || ls.status !== "completed" || ls.status === "module_meta") return;
    if (typeof ls.chapter_id === "string" && ls.chapter_id.startsWith("__modprog__")) return;
    const chapId = normalizeChapterId(ls.chapter_id || ls.id);
    if (!chapId || lessonEventsMap.has(chapId)) return;
    const ts = ls.completed_at || ls.last_active_at || ls.created_at;
    const dateKey = toIstDateKey(ts);
    if (dateKey) {
      lessonEventsMap.set(chapId, {
        id: ls.id ? String(ls.id) : `session_${chapId}_${idx}`,
        chapterId: chapId,
        dateKey,
        completedAt: new Date(ts).toISOString(),
        source: "student_lesson_sessions"
      });
    }
  });

  // 3. Completed chapter quiz attempts (strictly using original attempt timestamp, NEVER reconciled_at)
  const seenQuizIds = new Set();
  const quizEvents = [];
  safeQuizzes.forEach((qa, idx) => {
    if (!qa) return;
    if (qa.status && qa.status !== "completed") return;
    const chapId = normalizeChapterId(qa.chapter_id);
    const ts = qa.completed_at || qa.created_at || qa.started_at;
    const dateKey = toIstDateKey(ts);
    if (!chapId || !dateKey) return;
    const dedupeKey = qa.id ? `id:${qa.id}` : qa.submission_id ? `sub:${qa.submission_id}` : `q:${chapId}:${dateKey}:${idx}`;
    if (seenQuizIds.has(dedupeKey)) return;
    seenQuizIds.add(dedupeKey);
    quizEvents.push({
      id: qa.id ? String(qa.id) : dedupeKey,
      chapterId: chapId,
      dateKey,
      completedAt: new Date(ts).toISOString()
    });
  });

  // 4. Verified completed revisions
  const seenRevisionIds = new Set();
  const revisionEvents = [];
  safeRevisions.forEach((rev, idx) => {
    if (!rev) return;
    if (rev.status && rev.status !== "completed") return;
    const chapId = normalizeChapterId(rev.chapter_id);
    const ts = rev.completed_at || rev.started_at || rev.created_at;
    const dateKey = toIstDateKey(ts);
    if (!dateKey) return;
    const dedupeKey = rev.id ? `id:${rev.id}` : `rev:${chapId}:${dateKey}:${idx}`;
    if (seenRevisionIds.has(dedupeKey)) return;
    seenRevisionIds.add(dedupeKey);
    revisionEvents.push({
      id: rev.id ? String(rev.id) : dedupeKey,
      chapterId: chapId || "general",
      dateKey,
      completedAt: new Date(ts).toISOString()
    });
  });

  const lessonEvents = Array.from(lessonEventsMap.values());
  const activityDateKeys = new Set();
  lessonEvents.forEach(e => activityDateKeys.add(e.dateKey));
  quizEvents.forEach(e => activityDateKeys.add(e.dateKey));
  revisionEvents.forEach(e => activityDateKeys.add(e.dateKey));
  mockDates.forEach(d => activityDateKeys.add(d));
  pyqDates.forEach(d => activityDateKeys.add(d));

  return {
    lessonEvents,
    quizEvents,
    mockDates,
    pyqDates,
    revisionEvents,
    activityDateKeys
  };
}

/**
 * Computes canonical study streak metadata in Asia/Kolkata from qualifying learning events.
 */
function calculateStudyStreak({
  mockResults = [],
  parentAttempts = [],
  lessonSessions = [],
  revisions = [],
  now = new Date()
} = {}) {
  const events = extractQualifyingActivityEvents({
    mockResults,
    parentAttempts,
    lessonSessions,
    revisions
  });

  const sortedDesc = Array.from(events.activityDateKeys).sort((a, b) => b.localeCompare(a));
  const todayIst = toIstDateKey(now) || toIstDateKey(new Date());
  const yesterdayIst = addDaysToIstKey(todayIst, -1);

  let currentStreak = 0;
  if (sortedDesc.length > 0 && (sortedDesc[0] === todayIst || sortedDesc[0] === yesterdayIst)) {
    let cursor = sortedDesc[0];
    while (cursor && events.activityDateKeys.has(cursor)) {
      currentStreak += 1;
      cursor = addDaysToIstKey(cursor, -1);
    }
  }

  let longestStreak = 0;
  if (sortedDesc.length > 0) {
    const sortedAsc = [...sortedDesc].reverse();
    let run = 1;
    longestStreak = 1;
    for (let i = 1; i < sortedAsc.length; i += 1) {
      if (addDaysToIstKey(sortedAsc[i - 1], 1) === sortedAsc[i]) {
        run += 1;
        if (run > longestStreak) longestStreak = run;
      } else {
        run = 1;
      }
    }
  }

  return {
    currentStreak,
    longestStreak,
    lastQualifyingActivityDate: sortedDesc[0] || null,
    hasStudiedToday: Boolean(todayIst && events.activityDateKeys.has(todayIst)),
    activeDates: sortedDesc,
    timezone: STREAK_TIMEZONE,
    events
  };
}

module.exports = {
  STREAK_TIMEZONE,
  toIstDateKey,
  addDaysToIstKey,
  extractQualifyingActivityEvents,
  calculateStudyStreak
};
