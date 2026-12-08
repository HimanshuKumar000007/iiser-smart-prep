import React from 'react';
import { Chapter23Redesign } from './chapter23/Chapter23Redesign';

interface RayOpticsDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const RayOpticsDetail: React.FC<RayOpticsDetailProps> = ({
  progress = 0,
  isCompleted,
  onNavigate,
}) => {
  return (
    <Chapter23Redesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default RayOpticsDetail;
