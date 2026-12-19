import { useCallback, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Clock3, Compass, Lightbulb } from 'lucide-react';
import type { CanonicalStudentAction } from '../../hooks/useStudentActionPlan';
import { useStudentResource } from '../../hooks/useStudentResource';
import { formatTime } from './mockLibrary';
import { PaperText } from './PYQPlayer';
import { difficultyLabel, paperFeedback, parseResult } from './pyqData';

type Report = ReturnType<typeof parseResult>;
type Props = { id: string; onNavigate: (view: string) => void; nextAction?: CanonicalStudentAction };

function PaperSummary({ data }: { data: Report }) {
  const { totalQuestions, answered, correct, wrong, skipped, earned, marks, maximum, averageSeconds } = data;
  return <section className="is-card pp-report" aria-labelledby="paper-title">
    <div className="pp-report-head">
      <h2 id="paper-title">{data.mockTitle}</h2>
      <p><Clock3 size={15} aria-hidden="true"/>{formatTime(data.totalTimeSeconds)} total
        <span title="Total time divided by questions attempted">Avg. {averageSeconds == null ? '—' : averageSeconds + 's'} per attempt</span></p>
    </div>
    <div className="pp-metrics">
      <div className="mc-ring">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="45" stroke="var(--line)"/>
          {!!data.percent && <circle cx="50" cy="50" r="45" stroke="var(--blue)" pathLength="100"
            strokeDasharray={data.percent + ' 100'} transform="rotate(-90 50 50)" strokeLinecap="round"/>}
        </svg>
        <strong>{data.accuracy}</strong><small>Accuracy</small>
      </div>
      <div className="pp-net">
        <p>IAT marks</p>
        <strong>{marks} <span>/ {maximum}</span></strong>
        <small>{answered} of {totalQuestions} attempted</small>
      </div>
      <div className="pp-breakdown">
        <div className="pp-distribution" aria-hidden="true">
          <i style={{flex: correct}}/><i style={{flex: wrong}}/><i style={{flex: skipped}}/>
        </div>
        <dl>
          <div><dt>Correct</dt><dd>{correct} <span>+{earned} marks</span></dd></div>
          <div><dt>Wrong</dt><dd>{wrong} <span>{wrong ? '−' + wrong : 0} {wrong === 1 ? 'mark' : 'marks'}</span></dd></div>
          <div><dt>Skipped</dt><dd>{skipped} <span>0 marks</span></dd></div>
        </dl>
      </div>
    </div>
    <p className="pp-feedback"><Lightbulb size={18} aria-hidden="true"/>{paperFeedback(data)}</p>
  </section>;
}

function recommendation(data: Report, action?: CanonicalStudentAction) {
  if (action?.route && action.title && action.type !== 'NO_ACTION' && action.state !== 'COMPLETED') {
    return { title: action.title, description: action.description, label: action.ctaLabel || 'Continue',
      route: action.route === '/mock-tests' ? 'mock_tests' : action.route };
  }
  // Keep the next step usable if the student's study plan is unavailable.
  for (const status of ['Wrong', 'Skipped']) {
    const first = data.rows.find(a => a.options.length &&
      (status === 'Skipped' ? a.selected_answer === -1 : a.selected_answer !== -1 && !a.is_correct));
    if (first) return {
      title: `Revisit question ${first.question_order} in ${first.subject}`,
      description: 'Try solving it again before opening the explanation.',
      label: status === 'Wrong' ? 'Review mistakes' : 'Review skipped', filter: status,
    };
  }
  return { title: 'Try another IAT paper', description: 'Choose a different year or focus on one subject.',
    label: 'Choose a paper', route: 'pyqs' };
}

export function PYQResults({ id, onNavigate, nextAction }: Props) {
  const parse = useCallback((input: unknown) => parseResult(input, id), [id]);
  const { data, error, loading, refresh } = useStudentResource('/api/mock/attempts/' + encodeURIComponent(id), parse);
  const [filter, setFilter] = useState('All');
  const review = useRef<HTMLSelectElement>(null);
  const next = data && recommendation(data, nextAction);
  const rows = data?.rows.map(a => ({ ...a, level: difficultyLabel(a), status: a.selected_answer === -1 ? 'Skipped' : a.is_correct ? 'Correct' : 'Wrong' }))
    .filter(a => filter === 'All' || filter === a.status);
  return <div className="is-home mc-page pp-page">
    <div className="mc-list-head">
      <button className="mc-link" onClick={() => onNavigate('pyqs:history')}><ArrowLeft size={16}/>PYQ history</button>
      <button className="mc-link" onClick={() => onNavigate('analytics')}>Performance<ArrowRight size={16}/></button>
    </div>
    {loading && <p role="status">Loading report…</p>}
    {error && <section className="is-card" role="alert"><p>{error}</p><button className="mc-link" onClick={refresh}>Retry report</button></section>}
    {data && next && <>
      <PaperSummary data={data}/>
      <section className="is-card pp-next" aria-label="Recommended next step">
        <span className="is-tile sky"><Compass aria-hidden="true"/></span>
        <div><div className="is-kicker">Next step</div><h3>{next.title}</h3>
          {next.description && <p>{next.description}</p>}</div>
        <div className="is-actions"><button className="is-primary" onClick={() => {
          if (next.route) return onNavigate(next.route);
          setFilter(next.filter ?? 'All');
          review.current?.focus({ preventScroll: true });
          review.current?.scrollIntoView({ block: 'center' });
        }}>{next.label}<ArrowRight size={16} aria-hidden="true"/></button></div>
      </section>
      <section className="is-card">
        <div className="mc-list-head"><h2>Answer review</h2>
          <select ref={review} aria-label="Filter answers" value={filter} onChange={e => setFilter(e.target.value)}>
            {['All','Wrong','Skipped','Correct'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        {data.rows.length !== data.totalQuestions && <p>Some question details are unavailable.</p>}
        {!rows?.length && <p className="pp-space">No questions in this view.</p>}
        {rows?.map(a => <details key={a.question_id} className="pp-detail">
          <summary>
            <span className="pp-question-label">Q{a.question_order} · {a.subject}
              {a.level && <small data-level={a.level}>{a.level}</small>}
            </span>
            <span data-status={a.status}>{a.status}</span><ChevronDown size={16} aria-hidden="true"/>
          </summary>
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
