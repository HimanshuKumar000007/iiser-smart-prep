import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, BookOpen, ChartNoAxesCombined, Check, ChevronLeft, ChevronRight,
  CircleCheck, ClipboardCheck, Clock3, Flame, History, LockKeyhole, RefreshCw, RotateCcw,
  Search, Sigma, SlidersHorizontal, Target, X, type LucideIcon,
} from 'lucide-react';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import type { Entitlement } from '../../hooks/useEntitlement';
import type { SlsDashboardData } from '../../types/sls';
import { filters, libraryData, matches, nextLesson, subjectFor, type Chapter, type StudyLink } from './lessonLibrary';
import { formatTrackedDuration } from './learningState';
import './lessons.css';

interface Props {
  onNavigate: (view: string) => void;
  initialSubject?: string;
  dashboardData: DashboardData | null;
  slsData: SlsDashboardData;
  slsLoading: boolean;
  lessonErrors: Record<string, string>;
  summaryError: boolean;
  entitlement: Entitlement;
  actionPlan: StudentActionPlan | null;
  onRetry: () => void;
}

type Open = (entry: Chapter, quiz?: boolean) => void;
const pageSize = 7;
const allFilters = { status: '', weightage: '', difficulty: '' };
const states = { MASTERED: 'Mastered', WEAK: 'Needs review', IMPROVING: 'Improving', LEARNING: 'Learning', STRONG: 'Strong', NEW: 'New' };

function Progress({ completed, total, trackedSeconds, streak, mastered, onOpen }: {
  completed?: number; total: number; trackedSeconds?: number; streak?: number; mastered?: number; onOpen: () => void;
}) {
  const percent = completed == null ? null : Math.round(completed / total * 100);
  return (
    <section className="is-card sl-progress" aria-label="Lesson progress">
      <div className="sl-summary">
        <div className="sl-ring">
          <svg viewBox="0 0 72 72" aria-hidden="true" fill="none" strokeWidth="6">
            <circle cx="36" cy="36" r="32" stroke="var(--line)" />
            {percent != null && percent > 0 && <circle cx="36" cy="36" r="32" pathLength="100" stroke="var(--blue)"
              strokeLinecap="round" strokeDasharray={percent + ' 100'} transform="rotate(-90 36 36)"/>}
          </svg>
          <b>{percent == null ? '—' : percent + '%'}</b>
        </div>
        <div><h2>Lesson progress</h2><p>{completed == null ? total + ' chapters' : <><strong>{completed} of {total}</strong> completed</>}</p></div>
        <button className="is-icon" aria-label="View performance" title="View performance" onClick={onOpen}><ArrowUpRight /></button>
      </div>
      <dl>
        <div><dt>Day streak</dt><dd><Flame/>{streak ?? '—'}</dd></div>
        <div><dt>Study time</dt><dd title="Tracked from submitted quizzes, PYQs and mocks — never inferred from estimated chapter lengths."><Clock3/>{formatTrackedDuration(trackedSeconds)}</dd></div>
        <div><dt>Mastered</dt><dd><Target/>{mastered ?? '—'}</dd></div>
      </dl>
    </section>
  );
}

function Spotlight({ entry, open, busy }: { entry: Chapter; open: Open; busy: boolean }) {
  const continuing = entry.status === 'In progress';
  const action = entry.done ? 'Review' : continuing ? 'Continue' : 'Start';
  return (
    <section className="is-overview is-banner sl-spotlight" aria-labelledby="sl-next">
      <div className="sl-intro">
        <p className="is-kicker">{entry.done ? 'Ready for revision' : continuing ? 'Continue reading' : 'Up next'}</p>
        <h2 id="sl-next">{entry.title}</h2>
        <div className="sl-meta">
          <span>{entry.subject}</span><span><Clock3 size={15}/>{entry.done ? entry.revision : entry.duration} min</span>
          {continuing && entry.read > 0 && <span>{entry.read}% read</span>}
        </div>
        <div className="is-actions">
          <button disabled={busy} className="is-primary" onClick={() => open(entry)}>{action} lesson <ArrowRight size={18}/></button>
        </div>
      </div>
      <img className="is-art" src="/assets/dashboard/lessons.svg" alt="" width="320" height="232"/>
    </section>
  );
}

