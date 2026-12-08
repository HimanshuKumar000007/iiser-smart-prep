import React from 'react';
import { Check, CheckCircle2, ChevronRight, RotateCcw } from 'lucide-react';

interface LessonCompletionProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept: () => void;
  hasNextConcept: boolean;
}

export function LessonCompletion({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept
}: LessonCompletionProps) {
  return (
    <div className="pt-6 pb-2 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
      <button
        onClick={onToggleComplete}
        className={`w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-[14.5px] font-bold transition-all cursor-pointer font-heading ${
          isCompleted
            ? 'bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-950/60'
            : 'bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 hover:text-white'
        }`}
      >
        {isCompleted ? (
          <>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Completed (Click to Revisit)</span>
          </>
        ) : (
          <>
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Mark as Complete</span>
          </>
        )}
      </button>

      {hasNextConcept ? (
        <button
          onClick={onNextConcept}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-[14.5px] font-bold shadow-lg shadow-violet-600/20 transition-all cursor-pointer font-heading"
        >
          <span>Next Concept</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      ) : (
        <div className="text-[13.5px] text-emerald-400 font-bold flex items-center gap-1.5 font-heading">
          <CheckCircle2 className="w-4 h-4" />
          <span>You have reached the final concept!</span>
        </div>
      )}
    </div>
  );
}
