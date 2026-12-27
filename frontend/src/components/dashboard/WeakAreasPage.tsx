import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  X,
  Zap,
} from 'lucide-react';
import type { SlsDashboardData } from '../../types/sls';
import { freeLessonIds } from '../../data/lessons';
import { buildConceptRevisionRoute } from '../../data/conceptNavigationMap';
import { resolveChapterEntry } from '../../data/chapterRegistry';
import { classifyTopicPerformance } from '../../data/topicClassification';
import { PaperText } from './PYQPlayer';
import { getApiBase } from '../../lib/utils';
import { invalidateStudentResources } from '../../hooks/useStudentResource';
import { usePreparation } from './performanceData';
import {
  getWeakAreaCollections,
  groupSkippedCoverageGaps,
  RECOVERY_STATUS_LABELS,
  subjects,
  type PerformanceWeakAreaSupplement,
  type RecoveryLifecycleEntry,
  type RecoveryLifecycleStatus,
  type WeakAreaTopicItem,
} from './insightData';
import './weakAreas.css';

type Props = {
  lessons: SlsDashboardData;
  loading: boolean;
  stale: boolean;
  error?: string;
  retry: () => void;
  onNavigate: (view: string) => void;
  pro: boolean;
  checkingPlan: boolean;
  insightsSupplement?: PerformanceWeakAreaSupplement | null;
};

interface IndependentCheckQuestion {
  id: string;
  sourceType: string;
  chapterId: string;
  sourceChapterId?: string;
  topicId: string;
  canonicalConceptId?: string;
  subject: string;
  question: string;
  image?: string | null;
  options: string[];
  difficulty: string;
  matchScope?: string;
  verificationToken?: string;
}

interface IndependentCheckTarget {
  id: string;
  chapter: string;
  chapterTitle: string;
  topicId: string;
  title: string;
  subject: string;
  failedQuestionIds?: string[];
  recurring?: boolean;
}

interface UnavailableVerificationState {
  message: string;
  quickMockChapterId: string | null;
  quickMockNote?: string | null;
}

function getRecoveryStatusTone(status?: RecoveryLifecycleStatus): string {
  switch (status) {
    case 'RETENTION_VERIFIED':
    case 'RECOVERY_DEMONSTRATED':
      return 'tone-emerald';
    case 'RETENTION_PENDING':
    case 'GUIDED_RETRY_PASSED':
      return 'tone-teal';
    case 'REVISION_COMPLETED':
      return 'tone-blue';
    case 'RECURRING_WEAKNESS':
      return 'tone-orange';
    case 'NEEDS_REVIEW':
      return 'tone-amber';
    default:
      return 'tone-muted';
  }
}

function TopicActions({
  row,
  pro,
  checkingPlan,
  onNavigate,
  onVerifyRecovery,
}: Pick<Props, 'pro' | 'checkingPlan' | 'onNavigate'> & {
  row: WeakAreaTopicItem;
  onVerifyRecovery: (row: WeakAreaTopicItem) => void;
}) {
  const unlocked = pro || freeLessonIds.has(row.chapter);
  const conceptRoute = buildConceptRevisionRoute({ chapterId: row.chapter, topicId: row.topicId });
  const entry = resolveChapterEntry(row.chapter, pro);
  const quickAvailable = entry.quickMock.matchType !== 'unavailable';
  const needsFreshCheck =
    !row.historicalOnly ||
    row.recoveryStatus === 'GUIDED_RETRY_PASSED' ||
    row.recoveryStatus === 'REVISION_COMPLETED' ||
    row.recoveryStatus === 'NEEDS_REVIEW' ||
    row.recoveryStatus === 'RECURRING_WEAKNESS';

  return (
    <div className="wa-actions">
      <button
        disabled={checkingPlan}
        onClick={() => onNavigate(conceptRoute)}
        aria-label={(unlocked ? 'Revise ' : 'Preview Pro access for ') + row.title}
      >
        {unlocked ? <BookOpen /> : <LockKeyhole />}
        {unlocked ? 'Revise' : 'Pro lesson'}
      </button>
      {quickAvailable ? (
        <button
          className="wa-practise"
          onClick={() => onNavigate('mock_tests:quick:' + row.chapter)}
          aria-label={'Quick mock for ' + row.chapterTitle}
          title={entry.quickMock.matchType !== 'exact' ? entry.quickMock.note : undefined}
        >
          Quick mock <ArrowRight />
        </button>
      ) : (
        <button
          className="wa-practise"
          onClick={() => onNavigate(entry.lessonRoute || conceptRoute)}
          aria-label={'Open full lesson for ' + row.chapterTitle}
        >
          Study chapter <ArrowRight />
        </button>
      )}
      {needsFreshCheck && (
        <button
          type="button"
          className="wa-verify-btn"
          onClick={() => onVerifyRecovery(row)}
          aria-label={'Verify recovery for ' + row.title}
        >
          <ShieldCheck />
          Verify recovery
        </button>
      )}
    </div>
  );
}

