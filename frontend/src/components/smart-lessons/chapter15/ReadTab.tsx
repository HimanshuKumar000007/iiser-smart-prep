import React from 'react';
import { CONCEPTS } from './chapter15Data';
import { ConceptNavigator } from './ConceptNavigator';
import { ChargePropertiesDetailedRead } from './module1-charge-properties/ChargePropertiesDetailedRead';
import { ConductorsInsulatorsDetailedRead } from './module2-conductors-insulators/ConductorsInsulatorsDetailedRead';
import { CoulombLawDetailedRead } from './module3-coulombs-law/CoulombLawDetailedRead';
import { MultipleChargesDetailedRead } from './module4-multiple-charges/MultipleChargesDetailedRead';
import { ElectricFieldDetailedRead } from './module5-electric-field/ElectricFieldDetailedRead';
import { FieldLinesDetailedRead } from './module6-field-lines/FieldLinesDetailedRead';
import { ElectricFluxDetailedRead } from './module7-electric-flux/ElectricFluxDetailedRead';
import { ElectricDipoleDetailedRead } from './module8-electric-dipole/ElectricDipoleDetailedRead';
import { DipoleExternalFieldDetailedRead } from './module9-dipole-external-field/DipoleExternalFieldDetailedRead';
import { ContinuousChargeDetailedRead } from './module10-continuous-charge/ContinuousChargeDetailedRead';
import { GaussLawDetailedRead } from './module11-gauss-law/GaussLawDetailedRead';
import { GaussApplicationsDetailedRead } from './module12-gauss-applications/GaussApplicationsDetailedRead';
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
      case 'charge-properties':
        return <ChargePropertiesDetailedRead />;
      case 'conductors-insulators':
        return <ConductorsInsulatorsDetailedRead />;
      case 'coulombs-law':
        return <CoulombLawDetailedRead />;
      case 'multiple-charges':
        return <MultipleChargesDetailedRead />;
      case 'electric-field':
        return <ElectricFieldDetailedRead />;
      case 'field-lines':
        return <FieldLinesDetailedRead />;
      case 'electric-flux':
        return <ElectricFluxDetailedRead />;
      case 'electric-dipole':
        return <ElectricDipoleDetailedRead />;
      case 'dipole-external-field':
        return <DipoleExternalFieldDetailedRead />;
      case 'continuous-charge':
        return <ContinuousChargeDetailedRead />;
      case 'gauss-law':
        return <GaussLawDetailedRead />;
      case 'gauss-applications':
        return <GaussApplicationsDetailedRead />;
      default:
        return <ChargePropertiesDetailedRead />;
    }
  };

  return (
    <div className="space-y-8">
      {/* 12-Module Concept Navigator Bar */}
      <ConceptNavigator
        concepts={CONCEPTS}
        currentConceptIndex={currentConceptIndex}
        currentIndex={currentConceptIndex}
        onSelectConcept={onSelectConcept}
        onSelect={onSelectConcept}
        totalConcepts={CONCEPTS.length}
        completedIds={completedConcepts}
      />

      {/* Main Module Content */}
      <div className="bg-slate-950/70 border border-slate-800/80 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-md">
        {renderModuleContent()}

        {/* Bottom Module Navigation Bar */}
        <div className="mt-14 pt-8 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={handlePrev}
            disabled={currentConceptIndex === 0}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              currentConceptIndex === 0
                ? 'opacity-40 cursor-not-allowed text-slate-500 bg-slate-900 border border-slate-800'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-600'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous Module
          </button>

          <button
            onClick={() => onToggleComplete(currentConcept.id)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition shadow-lg ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                : 'bg-amber-500 text-slate-950 hover:bg-amber-400 border border-amber-400'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Marked as Completed' : 'Mark Module as Read'}
          </button>

          <button
            onClick={handleNext}
            disabled={currentConceptIndex === CONCEPTS.length - 1}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
              currentConceptIndex === CONCEPTS.length - 1
                ? 'opacity-40 cursor-not-allowed text-slate-500 bg-slate-900 border border-slate-800'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-600'
            }`}
          >
            Next Module
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
