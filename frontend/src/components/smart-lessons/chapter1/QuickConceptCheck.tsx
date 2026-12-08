import { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw, Sparkles } from 'lucide-react';
import { ConceptCheckQuestion } from './chapter1Data';

export function QuickConceptCheck({ questions }: { questions: ConceptCheckQuestion[] }) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  const handleSelect = (questionId: string, optionIdx: number) => {
    if (submitted[questionId]) return;
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmit = (questionId: string) => {
    if (selectedAnswers[questionId] === undefined) return;
    setSubmitted(prev => ({ ...prev, [questionId]: true }));
  };

  const handleReset = (questionId: string) => {
    setSelectedAnswers(prev => {
      const copy = { ...prev };
      delete copy[questionId];
      return copy;
    });
    setSubmitted(prev => {
      const copy = { ...prev };
      delete copy[questionId];
      return copy;
    });
  };

  if (!questions || questions.length === 0) return null;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0C1022] p-5 sm:p-6 space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-[14px] font-bold text-white tracking-wide">
              Quick Concept Check
            </h4>
            <p className="text-[11.5px] text-white/50">
              Verify your comprehension before proceeding to the next concept
            </p>
          </div>
        </div>
        <span className="text-[11px] font-medium text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-full border border-cyan-500/20">
          {questions.length} Quick Questions
        </span>
      </div>

      <div className="space-y-6">
        {questions.map((q, qIndex) => {
          const isAnswered = submitted[q.id];
          const chosen = selectedAnswers[q.id];
          const isCorrect = isAnswered && chosen === q.correctIndex;

          return (
            <div key={q.id} className="p-4 rounded-xl bg-[#070A18] border border-white/5 space-y-3.5">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-white/5 text-white/60 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 border border-white/10">
                  {qIndex + 1}
                </span>
                <p className="text-[13.5px] font-medium text-white/90 leading-snug">
                  {q.question}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-2 pl-7">
                {q.options.map((opt, optIdx) => {
                  let optStyle = 'border-white/5 bg-white/[0.02] text-white/70 hover:bg-white/[0.05] hover:border-white/10';

                  if (isAnswered) {
                    if (optIdx === q.correctIndex) {
                      optStyle = 'border-emerald-500/50 bg-emerald-950/30 text-emerald-300 font-medium';
                    } else if (chosen === optIdx) {
                      optStyle = 'border-rose-500/50 bg-rose-950/30 text-rose-300 line-through';
                    } else {
                      optStyle = 'border-white/5 bg-white/[0.01] text-white/40 opacity-50';
                    }
                  } else if (chosen === optIdx) {
                    optStyle = 'border-cyan-500/50 bg-cyan-950/40 text-cyan-200 font-medium';
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={isAnswered}
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`w-full text-left p-3 rounded-xl border text-[13px] flex items-center justify-between gap-3 transition-all cursor-pointer ${optStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && optIdx === q.correctIndex && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {isAnswered && chosen === optIdx && optIdx !== q.correctIndex && (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Actions & Feedback */}
              <div className="pl-7 pt-1 flex items-center justify-between flex-wrap gap-2">
                {!isAnswered ? (
                  <button
                    disabled={chosen === undefined}
                    onClick={() => handleSubmit(q.id)}
                    className="px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:opacity-30 disabled:cursor-not-allowed text-black font-semibold text-[12px] transition-colors cursor-pointer"
                  >
                    Check Answer
                  </button>
                ) : (
                  <div className="w-full space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                        {isCorrect ? (
                          <span className="text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" /> Correct!
                          </span>
                        ) : (
                          <span className="text-rose-400 flex items-center gap-1">
                            <XCircle className="w-4 h-4" /> Incorrect
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => handleReset(q.id)}
                        className="text-[11px] text-white/40 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" /> Try Again
                      </button>
                    </div>

                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 text-[12px] text-white/70 leading-relaxed">
                      <strong className="text-white/90">Explanation: </strong>
                      {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
