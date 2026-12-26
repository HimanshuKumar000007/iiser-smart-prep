import { useState } from 'react';
import { ArrowUpRight, BookOpen, ChevronRight, RotateCcw } from 'lucide-react';
import type { MockTestIndex } from '../../data/mockTests';
import { LESSONS_DATA, freeLessonIds } from '../../data/lessons';
import { useMockResultAnalysis, type MockResultAnalysisData as Analysis } from '../../hooks/useMockResultAnalysis';
import { titleOf } from './mockLibrary';
import { ResultReport, type Recommendation, type ReportSections } from './ResultReport';
import { groupResults, scoreOf, timeLabel, type ReviewedQuestion } from './reportData';

interface MockTestResultsProps {
  mockTest: MockTestIndex;
  submissionResult: {
    success: boolean; score: number; totalQuestions: number; accuracy: number; correct: number;
    wrong: number; skipped: number; totalTimeSeconds: number; averageTimeSeconds: number; mockResultId?: string;
  };
  selectedAnswers: Record<string, number>;
  questionTimes: Record<string, number>;
  canRevise: boolean;
  onReview: () => void;
  onRetake: () => void;
  onClose: () => void;
  onNext: () => void;
  onNavigate: (view: string) => void;
}

type Drill = Parameters<ReportSections>[0];
type BreakdownProps = { rows: ReviewedQuestion[]; open: Drill; data?: Analysis };
const words = (s: string) => s.toLowerCase().replaceAll('_', ' ').replace(/^./, c => c.toUpperCase());

function Breakdown({ rows, open, group = 'subject' }: BreakdownProps & { group?: 'subject' | 'difficulty' }) {
  return <section className="rr-box rr-groups">
    <div className="rr-row"><h2>{group === 'subject' ? 'By subject' : 'By difficulty'}</h2><small>Accuracy</small></div>
    {groupResults(rows, group).map(item => {
      const { answered, total, accuracy, percent } = scoreOf({ ...item, totalTimeSeconds: 0 });
      return <button key={item.name} onClick={() => open({ [group]: item.name })}>
        <div><div className="rr-row"><b>{item.name}</b><strong>{accuracy}</strong></div>
          <div className="rr-track"><i style={{width: (percent ?? 0) + '%'}}/></div>
          <small>{item.correct} correct · {answered} attempted · {total} questions</small>
        </div><ChevronRight size={16}/>
      </button>;
    })}
  </section>;
}

function Overview({ rows, open, data }: BreakdownProps) {
  const ready = data?.iiserReadiness;
  return <>
    <div className="rr-columns">
      <Breakdown rows={rows} open={open}/>
      {ready ? <section className="rr-box rr-ready">
        <div className="rr-row"><h2>Mock readiness</h2>
          {ready.readinessScore != null && <strong>{ready.readinessScore}<small> / 100</small></strong>}
        </div>
        <h3>{words(ready.readinessLevel)}</h3>
        <p>{ready.summary}</p>
        <small>
          {ready.confidenceLabel ?? `${words(ready.confidence)} confidence`} · {data.summary.answeredQuestions} attempted ({data.summary.coverage ?? ready.coverage ?? 0}% coverage)
        </small>
        {ready.nextMilestone && <div className="rr-milestone"><b>Next milestone</b><p>{ready.nextMilestone}</p></div>}
        {!!ready.factors.length && <details><summary>Readiness factors</summary>
          {ready.factors.map(f => <div key={f.factor}><b>{words(f.factor)} · {words(f.status)}</b><p>{f.message}</p></div>)}
        </details>}
      </section> : <Breakdown rows={rows} group="difficulty" open={open}/>}
    </div>
    {data && <section className="rr-box rr-insights">
      <h2>{data.performance.title}</h2><p>{data.performance.message}</p>
      {!!data.insights.length && <ul>{data.insights.map((i, n) => <li key={n}>{i.text}</li>)}</ul>}
      <details><summary>How we assessed this attempt</summary>
        <p>{data.dynamicSummary}</p><p>{words(data.evidence.state)} evidence · {data.evidence.message}</p>
        <p>{data.recommendedAction.selectionExplanation}</p>
      </details>
    </section>}
  </>;
}

