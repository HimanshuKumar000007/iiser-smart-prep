import React from 'react';
import { MathIntegRedesign } from './math-integ/MathIntegRedesign';

interface Props {
  progress: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export const IntegrationApplicationsDetail: React.FC<Props> = ({
  progress,
  isCompleted,
  onNavigate,
}) => {
  return (
    <MathIntegRedesign
      progress={progress}
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
};

export default IntegrationApplicationsDetail;
