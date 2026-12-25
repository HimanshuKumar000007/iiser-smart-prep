import { useState, useEffect, useRef } from 'react';
import {
  ChevronRight,
  Menu,
  X,
  Keyboard,
  BookOpen,
  Sigma,
  FileText,
  Network,
  HelpCircle,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Zap,
  Award
} from 'lucide-react';
import { MATH_SETS_MODULES, MathSetsModuleMeta } from './mathSetsData';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';
import { useModuleCompletion, type ModuleCompletionReport } from '../shared/useModuleCompletion';
import type { ConceptNavigationTarget } from '../../../data/conceptNavigationMap';
import { useConceptTargetScroll } from '../shared/useConceptTargetScroll';
import { ConceptTargetBanner } from '../shared/ConceptTargetBanner';

export type MathSetsTabType = 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice';

interface MathSetsRedesignProps {
  onNavigate?: (view: string) => void;
  isCompleted?: boolean;
  onCompletionChange?: (completed: boolean) => void;
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
  conceptTarget?: ConceptNavigationTarget | null;
  onOpenQuizExplanation?: () => void;
  onDismissConceptTarget?: () => void;
}

export function MathSetsRedesign({
  onNavigate,
  isCompleted = false,
  onCompletionChange,
  onModuleProgressChange,
  conceptTarget = null,
  onOpenQuizExplanation,
  onDismissConceptTarget,
}: MathSetsRedesignProps) {
  // ── State Persistence ──────────────────────────────────────────────────────
  const [currentConceptIndex, setCurrentConceptIndex] = useState<number>(() => {
    try {
      if (conceptTarget?.moduleNumber && conceptTarget.moduleNumber >= 1 && conceptTarget.moduleNumber <= MATH_SETS_MODULES.length) {
        return conceptTarget.moduleNumber - 1;
      }
      if (conceptTarget && !conceptTarget.exactMatch) {
        return 0;
      }
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const conceptParam = urlParams.get('concept');
        if (conceptParam) {
          const parsed = parseInt(conceptParam, 10);
          if (parsed >= 1 && parsed <= 12) return parsed - 1;
        }
      }
      const saved = localStorage.getItem('math_sets_current_concept');
      return saved !== null ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [activeTab, setActiveTab] = useState<MathSetsTabType>(() => {
    if (conceptTarget?.topicId) return 'read';
    try {
      const saved = localStorage.getItem('math_sets_active_tab');
      const validTabs: MathSetsTabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
      if (saved && validTabs.includes(saved as MathSetsTabType)) {
        return saved as MathSetsTabType;
      }
      return 'read';
    } catch {
      return 'read';
    }
  });

  const {
    completedConcepts,
    completedCount,
    totalModules,
    progressPercentage,
    toggleModuleComplete,
  } = useModuleCompletion({
    totalModules: MATH_SETS_MODULES.length,
    completedStorageKey: 'math_sets_completed_concepts',
    conceptStorageKey: 'math_sets_current_concept',
    tabStorageKey: 'math_sets_active_tab',
    isCompleted,
    onCompletionChange,
    onModuleProgressChange,
  });

  const [isMobileOutlineOpen, setIsMobileOutlineOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const modulePillsRef = useRef<HTMLDivElement>(null);
  const tabsRowRef = useRef<HTMLDivElement>(null);

  // Auto-scroll active module pill into view on mobile
  useEffect(() => {
    if (modulePillsRef.current) {
      const activeBtn = modulePillsRef.current.children[currentConceptIndex] as HTMLElement;
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [currentConceptIndex]);

  // Track scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        (document.activeElement as HTMLElement)?.isContentEditable
      ) {
        return;
      }

      if (e.key === '1') setActiveTab('read');
      else if (e.key === '2') setActiveTab('notes');
      else if (e.key === '3') setActiveTab('formulas');
      else if (e.key === '4') setActiveTab('concept_map');
      else if (e.key === '5') setActiveTab('practice');
      else if (e.key === 'j' || e.key === 'ArrowRight') {
        if (currentConceptIndex < MATH_SETS_MODULES.length - 1) {
          handleSelectConcept(currentConceptIndex + 1);
        }
      } else if (e.key === 'k' || e.key === 'ArrowLeft') {
        if (currentConceptIndex > 0) {
          handleSelectConcept(currentConceptIndex - 1);
        }
      } else if (e.key === 'm' || e.key === 'M') {
        handleToggleComplete(currentConceptIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentConceptIndex]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('math_sets_current_concept', currentConceptIndex.toString());
  }, [currentConceptIndex]);

  useEffect(() => {
    localStorage.setItem('math_sets_active_tab', activeTab);
  }, [activeTab]);

  const handleToggleComplete = (conceptIdx = currentConceptIndex) => {
    toggleModuleComplete(conceptIdx);
  };

  const handleSelectConcept = (idx: number) => {
    if (idx >= 0 && idx < MATH_SETS_MODULES.length) {
      setCurrentConceptIndex(idx);
      setIsMobileOutlineOpen(false);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!conceptTarget?.topicId) return;
    setActiveTab('read');
    if (conceptTarget.moduleNumber && conceptTarget.moduleNumber >= 1 && conceptTarget.moduleNumber <= MATH_SETS_MODULES.length) {
      setCurrentConceptIndex(conceptTarget.moduleNumber - 1);
    } else if (!conceptTarget.exactMatch) {
      setCurrentConceptIndex(0);
    }
  }, [conceptTarget?.topicId, conceptTarget?.moduleNumber, conceptTarget?.anchorId, conceptTarget?.exactMatch]);

  useConceptTargetScroll({
    anchorId: conceptTarget?.anchorId,
    topicId: conceptTarget?.topicId,
    enabled: activeTab === 'read' && Boolean(conceptTarget?.anchorId),
    activeKey: `${currentConceptIndex}-${conceptTarget?.anchorId ?? ''}`,
  });

  const currentConcept = MATH_SETS_MODULES[currentConceptIndex] || MATH_SETS_MODULES[0];

  const tabItems: { id: MathSetsTabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'read', label: 'Detailed Read', icon: BookOpen },
    { id: 'notes', label: 'Revision Notes', icon: FileText },
    { id: 'formulas', label: 'Formulas', icon: Sigma },
    { id: 'concept_map', label: 'Concept Map', icon: Network },
    { id: 'practice', label: 'IMP Questions', icon: HelpCircle },
  ];

  return (
    <div className="w-full min-h-screen bg-[#060916] bg-scientific-grid-dark text-white selection:bg-amber-500/30 selection:text-amber-200">
      {/* Scroll Progress Line */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-amber-400 via-cyan-400 to-emerald-400 z-50 transition-all duration-75 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Top Header & Breadcrumbs */}
      <header className="sticky top-0 z-30 w-full bg-[#060916]/95 backdrop-blur-md border-b border-white/5 px-3 sm:px-6 py-2.5">
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-4 box-border">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-white/50 truncate font-heading min-w-0">
            <button
              onClick={() => onNavigate?.('smart_lessons')}
              className="hover:text-white transition-colors cursor-pointer shrink-0 hidden xs:inline"
            >
              Smart Lessons
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/30 hidden xs:inline" />
            <button
              onClick={() => onNavigate?.('smart_lessons:Mathematics')}
              className="hover:text-white transition-colors cursor-pointer shrink-0"
            >
              Mathematics
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/30" />
            <span className="text-white font-medium truncate">
              <span className="hidden sm:inline">Chapter 01: Sets, Relations and Functions</span>
              <span className="sm:hidden">Ch 01: Sets</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Completion Pill */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono">
              <span className="text-white/40 hidden xs:inline">Progress:</span>
              <span className="text-amber-300 font-bold">{completedCount}/{MATH_SETS_MODULES.length}</span>
              <span className="text-white/40 text-[10px] sm:text-xs">({progressPercentage}%)</span>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOutlineOpen(true)}
              className="md:hidden p-1.5 rounded-lg bg-white/5 text-white/70 hover:text-white border border-white/10 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Chapter Title & Description Card */}
      <div className={`w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-2 box-border ${(activeTab === 'concept_map' || activeTab === 'notes') ? 'hidden sm:block' : ''}`}>
        <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-white/10 shadow-xl flex flex-col gap-4 sm:gap-5 box-border">
          <div className="space-y-2 w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                IISER IAT MATHEMATICS • CHAPTER 01
              </span>
              <span className="text-[11px] sm:text-xs text-white/40 font-mono shrink-0">{totalModules} Core Modules</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading tracking-tight">
              Sets, Relations and Functions
            </h1>
            <p className="text-xs sm:text-[13.5px] text-white/60 max-w-3xl leading-relaxed">
              Comprehensive foundation covering Sets, Subsets, Operations, Cartesian Products, Relations, Equivalence Classes, Functions, Real Functions, and Graphical Analysis.
            </p>

            {/* Module Selector Pills (Horizontal scroll row across full width) */}
            <div
              ref={modulePillsRef}
              className="flex items-center gap-1.5 sm:gap-2 pt-2 sm:pt-3 overflow-x-auto pb-1.5 sm:pb-0 -mx-1 px-1 w-full no-scrollbar scroll-smooth"
            >
              {MATH_SETS_MODULES.map((c, idx) => {
                const isSelected = idx === currentConceptIndex;
                const isDone = completedConcepts[idx];
                return (
                  <button
                    key={c.id}
                    onClick={() => handleSelectConcept(idx)}
                    className={`px-3 py-1.5 sm:py-2 rounded-xl text-xs sm:text-[13px] font-semibold font-heading flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0 whitespace-nowrap select-none ${
                      isSelected
                        ? 'bg-amber-500 text-black shadow-md font-bold'
                        : isDone
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20'
                        : 'bg-[#090D22] text-white/70 hover:text-white border border-white/10 hover:bg-white/5'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-mono shrink-0">
                      {isDone ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : idx + 1}
                    </span>
                    <span className="hidden sm:inline">{c.shortTitle || c.title.split(' ')[0]}</span>
                    <span className="sm:hidden font-mono">M{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation Bar */}
      <div className="sticky top-[45px] z-20 bg-[#060916]/95 backdrop-blur-md border-b border-white/5 px-3 sm:px-6">
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2 box-border">
          <div ref={tabsRowRef} className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 -mx-1 px-1 flex-1 min-w-0 no-scrollbar">
            {tabItems.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-[13px] font-semibold font-heading flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-lg font-bold'
                      : 'bg-transparent text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-black' : 'text-amber-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Body Content Container */}
      <main className={`w-full ${(activeTab === 'concept_map' || activeTab === 'formulas') ? 'max-w-7xl' : 'max-w-5xl'} mx-auto ${activeTab === 'notes' ? 'px-0 py-2 sm:px-6' : 'px-3 sm:px-6'} ${activeTab === 'notes' ? 'sm:py-5' : 'py-6 sm:py-8'} box-border transition-all`}>
        <ConceptTargetBanner
          target={conceptTarget}
          onOpenQuizExplanation={onOpenQuizExplanation}
          onDismiss={onDismissConceptTarget}
          className="mb-5"
        />
        {activeTab === 'read' && (
          <ReadTab
            currentConceptIndex={currentConceptIndex}
            concept={currentConcept}
            isCompleted={!!completedConcepts[currentConceptIndex]}
            onToggleComplete={() => handleToggleComplete(currentConceptIndex)}
            onSelectConcept={handleSelectConcept}
            totalConcepts={MATH_SETS_MODULES.length}
          />
        )}

        {activeTab === 'notes' && <NotesTab />}

        {activeTab === 'formulas' && <FormulasTab />}

        {activeTab === 'concept_map' && (
          <ConceptMapTab
            onSelectConcept={(idx) => {
              handleSelectConcept(idx);
              setActiveTab('read');
            }}
            onSelectTab={setActiveTab}
          />
        )}

        {activeTab === 'practice' && <PracticeTab />}
      </main>

      {/* Mobile Outline Drawer Modal */}
      {isMobileOutlineOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end md:hidden">
          <div className="w-4/5 max-w-xs h-full bg-[#090D22] border-l border-white/10 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase">
                  CHAPTER 01 MODULES
                </span>
                <button
                  onClick={() => setIsMobileOutlineOpen(false)}
                  className="p-1 rounded-lg text-white/50 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1.5 max-h-[75vh] overflow-y-auto pr-1">
                {MATH_SETS_MODULES.map((m, idx) => {
                  const isSel = idx === currentConceptIndex;
                  const isDone = completedConcepts[idx];
                  return (
                    <button
                      key={m.id}
                      onClick={() => handleSelectConcept(idx)}
                      className={`w-full p-2.5 rounded-xl text-left text-xs font-heading flex items-center justify-between transition ${
                        isSel
                          ? 'bg-amber-500 text-black font-bold'
                          : isDone
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                          : 'bg-white/5 text-white/70 hover:text-white'
                      }`}
                    >
                      <span className="truncate pr-2">
                        {idx + 1}. {m.title}
                      </span>
                      {isDone && <Check className="w-3.5 h-3.5 shrink-0 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-center text-[11px] text-white/40 font-mono">
              Progress: {completedCount}/{totalModules} ({progressPercentage}%)
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
