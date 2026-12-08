import React, { Suspense, lazy } from 'react';
import { ConceptNavigator } from './ConceptNavigator';
import { CHEM_CH6_MODULES } from './chemCoordData';

const Module01WernerTheory = lazy(() =>
  import('./Module01WernerTheory').then((m) => ({ default: m.Module01WernerTheory }))
);
const Module02LigandsTerms = lazy(() =>
  import('./Module02LigandsTerms').then((m) => ({ default: m.Module02LigandsTerms }))
);
const Module03CoordinationNumber = lazy(() =>
  import('./Module03CoordinationNumber').then((m) => ({ default: m.Module03CoordinationNumber }))
);
const Module04Nomenclature = lazy(() =>
  import('./Module04Nomenclature').then((m) => ({ default: m.Module04Nomenclature }))
);
const Module05StructuralIsomerism = lazy(() =>
  import('./Module05StructuralIsomerism').then((m) => ({ default: m.Module05StructuralIsomerism }))
);
const Module06GeometricalIsomerism = lazy(() =>
  import('./Module06GeometricalIsomerism').then((m) => ({ default: m.Module06GeometricalIsomerism }))
);
const Module07OpticalIsomerism = lazy(() =>
  import('./Module07OpticalIsomerism').then((m) => ({ default: m.Module07OpticalIsomerism }))
);
const Module08ValenceBond = lazy(() =>
  import('./Module08ValenceBond').then((m) => ({ default: m.Module08ValenceBond }))
);
const Module09CrystalField = lazy(() =>
  import('./Module09CrystalField').then((m) => ({ default: m.Module09CrystalField }))
);
const Module10CfseSpinColour = lazy(() =>
  import('./Module10CfseSpinColour').then((m) => ({ default: m.Module10CfseSpinColour }))
);
const Module11MetalCarbonyls = lazy(() =>
  import('./Module11MetalCarbonyls').then((m) => ({ default: m.Module11MetalCarbonyls }))
);
const Module12Applications = lazy(() =>
  import('./Module12Applications').then((m) => ({ default: m.Module12Applications }))
);

const MODULE_COMPONENTS = [
  Module01WernerTheory,
  Module02LigandsTerms,
  Module03CoordinationNumber,
  Module04Nomenclature,
  Module05StructuralIsomerism,
  Module06GeometricalIsomerism,
  Module07OpticalIsomerism,
  Module08ValenceBond,
  Module09CrystalField,
  Module10CfseSpinColour,
  Module11MetalCarbonyls,
  Module12Applications,
];

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const safeIndex = Math.max(0, Math.min(MODULE_COMPONENTS.length - 1, currentConceptIndex));
  const currentMeta = CHEM_CH6_MODULES[safeIndex];
  const ActiveModule = MODULE_COMPONENTS[safeIndex];

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={safeIndex}
        totalCount={CHEM_CH6_MODULES.length}
        onSelect={onSelectConcept}
      />

      <div className="rounded-2xl border border-white/10 bg-[#080C1F] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300">
            Module {String(currentMeta.moduleNumber).padStart(2, '0')} · {currentMeta.part}
          </span>
          <h2 className="text-lg sm:text-xl font-bold text-white font-heading mt-0.5">
            {currentMeta.title}
          </h2>
          <p className="text-xs sm:text-sm text-white/60 mt-0.5">{currentMeta.subtitle}</p>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/60">
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
            Lab: {currentMeta.labTitle}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
            {currentMeta.readTime}
          </span>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-10 text-center text-sm text-white/60">
            Loading Module {String(currentMeta.moduleNumber).padStart(2, '0')} · {currentMeta.title}...
          </div>
        }
      >
        <ActiveModule
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNavigate={onSelectConcept}
        />
      </Suspense>
    </div>
  );
};
