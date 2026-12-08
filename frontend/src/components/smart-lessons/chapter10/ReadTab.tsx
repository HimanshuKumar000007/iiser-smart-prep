import { ConceptMeta } from './chapter10Data';
import { TemperatureHeatDetailedRead } from './module1-temperature-heat/TemperatureHeatDetailedRead';
import { ThermometryDetailedRead } from './module2-thermometry/ThermometryDetailedRead';
import { IdealGasDetailedRead } from './module3-ideal-gas/IdealGasDetailedRead';
import { ThermalExpansionDetailedRead } from './module4-thermal-expansion/ThermalExpansionDetailedRead';
import { SpecificHeatDetailedRead } from './module5-specific-heat/SpecificHeatDetailedRead';
import { CalorimetryDetailedRead } from './module6-calorimetry/CalorimetryDetailedRead';
import { ChangeOfStateDetailedRead } from './module7-change-of-state/ChangeOfStateDetailedRead';
import { HeatTransferDetailedRead } from './module8-heat-transfer/HeatTransferDetailedRead';
import { NewtonCoolingDetailedRead } from './module9-newton-cooling/NewtonCoolingDetailedRead';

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
    case 'temperature_and_heat':
      return (
        <TemperatureHeatDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'measurement_of_temperature':
      return (
        <ThermometryDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'ideal_gas_equation':
      return (
        <IdealGasDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'thermal_expansion':
      return (
        <ThermalExpansionDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'specific_heat_capacity':
      return (
        <SpecificHeatDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'calorimetry':
      return (
        <CalorimetryDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'change_of_state':
      return (
        <ChangeOfStateDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'heat_transfer':
      return (
        <HeatTransferDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'newtons_law_of_cooling':
      return (
        <NewtonCoolingDetailedRead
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
