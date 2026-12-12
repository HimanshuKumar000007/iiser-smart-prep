/**
 * IISER SmartPrep — IAT Syllabus & Interactive NCERT Checklist Controller
 * Pure browser + Node-testable state, filtering & storage fallback helper.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'smartprep_syllabus_checklist_v1';
  const SUBJECTS = ['physics', 'chemistry', 'mathematics', 'biology'];
  const VALID_CLASSES = ['all', '11', '12'];
  const VALID_STATUS = ['all', 'todo', 'done'];

  const SUBJECT_TOTALS = {
    physics: 28,
    chemistry: 19,
    mathematics: 27,
    biology: 32
  };

  function filterChapterRecord(item, filters) {
    const f = filters || {};
    const subj = f.subject || 'all';
    const cls = f.classLevel || 'all';
    const status = f.status || 'all';
    const query = String(f.query || '').trim().toLowerCase();

    if (subj !== 'all' && item.subject !== subj) return false;
    if (cls !== 'all' && String(item.classLevel) !== String(cls)) return false;
    if (status === 'done' && !item.done) return false;
    if (status === 'todo' && item.done) return false;
    if (query) {
      const haystack = `${item.title || ''} ${item.topics || ''} ${item.officialTopics || ''} ${item.subject || ''}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  }

  function sanitizeCompletedMap(rawObj) {
    if (!rawObj || typeof rawObj !== 'object' || Array.isArray(rawObj)) return {};
    const clean = {};
    for (const [key, val] of Object.entries(rawObj)) {
      if (typeof key === 'string' && /^[a-z]+-\d+$/i.test(key) && val === true) {
        clean[key] = true;
      }
    }
    return clean;
  }

  function computeProgressSummary(items, completedMap) {
    const map = sanitizeCompletedMap(completedMap);
    const summary = {
      total: 0,
      done: 0,
      remaining: 0,
      pct: 0,
      bySubject: {
        physics: { total: 0, done: 0, remaining: 0, pct: 0 },
        chemistry: { total: 0, done: 0, remaining: 0, pct: 0 },
        mathematics: { total: 0, done: 0, remaining: 0, pct: 0 },
        biology: { total: 0, done: 0, remaining: 0, pct: 0 }
      },
      byClass: {
        '11': { total: 0, done: 0, remaining: 0, pct: 0 },
        '12': { total: 0, done: 0, remaining: 0, pct: 0 }
      }
    };

    for (const item of (items || [])) {
      const isDone = Boolean(map[item.id]);
      summary.total += 1;
      if (isDone) summary.done += 1;
      if (summary.bySubject[item.subject]) {
        summary.bySubject[item.subject].total += 1;
        if (isDone) summary.bySubject[item.subject].done += 1;
      }
      const ck = String(item.classLevel);
      if (summary.byClass[ck]) {
        summary.byClass[ck].total += 1;
        if (isDone) summary.byClass[ck].done += 1;
      }
    }

    summary.remaining = Math.max(0, summary.total - summary.done);
    summary.pct = summary.total > 0 ? Math.round((summary.done / summary.total) * 100) : 0;
    for (const s of SUBJECTS) {
      const b = summary.bySubject[s];
      b.remaining = Math.max(0, b.total - b.done);
      b.pct = b.total > 0 ? Math.round((b.done / b.total) * 100) : 0;
    }
    for (const ck of ['11', '12']) {
      const c = summary.byClass[ck];
      c.remaining = Math.max(0, c.total - c.done);
      c.pct = c.total > 0 ? Math.round((c.done / c.total) * 100) : 0;
    }
    return summary;
  }

  function formatSummaryText(items, completedMap) {
    const s = computeProgressSummary(items, completedMap);
    const lines = [
      'IISER IAT Syllabus Progress Summary (SmartPrep Checklist)',
      'Reference: Official IAT 2026 Brochure Syllabus (formal 2027 syllabus awaits release on iiseradmission.in).',
      `Overall Progress: ${s.done} / ${s.total} chapters completed (${s.pct}%) — ${s.remaining} remaining`,
      `- Physics: ${s.bySubject.physics.done} / ${s.bySubject.physics.total} (${s.bySubject.physics.pct}%)`,
      `- Chemistry: ${s.bySubject.chemistry.done} / ${s.bySubject.chemistry.total} (${s.bySubject.chemistry.pct}%)`,
      `- Mathematics: ${s.bySubject.mathematics.done} / ${s.bySubject.mathematics.total} (${s.bySubject.mathematics.pct}%)`,
      `- Biology: ${s.bySubject.biology.done} / ${s.bySubject.biology.total} (${s.bySubject.biology.pct}%)`,
      `Class Breakdown: Class 11 (${s.byClass['11'].done}/${s.byClass['11'].total}) | Class 12 (${s.byClass['12'].done}/${s.byClass['12'].total})`
    ];
    return lines.join('\n');
  }

  function createStorageAdapter(storageObj) {
    let available = true;
    let recoveredCorruptData = false;
    function readMap() {
      recoveredCorruptData = false;
      try {
        if (!storageObj) throw new Error('Unavailable');
        const raw = storageObj.getItem(STORAGE_KEY);
        available = true;
        if (!raw) return {};
        try {
          const parsed = JSON.parse(raw);
          const sanitized = sanitizeCompletedMap(parsed);
          if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            recoveredCorruptData = true;
            storageObj.setItem(STORAGE_KEY, JSON.stringify(sanitized));
          }
          return sanitized;
        } catch (_) {
          recoveredCorruptData = true;
          try { storageObj.setItem(STORAGE_KEY, '{}'); } catch (__) {}
          return {};
        }
      } catch (_) {
        available = false;
        return {};
      }
    }
    function writeMap(map) {
      const sanitized = sanitizeCompletedMap(map);
      try {
        if (!storageObj) throw new Error('Unavailable');
        storageObj.setItem(STORAGE_KEY, JSON.stringify(sanitized));
        available = true;
        return true;
      } catch (_) {
        available = false;
        return false;
      }
    }
    function clearMap() {
      try {
        if (!storageObj) throw new Error('Unavailable');
        storageObj.removeItem(STORAGE_KEY);
        available = true;
        return true;
      } catch (_) {
        available = false;
        return false;
      }
    }
    return {
      readMap,
      writeMap,
      clearMap,
      isAvailable: () => available,
      wasCorruptedRecovered: () => recoveredCorruptData
    };
  }

  global.IAT_SYLLABUS_CHECKLIST = {
    STORAGE_KEY,
    SUBJECTS,
    VALID_CLASSES,
    VALID_STATUS,
    SUBJECT_TOTALS,
    sanitizeCompletedMap,
    filterChapterRecord,
    computeProgressSummary,
    formatSummaryText,
    createStorageAdapter
  };
})(typeof window !== 'undefined' ? window : globalThis);
