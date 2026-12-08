import React, { Suspense, lazy } from 'react';
import { ConceptNavigator } from './ConceptNavigator';
import { CHEM_CH5_MODULES } from './chemDfBlockData';

const Module01PositionClassification = lazy(() =>
  import('./Module01PositionClassification').then((m) => ({
    default: m.Module01PositionClassification,
  }))
);
const Module02ElectronicConfig = lazy(() =>
  import('./Module02ElectronicConfig').then((m) => ({
    default: m.Module02ElectronicConfig,
  }))
);
const Module03PhysicalProperties = lazy(() =>
  import('./Module03PhysicalProperties').then((m) => ({
    default: m.Module03PhysicalProperties,
  }))
);
const Module04OxidationStates = lazy(() =>
  import('./Module04OxidationStates').then((m) => ({
    default: m.Module04OxidationStates,
  }))
);
const Module05MagneticProperties = lazy(() =>
  import('./Module05MagneticProperties').then((m) => ({
    default: m.Module05MagneticProperties,
  }))
);
const Module06ColouredIons = lazy(() =>
  import('./Module06ColouredIons').then((m) => ({
    default: m.Module06ColouredIons,
  }))
);
const Module07GeneralChemistry = lazy(() =>
  import('./Module07GeneralChemistry').then((m) => ({
    default: m.Module07GeneralChemistry,
  }))
);
const Module08Dichromate = lazy(() =>
  import('./Module08Dichromate').then((m) => ({
    default: m.Module08Dichromate,
  }))
);
const Module09Permanganate = lazy(() =>
  import('./Module09Permanganate').then((m) => ({
    default: m.Module09Permanganate,
  }))
);
const Module10Lanthanoids = lazy(() =>
  import('./Module10Lanthanoids').then((m) => ({
    default: m.Module10Lanthanoids,
  }))
);
const Module11Actinoids = lazy(() =>
  import('./Module11Actinoids').then((m) => ({
    default: m.Module11Actinoids,
  }))
);
const Module12ApplicationsIntegrated = lazy(() =>
  import('./Module12ApplicationsIntegrated').then((m) => ({
    default: m.Module12ApplicationsIntegrated,
  }))
);

const MODULE_COMPONENTS = [
  Module01PositionClassification,
  Module02ElectronicConfig,
  Module03PhysicalProperties,
  Module04OxidationStates,
  Module05MagneticProperties,
  Module06ColouredIons,
  Module07GeneralChemistry,
  Module08Dichromate,
  Module09Permanganate,
  Module10Lanthanoids,
  Module11Actinoids,
  Module12ApplicationsIntegrated,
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
  const currentMeta = CHEM_CH5_MODULES[safeIndex];
  const ActiveModule = MODULE_COMPONENTS[safeIndex];

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={safeIndex}
        totalCount={CHEM_CH5_MODULES.length}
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
