import React from 'react';
import { BioDiversityRedesign } from './bio-diversity/BioDiversityRedesign';
import type { ModuleCompletionReport } from './shared/useModuleCompletion';
import type { ConceptNavigationTarget } from '../../data/conceptNavigationMap';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onCompletionChange?: (completed: boolean) => void;
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
  conceptTarget?: ConceptNavigationTarget | null;
  onOpenQuizExplanation?: () => void;
  onDismissConceptTarget?: () => void;
}

export const DiversityDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
  onCompletionChange,
  onModuleProgressChange,
  conceptTarget,
  onOpenQuizExplanation,
  onDismissConceptTarget,
}) => {
  return (
    <BioDiversityRedesign
      progress={progress}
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

export default DiversityDetail;
