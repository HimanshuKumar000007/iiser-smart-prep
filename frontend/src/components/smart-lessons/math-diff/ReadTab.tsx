import React, { Suspense, lazy } from 'react';
import { ConceptNavigator } from './ConceptNavigator';
import { MATH_DIFF_MODULES } from './mathDiffData';

const Module01DetailedRead = lazy(() => import('./modules/module01-first-principles/Module01DetailedRead').then((m) => ({ default: m.Module01DetailedRead })));
const Module02DetailedRead = lazy(() => import('./modules/module02-differentiability/Module02DetailedRead').then((m) => ({ default: m.Module02DetailedRead })));
const Module03DetailedRead = lazy(() => import('./modules/module03-basic-rules/Module03DetailedRead').then((m) => ({ default: m.Module03DetailedRead })));
const Module04DetailedRead = lazy(() => import('./modules/module04-product-quotient/Module04DetailedRead').then((m) => ({ default: m.Module04DetailedRead })));
const Module05DetailedRead = lazy(() => import('./modules/module05-algebraic-functions/Module05DetailedRead').then((m) => ({ default: m.Module05DetailedRead })));
const Module06DetailedRead = lazy(() => import('./modules/module06-trigonometric/Module06DetailedRead').then((m) => ({ default: m.Module06DetailedRead })));
const Module07DetailedRead = lazy(() => import('./modules/module07-inverse-trigonometric/Module07DetailedRead').then((m) => ({ default: m.Module07DetailedRead })));
const Module08DetailedRead = lazy(() => import('./modules/module08-exponential-log/Module08DetailedRead').then((m) => ({ default: m.Module08DetailedRead })));
const Module09DetailedRead = lazy(() => import('./modules/module09-chain-rule/Module09DetailedRead').then((m) => ({ default: m.Module09DetailedRead })));
const Module10DetailedRead = lazy(() => import('./modules/module10-implicit-parametric/Module10DetailedRead').then((m) => ({ default: m.Module10DetailedRead })));
const Module11DetailedRead = lazy(() => import('./modules/module11-logarithmic-diff/Module11DetailedRead').then((m) => ({ default: m.Module11DetailedRead })));
const Module12DetailedRead = lazy(() => import('./modules/module12-second-derivative/Module12DetailedRead').then((m) => ({ default: m.Module12DetailedRead })));
const Module13DetailedRead = lazy(() => import('./modules/module13-rate-of-change/Module13DetailedRead').then((m) => ({ default: m.Module13DetailedRead })));
const Module14DetailedRead = lazy(() => import('./modules/module14-monotonicity/Module14DetailedRead').then((m) => ({ default: m.Module14DetailedRead })));
const Module15DetailedRead = lazy(() => import('./modules/module15-tangents-normals/Module15DetailedRead').then((m) => ({ default: m.Module15DetailedRead })));
const Module16DetailedRead = lazy(() => import('./modules/module16-critical-points/Module16DetailedRead').then((m) => ({ default: m.Module16DetailedRead })));
const Module17DetailedRead = lazy(() => import('./modules/module17-maxima-minima/Module17DetailedRead').then((m) => ({ default: m.Module17DetailedRead })));
const Module18DetailedRead = lazy(() => import('./modules/module18-optimization/Module18DetailedRead').then((m) => ({ default: m.Module18DetailedRead })));

const MODULE_COMPONENTS = [
  Module01DetailedRead,
  Module02DetailedRead,
  Module03DetailedRead,
  Module04DetailedRead,
  Module05DetailedRead,
  Module06DetailedRead,
  Module07DetailedRead,
  Module08DetailedRead,
  Module09DetailedRead,
  Module10DetailedRead,
  Module11DetailedRead,
  Module12DetailedRead,
  Module13DetailedRead,
  Module14DetailedRead,
  Module15DetailedRead,
  Module16DetailedRead,
  Module17DetailedRead,
  Module18DetailedRead,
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
  const currentMeta = MATH_DIFF_MODULES[safeIndex];
  const ActiveModule = MODULE_COMPONENTS[safeIndex];

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={safeIndex}
        totalCount={MATH_DIFF_MODULES.length}
        onSelect={onSelectConcept}
      />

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
