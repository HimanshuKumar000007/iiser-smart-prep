import { ConceptMeta } from './chapter7Data';
import { KeplerDetailedRead } from './module1-kepler-laws/KeplerDetailedRead';
import { UniversalGravitationDetailedRead } from './module2-universal-gravitation/UniversalGravitationDetailedRead';
import { GravitationalConstantDetailedRead } from './module3-gravitational-constant/GravitationalConstantDetailedRead';
import { EarthGravityDetailedRead } from './module4-earth-gravity/EarthGravityDetailedRead';
import { GravityVariationDetailedRead } from './module5-gravity-variation/GravityVariationDetailedRead';
import { PotentialEnergyDetailedRead } from './module6-potential-energy/PotentialEnergyDetailedRead';
import { EscapeSpeedDetailedRead } from './module7-escape-speed/EscapeSpeedDetailedRead';
import { SatellitesDetailedRead } from './module8-earth-satellites/SatellitesDetailedRead';
import { SatelliteEnergyDetailedRead } from './module9-satellite-energy/SatelliteEnergyDetailedRead';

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
    case 'kepler_laws':
      return (
        <KeplerDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'universal_gravitation':
      return (
        <UniversalGravitationDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'gravitational_constant':
      return (
        <GravitationalConstantDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'earth_gravity':
      return (
        <EarthGravityDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'gravity_variation':
      return (
        <GravityVariationDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'gravitational_potential_energy':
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
    case 'escape_speed':
      return (
        <EscapeSpeedDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'earth_satellites':
      return (
        <SatellitesDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'satellite_energy':
      return (
        <SatelliteEnergyDetailedRead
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
        <KeplerDetailedRead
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
