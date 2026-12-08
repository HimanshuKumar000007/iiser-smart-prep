import React from 'react';
import { Chapter25Redesign } from './chapter25/Chapter25Redesign';

interface DualNatureDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const DualNatureDetail: React.FC<DualNatureDetailProps> = ({
  progress = 0,
  isCompleted,
  onNavigate,
}) => {
  return (
    <Chapter25Redesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default DualNatureDetail;
