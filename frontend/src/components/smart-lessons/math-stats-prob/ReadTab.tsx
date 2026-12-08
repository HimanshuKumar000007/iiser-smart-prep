import React, { Suspense, lazy } from 'react';
import { ConceptNavigator } from './ConceptNavigator';
import { MATH_STATS_PROB_MODULES } from './mathStatsProbData';

const Module01DetailedRead = lazy(() => import('./modules/module01-dispersion/Module01DetailedRead').then((m) => ({ default: m.Module01DetailedRead })));
const Module02DetailedRead = lazy(() => import('./modules/module02-mean-deviation/Module02DetailedRead').then((m) => ({ default: m.Module02DetailedRead })));
const Module03DetailedRead = lazy(() => import('./modules/module03-variance-sd/Module03DetailedRead').then((m) => ({ default: m.Module03DetailedRead })));
const Module04DetailedRead = lazy(() => import('./modules/module04-grouped-data/Module04DetailedRead').then((m) => ({ default: m.Module04DetailedRead })));
const Module05DetailedRead = lazy(() => import('./modules/module05-sample-spaces/Module05DetailedRead').then((m) => ({ default: m.Module05DetailedRead })));
const Module06DetailedRead = lazy(() => import('./modules/module06-events/Module06DetailedRead').then((m) => ({ default: m.Module06DetailedRead })));
const Module07DetailedRead = lazy(() => import('./modules/module07-axiomatic-probability/Module07DetailedRead').then((m) => ({ default: m.Module07DetailedRead })));
const Module08DetailedRead = lazy(() => import('./modules/module08-combined-events/Module08DetailedRead').then((m) => ({ default: m.Module08DetailedRead })));
const Module09DetailedRead = lazy(() => import('./modules/module09-conditional-probability/Module09DetailedRead').then((m) => ({ default: m.Module09DetailedRead })));
const Module10DetailedRead = lazy(() => import('./modules/module10-multiplication-theorem/Module10DetailedRead').then((m) => ({ default: m.Module10DetailedRead })));
const Module11DetailedRead = lazy(() => import('./modules/module11-independent-events/Module11DetailedRead').then((m) => ({ default: m.Module11DetailedRead })));
const Module12DetailedRead = lazy(() => import('./modules/module12-total-probability/Module12DetailedRead').then((m) => ({ default: m.Module12DetailedRead })));
const Module13DetailedRead = lazy(() => import('./modules/module13-bayes-theorem/Module13DetailedRead').then((m) => ({ default: m.Module13DetailedRead })));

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
  const currentMeta = MATH_STATS_PROB_MODULES[safeIndex];
  const ActiveModule = MODULE_COMPONENTS[safeIndex];

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={safeIndex}
        totalCount={MATH_STATS_PROB_MODULES.length}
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
