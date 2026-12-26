import { LESSONS_DATA } from '../../data/lessons';
import { resolveChapterEntry } from '../../data/chapterRegistry';
import { useCallback, useEffect, useMemo, useState, type ComponentProps } from 'react';
import {
  ArrowRight, ArrowUpRight, BookOpen, ChartNoAxesCombined, ClipboardCheck, Clock3, FileText,
  History, ListChecks, RefreshCw, Route, Target, Zap,
} from 'lucide-react';
import type { MockTestIndex } from '../../data/mockTests';
import type { Entitlement } from '../../hooks/useEntitlement';
import { useStudentResource } from '../../hooks/useStudentResource';
import { Analytics } from '../../lib/analytics';
import { MockTestPlayer } from './MockTestPlayer';
import { MockTestResults } from './MockTestResults';
import { MockHistory } from './MockHistory';
import { Latest, MockAnalytics } from './MockAnalytics';
import { MockDialog, QuickMockModal, SubjectChoices, type Quick } from './QuickMockModal';
import { QuickMockPlayer } from './QuickMockPlayer';
import { QuickMockResults } from './QuickMockResults';
import {
  deviceHistory, featured, formatTime, fullHistory, locked, orderHistory, paperList, papers,
  parseReview, titleOf, type Entry, type Paper, type Review,
} from './mockLibrary';
import './mockCenter.css';

type Navigate = (view: string) => void;
type Props = { onNavigate: Navigate; route: string; entitlement: Entitlement; onActivityComplete?: () => void };
type Report = ComponentProps<typeof MockTestResults>;
type QuickResult = ComponentProps<typeof QuickMockResults>['resultsPayload'];
type Result = Pick<Report, 'mockTest' | 'submissionResult' | 'selectedAnswers' | 'questionTimes'>;
const tabs = [
  { id: 'mocks', label: 'Full mocks', icon: ClipboardCheck },
  { id: 'quick', label: 'Quick mocks', icon: Zap },
  { id: 'history', label: 'History', icon: History },
  { id: 'analytics', label: 'Analysis', icon: ChartNoAxesCombined },
] as const;
type Tab = typeof tabs[number]['id'];
const top = () => window.scrollTo({ top: 0, behavior: 'instant' });
const goToTabs = () => document.getElementById('mc-tabs')?.scrollIntoView({ block: 'start' });
function report(mockTest: MockTestIndex, { row, selectedAnswers, questionTimes }: Review): Result {
  const attempted = row.correct + row.wrong;
  const totalTimeSeconds = row.totalTimeSeconds || 0;
  return {
    mockTest, selectedAnswers, questionTimes,
    submissionResult: {
      success: true, mockResultId: row.id, totalQuestions: mockTest.questions, score: row.marks,
      correct: row.correct, wrong: row.wrong, skipped: row.skipped,
      accuracy: attempted ? Math.round(row.correct / attempted * 100) : 0, totalTimeSeconds,
      averageTimeSeconds: attempted ? Math.round(totalTimeSeconds / attempted) : 0,
    },
  };
}

function Summary({ rows, history, known, syncing }: { rows: Paper[]; history: Entry[]; known: boolean; syncing: boolean }) {
  const count = rows.filter(row => row.attempts.length).length;
  const percent = Math.round(count / rows.length * 100);
  const marks = history.map(row => row.marks);
  return (
    <section className="is-card mc-progress" aria-label="Full mock summary">
      <div className="mc-pair">
        <div className="mc-ring">
          <svg viewBox="0 0 84 84" aria-hidden="true">
            <circle cx="42" cy="42" r="38" stroke="var(--line)"/>
            {percent > 0 && <circle cx="42" cy="42" r="38" pathLength="100" stroke="var(--blue)"
              strokeLinecap="round" strokeDasharray={percent + ' 100'} transform="rotate(-90 42 42)"/>}
          </svg>
          <strong>{known ? percent + '%' : '—'}</strong>
        </div>
        <div><h2>Mock progress</h2><p>{known ? count + ' / ' + rows.length + ' completed' : syncing ? 'Syncing test history…' : 'History unavailable'}</p></div>
      </div>
      <dl>
        <div><dt>Best marks</dt><dd>{marks.length ? Math.max(...marks) : '—'}<small> / 240</small></dd></div>
        <div><dt>Average</dt><dd>{marks.length ? Math.round(marks.reduce((sum, n) => sum + n, 0) / marks.length) : '—'}<small> / 240</small></dd></div>
      </dl>
    </section>
  );
}