function ChapterRow({ entry, showSubject, open, busy }: { entry: Chapter; showSubject: boolean; open: Open; busy: boolean }) {
  const { locked, quiz, done, read, status } = entry;
  const started = status === 'In progress';
  const tone = subjectFor(entry.subject)?.tone;
  return (
    <button type="button" className={'sl-row ' + tone} disabled={busy} onClick={() => open(entry)}>
      <span className={'sl-number' + (done ? ' sl-done' : '')} aria-hidden="true">
        {done ? <Check size={19}/> : String(entry.number).padStart(2, '0')}
      </span>
      <span className="sl-name">
        <strong>{entry.title}</strong>
        <span className="sl-meta">
          {showSubject && <span>{entry.subject}</span>}
          <span><Clock3 size={13}/>{entry.duration} min</span><span>{entry.difficulty}</span>
          <span>{entry.weightage === 'Very High' ? 'Very high' : entry.weightage} weight</span>
        </span>
        {quiz && !locked && <small>Mastery {Math.round(quiz.masteryScore)}/100 · Latest quiz {Math.round(quiz.latestAttemptAccuracy)}% · {quiz.attemptCount} {quiz.attemptCount === 1 ? 'attempt' : 'attempts'}</small>}
      </span>
      <span className={'sl-state' + (locked ? ' sl-lock' : done ? ' sl-finished' : '')}>
        {locked ? <><LockKeyhole size={14}/> Pro</> : quiz ? states[quiz.state] :
          done ? 'Completed' : started ? (read ? read + '% read' : 'Resume') : entry.intro ? 'Free' : 'Start'}
      </span>
      <ChevronRight size={17} aria-hidden="true"/>
    </button>
  );
}

