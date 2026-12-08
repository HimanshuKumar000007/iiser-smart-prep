import React from 'react';
import { Chapter16Redesign } from './chapter16/Chapter16Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Electrostatic Potential and Capacitance (Physics Chapter 16)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-15.
 */
export function PotentialCapacitanceDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter16Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default PotentialCapacitanceDetail;
