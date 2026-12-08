import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BIO_CH04_MODULES } from './bioPlantPhysioData';

interface ConceptNavigatorProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  totalConcepts: number;
}

export function ConceptNavigator({
  currentConceptIndex,
  onSelectConcept,
  totalConcepts,
}: ConceptNavigatorProps) {
  const currentConcept = BIO_CH04_MODULES[currentConceptIndex] || BIO_CH04_MODULES[0];
  const hasPrevious = currentConceptIndex > 0;
  const hasNext = currentConceptIndex < totalConcepts - 1;

  return (
    <div className="w-full mx-auto mb-5 sm:mb-8 flex items-center justify-between gap-1.5 sm:gap-4 p-1.5 sm:p-3 rounded-full bg-[#080C1F] border border-[#272B4B] shadow-xl box-border">
      <button
        type="button"
        onClick={() => hasPrevious && onSelectConcept(currentConceptIndex - 1)}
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
          MODULE {String(currentConceptIndex + 1).padStart(2, '0')} OF {totalConcepts} · {currentConcept.shortTitle}
        </span>
        <h3 className="text-[12px] xs:text-[13px] sm:text-[15.5px] font-bold text-white font-heading leading-tight tracking-tight line-clamp-1 max-w-xs sm:max-w-xl mx-auto">
          {currentConcept.title}
        </h3>
      </div>

      <button
        type="button"
        onClick={() => hasNext && onSelectConcept(currentConceptIndex + 1)}
        disabled={!hasNext}
        className={`flex items-center gap-1 sm:gap-1.5 px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-bold transition-all shrink-0 font-heading select-none ${
          hasNext
            ? 'bg-gradient-to-r from-[#6366f1] via-[#7c3aed] to-[#8b5cf6] hover:from-[#4f46e5] hover:to-[#7c3aed] text-white border border-indigo-400/30 active:scale-95 cursor-pointer shadow-lg shadow-indigo-950/60'
            : 'text-white/20 border border-transparent cursor-not-allowed opacity-40'
        }`}
      >
        <span>Next</span>
        <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
      </button>
    </div>
  );
}
