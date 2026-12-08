import { ConceptMeta } from './chapter12Data';
import { MolecularNatureDetailedRead } from './module1-molecular-nature/MolecularNatureDetailedRead';
import { GasBehaviourDetailedRead } from './module2-gas-behaviour/GasBehaviourDetailedRead';
import { KineticTheoryPressureDetailedRead } from './module3-kinetic-theory-ideal-gas/KineticTheoryPressureDetailedRead';
import { MolecularSpeedsDetailedRead } from './module4-molecular-speeds/MolecularSpeedsDetailedRead';
import { EquipartitionDetailedRead } from './module5-equipartition-energy/EquipartitionDetailedRead';
import { SpecificHeatsGasesDetailedRead } from './module6-specific-heats/SpecificHeatsGasesDetailedRead';
import { MeanFreePathDetailedRead } from './module7-mean-free-path/MeanFreePathDetailedRead';

interface ReadTabProps {
  concept: ConceptMeta;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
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
    case 'molecular_nature_matter':
      return (
        <MolecularNatureDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'behaviour_of_gases':
      return (
        <GasBehaviourDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'kinetic_theory_pressure':
      return (
        <KineticTheoryPressureDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'molecular_speeds':
      return (
        <MolecularSpeedsDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'equipartition_energy':
      return (
        <EquipartitionDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'specific_heats_gases':
      return (
        <SpecificHeatsGasesDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'mean_free_path':
      return (
        <MeanFreePathDetailedRead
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
        <MolecularNatureDetailedRead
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
