/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useDashboardData } from './hooks/useDashboardData';
import { useSlsDashboard } from './hooks/useSlsDashboard';
import { useStudentActionPlan } from './hooks/useStudentActionPlan';
import { Sidebar } from './components/layout/Sidebar';
import { Hero } from './components/dashboard/Hero';
import { ReadinessEngine } from './components/dashboard/ReadinessEngine';
import { WeakAreas } from './components/dashboard/WeakAreas';
import { PredictedPerformance } from './components/dashboard/PredictedPerformance';

import { SmartRevision } from './components/dashboard/SmartRevision';
import { StudyCoach } from './components/dashboard/StudyCoach';
import { LockedAISuite } from './components/dashboard/LockedAISuite';
import { ProLockedCard } from './components/dashboard/ProLockedCard';

// SLS Step 9 — Smart Dashboard
import { SLSIntelligencePanel } from './components/dashboard/SLSIntelligencePanel';
import { SLSWeakAreasPanel } from './components/dashboard/SLSWeakAreasPanel';
import { SLSLearningJourneyHub } from './components/dashboard/SLSLearningJourneyHub';

import { MockTestPerformance } from './components/dashboard/MockTestPerformance';
import { QuickAccess } from './components/dashboard/QuickAccess';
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
import { Menu, Bell, BrainCircuit, Sun, Moon, ArrowLeft, Sparkles } from 'lucide-react';
import { useEntitlement } from './hooks/useEntitlement';
import { Subscription } from './components/dashboard/Subscription';
import { currentUser } from './data/mockData';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Analytics } from './lib/analytics';
import { cn } from './lib/utils';
 
