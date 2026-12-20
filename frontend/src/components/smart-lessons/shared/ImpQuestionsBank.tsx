import React, { useState, useMemo } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  Bookmark,
  Check,
  Eye,
  ArrowLeft,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { mathTextToReadable, renderAccessibleKatex } from './katexAccessibility';

export type ImpQuestionCategory =
  | 'iat_level'
  | 'conceptual'
  | 'numerical'
  | 'pyq'
  | 'challenger';

export interface ImpQuestionItem {
  id: string;
  category: ImpQuestionCategory;
  topic: string;
  examProvenance?: string;
  statement: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  keyFormula?: string;
}

interface ImpQuestionsBankProps {
  subject: 'Physics' | 'Mathematics' | 'Chemistry';
  chapterLabel: string;
  title: string;
  subtitle: string;
  storageKey: string;
  questions: ImpQuestionItem[];
  onBackToRead?: () => void;
}

const CATEGORY_META: Record<
  ImpQuestionCategory,
  { label: string; badgeClass: string }
> = {
  iat_level: {
    label: 'IAT Level',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  },
  conceptual: {
    label: 'Conceptual',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  },
  numerical: {
    label: 'Numerical',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
  },
  pyq: {
    label: 'Official PYQ',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  challenger: {
    label: 'Challenger',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  },
};

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function renderRichMath(text: string): React.ReactNode {
  if (!text) return null;
  const segments = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);

  return segments.map((seg, idx) => {
    if (seg.startsWith('$$') && seg.endsWith('$$') && seg.length > 4) {
      const latex = seg.slice(2, -2).trim();
      try {
        const html = renderAccessibleKatex(latex, true);
        return (
          <span
            key={idx}
            className="block my-2 overflow-x-auto text-center text-amber-200"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch {
        return (
          <code key={idx} className="block my-2 font-mono text-amber-300">
            {latex}
          </code>
        );
      }
    }

    if (seg.startsWith('$') && seg.endsWith('$') && seg.length > 2) {
      const latex = seg.slice(1, -1).trim();
      try {
        const html = renderAccessibleKatex(latex, false);
        return (
          <span
            key={idx}
            className="inline-block align-baseline mx-0.5 text-amber-200"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch {
        return (
          <code key={idx} className="font-mono text-amber-300 mx-0.5">
            {latex}
          </code>
        );
      }
    }

    return <React.Fragment key={idx}>{seg}</React.Fragment>;
  });
}

export function ImpQuestionsBank({
  subject,
  chapterLabel,
  title,
  subtitle,
  storageKey,
  questions,
  onBackToRead,
}: ImpQuestionsBankProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<string, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const filterTabs = useMemo(() => {
    const order: ImpQuestionCategory[] = [
      'conceptual',
      'numerical',
      'iat_level',
      'pyq',
      'challenger',
    ];
    const counts = new Map<ImpQuestionCategory, number>();
    questions.forEach((q) => {
      counts.set(q.category, (counts.get(q.category) || 0) + 1);
    });

    const tabs: { id: string; label: string; count: number }[] = [
      { id: 'all', label: 'All Questions', count: questions.length },
    ];
    for (const cat of order) {
      const count = counts.get(cat) || 0;
      if (count > 0) {
        tabs.push({ id: cat, label: CATEGORY_META[cat].label, count });
      }
    }
    if (Object.values(bookmarked).some(Boolean)) {
      tabs.push({
        id: 'bookmarked',
        label: 'Bookmarked',
        count: questions.filter((q) => bookmarked[q.id]).length,
      });
    }
    return tabs;
  }, [questions, bookmarked]);

  const filteredQuestions = useMemo(() => {
    if (selectedCategory === 'all') return questions;
    if (selectedCategory === 'bookmarked') {
      return questions.filter((q) => !!bookmarked[q.id]);
    }
    return questions.filter((q) => q.category === selectedCategory);
  }, [questions, selectedCategory, bookmarked]);

  const handleSelectOption = (qId: string, optIdx: number) => {
    if (submittedQuestions[qId]) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleCheckAnswer = (qId: string) => {
    if (userAnswers[qId] === undefined) return;
    setSubmittedQuestions((prev) => ({ ...prev, [qId]: true }));
    setRevealedSolutions((prev) => ({ ...prev, [qId]: true }));
  };

  const handleRetry = (qId: string) => {
    setUserAnswers((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
    setSubmittedQuestions((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
    setRevealedSolutions((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
  };

  const handleResetAll = () => {
    setUserAnswers({});
    setSubmittedQuestions({});
    setRevealedSolutions({});
  };

  const toggleBookmark = (qId: string) => {
    setBookmarked((prev) => {
      const next = { ...prev, [qId]: !prev[qId] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const totalSolved = Object.keys(submittedQuestions).length;
  const correctCount = questions.filter(
    (q) => submittedQuestions[q.id] && userAnswers[q.id] === q.correctIndex
  ).length;
  const accuracy = totalSolved > 0 ? Math.round((correctCount / totalSolved) * 100) : 0;

  return (
    <div className="w-full mx-auto box-border space-y-6 pb-16 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#14110A] via-[#0B0F23] to-[#070A18] border border-amber-500/20 shadow-2xl space-y-4 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 blur-[90px] rounded-full pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/30">
                IMP Questions • {subject}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                {chapterLabel}
              </span>
              <span className="text-xs font-mono text-white/50">
                {questions.length} Curated {questions.length === 1 ? 'Question' : 'Questions'}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading tracking-tight flex items-center gap-2.5">
              <HelpCircle className="w-6 h-6 text-amber-400 shrink-0" />
              <span>{title}</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/65 max-w-2xl leading-relaxed font-sans">
              {subtitle}
            </p>
          </div>

          {/* Score Capsule */}
          <div className="flex items-center gap-3 self-start md:self-auto shrink-0">
            <div className="flex items-center gap-3 bg-[#060916]/90 border border-white/10 px-4 py-2.5 rounded-xl">
              <Award className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <span className="text-[10px] font-mono uppercase text-white/40 block">
                  Score
                </span>
                <span className="text-base font-bold font-mono text-amber-300">
                  {correctCount}/{questions.length}
                </span>
              </div>
              <div className="w-px h-7 bg-white/10" />
              <div>
                <span className="text-[10px] font-mono uppercase text-white/40 block">
                  Accuracy
                </span>
                <span className="text-base font-bold font-mono text-emerald-400">
                  {accuracy}%
                </span>
              </div>
            </div>

            {totalSolved > 0 && (
              <button
                onClick={handleResetAll}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-colors cursor-pointer"
                title="Reset all attempts"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5 relative z-10">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                  selectedCategory === tab.id
                    ? 'bg-amber-500 text-black font-bold shadow-md'
                    : 'bg-white/5 hover:bg-white/10 text-white/65 border border-white/10'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    selectedCategory === tab.id
                      ? 'bg-black/20 text-black'
                      : 'bg-black/30 text-white/50'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {onBackToRead && (
            <button
              onClick={onBackToRead}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Detailed Read</span>
            </button>
          )}
        </div>

        {/* Question Palette */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/5 relative z-10">
          <span className="text-[10.5px] font-mono uppercase tracking-wider text-white/40 mr-1.5">
            Palette:
          </span>
          {filteredQuestions.map((q, idx) => {
            const isSub = !!submittedQuestions[q.id];
            const isCorr = isSub && userAnswers[q.id] === q.correctIndex;
            const isBook = !!bookmarked[q.id];
            return (
              <a
                key={q.id}
                href={`#imp-q-${q.id}`}
                className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center border transition-all ${
                  isSub
                    ? isCorr
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    : isBook
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'
                }`}
              >
                {idx + 1}
              </a>
            );
          })}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-gradient-to-r from-amber-500 via-cyan-400 to-emerald-400 h-full transition-all duration-300"
          style={{
            width: `${questions.length > 0 ? (totalSolved / questions.length) * 100 : 0}%`,
          }}
        />
      </div>

      {/* Question Cards */}
      <div className="space-y-5">
        {filteredQuestions.map((q, idx) => {
          const selectedOpt = userAnswers[q.id];
          const isSubmitted = !!submittedQuestions[q.id];
          const isCorrect = isSubmitted && selectedOpt === q.correctIndex;
          const showSol = !!revealedSolutions[q.id];
          const isBookmarked = !!bookmarked[q.id];
          const catMeta = CATEGORY_META[q.category];

          return (
            <div
              key={q.id}
              id={`imp-q-${q.id}`}
              className={`p-5 sm:p-6 rounded-2xl bg-[#080C1F] border transition-all space-y-4 shadow-lg ${
                isSubmitted
                  ? isCorrect
                    ? 'border-emerald-500/40'
                    : 'border-rose-500/40'
                  : 'border-white/10 hover:border-white/15'
              }`}
            >
              {/* Top Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/15 text-amber-300 font-mono text-xs font-bold border border-amber-500/30">
                    Q{idx + 1}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase border ${catMeta.badgeClass}`}
                  >
                    {catMeta.label}
                  </span>
                  {q.examProvenance && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold bg-amber-400/10 text-amber-200 border border-amber-400/30">
                      {q.examProvenance}
                    </span>
                  )}
                  <span className="text-[11px] font-mono text-white/50">
                    {q.topic}
                  </span>
                </div>

                <button
                  onClick={() => toggleBookmark(q.id)}
                  className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-white/5 text-white/40 hover:text-white border-white/10'
                  }`}
                  title={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
                >
                  <Bookmark
                    className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`}
                  />
                </button>
              </div>

              {/* Statement */}
              <div className="text-sm sm:text-[15.5px] text-white/90 leading-relaxed font-sans">
                {renderRichMath(q.statement)}
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isPicked = selectedOpt === optIdx;
                  const isRightOpt = q.correctIndex === optIdx;

                  let optStyle =
                    'bg-[#0D132B] border-white/10 text-white/80 hover:border-amber-400/40 hover:bg-white/5';
                  if (isSubmitted) {
                    if (isRightOpt) {
                      optStyle =
                        'bg-emerald-500/15 border-emerald-500/50 text-emerald-200';
                    } else if (isPicked) {
                      optStyle =
                        'bg-rose-500/15 border-rose-500/50 text-rose-200';
                    } else {
                      optStyle =
                        'bg-[#0A0F24] border-white/5 text-white/40 opacity-70';
                    }
                  } else if (isPicked) {
                    optStyle =
                      'bg-amber-500/15 border-amber-400/60 text-amber-200 shadow-sm';
                  }

                  const optAriaLabel = `${OPTION_LETTERS[optIdx]}. ${mathTextToReadable(opt)}`;
                  return (
                    <button
                      key={optIdx}
                      aria-label={optAriaLabel}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      disabled={isSubmitted}
                      className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm flex items-start gap-3 transition-all ${
                        isSubmitted ? 'cursor-default' : 'cursor-pointer'
                      } ${optStyle}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                          isSubmitted && isRightOpt
                            ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200'
                            : isSubmitted && isPicked
                            ? 'bg-rose-500/30 border-rose-400 text-rose-200'
                            : isPicked
                            ? 'bg-amber-500 text-black border-amber-400'
                            : 'bg-white/5 border-white/15 text-white/60'
                        }`}
                      >
                        {isSubmitted && isRightOpt ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          OPTION_LETTERS[optIdx]
                        )}
                      </span>
                      <span className="flex-1 leading-relaxed font-sans">
                        {renderRichMath(opt)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  {!isSubmitted ? (
                    <button
                      onClick={() => handleCheckAnswer(q.id)}
                      disabled={selectedOpt === undefined}
                      className={`px-4 py-2 rounded-xl text-xs font-bold font-heading transition-all ${
                        selectedOpt !== undefined
                          ? 'bg-amber-500 hover:bg-amber-400 text-black cursor-pointer shadow-md'
                          : 'bg-white/5 text-white/30 border border-white/10 cursor-not-allowed'
                      }`}
                    >
                      Check Answer
                    </button>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex items-center gap-1.5 text-xs font-bold ${
                          isCorrect ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <XCircle className="w-4 h-4" />
                        )}
                        <span>
                          {isCorrect
                            ? 'Correct!'
                            : `Incorrect — Correct Option: (${OPTION_LETTERS[q.correctIndex]})`}
                        </span>
                      </span>
                      <button
                        onClick={() => handleRetry(q.id)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-white/70 hover:text-white border border-white/10 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Retry</span>
                      </button>
                    </div>
                  )}
                </div>

                <button
                  onClick={() =>
                    setRevealedSolutions((prev) => ({
                      ...prev,
                      [q.id]: !prev[q.id],
                    }))
                  }
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-cyan-300 border border-cyan-500/20 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{showSol ? 'Hide Solution' : 'View Solution'}</span>
                </button>
              </div>

              {/* Solution Drawer */}
              {showSol && (
                <div className="p-4 rounded-xl bg-[#050814] border border-cyan-500/20 space-y-2.5 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Step-by-Step Solution</span>
                    </span>
                    <span className="text-[11px] font-mono text-emerald-300">
                      Answer: ({OPTION_LETTERS[q.correctIndex]})
                    </span>
                  </div>
                  {q.keyFormula && (
                    <div className="px-3 py-2 rounded-lg bg-amber-500/5 border border-amber-500/20 text-xs text-amber-200 flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{renderRichMath(q.keyFormula)}</span>
                    </div>
                  )}
                  <div className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
                    {renderRichMath(q.explanation)}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
