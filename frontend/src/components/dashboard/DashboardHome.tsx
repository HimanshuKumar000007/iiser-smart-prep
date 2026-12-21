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
import { subjects } from './insightData';
import { libraryData } from './lessonLibrary';
import {
  dateKey,
  datesFor,
  duration,
  istDateKey,
  planStartKey,
  reconcileWeekProgress,
  scheduleWeek,
} from './aiPathGenerator';
import { LESSONS_DATA } from '../../data/lessons';

const subjectCards = subjects.map(({ name, tone }) => ({
  name, tone, count: LESSONS_DATA.filter(lesson => lesson.subject === name).length,
}));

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
      detail: [task.subject, task.ctaLabel].filter(Boolean).join(' · '),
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
  const now = new Date();
  const todayKey = istDateKey(now);
  const today = useMemo(() => now, [todayKey]);
  const dates = useMemo(() => {
    const [y, m, d] = todayKey.split('-').map(Number);
    return datesFor(new Date(y, m - 1, d, 12));
  }, [todayKey]);
  const library = useMemo(() => libraryData(data, slsData, entitlement.isPro, plan), [data, slsData, entitlement.isPro, plan]);
  const planReady = planner.phase === 'ready';
  const startKey = planStartKey(planner.data.plan, entitlement.startedAt, today);
  const { week: rawWeek } = useMemo(
    () => (planReady ? scheduleWeek(planner.data, dates, library, startKey, today) : { week: Array.from({ length: 7 }, () => []) }),
    [planReady, planner.data, dates, library, startKey, today],
  );
  const todayIst = todayKey;
  const week = useMemo(
    () =>
      planReady
        ? reconcileWeekProgress(rawWeek, dates, {
            completedLessons: data?.completed_lessons ?? [],
            quizzedChapters: (slsData.mastery?.mastery ?? []).filter(m => m.attemptCount > 0).map(m => m.chapterId),
            lastMockDateKey: data?.last_mock_date ? istDateKey(data.last_mock_date) : null,
            hasFullMockAttempt: (data?.total_attempts ?? 0) > 0,
            hasPyqAttemptToday: (data?.pyq_attempts ?? 0) > 0,
            todayIstKey: todayIst,
          })
        : rawWeek,
    [planReady, rawWeek, dates, data, slsData.mastery, todayIst],
  );
  const todayIndex = dates.findIndex(d => dateKey(d) === todayKey);
  const todaySessions = planReady && todayIndex >= 0 ? week[todayIndex] : [];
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
  const accuracy = data?.total_attempts
    ? Math.round(data.accuracy) + '%'
    : data?.overall_assessed_accuracy != null
      ? Math.round(data.overall_assessed_accuracy) + '%'
      : '—';
  const accuracyLabel = data?.total_attempts
    ? 'Mock accuracy'
    : data?.quiz_attempts_count
      ? 'Quiz accuracy'
      : 'Accuracy';
  const days = useStudyCountdown();
  const stats = [
    { label: 'Day streak', value: data?.streak_days, icon: Flame, tone: 'peach', route: 'path' },
    { label: data?.completed_lessons_count === 1 ? 'Lesson done' : 'Lessons done', value: data?.completed_lessons_count, icon: BookOpen, tone: 'sky', route: 'smart_lessons' },
    { label: 'Mock attempts', value: data?.total_attempts, icon: ClipboardCheck, tone: 'violet', route: 'mock_tests:history' },
    { label: accuracyLabel, value: accuracy, icon: Target, tone: 'mint', route: 'analytics' },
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
            </p>
            <div className="is-actions">
              <button className="is-primary" onClick={() => onNavigate(heroRec.route)} disabled={heroWaiting}>
                {heroWaiting ? 'Loading plan' : heroRec.ctaLabel}<ArrowRight size={18} aria-hidden="true"/>
              </button>
              <button onClick={() => onNavigate('path')}>My study path <ChevronRight size={17} aria-hidden="true"/></button>
            </div>
          </div>
          <img className="is-art" alt="" width="760" height="292" src="/assets/dashboard/observatory.svg" />
        </div>
        {hasStats && <div className="is-stats" aria-label="Study overview">
          {stats.map(({ label, value, icon: Icon, tone, route }) => (
            <button key={label} onClick={() => onNavigate(route)}>
              <span className={'is-tile ' + tone}><Icon/></span>
              <span><strong>{value ?? '—'}</strong>{label}</span>
            </button>
          ))}
        </div>}
      </section>

      <section className="is-subjects" aria-labelledby="subjects-heading">
        <div className="is-section-heading">
          <h2 id="subjects-heading">My subjects</h2>
          {hasStats && <button className="is-link is-weak-link" onClick={() => onNavigate('weak_areas')}>
            <Target size={16} aria-hidden="true"/>Weak areas
          </button>}
          {unavailable ? (
            <div role="status" className="is-sync">
              Progress not synced
              <button className="is-link" onClick={onRetry}><RotateCcw size={14}/> Retry</button>
            </div>
          ) : hasStats ? (
            <select aria-label="Subject metric" value={measure} onChange={e => setMeasure(e.target.value)}>
              <option value="lessons">Lessons</option><option value="accuracy">Accuracy</option>
            </select>
          ) : (
            <button className="is-link" onClick={() => onNavigate('smart_lessons')}>All lessons <ArrowRight size={16}/></button>
          )}
        </div>
        <div className="is-subject-grid">
          {subjectCards.map(({ name, tone, count }) => {
            const row = data?.subject_performance?.find(r => r.subject.toLowerCase() === name.toLowerCase());
            const lessons = !hasStats || measure === 'lessons';
            const hasSubjectAssessment = Boolean((row?.attempts ?? 0) > 0 || (row?.quizAttempts ?? 0) > 0);
            const percent = !hasStats ? null : lessons ? data?.lessonProgressMap[name] :
              hasSubjectAssessment && row ? Math.round(row.accuracy) : null;
            const detail = percent == null ? (lessons ? count + ' chapters' : 'No attempts') :
              percent + (lessons
                ? '% complete'
                : (row?.attempts ?? 0) === 0 && (row?.quizAttempts ?? 0) > 0
                  ? '% quiz accuracy'
                  : '% accuracy');
            return (
              <button key={name} className={tone} onClick={() => onNavigate(lessons ? 'smart_lessons:' + name : 'analytics')}
                aria-label={name + ', ' + detail + (lessons ? ', open lessons' : ', open performance')}>
                <span>
                  <strong>{name}</strong>
                  <small>{detail}</small>
                  {percent == null ? <ArrowRight size={18} aria-hidden="true" /> :
                    <span className="is-track" aria-hidden="true"><i style={{ width: percent + '%' }} /></span>}
                </span>
                <img alt="" src={'/assets/dashboard/' + name.toLowerCase() + '.svg'} width="112" height="112" />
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
              <p className="is-plan-desc">
                Tell us how much time you have and where you are in your preparation. Get a weekly plan built around you.
              </p>
              <button type="button" className="is-plan-cta" onClick={() => onNavigate('path')}>
                <span>Create my study plan</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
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
                const statusText = task.verifiedDone ? 'Verified' : task.markedDone ? 'Marked done' : null;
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
