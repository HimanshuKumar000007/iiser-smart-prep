import React from 'react';
import { MathTrigRedesign } from './math-trig/MathTrigRedesign';

interface TrigInverseDetailProps {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function TrigInverseDetail({
  isCompleted,
  onNavigate
}: TrigInverseDetailProps) {
  return (
    <MathTrigRedesign
      isCompleted={isCompleted}
      onNavigate={onNavigate}
    />
  );
}

export default TrigInverseDetail;
