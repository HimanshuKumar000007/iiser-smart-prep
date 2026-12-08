import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CONCEPTS } from './chapter16Data';

interface ConceptNavigatorProps {
  currentConceptIndex?: number;
  currentIndex?: number;
  onSelectConcept?: (index: number) => void;
  onSelect?: (index: number) => void;
  totalConcepts?: number;
  concepts?: any[];
  completedIds?: string[];
  completedConcepts?: string[];
}

export function ConceptNavigator({
  currentConceptIndex,
  currentIndex,
  onSelectConcept,
  onSelect,
  totalConcepts,
  concepts
}: ConceptNavigatorProps) {
  const activeIdx = currentConceptIndex !== undefined ? currentConceptIndex : (currentIndex !== undefined ? currentIndex : 0);
  const total = totalConcepts || concepts?.length || CONCEPTS.length;
  const selectFn = onSelectConcept || onSelect || (() => {});

  const currentConcept = CONCEPTS[activeIdx] || CONCEPTS[0];
  const hasPrevious = activeIdx > 0;
  const hasNext = activeIdx < total - 1;

  return (
    <div className="w-full mx-auto mb-5 sm:mb-8 flex items-center justify-between gap-1.5 sm:gap-4 p-1.5 sm:p-3 rounded-full bg-[#080C1F] border border-[#272B4B] shadow-xl box-border">
      {/* Previous Button */}
      <button
        onClick={() => hasPrevious && selectFn(activeIdx - 1)}
        disabled={!hasPrevious}
        className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all shrink-0 font-heading select-none ${
          hasPrevious
            ? 'bg-white/5 hover:bg-white/10 text-white/90 border border-white/10 active:scale-95 cursor-pointer shadow-sm'
            : 'text-white/20 border border-transparent cursor-not-allowed opacity-40'
        }`}
      >
        <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        <span className="hidden sm:inline">Previous</span>
        <span className="sm:hidden">Prev</span>
      </button>

      {/* Center Concept Indicator */}
      <div className="text-center px-1 sm:px-3 flex-1 min-w-0">
        <span className="text-[9.5px] xs:text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-400 block font-heading mb-0.5">
          MODULE {activeIdx + 1} OF {total}
        </span>
        <h3 className="text-[12px] xs:text-[13px] sm:text-[15.5px] font-bold text-white font-heading leading-tight tracking-tight line-clamp-1 max-w-xs sm:max-w-xl mx-auto">
          {currentConcept.title}
        </h3>
      </div>

      {/* Next Button */}
      <button
        onClick={() => hasNext && selectFn(activeIdx + 1)}
        disabled={!hasNext}
        className={`flex items-center gap-1 sm:gap-1.5 px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-bold transition-all shrink-0 font-heading select-none ${
          hasNext
            ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black border border-amber-400/30 active:scale-95 cursor-pointer shadow-lg shadow-amber-950/60'
            : 'text-white/20 border border-transparent cursor-not-allowed opacity-40'
        }`}
      >
        <span>Next</span>
        <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
      </button>
    </div>
  );
}

export default ConceptNavigator;
