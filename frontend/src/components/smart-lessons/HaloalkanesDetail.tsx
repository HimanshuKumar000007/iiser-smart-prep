import React from 'react';
import { ChemHaloalkanesRedesign } from './chem-haloalkanes/ChemHaloalkanesRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const HaloalkanesDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <ChemHaloalkanesRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default HaloalkanesDetail;
