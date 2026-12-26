import { Atom, Dna, FlaskConical, Pi } from 'lucide-react';
import { LESSONS_DATA } from '../../data/lessons';
import { formatTopicLabel } from '../../data/topicLabels';
import catalog from '../../data/mockTests/mockCatalog.json';
import { count, percentage, requireData } from '../../hooks/useStudentResource';
import type { MockResultAnalysisData } from '../../hooks/useMockResultAnalysis';
import type { SlsDashboardData } from '../../types/sls';
import { resolveCanonicalMastery } from './masteryDisplay';

export const subjects = [
  { name: 'Physics', tone: 'sky', icon: Atom },
  { name: 'Chemistry', tone: 'mint', icon: FlaskConical },
  { name: 'Mathematics', tone: 'violet', icon: Pi },
  { name: 'Biology', tone: 'peach', icon: Dna },
];

const chapters = new Map(LESSONS_DATA.map(item => [item.id, item]));
const papers = new Map(catalog.filter(m => m.questions === 60).map(m => [m.id, m]));
export const baseline = papers.get('IAT_FULL_01')!;
export const diagnostic = 'mock_tests:mocks:' + baseline.id;
export const reportDate = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

type Counts = { correct: number; wrong: number; skipped: number };
export type Attempt = Counts & { id: string; mockId: string; completedAt: string; marks: number };
function validCounts(row: Counts, questions: number) {
  return count(row?.correct) && count(row.wrong) && count(row.skipped) &&
    row.correct + row.wrong + row.skipped === questions;
}

// API score counts correct answers. These are display marks under the player's +4/−1 rule.
const marks = (row: Counts) => 4 * row.correct - row.wrong;
export function parseHistory(value: unknown): Attempt[] {
  const response = value as { success: boolean; history: Attempt[] };
  requireData(response?.success === true && Array.isArray(response.history));
  const ids = new Set<string>();
  const attempts: Attempt[] = [];
  for (const row of response.history) {
    requireData(typeof row?.mockId === 'string');
    if (!papers.has(row.mockId)) continue;
    const id = String(row.id ?? '');
    requireData(/^[\w-]+$/.test(id) && !ids.has(id) && typeof row.completedAt === 'string' &&
      Number.isFinite(Date.parse(row.completedAt)) && validCounts(row, 60));
    ids.add(id);
    attempts.push({ ...row, id, marks: marks(row) });
  }
  return attempts.sort((a, b) => Date.parse(a.completedAt) - Date.parse(b.completedAt) || a.id.localeCompare(b.id));
}

export function parseAnalysis(payload: unknown, paper: Attempt) {
  const row = payload as MockResultAnalysisData;
  const summary = row?.summary;
  requireData(row?.success === true && row.hasData === true && String(row.result?.resultId) === paper.id &&
    row.result.mockId === paper.mockId && summary?.totalQuestions === 60 && validCounts(summary, 60) &&
    summary.correct === paper.correct && summary.wrong === paper.wrong && summary.skipped === paper.skipped);
  const answered = paper.correct + paper.wrong;
  const { state, requiredForReliableEvaluation: threshold, answeredQuestions } = row.evidence ?? {};
  requireData(answeredQuestions === answered && count(threshold) && threshold > 0 && threshold <= 60 &&
    state === (!answered ? 'NONE' : answered < threshold ? 'LIMITED' : 'SUFFICIENT'));
  const readiness = row.iiserReadiness;
  if (state === 'SUFFICIENT') {
    requireData(percentage(readiness?.readinessScore) && typeof readiness?.readinessLevel === 'string');
  }
  requireData(Array.isArray(row.subjectBreakdown));
  const parts = subjects.map(subject => {
    const piece = row.subjectBreakdown?.find(s => s?.subject === subject.name);
    if (!piece || piece.totalQuestions !== 15 || !validCounts(piece, 15)) return null;
    return { ...subject, ...piece, marks: marks(piece) };
  });
  // Older attempts may not have question rows. Never spread an aggregate across subjects.
  const breakdown = parts.every(p => p !== null) && row.subjectBreakdown.length === 4 &&
    (['correct', 'wrong', 'skipped'] as const).every(key => parts.reduce((n, p) => n + p![key], 0) === paper[key])
    ? parts.filter(p => p !== null) : null;
  return { answered, threshold, breakdown, readiness: state === 'SUFFICIENT' ? readiness : null };
}

