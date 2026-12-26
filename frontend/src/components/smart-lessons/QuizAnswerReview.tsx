import React, { useMemo, useState } from 'react';
import { BookOpen, Check, ChevronDown, ChevronUp, CircleHelp, SkipForward, X } from 'lucide-react';
import type { QuizQuestion } from '../../data/lessonContent';
import { formatTopicLabel } from '../../data/topicLabels';
import {
  buildConceptRevisionRoute,
  resolveConceptNavigationTarget,
} from '../../data/conceptNavigationMap';
import { QuizMathText } from './shared/QuizMathText';
import { getOptionLabel, toDisplayIndex } from './chapterQuizOptions';
import { cn } from '../../lib/utils';

interface QuizAnswerReviewProps {
  questions: QuizQuestion[];
  selectedAnswers: (number | null)[];
  questionTimes: number[];
  optionOrders?: Record<string, number[]>;
  accuracyPct: number;
  correctCount?: number;
  masteryScore?: number;
  masteryLabel?: string;
  attemptCount?: number;
  nextRevisionLabel?: string | null;
  lessonId?: string;
  subject?: string;
  onNavigate?: (view: string) => void;
}

export const QuizAnswerReview: React.FC<QuizAnswerReviewProps> = ({
  questions,
  selectedAnswers,
  questionTimes,
  optionOrders,
  accuracyPct,
  correctCount,
  masteryScore,
  masteryLabel,
  attemptCount,
  nextRevisionLabel,
  lessonId,
  subject,
  onNavigate,
}) => {
  const wrongOrSkippedCount = useMemo(
    () =>
      questions.reduce((acc, q, idx) => {
        const sel = selectedAnswers[idx] ?? null;
        return sel !== q.correctAnswerIndex ? acc + 1 : acc;
      }, 0),
    [questions, selectedAnswers]
  );

  const [expanded, setExpanded] = useState(wrongOrSkippedCount > 0);
  const [filterMode, setFilterMode] = useState<'missed' | 'all'>(
    wrongOrSkippedCount > 0 ? 'missed' : 'all'
  );
  const [showMasteryHelp, setShowMasteryHelp] = useState(false);

  const reviewItems = useMemo(() => {
    return questions
      .map((q, idx) => {
        const sel = selectedAnswers[idx] ?? null;
        const isSkipped = sel === null || sel === undefined;
        const isCorrect = !isSkipped && sel === q.correctAnswerIndex;
        return {
          idx,
          question: q,
          selected: sel,
          isSkipped,
          isCorrect,
          timeTaken: questionTimes[idx] ?? 0,
        };
      })
      .filter((item) => (filterMode === 'missed' ? !item.isCorrect : true));
  }, [questions, selectedAnswers, questionTimes, filterMode]);

  return (
    <div className="space-y-4">
      {/* Why Mastery differs from Quiz Score — Clear Student Explainer */}
      <div className="rounded-2xl bg-white/[0.025] border border-white/10 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CircleHelp className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="text-xs font-bold text-white/85">
              How this score feeds into your chapter mastery
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowMasteryHelp((v) => !v)}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
          >
            <span>{showMasteryHelp ? 'Hide details' : 'How mastery works'}</span>
            {showMasteryHelp ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        <p className="text-xs text-white/55 mt-2 leading-relaxed">
          {typeof masteryScore === 'number' ? (
            <>
              <span className="text-white font-semibold">
                {typeof correctCount === 'number' ? `${correctCount}/${questions.length} (${Math.round(accuracyPct)}%)` : `${Math.round(accuracyPct)}%`} on this attempt
              </span>{' '}
              contributes to your{' '}
              <span className="text-cyan-300 font-semibold">
                {Math.round(masteryScore)}/100{masteryLabel ? ` (${masteryLabel})` : ''}
              </span>{' '}
              chapter mastery, which weights accuracy (50%), consistency across attempts (20%), improvement over prior checks (15%), and repeated quiz evidence (15%).
              {attemptCount === 1
                ? ' A follow-up assessment after revision confirms retention and unlocks Strong/Mastered status.'
                : ' Full mastery unlocks at 3+ qualifying assessments (90%+) across 2+ study days at least 24 hours apart, with no active concept gaps or declining trend.'}
              {nextRevisionLabel ? ` Scheduled next revision: ${nextRevisionLabel}.` : ''}
            </>
          ) : (
            <>
              Quiz score (<span className="text-white font-semibold">{Math.round(accuracyPct)}%</span>) measures this single check; chapter mastery combines accuracy (50%), consistency (20%), improvement (15%), and repeated quiz evidence (15%).
            </>
          )}
        </p>

        {showMasteryHelp && (
          <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-white/60">
            <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
              <strong className="text-white/85 block mb-0.5">Learning vs Strong vs Mastered</strong>
              <span>A chapter marked completed means you finished reading. “Strong” unlocks at 2+ attempts (85%+ latest &amp; best). “Mastered” requires 3+ qualifying assessments (90%+ unrounded, 85%+ cumulative, score 75+) across 2+ study days at least 24 hours apart, with no active concept gaps or declining trend.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
              <strong className="text-white/85 block mb-0.5">Overall Readiness</strong>
              <span>One chapter quiz gives an early signal in this chapter only. Complete a full-length mock test across all four subjects for an overall IAT readiness estimate.</span>
            </div>
          </div>
        )}
      </div>

      {/* Expandable Question-by-Question Review (missed / skipped highlighted first) */}
      <div className="rounded-2xl bg-white/[0.025] border border-white/10 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-white">
              Review answers{' '}
              <span className="text-xs font-normal text-white/50">
                ({wrongOrSkippedCount === 0
                  ? 'All correct'
                  : `${wrongOrSkippedCount} missed or skipped`})
              </span>
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {wrongOrSkippedCount > 0 && (
              <div className="inline-flex rounded-lg bg-white/5 p-0.5 border border-white/10 text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setFilterMode('missed');
                    setExpanded(true);
                  }}
                  className={cn(
                    'px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer',
                    filterMode === 'missed'
                      ? 'bg-cyan-500/20 text-cyan-300'
                      : 'text-white/50 hover:text-white/80'
                  )}
                >
                  Missed ({wrongOrSkippedCount})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFilterMode('all');
                    setExpanded(true);
                  }}
                  className={cn(
                    'px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer',
                    filterMode === 'all'
                      ? 'bg-cyan-500/20 text-cyan-300'
                      : 'text-white/50 hover:text-white/80'
                  )}
                >
                  All ({questions.length})
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="text-xs font-semibold text-white/70 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <span>{expanded ? 'Collapse' : 'Expand'}</span>
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="space-y-3 pt-1">
            {reviewItems.length === 0 ? (
              <p className="text-xs text-emerald-300/80 py-2">
                No missed or skipped questions on this attempt. Switch to “All” to review every solution.
              </p>
            ) : (
              reviewItems.map(({ idx, question, selected, isSkipped, isCorrect, timeTaken }) => (
                <div
                  key={question.id}
                  className={cn(
                    'rounded-xl border p-3.5 space-y-2.5',
                    isCorrect
                      ? 'bg-emerald-500/[0.04] border-emerald-500/20'
                      : isSkipped
                        ? 'bg-amber-500/[0.04] border-amber-500/20'
                        : 'bg-rose-500/[0.05] border-rose-500/25'
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 font-bold px-2 py-0.5 rounded-full',
                          isCorrect
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : isSkipped
                              ? 'bg-amber-500/15 text-amber-300'
                              : 'bg-rose-500/15 text-rose-300'
                        )}
                      >
                        {isCorrect ? <Check className="w-3 h-3" /> : isSkipped ? <SkipForward className="w-3 h-3" /> : <X className="w-3 h-3" />}
                        Q{idx + 1} · {isCorrect ? 'Correct' : isSkipped ? 'Skipped' : 'Incorrect'}
                      </span>
                      <span className="text-white/50">
                        {formatTopicLabel(question.topicId)}
                      </span>
                    </div>
                    <span className="text-white/40">{timeTaken}s · {question.difficulty}</span>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-white/90 leading-relaxed">
                    <QuizMathText text={question.question} />
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {(() => {
                      const order = optionOrders?.[question.id];
                      const optCount = question.options.length;
                      const selectedDisplayIdx =
                        selected !== null ? (toDisplayIndex(order, selected, optCount) ?? selected) : null;
                      const correctDisplayIdx =
                        toDisplayIndex(order, question.correctAnswerIndex, optCount) ?? question.correctAnswerIndex;
                      return (
                        <>
                          {!isCorrect && (
                            <div className="rounded-lg bg-rose-500/10 border border-rose-500/20 px-3 py-2 text-rose-200">
                              <span className="block text-[10px] uppercase font-bold text-rose-300/80 mb-0.5">
                                Your answer
                              </span>
                              {isSkipped || selected === null || selectedDisplayIdx === null ? (
                                <span className="italic text-white/60">Skipped</span>
                              ) : (
                                <span>
                                  {getOptionLabel(selectedDisplayIdx)}.{' '}
                                  <QuizMathText text={question.options[selected] || ''} />
                                </span>
                              )}
                            </div>
                          )}
                          <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 text-emerald-200">
                            <span className="block text-[10px] uppercase font-bold text-emerald-300/80 mb-0.5">
                              Correct answer
                            </span>
                            <span>
                              {getOptionLabel(correctDisplayIdx)}.{' '}
                              <QuizMathText text={question.options[question.correctAnswerIndex] || ''} />
                            </span>
                          </div>
                        </>
                      );
                    })()}
                  </div>

                  <div className="text-xs text-white/65 leading-relaxed bg-white/[0.02] rounded-lg px-3 py-2 border border-white/5 space-y-1.5">
                    <div>
                      <span className="font-semibold text-indigo-300 mr-1">Explanation:</span>
                      <QuizMathText text={question.explanation} />
                    </div>
                    {lessonId && question.topicId && onNavigate && (() => {
                      const target = resolveConceptNavigationTarget({
                        subject,
                        chapterId: lessonId,
                        topicId: question.topicId,
                      });
                      const route = buildConceptRevisionRoute({
                        subject,
                        chapterId: lessonId,
                        topicId: question.topicId,
                        questionId: question.id,
                      });
                      return (
                        <div className="pt-1 flex items-center justify-between gap-2 border-t border-white/5">
                          <span className="text-[10px] text-white/45">
                            {target.exactMatch
                              ? `Mapped section: ${target.moduleId || target.moduleNumber ? `Module ${target.moduleNumber}` : 'Concept module'}`
                              : target.fallbackNote || 'Question explanation covers this concept.'}
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigate(route)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-300 hover:text-cyan-200 underline underline-offset-2 cursor-pointer"
                          >
                            <BookOpen className="w-3 h-3" />
                            {target.exactMatch ? 'Review Concept' : 'Open Chapter'}
                          </button>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
