import { useState } from 'react';
import { CheckCircle2, XCircle, AlertCircle, RefreshCw, Layers, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { SIG_FIG_MCQS, SigFigMCQ } from './sigFigDetailedReadData';

export function SigFigConceptCheckQuiz() {
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');

  const totalQuestions = SIG_FIG_MCQS.length;
  const answeredCount = Object.keys(userAnswers).length;
  const correctCount = Object.entries(userAnswers).filter(
    ([id, ansIdx]) => {
      const q = SIG_FIG_MCQS.find(item => item.id === id);
      return q && q.correctIndex === ansIdx;
    }
  ).length;

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: optionIdx
    }));
  };

  const handleReset = () => {
    setUserAnswers({});
    setActiveQuestionIdx(0);
  };

  const renderQuestionCard = (q: SigFigMCQ, idx: number) => {
    const selectedOption = userAnswers[q.id];
    const isAnswered = selectedOption !== undefined;
    const isCorrect = isAnswered && selectedOption === q.correctIndex;

    return (
      <div
        key={q.id}
        className="p-4 sm:p-6 rounded-2xl bg-[#0B0F22] border border-white/5 space-y-4 shadow-sm"
      >
        {/* Question Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-cyan-500/10 text-cyan-400 font-mono font-bold text-[12px] flex items-center justify-center border border-cyan-500/20">
              Q{idx + 1}
            </span>
            <span className="text-[11.5px] font-semibold text-white/50 uppercase tracking-wider">
              {q.topicTag}
            </span>
          </div>
          <span
            className={`text-[10.5px] px-2 py-0.5 rounded font-semibold ${
              q.difficulty === 'Foundation'
                ? 'bg-emerald-500/10 text-emerald-400'
                : q.difficulty === 'Moderate'
                ? 'bg-amber-500/10 text-amber-400'
                : 'bg-violet-500/10 text-violet-400'
            }`}
          >
            {q.difficulty}
          </span>
        </div>

        {/* Statement */}
        <p className="text-[14.5px] text-white/90 leading-relaxed font-normal">
          {q.question}
        </p>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {q.options.map((opt, optIdx) => {
            const isThisSelected = selectedOption === optIdx;
            const isThisCorrect = optIdx === q.correctIndex;

            let btnClasses =
              'p-3 rounded-xl border text-left text-[13px] font-mono transition-all flex items-center justify-between cursor-pointer ';

            if (!isAnswered) {
              btnClasses +=
                'bg-[#060916] border-white/5 text-white/80 hover:border-cyan-500/40 hover:bg-[#0c1228]';
            } else if (isThisSelected && isCorrect) {
              btnClasses +=
                'bg-emerald-500/15 border-emerald-500/50 text-emerald-200 font-bold';
            } else if (isThisSelected && !isCorrect) {
              btnClasses +=
                'bg-rose-500/15 border-rose-500/50 text-rose-200 font-bold';
            } else if (isThisCorrect) {
              btnClasses +=
                'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 font-bold';
            } else {
              btnClasses +=
                'bg-[#060916]/50 border-white/5 text-white/30 cursor-not-allowed';
            }

            return (
              <button
                key={optIdx}
                disabled={isAnswered}
                onClick={() => handleSelectOption(q.id, optIdx)}
                className={btnClasses}
              >
                <span>{opt}</span>
                {isAnswered && (
                  <span>
                    {isThisCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : isThisSelected ? (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    ) : null}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation Reveal */}
        {isAnswered && (
          <div
            className={`p-4 rounded-xl border space-y-3 text-[12.5px] animate-in fade-in duration-200 ${
              isCorrect
                ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                : 'bg-rose-950/20 border-rose-500/30 text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2 font-bold font-heading uppercase tracking-wider text-[11px]">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Correct Answer</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                  <span className="text-rose-400">Incorrect — Learn the Trap</span>
                </>
              )}
            </div>

            <p className="text-white/85 leading-relaxed font-normal">
              <strong>Core Concept:</strong> {q.explanation.coreConcept}
            </p>

            <div className="p-3 rounded-lg bg-[#060916] border border-white/5 text-white/75 space-y-1.5 font-normal">
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
                Step-by-Step Derivation:
              </span>
              <p className="leading-relaxed">{q.explanation.stepByStep}</p>
            </div>

            {/* Distractor Analysis */}
            <div className="space-y-1 pt-1">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-white/40 block font-heading">
                Why Alternative Options are Common Traps:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {q.explanation.distractorAnalysis.map((d, dIdx) => (
                  <div
                    key={dIdx}
                    className="p-2 rounded bg-black/30 border border-white/5 text-[11px] text-white/60 leading-tight"
                  >
                    <strong className="text-white/80 font-mono">{d.option}:</strong> {d.explanation}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Quiz Controls & Score Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#090D20] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
              Active Recall Assessment
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
              {answeredCount}/{totalQuestions} Answered
            </span>
          </div>
          <p className="text-[12.5px] text-white/60">
            Current Score: <span className="font-bold text-white font-mono">{correctCount}</span> / {totalQuestions}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Mode Toggle */}
          <div className="flex items-center p-1 rounded-xl bg-[#050814] border border-white/10">
            <button
              onClick={() => setViewMode('single')}
              className={`px-3 py-1.5 rounded-lg text-[11.5px] font-bold transition-all cursor-pointer ${
                viewMode === 'single'
                  ? 'bg-cyan-500 text-[#060916]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              One-by-One
            </button>
            <button
              onClick={() => setViewMode('all')}
              className={`px-3 py-1.5 rounded-lg text-[11.5px] font-bold transition-all cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-cyan-500 text-[#060916]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              View All 10
            </button>
          </div>

          {/* Reset Button */}
          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-[#050814] hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-all cursor-pointer"
            title="Reset Quiz"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Single View Mode */}
      {viewMode === 'single' ? (
        <div className="space-y-4">
          {/* Question dot navigator */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-2 rounded-xl bg-[#070A18] border border-white/5">
            {SIG_FIG_MCQS.map((q, idx) => {
              const isAns = userAnswers[q.id] !== undefined;
              const isCorr = isAns && userAnswers[q.id] === q.correctIndex;
              const isActive = activeQuestionIdx === idx;

              let dotClass =
                'w-7 h-7 rounded-lg font-mono text-[11px] font-bold flex items-center justify-center transition-all cursor-pointer border ';

              if (isActive) {
                dotClass += 'border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-sm';
              } else if (!isAns) {
                dotClass += 'border-white/5 bg-[#0C1126] text-white/50 hover:text-white';
              } else if (isCorr) {
                dotClass += 'border-emerald-500/40 bg-emerald-500/20 text-emerald-300';
              } else {
                dotClass += 'border-rose-500/40 bg-rose-500/20 text-rose-300';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => setActiveQuestionIdx(idx)}
                  className={dotClass}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Current Question */}
          {renderQuestionCard(SIG_FIG_MCQS[activeQuestionIdx], activeQuestionIdx)}

          {/* Prev / Next Buttons */}
          <div className="flex items-center justify-between pt-2">
            <button
              disabled={activeQuestionIdx === 0}
              onClick={() => setActiveQuestionIdx(prev => Math.max(0, prev - 1))}
              className="px-4 py-2 rounded-xl bg-[#0C1126] hover:bg-[#121938] border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white text-[12.5px] font-semibold flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Question</span>
            </button>

            <span className="text-[12px] text-white/40 font-mono">
              {activeQuestionIdx + 1} of {totalQuestions}
            </span>

            <button
              disabled={activeQuestionIdx === totalQuestions - 1}
              onClick={() => setActiveQuestionIdx(prev => Math.min(totalQuestions - 1, prev + 1))}
              className="px-4 py-2 rounded-xl bg-[#0C1126] hover:bg-[#121938] border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white text-[12.5px] font-semibold flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <span>Next Question</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* View All Mode */
        <div className="space-y-4">
          {SIG_FIG_MCQS.map((q, idx) => renderQuestionCard(q, idx))}
        </div>
      )}
    </div>
  );
}
