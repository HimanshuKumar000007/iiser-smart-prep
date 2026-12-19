import { createElement, memo, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Clock3, Flag, Grid2X2, X } from 'lucide-react';
import { formatTime } from './mockLibrary';
import { MockDialog } from './QuickMockModal';
import { postSession, type Session } from './pyqData';

// Render the paper's scientific notation, tables and hosted figures without copying arbitrary markup or attributes.
const allowed = new Set(['br', 'b', 'i', 'strong', 'em', 'sub', 'sup', 'table', 'thead', 'tbody', 'tr', 'td', 'th']);
export const PaperText = memo(function PaperText({ text }: { text: string }) {
  if (!/[<&]/.test(text)) return <>{text}</>;
  const template = document.createElement('template');
  template.innerHTML = text;
  const render = (node: Node, key: number): ReactNode => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent;
    if (!(node instanceof Element)) return null;
    const tag = node.localName;
    if (tag === 'img') {
      const src = node.getAttribute('src') ?? '';
      return src.startsWith('https://res.cloudinary.com/dhb8qmnxt/image/upload/') ?
        <img key={key} src={src} alt={node.getAttribute('alt') || 'Question figure'} referrerPolicy="no-referrer"/> : null;
    }
    if (!allowed.has(tag)) return node.textContent;
    return createElement(tag, { key }, tag === 'br' ? undefined : Array.from(node.childNodes, render));
  };
  return <>{Array.from(template.content.childNodes, render)}</>;
});

