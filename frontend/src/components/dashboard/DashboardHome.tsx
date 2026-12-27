import { useMemo, useState, type ReactNode } from 'react';
import {
  ArrowRight, BookOpen, ChevronRight, CircleCheck,
  ClipboardCheck, Files, Flame, RotateCcw, Target, type LucideIcon,
} from 'lucide-react';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { Entitlement } from '../../hooks/useEntitlement';
import type { PlannerController } from '../../hooks/useSlsMyPath';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import type { SlsDashboardData } from '../../types/sls';
import { StudyAssistant } from './Hero';
import { resolveHeroRecommendation } from './heroRecommendation';
import { getLessonDurationMeta } from './learningState';
import { useStudyCountdown } from './studyTarget';
import { lessonProgress, mockAccuracy, subjectAccuracy } from './dashboardMetrics';
import { libraryData, subjectFor } from './lessonLibrary';
import {
  computePlannerScheduleForToday,
  duration,
  istDateKey,
} from './aiPathGenerator';

type HomeProps = {
  student: string;
  data: DashboardData | null;
  slsData: SlsDashboardData;
  loading: boolean;
  slsLoading: boolean;
  unavailable: boolean;
  plan: StudentActionPlan | null;
  planning: boolean;
  planner: PlannerController;
  entitlement: Entitlement;
  onRetry: () => void;
  onNavigate: (view: string) => void;
  children: ReactNode;
};

type Activity = {
  id?: string;
  title: string;
  detail: string;
  route: string;
  label: string;
  icon: LucideIcon;
  tone: string;
  topic?: string;
};

function activities(plan: StudentActionPlan | null): Activity[] {
  const result: Activity[] = [];
  for (const task of [plan?.primaryAction, ...(plan?.dailyMissions ?? []), ...(plan?.secondaryActions ?? [])]) {
    if (!task?.route || task.type === 'NO_ACTION' || task.state === 'COMPLETED') continue;
    const route = task.route === '/mock-tests' ? 'mock_tests' : task.route;
    if (result.some(row => row.route === route || row.id === task.id)) continue;
    const test = route.startsWith('mock_tests') || route.endsWith('::quiz');
    const review = task.type.includes('REVI');
    result.push({
      id: task.id, topic: task.chapterTitle ?? undefined, title: task.chapterTitle || task.title, route, label: task.ctaLabel,
      detail: [task.subject, route.endsWith('::quiz') ? 'Chapter quiz' : test ? 'Mock test' : review ? 'Revision' : route === 'pyqs' ? 'Past papers' : task.ctaLabel].filter(Boolean).join(' · '),
      icon: test ? ClipboardCheck : review ? RotateCcw : BookOpen,
      tone: test ? 'violet' : review ? 'mint' : 'sky',
    });
  }
  // Keep useful starting points available even before the first recommendation.
  const shortcuts = [
    { title: 'Learn a new chapter', detail: 'Read a lesson and try its quiz', route: 'smart_lessons', label: 'Explore lessons', icon: BookOpen, tone: 'sky' },
    { title: 'Practise past questions', detail: 'Work through previous IAT papers', route: 'pyqs', label: 'Practise PYQs', icon: Files, tone: 'peach' },
    { title: 'Take a mock test', detail: 'Practise under timed conditions', route: 'mock_tests', label: 'Explore tests', icon: ClipboardCheck, tone: 'violet' },
  ];
  for (const item of shortcuts) {
    if (item.route === 'smart_lessons' && result.some(row => row.route.startsWith('/smart-lessons/'))) continue;
    if (!result.some(row => row.route === item.route)) result.push(item);
  }
  return result.slice(0, 3);
}

