import { Chapter6Redesign } from './chapter6/Chapter6Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function RotationLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter6Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}
