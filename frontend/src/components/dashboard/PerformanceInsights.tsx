import { useId, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, CheckCheck, ChevronRight, CircleHelp, ClipboardCheck,
  FileText, Flame, ListChecks, RefreshCw, Target, TrendingUp } from 'lucide-react';
import { LESSONS_DATA } from '../../data/lessons';
import type { DashboardData } from '../../hooks/useDashboardData';
import { useStudentResource } from '../../hooks/useStudentResource';
import { reportDate, subjects, type Attempt } from './insightData';
import { fullHistory, titleOf } from './mockLibrary';
import { parseSummary } from './pyqData';
import { parsePerformance, trend, usePreparation, readinessExplanation, readinessTarget } from './performanceData';
import { MockDialog } from './QuickMockModal';
import './mockCenter.css';
import './studyReports.css';

type Navigate = (view: string) => void;
type Props = { dashboardData: DashboardData | null; onNavigate: Navigate };
type Insights = ReturnType<typeof parsePerformance>;

function MockTrend({ history, onNavigate }: { history: Attempt[]; onNavigate: Navigate }) {
  const [accuracy, setAccuracy] = useState(false);
  const [active, select] = useState('');
  const id = useId();
  const { ticks, points } = trend(history, accuracy);
  const selected = points.find(p => p.row.id === active) ?? points.at(-1);
  const path = points.map(p => p.x + ',' + p.y).join(' ');
  const suffix = accuracy ? '%' : ' / 240';
  const label = (n: number) => n + (accuracy ? '%' : '');
  return <>
    <div className="mc-list-head">
      <h2>Full mock trend</h2>
      <div className="pp-switch">
        <button aria-pressed={!accuracy} onClick={() => setAccuracy(false)}>Marks</button>
        <button aria-pressed={accuracy} onClick={() => setAccuracy(true)}>Accuracy</button>
      </div>
    </div>
    {selected ? <>
      <div className="pf-selected" aria-live="polite">
        <strong>{selected.value}<small>{suffix}</small></strong>
        <p>{titleOf(selected.row.mockId)} · {reportDate(selected.row.completedAt)}</p>
      </div>
      <div className="pf-plot" role="group" aria-label="Recent full mock results">
        {ticks.map((t, i) => <div key={t} className="pf-rule" style={{ top: i * 100 / (ticks.length - 1) + '%' }}><small>{label(t)}</small></div>)}
        {points.length > 1 && <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".23"/><stop offset="1" stopColor="currentColor" stopOpacity=".015"/>
          </linearGradient></defs>
          <polygon points={'0,100 ' + path + ' 100,100'} fill={'url(#' + id + ')'}/>
          <polyline points={path} stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" fill="none" strokeLinejoin="round"/>
        </svg>}
        {points.map(({ row, x, y, value }, i) => {
          const text = titleOf(row.mockId) + ', ' + reportDate(row.completedAt) + ', ' + value + suffix;
          return <div key={row.id} className="pf-point" style={{ left: x + '%' }}>
            <button style={{ top: y + '%' }} title={text} aria-label={text} aria-pressed={row.id === selected.row.id}
              onClick={() => select(row.id)}/>
            <small className={i === 0 || i === points.length - 1 || i === Math.floor(points.length / 2) ? '' : 'pf-minor'}>
              {reportDate(row.completedAt)}
            </small>
          </div>;
        })}
      </div>
      <div className="mc-list-head pf-caption">
        <small>{accuracy ? 'Correct ÷ answered' : '+4 correct · −1 wrong'}</small>
        <button className="mc-link" onClick={() => onNavigate('mock_tests:history:' + selected.row.mockId + ':' + selected.row.id)}>
          View report<ArrowUpRight size={16}/>
        </button>
      </div>
    </> : <div className="pf-empty">
      <span className="is-tile sky"><TrendingUp/></span>
      <h3>{accuracy ? 'No answered questions yet' : 'See your first score here'}</h3>
      <p>{accuracy ? 'Accuracy uses answered questions only.' : 'Complete a full mock to track your marks over time.'}</p>
      <button className="mc-link" onClick={() => onNavigate('mock_tests')}>Browse full mocks<ArrowRight size={16}/></button>
    </div>}
  </>;
}

