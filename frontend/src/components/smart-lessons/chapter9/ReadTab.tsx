import { ConceptMeta } from './chapter9Data';
import { PressureStaticsDetailedRead } from './module1-pressure-statics/PressureStaticsDetailedRead';
import { StreamlineFlowDetailedRead } from './module2-streamline-continuity/StreamlineFlowDetailedRead';
import { BernoulliDetailedRead } from './module3-bernoulli-venturi/BernoulliDetailedRead';
import { ViscosityDetailedRead } from './module4-viscosity-terminal/ViscosityDetailedRead';
import { SurfaceTensionDetailedRead } from './module5-surface-tension-capillarity/SurfaceTensionDetailedRead';

interface ReadTabProps {
  concept: ConceptMeta;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
  allModulesCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function ReadTab({
  concept,
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept
}: ReadTabProps) {
  switch (concept.id) {
    case 'pressure_fluid_statics':
      return (
        <PressureStaticsDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'streamline_flow_continuity':
      return (
        <StreamlineFlowDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'bernoullis_principle':
      return (
        <BernoulliDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'viscosity_viscous_motion':
      return (
        <ViscosityDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'surface_tension_capillarity':
      return (
        <SurfaceTensionDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    default:
      return (
        <PressureStaticsDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
  }
}
