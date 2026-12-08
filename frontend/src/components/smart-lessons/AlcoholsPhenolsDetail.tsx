import React from 'react';
import { ChemAlcoholsRedesign } from './chem-alcohols/ChemAlcoholsRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const AlcoholsPhenolsDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <ChemAlcoholsRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default AlcoholsPhenolsDetail;
