import { useCallback } from 'react';
import { ArrowRight, ChartNoAxesCombined, ChevronRight, Clock3, RefreshCw, Target } from 'lucide-react';
import { useStudentResource } from '../../hooks/useStudentResource';
import { parseAnalysis, reportDate } from './insightData';
import { formatTime, titleOf, type Entry } from './mockLibrary';
import type { MockResultAnalysisData } from '../../hooks/useMockResultAnalysis';
import { LESSONS_DATA } from '../../data/lessons';

type Props = { history: Entry[]; open: (a: Entry) => void; navigate: (view: string) => void; known: boolean; syncing?: boolean };

export function Latest({ history, open, known, navigate, syncing }: Props) {
  const recent = history[0];
  return (
    <section className="is-card mc-latest" aria-busy={syncing && !recent}>
      <h2><ChartNoAxesCombined size={19}/>Latest full mock</h2>
      {recent ? <>
        <div className="mc-score"><strong>{recent.marks}<small> / 240</small></strong>
          <p>{titleOf(recent.mockId)}<small>{recent.device ? 'On this device' : reportDate(recent.completedAt)}</small></p>
        </div>
        <div className="mc-distribution" aria-hidden="true">
          {[recent.correct, recent.wrong, recent.skipped].map((n, i) => <i key={i} style={{ flexGrow: n }}/>)}
        </div>
        <dl>{['Correct','Wrong','Skipped'].map((item, i) => <div key={item}><dt>{item}</dt>
          <dd>{[recent.correct, recent.wrong, recent.skipped][i]}</dd></div>)}</dl>
        <button className="mc-link" onClick={() => open(recent)}>View report<ArrowRight size={16}/></button>
      </> : syncing ? <>
        <p role="status">Syncing your latest mock result…</p>
      </> : <>
        <p>{known ? 'Finish a full mock to see your marks, accuracy and questions to revisit.' : 'Your latest result will appear once history is available.'}</p>
        <button className="mc-link" onClick={() => navigate('path')}>Plan a study session<ArrowRight size={16}/></button>
      </>}
    </section>
  );
}

function Breakdown({ paper, navigate }: { paper: Entry; navigate: Props['navigate'] }) {
  const parse = useCallback((value: unknown) => {
    const verified = parseAnalysis(value, paper);
    const { recommendedAction, difficultyBreakdown, timeAnalysis } = value as MockResultAnalysisData;
    const chapter = recommendedAction?.actionType === 'REVISE_CHAPTER' &&
      LESSONS_DATA.find(ch => ch.id === recommendedAction.chapterId);
    return { ...verified, chapter, difficultyBreakdown, timeAnalysis };
  }, [paper]);
  const { data, loading, error, refresh } = useStudentResource(paper.device ? null : '/api/mock/results/' + paper.id + '/analysis', parse);
  if (paper.device) return null;
  return (
    <section className="is-card mc-breakdown">
      <h2>{titleOf(paper.mockId)} · Analysis</h2>
      {loading && <p role="status">Loading subject marks…</p>}
      {error && <button className="mc-link" onClick={refresh}><RefreshCw size={16}/>Retry analysis</button>}
      {data && <>
        {data.breakdown ? data.breakdown.map(row => <div className={'mc-meter ' + row.tone} key={row.name}>
          <row.icon size={18}/><span>{row.name}</span><span className="mc-track"><i style={{ width: Math.max(0, row.marks) / 60 * 100 + '%' }}/></span>
          <strong>{row.marks} / 60</strong>
        </div>) : <p>Subject marks aren’t available for this attempt.</p>}
        {Array.isArray(data.difficultyBreakdown) && !!data.difficultyBreakdown.length &&
          <div className="mc-difficulty">{data.difficultyBreakdown.map(d => (
            <div key={d.difficulty}>{d.difficulty}<strong>{d.correct} / {d.totalQuestions} correct</strong></div>
          ))}</div>}
        {paper.totalTimeSeconds != null && <p className="mc-timing"><Clock3 size={16}/>{formatTime(paper.totalTimeSeconds)} total time</p>}
        {data.chapter && <button className="mc-link" onClick={() => navigate('smart_lessons:' + (data.chapter && data.chapter.subject))}>
          <Target size={16}/>Revise {data.chapter.title} in Smart Lessons<ArrowRight size={16}/></button>}
      </>}
    </section>
  );
}

export function MockAnalytics({ history, open, navigate, known }: Props) {
  if (!history.length) return <section className="is-card mc-empty">
    <h2>{known ? 'No full mocks yet' : 'History unavailable'}</h2>
    <p>{known ? 'Submit a full mock to see your marks and subject breakdown.' : 'Retry loading your history to see analysis.'}</p>
  </section>;
  const recent = history.slice(0, 8).reverse();
  const answered = history.reduce((n, a) => n + a.correct + a.wrong, 0);
  const correct = history.reduce((n, a) => n + a.correct, 0);
  const timed = history.filter(a => a.totalTimeSeconds);
  const avgTime = timed.length ? Math.round(timed.reduce((n, a) => n + a.totalTimeSeconds!, 0) / timed.length) : 0;
  return (
    <>
      <section className="is-card mc-trends">
        <h2>Full mock performance</h2>
        <dl>
          <div><dt>Attempts</dt><dd>{history.length}</dd></div>
          <div><dt>Accuracy</dt><dd>{answered ? Math.round(correct * 100 / answered) + '%' : '—'}</dd></div>
          <div><dt>Avg. time</dt><dd>{avgTime ? formatTime(avgTime) : '—'}</dd></div>
        </dl>
        <h3>Recent marks out of 240</h3>
        <div className="mc-chart">
          {recent.map(a => <button key={a.id} aria-label={'View ' + titleOf(a.mockId) + ' · ' + a.marks + ' marks · ' + reportDate(a.completedAt)}
            onClick={() => open(a)}><strong>{a.marks}</strong>
            <i style={{ height: Math.max(2, a.marks / 240 * 112) }}/>
            <small>{reportDate(a.completedAt)}</small>
          </button>)}
        </div>
        <p>Select a bar to review that attempt.</p>
      </section>
      <Breakdown paper={history[0]} navigate={navigate}/>
      <button className="is-card mc-other" onClick={() => navigate('analytics')}>
        See overall performance<ChevronRight size={16}/>
      </button>
    </>
  );
}
