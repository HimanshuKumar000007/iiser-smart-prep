/**
 * LessonReader — Premium Revision Reader & Interactive Quiz Player
 *
 * Implements a complete 10-15 min learning progression:
 *   1. Lesson Snapshot (Header) with High Scoring badge
 *   2. What You'll Learn
 *   3. Concept Breakdown Cards (Concept, Explanation, Example, Trap)
 *   4. Formula Box with 'Frequently Asked Formula' badge and Unicode formulas
 *   5. Exam Traps Warnings
 *   6. IAT Question Pattern List
 *   7. Interactive 5-Question Quick Quiz with lock mechanism (unlocked at 90% scroll)
 *   8. Satisfying Lesson Completed banner (+10 XP, next recommended link)
 *
 * All lesson-detail components are lazily loaded (React.lazy + Suspense) so
 * each chapter is bundled into its own chunk and downloaded only when opened.
 */

import React, { lazy, Suspense, useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Lightbulb, CheckCircle, Check, X, Lock, Unlock, BookOpen, Brain, RefreshCw, Clock, Pause, Play } from 'lucide-react';
import { LESSONS_DATA, LessonItem, freeLessonIds } from '../../data/lessons';
import type { ModuleCompletionReport } from './shared/useModuleCompletion';
import { getLessonContent, DetailedLessonContent, QuizQuestion } from '../../data/lessonContent';
import type { Entitlement } from '../../hooks/useEntitlement';
import { rememberLesson } from '../dashboard/lessonLibrary';
import { LessonHeader } from './LessonHeader';
import { SummaryCard } from './SummaryCard';
import { FormulaBox } from './FormulaBox';
import { ImportantPoints } from './ImportantPoints';
import { CommonMistakes } from './CommonMistakes';
import { QuizResultsScreen } from './QuizResultsScreen';
import { ChapterQuizActiveTimer } from './chapterQuizTimer';
import type { TimingReliabilityReport } from '../../types/metrics';
import { QuizMathText } from './shared/QuizMathText';
import { ConceptTargetBanner } from './shared/ConceptTargetBanner';
import { shouldAutoRestoreActiveQuiz } from './lessonQuizGuards';
import {
  resolveConceptNavigationTarget,
  type ConceptNavigationTarget,
} from '../../data/conceptNavigationMap';
import {
  COMPLETION_LABELS,
  formatChapterQuizStatusBadge,
} from './shared/completionLabels';
import { cn, getApiBase } from '../../lib/utils';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { SlsDashboardData } from '../../types/sls';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import type { PlannedSessionSummary } from '../dashboard/learningState';
import { invalidateStudentResources } from '../../hooks/useStudentResource';
import {
  buildAttemptOptionPlan,
  createAttemptSeed,
  getOptionId,
  getQuestionDisplayEntries,
  toCanonicalIndex,
  toDisplayIndex,
  type AttemptOptionPlan,
} from './chapterQuizOptions';
import {
  getActiveQuizStorageKey,
  getLessonUserScope,
  getPendingQuizSubmitStorageKey,
} from './shared/lessonResumeState';

// ── Lazy-loaded lesson detail components (one chunk per chapter) ──────────────
const UnitsLessonDetail            = lazy(() => import('./UnitsLessonDetail').then(m => ({ default: m.UnitsLessonDetail })));
const MotionStraightLessonDetail   = lazy(() => import('./MotionStraightLessonDetail').then(m => ({ default: m.MotionStraightLessonDetail })));
const MotionPlaneLessonDetail      = lazy(() => import('./MotionPlaneLessonDetail').then(m => ({ default: m.MotionPlaneLessonDetail })));
const MechanicsLessonDetail        = lazy(() => import('./MechanicsLessonDetail').then(m => ({ default: m.MechanicsLessonDetail })));
const WorkEnergyLessonDetail       = lazy(() => import('./WorkEnergyLessonDetail').then(m => ({ default: m.WorkEnergyLessonDetail })));
const RotationLessonDetail         = lazy(() => import('./RotationLessonDetail').then(m => ({ default: m.RotationLessonDetail })));
const GravitationLessonDetail      = lazy(() => import('./GravitationLessonDetail').then(m => ({ default: m.GravitationLessonDetail })));
const FluidsLessonDetail           = lazy(() => import('./FluidsLessonDetail').then(m => ({ default: m.FluidsLessonDetail })));
const SolidsLessonDetail           = lazy(() => import('./SolidsLessonDetail').then(m => ({ default: m.SolidsLessonDetail })));
const ThermalPropertiesLessonDetail = lazy(() => import('./ThermalPropertiesLessonDetail'));
const ThermodynamicsLessonDetail   = lazy(() => import('./ThermodynamicsLessonDetail'));
const KineticTheoryLessonDetail    = lazy(() => import('./KineticTheoryLessonDetail').then(m => ({ default: m.KineticTheoryLessonDetail })));
const OscillationsLessonDetail     = lazy(() => import('./OscillationsLessonDetail').then(m => ({ default: m.OscillationsLessonDetail })));
const WavesLessonDetail            = lazy(() => import('./WavesLessonDetail').then(m => ({ default: m.WavesLessonDetail })));
const ElectrostaticsLessonDetail   = lazy(() => import('./ElectrostaticsLessonDetail'));
const PotentialCapacitanceDetail   = lazy(() => import('./PotentialCapacitanceDetail'));
const CurrentElectricityDetail     = lazy(() => import('./CurrentElectricityDetail'));
const MovingChargesDetail          = lazy(() => import('./MovingChargesDetail'));
const MagnetismMatterDetail        = lazy(() => import('./MagnetismMatterDetail'));
const ElectromagneticInductionDetail = lazy(() => import('./ElectromagneticInductionDetail'));
const AlternatingCurrentDetail     = lazy(() => import('./AlternatingCurrentDetail'));
const RayOpticsDetail              = lazy(() => import('./RayOpticsDetail'));
const ElectromagneticWavesDetail   = lazy(() => import('./ElectromagneticWavesDetail'));
const WaveOpticsDetail             = lazy(() => import('./WaveOpticsDetail'));
const DualNatureDetail             = lazy(() => import('./DualNatureDetail'));
const AtomsDetail                  = lazy(() => import('./AtomsDetail'));
const NucleiDetail                 = lazy(() => import('./NucleiDetail'));
const SemiconductorDetail          = lazy(() => import('./SemiconductorDetail'));
const SetsDetail                   = lazy(() => import('./SetsDetail'));
const PermCombBinomialDetail       = lazy(() => import('./PermCombBinomialDetail'));
const ComplexQuadraticsDetail      = lazy(() => import('./ComplexQuadraticsDetail'));
const TrigInverseDetail            = lazy(() => import('./TrigInverseDetail'));
const VectorsDetail                = lazy(() => import('./VectorsDetail'));
const MatricesDeterminantsDetail   = lazy(() => import('./MatricesDeterminantsDetail'));
const CoordinateGeometryDetail     = lazy(() => import('./CoordinateGeometryDetail'));
const ThreeDimensionalGeometryDetail = lazy(() => import('./ThreeDimensionalGeometryDetail'));
const SequencesSeriesDetail        = lazy(() => import('./SequencesSeriesDetail'));
const LimitsContinuityDetail       = lazy(() => import('./LimitsContinuityDetail'));
const DifferentiationAoDDetail     = lazy(() => import('./DifferentiationAoDDetail'));
const IntegrationApplicationsDetail = lazy(() => import('./IntegrationApplicationsDetail'));
const DifferentialEquationsDetail  = lazy(() => import('./DifferentialEquationsDetail'));
const StatsProbLPDetail            = lazy(() => import('./StatsProbLPDetail'));
const BasicConceptsChemistryDetail = lazy(() => import('./BasicConceptsChemistryDetail'));
const OrganicBasicsDetail          = lazy(() => import('./OrganicBasicsDetail'));
const AtomStructureDetail          = lazy(() => import('./AtomStructureDetail'));
const PeriodicityDetail            = lazy(() => import('./PeriodicityDetail'));
const ChemicalBondingDetail        = lazy(() => import('./ChemicalBondingDetail'));
const DfBlockDetail                = lazy(() => import('./DfBlockDetail'));
const CoordinationCompoundsDetail  = lazy(() => import('./CoordinationCompoundsDetail'));
const ThermodynamicsDetail         = lazy(() => import('./ThermodynamicsDetail'));
const EquilibriumDetail            = lazy(() => import('./EquilibriumDetail'));
const RedoxDetail                  = lazy(() => import('./RedoxDetail'));
const SolutionsDetail              = lazy(() => import('./SolutionsDetail'));
const ElectrochemistryDetail       = lazy(() => import('./ElectrochemistryDetail'));
const ChemicalKineticsDetail       = lazy(() => import('./ChemicalKineticsDetail'));
const HydrocarbonsDetail           = lazy(() => import('./HydrocarbonsDetail'));
const HaloalkanesDetail            = lazy(() => import('./HaloalkanesDetail'));
const AlcoholsPhenolsDetail        = lazy(() => import('./AlcoholsPhenolsDetail'));
const AldehydesKetonesDetail       = lazy(() => import('./AldehydesKetonesDetail'));
const AminesDetail                 = lazy(() => import('./AminesDetail'));
const BiomoleculesDetail           = lazy(() => import('./BiomoleculesDetail'));
const DiversityDetail              = lazy(() => import('./DiversityDetail'));
const StructuralOrganisationDetail = lazy(() => import('./StructuralOrganisationDetail'));
const CellDetail                   = lazy(() => import('./CellDetail'));
const PlantPhysiologyDetail        = lazy(() => import('./PlantPhysiologyDetail'));
const HumanPhysiologyDetail        = lazy(() => import('./HumanPhysiologyDetail'));
const ReproductionDetail           = lazy(() => import('./ReproductionDetail'));
const GeneticsDetail               = lazy(() => import('./GeneticsDetail'));
const HumanWelfareDetail           = lazy(() => import('./HumanWelfareDetail'));
const BiotechDetail                = lazy(() => import('./BiotechDetail'));
const EcologyDetail                = lazy(() => import('./EcologyDetail'));

// ── Skeleton shown while a chapter chunk is downloading ──────────────────────
function ChapterSkeleton() {
  return (
    <div className="max-w-4xl mx-auto w-full space-y-6 mt-2 pb-32 lg:pb-8 px-2 sm:px-4 lg:px-0 animate-pulse">
      <div className="h-32 rounded-3xl bg-white/5" />
      <div className="h-24 rounded-3xl bg-white/5" />
      <div className="h-48 rounded-3xl bg-white/5" />
      <div className="h-32 rounded-3xl bg-white/5" />
    </div>
  );
}

export interface StudyPlanRecommendationContext {
  dashboardData?: DashboardData | null;
  slsData?: SlsDashboardData | null;
  plan?: StudentActionPlan | null;
  planReady?: boolean;
  todaySessions?: PlannedSessionSummary[];
  overdueSessions?: PlannedSessionSummary[];
  weekSessions?: PlannedSessionSummary[];
}

interface Props {
  entitlement: Entitlement;
  lessonId: string;
  onNavigate?: (view: string) => void;
  /** When true, bypasses the 90% scroll gate and opens the quiz section immediately. */
  startAtQuiz?: boolean;
  targetTopicId?: string | null;
  targetModule?: number | null;
  targetAnchorId?: string | null;
  targetQuestionId?: string | null;
  studyPlanContext?: StudyPlanRecommendationContext | null;
  completedLessons?: string[];
  onLessonCompleted?: (chapterId: string, completed: boolean) => void;
}

