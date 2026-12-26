import { useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Clock3, Compass, Minus, Timer, X } from 'lucide-react';
import { AnswerReview } from './AnswerReview';
import { feedbackFor, scoreOf, timeLabel, type Counts, type Filters, type ReviewedQuestion } from './reportData';
import './resultReport.css';

type OpenReview = (filters: Filters) => void;
export type Recommendation = { title: string; detail?: string; label: string; run: (open: OpenReview) => void };
export type ReportSections = (open: OpenReview) => Record<string, ReactNode>;

function Scorecard({ counts, open }: { counts: Counts; open: OpenReview }) {
  const stats = scoreOf(counts);
  const items = [
    { name: 'Correct', n: counts.correct, marks: '+' + stats.earned, icon: Check },
    { name: 'Wrong', n: counts.wrong, marks: counts.wrong ? '−' + counts.wrong : '0', icon: X },
    { name: 'Skipped', n: counts.skipped, marks: '0', icon: Minus },
  ] as const;
  return <section className="rr-summary" aria-label="Score and accuracy">
    <div className="rr-blue">
      <div><h2>IAT score</h2><strong>{stats.marks} <small>/ {stats.maximum}</small></strong>
        <span>{stats.coverage}% coverage</span></div>
      <div className="rr-ring">
        <svg aria-hidden="true" viewBox="0 0 110 110">
          <circle cx="55" cy="55" r="50" stroke="currentColor" opacity=".22"/>
          {!!stats.percent && <circle cx="55" cy="55" r="50" stroke="currentColor" strokeLinecap="round"
            pathLength="100" strokeDasharray={stats.percent + ' 100'} transform="rotate(-90 55 55)"/>}
        </svg>
        <b>{stats.accuracy}</b>Accuracy
      </div>
    </div>
    <div className="rr-split">
      <div className="rr-row"><h2>{stats.answered} of {stats.total} attempted</h2>
        <div className="rr-times">
          <span><Clock3/>{timeLabel(counts.totalTimeSeconds)} total</span>
          <span title="Total time divided by attempted questions"><Timer/>{timeLabel(stats.averageSeconds)} avg. per answer</span>
        </div>
      </div>
      <div className="rr-bar" aria-hidden="true">
        {items.map(i => i.n > 0 && <i key={i.name} data-state={i.name} style={{flex: i.n}}/>)}
      </div>
      <div className="rr-counts">
        {items.map(({ name, n, marks, icon: Icon }) =>
          <button key={name} data-state={name} aria-label={`Review ${n} ${name.toLowerCase()} questions, ${marks} marks`}
            disabled={!n} onClick={() => open({ status: name })}>
            <span><Icon size={14}/>{name}</span>
            <div><b>{n}</b><small>{marks} {n === 1 && name === 'Wrong' ? 'mark' : 'marks'}</small><ChevronRight size={16}/></div>
          </button>)}
      </div>
    </div>
  </section>;
}

type Props = {
  type: string; title: string; back: string; onBack: () => void; actions: ReactNode;
  counts: Counts; questions: ReviewedQuestion[]; next?: Recommendation; notice?: ReactNode;
  sections?: ReportSections; className?: string; analysisLoading?: boolean;
};

export function ResultReport({
  type, title, back, onBack, actions, counts, questions, next, notice, sections, className, analysisLoading = false,
}: Props) {
  const [filters, change] = useState<Filters>({});
  const [view, setView] = useState(sections ? 'Overview' : 'Solutions');
  const content = useRef<HTMLDivElement>(null);
  const open = (filter: Filters) => {
    change(filter);
    setView('Solutions');
    requestAnimationFrame(() => {
      content.current?.focus({ preventScroll: true });
      content.current?.scrollIntoView({ block: 'start' });
    });
  };
  const panels = sections?.(open);
  const firstMiss = questions.find(q => q.status === 'Wrong') ?? questions.find(q => q.status === 'Skipped');
  const advice = next ?? (analysisLoading ? undefined : firstMiss ? {
    title: `Revisit question ${firstMiss.number} in ${firstMiss.subject}`,
    label: firstMiss.status === 'Wrong' ? 'Review mistakes' : 'Review skipped',
    run: () => open({ status: firstMiss.status }),
  } : undefined);
  return <div className={'is-home rr-page ' + (className ?? '')}>
    <div className="rr-heading">
      <button className="rr-link" onClick={onBack}><ArrowLeft/>{back}</button>
      <div className="rr-row"><div>
        <div className="rr-kicker">{type} result</div><h1>{title}</h1>
      </div><div className="rr-buttons">{actions}</div></div>
    </div>
    {notice}
    <Scorecard counts={counts} open={open}/>
    <section className="rr-guide" aria-label="Recommended next step" aria-busy={analysisLoading && !next}>
      <span className="rr-icon"><Compass/></span>
      <div><h2>{analysisLoading && !next ? 'Analysing your mock performance…' : (advice?.title ?? 'Your performance')}</h2>
        <p>{analysisLoading && !next
          ? 'Evaluating your accuracy, mistakes, and paper coverage to build your recovery recommendation.'
          : feedbackFor(counts)}</p>
        {!(analysisLoading && !next) && advice?.detail && <p>{advice.detail}</p>}
      </div>
      {!(analysisLoading && !next) && advice && (
        <button className="rr-btn rr-primary" onClick={() => advice.run(open)}>{advice.label}<ArrowRight/></button>
      )}
    </section>
    <div className="rr-content" ref={content} tabIndex={-1}>
      {panels && <div className="rr-nav" role="group" aria-label="Report sections">
        {Object.keys(panels).map(label => <button key={label} aria-pressed={view === label} onClick={() => setView(label)}>{label}</button>)}
      </div>}
      {view === 'Solutions' ? <AnswerReview questions={questions} filters={filters} change={change}/> : panels?.[view]}
    </div>
  </div>;
}
