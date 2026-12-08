import React from 'react';
import { MathCountingRedesign } from './math-counting/MathCountingRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function PermCombBinomialDetail({ isCompleted, onNavigate }: Props) {
  return (
    <MathCountingRedesign
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
}

export default PermCombBinomialDetail;
