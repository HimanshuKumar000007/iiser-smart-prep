import React from 'react';
import { Chapter28Redesign } from './chapter28/Chapter28Redesign';

interface SemiconductorDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const SemiconductorDetail: React.FC<SemiconductorDetailProps> = ({
  progress = 0,
  isCompleted,
  onNavigate,
}) => {
  return (
    <Chapter28Redesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default SemiconductorDetail;