function Subjects({ data, dashboardData, onNavigate }: Props & { data: Insights | null }) {
  const [lessons, setLessons] = useState(false);
  const completed = new Set(dashboardData?.completed_lessons);
  return <section className="is-card pf-subjects">
    <div className="mc-list-head">
      <h2>By subject</h2>
      <div className="pp-switch">
        <button aria-pressed={!lessons} onClick={() => setLessons(false)}>Practice</button>
        <button aria-pressed={lessons} onClick={() => setLessons(true)}>Lessons</button>
      </div>
    </div>
    <p>{lessons ? 'Smart Lessons completed' : 'Share of answered questions you got right across quizzes, PYQs, and mocks.'}</p>
    <div>{subjects.map(({ name, icon: Icon, tone }) => {
      const catalogue = LESSONS_DATA.filter(l => l.subject === name);
      const done = catalogue.filter(l => completed.has('lesson_' + l.id)).length;
      const value = lessons ? (dashboardData && catalogue.length ? Math.round(100 * done / catalogue.length) : undefined) :
        data?.scores.find(s => s.name === name)?.score;
      return <button className={'pf-subject ' + tone} key={name} onClick={() => onNavigate('smart_lessons:' + name)}
        aria-label={name + ' lessons, ' + (value == null ? 'no data' : value + '%')}>
        <span className="is-tile"><Icon/></span>
        <span><span>{name}<strong>{value == null ? '—' : lessons ? done + ' / ' + catalogue.length : value + '%'}</strong></span>
          <span className="pf-track"><span style={{ width: (value ?? 0) + '%' }}/></span>
        </span>
      </button>;
    })}</div>
    <button className="mc-link" onClick={() => onNavigate('smart_lessons')}>Open Smart Lessons<ArrowRight size={15}/></button>
  </section>;
}

