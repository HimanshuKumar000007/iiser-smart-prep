import { Chapter9Redesign } from './chapter9/Chapter9Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function FluidsLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter9Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}
