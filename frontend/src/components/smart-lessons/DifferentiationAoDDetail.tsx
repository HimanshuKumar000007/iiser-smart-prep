import React from 'react';
import { MathDiffRedesign } from './math-diff/MathDiffRedesign';

export interface DifferentiationAoDDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onBack?: () => void;
}

export const DifferentiationAoDDetail: React.FC<DifferentiationAoDDetailProps> = ({
  isCompleted,
  onNavigate,
  onBack,
}) => {
  return (
    <MathDiffRedesign
      isCompleted={isCompleted}
      onNavigate={onNavigate}
      onBack={onBack}
    />
  );
};

export default DifferentiationAoDDetail;
