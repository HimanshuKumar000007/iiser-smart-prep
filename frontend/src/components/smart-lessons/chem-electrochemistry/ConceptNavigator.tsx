import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CHEM_CH11_MODULES } from './chemElectrochemistryData';

interface ConceptNavigatorProps {
  currentIndex: number;
  totalCount: number;
  onSelect: (index: number) => void;
}

export const ConceptNavigator: React.FC<ConceptNavigatorProps> = ({
  currentIndex,
  totalCount,
  onSelect,
}) => {
  const currentConcept = CHEM_CH11_MODULES[currentIndex] || CHEM_CH11_MODULES[0];
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < totalCount - 1;

  return (
    <div className="w-full mx-auto mb-5 sm:mb-8 flex items-center justify-between gap-1.5 sm:gap-4 p-1.5 sm:p-3 rounded-full bg-[#080C1F] border border-[#272B4B] shadow-xl box-border">
      <button
        type="button"
        onClick={() => hasPrevious && onSelect(currentIndex - 1)}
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

      <div className="text-center px-1 sm:px-3 flex-1 min-w-0">
        <span className="text-[9.5px] xs:text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider text-[#818cf8] sm:text-[#a78bfa] block font-heading mb-0.5">
          CONCEPT {currentIndex + 1} OF {totalCount} · {currentConcept.part}
        </span>
        <h3 className="text-[12px] xs:text-[13px] sm:text-[15.5px] font-bold text-white font-heading leading-tight tracking-tight line-clamp-1 max-w-xs sm:max-w-xl mx-auto">
          {currentConcept.title}
        </h3>
      </div>

      <button
        type="button"
        onClick={() => hasNext && onSelect(currentIndex + 1)}
        disabled={!hasNext}
        className={`flex items-center gap-1 sm:gap-1.5 px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-bold transition-all shrink-0 font-heading select-none ${
          hasNext
            ? 'bg-gradient-to-r from-[#5E4AE3] to-[#7B61FF] hover:from-[#6C58F0] hover:to-[#8A73FF] text-white shadow-[0_4px_18px_rgba(94,74,227,0.4)] active:scale-95 cursor-pointer'
            : 'bg-white/5 text-white/25 border border-white/5 cursor-not-allowed opacity-50'
        }`}
      >
        <span className="hidden sm:inline">Next</span>
        <span className="sm:hidden">Next</span>
        <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
      </button>
    </div>
  );
};
