import { Chapter4Redesign } from './chapter4/Chapter4Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Laws of Motion (Physics Chapter 4)
 * Upgraded to the universal EdTech master learning experience matching Chapters 2 & 3.
 */
export function MechanicsLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter4Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}
