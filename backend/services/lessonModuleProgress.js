/**
 * Per-module lesson progress encoder/normalizer supporting both:
 *   1. Native `student_lesson_sessions.module_progress` JSONB column (post-migration)
 *   2. Safe existing-schema metadata fallback (`chapter_id = '__modprog__<chapter>'`,
 *      `status = 'module_meta'`, bitmask in `scroll_progress` INT) so existing
 *      student completions in `mock_results` and `student_lesson_sessions` are NEVER
 *      overwritten or reset, and progress syncs across sessions even before SQL migration.
 */

const MODPROG_PREFIX = '__modprog__';

function encodeBitmask(indices = []) {
  let mask = 0;
  for (const idx of indices) {
    const n = Number(idx);
    if (Number.isInteger(n) && n >= 0 && n < 30) {
      mask |= 1 << n;
    }
  }
  return mask;
}

function decodeBitmask(mask, totalModules = 0) {
  const numeric = Number(mask) || 0;
  const out = [];
  const cap = Math.min(30, Math.max(0, Number(totalModules) || 30));
  for (let i = 0; i < cap; i++) {
    if ((numeric & (1 << i)) !== 0) {
      out.push(i);
    }
  }
  return out;
}

function normalizeCompletedIndices(rawIndices, totalModules) {
  const max = Number.isFinite(Number(totalModules)) && Number(totalModules) > 0 ? Number(totalModules) : 30;
  const seen = new Set();
  if (Array.isArray(rawIndices)) {
    for (const val of rawIndices) {
      const n = Number(val);
      if (Number.isInteger(n) && n >= 0 && n < max) {
        seen.add(n);
      }
    }
  }
  return Array.from(seen).sort((a, b) => a - b);
}

/**
 * Resolves module completion indices for a student chapter without discarding legacy completions.
 */
function buildModuleProgressState({
  chapterId,
  totalModules,
  legacyModuleCount = totalModules,
  legacyChapterCompleted = false,
  storedProgress = null,
}) {
  const cleanId = String(chapterId || '').replace(/^lesson_/, '');
  const total = Math.max(1, Number(totalModules) || 1);
  const legacyCount = Math.min(total, Math.max(0, Number(legacyModuleCount ?? total) || 0));

  const completedSet = new Set();

  if (storedProgress && Array.isArray(storedProgress.completedIndices)) {
    for (const idx of normalizeCompletedIndices(storedProgress.completedIndices, total)) {
      completedSet.add(idx);
    }
  }

  // If the chapter was completed under an earlier module count (e.g., 5 modules for phy_units),
  // preserve those original legacy modules as completed while leaving newly added modules uncompleted
  // unless explicitly completed by the student.
  if (legacyChapterCompleted) {
    const seedCount = total > legacyCount ? legacyCount : total;
    for (let i = 0; i < seedCount; i++) {
      completedSet.add(i);
    }
  }

  const completedIndices = Array.from(completedSet).sort((a, b) => a - b);
  const pendingNewModules = [];
  for (let i = legacyCount; i < total; i++) {
    if (!completedSet.has(i)) {
      pendingNewModules.push(i + 1); // 1-based module number for UI clarity
    }
  }

  return {
    chapterId: cleanId,
    completedIndices,
    totalModules: total,
    legacyModuleCount: legacyCount,
    legacyPreserved: Boolean(legacyChapterCompleted && total > legacyCount),
    newModulesAvailable: Boolean(legacyChapterCompleted && pendingNewModules.length > 0),
    pendingNewModules,
    allModulesCompleted: completedIndices.length >= total,
  };
}

function isModuleMetaSession(row) {
  if (!row) return false;
  return (
    row.status === 'module_meta' ||
    (typeof row.chapter_id === 'string' && row.chapter_id.startsWith(MODPROG_PREFIX))
  );
}

/**
 * Extracts a map `{ [chapterId]: { completedIndices, totalModules, updatedAt } }`
 * from raw `student_lesson_sessions` rows (supporting both native JSONB & metadata rows).
 */
function extractModuleProgressMap(lessonSessions = []) {
  const map = {};
  const safeRows = Array.isArray(lessonSessions) ? lessonSessions : [];

  for (const row of safeRows) {
    if (!row || !row.chapter_id) continue;
    if (row.chapter_id.startsWith(MODPROG_PREFIX)) {
      const targetChapter = row.chapter_id.slice(MODPROG_PREFIX.length);
      if (!targetChapter) continue;
      const decoded = decodeBitmask(row.scroll_progress, 30);
      map[targetChapter] = {
        completedIndices: decoded,
        updatedAt: row.last_active_at || null,
        source: 'session_meta_bitmask',
      };
      continue;
    }

    if (row.module_progress && Array.isArray(row.module_progress.completedIndices)) {
      const cleanId = String(row.chapter_id).replace(/^lesson_/, '');
      map[cleanId] = {
        completedIndices: normalizeCompletedIndices(
          row.module_progress.completedIndices,
          row.module_progress.totalModules || 30
        ),
        totalModules: row.module_progress.totalModules || undefined,
        updatedAt: row.module_progress.updatedAt || row.last_active_at || null,
        source: 'native_jsonb',
      };
    }
  }

  return map;
}

module.exports = {
  MODPROG_PREFIX,
  encodeBitmask,
  decodeBitmask,
  normalizeCompletedIndices,
  buildModuleProgressState,
  isModuleMetaSession,
  extractModuleProgressMap,
};
