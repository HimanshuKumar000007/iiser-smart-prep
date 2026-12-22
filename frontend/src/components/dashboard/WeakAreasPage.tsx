import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, LockKeyhole, RefreshCw, Target, Zap } from 'lucide-react';
import type { SlsDashboardData } from '../../types/sls';
import { freeLessonIds } from '../../data/lessons';
import { getConceptsToRevisit, getPriorities, subjects, type Priority } from './insightData';
import './weakAreas.css';

type Props = {
  lessons: SlsDashboardData;
  loading: boolean;
  stale: boolean;
  error?: string;
  retry: () => void;
  onNavigate: (view: string) => void;
  pro: boolean;
  checkingPlan: boolean;
};

function Actions({ row, pro, checkingPlan, onNavigate }: Pick<Props, 'pro' | 'checkingPlan' | 'onNavigate'> & { row: Priority }) {
  const unlocked = pro || freeLessonIds.has(row.chapter);
  return <div className="wa-actions">
    <button disabled={checkingPlan} onClick={() => onNavigate('/smart-lessons/' + row.chapter)}
      aria-label={(unlocked ? 'Revise ' : 'Preview Pro access for ') + row.title}>
      {unlocked ? <BookOpen/> : <LockKeyhole/>}{unlocked ? 'Revise' : 'Pro lesson'}
    </button>
    <button className="wa-practise" onClick={() => onNavigate('mock_tests:quick:' + row.chapter)}
      aria-label={'Quick mock for ' + row.title}>Quick mock <ArrowRight/></button>
  </div>;
}

function Evidence({ row }: { row: Priority }) {
  return <span className="wa-meta">{row.subject} · {row.count} {row.unit === 'questions' ? 'questions' :
    row.count === 1 ? 'attempt' : 'attempts'}{row.due && ' · Due now'}</span>;
}

