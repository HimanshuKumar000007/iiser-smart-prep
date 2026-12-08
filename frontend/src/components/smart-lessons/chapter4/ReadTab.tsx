import { ConceptMeta } from './chapter4Data';
import { InertiaDetailedRead } from './module1-inertia/InertiaDetailedRead';
import { FirstLawDetailedRead } from './module2-first-law/FirstLawDetailedRead';
import { SecondLawDetailedRead } from './module3-second-law/SecondLawDetailedRead';
import { ThirdLawDetailedRead } from './module4-third-law/ThirdLawDetailedRead';
import { MomentumConservationDetailedRead } from './module5-momentum-conservation/MomentumConservationDetailedRead';
import { EquilibriumDetailedRead } from './module6-particle-equilibrium/EquilibriumDetailedRead';
import { CommonForcesDetailedRead } from './module7-common-forces/CommonForcesDetailedRead';
import { CircularDynamicsDetailedRead } from './module8-circular-dynamics/CircularDynamicsDetailedRead';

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
  hasPrevConcept,
  allModulesCompleted,
  onNavigate
}: ReadTabProps) {
  switch (concept.id) {
    case 'inertia':
      return (
        <InertiaDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'first_law':
      return (
        <FirstLawDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'second_law':
      return (
        <SecondLawDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'third_law':
      return (
        <ThirdLawDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'momentum_conservation':
      return (
        <MomentumConservationDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'particle_equilibrium':
      return (
        <EquilibriumDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'common_forces':
      return (
        <CommonForcesDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'circular_dynamics':
      return (
        <CircularDynamicsDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
          allModulesCompleted={allModulesCompleted}
          onNavigate={onNavigate}
        />
      );
    default:
      return (
        <InertiaDetailedRead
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
