import { ConceptMeta } from './chapter8Data';
import { StressStrainDetailedRead } from './module1-stress-strain/StressStrainDetailedRead';
import { HookesLawDetailedRead } from './module2-hookes-law/HookesLawDetailedRead';
import { StressStrainCurveDetailedRead } from './module3-stress-strain-curve/StressStrainCurveDetailedRead';
import { YoungsModulusDetailedRead } from './module4-youngs-modulus/YoungsModulusDetailedRead';
import { ElasticModuliPoissonDetailedRead } from './module5-elastic-moduli-poisson/ElasticModuliPoissonDetailedRead';
import { ApplicationsElasticityDetailedRead } from './module6-applications-elasticity/ApplicationsElasticityDetailedRead';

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
  allModulesCompleted
}: ReadTabProps) {
  switch (concept.id) {
    case 'stress_strain':
      return (
        <StressStrainDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'hookes_law':
      return (
        <HookesLawDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'stress_strain_curve':
      return (
        <StressStrainCurveDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'youngs_modulus':
      return (
        <YoungsModulusDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'elastic_moduli_poisson':
      return (
        <ElasticModuliPoissonDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'applications_elasticity':
      return (
        <ApplicationsElasticityDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onPrevConcept={onPrevConcept}
          hasPrevConcept={hasPrevConcept}
          allModulesCompleted={allModulesCompleted}
        />
      );
    default:
      return (
        <StressStrainDetailedRead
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
