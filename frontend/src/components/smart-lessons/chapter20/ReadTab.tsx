import React from 'react';
import { CONCEPTS } from './chapter20Data';
import { ConceptNavigator } from './ConceptNavigator';
import { FaradayHenryDetailedRead } from './module1-faraday-henry/FaradayHenryDetailedRead';
import { MagneticFluxDetailedRead } from './module2-magnetic-flux/MagneticFluxDetailedRead';
import { FaradayLawDetailedRead } from './module3-faraday-law/FaradayLawDetailedRead';
import { LenzLawDetailedRead } from './module4-lenz-law/LenzLawDetailedRead';
import { MotionalEmfDetailedRead } from './module5-motional-emf/MotionalEmfDetailedRead';
import { InductanceDetailedRead } from './module6-inductance/InductanceDetailedRead';
import { AcGeneratorDetailedRead } from './module7-ac-generator/AcGeneratorDetailedRead';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  completedConcepts: string[];
  onToggleComplete: (conceptId: string) => void;
}

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  completedConcepts,
  onToggleComplete,
}) => {
  const currentConcept = CONCEPTS[currentConceptIndex] || CONCEPTS[0];
  const isCompleted = completedConcepts.includes(currentConcept.id);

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
      case 'discovery-faraday-henry':
        return <FaradayHenryDetailedRead />;
      case 'magnetic-flux':
        return <MagneticFluxDetailedRead />;
      case 'faradays-law':
        return <FaradayLawDetailedRead />;
      case 'lenzs-law-energy':
        return <LenzLawDetailedRead />;
      case 'motional-emf':
        return <MotionalEmfDetailedRead />;
      case 'inductance':
        return <InductanceDetailedRead />;
      case 'ac-generator':
        return <AcGeneratorDetailedRead />;
      default:
        return <FaradayHenryDetailedRead />;
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Top Concept Navigator */}
      <ConceptNavigator
        concepts={CONCEPTS}
        currentConceptIndex={currentConceptIndex}
        totalConcepts={CONCEPTS.length}
        onSelectConcept={onSelectConcept}
        completedConcepts={completedConcepts}
      />

      {/* Main Module Content */}
      <main className="min-h-[500px]">
        {renderModuleContent()}
      </main>

      {/* Bottom Navigation & Completion Controls */}
      <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
        <button
          onClick={handlePrev}
          disabled={currentConceptIndex === 0}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition border cursor-pointer ${
            currentConceptIndex > 0
              ? 'bg-slate-900 border-slate-850 hover:bg-slate-800 text-white'
              : 'bg-slate-950/40 border-slate-900 text-slate-600 cursor-not-allowed opacity-50'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Module</span>
        </button>

        <button
          onClick={() => onToggleComplete(currentConcept.id)}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition shadow-md cursor-pointer ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-emerald-950/40'
              : 'bg-amber-500/10 text-amber-300 border border-amber-500/40 hover:bg-amber-500/20'
          }`}
        >
          <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-emerald-400' : 'text-amber-400'}`} />
          <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
        </button>

        <button
          onClick={handleNext}
          disabled={currentConceptIndex === CONCEPTS.length - 1}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition border cursor-pointer ${
            currentConceptIndex < CONCEPTS.length - 1
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black border-amber-400/40 shadow-lg shadow-amber-950/60'
              : 'bg-slate-950/40 border-slate-900 text-slate-600 cursor-not-allowed opacity-50'
          }`}
        >
          <span>Next Module</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
