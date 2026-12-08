import { ConceptMeta } from './chapter6Data';
import { ComDetailedRead } from './module1-centre-of-mass/ComDetailedRead';
import { ComMotionDetailedRead } from './module2-motion-of-com/ComMotionDetailedRead';
import { SystemMomentumDetailedRead } from './module3-system-momentum/SystemMomentumDetailedRead';
import { VectorProductDetailedRead } from './module4-vector-product/VectorProductDetailedRead';
import { AngularVelocityDetailedRead } from './module5-angular-linear-velocity/AngularVelocityDetailedRead';
import { TorqueAngularMomentumDetailedRead } from './module6-torque-angular-momentum/TorqueAngularMomentumDetailedRead';
import { RigidBodyEquilibriumDetailedRead } from './module7-rigid-body-equilibrium/RigidBodyEquilibriumDetailedRead';
import { MomentOfInertiaDetailedRead } from './module8-moment-of-inertia/MomentOfInertiaDetailedRead';
import { RotationalKinematicsDetailedRead } from './module9-rotational-kinematics/RotationalKinematicsDetailedRead';
import { RotationalDynamicsDetailedRead } from './module10-rotational-dynamics/RotationalDynamicsDetailedRead';
import { FixedAxisAngularMomentumDetailedRead } from './module11-fixed-axis-angular-momentum/FixedAxisAngularMomentumDetailedRead';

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
    case 'centre_of_mass':
      return (
        <ComDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'motion_of_com':
      return (
        <ComMotionDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'system_momentum':
      return (
        <SystemMomentumDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'vector_product':
      return (
        <VectorProductDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'angular_linear_velocity':
      return (
        <AngularVelocityDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'torque_angular_momentum':
      return (
        <TorqueAngularMomentumDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'rigid_body_equilibrium':
      return (
        <RigidBodyEquilibriumDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'moment_of_inertia':
      return (
        <MomentOfInertiaDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'rotational_kinematics':
      return (
        <RotationalKinematicsDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'rotational_dynamics':
      return (
        <RotationalDynamicsDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
        />
      );
    case 'angular_momentum_fixed_axis':
      return (
        <FixedAxisAngularMomentumDetailedRead
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          onNextConcept={onNextConcept}
          onPrevConcept={onPrevConcept}
          hasNextConcept={hasNextConcept}
          hasPrevConcept={hasPrevConcept}
          allModulesCompleted={allModulesCompleted}
          onNavigateToNextChapter={() => onNavigate?.('lesson_reader:phy_gravitation')}
        />
      );
    default:
      return null;
  }
}
