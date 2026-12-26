/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { useDashboardData } from './hooks/useDashboardData';
import { useSlsDashboard } from './hooks/useSlsDashboard';
import { useSlsMyPath } from './hooks/useSlsMyPath';
import { useStudentActionPlan } from './hooks/useStudentActionPlan';
import { DashboardHeader, Sidebar, StudyNav } from './components/layout/Sidebar';
import { WeakAreasPage } from './components/dashboard/WeakAreasPage';
import { DashboardHome } from './components/dashboard/DashboardHome';
import { DetailedInsights } from './components/dashboard/DetailedInsights';
import { PathToIISER } from './components/dashboard/PathToIISER';
import { MockTestCenter } from './components/dashboard/MockTestCenter';
import { PYQHub } from './components/dashboard/PYQHub';
import { PerformanceInsights } from './components/dashboard/PerformanceInsights';
import { AiTutorHub } from './components/dashboard/AiTutorHub';
import { SmartLesson } from './components/dashboard/SmartLesson';
import { SmartLessonsHub } from './components/dashboard/SmartLessonsHub';

import { Settings } from './components/dashboard/Settings';
import { Support } from './components/dashboard/Support';
import { Feedback } from './components/dashboard/Feedback';
import { StudentImprovementModal } from './components/dashboard/StudentImprovementModal';
import { Contact } from './components/dashboard/Contact';
import { Terms } from './components/dashboard/Terms';
import { Privacy } from './components/dashboard/Privacy';
import { SupportBar } from './components/layout/SupportBar';
import { MobileNav } from './components/layout/MobileNav';
import { useEntitlement } from './hooks/useEntitlement';
import { Subscription } from './components/dashboard/Subscription';
import { currentUser } from './data/mockData';
import { ThemeProvider } from './context/ThemeContext';
import { Analytics } from './lib/analytics';
import { getStoredStudentEmail } from './lib/studentSession';
import { parseSmartLessonRoute } from './data/conceptNavigationMap';
import { computePlannerScheduleForToday, dateKey, istDateKey } from './components/dashboard/aiPathGenerator';
import { libraryData } from './components/dashboard/lessonLibrary';
import { cn } from './lib/utils';
 
