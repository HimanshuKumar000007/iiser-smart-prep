import React from 'react';
import { Chapter27Redesign } from './chapter27/Chapter27Redesign';

interface NucleiDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const NucleiDetail: React.FC<NucleiDetailProps> = ({
  progress = 0,
  isCompleted,
  onNavigate,
}) => {
  return (
    <Chapter27Redesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default NucleiDetail;
