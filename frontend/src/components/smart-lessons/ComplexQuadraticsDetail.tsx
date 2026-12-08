import React from 'react';
import { MathComplexRedesign } from './math-complex/MathComplexRedesign';

interface ComplexQuadraticsDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function ComplexQuadraticsDetail({
  isCompleted,
  onNavigate
}: ComplexQuadraticsDetailProps) {
  return (
    <MathComplexRedesign
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
}

export default ComplexQuadraticsDetail;
