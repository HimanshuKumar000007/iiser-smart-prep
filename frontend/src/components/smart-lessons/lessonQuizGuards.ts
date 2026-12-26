/**
 * Pure guards preventing focused concept-revision links from auto-restoring
 * an unfinished quiz draft or starting chapter quiz timers.
 */

export interface LessonEntryContext {
  startAtQuiz?: boolean;
  targetTopicId?: string | null;
  targetAnchorId?: string | null;
  targetModule?: number | null;
}

export function isFocusedRevisionEntry(context: LessonEntryContext): boolean {
  if (context.startAtQuiz) return false;
  return Boolean(context.targetTopicId || context.targetAnchorId || context.targetModule);
}

export function shouldAutoRestoreActiveQuiz(context: LessonEntryContext): boolean {
  return !isFocusedRevisionEntry(context);
}
