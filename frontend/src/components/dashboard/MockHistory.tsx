import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, CircleCheck, LockKeyhole, Play, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { filters, formatTime, matches, numberOf, titleOf, accuracy, type Entry, type Paper } from './mockLibrary';

interface Props {
  rows: Paper[];
  history: Entry[];
  past: boolean;
  start: (paper: Paper) => void;
  review: (row: Entry) => void;
  busy: boolean;
  known: boolean;
  syncing?: boolean;
  library: () => void;
}
const pageSize = 7;
export function MockHistory({ rows, history, past, start, review, busy, known, syncing, library }: Props) {
  const [status, setStatus] = useState(filters[0]);
  const [query, setQuery] = useState('');
  const [pageIndex, setPage] = useState(0);
  function reset() { setStatus(filters[0]); setQuery(''); setPage(0); }
  const filtered = rows.filter(row => matches(row, query, past ? filters[0] : status));
  const attempts = history.filter(a => filtered.some(row => row.mock.id === a.mockId));
  const count = past ? attempts.length : filtered.length;
  const pages = Math.ceil(count / pageSize);
  const page = Math.min(pageIndex, Math.max(pages - 1, 0));
  const from = page * pageSize;
  const show = (index: number) => {
    setPage(index);
    document.getElementById('mc-tabs')?.scrollIntoView({ block: 'start' });
  };
  return (
    <section className="is-card mc-list">
      <div className="mc-list-head">
        <h2>{past ? 'Test history' : 'Full-length mocks'}<span className="mc-count">{count}</span></h2>
        <div className="mc-controls">
          <label className="mc-search">
            <Search size={17}/>
            <input type="search" placeholder="Search mocks" value={query} aria-label="Search by mock number or difficulty"
              onChange={e => { setQuery(e.target.value); setPage(0); }}/>
          </label>
          {!past && <label className="mc-filter"><SlidersHorizontal size={15}/>
            <select aria-label="Filter mocks" value={status} onChange={e => { setStatus(e.target.value); setPage(0); }}>
              {filters.map(f => <option key={f}>{f}</option>)}
            </select>
          </label>}
        </div>
      </div>
      {past && !!history.length && <p className="mc-note">Full-length attempts, newest first. Marks include negative marking.</p>}
      {count === 0 && <div className="mc-empty" role="status">
        {past && !history.length ? <>
          <h3>{syncing ? 'Loading your test history…' : known ? 'Your first result will appear here' : 'Waiting for your test history'}</h3>
          {!syncing && <button className="mc-link" onClick={library}>Browse full mocks<ArrowRight size={15}/></button>}
        </> : <><h3>No matching mocks</h3><button className="mc-link" onClick={reset}><X size={15}/>Clear filters</button></>}
      </div>}
      {past ? attempts.slice(from, from + pageSize).map(attempt => (
        <button className="mc-attempt mc-line" key={attempt.id} onClick={() => review(attempt)}>
          <span className="mc-number">{numberOf(attempt.mockId)}</span>
          <span className="mc-name"><strong>{titleOf(attempt.mockId)}</strong>
            <small>{new Date(attempt.completedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              {attempt.device && ' · On this device'}</small>
          </span>
          <span className="mc-result">{attempt.marks} / 240<small>{accuracy(attempt)} accuracy</small></span>
          <ChevronRight size={17}/>
        </button>
      )) : filtered.slice(from, from + pageSize).map(row => {
        const { mock, draft, locked, attempts: tried, best } = row;
        const label = locked ? 'Pro' : draft ? 'Resume' : tried.length ? 'Retake' : 'Start';
        const Icon = locked ? LockKeyhole : draft ? Play : tried.length ? RotateCcw : ArrowRight;
        return (
          <div key={mock.id} className="mc-line mc-paper">
            <span className={'mc-number' + (draft ? ' mc-running' : tried.length ? ' mc-done' : '')}>
              {draft ? <Play size={17}/> : tried.length ? <CircleCheck size={21}/> : numberOf(mock.id)}
            </span>
            <div className="mc-name">
              <h3>{titleOf(mock.id)}{mock.id === 'IAT_FULL_01' && <span className="mc-free">Free</span>}</h3>
              <small>{draft ? formatTime(draft.timeLeft) + ' left · ' + Object.keys(draft.selectedAnswers).length + ' answered' :
                mock.questions + ' questions · ' + mock.duration + ' min · ' + mock.difficulty}</small>
              {tried.length > 0 && <button className="mc-inline" onClick={() => review(tried[0])}>Best {best}/240 · Latest report</button>}
            </div>
            {tried.length > 0 && <button className="mc-best" aria-label={'Latest report for ' + titleOf(mock.id)}
              onClick={() => review(tried[0])}>Best {best}/240<small>Latest report<ChevronRight size={13}/></small></button>}
            <button className={'mc-launch' + (locked ? ' mc-pro' : '')} disabled={busy} onClick={() => start(row)}
              aria-label={(locked ? 'View Pro Pass for' : label) + ' ' + titleOf(mock.id)}>
              {label}<Icon size={15}/>
            </button>
          </div>
        );
      })}
      {pages > 1 && <div className="mc-pagination">
        <span aria-live="polite">{from + 1}–{Math.min(count, from + pageSize)} of {count}</span>
        <button aria-label="Previous page" disabled={page === 0} onClick={() => show(page - 1)}><ChevronLeft size={18}/></button>
        <span>Page {page + 1} of {pages}</span>
        <button aria-label="Next page" disabled={page + 1 >= pages} onClick={() => show(page + 1)}><ChevronRight size={18}/></button>
      </div>}
    </section>
  );
}
