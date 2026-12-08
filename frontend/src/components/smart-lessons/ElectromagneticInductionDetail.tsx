import React from 'react';
import { Chapter20Redesign } from './chapter20/Chapter20Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Electromagnetic Induction (Physics Chapter 20 / NCERT Class 12 Chapter 06)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-19.
 */
export function ElectromagneticInductionDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter20Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default ElectromagneticInductionDetail;
