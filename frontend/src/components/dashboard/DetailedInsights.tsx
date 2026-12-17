import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowRight, ArrowUpRight, BookOpen, ChartNoAxesCombined, ChevronDown, ChevronRight,
  CircleHelp, ClipboardCheck, RefreshCw, Target,
} from 'lucide-react';
import type { DashboardData, RecentMockItem } from '../../hooks/useDashboardData';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import type { SlsDashboardData } from '../../types/sls';
import { getReportRows, nextStep, reportDate, subjects, type ReportRow } from './insightData';
import './insights.css';

const tabs = ['Overview', 'Weak areas', 'Mastery', 'Revision'] as const;
type Tab = (typeof tabs)[number];
type Navigate = (view: string) => void;

type Props = {
  data: DashboardData | null;
  lessons: SlsDashboardData;
  plan: StudentActionPlan | null;
  loading: boolean;
  errors: Record<string, string>;
  summaryError: boolean;
  planError: boolean;
  onRefresh: () => void;
  onNavigate: Navigate;
  showWeakAreas: boolean;
  leaveWeakAreas: () => void;
};

function SubjectIcon({ subject }: { subject: string }) {
  const info = subjects.find(s => s.name === subject);
  const Icon = info?.icon ?? BookOpen;
  return <span aria-hidden="true" className={'is-tile ' + (info?.tone || 'sky')}><Icon /></span>;
}

type Summary = Pick<DashboardData, 'subjectMap' | 'overallReadiness' | 'recentMocks'>;

// The example is opt-in and confined to the two charts. No student state is written.
const example: Summary = {
  subjectMap: { Physics: 80, Chemistry: 64, Mathematics: 52, Biology: 84 },
  overallReadiness: 70,
  recentMocks: [112, 138, 125, 151, 168].map((score, i) => ({ score, date: '2026-06-' + (10 + 4 * i) })),
};

function Readiness({ summary }: { summary: Summary }) {
  return (
    <div className="ir-readiness">
      <h3>Preparation readiness</h3>
      <div className="ir-meter">
        <div className="ir-gauge">
          <svg viewBox="0 0 164 164" aria-hidden="true">
            {subjects.map(({ name, tone }, i) => (
              <g key={name} className={tone} fill="none" strokeWidth="7" transform="rotate(-90 82 82)">
                <circle cx="82" cy="82" r={77 - 11 * i} stroke="var(--line)" opacity=".66" />
                <circle cx="82" cy="82" r={77 - 11 * i} pathLength="100" stroke="var(--fill)" strokeLinecap="round"
                  strokeDasharray={(summary.subjectMap[name] ?? 0) + ' 100'} opacity={summary.subjectMap[name] ? 1 : 0}/>
              </g>
            ))}
          </svg>
          <div><strong>{summary.overallReadiness}%</strong>Overall</div>
        </div>
        <dl>{subjects.map(({ name, tone }) => (
          <div key={name} className={tone}><dt>{name}</dt><dd>{summary.subjectMap[name] ?? 0}%</dd></div>
        ))}</dl>
      </div>
      <details>
        <summary><CircleHelp size={15}/> How is this calculated?</summary>
        <p>Readiness averages the four subject scores. Each uses lesson completion alone until you have a subject mock. Then it combines mock accuracy (40%), lesson completion (30%), estimated past-paper accuracy (20%, based on mocks) and study streak (10%).</p>
      </details>
    </div>
  );
}

