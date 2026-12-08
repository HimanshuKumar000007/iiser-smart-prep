import React, { Suspense, lazy } from 'react';
import { ConceptNavigator } from './ConceptNavigator';
import { CHEM_CH4_MODULES } from './chemBondingData';

const Module01KosselLewis = lazy(() =>
  import('./Module01KosselLewis').then((m) => ({ default: m.Module01KosselLewis }))
);
const Module02LewisResonance = lazy(() =>
  import('./Module02LewisResonance').then((m) => ({ default: m.Module02LewisResonance }))
);
const Module03IonicBonding = lazy(() =>
  import('./Module03IonicBonding').then((m) => ({ default: m.Module03IonicBonding }))
);
const Module04BondParameters = lazy(() =>
  import('./Module04BondParameters').then((m) => ({ default: m.Module04BondParameters }))
);
const Module05DipoleMoment = lazy(() =>
  import('./Module05DipoleMoment').then((m) => ({ default: m.Module05DipoleMoment }))
);
const Module06VseprTheory = lazy(() =>
  import('./Module06VseprTheory').then((m) => ({ default: m.Module06VseprTheory }))
);
const Module07MolecularGeometry = lazy(() =>
  import('./Module07MolecularGeometry').then((m) => ({ default: m.Module07MolecularGeometry }))
);
const Module08ValenceBond = lazy(() =>
  import('./Module08ValenceBond').then((m) => ({ default: m.Module08ValenceBond }))
);
const Module09SigmaPi = lazy(() =>
  import('./Module09SigmaPi').then((m) => ({ default: m.Module09SigmaPi }))
);
const Module10Hybridisation = lazy(() =>
  import('./Module10Hybridisation').then((m) => ({ default: m.Module10Hybridisation }))
);
const Module11HybridDOrbitals = lazy(() =>
  import('./Module11HybridDOrbitals').then((m) => ({ default: m.Module11HybridDOrbitals }))
);
const Module12Hydrocarbons = lazy(() =>
  import('./Module12Hydrocarbons').then((m) => ({ default: m.Module12Hydrocarbons }))
);
const Module13MolecularOrbital = lazy(() =>
  import('./Module13MolecularOrbital').then((m) => ({ default: m.Module13MolecularOrbital }))
);
const Module14HydrogenBonding = lazy(() =>
  import('./Module14HydrogenBonding').then((m) => ({ default: m.Module14HydrogenBonding }))
);

const MODULE_COMPONENTS = [
  Module01KosselLewis,
  Module02LewisResonance,
  Module03IonicBonding,
  Module04BondParameters,
  Module05DipoleMoment,
  Module06VseprTheory,
  Module07MolecularGeometry,
  Module08ValenceBond,
  Module09SigmaPi,
  Module10Hybridisation,
  Module11HybridDOrbitals,
  Module12Hydrocarbons,
  Module13MolecularOrbital,
  Module14HydrogenBonding,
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
  const currentMeta = CHEM_CH4_MODULES[safeIndex];
  const ActiveModule = MODULE_COMPONENTS[safeIndex];

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={safeIndex}
        totalCount={CHEM_CH4_MODULES.length}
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