export type Analysis = ReturnType<typeof parseAnalysis>;
export type Priority = {
  id: string; chapter: string; title: string; subject: string; count: number; unit: string;
  priority: string; accuracy: number; weight: number; due: boolean; historicalOnly?: boolean;
};

const labels = { critical: 'High priority', high: 'High priority', moderate: 'Needs practice', mild: 'Review' };
export function getPriorities(lessons: SlsDashboardData) {
  const analysis = lessons.weaknesses?.weaknessAnalysis;
  const due = new Set(lessons.revision?.revisionQueue.filter(item => item?.isDue).map(item => item.chapterId));
  const entries: Priority[] = [];
  let measured =
    (lessons.analytics?.analytics?.overall?.totalAttempts ?? 0) > 0 ||
    (lessons.mastery?.mastery?.some(m => m.attemptCount > 0) ?? false);
  let invalid = false;
  if (analysis) {
    const seen = new Set<string>();
    const ids = new Set<string>();
    for (const item of [...analysis.weakTopics, ...analysis.weakChapters]) {
      if (!item || typeof item !== 'object') { invalid = true; continue; }
      const chapter = chapters.get(item.chapterId);
      const topic = 'topicId' in item;
      const samples = topic ? item.questionCount ?? item.questionsAttempted : item.attempts;
      if (!count(samples) || !percentage(item.accuracy) || !percentage(item.weaknessScore)) {
        invalid = true;
        continue;
      }
      // Match slsWeaknessEngine. Its weak lists can also contain severity "none".
      if (samples < (topic ? 3 : 1) || !['low', 'medium', 'high'].includes(item.evidenceLevel)) continue;
      measured = true;
      if (String(item.severity) === 'none') continue;
      if (!chapter || !Object.hasOwn(labels, item.severity)) { invalid = true; continue; }
      if (!topic && seen.has(chapter.id)) continue;
      const title = topic
        ? (typeof item.topicTitle === 'string' && item.topicTitle.trim() ? item.topicTitle : formatTopicLabel(item.topicId))
        : chapter.title;
      const id = chapter.id + '-' + title;
      if (ids.has(id)) continue;
      ids.add(id);
      seen.add(chapter.id);
      entries.push({
        id, chapter: chapter.id, title, subject: chapter.subject, count: samples, unit: topic ? 'questions' : samples === 1 ? 'quiz' : 'quizzes',
        accuracy: Math.round(item.accuracy),
        priority: (topic && ((item as any).historicalOnly || (item as any).resolvedInLatestAttempt)) ? 'Resolved recently' : labels[item.severity],
        weight: item.weaknessScore,
        due: due.has(chapter.id),
        historicalOnly: Boolean(topic && ((item as any).historicalOnly || (item as any).resolvedInLatestAttempt)),
      });
    }
  }
  return { entries: entries.sort((a, b) => b.weight - a.weight), measured, invalid };
}

export type RevisitConcept = {
  id: string;
  chapter: string;
  chapterTitle: string;
  subject: string;
  title: string;
  accuracy: number;
  missedCount: number;
  sampleSize: number;
  historicalOnly?: boolean;
};

