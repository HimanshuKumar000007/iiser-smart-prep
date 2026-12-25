/**
 * SmartLesson — Core Lesson Reader Container
 *
 * Imports and renders the distraction-free LessonReader.
 */

import type { Entitlement } from '../../hooks/useEntitlement';
import { LessonReader, type StudyPlanRecommendationContext } from '../smart-lessons/LessonReader';

interface Props {
  entitlement: Entitlement;
  onNavigate?: (view: string) => void;
  lessonId?: string;
  /** When true, opens the chapter at the quiz section with scroll gate bypassed. */
  startAtQuiz?: boolean;
  targetTopicId?: string | null;
  targetModule?: number | null;
  targetAnchorId?: string | null;
  targetQuestionId?: string | null;
  studyPlanContext?: StudyPlanRecommendationContext | null;
  completedLessons?: string[];
  onLessonCompleted?: (chapterId: string, completed: boolean) => void;
}

export function SmartLesson({
  entitlement,
  onNavigate,
  lessonId,
  startAtQuiz,
  targetTopicId,
  targetModule,
  targetAnchorId,
  targetQuestionId,
  studyPlanContext,
  completedLessons,
  onLessonCompleted,
}: Props) {
  return (
    <LessonReader
      entitlement={entitlement}
      lessonId={lessonId || 'phy_thermo'}
      onNavigate={onNavigate}
      startAtQuiz={startAtQuiz}
      targetTopicId={targetTopicId}
      targetModule={targetModule}
      targetAnchorId={targetAnchorId}
      targetQuestionId={targetQuestionId}
      studyPlanContext={studyPlanContext}
      completedLessons={completedLessons}
      onLessonCompleted={onLessonCompleted}
    />
  );
}

