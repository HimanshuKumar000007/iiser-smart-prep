import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, ChartNoAxesCombined, ChevronDown,
  CircleHelp, ClipboardCheck, Clock3, Compass, Gauge, ListChecks, RefreshCw, Target,
} from 'lucide-react';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import { SESSION, useStudentResource } from '../../hooks/useStudentResource';
import type { SlsDashboardData } from '../../types/sls';
import {
  baseline, diagnostic, getPriorities, getReviews, parseAnalysis, parseHistory, reportDate,
  subjects, type Analysis, type Attempt,
} from './insightData';
import './insights.css';

type Navigate = (view: string) => void;
type Props = {
  data: DashboardData | null;
  lessons: SlsDashboardData;
  plan: StudentActionPlan | null;
  loading: boolean;
  errors: Record<string, string>;
  summaryError: string | null;
  planError: string | null;
  lessonsStale: boolean;
  onRefresh: () => void;
  onNavigate: Navigate;
  showWeakAreas: boolean;
  leaveWeakAreas: () => void;
};

function Start({ navigate }: { navigate: Navigate }) {
  return <div className="ir-start is-card" id="weak-area-report" tabIndex={-1}>
    <div>
      <span className="ir-label"><Compass size={17}/> IAT readiness</span>
      <h2>Discover your IAT readiness</h2>
      <p>Use the first full mock as your diagnostic test. Your results will help SmartPrep identify topics to practise and plan your next lesson.</p>
      <div className="ir-buttons">
        <button className="ir-primary" onClick={() => navigate(diagnostic)}>Take diagnostic test <ArrowRight size={17}/></button>
        <button className="is-link" onClick={() => navigate('smart_lessons')}>Explore Smart Lessons <ArrowUpRight size={16}/></button>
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

const levels: Record<string, string> = {
  FOUNDATION_REQUIRED: 'Building foundations', DEVELOPING: 'Developing readiness', PROGRESSING: 'Making progress',
  COMPETITIVE_FOUNDATION: 'Competitive foundation', STRONG_PREPARATION: 'Strong preparation',
};

function Readiness({ analysis, paper, failed, pending, navigate }: {
  analysis: Analysis | null; paper?: Attempt; failed: boolean; pending: boolean; navigate: Navigate;
}) {
  const score = analysis?.readiness?.readinessScore;
  const level = analysis?.readiness?.readinessLevel;
  // Use the same verified counts as the mark breakdown. No attempts means unknown accuracy.
  const rows = analysis?.breakdown?.map(part => {
    const attempts = part.correct + part.wrong;
    return { ...part, percent: attempts ? Math.round(100 * part.correct / attempts) : null };
  });
  return <section className="is-card ir-ready">
    <h2>Preparation readiness</h2>
    {analysis ? <>
      <div className="ir-measures">
        {score != null ? <div className="ir-dial">
          {rows && <svg viewBox="0 0 200 200" aria-hidden="true">
            {rows.map(({ name, tone, percent }, i) => {
              const radius = 95 - i * 13.5;
              return <g key={name} className={tone} transform="rotate(-90 100 100)">
                <circle cx="100" cy="100" r={radius}/>
                {percent != null && percent > 0 && <circle cx="100" cy="100" r={radius}
                  pathLength="100" strokeDasharray={percent + ' 100'} strokeLinecap="round"/>}
              </g>;
            })}
          </svg>}
          <div><strong>{score}%</strong><small>Overall</small></div>
        </div> : <div className="ir-pending">
          <strong>Building your baseline</strong>
          <p>{analysis.answered} answered. Answer at least {analysis.threshold} questions in a full mock to see an estimate.</p>
        </div>}
        {rows ? <dl className="ir-legend" aria-label="Subject accuracy">
          {rows.map(({ name, tone, percent }) => <div key={name} className={tone}>
            <dt>{name}</dt>
            <dd>{percent == null ? <span aria-label="Unattempted" title="Unattempted">—</span> : percent + '%'}</dd>
          </div>)}
        </dl> : <p>Subject marks are unavailable for this attempt.</p>}
      </div>
      <details>
        <summary><CircleHelp size={16}/> How is this calculated?</summary>
        <p>Full Mock {paper?.mockId.slice(-2)} · {paper && reportDate(paper.completedAt)}
          {level && levels[level] && <> · {levels[level]}</>}</p>
        <p>Overall readiness uses your score out of 100 and needs at least {analysis.threshold} answers. It weights questions correct (30%), accuracy on attempted questions (25%), subject balance (15%), difficulty (10%), pace (10%) and trend (10%). Available factors share the weight when evidence is missing.</p>
        {rows && <>
          <p>Subject percentages show how many of your attempted questions you answered correctly. Skipped questions don’t count towards accuracy.</p>
          <dl className="ir-marks" aria-label="Subject marks">
            {rows.map(part => <div key={part.name}><dt>{part.name}</dt><dd><strong>{part.marks}</strong>/60</dd></div>)}
          </dl>
          <p>Your total is {paper?.marks}/240. Each correct answer earns 4 marks, a wrong answer loses 1 and a skip scores 0.</p>
        </>}
      </details>
    </> : <div className="ir-empty">
      <h3>{pending ? 'Checking your baseline…' : failed ? 'Readiness unavailable' : 'Discover your IAT readiness'}</h3>
      <p>{pending ? 'Loading your latest full mock.' : failed ? 'Your assessment could not be verified. Try syncing again.' :
        'Complete a diagnostic test to establish your preparation baseline.'}</p>
      {!pending && !failed && <>
        <small>Free Full Mock 01 · {baseline.questions} questions · {baseline.duration} min</small>
        <button className="is-link" onClick={() => navigate(diagnostic)}>Take diagnostic test <ArrowRight size={16}/></button>
      </>}
    </div>}
  </section>;
}

function Coach({ plan, error, navigate }: { plan: StudentActionPlan | null; error: boolean; navigate: Navigate }) {
  const action = plan?.hasData ? plan.primaryAction : null;
  const timing = plan?.studyCoach?.plan?.actions;
  const minutes = Array.isArray(timing) ? timing.find(item => item?.id === action?.id)?.estimatedMinutes : null;
  const completed = plan?.dailyMissions.filter(item => item?.state === 'COMPLETED').length ?? 0;
  const task = action && action.type !== 'NO_ACTION' && action.state !== 'COMPLETED' ? action : null;
  const reason = task?.description?.includes('SLS recommendations')
    ? task.reasons?.find(text => text && !text.includes('_')) || 'Your chapter quiz results suggested this topic for practice.'
    : task?.description || task?.reasons?.find(text => text !== task.title);
  const viewPlan = () => {
    const planCard = document.getElementById('daily-plan');
    planCard?.focus({ preventScroll: true });
    planCard?.scrollIntoView({ block: 'center', behavior: 'instant' });
  };
  return <section className="is-card ir-coach">
    <h2><Compass/> Your Smart Coach</h2>
    {completed > 0 && <p>{completed} {completed === 1 ? 'activity' : 'activities'} completed today</p>}
    {task ? <>
      <div className="ir-meta">
        <span className="ir-label">Recommended next step</span>
        {typeof minutes === 'number' && Number.isFinite(minutes) && minutes > 0 &&
          <span><Clock3 size={15}/> About {minutes} min</span>}
      </div>
      <h3>{task.title.replace(/^Resume: /, 'Continue ').replace(/^Revision: /, 'Revise ')}</h3>
      {reason && reason !== task.title && <p>{reason}</p>}
      <div className="ir-buttons">
        <button className="ir-primary" onClick={() => navigate(task.route === '/mock-tests' ? 'mock_tests' : task.route)}>
          {task.ctaLabel}<ArrowRight size={16}/>
        </button>
        <button className="is-link" onClick={viewPlan}>View study plan <ArrowUpRight size={16}/></button>
      </div>
    </> : <div className="ir-empty">
      <h3>{error ? 'Your next step couldn’t sync' : 'No pending recommendation'}</h3>
      <p>{error ? 'You can keep studying while your plan is unavailable.' : 'Choose a chapter or check your study path for your next activity.'}</p>
      <button className="is-link" onClick={() => navigate('path')}>Open my study path <ArrowRight size={16}/></button>
    </div>}
  </section>;
}

function Topics({ lessons, failed, expanded, leave, navigate }: {
  lessons: SlsDashboardData; failed: boolean; expanded: boolean; leave: () => void; navigate: Navigate;
}) {
  const { entries, measured, invalid } = useMemo(() => getPriorities(lessons), [lessons]);
  const { reviews, mastery } = useMemo(() => getReviews(lessons), [lessons]);
  const [more, setMore] = useState(false);
  const all = expanded || more;
  return <section id="weak-area-report" tabIndex={-1} className="is-card ir-topics">
    <div className="ir-head">
      <h2><Target/> Topics to strengthen</h2>
      {entries.length > 3 && <button className="is-link" aria-expanded={all}
        onClick={() => { if (expanded) leave(); setMore(!all); }}>{all ? 'Show less' : 'View all'}</button>}
    </div>
    {entries.length > 0 ? <>
      <p>Quiz accuracy · percentage of questions correct</p>
      <ul>
        {entries.slice(0, all ? undefined : 3).map(row => {
          const subject = subjects.find(s => s.name === row.subject)!;
          const route = '/smart-lessons/' + row.chapter;
          return <li key={row.id}>
            <span className={'is-tile ' + subject.tone}><subject.icon/></span>
            <div>
              <h3>{row.title}</h3>
              <small>{row.subject} · {row.count} {row.unit}{row.due && ' · Due now'}</small>
              <div className="ir-links">
                <button aria-label={'Revise ' + row.title} onClick={() => navigate(route)}>Revise</button>
                <button aria-label={'Practise ' + row.title + ' in chapter quiz'} onClick={() => navigate(route + '::quiz')}>Practise</button>
              </div>
            </div>
            <div className="ir-priority"><strong>{row.accuracy}%</strong><small>{row.priority}</small></div>
          </li>;
        })}
      </ul>
    </> : <div className="ir-empty">
      <h3>{failed || invalid ? 'Topic results unavailable' : measured ? 'You’re on track' : 'We’re still learning about your preparation.'}</h3>
      <p>{failed || invalid ? 'Try syncing again to see your quiz results.' : measured ?
        'Your assessed topics have no priority reviews right now.' : 'Complete a chapter quiz to identify the concepts that need more practice.'}</p>
      <button className="is-link" onClick={() => navigate('smart_lessons')}>Explore Smart Lessons <ArrowRight size={16}/></button>
    </div>}
    {([['Revision', reviews], ['Mastery', mastery]] as const).map(([label, items]) => items.length > 0 &&
      <details key={label}>
        <summary>{label} <span>{items.length} {items.length === 1 ? 'chapter' : 'chapters'}</span><ChevronDown size={15}/></summary>
        {items.map(item => <button key={item.id} className="ir-review" onClick={() => navigate('/smart-lessons/' + item.id)}>
          {item.title} <span>{item.detail}</span></button>)}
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
    data, lessons, plan, loading, errors, summaryError, planError, lessonsStale,
    onRefresh, onNavigate, showWeakAreas, leaveWeakAreas,
  } = props;
  const section = useRef<HTMLElement>(null);
  // recentMocks omits type and result IDs. Read typed history only for students with tests.
  const history = useStudentResource(data?.total_attempts ? '/api/mock/history' : null, parseHistory);
  const paper = history.data?.at(-1);
  const analyse = useCallback((value: unknown) => parseAnalysis(value, paper!), [paper]);
  const analysis = useStudentResource(paper ? '/api/mock/results/' + paper.id + '/analysis' : null, analyse);
  const stale = !!(data && summaryError || plan && planError || lessonsStale || history.stale || analysis.stale);
  const failures = [summaryError, planError, history.error, analysis.error, ...Object.values(errors)].filter(Boolean);
  const expired = failures.includes(SESSION);
  const partial = plan?.sources && [plan.sources.sls, plan.sources.weaknesses].includes('unavailable');
  const fault = expired ? SESSION : failures[0] || (partial ? 'Some coaching inputs are unavailable.' : null);
  const busy = loading || history.loading || analysis.loading;
  const activity = !!(data?.total_attempts || data?.completed_lessons_count || plan?.hasData ||
    lessons.analytics?.analytics.overall.totalAttempts || lessons.weaknesses?.hasData ||
    lessons.mastery?.hasData || lessons.revision?.hasData);
  const waiting = busy && !activity;
  const unavailable = !!(summaryError || errors.analytics || planError);
  const loadingHistory = !history.data && history.loading;

  useEffect(() => {
    if (!showWeakAreas || waiting) return;
    const weak = section.current?.querySelector<HTMLElement>('#weak-area-report') ?? section.current;
    weak?.focus({ preventScroll: true });
    weak?.scrollIntoView({ block: 'start' });
  }, [showWeakAreas, waiting]);

  function refresh() {
    onRefresh();
    void history.refresh();
    void analysis.refresh();
  }

  return <section className="ir" id="detailed-insights" tabIndex={-1} aria-label="Study insights" ref={section}>
    {waiting ? <div className="is-card ir-status" role="status"><Gauge size={21}/> Checking your preparation…</div> : <>
      {(fault || activity) && <div className="ir-status" role="status">
        {!fault && <strong>Study insights</strong>}
        {fault && <span>{stale && !expired && 'Showing last synced results. '}{fault}</span>}
        {expired ? <a className="is-link" href="/login.html?redirect=%2Fdashboard-react%2F">Sign in <ArrowRight size={16}/></a> :
          <button className="is-link" disabled={busy} onClick={refresh}>
            <RefreshCw size={15}/> {busy ? 'Syncing…' : fault ? 'Retry sync' : 'Refresh insights'}
          </button>}
      </div>}
      {!expired && !activity && !unavailable && <Start navigate={onNavigate}/>}
      {!expired && activity && <div className="ir-grid">
        <Readiness analysis={analysis.data} paper={paper} pending={history.loading || analysis.loading}
          failed={!!(summaryError || history.error || analysis.error)} navigate={onNavigate}/>
        <Coach plan={plan} error={!!planError || !!partial} navigate={onNavigate}/>
        <Topics lessons={lessons} failed={!!errors.weaknesses} expanded={showWeakAreas} leave={leaveWeakAreas} navigate={onNavigate}/>
        {loadingHistory ? <div className="is-card ir-status" role="status">Loading full mock history…</div> :
          <Performance papers={history.data ?? []} error={!!(history.error || summaryError)} navigate={onNavigate}/>}
      </div>}
    </>}
  </section>;
}
