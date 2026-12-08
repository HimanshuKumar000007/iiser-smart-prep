import React, { Suspense, lazy } from 'react';
import { ConceptNavigator } from './ConceptNavigator';
import { MATH_COORD_MODULES } from './mathCoordData';

const Module01DetailedRead = lazy(() =>
  import('./modules/module01-cartesian/Module01DetailedRead').then((m) => ({ default: m.Module01DetailedRead }))
);
const Module02DetailedRead = lazy(() =>
  import('./modules/module02-origin-shift/Module02DetailedRead').then((m) => ({ default: m.Module02DetailedRead }))
);
const Module03DetailedRead = lazy(() =>
  import('./modules/module03-slope-angle/Module03DetailedRead').then((m) => ({ default: m.Module03DetailedRead }))
);
const Module04DetailedRead = lazy(() =>
  import('./modules/module04-line-forms/Module04DetailedRead').then((m) => ({ default: m.Module04DetailedRead }))
);
const Module05DetailedRead = lazy(() =>
  import('./modules/module05-general-line/Module05DetailedRead').then((m) => ({ default: m.Module05DetailedRead }))
);
const Module06DetailedRead = lazy(() =>
  import('./modules/module06-distance/Module06DetailedRead').then((m) => ({ default: m.Module06DetailedRead }))
);
const Module07DetailedRead = lazy(() =>
  import('./modules/module07-conics-intro/Module07DetailedRead').then((m) => ({ default: m.Module07DetailedRead }))
);
const Module08DetailedRead = lazy(() =>
  import('./modules/module08-circle/Module08DetailedRead').then((m) => ({ default: m.Module08DetailedRead }))
);
const Module09DetailedRead = lazy(() =>
  import('./modules/module09-parabola/Module09DetailedRead').then((m) => ({ default: m.Module09DetailedRead }))
);
const Module10DetailedRead = lazy(() =>
  import('./modules/module10-ellipse/Module10DetailedRead').then((m) => ({ default: m.Module10DetailedRead }))
);
const Module11DetailedRead = lazy(() =>
  import('./modules/module11-hyperbola/Module11DetailedRead').then((m) => ({ default: m.Module11DetailedRead }))
);
const Module12DetailedRead = lazy(() =>
  import('./modules/module12-applications/Module12DetailedRead').then((m) => ({ default: m.Module12DetailedRead }))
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
  Module09DetailedRead,
  Module10DetailedRead,
  Module11DetailedRead,
  Module12DetailedRead,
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
  const currentMeta = MATH_COORD_MODULES[safeIndex];
  const ActiveModule = MODULE_COMPONENTS[safeIndex];
  const isCompleted = completedIds.includes(currentMeta.id);

  return (
    <div className="space-y-6">
      <ConceptNavigator
        currentIndex={safeIndex}
        totalCount={MATH_COORD_MODULES.length}
        onSelect={onSelectConcept}
        completedIds={completedIds}
        conceptIds={MATH_COORD_MODULES.map((m) => m.id)}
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
