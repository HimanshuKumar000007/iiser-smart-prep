import { clearAllUserLessonStorage } from '../components/smart-lessons/shared/lessonResumeState';
import { clearPendingAssessmentSync, invalidateStudentResources } from '../hooks/useStudentResource';

export function getStoredStudentEmail(): string {
  const cached = (localStorage.getItem('currentUserEmail') || localStorage.getItem('currentUser_email') || '').trim();
  if (cached) return cached;
  try {
    const payload = localStorage.getItem('IAT_TOKEN')?.split('.')[1];
    if (!payload) return '';
    const parsed = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    return typeof parsed?.email === 'string' ? parsed.email.trim() : '';
  } catch {
    return '';
  }
}

// Sign out consistently from the sidebar, Settings and an expired session.
// Clear student-specific lesson resume, pending quiz submissions, and active session keys.
export function clearStudentSession() {
  for (const key of [
    'currentUser', 'currentUserEmail', 'currentUser_email', 'IAT_USER',
    'IAT_PLAN', 'IAT_PLAN_SYNCED_AT', 'onboarding_completed', 'onboarding_exam',
    'onboarding_level', 'onboarding_days', 'onboarding_hours', 'onboarding_strong',
    'onboarding_weak', 'onboarding_completed_at', 'dashboard_current_view',
    'smartprep_is_new_signup', 'smartprep_is_existing_user', 'smartprep_login_count',
  ]) localStorage.removeItem(key);
  clearAllUserLessonStorage();
  clearPendingAssessmentSync();
  invalidateStudentResources();
  sessionStorage.removeItem('smartprep_active_chat');
  localStorage.removeItem('IAT_TOKEN');
}
