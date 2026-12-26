import { useCallback, useId, useMemo, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, ChartNoAxesCombined, ChevronDown,
  CircleHelp, ClipboardCheck, Clock3, Compass, Gauge, ListChecks, RefreshCw, Target,
} from 'lucide-react';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import { SESSION, useStudentResource } from '../../hooks/useStudentResource';
import type { SlsDashboardData } from '../../types/sls';
import {
  baseline, diagnostic, getReviews, getWeakAreaCollections, parseAnalysis, parseHistory, reportDate,
  subjects, type Analysis, type Attempt,
} from './insightData';
import { parsePerformance, readinessExplanation, readinessTarget, usePreparation } from './performanceData';
import { freeLessonIds } from '../../data/lessons';
import { buildConceptRevisionRoute } from '../../data/conceptNavigationMap';
import { resolveSmartCoachRecommendation, summarizeDailyLearningActivity, type PlannedSessionSummary } from './learningState';
import { computePlannerScheduleForToday, dateKey, istDateKey } from './aiPathGenerator';
import { libraryData } from './lessonLibrary';
import type { PlannerController } from '../../hooks/useSlsMyPath';
import './insights.css';

type Navigate = (view: string) => void;
type Props = {
  data: DashboardData | null;
  lessons: SlsDashboardData;
  plan: StudentActionPlan | null;
  planner?: PlannerController;
  startedAt?: string | null;
  loading: boolean;
  errors: Record<string, string>;
  summaryError: string | null;
  planError: string | null;
  lessonsStale: boolean;
  pro?: boolean;
  onRefresh: () => void;
  onNavigate: Navigate;
};

function Start({ navigate }: { navigate: Navigate }) {
  return <div className="ir-start is-card" id="weak-area-report" tabIndex={-1}>
    <div>
      <span className="ir-label"><Compass size={17}/> IAT readiness</span>
      <h2>Discover your IAT readiness</h2>
      <p>Take your first full mock to understand your performance across all four subjects, or start with a chapter quiz for an early estimate.</p>
      <div className="ir-buttons">
        <button className="ir-primary" onClick={() => navigate(diagnostic)}>Take free diagnostic mock <ArrowRight size={17} aria-hidden="true"/></button>
        <button className="is-link" onClick={() => navigate('smart_lessons')}>Explore Smart Lessons <ArrowUpRight size={16} aria-hidden="true"/></button>
      </div>
    </div>
    <div className="ir-paper">
      <span className="is-tile sky"><ClipboardCheck/></span>
      <strong>Full Mock 01</strong>
      <span>Free with your account</span>
      <span><ListChecks size={16}/>{baseline.questions} questions</span>
      <span><Clock3 size={16}/>{baseline.duration} minutes</span>
    </div>
  </div>;
}

