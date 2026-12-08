import { Chapter8Redesign } from './chapter8/Chapter8Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function SolidsLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter8Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}