function Confirm({ paper, close, begin }: { paper: Paper; close: () => void; begin: () => void }) {
  const { mock, draft } = paper;
  return (
    <MockDialog title={titleOf(mock.id)} close={close}>
      <div className="mc-specs">
        <div><ListChecks/>{mock.questions} questions</div><div><Clock3/>{mock.duration} min</div><div><Target/>{mock.questions * 4} marks</div>
      </div>
      {draft?.timeLeft === 0 ? <p>Time is up. Continue to submit the answers saved on this device.</p> : draft ? <p>You’ve answered {Object.keys(draft.selectedAnswers).length} questions. Resume at question {draft.currentIndex + 1} with {formatTime(draft.timeLeft)} left on this device.</p> :
        <p>Each subject has 15 questions. You can switch subjects or mark a question for review at any time.</p>}
      <div className="mc-rules"><span>+4 correct</span><span>−1 wrong</span><span>0 skipped</span></div>
      {draft?.timeLeft !== 0 && <p>The timer starts when you {draft ? 'resume' : 'begin'}. Your answers are submitted when time runs out.</p>}
      <div className="is-actions">
        <button className="is-primary" onClick={begin}>{draft ? 'Resume mock' : 'Start mock'}<ArrowRight size={16}/></button>
        <button onClick={close}>Cancel</button>
      </div>
    </MockDialog>
  );
}