export function PerformanceInsights({ dashboardData, onNavigate }: Props) {
  const [help, setHelp] = useState(false);
  const insights = usePreparation();
  const mocks = useStudentResource('/api/mock/history', fullHistory);
  const papers = useStudentResource('/api/student/pyq-summary', parseSummary);
  const { data } = insights;
  const all = [insights, mocks, papers];
  const quizSyncMismatch = Boolean(
    dashboardData?.quiz_attempts_count &&
    data &&
    dashboardData.quiz_attempts_count > data.chapterQuizzesCompleted
  );
  const busy = all.some(r => r.loading || (r as { syncing?: boolean }).syncing) || (quizSyncMismatch && !insights.error);
  const partial = data?.complete === false;
  const refresh = () => all.forEach(r => void r.refresh());
  const current = data?.current;
  const stats = [
    { title: 'Questions attempted', value: data?.questions?.toLocaleString('en-IN'), icon: ListChecks, tone: 'sky' },
    { title: 'Full mocks', value: mocks.data?.length, icon: ClipboardCheck, tone: 'violet' },
    { title: 'Study streak', value: data?.streak == null ? null : data.streak + (data.streak === 1 ? ' day' : ' days'), icon: Flame, tone: 'peach' },
  ];
  return <div className="is-home mc-page pf-page">
    <h1 className="mc-mobile">Performance</h1>
    {quizSyncMismatch && !insights.error && (
      <div className="is-card mc-warning" role="status" aria-live="polite">
        <span>Updating your learning insights…</span>
      </div>
    )}
    {(partial || all.some(r => r.error)) && <div className="is-card mc-warning" role="status">
      <span>
        {quizSyncMismatch && insights.error
          ? "Your quiz was saved. We're having trouble updating your insights."
          : all.some(r => r.stale)
            ? 'Some results may be out of date.'
            : 'Some progress is unavailable.'}{' '}
        {!(quizSyncMismatch && insights.error) && all.find(r => r.error)?.error}
      </span>
      <button className="mc-link" onClick={refresh} disabled={busy}><RefreshCw size={15}/>Retry</button>
    </div>}
    <section className="is-card pf-overview">
      <div className="mc-ring"><svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="43" stroke="var(--line)"/>
        {current != null && current > 0 && data?.isEstimateAvailable && <circle cx="50" cy="50" r="43" stroke="var(--blue)" pathLength="100"
          strokeDasharray={current + ' 100'} strokeLinecap="round" transform="rotate(-90 50 50)"/>}
      </svg><strong>{current != null && data?.isEstimateAvailable ? current + '%' : '—'}</strong></div>
      <div>
        <h2>Preparation readiness</h2>
        <p>{(insights.loading || busy) && (!insights.data?.isEstimateAvailable || quizSyncMismatch) ? 'Updating your learning insights…' : !insights.data?.isEstimateAvailable || current == null ? partial || insights.error ? 'Waiting for results' : insights.data?.state === 'LIMITED_ASSESSMENT_EVIDENCE' ? `Chapter practice: ${insights.data.chapterQuizzesCompleted} ${insights.data.chapterQuizzesCompleted === 1 ? 'quiz' : 'quizzes'} · ${insights.data.distinctQuestionsAttempted} unique Qs · ${insights.data.totalResponses} responses · ${Math.round(insights.data.aggregateQuizAccuracy ?? insights.data.quizAccuracy ?? current ?? 0)}% aggregate accuracy (${insights.data.assessedSubjectsCount} of 4 subjects). Take a full mock to unlock exam-level analysis.` : 'Complete a chapter quiz for an early estimate or take a full mock for a more complete assessment.' :
          data!.isProvisional ? `Target ${data!.target}% · ${data!.confidenceLabel || 'Provisional (1 full mock)'}` : readinessTarget(data!)}</p>
        {data?.isEstimateAvailable && data?.breakdown && (
          <p style={{ fontSize: '0.78rem', opacity: 0.78, marginTop: 4 }}>
            Exam score rate: {data.breakdown.examMarksRate ?? '—'}% · Attempted accuracy: {data.breakdown.attemptedAccuracy ?? '—'}% · Coverage: {data.breakdown.questionCoverage ?? '—'}%
          </p>
        )}
        <button className="mc-link" onClick={() => setHelp(true)}><CircleHelp size={15}/>How it works</button>
      </div>
      <div className="pf-stats">{stats.map(({ title, value, icon: Icon, tone }) => <div className={tone} key={title}>
        <span className="is-tile"><Icon/></span><strong>{value ?? '—'}</strong><small>{title}</small>
      </div>)}</div>
    </section>
    <div className="pf-grid">
      <section className="is-card pf-trend">
        {mocks.data ? <MockTrend history={mocks.data} onNavigate={onNavigate}/> :
          <><h2>Full mock trend</h2><p role="status">{mocks.error || 'Loading results…'}</p></>}
      </section>
      <Subjects data={data} dashboardData={dashboardData} onNavigate={onNavigate}/>
    </div>
    <div className="pf-next">
      {(() => {
        const hasQuizzes = (data?.chapterQuizzesCompleted ?? 0) > 0;
        const weakConceptList = data?.weakConcepts ?? [];
        const hasConceptOnly = !data?.weak?.length && weakConceptList.length > 0;
        const revisitEmptyMsg = hasConceptOnly
          ? `0 full chapters flagged — ${weakConceptList.length} concept${weakConceptList.length === 1 ? '' : 's'} worth revisiting.`
          : hasQuizzes
            ? 'No significant weaknesses detected from your current practice.'
            : 'Complete your first chapter quiz to discover topics worth reviewing.';
        const strongEmptyMsg = hasQuizzes
          ? (data?.chapterQuizzesCompleted ?? 0) === 1
            ? 'Your first results are available. More practice will help us identify consistent strengths.'
            : 'Your quiz performance is improving. Complete additional varied practice to establish reliable chapter mastery.'
          : 'Complete your first chapter quiz to discover your strengths.';

        const buildingList = data?.buildingConsistency ?? [];
        return [
          {
            title: 'Chapters to revisit',
            icon: Target,
            tone: 'peach',
            list: data?.weak?.length ? data.weak : weakConceptList,
            secondaryList: [] as typeof buildingList,
            isConceptFallback: hasConceptOnly,
            empty: revisitEmptyMsg,
            link: hasConceptOnly ? 'Review concepts' : 'Review weak areas',
            view: 'weak_areas',
          },
          {
            title: 'Strong chapters',
            icon: CheckCheck,
            tone: 'mint',
            list: data?.strong,
            secondaryList: buildingList,
            isConceptFallback: false,
            empty: strongEmptyMsg,
            link: 'Open My Path',
            view: 'path',
          },
        ].map(({ title, icon: Icon, tone, list, secondaryList, isConceptFallback, empty, link, view }) => <section className={'is-card ' + tone} key={title}>
          <h2><Icon size={19}/>{title}</h2>
          {list?.length ? <>
            <p>{isConceptFallback ? 'Concepts worth revisiting (0 chapters flagged)' : 'Latest accuracy & chapter mastery'}</p>
            {list.map((t, i) => {
              const lesson = LESSONS_DATA.find(l => l.title.toLowerCase() === (t.chapterTitle || t.topic).toLowerCase());
              const displayRight = !isConceptFallback && t.masteryScore != null
                ? `${t.accuracy} · Mastery ${t.masteryScore}/100`
                : t.accuracy;
              const label = <><span>{t.topic}</span><strong>{displayRight}</strong></>;
              if (isConceptFallback) {
                return <button className="pp-line pp-topic" key={i} onClick={() => onNavigate('weak_areas')}
                  aria-label={t.topic + ', ' + t.accuracy + ', open weak areas'}>{label}<ChevronRight size={14}/></button>;
              }
              return lesson ? <button className="pp-line pp-topic" key={i} onClick={() => onNavigate('smart_lessons:' + lesson.subject)}
                aria-label={t.topic + ', ' + t.accuracy + ', browse ' + lesson.subject + ' lessons'}>{label}<ChevronRight size={14}/></button> :
                <div className="pp-line pp-topic" key={i}>{label}</div>;
            })}
          </> :
            <p>{insights.loading ? 'Loading chapters…' : !data?.complete ? 'Waiting for chapter results.' : empty}</p>}
          {secondaryList && secondaryList.length > 0 && (
            <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--line, rgba(148,163,184,0.22))' }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                Building consistency
              </p>
              {secondaryList.map((bc, bi) => {
                const revLabel = bc.nextRevisionAt && Number.isFinite(Date.parse(bc.nextRevisionAt))
                  ? reportDate(bc.nextRevisionAt)
                  : bc.nextRevisionDateIst && Number.isFinite(Date.parse(`${bc.nextRevisionDateIst}T00:00:00Z`))
                    ? reportDate(`${bc.nextRevisionDateIst}T00:00:00Z`)
                    : null;
                return (
                  <div key={bc.chapterId || bi} style={{ marginBottom: 8 }}>
                    <button
                      className="pp-line pp-topic"
                      onClick={() => onNavigate(bc.chapterId ? '/smart-lessons/' + bc.chapterId : 'smart_lessons')}
                    >
                      <span>{bc.topic}</span>
                      <strong>{bc.accuracy} latest · {bc.masteryScore}/100 mastery</strong>
                      <ChevronRight size={14}/>
                    </button>
                    <p style={{ fontSize: '0.76rem', opacity: 0.78, marginTop: 2 }}>
                      {bc.masteryLabel || 'Strong first attempt'}. A follow-up assessment will help confirm retention.
                      {revLabel ? ` · Next revision: ${revLabel}` : ''}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
          <button className="mc-link" onClick={() => onNavigate(view)}>{link}<ArrowRight size={15}/></button>
        </section>);
      })()}
      <section className="is-card sky">
        <h2><FileText size={19}/>Previous papers</h2>
        <p>Accuracy on answered PYQs</p>
        <div className="pf-selected"><strong>{papers.data?.accuracy === null ? '—' : (papers.data?.accuracy ?? '—')}</strong>
          <small>
            {papers.data
              ? `${papers.data.questionsAnswered} attempted${papers.data.uniqueQuestionsSeen !== papers.data.questionsAnswered ? ` · ${papers.data.uniqueQuestionsSeen} seen` : ''}`
              : papers.loading ? 'Syncing…' : 'Unavailable'}
          </small>
        </div>
        {papers.data?.recent[0] && <button className="pp-line pp-topic" onClick={() => onNavigate('pyqs:results:' + papers.data!.recent[0].id)}>
          <span>{papers.data.recent[0].mockTitle}<small>Latest set · {reportDate(papers.data.recent[0].date)}</small></span><ChevronRight size={16}/>
        </button>}
        <button className="mc-link" onClick={() => onNavigate('pyqs')}><BookOpen size={15}/>Practise PYQs<ArrowRight size={15}/></button>
      </section>
    </div>
    {help && <MockDialog title="How readiness works" close={() => setHelp(false)}>
      <p>{readinessExplanation}</p>
      <p>These percentages describe your preparation. They don’t predict an admission rank.</p>
      <p>The trend shows up to eight recent synced full mocks. Accuracy excludes skipped questions. Select a point to open its report.</p>
    </MockDialog>}
  </div>;
}
