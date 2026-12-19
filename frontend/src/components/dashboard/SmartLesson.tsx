/**
 * SmartLesson — Core Lesson Reader Container
 *
 * Imports and renders the distraction-free LessonReader.
 */

import type { Entitlement } from '../../hooks/useEntitlement';
import { LessonReader } from '../smart-lessons/LessonReader';

interface Props {
  entitlement: Entitlement;
  onNavigate?: (view: string) => void;
  lessonId?: string;
  /** When true, opens the chapter at the quiz section with scroll gate bypassed. */
  startAtQuiz?: boolean;
  completedLessons?: string[];
  onLessonCompleted?: (chapterId: string, completed: boolean) => void;
}

export function SmartLesson({ entitlement, onNavigate, lessonId, startAtQuiz, completedLessons, onLessonCompleted }: Props) {
  return (
    <LessonReader
      entitlement={entitlement}
      lessonId={lessonId || 'phy_thermo'}
      onNavigate={onNavigate}
      startAtQuiz={startAtQuiz}
      completedLessons={completedLessons}
      onLessonCompleted={onLessonCompleted}
    />
  );
}

