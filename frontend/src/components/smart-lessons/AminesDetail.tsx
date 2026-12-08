import React from 'react';
import { ChemAminesRedesign } from './chem-amines/ChemAminesRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const AminesDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <ChemAminesRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default AminesDetail;
