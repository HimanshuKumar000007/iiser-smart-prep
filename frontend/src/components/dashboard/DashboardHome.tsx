import { useState, type ReactNode } from 'react';
import {
  ArrowRight, Atom, BookOpen, CalendarCheck, ChartNoAxesCombined, ChevronDown, ChevronRight,
  ClipboardCheck, Dna, Files, Flame, FlaskConical, Pi, RotateCcw, Target, type LucideIcon,
} from 'lucide-react';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import { StudyAssistant } from './Hero';

const subjects = [
  { name: 'Physics', icon: Atom, tone: 'sky' },
  { name: 'Chemistry', icon: FlaskConical, tone: 'mint' },
  { name: 'Mathematics', icon: Pi, tone: 'violet' },
  { name: 'Biology', icon: Dna, tone: 'peach' },
];

type HomeProps = {
  showWeakAreas: boolean;
  student: string;
  data: DashboardData | null;
  loading: boolean;
  unavailable: boolean;
  plan: StudentActionPlan | null;
  planning: boolean;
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
    if (!task?.route || task.type === 'NO_ACTION') continue;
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
    { title: 'Smart Lessons', detail: 'Choose a subject and chapter', route: 'smart_lessons', label: 'Explore lessons', icon: BookOpen, tone: 'sky' },
    { title: 'Previous year questions', detail: 'Practise with past IAT papers', route: 'pyqs', label: 'Practise PYQs', icon: Files, tone: 'peach' },
    { title: 'Mock tests', detail: 'Take a timed practice test', route: 'mock_tests', label: 'Explore tests', icon: ClipboardCheck, tone: 'violet' },
  ];
  for (const item of shortcuts) {
    if (item.route === 'smart_lessons' && result.some(row => row.route.startsWith('/smart-lessons/'))) continue;
    if (!result.some(row => row.route === item.route)) result.push(item);
  }
  return result.slice(0, 3);
}