function MockTrend({ scores, onNavigate }: { scores: RecentMockItem[]; onNavigate?: Navigate }) {
  const gradient = useId();
  const [selected, setSelected] = useState<number | null>(null);
  const last = scores.length - 1;
  const index = Math.min(selected ?? last, last);
  const points = scores.map(item => item.score);
  const average = Math.round(points.reduce((sum, n) => sum + n, 0) / (scores.length || 1));
  const min = Math.floor((Math.min(...points) - 10) / 10) * 10;
  const max = Math.ceil((Math.max(...points) + 10) / 10) * 10;
  const x = (i: number) => last ? 5 + i / last * 90 : 50;
  const y = (score: number) => (max - score) / (max - min) * 100;
  const path = points.map((value, i) => (i ? 'L' : 'M') + x(i) + ' ' + y(value)).join(' ');
  const delta = index > 0 ? points[index] - points[index - 1] : null;
  return (
    <div className="ir-trend">
      <div className="ir-heading">
        <h3>Mock scores</h3>
        {onNavigate && <button className="is-link" onClick={() => onNavigate('mock_tests:history')}>History <ArrowRight size={15}/></button>}
      </div>
      {!scores.length ? (
        <div className="ir-empty-chart">
          <span className="is-tile violet"><ClipboardCheck/></span>
          <p>Take a mock test to see your first score here.</p>
          <button className="is-link" onClick={() => onNavigate?.('mock_tests')}>Explore mock tests <ArrowRight size={16}/></button>
        </div>
      ) : (
        <>
          <div className="ir-score" aria-live="polite">
            <strong>{points[index]}</strong>
            <span>{index === last ? 'Latest' : 'Score'} · {reportDate(scores[index].date) || 'Test ' + (index + 1)}</span>
            {delta !== null && <b className={delta > 0 ? 'ir-up' : ''}>{delta > 0 ? '+' : ''}{delta} vs prior</b>}
          </div>
          <div className="ir-plot" role="group" aria-label="Select a mock to inspect its score">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id={gradient} x2="0" y2="1">
                  <stop stopColor="var(--blue)" stopOpacity=".24"/><stop offset="1" stopColor="var(--blue)" stopOpacity=".01"/>
                </linearGradient>
              </defs>
              {[0, 33, 66, 100].map(line => <path key={line} d={'M0 ' + line + 'h100'} stroke="var(--line)" vectorEffect="non-scaling-stroke" strokeDasharray="4 4"/>)}
              {last > 0 && <>
                <path d={path + ' L95 100 H5 Z'} fill={'url(#' + gradient + ')'}/>
                <path d={path} stroke="var(--blue)" fill="none" vectorEffect="non-scaling-stroke" strokeWidth="2.6" strokeLinejoin="round"/>
              </>}
              <path d={'M' + x(index) + ' ' + y(points[index]) + 'V100'} stroke="var(--blue)" vectorEffect="non-scaling-stroke" strokeDasharray="3 3"/>
            </svg>
            {scores.map(({ date, score }, i) => (
              <button key={i} style={{left: x(i) + '%'}} aria-pressed={index === i}
                aria-label={'Mock ' + (i + 1) + ', ' + reportDate(date) + ', score ' + score}
                onFocus={() => setSelected(i)} onClick={() => setSelected(i)}>
                <i style={{top: y(score) + '%'}}><b>{score}</b></i><span>{reportDate(date) || 'Test ' + (i + 1)}</span>
              </button>
            ))}
          </div>
          <p className="ir-caption">{last ? <>Last {scores.length} mocks · Average <strong>{average}</strong> · Best <strong>{Math.max(...points)}</strong></> : 'One result so far. Take another mock to compare.'}</p>
        </>
      )}
    </div>
  );
}

function Overview({ data, onNavigate, sample }: { data: Summary; onNavigate: Navigate; sample: boolean }) {
  return (
    <div className="ir-overview">
      <Readiness summary={data} />
      <MockTrend scores={data.recentMocks?.filter(row => Number.isFinite(row.score)).slice(-5) ?? []}
        onNavigate={sample ? undefined : onNavigate} />
    </div>
  );
}

function StartHere({ onNavigate, offline, tab, onExample }: {
  onNavigate: Navigate; offline: boolean; tab: Tab; onExample?: () => void;
}) {
  const prompts = {
    Overview: 'Finish a chapter quiz to spot mistakes, or take a mock to start tracking your scores.',
    'Weak areas': 'Complete a chapter quiz to see which topics need another look.',
    Mastery: 'Complete a chapter quiz to start measuring how well you know the material.',
    Revision: 'Finish a chapter quiz to get a review date for that chapter.',
  };
  return (
    <div className="ir-start">
      <div>
        <h3>{offline ? 'Explore your study options' : 'Choose your first chapter'}</h3>
        <p>{prompts[tab]}</p>
        {onExample ? <button className="is-link" onClick={onExample}>See a sample report <ArrowRight size={16} /></button> :
          <button className="is-link" onClick={() => onNavigate('smart_lessons')}>Browse lessons <ArrowRight size={16}/></button>}
      </div>
      <div className="ir-start-links">{subjects.map(({ name, chapter }) => (
        <button key={name} onClick={() => onNavigate('/smart-lessons/' + chapter)}>
          <SubjectIcon subject={name} />{name}<ChevronRight size={15}/>
        </button>
      ))}</div>
    </div>
  );
}

