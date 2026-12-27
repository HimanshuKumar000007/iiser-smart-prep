import { freeLessonIds } from '../../data/lessons';
import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, ChartNoAxesCombined, ChevronLeft, ChevronRight,
  Clock3, FileText, History, Layers, LockKeyhole, Search, Shuffle } from 'lucide-react';
import type { Entitlement } from '../../hooks/useEntitlement';
import type { CanonicalStudentAction } from '../../hooks/useStudentActionPlan';
import { SESSION, useStudentResource } from '../../hooks/useStudentResource';
import { reportDate, subjects } from './insightData';
import { MockDialog, SubjectChoices } from './QuickMockModal';
import { byChapter, bySubject, byYear, chapters, mixed, parseSession, parseSummary, pendingPapers, postSession,
  totalQuestions, years, type Selection, type Session } from './pyqData';
import { PYQPlayer } from './PYQPlayer';
import { PYQResults } from './PYQResults';
import './mockCenter.css';
import './studyReports.css';

const tabs = [
  { id: 'years', label: 'By year', icon: CalendarDays }, { id: 'subjects', label: 'Subjects', icon: Layers },
  { id: 'chapters', label: 'Chapters', icon: BookOpen }, { id: 'history', label: 'History', icon: History },
];
const freePaper = byYear.find(item => !item.pro)!;
const questions = (n: number) => n + (n === 1 ? ' question' : ' questions');

function Setup({ item, close, begin }: { item: Selection; close: () => void; begin: (s: Session) => void }) {
  const [timed, setTimed] = useState(item !== mixed);
  const [size, setSize] = useState(item === mixed ? '10' : item.year || item.chapterId ? 'all' : '15');
  const [range, setRange] = useState(item === mixed || (item.subject && !item.chapterId) ? 'modern' : 'all');
  const [difficulty, setDifficulty] = useState('all');
  const [filter, setFilter] = useState('all');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const cancelled = useRef(false);
  async function start() {
    setError('');
    setBusy(true);
    try {
      const result = await postSession('start', {
        exam: 'IAT', yearRange: item.year ? [item.year] : range, count: size, difficulty, filter,
        practiceMode: timed ? 'Timed' : 'Practice', subject: item.subject, chapterId: item.chapterId,
      }, localStorage.getItem('IAT_TOKEN'));
      const session = parseSession(result, item, timed);
      if (!session.questions.length) setError('No matching questions. Try all difficulties or include questions you’ve seen.');
      else if (!cancelled.current) begin(session);
    } catch (e) {
      setError(e instanceof Error && e.message === SESSION ? SESSION : 'Couldn’t load the questions. Check your connection and try again.');
    } finally { setBusy(false); }
  }
  return <MockDialog title={item.title} close={() => { cancelled.current = true; close(); }}>
    <fieldset className="pp-setup" disabled={busy} onChange={() => setError('')}>
      <div className="pp-switch">
        <button aria-pressed={timed} onClick={() => setTimed(true)}><Clock3 size={16}/>Timed</button>
        <button aria-pressed={!timed} onClick={() => setTimed(false)}>Untimed</button>
      </div>
      <label>Questions<select value={size} onChange={e => setSize(e.target.value)}>
        {[10, 15, 30].filter(n => n < item.size).map(n => <option key={n}>{n}</option>)}
        <option value="all">All matching</option>
      </select></label>
      {!item.year && <label>Paper years<select value={range} onChange={e => setRange(e.target.value)}>
        <option value="all">All years</option><option value="modern">2021 onwards</option><option value="classic">Before 2021</option>
      </select></label>}
      <label>Difficulty<select value={difficulty} onChange={e => setDifficulty(e.target.value)}>
        <option value="all">All levels</option><option value="foundation">Easy &amp; medium</option><option value="hard">Hard</option>
      </select></label>
      <label>Include<select value={filter} onChange={e => setFilter(e.target.value)}>
        <option value="all">All questions</option><option value="unattempted">Unseen</option><option value="incorrect">Wrong or skipped</option>
      </select></label>
    </fieldset>
    <p>{timed ? 'Practice timer of 90 seconds per question.' : 'Work at your own pace.'} Filters may give you fewer questions.</p>
    {error && <p role="alert">{error}</p>}
    <div className="is-actions"><button className="is-primary" onClick={start} disabled={busy}>{busy ? 'Loading…' : 'Start practice'}<ArrowRight size={16}/></button></div>
  </MockDialog>;
}