export function getConceptsToRevisit(lessons: SlsDashboardData): RevisitConcept[] {
  const wa = lessons.weaknesses?.weaknessAnalysis;
  const chapters = lessons.analytics?.analytics?.chapters ?? [];
  const latestQuizByChapter = new Map<string, { wrong: number }>();
  for (const r of lessons.analytics?.analytics?.recentAttempts ?? []) {
    if (r?.chapterId && !latestQuizByChapter.has(r.chapterId)) {
      latestQuizByChapter.set(r.chapterId, { wrong: r.wrong ?? 0 });
    }
  }
  const chapterSubject = new Map<string, { subject: string; title: string }>(
    LESSONS_DATA.map((l) => [l.id, { subject: l.subject, title: l.title }])
  );
  chapters.forEach((c) => {
    if (!chapterSubject.has(c.chapterId)) {
      chapterSubject.set(c.chapterId, { subject: c.subject, title: c.chapterId });
    }
  });

  const out: RevisitConcept[] = [];
  const seen = new Set<string>();
  const addItem = (
    chapterId: string,
    topicId: string,
    topicTitle: string | undefined,
    accuracy: number,
    missedCount: number,
    sampleSize: number,
    historicalFlag?: boolean
  ) => {
    const key = `${chapterId}::${topicId}`;
    if (seen.has(key) || !topicId) return;
    seen.add(key);
    const meta = chapterSubject.get(chapterId);
    if (!meta || !subjects.some((s) => s.name === meta.subject)) return;
    const latestCh = latestQuizByChapter.get(chapterId);
    const historicalOnly = Boolean(historicalFlag || (latestCh && latestCh.wrong === 0));
    out.push({
      id: key,
      chapter: chapterId,
      chapterTitle: meta.title,
      subject: meta.subject,
      title: topicTitle || formatTopicLabel(topicId),
      accuracy: Math.round(accuracy),
      missedCount: Math.max(1, missedCount),
      sampleSize: Math.max(1, sampleSize),
      historicalOnly,
    });
  };

  for (const t of [...(wa?.conceptsToRevisit ?? []), ...(wa?.insufficientEvidence?.topics ?? [])]) {
    if (!t || (t.accuracy ?? 100) >= 100) continue;
    addItem(
      t.chapterId,
      t.topicId,
      t.topicTitle,
      t.accuracy,
      t.incorrectCount ?? 1,
      t.questionsAttempted ?? t.questionCount ?? 1,
      Boolean((t as any).historicalOnly || (t as any).resolvedInLatestAttempt)
    );
  }

  for (const t of lessons.analytics?.analytics?.topics ?? []) {
    if (!t || ((t.wrong ?? 0) <= 0 && (t.accuracy ?? 100) >= 100)) continue;
    addItem(
      t.chapterId,
      t.topicId,
      t.topicTitle,
      t.accuracy,
      t.wrong || 1,
      t.attempts || 1,
      Boolean(t.resolvedInLatestAttempt)
    );
  }

  return out.sort(
    (a, b) =>
      (a.historicalOnly ? 1 : 0) - (b.historicalOnly ? 1 : 0) ||
      b.missedCount - a.missedCount ||
      a.accuracy - b.accuracy
  );
}

export function normalizeChapterAlias(rawChapterId?: string | null): string {
  const clean = String(rawChapterId || '').replace(/^lesson_/, '').replace(/::quiz$/, '').trim();
  if (clean === 'math_algebra') return 'math_complex';
  return clean;
}

export function normalizeTopicAlias(rawTopicId?: string | null, rawChapterId?: string | null): string {
  const topic = String(rawTopicId || '').trim();
  const chap = normalizeChapterAlias(rawChapterId);
  if ((chap === 'math_complex' || rawChapterId === 'math_algebra') && topic === 'quadratic-equations') {
    return 'quadratic-equations-roots';
  }
  return topic;
}

export function isPurelySkippedWeaknessTopic(t: {
  isSkippedOnly?: boolean;
  accuracy?: number | null;
  incorrectCount?: number | null;
  wrong?: number | null;
  correctCount?: number | null;
  correct?: number | null;
  skippedCount?: number | null;
  unanswered?: number | null;
  latestOutcome?: string | null;
} | null | undefined): boolean {
  if (!t) return true;
  if (t.isSkippedOnly === true) return true;
  const wrong = t.incorrectCount ?? t.wrong ?? 0;
  const correct = t.correctCount ?? t.correct ?? 0;
  const skipped = t.skippedCount ?? t.unanswered ?? 0;
  if (wrong === 0 && skipped > 0 && correct === 0) return true;
  if (t.latestOutcome === 'unanswered' && wrong === 0) return true;
  return false;
}

export type WeakAreaTopicStatus = 'needs_attention' | 'worth_revisiting' | 'recently_resolved';

