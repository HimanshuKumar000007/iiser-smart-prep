import React from 'react';
import { MathChemistryCh1Redesign } from './chem-basic-concepts/MathChemistryCh1Redesign';
import type { ModuleCompletionReport } from './shared/useModuleCompletion';

interface Props {
  progress: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onCompletionChange?: (completed: boolean) => void;
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
}

export const BasicConceptsChemistryDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
  onCompletionChange,
  onModuleProgressChange,
}) => {
  return (
    <MathChemistryCh1Redesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
      onCompletionChange={onCompletionChange}
      onModuleProgressChange={onModuleProgressChange}
    />
  );
};

export default BasicConceptsChemistryDetail;
