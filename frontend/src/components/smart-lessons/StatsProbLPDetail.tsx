import React from 'react';
import { MathStatsProbRedesign } from './math-stats-prob/MathStatsProbRedesign';

interface Props {
  progress: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const StatsProbLPDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <MathStatsProbRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default StatsProbLPDetail;
