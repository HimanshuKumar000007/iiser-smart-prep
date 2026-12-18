// Sign out consistently from the sidebar, Settings and an expired session.
// Leave student-scoped drafts and the device theme intact.
export function clearStudentSession() {
  for (const key of [
    'currentUser', 'currentUserEmail', 'currentUser_email', 'IAT_USER',
    'IAT_PLAN', 'IAT_PLAN_SYNCED_AT', 'onboarding_completed', 'dashboard_current_view',
  ]) localStorage.removeItem(key);
  sessionStorage.removeItem('smartprep_active_chat');
  localStorage.removeItem('IAT_TOKEN');
}
