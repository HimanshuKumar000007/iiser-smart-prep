import React from 'react';
import { BioPlantPhysioRedesign } from './bio-plant-physio/BioPlantPhysioRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const PlantPhysiologyDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <BioPlantPhysioRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default PlantPhysiologyDetail;