function DashboardApp() {
  // A student change invalidates every mounted result, including restored browser tabs.
  useEffect(() => {
    const owner = localStorage.getItem('IAT_TOKEN');
    function checkAccount() {
      const next = localStorage.getItem('IAT_TOKEN');
      if (owner === next) return;
      sessionStorage.removeItem('smartprep_active_chat');
      window.location.replace(next ? '/dashboard-react/?returnTo=dashboard' : '/login.html?redirect=%2Fdashboard-react%2F');
    }
    window.addEventListener('storage', checkAccount);
    window.addEventListener('pageshow', checkAccount);
    window.addEventListener('focus', checkAccount);
    return () => {
      window.removeEventListener('storage', checkAccount);
      window.removeEventListener('pageshow', checkAccount);
      window.removeEventListener('focus', checkAccount);
    };
  }, []);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('study_sidebar') === 'collapsed');
  const entitlement = useEntitlement();
  const [currentView, setCurrentView] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      // A direct library link should not mount a previously open reader or load mock history.
      const requested = new URLSearchParams(window.location.search).get('returnTo');
      if (requested === 'ai_doubt_solver' || requested === 'ai_tutor') return requested;
      if (requested === 'analytics' || requested && /^pyqs(?::(?:history|subjects|chapters|results)(?::[\w-]+){0,2})?$/.test(requested)) return requested;
      if (requested === 'path' || (requested && /^mock_tests(?::(?:mocks|history|analytics|quick|results)(?::IAT_FULL_\d{2}(?::[\w-]+)?)?)?$/.test(requested))) return requested;
      if (requested && /^smart_lessons(?::(?:Physics|Chemistry|Biology|Mathematics|Maths?|All))?$/.test(requested)) {
        return requested;
      }
      const pathname = window.location.pathname;
      if (/\/sets(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_sets')) {
        return 'lesson_reader:math_sets';
      }
      if (/\/counting(\.html|\/|$)/.test(pathname) || /\/permutations(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_perm_comb')) {
        return 'lesson_reader:math_perm_comb';
      }
      if (/\/complex(\.html|\/|$)/.test(pathname) || /\/quadratics(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_complex')) {
        return 'lesson_reader:math_complex';
      }
      if (/\/trig(\.html|\/|$)/.test(pathname) || /\/trigonometry(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_trig')) {
        return 'lesson_reader:math_trig';
      }
      if (/\/vectors(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_vec')) {
        return 'lesson_reader:math_vec';
      }
      if (/\/matrices(\.html|\/|$)/.test(pathname) || /\/determinants(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_matrices')) {
        return 'lesson_reader:math_matrices';
      }
      if (/\/coordinate-geometry(\.html|\/|$)/.test(pathname) || /\/straight-lines(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_straight_lines')) {
        return 'lesson_reader:math_straight_lines';
      }
      if (/\/three-dimensional-geometry(\.html|\/|$)/.test(pathname) || /\/3d-geometry(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_3d_geo')) {
        return 'lesson_reader:math_3d_geo';
      }
      if (/\/sequences-and-series(\.html|\/|$)/.test(pathname) || /\/sequences(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_seq_series')) {
        return 'lesson_reader:math_seq_series';
      }
      if (/\/limits-and-continuity(\.html|\/|$)/.test(pathname) || /\/limits(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_limits_deriv')) {
        return 'lesson_reader:math_limits_deriv';
      }
      if (/\/differentiation-and-aod(\.html|\/|$)/.test(pathname) || /\/differentiation(\.html|\/|$)/.test(pathname) || /\/aod(\.html|\/|$)/.test(pathname) || (window.location.search.includes('math_diff') && !window.location.search.includes('math_diff_eq'))) {
        return 'lesson_reader:math_diff';
      }
      if (/\/integration-and-applications(\.html|\/|$)/.test(pathname) || /\/integration(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_integ_basics')) {
        return 'lesson_reader:math_integ_basics';
      }
      if (/\/applications-of-integrals(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_integ')) {
        return 'lesson_reader:math_integ';
      }
      if (/\/differential-equations(\.html|\/|$)/.test(pathname) || /\/diff-eq(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_diff_eq')) {
        return 'lesson_reader:math_diff_eq';
      }
      if (/\/statistics-probability(\.html|\/|$)/.test(pathname) || /\/statistics(\.html|\/|$)/.test(pathname) || /\/probability(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_prob')) {
        return 'lesson_reader:math_prob';
      }
      if (window.location.search.includes('math_stats')) {
        return 'lesson_reader:math_stats';
      }
      if (/\/some-basic-concepts-of-chemistry(\.html|\/|$)/.test(pathname) || /\/basic-concepts-chemistry(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_basic_concepts')) {
        return 'lesson_reader:chem_basic_concepts';
      }
      if (/\/structure-of-(the-)?atom(\.html|\/|$)/.test(pathname) || /\/atom-structure(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_atom_struct')) {
        return 'lesson_reader:chem_atom_struct';
      }
      if (/\/classification-of-elements(\.html|\/|$)/.test(pathname) || /\/periodicity(\.html|\/|$)/.test(pathname) || /\/periodic-table(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_periodic')) {
        return 'lesson_reader:chem_periodic';
      }
      if (/\/chemical-bonding(\.html|\/|$)/.test(pathname) || /\/molecular-structure(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_bonding')) {
        return 'lesson_reader:chem_bonding';
      }
      if (/\/d-and-f-block(\.html|\/|$)/.test(pathname) || /\/df-block(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_df_block')) {
        return 'lesson_reader:chem_df_block';
      }
      if (/\/coordination-compounds(\.html|\/|$)/.test(pathname) || /\/coordination(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_coord')) {
        return 'lesson_reader:chem_coord';
      }
      if (/\/chemical-thermodynamics(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_thermo')) {
        return 'lesson_reader:chem_thermo';
      }
      if (/\/equilibrium(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_eq')) {
        return 'lesson_reader:chem_eq';
      }
      if (/\/redox-reactions(\.html|\/|$)/.test(pathname) || /\/redox(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_redox')) {
        return 'lesson_reader:chem_redox';
      }
      if (/\/solutions(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_solutions')) {
        return 'lesson_reader:chem_solutions';
      }
      if (/\/electrochemistry(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_electrochemistry')) {
        return 'lesson_reader:chem_electrochemistry';
      }
      if (/\/chemical-kinetics(\.html|\/|$)/.test(pathname) || /\/kinetics(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_kinetics')) {
        return 'lesson_reader:chem_kinetics';
      }
      if (/\/organic-chemistry-basics(\.html|\/|$)/.test(pathname) || /\/goc(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_org_basics')) {
        return 'lesson_reader:chem_org_basics';
      }
      if (/\/hydrocarbons(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_hydrocarbons')) {
        return 'lesson_reader:chem_hydrocarbons';
      }
      if (/\/haloalkanes(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_haloalkanes')) {
        return 'lesson_reader:chem_haloalkanes';
      }
      if (/\/alcohols-phenols-ethers(\.html|\/|$)/.test(pathname) || /\/alcohols(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_alcohol')) {
        return 'lesson_reader:chem_alcohol';
      }
      if (/\/aldehydes-ketones(\.html|\/|$)/.test(pathname) || /\/aldehydes(\.html|\/|$)/.test(pathname) || /\/carboxylic-acids(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_aldehyde')) {
        return 'lesson_reader:chem_aldehyde';
      }
      if (/\/amines(\.html|\/|$)/.test(pathname) || /\/diazonium(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_amines')) {
        return 'lesson_reader:chem_amines';
      }
      if (/\/biomolecules(\.html|\/|$)/.test(pathname) || window.location.search.includes('chem_biomolecules')) {
        return 'lesson_reader:chem_biomolecules';
      }
      if (/\/diversity(\.html|\/|$)/.test(pathname) || /\/living-world(\.html|\/|$)/.test(pathname) || window.location.search.includes('bio_diversity')) {
        return 'lesson_reader:bio_diversity';
      }
      if (/\/structural-organisation(\.html|\/|$)/.test(pathname) || /\/frog-anatomy(\.html|\/|$)/.test(pathname) || window.location.search.includes('bio_struct_org')) {
        return 'lesson_reader:bio_struct_org';
      }
      if (/\/cell-structure(\.html|\/|$)/.test(pathname) || /\/cell(\.html|\/|$)/.test(pathname) || window.location.search.includes('bio_cell')) {
        return 'lesson_reader:bio_cell';
      }
      if (/\/plant-physiology(\.html|\/|$)/.test(pathname) || window.location.search.includes('bio_plant_physio')) {
        return 'lesson_reader:bio_plant_physio';
      }
      if (/\/chapter28(\.html|\/|$)/.test(pathname) || /\/semiconductor(\.html|\/|$)/.test(pathname) || /\/semiconductors(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_semiconductor')) {
        return 'lesson_reader:phy_semiconductor';
      }
      if (/\/chapter27(\.html|\/|$)/.test(pathname) || /\/nuclei(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_nuclei')) {
        return 'lesson_reader:phy_nuclei';
      }
      if (/\/chapter26(\.html|\/|$)/.test(pathname) || /\/atoms(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_atoms')) {
        return 'lesson_reader:phy_atoms';
      }
      if (/\/chapter25(\.html|\/|$)/.test(pathname) || /\/dual-nature(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_dual_nature')) {
        return 'lesson_reader:phy_dual_nature';
      }
      if (/\/chapter24(\.html|\/|$)/.test(pathname) || /\/wave-optics(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_wave_optics')) {
        return 'lesson_reader:phy_wave_optics';
      }
      if (/\/chapter23(\.html|\/|$)/.test(pathname) || /\/ray-optics(\.html|\/|$)/.test(pathname) || /\/optics(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_ray_optics')) {
        return 'lesson_reader:phy_ray_optics';
      }
      if (/\/chapter22(\.html|\/|$)/.test(pathname) || /\/electromagnetic-waves(\.html|\/|$)/.test(pathname) || /\/em-waves(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_em_waves')) {
        return 'lesson_reader:phy_em_waves';
      }
      if (/\/chapter21(\.html|\/|$)/.test(pathname) || /\/alternating-current(\.html|\/|$)/.test(pathname) || /\/ac(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_ac')) {
        return 'lesson_reader:phy_ac';
      }
      if (/\/chapter20(\.html|\/|$)/.test(pathname) || /\/electromagnetic-induction(\.html|\/|$)/.test(pathname) || /\/em-induction(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_em_induction')) {
        return 'lesson_reader:phy_em_induction';
      }
      if (/\/chapter19(\.html|\/|$)/.test(pathname) || /\/magnetism-and-matter(\.html|\/|$)/.test(pathname) || /\/magnetism-matter(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_mag_matter')) {
        return 'lesson_reader:phy_mag_matter';
      }
      if (/\/chapter18(\.html|\/|$)/.test(pathname) || /\/moving-charges(\.html|\/|$)/.test(pathname) || /\/moving-charges-and-magnetism(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_moving_charges')) {
        return 'lesson_reader:phy_moving_charges';
      }
      if (/\/chapter17(\.html|\/|$)/.test(pathname) || /\/current-electricity(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_current_elec')) {
        return 'lesson_reader:phy_current_elec';
      }
      if (/\/chapter16(\.html|\/|$)/.test(pathname) || /\/electrostatic-potential(\.html|\/|$)/.test(pathname) || /\/capacitance(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_potential_cap')) {
        return 'lesson_reader:phy_potential_cap';
      }
      if (/\/chapter15(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_electrostatics')) {
        return 'lesson_reader:phy_electrostatics';
      }
      if (/\/chapter14(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_waves')) {
        return 'lesson_reader:phy_waves';
      }
      if (/\/chapter13(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_oscillations')) {
        return 'lesson_reader:phy_oscillations';
      }
      if (/\/chapter12(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_kinetic')) {
        return 'lesson_reader:phy_kinetic_theory';
      }
      if (/\/chapter11(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_thermo')) {
        return 'lesson_reader:phy_thermo';
      }
      if (/\/chapter10(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_thermal')) {
        return 'lesson_reader:phy_thermal';
      }
      if (/\/chapter9(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_fluids')) {
        return 'lesson_reader:phy_fluids';
      }
      if (/\/chapter8(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_solids') || window.location.search.includes('phy_mech_solid')) {
        return 'lesson_reader:phy_solids';
      }
      if (/\/chapter7(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_gravitation')) {
        return 'lesson_reader:phy_gravitation';
      }
      if (/\/chapter6(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_rotation')) {
        return 'lesson_reader:phy_rotation';
      }
      if (/\/chapter5(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_work_energy')) {
        return 'lesson_reader:phy_work_energy';
      }
      if (/\/chapter4(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_mechanics')) {
        return 'lesson_reader:phy_mechanics';
      }
      if (/\/chapter3(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_motion_plane')) {
        return 'lesson_reader:phy_motion_plane';
      }
      if (/\/chapter2(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_motion_straight')) {
        return 'lesson_reader:phy_motion_straight';
      }
      if (/\/chapter1(\.html|\/|$)/.test(pathname) || /\/chapter-1(\.html|\/|$)/.test(pathname) || /\/units(\.html|\/|$)/.test(pathname) || window.location.search.includes('phy_units') || window.location.search.includes('chapter1') || window.location.search.includes('units')) {
        return 'lesson_reader:phy_units';
      }
    }
    const savedView = localStorage.getItem('dashboard_current_view');
    return savedView || 'dashboard';
  });

  const isHome = currentView === 'dashboard';
  const isWeak = currentView === 'weak_areas';
  const isLibrary = currentView.startsWith('smart_lessons');
  const isPath = currentView === 'path';
  const isLessonReader =
    currentView === 'lesson_reader' ||
    currentView.startsWith('/smart-lessons/') ||
    currentView.startsWith('lesson_reader:');
  const path = useSlsMyPath(isHome || isPath || isLessonReader);
  const isMocks = currentView === 'mock_tests' || currentView.startsWith('mock_tests:');
  const isPapers = currentView === 'pyqs' || currentView.startsWith('pyqs:');
  const isPerformance = currentView === 'analytics';
  const isSettings = currentView === 'settings';
  const isSupport = currentView === 'support';
  const isFeedback = currentView === 'feedback' || currentView === 'feedback_full';
  const isPricing = currentView === 'subscription' || currentView.startsWith('subscription:');
  const isContact = currentView === 'contact';
  const isTerms = currentView === 'terms';
  const isPrivacy = currentView === 'privacy';
  const studyLayout = isHome || isWeak || isLibrary || isPath || isMocks || isPapers || isPerformance || isSettings || isSupport || isFeedback || isPricing || isContact || isTerms || isPrivacy;
  const isAiView = currentView === 'ai_doubt_solver' || currentView === 'ai_tutor';

  // Lock document scroll and hide mobile navigation when AI Tutor is active
  useEffect(() => {
    if (isAiView) {
      localStorage.setItem('dashboard_current_view', 'ai_doubt_solver');
      document.body.classList.add('ai-tutor-active');
      return () => {
        document.body.classList.remove('ai-tutor-active');
      };
    }
  }, [isAiView]);

  useEffect(() => {
    Analytics.init();
    const token = localStorage.getItem('IAT_TOKEN');
    const userName = localStorage.getItem('currentUser') || currentUser.name;
    const plan = (localStorage.getItem('IAT_PLAN') || (entitlement.isPro ? 'PRO' : 'FREE')).toUpperCase();
    if (token) {
      Analytics.identify(userName || token.substring(0, 16), {
        $name: userName,
        Plan: plan,
      });
    }
    Analytics.pageView('Dashboard Home', { initial_view: currentView });
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const returnToParam = params.get('returnTo');
    let urlChanged = false;
    const url = new URL(window.location.href);
    for (const staleKey of ['concept', 'topic', 'module', 'anchor', 'question', 'tab', 'chapter']) {
      if (url.searchParams.has(staleKey)) {
        url.searchParams.delete(staleKey);
        urlChanged = true;
      }
    }

    if (returnToParam && !entitlement.loading) {
      const allowedViews = ['dashboard', 'path', 'smart_lessons', 'mock_tests', 'pyqs', 'analytics', 'subscription', 'settings', 'support', 'feedback', 'feedback_full', 'contact', 'terms', 'privacy'];
      const cleanReturn = returnToParam.startsWith('/') ? returnToParam.slice(1) : returnToParam;
      const isValid =
        cleanReturn === 'weak_areas' ||
        cleanReturn === 'ai_doubt_solver' ||
        cleanReturn === 'ai_tutor' ||
        cleanReturn.startsWith('smart-lessons/') ||
        cleanReturn.startsWith('lesson_reader:') ||
        allowedViews.some(v => cleanReturn === v || cleanReturn.startsWith(v + ':') || cleanReturn.startsWith(v + '/'));

      if (isValid) {
        url.searchParams.delete('returnTo');
        urlChanged = true;
        const normalizedTarget = returnToParam.startsWith('/smart-lessons/') ? returnToParam : cleanReturn;

        if (normalizedTarget === 'weak_areas' || normalizedTarget === 'dashboard' || normalizedTarget === 'path' || normalizedTarget === 'analytics' || normalizedTarget.split(':')[0] === 'pyqs') {
          localStorage.setItem('dashboard_current_view', normalizedTarget);
        } else if (normalizedTarget.split(':')[0] === 'mock_tests') {
          // Reload in the library so a saved attempt can be resumed without reopening a dialog.
          localStorage.setItem('dashboard_current_view', 'mock_tests');
        }
        setCurrentView(normalizedTarget);
      }
    }

    if (urlChanged) {
      window.history.replaceState({}, '', url.toString());
    }
  }, [entitlement.isPro, entitlement.loading]);

  // Legacy dashboard data (mock tests, lesson progress, readiness engine)
  const { data: dashboardData, loading: dashboardLoading, error: dashboardError, refresh: refreshDashboard } = useDashboardData();
  const student = dashboardData?.name?.trim() || 'Student';

  // SLS intelligence data — fetched independently with resilient Promise.allSettled
  const {
    data: slsData,
    loading: slsLoading,
    errors: slsErrors,
    stale: slsStale,
    refresh: refreshSls,
  } = useSlsDashboard();

  // Unified Student Action Plan (Orchestrator) — fetched once globally and shared
  const {
    plan: actionPlan,
    loading: actionPlanLoading,
    error: actionPlanError,
    refresh: refreshActionPlan,
  } = useStudentActionPlan();

  const lessonPlanTodayKey = istDateKey(new Date());
  const lessonStudyPlanContext = useMemo(() => {
    if (!isLessonReader) return null;
    const planReady = path.phase === 'ready';
    const library = libraryData(dashboardData, slsData, entitlement.isPro, actionPlan);
    const snapshot = computePlannerScheduleForToday({
      plannerData: path.data,
      planReady,
      library,
      dashboardData,
      slsData,
      startedAt: entitlement.startedAt,
    });
    return {
      dashboardData,
      slsData,
      plan: actionPlan,
      planReady,
      todaySessions: snapshot.todaySessions.map(row => ({ ...row, dayKey: snapshot.todayKey })),
      overdueSessions: snapshot.overdueSessions,
      weekSessions: snapshot.week.flatMap((rows, dIdx) =>
        rows.map(row => ({ ...row, dayKey: dateKey(snapshot.dates[dIdx]) }))
      ),
    };
  }, [isLessonReader, path.phase, path.data, dashboardData, slsData, entitlement.isPro, entitlement.startedAt, actionPlan, lessonPlanTodayKey]);

  const [isImprovementModalOpen, setIsImprovementModalOpen] = useState(false);

  // Automatic unprompted popup completely disabled.
  // The improvement wishlist modal now only opens on explicit user action (e.g. clicking 'Feedback' in footer).

  const handleNavigateRaw = (view: string) => {
    if (view === 'feedback') {
      setIsImprovementModalOpen(true);
      return;
    }

    setCurrentView(view);
    localStorage.setItem('dashboard_current_view', view);
    Analytics.trackViewChanged(view);

    // Strip stale lesson query parameters (concept, topic, module, anchor, question, tab, chapter)
    // from window.location.search on view transitions so switching chapters never inherits stale params.
    if (typeof window !== 'undefined' && window.location.search) {
      const currentParams = new URLSearchParams(window.location.search);
      let stripped = false;
      for (const staleKey of ['concept', 'topic', 'module', 'anchor', 'question', 'tab', 'chapter']) {
        if (currentParams.has(staleKey)) {
          currentParams.delete(staleKey);
          stripped = true;
        }
      }
      if (stripped) {
        const nextQuery = currentParams.toString();
        const cleanedUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash || ''}`;
        window.history.replaceState(null, '', cleanedUrl);
      }
    }

    // A completed lesson or test can change the plan. Local panel switches cannot.
    const backToLessons = view.startsWith('smart_lessons') &&
      (currentView.startsWith('/smart-lessons/') || currentView.startsWith('lesson_reader'));
    if (backToLessons || (!isHome && view !== currentView && ['dashboard', 'weak_areas', 'path', 'analytics'].includes(view))) {
      refreshDashboard();
      refreshSls();
      refreshActionPlan();
    } else if (view.startsWith('pyqs:results:')) {
      refreshActionPlan();
    }
    
    const parsedTarget =
      view.startsWith('/smart-lessons/') || view.startsWith('lesson_reader:')
        ? parseSmartLessonRoute(view)
        : null;
    if (!parsedTarget?.targetAnchorId && !parsedTarget?.targetTopicId) {
      setTimeout(() => {
        const scrollContainer = document.querySelector('main') || document.querySelector('.overflow-y-auto');
        if (scrollContainer) {
          scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
    }
  };

  const handleNavigate = (view: string) => {
    const token = localStorage.getItem('IAT_TOKEN');
    if (!token) {
      const loginUrl = `/login.html?redirect=${encodeURIComponent(window.location.origin + '/dashboard-react.html?returnTo=' + view)}`;
      window.location.href = loginUrl;
      return;
    }

    handleNavigateRaw(view.startsWith('smart-lessons/') ? '/' + view : view);
  };

  return (
    <div className={cn(
      "is-shell flex bg-background text-foreground selection:bg-cyan-500/30",
      collapsed && "is-folded",
      (studyLayout || isAiView) && "is-home-view",
      isAiView ? "h-[100dvh] max-h-[100dvh] overflow-hidden overscroll-none" : "min-h-screen"
    )}>
      <Sidebar
        isPro={entitlement.isPro}
        student={student}
        collapsed={collapsed}
        onToggle={() => {
          localStorage.setItem('study_sidebar', collapsed ? 'expanded' : 'collapsed');
          setCollapsed(!collapsed);
        }}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        currentView={currentView}
        onNavigate={handleNavigate}
      />

      <main className={cn(
        "flex-1 min-w-0 is-body flex flex-col",
        isAiView ? "h-[100dvh] max-h-[100dvh] overflow-hidden overscroll-none" : "min-h-screen overflow-x-clip"
      )}>
        {!isAiView && <DashboardHeader studyLayout={studyLayout} studyTitle={isWeak ? 'Weak areas' : isLibrary ? 'Smart Lessons' : isPath ? 'My Path to IISER' : isMocks ? 'Mock Tests' : isPapers ? 'Previous papers' : isPerformance ? 'Performance' : isSettings ? 'Settings' : isSupport ? 'Help & support' : isFeedback ? 'Feedback' : isPricing ? 'Pro Pass' : isContact ? 'Contact' : isTerms ? 'Terms & Conditions' : isPrivacy ? 'Privacy Policy' : undefined} onOpen={() => setIsSidebarOpen(true)} onNavigate={handleNavigate} />}

        {/* Full-bleed AI Study Assistant Workspace */}
        {isAiView ? (
          <AiTutorHub onNavigate={handleNavigate} dashboardData={dashboardData} />
        ) : isLessonReader ? (() => {
          const {
            lessonId,
            startAtQuiz,
            targetTopicId,
            targetModule,
            targetAnchorId,
            targetQuestionId,
          } = parseSmartLessonRoute(currentView);
          const isUnitsRedesign =
            lessonId.startsWith('phy_') ||
            lessonId === 'phy_units' ||
            lessonId.startsWith('math_') ||
            lessonId.startsWith('chem_') ||
            lessonId === 'bio_diversity' ||
            lessonId === 'bio_struct_org' ||
            lessonId === 'bio_cell' ||
            lessonId === 'bio_plant_physio';
          return (
            <div
              id="lesson-reader-scroll-container"
              className={cn(
                "lesson-reader-container overflow-y-auto w-full min-w-0 flex-1 flex flex-col",
                isUnitsRedesign
                  ? "px-0 pt-0"
                  : "px-0 sm:px-4 lg:px-8 pt-0 sm:pt-4"
              )}
            >
              <SmartLesson
                key={lessonId}
                entitlement={entitlement}
                onNavigate={handleNavigate}
                lessonId={lessonId}
                startAtQuiz={startAtQuiz}
                targetTopicId={targetTopicId}
                targetModule={targetModule}
                targetAnchorId={targetAnchorId}
                targetQuestionId={targetQuestionId}
                studyPlanContext={lessonStudyPlanContext}
                completedLessons={dashboardData?.completed_lessons}
                onLessonCompleted={() => {
                  refreshDashboard();
                  refreshSls();
                  refreshActionPlan();
                }}
              />
            </div>
          );
        })() : (
        <div className={studyLayout ? "is-content" : "p-3 sm:p-4 lg:p-8 overflow-y-auto w-full flex-1 flex flex-col justify-between"}>
          <div className="flex-1 w-full">
            {isPath ? (
            <PathToIISER
              onNavigate={handleNavigate}
              planner={path}
              dashboardData={dashboardData}
              slsData={slsData}
              actionPlan={actionPlan}
              entitlement={entitlement}
              loading={dashboardLoading || slsLoading || actionPlanLoading}
            />
          ) : isMocks ? (
            <MockTestCenter key={currentView} route={currentView} onNavigate={handleNavigate} entitlement={entitlement}
              onActivityComplete={() => { refreshDashboard(); refreshSls(); refreshActionPlan(); }}/>
          ) : isPapers ? (
            <PYQHub key={currentView} route={currentView} entitlement={entitlement} onNavigate={handleNavigate}
              nextAction={!actionPlanLoading && !actionPlanError && actionPlan?.hasData ? actionPlan.primaryAction : undefined}/>
          ) : isWeak ? (
            <WeakAreasPage lessons={slsData} loading={slsLoading} stale={slsStale}
              error={slsErrors.weaknesses} retry={refreshSls} onNavigate={handleNavigate}
              pro={entitlement.isPro} checkingPlan={entitlement.loading}/>
          ) : isPerformance ? (
            <PerformanceInsights onNavigate={handleNavigate} dashboardData={dashboardData}/>
          ) : isLibrary ? (
            <SmartLessonsHub
              key={currentView}
              entitlement={entitlement}
              actionPlan={actionPlan}
              summaryError={!!dashboardError}
              lessonErrors={slsErrors}
              onRetry={() => { refreshDashboard(); refreshSls(); refreshActionPlan(); }}
              onNavigate={handleNavigate}
              initialSubject={currentView.includes(':') ? currentView.split(':').pop() : 'All'}
              dashboardData={dashboardData}
              slsData={slsData}
              slsLoading={slsLoading || dashboardLoading}
            />
          ) : currentView.startsWith('subscription') ? (() => {
            const target = currentView.split(':').slice(1).join(':');
            return (
              <Subscription 
                returnTo={target || undefined} 
                onNavigate={handleNavigate} 
              />
            );
          })() : currentView === 'settings' ? (
            <Settings onNavigate={handleNavigate} />

          ) : currentView === 'support' ? (
            <Support onNavigate={handleNavigate} />
          ) : (currentView === 'feedback' || currentView === 'feedback_full') ? (
            <Feedback onNavigate={handleNavigate} />
          ) : currentView === 'contact' ? (
            <Contact onNavigate={handleNavigate} />
          ) : currentView === 'terms' ? (
            <Terms onNavigate={handleNavigate} />
          ) : currentView === 'privacy' ? (
            <Privacy onNavigate={handleNavigate} />
          ) : (
            <DashboardHome
              student={student} data={dashboardData} slsData={slsData} loading={dashboardLoading}
              slsLoading={slsLoading} unavailable={!!dashboardError} onRetry={refreshDashboard}
              plan={actionPlan} planning={actionPlanLoading} planner={path} entitlement={entitlement}
              onNavigate={handleNavigate}
            >
              <DetailedInsights
                data={dashboardData}
                lessons={slsData}
                plan={actionPlan}
                planner={path}
                startedAt={entitlement.startedAt}
                loading={dashboardLoading || slsLoading || actionPlanLoading}
                lessonsStale={slsStale}
                errors={slsErrors}
                summaryError={dashboardError}
                planError={actionPlanError}
                pro={entitlement.isPro}
                onRefresh={() => { refreshDashboard(); refreshSls(); refreshActionPlan(); }}
                onNavigate={handleNavigate}
              />
            </DashboardHome>
          )}
          </div>
          {!studyLayout && <div className="w-full max-w-6xl mx-auto mt-12 shrink-0">
            <SupportBar onNavigate={handleNavigate} />
          </div>}
        </div>
        )}
        
        {studyLayout ? <StudyNav currentView={currentView} onNavigate={handleNavigate} /> : !isAiView && <MobileNav currentView={currentView} onNavigate={handleNavigate} />}

        <StudentImprovementModal
          isOpen={isImprovementModalOpen}
          onClose={() => setIsImprovementModalOpen(false)}
          onOpenFullFeedback={() => {
            setIsImprovementModalOpen(false);
            setCurrentView('feedback_full');
          }}
          userName={localStorage.getItem('currentUser') || currentUser.name}
          userEmail={getStoredStudentEmail() || currentUser.email}
        />

      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DashboardApp />
    </ThemeProvider>
  );
}
