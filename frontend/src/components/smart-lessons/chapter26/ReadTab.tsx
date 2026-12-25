import React from 'react';
import { CONCEPTS } from './chapter26Data';
import { ConceptNavigator } from './ConceptNavigator';
import { RutherfordDetailedRead } from './module1-rutherford/RutherfordDetailedRead';
import { AtomicSpectraDetailedRead } from './module2-spectra/AtomicSpectraDetailedRead';
import { BohrModelDetailedRead } from './module3-bohr-model/BohrModelDetailedRead';
import { HydrogenLinesDetailedRead } from './module4-hydrogen-lines/HydrogenLinesDetailedRead';
import { DeBroglieBohrDetailedRead } from './module5-debroglie-bohr/DeBroglieBohrDetailedRead';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  completedConcepts: boolean[];
  onToggleComplete: (index: number) => void;
}

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  completedConcepts,
  onToggleComplete,
}) => {
  const currentConcept = CONCEPTS[currentConceptIndex] || CONCEPTS[0];
  const isCompleted = completedConcepts[currentConceptIndex];

  const handlePrev = () => {
    if (currentConceptIndex > 0) {
      onSelectConcept(currentConceptIndex - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (currentConceptIndex < CONCEPTS.length - 1) {
      onSelectConcept(currentConceptIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Render current module content
  const renderModuleContent = () => {
    switch (currentConcept.id) {
      case 'rutherford-scattering':
      case 'rutherford-model':
        return <RutherfordDetailedRead onNext={handleNext} onPrev={undefined} />;
      case 'atomic-spectra':
        return <AtomicSpectraDetailedRead onNext={handleNext} onPrev={handlePrev} />;
      case 'bohr-model':
        return <BohrModelDetailedRead onNext={handleNext} onPrev={handlePrev} />;
      case 'hydrogen-lines':
        return <HydrogenLinesDetailedRead onNext={handleNext} onPrev={handlePrev} />;
      case 'debroglie-bohr':
        return <DeBroglieBohrDetailedRead onNext={undefined} onPrev={handlePrev} />;
      default:
        return <RutherfordDetailedRead onNext={handleNext} onPrev={undefined} />;
    }
  };

  return (
    <div className="w-full">
      {/* Top Concept Navigator */}
      <ConceptNavigator
        currentConceptIndex={currentConceptIndex}
        onSelectConcept={onSelectConcept}
        totalConcepts={CONCEPTS.length}
      />

      {/* Main Module Content */}
      <div className="min-h-[500px]">
        {renderModuleContent()}
      </div>

      {/* Bottom Sticky Action Bar: Prev / Mark Completed / Next */}
      <div className="mt-12 pt-6 border-t border-[#272B4B] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#080C1F]/60 p-4 rounded-2xl backdrop-blur-sm">
        <button
          onClick={handlePrev}
          disabled={currentConceptIndex === 0}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            currentConceptIndex > 0
              ? 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
              : 'opacity-30 cursor-not-allowed text-slate-500 border border-transparent'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          Previous Module
        </button>

        <button
          onClick={() => onToggleComplete(currentConceptIndex)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
              : 'bg-white/5 hover:bg-white/10 text-white/80 border-white/10'
          }`}
        >
          <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-emerald-400' : 'text-slate-400'}`} />
          {isCompleted ? 'Module Completed' : 'Mark Module Complete'}
        </button>

        <button
          onClick={handleNext}
          disabled={currentConceptIndex === CONCEPTS.length - 1}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            currentConceptIndex < CONCEPTS.length - 1
              ? 'bg-[#6366F1] hover:bg-[#4F46E5] text-white shadow-lg shadow-[#6366F1]/30'
              : 'opacity-30 cursor-not-allowed text-slate-500 border border-transparent'
          }`}
        >
          Next Module
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
