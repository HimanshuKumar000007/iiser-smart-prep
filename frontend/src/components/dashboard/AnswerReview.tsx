import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Lightbulb, RotateCcw, X } from 'lucide-react';
import { PaperText } from './PYQPlayer';
import { selectQuestions, timeLabel, type Filters, type ReviewedQuestion } from './reportData';

function Solution({ row }: { row: ReviewedQuestion }) {
  const [retry, setRetry] = useState(false);
  const [choice, setChoice] = useState<number>();
  const reveal = !retry || choice != null;
  if (!row.options.length) return <p role="status">This archived question is unavailable.</p>;
  return <>
    <div className="rr-stem"><PaperText text={row.question}/>
      {row.image && <img src={row.image} alt="Question diagram" referrerPolicy="no-referrer"/>}
    </div>
    <div className="rr-tools">
      {retry && <span role="status">{choice == null ? 'Choose an answer. Your score stays the same.' :
        choice === row.answer ? 'Correct on retry.' : 'Check the explanation below.'}</span>}
      <button className="rr-link" onClick={() => { setRetry(!retry); setChoice(undefined); }}>
        <RotateCcw size={15}/>{retry ? 'Original answer' : 'Try again'}
      </button>
    </div>
    <div className="rr-options">{row.options.map((option, i) => {
      const selected = i === (retry ? choice : row.selected);
      const correct = i === row.answer;
      const content = <><b>{String.fromCharCode(65 + i)}</b><div><PaperText text={option}/></div></>;
      if (!reveal) return <button key={i} onClick={() => setChoice(i)}>{content}</button>;
      return <div key={i} data-state={correct ? 'Correct' : selected ? 'Wrong' : undefined}>
        {content}
        {(correct || selected) && <span>{correct ? <Check size={16}/> : <X size={16}/>}
          {selected ? (retry ? 'Your retry' : 'Your answer') + (correct ? ' · Correct' : '') : 'Correct answer'}</span>}
      </div>;
    })}</div>
    {reveal && row.explanation && <div className="rr-explanation">
      <h4><Lightbulb size={17}/>Explanation</h4><PaperText text={row.explanation}/>
    </div>}
  </>;
}

export function AnswerReview({ questions, filters, change }: {
  questions: ReviewedQuestion[]; filters: Filters; change: (filters: Filters) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const rows = selectQuestions(questions, filters);
  const current = Math.max(0, rows.findIndex(r => r.number === filters.number));
  const row = rows[current];
  const jump = (index: number) => {
    if (!rows[index]) return;
    change({ ...filters, number: rows[index].number });
    const node = panel.current;
    if (node && (node.getBoundingClientRect().top < 65 || node.getBoundingClientRect().top > window.innerHeight * .45)) {
      node.scrollIntoView({ block: 'start' });
    }
  };
  const fields = ['subject','difficulty','chapter'] as const;
  const timed = questions.some(q => q.seconds != null);
  return <section className="rr-box rr-review" aria-label="Answer review">
    <div className="rr-row"><h2>Answer review <small>{rows.length} of {questions.length}</small></h2>
      {Object.keys(filters).some(k => k !== 'number' && filters[k as keyof Filters]) &&
        <button className="rr-link" onClick={() => change({})}>Clear filters</button>}
    </div>
    <div className="rr-filters">
      <select aria-label="Filter answers" value={filters.status ?? ''} onChange={e => change({ ...filters, number: undefined, status: e.target.value as Filters['status'] })}>
        <option value="">All answers</option><option>Correct</option><option>Wrong</option><option>Skipped</option>
      </select>
      {fields.map(key => {
        const values = [...new Set(questions.map(q => q[key]).filter(Boolean))];
        if (values.length < 2) return null;
        return <select key={key} aria-label={'Filter by ' + key} value={filters[key] ?? ''}
          onChange={e => change({ ...filters, number: undefined, [key]: e.target.value })}>
          <option value="">All {key === 'difficulty' ? 'levels' : key + 's'}</option>
          {values.map(value => <option key={value}>{value}</option>)}
        </select>;
      })}
      {timed && <select aria-label="Sort questions" value={filters.order ?? ''} onChange={e => change({ ...filters, number: undefined, order: e.target.value as Filters['order'] })}>
        <option value="">Paper order</option><option value="slowest">Slowest first</option><option value="fastest">Fastest first</option>
      </select>}
    </div>
    {!row ? <p role="status">No questions match these filters.</p> :
      <div className="rr-inspect">
        <div className="rr-map">
          <button className="rr-toggle" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            Jump to question · {current + 1} of {rows.length} <ChevronDown size={16}/>
          </button>
          <h3>Question map</h3>
          <div className="rr-grid" data-expanded={expanded} data-size={rows.length}>
            {rows.map((q, index) => <button key={q.number} data-state={q.status} aria-current={index === current ? 'true' : undefined}
              aria-label={'Question ' + q.number + ', ' + q.status} onClick={() => { setExpanded(false); jump(index); }}>{q.number}</button>)}
          </div>
        </div>
        <article ref={panel}>
          <div className="rr-row">
            <h3 aria-live="polite">Q{row.number} · {row.subject} <span data-state={row.status}>{row.status}</span></h3>
            <div className="rr-buttons">
              <button aria-label="Previous question" className="rr-btn" disabled={!current} onClick={() => jump(current - 1)}><ArrowLeft/></button>
              <button aria-label="Next question" className="rr-btn" disabled={current === rows.length - 1} onClick={() => jump(current + 1)}><ArrowRight/></button>
            </div>
          </div>
          <p className="rr-meta">
            {row.difficulty && <span>{row.difficulty}</span>}
            {[row.chapter, row.seconds != null && timeLabel(row.seconds)].filter(Boolean).join(' · ')}
          </p>
          <Solution key={row.number} row={row}/>
        </article>
      </div>}
  </section>;
}
