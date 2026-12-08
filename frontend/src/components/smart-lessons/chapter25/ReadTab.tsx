import React from 'react';
import { CONCEPTS } from './chapter25Data';
import { ConceptNavigator } from './ConceptNavigator';
import { EmissionDetailedRead } from './module1-emission/EmissionDetailedRead';
import { PhotoelectricDetailedRead } from './module2-photoelectric/PhotoelectricDetailedRead';
import { PhotoelectricGraphsDetailedRead } from './module3-experimental-study/PhotoelectricGraphsDetailedRead';
import { ClassicalVsQuantumDetailedRead } from './module4-wave-theory-failure/ClassicalVsQuantumDetailedRead';
import { EinsteinEquationDetailedRead } from './module5-einstein-equation/EinsteinEquationDetailedRead';
import { PhotonDetailedRead } from './module6-photon/PhotonDetailedRead';
import { MatterWavesDetailedRead } from './module7-matter-waves/MatterWavesDetailedRead';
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
      case 'electron-emission':
        return <EmissionDetailedRead />;
      case 'photoelectric-effect':
        return <PhotoelectricDetailedRead />;
      case 'experimental-study':
        return <PhotoelectricGraphsDetailedRead />;
      case 'wave-theory-failure':
        return <ClassicalVsQuantumDetailedRead />;
      case 'einstein-photoelectric-equation':
        return <EinsteinEquationDetailedRead />;
      case 'photon-particle-nature':
        return <PhotonDetailedRead />;
      case 'matter-waves-de-broglie':
        return <MatterWavesDetailedRead />;
      default:
        return <EmissionDetailedRead />;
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
              : 'bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-black shadow-sky-950/50 hover:shadow-lg'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Marked as Completed ✓' : 'Mark Module as Completed'}</span>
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
export default ReadTab;
