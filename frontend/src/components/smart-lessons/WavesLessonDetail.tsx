import { Chapter14Redesign } from './chapter14/Chapter14Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Waves (Physics Chapter 14)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-13.
 */
export function WavesLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter14Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default WavesLessonDetail;
