import { Chapter5Redesign } from './chapter5/Chapter5Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function WorkEnergyLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter5Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}
