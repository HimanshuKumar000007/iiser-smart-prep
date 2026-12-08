import React from 'react';
import { Chapter26Redesign } from './chapter26/Chapter26Redesign';

interface AtomsDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const AtomsDetail: React.FC<AtomsDetailProps> = ({
  progress = 0,
  isCompleted,
  onNavigate,
}) => {
  return (
    <Chapter26Redesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default AtomsDetail;
