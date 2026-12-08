import { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw, Sparkles, Award, ArrowRight, ShieldCheck } from 'lucide-react';
import katex from 'katex';
import { CONCEPT_CHECK_MCQS, ConceptCheckMCQ } from './siDetailedReadData';

export function SiConceptCheckQuiz() {
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<string, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [mode, setMode] = useState<'card' | 'all'>('card');

  const currentQ = CONCEPT_CHECK_MCQS[currentIdx] || CONCEPT_CHECK_MCQS[0];

  const handleSelect = (qId: string, optIdx: number) => {
    if (submittedQuestions[qId]) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleSubmit = (qId: string) => {
    if (userAnswers[qId] === undefined) return;
    setSubmittedQuestions((prev) => ({ ...prev, [qId]: true }));
  };

  const handleResetQuestion = (qId: string) => {
    setUserAnswers((prev) => {
      const copy = { ...prev };
      delete copy[qId];
      return copy;
    });
    setSubmittedQuestions((prev) => {
      const copy = { ...prev };
      delete copy[qId];
      return copy;
    });
  };

  const handleResetAll = () => {
    setUserAnswers({});
    setSubmittedQuestions({});
    setCurrentIdx(0);
  };

  const totalAnswered = Object.keys(submittedQuestions).length;
  const correctCount = Object.entries(submittedQuestions).filter(
    ([qId, isSubmitted]) => {
      if (!isSubmitted) return false;
      const q = CONCEPT_CHECK_MCQS.find((item) => item.id === qId);
      return q && userAnswers[qId] === q.correctIndex;
    }
  ).length;

  const scorePercentage = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0B1022] p-4 sm:p-6 space-y-6 my-6 shadow-2xl">
      {/* Quiz Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-[15px] sm:text-[16px] font-bold text-white font-heading">
              Active Recall & Concept Check
            </h4>
            <p className="text-[12px] text-white/60">
              10 exam-calibrated questions testing definitions, prefixes, coherence, and writing rules.
            </p>
          </div>
        </div>

        {/* View Switcher & Reset */}
        <div className="flex items-center gap-2">
          <div className="bg-white/5 p-1 rounded-xl flex gap-1 border border-white/5">
            <button
              onClick={() => setMode('card')}
              className={`px-2.5 py-1 rounded-lg text-[11.5px] font-medium transition-all cursor-pointer ${
                mode === 'card' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-white/50 hover:text-white'
              }`}
            >
              One-by-One
            </button>
            <button
              onClick={() => setMode('all')}
              className={`px-2.5 py-1 rounded-lg text-[11.5px] font-medium transition-all cursor-pointer ${
                mode === 'all' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-white/50 hover:text-white'
              }`}
            >
              View All (10)
            </button>
          </div>

          <button
            onClick={handleResetAll}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer border border-white/5"
            title="Reset Quiz"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress & Score Tracker */}
      <div className="p-3.5 rounded-xl bg-[#060914] border border-white/5 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-[12.5px] text-white/70">
          <Award className="w-4 h-4 text-emerald-400" />
          <span>
            Progress: <strong>{totalAnswered} / {CONCEPT_CHECK_MCQS.length} Answered</strong>
          </span>
          {totalAnswered > 0 && (
            <span className="text-white/40">• Score: <strong className="text-emerald-400">{correctCount} Correct ({scorePercentage}%)</strong></span>
          )}
        </div>

        {/* Question Dot Navigator */}
        <div className="flex gap-1.5 flex-wrap">
          {CONCEPT_CHECK_MCQS.map((q, idx) => {
            const isSub = submittedQuestions[q.id];
            const isCorr = isSub && userAnswers[q.id] === q.correctIndex;
            const isWrong = isSub && !isCorr;

            let dotColor = 'bg-white/10 text-white/50';
            if (isCorr) dotColor = 'bg-emerald-500/30 text-emerald-300 border-emerald-500/40';
            else if (isWrong) dotColor = 'bg-rose-500/30 text-rose-300 border-rose-500/40';
            else if (currentIdx === idx) dotColor = 'bg-cyan-500/30 text-cyan-200 border-cyan-400';

            return (
              <button
                key={q.id}
                onClick={() => {
                  setCurrentIdx(idx);
                  if (mode === 'all') {
                    const el = document.getElementById(q.id);
                    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }}
                className={`w-6 h-6 rounded-lg text-[11px] font-mono font-bold flex items-center justify-center border transition-all cursor-pointer ${dotColor}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode A: Single Card View */}
      {mode === 'card' && (
        <div className="space-y-4">
          <QuestionBlock
            q={currentQ}
            selectedIdx={userAnswers[currentQ.id]}
            isSubmitted={!!submittedQuestions[currentQ.id]}
            onSelect={(optIdx) => handleSelect(currentQ.id, optIdx)}
            onSubmit={() => handleSubmit(currentQ.id)}
            onReset={() => handleResetQuestion(currentQ.id)}
          />

          {/* Prev / Next Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[12px] text-white/70 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed border border-white/5 cursor-pointer font-medium"
            >
              ← Previous Question
            </button>
            <span className="text-[12px] text-white/40 font-mono">
              Question {currentIdx + 1} of {CONCEPT_CHECK_MCQS.length}
            </span>
            <button
              onClick={() => setCurrentIdx((prev) => Math.min(CONCEPT_CHECK_MCQS.length - 1, prev + 1))}
              disabled={currentIdx === CONCEPT_CHECK_MCQS.length - 1}
              className="px-3.5 py-1.5 rounded-xl bg-cyan-600/30 hover:bg-cyan-600/50 text-[12px] text-cyan-200 disabled:opacity-30 disabled:cursor-not-allowed border border-cyan-500/30 cursor-pointer font-medium"
            >
              Next Question →
            </button>
          </div>
        </div>
      )}

      {/* Mode B: Full List View */}
      {mode === 'all' && (
        <div className="space-y-6">
          {CONCEPT_CHECK_MCQS.map((q) => (
            <div key={q.id} id={q.id}>
              <QuestionBlock
                q={q}
                selectedIdx={userAnswers[q.id]}
                isSubmitted={!!submittedQuestions[q.id]}
                onSelect={(optIdx) => handleSelect(q.id, optIdx)}
                onSubmit={() => handleSubmit(q.id)}
                onReset={() => handleResetQuestion(q.id)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function QuestionBlock({
  q,
  selectedIdx,
  isSubmitted,
  onSelect,
  onSubmit,
  onReset,
}: {
  q: ConceptCheckMCQ;
  selectedIdx: number | undefined;
  isSubmitted: boolean;
  onSelect: (optIdx: number) => void;
  onSubmit: () => void;
  onReset: () => void;
}) {
  const isCorrect = isSubmitted && selectedIdx === q.correctIndex;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-white/5 space-y-4 shadow-lg">
      {/* Question Header */}
      <div className="flex items-start gap-3">
        <span className="w-6 h-6 rounded-lg bg-cyan-500/15 text-cyan-300 font-bold font-mono text-[12px] flex items-center justify-center shrink-0 mt-0.5 border border-cyan-500/20">
          {q.questionNumber}
        </span>
        <div className="flex-1">
          <p className="text-[14px] sm:text-[14.5px] font-medium text-white/95 leading-relaxed">
            {q.question}
          </p>
        </div>
      </div>

      {/* Options */}
      <div className="space-y-2.5 pl-0 sm:pl-9">
        {q.options.map((opt, optIdx) => {
          let optStyle = 'border-white/10 bg-white/[0.02] text-white/80 hover:bg-white/[0.05] hover:border-white/20';

          if (isSubmitted) {
            if (optIdx === q.correctIndex) {
              optStyle = 'border-emerald-500/60 bg-emerald-950/40 text-emerald-200 font-semibold shadow-sm shadow-emerald-500/10';
            } else if (selectedIdx === optIdx) {
              optStyle = 'border-rose-500/60 bg-rose-950/40 text-rose-200 line-through';
            } else {
              optStyle = 'border-white/5 bg-white/[0.01] text-white/40 opacity-50';
            }
          } else if (selectedIdx === optIdx) {
            optStyle = 'border-cyan-400 bg-cyan-950/50 text-cyan-100 font-medium shadow-sm shadow-cyan-500/20';
          }

          return (
            <button
              key={optIdx}
              disabled={isSubmitted}
              onClick={() => onSelect(optIdx)}
              className={`w-full text-left p-3 sm:p-3.5 rounded-xl border text-[13px] flex items-center justify-between gap-3 transition-all cursor-pointer ${optStyle}`}
            >
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full border border-current/30 flex items-center justify-center text-[10px] font-mono font-bold shrink-0">
                  {String.fromCharCode(65 + optIdx)}
                </span>
                <span>{opt}</span>
              </div>
              {isSubmitted && optIdx === q.correctIndex && (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              )}
              {isSubmitted && selectedIdx === optIdx && optIdx !== q.correctIndex && (
                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Action Submit / Retry */}
      <div className="pl-0 sm:pl-9 flex items-center justify-between pt-1">
        {!isSubmitted ? (
          <button
            onClick={onSubmit}
            disabled={selectedIdx === undefined}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-30 disabled:cursor-not-allowed text-[#060916] font-bold text-[12.5px] transition-all cursor-pointer shadow-md shadow-cyan-500/20 font-heading"
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-[12px] font-medium transition-colors cursor-pointer border border-white/5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>
        )}
      </div>

      {/* Explanatory Feedback (Only after submission) */}
      {isSubmitted && (
        <div
          className={`pl-0 sm:pl-9 pt-2 space-y-2 animate-in fade-in duration-200 ${
            isCorrect ? 'text-emerald-300' : 'text-rose-300'
          }`}
        >
          <div className="p-3.5 rounded-xl bg-[#0C1226] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 font-bold text-[13px] font-heading">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-emerald-400">Excellent! Correct Answer</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span className="text-rose-400">Not quite. Let\'s understand why:</span>
                </>
              )}
            </div>
            <p className="text-[12.5px] text-white/85 leading-relaxed font-sans">
              {q.explanation}
            </p>

            {/* Distractor notes */}
            {q.distractorNotes && q.distractorNotes.length > 0 && (
              <div className="mt-2 pt-2 border-t border-white/5 space-y-1 text-[11.5px] text-white/60">
                <span className="font-bold text-white/40 uppercase block text-[10px]">Distractor Analysis:</span>
                {q.distractorNotes.map((note, idx) => (
                  <div key={idx} className="flex items-start gap-1.5">
                    <span className="text-cyan-400">•</span>
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
