import React from 'react';
import { Chapter21Redesign } from './chapter21/Chapter21Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Alternating Current (Physics Chapter 21 / NCERT Class 12 Chapter 07)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-20.
 */
export function AlternatingCurrentDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter21Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default AlternatingCurrentDetail;
