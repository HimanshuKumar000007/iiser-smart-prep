import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CONCEPTS } from './chapter26Data';

interface ConceptNavigatorProps {
  currentConceptIndex?: number;
  currentIndex?: number;
  onSelectConcept?: (index: number) => void;
  onSelect?: (index: number) => void;
  totalConcepts?: number;
  concepts?: any[];
  completedConcepts?: string[];
  completedIds?: string[];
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
            : 'opacity-25 text-white/30 cursor-not-allowed border border-transparent'
        }`}
        aria-label="Previous Module"
      >
        <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        <span className="hidden sm:inline">Prev</span>
      </button>

      {/* Center Indicator with Module Badge & Pills */}
      <div className="flex flex-col items-center gap-1 sm:gap-1.5 min-w-0 flex-1 px-1 sm:px-2">
        <div className="flex items-center gap-1.5 sm:gap-2 max-w-full">
          <span className="px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-[#6366F1]/20 text-[#818CF8] border border-[#6366F1]/40 shrink-0 font-mono">
            {currentConcept.id}
          </span>
          <span className="text-xs sm:text-[14px] font-bold text-white tracking-wide truncate text-center font-heading">
            {currentConcept.title}
          </span>
        </div>

        {/* Step indicator pills */}
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto max-w-full py-0.5 no-scrollbar">
          {CONCEPTS.map((c, i) => (
            <button
              key={c.id}
              onClick={() => selectFn(i)}
              className={`h-1.5 sm:h-2 rounded-full transition-all cursor-pointer ${
                i === activeIdx
                  ? 'w-5 sm:w-8 bg-[#6366F1] shadow-md shadow-[#6366F1]/50'
                  : 'w-2 sm:w-2.5 bg-white/20 hover:bg-white/40'
              }`}
              title={`${c.id}: ${c.title}`}
              aria-label={`Jump to ${c.title}`}
            />
          ))}
        </div>
      </div>

      {/* Next Button */}
      <button
        onClick={() => hasNext && selectFn(activeIdx + 1)}
        disabled={!hasNext}
        className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all shrink-0 font-heading select-none ${
          hasNext
            ? 'bg-[#6366F1] hover:bg-[#4F46E5] text-white active:scale-95 cursor-pointer shadow-md shadow-[#6366F1]/30'
            : 'opacity-25 text-white/30 cursor-not-allowed border border-transparent'
        }`}
        aria-label="Next Module"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </button>
    </div>
  );
}
