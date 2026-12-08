import React from 'react';
import { Chapter15Redesign } from './chapter15/Chapter15Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Electric Charges and Fields (Physics Chapter 15)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-14.
 */
export function ElectrostaticsLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter15Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default ElectrostaticsLessonDetail;
