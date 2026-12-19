import { Chapter1Redesign } from './chapter1/Chapter1Redesign';

interface Props {
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onCompletionChange?: (completed: boolean) => void;
}

/**
 * Units, Measurements & Error Analysis (Physics Chapter 1)
 * Upgraded to the new master EdTech learning experience.
 */
export function UnitsLessonDetail({ isCompleted, onNavigate, onCompletionChange }: Props) {
  return <Chapter1Redesign isCompleted={isCompleted} onNavigate={onNavigate} onCompletionChange={onCompletionChange} />;
}
