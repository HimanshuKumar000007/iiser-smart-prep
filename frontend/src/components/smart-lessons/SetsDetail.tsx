import React from 'react';
import { MathSetsRedesign } from './math-sets/MathSetsRedesign';

interface SetsDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const SetsDetail: React.FC<SetsDetailProps> = ({
  progress = 0,
  isCompleted,
  onNavigate,
}) => {
  return (
    <MathSetsRedesign
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default SetsDetail;