type Props = { session: Session; exit: () => void; review: (key: string) => void };
export function PYQPlayer({ session, exit, review }: Props) {
  const { questions, selection, timed, sessionId } = session;
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>(() => questions.map(() => -1));
  const [flags, setFlags] = useState<boolean[]>(() => questions.map(() => false));
  const [popup, setPopup] = useState<'submit' | 'exit' | 'jump'>();
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [owner] = useState(() => localStorage.getItem('IAT_TOKEN'));
  const [start] = useState(Date.now);
  const limit = questions.length * 90;
  const end = timed ? start + limit * 1000 : Infinity;
  const lastMove = useRef(start);
  const durations = useRef(questions.map(() => 0));
  const payload = useRef<object | null>(null);
  const saving = useRef(false);
  const answered = answers.filter(i => i >= 0).length;
  const q = questions[index];
  const move = (i: number) => {
    const now = Date.now();
    if (now >= end || payload.current) return;
    durations.current[index] += now - lastMove.current;
    lastMove.current = now;
    setPopup(undefined);
    setIndex(i);
    dialog.current?.scrollTo(0, 0);
  };
  const submit = useCallback(async () => {
    if (saving.current) return;
    saving.current = true;
    setBusy(true);
    setPopup(undefined);
    setError('');
    // A retry replays exactly the same server-issued ID, answers and final times.
    if (!payload.current) {
      const completed = Math.min(end, Date.now());
      durations.current[index] += completed - lastMove.current;
      payload.current = {
        submissionId: sessionId, mockId: selection.id, mockTitle: selection.title,
        startedAt: new Date(start).toISOString(), completedAt: new Date(completed).toISOString(),
        answers: questions.map((item, i) => ({ questionId: item.id, selectedAnswer: answers[i],
          timeTakenSeconds: Math.max(0, Math.round(durations.current[i] / 1000)) })),
      };
    }
    try {
      const result = await postSession('submit', payload.current, owner);
      if (!result?.success || result.mockResultId !== sessionId) throw new Error();
      review(result.mockResultId);
    } catch {
      saving.current = false;
      setBusy(false);
      setError('We couldn’t confirm your submission. Your answers are still here. Check your connection and retry.');
    }
  }, [answers, end, index, owner, questions, review, selection, sessionId, start]);

  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = true; };
    window.addEventListener('beforeunload', warn);
    return () => { node.close(); window.removeEventListener('beforeunload', warn); };
  }, []);
  useEffect(() => {
    if (payload.current) return;
    const tick = () => {
      const now = Date.now();
      setElapsed(Math.max(0, Math.floor((now - start) / 1000)));
      if (now >= end) void submit();
    };
    tick();
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [end, start, submit]);

  return <div className="is-home mc-page">
    <dialog ref={dialog} className="pp-player" aria-label={selection.title} onCancel={e => { e.preventDefault(); if (!busy) setPopup('exit'); }}>
      <header><strong>{selection.title}</strong>
        <span className="pp-clock"><Clock3 size={16}/>{formatTime(timed ? Math.max(limit - elapsed, 0) : elapsed)} {timed ? 'left' : 'elapsed'}</span>
        <button className="is-icon" aria-label="Exit practice" onClick={() => setPopup('exit')} disabled={busy}><X/></button>
      </header>
      <div className="pp-inner">
        {busy || error ? <section className="is-card" role="status">
          <h2>{busy ? 'Saving answers…' : 'Submission pending'}</h2>
          {error && <><p>{error}</p><div className="is-actions">
            <button className="is-primary" onClick={submit}>Retry submission</button>
            <button onClick={() => setPopup('exit')}>Exit</button></div></>}
        </section> : <>
          <div className="mc-list-head">
            <strong aria-live="polite">Question {index + 1} of {questions.length}</strong>
            <button className="mc-link" onClick={() => setPopup('jump')}><Grid2X2 size={16}/>{answered} answered</button>
          </div>
          <progress value={answered} max={questions.length} aria-label="Questions answered"/>
          <section className="is-card">
            <div className="mc-list-head"><span className="mc-meta">{q.subject} · IAT {q.year}</span>
              <button className="mc-link" aria-pressed={flags[index]} onClick={() => setFlags(flags.map((f, i) => i === index ? !f : f))}>
                <Flag size={15} fill={flags[index] ? 'currentColor' : 'none'}/>{flags[index] ? 'Flagged' : 'Flag'}
              </button></div>
            <div className="pp-text" id="pp-question"><PaperText text={q.question}/></div>
            <div role="group" aria-labelledby="pp-question">{q.options.map((option, i) =>
              <button className="pp-answer" key={i} aria-pressed={answers[index] === i} onClick={() => {
                if (Date.now() < end) setAnswers(answers.map((v, j) => j === index ? i : v));
              }}><b>{String.fromCharCode(65+i)}</b><span><PaperText text={option}/></span></button>)}</div>
            <button className="mc-link" disabled={answers[index] < 0} onClick={() => {
              if (Date.now() < end) setAnswers(answers.map((v, i) => i === index ? -1 : v));
            }}>Clear answer</button>
          </section>
          <div className="is-actions">
            <button disabled={!index} onClick={() => move(index - 1)}><ArrowLeft size={15}/>Previous</button>
            {index < questions.length - 1 && <button onClick={() => move(index + 1)}>Next<ArrowRight size={15}/></button>}
            <button className="is-primary" onClick={() => setPopup('submit')}>Submit</button>
          </div>
        </>}
      </div>
      {popup && <MockDialog title={popup === 'jump' ? 'Jump to question' : popup === 'exit' ? 'Leave practice?' : 'Submit this set?'} close={() => setPopup(undefined)}>
        {popup === 'jump' ? <>
          <p>{answered} answered · {flags.filter(Boolean).length} flagged</p>
          <div className="pp-jump">{questions.map((question, i) => <button key={question.id} aria-current={i === index}
            data-done={answers[i] !== -1} aria-label={'Question ' + (i + 1) + (answers[i] !== -1 ? ', answered' : ', unanswered') + (flags[i] ? ', flagged' : '')}
            onClick={() => move(i)}>{i + 1}{flags[i] && <Flag size={10}/>}</button>)}</div>
        </> : <>
          <p>{popup === 'exit' ? 'Unsaved answers will be lost.' : answered + ' answered · ' + (questions.length - answered) + ' skipped · ' + flags.filter(Boolean).length + ' flagged'}</p>
          <div className="is-actions"><button onClick={() => setPopup(undefined)}>Go back</button>
            <button className="is-primary" onClick={popup === 'exit' ? exit : submit}>{popup === 'exit' ? 'Leave' : 'Submit answers'}</button></div>
        </>}
      </MockDialog>}
    </dialog>
  </div>;
}
