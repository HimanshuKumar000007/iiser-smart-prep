import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, LockKeyhole, RefreshCw, Target, Zap } from 'lucide-react';
import type { SlsDashboardData } from '../../types/sls';
import { freeLessonIds } from '../../data/lessons';
import { buildConceptRevisionRoute } from '../../data/conceptNavigationMap';
import { classifyTopicPerformance } from '../../data/topicClassification';
import { getWeakAreaCollections, subjects, type WeakAreaTopicItem } from './insightData';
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

function TopicActions({ row, pro, checkingPlan, onNavigate }: Pick<Props, 'pro' | 'checkingPlan' | 'onNavigate'> & { row: WeakAreaTopicItem }) {
  const unlocked = pro || freeLessonIds.has(row.chapter);
  const conceptRoute = buildConceptRevisionRoute({ chapterId: row.chapter, topicId: row.topicId });
  return <div className="wa-actions">
    <button disabled={checkingPlan} onClick={() => onNavigate(conceptRoute)}
      aria-label={(unlocked ? 'Revise ' : 'Preview Pro access for ') + row.title}>
      {unlocked ? <BookOpen/> : <LockKeyhole/>}{unlocked ? 'Revise' : 'Pro lesson'}
    </button>
    <button className="wa-practise" onClick={() => onNavigate('mock_tests:quick:' + row.chapter)}
      aria-label={'Quick mock for ' + row.chapterTitle}>Quick mock <ArrowRight/></button>
  </div>;
}

function TopicMeta({ row }: { row: WeakAreaTopicItem }) {
  const badge = classifyTopicPerformance({
    accuracy: row.accuracy,
    questionsAttempted: row.uniqueQuestions || row.totalResponses,
    attemptCount: row.totalResponses > row.uniqueQuestions ? 2 : 1,
    missedInLatest: row.latestOutcome === 'incorrect' || row.latestOutcome === 'unanswered',
    historicalOnly: row.historicalOnly,
    resolvedInLatestAttempt: row.historicalOnly,
  });
  const evidenceText = row.uniqueQuestions !== row.totalResponses
    ? `${row.totalResponses} responses across ${row.uniqueQuestions} unique Q${row.uniqueQuestions === 1 ? '' : 's'}`
    : `${row.totalResponses} response${row.totalResponses === 1 ? '' : 's'}`;
  return <span className="wa-meta">
    {row.historicalOnly
      ? `${badge.label} · ${row.subject} · ${row.chapterTitle} · Answered right in latest quiz (${row.missedCount} earlier miss${row.missedCount === 1 ? '' : 'es'})`
      : `${badge.label} · ${row.subject} · ${row.chapterTitle} · ${row.missedCount} recent miss${row.missedCount === 1 ? '' : 'es'} · ${evidenceText}${row.evidenceStrength === 'limited' ? ' (limited evidence)' : ''}${row.due ? ' · Due now' : ''}`}
  </span>;
}

