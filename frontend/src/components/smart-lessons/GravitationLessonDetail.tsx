import { Chapter7Redesign } from './chapter7/Chapter7Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function GravitationLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter7Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}