function ReportList({ rows, metric, onNavigate }: { rows: ReportRow[]; metric: string; onNavigate: Navigate }) {
  const [limit, setLimit] = useState(5);
  return (
    <div className="ir-list">
      <div className="ir-labels"><span>Study material</span><span>{metric}</span></div>
      {rows.slice(0, limit).map(row => (
        <button key={row.id} className="ir-item" onClick={() => onNavigate(row.route)}>
          <SubjectIcon subject={row.subject} />
          <span><strong>{row.title}</strong><small>{row.title !== row.subject && row.subject ? row.subject + ' · ' : ''}{row.note}</small></span>
          <b className={row.due ? 'ir-now' : undefined}>
            {row.metric}
            {row.progress != null && Number.isFinite(row.progress) && (
              <span aria-hidden="true" className={'ir-bar ' + (subjects.find(s => s.name === row.subject)?.tone ?? '')}>
                <i style={{ width: Math.min(100, Math.max(0, row.progress)) + '%' }} />
              </span>
            )}
          </b>
          <ChevronRight size={17} />
        </button>
      ))}
      {limit < rows.length && <button className="is-link" onClick={() => setLimit(limit + 5)}>
        Show {Math.min(rows.length - limit, 5)} more <ChevronDown size={16} />
      </button>}
    </div>
  );
}