function Readiness({ analysis, paper, preparation, pending, failed, syncing, quizSaveError, onRetrySync, navigate }: {
  analysis: Analysis | null; paper?: Attempt; preparation: ReturnType<typeof parsePerformance> | null;
  pending: boolean; failed?: boolean; syncing?: boolean; quizSaveError?: boolean; onRetrySync?: () => void; navigate: Navigate;
}) {
  const score = preparation?.current;
  const hasFullMockBaseline = Boolean(preparation?.isEstimateAvailable && score != null);
  const hasQuizOnlyEvidence = Boolean(!hasFullMockBaseline && preparation?.state === 'LIMITED_ASSESSMENT_EVIDENCE');
  const rows = analysis?.breakdown?.map(part => {
    const attempts = part.correct + part.wrong;
    return { ...part, percent: attempts ? Math.round(100 * part.correct / attempts) : null };
  });
  return <section className="is-card ir-ready">
    <h2>Preparation readiness</h2>
    {syncing ? <div className="ir-empty" role="status" aria-live="polite">
      <h3>Updating your learning insights…</h3>
      <p>Syncing your latest quiz results and subject progress across Dashboard and Performance.</p>
    </div> : quizSaveError ? <div className="ir-empty" role="status">
      <h3>Insights update delayed</h3>
      <p>Your quiz was saved. We're having trouble updating your insights.</p>
      {onRetrySync && <button className="is-link" onClick={onRetrySync}><RefreshCw size={15}/> Retry sync</button>}
    </div> : hasFullMockBaseline && preparation ? <>
      <p>{preparation.isProvisional ? `Target ${preparation.target}% · Provisional (1 full mock)` : readinessTarget(preparation)}</p>
      <div className="ir-measures">
        <div className="ir-dial">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            {rows?.length ? rows.map(({ name, tone, percent }, i) => {
              const radius = 95 - i * 13.5;
              return <g key={name} className={tone}>
                <circle cx="100" cy="100" r={radius}/>
                {percent != null && percent > 0 && <circle cx="100" cy="100" r={radius}
                  pathLength="100" strokeDasharray={percent + ' 100'} strokeLinecap="round" transform="rotate(-90 100 100)"/>}
              </g>;
            }) : <g className="sky">
              <circle cx="100" cy="100" r="90"/>
              {(score ?? 0) > 0 && <circle cx="100" cy="100" r="90" pathLength="100" strokeDasharray={(score ?? 0) + ' 100'}
                strokeLinecap="round" transform="rotate(-90 100 100)"/>}
            </g>}
          </svg>
          <div><strong>{score}%</strong><small>{preparation.isProvisional ? 'Provisional' : 'Overall'}</small></div>
        </div>
        {rows?.length && paper ? <div>
          <small className="ir-source">Mock {paper.mockId.slice(-2)} · Accuracy</small>
          <dl className="ir-legend" aria-label="Subject accuracy">
            {rows.map(({ name, tone, percent }) => <div key={name} className={tone}>
              <dt>{name}</dt>
              <dd>{percent == null ? <span aria-label="Unattempted" title="Unattempted">—</span> : percent + '%'}</dd>
            </div>)}
          </dl>
        </div> : <div>
          <p>{pending ? 'Loading subject accuracy…' : failed ? 'Subject results are unavailable.' :
            'Take a full mock to compare accuracy across all four subjects.'}</p>
          {!pending && !failed && <button className="is-link" onClick={() => navigate(diagnostic)}>Start full mock <ArrowRight size={16}/></button>}
        </div>}
      </div>
      <details>
        <summary><CircleHelp size={16}/> How is this calculated?</summary>
        <p>{readinessExplanation}</p>
        {rows && paper && <>
          <p>The rings show accuracy on answered questions in Full Mock {paper.mockId.slice(-2)} on {reportDate(paper.completedAt)}. Skips are excluded.</p>
          <dl className="ir-marks" aria-label="Subject marks">
            {rows.map(part => <div key={part.name}><dt>{part.name}</dt><dd><strong>{part.marks}</strong>/60</dd></div>)}
          </dl>
          <p>Your total is {paper.marks}/240. Each correct answer earns 4 marks, a wrong answer loses 1 and a skip scores 0.</p>
        </>}
      </details>
    </> : hasQuizOnlyEvidence && preparation ? <div className="ir-empty">
      <h3>Insufficient evidence for overall readiness</h3>
      <p>
        {preparation.quizAccuracy != null
          ? `You scored ${preparation.quizAccuracy}% across chapter quiz questions (${preparation.assessedSubjectsCount} of 4 subjects assessed). `
          : 'You completed a chapter quiz. '}
        Overall IAT readiness is withheld until you complete a 4-subject full mock.
      </p>
      <small>Free Full Mock 01 · {baseline.questions} questions · {baseline.duration} min</small>
      <button className="is-link" onClick={() => navigate(diagnostic)}>Take free diagnostic mock <ArrowRight size={16} aria-hidden="true"/></button>
      <details>
        <summary><CircleHelp size={16}/> How is this calculated?</summary>
        <p>{readinessExplanation}</p>
      </details>
    </div> : <div className="ir-empty">
      <h3>{pending ? 'Checking your baseline…' : (syncing || preparation?.complete === false) ? 'Updating your learning insights…' : preparation?.state === 'LEARNING_STARTED' ? 'Assessment needed for readiness' : 'Discover your IAT readiness'}</h3>
      <p>{pending ? 'Loading your progress.' :
        preparation?.state === 'LEARNING_STARTED'
          ? 'You have started completing lessons. Take a chapter quiz or diagnostic full mock to start measuring your readiness.'
          : 'Take your first full mock across all four subjects, or start with a chapter quiz to assess individual chapters.'}</p>
      {!pending && !failed && <>
        <small>Free Full Mock 01 · {baseline.questions} questions · {baseline.duration} min</small>
        <button className="is-link" onClick={() => navigate(diagnostic)}>Take free diagnostic mock <ArrowRight size={16} aria-hidden="true"/></button>
      </>}
    </div>}
  </section>;
}

