import React from 'react';
import { BioDiversityRedesign } from './bio-diversity/BioDiversityRedesign';
import type { ModuleCompletionReport } from './shared/useModuleCompletion';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onCompletionChange?: (completed: boolean) => void;
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
}

export const DiversityDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
  onCompletionChange,
  onModuleProgressChange,
}) => {
  return (
    <BioDiversityRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
      onCompletionChange={onCompletionChange}
      onModuleProgressChange={onModuleProgressChange}
    />
  );
};

export default DiversityDetail;
