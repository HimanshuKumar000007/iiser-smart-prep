import React from 'react';
import { ChemOrgBasicsRedesign } from './chem-org-basics/ChemOrgBasicsRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const OrganicBasicsDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <ChemOrgBasicsRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default OrganicBasicsDetail;
