import React from 'react';
import { ChemBiomoleculesRedesign } from './chem-biomolecules/ChemBiomoleculesRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const BiomoleculesDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <ChemBiomoleculesRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default BiomoleculesDetail;
