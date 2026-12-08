import { ConceptMeta } from './chapter13Data';
import { PeriodicMotionDetailedRead } from './module1-periodic-oscillatory/PeriodicMotionDetailedRead';
import { SimpleHarmonicMotionDetailedRead } from './module2-simple-harmonic-motion/SimpleHarmonicMotionDetailedRead';
import { SHMCircularMotionDetailedRead } from './module3-shm-circular-motion/SHMCircularMotionDetailedRead';
import { VelocityAccelerationDetailedRead } from './module4-velocity-acceleration/VelocityAccelerationDetailedRead';
import { ForceLawSHMDetailedRead } from './module5-force-law-shm/ForceLawSHMDetailedRead';
import { EnergySHMDetailedRead } from './module6-energy-in-shm/EnergySHMDetailedRead';
import { SimplePendulumDetailedRead } from './module7-simple-pendulum/SimplePendulumDetailedRead';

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
  hasNextConcept,
}: ReadTabProps) {
  switch (concept.id) {
    case 'periodic-oscillatory':
      return (
        <PeriodicMotionDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          hasNextConcept={hasNextConcept}
        />
      );
    case 'simple-harmonic-motion':
      return (
        <SimpleHarmonicMotionDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          hasNextConcept={hasNextConcept}
        />
      );
    case 'shm-circular-motion':
      return (
        <SHMCircularMotionDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          hasNextConcept={hasNextConcept}
        />
      );
    case 'velocity-acceleration':
      return (
        <VelocityAccelerationDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          hasNextConcept={hasNextConcept}
        />
      );
    case 'force-law-shm':
      return (
        <ForceLawSHMDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          hasNextConcept={hasNextConcept}
        />
      );
    case 'energy-in-shm':
      return (
        <EnergySHMDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          hasNextConcept={hasNextConcept}
        />
      );
    case 'simple-pendulum':
      return (
        <SimplePendulumDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          hasNextConcept={hasNextConcept}
        />
      );
    default:
      return (
        <PeriodicMotionDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          hasNextConcept={hasNextConcept}
        />
      );
  }
}