export type WeakAreaSkippedItem = {
  id: string;
  chapter: string;
  chapterTitle: string;
  subject: string;
  topicId: string;
  title: string;
  skippedCount: number;
};

export type WeakAreaTopicItem = {
  id: string;
  chapter: string;
  chapterTitle: string;
  subject: string;
  topicId: string;
  title: string;
  accuracy: number;
  totalResponses: number;
  uniqueQuestions: number;
  missedCount: number;
  latestOutcome: 'correct' | 'incorrect' | 'unanswered';
  latestAssessedAt: string | null;
  evidenceStrength: 'limited' | 'developing' | 'established';
  status: WeakAreaTopicStatus;
  priorityLabel: string;
  historicalOnly: boolean;
  due: boolean;
  weight: number;
};

export type WeakAreaCollections = {
  active: WeakAreaTopicItem[];
  resolved: WeakAreaTopicItem[];
  skipped: WeakAreaSkippedItem[];
  all: WeakAreaTopicItem[];
  countsBySubject: Record<string, { active: number; resolved: number; total: number }>;
  measured: boolean;
  invalid: boolean;
};

const INFER_SUBJECT_BY_PREFIX: Array<[RegExp, string]> = [
  [/^phy_/i, 'Physics'],
  [/^chem_/i, 'Chemistry'],
  [/^math_/i, 'Mathematics'],
  [/^bio_/i, 'Biology'],
];
function inferSubjectFromChapter(chapterId: string): string | null {
  for (const [re, subj] of INFER_SUBJECT_BY_PREFIX) {
    if (re.test(chapterId)) return subj;
  }
  return null;
}

/**
 * Single authoritative Weak Areas + Dashboard topic priority collection.
 * Strictly excludes skipped/unanswered-only topics from active/resolved weaknesses,
 * normalizes legacy chapter aliases (math_algebra -> math_complex), deduplicates by
 * (chapterId, topicId), and exposes skipped topics separately as coverage gaps.
 */
