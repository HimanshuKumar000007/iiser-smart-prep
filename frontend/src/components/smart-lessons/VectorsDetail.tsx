import React from 'react';
import { MathVectorsRedesign } from './math-vectors/MathVectorsRedesign';

interface VectorsDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function VectorsDetail({
  isCompleted,
  onNavigate
}: VectorsDetailProps) {
  return (
    <MathVectorsRedesign />
  );
}

export default VectorsDetail;