export function WeakAreasPage(props: Props) {
  const { lessons, loading, error, stale, retry, onNavigate } = props;
  const { entries, measured, invalid } = useMemo(() => getPriorities(lessons), [lessons]);
  const revisitConcepts = useMemo(() => getConceptsToRevisit(lessons), [lessons]);
  const [subject, setSubject] = useState('');
  const filtered = useMemo(() => {
    const base = subject ? entries.filter(row => row.subject === subject) : entries;
    return [...base].sort((a, b) => (a.historicalOnly ? 1 : 0) - (b.historicalOnly ? 1 : 0) || b.weight - a.weight);
  }, [entries, subject]);
  const filteredRevisit = subject ? revisitConcepts.filter(row => row.subject === subject) : revisitConcepts;
  const activeFiltered = filtered.filter(r => !r.historicalOnly);
  const [first, ...others] = activeFiltered.length > 0 ? filtered : [];
  const allResolvedHistorical = activeFiltered.length === 0 && filtered.length > 0;
  const unavailable = !!error || invalid || stale;
  const pending = loading && !entries.length && !revisitConcepts.length;
  const counts = subjects.map(s => ({
    ...s,
    count: entries.filter(r => r.subject === s.name).length || revisitConcepts.filter(r => r.subject === s.name).length,
  }));
  const totalSurfaceCount = entries.length > 0 ? entries.length : revisitConcepts.length;

  return <div className="is-home wa-page">
    <div className="wa-title">
      <div>
        <p className="is-kicker">Weak areas</p>
        <h2>What to practise next</h2>
      </div>
      <button className="is-link" disabled={loading} onClick={retry}>
        <RefreshCw size={15}/>{loading ? 'Updating…' : unavailable ? 'Retry' : 'Refresh'}
      </button>
    </div>
    {unavailable && <p role="status" className="wa-notice">{entries.length ?
      'Some results may be out of date. Refresh to check your latest practice.' :
      'We couldn’t load all your practice results. Try again when connected.'}</p>}
    {totalSurfaceCount > 0 && <div className="wa-filters" role="group" aria-label="Filter weak areas">
      <button aria-pressed={!subject} onClick={() => setSubject('')}>All <strong>{totalSurfaceCount}</strong></button>
      {counts.map(({ name, icon: Icon, tone, count }) =>
        <button key={name} className={tone} aria-pressed={subject === name} onClick={() => setSubject(name)}>
          <Icon aria-hidden="true"/>{name}<strong>{count}</strong>
        </button>)}
    </div>}
    <div aria-live="polite" className="sr-only">{pending ? 'Loading practice results' :
      (subject || 'All subjects') + ', ' + (filtered.length || filteredRevisit.length) + ' topics'}</div>
    {first ? <>
      <section className="wa-focus is-card">
        <div>
          <span className="wa-label"><Target/>Start here</span>
          <h2>{first.title}</h2>
          <Evidence row={first}/>
          <p className="wa-context">{first.count === 1 ? 'Based on one attempt. Try another set to check your understanding.' : 'Review the concepts, then try a fresh set of questions.'}</p>
          <Actions {...props} row={first}/>
        </div>
        <div className="wa-accuracy">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="54"/>
            {first.accuracy > 0 && <circle cx="60" cy="60" r="54" pathLength="100" strokeDasharray={first.accuracy + ' 100'}
              transform="rotate(-90 60 60)" strokeLinecap="round"/>}
          </svg>
          <span><strong>{first.accuracy}%</strong>Accuracy</span>
        </div>
      </section>
      {others.length > 0 && <section className="is-card wa-list">
        <div className="wa-summary"><h2>More to review</h2><span>Highest priority first</span></div>
        <ol>{others.map(row => {
          const { tone, icon: Icon } = subjects.find(s => s.name === row.subject)!;
          return <li key={row.id} className={tone}>
            <span className="is-tile"><Icon/></span>
            <div><h3>{row.title}</h3><Evidence row={row}/></div>
            <div className="wa-value"><strong>{row.accuracy}%</strong> {row.historicalOnly ? 'historical avg' : 'accuracy'}
              <span><i style={{ width: row.accuracy + '%' }}/></span>
            </div>
            <Actions {...props} row={row}/>
          </li>;
        })}</ol>
      </section>}
      <p className="wa-help">Ranked by practice priority. Chapter quizzes update your progress. Quick mocks give instant feedback for the whole chapter.</p>
    </> : filteredRevisit.length > 0 || allResolvedHistorical ? <section className="is-card wa-list">
      <div className="wa-summary">
        <h2>{allResolvedHistorical ? 'Earlier misses · answered right recently' : 'Concepts worth revisiting'}</h2>
        <span>{allResolvedHistorical ? 'Your latest attempt answered these cleanly; revisit later to keep retention high.' : 'Missed on recent single-attempt quiz samples'}</span>
      </div>
      <ol>{(filteredRevisit.length > 0 ? filteredRevisit : filtered.map(r => ({
        id: r.id,
        chapter: r.chapter,
        chapterTitle: r.title,
        subject: r.subject,
        title: r.title,
        accuracy: r.accuracy,
        missedCount: r.count,
        sampleSize: r.count,
        historicalOnly: true,
      }))).map(item => {
        const { tone, icon: Icon } = subjects.find(s => s.name === item.subject)!;
        const unlocked = props.pro || freeLessonIds.has(item.chapter);
        return <li key={item.id} className={tone}>
          <span className="is-tile"><Icon/></span>
          <div>
            <h3>{item.title}</h3>
            <span className="wa-meta">
              {item.historicalOnly
                ? `${item.subject} · ${item.chapterTitle} · Answered right in latest quiz (${item.missedCount} earlier miss${item.missedCount === 1 ? '' : 'es'})`
                : `${item.subject} · ${item.chapterTitle} · ${item.missedCount} ${item.missedCount === 1 ? 'miss' : 'misses'} in ${item.sampleSize} Q sample`}
            </span>
          </div>
          <div className="wa-value"><strong>{item.accuracy}%</strong> {item.historicalOnly ? 'historical avg' : 'early signal'}
            <span><i style={{ width: item.accuracy + '%' }}/></span>
          </div>
          <div className="wa-actions">
            <button disabled={props.checkingPlan} onClick={() => onNavigate('/smart-lessons/' + item.chapter)}
              aria-label={(unlocked ? 'Revise ' : 'Preview Pro access for ') + item.title}>
              {unlocked ? <BookOpen/> : <LockKeyhole/>}{unlocked ? 'Revise' : 'Pro lesson'}
            </button>
            <button className="wa-practise" onClick={() => onNavigate('mock_tests:quick:' + item.chapter)}
              aria-label={'Quick mock for ' + item.title}>Quick mock <ArrowRight/></button>
          </div>
        </li>;
      })}</ol>
      <p className="wa-help" style={{ marginTop: 14 }}>Single-question misses are shown early so you can revisit them without over-flagging them as confirmed chronic weaknesses.</p>
    </section> : <section className="is-card wa-empty" role="status">
      {measured && !unavailable ? <CheckCircle2/> : <Target/>}
      <h2>{pending ? 'Checking your practice…' : unavailable ? 'Practice results unavailable' :
        subject ? 'No priority topics in ' + subject : measured ? 'No missed topics found' : 'Discover your focus areas'}</h2>
      {!pending && <>
        <p>{subject ? 'Choose another subject or try a chapter quiz to check your understanding.' :
          measured
            ? 'Your recorded quizzes and mock assessments currently show strong accuracy across tested topics.'
            : 'Complete a chapter quiz or full mock to find topics that need more practice.'}</p>
        <div className="wa-actions">
          <button onClick={() => onNavigate('smart_lessons' + (subject ? ':' + subject : ''))}><BookOpen/>Smart Lessons</button>
          <button className="wa-practise" onClick={() => subject ? setSubject('') : onNavigate('mock_tests:mocks:IAT_FULL_01')}>
            {subject ? 'All subjects' : 'Full Mock 01'}<ChevronRight/>
          </button>
        </div>
      </>}
    </section>}
    <button className="is-link wa-performance" onClick={() => onNavigate('analytics')}><Zap size={16}/>View performance <ArrowRight size={16}/></button>
  </div>;
}
