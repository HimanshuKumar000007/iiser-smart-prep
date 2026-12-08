import { Chapter11Redesign } from './chapter11/Chapter11Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Thermodynamics (Physics Chapter 11)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-10.
 */
export function ThermodynamicsLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter11Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default ThermodynamicsLessonDetail;
