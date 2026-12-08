import React from 'react';
import { ChemKineticsRedesign } from './chem-kinetics/ChemKineticsRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const ChemicalKineticsDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <ChemKineticsRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default ChemicalKineticsDetail;
