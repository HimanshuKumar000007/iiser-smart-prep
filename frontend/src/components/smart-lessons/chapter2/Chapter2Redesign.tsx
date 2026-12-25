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
import { CHAPTER_META, CONCEPTS } from './chapter2Data';
import { ReadTab } from './ReadTab';
import { NotesTab } from './NotesTab';
import { FormulasTab } from './FormulasTab';
import { ConceptMapTab } from './ConceptMapTab';
import { PracticeTab } from './PracticeTab';
import { ConceptNavigator } from './ConceptNavigator';
import type { ConceptNavigationTarget } from '../../../data/conceptNavigationMap';
import { useConceptTargetScroll } from '../shared/useConceptTargetScroll';
import { ConceptTargetBanner } from '../shared/ConceptTargetBanner';

export type Chapter2TabType = 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice';

interface Chapter2RedesignProps {
  onNavigate?: (view: string) => void;
  isCompleted?: boolean;
  conceptTarget?: ConceptNavigationTarget | null;
  onOpenQuizExplanation?: () => void;
  onDismissConceptTarget?: () => void;
}

export function Chapter2Redesign({
  onNavigate,
  conceptTarget = null,
  onOpenQuizExplanation,
  onDismissConceptTarget,
}: Chapter2RedesignProps) {
  // ── State Persistence ──────────────────────────────────────────────────────
  const [currentConceptIndex, setCurrentConceptIndex] = useState<number>(() => {
    try {
      if (conceptTarget?.moduleNumber && conceptTarget.moduleNumber >= 1 && conceptTarget.moduleNumber <= CONCEPTS.length) {
        return conceptTarget.moduleNumber - 1;
      }
      if (conceptTarget && !conceptTarget.exactMatch) {
        return 0;
      }
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const conceptParam = urlParams.get('concept');
        if (conceptParam === '1') return 0;
        if (conceptParam === '2') return 1;
        if (conceptParam === '3') return 2;
      }
      const saved = localStorage.getItem('chapter2_current_concept');
      return saved !== null ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [activeTab, setActiveTab] = useState<Chapter2TabType>(() => {
    if (conceptTarget?.topicId) return 'read';
    try {
      const saved = localStorage.getItem('chapter2_active_tab');
      const validTabs: Chapter2TabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
      if (saved && validTabs.includes(saved as Chapter2TabType)) {
        return saved as Chapter2TabType;
      }
      return 'read';
    } catch {
      return 'read';
    }
  });

  const [completedConcepts, setCompletedConcepts] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('chapter2_completed_concepts');
      if (saved) return JSON.parse(saved);
      return [false, false, false];
    } catch {
      return [false, false, false];
    }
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
        if (currentConceptIndex < CONCEPTS.length - 1) {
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
    localStorage.setItem('chapter2_current_concept', currentConceptIndex.toString());
  }, [currentConceptIndex]);

  useEffect(() => {
    localStorage.setItem('chapter2_active_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('chapter2_completed_concepts', JSON.stringify(completedConcepts));
  }, [completedConcepts]);

  const handleToggleComplete = (conceptIdx = currentConceptIndex) => {
    setCompletedConcepts((prev) => {
      const updated = [...prev];
      updated[conceptIdx] = !updated[conceptIdx];
      return updated;
    });
  };

  const handleSelectConcept = (idx: number) => {
    if (idx >= 0 && idx < CONCEPTS.length) {
      setCurrentConceptIndex(idx);
      setIsMobileOutlineOpen(false);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const completedCount = completedConcepts.filter(Boolean).length;
  const progressPercentage = Math.round((completedCount / CONCEPTS.length) * 100);
  const currentConcept = CONCEPTS[currentConceptIndex] || CONCEPTS[0];
  const allModulesCompleted = completedCount === CONCEPTS.length;

  useEffect(() => {
    if (!conceptTarget?.topicId) return;
    setActiveTab('read');
    if (conceptTarget.moduleNumber && conceptTarget.moduleNumber >= 1 && conceptTarget.moduleNumber <= CONCEPTS.length) {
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

  const tabItems: { id: Chapter2TabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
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
              onClick={() => onNavigate?.('smart_lessons:Physics')}
              className="hover:text-white transition-colors cursor-pointer shrink-0"
            >
              Physics
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/30" />
            <span className="text-white font-medium truncate">
              <span className="hidden sm:inline">Chapter 02: Motion in a Straight Line</span>
              <span className="sm:hidden">Ch 02: 1D Motion</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Completion Pill */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono">
              <span className="text-white/40 hidden xs:inline">Progress:</span>
              <span className="text-amber-300 font-bold">{completedCount}/{CONCEPTS.length}</span>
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

      {/* Chapter Title & Description Card (Hidden on mobile when in concept_map to let the map start immediately) */}
      <div className={`w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-2 box-border ${(activeTab === 'concept_map' || activeTab === 'notes') ? 'hidden sm:block' : ''}`}>
        <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-white/10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 box-border">
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
                IISER IAT Physics • Chapter 02
              </span>
              <span className="text-[11px] sm:text-xs text-white/40 font-mono">3 Core Modules</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading tracking-tight">
              Motion in a Straight Line
            </h1>
            <p className="text-xs sm:text-[13.5px] text-white/60 max-w-xl leading-relaxed">
              Comprehensive 1D kinematics covering position, displacement, instantaneous velocity, acceleration, and kinematic equations for uniformly accelerated motion.
            </p>
          </div>

          {/* Module Selector Pills (Horizontal scroll row) */}
          <div ref={modulePillsRef} className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1.5 sm:pb-0 -mx-1 px-1 shrink-0 max-w-full no-scrollbar">
            {CONCEPTS.map((c, idx) => {
              const isSelected = idx === currentConceptIndex;
              const isDone = completedConcepts[idx];
              return (
                <button
                  key={c.id}
                  onClick={() => handleSelectConcept(idx)}
                  className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs sm:text-[13px] font-semibold font-heading flex items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                    isSelected
                      ? 'bg-amber-500 text-black shadow-md font-bold'
                      : isDone
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'bg-[#090D22] text-white/70 hover:text-white border border-white/10'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-mono shrink-0">
                    {isDone ? <Check className="w-3 h-3 stroke-[3]" /> : idx + 1}
                  </span>
                  <span className="hidden sm:inline">{c.title.split(' ')[0]}</span>
                  <span className="sm:hidden font-mono">M{idx + 1}</span>
                </button>
              );
            })}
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

          {/* Single Non-Duplicate Module Status Badge */}
          <div className="shrink-0 flex items-center pl-1">
            {completedConcepts[currentConceptIndex] ? (
              <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold font-heading flex items-center gap-1 sm:gap-1.5 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 whitespace-nowrap">
                <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                <span className="hidden xs:inline">Completed</span>
                <span className="xs:hidden">Done</span>
              </span>
            ) : (
              <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-medium font-heading flex items-center gap-1 bg-white/5 text-white/50 border border-white/10 whitespace-nowrap">
                <span className="hidden xs:inline">In Progress</span>
                <span className="xs:hidden">Learning</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Active Tab Content Area */}
      <main className={activeTab === 'notes' ? "flex-1 w-full max-w-5xl mx-auto px-2 min-[360px]:px-3 sm:px-6 py-2 sm:py-6 flex flex-col space-y-4 sm:space-y-6 box-border min-w-0" : "flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col space-y-6 box-border min-w-0"}>
        {/* Concept Navigator [← Previous] CONCEPT X OF 3 [Next →] */}
        {['read', 'notes'].includes(activeTab) && (
          <ConceptNavigator
            currentConceptIndex={currentConceptIndex}
            onSelectConcept={handleSelectConcept}
            totalConcepts={CONCEPTS.length}
          />
        )}

        {activeTab === 'read' && (
          <>
            <ConceptTargetBanner
              target={conceptTarget}
              onOpenQuizExplanation={onOpenQuizExplanation}
              onDismiss={onDismissConceptTarget}
            />
            <ReadTab
              concept={currentConcept}
              isCompleted={completedConcepts[currentConceptIndex]}
            onToggleComplete={() => handleToggleComplete(currentConceptIndex)}
            onNextConcept={() => {
              if (currentConceptIndex < CONCEPTS.length - 1) {
                handleSelectConcept(currentConceptIndex + 1);
              }
            }}
            onPrevConcept={() => {
              if (currentConceptIndex > 0) {
                handleSelectConcept(currentConceptIndex - 1);
              }
            }}
            hasNextConcept={currentConceptIndex < CONCEPTS.length - 1}
            hasPrevConcept={currentConceptIndex > 0}
            allModulesCompleted={allModulesCompleted}
            />
          </>
        )}

        {activeTab === 'notes' && <NotesTab />}
        {activeTab === 'formulas' && <FormulasTab />}
        {activeTab === 'concept_map' && (
          <ConceptMapTab
            onSelectConcept={(idx) => {
              handleSelectConcept(idx);
              setActiveTab('read');
            }}
            onSelectTab={(tab) => {
              const validTabs: Chapter2TabType[] = ['read', 'notes', 'formulas', 'concept_map', 'practice'];
              if (validTabs.includes(tab as Chapter2TabType)) {
                setActiveTab(tab as Chapter2TabType);
              }
            }}
          />
        )}
        {activeTab === 'practice' && <PracticeTab />}
      </main>

      {/* Clearly Distinguished Chapter-to-Chapter Navigation */}
      <footer className="w-full max-w-5xl mx-auto px-3 sm:px-6 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pb-12 box-border text-xs">
          <button
            onClick={() => onNavigate?.('lesson_reader:phy_units')}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer font-heading"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous Chapter: Units and Measurements</span>
          </button>

          <span className="text-white/40 font-mono">IISER IAT Physics Curriculum</span>

          <button
            onClick={() => onNavigate?.('lesson_reader:phy_motion_plane')}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer font-heading"
          >
            <span>Next Chapter: Motion in a Plane</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
      </footer>

      {/* Mobile Drawer */}
      {isMobileOutlineOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-xs bg-[#090D22] border-l border-white/10 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-sm font-bold text-white font-heading">Chapter Modules</span>
                <button
                  onClick={() => setIsMobileOutlineOpen(false)}
                  className="p-1 rounded-lg text-white/50 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2">
                {CONCEPTS.map((c, idx) => (
                  <button
                    key={c.id}
                    onClick={() => handleSelectConcept(idx)}
                    className={`w-full p-3 rounded-xl text-left text-xs font-heading flex items-center justify-between transition-all cursor-pointer ${
                      idx === currentConceptIndex
                        ? 'bg-amber-500 text-black font-bold'
                        : 'bg-white/5 text-white/80 hover:bg-white/10'
                    }`}
                  >
                    <span>{c.title}</span>
                    {completedConcepts[idx] && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-[11px] text-white/40 font-mono text-center">
              IISER SmartPrep Premium • Chapter 02
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
