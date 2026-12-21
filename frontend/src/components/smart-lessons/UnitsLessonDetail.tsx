import { Chapter1Redesign } from './chapter1/Chapter1Redesign';
import type { ModuleCompletionReport } from './shared/useModuleCompletion';

interface Props {
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onCompletionChange?: (completed: boolean) => void;
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
}

/**
 * Units, Measurements & Error Analysis (Physics Chapter 1)
 * Upgraded to the new master EdTech learning experience.
 */
export function UnitsLessonDetail({ isCompleted, onNavigate, onCompletionChange, onModuleProgressChange }: Props) {
  return (
    <Chapter1Redesign
      isCompleted={isCompleted}
      onNavigate={onNavigate}
      onCompletionChange={onCompletionChange}
      onModuleProgressChange={onModuleProgressChange}
    />
  );
}
