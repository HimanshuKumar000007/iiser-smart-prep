import React from 'react';
import { ChemAldehydesRedesign } from './chem-aldehydes/ChemAldehydesRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const AldehydesKetonesDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <ChemAldehydesRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default AldehydesKetonesDetail;
