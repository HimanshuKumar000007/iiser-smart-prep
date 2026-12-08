import React from 'react';
import { Chapter17Redesign } from './chapter17/Chapter17Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Current Electricity (Physics Chapter 17)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-15.
 */
export function CurrentElectricityDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter17Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default CurrentElectricityDetail;