export function MockTestCenter({ route, onNavigate, entitlement, onActivityComplete }: Props) {
  const [, view, mockId, resultId] = route.split(':');
  const { isPro, loading: busy } = entitlement;
  const [tab, setTab] = useState<Tab>(tabs.find(t => t.id === view)?.id ?? 'mocks');
  const resolveQuickTargetFromId = useCallback((rawId?: string) => {
    if (!rawId) return undefined;
    const resolved = resolveChapterEntry(rawId, isPro);
    const lookupId = resolved.quickMock.targetChapterId || resolved.chapterId;
    return LESSONS_DATA.find(l => l.id === lookupId) ?? LESSONS_DATA.find(l => l.id === resolved.chapterId) ?? (resolved.chapterTitle ? { id: rawId, title: resolved.chapterTitle, subject: resolved.subject || 'Physics' } : undefined);
  }, [isPro]);
  const [quickTarget, setQuickTarget] = useState(() => view === 'quick' ? resolveQuickTargetFromId(mockId) : undefined);
  const [initialQuickChapter, setInitialQuickChapter] = useState<string | undefined>(() => view === 'quick' ? mockId : undefined);
  const [subject, setSubject] = useState<string>(quickTarget?.subject ?? 'Physics');

  useEffect(() => {
    if (view === 'quick' && mockId) {
      const resolved = resolveChapterEntry(mockId, isPro);
      setTab('quick');
      setQuickTarget(resolveQuickTargetFromId(mockId));
      setInitialQuickChapter(mockId);
      if (resolved.subject) setSubject(resolved.subject);
    }
  }, [view, mockId, isPro, resolveQuickTargetFromId]);
  const [selected, setSelected] = useState<string | null>(!resultId && view === 'mocks' && mockId === 'IAT_FULL_01' ? mockId : null);
  const [active, setActive] = useState<MockTestIndex | null>(null);
  const [quick, setQuick] = useState<Quick | null>(null);
  const [quickReport, setQuickReport] = useState<QuickResult | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [reviewMode, setReviewMode] = useState(false);
  const [pending, setPending] = useState(() => resultId && /^[\w-]+$/.test(resultId) && papers.some(p => p.id === mockId)
    ? { mockId, id: resultId } : null);
  const [deepLink, setDeepLink] = useState(!!pending);
  const parse = useCallback((data: unknown) => parseReview(data, pending!.mockId, pending!.id), [pending]);
  const attempt = useStudentResource(pending ? '/api/mock/attempts/' + pending.id : null, parse);
  const cloud = useStudentResource(deepLink ? null : '/api/mock/history', fullHistory);
  const history = useMemo(() => orderHistory(cloud.data ?? [], deviceHistory()), [cloud.data, result]);
  const rows = useMemo(() => paperList(history, isPro), [history, isPro, active]);
  const next = featured(rows);
  const confirm = rows.find(row => row.mock.id === selected);
  const known = cloud.data !== null || history.length > 0;
  const syncing = busy || (cloud.loading && !cloud.data);

  useEffect(() => {
    if (!attempt.data || !pending) return;
    const mock = papers.find(p => p.id === pending.mockId);
    if (mock) setResult(report(mock, attempt.data));
    setPending(null);
  }, [attempt.data, pending]);

  function choose(row: Paper) {
    if (busy) return;
    if (row.locked) return onNavigate('subscription:mock_tests');
    setSelected(row.mock.id);
  }
  function begin() {
    if (!confirm || confirm.locked || busy) return;
    Analytics.trackMockStarted(confirm.mock.id, confirm.mock.title, 'full_mock');
    setSelected(null);
    setActive(confirm.mock);
    top();
  }
  function open(row: Entry) {
    const mock = papers.find(p => p.id === row.mockId);
    if (!mock) return;
    if (row.device) setResult(report(mock, { row, ...row.device }));
    else setPending({ id: row.id, mockId: row.mockId });
    top();
  }
  function closeReport() {
    setResult(null);
    setPending(null);
    setDeepLink(false);
    setReviewMode(false);
    top();
  }
  function switchTo(nextTab: Tab, name?: string) {
    if (name) setSubject(name);
    setTab(nextTab);
    requestAnimationFrame(goToTabs);
  }

  if (active) return <MockTestPlayer mockTest={active} onClose={() => { setActive(null); top(); }}
    onFinish={(submissionResult, selectedAnswers = {}, questionTimes = {}) => {
      Analytics.trackMockSubmitted(active.id, submissionResult.score ?? 0, submissionResult.accuracy ?? 0);
      setResult({ mockTest: active, submissionResult, selectedAnswers, questionTimes });
      setActive(null);
      void cloud.refresh();
      onActivityComplete?.();
      top();
    }}/>;
  if (pending) return <div className="is-home mc-page">
    <div className="is-card mc-empty" role="status">
      {attempt.error ? <><h2>Couldn’t open this attempt</h2><p>{attempt.error}</p>
        <button className="mc-link" onClick={attempt.refresh}><RefreshCw size={15}/>Retry</button></> : 'Opening your report…'}
      <button className="mc-link" onClick={closeReport}>Back to mocks</button>
    </div>
  </div>;
  if (result && reviewMode) return <MockTestPlayer mockTest={result.mockTest} isReviewMode
    reviewAnswers={result.selectedAnswers} onClose={() => setReviewMode(false)}/>;
  if (result) return <MockTestResults {...result} canRevise={isPro && !busy} onNavigate={onNavigate} onReview={() => setReviewMode(true)} onClose={closeReport}
    onRetake={() => {
      const id = result.mockTest.id;
      closeReport();
      if (locked(id, isPro)) return onNavigate('subscription:mock_tests');
      setSelected(id);
    }}
    onNext={() => {
      closeReport();
      switchTo('mocks');
    }}/>;
  if (quickReport) return <QuickMockResults resultsPayload={quickReport}
    onRetry={() => { setQuickReport(null); top(); }}
    onChooseAnother={() => { setQuick(null); setQuickReport(null); switchTo('quick'); }}
    onExit={() => { setQuick(null); setQuickReport(null); setTab('mocks'); top(); }}/>;
  if (quick) return <QuickMockPlayer quickMockId={quick.id} chapterTitle={quick.title}
    onClose={() => { setQuick(null); switchTo('quick'); }}
    onSubmitSuccess={data => { setQuickReport(data); top(); }}/>;

  const side = { history, open, known, navigate: onNavigate };
  const label = next.draft ? 'Resume mock' : next.attempts.length ? 'Retake mock' : 'Start mock';
  return (
    <div className="is-home mc-page">
      <h1 className="mc-mobile">Mock Tests</h1>
      {cloud.error && <div role="alert" className="is-card mc-warning">
        <span>{cloud.stale ? 'Showing earlier results. ' : 'Couldn’t load test history. '}{cloud.error}</span>
        <button className="mc-link" onClick={cloud.refresh} disabled={cloud.loading}><RefreshCw size={16}/>Retry</button>
      </div>}
        <div className="mc-grid">
          <section className="is-overview mc-hero">
            <img className="is-art" src="/assets/dashboard/mocks.svg" width="360" height="250" alt=""/>
            <div className="mc-intro">
              <div className="is-kicker">{next.draft ? 'Continue on this device' : next.attempts.length ? 'Practise again' : known ? 'Up next' : 'Full-length practice'}
                <span>IAT 2027</span>
              </div>
              <h2>{titleOf(next.mock.id)}</h2>
              <div className="mc-meta"><span><Clock3 size={15}/>{next.draft ? formatTime(next.draft.timeLeft) + ' left' : next.mock.duration + ' min'}</span>
                <span>{next.draft ? Object.keys(next.draft.selectedAnswers).length + '/' + next.mock.questions + ' answered' : next.mock.questions + ' questions'}</span>
                <span>240 marks</span>
              </div>
              <div className="is-actions">
                <button className="is-primary" disabled={busy} onClick={() => choose(next)}>{busy ? 'Checking plan…' : label}<ArrowRight size={16}/></button>
                <button onClick={() => switchTo('quick')}><Zap size={15}/>Quick mock</button>
              </div>
            </div>
          </section>
          <Summary rows={rows} history={history} known={known} syncing={syncing}/>
        </div>
        <nav className="mc-tabs" id="mc-tabs" aria-label="Mock test sections">
          {tabs.map(({ id, label, icon: Icon }) => <button key={id} aria-current={tab === id ? 'page' : undefined}
            onClick={() => setTab(id)}><Icon size={17}/>{label}</button>)}
        </nav>
        <div className="mc-grid">
          <div className="mc-stack">
            {tab === 'quick' ? <QuickMockModal key={subject} subject={subject}
              initialChapter={initialQuickChapter}
              onHandled={() => { setQuickTarget(undefined); setInitialQuickChapter(undefined); }}
              select={s => { setQuickTarget(undefined); setInitialQuickChapter(undefined); setSubject(s); }} pro={isPro}
              openLesson={chId => onNavigate('smart_lessons:' + chId)}
              upgrade={() => onNavigate('subscription:mock_tests')} start={q => { setQuick(q); top(); }}/> :
              tab === 'analytics' ? <MockAnalytics {...side}/> :
              <MockHistory key={tab} rows={rows} history={history} past={tab === 'history'} start={choose}
                review={open} busy={busy} known={known} syncing={syncing} library={() => switchTo('mocks')}/>}
          </div>
          <div className="mc-stack">
            {tab !== 'quick' && <section className="is-card mc-short">
              <h2><Zap size={18}/>Quick practice</h2>
              <p>16 questions · 30 min · Practice only</p>
              <SubjectChoices select={name => switchTo('quick', name)}/>
              <a href="/mock_test/quick_mock_homepage?filter=misc#library-workspace" className="mc-link">More practice tests<ArrowUpRight size={16}/></a>
            </section>}
            <Latest {...side} syncing={syncing}/>
            <section className="is-card mc-links">
              <button onClick={() => onNavigate('pyqs')}><FileText/>Previous papers<ArrowUpRight/></button>
              <button onClick={() => onNavigate('smart_lessons')}><BookOpen/>Smart Lessons<ArrowUpRight/></button>
              <button onClick={() => onNavigate('path')}><Route/>My Path to IISER<ArrowUpRight/></button>
            </section>
          </div>
        </div>
      {confirm && !busy && !confirm.locked && <Confirm paper={confirm} close={() => setSelected(null)} begin={begin}/>}
      <footer className="is-home-foot">
        <span>IISER SmartPrep</span>
        <nav aria-label="Student support">
          {Object.entries({ support: 'Help', feedback: 'Feedback', contact: 'Contact', terms: 'Terms', privacy: 'Privacy' })
            .map(([route, label]) => <button key={route} onClick={() => onNavigate(route)}>{label}</button>)}
        </nav>
      </footer>
    </div>
  );
}
