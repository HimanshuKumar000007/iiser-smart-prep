import React from 'react';
import { BioCellRedesign } from './bio-cell/BioCellRedesign';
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

export const CellDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
  onCompletionChange,
  onModuleProgressChange,
  conceptTarget,
}) => {
  return (
    <BioCellRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
      onCompletionChange={onCompletionChange}
      onModuleProgressChange={onModuleProgressChange}
      conceptTarget={conceptTarget}
    />
  );
};

export default CellDetail;
