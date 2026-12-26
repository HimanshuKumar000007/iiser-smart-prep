import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Lightbulb, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { getApiBase } from '../../lib/utils';
import { invalidateStudentResources } from '../../hooks/useStudentResource';
import { PaperText } from './PYQPlayer';
import { selectQuestions, timeLabel, type Filters, type ReviewedQuestion } from './reportData';

interface PersistedRetryInfo {
  status: string;
  hasGuidedRetryPass?: boolean;
  hasIndependentRecovery?: boolean;
}

interface FreshCheckQuestion {
  id: string;
  question: string;
  options: string[];
  image?: string | null;
  difficulty?: string;
  sourceType?: string;
  verificationToken?: string;
  topicId?: string;
  canonicalConceptId?: string;
}

function Solution({
  row,
  persistedRetry,
  onGuidedRetryRecorded,
}: {
  row: ReviewedQuestion;
  persistedRetry?: PersistedRetryInfo | null;
  onGuidedRetryRecorded?: (key: string, info: PersistedRetryInfo) => void;
}) {
  const [retry, setRetry] = useState(false);
  const [choice, setChoice] = useState<number>();
  const [savingRetry, setSavingRetry] = useState(false);
  const [retryMessage, setRetryMessage] = useState<string | null>(null);
  const [freshLoading, setFreshLoading] = useState(false);
  const [freshError, setFreshError] = useState<string | null>(null);
  const [freshUnavailable, setFreshUnavailable] = useState<string | null>(null);
  const [freshQuestion, setFreshQuestion] = useState<FreshCheckQuestion | null>(null);
  const [freshChoice, setFreshChoice] = useState<number>();
  const [freshResult, setFreshResult] = useState<{
    isCorrect: boolean;
    correctAnswer: number;
    explanation: string;
    message: string;
  } | null>(null);

  const reveal = !retry || choice != null;
  const chapterSlug = row.rawChapterId || row.chapterId || row.chapter || '';
  const topicSlug = row.topicId || chapterSlug;
  const lifecycleKey = `${chapterSlug}::${topicSlug}`;
  const alreadyPassedGuided = Boolean(persistedRetry?.hasGuidedRetryPass || (retry && choice === row.answer));
  const alreadyVerifiedIndep = Boolean(persistedRetry?.hasIndependentRecovery || freshResult?.isCorrect);

  if (!row.options.length) return <p role="status">This archived question is unavailable.</p>;

  async function handleRetrySelect(optIndex: number) {
    setChoice(optIndex);
    const isCorrect = optIndex === row.answer;
    setRetryMessage(
      isCorrect
        ? "Correct on retry! You've reviewed this concept successfully. Answer a fresh question independently to demonstrate recovery."
        : 'Not quite yet — check the step-by-step explanation below and try again.',
    );

    const token = typeof window !== 'undefined' ? localStorage.getItem('IAT_TOKEN') : null;
    if (!token || !chapterSlug) return;

    setSavingRetry(true);
    try {
      const qIdStr = String(row.rawQuestionId ?? row.number);
      const assessId = row.sourceAssessmentId || 'review_session';
      const res = await fetch(`${getApiBase()}/api/recovery/guided-retry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          chapterId: chapterSlug,
          topicId: topicSlug,
          subject: row.subject,
          sourceAssessmentId: row.sourceAssessmentId || null,
          sourceQuestionId: qIdStr,
          selectedAnswer: optIndex,
          isCorrect,
          idempotencyKey: `guided_${assessId}_${qIdStr}_${optIndex}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        if (data.message) setRetryMessage(data.message);
        if (isCorrect && onGuidedRetryRecorded) {
          onGuidedRetryRecorded(lifecycleKey, {
            status: data.recoveryStatus || 'GUIDED_RETRY_PASSED',
            hasGuidedRetryPass: true,
          });
        }
        invalidateStudentResources('/api/student/performance-insights');
        invalidateStudentResources('/api/sls/');
      }
    } catch {
      // Keep local guided retry UX non-blocking
    } finally {
      setSavingRetry(false);
    }
  }

  async function startFreshVerification() {
    if (!chapterSlug) return;
    setFreshLoading(true);
    setFreshError(null);
    setFreshUnavailable(null);
    setFreshQuestion(null);
    setFreshChoice(undefined);
    setFreshResult(null);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('IAT_TOKEN') : null;
      if (!token) {
        setFreshError('Sign in again to load an independent verification question.');
        return;
      }
      const qIdStr = String(row.rawQuestionId ?? row.number);
      const params = new URLSearchParams({
        chapterId: chapterSlug,
        topicId: topicSlug || '',
        excludeQuestionIds: `${qIdStr},iat_full_01::${qIdStr}`,
      });
      const res = await fetch(`${getApiBase()}/api/recovery/independent-question?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFreshError(data.error || 'Unable to load a verification question.');
        return;
      }
      if (data.available && data.question) {
        setFreshQuestion({
          ...data.question,
          verificationToken: data.verificationToken,
        });
      } else {
        setFreshUnavailable(
          data.message ||
            "We don't have an independent verification question for this exact concept yet. You can continue reviewing the concept or practising this chapter. Your recovery verification remains pending."
        );
      }
    } catch {
      setFreshError('Network error loading fresh question.');
    } finally {
      setFreshLoading(false);
    }
  }

  async function submitFreshAnswer(optIndex: number) {
    if (!freshQuestion) return;
    setFreshChoice(optIndex);
    setFreshError(null);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('IAT_TOKEN') : null;
      if (!token) return;
      const stableKey = freshQuestion.verificationToken
        ? `indep_review_${freshQuestion.verificationToken.slice(-16)}`
        : `indep_review_${chapterSlug}_${freshQuestion.id}`;
      const res = await fetch(`${getApiBase()}/api/recovery/independent-check`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          questionId: freshQuestion.id,
          chapterId: chapterSlug,
          topicId: topicSlug,
          subject: row.subject,
          selectedAnswer: optIndex,
          verificationToken: freshQuestion.verificationToken,
          sourceAssessmentId: row.sourceAssessmentId || null,
          idempotencyKey: stableKey,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFreshError(data.error || 'Could not evaluate your verification answer.');
        return;
      }
      if (data.success) {
        setFreshResult({
          isCorrect: Boolean(data.isCorrect),
          correctAnswer: Number(data.correctAnswer),
          explanation: data.explanation || '',
          message: data.message || '',
        });
        if (data.isCorrect && onGuidedRetryRecorded) {
          onGuidedRetryRecorded(lifecycleKey, {
            status: data.recoveryStatus || 'RETENTION_PENDING',
            hasGuidedRetryPass: true,
            hasIndependentRecovery: true,
          });
        }
        invalidateStudentResources('/api/student/performance-insights');
        invalidateStudentResources('/api/sls/');
      }
    } catch {
      setFreshError('Network error saving verification check.');
    }
  }

  return <>
    <div className="rr-stem"><PaperText text={row.question}/>
      {row.image && <img src={row.image} alt="Question diagram" referrerPolicy="no-referrer"/>}
    </div>
    {!retry && alreadyPassedGuided && !alreadyVerifiedIndep && (
      <div className="rr-tools" style={{ marginBottom: 8 }}>
        <span role="status">
          Guided retry saved for this concept — score stays unchanged. Answer a fresh question independently to demonstrate recovery.
        </span>
        <button className="rr-link" onClick={startFreshVerification} disabled={freshLoading}>
          <ShieldCheck size={15}/>{freshLoading ? 'Loading…' : 'Answer a fresh question'}
        </button>
      </div>
    )}
    {alreadyVerifiedIndep && (
      <div className="rr-tools" style={{ marginBottom: 8 }}>
        <span role="status">Independent recovery check completed (retention pending) — mock score unchanged.</span>
      </div>
    )}
    <div className="rr-tools">
      {retry && <span role="status">{choice == null ? 'Choose an answer. Your score stays the same.' :
        retryMessage || (choice === row.answer
          ? "Correct on retry! You've reviewed this concept successfully. Answer a fresh question independently to demonstrate recovery."
          : 'Check the explanation below.')}
        {savingRetry && ' (Saving…)'}
      </span>}
      {retry && choice === row.answer && !alreadyVerifiedIndep && (
        <button className="rr-link" onClick={startFreshVerification} disabled={freshLoading}>
          <ShieldCheck size={15}/>{freshLoading ? 'Loading…' : 'Answer a fresh question'}
        </button>
      )}
      <button className="rr-link" onClick={() => { setRetry(!retry); setChoice(undefined); setRetryMessage(null); }}>
        <RotateCcw size={15}/>{retry ? 'Original answer' : 'Try again'}
      </button>
    </div>
    <div className="rr-options">{row.options.map((option, i) => {
      const selected = i === (retry ? choice : row.selected);
      const correct = i === row.answer;
      const content = <><b>{String.fromCharCode(65 + i)}</b><div><PaperText text={option}/></div></>;
      if (!reveal) return <button key={i} onClick={() => handleRetrySelect(i)}>{content}</button>;
      return <div key={i} data-state={correct ? 'Correct' : selected ? 'Wrong' : undefined}>
        {content}
        {(correct || selected) && <span>{correct ? <Check size={16}/> : <X size={16}/>}
          {selected ? (retry ? 'Your retry' : 'Your answer') + (correct ? ' · Correct' : '') : 'Correct answer'}</span>}
      </div>;
    })}</div>
    {freshUnavailable && (
      <div className="rr-explanation" role="status" style={{ marginTop: 12 }}>
        <h4><ShieldCheck size={17}/>Verification question unavailable</h4>
        <p style={{ margin: '4px 0 0', fontSize: 13 }}>{freshUnavailable}</p>
      </div>
    )}
    {freshError && <p role="alert" style={{ marginTop: 10, color: '#dc2626', fontSize: 13 }}>{freshError}</p>}
    {freshQuestion && (
      <div className="rr-explanation" style={{ marginTop: 14 }}>
        <h4><ShieldCheck size={17}/>Fresh independent check · {freshQuestion.difficulty || 'Practice'}</h4>
        <div className="rr-stem" style={{ marginTop: 8 }}><PaperText text={freshQuestion.question}/></div>
        {freshQuestion.image && <img src={freshQuestion.image} alt="Fresh question diagram" referrerPolicy="no-referrer"/>}
        <div className="rr-options" style={{ marginTop: 10 }}>
          {freshQuestion.options.map((opt, idx) => {
            const isPicked = freshChoice === idx;
            const showOutcome = Boolean(freshResult);
            const isRight = showOutcome && freshResult!.correctAnswer === idx;
            if (!showOutcome) {
              return <button key={idx} onClick={() => submitFreshAnswer(idx)}>
                <b>{String.fromCharCode(65 + idx)}</b><div><PaperText text={opt}/></div>
              </button>;
            }
            return <div key={idx} data-state={isRight ? 'Correct' : isPicked ? 'Wrong' : undefined}>
              <b>{String.fromCharCode(65 + idx)}</b><div><PaperText text={opt}/></div>
              {(isRight || isPicked) && <span>{isRight ? <Check size={16}/> : <X size={16}/>}
                {isPicked ? 'Your check' + (isRight ? ' · Correct' : '') : 'Correct answer'}</span>}
            </div>;
          })}
        </div>
        {freshResult && (
          <div style={{ marginTop: 10 }}>
            <strong>{freshResult.message}</strong>
            {freshResult.explanation && <PaperText text={freshResult.explanation}/>}
          </div>
        )}
      </div>
    )}
    {reveal && row.explanation && <div className="rr-explanation">
      <h4><Lightbulb size={17}/>Explanation</h4><PaperText text={row.explanation}/>
    </div>}
  </>;
}

export function AnswerReview({ questions, filters, change }: {
  questions: ReviewedQuestion[]; filters: Filters; change: (filters: Filters) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [recoverySummary, setRecoverySummary] = useState<Record<string, PersistedRetryInfo>>({});
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('IAT_TOKEN') : null;
    if (!token) return;
    let active = true;
    fetch(`${getApiBase()}/api/recovery/summary`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (active && data?.recoveryLifecycle) {
          setRecoverySummary(data.recoveryLifecycle);
        }
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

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
  const activeChapterSlug = row ? (row.rawChapterId || row.chapterId || row.chapter || '') : '';
  const activeTopicSlug = row ? (row.topicId || activeChapterSlug) : '';
  const activeLifeKey = row ? `${activeChapterSlug}::${activeTopicSlug}` : '';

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
          <Solution
            key={row.number}
            row={row}
            persistedRetry={activeLifeKey ? recoverySummary[activeLifeKey] : null}
            onGuidedRetryRecorded={(k, info) =>
              setRecoverySummary(prev => ({
                ...prev,
                [k]: { ...(prev[k] || {}), ...info },
              }))
            }
          />
        </article>
      </div>}
  </section>;
}

