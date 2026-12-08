import { ConceptMeta } from './chapter11Data';
import { ThermalEquilibriumDetailedRead } from './module1-thermal-equilibrium/ThermalEquilibriumDetailedRead';
import { HeatWorkDetailedRead } from './module2-heat-work/HeatWorkDetailedRead';
import { FirstLawDetailedRead } from './module3-first-law/FirstLawDetailedRead';
import { SpecificHeatsDetailedRead } from './module4-specific-heats/SpecificHeatsDetailedRead';
import { StateVariablesDetailedRead } from './module5-state-variables/StateVariablesDetailedRead';
import { ThermodynamicProcessesDetailedRead } from './module6-thermodynamic-processes/ThermodynamicProcessesDetailedRead';
import { SecondLawDetailedRead } from './module7-second-law/SecondLawDetailedRead';
import { ReversibleIrreversibleDetailedRead } from './module8-reversible-irreversible/ReversibleIrreversibleDetailedRead';
import { CarnotEngineDetailedRead } from './module9-carnot-engine/CarnotEngineDetailedRead';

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
    case 'thermal_equilibrium_zeroth_law':
      return (
        <ThermalEquilibriumDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'heat_internal_energy_work':
      return (
        <HeatWorkDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'first_law_thermodynamics':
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
    case 'specific_heats_gases':
      return (
        <SpecificHeatsDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'state_variables_equation_of_state':
      return (
        <StateVariablesDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'thermodynamic_processes_pv':
      return (
        <ThermodynamicProcessesDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'second_law_heat_engines':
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
    case 'reversible_irreversible_processes':
      return (
        <ReversibleIrreversibleDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'carnot_engine_cycle':
      return (
        <CarnotEngineDetailedRead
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
        <div className="p-8 text-center text-white/60">
          Module content loading...
        </div>
      );
  }
}
