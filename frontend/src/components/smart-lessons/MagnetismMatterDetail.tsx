import React from 'react';
import { Chapter19Redesign } from './chapter19/Chapter19Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Magnetism and Matter (Physics Chapter 19)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-18.
 */
export function MagnetismMatterDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter19Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default MagnetismMatterDetail;
