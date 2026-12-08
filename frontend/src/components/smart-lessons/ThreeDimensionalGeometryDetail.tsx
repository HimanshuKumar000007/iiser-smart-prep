import React from 'react';
import { Math3DRedesign } from './math-3d/Math3DRedesign';

export interface ThreeDimensionalGeometryDetailProps {
  progress?: unknown;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
  onBack?: () => void;
}

export const ThreeDimensionalGeometryDetail: React.FC<
  ThreeDimensionalGeometryDetailProps
> = ({ onNavigate, onBack }) => {
  return <Math3DRedesign onNavigate={onNavigate} onBack={onBack} />;
};

export default ThreeDimensionalGeometryDetail;
