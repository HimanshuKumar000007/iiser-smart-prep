import { Chapter13Redesign } from './chapter13/Chapter13Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Oscillations (Physics Chapter 13)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-12.
 */
export function OscillationsLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter13Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default OscillationsLessonDetail;