export function DetailedInsights({
  data, lessons, plan, loading, summaryError, planError, errors, onRefresh, onNavigate, showWeakAreas, leaveWeakAreas,
}: Props) {
  const [expanded, setExpanded] = useState(true);
  const [selectedTab, setTab] = useState<Tab>('Overview');
  const tab = showWeakAreas ? 'Weak areas' : selectedTab;
  const [sample, setSample] = useState(false);
  const [source, setSource] = useState('');
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const rows = getReportRows(data, lessons);
  const step = nextStep(lessons, plan);
  const activity = !!(data?.completed_lessons_count || data?.total_attempts || data?.recentMocks?.length);
  const hasQuizzes = !!(lessons.analytics?.hasData || rows.mastery.length || rows.revision.length ||
    rows.topics.length || rows.weakChapters.length);
  const partial = summaryError || planError || Object.keys(errors).length > 0;
  const sources = [
    { id: 'Chapters', entries: rows.weakChapters },
    { id: 'Topics', entries: rows.topics },
    { id: 'Mock subjects', entries: rows.mocks },
  ].filter(group => group.entries.length);
  const group = sources.find(item => item.id === source) ?? sources[0];
  const activeRows = tab === 'Weak areas' ? group?.entries : tab === 'Mastery' ? rows.mastery : rows.revision;
  const metric = tab === 'Weak areas' ? 'Accuracy' : tab === 'Mastery' ? 'Mastery' : 'Review date';
  const missingReport = tab === 'Weak areas' ? !!errors.weaknesses : tab === 'Mastery' ? !!errors.mastery : !!errors.revision;
  const showSample = sample && tab === 'Overview' && !activity;

  // The charts replace a shorter loading state. Scroll once the report has its final height.
  const jumpToReport = useRef(window.location.hash === '#detailed-insights');
  useEffect(() => {
    if (loading || (!jumpToReport.current && !showSample)) return;
    jumpToReport.current = false;
    document.getElementById('detailed-insights')?.scrollIntoView({ block: 'start' });
  }, [loading, showSample]);

  // The sidebar can request this panel directly, even when the report was collapsed.
  useEffect(() => {
    if (showWeakAreas) {
      setTab('Overview');
      setExpanded(true);
      setSample(false);
    }
  }, [showWeakAreas]);

  function choose(next: Tab) {
    if (showWeakAreas && next !== 'Weak areas') leaveWeakAreas();
    setTab(next);
    setSample(false);
  }

  function handleKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    let next = i;
    if (e.key === 'ArrowLeft') next = (i + tabs.length - 1) % tabs.length;
    else if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else return;
    e.preventDefault();
    choose(tabs[next]);
    buttons.current[next]?.focus();
  }

  function renderReport() {
    if (loading && !activity && !hasQuizzes) return <p role="status" className="ir-status">Loading your reports…</p>;
    if (showSample) return (
      <>
        <div className="ir-sample">
          <span>Sample report · Example scores</span>
          <button className="is-link" onClick={() => setSample(false)}>Close sample</button>
        </div>
        <Overview data={example} onNavigate={onNavigate} sample />
      </>
    );
    if (tab === 'Overview' && data && activity) return <Overview data={data} onNavigate={onNavigate} sample={false}/>;
    if (tab !== 'Overview' && activeRows?.length) return (
      <>
        <div className="ir-heading ir-subhead">
          {tab === 'Weak areas' && <>
            <h3>{group.id === 'Mock subjects' ? 'Subjects below 75% accuracy' : 'Where to focus next'}</h3>
            {sources.length > 1 && <select aria-label="Weak area type" value={group.id} onChange={e => setSource(e.target.value)}>
              {sources.map(item => <option key={item.id}>{item.id}</option>)}
            </select>}
          </>}
          {tab === 'Mastery' && <h3>Chapter mastery</h3>}
          {tab === 'Revision' && <h3>{rows.due ? rows.due + ' due for review' : 'Upcoming reviews'}</h3>}
        </div>
        <ReportList key={tab + group?.id} rows={activeRows} onNavigate={onNavigate} metric={metric}/>
      </>
    );
    if (tab !== 'Overview' && hasQuizzes && !missingReport) {
      return (
        <div className="ir-clear">
          <h3>{tab === 'Weak areas' ? 'No weak areas flagged' : tab === 'Revision' ? 'Your review queue is clear' : 'No chapters assessed yet'}</h3>
          <p>Take another quiz to update your report.</p>
          <button className="is-link" onClick={() => onNavigate('smart_lessons')}>Choose a chapter <ArrowRight size={15}/></button>
        </div>
      );
    }
    return (
      <StartHere onNavigate={onNavigate} tab={tab} offline={tab === 'Overview' ? summaryError : missingReport}
        onExample={activity ? undefined : () => { choose('Overview'); setSample(true); buttons.current[0]?.focus(); }}/>
    );
  }

  return (
    <section className="is-card ir" id="detailed-insights" aria-labelledby="ir-title">
      <div className="ir-heading ir-top">
        <h2 id="ir-title">
          <button aria-expanded={expanded} aria-controls="study-insights" onClick={() => {
            if (showWeakAreas) { leaveWeakAreas(); setTab('Overview'); }
            setExpanded(!expanded);
          }}>
            <ChartNoAxesCombined size={22}/> Detailed insights <ChevronDown size={18}/>
          </button>
        </h2>
        <button className="is-link" onClick={() => onNavigate('analytics')}>Performance <ArrowUpRight size={16}/></button>
      </div>
      <div id="study-insights" hidden={!expanded}>
        <div className="ir-tabs" role="tablist" aria-label="Learning reports">
          {tabs.map((label, i) => (
            <button key={label} role="tab" id={i === 1 ? 'weak-area-report' : 'ir-tab-' + i}
              aria-label={label === 'Revision' && rows.due > 0 ? 'Revision, ' + rows.due + ' due' : label}
              aria-selected={tab === label}
              ref={el => { buttons.current[i] = el; }} tabIndex={tab === label ? 0 : -1} aria-controls="ir-report"
              onKeyDown={event => handleKey(event, i)} onClick={() => choose(label)}>
              {label}{label === 'Revision' && rows.due > 0 && <span aria-hidden="true">{rows.due}</span>}
            </button>
          ))}
        </div>
        <div id="ir-report" role="tabpanel" aria-labelledby={tab === 'Weak areas' ? 'weak-area-report' : 'ir-tab-' + tabs.indexOf(tab)}
          tabIndex={0} aria-busy={loading}>
          {!showSample && partial && (
            <div className="ir-status" role="status">
              {loading ? 'Refreshing reports…' : 'Some results couldn’t be synced.'}
              <button className="is-link" disabled={loading} onClick={onRefresh}><RefreshCw size={14}/> Retry</button>
            </div>
          )}
          {renderReport()}
          {!showSample && tab === 'Overview' && (activity || hasQuizzes) && (
            <div className="ir-step">
              <Target size={21}/><span><strong>Next step</strong>{step.text}</span>
              <button className="is-link" onClick={() => onNavigate(step.route)}>{step.label}<ArrowRight size={16}/></button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
