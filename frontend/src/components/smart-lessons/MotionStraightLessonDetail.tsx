import { Chapter2Redesign } from './chapter2/Chapter2Redesign';

interface Props {
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Motion in a Straight Line (Physics Chapter 2)
 * Upgraded to the new master EdTech learning experience.
 */
export function MotionStraightLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter2Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}
