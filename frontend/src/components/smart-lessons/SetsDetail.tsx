import React from 'react';
import { MathSetsRedesign } from './math-sets/MathSetsRedesign';
import type { ModuleCompletionReport } from './shared/useModuleCompletion';

interface SetsDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onCompletionChange?: (completed: boolean) => void;
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
}

export const SetsDetail: React.FC<SetsDetailProps> = ({
  isCompleted,
  onNavigate,
  onCompletionChange,
  onModuleProgressChange,
}) => {
  return (
    <MathSetsRedesign
      isCompleted={isCompleted}
      onNavigate={onNavigate}
      onCompletionChange={onCompletionChange}
      onModuleProgressChange={onModuleProgressChange}
    />
  );
};

export default SetsDetail;
