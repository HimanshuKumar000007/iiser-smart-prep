import { Chapter3Redesign } from './chapter3/Chapter3Redesign';

interface Props {
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Motion in a Plane (Physics Chapter 3)
 * Upgraded to the universal EdTech master learning experience.
 */
export function MotionPlaneLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter3Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}
