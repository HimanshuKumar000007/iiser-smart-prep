import { Chapter2Redesign } from './chapter2/Chapter2Redesign';
import type { ConceptNavigationTarget } from '../../data/conceptNavigationMap';

interface Props {
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  conceptTarget?: ConceptNavigationTarget | null;
  onOpenQuizExplanation?: () => void;
  onDismissConceptTarget?: () => void;
}

/**
 * Motion in a Straight Line (Physics Chapter 2)
 * Upgraded to the new master EdTech learning experience.
 */
export function MotionStraightLessonDetail({
  isCompleted,
  onNavigate,
  conceptTarget,
  onOpenQuizExplanation,
  onDismissConceptTarget,
}: Props) {
  return (
    <Chapter2Redesign
      isCompleted={isCompleted}
      onNavigate={onNavigate}
      conceptTarget={conceptTarget}
      onOpenQuizExplanation={onOpenQuizExplanation}
      onDismissConceptTarget={onDismissConceptTarget}
    />
  );
}