export function getWeakAreaCollections(lessons: SlsDashboardData): WeakAreaCollections {
  const { measured: quizMeasured, invalid } = getPriorities(lessons);
  const wa = lessons.weaknesses?.weaknessAnalysis;
  const analyticsTopics = lessons.analytics?.analytics?.topics ?? [];
  const hasTopicEvidence = analyticsTopics.some(t => !isPurelySkippedWeaknessTopic(t) && ((t.correct ?? 0) + (t.wrong ?? 0)) > 0);
  const measured = Boolean(quizMeasured || hasTopicEvidence || (wa?.weakTopics?.length ?? 0) > 0 || (wa?.conceptsToRevisit?.length ?? 0) > 0);

  const latestQuizByChapter = new Map<string, { wrong: number; unanswered: number; completedAt: string | null }>();
  for (const r of lessons.analytics?.analytics?.recentAttempts ?? []) {
    if (!r?.chapterId) continue;
    const chId = normalizeChapterAlias(r.chapterId);
    const prev = latestQuizByChapter.get(chId);
    const curMs = r.completedAt ? Date.parse(r.completedAt) : 0;
    const prevMs = prev?.completedAt ? Date.parse(prev.completedAt) : -1;
    if (!prev || curMs > prevMs) {
      latestQuizByChapter.set(chId, {
        wrong: r.wrong ?? 0,
        unanswered: (r as { unanswered?: number }).unanswered ?? 0,
        completedAt: r.completedAt ?? null,
      });
    }
  }
  const dueChapters = new Set(
    (lessons.revision?.revisionQueue ?? []).filter(item => item?.isDue).map(item => normalizeChapterAlias(item.chapterId))
  );
  const chapterMeta = new Map<string, { subject: string; title: string }>(
    LESSONS_DATA.map(l => [l.id, { subject: l.subject, title: l.title }])
  );
  for (const c of lessons.analytics?.analytics?.chapters ?? []) {
    if (c?.chapterId) {
      const chId = normalizeChapterAlias(c.chapterId);
      if (!chapterMeta.has(chId)) {
        chapterMeta.set(chId, { subject: c.subject, title: chId });
      }
    }
  }
  const resolveChapterMeta = (chapterId: string): { subject: string; title: string } | null => {
    const direct = chapterMeta.get(chapterId);
    if (direct) return direct;
    const subj = inferSubjectFromChapter(chapterId);
    if (!subj) return null;
    const pretty = chapterId.replace(/^(phy|chem|math|bio)_/i, '').replace(/_/g, ' ');
    return { subject: subj, title: pretty.charAt(0).toUpperCase() + pretty.slice(1) };
  };
  const analyticsTopicByKey = new Map<string, (typeof analyticsTopics)[number]>();
  for (const t of analyticsTopics) {
    if (t?.chapterId && t?.topicId) {
      const ch = normalizeChapterAlias(t.chapterId);
      const top = normalizeTopicAlias(t.topicId, t.chapterId);
      analyticsTopicByKey.set(`${ch}::${top}`, t);
    }
  }

  const byKey = new Map<string, WeakAreaTopicItem>();
  const register = (params: {
    chapterId: string;
    topicId: string;
    topicTitle?: string;
    accuracy: number;
    missedCount: number;
    totalResponses: number;
    uniqueQuestions?: number;
    latestOutcome?: 'correct' | 'incorrect' | 'unanswered' | null;
    latestAssessedAt?: string | null;
    resolvedInLatest?: boolean;
    historicalFlag?: boolean;
    severity?: string;
    weight?: number;
  }) => {
    const chapterId = normalizeChapterAlias(params.chapterId);
    const topicId = normalizeTopicAlias(params.topicId, params.chapterId);
    if (!chapterId || !topicId) return;
    if (params.latestOutcome === 'unanswered' && params.missedCount <= 0) return;
    const key = `${chapterId}::${topicId}`;
    const meta = resolveChapterMeta(chapterId);
    if (!meta || !subjects.some(s => s.name === meta.subject)) return;
    if ((params.accuracy ?? 100) >= 100 && params.missedCount <= 0) return;

    const aTopic = analyticsTopicByKey.get(key) as
      | (typeof analyticsTopics[number] & {
          distinctQuestions?: number;
          latestOutcome?: 'correct' | 'incorrect' | 'unanswered' | null;
          latestAssessedAt?: string | null;
          resolvedInLatestAttempt?: boolean;
        })
      | undefined;
    const latestCh = latestQuizByChapter.get(chapterId);
    const derivedOutcome: 'correct' | 'incorrect' | 'unanswered' =
      params.latestOutcome ??
      aTopic?.latestOutcome ??
      (params.resolvedInLatest || aTopic?.resolvedInLatestAttempt
        ? 'correct'
        : params.historicalFlag || (latestCh && latestCh.wrong === 0 && latestCh.unanswered === 0)
          ? 'correct'
          : 'incorrect');
    if (derivedOutcome === 'unanswered' && Math.max(params.missedCount, aTopic?.wrong ?? 0) <= 0) return;

    const historicalOnly = derivedOutcome === 'correct';
    const totalResponses = Math.max(1, params.totalResponses, (aTopic?.correct ?? 0) + (aTopic?.wrong ?? 0));
    const uniqueQuestions = Math.max(1, params.uniqueQuestions ?? aTopic?.distinctQuestions ?? totalResponses);
    const missedCount = Math.max(1, params.missedCount, aTopic?.wrong ?? 0);
    const evidenceStrength: WeakAreaTopicItem['evidenceStrength'] =
      uniqueQuestions >= 4 || totalResponses >= 5
        ? 'established'
        : totalResponses >= 3
          ? 'developing'
          : 'limited';
    const status: WeakAreaTopicStatus = historicalOnly
      ? 'recently_resolved'
      : (params.severity === 'critical' || params.severity === 'high' || missedCount >= 2 || (evidenceStrength !== 'limited' && params.accuracy < 60))
        ? 'needs_attention'
        : 'worth_revisiting';
    const priorityLabel = historicalOnly
      ? 'Resolved recently'
      : status === 'needs_attention'
        ? 'Needs attention'
        : 'Missed recently';

    const item: WeakAreaTopicItem = {
      id: key,
      chapter: chapterId,
      chapterTitle: meta.title,
      subject: meta.subject,
      topicId,
      title: params.topicTitle || aTopic?.topicTitle || formatTopicLabel(topicId),
      accuracy: Math.round(params.accuracy ?? 0),
      totalResponses,
      uniqueQuestions,
      missedCount,
      latestOutcome: derivedOutcome,
      latestAssessedAt: params.latestAssessedAt ?? aTopic?.latestAssessedAt ?? latestCh?.completedAt ?? null,
      evidenceStrength,
      status,
      priorityLabel,
      historicalOnly,
      due: dueChapters.has(chapterId),
      weight: params.weight ?? (100 - Math.round(params.accuracy ?? 0)) + (historicalOnly ? 0 : 100) + (missedCount >= 2 ? 25 : 0),
    };

    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, item);
      return;
    }
    if (existing.historicalOnly && !item.historicalOnly) {
      byKey.set(key, item);
    } else if (existing.historicalOnly === item.historicalOnly && item.totalResponses > existing.totalResponses) {
      byKey.set(key, item);
    }
  };

  for (const t of [
    ...(wa?.weakTopics ?? []),
    ...(wa?.conceptsToRevisit ?? []),
    ...(wa?.insufficientEvidence?.topics ?? []),
  ]) {
    if (!t || isPurelySkippedWeaknessTopic(t)) continue;
    if ((t.accuracy ?? 100) >= 100 && (t.incorrectCount ?? t.wrong ?? 0) <= 0) continue;
    register({
      chapterId: t.chapterId,
      topicId: t.topicId,
      topicTitle: t.topicTitle,
      accuracy: t.accuracy ?? 0,
      missedCount: t.incorrectCount ?? t.wrong ?? 0,
      totalResponses: t.questionsAttempted ?? t.questionCount ?? 1,
      uniqueQuestions: t.distinctQuestions,
      latestOutcome: t.latestOutcome ?? null,
      latestAssessedAt: t.latestAssessedAt ?? null,
      resolvedInLatest: Boolean(t.resolvedInLatestAttempt),
      historicalFlag: Boolean(t.historicalOnly),
      severity: t.severity,
      weight: t.weaknessScore,
    });
  }

  for (const t of analyticsTopics) {
    if (!t || isPurelySkippedWeaknessTopic(t)) continue;
    if ((t.wrong ?? 0) <= 0 && (t.accuracy ?? 100) >= 100) continue;
    const ext = t as typeof t & {
      distinctQuestions?: number;
      latestOutcome?: 'correct' | 'incorrect' | 'unanswered' | null;
      latestAssessedAt?: string | null;
      resolvedInLatestAttempt?: boolean;
      answered?: number;
    };
    const answered = ext.answered ?? ((t.correct ?? 0) + (t.wrong ?? 0));
    register({
      chapterId: t.chapterId,
      topicId: t.topicId,
      topicTitle: t.topicTitle,
      accuracy: ext.accuracy ?? 0,
      missedCount: t.wrong || 0,
      totalResponses: answered > 0 ? answered : t.attempts || 1,
      uniqueQuestions: ext.distinctQuestions,
      latestOutcome: ext.latestOutcome ?? null,
      latestAssessedAt: ext.latestAssessedAt ?? null,
      resolvedInLatest: Boolean(ext.resolvedInLatestAttempt),
    });
  }

  const skippedMap = new Map<string, WeakAreaSkippedItem>();
  for (const s of wa?.skippedTopics ?? []) {
    if (!s) continue;
    const chapterId = normalizeChapterAlias(s.chapterId);
    const topicId = normalizeTopicAlias(s.topicId, s.chapterId);
    const key = `${chapterId}::${topicId}`;
    const meta = resolveChapterMeta(chapterId);
    if (!meta || byKey.has(key) || skippedMap.has(key)) continue;
    skippedMap.set(key, {
      id: key,
      chapter: chapterId,
      chapterTitle: s.chapterTitle || meta.title,
      subject: meta.subject,
      topicId,
      title: s.topicTitle || formatTopicLabel(topicId),
      skippedCount: s.skippedCount ?? 1,
    });
  }
  for (const t of analyticsTopics) {
    if (!t || !isPurelySkippedWeaknessTopic(t)) continue;
    const chapterId = normalizeChapterAlias(t.chapterId);
    const topicId = normalizeTopicAlias(t.topicId, t.chapterId);
    const key = `${chapterId}::${topicId}`;
    const meta = resolveChapterMeta(chapterId);
    if (!meta || byKey.has(key) || skippedMap.has(key)) continue;
    skippedMap.set(key, {
      id: key,
      chapter: chapterId,
      chapterTitle: meta.title,
      subject: meta.subject,
      topicId,
      title: t.topicTitle || formatTopicLabel(topicId),
      skippedCount: t.unanswered ?? 1,
    });
  }

  const active: WeakAreaTopicItem[] = [];
  const resolved: WeakAreaTopicItem[] = [];
  for (const item of byKey.values()) {
    if (item.historicalOnly) resolved.push(item);
    else active.push(item);
  }
  const skipped = Array.from(skippedMap.values()).sort((a, b) => a.chapter.localeCompare(b.chapter) || a.topicId.localeCompare(b.topicId));

  const sortActive = (a: WeakAreaTopicItem, b: WeakAreaTopicItem) => {
    const aRep = a.missedCount >= 2 ? 0 : 1;
    const bRep = b.missedCount >= 2 ? 0 : 1;
    if (aRep !== bRep) return aRep - bRep;
    const rank = (s: WeakAreaTopicStatus) => (s === 'needs_attention' ? 0 : s === 'worth_revisiting' ? 1 : 2);
    if (rank(a.status) !== rank(b.status)) return rank(a.status) - rank(b.status);
    if (b.missedCount !== a.missedCount) return b.missedCount - a.missedCount;
    const tA = a.latestAssessedAt ? Date.parse(a.latestAssessedAt) : 0;
    const tB = b.latestAssessedAt ? Date.parse(b.latestAssessedAt) : 0;
    if (tB !== tA) return tB - tA;
    return a.accuracy - b.accuracy || a.title.localeCompare(b.title);
  };
  const sortResolved = (a: WeakAreaTopicItem, b: WeakAreaTopicItem) =>
    a.accuracy - b.accuracy || b.missedCount - a.missedCount || a.title.localeCompare(b.title);

  active.sort(sortActive);
  resolved.sort(sortResolved);

  const countsBySubject: Record<string, { active: number; resolved: number; total: number }> = {
    All: { active: active.length, resolved: resolved.length, total: active.length + resolved.length },
  };
  for (const s of subjects) {
    const actCount = active.filter(x => x.subject === s.name).length;
    const resCount = resolved.filter(x => x.subject === s.name).length;
    countsBySubject[s.name] = { active: actCount, resolved: resCount, total: actCount + resCount };
  }

  return {
    active,
    resolved,
    skipped,
    all: [...active, ...resolved],
    countsBySubject,
    measured,
    invalid,
  };
}

export function getReviews(lessons: SlsDashboardData) {
  const revisionByChapter = new Map(
    (lessons.revision?.revisionQueue ?? [])
      .filter(item => item?.chapterId)
      .map(item => [item.chapterId, item])
  );
  const reviews = (lessons.revision?.revisionQueue ?? []).flatMap(item => {
    const chapter = chapters.get(item?.chapterId);
    if (!chapter || typeof item.isDue !== 'boolean' || (!item.isDue && (!item.nextReviewAt || !Number.isFinite(Date.parse(item.nextReviewAt))))) return [];
    return [{ ...chapter, detail: item.isDue ? 'Due now' : reportDate(item.nextReviewAt!) }];
  });
  const mastery = (lessons.mastery?.mastery ?? []).flatMap(item => {
    const chapter = chapters.get(item?.chapterId);
    if (!chapter || !count(item.attemptCount) || !item.attemptCount || !percentage(item.masteryScore)) return [];
    const rev = revisionByChapter.get(item.chapterId) ?? null;
    const canon = resolveCanonicalMastery(item, rev);
    return [{
      ...chapter,
      detail: `${canon.masteryScore}/100 · ${canon.masteryLabel}`,
      canonical: canon,
    }];
  });
  return { reviews, mastery };
}