type Props = {
  route: string; entitlement: Entitlement; onNavigate: (view: string) => void;
  nextAction?: CanonicalStudentAction;
};
export function PYQHub({ route, entitlement, onNavigate, nextAction }: Props) {
  const [, view, id, resultId] = route.split(':');
  const [tab, setTab] = useState(tabs.find(t => t.id === view)?.id ?? 'years');
  const [item, setItem] = useState<Selection>();
  const [session, setSession] = useState<Session>();
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('');
  const [page, setPage] = useState(0);
  const report = view === 'results' && (resultId || id);
  const { data, loading, error, refresh } = useStudentResource(report ? null : '/api/student/pyq-summary', parseSummary);
  const review = (key: string) => onNavigate('pyqs:results:' + key);
  const lessonId = nextAction?.route?.match(/^\/smart-lessons\/([\w-]+)/)?.[1];
  if (report) return <PYQResults id={report} onNavigate={onNavigate}
    isPro={entitlement.isPro}
    nextAction={lessonId && !freeLessonIds.has(lessonId) && (entitlement.loading || !entitlement.isPro) ? undefined : nextAction}/>;
  if (session) return <PYQPlayer session={session} exit={() => setSession(undefined)} review={review}/>;

  const locked = (s: Selection) => s.pro && !entitlement.isPro;
  const first = entitlement.isPro ? byYear[0] : freePaper;
  const choose = (s: Selection) => {
    if (s.pro && entitlement.loading) return;
    if (locked(s)) onNavigate('subscription:pyqs');
    else setItem(s);
  };
  const list = tab === 'chapters' ? chapters.filter(c => (!subject || c.subject === subject) &&
    c.title.toLowerCase().includes(query.trim().toLowerCase())).map(byChapter) :
    tab === 'subjects' ? subjects.map(s => bySubject(s.name)) : byYear;
  const history = tab === 'history';
  const size = 8;
  const best = subjects.find(s => s.name === data?.strongestSubject);
  return <div className="is-home mc-page pp-page">
    <h1 className="mc-mobile">Previous papers</h1>
    {error && <div className="is-card mc-warning" role="status"><span>{data && 'Showing earlier progress. '}{error}</span>
      <button className="mc-link" disabled={loading} onClick={refresh}>Retry</button></div>}
    <div className="mc-grid">
      <section className="is-overview mc-hero">
        <img className="is-art" src="/assets/dashboard/papers.svg" width="360" height="250" alt=""/>
        <div className="mc-intro">
          <div className="is-kicker">Previous year questions<span>{first.pro ? 'Pro' : 'Free'}</span></div>
          <h2>{first.title} paper</h2>
          <div className="mc-meta"><span>{questions(first.size)}</span><span>4 subjects</span></div>
          <div className="is-actions">
            <button className="is-primary" onClick={() => choose(first)}>Start paper<ArrowRight size={16}/></button>
            <button onClick={() => choose(mixed)}>{locked(mixed) ? <LockKeyhole size={15}/> : <Shuffle size={15}/>}Mixed set</button>
          </div>
        </div>
      </section>
      <section className="is-card mc-progress">
        <div className="mc-pair">
          <div className="mc-ring"><svg viewBox="0 0 80 80" aria-hidden="true">
            <circle cx="40" cy="40" r="35" stroke="var(--line)"/>
            {data?.accuracy && data.accuracy !== '0%' && <circle cx="40" cy="40" r="35" stroke="var(--blue)" pathLength="100"
              strokeDasharray={parseInt(data.accuracy) + ' 100'} transform="rotate(-90 40 40)" strokeLinecap="round"/>}
          </svg><strong>{data?.accuracy ?? '—'}</strong></div>
          <div><h2>PYQ accuracy</h2><p>{loading ? 'Syncing…' : 'Answered only'}</p></div>
        </div>
        <dl><div><dt>Questions attempted</dt><dd>{data?.questionsAnswered ?? '—'}{data && data.uniqueQuestionsSeen !== data.questionsAnswered ? <small> · {data.uniqueQuestionsSeen} seen</small> : null}</dd></div>
          <div><dt>Years tried</dt><dd>{data?.yearsAttempted ?? '—'}<small> / {years.length}</small></dd></div></dl>
      </section>
    </div>
    <nav className="mc-tabs" aria-label="Paper sections">
      {tabs.map(({ id, label, icon: Icon }) => <button key={id} aria-current={tab === id ? 'page' : undefined}
        onClick={() => { setTab(id); setPage(0); }}><Icon size={17}/>{label}</button>)}
    </nav>
    <div className="mc-grid">
      <section className="is-card pp-list">
        <div className="mc-list-head">
          <h2>{history ? 'Recent practice' : tab === 'years' ? 'IAT papers' : tab === 'subjects' ? 'Practice by subject' : 'Practice by chapter'}</h2>
          {!history && <small>{tab === 'chapters' ? list.length + ' chapters' : questions(totalQuestions)}</small>}
        </div>
        {tab === 'chapters' && <div className="pp-controls">
          <label className="mc-search"><Search size={17}/><input aria-label="Search chapters" placeholder="Search chapters" type="search" value={query}
            onChange={e => { setQuery(e.target.value); setPage(0); }}/></label>
          <select aria-label="Filter subject" value={subject} onChange={e => { setSubject(e.target.value); setPage(0); }}>
            <option value="">All subjects</option>{subjects.map(s => <option key={s.name}>{s.name}</option>)}
          </select>
        </div>}
        {history ? <>
          <p>Your last five sessions</p>
          {data?.recent.map(r => <button className="pp-line" key={r.id} onClick={() => review(r.id)}>
            <span className="is-tile sky"><History/></span><span><strong>{r.mockTitle}</strong>
            <small>{reportDate(r.date)} · {r.answeredQuestions != null ? `${r.answeredQuestions}/${r.questions} answered` : questions(r.questions)}</small></span>
            <span className="pp-end">{r.accuracy}<ChevronRight size={16}/></span>
          </button>)}
          {!data?.recent.length && <p className="pp-space" role="status">{loading ? 'Loading history…' : error || 'Submit your first set to see the solutions here.'}</p>}
        </> : <>
          {list.slice(page * size, (page + 1) * size).map(s => {
            const info = subjects.find(x => x.name === s.subject);
            const Icon = info?.icon ?? FileText;
            return <button className="pp-line" key={s.id} onClick={() => choose(s)} disabled={s.pro && entitlement.loading}>
              <span className={'is-tile ' + (info?.tone ?? 'sky')}><Icon/></span>
              <span><strong>{s.title}</strong><small>{s.chapterId && s.subject + ' · '}{questions(s.size)}{!s.chapterId && (s.year ? ' · 4 subjects' : ' · ' + years.length + ' papers')}</small></span>
              <span className="pp-end">{locked(s) ? <><LockKeyhole size={14}/>Pro</> : <>Practise<ArrowRight size={15}/></>}</span>
            </button>;
          })}
          {tab === 'years' && pendingPapers.length > 0 && pendingPapers.map(p => (
            <div className="pp-line" key={`pending-${p.year}`} aria-disabled="true" style={{ opacity: 0.72, cursor: 'default' }}>
              <span className="is-tile sky"><CalendarDays/></span>
              <span>
                <strong>{p.title}</strong>
                <small>0/{p.expectedQuestions} verified · Awaiting official {p.officialSource} import</small>
              </span>
              <span className="pp-end"><LockKeyhole size={14}/>Pending verification</span>
            </div>
          ))}
          {!list.length && <p className="pp-space">No chapters match. Try a shorter search or another subject.</p>}
          {list.length > size && <div className="mc-pagination"><span>Page {page + 1} of {Math.ceil(list.length / size)}</span>
            <button aria-label="Previous page" disabled={!page} onClick={() => setPage(page - 1)}><ChevronLeft/></button>
            <button aria-label="Next page" disabled={(page + 1) * size >= list.length} onClick={() => setPage(page + 1)}><ChevronRight/></button>
          </div>}
        </>}
      </section>
      <aside className="mc-stack">
        <section className="is-card mc-short">
          <h2><Shuffle size={18}/>Quick practice</h2>
          <p>{entitlement.isPro ? 'Mix questions from different years.' : 'IAT 2017 is free across all four subjects. Subject and mixed sets require Pro.'}</p>
          <SubjectChoices select={name => choose(bySubject(name))}/>
          <button className="mc-link" onClick={() => choose(mixed)}>Mix all subjects <ArrowRight size={16}/></button>
        </section>
        <section className="is-card mc-short">
          <h2><BookOpen size={19}/>Chapter practice</h2>
          <p>Chapters with the most past questions.</p>
          {chapters.slice().sort((a,b) => b.count - a.count).slice(0, 3).map(c =>
            <button className="pp-line pp-topic" key={c.id} onClick={() => choose(byChapter(c))}>
              <span>{c.title}<small>{c.subject} · {questions(c.count)}</small></span>
              {entitlement.isPro ? <ChevronRight size={16}/> : <LockKeyhole size={15} aria-label="Pro"/>}
            </button>)}
        </section>
        <section className="is-card mc-short mc-links">
          <h2><ChartNoAxesCombined size={19}/>Study tools</h2>
          {best && <p>Strongest PYQ subject · {best.name}</p>}
          <button className="pp-line pp-topic" onClick={() => onNavigate('analytics')}>View performance<ArrowRight size={16}/></button>
          <a className="pp-line pp-topic" href="/pyqs/pyq" target="_blank" rel="noopener">Read original papers<ArrowUpRight size={16}/></a>
        </section>
      </aside>
    </div>
    {item && <Setup item={item} close={() => setItem(undefined)} begin={s => { setItem(undefined); setSession(s); }}/>}
  </div>;
}
