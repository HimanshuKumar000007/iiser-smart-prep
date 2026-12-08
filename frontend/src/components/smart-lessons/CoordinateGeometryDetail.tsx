import React from 'react';
import { MathCoordRedesign } from './math-coord/MathCoordRedesign';

export interface CoordinateGeometryDetailProps {
  progress?: unknown;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onBack?: () => void;
}

export const CoordinateGeometryDetail: React.FC<CoordinateGeometryDetailProps> = ({
  onNavigate,
  onBack,
}) => {
  return <MathCoordRedesign onNavigate={onNavigate} onBack={onBack} />;
};

export default CoordinateGeometryDetail;
