import React from 'react';
import { MathSeqRedesign } from './math-seq/MathSeqRedesign';

export interface SequencesSeriesDetailProps {
  progress?: unknown;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onBack?: () => void;
}

export const SequencesSeriesDetail: React.FC<SequencesSeriesDetailProps> = ({
  onNavigate,
  onBack,
}) => {
  return <MathSeqRedesign onNavigate={onNavigate} onBack={onBack} />;
};

export default SequencesSeriesDetail;
