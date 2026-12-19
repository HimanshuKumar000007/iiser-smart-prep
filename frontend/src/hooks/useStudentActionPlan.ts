import { requireData, useStudentResource } from './useStudentResource';

export type StudentActionType =
  | 'RESUME_ACTIVE_LESSON'
  | 'COMPLETE_PENDING_QUIZ'
  | 'COMPLETE_DUE_REVISION'
  | 'REVISE_CRITICAL_CHAPTER'
  | 'PRACTICE_WEAK_TOPIC'
  | 'POST_MOCK_REVISION'
  | 'BUILD_MORE_MOCK_EVIDENCE'
  | 'TAKE_RECOMMENDED_MOCK'
  | 'START_NEW_LESSON'
  | 'MAINTAIN_STRONG_TOPIC'
  | 'NO_ACTION';

export type EvidenceLevel = 'NONE' | 'LIMITED' | 'SUFFICIENT' | 'STRONG';

export interface CanonicalStudentAction {
  id: string;
  type: StudentActionType;
  source: string;
  title: string;
  description: string;
  subject?: string | null;
  chapterId?: string | null;
  chapterTitle?: string | null;
  topicId?: string | null;
  mockId?: string | null;
  route: string;
  ctaLabel: string;
  priority: number;
  priorityBand: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  evidenceLevel: EvidenceLevel;
  reasons: string[];
  generatedAt: string;
  state?: string;
  metadata?: Record<string, any>;
}

export interface StudentActionPlan {
  success: boolean;
  hasData: boolean;
  primaryAction: CanonicalStudentAction;
  secondaryActions: CanonicalStudentAction[];
  dailyMissions: CanonicalStudentAction[];
  summary: {
    evidenceLevel: string;
    activePriorities: number;
    criticalActions: number;
  };
  studyCoach?: {
    plan?: { actions: Array<{ id: string; estimatedMinutes?: number; durationSource?: string }> };
  };
  sources: Record<string, 'available' | 'unavailable'>;
  generatedAt: string;
}

function parsePlan(payload: unknown) {
  const plan = payload as StudentActionPlan;
  requireData(plan?.success === true && typeof plan.hasData === 'boolean' &&
    Array.isArray(plan.dailyMissions) && Array.isArray(plan.secondaryActions) &&
    (!plan.hasData || plan.primaryAction) && plan.sources && typeof plan.sources === 'object');
  for (const task of [plan.primaryAction, ...plan.dailyMissions, ...plan.secondaryActions]) {
    if (task == null && !plan.hasData) continue;
    if (task?.type === 'NO_ACTION') continue;
    requireData(task && typeof task.type === 'string' && typeof task.id === 'string' &&
      typeof task.title === 'string' && typeof task.ctaLabel === 'string' &&
      (!task.chapterTitle || typeof task.chapterTitle === 'string') &&
      (!task.subject || typeof task.subject === 'string') &&
      (!task.description || typeof task.description === 'string') &&
      (!task.reasons || (Array.isArray(task.reasons) && task.reasons.every(reason => typeof reason === 'string'))) &&
      typeof task.route === 'string' && /^(\/smart-lessons\/[\w-]+(::quiz)?|\/mock-tests|mock_tests|smart_lessons|pyqs|analytics|path)$/.test(task.route));
  }
  return plan;
}

export function useStudentActionPlan() {
  const { data: plan, ...state } = useStudentResource('/api/student/action-plan', parsePlan);
  return { plan, ...state, markMissionCompleted: state.refresh };
}
