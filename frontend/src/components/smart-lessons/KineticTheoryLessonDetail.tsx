import { Chapter12Redesign } from './chapter12/Chapter12Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Kinetic Theory of Gases (Physics Chapter 12)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-11.
 */
export function KineticTheoryLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter12Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default KineticTheoryLessonDetail;
