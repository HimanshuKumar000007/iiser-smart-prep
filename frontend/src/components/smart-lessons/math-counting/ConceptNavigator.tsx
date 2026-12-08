import React from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { MATH_COUNTING_MODULES, MathCountingModuleMeta } from './mathCountingData';

interface ConceptNavigatorProps {
  currentIndex: number;
  onSelectConcept: (index: number) => void;
  completedConcepts: boolean[];
}

export function ConceptNavigator({
  currentIndex,
  onSelectConcept,
  completedConcepts,
}: ConceptNavigatorProps) {
  const current = MATH_COUNTING_MODULES[currentIndex] || MATH_COUNTING_MODULES[0];
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < MATH_COUNTING_MODULES.length - 1;

  return (
    <div className="w-full bg-[#090D22] border border-white/10 rounded-2xl p-3 sm:p-4 mb-6 shadow-md flex items-center justify-between gap-2 sm:gap-4">
      {/* Prev Button */}
      <button
        onClick={() => canGoPrev && onSelectConcept(currentIndex - 1)}
        disabled={!canGoPrev}
        className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-[13px] font-heading font-bold transition-all cursor-pointer ${
          canGoPrev
            ? 'bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10'
            : 'opacity-30 cursor-not-allowed text-white/30 border border-transparent'
        }`}
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Previous Concept</span>
        <span className="sm:hidden">Prev</span>
      </button>

      {/* Middle Meta Info */}
      <div className="flex flex-col items-center text-center px-1 truncate">
        <span className="text-[10px] sm:text-[11px] font-mono text-amber-300 font-bold uppercase tracking-wider">
          Concept {currentIndex + 1} of {MATH_COUNTING_MODULES.length}
        </span>
        <h3 className="text-xs sm:text-sm font-bold text-white font-heading truncate max-w-[200px] xs:max-w-xs sm:max-w-md">
          {current.title}
        </h3>
      </div>

      {/* Next Button */}
      <button
        onClick={() => canGoNext && onSelectConcept(currentIndex + 1)}
        disabled={!canGoNext}
        className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-[13px] font-heading font-bold transition-all cursor-pointer ${
          canGoNext
            ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30'
            : 'opacity-30 cursor-not-allowed text-white/30 border border-transparent'
        }`}
      >
        <span className="hidden sm:inline">Next Concept</span>
        <span className="sm:hidden">Next</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
