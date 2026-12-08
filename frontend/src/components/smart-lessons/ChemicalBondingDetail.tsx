import React from 'react';
import { ChemBondingRedesign } from './chem-bonding/ChemBondingRedesign';

interface Props {
  progress: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const ChemicalBondingDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <ChemBondingRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default ChemicalBondingDetail;