export function WeakAreasPage(props: Props) {
  const { lessons, loading, error, stale, retry, onNavigate } = props;
  const { active, resolved, skipped, countsBySubject, measured, invalid } = useMemo(
    () => getWeakAreaCollections(lessons),
    [lessons]
  );
  const [subject, setSubject] = useState('');
  const activeFiltered = useMemo(
    () => (subject ? active.filter(row => row.subject === subject) : active),
    [active, subject]
  );
  const resolvedFiltered = useMemo(
    () => (subject ? resolved.filter(row => row.subject === subject) : resolved),
    [resolved, subject]
  );
  const skippedFiltered = useMemo(
    () => (subject ? skipped.filter(row => row.subject === subject) : skipped),
    [skipped, subject]
  );
  const totalVisible = activeFiltered.length + resolvedFiltered.length;
  const allTotal = countsBySubject.All?.total ?? 0;
  const unavailable = !!error || invalid || stale;
  const pending = loading && allTotal === 0;
  const [heroTopic, ...otherActive] = activeFiltered;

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
    {unavailable && <p role="status" className="wa-notice">{allTotal ?
      'Some results may be out of date. Refresh to check your latest practice.' :
      'We couldn’t load all your practice results. Try again when connected.'}</p>}
    {allTotal > 0 && <div className="wa-filters" role="group" aria-label="Filter weak areas">
      <button aria-pressed={!subject} onClick={() => setSubject('')}>All <strong>{allTotal}</strong></button>
      {subjects.map(({ name, icon: Icon, tone }) => {
        const count = countsBySubject[name]?.total ?? 0;
        return <button key={name} className={tone} aria-pressed={subject === name} onClick={() => setSubject(name)}>
          <Icon aria-hidden="true"/>{name}<strong>{count}</strong>
        </button>;
      })}
    </div>}
    {totalVisible > 0 && (
      <p className="wa-help" style={{ marginTop: 8, marginBottom: 4 }}>
        {activeFiltered.length} active review {activeFiltered.length === 1 ? 'topic' : 'topics'}
        {' · '}
        {resolvedFiltered.length} recently resolved
      </p>
    )}
    <div aria-live="polite" className="sr-only">{pending ? 'Loading practice results' :
      `${subject || 'All subjects'}, ${activeFiltered.length} active and ${resolvedFiltered.length} recently resolved topics`}</div>
    {totalVisible > 0 ? <>
      {heroTopic && <section className="wa-focus is-card">
        <div>
          <span className="wa-label"><Target/>{heroTopic.status === 'needs_attention' ? 'Start here' : 'Worth revisiting'}</span>
          <h2>{heroTopic.title}</h2>
          <TopicMeta row={heroTopic}/>
          <p className="wa-context">
            {heroTopic.evidenceStrength === 'limited'
              ? 'Early signal from limited practice. Review the explanation, then try a few more questions in this chapter.'
              : 'Review the core concept, then practise a fresh set of questions.'}
          </p>
          <TopicActions {...props} row={heroTopic}/>
        </div>
        <div className="wa-accuracy">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="54"/>
            {heroTopic.accuracy > 0 && <circle cx="60" cy="60" r="54" pathLength="100" strokeDasharray={heroTopic.accuracy + ' 100'}
              transform="rotate(-90 60 60)" strokeLinecap="round"/>}
          </svg>
          <span><strong>{heroTopic.accuracy}%</strong>Accuracy</span>
        </div>
      </section>}
      {otherActive.length > 0 && <section className="is-card wa-list">
        <div className="wa-summary">
          <h2>Concepts worth revisiting</h2>
          <span>Active misses from recent assessments</span>
        </div>
        <ol>{otherActive.map(row => {
          const { tone, icon: Icon } = subjects.find(s => s.name === row.subject)!;
          return <li key={row.id} className={tone}>
            <span className="is-tile"><Icon/></span>
            <div><h3>{row.title}</h3><TopicMeta row={row}/></div>
            <div className="wa-value"><strong>{row.accuracy}%</strong> {row.evidenceStrength === 'limited' ? 'early signal' : 'accuracy'}
              <span><i style={{ width: row.accuracy + '%' }}/></span>
            </div>
            <TopicActions {...props} row={row}/>
          </li>;
        })}</ol>
      </section>}
      {resolvedFiltered.length > 0 && <section className="is-card wa-list">
        <div className="wa-summary">
          <h2>Recently resolved</h2>
          <span>Earlier misses answered correctly in your latest attempt — revisit later to strengthen retention.</span>
        </div>
        <ol>{resolvedFiltered.map(row => {
          const { tone, icon: Icon } = subjects.find(s => s.name === row.subject)!;
          return <li key={row.id} className={tone}>
            <span className="is-tile"><Icon/></span>
            <div><h3>{row.title}</h3><TopicMeta row={row}/></div>
            <div className="wa-value"><strong>{row.accuracy}%</strong> historical avg
              <span><i style={{ width: row.accuracy + '%' }}/></span>
            </div>
            <TopicActions {...props} row={row}/>
          </li>;
        })}</ol>
      </section>}
      <p className="wa-help">Active misses are shown separately from recently resolved concepts so you always know what needs immediate review.</p>
    </> : <section className="is-card wa-empty" role="status">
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
    {skippedFiltered.length > 0 && (
      <details className="is-card wa-list" style={{ marginTop: 14, padding: '14px 18px' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 600 }}>
          Skipped / unassessed topics ({skippedFiltered.length}) — syllabus coverage gaps (not counted as weaknesses)
        </summary>
        <p className="wa-help" style={{ marginTop: 8, marginBottom: 10 }}>
          Questions you skipped in mock tests are shown here for syllabus coverage only. Skipped questions do not reduce accuracy or mark a topic as weak.
        </p>
        <ol>{skippedFiltered.map(row => {
          const { tone, icon: Icon } = subjects.find(s => s.name === row.subject)!;
          return <li key={row.id} className={tone}>
            <span className="is-tile"><Icon/></span>
            <div>
              <h3>{row.title}</h3>
              <span className="wa-meta">Coverage gap · {row.subject} · {row.chapterTitle} · {row.skippedCount} skipped</span>
            </div>
            <div className="wa-value"><strong>—</strong> unassessed</div>
          </li>;
        })}</ol>
      </details>
    )}
    <button className="is-link wa-performance" onClick={() => onNavigate('analytics')}><Zap size={16}/>View performance <ArrowRight size={16}/></button>
  </div>;
}