function TopicMeta({
  row,
  overrideStatus,
}: {
  row: WeakAreaTopicItem;
  overrideStatus?: RecoveryLifecycleEntry;
}) {
  const badge = classifyTopicPerformance({
    accuracy: row.accuracy,
    questionsAttempted: row.totalResponses,
    uniqueQuestions: row.uniqueQuestions,
    repeatedSameQuestion: row.repeatedSameQuestion,
    attemptCount: row.totalResponses > row.uniqueQuestions ? 2 : 1,
    missedInLatest: row.latestOutcome === 'incorrect' || row.latestOutcome === 'unanswered',
    historicalOnly: row.historicalOnly,
    resolvedInLatestAttempt: row.historicalOnly,
  });

  const activeRecoveryStatus = (overrideStatus?.status || row.recoveryStatus) as RecoveryLifecycleStatus | undefined;
  const activeRecoveryLabel =
    overrideStatus?.statusLabel ||
    (activeRecoveryStatus ? RECOVERY_STATUS_LABELS[activeRecoveryStatus] : undefined) ||
    row.recoveryLabel;

  const isRepeatedSameQuestion = badge.key === 'REPEATED_SINGLE_QUESTION';
  const evidenceText = isRepeatedSameQuestion
    ? `${row.totalResponses} responses on 1 question`
    : row.uniqueQuestions !== row.totalResponses
      ? `${row.totalResponses} responses across ${row.uniqueQuestions} unique Q${row.uniqueQuestions === 1 ? '' : 's'}`
      : `${row.uniqueQuestions} unique Q${row.uniqueQuestions === 1 ? '' : 's'}`;

  const showLimitedSuffix =
    !isRepeatedSameQuestion &&
    badge.key !== 'CONFIRMED_WEAKNESS' &&
    row.evidenceStrength === 'limited';

  const sourceHint = row.sourceTypes?.includes('full_mock')
    ? row.sourceTypes.includes('chapter_quiz')
      ? ' · Mock & Quiz'
      : ' · Full Mock'
    : '';

  return (
    <div className="wa-meta-wrap">
      <div className="wa-badge-row">
        <span className={`wa-pill ${badge.key === 'REPEATED_SINGLE_QUESTION' ? 'tone-orange' : badge.key === 'CONFIRMED_WEAKNESS' ? 'tone-rose' : badge.key === 'RECENTLY_RECOVERED' ? 'tone-teal' : 'tone-amber'}`}>
          {badge.label}
        </span>
        {activeRecoveryStatus && activeRecoveryLabel && activeRecoveryLabel !== badge.label && (
          <span className={`wa-pill ${getRecoveryStatusTone(activeRecoveryStatus)}`}>
            {activeRecoveryLabel}
          </span>
        )}
      </div>
      <span className="wa-meta">
        {row.historicalOnly
          ? activeRecoveryStatus === 'RETENTION_VERIFIED'
            ? `${row.subject} · ${row.chapterTitle} · Retention confirmed across later-day assessments (${row.missedCount} earlier miss${row.missedCount === 1 ? '' : 'es'})`
            : `${row.subject} · ${row.chapterTitle} · Answered right in latest formal quiz (${row.missedCount} earlier miss${row.missedCount === 1 ? '' : 'es'})`
          : `${row.subject} · ${row.chapterTitle}${sourceHint} · ${row.missedCount} miss${row.missedCount === 1 ? '' : 'es'} · ${evidenceText}${showLimitedSuffix ? ' (limited evidence)' : ''}${row.due ? ' · Revision due now' : ''}`}
      </span>
    </div>
  );
}

