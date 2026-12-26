import React from 'react';
import { BioStructRedesign } from './bio-struct-org/BioStructRedesign';
import type { ModuleCompletionReport } from './shared/useModuleCompletion';
import type { ConceptNavigationTarget } from '../../data/conceptNavigationMap';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onCompletionChange?: (completed: boolean) => void;
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
  conceptTarget?: ConceptNavigationTarget | null;
}

export const StructuralOrganisationDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
  onCompletionChange,
  onModuleProgressChange,
  conceptTarget,
}) => {
  return (
    <BioStructRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
      onCompletionChange={onCompletionChange}
      onModuleProgressChange={onModuleProgressChange}
      conceptTarget={conceptTarget}
    />
  );
};

export default StructuralOrganisationDetail;