function ChapterList({ entries, rows, subject, busy, open, search, setSearch }: {
  search: string; setSearch: (value: string) => void;
  entries: Chapter[]; rows: Chapter[]; subject: string; busy: boolean; open: Open;
}) {

  const [expanded, setExpanded] = useState(false);
  const [filter, setFilter] = useState(allFilters);
  const [page, setPage] = useState(0);
  const list = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const query = search.trim();
  const results = (query ? entries : rows).filter(row => matches(row, query, filter));
  const pages = Math.ceil(results.length / pageSize);
  const current = Math.min(page, Math.max(0, pages - 1));
  const count = Object.values(filter).filter(Boolean).length;

  function reset() {
    setFilter(allFilters);
    setSearch('');
    setPage(0);
    input.current?.focus();
  }

  function move(next: number) {
    setPage(next);
    list.current?.focus({ preventScroll: true });
    list.current?.scrollIntoView({ block: 'start' });
  }

  return (
    <section className="is-card sl-library" ref={list} tabIndex={-1} aria-labelledby="sl-list">
      <div className="sl-toolbar">
        <h2 id="sl-list" aria-live="polite">{query ? 'Search results' : subject + ' chapters'} <small>{results.length}</small></h2>
        <div className="sl-tools">
          <div className="sl-search">
            <Search size={17}/>
            <input ref={input} value={search} type="search" autoComplete="off" aria-label="Search chapters across all subjects" placeholder="Search all subjects"
              onKeyDown={e => { if (e.key === 'Escape') { setSearch(''); setPage(0); } }}
              onChange={e => { setSearch(e.target.value); setPage(0); }}/>
            {search && <button type="button" aria-label="Clear search" onClick={() => { setPage(0); setSearch(''); input.current?.focus(); }}><X size={16}/></button>}
          </div>
          <button type="button" className="sl-toggle" aria-expanded={expanded} aria-controls="sl-filters" aria-label={'Filters' + (count ? ' · ' + count + ' active' : '')}
            onClick={() => setExpanded(!expanded)}>
            <SlidersHorizontal size={16}/><span>Filters</span>{count > 0 && <b>{count}</b>}
          </button>
        </div>
      </div>
      <div className="sl-filters" id="sl-filters" hidden={!expanded}>
        {(Object.keys(filters) as Array<keyof typeof filters>).map(key => (
          <label key={key}>{key === 'status' ? 'Progress' : key === 'weightage' ? 'Estimated weight' : 'Difficulty'}
            <select value={filter[key]} onChange={e => { setPage(0); setFilter({ ...filter, [key]: e.target.value }); }}>
              {filters[key].map((option, i) => <option key={option} value={i ? option : ''}>{option}</option>)}
            </select>
          </label>
        ))}
        <button className="is-link" onClick={reset}>Reset</button>
      </div>
      {results.slice(current * pageSize, (current + 1) * pageSize).map(entry => (
        <ChapterRow key={entry.id} entry={entry} showSubject={!!query} open={open} busy={busy}/>
      ))}
      {!results.length && <div className="sl-empty" role="status"><Search size={24}/>
        <h3>No matching chapters</h3>
        <p>Try another topic or clear your filters.</p>
        <button className="is-link" onClick={reset}>Show {subject} chapters <ArrowRight size={16}/></button>
      </div>}
      {pages > 1 && <div className="sl-paging">
        <button disabled={!current} onClick={() => move(current - 1)}><ChevronLeft size={16}/> Previous</button>
        <span aria-live="polite">{current + 1} / {pages}</span>
        <button disabled={current + 1 >= pages} onClick={() => move(current + 1)}>Next <ChevronRight size={16}/></button>
      </div>}
      <p className="sl-disclaimer">Chapter weights and study times are estimates. Tracked time counts submitted quizzes, PYQs and mocks only.</p>
    </section>
  );
}

function StudyList({ title, icon: Icon, items, open, busy }: {
  title: string; icon: LucideIcon; items: StudyLink[]; open: Open; busy: boolean;
}) {
  const [more, setMore] = useState(false);
  if (!items.length) return null;
  const due = items.filter(item => item.due).length;
  return (
    <section className="is-card sl-links">
      <h2><Icon size={19}/>{title}{due > 0 && <small>{due} due</small>}</h2>
      {items.slice(0, more ? items.length : 3).map(({ entry, detail, retry, due }) => (
        <button key={entry.id} className="sl-rail-item" onClick={() => open(entry, retry)} disabled={busy}>
          <span>{entry.title}<small>{entry.subject} · <span className={due ? 'sl-due' : ''}>{detail}</span></small></span>
          {entry.locked ? <LockKeyhole size={15} aria-label="Pro"/> : <ChevronRight size={17}/>}
        </button>
      ))}
      {items.length > 3 && <button className="is-link" onClick={() => setMore(!more)}>{more ? 'Show fewer' : 'View all ' + items.length + ' reviews'}</button>}
    </section>
  );
}