function Coach({
  data,
  lessons,
  plan,
  planReady,
  weekSessions,
  todaySessions,
  overdueSessions,
  preparation,
  paper,
  loading,
  error,
  pro,
  navigate,
}: {
  data: DashboardData | null;
  lessons: SlsDashboardData;
  plan: StudentActionPlan | null;
  planReady: boolean;
  weekSessions: PlannedSessionSummary[];
  todaySessions: PlannedSessionSummary[];
  overdueSessions?: PlannedSessionSummary[];
  preparation?: ReturnType<typeof parsePerformance> | null;
  paper?: Attempt;
  loading: boolean;
  error: boolean;
  pro?: boolean;
  navigate: Navigate;
}) {
  const remainingMinutesToday = todaySessions
    .filter(s => !s.done && !s.verifiedDone && !s.markedDone && !s.skipped && !s.cancelled)
    .reduce((sum, s) => sum + (s.minutes || 0), 0);
  const coach = resolveSmartCoachRecommendation({
    plan,
    dashboardData: data,
    slsData: lessons,
    planReady,
    loading,
    todaySessions,
    overdueSessions,
    isPro: !!pro,
    performanceSupplement: preparation ?? null,
    latestMockPaper: paper ?? null,
    remainingMinutesToday: remainingMinutesToday > 0 ? remainingMinutesToday : null,
  });
  const primary = coach.primary;
  const coachTodayKey = istDateKey(new Date());
  const dailyActivity = summarizeDailyLearningActivity({
    dashboardData: data,
    slsData: lessons,
    weekSessions,
    todaySessions,
    planReady,
    todayIstKey: coachTodayKey,
  });
  const viewPlan = () => {
    const planCard = document.getElementById('daily-plan');
    planCard?.focus({ preventScroll: true });
    planCard?.scrollIntoView({ block: 'center', behavior: 'instant' });
  };
  return <section className="is-card ir-coach">
    <h2><Compass/> Your Smart Coach</h2>
    {dailyActivity.headline && (
      <div style={{ marginBottom: 8 }}>
        <p style={{ fontWeight: 600 }}>{dailyActivity.headline}</p>
        {dailyActivity.breakdown && (
          <p style={{ fontSize: '0.8rem', opacity: 0.78, marginTop: 2 }}>{dailyActivity.breakdown}</p>
        )}
      </div>
    )}
    {error && !planReady ? <div className="ir-empty">
      <h3>Your next step couldn’t sync</h3>
      <p>You can keep studying while your plan is unavailable.</p>
      <button className="is-link" onClick={() => navigate('path')}>Open my study path <ArrowRight size={16}/></button>
    </div> : primary.source === 'LOADING' ? <div className="ir-empty">
      <h3>Finding your next study step…</h3>
      <p>Checking your confirmed study plan and progress.</p>
    </div> : <>
      <div className="ir-meta">
        <span className="ir-label">{coach.primary.source === 'STUDY_PLAN' ? 'Next scheduled activity' : coach.classificationLabel}</span>
        {typeof primary.estimatedMinutes === 'number' && Number.isFinite(primary.estimatedMinutes) && primary.estimatedMinutes > 0 &&
          <span><Clock3 size={15}/> {primary.estimatedMinutes} min scheduled</span>}
      </div>
      {coach.recentSummary && (
        <div style={{ marginBottom: 8 }}>
          {coach.recentCheckInHeadline && (
            <span className="ir-label" style={{ fontSize: '0.7rem', marginBottom: 3, display: 'inline-flex' }}>
              {coach.recentCheckInHeadline}
            </span>
          )}
          <p className="ir-recent-summary" style={{ fontSize: '0.84rem', opacity: 0.9, marginBottom: 2 }}>
            {coach.recentSummary}
          </p>
          {coach.recentDeltaSummary && (
            <p style={{ fontSize: '0.78rem', opacity: 0.78 }}>{coach.recentDeltaSummary}</p>
          )}
          {(!coach.conceptToRevisit || coach.recentRecoveredCount === 0) && coach.recentRecoveryNote && (
            <p style={{ fontSize: '0.78rem', opacity: 0.82, marginTop: 2 }}>{coach.recentRecoveryNote}</p>
          )}
        </div>
      )}
      <h3>{primary.heading}</h3>
      <p>{primary.reason}</p>
      <div className="ir-buttons">
        <button className="ir-primary" onClick={() => navigate(primary.route)}>
          {primary.ctaLabel}<ArrowRight size={16}/>
        </button>
        {coach.recentQuizChapterId && coach.recentQuizSubject && coach.recentQuizChapterId !== primary.chapterId && (pro !== false || freeLessonIds.has(coach.recentQuizChapterId)) ? (
          <button className="is-link" onClick={() => navigate(`/smart-lessons/${coach.recentQuizChapterId}`)}>
            Review {coach.recentQuizSubject} <ArrowUpRight size={16}/>
          </button>
        ) : (
          <button className="is-link" onClick={() => navigate('path')}>View My Path <ArrowUpRight size={16}/></button>
        )}
      </div>
      {coach.conceptToRevisit && (() => {
        const list = coach.recentMissedTopics?.length ? coach.recentMissedTopics : [coach.conceptToRevisit];
        const activeList = list.filter(c => !c.historicalOnly);
        const shown = (activeList.length > 0 ? activeList : list).slice(0, 2);
        const totalMissed = activeList.length;
        const totalRecovered = list.length;
        const primaryChId = shown[0].chapterId;
        const primaryChTitle = shown[0].chapterTitle;
        const latestChSubject = coach.recentQuizSubject || 'chapter';
        const recoveredBody = coach.recentRecoveryNote
          ? coach.recentRecoveryNote
          : totalRecovered === 1
            ? 'You answered this correctly in your latest quiz. Revisit it during your next revision to strengthen retention.'
            : totalRecovered === 2
              ? 'You corrected both of these concepts in your latest quiz. Review them again during your next revision to strengthen retention.'
              : 'You answered these correctly in your latest quiz. Review them again during your next revision to strengthen retention.';
        const activeBody = totalMissed === 1
          ? `This concept caused a mistake in your latest ${latestChSubject} quiz. Review it before your next attempt.`
          : `These concepts caused mistakes in your latest ${latestChSubject} quiz. Review them before your next attempt.`;
        return (
          <div className="ir-optional-row" style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--line, rgba(148,163,184,0.22))' }}>
            <span className="ir-label">
              {activeList.length === 0
                ? `${totalRecovered} ${totalRecovered === 1 ? 'concept' : 'concepts'} recovered`
                : totalMissed === 1
                  ? '1 concept worth revisiting'
                  : totalMissed > 2
                    ? `${totalMissed} concepts need attention. Start with these two.`
                    : `${totalMissed} concepts worth revisiting`}
            </span>
            <p style={{ fontSize: '0.78rem', opacity: 0.78, marginTop: 3 }}>
              {activeList.length === 0 ? recoveredBody : activeBody}
            </p>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.84rem' }}>
              {shown.map(item => (
                <li key={`${item.chapterId}::${item.topicId}`} style={{ marginBottom: 4 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                    <span>
                      <strong>{item.topicLabel}</strong> — {item.chapterTitle}
                    </span>
                    {(pro !== false || freeLessonIds.has(item.chapterId)) && (
                      <button
                        type="button"
                        className="is-link"
                        style={{ fontSize: '0.78rem', padding: '1px 6px' }}
                        onClick={() => navigate(buildConceptRevisionRoute({ chapterId: item.chapterId, topicId: item.topicId }))}
                      >
                        Review Concept <ArrowRight size={13} />
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 6 }}>
              {(pro !== false || freeLessonIds.has(primaryChId)) && (
                <button className="is-link" onClick={() => navigate(buildConceptRevisionRoute({ chapterId: primaryChId, topicId: shown[0].topicId }))}>
                  {totalMissed > 1 ? `Review ${totalMissed} concepts` : `Review in ${primaryChTitle}`} <ArrowRight size={15}/>
                </button>
              )}
              {(totalMissed > 2 || (activeList.length === 0 && totalRecovered > 2)) && (
                <button className="is-link" onClick={() => navigate('weak_areas')}>
                  View all {activeList.length > 0 ? totalMissed : totalRecovered} <ArrowRight size={15}/>
                </button>
              )}
            </div>
          </div>
        );
      })()}
      {coach.dueRevisions && coach.dueRevisions.length > 0 && (
        <div className="ir-optional-row" data-testid="coach-due-revision-row" style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--line, rgba(148,163,184,0.22))' }}>
          <span className="ir-label">Revision due</span>
          <p style={{ marginTop: 4 }}>
            <strong>{coach.dueRevisions[0].chapterTitle}</strong> ({coach.dueRevisions[0].subject}) — {coach.dueRevisions[0].reason}
          </p>
          <button className="is-link" style={{ marginTop: 6 }} onClick={() => navigate(coach.dueRevisions![0].route)}>
            Revise {coach.dueRevisions[0].chapterTitle} <ArrowRight size={15}/>
          </button>
        </div>
      )}
      {coach.overdueTasks && coach.overdueTasks.length > 0 && (
        <div className="ir-optional-row" data-testid="coach-overdue-row" style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--line, rgba(148,163,184,0.22))' }}>
          <span className="ir-label">Overdue study task</span>
          <p style={{ marginTop: 4 }}>
            <strong>{coach.overdueTasks[0].title}</strong>{coach.overdueTasks[0].subject ? ` (${coach.overdueTasks[0].subject})` : ''} — Scheduled earlier this week.
          </p>
          <button className="is-link" style={{ marginTop: 6 }} onClick={() => navigate(coach.overdueTasks![0].route)}>
            {coach.overdueTasks[0].ctaLabel} <ArrowRight size={15}/>
          </button>
        </div>
      )}
      {coach.recoveryPriorities && coach.recoveryPriorities.subjectPriorities.length > 0 && (
        <div className="ir-optional-row" data-testid="coach-recovery-priorities" style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--line, rgba(148,163,184,0.22))' }}>
          <span className="ir-label">Your recovery priorities</span>
          <p style={{ fontSize: '0.78rem', opacity: 0.78, marginTop: 3 }}>
            {coach.recoveryPriorities.postMockActive
              ? 'Balanced from your latest mock mistakes, earlier quiz repeats, and due revisions — separate from your scheduled study plan.'
              : 'Prioritised across error recency, repeated concept misses, and due revisions.'}
          </p>
          <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: '0.84rem' }}>
            {coach.recoveryPriorities.subjectPriorities.slice(0, 4).map(sp => (
              <li key={sp.subject} style={{ marginBottom: 6 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <span>
                    <strong>{sp.subject}:</strong> {sp.headline}.
                  </span>
                  <button
                    type="button"
                    className="is-link"
                    style={{ fontSize: '0.78rem', padding: '1px 6px' }}
                    onClick={() => navigate(sp.actionRoute)}
                  >
                    {sp.lessonAccessible ? 'Review' : 'Practise'} <ArrowRight size={13}/>
                  </button>
                </div>
                {sp.detail && (
                  <p style={{ fontSize: '0.75rem', opacity: 0.75, marginTop: 1 }}>{sp.detail}</p>
                )}
              </li>
            ))}
          </ul>
          <button className="is-link" style={{ marginTop: 6 }} onClick={() => navigate('weak_areas')}>
            Open recovery plan in Weak Areas <ArrowRight size={15}/>
          </button>
        </div>
      )}
      {coach.optionalQuiz && (
        <div className="ir-optional-row" style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--line, rgba(148,163,184,0.22))' }}>
          <span className="ir-label">{coach.optionalQuiz.prefix}</span>
          <p style={{ marginTop: 4 }}>{coach.optionalQuiz.reason}</p>
          <button className="is-link" style={{ marginTop: 6 }} onClick={() => navigate(coach.optionalQuiz!.route)}>
            {coach.optionalQuiz.ctaLabel} ({coach.optionalQuiz.chapterTitle}) <ArrowRight size={15}/>
          </button>
        </div>
      )}
      <p style={{ marginTop: 10, fontSize: '0.78rem', opacity: 0.72 }}>{coach.evidenceNote}</p>
    </>}
  </section>;
}

