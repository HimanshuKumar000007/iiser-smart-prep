import type { DashboardSummaryRaw, SubjectPerformance } from '../../hooks/useDashboardData';
import { count, percentage } from '../../hooks/useStudentResource';

type MockSummary = Pick<DashboardSummaryRaw, 'total_attempts' | 'accuracy' | 'overall_assessed_questions' | 'quiz_questions_answered'>;

export function mockAccuracy(summary: MockSummary) {
  if (summary.total_attempts === 0) return 'No mocks yet';
  // The summary returns 0 both for no answers and for zero correct. Its combined
  // denominator consists of mock answers plus chapter quiz answers only.
  const { overall_assessed_questions: assessed, quiz_questions_answered: quizzes, accuracy } = summary;
  if (!count(assessed) || !count(quizzes) || assessed < quizzes || !percentage(accuracy)) return 'Unavailable';
  return assessed === quizzes ? 'No answers yet' : Math.round(accuracy) + '%';
}

export function lessonProgress(completed: number, total: number) {
  if (!total) return { detail: 'Unavailable', percent: null };
  const percent = Math.round(100 * completed / total);
  return { detail: percent + '% complete', percent, context: completed + '/' + total + ' lessons completed' };
}

export function subjectAccuracy(row?: SubjectPerformance) {
  if (!row || row.assessedQuestions === 0) return { detail: 'Not assessed yet', percent: null };
  if (!percentage(row.accuracy)) return { detail: 'Unavailable', percent: null };
  const attempts = row.attempts + (row.quizAttempts ?? 0);
  const answered = row.assessedQuestions;
  if (!count(answered) && !attempts) return { detail: 'Not assessed yet', percent: null };
  const percent = Math.round(row.accuracy);
  const context = count(answered)
    ? answered + (answered === 1 ? ' question answered' : ' questions answered')
    : attempts + (attempts === 1 ? ' assessment' : ' assessments');
  const label = row.attempts === 0 ? '% quiz accuracy' : !row.quizAttempts ? '% mock accuracy' : '% accuracy';
  return { detail: percent + label, percent, context };
}
