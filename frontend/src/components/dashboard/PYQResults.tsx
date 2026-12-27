import { useCallback } from 'react';
import { ArrowLeft, ArrowUpRight, BookOpen, ChevronRight, LockKeyhole } from 'lucide-react';
import type { CanonicalStudentAction } from '../../hooks/useStudentActionPlan';
import { useStudentResource } from '../../hooks/useStudentResource';
import { resolveChapterEntry } from '../../data/chapterRegistry';
import { freeLessonIds } from '../../data/lessons';
import { difficultyLabel, parseResult } from './pyqData';
import { groupResults, scoreOf, type ReviewedQuestion } from './reportData';
import { ResultReport, type Recommendation, type ReportSections } from './ResultReport';

type Props = { id: string; onNavigate: (view: string) => void; nextAction?: CanonicalStudentAction; isPro?: boolean };

export function PYQResults({ id, onNavigate, nextAction, isPro = false }: Props) {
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
  const rows: ReviewedQuestion[] = data.rows.map(a => ({
    number: a.question_order,
    subject: a.subject,
    chapterId: a.chapterId ?? undefined,
    chapter: a.chapter ?? undefined,
    topicId: a.topicId ?? undefined,
    question: a.question,
    image: a.image ?? undefined,
    options: a.options,
    selected: a.selected_answer,
    answer: a.correct_answer,
    explanation: a.explanation,
    difficulty: difficultyLabel(a),
    seconds: a.time_taken_seconds,
    status: a.selected_answer === -1 ? 'Skipped' : a.is_correct ? 'Correct' : 'Wrong',
  }));
  const wrongRows = rows.filter(r => r.status === 'Wrong');
  const skippedRows = rows.filter(r => r.status === 'Skipped');
  const recoveryChapters = Array.from(
    new Map(
      [...wrongRows, ...skippedRows]
        .filter(r => r.chapterId)
        .map(r => {
          const idKey = r.chapterId!;
          const existing = resolveChapterEntry(idKey);
          return [idKey, { chapterId: idKey, title: r.chapter || existing.chapterTitle, subject: r.subject, hasWrong: wrongRows.some(w => w.chapterId === idKey) }];
        }),
    ).values(),
  ).slice(0, 4);

  const sections: ReportSections = open => {
    const subjectGroups = groupResults(rows, 'subject');
    const diffGroups = groupResults(rows, 'difficulty');
    return {
      Overview: <>
        <div className="rr-columns">
          <section className="rr-box rr-groups">
            <div className="rr-row"><h2>By subject</h2><small>Accuracy</small></div>
            {subjectGroups.map(item => {
              const { answered, total, accuracy, percent } = scoreOf({ ...item, totalTimeSeconds: 0 });
              return <button key={item.name} onClick={() => open({ subject: item.name })}>
                <div><div className="rr-row"><b>{item.name}</b><strong>{accuracy}</strong></div>
                  <div className="rr-track"><i style={{ width: (percent ?? 0) + '%' }}/></div>
                  <small>{item.correct} correct · {item.wrong} wrong · {item.skipped} skipped · {answered}/{total} attempted</small>
                </div><ChevronRight size={16}/>
              </button>;
            })}
          </section>
          {diffGroups.length > 0 ? (
            <section className="rr-box rr-groups">
              <div className="rr-row"><h2>By difficulty</h2><small>Accuracy</small></div>
              {diffGroups.map(item => {
                const { answered, total, accuracy, percent } = scoreOf({ ...item, totalTimeSeconds: 0 });
                return <button key={item.name} onClick={() => open({ difficulty: item.name })}>
                  <div><div className="rr-row"><b>{item.name}</b><strong>{accuracy}</strong></div>
                    <div className="rr-track"><i style={{ width: (percent ?? 0) + '%' }}/></div>
                    <small>{item.correct} correct · {answered}/{total} attempted</small>
                  </div><ChevronRight size={16}/>
                </button>;
              })}
            </section>
          ) : (
            <section className="rr-box rr-insights">
              <h2>Session summary</h2>
              <p>{data.answered} of {data.total} questions attempted ({data.coverage}% paper coverage) · IAT score {data.marks}/{data.maximum}.</p>
              <button className="rr-link" onClick={() => open({})}>Review solutions<ChevronRight/></button>
            </section>
          )}
        </div>
        {recoveryChapters.length > 0 && (
          <section className="rr-box rr-chapters">
            <div className="rr-row"><h2>Recommended recovery</h2><small>From missed &amp; skipped PYQs</small></div>
            {recoveryChapters.map(ch => {
              const entry = resolveChapterEntry(ch.chapterId);
              const unlocked = isPro || freeLessonIds.has(ch.chapterId);
              const quickAvail = entry.quickMock.matchType !== 'unavailable';
              return <div key={ch.chapterId} className="rr-row">
                <div>
                  <b>{ch.title}</b>
                  <small>{ch.subject} · {ch.hasWrong ? 'Missed in this set' : 'Left unattempted'}</small>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {quickAvail && (
                    <button className="rr-link" onClick={() => onNavigate('mock_tests:quick:' + ch.chapterId)}>
                      Quick mock<ChevronRight/>
                    </button>
                  )}
                  <button className="rr-link" onClick={() => onNavigate(unlocked ? `/smart-lessons/${ch.chapterId}` : 'weak_areas')}>
                    {unlocked ? <BookOpen size={14}/> : <LockKeyhole size={14}/>}
                    {unlocked ? 'Study chapter' : 'Review in Weak Areas'}
                  </button>
                </div>
              </div>;
            })}
          </section>
        )}
      </>,
      Solutions: null,
    };
  };

  let next: Recommendation | undefined;
  const firstMiss = rows.find(q => q.status === 'Wrong') ?? rows.find(q => q.status === 'Skipped');
  if (firstMiss) {
    next = {
      title: firstMiss.status === 'Wrong'
        ? `Revisit question ${firstMiss.number} in ${firstMiss.subject}`
        : `Solve skipped question ${firstMiss.number} in ${firstMiss.subject}`,
      detail: firstMiss.chapter ? `${firstMiss.chapter} · Review explanation and check similar chapter concepts.` : undefined,
      label: firstMiss.status === 'Wrong' ? 'Review mistakes' : 'Review skipped',
      run: open => open({ status: firstMiss.status }),
    };
  } else if (nextAction?.route && nextAction.title && nextAction.type !== 'NO_ACTION' && nextAction.state !== 'COMPLETED') {
    next = { title: nextAction.title, detail: nextAction.description, label: nextAction.ctaLabel || 'Continue',
      run: () => onNavigate(nextAction.route === '/mock-tests' ? 'mock_tests' : nextAction.route) };
  } else {
    next = { title: 'Try another IAT paper', label: 'Choose a paper', run: () => onNavigate('pyqs') };
  }

  return <ResultReport type={data.practiceMode ? `Previous paper · ${data.practiceMode}` : 'Previous paper'}
    title={data.mockTitle} counts={data} className="pp-report"
    back="PYQ history" onBack={back} next={next} sections={sections}
    notice={<>{status}{data.rows.length !== data.totalQuestions && <p role="status">Some question details are unavailable.</p>}</>}
    actions={<><button className="rr-btn" onClick={() => onNavigate('weak_areas')}>Weak areas<ArrowUpRight/></button><button className="rr-btn" onClick={() => onNavigate('analytics')}>Performance<ArrowUpRight/></button></>}
    questions={rows}/>;
}
