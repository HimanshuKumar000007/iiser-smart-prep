import React from 'react';
import { CONCEPTS } from './chapter17Data';
import { ConceptNavigator } from './ConceptNavigator';
import { ElectricCurrentDetailedRead } from './module1-electric-current/ElectricCurrentDetailedRead';
import { CurrentsInConductorsDetailedRead } from './module2-currents-in-conductors/CurrentsInConductorsDetailedRead';
import { OhmsLawDetailedRead } from './module3-ohms-law/OhmsLawDetailedRead';
import { DriftVelocityDetailedRead } from './module4-drift-velocity/DriftVelocityDetailedRead';
import { LimitationsOhmsLawDetailedRead } from './module5-limitations-ohms-law/LimitationsOhmsLawDetailedRead';
import { ResistivityMaterialsDetailedRead } from './module6-resistivity-materials/ResistivityMaterialsDetailedRead';
import { TemperatureDependenceDetailedRead } from './module7-temperature-dependence/TemperatureDependenceDetailedRead';
import { ElectricalEnergyPowerDetailedRead } from './module8-electrical-energy-power/ElectricalEnergyPowerDetailedRead';
import { CellsEmfInternalResistanceDetailedRead } from './module9-cells-emf-internal-resistance/CellsEmfInternalResistanceDetailedRead';
import { ResistorsCellsSeriesParallelDetailedRead } from './module10-resistors-cells-series-parallel/ResistorsCellsSeriesParallelDetailedRead';
import { KirchhoffsRulesDetailedRead } from './module11-kirchhoffs-rules/KirchhoffsRulesDetailedRead';
import { WheatstoneBridgeDetailedRead } from './module12-wheatstone-bridge/WheatstoneBridgeDetailedRead';
import { ChevronLeft, ChevronRight, CheckCircle2, BookOpen } from 'lucide-react';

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

  // Render current module component
  const renderModuleContent = () => {
    switch (currentConcept.id) {
      case 'electric-current':
        return <ElectricCurrentDetailedRead />;
      case 'currents-in-conductors':
        return <CurrentsInConductorsDetailedRead />;
      case 'ohms-law':
        return <OhmsLawDetailedRead />;
      case 'drift-velocity-resistivity':
        return <DriftVelocityDetailedRead />;
      case 'limitations-ohms-law':
        return <LimitationsOhmsLawDetailedRead />;
      case 'resistivity-materials':
        return <ResistivityMaterialsDetailedRead />;
      case 'temperature-dependence':
        return <TemperatureDependenceDetailedRead />;
      case 'electrical-energy-power':
        return <ElectricalEnergyPowerDetailedRead />;
      case 'cells-emf-internal-resistance':
        return <CellsEmfInternalResistanceDetailedRead />;
      case 'resistors-cells-series-parallel':
        return <ResistorsCellsSeriesParallelDetailedRead />;
      case 'kirchhoffs-rules':
        return <KirchhoffsRulesDetailedRead />;
      case 'wheatstone-bridge':
        return <WheatstoneBridgeDetailedRead />;
      default:
        return <ElectricCurrentDetailedRead />;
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
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
            currentConceptIndex === 0
              ? 'opacity-40 cursor-not-allowed border-slate-800 text-slate-500'
              : 'border-slate-800 hover:border-amber-500/40 text-slate-300 hover:text-white bg-slate-900/60'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          Previous Module
        </button>

        <button
          onClick={() => onToggleComplete(currentConcept.id)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              : 'bg-amber-500 text-slate-950 hover:bg-amber-400 font-bold'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? 'Module Completed ✓' : 'Mark Module Complete'}
        </button>

        <button
          onClick={handleNext}
          disabled={currentConceptIndex === CONCEPTS.length - 1}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
            currentConceptIndex === CONCEPTS.length - 1
              ? 'opacity-40 cursor-not-allowed border-slate-800 text-slate-500'
              : 'border-slate-800 hover:border-amber-500/40 text-slate-300 hover:text-white bg-slate-900/60'
          }`}
        >
          Next Module
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
