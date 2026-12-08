import React from 'react';
import { ChemHydrocarbonsRedesign } from './chem-hydrocarbons/ChemHydrocarbonsRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const HydrocarbonsDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <ChemHydrocarbonsRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default HydrocarbonsDetail;
