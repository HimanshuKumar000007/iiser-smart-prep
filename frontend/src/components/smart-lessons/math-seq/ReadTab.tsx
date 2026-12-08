import React, { Suspense, lazy } from 'react';
import { ConceptNavigator } from './ConceptNavigator';
import { MATH_SEQ_MODULES } from './mathSeqData';

const Module01DetailedRead = lazy(() =>
  import('./modules/module01-foundations/Module01DetailedRead').then((m) => ({ default: m.Module01DetailedRead }))
);
const Module02DetailedRead = lazy(() =>
  import('./modules/module02-ap/Module02DetailedRead').then((m) => ({ default: m.Module02DetailedRead }))
);
const Module03DetailedRead = lazy(() =>
  import('./modules/module03-ap-sum/Module03DetailedRead').then((m) => ({ default: m.Module03DetailedRead }))
);
const Module04DetailedRead = lazy(() =>
  import('./modules/module04-gp/Module04DetailedRead').then((m) => ({ default: m.Module04DetailedRead }))
);
const Module05DetailedRead = lazy(() =>
  import('./modules/module05-gp-sum/Module05DetailedRead').then((m) => ({ default: m.Module05DetailedRead }))
);
const Module06DetailedRead = lazy(() =>
  import('./modules/module06-infinite-gp/Module06DetailedRead').then((m) => ({ default: m.Module06DetailedRead }))
);
const Module07DetailedRead = lazy(() =>
  import('./modules/module07-am-gm/Module07DetailedRead').then((m) => ({ default: m.Module07DetailedRead }))
);
const Module08DetailedRead = lazy(() =>
  import('./modules/module08-special-series/Module08DetailedRead').then((m) => ({ default: m.Module08DetailedRead }))
);

const MODULE_COMPONENTS = [
  Module01DetailedRead,
  Module02DetailedRead,
  Module03DetailedRead,
  Module04DetailedRead,
  Module05DetailedRead,
  Module06DetailedRead,
  Module07DetailedRead,
  Module08DetailedRead,
];

interface ReadTabProps {
  activeConceptIndex: number;
  onSelectConcept: (index: number) => void;
  completedIds: string[];
  onToggleComplete: (id: string) => void;
}

export const ReadTab: React.FC<ReadTabProps> = ({
  activeConceptIndex,
  onSelectConcept,
  completedIds,
  onToggleComplete,
}) => {
  const safeIndex = Math.max(0, Math.min(MODULE_COMPONENTS.length - 1, activeConceptIndex));
  const currentMeta = MATH_SEQ_MODULES[safeIndex];
  const ActiveModule = MODULE_COMPONENTS[safeIndex];
  const isCompleted = completedIds.includes(currentMeta.id);

  return (
    <div className="space-y-6">
      <ConceptNavigator
        currentIndex={safeIndex}
        totalCount={MATH_SEQ_MODULES.length}
        onSelect={onSelectConcept}
        completedIds={completedIds}
        conceptIds={MATH_SEQ_MODULES.map((m) => m.id)}
      />

      <Suspense
        fallback={
          <div className="rounded-2xl border border-white/10 bg-[#0B1022] p-10 text-center text-sm text-slate-400">
            Loading Module {String(currentMeta.moduleNumber).padStart(2, '0')} · {currentMeta.title}...
          </div>
        }
      >
        <ActiveModule
          isCompleted={isCompleted}
          onToggleComplete={() => onToggleComplete(currentMeta.id)}
          onNavigate={onSelectConcept}
        />
      </Suspense>
    </div>
  );
};