export function WeakAreasPage(props: Props) {
  const { lessons, loading, error, stale, retry, onNavigate, pro, insightsSupplement } = props;
  const prep = usePreparation();
  const effectiveSupplement: PerformanceWeakAreaSupplement | null = insightsSupplement ?? prep.data ?? null;

  const [recoveryOverrides, setRecoveryOverrides] = useState<Record<string, RecoveryLifecycleEntry>>({});
  const [showAllSkipped, setShowAllSkipped] = useState(false);

  const [checkTarget, setCheckTarget] = useState<IndependentCheckTarget | null>(null);
  const [checkLoading, setCheckLoading] = useState(false);
  const [checkError, setCheckError] = useState<string | null>(null);
  const [checkUnavailable, setCheckUnavailable] = useState<UnavailableVerificationState | null>(null);
  const [checkQuestion, setCheckQuestion] = useState<IndependentCheckQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submittingCheck, setSubmittingCheck] = useState(false);
  const [checkResult, setCheckResult] = useState<{
    isCorrect: boolean;
    correctAnswer: number;
    explanation: string;
    message: string;
    recoveryStatus: string;
  } | null>(null);

  const mergedSupplement = useMemo<PerformanceWeakAreaSupplement | null>(() => {
    if (!effectiveSupplement && Object.keys(recoveryOverrides).length === 0) return null;
    return {
      ...(effectiveSupplement ?? {}),
      recoveryLifecycle: {
        ...(effectiveSupplement?.recoveryLifecycle ?? {}),
        ...recoveryOverrides,
      },
    };
  }, [effectiveSupplement, recoveryOverrides]);

  const { active, resolved, skipped, subsequentlyVerifiedSkipped, countsBySubject, measured, invalid } = useMemo(
    () => getWeakAreaCollections(lessons, mergedSupplement),
    [lessons, mergedSupplement],
  );

  const [subject, setSubject] = useState('');
  const activeFiltered = useMemo(
    () => (subject ? active.filter(row => row.subject === subject) : active),
    [active, subject],
  );
  const resolvedFiltered = useMemo(
    () => (subject ? resolved.filter(row => row.subject === subject) : resolved),
    [resolved, subject],
  );
  const skippedFiltered = useMemo(
    () => (subject ? skipped.filter(row => row.subject === subject) : skipped),
    [skipped, subject],
  );
  const verifiedSkippedFiltered = useMemo(
    () => (subject ? subsequentlyVerifiedSkipped.filter(row => row.subject === subject) : subsequentlyVerifiedSkipped),
    [subsequentlyVerifiedSkipped, subject],
  );

  const verifiedSkippedQuestionsCount = useMemo(
    () => verifiedSkippedFiltered.reduce((sum, item) => sum + (item.skippedCount || 1), 0),
    [verifiedSkippedFiltered],
  );
  const coverageGrouped = useMemo(
    () =>
      groupSkippedCoverageGaps(skippedFiltered, {
        isPro: pro,
        latestMockCoverage: prep.data?.breakdown?.questionCoverage ?? null,
        latestMockAccuracy: prep.data?.breakdown?.attemptedAccuracy ?? null,
        weakSubjects: new Set(activeFiltered.map(a => a.subject)),
        subsequentlyVerifiedCount: verifiedSkippedQuestionsCount,
      }),
    [skippedFiltered, pro, prep.data?.breakdown?.questionCoverage, prep.data?.breakdown?.attemptedAccuracy, activeFiltered, verifiedSkippedQuestionsCount],
  );
  const historicalSkippedQuestionsTotal = coverageGrouped.totalQuestions + verifiedSkippedQuestionsCount;

  const totalVisible = activeFiltered.length + resolvedFiltered.length;
  const allTotal = countsBySubject.All?.total ?? 0;
  const unavailable = !!error || invalid || stale;
  const pending = loading && allTotal === 0 && prep.loading;
  const [heroTopic, ...otherActive] = activeFiltered;

  async function openIndependentVerification(target: IndependentCheckTarget) {
    setCheckTarget(target);
    setCheckLoading(true);
    setCheckError(null);
    setCheckUnavailable(null);
    setCheckQuestion(null);
    setSelectedOption(null);
    setCheckResult(null);

    try {
      const token = localStorage.getItem('IAT_TOKEN');
      if (!token) {
        setCheckError('Please sign in again to load an independent verification question.');
        return;
      }
      const params = new URLSearchParams({
        chapterId: target.chapter,
        topicId: target.topicId,
      });
      if (target.failedQuestionIds?.length) {
        params.set('excludeQuestionIds', target.failedQuestionIds.join(','));
      }
      if (target.recurring) {
        params.set('recurring', '1');
      }
      const res = await fetch(`${getApiBase()}/api/recovery/independent-question?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setCheckError(data.error || 'Could not load a fresh verification question.');
        return;
      }
      if (data.available && data.question) {
        setCheckQuestion({
          ...data.question,
          verificationToken: data.verificationToken,
        });
      } else {
        const quickAvail = data.quickMock?.isAvailable !== false && data.quickMock?.matchType !== 'unavailable';
        setCheckUnavailable({
          message:
            data.message ||
            "We don't have an independent verification question for this exact concept yet. You can continue reviewing the concept or practising this chapter. Your recovery verification remains pending.",
          quickMockChapterId: quickAvail ? (data.quickMock?.targetChapterId || target.chapter) : null,
          quickMockNote: data.quickMock?.note || null,
        });
      }
    } catch {
      setCheckError('Connection interrupted while loading a fresh verification question.');
    } finally {
      setCheckLoading(false);
    }
  }

  async function submitIndependentVerification() {
    if (!checkTarget || !checkQuestion || selectedOption === null || submittingCheck) return;
    setSubmittingCheck(true);
    setCheckError(null);
    try {
      const token = localStorage.getItem('IAT_TOKEN');
      if (!token) {
        setCheckError('Sign in again to submit your verification check.');
        return;
      }
      const stableIdempotency = checkQuestion.verificationToken
        ? `indep_${checkQuestion.verificationToken.slice(-20)}`
        : `indep_${checkTarget.chapter}_${checkTarget.topicId}_${checkQuestion.id}`;
      const res = await fetch(`${getApiBase()}/api/recovery/independent-check`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          questionId: checkQuestion.id,
          chapterId: checkTarget.chapter,
          topicId: checkTarget.topicId,
          subject: checkTarget.subject,
          selectedAnswer: selectedOption,
          verificationToken: checkQuestion.verificationToken,
          idempotencyKey: stableIdempotency,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setCheckError(data.error || 'Could not evaluate your answer.');
        return;
      }
      setCheckResult({
        isCorrect: Boolean(data.isCorrect),
        correctAnswer: Number(data.correctAnswer),
        explanation: data.explanation || '',
        message: data.message || '',
        recoveryStatus: data.recoveryStatus || (data.isCorrect ? 'RETENTION_PENDING' : 'NEEDS_REVIEW'),
      });
      if (data.isCorrect) {
        setRecoveryOverrides(prev => ({
          ...prev,
          [checkTarget.id]: {
            key: checkTarget.id,
            chapterId: checkTarget.chapter,
            topicId: checkTarget.topicId,
            status: data.recoveryStatus || 'RETENTION_PENDING',
            statusLabel:
              RECOVERY_STATUS_LABELS[(data.recoveryStatus as RecoveryLifecycleStatus) || 'RETENTION_PENDING'] ||
              'Retention pending',
            hasIndependentRecovery: true,
          },
        }));
      }
      invalidateStudentResources('/api/student/performance-insights');
      invalidateStudentResources('/api/sls/');
      retry();
      prep.refresh();
    } catch {
      setCheckError('Connection interrupted while verifying your answer.');
    } finally {
      setSubmittingCheck(false);
    }
  }

  const visibleChapters = showAllSkipped ? coverageGrouped.chapterGroups : coverageGrouped.priorityChapters;

  return (
    <div className="is-home wa-page">
      <div className="wa-title">
        <div>
          <p className="is-kicker">Weak areas</p>
          <h2>What to practise next</h2>
        </div>
        <button
          className="is-link"
          disabled={loading}
          onClick={() => {
            retry();
            prep.refresh();
          }}
        >
          <RefreshCw size={15} />
          {loading ? 'Updating…' : unavailable ? 'Retry' : 'Refresh'}
        </button>
      </div>
      {unavailable && (
        <p role="status" className="wa-notice">
          {allTotal
            ? 'Some results may be out of date. Refresh to check your latest practice.'
            : 'We couldn’t load all your practice results. Try again when connected.'}
        </p>
      )}
      {allTotal > 0 && (
        <div className="wa-filters" role="group" aria-label="Filter weak areas">
          <button aria-pressed={!subject} onClick={() => setSubject('')}>
            All <strong>{allTotal}</strong>
          </button>
          {subjects.map(({ name, icon: Icon, tone }) => {
            const count = countsBySubject[name]?.total ?? 0;
            return (
              <button key={name} className={tone} aria-pressed={subject === name} onClick={() => setSubject(name)}>
                <Icon aria-hidden="true" />
                {name}
                <strong>{count}</strong>
              </button>
            );
          })}
        </div>
      )}
      {totalVisible > 0 && (
        <p className="wa-help" style={{ marginTop: 8, marginBottom: 4 }}>
          1. Active weaknesses ({activeFiltered.length})
          {' · '}
          2. Recently recovered ({resolvedFiltered.length})
          {' · '}
          3. Unassessed / skipped ({historicalSkippedQuestionsTotal})
        </p>
      )}
      <div aria-live="polite" className="sr-only">
        {pending
          ? 'Loading practice results'
          : `${subject || 'All subjects'}, ${activeFiltered.length} active and ${resolvedFiltered.length} recently resolved topics`}
      </div>
      {totalVisible > 0 ? (
        <>
          {heroTopic && (
            <section className="wa-focus is-card">
              <div>
                <span className="wa-label">
                  <Target />
                  {heroTopic.status === 'needs_attention' ? 'Active weakness · Start here' : 'Worth revisiting'}
                </span>
                <h2>{heroTopic.title}</h2>
                <TopicMeta row={heroTopic} overrideStatus={recoveryOverrides[heroTopic.id]} />
                <p className="wa-context">
                  {heroTopic.repeatedSameQuestion
                    ? 'You missed this same question more than once. Review the concept explanation, then solve an unseen verification question before marking this recovered.'
                    : heroTopic.evidenceStrength === 'limited'
                      ? 'Early signal from a small sample. Review the explanation, then verify on an independent fresh question or chapter quick mock.'
                      : 'Review the core concept, then verify your understanding on a fresh set of questions.'}
                </p>
                <TopicActions
                  {...props}
                  row={heroTopic}
                  onVerifyRecovery={row =>
                    openIndependentVerification({
                      id: row.id,
                      chapter: row.chapter,
                      chapterTitle: row.chapterTitle,
                      topicId: row.topicId,
                      title: row.title,
                      subject: row.subject,
                      failedQuestionIds: row.failedQuestionIds,
                      recurring: row.recoveryStatus === 'RECURRING_WEAKNESS' || row.missedCount >= 2,
                    })
                  }
                />
              </div>
              <div className="wa-accuracy">
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="54" />
                  {heroTopic.accuracy > 0 && (
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      pathLength="100"
                      strokeDasharray={heroTopic.accuracy + ' 100'}
                      transform="rotate(-90 60 60)"
                      strokeLinecap="round"
                    />
                  )}
                </svg>
                <span>
                  <strong>{heroTopic.accuracy}%</strong>Accuracy
                </span>
              </div>
            </section>
          )}
          {otherActive.length > 0 && (
            <section className="is-card wa-list">
              <div className="wa-summary">
                <h2>1. Active weaknesses</h2>
                <span>Concepts worth revisiting across your quizzes and full mock</span>
              </div>
              <ol>
                {otherActive.map(row => {
                  const { tone, icon: Icon } = subjects.find(s => s.name === row.subject)!;
                  return (
                    <li key={row.id} className={tone}>
                      <span className="is-tile">
                        <Icon />
                      </span>
                      <div>
                        <h3>{row.title}</h3>
                        <TopicMeta row={row} overrideStatus={recoveryOverrides[row.id]} />
                      </div>
                      <div className="wa-value">
                        <strong>{row.accuracy}%</strong> {row.evidenceStrength === 'limited' ? 'early signal' : 'accuracy'}
                        <span>
                          <i style={{ width: row.accuracy + '%' }} />
                        </span>
                      </div>
                      <TopicActions
                        {...props}
                        row={row}
                        onVerifyRecovery={r =>
                          openIndependentVerification({
                            id: r.id,
                            chapter: r.chapter,
                            chapterTitle: r.chapterTitle,
                            topicId: r.topicId,
                            title: r.title,
                            subject: r.subject,
                            failedQuestionIds: r.failedQuestionIds,
                            recurring: r.recoveryStatus === 'RECURRING_WEAKNESS' || r.missedCount >= 2,
                          })
                        }
                      />
                    </li>
                  );
                })}
              </ol>
            </section>
          )}
          {resolvedFiltered.length > 0 && (
            <section className="is-card wa-list">
              <div className="wa-summary">
                <h2>2. Recently recovered concepts</h2>
                <span>Earlier misses answered correctly in subsequent checks — lock in retention through spaced review.</span>
              </div>
              <ol>
                {resolvedFiltered.map(row => {
                  const { tone, icon: Icon } = subjects.find(s => s.name === row.subject)!;
                  return (
                    <li key={row.id} className={tone}>
                      <span className="is-tile">
                        <Icon />
                      </span>
                      <div>
                        <h3>{row.title}</h3>
                        <TopicMeta row={row} overrideStatus={recoveryOverrides[row.id]} />
                      </div>
                      <div className="wa-value">
                        <strong>{row.accuracy}%</strong> historical avg
                        <span>
                          <i style={{ width: row.accuracy + '%' }} />
                        </span>
                      </div>
                      <TopicActions
                        {...props}
                        row={row}
                        onVerifyRecovery={r =>
                          openIndependentVerification({
                            id: r.id,
                            chapter: r.chapter,
                            chapterTitle: r.chapterTitle,
                            topicId: r.topicId,
                            title: r.title,
                            subject: r.subject,
                            failedQuestionIds: r.failedQuestionIds,
                            recurring: r.recoveryStatus === 'RECURRING_WEAKNESS' || r.missedCount >= 2,
                          })
                        }
                      />
                    </li>
                  );
                })}
              </ol>
            </section>
          )}
          <p className="wa-help">
            Active weaknesses are kept separate from recently recovered concepts and unassessed syllabus gaps.
          </p>
        </>
      ) : (
        <section className="is-card wa-empty" role="status">
          {measured && !unavailable ? <CheckCircle2 /> : <Target />}
          <h2>
            {pending
              ? 'Checking your practice…'
              : unavailable
                ? 'Practice results unavailable'
                : subject
                  ? 'No priority topics in ' + subject
                  : measured
                    ? 'No missed topics found'
                    : 'Discover your focus areas'}
          </h2>
          {!pending && (
            <>
              <p>
                {subject
                  ? 'Choose another subject or try a chapter quiz to check your understanding.'
                  : measured
                    ? 'Your recorded quizzes and mock assessments currently show strong accuracy across tested topics.'
                    : 'Complete a chapter quiz or full mock to find topics that need more practice.'}
              </p>
              <div className="wa-actions">
                <button onClick={() => onNavigate('smart_lessons' + (subject ? ':' + subject : ''))}>
                  <BookOpen />
                  Smart Lessons
                </button>
                <button className="wa-practise" onClick={() => (subject ? setSubject('') : onNavigate('mock_tests:mocks:IAT_FULL_01'))}>
                  {subject ? 'All subjects' : 'Full Mock 01'}
                  <ChevronRight />
                </button>
              </div>
            </>
          )}
        </section>
      )}

      {(skippedFiltered.length > 0 || verifiedSkippedFiltered.length > 0) && (
        <section className="is-card wa-list wa-coverage-card" aria-label="Unassessed or skipped topics">
          <div className="wa-summary">
            <div>
              <h2>3. Unassessed or skipped topics</h2>
              <span>
                {verifiedSkippedQuestionsCount > 0
                  ? `${historicalSkippedQuestionsTotal} originally skipped · ${verifiedSkippedQuestionsCount} subsequently verified · ${coverageGrouped.totalQuestions} remaining coverage gap${coverageGrouped.totalQuestions === 1 ? '' : 's'} · Never counted as mistakes`
                  : `${historicalSkippedQuestionsTotal} originally skipped across ${coverageGrouped.chapterGroups.length} chapter${coverageGrouped.chapterGroups.length === 1 ? '' : 's'} · Never counted as mistakes`}
              </span>
            </div>
            {coverageGrouped.chapterGroups.length > coverageGrouped.priorityChapters.length && (
              <button
                type="button"
                className="is-link"
                onClick={() => setShowAllSkipped(v => !v)}
              >
                {showAllSkipped
                  ? `Show priority batch (${coverageGrouped.priorityChapters.length})`
                  : `Show all ${coverageGrouped.chapterGroups.length} chapters`}
              </button>
            )}
          </div>
          <p className="wa-context wa-coverage-guidance">{coverageGrouped.guidanceMessage}</p>
          <ol>
            {visibleChapters.map(group => {
              const subjInfo = subjects.find(s => s.name === group.subject) ?? subjects[0];
              const Icon = subjInfo.icon;
              const unlockedLesson = pro || freeLessonIds.has(group.chapterId);
              const firstTopic = group.topics[0];
              const conceptRoute = firstTopic
                ? buildConceptRevisionRoute({ chapterId: group.chapterId, topicId: firstTopic.topicId })
                : `smart_lessons:${group.chapterId}`;
              const quickAvailable = group.quickMock.matchType !== 'unavailable';
              const verifiedInChapter = verifiedSkippedFiltered.filter(v => v.chapter === group.chapterId);
              const chapterHistoricalSkipped =
                group.skippedCount + verifiedInChapter.reduce((sum, item) => sum + (item.skippedCount || 1), 0);
              return (
                <li key={group.chapterId} className={subjInfo.tone}>
                  <span className="is-tile">
                    <Icon />
                  </span>
                  <div>
                    <div className="wa-badge-row">
                      {group.recommended && (
                        <span className="wa-pill tone-blue">
                          <Sparkles size={12} /> Priority batch
                        </span>
                      )}
                      <span className="wa-pill tone-muted">Unassessed</span>
                    </div>
                    <h3>{group.chapterTitle}</h3>
                    <span className="wa-meta">
                      {group.subject} · {chapterHistoricalSkipped} skipped in {group.assessmentSource} ·{' '}
                      {group.topics.map(t => t.title).slice(0, 3).join(', ')}
                      {group.topics.length > 3 ? ` +${group.topics.length - 3} more` : ''}
                    </span>
                    <div className="wa-gap-concepts" aria-label={`Skipped concepts in ${group.chapterTitle}`}>
                      {group.topics.slice(0, 5).map(t => (
                        <button
                          key={t.id}
                          type="button"
                          className="wa-gap-chip"
                          onClick={() =>
                            openIndependentVerification({
                              id: t.id,
                              chapter: group.chapterId,
                              chapterTitle: group.chapterTitle,
                              topicId: t.topicId,
                              title: t.title,
                              subject: group.subject,
                            })
                          }
                          aria-label={`Try 1 fresh Q for ${t.title}`}
                        >
                          <ShieldCheck size={12} />
                          <span>{t.title} · <span style={{ whiteSpace: 'nowrap' }}>Try 1 fresh Q</span></span>
                        </button>
                      ))}
                      {verifiedInChapter.map(v => (
                        <span key={v.id} className="wa-pill tone-teal">
                          {v.title} · Verified (Retention pending)
                        </span>
                      ))}
                    </div>
                    {group.quickMock.matchType !== 'exact' && group.quickMock.matchType !== 'unavailable' && (
                      <span className="wa-meta" style={{ marginTop: 4, display: 'block' }}>
                        {group.quickMock.note}
                      </span>
                    )}
                  </div>
                      <div className="wa-value">
                    <strong>{chapterHistoricalSkipped} originally skipped</strong>
                    <span style={{ display: 'block', background: 'none', height: 'auto', marginTop: 2 }}>
                      {verifiedInChapter.length > 0
                        ? `${verifiedInChapter.reduce((s, v) => s + (v.skippedCount || 1), 0)} verified · ${group.skippedCount} remaining`
                        : 'unassessed'}
                    </span>
                  </div>
                  <div className="wa-actions">
                    <button
                      onClick={() => onNavigate(conceptRoute)}
                      aria-label={(unlockedLesson ? 'Learn concept in ' : 'Preview ') + group.chapterTitle}
                    >
                      {unlockedLesson ? <BookOpen /> : <LockKeyhole />}
                      Learn concept
                    </button>
                    {quickAvailable && (
                      <button
                        className="wa-practise"
                        onClick={() => onNavigate('mock_tests:quick:' + group.chapterId)}
                        aria-label={'Practise quick mock for ' + group.chapterTitle}
                      >
                        Practise quick mock <ArrowRight />
                      </button>
                    )}
                    {firstTopic && (
                      <button
                        type="button"
                        className="wa-verify-btn"
                        onClick={() =>
                          openIndependentVerification({
                            id: firstTopic.id,
                            chapter: group.chapterId,
                            chapterTitle: group.chapterTitle,
                            topicId: firstTopic.topicId,
                            title: firstTopic.title,
                            subject: group.subject,
                          })
                        }
                      >
                        <ShieldCheck />
                        Try 1 fresh Q
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          {(() => {
            const visibleChapterIds = new Set(visibleChapters.map(g => g.chapterId));
            const outsideVerified = verifiedSkippedFiltered.filter(v => !visibleChapterIds.has(v.chapter));
            return outsideVerified.length > 0 ? (
              <div className="wa-gap-verified-row">
                {outsideVerified.map(v => (
                  <span key={v.id} className="wa-pill tone-teal">
                    {v.chapterTitle}: {v.title} · Verified (Retention pending)
                  </span>
                ))}
              </div>
            ) : null;
          })()}
        </section>
      )}

      {checkTarget && (
        <div className="wa-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="wa-verify-title">
          <div className="is-card wa-verify-modal">
            <div className="wa-verify-head">
              <div>
                <p className="is-kicker" style={{ marginBottom: 4 }}>Independent concept check</p>
                <h2 id="wa-verify-title">{checkTarget.title}</h2>
                <span className="wa-meta">{checkTarget.subject} · {checkTarget.chapterTitle}</span>
              </div>
              <button type="button" className="wa-close-btn" aria-label="Close" onClick={() => setCheckTarget(null)}>
                <X size={18} />
              </button>
            </div>

            {checkLoading && <p role="status">Finding an unseen verification question…</p>}

            {!checkLoading && checkUnavailable && !checkQuestion && (
              <div className="wa-verify-body">
                <div className="wa-verify-unavailable" role="status">
                  <h3>Verification question unavailable</h3>
                  <p>{checkUnavailable.message}</p>
                  {checkUnavailable.quickMockChapterId && (
                    <p className="wa-practice-note">
                      General chapter practice is practice-only and does not clear your target weakness.
                    </p>
                  )}
                </div>
                <div className="wa-actions" style={{ marginTop: 14 }}>
                  <button
                    type="button"
                    onClick={() => {
                      const target = checkTarget;
                      setCheckTarget(null);
                      onNavigate(buildConceptRevisionRoute({ chapterId: target.chapter, topicId: target.topicId }));
                    }}
                  >
                    <BookOpen /> Review concept
                  </button>
                  {checkUnavailable.quickMockChapterId && (
                    <button
                      type="button"
                      className="wa-practise"
                      onClick={() => {
                        const targetChap = checkUnavailable.quickMockChapterId!;
                        setCheckTarget(null);
                        onNavigate('mock_tests:quick:' + targetChap);
                      }}
                    >
                      Practise chapter (practice only) <ArrowRight />
                    </button>
                  )}
                  <button type="button" onClick={() => setCheckTarget(null)}>
                    Return to recovery plan
                  </button>
                </div>
              </div>
            )}

            {!checkLoading && checkError && !checkQuestion && !checkUnavailable && (
              <div className="wa-verify-body">
                <p role="alert">{checkError}</p>
                <div className="wa-actions" style={{ marginTop: 14 }}>
                  <button type="button" onClick={() => setCheckTarget(null)}>
                    Return to recovery plan
                  </button>
                </div>
              </div>
            )}

            {!checkLoading && checkQuestion && (
              <div className="wa-verify-body">
                <p className="wa-verify-scope">
                  Fresh question from{' '}
                  {checkQuestion.sourceType === 'recovery_verification'
                    ? 'Independent Concept Bank'
                    : checkQuestion.sourceType === 'iat_full_01'
                      ? 'Full Mock 01 bank'
                      : checkQuestion.sourceType === 'full_mock_bank'
                        ? 'Full Mock Archive'
                        : checkQuestion.sourceType === 'pyq_bank'
                          ? 'IAT PYQ Archive'
                          : 'Quick Mock practice bank'}{' '}
                  ({checkQuestion.difficulty}) · Separate from historical quiz & mock scores
                </p>
                <div className="wa-verify-stem">
                  <PaperText text={checkQuestion.question} />
                </div>
                {checkQuestion.image && (
                  <img src={checkQuestion.image} alt="Question diagram" className="wa-verify-img" />
                )}
                <div className="wa-verify-options">
                  {checkQuestion.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const showOutcome = Boolean(checkResult);
                    const isRight = showOutcome && checkResult!.correctAnswer === idx;
                    const isWrongPick = showOutcome && isPicked && !checkResult!.isCorrect;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={Boolean(checkResult)}
                        aria-pressed={isPicked}
                        className={`wa-verify-opt ${isPicked ? 'is-selected' : ''} ${isRight ? 'is-right' : ''} ${isWrongPick ? 'is-wrong' : ''}`}
                        onClick={() => setSelectedOption(idx)}
                      >
                        <strong>{String.fromCharCode(65 + idx)}.</strong>
                        <div><PaperText text={opt} /></div>
                      </button>
                    );
                  })}
                </div>
                {checkError && <p role="alert" style={{ color: '#dc2626', marginTop: 8 }}>{checkError}</p>}
                {checkResult ? (
                  <div className={`wa-verify-result ${checkResult.isCorrect ? 'is-pass' : 'is-fail'}`}>
                    <strong>{checkResult.message}</strong>
                    {checkResult.explanation && (
                      <div style={{ marginTop: 6 }}>
                        <PaperText text={checkResult.explanation} />
                      </div>
                    )}
                    <div className="wa-actions" style={{ marginTop: 12 }}>
                      <button className="wa-practise" onClick={() => setCheckTarget(null)}>
                        Done <CheckCircle2 size={16} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="wa-actions" style={{ marginTop: 14 }}>
                    <button
                      type="button"
                      className="wa-practise"
                      disabled={selectedOption === null || submittingCheck}
                      onClick={submitIndependentVerification}
                    >
                      {submittingCheck ? 'Checking…' : 'Submit verification check'} <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <button className="is-link wa-performance" onClick={() => onNavigate('analytics')}>
        <Zap size={16} />
        View performance <ArrowRight size={16} />
      </button>
    </div>
  );
}

