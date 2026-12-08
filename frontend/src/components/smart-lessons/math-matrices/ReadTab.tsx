import { Suspense, lazy } from 'react';
import { MathMatricesModuleMeta } from './mathMatricesData';

const Module01DetailedRead = lazy(() =>
  import('./modules/module01-basics/Module01DetailedRead').then((m) => ({ default: m.Module01DetailedRead }))
);
const Module02DetailedRead = lazy(() =>
  import('./modules/module02-types/Module02DetailedRead').then((m) => ({ default: m.Module02DetailedRead }))
);
const Module03DetailedRead = lazy(() =>
  import('./modules/module03-operations/Module03DetailedRead').then((m) => ({ default: m.Module03DetailedRead }))
);
const Module04DetailedRead = lazy(() =>
  import('./modules/module04-multiplication/Module04DetailedRead').then((m) => ({ default: m.Module04DetailedRead }))
);
const Module05DetailedRead = lazy(() =>
  import('./modules/module05-transpose/Module05DetailedRead').then((m) => ({ default: m.Module05DetailedRead }))
);
const Module06DetailedRead = lazy(() =>
  import('./modules/module06-elementary/Module06DetailedRead').then((m) => ({ default: m.Module06DetailedRead }))
);
const Module07DetailedRead = lazy(() =>
  import('./modules/module07-invertibility/Module07DetailedRead').then((m) => ({ default: m.Module07DetailedRead }))
);
const Module08DetailedRead = lazy(() =>
  import('./modules/module08-determinants/Module08DetailedRead').then((m) => ({ default: m.Module08DetailedRead }))
);
const Module09DetailedRead = lazy(() =>
  import('./modules/module09-properties/Module09DetailedRead').then((m) => ({ default: m.Module09DetailedRead }))
);
const Module10DetailedRead = lazy(() =>
  import('./modules/module10-minors-cofactors/Module10DetailedRead').then((m) => ({ default: m.Module10DetailedRead }))
);
const Module11DetailedRead = lazy(() =>
  import('./modules/module11-adjoint-inverse/Module11DetailedRead').then((m) => ({ default: m.Module11DetailedRead }))
);
const Module12DetailedRead = lazy(() =>
  import('./modules/module12-applications/Module12DetailedRead').then((m) => ({ default: m.Module12DetailedRead }))
);

interface ReadTabProps {
  currentConceptIndex: number;
  concept: MathMatricesModuleMeta;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

export function ReadTab({
  currentConceptIndex,
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: ReadTabProps) {
  const props = { isCompleted, onToggleComplete, onSelectConcept };

  const renderActiveModule = () => {
    switch (currentConceptIndex) {
      case 0: return <Module01DetailedRead {...props} />;
      case 1: return <Module02DetailedRead {...props} />;
      case 2: return <Module03DetailedRead {...props} />;
      case 3: return <Module04DetailedRead {...props} />;
      case 4: return <Module05DetailedRead {...props} />;
      case 5: return <Module06DetailedRead {...props} />;
      case 6: return <Module07DetailedRead {...props} />;
      case 7: return <Module08DetailedRead {...props} />;
      case 8: return <Module09DetailedRead {...props} />;
      case 9: return <Module10DetailedRead {...props} />;
      case 10: return <Module11DetailedRead {...props} />;
      case 11: return <Module12DetailedRead {...props} />;
      default: return <Module01DetailedRead {...props} />;
    }
  };

  return (
    <Suspense
      fallback={
        <div className="w-full py-16 text-center text-xs font-mono text-white/50">
          Loading module content...
        </div>
      }
    >
      {renderActiveModule()}
    </Suspense>
  );
}