export function DashboardHome({ showWeakAreas, student, data, loading, unavailable, plan, planning, onNavigate, onRetry, children }: HomeProps) {
  const [expanded, setExpanded] = useState(false);
  const details = expanded || showWeakAreas;
  const [measure, setMeasure] = useState('lessons');
  const started = !!(data?.total_attempts || data?.completed_lessons_count || plan?.hasData);
  const tasks = activities(plan);
  const next = tasks[0];
  const firstName = student.split(/\s+/)[0];
  const showName = !['Student', 'Aspirant'].includes(firstName);
  const accuracy = data?.total_attempts ? Math.round(data.accuracy) + '%' : '—';
  const days = Math.ceil((new Date(2027, 5, 7).getTime() - Date.now()) / 86400000);
  const stats = [
    { label: 'Day streak', value: data?.streak_days, icon: Flame, tone: 'peach', route: 'path' },
    { label: 'Lessons done', value: data?.completed_lessons_count, icon: BookOpen, tone: 'sky', route: 'smart_lessons' },
    { label: 'Mock attempts', value: data?.total_attempts, icon: ClipboardCheck, tone: 'violet', route: 'mock_tests:history' },
    { label: 'Accuracy', value: accuracy, icon: Target, tone: 'mint', route: 'analytics' },
  ];

  function open(activity: Activity) {
    if (activity.id) {
      const completed = new Set((localStorage.getItem('completed_missions') || '').split(',').filter(Boolean));
      completed.add(activity.id);
      localStorage.setItem('completed_missions', [...completed].join(','));
    }
    onNavigate(activity.route);
  }

  return (
    <div className="is-home">
      <section className="is-overview" aria-labelledby="welcome">
        <div className="is-banner">
          <div className="is-intro">
            <p className="is-kicker">IISER Aptitude Test <span>2027</span></p>
            <h1 id="welcome">{started ? 'Welcome back' : 'Welcome'}{showName ? ', ' : ' to '}<em>{showName ? firstName : 'SmartPrep'}!
              <svg viewBox="0 0 180 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8Q76 -6 178 7Q109 2 6 12Z M27 11Q125 -3 179 8Q123 2 27 11" fill="#ffb120"/>
              </svg>
            </em></h1>
            <p className="is-next" aria-live="polite">
              {planning ? 'Finding your next study step…' : next.id ? <>Up next <b>{next.title}</b></> :
                started ? 'Pick up a lesson or practise with a past IAT paper.' : 'Start with a lesson, then put it to the test.'}
            </p>
            <div className="is-actions">
              <button className="is-primary" onClick={() => open(next)} disabled={planning}>
                {planning ? 'Loading plan' : next.label}<ArrowRight size={18}/>
              </button>
              <button onClick={() => onNavigate('path')}>My study path <ChevronRight size={17}/></button>
            </div>
          </div>
          <img className="is-art" alt="" width="416" height="238" src="/assets/dashboard/study.svg" />
        </div>
        <div className="is-stats" aria-label="Study overview">
          {stats.map(({ label, value, icon: Icon, tone, route }) => (
            <button key={label} onClick={() => onNavigate(route)}>
              <span className={'is-tile ' + tone}><Icon/></span>
              <span><strong>{loading || unavailable ? '—' : value ?? '—'}</strong>{label}</span>
            </button>
          ))}
        </div>
      </section>
      {unavailable && <div role="status" className="is-notice">Progress could not be synced. <button className="is-link" onClick={onRetry}>Retry</button></div>}
      <div className="is-columns">
        <section className="is-card is-plan">
          <div className="is-section-heading">
            <h2>{plan?.dailyMissions?.length ? 'Today’s study plan' : 'Study shortcuts'}</h2>
            <button className="is-link" onClick={() => onNavigate('path')}>View path <ArrowRight size={16}/></button>
          </div>
          <div className="is-tasks" aria-busy={planning}>
            {tasks.map(({ title, detail, icon: Icon, tone, route }, index) => (
              <button key={route} onClick={() => open(tasks[index])} disabled={planning}>
                <span className={'is-tile ' + tone}><Icon /></span>
                <span><strong>{title}</strong><small>{detail}</small></span>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
        <section className="is-card is-subjects">
          <div className="is-section-heading">
            <h2>Subject progress</h2>
            <select aria-label="Subject metric" value={measure} onChange={e => setMeasure(e.target.value)}>
              <option value="lessons">Lessons</option><option value="accuracy">Accuracy</option>
            </select>
          </div>
          <div className="is-progress-list">
            {subjects.map(({ name, icon: Icon, tone }) => {
              const row = data?.subject_performance?.find(r => r.subject.toLowerCase() === name.toLowerCase());
              const lessons = measure === 'lessons';
              const percent = unavailable || loading ? null : lessons ? data?.lessonProgressMap[name] :
                row?.attempts ? Math.round(row.accuracy) : null;
              const value = percent == null ? '—' : percent + '%';
              return (
                <button key={name} className={tone} onClick={() => onNavigate(lessons ? 'smart_lessons:' + name : 'analytics')}
                  aria-label={name + ', ' + (percent == null ? 'no data' : value) + (lessons ? ', open lessons' : ', open performance')}>
                  <span className="is-tile"><Icon/></span>
                  <span className="is-track">
                    <span>{name}<b>{value}</b></span>
                    <span aria-hidden="true"><i style={{ width: (percent ?? 0) + '%' }} /></span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
      <StudyAssistant data={data} topic={next.topic || 'projectile motion'} daysUntilExam={Math.max(0, days)} onNavigate={onNavigate} />
      <section className="is-card is-insights" aria-label="Learning reports">
        <button aria-expanded={details} aria-controls="study-insights" onClick={() => {
          setExpanded(!details);
          if (showWeakAreas) onNavigate('dashboard');
        }}>
          <ChartNoAxesCombined size={22}/> Detailed insights <ChevronDown size={18}/>
        </button>
        <div id="study-insights" hidden={!details}>{details && <div className="space-y-6">{children}</div>}</div>
      </section>
      <footer className="is-home-foot">
        {days > 0 && <span><CalendarCheck size={16} />{days} days to your study target · 7 Jun 2027</span>}
        <nav aria-label="Student support">
          {Object.entries({ support: 'Help', feedback: 'Feedback', contact: 'Contact', terms: 'Terms', privacy: 'Privacy' })
            .map(([route, label]) => <button key={route} onClick={() => onNavigate(route)}>{label}</button>)}
        </nav>
      </footer>
    </div>
  );
}
