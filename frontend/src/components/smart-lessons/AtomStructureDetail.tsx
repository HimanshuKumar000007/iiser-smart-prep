import React from 'react';
import { ChemAtomStructureRedesign } from './chem-atom-structure/ChemAtomStructureRedesign';

interface Props {
  progress: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const AtomStructureDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <ChemAtomStructureRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default AtomStructureDetail;
