import { useCallback } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { CanonicalStudentAction } from '../../hooks/useStudentActionPlan';
import { useStudentResource } from '../../hooks/useStudentResource';
import { difficultyLabel, parseResult } from './pyqData';
import { ResultReport, type Recommendation } from './ResultReport';

type Props = { id: string; onNavigate: (view: string) => void; nextAction?: CanonicalStudentAction };

export function PYQResults({ id, onNavigate, nextAction }: Props) {
  const parse = useCallback((input: unknown) => parseResult(input, id), [id]);
  const { data, error, loading, refresh } = useStudentResource('/api/mock/attempts/' + encodeURIComponent(id), parse);
  const back = () => onNavigate('pyqs:history');
  const status = <>
    {loading && <p role="status">Loading report…</p>}
    {error && <section className="is-card" role="alert"><p>{error}</p><button className="mc-link" onClick={refresh}>Retry report</button></section>}
  </>;
  if (!data) return <div className="is-home mc-page">
    <button className="mc-link" onClick={back}><ArrowLeft size={16}/>PYQ history</button>{status}
  </div>;
  let next: Recommendation | undefined;
  if (nextAction?.route && nextAction.title && nextAction.type !== 'NO_ACTION' && nextAction.state !== 'COMPLETED') {
    next = { title: nextAction.title, detail: nextAction.description, label: nextAction.ctaLabel || 'Continue',
      run: () => onNavigate(nextAction.route === '/mock-tests' ? 'mock_tests' : nextAction.route) };
  } else if ((!data.wrong && !data.skipped) || !data.rows.length) {
    next = { title: 'Try another IAT paper', label: 'Choose a paper', run: () => onNavigate('pyqs') };
  }
  return <ResultReport type="Previous paper" title={data.mockTitle} counts={data} className="pp-report"
    back="PYQ history" onBack={back} next={next}
    notice={<>{status}{data.rows.length !== data.totalQuestions && <p role="status">Some question details are unavailable.</p>}</>}
    actions={<button className="rr-btn" onClick={() => onNavigate('analytics')}>Performance<ArrowUpRight/></button>}
    questions={data.rows.map(a => ({
      number: a.question_order, subject: a.subject, question: a.question, image: a.image ?? undefined, options: a.options,
      selected: a.selected_answer, answer: a.correct_answer, explanation: a.explanation, difficulty: difficultyLabel(a),
      seconds: a.time_taken_seconds, status: a.selected_answer === -1 ? 'Skipped' : a.is_correct ? 'Correct' : 'Wrong',
    }))}/>;
}
