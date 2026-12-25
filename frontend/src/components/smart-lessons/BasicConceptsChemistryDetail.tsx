import React from 'react';
import { MathChemistryCh1Redesign } from './chem-basic-concepts/MathChemistryCh1Redesign';
import type { ModuleCompletionReport } from './shared/useModuleCompletion';
import type { ConceptNavigationTarget } from '../../data/conceptNavigationMap';

interface Props {
  progress: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onCompletionChange?: (completed: boolean) => void;
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
  conceptTarget?: ConceptNavigationTarget | null;
  onOpenQuizExplanation?: () => void;
  onDismissConceptTarget?: () => void;
}

export const BasicConceptsChemistryDetail: React.FC<Props> = ({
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
    <MathChemistryCh1Redesign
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

export default BasicConceptsChemistryDetail;
