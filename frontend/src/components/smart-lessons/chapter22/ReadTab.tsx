import React from 'react';
import { CONCEPTS } from './chapter22Data';
import { ConceptNavigator } from './ConceptNavigator';
import { DisplacementCurrentDetailedRead } from './module1-displacement-current/DisplacementCurrentDetailedRead';
import { EmWavesDetailedRead } from './module2-em-waves/EmWavesDetailedRead';
import { EmSpectrumDetailedRead } from './module3-em-spectrum/EmSpectrumDetailedRead';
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
      case 'displacement-current':
        return <DisplacementCurrentDetailedRead />;
      case 'em-waves':
        return <EmWavesDetailedRead />;
      case 'em-spectrum':
        return <EmSpectrumDetailedRead />;
      default:
        return <DisplacementCurrentDetailedRead />;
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
              ? 'bg-slate-900 border-slate-800 hover:bg-slate-800 text-white'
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
              : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-950/50 hover:shadow-lg'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
        </button>

        <button
          onClick={handleNext}
          disabled={currentConceptIndex === CONCEPTS.length - 1}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition border cursor-pointer ${
            currentConceptIndex < CONCEPTS.length - 1
              ? 'bg-slate-900 border-slate-800 hover:bg-slate-800 text-white'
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
