export const COMPLETION_LABELS = {
  markModuleComplete: 'Mark Module Complete',
  moduleCompleted: 'Module Completed',
  chapterCompleted: 'Chapter Completed',
  quizPending: 'Quiz Pending',
  quizAttempted: 'Quiz Attempted',
} as const;

export function formatModuleCompletionBadge(isModuleCompleted: boolean): string {
  return isModuleCompleted
    ? COMPLETION_LABELS.moduleCompleted
    : COMPLETION_LABELS.markModuleComplete;
}

export function formatChapterQuizStatusBadge(options: {
  chapterCompleted: boolean;
  quizAttempted: boolean;
  loading?: boolean;
}): string {
  if (!options.chapterCompleted) {
    return options.quizAttempted ? COMPLETION_LABELS.quizAttempted : COMPLETION_LABELS.quizPending;
  }
  if (options.loading) {
    return `${COMPLETION_LABELS.chapterCompleted} · Checking quiz status…`;
  }
  return options.quizAttempted
    ? `${COMPLETION_LABELS.chapterCompleted} · ${COMPLETION_LABELS.quizAttempted}`
    : `${COMPLETION_LABELS.chapterCompleted} · ${COMPLETION_LABELS.quizPending}`;
}