export function SmartLessonsHub({
  onNavigate, initialSubject, dashboardData, slsData, slsLoading, summaryError, lessonErrors, entitlement, actionPlan, onRetry,
}: Props) {
  const { isPro, loading: busy } = entitlement;
  const { groups, entries, reviews, recommendations, recent } = useMemo(
    () => libraryData(dashboardData, slsData, isPro, actionPlan), [dashboardData, slsData, isPro, actionPlan]
  );
  const [chosen, setChosen] = useState(() => subjectFor(initialSubject)?.name ?? '');
  const [search, setSearch] = useState('');
  const tools = useRef<HTMLDivElement>(null);
  const due = reviews.filter(item => item.due).length;
  const resume = recent.find(item => !item.locked);
  const active = groups.find(group => group.name === (chosen || resume?.subject)) ?? groups[0];
  const next = nextLesson(active.rows);
  const total = groups.reduce((sum, group) => sum + group.count, 0);
  const unavailable = summaryError || !!(lessonErrors.mastery || lessonErrors.revision || lessonErrors.recommendations);
  const mastered = slsData.mastery ? entries.filter(e => e.quiz?.state === 'MASTERED').length : undefined;
  const subjectKey = active.name.toLowerCase();
  const formula = '/news/iiser-iat-formula-sheet?subject=' + (subjectKey === 'mathematics' ? 'math' : subjectKey) + '#' + subjectKey + '-formulas';

  function open(entry: Chapter, quiz = false) {
    onNavigate(entry.locked ? 'subscription:smart_lessons' : '/smart-lessons/' + entry.id + (quiz ? '::quiz' : ''));
  }

  return (
    <div className="is-home sl-page" aria-busy={busy || slsLoading}>
      <div className="sl-mobile-title">
        <h1>Smart Lessons</h1>
        <button className="is-link" onClick={() => {
          tools.current?.focus({ preventScroll: true });
          tools.current?.scrollIntoView({ block: 'start' });
        }}>
          <RotateCcw size={15}/>{due ? due + ' due' : 'Revision'}
        </button>
      </div>
      <div className="sl-layout">
        <Spotlight entry={next} open={open} busy={busy}/>
        <Progress completed={dashboardData ? total : undefined} total={entries.length} onOpen={() => onNavigate('analytics')}
          trackedSeconds={dashboardData?.total_study_time}
          streak={dashboardData?.streak_days}
          mastered={mastered}/>
        {unavailable && <div className="sl-sync" role="status">
          <span>{slsLoading ? 'Syncing lesson progress…' : 'Some progress couldn’t sync. Showing available data.'}</span>
          <button className="is-link" onClick={onRetry} disabled={slsLoading}><RefreshCw size={14}/> Retry</button>
        </div>}
        <div className="sl-subjects" role="group" aria-label="Choose a subject">
          {groups.map(({ name, icon: Icon, tone, count, rows }) => (
            <button key={name} className={tone} aria-pressed={!search.trim() && active.name === name} onClick={() => { setChosen(name); setSearch(''); }}>
              <span className="is-tile"><Icon/></span>
              <span><strong>{name}</strong><small>{dashboardData ? count + ' of ' + rows.length + ' complete' : rows.length + ' chapters'}</small></span>
              <span className="sl-track" aria-hidden="true"><i style={{width: count / rows.length * 100 + '%'}}/></span>
              {!search.trim() && active.name === name && <CircleCheck size={17} aria-hidden="true"/>}
            </button>
          ))}
        </div>
        <ChapterList key={active.name} search={search} setSearch={setSearch} entries={entries} rows={active.rows} subject={active.name} busy={busy} open={open}/>
        <div role="complementary" ref={tools} tabIndex={-1} className="sl-rail" aria-label="Study tools">
          <StudyList title="Revision queue" icon={RotateCcw} items={reviews} open={open} busy={busy}/>
          <section className="is-card sl-links sl-quick">
            <h2><BookOpen size={19}/>Quick revision</h2>
            <a className="sl-rail-item" href={formula}><Sigma size={18}/>{active.name} formulas<ArrowUpRight size={16}/></a>
            <a className="sl-rail-item" href="/mock_test/quick_mock_homepage#topicsList"><ClipboardCheck size={18}/>Chapter practice<ArrowUpRight size={16}/></a>
            <button className="sl-rail-item" onClick={() => onNavigate('analytics')}><ChartNoAxesCombined size={18}/>Performance<ChevronRight size={16}/></button>
          </section>
          <StudyList title="Recommended" icon={Target} items={recommendations} open={open} busy={busy}/>
          <StudyList title="Recently opened" icon={History} open={open} busy={busy}
            items={recent.slice(0, 3).map(entry => ({ entry, detail: !entry.done && entry.read ? entry.read + '% read' : entry.status }))}/>
        </div>
      </div>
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