function Performance({ rows, open, data, revise }: BreakdownProps & { revise?: (id: string) => void }) {
  const [all, setAll] = useState(false);
  const chapters = groupResults(rows, 'chapter');
  const priorities = new Map(data?.chapterBreakdown.map((c, i) => [c.chapterTitle, i]));
  if (data) chapters.sort((a, b) => (priorities.get(a.name) ?? chapters.length) - (priorities.get(b.name) ?? chapters.length));
  return <>
    <div className="rr-columns"><Breakdown rows={rows} open={open}/><Breakdown rows={rows} group="difficulty" open={open}/></div>
    {!!chapters.length && <section className="rr-box rr-chapters">
      <div className="rr-row"><h2>Chapter performance</h2>
        {chapters.length > 5 && <button className="rr-link" onClick={() => setAll(!all)}>{all ? 'Show less' : 'Show all ' + chapters.length}</button>}
      </div>
      {chapters.slice(0, all ? undefined : 5).map(item => {
        const info = data?.chapterBreakdown[priorities.get(item.name) ?? -1];
        const { accuracy, answered } = scoreOf({ ...item, totalTimeSeconds: 0 });
        const question = rows.find(q => q.chapter === item.name);
        return <div key={item.name} className="rr-row">
          <button onClick={() => open({ chapter: item.name })}>
            <b>{item.name}</b><small>{question?.subject} · {item.correct} correct · {answered} attempted
              {info && ' · ' + words(info.status)}</small>
          </button>
          <strong>{accuracy}</strong>
          {revise && question?.chapterId
            ? <button className="rr-link" onClick={() => revise(question.chapterId!)}>Revise<ArrowUpRight/></button>
            : <button className="rr-link" onClick={() => open({ chapter: item.name })}>Review<ChevronRight/></button>}
        </div>;
      })}
    </section>}
    <section className="rr-box rr-insights">
      <h2>Mistake analysis</h2>
      {data?.mistakeAnalysis.summaries.length ? <ul>{data.mistakeAnalysis.summaries.map(s => <li key={s}>{s}</li>)}</ul> :
        <p>{rows.some(q => q.status === 'Wrong') ? 'Try the questions you missed again before reading the solutions.' : 'No incorrect answers to review.'}</p>}
      {rows.some(q => q.status === 'Wrong') && <button className="rr-link" onClick={() => open({status:'Wrong'})}>Review mistakes<ChevronRight/></button>}
    </section>
  </>;
}

function Pace({ rows, data, open }: BreakdownProps) {
  const times = data?.timeAnalysis;
  const max = Math.max(1, ...rows.map(q => q.seconds ?? 0));
  const stats = times && [
    ['Total time', timeLabel(times.totalTimeSeconds)], ['Average', timeLabel(times.averageAnsweredTimeSeconds)],
    ['Fastest', timeLabel(times.fastestAnsweredTimeSeconds)], ['Slowest', timeLabel(times.slowestAnsweredTimeSeconds)],
    ['Median', timeLabel(times.medianAnsweredTime)], ['75th percentile', timeLabel(times.p75AnsweredTime)],
    ['90th percentile', timeLabel(times.p90AnsweredTime)], [times.outlierThreshold == null ? 'Slow questions' : 'Over ' + timeLabel(times.outlierThreshold), times.outlierThreshold == null ? '—' : times.outlierQuestionCount],
  ];
  return <section className="rr-box">
    <div className="rr-row"><h2>Time per question</h2>
      <button className="rr-link" onClick={() => open({ order: 'slowest' })}>Review slowest<ChevronRight/></button>
    </div>
    <p>Select a bar to open that question. The tallest bar represents {timeLabel(max)}.</p>
    <div className="rr-timeline">{rows.map(q => {
      const label = `Q${q.number} · ${timeLabel(q.seconds)} · ${q.status}`;
      return <button key={q.number} onClick={() => open({ number: q.number })} aria-label={label} title={label} data-state={q.status}>
        <i style={{height: (q.seconds || 0) / max * 100 + '%'}}/>
        <small>{q.number}</small>
      </button>;
    })}</div>
    <div className="rr-legend">{['Correct','Wrong','Skipped'].map(s => <span key={s} data-state={s}>{s}</span>)}</div>
    {stats && <dl className="rr-pace">{stats.map(([label, value]) =>
      <div key={label}><dt>{label}</dt><dd>{value ?? '—'}</dd></div>)}</dl>}
  </section>;
}