function DashboardApp() {
  const { theme, toggleTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const entitlement = useEntitlement();
  const [currentView, setCurrentView] = useState<string>(() => {
    if (typeof window !== 'undefined') {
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
      if (/\/differentiation-and-aod(\.html|\/|$)/.test(pathname) || /\/differentiation(\.html|\/|$)/.test(pathname) || /\/aod(\.html|\/|$)/.test(pathname) || window.location.search.includes('math_diff')) {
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
    return localStorage.getItem('dashboard_current_view') || 'dashboard';
  });

  const isAiView = currentView === 'ai_doubt_solver' || currentView === 'ai_tutor';

  // Lock document scroll and hide mobile navigation when AI Tutor is active
  useEffect(() => {
    if (isAiView) {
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
    if (returnToParam && !entitlement.loading) {
      const allowedViews = ['dashboard', 'path', 'smart_lessons', 'mock_tests', 'pyqs', 'analytics', 'subscription', 'settings', 'support', 'feedback', 'contact', 'terms', 'privacy'];
      const isValid = allowedViews.some(v => returnToParam === v || returnToParam.startsWith(v + ':') || returnToParam.startsWith(v + '/'));
      
      if (isValid) {
        const url = new URL(window.location.href);
        url.searchParams.delete('returnTo');
        window.history.replaceState({}, '', url.toString());

        setCurrentView(returnToParam);
      }
    }
  }, [entitlement.isPro, entitlement.loading]);

  // Legacy dashboard data (mock tests, lesson progress, readiness engine)
  const { data: dashboardData, loading: dashboardLoading, refresh: refreshDashboard } = useDashboardData();
  const hasAttempts = (dashboardData?.total_attempts ?? 0) > 0;

  // SLS intelligence data — fetched independently with resilient Promise.allSettled
  const {
    data: slsData,
    loading: slsLoading,
    slsHasNoData,
    refresh: refreshSls,
  } = useSlsDashboard();

  // Unified Student Action Plan (Orchestrator) — fetched once globally and shared
  const {
    plan: actionPlan,
    loading: actionPlanLoading,
    error: actionPlanError,
    refresh: refreshActionPlan,
  } = useStudentActionPlan();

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

    refreshDashboard?.();
    refreshSls?.();
    refreshActionPlan?.();
    
    setTimeout(() => {
      const scrollContainer = document.querySelector('main') || document.querySelector('.overflow-y-auto');
      if (scrollContainer) {
        scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleNavigate = (view: string) => {
    const token = localStorage.getItem('IAT_TOKEN');
    if (!token) {
      const loginUrl = `/login.html?redirect=${encodeURIComponent(window.location.origin + '/dashboard-react.html?returnTo=' + view)}`;
      window.location.href = loginUrl;
      return;
    }

    handleNavigateRaw(view);
  };

  return (
    <div className={cn(
      "flex bg-background text-foreground selection:bg-cyan-500/30",
      isAiView ? "h-[100dvh] max-h-[100dvh] overflow-hidden overscroll-none" : "min-h-screen"
    )}>
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        currentView={currentView}
        onNavigate={handleNavigate}
      />

      <main className={cn(
        "flex-1 min-w-0 lg:ml-64 flex flex-col",
        isAiView ? "h-[100dvh] max-h-[100dvh] overflow-hidden overscroll-none" : "min-h-screen overflow-x-clip"
      )}>
        {/* Mobile Header */}
        <div className={`lg:hidden flex items-center justify-between p-4 border-b shrink-0 z-30 transition-colors duration-300 ${
          theme === 'light'
            ? 'bg-white/80 border-slate-200/80 shadow-[0_1px_12px_rgba(15,23,42,0.06)] backdrop-blur-md'
            : 'border-white/5 bg-background/80 backdrop-blur-md'
        }`}>
          <div className="flex items-center gap-2.5">
            {(currentView === 'ai_doubt_solver' || currentView === 'ai_tutor') ? (
              <button 
                onClick={() => handleNavigate('dashboard')} 
                className={`p-2 -ml-2 transition-colors flex items-center gap-1 cursor-pointer ${
                  theme === 'light' ? 'text-slate-600 hover:text-slate-900' : 'text-white/80 hover:text-white'
                }`}
                title="Back to Dashboard"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <button 
                onClick={() => setIsSidebarOpen(true)} 
                className={`p-2 -ml-2 transition-colors cursor-pointer ${
                  theme === 'light' ? 'text-slate-600 hover:text-slate-900' : 'text-white/70 hover:text-white'
                }`}
              >
                <Menu className="w-6 h-6" />
              </button>
            )}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
              {(currentView === 'ai_doubt_solver' || currentView === 'ai_tutor') ? (
                <Sparkles className="w-4 h-4 text-white" />
              ) : (
                <BrainCircuit className="w-5 h-5 text-white" />
              )}
            </div>
            {(currentView === 'ai_doubt_solver' || currentView === 'ai_tutor') && (
              <div className="flex items-center gap-1.5">
                <span className={`font-bold text-sm tracking-tight ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  AI Tutor
                </span>
                <span className="border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-[9px] font-bold px-1.5 py-0.5 rounded">
                  IAT 2027
                </span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-3 relative">
            <button 
              onClick={() => {
                const nextTheme = theme === 'light' ? 'dark' : 'light';
                toggleTheme();
                Analytics.trackThemeToggled(nextTheme);
              }}
              className={`p-2 transition-colors cursor-pointer ${
                theme === 'light' ? 'text-slate-500 hover:text-slate-800' : 'text-white/60 hover:text-white'
              }`}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <button className={`relative p-2 transition-colors ${
              theme === 'light' ? 'text-slate-500 hover:text-slate-800' : 'text-white/60 hover:text-white'
            }`}>
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full" />
            </button>
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center font-medium text-sm text-white hover:ring-2 hover:ring-indigo-500 transition-all cursor-pointer focus:outline-none"
            >
              {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
            </button>
            {showUserMenu && (
              <div className={`absolute right-0 top-10 w-48 border rounded-xl p-2 shadow-2xl z-50 backdrop-blur-md ${
                theme === 'light'
                  ? 'bg-white/95 border-slate-200/80 shadow-[0_8px_32px_rgba(15,23,42,0.12)]'
                  : 'bg-[#0b0c16]/95 border-white/10'
              }`}>
                <p className={`text-[11px] px-3 py-1.5 border-b font-medium truncate ${
                  theme === 'light' ? 'text-slate-500 border-slate-100' : 'text-white/40 border-white/5'
                }`}>Logged in as {currentUser.name}</p>
                <button
                  onClick={() => {
                    Analytics.track('User Logged Out');
                    Analytics.reset();
                    localStorage.removeItem('currentUser');
                    localStorage.removeItem('onboarding_completed');
                    localStorage.removeItem('IAT_TOKEN');
                    window.location.href = '/index.html';
                  }}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg mt-1 font-semibold transition-all cursor-pointer ${
                    theme === 'light' ? 'text-rose-600 hover:bg-slate-50' : 'text-rose-400 hover:bg-white/5'
                  }`}
                >
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Full-bleed AI Study Assistant Workspace */}
        {isAiView ? (
          <div className="w-full flex-1 min-h-0 flex flex-col overflow-hidden">
            <AiTutorHub onNavigate={handleNavigate} dashboardData={dashboardData} />
          </div>
        ) : (currentView === 'lesson_reader' || currentView.startsWith('/smart-lessons/') || currentView.startsWith('lesson_reader:')) ? (() => {
          // Parse optional ::quiz suffix: "/smart-lessons/phy_thermo::quiz"
          const rawId = currentView
            .replace('/smart-lessons/', '')
            .replace('lesson_reader:', '')
            .replace('lesson_reader', '');
          const startAtQuiz = rawId.endsWith('::quiz');
          const lessonId = rawId.replace('::quiz', '');
          const isUnitsRedesign =
            lessonId.startsWith('phy_') ||
            lessonId === 'phy_units' ||
            lessonId.startsWith('math_') ||
            lessonId.startsWith('chem_');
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
                onNavigate={handleNavigate}
                lessonId={lessonId}
                startAtQuiz={startAtQuiz}
              />
            </div>
          );
        })() : (
        <div className="p-3 sm:p-4 lg:p-8 overflow-y-auto w-full flex-1 flex flex-col justify-between">
          <div className="flex-1 w-full">
            {currentView === 'path' ? (
            <PathToIISER 
              onNavigate={handleNavigate} 
              dashboardData={dashboardData}
              dashboardLoading={dashboardLoading}
              actionPlan={actionPlan}
              actionPlanLoading={actionPlanLoading}
            />
          ) : currentView.startsWith('mock_tests') ? (() => {
            const parts = currentView.split(':');
            const initialTab = parts[1] as any;
            const initialMockId = parts[2];
            const initialResultId = parts[3];
            return (
              <MockTestCenter 
                onNavigate={handleNavigate} 
                initialTab={initialTab} 
                initialMockId={initialMockId} 
                initialResultId={initialResultId} 
              />
            );
          })() : (currentView === 'pyqs' || currentView.startsWith('pyqs:')) ? (() => {
            const parts = currentView.split(':');
            const initialTab = parts[1] as any;
            const initialSessionId = parts[2];
            const initialResultId = parts[3];
            return (
              <PYQHub 
                onNavigate={handleNavigate} 
                initialTab={initialTab}
                initialSessionId={initialSessionId}
                initialResultId={initialResultId}
              />
            );
          })() : currentView === 'analytics' ? (
            <PerformanceInsights 
              onNavigate={handleNavigate} 
              dashboardData={dashboardData}
              slsData={slsData}
              actionPlan={actionPlan}
            />
          ) : currentView.startsWith('smart_lessons') ? (
            <SmartLessonsHub
              onNavigate={handleNavigate}
              initialSubject={currentView.includes(':') ? currentView.split(':').pop() : 'All'}
              dashboardData={dashboardData}
              slsData={slsData}
              slsLoading={slsLoading}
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
            <div className="max-w-6xl mx-auto w-full space-y-4 sm:space-y-6 flex-1 mt-2 lg:mt-4 pb-32 lg:pb-0">
              <Hero 
                onNavigate={handleNavigate} 
                dashboardData={dashboardData} 
                loading={dashboardLoading} 
                actionPlan={actionPlan}
                actionPlanLoading={actionPlanLoading}
              />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
                <div className="col-span-1 flex flex-col h-full">
                  <ReadinessEngine dashboardData={dashboardData} loading={dashboardLoading} onNavigate={handleNavigate} />
                </div>
                <div className="col-span-1 flex flex-col h-full">
                  <StudyCoach
                    dashboardData={dashboardData}
                    loading={dashboardLoading || actionPlanLoading}
                    onNavigate={handleNavigate}
                    actionPlan={actionPlan}
                    error={actionPlanError}
                    onRetry={refreshActionPlan}
                  />
                </div>
                {/* SLS Weak Areas Panel (real data) — falls back to legacy WeakAreas if no SLS data */}
                <div className="col-span-1 flex flex-col h-full">
                  {slsHasNoData
                    ? <WeakAreas dashboardData={dashboardData} loading={dashboardLoading} onNavigate={handleNavigate} />
                    : <SLSWeakAreasPanel
                        weaknesses={slsData.weaknesses}
                        loading={slsLoading}
                        onNavigate={handleNavigate}
                      />
                  }
                </div>
              </div>

              {/* SLS Intelligence Suite — unlocked for all users */}
              {slsLoading || !slsHasNoData ? (
                <>
                  {/* SLS Intelligence Panel (recommendation + mastery + revision queue) */}
                  <div className="w-full">
                    {slsHasNoData
                      ? <SmartRevision
                          dashboardData={dashboardData}
                          loading={dashboardLoading}
                          onNavigate={handleNavigate}
                        />
                      : <SLSIntelligencePanel
                          recommendations={slsData.recommendations}
                          mastery={slsData.mastery}
                          revision={slsData.revision}
                          loading={slsLoading}
                          onNavigate={handleNavigate}
                        />
                    }
                  </div>

                  {/* Predicted Performance (legacy mock test section) */}
                  {(dashboardLoading || hasAttempts) && (
                    <PredictedPerformance
                      dashboardData={dashboardData}
                      loading={dashboardLoading}
                      onNavigate={handleNavigate}
                    />
                  )}

                  {(dashboardLoading || hasAttempts) && (
                    <div className="w-full">
                      <MockTestPerformance
                        dashboardData={dashboardData}
                        loading={dashboardLoading}
                        onNavigate={handleNavigate}
                      />
                    </div>
                  )}
                </>
              ) : (
                /* Zero-data: show SLS Journey Hub (subject selector) then legacy locked suite preview */
                <>
                  <SLSLearningJourneyHub onNavigate={handleNavigate} />
                  <LockedAISuite onNavigate={handleNavigate} />
                </>
              )}



              <div className="w-full pt-4 pb-8">
                <QuickAccess onNavigate={handleNavigate} />
              </div>
            </div>
          )}
          </div>
          
          <div className="w-full max-w-6xl mx-auto mt-12 shrink-0">
            <SupportBar onNavigate={handleNavigate} />
          </div>
        </div>
        )}
        
        {!isAiView && <MobileNav currentView={currentView} onNavigate={handleNavigate} />}

        <StudentImprovementModal
          isOpen={isImprovementModalOpen}
          onClose={() => setIsImprovementModalOpen(false)}
          onOpenFullFeedback={() => {
            setIsImprovementModalOpen(false);
            setCurrentView('feedback_full');
          }}
          userName={localStorage.getItem('currentUser') || currentUser.name}
          userEmail={localStorage.getItem('currentUserEmail') || currentUser.email}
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
