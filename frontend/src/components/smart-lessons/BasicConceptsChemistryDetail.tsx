import React from 'react';
import { MathChemistryCh1Redesign } from './chem-basic-concepts/MathChemistryCh1Redesign';

interface Props {
  progress: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const BasicConceptsChemistryDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <MathChemistryCh1Redesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default BasicConceptsChemistryDetail;
