import React from 'react';
import { MathDiffEqRedesign } from './math-diff-eq/MathDiffEqRedesign';

interface Props {
  progress: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const DifferentialEquationsDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <MathDiffEqRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default DifferentialEquationsDetail;