export function LessonReader({
  entitlement,
  lessonId,
  onNavigate,
  startAtQuiz = false,
  targetTopicId = null,
  targetModule = null,
  targetAnchorId = null,
  targetQuestionId = null,
  studyPlanContext = null,
  completedLessons,
  onLessonCompleted,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const startTimeRef = useRef(Date.now());

  // Quiz States
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScores, setQuizScores] = useState<boolean[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);

  /**
   * Frozen snapshot of the completed attempt — set atomically at HTTP 200.
   * Using React state (not refs) ensures the QuizResultsScreen receives a
   * stable, immutable copy that cannot shift during re-renders or while the
   * async SLS recommendation is loading.
   */
  const [frozenAttempt, setFrozenAttempt] = useState<{
    selectedAnswers: (number | null)[];
    questionTimes: number[];
    timingReport?: TimingReliabilityReport | null;
    attemptId?: string | null;
    optionOrders?: Record<string, number[]>;
  } | null>(null);
  const [attemptOptionPlan, setAttemptOptionPlan] = useState<AttemptOptionPlan | null>(null);

  // SLS Step 4 Timing & Offline Persistence States
  const [submissionId, setSubmissionId] = useState<string>('');
  const [pendingPayload, setPendingPayload] = useState<any | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [manualCompleted, setManualCompleted] = useState<boolean>(() => {
    if (Array.isArray(completedLessons)) {
      return completedLessons.includes(`lesson_${lessonId}`) || completedLessons.includes(lessonId);
    }
    try {
      return localStorage.getItem(`lesson_${lessonId}`) === 'completed';
    } catch {
      return false;
    }
  });
  const [completionSaving, setCompletionSaving] = useState(false);
  const [completionError, setCompletionError] = useState<string | null>(null);
  const [moduleProgress, setModuleProgress] = useState<ModuleCompletionReport | null>(null);
  const [showChapterQuiz, setShowChapterQuiz] = useState<boolean>(startAtQuiz);
  const [dismissedTargetKey, setDismissedTargetKey] = useState<string | null>(null);
  const completionSavingRef = useRef(false);

  const [masteryInfo, setMasteryInfo] = useState<any>(null);
  const [chapterAttempts, setChapterAttempts] = useState<any[]>([]);
  const [showPreviousAttempts, setShowPreviousAttempts] = useState(false);
  const [loadingMastery, setLoadingMastery] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem('IAT_TOKEN'));
    } catch {
      return false;
    }
  });
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const quizStartedAtRef = useRef<string>('');
  const questionStartTimeRef = useRef<number | null>(null);
  const questionTimesRef = useRef<number[]>([]);
  const selectedAnswersRef = useRef<(number | null)[]>([]);
  const selectedDisplayAnswersRef = useRef<(number | null)[]>([]);
  const attemptOptionPlanRef = useRef<AttemptOptionPlan | null>(null);
  const activeTimerRef = useRef<ChapterQuizActiveTimer | null>(null);
  const timingReportRef = useRef<TimingReliabilityReport | null>(null);
  const [quizPaused, setQuizPaused] = useState(false);
  const [activeQuizElapsedSec, setActiveQuizElapsedSec] = useState(0);
  const [excludedBackgroundSec, setExcludedBackgroundSec] = useState(0);

  // Find current lesson index & adjacent lessons
  const currentLessonIndex = LESSONS_DATA.findIndex((l) => l.id === lessonId);
  const lesson: LessonItem = LESSONS_DATA[currentLessonIndex] || {
    id: 'phy_thermo',
    title: 'Thermodynamics',
    subject: 'Physics',
    duration: 240,
    revision: 80,
    weightage: 'Very High',
    priorityScore: 96,
    difficulty: 'Hard',
    ncertEnough: 'Partial',
    pyqFrequency: 0.84,
    bestRevisionOrder: 3,
  };

  useEffect(() => {
    const cleanId = lesson.id;
    const hasAuthoritativeList = Array.isArray(completedLessons);
    const fromBackend = hasAuthoritativeList && (
      completedLessons.includes(`lesson_${cleanId}`) || completedLessons.includes(cleanId)
    );
    let fromLocal = false;
    try {
      if (hasAuthoritativeList) {
        if (fromBackend) {
          localStorage.setItem(`lesson_${cleanId}`, 'completed');
        } else if (localStorage.getItem(`lesson_${cleanId}`) === 'completed') {
          localStorage.removeItem(`lesson_${cleanId}`);
        }
      } else {
        fromLocal = localStorage.getItem(`lesson_${cleanId}`) === 'completed';
      }
    } catch {
      // Ignore storage access failures
    }
    setManualCompleted(hasAuthoritativeList ? fromBackend : fromLocal);
    setCompletionError(null);
  }, [lesson.id, completedLessons]);

  useEffect(() => {
    setModuleProgress(null);
    setShowChapterQuiz(startAtQuiz);
    setDismissedTargetKey(null);
    if (startAtQuiz) {
      setTimeout(() => {
        document.getElementById('sls-quiz-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, [lesson.id, startAtQuiz, targetTopicId, targetAnchorId]);

  const activeTargetKey = targetTopicId ? `${lesson.id}::${targetTopicId}::${targetAnchorId ?? ''}` : null;
  const conceptTarget: ConceptNavigationTarget | null = useMemo(() => {
    if (!targetTopicId || (activeTargetKey && dismissedTargetKey === activeTargetKey)) {
      return null;
    }
    const base = resolveConceptNavigationTarget({
      subject: lesson.subject,
      chapterId: lesson.id,
      topicId: targetTopicId,
    });
    // Never allow foreign/unmatched targetModule or anchor overrides to hijack the chapter's starting module.
    if (!base.exactMatch && targetTopicId) {
      return base;
    }
    if (targetModule || targetAnchorId) {
      return {
        ...base,
        moduleNumber: targetModule ?? base.moduleNumber,
        anchorId: targetAnchorId ?? base.anchorId,
        exactMatch: Boolean((targetModule ?? base.moduleNumber) && (targetAnchorId ?? base.anchorId)),
      };
    }
    return base;
  }, [lesson.subject, lesson.id, targetTopicId, targetModule, targetAnchorId, activeTargetKey, dismissedTargetKey]);

  const handleOpenQuizExplanation = useCallback(() => {
    setShowChapterQuiz(true);
    setTimeout(() => {
      document.getElementById('sls-quiz-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  }, []);

  const handleDismissConceptTarget = useCallback(() => {
    if (activeTargetKey) setDismissedTargetKey(activeTargetKey);
  }, [activeTargetKey]);

  const handleModuleProgressChange = useCallback((report: ModuleCompletionReport) => {
    setModuleProgress(prev => {
      if (
        prev &&
        prev.completedModules === report.completedModules &&
        prev.totalRequiredModules === report.totalRequiredModules &&
        prev.allRequiredComplete === report.allRequiredComplete
      ) {
        return prev;
      }
      return report;
    });
  }, []);

  const handleToggleChapterCompletion = async (nextCompleted: boolean) => {
    if (completionSavingRef.current || isCurrentLessonLocked) return;
    const token = localStorage.getItem('IAT_TOKEN');
    if (!token) return;

    completionSavingRef.current = true;
    setCompletionSaving(true);
    setCompletionError(null);
    const apiBase = getApiBase();

    try {
      const res = await fetch(`${apiBase}/api/lesson/session/complete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          chapterId: lesson.id,
          subject: lesson.subject,
          completed: nextCompleted,
          scrollProgress: nextCompleted ? 100 : scrollProgress
        })
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || body.error || 'Could not update lesson completion');
      }

      try {
        localStorage.setItem(`lesson_${lesson.id}`, nextCompleted ? 'completed' : 'in_progress');
      } catch {
        // Ignore storage write failures
      }
      setManualCompleted(nextCompleted);
      invalidateStudentResources(undefined, { markPendingSync: true });
      setRefreshTrigger(prev => prev + 1);
      onLessonCompleted?.(lesson.id, nextCompleted);
    } catch (err: any) {
      setCompletionError(err?.message || "We couldn't confirm chapter completion yet.");
    } finally {
      completionSavingRef.current = false;
      setCompletionSaving(false);
    }
  };

  const { isPro, loading: entitlementLoading } = entitlement;

  // Filter lessons for current subject so linear progression stays within subject
  const subjectLessons = useMemo(() => {
    return LESSONS_DATA.filter(l => l.subject === lesson.subject);
  }, [lesson.subject]);

  const subjectLessonIndex = subjectLessons.findIndex(l => l.id === lesson.id);
  const prevLesson = subjectLessonIndex > 0 ? subjectLessons[subjectLessonIndex - 1] : null;
  const nextLesson = subjectLessonIndex >= 0 && subjectLessonIndex < subjectLessons.length - 1 ? subjectLessons[subjectLessonIndex + 1] : null;

  const isCurrentLessonLocked = !isPro && !freeLessonIds.has(lesson.id);
  const isNextLocked = !!(nextLesson && !isPro && !freeLessonIds.has(nextLesson.id));
  const isPrevLocked = !!(prevLesson && !isPro && !freeLessonIds.has(prevLesson.id));

  const content: DetailedLessonContent = getLessonContent(lesson.id, lesson.title, lesson.subject);

  useEffect(() => {
    if (isCurrentLessonLocked) {
      setLoadingMastery(false);
      return;
    }
    const token = localStorage.getItem('IAT_TOKEN');
    if (!token) {
      setLoadingMastery(false);
      return;
    }

    let active = true;
    setLoadingMastery(true);

    const apiBase = getApiBase();

    Promise.all([
      fetch(`${apiBase}/api/sls/mastery`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then(data => {
          if (active && data?.success && Array.isArray(data.mastery)) {
            const found = data.mastery.find((m: any) => m.chapterId === lesson.id);
            setMasteryInfo(found || null);
          }
        })
        .catch(err => {
          console.error('Error fetching mastery data for LessonReader:', err);
        }),
      fetch(`${apiBase}/api/sls/analytics`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(r => (r.ok ? r.json() : null))
        .then(data => {
          if (active && data?.success && Array.isArray(data.analytics?.recentAttempts)) {
            const list = data.analytics.recentAttempts.filter((a: any) => a?.chapterId === lesson.id);
            setChapterAttempts(list);
          }
        })
        .catch(() => {
          // Optional historical attempts drawer — degrade gracefully
        })
    ]).finally(() => {
      if (active) {
        setLoadingMastery(false);
      }
    });

    return () => {
      active = false;
    };
  }, [lesson.id, refreshTrigger, isCurrentLessonLocked]);

  const [scrollProgress, setScrollProgress] = useState(0);
  const questions = content.quizQuestions;

  // Revision States (Stateless Derived Action Completions)
  const [isRevisionActive, setIsRevisionActive] = useState(false);
  const [activeRevisionType, setActiveRevisionType] = useState('CHAPTER_REVIEW');
  const [revisionStartedAt, setRevisionStartedAt] = useState('');
  const [revisionConfidence, setRevisionConfidence] = useState(3);
  const [revisionCompleted, setRevisionCompleted] = useState(false);

  const lastSyncedProgressRef = useRef<number>(0);
  const submitLockRef = useRef<boolean>(false);
  const questionHeadingRef = useRef<HTMLHeadingElement | null>(null);

  // Calculate estimated minutes dynamically from question metadata
  const totalEstimatedSeconds = questions.reduce((sum, q) => sum + (q.estimatedTimeSeconds || 0), 0);
  const quizEstimatedMinutes = Math.max(1, Math.round(totalEstimatedSeconds / 60));

  // Page Visibility + OS suspend heartbeat tracker for active chapter quiz focus timing
  useEffect(() => {
    if (!quizStarted || !showChapterQuiz || quizFinished || pendingPayload) return;

    const handleVisibility = () => {
      const timer = activeTimerRef.current;
      if (!timer) return;
      timer.setVisibility(typeof document !== 'undefined' ? document.hidden : false, Date.now());
      const snap = timer.snapshot(Date.now());
      setActiveQuizElapsedSec(snap.activeTimeSeconds);
      setExcludedBackgroundSec(snap.excludedBackgroundSeconds);
    };

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibility);
    }

    const intervalId = window.setInterval(() => {
      const timer = activeTimerRef.current;
      if (!timer) return;
      const now = Date.now();
      timer.heartbeat(now);
      const snap = timer.snapshot(now);
      setActiveQuizElapsedSec(snap.activeTimeSeconds);
      setExcludedBackgroundSec(snap.excludedBackgroundSeconds);
    }, 1000);

    return () => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibility);
      }
      window.clearInterval(intervalId);
    };
  }, [quizStarted, showChapterQuiz, quizFinished, pendingPayload]);

  // Set to in_progress initially and hook scroll tracking
  useEffect(() => {
    if (isCurrentLessonLocked) return;
    startTimeRef.current = Date.now();
    lastSyncedProgressRef.current = 0;

    const token = localStorage.getItem('IAT_TOKEN');
    const apiBase = getApiBase();

    const userScope = getLessonUserScope();
    const pendingKey = getPendingQuizSubmitStorageKey(userScope, lesson.id);
    const activeQuizKey = getActiveQuizStorageKey(userScope, lesson.id);

    const buildScoresFromSelected = (answers: (number | null)[]) =>
      questions
        .map((q, idx) => (answers[idx] !== null && answers[idx] !== undefined ? answers[idx] === q.correctAnswerIndex : null))
        .filter((v): v is boolean => v !== null);

    // 1. Check for failed final submission payload in user+chapter-scoped storage
    const savedPending = localStorage.getItem(pendingKey);
    if (savedPending) {
      try {
        const rawParsed = JSON.parse(savedPending);
        const payload = rawParsed?.payload ? rawParsed.payload : rawParsed;
        const savedOrders = rawParsed?.ordersByQuestionId || null;
        const savedSeed = rawParsed?.attemptSeed || payload?.submission_id || `pending:${lesson.id}`;
        const restoredPlan = buildAttemptOptionPlan(questions, String(savedSeed), savedOrders);
        attemptOptionPlanRef.current = restoredPlan;
        setAttemptOptionPlan(restoredPlan);

        setPendingPayload(payload);
        setSubmissionId(payload.submission_id);

        quizStartedAtRef.current = payload.started_at;
        questionStartTimeRef.current = null; // Freeze active timing

        const parsedQuestions = payload.questions || [];
        questionTimesRef.current = parsedQuestions.map((q: any) => q.time_taken_seconds);
        selectedAnswersRef.current = parsedQuestions.map((q: any) => q.selectedOption ?? null);
        selectedDisplayAnswersRef.current = parsedQuestions.map((q: any, idx: number) =>
          typeof q.selectedDisplayOption === 'number'
            ? q.selectedDisplayOption
            : toDisplayIndex(restoredPlan.ordersByQuestionId[questions[idx]?.id], q.selectedOption, questions[idx]?.options?.length || 4)
        );

        const reconstructedScores = parsedQuestions.map(
          (q: any, idx: number) => q.selectedOption === (questions[idx]?.correctAnswerIndex ?? q.correctAnswerIndex)
        );
        setQuizScores(reconstructedScores);

        setQuizStarted(true);
        setShowChapterQuiz(true);
        setCurrentQuestionIndex(Math.max(0, questions.length - 1));
        setSelectedOption(parsedQuestions[questions.length - 1]?.selectedOption ?? null);
        setQuizFinished(false);
        setScrollProgress(100);
        return;
      } catch (err) {
        console.error("Failed to restore pending quiz payload:", err);
      }
    }

    // 2. Check for in-progress mid-quiz attempt (preserves per-question option ordering across F5)
    // Focused concept revision entries must never auto-restore an unfinished quiz or start quiz timers;
    // the saved draft stays safely untouched in storage until the user explicitly opens the quiz.
    const allowAutoRestore = shouldAutoRestoreActiveQuiz({
      startAtQuiz,
      targetTopicId,
      targetAnchorId,
      targetModule,
    });
    const savedActiveQuiz = allowAutoRestore ? localStorage.getItem(activeQuizKey) : null;
    if (savedActiveQuiz) {
      try {
        const parsedActive = JSON.parse(savedActiveQuiz);
        if (
          parsedActive &&
          parsedActive.userScope === userScope &&
          parsedActive.chapterId === lesson.id &&
          parsedActive.questionsCount === questions.length &&
          typeof parsedActive.attemptSeed === 'string' &&
          parsedActive.ordersByQuestionId
        ) {
          const restoredPlan = buildAttemptOptionPlan(
            questions,
            parsedActive.attemptSeed,
            parsedActive.ordersByQuestionId,
          );
          attemptOptionPlanRef.current = restoredPlan;
          setAttemptOptionPlan(restoredPlan);

          const restoredSelected = Array.isArray(parsedActive.selectedAnswers)
            ? questions.map((_, i) => (parsedActive.selectedAnswers[i] ?? null))
            : new Array(questions.length).fill(null);
          const restoredDisplaySelected = Array.isArray(parsedActive.selectedDisplayAnswers)
            ? questions.map((_, i) => (parsedActive.selectedDisplayAnswers[i] ?? null))
            : new Array(questions.length).fill(null);
          const restoredTimes = Array.isArray(parsedActive.questionTimes)
            ? questions.map((_, i) => Number(parsedActive.questionTimes[i]) || 0)
            : new Array(questions.length).fill(0);
          const restoredIndex = Math.max(
            0,
            Math.min(questions.length - 1, Number(parsedActive.currentQuestionIndex) || 0),
          );

          selectedAnswersRef.current = restoredSelected;
          selectedDisplayAnswersRef.current = restoredDisplaySelected;
          questionTimesRef.current = restoredTimes;
          quizStartedAtRef.current = parsedActive.startedAt || new Date().toISOString();
          setSubmissionId(parsedActive.submissionId || generateUUID());
          setPendingPayload(null);
          setSubmitError(null);
          setFrozenAttempt(null);

          const nowMs = Date.now();
          const isInitiallyHidden = typeof document !== 'undefined' ? document.hidden : false;
          const activeTimer = new ChapterQuizActiveTimer(questions.length, nowMs, isInitiallyHidden);
          activeTimer.restoreQuestionTimes(restoredTimes, restoredIndex, nowMs);
          activeTimerRef.current = activeTimer;
          timingReportRef.current = null;
          setQuizPaused(false);
          setActiveQuizElapsedSec(activeTimer.snapshot(nowMs).activeTimeSeconds);
          setExcludedBackgroundSec(0);

          setQuizScores(buildScoresFromSelected(restoredSelected));
          setCurrentQuestionIndex(restoredIndex);
          setSelectedOption(restoredSelected[restoredIndex] ?? null);
          setQuizStarted(true);
          setShowChapterQuiz(true);
          setQuizFinished(false);
          setScrollProgress(100);
          return;
        }
      } catch (err) {
        console.error("Failed to restore active quiz state:", err);
      }
    }

    rememberLesson(lesson.id);
    const saved = localStorage.getItem(`lesson_${lesson.id}`);
    if (saved !== 'completed') {
      localStorage.setItem(`lesson_${lesson.id}`, 'in_progress');
    }
    localStorage.setItem(`lesson_last_opened_${lesson.id}`, String(Date.now()));
    
    // Reset quiz when lesson changes
    setQuizStarted(false);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setQuizScores([]);
    setQuizFinished(false);
    setFrozenAttempt(null);          // clear stale results from previous chapter
    setAttemptOptionPlan(null);
    attemptOptionPlanRef.current = null;
    const savedLessonStatus = localStorage.getItem(`lesson_${lesson.id}`);
    const isAlreadyCompleted = savedLessonStatus === 'completed';
    const savedProg = parseInt(localStorage.getItem(`lesson_progress_${lesson.id}`) || '0', 10);
    const initialProg = (startAtQuiz || isAlreadyCompleted || savedProg >= 90) ? 100 : savedProg;
    setScrollProgress(initialProg);
    setSubmissionId('');
    setPendingPayload(null);
    setSubmitError(null);
    setIsSubmitting(false);
    quizStartedAtRef.current = '';
    questionStartTimeRef.current = null;
    questionTimesRef.current = [];
    selectedAnswersRef.current = [];
    selectedDisplayAnswersRef.current = [];
    activeTimerRef.current = null;
    timingReportRef.current = null;
    setQuizPaused(false);
    setActiveQuizElapsedSec(0);
    setExcludedBackgroundSec(0);

    // Check action plan to see if a revision session is currently recommended for this lesson (stateless lookup)
    if (token) {
      fetch(`${apiBase}/api/student/action-plan`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(r => r.json())
        .then(data => {
          if (data?.success) {
            const allActions = [
              data.primaryAction,
              ...(data.secondaryActions || []),
              ...(data.dailyMissions || [])
            ].filter(Boolean);

            const match = allActions.find(a => 
              a.chapterId === lesson.id && 
              a.state !== 'COMPLETED' &&
              (a.type === 'COMPLETE_DUE_REVISION' || a.type === 'REVISE_CRITICAL_CHAPTER' || a.type === 'POST_MOCK_REVISION' || a.type === 'MAINTAIN_STRONG_TOPIC')
            );

            if (match) {
              setIsRevisionActive(true);
              setRevisionCompleted(false);
              const type = match.type === 'MAINTAIN_STRONG_TOPIC' ? 'MAINTAIN_STRONG_TOPIC' : 'CHAPTER_REVIEW';
              setActiveRevisionType(type);
              
              const startTimestamp = new Date().toISOString();
              setRevisionStartedAt(startTimestamp);
              
              // Register revision started in DB (REVISION_STARTED)
              fetch(`${apiBase}/api/revision/start`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                  chapterId: lesson.id,
                  revisionType: type,
                  startedAt: startTimestamp
                })
              }).catch(err => console.error("Error starting revision session on DB:", err));
            }
          }
        })
        .catch(err => console.error("Error checking active revision plan:", err));

      // Register lesson started in DB (LESSON_STARTED) only when not already completed
      if (!isAlreadyCompleted && !manualCompleted) {
        fetch(`${apiBase}/api/lesson/session`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            chapterId: lesson.id,
            subject: lesson.subject,
            scrollProgress: startAtQuiz ? 100 : initialProg,
            status: startAtQuiz ? 'viewed_to_end' : 'started'
          })
        }).catch(err => console.error("Error registering lesson session:", err));
      }
    }

    // When entering via a Quiz-retry action, scroll directly to the quiz section
    if (startAtQuiz) {
      setTimeout(() => {
        const quizSection = document.getElementById('sls-quiz-section');
        if (quizSection) {
          quizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    }

    const syncProgressToServer = (prog: number) => {
      if (!token) return;
      fetch(`${apiBase}/api/lesson/session/progress`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          chapterId: lesson.id,
          scrollProgress: prog
        })
      }).catch(err => console.error("Error syncing scroll progress:", err));
    };

    const handleScroll = () => {
      // 1. If quiz section entered viewport, the student reached the end of the lesson
      const quizSection = document.getElementById('sls-quiz-section');
      if (quizSection) {
        const rect = quizSection.getBoundingClientRect();
        const winH = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top <= winH + 150) {
          setScrollProgress(100);
          localStorage.setItem(`lesson_progress_${lesson.id}`, '100');
          if (lastSyncedProgressRef.current < 100) {
            lastSyncedProgressRef.current = 100;
            syncProgressToServer(100);
          }
          return;
        }
      }

      // 2. Measure actual scroll progress from the lesson container or window
      const container = document.getElementById('lesson-reader-scroll-container')
        || (containerRef.current?.closest('.overflow-y-auto') as HTMLElement | null);

      let pct = 0;
      if (container && container.scrollHeight > container.clientHeight) {
        const scrollTop = container.scrollTop;
        const totalScroll = container.scrollHeight - container.clientHeight;
        pct = totalScroll > 0 ? Math.round((scrollTop / totalScroll) * 100) : 100;
      } else {
        const winScrollTop = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
        const winScrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight || 0;
        const winClientHeight = window.innerHeight || document.documentElement.clientHeight || 0;
        const totalScroll = winScrollHeight - winClientHeight;
        pct = totalScroll > 0 ? Math.round((winScrollTop / totalScroll) * 100) : 100;
      }

      const clamped = Math.min(100, Math.max(0, pct));
      setScrollProgress(prev => Math.max(prev, clamped));

      if (clamped > 0) {
        localStorage.setItem(`lesson_progress_${lesson.id}`, String(clamped));

        let targetMilestone = 0;
        if (clamped === 100) targetMilestone = 100;
        else if (clamped >= 75) targetMilestone = 75;
        else if (clamped >= 50) targetMilestone = 50;
        else if (clamped >= 25) targetMilestone = 25;

        if (targetMilestone > lastSyncedProgressRef.current) {
          lastSyncedProgressRef.current = targetMilestone;
          syncProgressToServer(targetMilestone);
        }
      }
    };

    // Attach to window and the lesson scroll container
    const scrollContainer = document.getElementById('lesson-reader-scroll-container')
      || (containerRef.current?.closest('.overflow-y-auto') as HTMLElement | null);

    window.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    }

    // IntersectionObserver for fail-safe unlock when quiz section is in view
    let observer: IntersectionObserver | null = null;
    const quizSection = document.getElementById('sls-quiz-section');
    if (quizSection && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < (window.innerHeight || 800) + 100) {
            setScrollProgress(100);
            localStorage.setItem(`lesson_progress_${lesson.id}`, '100');
            if (lastSyncedProgressRef.current < 100) {
              lastSyncedProgressRef.current = 100;
              syncProgressToServer(100);
            }
          }
        }
      }, { threshold: 0.05, rootMargin: '120px' });
      observer.observe(quizSection);
    }

    // Initial check after render
    setTimeout(handleScroll, 100);
    setTimeout(handleScroll, 500);

    return () => {
      window.removeEventListener('scroll', handleScroll, { capture: true });
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleScroll);
      }
      if (observer && quizSection) {
        observer.unobserve(quizSection);
        observer.disconnect();
      }

      // Sync final progress
      const finalProg = parseInt(localStorage.getItem(`lesson_progress_${lesson.id}`) || '0', 10);
      if (finalProg > lastSyncedProgressRef.current) {
        syncProgressToServer(finalProg);
      }
    };
  }, [lesson.id, isCurrentLessonLocked, startAtQuiz, targetTopicId, targetAnchorId, targetModule]);

  // Quiz calculations
  const currentQuestion: QuizQuestion = questions[currentQuestionIndex] || {
    id: 'fallback-q1',
    topicId: 'general',
    difficulty: 'easy' as const,
    estimatedTimeSeconds: 45,
    question: 'Default question?',
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctAnswerIndex: 0,
    explanation: 'Basic explanation.'
  };

  // Generate random UUID
  const generateUUID = () => {
    if (typeof window !== 'undefined' && window.crypto?.randomUUID) {
      return window.crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  };

  const persistActiveQuizState = useCallback((overrides?: {
    currentIndex?: number;
    submissionId?: string;
    plan?: AttemptOptionPlan | null;
  }) => {
    try {
      const userScope = getLessonUserScope();
      const plan = overrides?.plan ?? attemptOptionPlanRef.current;
      if (!plan) return;
      const timesSnapshot = activeTimerRef.current
        ? activeTimerRef.current.snapshot(Date.now()).questionTimesSeconds
        : questionTimesRef.current;
      const record = {
        userScope,
        chapterId: lesson.id,
        submissionId: overrides?.submissionId ?? submissionId,
        startedAt: quizStartedAtRef.current,
        attemptSeed: plan.attemptSeed,
        ordersByQuestionId: plan.ordersByQuestionId,
        currentQuestionIndex: overrides?.currentIndex ?? currentQuestionIndex,
        selectedAnswers: selectedAnswersRef.current,
        selectedDisplayAnswers: selectedDisplayAnswersRef.current,
        questionTimes: timesSnapshot,
        questionsCount: questions.length,
        updatedAt: Date.now(),
      };
      localStorage.setItem(getActiveQuizStorageKey(userScope, lesson.id), JSON.stringify(record));
    } catch {
      // Ignore storage quota / private browsing errors
    }
  }, [lesson.id, submissionId, currentQuestionIndex, questions.length]);

  const handleStartQuiz = () => {
    const userScope = getLessonUserScope();
    const newSubId = generateUUID();
    const newSeed = createAttemptSeed(userScope, lesson.id, newSubId);
    const freshPlan = buildAttemptOptionPlan(questions, newSeed);

    attemptOptionPlanRef.current = freshPlan;
    setAttemptOptionPlan(freshPlan);
    setSubmissionId(newSubId);
    setPendingPayload(null);
    localStorage.removeItem(getPendingQuizSubmitStorageKey(userScope, lesson.id));
    localStorage.removeItem(getActiveQuizStorageKey(userScope, lesson.id));
    
    setSubmitError(null);
    setIsSubmitting(false);
    setFrozenAttempt(null);
    
    const nowMs = Date.now();
    quizStartedAtRef.current = new Date(nowMs).toISOString();
    questionStartTimeRef.current = nowMs;
    questionTimesRef.current = new Array(questions.length).fill(0);
    selectedAnswersRef.current = new Array(questions.length).fill(null);
    selectedDisplayAnswersRef.current = new Array(questions.length).fill(null);

    const isInitiallyHidden = typeof document !== 'undefined' ? document.hidden : false;
    const activeTimer = new ChapterQuizActiveTimer(questions.length, nowMs, isInitiallyHidden);
    activeTimer.startQuestion(0, nowMs);
    activeTimerRef.current = activeTimer;
    timingReportRef.current = null;
    setQuizPaused(false);
    setActiveQuizElapsedSec(0);
    setExcludedBackgroundSec(0);
    
    setQuizStarted(true);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setQuizScores([]);
    setQuizFinished(false);

    persistActiveQuizState({ currentIndex: 0, submissionId: newSubId, plan: freshPlan });
  };

  const handleToggleQuizPause = () => {
    const nextPaused = !quizPaused;
    setQuizPaused(nextPaused);
    const nowMs = Date.now();
    if (activeTimerRef.current) {
      activeTimerRef.current.setManualPause(nextPaused, nowMs);
      const snap = activeTimerRef.current.snapshot(nowMs);
      setActiveQuizElapsedSec(snap.activeTimeSeconds);
      setExcludedBackgroundSec(snap.excludedBackgroundSeconds);
    } else if (nextPaused && questionStartTimeRef.current !== null) {
      recordQuestionTime(currentQuestionIndex);
      questionStartTimeRef.current = null;
    } else if (!nextPaused) {
      questionStartTimeRef.current = nowMs;
    }
  };

  const handleSubmitRevision = async () => {
    const token = localStorage.getItem('IAT_TOKEN');
    if (!token) return;
    const apiBase = getApiBase();

    try {
      const timeSpentSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
      const res = await fetch(`${apiBase}/api/revision/complete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          chapterId: lesson.id,
          revisionType: activeRevisionType,
          startedAt: revisionStartedAt,
          timeSpentSeconds,
          confidenceRating: revisionConfidence
        })
      });

      if (res.ok) {
        setRevisionCompleted(true);
        // Refresh mastery
        setRefreshTrigger(prev => prev + 1);
      }
    } catch (err) {
      console.error("Error completing revision session:", err);
    }
  };

  const handleSelectOption = (displayIdx: number) => {
    if (selectedOption !== null) return; // Answer locked
    const activeOrder = attemptOptionPlanRef.current?.ordersByQuestionId[currentQuestion.id];
    const canonicalIdx = toCanonicalIndex(activeOrder, displayIdx, currentQuestion.options.length);
    if (canonicalIdx === null) return;

    setSelectedOption(canonicalIdx);

    // Save canonical + display indices in Refs to avoid duplicates across reloads
    selectedAnswersRef.current[currentQuestionIndex] = canonicalIdx;
    selectedDisplayAnswersRef.current[currentQuestionIndex] = displayIdx;

    const updatedScores = questions
      .slice(0, currentQuestionIndex + 1)
      .map((q, idx) => selectedAnswersRef.current[idx] === q.correctAnswerIndex);
    setQuizScores(updatedScores);

    persistActiveQuizState({ currentIndex: currentQuestionIndex });
  };

  const recordQuestionTime = (index: number) => {
    const nowMs = Date.now();
    if (activeTimerRef.current) {
      activeTimerRef.current.startQuestion(index, nowMs);
      const snap = activeTimerRef.current.snapshot(nowMs);
      questionTimesRef.current = snap.questionTimesSeconds;
      setActiveQuizElapsedSec(snap.activeTimeSeconds);
      setExcludedBackgroundSec(snap.excludedBackgroundSeconds);
      return;
    }
    if (questionStartTimeRef.current !== null) {
      const elapsed = Math.max(0, Math.round((nowMs - questionStartTimeRef.current) / 1000));
      questionTimesRef.current[index] = (questionTimesRef.current[index] || 0) + elapsed;
      questionStartTimeRef.current = nowMs;
    }
  };

  const submitPayload = async (payload: any) => {
    if (isSubmitting || submitLockRef.current) return;
    submitLockRef.current = true;
    setIsSubmitting(true);
    setSubmitError(null);

    const token = localStorage.getItem('IAT_TOKEN');
    const apiBase = getApiBase();

    try {
      const res = await fetch(`${apiBase}/api/chapter-quiz/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token || ''}`
        },
        body: JSON.stringify(payload)
      });

      if (res.status === 200) {
        const data = await res.json();
        console.log('Saved lesson completion to Supabase:', data);
        
        // Remove pending & in-progress quiz state from user+chapter storage after success
        const userScope = getLessonUserScope();
        localStorage.removeItem(getPendingQuizSubmitStorageKey(userScope, lesson.id));
        localStorage.removeItem(getActiveQuizStorageKey(userScope, lesson.id));
        setPendingPayload(null);

        // Freeze a deep copy of the mutable refs into React state BEFORE
        // setting quizFinished. This guarantees QuizResultsScreen always
        // reads the exact answers, display orders, and times from this submission.
        setFrozenAttempt({
          selectedAnswers: [...selectedAnswersRef.current],
          questionTimes:   [...questionTimesRef.current],
          timingReport:    timingReportRef.current ?? (pendingPayload?.timingReport || null),
          attemptId:       data?.attempt_id ? String(data.attempt_id) : null,
          optionOrders:    attemptOptionPlanRef.current
            ? { ...attemptOptionPlanRef.current.ordersByQuestionId }
            : undefined,
        });

        // Ensure chapter lesson completion also persists cleanly before triggering dashboard refresh,
        // while keeping the already-saved quiz submission safe even if the lesson-marker call fails.
        localStorage.setItem(`lesson_${lesson.id}`, 'completed');
        setManualCompleted(true);
        await fetch(`${apiBase}/api/lesson/session/complete`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token || ''}`
          },
          body: JSON.stringify({
            chapterId: lesson.id,
            subject: lesson.subject,
            completed: true,
            scrollProgress: 100
          })
        }).catch(() => {});

        invalidateStudentResources(undefined, { markPendingSync: true });
        setQuizFinished(true);
        setRefreshTrigger(prev => prev + 1);
        onLessonCompleted?.(lesson.id, true);
      } else {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server returned status ${res.status}`);
      }
    } catch (err: any) {
      console.error('Error saving completion to Supabase:', err);
      setSubmitError(err.message || 'Network error occurred. Please try again.');
    } finally {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleNextQuestion = async () => {
    if (currentQuestionIndex === questions.length - 1) {
      if (isSubmitting || submitLockRef.current) return;

      let payload = pendingPayload;
      if (!payload) {
        const completedMs = Date.now();
        let frozenReport: TimingReliabilityReport | null = null;
        if (activeTimerRef.current) {
          const finalized = activeTimerRef.current.finalize(completedMs, totalEstimatedSeconds);
          questionTimesRef.current = finalized.snapshot.questionTimesSeconds;
          frozenReport = finalized.reliabilityReport;
          setActiveQuizElapsedSec(finalized.snapshot.activeTimeSeconds);
          setExcludedBackgroundSec(finalized.snapshot.excludedBackgroundSeconds);
        } else {
          recordQuestionTime(currentQuestionIndex);
        }
        timingReportRef.current = frozenReport;
        questionStartTimeRef.current = null; // Freeze active timing

        const completedAt = new Date(completedMs).toISOString();
        const questionAttempts = questions.map((q, idx) => {
          const selected = selectedAnswersRef.current[idx];
          const selectedOptionCanonical = selected !== undefined ? selected : null;
          const displaySelected = selectedDisplayAnswersRef.current[idx] ?? null;
          return {
            question_id: q.id,
            topic_id: q.topicId,
            difficulty: q.difficulty,
            estimated_time_seconds: q.estimatedTimeSeconds,
            selectedOption: selectedOptionCanonical,
            selectedOptionId:
              selectedOptionCanonical !== null ? getOptionId(q.id, selectedOptionCanonical) : null,
            selectedOptionText:
              selectedOptionCanonical !== null && Array.isArray(q.options)
                ? q.options[selectedOptionCanonical] ?? null
                : null,
            selectedDisplayOption: displaySelected,
            correctAnswerIndex: q.correctAnswerIndex,
            time_taken_seconds: questionTimesRef.current[idx] || 0,
            question_order: idx
          };
        });

        payload = {
          submission_id: submissionId,
          chapter_id: lesson.id,
          subject: lesson.subject,
          started_at: quizStartedAtRef.current,
          completed_at: completedAt,
          ...(frozenReport ? {
            timing_mode: 'active_focus',
            active_time_seconds: frozenReport.activeTimeSeconds,
            elapsed_wall_clock_seconds: frozenReport.elapsedWallClockSeconds,
            excluded_background_seconds: frozenReport.excludedBackgroundSeconds,
            timing_reliability: frozenReport.reliability,
            timingReport: frozenReport,
          } : {}),
          questions: questionAttempts
        };

        // Freeze in state
        setPendingPayload(payload);
        
        // Persist to user+chapter-scoped localStorage before fetching
        const userScope = getLessonUserScope();
        const pendingKey = getPendingQuizSubmitStorageKey(userScope, lesson.id);
        localStorage.setItem(
          pendingKey,
          JSON.stringify({
            payload,
            attemptSeed: attemptOptionPlanRef.current?.attemptSeed ?? submissionId,
            ordersByQuestionId: attemptOptionPlanRef.current?.ordersByQuestionId ?? null,
          }),
        );
      }

      await submitPayload(payload);
    } else {
      const nextIdx = currentQuestionIndex + 1;
      if (activeTimerRef.current) {
        activeTimerRef.current.startQuestion(nextIdx, Date.now());
        const snap = activeTimerRef.current.snapshot(Date.now());
        questionTimesRef.current = snap.questionTimesSeconds;
        setActiveQuizElapsedSec(snap.activeTimeSeconds);
      } else {
        recordQuestionTime(currentQuestionIndex);
        questionStartTimeRef.current = Date.now();
      }
      setSelectedOption(null);
      setCurrentQuestionIndex(nextIdx);
      persistActiveQuizState({ currentIndex: nextIdx });
      requestAnimationFrame(() => {
        questionHeadingRef.current?.focus({ preventScroll: true });
      });
    }
  };

  const scoreCount = quizScores.filter(s => s).length;
  const isCompleted = manualCompleted || quizFinished;
  // startAtQuiz bypasses the 90% scroll gate so the quiz section is immediately accessible
  const isQuizUnlocked = isCompleted || scrollProgress >= 90 || startAtQuiz;

  const isUnitsLesson = lesson.id === 'phy_units';
  const isMotionStraightLesson = lesson.id === 'phy_motion_straight';
  const isMotionPlaneLesson = lesson.id === 'phy_motion_plane';
  const isMechanicsLesson = lesson.id === 'phy_mechanics';
  const isWorkEnergyLesson = lesson.id === 'phy_work_energy';
  const isRotationLesson = lesson.id === 'phy_rotation';
  const isGravitationLesson = lesson.id === 'phy_gravitation';
  const isSolidsLesson = lesson.id === 'phy_mech_solid' || lesson.id === 'phy_solids';
  const isFluidsLesson = lesson.id === 'phy_mech_fluid';
  const isThermalLesson = lesson.id === 'phy_thermal';
  const isThermoLesson = lesson.id === 'phy_thermo';
  const isKineticLesson = lesson.id === 'phy_kinetic_theory';
  const isOscillationsLesson = lesson.id === 'phy_oscillations';
  const isWavesLesson = lesson.id === 'phy_waves';
  const isElectrostaticsLesson = lesson.id === 'phy_electrostatics';
  const isPotentialCapacitanceLesson = lesson.id === 'phy_potential_cap';
  const isCurrentElectricityLesson = lesson.id === 'phy_current_elec';
  const isMovingChargesLesson = lesson.id === 'phy_moving_charges';
  const isMagnetismMatterLesson = lesson.id === 'phy_mag_matter';
  const isEmInductionLesson = lesson.id === 'phy_em_induction';
  const isAcLesson = lesson.id === 'phy_ac';
  const isRayOpticsLesson = lesson.id === 'phy_ray_optics';
  const isEmWavesLesson = lesson.id === 'phy_em_waves';
  const isWaveOpticsLesson = lesson.id === 'phy_wave_optics';
  const isDualNatureLesson = lesson.id === 'phy_dual_nature';
  const isAtomsLesson = lesson.id === 'phy_atoms';
  const isNucleiLesson = lesson.id === 'phy_nuclei';
  const isSemiconductorLesson = lesson.id === 'phy_semiconductor';
  const isSetsLesson = lesson.id === 'math_sets';
  const isPermCombLesson = lesson.id === 'math_perm_comb';
  const isComplexLesson = lesson.id === 'math_complex';
  const isTrigLesson = lesson.id === 'math_trig';
  const isVectorsLesson = lesson.id === 'math_vec';
  const isMatricesLesson = lesson.id === 'math_matrices';
  const isCoordGeomLesson = lesson.id === 'math_straight_lines';
  const is3DGeoLesson = lesson.id === 'math_3d_geo';
  const isSeqSeriesLesson = lesson.id === 'math_seq_series';
  const isLimitsLesson = lesson.id === 'math_limits_deriv';
  const isDiffAoDLesson = lesson.id === 'math_diff';
  const isIntegLesson = lesson.id === 'math_integ_basics' || lesson.id === 'math_integ';
  const isDiffEqLesson = lesson.id === 'math_diff_eq';
  const isStatsProbLesson = lesson.id === 'math_prob' || lesson.id === 'math_stats';
  const isBasicConceptsLesson = lesson.id === 'chem_basic_concepts';
  const isAtomStructureLesson = lesson.id === 'chem_atom_struct';
  const isPeriodicLesson = lesson.id === 'chem_periodic';
  const isChemicalBondingLesson = lesson.id === 'chem_bonding';
  const isDfBlockLesson          = lesson.id === 'chem_df_block';
  const isCoordLesson            = lesson.id === 'chem_coord';
  const isThermoChemistryLesson  = lesson.id === 'chem_thermo';
  const isEquilibriumLesson      = lesson.id === 'chem_eq';
  const isRedoxLesson            = lesson.id === 'chem_redox';
  const isSolutionsLesson        = lesson.id === 'chem_solutions';
  const isElectrochemistryLesson = lesson.id === 'chem_electrochemistry';
  const isKineticsLesson         = lesson.id === 'chem_kinetics';
  const isOrgBasicsLesson        = lesson.id === 'chem_org_basics';
  const isHydrocarbonsLesson     = lesson.id === 'chem_hydrocarbons';
  const isHaloalkanesLesson      = lesson.id === 'chem_haloalkanes';
  const isAlcoholsPhenolsLesson  = lesson.id === 'chem_alcohol';
  const isAldehydesKetonesLesson = lesson.id === 'chem_aldehyde';
  const isAminesLesson           = lesson.id === 'chem_amines';
  const isBiomoleculesLesson     = lesson.id === 'chem_biomolecules';
  const isDiversityLesson        = lesson.id === 'bio_diversity';
  const isStructuralLesson      = lesson.id === 'bio_struct_org';
  const isCellLesson            = lesson.id === 'bio_cell';
  const isPlantPhysioLesson     = lesson.id === 'bio_plant_physio';
  const isHumanPhysioLesson     = lesson.id === 'bio_human_physio';
  const isReproductionLesson    = lesson.id === 'bio_reproduction';
  const isGeneticsLesson        = lesson.id === 'bio_genetics';
  const isHumanWelfareLesson    = lesson.id === 'bio_human_welfare';
  const isBiotechLesson         = lesson.id === 'bio_biotech';
  const isEcologyLesson         = lesson.id === 'bio_ecology';

  const hasDetailComponent = isUnitsLesson || isMotionStraightLesson || isMotionPlaneLesson ||
    isMechanicsLesson || isWorkEnergyLesson || isRotationLesson || isGravitationLesson ||
    isSolidsLesson || isFluidsLesson || isThermalLesson || isThermoLesson || isKineticLesson ||
    isOscillationsLesson || isWavesLesson || isElectrostaticsLesson || isPotentialCapacitanceLesson ||
    isCurrentElectricityLesson || isMovingChargesLesson || isMagnetismMatterLesson ||
    isEmInductionLesson || isAcLesson || isRayOpticsLesson || isEmWavesLesson ||
    isWaveOpticsLesson || isDualNatureLesson || isAtomsLesson || isNucleiLesson ||
    isSemiconductorLesson || isSetsLesson || isPermCombLesson || isComplexLesson ||
    isTrigLesson || isVectorsLesson || isMatricesLesson || isCoordGeomLesson ||
    is3DGeoLesson || isSeqSeriesLesson || isLimitsLesson || isDiffAoDLesson ||
    isIntegLesson || isDiffEqLesson || isStatsProbLesson || isBasicConceptsLesson ||
    isAtomStructureLesson || isPeriodicLesson || isChemicalBondingLesson || isDfBlockLesson || isCoordLesson || isThermoChemistryLesson || isEquilibriumLesson || isRedoxLesson || isSolutionsLesson || isElectrochemistryLesson || isKineticsLesson || isOrgBasicsLesson || isHydrocarbonsLesson || isHaloalkanesLesson || isAlcoholsPhenolsLesson || isAldehydesKetonesLesson || isAminesLesson || isBiomoleculesLesson || isDiversityLesson || isStructuralLesson || isCellLesson || isPlantPhysioLesson || isHumanPhysioLesson || isReproductionLesson || isGeneticsLesson || isHumanWelfareLesson || isBiotechLesson || isEcologyLesson;


  /** Renders the lazy chapter detail component, or null if none matched. */
  function renderChapter() {
    if (isUnitsLesson)              return <UnitsLessonDetail isCompleted={isCompleted} onNavigate={onNavigate} onCompletionChange={(done) => { if (done && !manualCompleted) void handleToggleChapterCompletion(true); }} onModuleProgressChange={handleModuleProgressChange} conceptTarget={conceptTarget} onOpenQuizExplanation={handleOpenQuizExplanation} onDismissConceptTarget={handleDismissConceptTarget} />;
    if (isMotionStraightLesson)     return <MotionStraightLessonDetail isCompleted={isCompleted} onNavigate={onNavigate} conceptTarget={conceptTarget} onOpenQuizExplanation={handleOpenQuizExplanation} onDismissConceptTarget={handleDismissConceptTarget} />;
    if (isMotionPlaneLesson)        return <MotionPlaneLessonDetail isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isMechanicsLesson)          return <MechanicsLessonDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isWorkEnergyLesson)         return <WorkEnergyLessonDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isRotationLesson)           return <RotationLessonDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isGravitationLesson)        return <GravitationLessonDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isSolidsLesson)             return <SolidsLessonDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isFluidsLesson)             return <FluidsLessonDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isThermalLesson)            return <ThermalPropertiesLessonDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isThermoLesson)             return <ThermodynamicsLessonDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isKineticLesson)            return <KineticTheoryLessonDetail progress={progress} isCompleted={isCompleted ?? false} onNavigate={onNavigate} />;
    if (isOscillationsLesson)       return <OscillationsLessonDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isWavesLesson)              return <WavesLessonDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isElectrostaticsLesson)     return <ElectrostaticsLessonDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isPotentialCapacitanceLesson) return <PotentialCapacitanceDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isCurrentElectricityLesson) return <CurrentElectricityDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isMovingChargesLesson)      return <MovingChargesDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isMagnetismMatterLesson)    return <MagnetismMatterDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isEmInductionLesson)        return <ElectromagneticInductionDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isAcLesson)                 return <AlternatingCurrentDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isRayOpticsLesson)          return <RayOpticsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isEmWavesLesson)            return <ElectromagneticWavesDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isWaveOpticsLesson)         return <WaveOpticsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isDualNatureLesson)         return <DualNatureDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isAtomsLesson)              return <AtomsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isNucleiLesson)             return <NucleiDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isSemiconductorLesson)      return <SemiconductorDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isSetsLesson)               return <SetsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} onCompletionChange={(done) => { if (done && !manualCompleted) void handleToggleChapterCompletion(true); }} onModuleProgressChange={handleModuleProgressChange} conceptTarget={conceptTarget} onOpenQuizExplanation={handleOpenQuizExplanation} onDismissConceptTarget={handleDismissConceptTarget} />;
    if (isPermCombLesson)           return <PermCombBinomialDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isComplexLesson)            return <ComplexQuadraticsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isTrigLesson)               return <TrigInverseDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isVectorsLesson)            return <VectorsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isMatricesLesson)           return <MatricesDeterminantsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isCoordGeomLesson)          return <CoordinateGeometryDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (is3DGeoLesson)              return <ThreeDimensionalGeometryDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isSeqSeriesLesson)          return <SequencesSeriesDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isLimitsLesson)             return <LimitsContinuityDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isDiffAoDLesson)            return <DifferentiationAoDDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isIntegLesson)              return <IntegrationApplicationsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isDiffEqLesson)             return <DifferentialEquationsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isStatsProbLesson)          return <StatsProbLPDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isBasicConceptsLesson)      return <BasicConceptsChemistryDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} onCompletionChange={(done) => { if (done && !manualCompleted) void handleToggleChapterCompletion(true); }} onModuleProgressChange={handleModuleProgressChange} conceptTarget={conceptTarget} onOpenQuizExplanation={handleOpenQuizExplanation} onDismissConceptTarget={handleDismissConceptTarget} />;
    if (isAtomStructureLesson)      return <AtomStructureDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isPeriodicLesson)           return <PeriodicityDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isChemicalBondingLesson)    return <ChemicalBondingDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isDfBlockLesson)            return <DfBlockDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isCoordLesson)              return <CoordinationCompoundsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isThermoChemistryLesson)    return <ThermodynamicsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isEquilibriumLesson)        return <EquilibriumDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isRedoxLesson)              return <RedoxDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isSolutionsLesson)          return <SolutionsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isElectrochemistryLesson)   return <ElectrochemistryDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isKineticsLesson)           return <ChemicalKineticsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isOrgBasicsLesson)          return <OrganicBasicsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isHydrocarbonsLesson)       return <HydrocarbonsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isHaloalkanesLesson)        return <HaloalkanesDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isAlcoholsPhenolsLesson)    return <AlcoholsPhenolsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isAldehydesKetonesLesson)   return <AldehydesKetonesDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isAminesLesson)             return <AminesDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isBiomoleculesLesson)       return <BiomoleculesDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isDiversityLesson)          return <DiversityDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} onCompletionChange={(done) => { if (done && !manualCompleted) void handleToggleChapterCompletion(true); }} onModuleProgressChange={handleModuleProgressChange} conceptTarget={conceptTarget} onOpenQuizExplanation={handleOpenQuizExplanation} onDismissConceptTarget={handleDismissConceptTarget} />;
    if (isStructuralLesson)         return <StructuralOrganisationDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} onCompletionChange={(done) => { if (done && !manualCompleted) void handleToggleChapterCompletion(true); }} onModuleProgressChange={handleModuleProgressChange} conceptTarget={conceptTarget} />;
    if (isCellLesson)               return <CellDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} onCompletionChange={(done) => { if (done && !manualCompleted) void handleToggleChapterCompletion(true); }} onModuleProgressChange={handleModuleProgressChange} conceptTarget={conceptTarget} />;
    if (isPlantPhysioLesson)        return <PlantPhysiologyDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} onCompletionChange={(done) => { if (done && !manualCompleted) void handleToggleChapterCompletion(true); }} onModuleProgressChange={handleModuleProgressChange} conceptTarget={conceptTarget} />;
    if (isHumanPhysioLesson)        return <HumanPhysiologyDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isReproductionLesson)       return <ReproductionDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isGeneticsLesson)           return <GeneticsDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isHumanWelfareLesson)       return <HumanWelfareDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isBiotechLesson)            return <BiotechDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    if (isEcologyLesson)            return <EcologyDetail progress={progress} isCompleted={isCompleted} onNavigate={onNavigate} />;
    return null;
  }

  const progress = isCompleted ? 100 : scrollProgress;

  // ── Quiz Results Screen (replaces entire lesson view when quiz is done) ──
  // Uses frozenAttempt (immutable React state) rather than live mutable refs
  // so the screen stays stable while the async SLS recommendation loads.
  if (quizFinished && frozenAttempt) {
    return (
      <QuizResultsScreen
        attempt={{
          questions,
          selectedAnswers: frozenAttempt.selectedAnswers,
          questionTimes:   frozenAttempt.questionTimes,
          lessonId:        lesson.id,
          lessonTitle:     lesson.title,
          subject:         lesson.subject,
          timingReport:    frozenAttempt.timingReport ?? null,
          attemptId:       frozenAttempt.attemptId ?? null,
          optionOrders:    frozenAttempt.optionOrders,
        }}
        isPro={isPro}
        studyPlanContext={studyPlanContext}
        onNavigate={onNavigate}
        onRetakeQuiz={() => {
          // Reset only quiz-attempt state. Keep scrollProgress=100 and
          // isQuizUnlocked=true so the student can start without re-reading.
          const userScope = getLessonUserScope();
          setQuizFinished(false);
          setFrozenAttempt(null);
          setAttemptOptionPlan(null);
          attemptOptionPlanRef.current = null;
          setQuizStarted(false);
          setCurrentQuestionIndex(0);
          setSelectedOption(null);
          setQuizScores([]);
          setScrollProgress(100);
          setPendingPayload(null);
          setSubmitError(null);
          setSubmissionId('');
          questionTimesRef.current = new Array(questions.length).fill(0);
          selectedAnswersRef.current = new Array(questions.length).fill(null);
          selectedDisplayAnswersRef.current = new Array(questions.length).fill(null);
          activeTimerRef.current = null;
          timingReportRef.current = null;
          setQuizPaused(false);
          setActiveQuizElapsedSec(0);
          setExcludedBackgroundSec(0);
          localStorage.removeItem(getPendingQuizSubmitStorageKey(userScope, lesson.id));
          localStorage.removeItem(getActiveQuizStorageKey(userScope, lesson.id));
          // Scroll to quiz section after state settles
          setTimeout(() => {
            const quizSection = document.getElementById('sls-quiz-section');
            if (quizSection) {
              quizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 100);
        }}
      />
    );
  }

  if (isCurrentLessonLocked && entitlementLoading) {
    return <ChapterSkeleton />;
  }

  if (isCurrentLessonLocked) {
    const freeLessonForSubject = LESSONS_DATA.find(l => l.subject === lesson.subject && freeLessonIds.has(l.id));

    return (
      <div className="lesson-reader-container max-w-2xl mx-auto w-full space-y-6 mt-4 pb-32 px-4">
        {/* Back Button */}
        <button
          onClick={() => onNavigate?.('smart_lessons')}
          className="flex items-center gap-2 text-white/50 hover:text-white text-xs font-bold transition-colors py-2 px-3 rounded-xl hover:bg-white/5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Smart Lessons</span>
        </button>

        {/* Lock Paywall Card */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#0D0F20] via-[#090B14] to-[#0D0F20] border border-amber-500/30 p-6 sm:p-8 overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.08)]">
          {/* Ambient Glow */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-80 h-80 bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center space-y-5">
            {/* Lock Icon Badge */}
            <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
              <Lock className="w-8 h-8" />
            </div>

            {/* Tags / Badges */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[11px] font-black uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Pro Chapter Locked
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-[11px] font-bold">
                {lesson.subject}
              </span>
            </div>

            {/* Title & Description */}
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-display font-black text-white">
                {lesson.title}
              </h2>
              <p className="text-white/50 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                This chapter is exclusively available to SmartPrep Pro members. Upgrade now to unlock all 60+ chapters, formula vaults, trap breakdowns, and adaptive quizzes.
              </p>
            </div>

            {/* Feature Checklist */}
            <div className="w-full max-w-md bg-white/[0.02] border border-white/5 rounded-2xl p-4 space-y-2.5 text-left text-xs">
              <div className="flex items-center gap-2.5 text-white/80">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Complete 10-15 Min Concept & NCERT Bridge breakdown</span>
              </div>
              <div className="flex items-center gap-2.5 text-white/80">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Frequently asked formulas & PYQ frequency patterns</span>
              </div>
              <div className="flex items-center gap-2.5 text-white/80">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>High-yield exam traps & negative marking warnings</span>
              </div>
              <div className="flex items-center gap-2.5 text-white/80">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>5-Question SLS adaptive mastery quiz & instant score analytics</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md pt-2">
              <button
                onClick={() => onNavigate?.('subscription:smart_lessons')}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-black font-black text-sm shadow-[0_0_25px_rgba(245,158,11,0.35)] hover:shadow-[0_0_35px_rgba(245,158,11,0.5)] transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Unlock with SmartPrep Pro</span>
              </button>

              {freeLessonForSubject && (
                <button
                  onClick={() => onNavigate?.(`/smart-lessons/${freeLessonForSubject.id}`)}
                  className="w-full py-3.5 px-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white font-bold text-xs transition-all active:scale-95"
                >
                  Read Free Chapter ({freeLessonForSubject.title.split(' ')[0]}...)
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Nav to go to previous lesson if available */}
        <div className="flex items-center justify-between gap-4 pt-2">
          {prevLesson && (
            <button
              onClick={() => {
                if (isPrevLocked) {
                  onNavigate?.('subscription:smart_lessons');
                } else {
                  onNavigate?.(`/smart-lessons/${prevLesson.id}`);
                }
              }}
              className="flex items-center gap-2 text-white/40 hover:text-white text-xs font-bold transition-colors py-2 px-3 rounded-xl hover:bg-white/5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous: {prevLesson.title}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const hasSelfBannerComponent =
    isUnitsLesson || isMotionStraightLesson || isSetsLesson || isBasicConceptsLesson || isDiversityLesson;

  return (
    <div ref={containerRef} className={cn("lesson-reader-container mx-auto w-full", hasDetailComponent ? "max-w-none px-0 mt-0 space-y-0 pb-0" : "max-w-4xl px-2 sm:px-4 lg:px-0 mt-2 space-y-6 pb-32 lg:pb-8")}>
      {!hasSelfBannerComponent && conceptTarget && (
        <div className={hasDetailComponent ? "w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3" : ""}>
          <ConceptTargetBanner
            target={conceptTarget}
            onOpenQuizExplanation={handleOpenQuizExplanation}
            onDismiss={handleDismissConceptTarget}
          />
        </div>
      )}
      
      {/* ── Lazy chapter detail (Suspense shows skeleton while chunk downloads) ── */}
      <Suspense fallback={<ChapterSkeleton />}>
        {renderChapter()}
      </Suspense>

      {/* ── Fallback generic reader for lessons without a dedicated detail component ── */}
      {!hasDetailComponent && (
        <>
          {/* ── Section 1: Lesson Snapshot (Header) ───────────────────────────── */}
          <LessonHeader
            title={lesson.title}
            subject={lesson.subject}
            duration={lesson.revision}
            weightage={lesson.weightage}
            averageQuestions={content.averageQuestions}
            onBack={() => onNavigate?.('smart_lessons')}
          />

          {/* ── Section 2: What You'll Learn ───────────────────────────────────── */}
          <SummaryCard goals={content.whatYoullLearn} />

          {/* ── Section 3: Concept Breakdown Cards ─────────────────────────────── */}
          <div className="space-y-4">
            <div className="lesson-section-header px-1">
              <div className="lesson-section-icon bg-cyan-500/10 border border-cyan-500/20">
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </div>
              <h3 className="lesson-section-title">Concept Breakdown</h3>
            </div>

            <div className="space-y-3">
              {content.concepts.map((c, index) => (
                <div
                  key={index}
                  className="concept-card lesson-section-animate"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  {/* Concept Title */}
                  <h4 className="text-white font-bold text-sm sm:text-base flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 shrink-0">
                      Concept {index + 1}
                    </span>
                    {c.title}
                  </h4>

                  {/* Description */}
                  <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                    {c.explanation}
                  </p>

                  {/* Example & Trap blocks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {/* Example */}
                    <div className="p-3.5 rounded-xl bg-cyan-500/5 border border-cyan-500/10 space-y-1">
                      <span className="text-[10px] font-black text-cyan-400 tracking-wider uppercase block">💡 Example / Application</span>
                      <p className="text-white/60 text-xs leading-relaxed">{c.example}</p>
                    </div>

                    {/* Concept Trap */}
                    <div className="p-3.5 rounded-xl bg-rose-500/5 border border-rose-500/10 space-y-1">
                      <span className="text-[10px] font-black text-rose-400 tracking-wider uppercase block">⚠️ Concept Trap</span>
                      <p className="text-white/60 text-xs leading-relaxed">{c.trap}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Section 4: Formula Box ────────────────────────────────────────── */}
          <FormulaBox formulas={content.formulas} />

          {/* ── Section 5: Exam Traps ⚠️ ───────────────────────────────────────── */}
          <CommonMistakes traps={content.examTraps} />

          {/* ── Section 6: IAT Question Pattern ────────────────────────────────── */}
          <div className="bg-[#0A0C18] border border-white/5 rounded-3xl p-5 sm:p-6 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 blur-[60px] rounded-full pointer-events-none" />

            <div className="relative z-10 space-y-4">
              <div className="lesson-section-header border-b border-white/5 pb-3">
                <div className="lesson-section-icon bg-indigo-500/10 border border-indigo-500/20">
                  <Lightbulb className="w-4 h-4 text-indigo-400" />
                </div>
                <h3 className="lesson-section-title">IAT Question Pattern</h3>
              </div>

              <p className="text-xs sm:text-sm text-white/50 leading-relaxed">
                Based on official PYQ trends (2017–2024), exam problems frequently test:
              </p>
              <div className="flex flex-col gap-2.5">
                {content.questionPattern.map((pat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80 bg-white/[0.02] rounded-xl px-3.5 py-3 border border-white/5">
                    <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{pat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── Section 7: Interactive Chapter Quiz (shown for legacy lessons or when opened via ::quiz / CTA) ── */}
      {(!hasDetailComponent || showChapterQuiz) && (
          <div id="sls-quiz-section" className={cn("border border-white/10 rounded-3xl bg-[#070810] p-5 sm:p-7 relative overflow-hidden shadow-2xl", hasDetailComponent && "max-w-4xl mx-auto mt-6")}>
            {hasDetailComponent && (
              <div className="flex items-center justify-between gap-2 pb-4 mb-2 border-b border-white/5 relative z-10">
                <span className="text-xs font-semibold text-white/60">{lesson.title} · Chapter Quiz</span>
                <button
                  type="button"
                  onClick={() => {
                    setShowChapterQuiz(false);
                    document.getElementById('lesson-reader-scroll-container')?.scrollTo({ top: 0, behavior: 'smooth' });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to modules
                </button>
              </div>
            )}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-violet-500/10 blur-[100px] rounded-full pointer-events-none" />

        {/* Start Quiz Card */}
        {!quizStarted && !quizFinished && (
          <div className="text-center space-y-6 py-4 relative z-10">
            {/* Lock Icon */}
            <div className={cn(
              'w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-lg transition-all duration-500',
              isQuizUnlocked
                ? 'bg-gradient-to-tr from-violet-500/20 to-cyan-500/20 border border-violet-500/30 shadow-[0_0_30px_rgba(139,92,246,0.25)]'
                : 'bg-white/5 border border-white/10'
            )}>
              {isQuizUnlocked ? (
                <Unlock className="w-7 h-7 text-cyan-400" />
              ) : (
                <Lock className="w-7 h-7 text-white/30" />
              )}
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-display font-bold text-white">Quick Quiz</h3>
              <p className="text-white/40 text-sm max-w-xs mx-auto leading-relaxed">
                {isQuizUnlocked
                  ? 'Ready to test your comprehension? Start the review quiz below.'
                  : 'Complete reading the lesson above to unlock this quiz.'}
              </p>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap justify-center gap-6 text-xs text-white/50">
              <div className="text-center">
                <span className="text-white font-bold block text-base">{questions.length}</span>
                <span>Questions</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="text-center">
                <span className="text-white font-bold block text-base">{quizEstimatedMinutes} Min</span>
                <span>Est. Time</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="text-center">
                <span className="text-white font-bold block text-base">80%+</span>
                <span>Recommended Target</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="text-center">
                <span className="text-white font-bold block text-base">90%+</span>
                <span>Mastered Threshold</span>
              </div>
            </div>
            <p className="text-[11px] text-white/45 max-w-md mx-auto leading-relaxed">
              Aim for <strong className="text-white/75">80%+</strong> for a solid chapter pass. Unlocking <strong className="text-white/75">Mastered</strong> status requires <strong className="text-white/75">90%+</strong> accuracy in 3 qualifying attempts across 2+ study days (at least 24h apart).
            </p>

            {/* Previous Attempts Info */}
            {loadingMastery ? (
              <div className="max-w-xs mx-auto p-4 rounded-2xl bg-white/[0.02] border border-white/5 animate-pulse flex flex-col items-center space-y-2">
                <div className="h-2 w-24 bg-white/10 rounded" />
                <div className="h-6 w-48 bg-white/10 rounded" />
              </div>
            ) : masteryInfo && masteryInfo.attemptCount > 0 ? (
              <div className="max-w-md mx-auto p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2.5 text-xs">
                <p className="font-semibold text-white/70 uppercase tracking-wider text-[10px]">Previous Performance</p>
                <div className="grid grid-cols-3 gap-2 text-center pt-1">
                  <div>
                    <span className="text-white font-bold block text-base">{masteryInfo.attemptCount}</span>
                    <span className="text-white/40 text-[10px]">Attempts</span>
                  </div>
                  <div>
                    <span className="text-cyan-400 font-bold block text-base">{Math.round(masteryInfo.latestAttemptAccuracy)}%</span>
                    <span className="text-white/40 text-[10px]">Latest Score</span>
                  </div>
                  <div>
                    <span className="text-emerald-400 font-bold block text-base">{Math.round(masteryInfo.bestAttemptAccuracy)}%</span>
                    <span className="text-white/40 text-[10px]">Best Score</span>
                  </div>
                </div>
                {chapterAttempts.length > 0 && (
                  <div className="pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setShowPreviousAttempts(v => !v)}
                      aria-expanded={showPreviousAttempts}
                      className="text-[11px] font-semibold text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
                    >
                      {showPreviousAttempts
                        ? 'Hide previous attempts'
                        : `View previous attempts (${chapterAttempts.length})`}
                    </button>
                    {showPreviousAttempts && (
                      <div className="mt-2.5 space-y-1.5 text-left">
                        {chapterAttempts.map((att, idx) => {
                          const totalN = chapterAttempts.length - idx;
                          const prevAtt = chapterAttempts[idx + 1];
                          const acc = Math.round(Number(att.accuracy ?? 0));
                          const prevAcc = prevAtt ? Math.round(Number(prevAtt.accuracy ?? 0)) : null;
                          const delta = prevAcc !== null ? acc - prevAcc : null;
                          const dtLabel = att.completedAt
                            ? new Date(att.completedAt).toLocaleDateString('en-IN', {
                                timeZone: 'Asia/Kolkata',
                                day: 'numeric',
                                month: 'short',
                              })
                            : 'Saved';
                          return (
                            <div
                              key={att.attemptId || idx}
                              className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-[11px]"
                            >
                              <span className="text-white/80 font-semibold">
                                Attempt #{totalN} · <span className="text-white/50 font-normal">{dtLabel}</span>
                              </span>
                              <span className="text-white/75 tabular-nums">
                                <strong className="text-white">{att.correct}/{att.totalQuestions}</strong> ({acc}%)
                                <span className="text-white/45 ml-1.5">
                                  · {att.wrong} wrong{att.unanswered > 0 ? ` · ${att.unanswered} skipped` : ''}
                                </span>
                                {delta !== null && delta !== 0 && (
                                  <span className={delta > 0 ? 'text-emerald-400 ml-1.5 font-semibold' : 'text-amber-300 ml-1.5 font-semibold'}>
                                    {delta > 0 ? `+${delta}%` : `${delta}%`}
                                  </span>
                                )}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : null}

            {/* Revision Session Complete Reflection */}
            {isRevisionActive && (
              <div className="max-w-md mx-auto p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4 mb-6 relative z-10 text-center">
                <Brain className="w-8 h-8 text-purple-400 mx-auto" />
                {revisionCompleted ? (
                  <div>
                    <h4 className="text-white font-bold text-sm">✓ Revision Completed</h4>
                    <p className="text-xs text-white/50 mt-1">
                      Your concept revision evidence has been persisted to the server.
                    </p>
                  </div>
                ) : (
                  <>
                    <div>
                      <h4 className="text-white font-bold text-sm">Active Revision Session</h4>
                      <p className="text-xs text-white/50 mt-1">
                        Self-evaluate your understanding to complete this revision task.
                      </p>
                    </div>
                    <div className="flex justify-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRevisionConfidence(star)}
                          className={cn(
                            "w-8 h-8 rounded-full font-bold text-xs border transition-all",
                            revisionConfidence === star
                              ? "bg-purple-600 border-purple-500 text-white"
                              : "bg-white/5 border-white/10 text-white/50 hover:bg-white/10"
                          )}
                        >
                          {star}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-white/40">Rate your confidence (1 = low, 5 = high)</p>
                    <button
                      onClick={handleSubmitRevision}
                      className="w-full py-2.5 font-bold text-xs rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition-all active:scale-95 shadow-md shadow-purple-500/20"
                    >
                      Confirm Concept Revision
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Reading Progress & Quiz Unlock */}
            {!isQuizUnlocked ? (
              <div className="space-y-4 max-w-sm mx-auto">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] text-white/40 font-bold">
                    <span>Reading Progress</span>
                    <span>{scrollProgress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 transition-all duration-500"
                      style={{ width: `${Math.max(scrollProgress, 5)}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-white/40">Read through the chapter above or unlock immediately</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setScrollProgress(100);
                    localStorage.setItem(`lesson_progress_${lesson.id}`, '100');
                    handleStartQuiz();
                  }}
                  className="px-8 py-3.5 font-bold text-sm rounded-full bg-gradient-to-r from-cyan-500 via-indigo-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white shadow-lg shadow-cyan-500/25 transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2 mx-auto"
                >
                  <Unlock className="w-4 h-4" />
                  <span>I've Read the Chapter • Start Quiz</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleStartQuiz}
                className="px-10 py-3.5 font-bold text-sm rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/25 transition-all active:scale-95 cursor-pointer"
              >
                {masteryInfo && masteryInfo.attemptCount > 0 ? '🔄 Retake Quiz' : '🚀 Start Quiz'}
              </button>
            )}
          </div>
        )}

        {/* Live Quiz Player */}
        {quizStarted && !quizFinished && (
          <div className="space-y-5 relative z-10">
            {/* Header / Progress Tracker + Active Timer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/5">
              <div>
                <span className="text-xs font-bold text-white/40 uppercase tracking-wider block">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </span>
                <span className="text-[10px] text-white/25">
                  {quizScores.filter(Boolean).length} correct so far
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap',
                    quizPaused
                      ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                      : 'bg-white/[0.04] border-white/10 text-white/70'
                  )}
                  title={excludedBackgroundSec > 0 ? `${excludedBackgroundSec}s paused or hidden excluded` : 'Active quiz focus timer'}
                >
                  <Clock className="w-3 h-3 text-cyan-400" />
                  <span>
                    {Math.floor(activeQuizElapsedSec / 60)}:{String(activeQuizElapsedSec % 60).padStart(2, '0')}
                    {quizPaused ? ' · Paused' : ''}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={handleToggleQuizPause}
                  aria-label={quizPaused ? 'Resume quiz timer' : 'Pause quiz timer'}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-white/80 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {quizPaused ? <Play className="w-3 h-3 text-emerald-400" /> : <Pause className="w-3 h-3 text-amber-300" />}
                  <span>{quizPaused ? 'Resume' : 'Pause'}</span>
                </button>
              </div>
              {/* Dot progress indicators */}
              <div className="flex gap-1.5 items-center">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      'rounded-full transition-all duration-350',
                      i === currentQuestionIndex
                        ? 'bg-cyan-400 w-5 h-2'
                        : i < quizScores.length
                        ? quizScores[i]
                          ? 'bg-emerald-400 w-2 h-2'
                          : 'bg-rose-400 w-2 h-2'
                        : 'bg-white/10 w-2 h-2'
                    )}
                  />
                ))}
              </div>
            </div>

            {quizPaused && (
              <div
                role="status"
                className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-200 flex items-center justify-between gap-2"
              >
                <span>Quiz timer paused — inactive time is excluded from speed analysis.</span>
                <button
                  type="button"
                  onClick={handleToggleQuizPause}
                  className="px-2.5 py-1 rounded-lg bg-amber-400 text-black font-bold text-[11px] shrink-0 cursor-pointer"
                >
                  Resume
                </button>
              </div>
            )}

            {/* Progress Bar */}
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden -mt-2">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all duration-500"
                style={{ width: `${((currentQuestionIndex) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question Text */}
            <h4
              ref={questionHeadingRef}
              tabIndex={-1}
              className="text-white font-bold text-sm sm:text-base leading-relaxed focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
            >
              <QuizMathText text={currentQuestion.question} />
            </h4>

            {/* 4 Clickable Options — bigger touch targets (per-attempt shuffled display order with stable option IDs) */}
            <div className="grid grid-cols-1 gap-2.5">
              {getQuestionDisplayEntries(
                currentQuestion,
                attemptOptionPlan?.ordersByQuestionId[currentQuestion.id] ??
                  attemptOptionPlanRef.current?.ordersByQuestionId[currentQuestion.id],
              ).map((entry) => {
                const isSelected = selectedOption === entry.canonicalIndex;
                const isCorrect = entry.canonicalIndex === currentQuestion.correctAnswerIndex;
                const showCorrectColor = selectedOption !== null && isCorrect;
                const showWrongColor = isSelected && !isCorrect;

                return (
                  <button
                    key={entry.optionId}
                    type="button"
                    data-option-id={entry.optionId}
                    data-canonical-index={entry.canonicalIndex}
                    disabled={selectedOption !== null}
                    onClick={() => handleSelectOption(entry.displayIndex)}
                    className={cn(
                      'quiz-option focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
                      selectedOption === null
                        ? 'bg-white/[0.02] border-white/8 hover:border-white/20 hover:bg-white/[0.05] text-white/80 active:scale-[0.99]'
                        : showCorrectColor
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 font-bold'
                        : showWrongColor
                        ? 'bg-rose-500/10 border-rose-500/40 text-rose-400 font-bold'
                        : 'bg-white/[0.01] border-white/5 text-white/30'
                    )}
                  >
                    {/* Option letter bubble */}
                    <div className="flex items-center gap-3 flex-1 text-left">
                      <span className={cn(
                        'w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black shrink-0 border',
                        selectedOption === null
                          ? 'bg-white/5 border-white/10 text-white/50'
                          : showCorrectColor
                          ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                          : showWrongColor
                          ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                          : 'bg-white/[0.02] border-white/5 text-white/20'
                      )}>
                        {entry.label}
                      </span>
                      <span className="leading-snug"><QuizMathText text={entry.text} /></span>
                    </div>
                    {selectedOption !== null && (
                      <span className="shrink-0">
                        {isCorrect && <Check className="w-4 h-4 text-emerald-400" />}
                        {isSelected && !isCorrect && <X className="w-4 h-4 text-rose-400" />}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation Section */}
            <div className="min-h-[1rem]">
              {selectedOption !== null && (
                <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 space-y-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <span className="text-[10px] font-black text-indigo-400 uppercase block tracking-wider">Explanation</span>
                  <p className="text-white/65 text-xs sm:text-sm leading-relaxed">
                    <QuizMathText text={currentQuestion.explanation} />
                  </p>
                </div>
              )}
            </div>

            {/* Next Question Control */}
            {selectedOption !== null && (
              <div className="flex flex-col items-end gap-3 w-full">
                {submitError && (
                  <div className="w-full text-right text-rose-400 text-xs font-bold leading-relaxed">
                    ⚠️ Submission Error: {submitError}
                  </div>
                )}
                <button
                  disabled={isSubmitting}
                  onClick={handleNextQuestion}
                  className={cn(
                    "px-7 py-3 text-black font-bold text-sm rounded-full flex items-center gap-2 shadow-lg transition-all",
                    isSubmitting
                      ? "bg-white/10 text-white/40 cursor-not-allowed"
                      : "bg-cyan-500 hover:bg-cyan-400 active:scale-95"
                  )}
                >
                  <span>
                    {isSubmitting
                      ? "Submitting..."
                      : currentQuestionIndex === questions.length - 1
                      ? submitError
                        ? "Retry Submission"
                        : "Finish Quiz"
                      : "Next Question"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Quiz finished state is handled by QuizResultsScreen above — nothing to render here */}
      </div>
      )}

      {/* ── Unified Chapter Completion Tracker (hidden while actively answering quiz questions) ── */}
      {!(quizStarted && !quizFinished) && (() => {
        const hasRealQuiz = Array.isArray(questions) && questions.length > 0 && questions[0]?.id !== 'fallback-q1';
        const isAssessed = (masteryInfo?.attemptCount ?? 0) > 0;
        const hasModuleTracking = Boolean(moduleProgress && moduleProgress.totalRequiredModules > 0);
        const totalModulesCount = moduleProgress?.totalRequiredModules ?? 0;
        const doneModulesCount = moduleProgress?.completedModules ?? 0;
        const readingFinishedPendingSync = Boolean(
          hasModuleTracking && moduleProgress!.allRequiredComplete && !manualCompleted
        );

        const openQuizPlayer = () => {
          setShowChapterQuiz(true);
          setTimeout(() => {
            document.getElementById('sls-quiz-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        };

        const reviewLesson = () => {
          setShowChapterQuiz(false);
          document.getElementById('lesson-reader-scroll-container')?.scrollTo({ top: 0, behavior: 'smooth' });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        if (completionSaving) {
          return (
            <div className={hasDetailComponent ? "lr-completion-wrap" : "mt-2"}>
              <div className="lr-completion-bar" data-state="saving" role="status" aria-live="polite">
                <div>
                  <p className="lr-completion-title">Saving chapter completion…</p>
                  <p className="lr-completion-sub">
                    Confirming your progress in {lesson.title} with your account.
                  </p>
                </div>
              </div>
            </div>
          );
        }

        if (completionError) {
          return (
            <div className={hasDetailComponent ? "lr-completion-wrap" : "mt-2"}>
              <div className="lr-completion-bar" data-state="error" role="alert">
                <div>
                  <p className="lr-completion-title">
                    {readingFinishedPendingSync
                      ? "Your reading progress is saved. We couldn't confirm chapter completion yet."
                      : "We couldn't confirm chapter completion yet."}
                  </p>
                  <p className="lr-completion-sub">{completionError}</p>
                </div>
                <button
                  type="button"
                  className="lr-completion-btn"
                  onClick={() => void handleToggleChapterCompletion(true)}
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Retry saving</span>
                </button>
              </div>
            </div>
          );
        }

        if (manualCompleted) {
          return (
            <div className={hasDetailComponent ? "lr-completion-wrap" : "mt-2"}>
              <div className="lr-completion-card" data-completed="true" role="status" aria-live="polite">
                <div className="lr-completion-head">
                  <div className="lr-completion-icon" aria-hidden="true">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="lr-completion-badge">
                      {loadingMastery
                        ? `${COMPLETION_LABELS.chapterCompleted} · Checking quiz status…`
                        : formatChapterQuizStatusBadge({
                            chapterCompleted: true,
                            quizAttempted: isAssessed,
                            loading: false,
                          })}
                    </p>
                    <h3 className="lr-completion-title">{COMPLETION_LABELS.chapterCompleted}</h3>
                    <p className="lr-completion-sub">
                      {hasModuleTracking
                        ? `You've completed all ${totalModulesCount} learning ${totalModulesCount === 1 ? 'module' : 'modules'} in ${lesson.title}.`
                        : `You've completed reading ${lesson.title}.`}
                    </p>
                    {!isAssessed && (
                      <p className="lr-completion-note">
                        Take a chapter quiz to check your understanding and identify concepts worth revisiting.
                      </p>
                    )}
                  </div>
                </div>
                <div className="lr-completion-actions">
                  {hasRealQuiz && !isCurrentLessonLocked && (
                    <button
                      type="button"
                      className="lr-completion-btn lr-completion-btn-primary"
                      onClick={openQuizPlayer}
                    >
                      <span>{isAssessed ? 'Retake chapter quiz' : 'Take chapter quiz'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    className="lr-completion-btn lr-completion-btn-secondary"
                    onClick={() => onNavigate?.('path')}
                  >
                    <span>Continue my study plan</span>
                  </button>
                  <button
                    type="button"
                    className="lr-completion-link"
                    onClick={reviewLesson}
                  >
                    Review lesson
                  </button>
                </div>
              </div>
            </div>
          );
        }

        if (hasModuleTracking) {
          return (
            <div className={hasDetailComponent ? "lr-completion-wrap" : "mt-2"}>
              <div className="lr-completion-bar" data-completed="false">
                <div>
                  <p className="lr-completion-title">
                    {doneModulesCount === 0
                      ? `Track your progress in ${lesson.title}`
                      : `${doneModulesCount} of ${totalModulesCount} learning modules completed`}
                  </p>
                  <p className="lr-completion-sub">
                    {readingFinishedPendingSync
                      ? 'Confirming completion with your account…'
                      : 'Complete each required module above — finishing the final module records chapter completion automatically.'}
                  </p>
                </div>
                {readingFinishedPendingSync && (
                  <button
                    type="button"
                    className="lr-completion-btn"
                    onClick={() => void handleToggleChapterCompletion(true)}
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Retry saving</span>
                  </button>
                )}
              </div>
            </div>
          );
        }

        return (
          <div className={hasDetailComponent ? "lr-completion-wrap" : "mt-2"}>
            <div className="lr-completion-bar" data-completed="false">
              <div>
                <p className="lr-completion-title">Finished studying {lesson.title}?</p>
                <p className="lr-completion-sub">
                  Mark this chapter completed to update your dashboard and study path.
                </p>
              </div>
              <button
                type="button"
                className="lr-completion-btn"
                aria-pressed={false}
                disabled={completionSaving}
                onClick={() => void handleToggleChapterCompletion(true)}
              >
                <Check className="w-4 h-4" />
                <span>Mark chapter complete</span>
              </button>
            </div>
          </div>
        );
      })()}

      {/* ── Section 8: Bottom Navigation (Adjacent Chapters) ────────────────── */}
      <div className="flex items-center justify-between gap-2 sm:gap-4 pt-4 border-t border-white/5 min-w-0 max-w-full">
        {prevLesson ? (
          <button
            onClick={() => {
              if (isPrevLocked) {
                onNavigate?.('subscription:smart_lessons');
              } else {
                onNavigate?.(`/smart-lessons/${prevLesson.id}`);
              }
            }}
            className={cn(
              "flex items-center gap-2 sm:gap-2.5 text-sm font-bold transition-all group text-left active:scale-95 p-2.5 sm:p-3.5 rounded-2xl flex-1 min-w-0 max-w-full border",
              isPrevLocked
                ? "bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-amber-500/25 hover:border-amber-500/40 hover:bg-amber-500/15 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.06)]"
                : "border-transparent text-white/50 hover:text-white hover:bg-white/5"
            )}
          >
            {isPrevLocked ? (
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 group-hover:scale-105 transition-transform shadow-[0_0_10px_rgba(245,158,11,0.15)]">
                <Lock className="w-4 h-4" />
              </div>
            ) : (
              <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1 shrink-0" />
            )}
            <div className="min-w-0 flex-1">
              <span className={cn(
                "text-[10px] block uppercase font-bold mb-0.5 flex items-center gap-1",
                isPrevLocked ? "text-amber-400" : "text-white/30"
              )}>
                {isPrevLocked ? (
                  <>
                    <Lock className="w-2.5 h-2.5" />
                    <span>Previous (PRO LOCK)</span>
                  </>
                ) : (
                  <span>← Previous</span>
                )}
              </span>
              <span className={cn(
                "truncate block text-xs",
                isPrevLocked ? "text-amber-200/90 font-semibold" : "text-white/70 group-hover:text-white"
              )}>
                {prevLesson.title}
              </span>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block flex-1" />
        )}

        {nextLesson && (
          <button
            onClick={() => {
              if (isNextLocked) {
                onNavigate?.('subscription:smart_lessons');
              } else {
                onNavigate?.(`/smart-lessons/${nextLesson.id}`);
              }
            }}
            className={cn(
              "flex items-center gap-2 sm:gap-2.5 text-sm font-bold transition-all group text-right active:scale-95 p-2.5 sm:p-3.5 rounded-2xl flex-1 min-w-0 max-w-full justify-end border",
              isNextLocked
                ? "bg-gradient-to-l from-amber-500/10 via-amber-500/5 to-transparent border-amber-500/25 hover:border-amber-500/40 hover:bg-amber-500/15 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.06)]"
                : "border-transparent text-white/50 hover:text-white hover:bg-white/5"
            )}
          >
            <div className="text-right min-w-0 flex-1">
              <span className={cn(
                "text-[10px] block uppercase font-bold mb-0.5 flex items-center justify-end gap-1",
                isNextLocked ? "text-amber-400" : "text-white/30"
              )}>
                {isNextLocked ? (
                  <>
                    <Lock className="w-2.5 h-2.5" />
                    <span>Next (PRO LOCK)</span>
                  </>
                ) : (
                  <span>Next →</span>
                )}
              </span>
              <span className={cn(
                "truncate block text-xs",
                isNextLocked ? "text-amber-200/90 font-semibold" : "text-white/70 group-hover:text-white"
              )}>
                {nextLesson.title}
              </span>
            </div>
            {isNextLocked ? (
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 group-hover:scale-105 transition-transform shadow-[0_0_10px_rgba(245,158,11,0.15)]">
                <Lock className="w-4 h-4" />
              </div>
            ) : (
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1 shrink-0" />
            )}
          </button>
        )}
      </div>

    </div>
  );
}