function Topics({ lessons, failed, navigate, pro, preparation }: {
  lessons: SlsDashboardData; failed: boolean; navigate: Navigate; pro?: boolean; preparation?: ReturnType<typeof parsePerformance> | null;
}) {
  const { active, resolved, measured, invalid } = useMemo(
    () => getWeakAreaCollections(lessons, preparation ?? null),
    [lessons, preparation]
  );
  const { reviews: rawReviews, mastery } = useMemo(() => getReviews(lessons), [lessons]);
  const reviews = useMemo(
    () => (pro === false ? rawReviews.filter(item => freeLessonIds.has(item.id)) : rawReviews),
    [rawReviews, pro]
  );
  const topList = active.length > 0 ? active : resolved;
  const activeCount = active.length;
  const resolvedCount = resolved.length;
  return <section id="weak-area-report" tabIndex={-1} className="is-card ir-topics">
    <div className="ir-head">
      <h2>
        <Target/>{' '}
        {activeCount > 0
          ? 'Topics to strengthen'
          : resolvedCount > 0
            ? 'Recently recovered concepts'
            : 'Discover what to practise'}
      </h2>
      <button className="is-link" onClick={() => navigate('weak_areas')}>Weak areas <ArrowRight size={15}/></button>
    </div>
    {topList.length > 0 ? <>
      <p>
        {activeCount > 0
          ? `${activeCount} unresolved ${activeCount === 1 ? 'concept' : 'concepts'} from your recent assessments${resolvedCount > 0 ? ` · ${resolvedCount} recently recovered` : ''}`
          : 'You answered these correctly in your latest assessments. Revisit them later to strengthen retention.'}
      </p>
      <ul>
        {topList.slice(0, 2).map(row => {
          const subject = subjects.find(s => s.name === row.subject)!;
          const route = buildConceptRevisionRoute({ chapterId: row.chapter, topicId: row.topicId });
          return <li key={row.id}>
            <span className={'is-tile ' + subject.tone}><subject.icon/></span>
            <div>
              <h3>{row.title}</h3>
              <small>
                {row.subject} · {row.chapterTitle}
                {row.historicalOnly ? ' · Answered right recently' : ' · Missed in recent assessment'}
              </small>
              <div className="ir-links">
                {(pro !== false || freeLessonIds.has(row.chapter)) && (
                  <button aria-label={'Review concept ' + row.title} onClick={() => navigate(route)}>Review Concept</button>
                )}
                <button aria-label={'Practise ' + row.chapterTitle + ' in a quick mock'} onClick={() => navigate('mock_tests:quick:' + row.chapter)}>Practise</button>
              </div>
            </div>
            <div className="ir-priority"><strong>{row.accuracy}%</strong><small>{row.priorityLabel}</small></div>
          </li>;
        })}
      </ul>
      {(activeCount > 2 || (activeCount === 0 && resolvedCount > 2)) && (
        <button className="is-link" style={{ marginTop: 6 }} onClick={() => navigate('weak_areas')}>
          View all {activeCount > 0 ? activeCount : resolvedCount} topics <ArrowRight size={15}/>
        </button>
      )}
    </> : <div className="ir-empty">
      <h3>{failed || invalid ? 'Topic results unavailable' : measured ? 'You’re on track' : 'We’re still learning about your preparation.'}</h3>
      <p>{failed || invalid ? 'Try syncing again to see your quiz results.' : measured ?
        'Your assessed topics have no missed questions right now.' : 'Complete a chapter quiz or full mock to identify concepts that need more practice.'}</p>
      <button className="is-link" onClick={() => navigate('smart_lessons')}>Explore Smart Lessons <ArrowRight size={16}/></button>
    </div>}
    {([['Revision', reviews], ['Chapter mastery progress', mastery]] as const).map(([label, items]) => items.length > 0 &&
      <details key={label}>
        <summary>{label} <span>{items.length} {items.length === 1 ? 'chapter' : 'chapters'}</span><ChevronDown size={15}/></summary>
        {label === 'Chapter mastery progress' && (
          <p className="text-xs opacity-70" style={{ padding: '6px 0 8px' }}>
            Mastery (0–100) reflects accuracy (50%), consistency (20%), improvement (15%), and repeated quiz evidence (15%). Mastered requires 3+ qualifying assessments (90%+) across 2+ study days at least 24 hours apart, with no active concept gaps or declining trend.
          </p>
        )}
        {items.map(item => {
          const canon = (item as { canonical?: { latestAccuracy: number; attemptCount: number; nextRevisionLabel: string | null; explanation: string; masteryLabel: string } }).canonical;
          return <div key={item.id} style={{ marginBottom: canon ? 8 : 0 }}>
            <button className="ir-review" onClick={() => navigate('/smart-lessons/' + item.id)}>
              {item.title} <span>{item.detail}</span>
            </button>
            {canon && (
              <div style={{ padding: '4px 10px 6px', fontSize: '0.76rem', opacity: 0.8 }}>
                <span>
                  {canon.latestAccuracy}% latest accuracy · {canon.attemptCount} {canon.attemptCount === 1 ? 'assessment' : 'assessments'}
                  {canon.nextRevisionLabel ? ` · Next revision: ${canon.nextRevisionLabel}` : ''}
                </span>
                <p style={{ marginTop: 2, opacity: 0.85 }}>{canon.explanation}</p>
              </div>
            )}
          </div>;
        })}
      </details>)}
  </section>;
}

