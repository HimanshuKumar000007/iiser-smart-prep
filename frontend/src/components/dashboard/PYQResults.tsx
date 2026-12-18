import { useCallback, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { useStudentResource } from '../../hooks/useStudentResource';
import { formatTime } from './mockLibrary';
import { PaperText } from './PYQPlayer';
import { parseResult } from './pyqData';

export function PYQResults({ id, onNavigate }: { id: string; onNavigate: (view: string) => void }) {
  const parse = useCallback((input: unknown) => parseResult(input, id), [id]);
  const { data, error, loading, refresh } = useStudentResource('/api/mock/attempts/' + encodeURIComponent(id), parse);
  const [filter, setFilter] = useState('All');
  const rows = data?.rows.map(a => ({ ...a, status: a.selected_answer === -1 ? 'Skipped' : a.is_correct ? 'Correct' : 'Wrong' }))
    .filter(a => filter === 'All' || filter === a.status);
  return <div className="is-home mc-page pp-page">
    <div className="mc-list-head">
      <button className="mc-link" onClick={() => onNavigate('pyqs:history')}><ArrowLeft size={16}/>PYQ history</button>
      <button className="mc-link" onClick={() => onNavigate('analytics')}>Performance<ArrowRight size={16}/></button>
    </div>
    {loading && <p role="status">Loading report…</p>}
    {error && <section className="is-card" role="alert"><p>{error}</p><button className="mc-link" onClick={refresh}>Retry report</button></section>}
    {data && <>
      <section className="is-card pp-report">
        <h2>{data.mockTitle}</h2><p>{data.totalQuestions} questions · {formatTime(data.totalTimeSeconds)}</p>
        <dl>{[['Accuracy', data.accuracy], ['Correct', data.correct], ['Wrong', data.wrong], ['Skipped', data.skipped]].map(([key, value]) =>
          <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      </section>
      <section className="is-card">
        <div className="mc-list-head"><h2>Answer review</h2>
          <select aria-label="Filter answers" value={filter} onChange={e => setFilter(e.target.value)}>
            {['All','Wrong','Skipped','Correct'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        {data.rows.length !== data.totalQuestions && <p>Some question details are unavailable.</p>}
        {!rows?.length && <p className="pp-space">No questions in this view.</p>}
        {rows?.map(a => <details key={a.question_id} className="pp-detail">
          <summary>Q{a.question_order} · {a.subject}<span data-status={a.status}>{a.status}</span><ChevronDown size={16}/></summary>
          {!a.options.length ? <p>Archived question unavailable.</p> : <>
            <div className="pp-text"><PaperText text={a.question}/></div>
            {a.options.map((option, i) => <div key={i} className="pp-answer" data-status={i === a.correct_answer ? 'Correct' : i === a.selected_answer ? 'Wrong' : ''}>
              <b>{String.fromCharCode(65+i)}</b><span><PaperText text={option}/>
              {i === a.correct_answer && <small>Correct answer</small>}{i === a.selected_answer && <small>Your answer</small>}</span>
            </div>)}
            {a.explanation && <div className="pp-text"><strong>Explanation</strong><br/><PaperText text={a.explanation}/></div>}
          </>}
        </details>)}
      </section>
    </>}
  </div>;
}
