import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { MathComplexModuleMeta } from './mathComplexData';

interface ConceptNavigatorProps {
  currentIndex: number;
  totalCount: number;
  currentConcept: MathComplexModuleMeta;
  isCompleted: boolean;
  onSelectConcept: (index: number) => void;
  onToggleComplete: () => void;
}

export function ConceptNavigator({
  currentIndex,
  totalCount,
  currentConcept,
  isCompleted,
  onSelectConcept,
  onToggleComplete
}: ConceptNavigatorProps) {
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < totalCount - 1;

  return (
    <div className="w-full bg-[#090D22]/90 border border-white/10 rounded-2xl p-3 sm:p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
      {/* Prev button */}
      <button
        onClick={() => hasPrev && onSelectConcept(currentIndex - 1)}
        disabled={!hasPrev}
        className={`w-full sm:w-auto px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-heading font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
          hasPrev
            ? 'bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10'
            : 'opacity-30 cursor-not-allowed text-white/40'
        }`}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Previous Module</span>
      </button>

      {/* Middle Concept indicator & Mark Complete */}
      <div className="flex flex-col items-center gap-1.5 text-center">
        <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-semibold">
          CONCEPT {currentIndex + 1} OF {totalCount}
        </span>
        <h3 className="text-xs sm:text-sm font-semibold text-white font-heading truncate max-w-xs sm:max-w-md">
          {currentConcept.title}
        </h3>
        <button
          onClick={onToggleComplete}
          className={`mt-1 px-3 py-1 rounded-full text-[11px] font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
              : 'bg-white/5 text-white/60 hover:text-white border border-white/10 hover:bg-white/10'
          }`}
        >
          <CheckCircle2 className={`w-3.5 h-3.5 ${isCompleted ? 'text-emerald-400 fill-emerald-400/20' : 'text-white/40'}`} />
          <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
        </button>
      </div>

      {/* Next button */}
      <button
        onClick={() => hasNext && onSelectConcept(currentIndex + 1)}
        disabled={!hasNext}
        className={`w-full sm:w-auto px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-heading font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
          hasNext
            ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold shadow-md'
            : 'opacity-30 cursor-not-allowed text-white/40 border border-white/5'
        }`}
      >
        <span>Next Module</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
