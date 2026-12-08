import { ConceptData } from './chapter2Data';
import { VelocityDetailedRead } from './module1-velocity/VelocityDetailedRead';
import { AccelerationDetailedRead } from './module2-acceleration/AccelerationDetailedRead';
import { KinematicsDetailedRead } from './module3-kinematics/KinematicsDetailedRead';

interface ReadTabProps {
  concept: ConceptData;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept: () => void;
  onPrevConcept?: () => void;
  hasNextConcept: boolean;
  hasPrevConcept?: boolean;
  allModulesCompleted?: boolean;
}

export function ReadTab({
  concept,
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept = false,
  allModulesCompleted = false,
}: ReadTabProps) {
  // Concept 1: Instantaneous Velocity and Speed
  if (concept.id === 1 || concept.slug === 'instantaneous-velocity-and-speed') {
    return (
      <VelocityDetailedRead
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNextConcept={onNextConcept}
        onPrevConcept={onPrevConcept}
        hasNextConcept={hasNextConcept}
        hasPrevConcept={hasPrevConcept}
      />
    );
  }

  // Concept 2: Acceleration
  if (concept.id === 2 || concept.slug === 'acceleration') {
    return (
      <AccelerationDetailedRead
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNextConcept={onNextConcept}
        onPrevConcept={onPrevConcept}
        hasNextConcept={hasNextConcept}
        hasPrevConcept={hasPrevConcept}
      />
    );
  }

  // Concept 3: Kinematic Equations for Uniformly Accelerated Motion
  return (
    <KinematicsDetailedRead
      isCompleted={isCompleted}
      onToggleComplete={onToggleComplete}
      onNextConcept={onNextConcept}
      onPrevConcept={onPrevConcept}
      hasNextConcept={hasNextConcept}
      hasPrevConcept={hasPrevConcept}
      allModulesCompleted={allModulesCompleted}
    />
  );
}
