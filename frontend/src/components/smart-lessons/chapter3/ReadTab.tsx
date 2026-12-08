import { ConceptMeta } from './chapter3Data';
import { ScalarsVectorsDetailedRead } from './module1-scalars-vectors/ScalarsVectorsDetailedRead';
import { ScalarMultiplicationDetailedRead } from './module2-multiplication/ScalarMultiplicationDetailedRead';
import { GraphicalAdditionDetailedRead } from './module3-graphical-addition/GraphicalAdditionDetailedRead';
import { VectorResolutionDetailedRead } from './module4-resolution/VectorResolutionDetailedRead';
import { AnalyticalAdditionDetailedRead } from './module5-analytical-addition/AnalyticalAdditionDetailedRead';
import { PlaneMotionDetailedRead } from './module6-plane-motion/PlaneMotionDetailedRead';
import { ConstantAcceleration2DDetailedRead } from './module7-constant-acceleration/ConstantAcceleration2DDetailedRead';
import { ProjectileMotionDetailedRead } from './module8-projectile-motion/ProjectileMotionDetailedRead';
import { CircularMotionDetailedRead } from './module9-circular-motion/CircularMotionDetailedRead';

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
  isCompleted = false,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = false,
  hasPrevConcept = false,
}: ReadTabProps) {
  const commonProps = {
    isCompleted,
    onToggleComplete,
    onNextConcept,
    onPrevConcept,
    hasNextConcept,
    hasPrevConcept,
  };

  return (
    <div className="w-full mx-auto box-border space-y-8 animate-in fade-in duration-300 pb-16">
      {concept.id === 1 && <ScalarsVectorsDetailedRead {...commonProps} />}
      {concept.id === 2 && <ScalarMultiplicationDetailedRead {...commonProps} />}
      {concept.id === 3 && <GraphicalAdditionDetailedRead {...commonProps} />}
      {concept.id === 4 && <VectorResolutionDetailedRead {...commonProps} />}
      {concept.id === 5 && <AnalyticalAdditionDetailedRead {...commonProps} />}
      {concept.id === 6 && <PlaneMotionDetailedRead {...commonProps} />}
      {concept.id === 7 && <ConstantAcceleration2DDetailedRead {...commonProps} />}
      {concept.id === 8 && <ProjectileMotionDetailedRead {...commonProps} />}
      {concept.id === 9 && <CircularMotionDetailedRead {...commonProps} />}
    </div>
  );
}
