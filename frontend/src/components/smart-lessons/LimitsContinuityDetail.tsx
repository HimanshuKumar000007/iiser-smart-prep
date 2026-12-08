import React from 'react';
import { MathLimitsRedesign } from './math-limits/MathLimitsRedesign';

export interface LimitsContinuityDetailProps {
  progress?: unknown;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onBack?: () => void;
}

export const LimitsContinuityDetail: React.FC<LimitsContinuityDetailProps> = ({
  onNavigate,
  onBack,
}) => {
  return <MathLimitsRedesign onNavigate={onNavigate} onBack={onBack} />;
};

export default LimitsContinuityDetail;
