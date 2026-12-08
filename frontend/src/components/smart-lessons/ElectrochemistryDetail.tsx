import React from 'react';
import { ChemElectrochemistryRedesign } from './chem-electrochemistry/ChemElectrochemistryRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const ElectrochemistryDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <ChemElectrochemistryRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default ElectrochemistryDetail;