export function DashboardHome({
  student, data, slsData, loading, slsLoading, unavailable, plan, planning, planner, entitlement, onNavigate, onRetry, children,
}: HomeProps) {
  const [measure, setMeasure] = useState('lessons');
  const hasStats = !loading && !unavailable && !!(data?.total_attempts || data?.quiz_attempts_count || data?.completed_lessons_count || data?.streak_days);
  const started = hasStats || !!plan?.hasData;
  const tasks = activities(plan);
  const todayKey = istDateKey(new Date());
  const library = useMemo(() => libraryData(data, slsData, entitlement.isPro, plan), [data, slsData, entitlement.isPro, plan]);
  const planReady = planner.phase === 'ready';
  const { todaySessions } = useMemo(
    () =>
      computePlannerScheduleForToday({
        plannerData: planner.data,
        planReady,
        library,
        dashboardData: data,
        slsData,
        startedAt: entitlement.startedAt,
      }),
    [planReady, planner.data, library, data, slsData, entitlement.startedAt, todayKey],
  );
  const pathWaiting = planner.phase === 'loading' || planner.phase === 'generating' || entitlement.loading;
  const heroWaiting = planning || pathWaiting || loading;
  const heroRec = resolveHeroRecommendation({
    plan,
    dashboardData: data,
    slsData,
    started,
    planReady,
    loading: heroWaiting,
    isPro: entitlement.isPro,
    todaySessions,
  });
  const next = tasks[0];
  const firstName = student.trim().split(/\s+/)[0];
  const showName = firstName.length > 0 && firstName.length <= 16 && !['Student', 'Aspirant'].includes(firstName);
  const synced = unavailable ? null : data;
  const doneToday = todaySessions.filter(task => task.done).length;
  const days = useStudyCountdown();
  const stats = [
    { label: 'Day streak', value: data?.streak_days, icon: Flame, tone: 'peach', route: 'path' },
    { label: data?.completed_lessons_count === 1 ? 'Lesson done' : 'Lessons done', value: data?.completed_lessons_count, icon: BookOpen, tone: 'sky', route: 'smart_lessons' },
    { label: 'Mock attempts', value: data?.total_attempts, icon: ClipboardCheck, tone: 'violet', route: 'mock_tests:history' },
    { label: 'Mock accuracy', value: synced ? mockAccuracy(synced) : undefined, icon: Target, tone: 'mint', route: 'analytics',
      hint: 'Correct answers divided by all answered full mock questions. Skips, chapter quizzes, quick mocks and PYQs are excluded.' },
  ];

  function open(activity: Activity) {
    // The orchestrator verifies completion after the student finishes the activity.
    onNavigate(activity.route);
  }

  return (
    <div className="is-home">
      <section className="is-overview" aria-labelledby="welcome">
        <div className="is-banner">
          <div className="is-intro">
            <p className="is-kicker">IISER Aptitude Test <span>2027</span></p>
            <h1 id="welcome">{started && showName ? 'Welcome back' : 'Welcome'}{showName ? ', ' : ' to '}<em>{showName ? firstName : 'SmartPrep'}!
              <svg viewBox="0 0 180 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8Q76 -6 178 7Q109 2 6 12Z M27 11Q125 -3 179 8Q123 2 27 11" fill="#ffb120"/>
              </svg>
            </em></h1>
            <p className="is-next" aria-live="polite">
              {heroWaiting ? 'Finding your next study step…' : <>{heroRec.prefix}{heroRec.title ? <> <b>{heroRec.title}</b></> : null}</>}
              {!heroWaiting && heroRec.metadata && <span className="is-activity-meta">{heroRec.metadata}</span>}
            </p>
            <div className="is-actions">
              <button className="is-primary" onClick={() => onNavigate(heroRec.route)} disabled={heroWaiting}>
                {heroWaiting ? 'Loading plan' : heroRec.ctaLabel}<ArrowRight size={18} aria-hidden="true"/>
              </button>
              {heroRec.route !== 'path' && <button onClick={() => onNavigate('path')}>My study path <ChevronRight size={17} aria-hidden="true"/></button>}
            </div>
          </div>
          <img className="is-art" alt="" width="760" height="292" src="/assets/dashboard/observatory.svg" />
        </div>
        <div className="is-stats" aria-label="Study overview" aria-busy={loading}>
          {stats.map(({ label, value, icon: Icon, tone, route, hint }) => (
            <button key={label} onClick={() => onNavigate(route)} title={hint} aria-description={hint}>
              <span className={'is-tile ' + tone}><Icon/></span>
              <span>{loading ? <span className="is-loading" role="status">Loading…</span> :
                <strong className={!synced || value == null || (typeof value === 'string' && !value.endsWith('%')) ? 'is-stat-note' : undefined}>
                  {synced ? value ?? 'Unavailable' : 'Unavailable'}
                </strong>}{label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="is-subjects" aria-labelledby="subjects-heading">
        <div className="is-section-heading">
          <h2 id="subjects-heading">My subjects</h2>
          {hasStats ? <button className="is-link is-weak-link" onClick={() => onNavigate('weak_areas')}>
            <Target size={16} aria-hidden="true"/>Weak areas
          </button> : synced && <button className="is-link is-weak-link" onClick={() => onNavigate('smart_lessons')}>
            All lessons <ArrowRight size={16}/>
          </button>}
          {unavailable ? (
            <div role="status" className="is-sync">
              Progress not synced
              <button className="is-link" onClick={onRetry}><RotateCcw size={14}/> Retry</button>
            </div>
          ) : (
            <select aria-label="Subject metric" value={measure} disabled={loading} onChange={e => setMeasure(e.target.value)}>
              <option value="lessons">Lessons</option><option value="accuracy">Accuracy</option>
            </select>
          )}
        </div>
        <div className="is-subject-grid">
          {library.groups.map(({ name, tone, count, rows }) => {
            const lessons = measure === 'lessons';
            const row = data?.subject_performance.find(r => subjectFor(r.subject)?.name === name);
            const { detail, percent, context } = loading || !synced
              ? { detail: loading ? 'Loading…' : 'Unavailable', percent: null, context: undefined }
              : lessons ? lessonProgress(count, rows.length) : subjectAccuracy(row);
            return (
              <button key={name} className={tone} onClick={() => onNavigate(lessons ? 'smart_lessons:' + name : 'analytics')}
                aria-label={[name, context, detail, lessons ? 'open lessons' : 'open performance'].filter(Boolean).join(', ')}>
                <strong>{name}</strong>
                <span className="is-subject-detail">
                  {context && <small>{context}</small>}
                  <small>{detail}</small>
                </span>
                <img alt="" src={'/assets/dashboard/' + name.toLowerCase() + '.svg'} width="112" height="112" />
                {percent != null && <span className="is-track" aria-hidden="true"><i style={{ width: percent + '%' }} /></span>}
              </button>
            );
          })}
        </div>
      </section>

      <div className="is-columns">
        <section className="is-card is-plan" id="daily-plan" tabIndex={-1}>
          <div className="is-section-heading">
            <h2>{planReady ? 'Today’s study plan' : 'Your study plan'}</h2>
            {planReady && (
              <button className="is-link" onClick={() => onNavigate('path')}>View path <ArrowRight size={16} aria-hidden="true"/></button>
            )}
          </div>
          {!pathWaiting && planner.phase !== 'sync_failed' && !planReady && (
            <div className="is-plan-setup">
              <p className="is-plan-desc">Choose your subjects and study hours for a weekly schedule.</p>
              <button type="button" className="is-link" onClick={() => onNavigate('path')}>
                <span>Create my study plan</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          )}
          {planReady && todaySessions.length > 0 && (
            <div className="is-plan-progress">
              <span>{doneToday} of {todaySessions.length} complete</span>
              <span className="is-track" aria-hidden="true"><i style={{ width: doneToday / todaySessions.length * 100 + '%' }}/></span>
            </div>
          )}
          <div className="is-tasks" aria-busy={pathWaiting || planning}>
            {pathWaiting ? (
              <p className="is-next" role="status">Loading your study plan…</p>
            ) : planner.phase === 'sync_failed' ? (
              <div className="is-sync" role="status" style={{ paddingBlock: '14px' }}>
                <span>Couldn’t load your saved study plan.</span>
                <button className="is-link" onClick={planner.retry}><RotateCcw size={14}/> Retry</button>
              </div>
            ) : !planReady ? (
              <>
                {tasks.map(({ title, detail, icon: Icon, tone, route }, index) => (
                  <button key={route} onClick={() => open(tasks[index])} disabled={planning}>
                    <span className={'is-tile ' + tone}><Icon /></span>
                    <span><strong>{title}</strong><small>{detail}</small></span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                ))}
              </>
            ) : todaySessions.length > 0 ? (
              todaySessions.map(task => {
                const isTest = task.route.startsWith('mock_tests') || task.route.endsWith('::quiz');
                const isReview = task.kind === 'Revision';
                const Icon = task.done ? CircleCheck : isTest ? ClipboardCheck : task.kind === 'Past papers' ? Files : isReview ? RotateCcw : BookOpen;
                const tone = task.done ? 'mint' : isTest ? 'violet' : task.kind === 'Past papers' ? 'peach' : isReview ? 'mint' : 'sky';
                const statusText = task.verifiedDone
                  ? (task.timingRelation === 'late' ? 'Completed late' : 'Verified')
                  : task.markedDone
                    ? 'Marked done'
                    : null;
                const chapterEst = !task.done && task.kind === 'Lesson' && task.chapter
                  ? getLessonDurationMeta(task.chapter).estimatedMinutes
                  : null;
                const partialNote = chapterEst && chapterEst > task.minutes
                  ? 'Continue remaining modules later'
                  : null;
                const detail = [task.activityLabel || task.kind, task.subject, task.time, duration(task.minutes), statusText, partialNote].filter(Boolean).join(' · ');
                return (
                  <button key={task.key} onClick={() => onNavigate(task.route)}>
                    <span className={'is-tile ' + tone}><Icon /></span>
                    <span><strong>{task.title}</strong><small>{detail}</small></span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                );
              })
            ) : (
              tasks.map(({ title, detail, icon: Icon, tone, route }, index) => (
                <button key={route} onClick={() => open(tasks[index])} disabled={planning}>
                  <span className={'is-tile ' + tone}><Icon /></span>
                  <span><strong>{title}</strong><small>{detail}</small></span>
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              ))
            )}
          </div>
        </section>
        <StudyAssistant data={data} topic={heroRec.topic || next.topic || 'projectile motion'} daysUntilExam={Math.max(0, days)} onNavigate={onNavigate} />
      </div>
      {children}
      <footer className="is-home-foot">
        <nav aria-label="Student support">
          {Object.entries({ support: 'Help', feedback: 'Feedback', contact: 'Contact', terms: 'Terms', privacy: 'Privacy' })
            .map(([route, label]) => <button key={route} onClick={() => onNavigate(route)}>{label}</button>)}
        </nav>
      </footer>
    </div>
  );
}
