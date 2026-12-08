import React from 'react';
import { Chapter24Redesign } from './chapter24/Chapter24Redesign';

interface WaveOpticsDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const WaveOpticsDetail: React.FC<WaveOpticsDetailProps> = ({
  progress = 0,
  isCompleted,
  onNavigate,
}) => {
  return (
    <Chapter24Redesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default WaveOpticsDetail;
