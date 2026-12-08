import React from 'react';
import { BioStructRedesign } from './bio-struct-org/BioStructRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const StructuralOrganisationDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <BioStructRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default StructuralOrganisationDetail;
