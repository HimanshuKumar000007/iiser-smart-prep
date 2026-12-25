import React from 'react';
import { MathSetsRedesign } from './math-sets/MathSetsRedesign';
import type { ModuleCompletionReport } from './shared/useModuleCompletion';
import type { ConceptNavigationTarget } from '../../data/conceptNavigationMap';

interface SetsDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onCompletionChange?: (completed: boolean) => void;
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
  conceptTarget?: ConceptNavigationTarget | null;
  onOpenQuizExplanation?: () => void;
  onDismissConceptTarget?: () => void;
}

export const SetsDetail: React.FC<SetsDetailProps> = ({
  isCompleted,
  onNavigate,
  onCompletionChange,
  onModuleProgressChange,
  conceptTarget,
  onOpenQuizExplanation,
  onDismissConceptTarget,
}) => {
  return (
    <MathSetsRedesign
      isCompleted={isCompleted}
      onNavigate={onNavigate}
      onCompletionChange={onCompletionChange}
      onModuleProgressChange={onModuleProgressChange}
      conceptTarget={conceptTarget}
      onOpenQuizExplanation={onOpenQuizExplanation}
      onDismissConceptTarget={onDismissConceptTarget}
    />
  );
};

export default SetsDetail;
