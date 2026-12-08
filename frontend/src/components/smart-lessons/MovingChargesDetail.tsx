import React from 'react';
import { Chapter18Redesign } from './chapter18/Chapter18Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Moving Charges and Magnetism (Physics Chapter 18)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-17.
 */
export function MovingChargesDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter18Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default MovingChargesDetail;
