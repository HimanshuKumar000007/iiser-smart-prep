import React from 'react';
import { Chapter22Redesign } from './chapter22/Chapter22Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Electromagnetic Waves (Physics Chapter 22 / NCERT Class 12 Chapter 08)
 * Redesigned into the universal premium EdTech master learning experience matching Chapters 01-21.
 */
export function ElectromagneticWavesDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter22Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default ElectromagneticWavesDetail;