function Progress({ history }: { history?: Analysis['historicalComparison'] }) {
  const pct = (v: number | null | undefined) => v == null ? '—' : v + '%';
  const fmtMarks = (h?: { marks?: number; maxMarks?: number; score?: number } | null) =>
    h?.marks != null ? `${h.marks} / ${h.maxMarks ?? 240}` : '—';

  const hasBaseline = Boolean(history?.baselineEstablished || history?.currentMock);
  const hasMultipleMocks = Boolean(history?.hasComparison && history?.previousMock);

  return <section className="rr-box rr-progress">
    <h2>Full mock comparison</h2>
    {!hasBaseline ? (
      <p>Previous attempts are unavailable for this report.</p>
    ) : !hasMultipleMocks ? <>
      <p><strong>{history?.trendLabel || 'Baseline established'}</strong> · This is your first recorded full mock. Previous attempt comparison will appear after your second full mock.</p>
      <div role="region" tabIndex={0} aria-label="First full mock baseline">
        <table>
          <thead><tr><th>Attempt</th><th>Marks</th><th>Correct</th><th>Accuracy</th><th>Coverage</th><th>Duration</th></tr></thead>
          <tbody>
            <tr>
              <th scope="row">This mock</th>
              <td>{fmtMarks(history?.currentMock)}</td>
              <td>{history?.currentMock?.score ?? '—'}</td>
              <td>{pct(history?.currentMock?.accuracy)}</td>
              <td>{pct(history?.currentMock?.coverage)}</td>
              <td>{timeLabel(history?.currentMock?.totalTimeSeconds)}</td>
            </tr>
            <tr>
              <th scope="row">Previous</th>
              <td>—</td><td>—</td><td>—</td><td>—</td><td>Unavailable</td>
            </tr>
            <tr>
              <th scope="row">Personal best</th>
              <td>{fmtMarks(history?.personalBest ?? history?.currentMock)}</td>
              <td>{(history?.personalBest ?? history?.currentMock)?.score ?? '—'}</td>
              <td>{pct((history?.personalBest ?? history?.currentMock)?.accuracy)}</td>
              <td>{pct((history?.personalBest ?? history?.currentMock)?.coverage)}</td>
              <td>{timeLabel((history?.personalBest ?? history?.currentMock)?.totalTimeSeconds)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </> : <>
      <p>Trend · {history?.trendLabel || words(history!.trend)}</p>
      <div role="region" tabIndex={0} aria-label="Compare attempts">
        <table>
          <thead><tr><th>Attempt</th><th>Marks</th><th>Correct</th><th>Accuracy</th><th>Coverage</th><th>Duration</th></tr></thead>
          <tbody>{[history!.currentMock, history!.previousMock, history!.personalBest, history!.rollingAverage].map((h, i) =>
            <tr key={i}><th scope="row">{['This mock','Previous','Personal best','Rolling average'][i]}</th>
              <td>{fmtMarks(h)}</td>
              <td>{h?.score ?? '—'}</td>
              <td>{pct(h?.accuracy ?? null)}</td>
              <td>{pct(h?.coverage ?? null)}</td>
              <td>{timeLabel(h?.totalTimeSeconds)}</td>
            </tr>)}</tbody>
        </table>
      </div>
    </>}
  </section>;
}

export function MockTestResults({
  mockTest, submissionResult, selectedAnswers, questionTimes, canRevise, onReview, onRetake, onNext, onClose, onNavigate,
}: MockTestResultsProps) {
  const id = submissionResult.mockResultId ?? '';
  const local = !id || id.startsWith('local_');
  const { data: report, loading, retry } = useMockResultAnalysis(local ? '' : id);
  const data = report?.success && report.hasData && report.result?.mockId === mockTest.id &&
    String(report.result.resultId) === id && Array.isArray(report.questionAnalysis) ? report : undefined;
  const attempts = new Map(data?.questionAnalysis.map(a => [String(a.questionId), a]));
  const rows = mockTest.data.questions.map((q, i): ReviewedQuestion => {
    const a = attempts.get(String(q.id));
    const selected = a?.selectedAnswer ?? selectedAnswers[q.id] ?? -1;
    const answer = a?.correctAnswer ?? q.correct;
    const lesson = LESSONS_DATA.find(l => l.id === q.chapterId);
    const chapter = a?.chapterTitle && a.chapterTitle !== 'General' ? a.chapterTitle :
      lesson?.title ?? (q.chapterId && words(q.chapterId.replace(/^(phy|math|chem|bio)_/, '')));
    return {
      number: i + 1, question: q.question, options: q.options, explanation: q.explanation, image: q.image,
      subject: q.subject, difficulty: q.difficulty, chapter,
      chapterId: lesson && (canRevise || freeLessonIds.has(lesson.id)) ? lesson.id : undefined,
      rawChapterId: q.chapterId ?? lesson?.id,
      topicId: a?.topicId ?? q.topicId ?? null,
      rawQuestionId: q.id,
      sourceAssessmentId: id || undefined,
      selected, answer,
      seconds: a?.timeTakenSeconds ?? questionTimes[q.id] ?? 0,
      status: selected === -1 ? 'Skipped' : selected === answer ? 'Correct' : 'Wrong',
    };
  });
  const revise = (chapter: string) => onNavigate('/smart-lessons/' + chapter);
  const rec = data?.recommendedAction;
  let next: Recommendation | undefined;
  if (rec) {
    const chapter = rec.chapterId;
    if (rec.actionType === 'REVISE_CHAPTER') {
      const target = rows.find(q => (chapter && q.chapterId === chapter) || q.chapter === rec.chapterTitle);
      if (target?.chapter) {
        const topic = target.chapter;
        const lesson = target.chapterId;
        const group = rows.filter(q => q.chapter === topic);
        const missed = group.filter(q => q.status === 'Wrong').length;
        next = {
          title: 'Revisit ' + topic,
          detail: missed ? `You missed ${missed} of ${group.length} questions in this chapter.` : rec.description,
          label: lesson ? 'Start revision' : 'Review chapter',
          run: open => lesson ? revise(lesson) : open({ chapter: topic }),
        };
      }
    } else if (rec.actionType === 'REVIEW_MOCK_MISTAKES') {
      next = {
        title: rec.title,
        detail: rec.description,
        label: rec.ctaText || 'Review mistakes',
        run: open => open({ status: 'Wrong' }),
      };
    } else if (rec.actionType === 'EXPAND_COVERAGE') {
      next = {
        title: rec.title,
        detail: rec.description,
        label: rec.ctaText || 'Review skipped',
        run: open => open({ status: 'Skipped' }),
      };
    } else {
      const another = rec.actionType === 'TAKE_NEXT_MOCK';
      next = { title: rec.title, detail: rec.description, label: another ? 'Choose next mock' : rec.ctaText,
        run: another ? onNext : onRetake };
    }
  }
  return <ResultReport type="Full mock" title={titleOf(mockTest.id)} className="mc-report"
    counts={submissionResult} questions={rows} next={next} back="Back to mocks" onBack={onClose}
    analysisLoading={!local && !data && loading}
    notice={!data && <p role="status">{local ? 'This result hasn’t synced to your account.' : loading ?
      'Loading detailed analysis…' : <>Showing your saved answers. <button className="rr-link" onClick={retry}>Retry detailed analysis</button></>}</p>}
    actions={<>
      <button className="rr-btn" onClick={onRetake}><RotateCcw/>Retake Mock</button>
      <button className="rr-btn" onClick={onReview}><BookOpen/>Review Mock</button>
    </>}
    sections={open => ({
      Overview: <Overview rows={rows} data={data} open={open}/>,
      Performance: <Performance rows={rows} data={data} open={open} revise={revise}/>,
      Pace: <Pace rows={rows} data={data} open={open}/>,
      Solutions: null,
      Progress: <Progress history={data?.historicalComparison}/>,
    })}/>;
}