function Trend({ papers }: { papers: Attempt[] }) {
  const [selected, select] = useState<string | null>(null);
  const id = useId();
  const last = papers.at(-1)!;
  const active = papers.find(p => p.id === selected) ?? last;
  const floor = papers.some(p => p.marks < 0) ? -60 : 0;
  const x = (i: number) => (i + .5) / papers.length * 100;
  const y = (value: number) => (240 - value) / (240 - floor) * 100;
  return <div className="ir-trend" role="group" aria-label="Full mock marks by date">
    <div className="ir-tip" role="tooltip" id={id}>
      Full Mock {active.mockId.slice(-2)} · {reportDate(active.completedAt)} · <b>{active.marks}/240</b>
    </div>
    <div className="ir-plot">
      {[240, 120, 0, ...(floor < 0 ? [-60] : [])].map(tick =>
        <span key={tick} style={{ top: y(tick) + '%' }}><i>{tick}</i></span>)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polyline points={papers.map((p, i) => x(i) + ',' + y(p.marks)).join(' ')} />
      </svg>
      {papers.map(p => <button key={p.id} aria-pressed={p === active} aria-describedby={p === active ? id : undefined}
        aria-label={'Full mock ' + p.mockId.slice(-2) + ', ' + reportDate(p.completedAt) + ', ' + p.marks + ' marks out of 240'}
        onFocus={() => select(p.id)} onPointerEnter={() => select(p.id)} onClick={() => select(p.id)}
        onKeyDown={e => { if (e.key === 'Escape') select(null); }}>
        <i style={{ top: y(p.marks) + '%' }}/><span>{reportDate(p.completedAt)}</span>
      </button>)}
    </div>
  </div>;
}

function Performance({ papers, error, navigate }: { papers: Attempt[]; error: boolean; navigate: Navigate }) {
  const recent = papers.slice(-5);
  const latest = recent.at(-1);
  const best = useMemo(() => papers.reduce((top, p) => Math.max(top, p.marks), -60), [papers]);
  const change = latest ? latest.marks - recent[0].marks : 0;
  return <section className="is-card ir-performance">
    <h2><ChartNoAxesCombined/> Your performance journey</h2>
    {latest ? <>
      <p>Full-length marks · {recent.length > 1 ? 'Last ' + recent.length + ' mocks' : reportDate(latest.completedAt)}</p>
      <dl>
        <div><dt>Latest</dt><dd>{latest.marks}<small>/240</small></dd></div>
        {recent.length > 1 && <>
          <div><dt>Best ever</dt><dd>{best}<small>/240</small></dd></div>
          <div><dt>Since {reportDate(recent[0].completedAt)}</dt><dd>{change > 0 && '+'}{change}</dd></div>
        </>}
      </dl>
      {recent.length > 1 ? <Trend papers={recent}/> :
        <p>{latest.correct} correct · {latest.wrong} incorrect · {latest.skipped} skipped</p>}
      <button className="is-link" onClick={() => navigate('mock_tests:history:' + latest.mockId + ':' + latest.id)}>
        Review latest attempt <ArrowUpRight size={16}/>
      </button>
    </> : <div className="ir-empty">
      <h3>{error ? 'Mock history unavailable' : 'Your first full mock sets the baseline'}</h3>
      <p>{error ? 'Your marks couldn’t be verified.' : 'After two full mocks you can compare your marks here. Quick tests and chapter quizzes stay separate.'}</p>
      <button className="is-link" onClick={() => navigate('mock_tests')}>Browse mock tests <ArrowRight size={16}/></button>
    </div>}
    <button className="is-link ir-report" onClick={() => navigate('analytics')}>View detailed performance <ArrowRight size={16}/></button>
  </section>;
}


export function DetailedInsights(props: Props) {
  const {
    data, lessons, plan, planner, startedAt, loading, errors, summaryError, planError, lessonsStale, pro,
    onRefresh, onNavigate,
  } = props;
  const planReady = planner?.phase === 'ready';
  const todayKey = istDateKey(new Date());
  const { weekSessions, todaySessions, overdueSessions } = useMemo(() => {
    if (!planReady || !planner) {
      return {
        weekSessions: [] as PlannedSessionSummary[],
        todaySessions: [] as PlannedSessionSummary[],
        overdueSessions: [] as PlannedSessionSummary[],
      };
    }
    const library = libraryData(data, lessons, !!pro, plan);
    const snapshot = computePlannerScheduleForToday({
      plannerData: planner.data,
      planReady,
      library,
      dashboardData: data,
      slsData: lessons,
      startedAt: startedAt ?? null,
    });
    return {
      weekSessions: snapshot.week.flatMap((rows, dIdx) =>
        rows.map(row => ({ ...row, dayKey: dateKey(snapshot.dates[dIdx]) }))
      ),
      todaySessions: snapshot.todaySessions.map(row => ({ ...row, dayKey: snapshot.todayKey })),
      overdueSessions: snapshot.overdueSessions,
    };
  }, [planReady, planner, todayKey, data, lessons, pro, plan, startedAt]);
  const preparation = usePreparation();
  // recentMocks omits type and result IDs. Read typed history only for students with tests.
  const history = useStudentResource(data?.total_attempts ? '/api/mock/history' : null, parseHistory);
  const paper = history.data?.at(-1);
  const analyse = useCallback((value: unknown) => parseAnalysis(value, paper!), [paper]);
  const analysis = useStudentResource(paper ? '/api/mock/results/' + paper.id + '/analysis' : null, analyse);
  const stale = !!(data && summaryError || plan && planError || lessonsStale || history.stale || analysis.stale || preparation.stale);
  const failures = [summaryError, planError, history.error, analysis.error, preparation.error, ...Object.values(errors)].filter(Boolean);
  const expired = failures.includes(SESSION);
  const partial = preparation.data?.complete === false || plan?.sources && [plan.sources.sls, plan.sources.weaknesses].includes('unavailable');
  const fault = expired ? SESSION : failures[0] || (partial ? 'Some coaching inputs are unavailable.' : null);
  const busy = loading || preparation.loading || Boolean((preparation as { syncing?: boolean }).syncing) || history.loading || analysis.loading;
  const quizCountAhead = Boolean(
    data?.quiz_attempts_count &&
    preparation.data &&
    data.quiz_attempts_count > preparation.data.chapterQuizzesCompleted
  );
  const readinessSyncing = Boolean(
    !preparation.error &&
    (preparation.loading || (preparation as { syncing?: boolean }).syncing || quizCountAhead)
  );
  const quizSaveInsightsError = Boolean(
    quizCountAhead && (preparation.error || preparation.data?.complete === false || summaryError)
  );
  const activity = !!(preparation.data?.current != null || data?.total_attempts || data?.completed_lessons_count || plan?.hasData ||
    lessons.analytics?.analytics.overall.totalAttempts || lessons.weaknesses?.hasData ||
    lessons.mastery?.hasData || lessons.revision?.hasData);
  const waiting = busy && !activity;
  const unavailable = !!(preparation.error || preparation.data?.complete === false || summaryError || errors.analytics || planError);
  const loadingHistory = !history.data && history.loading;

  function refresh() {
    onRefresh();
    void preparation.refresh();
    void history.refresh();
    void analysis.refresh();
  }

  return <section className="ir" id="detailed-insights" tabIndex={-1} aria-label="Study insights">
    {waiting ? <div className="is-card ir-status" role="status"><Gauge size={21}/> Checking your preparation…</div> : <>
      {(fault || activity || quizCountAhead) && <div className="ir-status" role="status">
        {readinessSyncing ? <span>Updating your learning insights…</span> : !fault && <strong>Study insights</strong>}
        {quizSaveInsightsError ? (
          <span>Your quiz was saved. We're having trouble updating your insights.</span>
        ) : (
          fault && !readinessSyncing && <span>{stale && !expired && 'Showing last synced results. '}{fault}</span>
        )}
        {expired ? <a className="is-link" href="/login.html?redirect=%2Fdashboard-react%2F">Sign in <ArrowRight size={16}/></a> :
          <button className="is-link" disabled={busy} onClick={refresh}>
            <RefreshCw size={15}/> {busy ? 'Syncing…' : fault || quizSaveInsightsError ? 'Retry sync' : 'Refresh insights'}
          </button>}
      </div>}
      {!expired && !activity && !unavailable && <Start navigate={onNavigate}/>}
      {!expired && activity && <div className="ir-grid">
        <Readiness analysis={analysis.data} paper={paper} preparation={preparation.data}
          pending={preparation.loading || history.loading || analysis.loading}
          failed={Boolean(fault || preparation.error || history.error || analysis.error)}
          syncing={readinessSyncing}
          quizSaveError={quizSaveInsightsError}
          onRetrySync={refresh}
          navigate={onNavigate}/>
        <Coach
          data={data}
          lessons={lessons}
          plan={plan}
          planReady={planReady}
          weekSessions={weekSessions}
          todaySessions={todaySessions}
          overdueSessions={overdueSessions}
          preparation={preparation.data}
          paper={paper}
          loading={loading || planner?.phase === 'loading' || planner?.phase === 'generating'}
          error={!!planError || !!partial}
          pro={pro}
          navigate={onNavigate}
        />
        <Topics lessons={lessons} failed={!!errors.weaknesses} navigate={onNavigate} pro={pro} preparation={preparation.data}/>
        {loadingHistory ? <div className="is-card ir-status" role="status">Loading full mock history…</div> :
          <Performance papers={history.data ?? []} error={!!(history.error || summaryError)} navigate={onNavigate}/>}
      </div>}
    </>}
  </section>;
}
