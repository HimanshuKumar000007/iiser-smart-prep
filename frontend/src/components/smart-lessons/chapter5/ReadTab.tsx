import { ConceptMeta } from './chapter5Data';
import { WorkDetailedRead } from './module1-work/WorkDetailedRead';
import { WorkEnergyDetailedRead } from './module2-kinetic-work-energy/WorkEnergyDetailedRead';
import { VariableForceDetailedRead } from './module3-variable-work/VariableForceDetailedRead';
import { VariableWorkEnergyDetailedRead } from './module4-variable-work-energy/VariableWorkEnergyDetailedRead';
import { PotentialEnergyDetailedRead } from './module5-potential-energy/PotentialEnergyDetailedRead';
import { MechanicalConservationDetailedRead } from './module6-mechanical-conservation/MechanicalConservationDetailedRead';
import { SpringDetailedRead } from './module7-spring-potential/SpringDetailedRead';
import { PowerDetailedRead } from './module8-power/PowerDetailedRead';
import { CollisionsDetailedRead } from './module9-collisions/CollisionsDetailedRead';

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
    case 'work_meaning':
      return (
        <WorkDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'kinetic_work_energy':
      return (
        <WorkEnergyDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'variable_work':
      return (
        <VariableForceDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'variable_work_energy':
      return (
        <VariableWorkEnergyDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'potential_energy':
      return (
        <PotentialEnergyDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'mechanical_conservation':
      return (
        <MechanicalConservationDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'spring_potential':
      return (
        <SpringDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'power':
      return (
        <PowerDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'collisions':
      return (
        <CollisionsDetailedRead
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
      return null;
  }
}
