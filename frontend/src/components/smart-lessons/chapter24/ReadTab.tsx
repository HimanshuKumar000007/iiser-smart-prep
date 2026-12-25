import React from 'react';
import { CONCEPTS } from './chapter24Data';
import { ConceptNavigator } from './ConceptNavigator';
import { HuygensWavefrontDetailedRead } from './module1-huygens/HuygensWavefrontDetailedRead';
import { HuygensReflectionRefractionDetailedRead } from './module2-reflection-refraction/HuygensReflectionRefractionDetailedRead';
import { WaveSuperpositionDetailedRead } from './module3-superposition/WaveSuperpositionDetailedRead';
import { YdseInterferenceDetailedRead } from './module4-ydse/YdseInterferenceDetailedRead';
import { SingleSlitDiffractionDetailedRead } from './module5-diffraction/SingleSlitDiffractionDetailedRead';
import { PolarisationDetailedRead } from './module6-polarisation/PolarisationDetailedRead';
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
      case 'huygens-wavefronts':
        return <HuygensWavefrontDetailedRead />;
      case 'reflection-refraction':
        return <HuygensReflectionRefractionDetailedRead />;
      case 'wave-superposition':
        return <WaveSuperpositionDetailedRead />;
      case 'ydse-interference':
        return <YdseInterferenceDetailedRead />;
      case 'single-slit-diffraction':
        return <SingleSlitDiffractionDetailedRead />;
      case 'polarisation-malus':
        return <PolarisationDetailedRead />;
      default:
        return <HuygensWavefrontDetailedRead />;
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
          onClick={() => onToggleComplete(currentConceptIndex)}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition shadow-md cursor-pointer ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-emerald-950/40'
              : 'bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-black shadow-cyan-950/50 hover:shadow-lg'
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
